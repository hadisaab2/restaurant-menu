import { parseFormJsonString, isV2Selection, normalizeV2Selection, serializeOptions } from "./schema";
import { hasLinkedGroups, materializeLinkedGroups, sourceCategories } from "./linkedGroups";
import { computeUnitPrice } from "./pricing";
import { validateSelection } from "./validation";
import { normalizeItemAddons } from "./itemAddons";

/** Category discount wins over the product's (as in the themes and the server check). */
const discountPct = (product) => {
  const cat = parseFloat(product?.category?.discount) || 0;
  return cat > 0 ? cat : parseFloat(product?.discount) || 0;
};

/** Category ids a box's linked groups take their choices from (to load their current products). */
export function boxSourceCategoryIds(product) {
  const parsed = parseFormJsonString(product?.form_json);
  if (parsed.kind !== "v2" || !hasLinkedGroups(parsed.data)) return [];
  return [...new Set(parsed.data.groups.flatMap((g) => sourceCategories(g).map((c) => Number(c.categoryId))))];
}

/**
 * Rebuild a past order line for the cart, priced from today's menu.
 *
 * Boxes (groups linked to categories): the contents and per-spot add-ons are
 * restored only when every picked item is still offered in its spot (not
 * hidden, deleted, sold out…), every add-on is still offered inside boxes and
 * the box is still complete. Otherwise `{ ok: false }`, so the caller can tell
 * the customer instead of adding a line at a wrong price.
 *
 * @param {object} product today's product (GET one product, with `category`)
 * @param {object} formData the order line's form_data
 * @param {(categoryId: number) => object[]|undefined} productsOf today's products of a category
 * @returns {{ ok: true, item: object, formData: object, price: number } | { ok: false, reason: string }}
 */
export function rebuildOrderLine(product, formData, productsOf = () => undefined) {
  const base = parseFloat(product?.en_price) || 0;
  const pct = discountPct(product);
  const parsed = parseFormJsonString(product?.form_json);
  const sel = formData && typeof formData === "object" ? formData : {};

  if (parsed.kind !== "v2" || !hasLinkedGroups(parsed.data)) {
    // Not a box: as before (discounted base + today's option prices).
    let price = base * (1 - pct / 100);
    if (isV2Selection(sel) && parsed.kind === "v2") price = parseFloat(computeUnitPrice(price, parsed.data, sel));
    return { ok: true, item: product, formData: sel, price };
  }

  if (!isV2Selection(sel) || !sel.groups) return { ok: false, reason: "box contents missing" };
  const categories = boxSourceCategoryIds(product).map((id) => ({ id, products: productsOf(id) }));
  if (categories.some((c) => !Array.isArray(c.products))) return { ok: false, reason: "box choices could not be loaded" };
  const options = materializeLinkedGroups(parsed.data, categories);

  for (const [gid, picks] of Object.entries(sel.groups || {})) {
    const group = (options.groups || []).find((g) => g.id === gid);
    if (!group) return { ok: false, reason: "box changed" };
    for (const [itemId, qty] of Object.entries(picks || {})) {
      if (!(Number(qty) > 0)) continue;
      const item = (group.items || []).find((it) => it.id === String(itemId));
      if (!item) return { ok: false, reason: "item no longer offered" };
      const pieces = sel.extra?.itemAddons?.[gid]?.[itemId] || [];
      const offered = new Set((item.addons || []).map((a) => a.id));
      if (pieces.length > Number(qty) || pieces.some((piece) => (piece || []).some((a) => !offered.has(String(a))))) {
        return { ok: false, reason: "add-on no longer offered" };
      }
    }
  }
  // Add-ons on items that are not in the box.
  for (const [gid, perItem] of Object.entries(normalizeItemAddons(sel.extra?.itemAddons) || {})) {
    for (const itemId of Object.keys(perItem)) {
      if (!(Number(sel.groups?.[gid]?.[itemId]) > 0)) return { ok: false, reason: "box changed" };
    }
  }
  if (Object.keys(validateSelection(options, sel)).length) return { ok: false, reason: "box incomplete" };

  const raw = Number(computeUnitPrice(base, options, sel)) || 0;
  const price = pct > 0 ? Math.round(raw * (100 - pct)) / 100 : raw;
  return {
    ok: true,
    item: { ...product, form_json: serializeOptions(options) },
    formData: normalizeV2Selection(sel),
    price,
  };
}

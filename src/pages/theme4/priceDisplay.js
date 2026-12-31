/**
 * Theme 4: which price a product shows before the customer has chosen anything.
 *
 * A product priced by its choices has a list price of 0 or nothing: a box
 * ("2 pizzas + 1 panuozzo", priced by what goes in it), a builder, or a
 * product whose sizes carry the prices. Theme 4 used to print that list price
 * as "0$". The rule (as theme 10 does for boxes):
 *   - a real list price (> 0) is shown as before, unless required choices add
 *     to it (a box priced by its contents) -> "from" the cheapest full choice;
 *   - no list price -> "from" the lowest real option (cheapest size + the
 *     cheapest pick in every required group), or just that price when it is
 *     the only one;
 *   - nothing above 0 -> no price at all (never "0$").
 */
import { resolveCustomerForm } from "../../product-options/resolveOptions";
import { materializeLinkedGroups } from "../../product-options/linkedGroups";
import { sizeListPrice } from "../../product-options/pricing";

export const FROM_LABEL = { en: "from", ar: "ابتداءً من" };
export const fromLabel = (lang) => (lang === "ar" ? FROM_LABEL.ar : FROM_LABEL.en);

const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};

/** v2 options of a product (its own, else its category's), linked box groups filled in; or null. */
export function productOptionsOf(product, category, categories) {
  if (!product) return null;
  let resolved;
  try {
    resolved = resolveCustomerForm(product.form_json, category?.form_json);
  } catch {
    return null;
  }
  if (resolved.mode !== "v2") return null;
  try {
    return materializeLinkedGroups(resolved.options, categories || []);
  } catch {
    return resolved.options;
  }
}

/** How many pieces a group needs at least (box spots = `count`; a required group = 1). */
const requiredPieces = (group) => {
  const count = Math.floor(Number(group?.count) || 0);
  if (count > 0) return count;
  return group?.required ? 1 : 0;
};

/**
 * @returns {{ price: number|null, from: boolean }}
 *   price: unit price to show before discount (null = show no price);
 *   from: prefix it with "from".
 */
export function startingPrice(product, category, categories) {
  const base = num(product?.en_price);
  const options = productOptionsOf(product, category, categories);
  const sizes = (options?.sizes || []).filter(Boolean);
  const groups = Array.isArray(options?.groups) ? options.groups : [];

  // Required groups: the cheapest pick for every piece the group needs.
  let groupsMin = 0;
  let groupsVary = false;
  groups.forEach((g) => {
    const need = requiredPieces(g);
    const prices = (g.items || []).map((it) => num(it.priceModifier));
    if (!need || !prices.length) return;
    const min = Math.min(...prices);
    groupsMin += min * need;
    if (prices.some((p) => p !== min)) groupsVary = true;
  });

  if (base > 0) {
    // A real list price: unchanged unless required choices add to it.
    if (groupsMin > 0) return { price: round(base + groupsMin), from: true };
    return { price: base, from: false };
  }

  const sizePrices = sizes.map((s) => num(sizeListPrice(base, s)));
  const positiveSizes = sizePrices.filter((p) => p > 0);
  const sizeMin = positiveSizes.length ? Math.min(...positiveSizes) : 0;
  const lowest = round(sizeMin + groupsMin);
  if (!(lowest > 0)) return { price: null, from: false };
  const sizesVary = new Set(sizePrices).size > 1;
  return { price: lowest, from: sizesVary || groupsVary || groupsMin > 0 };
}

function round(n) {
  return Math.round(n * 100) / 100;
}

/**
 * True when tapping "add" must open the product instead of adding it as is:
 * its price comes from choices (a box, a builder, priced sizes) or it has none.
 */
export function needsChoiceToPrice(product, category, categories) {
  const shown = startingPrice(product, category, categories);
  return shown.price == null || shown.from;
}

/** Price for the popup header / button: the live total, else the starting price, else nothing. */
export function popupPrice(total, product, category, categories) {
  const live = num(total);
  if (live > 0) return { price: live, from: false };
  const start = startingPrice(product, category, categories);
  return start.price == null ? { price: null, from: false } : { price: start.price, from: true };
}

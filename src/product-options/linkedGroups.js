import { getImageUrl } from "../utilities/imageUrl";
import { isComingSoonFlag, findCategoryById } from "../utilities/comingSoon";
import { normalizeBoxPrice } from "./schema";
import { boxAddonsOfOptions } from "./itemAddons";

/**
 * Box groups linked to a category (`group.source.categoryId`, template 10
 * "Pizza Box"): the group's choices are that category's products, so a new
 * pizza, a new photo or a hidden pizza carries over to the box automatically.
 *
 * Products without linked groups are returned unchanged.
 */

const isTrue = isComingSoonFlag; // same true/1/"1"/"true" check

/** Products of a category that can be put in a box right now. */
export function linkableProducts(category, exclude = []) {
  if (!category) return [];
  const skip = new Set((exclude || []).map(String));
  const categorySoon = isComingSoonFlag(category.coming_soon);
  return (category.products || [])
    .filter(
      (p) =>
        p &&
        !isTrue(p.is_deleted) &&
        !isTrue(p.hide) &&
        !isTrue(p.out_of_stock) &&
        !categorySoon &&
        !isComingSoonFlag(p.coming_soon) &&
        !skip.has(String(p.id))
    )
    .sort((a, b) => (b.priority || 0) - (a.priority || 0) || (a.id || 0) - (b.id || 0));
}

function coverImage(product) {
  const images = product.images || [];
  const cover = images.find((img) => img.id === product.new_cover_id) || images[0];
  return cover?.url ? getImageUrl(cover.url) : "";
}

/** True when the box costs the sum of what's inside (each item's "price inside a box"). */
export function isPricedByItems(options) {
  return options?.builder?.priceBy === "items";
}

function rawOptions(product) {
  let raw = product?.form_json;
  if (!raw) return null;
  if (typeof raw === "string") {
    try { raw = JSON.parse(raw); } catch { return null; }
  }
  return raw && typeof raw === "object" ? raw : null;
}

/** A product's "price inside a box" (its own options' `boxPrice`), or null when it has none. */
export function boxPriceOf(product) {
  const raw = rawOptions(product);
  return raw ? normalizeBoxPrice(raw.boxPrice) : null;
}

/** A product's add-ons offered inside boxes (those with a `boxPriceModifier`), priced at that. */
export function boxAddonsOf(product) {
  return boxAddonsOfOptions(rawOptions(product));
}

/** True when the product is offered only inside boxes (its options' `boxOnly`), not on its own. */
export function isBoxOnly(product) {
  return rawOptions(product)?.boxOnly === true;
}

/**
 * The categories a linked group takes its choices from: its own
 * `source.categoryId`, then any `source.also` ([{ categoryId, shape }]) — one
 * box spot that can hold a pizza or a panuozzo. Each comes with the shape its
 * products take in the box (the group's own shape for the main category).
 */
export function sourceCategories(group) {
  const src = group?.source;
  if (!src?.categoryId) return [];
  const extra = (Array.isArray(src.also) ? src.also : []).filter((a) => a && a.categoryId);
  return [{ categoryId: src.categoryId, shape: group.shape }, ...extra.map((a) => ({ categoryId: a.categoryId, shape: a.shape }))];
}

/**
 * A category's product as a group item. In a fixed-price box the item is
 * included (0); in a box priced by its contents it costs its box price.
 * `shape` ("rect" for a panuozzo) is set when it differs from a round spot.
 */
export function productToGroupItem(product, group, byItems = false, shape) {
  // Its add-ons with a "price inside a box" (only boxes priced by their contents).
  const addons = byItems ? boxAddonsOf(product) : [];
  return {
    id: String(product.id),
    productId: product.id,
    labelEn: String(product.en_name ?? ""),
    labelAr: String(product.ar_name ?? ""),
    priceModifier: byItems ? boxPriceOf(product) ?? 0 : 0,
    maxQty: Math.max(1, Number(group.count) || Number(group.max) || 1),
    imageUrl: coverImage(product),
    ...(shape === "rect" ? { shape: "rect" } : {}),
    ...(addons.length ? { addons } : {}),
  };
}

export function hasLinkedGroups(options) {
  return Boolean(options?.groups?.some((g) => g.source && g.source.categoryId));
}

/**
 * Fill every linked group's `items` from the restaurant's categories.
 *
 * Use the result for the builder, pricing and validation, and store it as the
 * cart line's `form_json`: cart labels, the WhatsApp message and the server
 * price check then read the picked pizzas' names without knowing about links.
 *
 * @param {import('./schema').ProductOptionsV2} options
 * @param {object[]} categories restaurant.categories
 */
export function materializeLinkedGroups(options, categories) {
  if (!hasLinkedGroups(options)) return options;
  const byItems = isPricedByItems(options);
  return {
    ...options,
    groups: options.groups.map((group) => {
      if (!group.source?.categoryId) return group;
      const seen = new Set();
      const items = sourceCategories(group).flatMap(({ categoryId, shape }) =>
        linkableProducts(findCategoryById(categories, categoryId), group.source.exclude)
          .filter((p) => !seen.has(String(p.id)) && seen.add(String(p.id)))
          .map((p) => ({ ...productToGroupItem(p, group, byItems, shape), categoryId })));
      return { ...group, items };
    }),
  };
}

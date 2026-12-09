import { getImageUrl } from "../utilities/imageUrl";
import { isComingSoonFlag, findCategoryById } from "../utilities/comingSoon";
import { normalizeBoxPrice } from "./schema";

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

/** A product's "price inside a box" (its own options' `boxPrice`), or null when it has none. */
export function boxPriceOf(product) {
  let raw = product?.form_json;
  if (!raw) return null;
  if (typeof raw === "string") {
    try { raw = JSON.parse(raw); } catch { return null; }
  }
  return raw && typeof raw === "object" ? normalizeBoxPrice(raw.boxPrice) : null;
}

/**
 * A category's product as a group item. In a fixed-price box the item is
 * included (0); in a box priced by its contents it costs its box price.
 */
export function productToGroupItem(product, group, byItems = false) {
  return {
    id: String(product.id),
    productId: product.id,
    labelEn: String(product.en_name ?? ""),
    labelAr: String(product.ar_name ?? ""),
    priceModifier: byItems ? boxPriceOf(product) ?? 0 : 0,
    maxQty: Math.max(1, Number(group.count) || Number(group.max) || 1),
    imageUrl: coverImage(product),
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
      const category = findCategoryById(categories, group.source.categoryId);
      return {
        ...group,
        items: linkableProducts(category, group.source.exclude).map((p) => productToGroupItem(p, group, byItems)),
      };
    }),
  };
}

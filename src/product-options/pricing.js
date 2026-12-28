import { emptySelection } from "./schema";
import { itemAddonsPrice } from "./itemAddons";

/**
 * List price for a size row: base price + priceModifier (additive).
 * priceModifier=0 or missing means no extra cost (uses base price as-is).
 * @param {string|number} basePrice
 * @param {import('./schema').SizeOption|undefined} size
 */
export function sizeListPrice(basePrice, size) {
  const base = parseFloat(basePrice) || 0;
  if (!size) return base;
  const p = Number(size.priceModifier);
  if (Number.isNaN(p)) return base;
  if (size.priceMode === "absolute") return p;
  return base + p;
}

/**
 * Unit price after size + add-ons (single quantity, before discount).
 * Size `priceModifier` adds to the base price; add-ons also add.
 * @param {string|number} basePrice
 * @param {import('./schema').ProductOptionsV2} options
 * @param {ReturnType<import('./schema').emptySelection>} selection
 */
export function computeUnitPrice(basePrice, options, selection) {
  const sel = selection || emptySelection();
  const base = parseFloat(basePrice) || 0;
  let unitPrice = base;

  if (options?.sizes?.length && sel.sizeId) {
    const size = options.sizes.find((s) => s.id === sel.sizeId);
    if (size) {
      unitPrice = sizeListPrice(base, size);
    }
  }

  let addOnsPrice = 0;
  (sel.addonIds || []).forEach((id) => {
    const addon = options?.addons?.find((a) => a.id === id);
    if (addon) {
      addOnsPrice += Number(addon.priceModifier) || 0;
    }
  });

  // Option groups: each picked item × its quantity (capped at maxQty).
  let groupsPrice = 0;
  if (sel.groups && Array.isArray(options?.groups)) {
    Object.entries(sel.groups).forEach(([groupId, picks]) => {
      const group = options.groups.find((g) => g.id === groupId);
      if (!group || !picks) return;
      Object.entries(picks).forEach(([itemId, qty]) => {
        const item = (group.items || []).find((i) => i.id === itemId);
        if (!item) return;
        const q = Math.max(0, Math.min(Number(item.maxQty) || 1, Math.floor(Number(qty) || 0)));
        groupsPrice += (Number(item.priceModifier) || 0) * q;
      });
    });
  }

  // Add-ons on items inside a box (only items that offer them inside boxes).
  groupsPrice += itemAddonsPrice(options, sel);

  const total = unitPrice + addOnsPrice + groupsPrice;
  const formatted = total % 1 !== 0 ? total.toFixed(2) : total.toFixed(0);
  return formatted;
}

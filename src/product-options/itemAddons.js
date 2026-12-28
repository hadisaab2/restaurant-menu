/**
 * Add-ons on the items inside a box (template 10, boxes priced by their contents).
 *
 * A product's add-on may carry `boxPriceModifier`: its price when that product
 * is picked inside a box. Missing / null = not offered inside boxes.
 *
 * In a cart selection the choices live in `extra.itemAddons`:
 *   { [groupId]: { [itemId]: [["addonId", ...], ...] } }
 * one inner list per piece (box spot) that has add-ons; pieces without add-ons
 * are left out. "Pestolina twice, chicken on one" = { pz: { "12": [["chicken"]] } }.
 *
 * No imports on purpose (schema.js imports this file).
 */

/** A price ≥ 0 (2 decimals), or null when empty / invalid. Same rule as `boxPrice`. */
export function normalizeBoxAddonPrice(value) {
  if (value === "" || value == null || typeof value === "boolean") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}

/**
 * A product's add-ons offered inside boxes, as group-item add-ons
 * ({ id, labelEn, labelAr, priceModifier } with priceModifier = the box price).
 * @param {object|null} rawOptions the product's own parsed form_json
 */
export function boxAddonsOfOptions(rawOptions) {
  const list = Array.isArray(rawOptions?.addons) ? rawOptions.addons : [];
  return list
    .map((a) => {
      const price = normalizeBoxAddonPrice(a?.boxPriceModifier);
      if (!a || !a.id || price == null) return null;
      return { id: String(a.id), labelEn: String(a.labelEn ?? ""), labelAr: String(a.labelAr ?? ""), priceModifier: price };
    })
    .filter(Boolean);
}

const pieceKey = (ids) => ids.join("|");

/**
 * Clean `extra.itemAddons`: string ids, no duplicates in a piece, no empty
 * pieces, stable order (for cart de-duplication). Empty result → null.
 */
export function normalizeItemAddons(itemAddons) {
  if (!itemAddons || typeof itemAddons !== "object" || Array.isArray(itemAddons)) return null;
  const out = {};
  Object.keys(itemAddons).sort().forEach((gid) => {
    const perItem = itemAddons[gid];
    if (!perItem || typeof perItem !== "object" || Array.isArray(perItem)) return;
    const g = {};
    Object.keys(perItem).sort().forEach((itemId) => {
      const pieces = (Array.isArray(perItem[itemId]) ? perItem[itemId] : [])
        .map((piece) => (Array.isArray(piece) ? [...new Set(piece.filter((x) => x != null && x !== "").map(String))].sort() : []))
        .filter((piece) => piece.length)
        .sort((a, b) => (pieceKey(a) < pieceKey(b) ? -1 : pieceKey(a) > pieceKey(b) ? 1 : 0));
      if (pieces.length) g[itemId] = pieces;
    });
    if (Object.keys(g).length) out[gid] = g;
  });
  return Object.keys(out).length ? out : null;
}

/**
 * The pieces of one picked item that carry add-ons, each as the list of its
 * known add-ons (unknown ids dropped). Never more pieces than were picked.
 * @returns {object[][]} e.g. [[{ id: "chicken", priceModifier: 2, ... }]]
 */
export function itemPieceAddons(item, pieces, qty) {
  const known = Array.isArray(item?.addons) ? item.addons : [];
  if (!known.length || !Array.isArray(pieces) || qty <= 0) return [];
  return pieces
    .slice(0, qty)
    .map((piece) => (Array.isArray(piece) ? [...new Set(piece.map(String))] : [])
      .map((id) => known.find((a) => String(a.id) === id))
      .filter(Boolean))
    .filter((piece) => piece.length);
}

/**
 * Extra price of the add-ons on box items (one quantity of the box, before discount).
 * Only items that offer the add-on (materialized `item.addons`) count.
 * @param {{ groups?: object[] }} options materialized options
 * @param {{ groups?: object, extra?: object }} selection
 */
export function itemAddonsPrice(options, selection) {
  const all = selection?.extra?.itemAddons;
  if (!all || typeof all !== "object" || !Array.isArray(options?.groups)) return 0;
  let sum = 0;
  Object.entries(all).forEach(([gid, perItem]) => {
    const group = options.groups.find((g) => g.id === gid);
    if (!group || !perItem || typeof perItem !== "object") return;
    Object.entries(perItem).forEach(([itemId, pieces]) => {
      const item = (group.items || []).find((i) => i.id === itemId);
      if (!item) return;
      const qty = Math.max(0, Math.min(Number(item.maxQty) || 1, Math.floor(Number(selection?.groups?.[gid]?.[itemId]) || 0)));
      itemPieceAddons(item, pieces, qty).forEach((piece) => {
        piece.forEach((a) => { sum += Number(a.priceModifier) || 0; });
      });
    });
  });
  return sum;
}

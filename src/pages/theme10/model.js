/**
 * Theme 10 "Pizza Box": menu data helpers (no React).
 *
 * A "box" is a normal product whose options have `builder.kind === "box"`.
 * Its groups with `count` / `source` are the box's spots (2 pizzas + 1
 * panuozzo = two groups); `source` groups take their choices from a
 * category, so the box always shows that category's current pizzas.
 */
import { resolveCustomerForm } from "../../product-options/resolveOptions";
import { isPricedByItems, materializeLinkedGroups } from "../../product-options/linkedGroups";
import { computeUnitPrice, sizeListPrice } from "../../product-options/pricing";
import { normalizeItemAddons } from "../../product-options/itemAddons";
import { getImageUrl } from "../../utilities/imageUrl";
import { isComingSoonFlag } from "../../utilities/comingSoon";

export const isTrue = isComingSoonFlag; // true / 1 / "1" / "true"

export const byPriority = (a, b) => (b.priority || 0) - (a.priority || 0) || (a.id || 0) - (b.id || 0);

export function productImage(p) {
  const images = p?.images || [];
  const cover = images.find((img) => img.id === p.new_cover_id) || images[0];
  return cover?.url ? getImageUrl(cover.url) : "";
}

export const stripHtml = (html) => String(html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

/** Category discount wins over the product's, as in the other themes and the server check. */
export const discountOf = (p, cat) => (Number(cat?.discount) > 0 ? Number(cat.discount) : Number(p?.discount) || 0);
export const applyDiscount = (price, pct) => (pct > 0 ? Math.round(price * (100 - pct)) / 100 : price);

/** v2 options of a product (its own, else its category's; legacy forms migrated), or null. */
export function productOptions(p, cat) {
  const r = resolveCustomerForm(p?.form_json, cat?.form_json);
  return r.mode === "v2" ? r.options : null;
}

/** Shown price: lowest size when there are sizes ("from"), after discount. */
export function listPrice(p, cat, options) {
  const base = parseFloat(p.en_price) || 0;
  const sizes = options?.sizes || [];
  const raw = sizes.length ? Math.min(...sizes.map((s) => sizeListPrice(base, s))) : base;
  const pct = discountOf(p, cat);
  return { before: raw, price: applyDiscount(raw, pct), from: sizes.length > 1, pct };
}

/** Unit price of a selection, after discount. */
export function unitPrice(p, cat, options, selection) {
  const raw = Number(computeUnitPrice(parseFloat(p.en_price) || 0, options, selection)) || 0;
  return applyDiscount(raw, discountOf(p, cat));
}

/**
 * Box details, or null when the product is not a box.
 * kinds: one entry per spot, the group id it belongs to (["pz","pz","pn"]).
 */
export function boxInfo(p, cat, categories) {
  const options = productOptions(p, cat);
  if (!options?.builder?.enabled || options.builder.kind !== "box") return null;
  const full = materializeLinkedGroups(options, categories);
  const slotGroups = (full.groups || []).filter((g) => g.count || g.source);
  if (!slotGroups.length) return null;
  const kinds = slotGroups.flatMap((g) => Array(g.count || 1).fill(g.id));
  const groupOf = Object.fromEntries(slotGroups.map((g) => [g.id, g]));
  const itemOf = (gid, id) => (groupOf[gid]?.items || []).find((it) => String(it.id) === String(id)) || null;
  // A full box to show on cards: each spot takes the next pizza of its group.
  const preview = kinds.map((gid, i) => {
    const items = groupOf[gid]?.items || [];
    const nth = kinds.slice(0, i).filter((k) => k === gid).length;
    return items.length ? items[nth % items.length].id : null;
  });
  return {
    options: full,
    slotGroups,
    groupOf,
    kinds,
    itemOf,
    preview,
    extraGroups: (full.groups || []).filter((g) => !(g.count || g.source)),
    // Optional one-line pitch shown on the box card instead of "3 Pizzas + 3 dips".
    tagline: { en: String(options.builder.taglineEn || "").trim(), ar: String(options.builder.taglineAr || "").trim() },
    // Dip cups always served in the box (not a choice).
    dips: Math.min(6, Math.max(0, Math.floor(Number(options.builder.dips) || 0))),
    addons: full.addons || [],
    // The box costs its own price + what goes in it (each item's "price inside a box").
    byItems: isPricedByItems(options),
  };
}

/**
 * Card / hero price of a box. A fixed box shows its price; a box priced by
 * its contents shows "from": its price + the cheapest item in every spot.
 */
export function boxListPrice(p, cat, info) {
  if (!info.byItems) return { ...listPrice(p, cat, info.options), from: false };
  const cheapest = info.kinds.reduce((sum, gid) => {
    const prices = (info.groupOf[gid]?.items || []).map((it) => Number(it.priceModifier) || 0);
    return sum + (prices.length ? Math.min(...prices) : 0);
  }, parseFloat(p.en_price) || 0);
  const pct = discountOf(p, cat);
  return { before: cheapest, price: applyDiscount(cheapest, pct), from: true, pct };
}

/** Add-ons a picked item offers inside this box (empty for fixed-price boxes). */
export function spotAddonChoices(info, gid, itemId) {
  if (!info?.byItems || !itemId) return [];
  return info.itemOf(gid, itemId)?.addons || [];
}

/**
 * Cart selection for a box: spot picks are counted per group, plus extras.
 * `spotAddons[i]` = add-on ids chosen for spot i (template 10 item add-ons);
 * they go to `extra.itemAddons` (one list per piece), only when any is set.
 */
export function boxSelection(info, slots, extras = {}, spotAddons = []) {
  const groups = JSON.parse(JSON.stringify(extras.groups || {}));
  const itemAddons = {};
  info.kinds.forEach((gid, i) => {
    const id = slots[i];
    if (!id) return;
    groups[gid] = groups[gid] || {};
    groups[gid][id] = (groups[gid][id] || 0) + 1;
    const offered = new Set(spotAddonChoices(info, gid, id).map((a) => a.id));
    const chosen = [...new Set((spotAddons[i] || []).map(String))].filter((a) => offered.has(a)).sort();
    if (!chosen.length) return;
    itemAddons[gid] = itemAddons[gid] || {};
    (itemAddons[gid][id] = itemAddons[gid][id] || []).push(chosen);
  });
  const sel = { sizeId: null, addonIds: [...(extras.addonIds || [])], removalIds: [], groups };
  const normalized = normalizeItemAddons(itemAddons);
  if (normalized) sel.extra = { itemAddons: normalized };
  return sel;
}

/** Today's opening hours ("12:00–23:00") from workingHours rows, or "". */
export function todaysHours(workingHours) {
  const day = new Date().toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
  const row = (workingHours || []).find((r) => String(r.days || "").toLowerCase().split(",").map((d) => d.trim()).includes(day));
  if (!row) return "";
  return `${String(row.start_time || "").slice(0, 5)}–${String(row.end_time || "").slice(0, 5)}`;
}

/** Split "Three pizzas. Triple pleasure." into a plain line and an italic line. */
export function splitHeadline(text) {
  const m = String(text || "").trim().match(/^(.+?[.!?؟])\s+(.+)$/);
  return m ? [m[1], m[2]] : [String(text || "").trim(), ""];
}

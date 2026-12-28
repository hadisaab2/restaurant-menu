import { v4 as uuidv4 } from "uuid";
import { normalizeBoxAddonPrice, normalizeItemAddons } from "./itemAddons";

export const PRODUCT_OPTIONS_VERSION = 2;

/** @typedef {{ id: string, labelEn: string, labelAr: string, priceModifier: number|string }} SizeOption (priceModifier = unit price; 0/empty uses product list price) */
/** @typedef {{ id: string, labelEn: string, labelAr: string, priceModifier: number|string }} AddonOption */
/** @typedef {{ id: string, labelEn: string, labelAr: string }} RemovalOption */

/**
 * Option groups (builder steps, or "Choose a sauce" sections). Optional: a
 * product without `groups` behaves exactly as before.
 * @typedef {{ id: string, labelEn: string, labelAr: string, priceModifier: number|string, maxQty: number, art?: string, imageUrl?: string }} GroupItem
 * @typedef {{ id: string, labelEn: string, labelAr: string, type: 'single'|'multi', required: boolean, max: number|null, items: GroupItem[], count?: number, source?: GroupSource }} OptionGroup
 * @typedef {{ enabled: boolean, kind: 'burger'|'pizza'|'drink'|'crepe'|'box'|'generic' }} BuilderConfig
 *
 * Box products (template 10 "Pizza Box"), both keys optional:
 * - `count`: the group needs exactly this many pieces in total (2× Margherita
 *   + 1× Pepperoni = 3). Repeats are allowed up to `count`.
 * - `source`: the group's items are the products of a category instead of its
 *   own `items` list (see linkedGroups.js). `exclude` hides some products.
 * - `source.also`: [{ categoryId, shape? }] more categories for the same spots
 *   (a spot that takes a pizza or a panuozzo); `shape` is that category's shape.
 * - `shape: "rect"`: the box draws this group's spots as rectangles (a
 *   sandwich such as a panuozzo) instead of round pizza wells.
 * @typedef {{ categoryId: number, exclude?: number[] }} GroupSource
 */

/**
 * @typedef {{
 *   version: number,
 *   sizes: SizeOption[],
 *   addons: AddonOption[],
 *   removals: RemovalOption[],
 *   groups?: OptionGroup[],
 *   builder?: BuilderConfig
 * }} ProductOptionsV2
 */

export const BUILDER_KINDS = ["burger", "pizza", "drink", "crepe", "box", "generic"];

/** A price ≥ 0, or null when empty / invalid. */
export function normalizeBoxPrice(value) {
  if (value === "" || value == null) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}

const positiveInt = (value) => (Number(value) > 0 ? Math.floor(Number(value)) : null);

/** Valid `source` or null. */
export function normalizeGroupSource(source) {
  if (!source || typeof source !== "object") return null;
  const categoryId = positiveInt(source.categoryId);
  if (!categoryId) return null;
  const exclude = Array.isArray(source.exclude)
    ? [...new Set(source.exclude.map(positiveInt).filter(Boolean))]
    : [];
  const out = exclude.length ? { categoryId, exclude } : { categoryId };
  // More categories the same spots take choices from (a spot for a pizza OR a panuozzo).
  const seen = new Set([categoryId]);
  const also = (Array.isArray(source.also) ? source.also : [])
    .map((a) => ({ categoryId: positiveInt(a?.categoryId), shape: a?.shape === "rect" ? "rect" : undefined }))
    .filter((a) => a.categoryId && !seen.has(a.categoryId) && seen.add(a.categoryId))
    .map((a) => (a.shape ? a : { categoryId: a.categoryId }));
  if (also.length) out.also = also;
  return out;
}

export function emptyOptions() {
  return {
    version: PRODUCT_OPTIONS_VERSION,
    sizes: [],
    addons: [],
    removals: [],
  };
}

export function ensureOptionIds(options) {
  const normalizePriceModifier = (value) => {
    if (value === "") return "";
    return Number(value) || 0;
  };

  const next = {
    version: PRODUCT_OPTIONS_VERSION,
    sizes: (options.sizes || []).map((s) => ({
      ...s,
      id: s.id || uuidv4(),
      labelEn: String(s.labelEn ?? ""),
      labelAr: String(s.labelAr ?? ""),
      priceModifier: normalizePriceModifier(s.priceModifier),
      priceMode: s.priceMode || "absolute",
    })),
    addons: (options.addons || []).map((a) => {
      const addon = {
        ...a,
        id: a.id || uuidv4(),
        labelEn: String(a.labelEn ?? ""),
        labelAr: String(a.labelAr ?? ""),
        priceModifier: normalizePriceModifier(a.priceModifier),
      };
      // Price when the product is picked inside a box (template 10); only kept when valid.
      delete addon.boxPriceModifier;
      const boxPrice = normalizeBoxAddonPrice(a.boxPriceModifier);
      if (boxPrice != null) addon.boxPriceModifier = boxPrice;
      return addon;
    }),
    removals: (options.removals || []).map((r) => ({
      ...r,
      id: r.id || uuidv4(),
      labelEn: String(r.labelEn ?? ""),
      labelAr: String(r.labelAr ?? ""),
    })),
  };
  // New keys are only written when present, so existing products serialize
  // exactly as before.
  if (Array.isArray(options.groups)) {
    next.groups = options.groups.map((g) => {
      const group = {
        ...g,
        id: g.id || uuidv4(),
        labelEn: String(g.labelEn ?? ""),
        labelAr: String(g.labelAr ?? ""),
        type: g.type === "single" ? "single" : "multi",
        required: Boolean(g.required),
        max: Number(g.max) > 0 ? Math.floor(Number(g.max)) : null,
        items: (g.items || []).map((it) => ({
          ...it,
          id: it.id || uuidv4(),
          labelEn: String(it.labelEn ?? ""),
          labelAr: String(it.labelAr ?? ""),
          priceModifier: normalizePriceModifier(it.priceModifier),
          maxQty: Math.max(1, Math.floor(Number(it.maxQty) || 1)),
        })),
      };
      // Box keys are only kept when valid, so other groups serialize as before.
      delete group.count;
      delete group.source;
      delete group.shape;
      const count = positiveInt(g.count);
      if (count) group.count = count;
      const source = normalizeGroupSource(g.source);
      if (source) group.source = source;
      if (g.shape === "rect") group.shape = "rect";
      return group;
    });
  }
  // Price of this item when a customer puts it in a box priced by its contents (template 10).
  const boxPrice = normalizeBoxPrice(options.boxPrice);
  if (boxPrice != null) next.boxPrice = boxPrice;
  // Offered only inside boxes (e.g. a mini pizza): template 10 leaves it out of the menu.
  if (options.boxOnly === true) next.boxOnly = true;
  if (options.builder && typeof options.builder === "object") {
    next.builder = {
      ...options.builder,
      enabled: Boolean(options.builder.enabled),
      kind: BUILDER_KINDS.includes(options.builder.kind) ? options.builder.kind : "generic",
    };
  }
  return next;
}

/**
 * @param {string|null|undefined} jsonString
 * @returns {{ kind: 'empty' } | { kind: 'v2', data: ProductOptionsV2 } | { kind: 'legacy', data: object } | { kind: 'invalid' }}
 */
export function parseFormJsonString(jsonString) {
  if (jsonString == null || String(jsonString).trim() === "") {
    return { kind: "empty" };
  }
  let raw;
  try {
    raw = JSON.parse(jsonString);
  } catch {
    return { kind: "invalid" };
  }
  if (!raw || typeof raw !== "object") {
    return { kind: "invalid" };
  }
  if (raw.version === PRODUCT_OPTIONS_VERSION && Array.isArray(raw.sizes) && Array.isArray(raw.addons) && Array.isArray(raw.removals)) {
    return { kind: "v2", data: ensureOptionIds(raw) };
  }
  if (Array.isArray(raw.components)) {
    return { kind: "legacy", data: raw };
  }
  return { kind: "invalid" };
}

/** @param {ProductOptionsV2} options */
export function hasAnyOptions(options) {
  if (!options) return false;
  return (
    (options.sizes && options.sizes.length > 0) ||
    (options.addons && options.addons.length > 0) ||
    (options.removals && options.removals.length > 0) ||
    (options.groups && options.groups.some((g) => (g.items && g.items.length > 0) || (g.source && g.source.categoryId)))
  );
}

/** Total pieces picked in one group (2× Margherita + 1× Pepperoni = 3). */
export function groupPickedTotal(selection, groupId) {
  return Object.values(selection?.groups?.[groupId] || {}).reduce(
    (sum, q) => sum + Math.max(0, Math.floor(Number(q) || 0)),
    0
  );
}

/** True when the product should open the visual builder. */
export function isBuilderOptions(options) {
  return Boolean(options?.builder?.enabled && options.groups?.length);
}

/** @param {object} formData */
export function isV2Selection(formData) {
  if (!formData || typeof formData !== "object") return false;
  return (
    Object.prototype.hasOwnProperty.call(formData, "sizeId") ||
    Array.isArray(formData.addonIds) ||
    Array.isArray(formData.removalIds) ||
    (formData.groups !== null && typeof formData.groups === "object")
  );
}

export function emptySelection() {
  return {
    sizeId: null,
    addonIds: [],
    removalIds: [],
  };
}

const sortedObject = (obj) =>
  Object.keys(obj)
    .sort()
    .reduce((acc, k) => {
      acc[k] = obj[k];
      return acc;
    }, {});

/**
 * Stable order for cart deduplication. `groups` / `extra` are only added when
 * they hold something, so selections without them normalize exactly as before.
 */
export function normalizeV2Selection(selection) {
  if (!isV2Selection(selection)) return selection;
  const out = {
    sizeId: selection.sizeId ?? null,
    addonIds: [...(selection.addonIds || [])].filter(Boolean).sort(),
    removalIds: [...(selection.removalIds || [])].filter(Boolean).sort(),
  };
  if (selection.groups && typeof selection.groups === "object") {
    const groups = {};
    Object.keys(selection.groups).forEach((gid) => {
      const picks = {};
      Object.entries(selection.groups[gid] || {}).forEach(([iid, qty]) => {
        const q = Math.floor(Number(qty) || 0);
        if (q > 0) picks[iid] = q;
      });
      if (Object.keys(picks).length) groups[gid] = sortedObject(picks);
    });
    if (Object.keys(groups).length) out.groups = sortedObject(groups);
  }
  if (selection.extra && typeof selection.extra === "object" && Object.keys(selection.extra).length) {
    const extra = JSON.parse(JSON.stringify(selection.extra));
    // Add-ons on box items: stable order, empty → left out.
    if ("itemAddons" in extra) {
      const itemAddons = normalizeItemAddons(extra.itemAddons);
      if (itemAddons) extra.itemAddons = itemAddons;
      else delete extra.itemAddons;
    }
    if (Object.keys(extra).length) out.extra = extra;
  }
  return out;
}

/** Quantity picked for one item of a group (0 when not picked). */
export function groupItemQty(selection, groupId, itemId) {
  return Math.floor(Number(selection?.groups?.[groupId]?.[itemId]) || 0);
}

/**
 * Return a new selection with one group item's quantity changed. Respects the
 * group type (single replaces), the group's max distinct picks and the item's
 * maxQty. Returns the selection unchanged when the change is not allowed.
 */
export function setGroupItemQty(selection, group, item, qty) {
  const base = isV2Selection(selection) ? selection : emptySelection();
  const groups = { ...(base.groups || {}) };
  const current = { ...(groups[group.id] || {}) };
  const next = Math.max(0, Math.min(Math.max(1, Number(item.maxQty) || 1), Math.floor(Number(qty) || 0)));

  if (group.type === "single") {
    groups[group.id] = next > 0 ? { [item.id]: 1 } : {};
  } else {
    const picked = Object.keys(current).filter((k) => current[k] > 0);
    if (!current[item.id] && next > 0 && group.max && picked.length >= group.max) return base;
    // Box groups: never more pieces in total than `count`.
    if (group.count) {
      const others = groupPickedTotal({ groups: { [group.id]: current } }, group.id) - (Number(current[item.id]) || 0);
      if (others + next > group.count) return base;
    }
    if (next > 0) current[item.id] = next;
    else delete current[item.id];
    groups[group.id] = current;
  }
  return { ...base, groups };
}

/**
 * Serialize options for API (admin save).
 * @param {ProductOptionsV2} options
 */
export function serializeOptions(options) {
  const normalized = ensureOptionIds(options);
  return JSON.stringify(normalized);
}

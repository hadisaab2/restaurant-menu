import { v4 as uuidv4 } from "uuid";

export const PRODUCT_OPTIONS_VERSION = 2;

/** @typedef {{ id: string, labelEn: string, labelAr: string, priceModifier: number|string }} SizeOption (priceModifier = unit price; 0/empty uses product list price) */
/** @typedef {{ id: string, labelEn: string, labelAr: string, priceModifier: number|string }} AddonOption */
/** @typedef {{ id: string, labelEn: string, labelAr: string }} RemovalOption */

/**
 * Option groups (builder steps, or "Choose a sauce" sections). Optional: a
 * product without `groups` behaves exactly as before.
 * @typedef {{ id: string, labelEn: string, labelAr: string, priceModifier: number|string, maxQty: number, art?: string, imageUrl?: string }} GroupItem
 * @typedef {{ id: string, labelEn: string, labelAr: string, type: 'single'|'multi', required: boolean, max: number|null, items: GroupItem[] }} OptionGroup
 * @typedef {{ enabled: boolean, kind: 'burger'|'pizza'|'drink'|'crepe'|'generic' }} BuilderConfig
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

export const BUILDER_KINDS = ["burger", "pizza", "drink", "crepe", "generic"];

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
    addons: (options.addons || []).map((a) => ({
      ...a,
      id: a.id || uuidv4(),
      labelEn: String(a.labelEn ?? ""),
      labelAr: String(a.labelAr ?? ""),
      priceModifier: normalizePriceModifier(a.priceModifier),
    })),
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
    next.groups = options.groups.map((g) => ({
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
    }));
  }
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
    (options.groups && options.groups.some((g) => g.items && g.items.length > 0))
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
    out.extra = JSON.parse(JSON.stringify(selection.extra));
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

import { v4 as uuidv4 } from "uuid";
import { ensureOptionIds, normalizeBoxPrice } from "./schema";

/**
 * Dashboard helpers for box products (template 10 "Pizza Box").
 *
 * A box is a product with `builder: { enabled: true, kind: "box" }` whose
 * "parts" are option groups linked to a category: "2 pizzas from Classic
 * Pizzas" + "1 panuozzo from Panuozzi". Groups without a link (none are
 * created by this editor) are left alone.
 */

export function isBoxProduct(options) {
  return Boolean(options?.builder?.enabled && options.builder.kind === "box");
}

/** A part = a group the box editor manages (linked to a category, or a new one being set up). */
export function isBoxPart(group) {
  return Boolean(group && (group.source || group.boxPart));
}

export function boxParts(options) {
  return (options?.groups || []).filter(isBoxPart);
}

export function newBoxPart(index = 0) {
  const first = index === 0;
  return {
    id: uuidv4(),
    labelEn: first ? "Pizzas" : "",
    labelAr: first ? "بيتزا" : "",
    type: "multi",
    required: true,
    max: null,
    count: first ? 3 : 1,
    items: [],
    // Marks a part whose category isn't chosen yet; dropped once the source is set.
    boxPart: true,
  };
}

function withParts(options, parts) {
  const others = (options.groups || []).filter((g) => !isBoxPart(g));
  const groups = [...parts.map(cleanPart), ...others];
  const next = { ...options, groups };
  if (!groups.length) delete next.groups;
  return ensureOptionIds(next);
}

function cleanPart(part) {
  if (!part.source) return part;
  const { boxPart, ...rest } = part;
  return rest;
}

export function enableBox(options) {
  const parts = boxParts(options);
  return withParts(
    { ...options, builder: { ...(options.builder || {}), enabled: true, kind: "box" } },
    parts.length ? parts : [newBoxPart(0)]
  );
}

/** Turn the box off: the builder and the linked parts go; other groups stay. */
export function disableBox(options) {
  const next = { ...options };
  if (next.builder?.kind === "box") delete next.builder;
  return withParts(next, []);
}

export function addBoxPart(options) {
  const parts = boxParts(options);
  return withParts(options, [...parts, newBoxPart(parts.length)]);
}

export function removeBoxPart(options, partId) {
  return withParts(options, boxParts(options).filter((p) => p.id !== partId));
}

/**
 * @param {object} patch any of labelEn, labelAr, count, shape ("round"|"rect"),
 *   categoryId (resets exclude), exclude (product ids),
 *   also ([{ categoryId, shape? }]: more categories the same spots take, e.g. panuozzi next to pizzas)
 */
export function updateBoxPart(options, partId, patch) {
  const parts = boxParts(options).map((p) => {
    if (p.id !== partId) return p;
    const next = { ...p };
    if ("labelEn" in patch) next.labelEn = patch.labelEn;
    if ("labelAr" in patch) next.labelAr = patch.labelAr;
    if ("count" in patch) next.count = patch.count;
    if ("shape" in patch) {
      if (patch.shape === "rect") next.shape = "rect";
      else delete next.shape;
    }
    if ("categoryId" in patch) {
      const also = (p.source?.also || []).filter((a) => String(a.categoryId) !== String(patch.categoryId));
      next.source = patch.categoryId ? { categoryId: patch.categoryId, ...(also.length ? { also } : {}) } : null;
      if (!next.source) next.boxPart = true;
    }
    if ("also" in patch && next.source) {
      const also = (patch.also || []).filter((a) => a && a.categoryId && String(a.categoryId) !== String(next.source.categoryId));
      const { also: _old, ...rest } = next.source;
      next.source = also.length ? { ...rest, also } : rest;
    }
    if ("exclude" in patch && next.source) {
      next.source = { ...next.source, exclude: patch.exclude };
    }
    // A part keeps its marker until it is linked, so ensureOptionIds can't lose it.
    if (!next.source) next.boxPart = true;
    return next;
  });
  return withParts(options, parts);
}

/** Dip cups always served in the box (0–6; 0 = none). Shown inside the box, not a choice. */
export function boxDips(options) {
  return Math.min(6, Math.max(0, Math.floor(Number(options?.builder?.dips) || 0)));
}

export function setBoxDips(options, n) {
  const builder = { ...(options.builder || {}) };
  const dips = Math.min(6, Math.max(0, Math.floor(Number(n) || 0)));
  if (dips) builder.dips = dips;
  else delete builder.dips;
  return { ...options, builder };
}

/** Box price = the sum of what's inside (each item's "price inside a box") instead of the product price. */
export function boxPricedByItems(options) {
  return options?.builder?.priceBy === "items";
}

export function setBoxPricedByItems(options, on) {
  const builder = { ...(options.builder || {}) };
  if (on) builder.priceBy = "items";
  else delete builder.priceBy;
  return { ...options, builder };
}

/** "Price inside a box" of a non-box product (null = none set). */
export function itemBoxPrice(options) {
  return normalizeBoxPrice(options?.boxPrice);
}

export function setItemBoxPrice(options, value) {
  const next = { ...options };
  const price = normalizeBoxPrice(value);
  if (price == null) delete next.boxPrice;
  else next.boxPrice = price;
  return next;
}

/** True when the item is offered only inside boxes, not on its own in the menu. */
export function itemBoxOnly(options) {
  return options?.boxOnly === true;
}

export function setItemBoxOnly(options, on) {
  const next = { ...options };
  if (on) next.boxOnly = true;
  else delete next.boxOnly;
  return next;
}

/**
 * What still blocks saving a box product, as short sentences for the owner.
 * Empty for products that aren't boxes.
 */
export function boxProblems(options, categories = []) {
  if (!isBoxProduct(options)) return [];
  const parts = boxParts(options);
  if (!parts.length) return ["Add at least one part to the box."];
  const problems = [];
  parts.forEach((p, i) => {
    const name = p.labelEn || p.labelAr || `Part ${i + 1}`;
    if (!String(p.labelEn || p.labelAr || "").trim()) problems.push(`Part ${i + 1} needs a name.`);
    if (!(Number(p.count) > 0)) problems.push(`"${name}" needs how many pieces go in the box.`);
    if (!p.source?.categoryId) problems.push(`"${name}" needs the category its choices come from.`);
    else if (categories.length && !categories.some((c) => String(c.id) === String(p.source.categoryId)))
      problems.push(`"${name}" is linked to a category that no longer exists.`);
  });
  return [...problems, ...extraProblems(options)];
}

/* ── Extra choices inside a box (e.g. "Dips: pick up to 3") ──────────────────
 * Ordinary option groups with their own items (no count, no category link). The
 * theme shows them under the box spots; each item may carry an extra price. */

export function boxExtras(options) {
  return (options?.groups || []).filter((g) => !isBoxPart(g));
}

function withExtras(options, extras) {
  const groups = [...boxParts(options).map(cleanPart), ...extras];
  const next = { ...options, groups };
  if (!groups.length) delete next.groups;
  return ensureOptionIds(next);
}

export function newExtraGroup() {
  return { id: uuidv4(), labelEn: "", labelAr: "", type: "multi", required: false, max: 3, items: [] };
}

export function addExtraGroup(options) {
  return withExtras(options, [...boxExtras(options), newExtraGroup()]);
}

export function removeExtraGroup(options, groupId) {
  return withExtras(options, boxExtras(options).filter((g) => g.id !== groupId));
}

/** @param {object} patch any of labelEn, labelAr, required, max ("" = no limit) */
export function updateExtraGroup(options, groupId, patch) {
  return withExtras(
    options,
    boxExtras(options).map((g) => (g.id === groupId ? { ...g, ...patch } : g))
  );
}

/** items: "add" | { remove: itemId } | { id: itemId, ...fields } */
export function editExtraItem(options, groupId, change) {
  return withExtras(
    options,
    boxExtras(options).map((g) => {
      if (g.id !== groupId) return g;
      let items = g.items || [];
      if (change === "add") items = [...items, { labelEn: "", labelAr: "", priceModifier: 0, maxQty: 1 }];
      else if (change.remove) items = items.filter((it) => it.id !== change.remove);
      else items = items.map((it) => (it.id === change.id ? { ...it, ...change } : it));
      return { ...g, items };
    })
  );
}

/** Problems of the extra choices, added to boxProblems. */
function extraProblems(options) {
  const problems = [];
  boxExtras(options).forEach((g, i) => {
    const name = g.labelEn || g.labelAr || `Extra choice ${i + 1}`;
    if (!String(g.labelEn || g.labelAr || "").trim()) problems.push(`Extra choice ${i + 1} needs a name.`);
    if (!(g.items || []).length) problems.push(`"${name}" needs at least one option.`);
    if ((g.items || []).some((it) => !String(it.labelEn || it.labelAr || "").trim())) problems.push(`Every option in "${name}" needs a name.`);
  });
  return problems;
}

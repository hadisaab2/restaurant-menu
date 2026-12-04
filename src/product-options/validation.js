import { emptySelection, groupPickedTotal } from "./schema";

/**
 * @param {import('./schema').ProductOptionsV2} options
 * @param {ReturnType<import('./schema').emptySelection>} selection
 * @returns {Record<string, string>}
 */
export function validateSelection(options, selection) {
  const errors = {};
  const sel = selection || emptySelection();

  if (options?.sizes?.length > 0) {
    if (!sel.sizeId) {
      errors.size = "required";
    } else if (!options.sizes.some((s) => s.id === sel.sizeId)) {
      errors.size = "invalid";
    }
  }

  // Option groups: required groups need a pick, multi groups respect `max`.
  (options?.groups || []).forEach((group) => {
    const picks = sel.groups?.[group.id] || {};
    const picked = Object.keys(picks).filter((k) => Number(picks[k]) > 0);
    if (group.required && picked.length === 0) errors[`group_${group.id}`] = "required";
    else if (group.max && picked.length > group.max) errors[`group_${group.id}`] = "too_many";
    // Box groups need exactly `count` pieces.
    else if (group.count) {
      const total = groupPickedTotal(sel, group.id);
      if (total < group.count) errors[`group_${group.id}`] = "not_enough";
      else if (total > group.count) errors[`group_${group.id}`] = "too_many";
    }
  });

  return errors;
}

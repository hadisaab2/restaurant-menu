import {
  ensureOptionIds,
  serializeOptions,
  parseFormJsonString,
  hasAnyOptions,
  isBuilderOptions,
  isV2Selection,
  normalizeV2Selection,
  groupItemQty,
  setGroupItemQty,
} from "../schema";
import { computeUnitPrice } from "../pricing";
import { validateSelection } from "../validation";
import { cartItemFormDataToLines, formatCartItemOptionsForOrderMessage } from "../cartLabels";

// A product saved before option groups existed.
const LEGACY_V2 = {
  version: 2,
  sizes: [{ id: "s1", labelEn: "Large", labelAr: "كبير", priceModifier: 3, priceMode: "delta" }],
  addons: [{ id: "a1", labelEn: "Cheese", labelAr: "جبنة", priceModifier: 1 }],
  removals: [{ id: "r1", labelEn: "Onion", labelAr: "بصل" }],
};

const BURGER = {
  version: 2,
  sizes: [],
  addons: [],
  removals: [],
  builder: { enabled: true, kind: "burger" },
  groups: [
    { id: "bun", labelEn: "Bun", labelAr: "خبز", type: "single", required: true, items: [
      { id: "brioche", labelEn: "Brioche", priceModifier: 0 },
      { id: "charcoal", labelEn: "Charcoal", priceModifier: 1 },
    ] },
    { id: "patty", labelEn: "Patties", labelAr: "لحم", type: "multi", required: true, items: [
      { id: "beef", labelEn: "Smash beef", labelAr: "لحم مدقوق", priceModifier: 3.5, maxQty: 4 },
    ] },
    { id: "sauce", labelEn: "Sauces", type: "multi", max: 2, items: [
      { id: "ketchup", labelEn: "Ketchup", priceModifier: 0 },
      { id: "mayo", labelEn: "Mayo", priceModifier: 0 },
      { id: "bbq", labelEn: "BBQ", priceModifier: 0 },
    ] },
  ],
};

describe("backward compatibility (nothing changes for existing products)", () => {
  test("old options serialize exactly as before — no new keys", () => {
    const out = JSON.parse(serializeOptions(LEGACY_V2));
    expect(Object.keys(out).sort()).toEqual(["addons", "removals", "sizes", "version"]);
  });

  test("old selections normalize to the same shape", () => {
    expect(normalizeV2Selection({ sizeId: "s1", addonIds: ["b", "a"], removalIds: [] })).toEqual({
      sizeId: "s1", addonIds: ["a", "b"], removalIds: [],
    });
  });

  test("old pricing is unchanged", () => {
    expect(computeUnitPrice("10", LEGACY_V2, { sizeId: "s1", addonIds: ["a1"], removalIds: [] })).toBe("14");
  });

  test("old cart lines produce the same WhatsApp text (one colon after each heading)", () => {
    const item = { formData: { sizeId: "s1", addonIds: ["a1"], removalIds: ["r1"] }, form_json: JSON.stringify(LEGACY_V2) };
    expect(formatCartItemOptionsForOrderMessage(item, "en")).toBe(
      "    *Size:*\n      - Large\n    *Add ons:*\n      - Cheese\n    *Remove:*\n      - Onion\n"
    );
  });
});

describe("option groups", () => {
  test("groups and builder survive parsing", () => {
    const parsed = parseFormJsonString(JSON.stringify(BURGER));
    expect(parsed.kind).toBe("v2");
    expect(parsed.data.groups).toHaveLength(3);
    expect(parsed.data.groups[1].items[0].maxQty).toBe(4);
    expect(parsed.data.groups[0].items[0].maxQty).toBe(1);
    expect(isBuilderOptions(parsed.data)).toBe(true);
    expect(hasAnyOptions(parsed.data)).toBe(true);
  });

  test("unknown builder kinds fall back to generic", () => {
    expect(ensureOptionIds({ ...BURGER, builder: { enabled: true, kind: "sushi" } }).builder.kind).toBe("generic");
  });

  test("single groups replace, multi groups clamp to maxQty and respect max", () => {
    const [bun, patty, sauce] = ensureOptionIds(BURGER).groups;
    let sel = setGroupItemQty(undefined, bun, bun.items[0], 1);
    sel = setGroupItemQty(sel, bun, bun.items[1], 1);
    expect(sel.groups.bun).toEqual({ charcoal: 1 });

    sel = setGroupItemQty(sel, patty, patty.items[0], 9);
    expect(groupItemQty(sel, "patty", "beef")).toBe(4);

    sel = setGroupItemQty(sel, sauce, sauce.items[0], 1);
    sel = setGroupItemQty(sel, sauce, sauce.items[1], 1);
    const blocked = setGroupItemQty(sel, sauce, sauce.items[2], 1);
    expect(Object.keys(blocked.groups.sauce)).toEqual(["ketchup", "mayo"]);
    expect(isV2Selection(sel)).toBe(true);
  });

  test("price = base + group items × quantity", () => {
    const opts = ensureOptionIds(BURGER);
    const sel = { sizeId: null, addonIds: [], removalIds: [], groups: { bun: { charcoal: 1 }, patty: { beef: 2 } } };
    expect(computeUnitPrice("4", opts, sel)).toBe("12");
  });

  test("required groups and max are validated", () => {
    const opts = ensureOptionIds(BURGER);
    expect(validateSelection(opts, { groups: { bun: { brioche: 1 } } })).toEqual({ group_patty: "required" });
    expect(validateSelection(opts, { groups: { bun: { brioche: 1 }, patty: { beef: 1 }, sauce: { ketchup: 1, mayo: 1, bbq: 1 } } })).toEqual({
      group_sauce: "too_many",
    });
  });

  test("normalization drops zero quantities and sorts keys for cart matching", () => {
    const a = normalizeV2Selection({ groups: { patty: { beef: 2 }, bun: { brioche: 1, charcoal: 0 } } });
    const b = normalizeV2Selection({ groups: { bun: { brioche: 1 }, patty: { beef: 2 } } });
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  test("cart + WhatsApp lines show quantities and pizza halves, in both languages", () => {
    const pizza = {
      version: 2, sizes: [], addons: [], removals: [],
      groups: [{ id: "top", labelEn: "Toppings", labelAr: "إضافات", type: "multi", items: [{ id: "pep", labelEn: "Pepperoni", labelAr: "ببروني", maxQty: 2 }] }],
    };
    const item = { formData: { groups: { top: { pep: 2 } }, extra: { halves: { pep: "left" } } }, form_json: JSON.stringify(pizza) };
    expect(cartItemFormDataToLines(item, "en")).toEqual([
      { type: "heading", text: "Toppings:" },
      { type: "line", key: "group_top_pep", text: "2× Pepperoni (left half)" },
    ]);
    expect(cartItemFormDataToLines(item, "ar")[1].text).toBe("2× ببروني (النصف الأيسر)");
  });
});

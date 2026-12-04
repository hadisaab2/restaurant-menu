import {
  ensureOptionIds,
  serializeOptions,
  parseFormJsonString,
  hasAnyOptions,
  isBuilderOptions,
  setGroupItemQty,
  groupPickedTotal,
  emptySelection,
} from "../schema";
import { computeUnitPrice } from "../pricing";
import { validateSelection } from "../validation";
import { materializeLinkedGroups, hasLinkedGroups, linkableProducts } from "../linkedGroups";
import { formatCartItemOptionsForOrderMessage } from "../cartLabels";

const CATEGORIES = [
  {
    id: 10,
    products: [
      { id: 101, en_name: "Margherita", ar_name: "مارغريتا", priority: 3, images: [{ id: 1, url: "m.webp" }], new_cover_id: 1 },
      { id: 102, en_name: "Pepperoni", ar_name: "بيبروني", priority: 2, images: [] },
      { id: 103, en_name: "Pesto", ar_name: "بيستو", priority: 1, images: [] },
      { id: 104, en_name: "Hidden", hide: 1 },
      { id: 105, en_name: "Sold out", out_of_stock: true },
      { id: 106, en_name: "Soon", coming_soon: 1 },
      { id: 107, en_name: "Deleted", is_deleted: 1 },
    ],
  },
  { id: 20, products: [{ id: 201, en_name: "Panuozzo Caprese" }, { id: 202, en_name: "Panuozzo Pollo" }] },
];

const TRIO = {
  version: 2,
  sizes: [],
  addons: [],
  removals: [],
  builder: { enabled: true, kind: "box" },
  groups: [{ id: "pz", labelEn: "Pizzas", labelAr: "بيتزا", type: "multi", required: true, count: 3, source: { categoryId: 10 }, items: [] }],
};

const DUO_PANUOZZO = {
  ...TRIO,
  groups: [
    { id: "pz", labelEn: "Pizzas", type: "multi", required: true, count: 2, source: { categoryId: 10, exclude: [103] }, items: [] },
    { id: "pn", labelEn: "Panuozzo", type: "multi", required: true, count: 1, source: { categoryId: 20 }, items: [] },
  ],
};

describe("box options in the schema", () => {
  test("box kind, count and source survive a save/load round trip", () => {
    const parsed = parseFormJsonString(serializeOptions(DUO_PANUOZZO));
    expect(parsed.kind).toBe("v2");
    expect(parsed.data.builder.kind).toBe("box");
    expect(parsed.data.groups[0].count).toBe(2);
    expect(parsed.data.groups[0].source).toEqual({ categoryId: 10, exclude: [103] });
    expect(parsed.data.groups[1].source).toEqual({ categoryId: 20 });
  });

  test("invalid count/source are dropped, other groups serialize as before", () => {
    const out = ensureOptionIds({
      version: 2, sizes: [], addons: [], removals: [],
      groups: [{ id: "g", labelEn: "Sauce", count: 0, source: { categoryId: "x" }, items: [] }],
    });
    expect(out.groups[0]).not.toHaveProperty("count");
    expect(out.groups[0]).not.toHaveProperty("source");
  });

  test("a linked group with no own items still counts as options and opens the builder", () => {
    const opts = ensureOptionIds(TRIO);
    expect(hasAnyOptions(opts)).toBe(true);
    expect(isBuilderOptions(opts)).toBe(true);
  });
});

describe("linked groups", () => {
  test("items come from the category: hidden, sold out, coming soon and deleted are left out", () => {
    const opts = materializeLinkedGroups(ensureOptionIds(TRIO), CATEGORIES);
    expect(opts.groups[0].items.map((i) => i.labelEn)).toEqual(["Margherita", "Pepperoni", "Pesto"]);
    expect(opts.groups[0].items[0]).toMatchObject({ id: "101", productId: 101, priceModifier: 0, maxQty: 3 });
    expect(opts.groups[0].items[0].imageUrl).toMatch(/m\.webp$/);
  });

  test("exclude and a second category for the panuozzo slot", () => {
    const opts = materializeLinkedGroups(ensureOptionIds(DUO_PANUOZZO), CATEGORIES);
    expect(opts.groups[0].items.map((i) => i.id)).toEqual(["101", "102"]);
    expect(opts.groups[1].items.map((i) => i.id)).toEqual(["201", "202"]);
  });

  test("a coming-soon category gives no items; unknown category gives none", () => {
    expect(linkableProducts({ coming_soon: 1, products: CATEGORIES[0].products })).toEqual([]);
    const opts = materializeLinkedGroups(ensureOptionIds({ ...TRIO, groups: [{ ...TRIO.groups[0], source: { categoryId: 999 } }] }), CATEGORIES);
    expect(opts.groups[0].items).toEqual([]);
  });

  test("products without linked groups are returned unchanged", () => {
    const plain = { version: 2, sizes: [], addons: [], removals: [] };
    expect(hasLinkedGroups(plain)).toBe(false);
    expect(materializeLinkedGroups(plain, CATEGORIES)).toBe(plain);
  });
});

describe("box picking, price and validation", () => {
  const opts = materializeLinkedGroups(ensureOptionIds(TRIO), CATEGORIES);
  const group = opts.groups[0];
  const item = (id) => group.items.find((i) => i.id === id);

  test("repeats are allowed but never more than `count` pieces in total", () => {
    let sel = emptySelection();
    sel = setGroupItemQty(sel, group, item("101"), 2);
    sel = setGroupItemQty(sel, group, item("102"), 1);
    expect(groupPickedTotal(sel, "pz")).toBe(3);
    const blocked = setGroupItemQty(sel, group, item("103"), 1);
    expect(blocked).toBe(sel);
    // Lowering one is always allowed
    expect(groupPickedTotal(setGroupItemQty(sel, group, item("101"), 1), "pz")).toBe(2);
  });

  test("needs exactly `count` pieces", () => {
    let sel = setGroupItemQty(emptySelection(), group, item("101"), 2);
    expect(validateSelection(opts, sel).group_pz).toBe("not_enough");
    sel = setGroupItemQty(sel, group, item("103"), 1);
    expect(validateSelection(opts, sel)).toEqual({});
    expect(validateSelection(opts, emptySelection()).group_pz).toBe("required");
    const tooMany = { ...sel, groups: { pz: { 101: 3, 102: 1 } } };
    expect(validateSelection(opts, tooMany).group_pz).toBe("too_many");
  });

  test("the box price is the product price: linked pizzas add nothing", () => {
    const sel = { ...emptySelection(), groups: { pz: { 101: 2, 102: 1 } } };
    expect(computeUnitPrice(12, opts, sel)).toBe("12");
  });

  test("the WhatsApp message names the pizzas from the stored cart form_json", () => {
    const line = { form_json: serializeOptions(opts), formData: { ...emptySelection(), groups: { pz: { 101: 2, 102: 1 } } } };
    const text = formatCartItemOptionsForOrderMessage(line, "en");
    expect(text).toContain("2× Margherita");
    expect(text).toContain("Pepperoni");
    expect(formatCartItemOptionsForOrderMessage(line, "ar")).toContain("مارغريتا");
  });
});

describe("addToCart keeps box picks", () => {
  // eslint-disable-next-line global-require
  const { addToCart } = require("../../redux/cart/cartActions");

  test("option-group picks reach the cart line", () => {
    const sel = { ...emptySelection(), groups: { pz: { 101: 2, 102: 1 } } };
    const { item } = addToCart("r", { id: 1 }, 1, sel, 12, "", undefined).payload;
    expect(item.formData.groups).toEqual({ pz: { 101: 2, 102: 1 } });
  });

  test("lines without groups get the same id as before the fix", () => {
    const sel = { sizeId: "s1", addonIds: ["b", "a"], removalIds: [] };
    const { item } = addToCart("r", { id: 1 }, 1, sel, 5, "", undefined).payload;
    expect(item.formData).toEqual({ sizeId: "s1", addonIds: ["a", "b"], removalIds: [] });
    // the id hashes the normalized form; it must not gain `groups` / `extra` keys
    expect(Object.keys(item.formData)).toEqual(["sizeId", "addonIds", "removalIds"]);
  });
});

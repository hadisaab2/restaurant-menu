import { materializeLinkedGroups, boxAddonsOf } from "../linkedGroups";
import { ensureOptionIds, normalizeV2Selection, serializeOptions } from "../schema";
import { computeUnitPrice } from "../pricing";
import { validateSelection } from "../validation";
import { cartItemFormDataToLines, formatCartItemOptionsForOrderMessage } from "../cartLabels";
import { normalizeItemAddons, itemAddonsPrice, normalizeBoxAddonPrice } from "../itemAddons";
import { addToCart } from "../../redux/cart/cartActions";
import { boxInfo, boxSelection, spotAddonChoices } from "../../pages/theme10/model";

// Napotelli-style data: Pestolina (12) "Chicken" +4 on its own, +2 inside a box.
const opts = (extra) => JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], ...extra });
const pestolina = {
  id: 12, en_name: "Pestolina", ar_name: "بستولينا", en_price: "14", priority: 0,
  form_json: opts({
    boxPrice: 6,
    addons: [
      { id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 4, boxPriceModifier: 2 },
      { id: "trf", labelEn: "Truffle", labelAr: "ترفل", priceModifier: 5 },
    ],
  }),
};
const margherita = { id: 11, en_name: "Margherita", ar_name: "مارغريتا", en_price: "12", priority: 1, form_json: opts({ boxPrice: 5 }) };
const categories = [{ id: 7, products: [margherita, pestolina] }];
const boxOptions = (priceBy) => ({
  version: 2, sizes: [], addons: [], removals: [],
  builder: { enabled: true, kind: "box", ...(priceBy ? { priceBy } : {}) },
  groups: [{ id: "pz", labelEn: "Pizzas", labelAr: "بيتزا", type: "multi", required: true, max: null, count: 3, items: [], source: { categoryId: 7 } }],
});
const boxProduct = (priceBy, price = "0") => ({ id: 100, en_name: "Triple Box", en_price: price, form_json: JSON.stringify(boxOptions(priceBy)) });
const infoFor = (priceBy, price) => boxInfo(boxProduct(priceBy, price), { id: 9 }, categories);

describe("data format", () => {
  test("boxPriceModifier is kept when it is a number >= 0, dropped when empty/null/invalid", () => {
    const saved = ensureOptionIds({
      version: 2, sizes: [], removals: [],
      addons: [
        { id: "a", labelEn: "A", priceModifier: 4, boxPriceModifier: 2 },
        { id: "b", labelEn: "B", priceModifier: 1, boxPriceModifier: "1.5" },
        { id: "c", labelEn: "C", priceModifier: 1, boxPriceModifier: null },
        { id: "d", labelEn: "D", priceModifier: 1, boxPriceModifier: "" },
        { id: "e", labelEn: "E", priceModifier: 1, boxPriceModifier: -1 },
        { id: "f", labelEn: "F", priceModifier: 1, boxPriceModifier: 0 },
        { id: "g", labelEn: "G", priceModifier: 1 },
      ],
    });
    expect(saved.addons.map((a) => a.boxPriceModifier)).toEqual([2, 1.5, undefined, undefined, undefined, 0, undefined]);
    expect(saved.addons.filter((a) => "boxPriceModifier" in a).map((a) => a.id)).toEqual(["a", "b", "f"]);
    expect(normalizeBoxAddonPrice(true)).toBeNull();
  });

  test("existing add-ons without the key serialize exactly as before", () => {
    const before = { version: 2, sizes: [], removals: [], addons: [{ id: "x", labelEn: "Cheese", labelAr: "جبنة", priceModifier: 1.5 }] };
    expect(JSON.parse(serializeOptions(before)).addons).toEqual(before.addons);
  });

  test("boxAddonsOf lists only add-ons offered inside boxes, at their box price", () => {
    expect(boxAddonsOf(pestolina)).toEqual([{ id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 2 }]);
    expect(boxAddonsOf(margherita)).toEqual([]);
    expect(boxAddonsOf({ form_json: null })).toEqual([]);
  });
});

describe("materialized box items", () => {
  test("items carry their box add-ons only in a box priced by its contents", () => {
    const byItems = materializeLinkedGroups(boxOptions("items"), categories);
    const p = byItems.groups[0].items.find((i) => i.id === "12");
    expect(p.addons).toEqual([{ id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 2 }]);
    expect("addons" in byItems.groups[0].items.find((i) => i.id === "11")).toBe(false);
    const fixed = materializeLinkedGroups(boxOptions(), categories);
    fixed.groups[0].items.forEach((i) => expect(i.addons).toBeUndefined());
  });

  test("spotAddonChoices: offered for Pestolina in a by-items box, never in a fixed box", () => {
    expect(spotAddonChoices(infoFor("items"), "pz", "12").map((a) => a.id)).toEqual(["chk"]);
    expect(spotAddonChoices(infoFor("items"), "pz", "11")).toEqual([]);
    expect(spotAddonChoices(infoFor(undefined, "20"), "pz", "12")).toEqual([]);
    expect(spotAddonChoices(infoFor("items"), "pz", null)).toEqual([]);
  });
});

describe("selection and pricing", () => {
  test("each spot has its own choice; the box total adds the add-on once", () => {
    const info = infoFor("items");
    const sel = boxSelection(info, ["12", "12", "11"], {}, [["chk"], [], []]);
    expect(sel.groups).toEqual({ pz: { 12: 2, 11: 1 } });
    expect(sel.extra).toEqual({ itemAddons: { pz: { 12: [["chk"]] } } });
    // 6 + 6 + 5 + chicken 2
    expect(Number(computeUnitPrice(0, info.options, sel))).toBe(19);
    const both = boxSelection(info, ["12", "12", "11"], {}, [["chk"], ["chk"], []]);
    expect(Number(computeUnitPrice(0, info.options, both))).toBe(21);
    expect(validateSelection(info.options, sel)).toEqual({});
  });

  test("no add-ons chosen = no `extra` key, so the selection is exactly as before", () => {
    const info = infoFor("items");
    const sel = boxSelection(info, ["12", "12", "11"], {}, [[], [], []]);
    expect(sel).toEqual({ sizeId: null, addonIds: [], removalIds: [], groups: { pz: { 12: 2, 11: 1 } } });
    expect(boxSelection(info, ["12", "12", "11"])).toEqual(sel);
    expect(Number(computeUnitPrice(0, info.options, sel))).toBe(17);
  });

  test("add-ons on a spot whose item does not offer them, or in a fixed box, are dropped", () => {
    const info = infoFor("items");
    expect(boxSelection(info, ["11", null, "12"], {}, [["chk"], ["chk"], ["trf"]]).extra).toBeUndefined();
    const fixed = infoFor(undefined, "20");
    const sel = boxSelection(fixed, ["12", "12", "11"], {}, [["chk"], [], []]);
    expect(sel.extra).toBeUndefined();
    expect(Number(computeUnitPrice(20, fixed.options, sel))).toBe(20);
  });

  test("pricing ignores tampered pieces: more pieces than picked, repeats, unknown ids, unpicked items", () => {
    const info = infoFor("items");
    const sel = {
      sizeId: null, addonIds: [], removalIds: [], groups: { pz: { 12: 1, 11: 2 } },
      extra: { itemAddons: { pz: { 12: [["chk", "chk", "trf", "zzz"], ["chk"]], 11: [["chk"]], 99: [["chk"]] }, nope: { 12: [["chk"]] } } },
    };
    expect(itemAddonsPrice(info.options, sel)).toBe(2);
    expect(itemAddonsPrice(info.options, { groups: {} })).toBe(0);
    expect(itemAddonsPrice(null, sel)).toBe(0);
  });

  test("a single (non-box) product ignores boxPriceModifier", () => {
    const own = JSON.parse(pestolina.form_json);
    expect(Number(computeUnitPrice(14, own, { sizeId: null, addonIds: ["chk"], removalIds: [] }))).toBe(18);
  });
});

describe("normalization and cart de-duplication", () => {
  test("normalizeItemAddons sorts, de-duplicates and drops empties", () => {
    expect(normalizeItemAddons({ pz: { 12: [["b", "a", "a"], [], ["a"]], 11: [[]] }, x: {} })).toEqual({ pz: { 12: [["a"], ["a", "b"]] } });
    expect(normalizeItemAddons({})).toBeNull();
    expect(normalizeItemAddons(null)).toBeNull();
    expect(normalizeItemAddons([])).toBeNull();
  });

  test("same box with the add-on on a different spot of the same pizza = same cart line", () => {
    const info = infoFor("items");
    const a = boxSelection(info, ["12", "12", "11"], {}, [["chk"], [], []]);
    const b = boxSelection(info, ["11", "12", "12"], {}, [[], [], ["chk"]]);
    const plain = boxSelection(info, ["12", "12", "11"]);
    const id = (sel) => addToCart("r", { id: 100 }, 1, sel, 1).payload.item.uniqueId;
    expect(id(a)).toBe(id(b));
    expect(id(a)).not.toBe(id(plain));
    expect(normalizeV2Selection({ ...plain, extra: { itemAddons: {} } })).toEqual(normalizeV2Selection(plain));
  });
});

describe("cart lines and WhatsApp text", () => {
  const info = infoFor("items");
  const line = (spotAddons) => ({
    formData: normalizeV2Selection(boxSelection(info, ["12", "12", "11"], {}, spotAddons)),
    form_json: serializeOptions(info.options),
  });
  const texts = (item, lang = "en") => cartItemFormDataToLines(item, lang).filter((b) => b.type === "line").map((b) => b.text);

  test("the add-on shows under its piece: 'Pestolina + Chicken' and 'Pestolina'", () => {
    expect(texts(line([["chk"], [], []]))).toEqual(["Margherita", "Pestolina", "Pestolina + Chicken"]);
    expect(texts(line([["chk"], ["chk"], []]))).toEqual(["Margherita", "2× Pestolina + Chicken"]);
    expect(texts(line([[], [], []]))).toEqual(["Margherita", "2× Pestolina"]);
  });

  test("Arabic labels", () => {
    expect(texts(line([["chk"], [], []]), "ar")).toEqual(["مارغريتا", "بستولينا", "بستولينا + دجاج"]);
  });

  test("WhatsApp message lists the add-on with its piece", () => {
    const msg = formatCartItemOptionsForOrderMessage(line([["chk"], [], []]), "en");
    expect(msg).toContain("      - Pestolina + Chicken\n");
    expect(msg).toContain("      - Pestolina\n");
    expect(msg).toContain("*Pizzas:");
  });

  test("an old cart line (no add-ons on items, no `addons` in form_json) reads as before", () => {
    const old = {
      formData: { sizeId: null, addonIds: [], removalIds: [], groups: { pz: { 11: 1, 12: 2 } } },
      form_json: serializeOptions(materializeLinkedGroups(boxOptions("items"), [{ id: 7, products: [margherita, { ...pestolina, form_json: opts({ boxPrice: 6 }) }] }])),
    };
    expect(texts(old)).toEqual(["Margherita", "2× Pestolina"]);
  });
});

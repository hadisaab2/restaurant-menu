import { rebuildOrderLine, boxSourceCategoryIds } from "../reorder";
import { cartItemFormDataToLines } from "../cartLabels";

const opts = (extra) => JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], ...extra });
const CHICKEN = { id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 4, boxPriceModifier: 2 };
const pestolina = (extra = {}) => ({ id: 21, en_name: "Pestolina", en_price: "14", form_json: opts({ boxPrice: 5, addons: [CHICKEN] }), ...extra });
const margherita = (extra = {}) => ({ id: 11, en_name: "Margherita", en_price: "12", form_json: opts({ boxPrice: 4.5 }), ...extra });
const burrata = { id: 31, en_name: "Burrata Mia", en_price: "9", form_json: opts({ boxPrice: 6 }) };
const box = (extra = {}) => ({
  id: 100, en_name: "The Triple Box", en_price: "0", discount: 0, category: { discount: 0 },
  form_json: JSON.stringify({
    version: 2, sizes: [], addons: [], removals: [],
    builder: { enabled: true, kind: "box", priceBy: "items", dips: 3 },
    groups: [{ id: "pz", labelEn: "Pizzas or Panuzzo", type: "multi", required: true, max: null, count: 3, items: [], source: { categoryId: 1, also: [{ categoryId: 2, shape: "rect" }] } }],
  }),
  ...extra,
});
const ordered = {
  sizeId: null, addonIds: [], removalIds: [],
  groups: { pz: { 21: 2, 31: 1 } },
  extra: { itemAddons: { pz: { 21: [["chk"]] } } },
};
const today = (pizzas = [margherita(), pestolina()]) => (cid) => (cid === 1 ? pizzas : cid === 2 ? [burrata] : undefined);

test("a box is rebuilt with its contents and per-spot add-on: 5+2 + 5 + 6 = 18", () => {
  expect(boxSourceCategoryIds(box())).toEqual([1, 2]);
  const r = rebuildOrderLine(box(), ordered, today());
  expect(r.ok).toBe(true);
  expect(r.price).toBe(18);
  expect(r.formData.extra.itemAddons).toEqual({ pz: { 21: [["chk"]] } });
  const lines = cartItemFormDataToLines({ formData: r.formData, form_json: r.item.form_json }, "en").filter((b) => b.type === "line").map((b) => b.text);
  expect(lines).toEqual(["Pestolina", "Pestolina + Chicken", "Burrata Mia"]);
});

test("today's prices and the category discount apply to the whole box", () => {
  const r = rebuildOrderLine(box({ category: { discount: 10 } }), ordered, today([pestolina({ form_json: opts({ boxPrice: 6, addons: [CHICKEN] }) })]));
  expect(r.price).toBe(18); // (6+2 + 6 + 6) × 0.9
});

test("an item hidden, sold out or deleted since: not re-added (no wrong-priced line)", () => {
  expect(rebuildOrderLine(box(), ordered, today([margherita(), pestolina({ hide: 1 })]))).toMatchObject({ ok: false, reason: "item no longer offered" });
  expect(rebuildOrderLine(box(), ordered, today([margherita(), pestolina({ out_of_stock: true })])).ok).toBe(false);
  expect(rebuildOrderLine(box(), ordered, today([margherita()])).ok).toBe(false);
});

test("an add-on no longer offered inside boxes: not re-added", () => {
  const noBoxChicken = pestolina({ form_json: opts({ boxPrice: 5, addons: [{ ...CHICKEN, boxPriceModifier: null }] }) });
  expect(rebuildOrderLine(box(), ordered, today([noBoxChicken]))).toMatchObject({ ok: false, reason: "add-on no longer offered" });
});

test("a box whose spots changed, or whose choices could not be loaded: not re-added", () => {
  const bigger = box({ form_json: box().form_json.replace('"count":3', '"count":4') });
  expect(rebuildOrderLine(bigger, ordered, today())).toMatchObject({ ok: false, reason: "box incomplete" });
  expect(rebuildOrderLine(box(), ordered, () => undefined)).toMatchObject({ ok: false });
  expect(rebuildOrderLine(box(), { sizeId: null, addonIds: [], removalIds: [] }, today()).ok).toBe(false);
});

test("an old box order without add-ons is rebuilt at 16", () => {
  const r = rebuildOrderLine(box(), { sizeId: null, addonIds: [], removalIds: [], groups: { pz: { 21: 2, 31: 1 } } }, today());
  expect(r).toMatchObject({ ok: true, price: 16 });
  expect(r.formData.extra).toBeUndefined();
});

test("a single product is priced as before (discounted base + options)", () => {
  const p = { ...pestolina(), discount: 0, category: { discount: 0 } };
  expect(rebuildOrderLine(p, { sizeId: null, addonIds: ["chk"], removalIds: [] })).toMatchObject({ ok: true, price: 18, item: p });
  expect(rebuildOrderLine({ id: 5, en_price: "7", form_json: null }, {})).toMatchObject({ ok: true, price: 7 });
});

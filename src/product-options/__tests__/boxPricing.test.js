import { materializeLinkedGroups, boxPriceOf, isPricedByItems } from "../linkedGroups";
import { ensureOptionIds, emptySelection } from "../schema";
import { computeUnitPrice } from "../pricing";
import { setBoxPricedByItems, setItemBoxPrice, itemBoxPrice } from "../boxEditing";
import { boxInfo, boxListPrice, boxSelection } from "../../pages/theme10/model";

const pizza = (id, boxPrice) => ({
  id, en_name: `P${id}`, en_price: "14", priority: 0,
  form_json: boxPrice == null ? null : JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], boxPrice }),
});
const categories = [
  { id: 7, products: [pizza(11, 5), pizza(12, 6.5), pizza(13)] },
  { id: 8, products: [pizza(21, 4)] },
];
const boxOptions = (priceBy) => ({
  version: 2, sizes: [], addons: [], removals: [],
  builder: { enabled: true, kind: "box", ...(priceBy ? { priceBy } : {}) },
  groups: [
    { id: "pz", labelEn: "Pizzas", type: "multi", required: true, max: null, count: 2, items: [], source: { categoryId: 7 } },
    { id: "pn", labelEn: "Panuozzo", type: "multi", required: true, max: null, count: 1, items: [], source: { categoryId: 8 }, shape: "rect" },
  ],
});

test("an item's price inside a box survives saving its options; empty removes it", () => {
  const saved = ensureOptionIds(setItemBoxPrice({ version: 2, sizes: [], addons: [], removals: [] }, "5.5"));
  expect(saved.boxPrice).toBe(5.5);
  expect(itemBoxPrice(saved)).toBe(5.5);
  expect(ensureOptionIds(setItemBoxPrice(saved, "")).boxPrice).toBeUndefined();
  expect(boxPriceOf({ form_json: JSON.stringify(saved) })).toBe(5.5);
});

test("linked items cost their box price only in a box priced by its contents", () => {
  const fixed = materializeLinkedGroups(boxOptions(), categories);
  expect(fixed.groups[0].items.map((i) => i.priceModifier)).toEqual([0, 0, 0]);
  const byItems = materializeLinkedGroups(setBoxPricedByItems(boxOptions(), true), categories);
  expect(isPricedByItems(byItems)).toBe(true);
  expect(byItems.groups[0].items.map((i) => i.priceModifier)).toEqual([5, 6.5, 0]);
});

test("box total = base + picks; the card shows the cheapest full box as 'from'", () => {
  const p = { id: 100, en_price: "0", form_json: JSON.stringify(boxOptions("items")) };
  const info = boxInfo(p, { id: 9 }, categories);
  const sel = boxSelection(info, ["11", "12", "21"]);
  expect(Number(computeUnitPrice(0, info.options, sel))).toBe(15.5);
  expect(Number(computeUnitPrice(0, info.options, emptySelection()))).toBe(0);
  // cheapest: 0 (P13 has no box price) + 0 + 4
  expect(boxListPrice(p, { id: 9 }, info)).toMatchObject({ price: 4, from: true });
  const fixed = { ...p, en_price: "15", form_json: JSON.stringify(boxOptions()) };
  expect(boxListPrice(fixed, { id: 9 }, boxInfo(fixed, { id: 9 }, categories))).toMatchObject({ price: 15, from: false });
});

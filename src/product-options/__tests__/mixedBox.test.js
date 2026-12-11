import { materializeLinkedGroups } from "../linkedGroups";
import { ensureOptionIds } from "../schema";
import { computeUnitPrice } from "../pricing";
import { updateBoxPart } from "../boxEditing";
import { boxInfo, boxSelection } from "../../pages/theme10/model";

const item = (id, boxPrice) => ({
  id, en_name: `P${id}`, en_price: "14", priority: 0,
  form_json: JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], boxPrice }),
});
const categories = [
  { id: 7, products: [item(11, 5), item(12, 6.5)] },
  { id: 8, products: [item(21, 6), item(22, 5.5)] },
];
// One box, three spots, each a pizza (category 7) OR a panuozzo (category 8, long).
const mixedBox = () => ({
  version: 2, sizes: [], addons: [], removals: [],
  builder: { enabled: true, kind: "box", priceBy: "items" },
  groups: [{
    id: "any", labelEn: "Pizzas or Panuozzi", type: "multi", required: true, max: null, count: 3, items: [],
    source: { categoryId: 7, also: [{ categoryId: 8, shape: "rect" }] },
  }],
});

test("a spot group takes the products of every category it lists, with each one's shape", () => {
  const items = materializeLinkedGroups(mixedBox(), categories).groups[0].items;
  expect(items.map((i) => [i.id, i.categoryId, i.shape || "round", i.priceModifier, i.maxQty])).toEqual([
    ["11", 7, "round", 5, 3], ["12", 7, "round", 6.5, 3], ["21", 8, "rect", 6, 3], ["22", 8, "rect", 5.5, 3],
  ]);
});

test("any mix fills the box and costs what was picked", () => {
  const info = boxInfo({ en_price: "0", form_json: JSON.stringify(mixedBox()) }, null, categories);
  expect(info.kinds).toEqual(["any", "any", "any"]);
  const price = (slots) => Number(computeUnitPrice(0, info.options, boxSelection(info, slots)));
  expect(price(["21", "21", "22"])).toBe(17.5); // three panuozzi
  expect(price(["11", "12", "11"])).toBe(16.5); // three pizzas
  expect(price(["12", "21", "11"])).toBe(17.5); // a mix
});

test("saving keeps the extra categories (deduplicated, never the main one) and their shape", () => {
  const opts = mixedBox();
  opts.groups[0].source.also.push({ categoryId: 8 }, { categoryId: 7 }, { categoryId: "x" });
  const saved = ensureOptionIds(opts).groups[0].source;
  expect(saved).toEqual({ categoryId: 7, also: [{ categoryId: 8, shape: "rect" }] });
});

test("the box editor adds and clears extra categories, and keeps them when the main one changes", () => {
  const base = ensureOptionIds({ ...mixedBox(), groups: [{ ...mixedBox().groups[0], source: { categoryId: 7 } }] });
  const id = base.groups[0].id;
  const withAlso = updateBoxPart(base, id, { also: [{ categoryId: 8, shape: "rect" }] });
  expect(withAlso.groups[0].source.also).toEqual([{ categoryId: 8, shape: "rect" }]);
  expect(updateBoxPart(withAlso, id, { categoryId: 9 }).groups[0].source).toEqual({ categoryId: 9, also: [{ categoryId: 8, shape: "rect" }] });
  expect(updateBoxPart(withAlso, id, { also: [] }).groups[0].source.also).toBeUndefined();
});

import { ensureOptionIds, emptyOptions } from "../schema";
import { itemBoxOnly, setItemBoxOnly } from "../boxEditing";
import { isBoxOnly, materializeLinkedGroups } from "../linkedGroups";

describe("box-only items", () => {
  it("keeps boxOnly only when true", () => {
    expect(ensureOptionIds({ ...emptyOptions(), boxOnly: true }).boxOnly).toBe(true);
    expect("boxOnly" in ensureOptionIds({ ...emptyOptions(), boxOnly: "yes" })).toBe(false);
    expect("boxOnly" in ensureOptionIds(emptyOptions())).toBe(false);
  });

  it("toggles in the editor", () => {
    const on = setItemBoxOnly(emptyOptions(), true);
    expect(itemBoxOnly(on)).toBe(true);
    expect("boxOnly" in setItemBoxOnly(on, false)).toBe(false);
  });

  it("reads the flag from a product's form_json", () => {
    expect(isBoxOnly({ form_json: JSON.stringify({ version: 2, boxOnly: true, boxPrice: 5 }) })).toBe(true);
    expect(isBoxOnly({ form_json: JSON.stringify({ version: 2, boxPrice: 5 }) })).toBe(false);
    expect(isBoxOnly({ form_json: "not json" })).toBe(false);
    expect(isBoxOnly({})).toBe(false);
  });

  it("still offers box-only products inside a linked box", () => {
    const categories = [{ id: 7, products: [
      { id: 1, en_name: "Margherita", priority: 2, form_json: JSON.stringify({ boxPrice: 4.5 }) },
      { id: 2, en_name: "Peachella", priority: 1, form_json: JSON.stringify({ boxOnly: true, boxPrice: 6 }) },
    ] }];
    const options = { version: 2, builder: { enabled: true, kind: "box", priceBy: "items" },
      groups: [{ id: "pz", type: "multi", count: 3, items: [], source: { categoryId: 7 } }] };
    const items = materializeLinkedGroups(options, categories).groups[0].items;
    expect(items.map((it) => [it.labelEn, it.priceModifier])).toEqual([["Margherita", 4.5], ["Peachella", 6]]);
  });
});

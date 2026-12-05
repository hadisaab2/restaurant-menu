import { emptyOptions, serializeOptions, parseFormJsonString, ensureOptionIds } from "../schema";
import {
  isBoxProduct,
  boxParts,
  enableBox,
  disableBox,
  addBoxPart,
  removeBoxPart,
  updateBoxPart,
  boxProblems,
  boxExtras,
  addExtraGroup,
  updateExtraGroup,
  editExtraItem,
  removeExtraGroup,
  boxDips,
  setBoxDips,
} from "../boxEditing";
import { validateSelection } from "../validation";
import { computeUnitPrice } from "../pricing";
import { emptySelection, setGroupItemQty } from "../schema";

const CATS = [{ id: 10 }, { id: 20 }];

describe("dashboard box editor", () => {
  test("turning a product into a box adds one part that still needs a category", () => {
    const opts = enableBox(emptyOptions());
    expect(isBoxProduct(opts)).toBe(true);
    expect(boxParts(opts)).toHaveLength(1);
    expect(boxParts(opts)[0]).toMatchObject({ labelEn: "Pizzas", count: 3, required: true, type: "multi" });
    expect(boxProblems(opts, CATS)).toEqual(['"Pizzas" needs the category its choices come from.']);
  });

  test("2 pizzas + 1 long panuozzo saves the same shape the theme reads", () => {
    let opts = enableBox(emptyOptions());
    const pz = boxParts(opts)[0].id;
    opts = updateBoxPart(opts, pz, { count: 2, categoryId: 10 });
    opts = updateBoxPart(opts, pz, { exclude: [103] });
    opts = addBoxPart(opts);
    const pn = boxParts(opts)[1].id;
    opts = updateBoxPart(opts, pn, { labelEn: "Panuozzo", categoryId: 20, shape: "rect" });
    expect(boxProblems(opts, CATS)).toEqual([]);

    const saved = parseFormJsonString(serializeOptions(opts)).data;
    expect(saved.builder).toEqual({ enabled: true, kind: "box" });
    expect(saved.groups[0]).toMatchObject({ count: 2, source: { categoryId: 10, exclude: [103] } });
    expect(saved.groups[1]).toMatchObject({ labelEn: "Panuozzo", count: 1, shape: "rect", source: { categoryId: 20 } });
    expect(saved.groups.some((g) => "boxPart" in g)).toBe(false);
  });

  test("changing the category clears the left-out products; round shape removes `shape`", () => {
    let opts = enableBox(emptyOptions());
    const id = boxParts(opts)[0].id;
    opts = updateBoxPart(opts, id, { categoryId: 10, exclude: [1, 2] });
    opts = updateBoxPart(opts, id, { exclude: [1, 2], shape: "rect" });
    opts = updateBoxPart(opts, id, { categoryId: 20, shape: "round" });
    expect(boxParts(opts)[0].source).toEqual({ categoryId: 20 });
    expect(boxParts(opts)[0]).not.toHaveProperty("shape");
  });

  test("a part survives clearing its category (it stays in the editor)", () => {
    let opts = enableBox(emptyOptions());
    const id = boxParts(opts)[0].id;
    opts = updateBoxPart(opts, id, { categoryId: 10 });
    opts = updateBoxPart(opts, id, { categoryId: null });
    expect(boxParts(opts)).toHaveLength(1);
    expect(boxProblems(opts, CATS)).toHaveLength(1);
  });

  test("problems: missing count, name, deleted category", () => {
    let opts = enableBox(emptyOptions());
    const id = boxParts(opts)[0].id;
    opts = updateBoxPart(opts, id, { categoryId: 99, count: "", labelEn: "", labelAr: "" });
    expect(boxProblems(opts, CATS)).toEqual([
      "Part 1 needs a name.",
      '"Part 1" needs how many pieces go in the box.',
      '"Part 1" is linked to a category that no longer exists.',
    ]);
  });

  test("turning the box off keeps sizes, add-ons and unlinked groups", () => {
    const own = { id: "sauce", labelEn: "Sauce", type: "single", items: [{ id: "a", labelEn: "Garlic" }] };
    let opts = ensureOptionIds({ ...emptyOptions(), addons: [{ labelEn: "Cheese", priceModifier: 1 }], groups: [own] });
    opts = enableBox(opts);
    expect(opts.groups).toHaveLength(2);
    opts = removeBoxPart(addBoxPart(opts), boxParts(opts)[0].id);
    expect(boxParts(opts)).toHaveLength(1);
    opts = disableBox(opts);
    expect(opts).not.toHaveProperty("builder");
    expect(opts.groups.map((g) => g.id)).toEqual(["sauce"]);
    expect(opts.addons[0].labelEn).toBe("Cheese");
  });

  test("products that aren't boxes: no problems, and off on a plain product changes nothing", () => {
    const plain = ensureOptionIds({ ...emptyOptions(), sizes: [{ id: "m", labelEn: "M", priceModifier: 5 }] });
    expect(boxProblems(plain)).toEqual([]);
    expect(serializeOptions(disableBox(plain))).toBe(serializeOptions(plain));
  });

  test("dips: an extra choice with its own options, up to 3, saved next to the box part", () => {
    let opts = enableBox(emptyOptions());
    opts = updateBoxPart(opts, boxParts(opts)[0].id, { categoryId: 10 });
    opts = addExtraGroup(opts);
    const dips = boxExtras(opts)[0].id;
    opts = updateExtraGroup(opts, dips, { labelEn: "Dips", labelAr: "صلصات" });
    expect(boxProblems(opts, CATS)).toEqual(['"Dips" needs at least one option.']);
    ["Garlic mayo", "Ranch", "BBQ", "Hot honey"].forEach(() => { opts = editExtraItem(opts, dips, "add"); });
    boxExtras(opts)[0].items.forEach((it, i) => {
      opts = editExtraItem(opts, dips, { id: it.id, labelEn: ["Garlic mayo", "Ranch", "BBQ", "Hot honey"][i] });
    });
    opts = editExtraItem(opts, dips, { id: boxExtras(opts)[0].items[3].id, priceModifier: 1 });
    expect(boxProblems(opts, CATS)).toEqual([]);

    const saved = parseFormJsonString(serializeOptions(opts)).data;
    expect(saved.groups).toHaveLength(2);
    expect(saved.groups[1]).toMatchObject({ labelEn: "Dips", type: "multi", required: false, max: 3 });
    expect(saved.groups[1]).not.toHaveProperty("count");
    expect(boxParts(saved)).toHaveLength(1);

    // up to 3 different dips; the paid one adds its price to the box
    const g = saved.groups[1];
    let sel = emptySelection();
    g.items.forEach((it) => { sel = setGroupItemQty(sel, g, it, 1); });
    expect(Object.keys(sel.groups[g.id])).toHaveLength(3);
    expect(validateSelection({ ...saved, groups: [g] }, sel)).toEqual({});
    const withHoney = { ...emptySelection(), groups: { [g.id]: { [g.items[3].id]: 1 } } };
    expect(computeUnitPrice(15, { ...saved, groups: [g] }, withHoney)).toBe("16");

    // removing an option, then the whole choice
    opts = editExtraItem(opts, dips, { remove: boxExtras(opts)[0].items[0].id });
    expect(boxExtras(opts)[0].items).toHaveLength(3);
    opts = removeExtraGroup(opts, dips);
    expect(boxExtras(opts)).toHaveLength(0);
    expect(boxParts(opts)).toHaveLength(1);
  });

  test("dips served in every box survive saving and clearing them removes the key", () => {
    let opts = enableBox(emptyOptions());
    opts = setBoxDips(opts, "3");
    const saved = parseFormJsonString(serializeOptions(opts)).data;
    expect(saved.builder).toMatchObject({ enabled: true, kind: "box", dips: 3 });
    expect(boxDips(saved)).toBe(3);
    expect(boxDips(setBoxDips(saved, 99))).toBe(6);
    expect(setBoxDips(saved, 0).builder.dips).toBeUndefined();
  });
});

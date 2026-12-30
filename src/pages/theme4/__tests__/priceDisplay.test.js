/**
 * Theme 4 price before any choice: never "0$". A real list price stays as is;
 * a product priced by its choices (box, builder, priced sizes) shows "from"
 * the lowest real option; nothing above 0 shows no price.
 */
import { startingPrice, needsChoiceToPrice, popupPrice, fromLabel } from "../priceDisplay";

const v2 = (o) => JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], ...o });

// Shape of napotelli's live "The Triple Box" (en_price "0", priced by its contents).
const byItemsBox = {
  id: 1, en_price: "0",
  form_json: v2({
    builder: { enabled: true, kind: "box", priceBy: "items", dips: 3 },
    groups: [{ id: "pz", type: "multi", required: true, max: null, count: 3, items: [
      { id: "11", priceModifier: 4.5 }, { id: "12", priceModifier: 5 },
    ] }],
  }),
};
// Fixed-price box set to 0 (its items are "included", 0 each).
const fixedZeroBox = {
  id: 2, en_price: "0",
  form_json: v2({
    builder: { enabled: true, kind: "box" },
    groups: [{ id: "pz", type: "multi", count: 2, items: [{ id: "11", priceModifier: 0 }, { id: "12", priceModifier: 0 }] }],
  }),
};

describe("startingPrice", () => {
  it("keeps a real list price unchanged", () => {
    expect(startingPrice({ en_price: "5" })).toEqual({ price: 5, from: false });
    expect(startingPrice({ en_price: "12.5", form_json: v2({ sizes: [{ id: "L", priceModifier: 2 }] }) })).toEqual({ price: 12.5, from: false });
    // A legacy (formio) form does not change the price.
    expect(startingPrice({ en_price: "17.25", form_json: JSON.stringify({ components: [{ type: "button", key: "submit" }] }) })).toEqual({ price: 17.25, from: false });
  });

  it("never returns 0: a 0 / empty / missing price with nothing priced is hidden", () => {
    expect(startingPrice({ en_price: "0" })).toEqual({ price: null, from: false });
    expect(startingPrice({ en_price: "" })).toEqual({ price: null, from: false });
    expect(startingPrice({ en_price: null, form_json: "{}" })).toEqual({ price: null, from: false });
    expect(startingPrice({ en_price: "0", form_json: v2({}) })).toEqual({ price: null, from: false });
    expect(startingPrice(fixedZeroBox)).toEqual({ price: null, from: false });
    expect(startingPrice(undefined)).toEqual({ price: null, from: false });
  });

  it("a box priced by its contents shows from: the cheapest item in every spot", () => {
    expect(startingPrice(byItemsBox)).toEqual({ price: 13.5, from: true });
  });

  it("a box with a price of its own plus priced spots shows from its price + the cheapest spots", () => {
    expect(startingPrice({ ...byItemsBox, en_price: "2" })).toEqual({ price: 15.5, from: true });
  });

  it("a box linked to a category takes its items from that category (price inside a box)", () => {
    const linked = {
      en_price: "0",
      form_json: v2({
        builder: { enabled: true, kind: "box", priceBy: "items" },
        groups: [{ id: "pz", type: "multi", count: 2, source: { categoryId: 50 } }],
      }),
    };
    const categories = [{ id: 50, products: [
      { id: 501, en_name: "Margherita", form_json: JSON.stringify({ version: 2, boxPrice: 6 }) },
      { id: 502, en_name: "Diavola", form_json: JSON.stringify({ version: 2, boxPrice: 7 }) },
      { id: 503, en_name: "Hidden", hide: 1, form_json: JSON.stringify({ version: 2, boxPrice: 1 }) },
    ] }];
    expect(startingPrice(linked, null, categories)).toEqual({ price: 12, from: true });
    // Without the categories there is nothing to price: hidden, not 0.
    expect(startingPrice(linked, null, [])).toEqual({ price: null, from: false });
  });

  it("an empty price with priced sizes shows from the cheapest size (cadeaubadran-vip shape)", () => {
    const p = { en_price: "", form_json: v2({ sizes: [{ id: "a", priceModifier: 20 }, { id: "b", priceModifier: 35 }, { id: "c", priceModifier: 0 }] }) };
    expect(startingPrice(p)).toEqual({ price: 20, from: true });
    // One size: just its price.
    expect(startingPrice({ en_price: "", form_json: v2({ sizes: [{ id: "a", priceModifier: 9 }] }) })).toEqual({ price: 9, from: false });
    // Absolute sizes on a 0 base.
    expect(startingPrice({ en_price: "0", form_json: v2({ sizes: [{ id: "a", priceMode: "absolute", priceModifier: 4 }, { id: "b", priceMode: "absolute", priceModifier: 6 }] }) })).toEqual({ price: 4, from: true });
  });

  it("uses the category's options when the product has none", () => {
    const cat = { form_json: v2({ sizes: [{ id: "s", priceModifier: 3 }, { id: "m", priceModifier: 4 }] }) };
    expect(startingPrice({ en_price: "0", form_json: "{}" }, cat)).toEqual({ price: 3, from: true });
  });

  it("a builder (non-box) with a required priced step shows from", () => {
    const builder = { en_price: "0", form_json: v2({
      builder: { enabled: true, kind: "burger" },
      groups: [
        { id: "bun", type: "single", required: true, items: [{ id: "b1", priceModifier: 1 }, { id: "b2", priceModifier: 1.5 }] },
        { id: "patty", type: "single", required: true, items: [{ id: "p1", priceModifier: 4 }] },
        { id: "extra", type: "multi", required: false, items: [{ id: "e1", priceModifier: 2 }] },
      ],
    }) };
    expect(startingPrice(builder)).toEqual({ price: 5, from: true });
  });

  it("survives broken form_json", () => {
    expect(startingPrice({ en_price: "0", form_json: "{not json" })).toEqual({ price: null, from: false });
    expect(startingPrice({ en_price: "3", form_json: "{not json" })).toEqual({ price: 3, from: false });
  });
});

describe("needsChoiceToPrice / popupPrice / fromLabel", () => {
  it("quick add must open a box or a product without a price", () => {
    expect(needsChoiceToPrice(byItemsBox)).toBe(true);
    expect(needsChoiceToPrice(fixedZeroBox)).toBe(true);
    expect(needsChoiceToPrice({ en_price: "5" })).toBe(false);
  });

  it("popup header: live total when above 0, else from the starting price, else nothing", () => {
    expect(popupPrice(14.5, byItemsBox)).toEqual({ price: 14.5, from: false });
    expect(popupPrice("14.50", byItemsBox)).toEqual({ price: 14.5, from: false });
    expect(popupPrice(0, byItemsBox)).toEqual({ price: 13.5, from: true });
    expect(popupPrice("0", fixedZeroBox)).toEqual({ price: null, from: false });
    expect(popupPrice(7, { en_price: "7" })).toEqual({ price: 7, from: false });
  });

  it("labels in EN and AR", () => {
    expect(fromLabel("en")).toBe("from");
    expect(fromLabel("ar")).toBe("ابتداءً من");
    expect(fromLabel(undefined)).toBe("from");
  });
});

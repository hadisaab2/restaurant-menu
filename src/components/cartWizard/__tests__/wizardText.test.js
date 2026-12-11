import { defaultOrderType, wizardSteps, wizardText } from "../wizardText";

describe("defaultOrderType", () => {
  it("starts on Delivery whenever the restaurant offers it", () => {
    expect(defaultOrderType(JSON.stringify({ delivery_order: true, takeaway_order: true, dinein_order: true }))).toBe("Delivery");
    expect(defaultOrderType({ delivery_order: true })).toBe("Delivery");
  });

  it("falls back to the only type on offer, or none", () => {
    expect(defaultOrderType({ takeaway_order: true })).toBe("TakeAway");
    expect(defaultOrderType({ takeaway_order: true, dinein_order: true })).toBe("");
    expect(defaultOrderType("not json")).toBe("");
    expect(defaultOrderType(undefined)).toBe("");
  });
});

describe("wizard text", () => {
  it("labels the steps in the active language", () => {
    expect(wizardSteps(["cart", "review"], "ar").map((s) => s.label)).toEqual(["السلة", "المراجعة"]);
    expect(wizardSteps(["cart", "review"], "en").map((s) => [s.label, s.number])).toEqual([["Cart", 1], ["Review", 2]]);
  });

  it("has the same keys in English and Arabic", () => {
    const keys = (o) => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? keys(v).map((s) => `${k}.${s}`) : [k])).sort();
    expect(keys(wizardText("ar"))).toEqual(keys(wizardText("en")));
  });
});

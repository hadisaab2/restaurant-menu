import { convertPrice } from "../convertPrice";

describe("convertPrice", () => {
  it("keeps L.L. prices in order inside Arabic text", () => {
    expect(convertPrice(600000, "L.L.")).toBe("\u2066600,000L.L.\u2069");
  });

  it("leaves other currencies unchanged", () => {
    expect(convertPrice(16, "$")).toBe("16$");
    expect(convertPrice(2.5, "$")).toBe("2.50$");
    expect(convertPrice(1500, "IQD")).toBe("1,500IQD");
  });
});

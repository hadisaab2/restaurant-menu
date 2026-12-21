import { configureOrderTracking, currentOrderToken, orderTokenUsed, trackingLine } from "./orderTracking";
import { buildStyledMessage } from "./whatsappTemplates";

const cart = [{ en_name: "Kabab", ar_name: "كباب", price: 4.5, quantity: 2, category: { en_category: "Sandwiches", ar_category: "سندويشات" } }];

describe("order tracking link", () => {
  afterEach(() => {
    configureOrderTracking({ features: "{}" }, "x");
    orderTokenUsed();
  });

  test("off: no token and the message is unchanged", () => {
    configureOrderTracking({ features: JSON.stringify({ order_tracking: false }) }, "napotelli");
    expect(currentOrderToken()).toBeNull();
    expect(trackingLine("en")).toBe("");
    expect(buildStyledMessage("classic", { cart, currencySymbol: "$", activeLanguage: "en", orderType: "Takeaway" })).not.toContain("/o/");
  });

  test("on: message and saved order share one token until the order is saved", () => {
    configureOrderTracking({ features: JSON.stringify({ order_tracking: true }) }, "napotelli");
    const msg = buildStyledMessage("classic", { cart, currencySymbol: "$", activeLanguage: "en", orderType: "Takeaway" });
    const token = currentOrderToken();
    expect(token).toMatch(/^[A-Za-z0-9_-]{20,}$/);
    expect(msg).toContain(`Follow your order: ${window.location.origin}/o/${token}`);
    expect(currentOrderToken()).toBe(token);
    orderTokenUsed();
    expect(currentOrderToken()).not.toBe(token);
  });

  test("Arabic line", () => {
    configureOrderTracking({ features: { order_tracking: true } }, "napotelli");
    expect(trackingLine("ar")).toMatch(/^تابع طلبك: /);
  });
});

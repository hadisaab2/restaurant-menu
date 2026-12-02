import { buildStyledMessage } from "./whatsappTemplates";
import {
  getAnnouncementText,
  getEnabledPaymentMethods,
  getPaymentMessageParams,
} from "./checkoutSettings";

const r = (features) => ({ features: JSON.stringify(features) });
const cart = [{ en_name: "Burger", ar_name: "برغر", price: 12, quantity: 2, formData: {} }];
const msg = (id, extra = {}) =>
  buildStyledMessage(id, {
    restaurantName: "Test", orderType: "Delivery", cart, currencySymbol: "$", activeLanguage: "en",
    customerName: "Ali", customerPhone: "70123456", fullAddress: "Hamra", ...extra,
  });

test("payment methods: none configured, fixed order, unknown ids dropped, online payment wins", () => {
  expect(getEnabledPaymentMethods({})).toEqual([]);
  expect(getEnabledPaymentMethods(r({ checkout_payment_methods: ["visa", "x", "cod"] })).map((m) => m.id)).toEqual(["cod", "visa"]);
  expect(getEnabledPaymentMethods(r({ online_payment: true, checkout_payment_methods: ["cod"] }))).toEqual([]);
  expect(getEnabledPaymentMethods({ features: "not json" })).toEqual([]);
});

test("WhatsApp payment line only when a method was chosen", () => {
  for (const id of ["classic", "compact", "detailed", "friendly"]) {
    expect(msg(id)).not.toContain("Payment");
    expect(msg(id, getPaymentMessageParams("omt", "Delivery"))).toContain("*Payment:* OMT");
  }
  expect(msg("bilingual", getPaymentMessageParams("cod", "Delivery"))).toContain("الدفع عند الاستلام | Cash on delivery");
  expect(getPaymentMessageParams("cod", "TakeAway").paymentMethod).toBe("Cash");
});

test("announcement: off by default, falls back to the other language", () => {
  expect(getAnnouncementText(r({ announcement_en: "Hi" }), "en")).toBe("");
  expect(getAnnouncementText(r({ announcement_enabled: true, announcement_en: " Free delivery above $40 " }), "ar")).toBe("Free delivery above $40");
  expect(getAnnouncementText(r({ announcement_enabled: true, announcement_en: "EN", announcement_ar: "عربي" }), "ar")).toBe("عربي");
});

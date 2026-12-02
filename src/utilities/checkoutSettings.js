/**
 * Checkout payment methods and the announcement message, both set by the
 * super admin in restaurant.features:
 *   checkout_payment_methods: ["cod", "omt", "whish", "visa"]  (enabled methods)
 *   announcement_enabled: true, announcement_en: "...", announcement_ar: "..."
 *
 * A restaurant with none of these keys behaves exactly as before.
 * (features.payment_methods is a different, older key used by online payment.)
 */

export const CHECKOUT_PAYMENT_METHODS = [
  {
    id: "cod",
    icon: "💵",
    label: { en: "Cash", ar: "نقداً" },
    deliveryLabel: { en: "Cash on delivery", ar: "الدفع عند الاستلام" },
  },
  { id: "omt", icon: "🏦", label: { en: "OMT", ar: "OMT" } },
  { id: "whish", icon: "📱", label: { en: "Whish", ar: "Whish" } },
  {
    id: "visa",
    icon: "💳",
    label: { en: "Visa", ar: "فيزا" },
    hint: { en: "Card on pickup", ar: "بطاقة عند الاستلام" },
    deliveryHint: { en: "Card on delivery", ar: "بطاقة عند التوصيل" },
  },
];

const parseFeatures = (restaurant) => {
  const raw = restaurant?.features;
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
};

/**
 * Enabled payment methods in a fixed order; [] when none are enabled.
 * Theme 2's older online-payment step (features.online_payment) has its own
 * picker, so it takes precedence there.
 */
export function getEnabledPaymentMethods(restaurant) {
  const features = parseFeatures(restaurant);
  if (features.online_payment === true) return [];
  const enabled = features.checkout_payment_methods;
  if (!Array.isArray(enabled)) return [];
  return CHECKOUT_PAYMENT_METHODS.filter((m) => enabled.includes(m.id));
}

/** Label for a method id; "Cash on delivery" only for delivery orders. */
export function getPaymentMethodLabel(methodId, lang = "en", deliveryType = "") {
  const method = CHECKOUT_PAYMENT_METHODS.find((m) => m.id === methodId);
  if (!method) return "";
  const l = lang === "ar" ? "ar" : "en";
  const labels = deliveryType === "Delivery" && method.deliveryLabel ? method.deliveryLabel : method.label;
  return labels[l];
}

export function getPaymentMethodHint(methodId, lang = "en", deliveryType = "") {
  const method = CHECKOUT_PAYMENT_METHODS.find((m) => m.id === methodId);
  if (!method) return "";
  const l = lang === "ar" ? "ar" : "en";
  const hints = deliveryType === "Delivery" && method.deliveryHint ? method.deliveryHint : method.hint;
  return hints ? hints[l] : "";
}

/**
 * The fields the WhatsApp message and the order payload need, or {} when no
 * method was chosen (so existing messages and orders stay unchanged).
 */
export function getPaymentMessageParams(methodId, deliveryType) {
  if (!methodId) return {};
  const paymentMethod = getPaymentMethodLabel(methodId, "en", deliveryType);
  if (!paymentMethod) return {};
  return {
    paymentMethod,
    paymentMethodAr: getPaymentMethodLabel(methodId, "ar", deliveryType),
  };
}

/** Announcement text in the active language (falls back to the other); "" when off. */
export function getAnnouncementText(restaurant, lang = "en") {
  const features = parseFeatures(restaurant);
  if (features.announcement_enabled !== true) return "";
  const en = (features.announcement_en || "").trim();
  const ar = (features.announcement_ar || "").trim();
  return lang === "ar" ? ar || en : en || ar;
}

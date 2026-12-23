// Words used by the checkout wizard that every theme's cart shares (themes 1–8 and 10).
const TEXT = {
  en: {
    steps: { cart: "Cart", orderType: "Order Type", details: "Details", payment: "Payment", review: "Review" },
    progress: "Checkout steps",
    stepOf: (n, total, label) => `Step ${n} of ${total}: ${label}`,
    next: "Next",
    back: "Back",
    submit: "Submit Order",
    submitting: "Submitting...",
    close: "Close cart",
    orderTypes: { Delivery: "Delivery", TakeAway: "Take Away", DineIn: "Dine In" },
    errors: {
      deliveryType: "Order Type is required.",
      branch: "Branch is required.",
      region: "Region is required.",
      fullName: "Full Name is required.",
      phoneNumber: "Phone Number is required.",
      fullAddress: "Full Address is required for delivery.",
      tableNumber: "Table Number is required.",
      paymentMethod: "Please choose a payment method.",
      deliveryArea: "Please choose your delivery area.",
    },
    review: {
      title: "Review Your Order",
      items: "Order Items",
      total: "Total:",
      subtotal: "Subtotal:",
      deliveryFee: "Delivery",
      free: "Free",
      details: "Order Details",
      orderType: "Order Type:",
      branch: "Branch:",
      region: "Region:",
      payment: "Payment:",
      contact: "Contact Information",
      name: "Name:",
      phone: "Phone:",
      address: "Address:",
      table: "Table Number:",
      notes: "Notes:",
    },
    location: {
      unsupported: "Geolocation is not supported by your browser",
      locating: "Getting Location...",
      useCurrent: "Use Current Location",
      view: "View on Map",
      select: "Select on Map",
      required: "Please select a location",
      failed: "Unable to retrieve your location. Please try again.",
      selected: "Selected Location:",
      openMaps: "Open in Google Maps",
    },
  },
  ar: {
    steps: { cart: "السلة", orderType: "نوع الطلب", details: "التفاصيل", payment: "الدفع", review: "المراجعة" },
    progress: "خطوات الطلب",
    stepOf: (n, total, label) => `الخطوة ${n} من ${total}: ${label}`,
    next: "التالي",
    back: "رجوع",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال...",
    close: "إغلاق السلة",
    orderTypes: { Delivery: "توصيل", TakeAway: "استلام", DineIn: "في المطعم" },
    errors: {
      deliveryType: "يرجى اختيار نوع الطلب.",
      branch: "يرجى اختيار الفرع.",
      region: "يرجى اختيار المنطقة.",
      fullName: "يرجى إدخال الاسم الكامل.",
      phoneNumber: "يرجى إدخال رقم الهاتف.",
      fullAddress: "يرجى إدخال العنوان الكامل للتوصيل.",
      tableNumber: "يرجى إدخال رقم الطاولة.",
      paymentMethod: "يرجى اختيار طريقة الدفع.",
      deliveryArea: "يرجى اختيار منطقة التوصيل.",
    },
    review: {
      title: "راجع طلبك",
      items: "الأصناف",
      total: "الإجمالي:",
      subtotal: "المجموع الفرعي:",
      deliveryFee: "التوصيل",
      free: "مجاناً",
      details: "تفاصيل الطلب",
      orderType: "نوع الطلب:",
      branch: "الفرع:",
      region: "المنطقة:",
      payment: "الدفع:",
      contact: "معلومات التواصل",
      name: "الاسم:",
      phone: "الهاتف:",
      address: "العنوان:",
      table: "رقم الطاولة:",
      notes: "ملاحظات:",
    },
    location: {
      unsupported: "متصفحك لا يدعم تحديد الموقع",
      locating: "جارٍ تحديد الموقع...",
      useCurrent: "استخدم موقعي الحالي",
      view: "عرض على الخريطة",
      select: "اختر على الخريطة",
      required: "يرجى اختيار الموقع",
      failed: "تعذّر تحديد موقعك. حاول مرة أخرى.",
      selected: "الموقع المحدد:",
      openMaps: "افتح في خرائط Google",
    },
  },
};

export function wizardText(lang) {
  return lang === "ar" ? TEXT.ar : TEXT.en;
}

/** The wizard's steps with their labels in the active language. */
export function wizardSteps(ids, lang) {
  const t = wizardText(lang);
  return ids.map((id, i) => ({ id, label: t.steps[id] || id, number: i + 1 }));
}

/**
 * The order type the wizard starts on: Delivery whenever the restaurant offers it,
 * otherwise the only type on offer, otherwise none (the customer picks).
 */
export function defaultOrderType(featuresJson) {
  let features = {};
  try {
    features = typeof featuresJson === "string" ? JSON.parse(featuresJson || "{}") : featuresJson || {};
  } catch {
    features = {};
  }
  const types = [
    features.delivery_order === true && "Delivery",
    features.takeaway_order === true && "TakeAway",
    features.dinein_order === true && "DineIn",
  ].filter(Boolean);
  if (types.includes("Delivery")) return "Delivery";
  return types.length === 1 ? types[0] : "";
}

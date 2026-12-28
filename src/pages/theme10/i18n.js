// Theme 10 texts (English / Arabic). {n}-style placeholders are filled by t().
const T = {
  en: {
    search: "Search", yourOrder: "Your order", close: "Close",
    eyebrow: "Stone-baked · Boxed for you",
    h1a: "Three pizzas.", h1b: "Triple pleasure.",
    build: "Build your box", explore: "Explore the menu", from: "from",
    openToday: "Open today", flavoursCount: "{n} flavours",
    delivery: "Delivery", takeaway: "Takeaway", dineIn: "Dine-in",
    sigTitle: "Pick a box.", sigTitleEm: "Fill it your way.",
    mostLoved: "Most loved", buildThis: "Build your box",
    spots: "{n} pieces", plusKind: "{n} {kind}",
    addToOrder: "Add to order", soldOut: "Sold out", comingSoon: "Coming soon", off: "{n}% off",
    required: "Required", optional: "Optional", chooseOne: "Choose 1", upTo: "Up to {n}",
    pleaseChoose: "Please choose to continue",
    size: "Size", addons: "Add-ons", without: "Without",
    notes: "Special instructions", notesPh: "Allergies, extra crispy, no onions…", quantity: "Quantity",
    pickN: "Pick {n} more", ofN: "{a} of {b} selected", ready: "Your box is ready!",
    tapToAdd: "Tap a flavour to fill the box", addExtra: "Add {kind}", dipsN: "{n} dips", swapHint: "Choose a flavour to swap in", remove: "Remove", cancel: "Cancel",
    fillHere: "Next piece goes here", boxFull: "Your box is full. Tap a piece in the box to swap it.",
    wrongSlot: "This spot is for {kind}", kindFull: "Your {kind} spots are full. Tap one in the box to swap it.",
    inBox: "In your box", oncePerBox: "One per box", box: "box", boxesWord: "boxes", boxes: "Boxes",
    chooseFlavours: "Choose your flavours", choose: "Choose: {kind}", addBox: "Add box",
    repeatsOk: "Repeats welcome", flavourRule: "Each flavour once", included: "Included",
    added: "Added to your order", checkout: "Checkout", subtotal: "Subtotal",
    emptyText: "Start with a box, or browse the full menu.",
    viewOrder: "View order",
    searchPh: "Search the menu…", noResults: "Nothing found for “{q}”",
    visitUs: "Visit us", poweredBy: "Powered by", call: "Call",
    inYourBox: "What's in your box", tapToSwap: "Tap a flavour to swap it.", swapThis: "tap to swap", whatsapp: "Chat with us on WhatsApp",
    spotAddons: "Add to your pieces", addSpotAddons: "Add extras", pieceN: "piece {n}",
  },
  ar: {
    search: "بحث", yourOrder: "طلبك", close: "إغلاق",
    eyebrow: "من الفرن الحجري · إلى علبتك",
    h1a: "ثلاث بيتزا.", h1b: "متعة مضاعفة.",
    build: "اصنع علبتك", explore: "تصفّح القائمة", from: "ابتداءً من",
    openToday: "مفتوح اليوم", flavoursCount: "{n} نكهات",
    delivery: "توصيل", takeaway: "استلام", dineIn: "في المطعم",
    sigTitle: "اختر علبتك.", sigTitleEm: "واملأها على ذوقك.",
    mostLoved: "الأكثر طلباً", buildThis: "اصنع علبتك",
    spots: "{n} قطع", plusKind: "{n} {kind}",
    addToOrder: "أضف إلى الطلب", soldOut: "نفدت الكمية", comingSoon: "قريباً", off: "خصم {n}٪",
    required: "إلزامي", optional: "اختياري", chooseOne: "اختر واحداً", upTo: "حتى {n}",
    pleaseChoose: "يرجى الاختيار للمتابعة",
    size: "الحجم", addons: "إضافات", without: "بدون",
    notes: "تعليمات خاصة", notesPh: "حساسية، مقرمشة أكثر، بدون بصل…", quantity: "الكمية",
    pickN: "اختر {n} بعد", ofN: "{a} من {b}", ready: "علبتك جاهزة!",
    tapToAdd: "اضغط على نكهة لتملأ العلبة", addExtra: "أضف {kind}", dipsN: "{n} صلصات", swapHint: "اختر نكهة لتبديلها", remove: "إزالة", cancel: "إلغاء",
    fillHere: "القطعة التالية هنا", boxFull: "العلبة ممتلئة. اضغط على قطعة في العلبة لتبديلها.",
    wrongSlot: "ضع {kind} فقط في هذا المكان", kindFull: "أماكن {kind} ممتلئة. اضغط على واحدة في العلبة لتبديلها.",
    inBox: "في علبتك", oncePerBox: "مرة واحدة لكل علبة", box: "علبة", boxesWord: "علب", boxes: "العلب",
    chooseFlavours: "اختر نكهاتك", choose: "اختر: {kind}", addBox: "أضف العلبة",
    repeatsOk: "يمكن تكرار النكهة", flavourRule: "كل نكهة مرة واحدة", included: "ضمن السعر",
    added: "أُضيف إلى طلبك", checkout: "إتمام الطلب", subtotal: "المجموع الفرعي",
    emptyText: "ابدأ بعلبة، أو تصفّح القائمة كاملة.",
    viewOrder: "عرض الطلب",
    searchPh: "ابحث في القائمة…", noResults: "لا نتائج لـ «{q}»",
    visitUs: "زورونا", poweredBy: "مدعوم من", call: "اتصل",
    inYourBox: "ما في علبتك", tapToSwap: "اضغط على نكهة لتبديلها.", swapThis: "اضغط للتبديل", whatsapp: "تواصل معنا عبر واتساب",
    spotAddons: "إضافات على القطع", addSpotAddons: "أضف إضافات", pieceN: "القطعة {n}",
  },
};

export function makeT(lang) {
  const table = T[lang] || T.en;
  return (key, vars) => {
    let s = table[key] ?? T.en[key] ?? key;
    if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.split(`{${k}}`).join(String(v)); });
    return s;
  };
}

/**
 * DR-002 option A: what the owner screens call a checkout row.
 *
 * Every storefront checkout is saved as `pending` just before WhatsApp opens,
 * and Menugic cannot see whether the customer then pressed Send. So the owner
 * dashboard, reports and exports call these rows "orders started", never
 * "orders" / "sales" / "revenue". Wording only: the counts are unchanged.
 *
 * The owner dashboard UI is English; `ar` follows the same keys for the places
 * that already switch on the restaurant language (Analytics PDF export).
 */
export const ORDER_WORDS = {
  en: {
    started: "Orders started",
    value: "Value of orders started",
    average: "Average order started",
    help: "Checkouts sent to WhatsApp. We can't see whether the customer pressed Send.",
  },
  ar: {
    started: "طلبات بدأت",
    value: "قيمة الطلبات التي بدأت",
    average: "متوسط الطلب الذي بدأ",
    help: "طلبات أُرسلت إلى واتساب. لا يمكننا معرفة ما إذا ضغط الزبون على «إرسال».",
  },
};

export const STARTED = ORDER_WORDS.en.started;
export const STARTED_VALUE = ORDER_WORDS.en.value;
export const STARTED_AVERAGE = ORDER_WORDS.en.average;
export const STARTED_HELP = ORDER_WORDS.en.help;

/** "1 order started" / "3 orders started". */
export const startedCount = (n) => `${n} order${Number(n) === 1 ? "" : "s"} started`;

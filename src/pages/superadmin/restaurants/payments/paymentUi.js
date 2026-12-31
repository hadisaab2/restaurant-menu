/**
 * Labels and formatting shared by the payments grid columns and the payments
 * panel. The status itself is computed by the server (utilities/billingSchedule.js
 * in template-back) and arrives as restaurant.billing.status.
 */

export const STATUS = {
  overdue: { label: "Overdue", color: "error", rank: 0 },
  suspended: { label: "Suspended", color: "error", rank: 1 },
  due_soon: { label: "Due soon", color: "warning", rank: 2 },
  paid: { label: "Paid", color: "success", rank: 3 },
  not_set: { label: "No plan", color: "default", rank: 4 },
};
// Schedule rows: the same words, "upcoming" for later months.
export const ROW_STATUS = {
  overdue: { label: "Overdue", color: "error" },
  due_soon: { label: "Due soon", color: "warning" },
  upcoming: { label: "Upcoming", color: "default" },
};

/** Grid filter chips, in the order the owner works through them. */
export const FILTERS = [
  { id: "all", label: "All" },
  { id: "overdue", label: "Overdue" },
  { id: "due_soon", label: "Due soon" },
  { id: "paid", label: "Paid" },
  { id: "not_set", label: "No plan" },
];

export const statusOf = (restaurant) => (restaurant && restaurant.billing && restaurant.billing.status) || "not_set";

/** Suspended counts with overdue (both are unpaid). */
export const matchesFilter = (restaurant, filter) => {
  if (!filter || filter === "all") return true;
  const s = statusOf(restaurant);
  return filter === "overdue" ? s === "overdue" || s === "suspended" : s === filter;
};

export const countByFilter = (restaurants = []) => {
  const out = { all: restaurants.length };
  for (const f of FILTERS) if (f.id !== "all") out[f.id] = restaurants.filter((r) => matchesFilter(r, f.id)).length;
  return out;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2027-01-17" → "17 Jan 2027" (no time zone involved). */
export const fmtDate = (d) => {
  if (!d) return "—";
  const [y, m, day] = String(d).slice(0, 10).split("-").map(Number);
  if (!y || !m || !day) return "—";
  return `${day} ${MONTHS[m - 1]} ${y}`;
};

export const usd = (n) => (n == null || n === "" || isNaN(Number(n)) ? "—" : `$${Number(n).toFixed(2)}`);

/** "in 5 days", "today", "3 days late". */
export const relativeDue = (days) => {
  if (days == null) return "";
  if (days === 0) return "due today";
  if (days === 1) return "tomorrow";
  if (days > 1) return `in ${days} days`;
  return days === -1 ? "1 day late" : `${-days} days late`;
};

/** Monthly $20 / Yearly $200 (or the old Amount when no plan price was set yet). */
export const planLabel = (b) => {
  if (!b) return "—";
  const cycle = b.cycle === "yearly" ? "Yearly" : "Monthly";
  if (b.price != null) return `${cycle} ${usd(b.price)}`;
  return b.legacyAmount != null ? `${cycle} · ${usd(b.legacyAmount)}?` : cycle;
};

/** Today in Beirut as YYYY-MM-DD (the date the superadmin most often enters). */
export const beirutToday = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Beirut", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

/** Lebanese numbers → international digits for wa.me (03 123456 / 76 973 501 / +961…). */
export const waDigits = (phone) => {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("961")) return d.replace(/^9610/, "961");
  if (d.startsWith("0")) d = d.slice(1);
  return d.length >= 7 && d.length <= 8 ? `961${d}` : d;
};

/** wa.me link: opens WhatsApp (app or web) with the text ready; no WhatsApp API involved. */
export const waLink = (phone, text) => {
  const digits = waDigits(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text || "")}`;
};

export const errText = (e) => (e && e.response && e.response.data && e.response.data.message) || "Something went wrong — try again";

// ── Calendar maths (same rules as template-back/utilities/billingSchedule.js) ──
const pad = (n) => String(n).padStart(2, "0");
const parts = (d) => String(d).slice(0, 10).split("-").map(Number);
const dim = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const addDays = (d, n) => {
  const [y, m, day] = parts(d);
  const t = new Date(Date.UTC(y, m - 1, day + n));
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
};
/** n months after d, keeping its day, clamped to the month's length (31 Jan + 1 → 28/29 Feb). */
export const addMonthsClamped = (d, n) => {
  const [y, m, day] = parts(d);
  const idx = y * 12 + (m - 1) + n;
  const ny = Math.floor(idx / 12);
  const nm = (idx % 12) + 1;
  return `${ny}-${pad(nm)}-${pad(Math.min(day, dim(ny, nm)))}`;
};
/** A payment of `count` months (or years) starting on `start`: what it covers and when the next one is due. */
export const periodFrom = (start, cycle, count = 1) => {
  const months = Math.max(1, Number(count) || 1) * (cycle === "yearly" ? 12 : 1);
  const next = addMonthsClamped(start, months);
  return { periodStart: start, periodEnd: addDays(next, -1), nextDue: next };
};

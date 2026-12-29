/**
 * Brand for the menu loading screen. Pure: no DOM, no storage.
 *
 * The same rules live in the backend (template-back services/splashBrand.js),
 * which fills the splash in index.html before the app loads. Both repos run the
 * same fixture (__fixtures__/splash-brand.json here, tests/fixtures/splash-brand.json
 * there), so the server's first paint and this fallback always agree.
 *
 * Every colour that leaves this file is regenerated as "#rrggbb" from parsed
 * numbers, so nothing from a theme can reach CSS except seven safe characters.
 */

// Background when the theme has none, by template (each theme's own fallback).
export const TEMPLATE_BG = {
  1: "#ffffff", 2: "#faf8f4", 3: "#ffffff", 4: "#faf8f4", 5: "#ffffff",
  6: "#ffffff", 7: "#fafaf8", 8: "#f8f4eb", 9: "#fbfaf8", 10: "#fbf8f2",
};

// The 28 restaurants whose loading screen was hard-coded: a full splash image stored
// in the bucket under the restaurant's name, on this colour. Kept until their theme
// carries splashBackground / splashImage (template-back scripts/migrate-splash-theme.js).
export const LEGACY = {
  kacodoner: "#ffe9e2", aldaouksweets: "#e1dbca", junkies: "#111111", cheeseboard: "#194b70",
  balloweenevent: "#fefdfe", the1burger: "#038796", alsharqsweets: "#f5f5f5", paradise: "#f9e2f0",
  medilaser: "#f8f8f8", pizzafactory: "#232323", magnifico: "#719371", jadeerorganics: "#bcc1aa",
  shamacosmetics: "#fde4fd", brewsociety: "#ededed", "beit-wurud": "#fee6f3", beitmariam: "#01acb9",
  powermunch: "#a9d05e", albahar: "#ededed", harkousfoods: "#fcfcff", pizzalata: "#80a475",
  "syrian-restaurant": "#80a475", majedzuheir: "#29aeb7", frieslab: "#fff5e6", aseel: "#184a47",
  kraydes: "#0f003b", "lafleur-doree": "#dfc4ca", yorgosupp: "#dcdcdc", reflex: "#f6f5f5",
};

const NAMED = { white: "#ffffff", black: "#000000" };
export const INK_DARK = "#141414";
export const INK_LIGHT = "#ffffff";
const DEFAULT_BUCKET = "menugic-images";
const HEX6 = /^#[0-9a-f]{6}$/;

const hex2 = (n) => n.toString(16).padStart(2, "0");

/** Any theme colour → "#rrggbb", or null. Accepts #rgb, #rrggbb, #rrggbbaa, rgb()/rgba() with plain numbers, white/black. */
export const toHex = (value) => {
  if (typeof value !== "string") return null;
  const v = value.trim().toLowerCase();
  if (v.length > 40) return null;
  let m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(v);
  if (m) return `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`;
  m = /^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/.exec(v);
  if (m) return `#${m[1]}`;
  m = /^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*(?:[,/]\s*(?:\d{1,3}%|\d*\.?\d+)\s*)?\)$/.exec(v);
  if (m) {
    const c = [m[1], m[2], m[3]].map(Number);
    if (c.some((n) => n > 255)) return null;
    return `#${c.map(hex2).join("")}`;
  }
  return NAMED[v] || null;
};

/** The only way a colour may reach CSS. */
export const safeHex = (hex) => (typeof hex === "string" && HEX6.test(hex) ? hex : null);

const channel = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const luminance = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};
export const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
export const TRACK_DARK = "rgba(20,20,20,.12)";
export const TRACK_LIGHT = "rgba(255,255,255,.24)";
// Loading-screen settings in the theme (Superadmin → Restaurants → edit → "Loading screen").
export const SPLASH_COLOR_KEYS = ["splashBackground", "splashBar", "splashInk"];
export const SPLASH_NAME_MAX = 40;
/** A custom brand name for the splash: no control characters, at most 40 characters. */
export const cleanSplashName = (v) =>
  // eslint-disable-next-line no-control-regex
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, SPLASH_NAME_MAX).trim() : "";
export const inkFor = (bg) => (contrast(bg, INK_DARK) >= contrast(bg, INK_LIGHT) ? INK_DARK : INK_LIGHT);

const parseJson = (v) => {
  if (v && typeof v === "object") return v;
  try {
    const o = JSON.parse(v || "{}");
    return o && typeof o === "object" ? o : {};
  } catch (e) {
    return {};
  }
};

const encodeObjectName = (name) => name.split("/").map(encodeURIComponent).join("/");

/** Bucket object name or absolute https URL → https URL safe for an attribute, or null. */
export const imageUrl = (value, bucket = DEFAULT_BUCKET) => {
  if (typeof value !== "string") return null;
  const v = value.trim();
  // eslint-disable-next-line no-control-regex
  if (!v || v.length > 400 || /[\u0000-\u001f"'<>\\`]/.test(v)) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) {
    try {
      const u = new URL(v);
      return u.protocol === "https:" ? u.href : null;
    } catch (e) {
      return null;
    }
  }
  if (v.startsWith("/") || v.includes("..")) return null;
  return `https://storage.googleapis.com/${bucket}/${encodeObjectName(v)}`;
};

/** "beit-wurud" → "Beit Wurud". */
export const titleCase = (slug) =>
  String(slug || "")
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");

/**
 * Restaurant (API object) → splash brand:
 * { slug, name, bg, ink, accent, bar, track, logo, image, lang, dir, tpl }.
 * theme.splashInk / splashBar override the computed colours, splashLogo "off" shows the
 * name instead of the logo, splashName replaces the name.
 */
export const brandFromRestaurant = (r, { bucket = DEFAULT_BUCKET } = {}) => {
  if (!r || typeof r !== "object") return null;
  const slug = String(r.name || "").toLowerCase();
  const theme = parseJson(r.theme);
  const tpl = Number.isInteger(Number(r.template_id)) && TEMPLATE_BG[Number(r.template_id)] ? Number(r.template_id) : null;
  const legacy = LEGACY[slug] || null;
  const bg =
    safeHex(toHex(theme.splashBackground)) ||
    safeHex(legacy) ||
    safeHex(toHex(theme.backgroundColor)) ||
    (tpl ? TEMPLATE_BG[tpl] : null) ||
    "#ffffff";
  const ink = safeHex(toHex(theme.splashInk)) || inkFor(bg);
  const accent = safeHex(toHex(theme.mainColor));
  const bar = safeHex(toHex(theme.splashBar)) || (accent && contrast(accent, bg) >= 3 ? accent : ink);
  const track = luminance(ink) > 0.5 ? TRACK_LIGHT : TRACK_DARK;
  const showLogo = theme.splashLogo !== "off";
  const image = showLogo ? imageUrl(theme.splashImage, bucket) || (legacy ? imageUrl(slug, bucket) : null) : null;
  // logoSmallURL: the small splash copy of the logo (≤ 512 px), when the server knows one exists.
  const logo = showLogo ? imageUrl(r.logoSmallURL, bucket) || imageUrl(r.logoURL, bucket) : null;
  const lang = r.default_language === "ar" ? "ar" : "en";
  const name = cleanSplashName(theme.splashName) || String(r.display_name || titleCase(r.name)).trim().slice(0, 60);
  return { slug, name, bg, ink, accent, bar, track, logo, image, lang, dir: lang === "ar" ? "rtl" : "ltr", tpl };
};

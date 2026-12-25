/**
 * Studio preview mode for the customer menu.
 *
 * A menu opened with
 *   ?studio=1        → live preview inside the Super Admin Studio (settings arrive by postMessage)
 *   ?preview=<code>  → shareable preview link (settings are encoded in the link)
 * shows edited settings on top of the real restaurant without saving anything.
 *
 * Without one of those parameters nothing here runs, so normal visits are unchanged.
 * In preview mode: every non-GET request (orders, feedback, tracking, category logs) is
 * blocked, WhatsApp is not opened, and the Meta Pixel is not started.
 */
import axios from "axios";

const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
export const PREVIEW_MODE = params.has("studio") ? "studio" : params.has("preview") ? "link" : null;
export const isPreview = () => PREVIEW_MODE !== null;
export const previewParam = () => params.get("preview");

// ── What a preview may change ─────────────────────────────────────────────
// Only look-and-layout settings. Never credentials, payment keys, billing or account fields.
export const PREVIEW_TOP_FIELDS = {
  template_id: "template",
  font: "text",
  font_size: "text",
  category_type: "text",
  languages: "text",
  default_language: "text",
  currency: "text",
  en_slogan: "text",
  ar_slogan: "text",
  en_slogan_subtext: "text",
  ar_slogan_subtext: "text",
  all_items_style: "text",
  product_details_carousel_style: "text",
  show_all_items_category: "bool",
  show_about_us: "bool",
  show_slider_image: "bool",
  has_slider: "bool",
};
export const PREVIEW_FEATURE_FIELDS = {
  cart: "bool", delivery_order: "bool", takeaway_order: "bool", dinein_order: "bool",
  feedback: "bool", contact_info: "bool", about_us: "bool", social_media: "bool", share: "bool",
  search: "bool", install_app: "bool", user_registration: "bool", quick_add_requires_options: "bool",
  landing_columns: "number",
  announcement_enabled: "bool", announcement_en: "text", announcement_ar: "text",
};

const MAX_TEXT = 400;
const cleanValue = (type, v) => {
  if (type === "bool") return typeof v === "boolean" ? v : undefined;
  if (type === "number") { const n = Number(v); return Number.isFinite(n) && n >= 1 && n <= 6 ? n : undefined; }
  if (type === "template") { const n = Number(v); return Number.isInteger(n) && n >= 1 && n <= 9 ? n : undefined; }
  return typeof v === "string" ? v.slice(0, MAX_TEXT) : undefined;
};

// A shared ?preview= link is attacker-controllable, so it may not switch the
// template or set the slogan (SEC-004, SEC-042). The origin-checked Studio may.
export const LINK_MODE_BLOCKED_FIELDS = ["template_id", "en_slogan", "ar_slogan"];

// Theme values end up inside CSS. Allow only what real themes hold: hex
// colours, rgb()/rgba()/hsl()/hsla() with plain numbers, single words
// ("white", "transparent", "classic") or "". Anything with ; { } : < > or
// quotes is dropped, so a value can never close a CSS rule.
export const SAFE_THEME_VALUE = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?)\(\s*[0-9.,%\s/]+\)|[a-z][a-z-]{0,30}|)$/i;

/**
 * Keep only allowed keys with the right value types. Returns null when nothing is left.
 * mode "link" (a shared ?preview= code) also drops LINK_MODE_BLOCKED_FIELDS.
 */
export function sanitizeOverrides(raw, { mode = "studio" } = {}) {
  if (!raw || typeof raw !== "object") return null;
  const out = {};
  Object.entries(PREVIEW_TOP_FIELDS).forEach(([k, type]) => {
    if (mode === "link" && LINK_MODE_BLOCKED_FIELDS.includes(k)) return;
    if (k in raw) { const v = cleanValue(type, raw[k]); if (v !== undefined) out[k] = v; }
  });
  if (raw.theme && typeof raw.theme === "object") {
    const theme = {};
    Object.entries(raw.theme).forEach(([k, v]) => {
      if (/^[A-Za-z][A-Za-z0-9_]{0,60}$/.test(k) && typeof v === "string" && v.length <= 60 && SAFE_THEME_VALUE.test(v.trim())) theme[k] = v.trim();
    });
    if (Object.keys(theme).length) out.theme = theme;
  }
  if (raw.features && typeof raw.features === "object") {
    const features = {};
    Object.entries(PREVIEW_FEATURE_FIELDS).forEach(([k, type]) => {
      if (k in raw.features) { const v = cleanValue(type, raw.features[k]); if (v !== undefined) features[k] = v; }
    });
    if (Object.keys(features).length) out.features = features;
  }
  return Object.keys(out).length ? out : null;
}

// ── Link encoding (URL-safe base64 of UTF-8 JSON) ─────────────────────────
export function encodeOverrides(overrides) {
  const bytes = new TextEncoder().encode(JSON.stringify(overrides || {}));
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeOverrides(code) {
  try {
    const b64 = String(code).replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
    const json = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    return sanitizeOverrides(JSON.parse(json), { mode: "link" });
  } catch {
    return null;
  }
}

const parseJSON = (s) => {
  if (s && typeof s === "object") return s;
  try { return JSON.parse(s || "{}") || {}; } catch { return {}; }
};

/**
 * Restaurant data with overrides applied. `theme` and `features` stay JSON strings,
 * the same shape the API returns, so themes read them exactly as they do today.
 */
export function applyOverrides(data, overrides) {
  if (!data || !overrides) return data;
  const { theme, features, ...top } = overrides;
  const next = { ...data, ...top };
  if (theme) next.theme = JSON.stringify({ ...parseJSON(data.theme), ...theme });
  if (features) next.features = JSON.stringify({ ...parseJSON(data.features), ...features });
  return next;
}

/** Origins allowed to drive a live preview (the Super Admin page). */
export const isTrustedStudioOrigin = (origin) => {
  try {
    const { hostname } = new URL(origin);
    return hostname === "menugic.com" || hostname.endsWith(".menugic.com") || hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
};

// ── Guards + on-page notice ───────────────────────────────────────────────
let noticeTimer;
export function previewNotice(text) {
  if (!PREVIEW_MODE || typeof document === "undefined") return;
  let el = document.getElementById("menugic-preview-notice");
  if (!el) {
    el = document.createElement("div");
    el.id = "menugic-preview-notice";
    el.setAttribute("role", "status");
    el.style.cssText =
      "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 32px);" +
      "padding:10px 16px;border-radius:999px;background:#1d1b19;color:#fff;font:600 13px/1.35 system-ui,sans-serif;" +
      "box-shadow:0 10px 24px -10px rgba(0,0,0,.5);text-align:center;transition:opacity .2s;pointer-events:none";
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.style.opacity = "1";
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { el.style.opacity = "0"; }, 2800);
}

function mountBadge() {
  // The shareable link shows a small badge; inside the Studio the frame already says "preview".
  if (PREVIEW_MODE !== "link") return;
  const add = () => {
    if (document.getElementById("menugic-preview-badge")) return;
    const el = document.createElement("div");
    el.id = "menugic-preview-badge";
    el.textContent = "Preview · not live";
    el.style.cssText =
      "position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:2147483647;padding:4px 10px;border-radius:999px;" +
      "background:rgba(29,27,25,.82);color:#fff;font:700 11px/1.3 system-ui,sans-serif;letter-spacing:.04em;pointer-events:none";
    document.body.appendChild(el);
  };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
}

const BLOCKED_MSG = "Preview mode: nothing is sent or saved.";

export function installPreviewGuards() {
  if (!PREVIEW_MODE || typeof window === "undefined") return;
  window.__MENUGIC_PREVIEW__ = PREVIEW_MODE;

  // Orders, feedback, customer sign-up, category logs… all go through axios with a non-GET method.
  axios.interceptors.request.use((config) => {
    const method = (config.method || "get").toLowerCase();
    if (method !== "get" && method !== "head" && method !== "options") {
      const err = new Error(BLOCKED_MSG);
      err.isPreviewBlock = true;
      return Promise.reject(err);
    }
    return config;
  });

  // Analytics tracking uses fetch POST: answer it locally instead.
  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init = {}) => {
    const method = (init.method || (typeof Request !== "undefined" && input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method !== "GET" && method !== "HEAD") {
      return Promise.resolve(new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } }));
    }
    return realFetch(input, init);
  };

  mountBadge();
}

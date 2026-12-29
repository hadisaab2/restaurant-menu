/**
 * The branded loading screen (#mg-splash in public/index.html).
 *
 * The page arrives with the splash already painted: the server fills in the
 * store's colours, logo and name (template-back services/ogPage.js), and the
 * inline script in index.html decides whether it shows at all (html.mg-store:
 * a store's home page, not Studio or preview links). This module takes it away
 * once the menu is on screen, and remembers the brand for the next visit.
 *
 *   isSplashActive()  the splash is showing on this page
 *   hideSplash()      after the theme mounted: at least 500 ms on screen, two
 *                     frames for the theme to paint, then a 250 ms fade (120 ms
 *                     with reduced motion) and the node is removed
 *   showSplashError() the menu could not be loaded: message + "Try again"
 *   saveBrand(b)      remember this store's brand (localStorage mg:brand:<slug>)
 *   currentBrand()    the brand this page started with (server, or saved)
 *   stylesReady()     resolves once the app's stylesheet applies (the server may
 *                     load it without blocking the splash)
 */
import { safeHex } from "./brand";

export const MIN_VISIBLE_MS = 500;
export const FADE_MS = 250;
export const FADE_REDUCED_MS = 120;
const KEY = "mg:brand:";
const HTTPS_IMG = /^https:\/\/storage\.googleapis\.com\/[^\s"'<>\\]+$/;

const doc = () => (typeof document !== "undefined" ? document : null);
export const splashEl = () => doc()?.getElementById("mg-splash") || null;

/** The splash is on this page and the inline script turned it on. */
export const isSplashActive = () => {
  const d = doc();
  return Boolean(d && splashEl() && d.documentElement.classList.contains("mg-store"));
};

const reducedMotion = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    return false;
  }
};

/** performance.mark for the hand-off timing ("mg:theme-ready", "mg:splash-out", "mg:splash-gone"). */
export const markSplash = (name) => {
  try {
    performance.mark(`mg:${name}`);
  } catch (e) {
    /* old browsers */
  }
};

const now = () => (typeof performance !== "undefined" && performance.now ? performance.now() : Date.now());
const nextFrame = (fn) => (typeof requestAnimationFrame === "function" ? requestAnimationFrame(fn) : setTimeout(fn, 16));

/** Removes the splash node, and the server's brand style (it also paints <html>), right away. */
export const removeSplash = () => {
  const el = splashEl();
  if (el && el.parentNode) el.parentNode.removeChild(el);
  const style = doc()?.getElementById("mg-brand");
  if (style && style.parentNode) style.parentNode.removeChild(style);
};

let hiding = null;
/** Fades the splash out once the menu is painted. Safe to call more than once. */
export const hideSplash = () => {
  if (hiding) return hiding;
  const el = splashEl();
  if (!el) return Promise.resolve();
  markSplash("hide");
  hiding = new Promise((resolve) => {
    let shown = true;
    try {
      shown = window.getComputedStyle(el).display !== "none";
    } catch (e) {
      shown = true;
    }
    if (!shown) {
      removeSplash();
      resolve();
      return;
    }
    const t0 = typeof window !== "undefined" && typeof window.__mgSplashT0 === "number" ? window.__mgSplashT0 : 0;
    const wait = Math.max(0, MIN_VISIBLE_MS - (now() - t0));
    setTimeout(() => {
      nextFrame(() =>
        nextFrame(() => {
          el.setAttribute("aria-busy", "false");
          el.classList.add("mg-out");
          markSplash("splash-out");
          setTimeout(() => {
            removeSplash();
            markSplash("splash-gone");
            resolve();
          }, reducedMotion() ? FADE_REDUCED_MS : FADE_MS);
        })
      );
    }, wait);
  });
  return hiding;
};

/** The menu could not be loaded: show the message and "Try again" now. */
export const showSplashError = () => {
  const el = splashEl();
  if (!el) return false;
  el.classList.add("mg-err");
  el.setAttribute("aria-busy", "false");
  return true;
};

const storeSlug = () => {
  const d = doc();
  const style = d?.getElementById("mg-brand");
  if (style && style.dataset.slug) return style.dataset.slug;
  try {
    return window.location.hostname.split(".")[0].toLowerCase();
  } catch (e) {
    return "";
  }
};

/** Remembers a brand (from brandFromRestaurant) for this store's next visit. Strict values only. */
export const saveBrand = (brand) => {
  if (!brand || !/^[a-z0-9-]{1,63}$/.test(brand.slug || "")) return false;
  const bg = safeHex(brand.bg);
  const ink = safeHex(brand.ink);
  const bar = safeHex(brand.bar);
  if (!bg || !ink || !bar) return false;
  const value = {
    bg, ink, bar,
    logo: HTTPS_IMG.test(brand.logo || "") ? brand.logo : null,
    image: HTTPS_IMG.test(brand.image || "") ? brand.image : null,
    name: String(brand.name || "").slice(0, 60),
    lang: brand.lang === "ar" ? "ar" : "en",
    tpl: Number.isInteger(brand.tpl) ? brand.tpl : null,
  };
  try {
    const next = JSON.stringify(value);
    if (window.localStorage.getItem(KEY + brand.slug) !== next) window.localStorage.setItem(KEY + brand.slug, next);
    return true;
  } catch (e) {
    return false;
  }
};

/** The brand this page started with: { slug, tpl, lang, source: "server" | "saved" }, or null. */
export const currentBrand = () => {
  const d = doc();
  if (!d) return null;
  const style = d.getElementById("mg-brand");
  if (style) {
    const tpl = Number(style.dataset.tpl);
    return { slug: style.dataset.slug || "", tpl: Number.isInteger(tpl) && tpl > 0 ? tpl : null, lang: style.dataset.lang === "ar" ? "ar" : "en", source: "server" };
  }
  const slug = storeSlug();
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY + slug) || "null");
    if (saved && safeHex(saved.bg)) {
      return { slug, tpl: Number.isInteger(saved.tpl) ? saved.tpl : null, lang: saved.lang === "ar" ? "ar" : "en", source: "saved" };
    }
  } catch (e) {
    /* storage blocked */
  }
  return null;
};

/**
 * Resolves once the app's own stylesheet applies. The server may send it as a
 * non-blocking preload (data-mg-css) that the inline script turns into a
 * stylesheet on load; the theme should not mount before that.
 */
export const stylesReady = ({ timeoutMs = 8000 } = {}) => {
  const d = doc();
  if (!d) return Promise.resolve();
  const pending = () =>
    Array.from(d.querySelectorAll('link[data-mg-css][href^="/static/css/"]')).filter((l) => l.rel !== "stylesheet" || !l.sheet);
  const apply = () => pending().forEach((l) => { if (l.rel !== "stylesheet") l.rel = "stylesheet"; });
  // The inline script did not run (blocked?): nothing would apply the stylesheets, so do it now.
  if (typeof window !== "undefined" && typeof window.__mgSplashT0 !== "number") apply();
  if (!pending().length) return Promise.resolve();
  return new Promise((resolve) => {
    const started = now();
    const check = () => {
      if (!pending().length) return resolve();
      if (now() - started > timeoutMs) {
        apply();
        return resolve();
      }
      setTimeout(check, 30);
    };
    check();
  });
};

/** Tests only: forget an earlier hideSplash(). */
export const _resetSplashState = () => {
  hiding = null;
};

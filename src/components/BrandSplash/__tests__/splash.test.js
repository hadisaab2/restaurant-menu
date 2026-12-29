/**
 * Branded splash: the shared brand rules (same fixture as template-back) and the
 * hide / error / save behaviour of splash.js.
 */
import fixture from "../__fixtures__/splash-brand.json";
import { brandFromRestaurant, toHex, safeHex, contrast } from "../brand";
import {
  hideSplash,
  showSplashError,
  saveBrand,
  currentBrand,
  isSplashActive,
  removeSplash,
  stylesReady,
  _resetSplashState,
  MIN_VISIBLE_MS,
  FADE_MS,
  FADE_REDUCED_MS,
} from "../splash";

const mount = ({ active = true, server = null } = {}) => {
  document.head.innerHTML = server
    ? `<style id="mg-brand" data-slug="${server.slug}" data-tpl="${server.tpl}" data-lang="${server.lang}"></style>`
    : "";
  document.body.innerHTML = '<div id="mg-splash" aria-busy="true"><div class="mg-stage"></div></div><div id="root"></div>';
  document.documentElement.className = active ? "mg-store" : "mg-nosplash";
};

const setReducedMotion = (on) => {
  window.matchMedia = jest.fn().mockImplementation((q) => ({ matches: on && q.includes("reduce"), media: q }));
};

beforeEach(() => {
  jest.useFakeTimers();
  _resetSplashState();
  window.localStorage.clear();
  setReducedMotion(false);
  window.__mgSplashT0 = 0;
  jest.spyOn(performance, "now").mockReturnValue(0);
  window.requestAnimationFrame = (fn) => setTimeout(fn, 16);
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe("shared brand fixture (same file as template-back tests/fixtures/splash-brand.json)", () => {
  test.each(fixture.map((c) => [c.title, c]))("%s", (_title, c) => {
    expect(brandFromRestaurant(c.input)).toEqual(c.expected);
  });
});

describe("brand rules", () => {
  test("only #rrggbb ever comes out of a colour", () => {
    for (const v of ["red;}", "#12345", "url(x)", "rgb(1,2)", "expression(1)", "#fff;x", "", null, 42]) expect(toHex(v)).toBeNull();
    expect(safeHex("#ABCDEF")).toBeNull(); // upper case is normalized by toHex first
    expect(toHex("#ABCDEF")).toBe("#abcdef");
  });
  test("the bar uses the accent only when it reads on the background (3:1)", () => {
    const b = brandFromRestaurant({ name: "x", template_id: 2, theme: { backgroundColor: "#ffffff", mainColor: "#ffee00" } });
    expect(contrast("#ffee00", "#ffffff")).toBeLessThan(3);
    expect(b.bar).toBe(b.ink);
  });
});

describe("hideSplash", () => {
  test("keeps a painted splash at least 500 ms, then two frames, then a 250 ms fade, then removes it", async () => {
    mount();
    const done = hideSplash();
    const el = document.getElementById("mg-splash");
    jest.advanceTimersByTime(MIN_VISIBLE_MS - 1);
    expect(el.classList.contains("mg-out")).toBe(false);
    jest.advanceTimersByTime(1 + 16 + 16);
    expect(el.classList.contains("mg-out")).toBe(true);
    expect(el.getAttribute("aria-busy")).toBe("false");
    expect(document.getElementById("mg-splash")).not.toBeNull();
    jest.advanceTimersByTime(FADE_MS);
    await done;
    expect(document.getElementById("mg-splash")).toBeNull();
  });

  test("no extra wait once 500 ms have passed since the page started", async () => {
    mount();
    performance.now.mockReturnValue(2000);
    const done = hideSplash();
    jest.advanceTimersByTime(32);
    expect(document.getElementById("mg-splash").classList.contains("mg-out")).toBe(true);
    jest.advanceTimersByTime(FADE_MS);
    await done;
    expect(document.getElementById("mg-splash")).toBeNull();
  });

  test("reduced motion: a 120 ms fade", async () => {
    setReducedMotion(true);
    mount();
    performance.now.mockReturnValue(5000);
    const done = hideSplash();
    jest.advanceTimersByTime(32 + FADE_REDUCED_MS);
    await done;
    expect(document.getElementById("mg-splash")).toBeNull();
  });

  test("a splash that is not shown is removed at once; calling twice is harmless", async () => {
    mount();
    document.getElementById("mg-splash").style.display = "none";
    await Promise.all([hideSplash(), hideSplash()]);
    expect(document.getElementById("mg-splash")).toBeNull();
  });

  test("no splash at all: resolves", async () => {
    document.body.innerHTML = "";
    await expect(hideSplash()).resolves.toBeUndefined();
  });
});

describe("state helpers", () => {
  test("isSplashActive needs the node and html.mg-store", () => {
    mount({ active: true });
    expect(isSplashActive()).toBe(true);
    mount({ active: false });
    expect(isSplashActive()).toBe(false);
    mount({ server: { slug: "x", tpl: 2, lang: "en" } });
    removeSplash();
    expect(document.getElementById("mg-splash")).toBeNull();
    expect(document.getElementById("mg-brand")).toBeNull();
  });

  test("showSplashError adds mg-err and ends aria-busy", () => {
    mount();
    expect(showSplashError()).toBe(true);
    const el = document.getElementById("mg-splash");
    expect(el.classList.contains("mg-err")).toBe(true);
    expect(el.getAttribute("aria-busy")).toBe("false");
  });

  test("currentBrand reads the server's style first", () => {
    mount({ server: { slug: "qa-splash-t4", tpl: 4, lang: "ar" } });
    expect(currentBrand()).toEqual({ slug: "qa-splash-t4", tpl: 4, lang: "ar", source: "server" });
  });
});

describe("saveBrand", () => {
  const brand = fixture[0].expected;

  test("stores strict values under mg:brand:<slug> and currentBrand finds them", () => {
    mount();
    expect(saveBrand(brand)).toBe(true);
    const saved = JSON.parse(window.localStorage.getItem("mg:brand:qa-splash-t4"));
    expect(saved).toEqual({ bg: "#faf8f4", ink: "#141414", bar: "#c8201a", logo: brand.logo, image: null, name: "Qa Splash T4", lang: "en", tpl: 4 });
  });

  test("refuses bad colours, a bad slug, and drops non-bucket images", () => {
    expect(saveBrand({ ...brand, bg: "red;}" })).toBe(false);
    expect(saveBrand({ ...brand, slug: "../x" })).toBe(false);
    expect(saveBrand({ ...brand, logo: "https://evil.example/x.png" })).toBe(true);
    expect(JSON.parse(window.localStorage.getItem("mg:brand:qa-splash-t4")).logo).toBeNull();
  });

  test("storage that throws is not an error", () => {
    jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(saveBrand(brand)).toBe(false);
    mount();
    expect(currentBrand()).toBeNull();
  });
});

describe("stylesReady", () => {
  test("resolves at once without deferred stylesheets", async () => {
    document.head.innerHTML = '<link rel="stylesheet" href="/static/css/main.1.css">';
    await expect(stylesReady()).resolves.toBeUndefined();
  });

  test("applies a deferred stylesheet itself when the inline script did not run, after the timeout at the latest", async () => {
    delete window.__mgSplashT0;
    performance.now.mockImplementation(() => Date.now());
    document.head.innerHTML = '<link rel="preload" as="style" data-mg-css href="/static/css/main.1.css">';
    const p = stylesReady({ timeoutMs: 100 });
    expect(document.querySelector("link").rel).toBe("stylesheet");
    jest.advanceTimersByTime(200);
    await p;
  });
});

/**
 * DR-003: one pixel per page, every event to that pixel only.
 */
const MENUGIC = "111111111111111";
const CLIENT = "100000000000001";

const setUrl = (url) => {
  delete window.location;
  window.location = new URL(url);
};

const load = () => {
  let mod;
  process.env.REACT_APP_MENUGIC_PIXEL_ID = MENUGIC;
  jest.isolateModules(() => {
    mod = require("./metaPixel");
  });
  return mod;
};

beforeEach(() => {
  window.fbq = jest.fn();
  document.body.innerHTML = "<script></script>";
});

test("Menugic pixel only on menugic.com / www marketing pages", () => {
  const cases = [
    ["https://menugic.com/", true],
    ["https://www.menugic.com/v4", true],
    ["https://menugic.com/login", false],
    ["https://menugic.com/superadmin/owner/5", false],
    ["https://menugic.com/restaurant/admin", false],
    ["https://menugic.com/sales/dashboard", false],
    ["https://menugic.com/error/notfound", false],
    ["https://coffee-demo-vip.menugic.com/", false],
    ["https://coffee-demo-vip.staging.menugic.com/", false],
  ];
  cases.forEach(([url, expected]) => {
    setUrl(url);
    expect(load().isMenugicMarketingPage()).toBe(expected);
  });
});

test("initMetaPixel does nothing off the marketing pages", () => {
  setUrl("https://stop-and-shop.menugic.com/");
  const m = load();
  m.initMetaPixel();
  m.metaViewContent({ productId: 1, price: 2 });
  expect(window.fbq).not.toHaveBeenCalled();
});

test("restaurant pixel needs meta_pixel on and a 15-16 digit id", () => {
  const m = load();
  expect(m.shouldLoadRestaurantPixel({ meta_pixel_id: CLIENT, features: '{"meta_pixel":true}' })).toBe(true);
  expect(m.shouldLoadRestaurantPixel({ meta_pixel_id: CLIENT, features: { meta_pixel: true } })).toBe(true);
  expect(m.shouldLoadRestaurantPixel({ meta_pixel_id: CLIENT, features: '{"meta_pixel":false}' })).toBe(false);
  expect(m.shouldLoadRestaurantPixel({ meta_pixel_id: CLIENT, features: null })).toBe(false);
  expect(m.shouldLoadRestaurantPixel({ meta_pixel_id: "12345", features: '{"meta_pixel":true}' })).toBe(false);
  expect(m.shouldLoadRestaurantPixel({ meta_pixel_id: "abc", features: "not json" })).toBe(false);
});

test("store events go to the store pixel only, with trackSingle", () => {
  setUrl("https://coffee-demo-vip.menugic.com/");
  const m = load();
  m.initRestaurantPixel(CLIENT);
  m.metaViewContent({ productId: 7, price: 3 });
  m.metaPurchase({ orderId: "x", items: [{ product_id: 7 }], totalValue: 3 });
  m.metaCategoryView({ categoryId: 1 });
  const calls = window.fbq.mock.calls;
  expect(calls).toContainEqual(["set", "autoConfig", false, CLIENT]);
  expect(calls).toContainEqual(["init", CLIENT]);
  expect(calls.some((c) => c[0] === "track" || c[0] === "trackCustom")).toBe(false);
  expect(calls.some((c) => c.includes(MENUGIC))).toBe(false);
  expect(calls.filter((c) => c[0] === "trackSingle").map((c) => c[2])).toEqual(["PageView", "ViewContent", "Purchase"]);
  expect(calls).toContainEqual(["trackSingleCustom", CLIENT, "CategoryView", expect.any(Object)]);
  expect(window.fbq.disablePushState).toBe(true);
});

test("marketing page: Menugic pixel gets one PageView", () => {
  setUrl("https://menugic.com/");
  const m = load();
  m.initMetaPixel();
  m.initMetaPixel();
  expect(window.fbq.mock.calls.filter((c) => c[0] === "init")).toEqual([["init", MENUGIC]]);
  expect(window.fbq.mock.calls.filter((c) => c[0] === "trackSingle")).toEqual([["trackSingle", MENUGIC, "PageView"]]);
});

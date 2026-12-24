/**
 * Meta Pixel Integration for Menugic (DR-003)
 *
 * One pixel per page, never both:
 * - Menugic's own pixel (REACT_APP_MENUGIC_PIXEL_ID) only on Menugic's
 *   marketing pages on menugic.com / www.menugic.com (initMetaPixel, called
 *   from the landing pages, not from App.jsx).
 * - A restaurant's pixel only on that restaurant's menu, and only when the
 *   restaurant has the meta_pixel feature on (initRestaurantPixel, called from
 *   the Template HOCs; see shouldLoadRestaurantPixel).
 *
 * Every event goes to the one active pixel with trackSingle / trackSingleCustom,
 * so nothing is broadcast to other pixels that happen to be initialised.
 */

const MENUGIC_PIXEL_ID = process.env.REACT_APP_MENUGIC_PIXEL_ID;
const PIXEL_ID_RE = /^\d{15,16}$/;
const MARKETING_HOSTS = ["menugic.com", "www.menugic.com"];
// Admin and error pages on the marketing host never get the pixel.
const NO_PIXEL_PATHS = [/^\/login(\/|$)/, /^\/superadmin/, /^\/restaurant\/admin/, /^\/sales/, /^\/error\//];

// The pixel every event goes to; null means events do nothing.
let activePixelId = null;
const initializedPixels = new Set();

export const isValidPixelId = (id) => PIXEL_ID_RE.test(String(id || ""));

/** True on Menugic's own marketing pages only. */
export const isMenugicMarketingPage = () => {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname.toLowerCase();
  if (!MARKETING_HOSTS.includes(host)) return false;
  const path = window.location.pathname || "/";
  return !NO_PIXEL_PATHS.some((re) => re.test(path));
};

const parseFeatures = (raw) => {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
};

/** A restaurant's pixel loads only with the meta_pixel feature on and a well-formed id. */
export const shouldLoadRestaurantPixel = (restaurant) =>
  Boolean(restaurant) && parseFeatures(restaurant.features).meta_pixel === true && isValidPixelId(restaurant.meta_pixel_id);

/**
 * Load the fbevents.js script (once).
 */
const loadFbScript = () => {
  if (typeof window === "undefined") return;
  if (!window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  }
  // No automatic PageView on history.pushState (category/product URL changes).
  window.fbq.disablePushState = true;
};

/**
 * Init one pixel and make it the active one. autoConfig is switched off so
 * fbevents does not send automatic button-click / page-metadata events.
 */
const initPixel = (pixelId) => {
  loadFbScript();
  window.fbq("set", "autoConfig", false, pixelId);
  window.fbq("init", pixelId);
  window.fbq("trackSingle", pixelId, "PageView");
  initializedPixels.add(pixelId);
};

/**
 * Initialize Menugic's own pixel. Called from the marketing landing pages;
 * does nothing on any other host or on admin / error paths.
 */
export const initMetaPixel = () => {
  if (typeof window === "undefined") return;
  if (!isValidPixelId(MENUGIC_PIXEL_ID) || !isMenugicMarketingPage()) return;
  if (!initializedPixels.has(MENUGIC_PIXEL_ID)) initPixel(MENUGIC_PIXEL_ID);
  activePixelId = MENUGIC_PIXEL_ID;
};

/**
 * Initialize a restaurant-specific pixel. Called when the restaurant data
 * loads (Template HOCs), only after shouldLoadRestaurantPixel(). Safe to call
 * multiple times; only inits each pixel once.
 */
export const initRestaurantPixel = (pixelId) => {
  if (typeof window === "undefined") return;
  if (!isValidPixelId(pixelId) || pixelId === MENUGIC_PIXEL_ID) return;
  if (!initializedPixels.has(pixelId)) initPixel(pixelId);
  activePixelId = pixelId;
};

/**
 * Fire a standard Meta event on the active pixel only.
 */
const fbqTrack = (eventName, params = {}) => {
  if (activePixelId && typeof window !== "undefined" && window.fbq) {
    window.fbq("trackSingle", activePixelId, eventName, params);
  }
};

/**
 * Fire a custom Meta event on the active pixel only.
 */
const fbqCustom = (eventName, params = {}) => {
  if (activePixelId && typeof window !== "undefined" && window.fbq) {
    window.fbq("trackSingleCustom", activePixelId, eventName, params);
  }
};

// ── Standard e-commerce events ──

export const metaPageView = () => fbqTrack("PageView");

export const metaViewContent = ({ productId, productName, price, category, currency = "USD" }) => {
  fbqTrack("ViewContent", {
    content_ids: [productId],
    content_name: productName,
    content_category: category,
    content_type: "product",
    value: price,
    currency,
  });
};

export const metaAddToCart = ({ productId, productName, price, quantity = 1, currency = "USD" }) => {
  fbqTrack("AddToCart", {
    content_ids: [productId],
    content_name: productName,
    content_type: "product",
    value: price * quantity,
    currency,
    num_items: quantity,
  });
};

export const metaInitiateCheckout = ({ items = [], totalValue = 0, currency = "USD" }) => {
  fbqTrack("InitiateCheckout", {
    content_ids: items.map((i) => i.product_id || i.id),
    content_type: "product",
    value: totalValue,
    currency,
    num_items: items.length,
  });
};

export const metaPurchase = ({ orderId, items = [], totalValue = 0, currency = "USD" }) => {
  fbqTrack("Purchase", {
    content_ids: items.map((i) => i.product_id || i.id),
    content_type: "product",
    value: totalValue,
    currency,
    num_items: items.length,
    order_id: orderId,
  });
};

export const metaSearch = ({ searchQuery, restaurantId }) => {
  fbqTrack("Search", {
    search_string: searchQuery,
    content_category: restaurantId,
  });
};

export const metaLead = ({ restaurantId }) => {
  fbqTrack("Lead", {
    content_category: restaurantId,
  });
};

// ── Custom Menugic events ──

export const metaCategoryView = ({ categoryId, categoryName, restaurantId }) => {
  fbqCustom("CategoryView", {
    category_id: categoryId,
    category_name: categoryName,
    restaurant_id: restaurantId,
  });
};

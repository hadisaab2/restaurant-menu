/**
 * Order status page link (/o/<token>) for restaurants with "order_tracking" on.
 *
 * The token is made in the browser, before WhatsApp opens: the order is saved
 * in the background (iOS blocks the WhatsApp popup if we wait), so the message
 * can't wait for the server. buildStyledMessage() adds "Follow your order: …"
 * and addOrder sends the same token with the order. Themes differ in which of
 * the two runs first, so both read one pending token that lives for a minute.
 */
let config = { enabled: false, slug: null, lang: "en" };
let pending = null; // { token, at }
const TTL_MS = 60 * 1000;

const parseFeatures = (raw) => {
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
};

/** Called once the restaurant has loaded (HOC/SubDomainTemplate). */
export function configureOrderTracking(restaurant, restaurantName) {
  const features = parseFeatures(restaurant && restaurant.features);
  config = {
    enabled: features.order_tracking === true,
    slug: restaurantName || (restaurant && restaurant.name) || null,
    lang: restaurant && restaurant.default_language === "ar" ? "ar" : "en",
  };
}

const newToken = () => {
  const bytes = new Uint8Array(16);
  const c = typeof window !== "undefined" && (window.crypto || window.msCrypto);
  if (c && c.getRandomValues) c.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256); // very old browsers
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

/** The token for the order being placed now (same one for message and save). */
export function currentOrderToken() {
  if (!config.enabled) return null;
  if (!pending || Date.now() - pending.at > TTL_MS) pending = { token: newToken(), at: Date.now() };
  return pending.token;
}

export function orderStatusUrl(token) {
  return token ? `${window.location.origin}/o/${token}` : null;
}

/** The line appended to the WhatsApp order message, or "" when tracking is off. */
export function trackingLine(activeLanguage) {
  const token = currentOrderToken();
  if (!token) return "";
  const url = orderStatusUrl(token);
  return activeLanguage === "ar" ? `تابع طلبك: ${url}` : `Follow your order: ${url}`;
}

/** After the order is saved: a new order gets a new token. */
export function orderTokenUsed() {
  pending = null;
}

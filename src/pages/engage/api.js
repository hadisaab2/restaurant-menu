/**
 * Client for the engagement API (/public/engage on the backend).
 * Staff PIN sessions are kept per restaurant in localStorage on the counter
 * device; the owner dashboard uses its usual accessToken cookie.
 */
import axios from "axios";
import { getCookie } from "../../utilities/manageCookies";

export const ENGAGE = `${process.env.REACT_APP_BASE_URL}/public/engage`;

const staffKey = (slug) => `menugic_staff_${slug}`;

export const staffSession = {
  get(slug) {
    try {
      return JSON.parse(localStorage.getItem(staffKey(slug)) || "null");
    } catch (e) {
      return null;
    }
  },
  set(slug, session) {
    try {
      localStorage.setItem(staffKey(slug), JSON.stringify(session));
    } catch (e) {
      /* private mode: the session lasts for this page only */
    }
  },
  clear(slug) {
    try {
      localStorage.removeItem(staffKey(slug));
    } catch (e) {
      /* ignore */
    }
  },
};

/** The customer's own card link, remembered on their phone per restaurant. */
const cardKey = (slug) => `menugic_card_${slug}`;
export const savedCard = {
  get(slug) {
    try {
      return localStorage.getItem(cardKey(slug)) || null;
    } catch (e) {
      return null;
    }
  },
  set(slug, token) {
    try {
      localStorage.setItem(cardKey(slug), token);
    } catch (e) {
      /* private mode */
    }
  },
  clear(slug) {
    try {
      localStorage.removeItem(cardKey(slug));
    } catch (e) {
      /* ignore */
    }
  },
};

const errorOf = (err) => {
  const data = err && err.response && err.response.data;
  const e = new Error((data && data.message) || "Something went wrong. Check the connection and try again.");
  e.status = err && err.response && err.response.status;
  e.code = data && data.code;
  e.data = data;
  return e;
};

const call = async (method, path, { token, data, params, headers } = {}) => {
  try {
    const res = await axios({
      method,
      url: `${ENGAGE}${path}`,
      data,
      params,
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(headers || {}) },
    });
    return res.data;
  } catch (err) {
    throw errorOf(err);
  }
};

export const api = {
  get: (path, opts) => call("get", path, opts),
  post: (path, data, opts = {}) => call("post", path, { ...opts, data }),
  put: (path, data, opts = {}) => call("put", path, { ...opts, data }),
  patch: (path, data, opts = {}) => call("patch", path, { ...opts, data }),
  del: (path, opts) => call("delete", path, opts),
};

/** The owner dashboard's token. */
export const ownerToken = () => getCookie("accessToken");

/** Owner sign-in from the staff screen (same /auth/signin as the dashboard). */
export const ownerSignIn = async (username, password) => {
  try {
    const res = await axios.post(`${process.env.REACT_APP_BASE_URL}/auth/signin`, { username, password });
    return res.data;
  } catch (err) {
    throw errorOf(err);
  }
};

/** A fresh key per user action, so a double tap or retry is counted once. */
export const actionKey = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/** Opens a wa.me link (call from a click handler so it isn't blocked). */
export const openWhatsApp = (link) => {
  if (!link) return;
  const w = window.open(link, "_blank", "noopener");
  if (!w) window.location.href = link;
};

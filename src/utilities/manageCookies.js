import Cookies from "js-cookie";

// While a superadmin uses a restaurant's own dashboard (the owner view opened
// from Superadmin → Restaurants → edit), the owner's login lives only in
// memory on that page: it is read in place of the cookies, and writing or
// deleting these keys never touches the superadmin's real cookies.
const SESSION_KEYS = ["accessToken", "userInfo"];
let ownerSession = null;

export const startOwnerSession = (accessToken, userInfo) => {
  ownerSession = { accessToken, userInfo };
};

export const isOwnerSession = () => ownerSession !== null;

export const setCookie = (key, value) => {
  if (ownerSession && SESSION_KEYS.includes(key)) {
    ownerSession[key] = value;
    return;
  }
  const oneYearFromNow = new Date();
  oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);

  Cookies.set(key, value, { expires: oneYearFromNow, ...cookieSecurity() });
};

// The login cookie never travels over plain HTTP and is not sent on
// cross-site sub-requests (SEC-022). Lax keeps links from WhatsApp/email
// working; http://localhost development keeps working without Secure.
export const cookieSecurity = () => ({
  secure: typeof window !== "undefined" && window.location.protocol === "https:",
  sameSite: "Lax",
});

export const getCookie = (key) =>
  ownerSession && SESSION_KEYS.includes(key) ? ownerSession[key] : Cookies.get(key);

export const deleteCookie = (key) => {
  if (ownerSession && SESSION_KEYS.includes(key)) return;
  Cookies.remove(key);
};

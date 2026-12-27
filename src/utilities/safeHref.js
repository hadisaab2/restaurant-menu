/**
 * Links built from scraped or third-party data (SEC-043, T-040): only http(s)
 * URLs become an href. Anything else (javascript:, data:, vbscript: ...) gives
 * undefined, so the link renders as text without an href.
 */
export const safeHref = (url) => {
  const s = typeof url === "string" ? url.trim() : "";
  return /^https?:\/\//i.test(s) ? s : undefined;
};

export default safeHref;

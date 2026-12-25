/**
 * safeHtml(): the only way HTML from the database (product descriptions, rich
 * text, message previews) reaches dangerouslySetInnerHTML (SEC-009, SEC-004).
 *
 * Keeps every formatting construct stores use today: p/div/span/br/hr,
 * b/strong/i/em/u/s, lists, headings, blockquote/code/pre, <font color size
 * face>, style= (colour, font-size, alignment...), class, dir/align, and links.
 * Removes script/iframe/object/embed/forms/svg/img and anything else not
 * listed, every on* handler, data-* attributes, and javascript:/data: URLs.
 * Links keep http(s), mailto, tel (wa.me is https) only; rel always gets
 * "noopener noreferrer" and target is limited to _blank/_self.
 *
 * Usage: <div dangerouslySetInnerHTML={safeHtml(description)} />
 */
import createDOMPurify from "dompurify";

export const SAFE_HTML_CONFIG = {
  ALLOWED_TAGS: [
    "p", "div", "span", "br", "hr", "b", "strong", "i", "em", "u", "s", "strike", "del", "ins",
    "sub", "sup", "small", "big", "mark", "font", "ul", "ol", "li", "h1", "h2", "h3", "h4", "h5", "h6",
    "blockquote", "code", "pre", "a",
  ],
  ALLOWED_ATTR: ["style", "class", "dir", "align", "title", "color", "size", "face", "href", "target", "rel"],
  ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:)/i,
  // With a custom URI regexp DOMPurify checks every non-URI-safe attribute
  // value against it; these hold plain words, never URLs, so only href is checked.
  ADD_URI_SAFE_ATTR: ["target", "rel", "color", "size", "face", "align", "dir"],
  ALLOW_DATA_ATTR: false,
  ALLOW_UNKNOWN_PROTOCOLS: false,
};

// CSS declarations that can load resources, run script in old engines or
// overlay the page; everything else (color, font-size, text-align...) stays.
const BAD_CSS = /url\s*\(|expression\s*\(|javascript:|vbscript:|behaviou?r\s*:|-moz-binding|@import|position\s*:\s*(fixed|sticky)/i;
const cleanStyle = (value) =>
  String(value)
    .split(";")
    .filter((decl) => decl.trim() && !BAD_CSS.test(decl))
    .join(";");

const REQUIRED_REL = ["noopener", "noreferrer"];

let purifier = null;
const getPurifier = () => {
  if (purifier) return purifier;
  if (typeof window === "undefined") return null;
  purifier = createDOMPurify(window);
  purifier.addHook("uponSanitizeAttribute", (node, data) => {
    if (data.attrName === "style") {
      if (!BAD_CSS.test(data.attrValue)) return; // unchanged for normal content
      const cleaned = cleanStyle(data.attrValue);
      if (cleaned.trim()) data.attrValue = cleaned;
      else data.keepAttr = false;
    }
  });
  purifier.addHook("afterSanitizeAttributes", (node) => {
    if (node.nodeName !== "A") return;
    if (node.hasAttribute("target")) {
      const t = node.getAttribute("target");
      if (t !== "_blank" && t !== "_self") node.setAttribute("target", "_blank");
    }
    if (node.hasAttribute("href") || node.hasAttribute("target")) {
      const rel = (node.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      const missing = REQUIRED_REL.filter((r) => !rel.includes(r));
      if (missing.length) node.setAttribute("rel", [...rel, ...missing].join(" "));
    }
  });
  return purifier;
};

/** Sanitised HTML string. Without a DOM (never in the browser) it returns escaped text. */
export const sanitizeHtml = (input) => {
  const html = input == null ? "" : String(input);
  if (!html) return "";
  const p = getPurifier();
  if (!p) return html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return p.sanitize(html, SAFE_HTML_CONFIG);
};

/** For dangerouslySetInnerHTML={safeHtml(x)}. */
export const safeHtml = (input) => ({ __html: sanitizeHtml(input) });

export default safeHtml;

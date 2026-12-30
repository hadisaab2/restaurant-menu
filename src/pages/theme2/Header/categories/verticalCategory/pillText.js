// Theme 2 category pills: text fitting and the first-letter fallback.
// Pure helpers (tested in __tests__/pillText.test.js) plus one cheap canvas measure.

export const BASE_FONT_PX = 12;
export const MIN_FONT_PX = 10;
// Cards visible across the row on any width: about 4, and the peek of the next one
// hints that the row scrolls.
export const VISIBLE_PILLS = 4.2;

// Words of a name, split on whitespace ("Italian Specialty" -> ["Italian", "Specialty"]).
export function splitWords(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean);
}

// Width of the widest word: each word measured (character count is not width).
export function widestWord(text, measure) {
  return splitWords(text).reduce((max, w) => Math.max(max, measure(w) || 0), 0);
}

// Font size that lets the widest word fit on one line, never below the minimum.
// wordWidth is that word's width at the base size; available is the text box width.
// Steps of 0.25px so every pill with the same need gets the same size.
export function fitFontSize(wordWidth, available, base = BASE_FONT_PX, min = MIN_FONT_PX) {
  if (!(wordWidth > 0) || !(available > 0) || wordWidth <= available) return base;
  const fitted = Math.floor(((base * available) / wordWidth) * 4) / 4;
  return Math.max(min, Math.min(base, fitted));
}

// First letter or digit of a name, for the icon circle of a category without an image.
// Skips leading punctuation ("(New) Items" -> "N"); upper-cases Latin; "" when there is none.
export function categoryInitial(name) {
  const chars = Array.from(String(name || "").trim());
  const first = chars.find((c) => /[\p{L}\p{N}]/u.test(c));
  return first ? first.toLocaleUpperCase() : "";
}

// Width of a word in the given CSS font, measured on one shared offscreen canvas (no layout).
let ctx;
export function measureWord(word, font) {
  if (!word) return 0;
  try {
    if (ctx === undefined) {
      ctx = (typeof document !== "undefined" && document.createElement("canvas").getContext("2d")) || null;
    }
    if (!ctx) return 0;
    ctx.font = font;
    return ctx.measureText(word).width;
  } catch (e) {
    return 0;
  }
}

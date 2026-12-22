/**
 * Loyalty card themes and the style resolver. A theme is a full starting look
 * (every colour, layout, font); the owner's saved card_style overrides any of
 * it. resolveStyle() is the one place that turns program design + restaurant
 * branding into what LoyaltyCard draws.
 */

// ── colour helpers ──
export const hexToRgb = (hex) => {
  const h = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!h) return [31, 41, 55];
  const n = parseInt(h[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (rgb) => `#${rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")}`;
/** Mix two colours; t = share of b. */
export const mix = (a, b, t) => {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
};
export const rgba = (hex, a) => `rgba(${hexToRgb(hex).join(",")},${a})`;
export const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};
export const inkOn = (hex) => (luminance(hex) > 0.62 ? "#14161a" : "#ffffff");
export const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v || "");

// ── fonts (Google Fonts, loaded once when a card is drawn) ──
export const FONTS = {
  fredoka: { label: "Rounded", family: `"Fredoka", "Cairo", system-ui, sans-serif`, weight: 700, spacing: "0.03em" },
  playfair: { label: "Classic serif", family: `"Playfair Display", "Cairo", Georgia, serif`, weight: 700, spacing: "0.04em" },
  montserrat: { label: "Modern", family: `"Montserrat", "Cairo", system-ui, sans-serif`, weight: 800, spacing: "0.08em" },
  cairo: { label: "Arabic-first", family: `"Cairo", system-ui, sans-serif`, weight: 800, spacing: "0.02em" },
};
let fontsLoaded = false;
export const loadCardFonts = () => {
  if (fontsLoaded || typeof document === "undefined") return;
  fontsLoaded = true;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Fredoka:wght@500;600;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@600;700&display=swap";
  document.head.appendChild(link);
};

// ── themes ──
export const THEMES = [
  {
    key: "forest", label: "Forest & Cream", layout: "split", font: "fredoka",
    colors: { bg: "#1a3a2f", bg2: null, text: "#ffffff", lines: "#ffffff", empty: "#e2d6c8", filled: "#e2d6c8", icon: "#7a4a24", reward: "#fbbd56", reward_text: "#3a2412" },
  },
  { key: "brand", label: "Your brand", layout: "split", font: "fredoka", brand: true },
  {
    key: "midnight", label: "Midnight Gold", layout: "split", font: "playfair",
    colors: { bg: "#121216", bg2: "#23232c", text: "#f3e9cf", lines: "#c9a54a", empty: "#2c2c36", filled: "#c9a54a", icon: "#121216", reward: "#f3e9cf", reward_text: "#121216" },
  },
  {
    key: "espresso", label: "Espresso", layout: "split", font: "fredoka",
    colors: { bg: "#3b2417", bg2: null, text: "#f6e7d3", lines: "#f6e7d3", empty: "#f6e7d3", filled: "#f6e7d3", icon: "#3b2417", reward: "#d98c3f", reward_text: "#ffffff" },
  },
  {
    key: "kraft", label: "Kraft Paper", layout: "split", font: "fredoka", texture: true,
    colors: { bg: "#d9bd8f", bg2: null, text: "#3a2716", lines: "#3a2716", empty: "#f3e7cf", filled: "#f3e7cf", icon: "#9b2c1f", reward: "#9b2c1f", reward_text: "#fff6e6" },
  },
  {
    key: "minimal", label: "Clean White", layout: "split", font: "montserrat",
    colors: { bg: "#ffffff", bg2: null, text: "#111111", lines: "#111111", empty: "#efefef", filled: "#111111", icon: "#ffffff", reward: "#e85d3f", reward_text: "#ffffff" },
  },
  {
    key: "blush", label: "Blush", layout: "split", font: "playfair",
    colors: { bg: "#f5e6e2", bg2: null, text: "#5b2a33", lines: "#5b2a33", empty: "#ffffff", filled: "#ffffff", icon: "#b0646a", reward: "#b0646a", reward_text: "#ffffff" },
  },
  {
    key: "ocean", label: "Ocean", layout: "split", font: "montserrat",
    colors: { bg: "#0f3b5f", bg2: "#08243b", text: "#ffffff", lines: "#7cc6e8", empty: "#dceef7", filled: "#dceef7", icon: "#0f3b5f", reward: "#ffd166", reward_text: "#0f3b5f" },
  },
  {
    key: "neon", label: "Night Neon", layout: "split", font: "montserrat", glow: true,
    colors: { bg: "#0b0b12", bg2: "#15152a", text: "#ffffff", lines: "#ff3d81", empty: "#1f1f30", filled: "#ff3d81", icon: "#0b0b12", reward: "#3df5c4", reward_text: "#0b0b12" },
  },
  { key: "photo", label: "Your photo", layout: "split", font: "fredoka", photo: true },
];

/** Cards saved before themes existed used these names. */
const OLD = { wallet: "brand", midnight: "midnight", kraft: "kraft", minimal: "minimal", photo: "photo", neon: "neon" };
export const themeOf = (key) => THEMES.find((t) => t.key === (OLD[key] || key)) || THEMES[0];

/** Full colour set for a theme; "brand" and "photo" are built from the restaurant colour. */
export const themeColors = (theme, brandColor) => {
  if (theme.colors) return { ...theme.colors };
  const b = isHex(brandColor) ? brandColor : "#1f2937";
  const ink = inkOn(b);
  if (theme.photo) {
    return { bg: mix(b, "#000000", 0.35), bg2: null, text: "#ffffff", lines: "#ffffff", empty: "#ffffff", filled: "#ffffff", icon: luminance(b) > 0.8 ? "#14161a" : b, reward: "#fbbd56", reward_text: "#2b1d05" };
  }
  return {
    bg: b, bg2: mix(b, "#000000", 0.28), text: ink, lines: ink,
    empty: ink === "#ffffff" ? mix(b, "#ffffff", 0.84) : mix(b, "#000000", 0.08),
    filled: ink === "#ffffff" ? "#ffffff" : "#14161a",
    icon: ink === "#ffffff" ? b : "#ffffff",
    reward: "#fbbd56", reward_text: "#2b1d05",
  };
};

export const defaultTexts = (needed, rewardEn, rewardAr) => ({
  title_en: "Loyalty card",
  title_ar: "بطاقة الولاء",
  tagline_en: rewardEn ? `Collect ${needed} stamps, get ${rewardEn}` : "",
  tagline_ar: rewardAr ? `اجمع ${needed} طوابع واحصل على ${rewardAr}` : "",
  badge_en: "FREE",
  badge_ar: "مجاناً",
});

/**
 * What the card draws: theme colours, then the owner's own colours on top,
 * then texts (owner's, or defaults built from the reward).
 */
export const resolveStyle = ({ design = {}, brandColor, needed = 8, rewardEn = "", rewardAr = "" }) => {
  const saved = design.style || {};
  const theme = themeOf(saved.preset && saved.preset !== "custom" ? saved.preset : design.card_design);
  const base = themeColors(theme, design.accent_color || brandColor);
  const colors = { ...base };
  for (const [k, v] of Object.entries(saved.colors || {})) if (isHex(v)) colors[k] = v;
  // A saved style always carries bg2: empty there means "no gradient".
  if (saved.colors && "bg2" in saved.colors) colors.bg2 = isHex(saved.colors.bg2) ? saved.colors.bg2 : null;
  const texts = defaultTexts(needed, rewardEn, rewardAr);
  for (const k of Object.keys(texts)) if (saved[k]) texts[k] = saved[k];
  return {
    theme: theme.key,
    layout: saved.layout || theme.layout,
    font: FONTS[saved.font] ? saved.font : theme.font,
    colors,
    showLines: saved.show_lines !== false,
    texture: Boolean(theme.texture),
    glow: Boolean(theme.glow),
    photo: theme.photo ? design.card_bg_url || null : null,
    overlay: typeof saved.photo_overlay === "number" ? saved.photo_overlay : 0.55,
    ...texts,
  };
};

/** The style object saved to the server for a theme (colours filled in). */
export const styleForTheme = (theme, brandColor, keepTexts = {}) => ({
  preset: theme.key,
  layout: theme.layout,
  font: theme.font,
  colors: themeColors(theme, brandColor),
  show_lines: true,
  photo_overlay: 0.55,
  ...keepTexts,
});

/** Page accent for buttons around the card: the card colour, or its text colour when the card is near white. */
export const pageAccent = (colors) => (luminance(colors.bg) > 0.85 ? colors.text : colors.bg);

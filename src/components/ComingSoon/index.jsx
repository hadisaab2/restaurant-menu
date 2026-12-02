import React from "react";
import { comingSoonText, comingSoonEmptyText } from "../../utilities/comingSoon";

/**
 * Small pill used for "Coming soon" on categories (and products where a theme
 * has no badge of its own). Colours follow the current text colour so it fits
 * every theme; pass `style` to tune per theme.
 */
export const ComingSoonBadge = ({ lang, style, className }) => (
  <span
    className={className}
    dir={String(lang || "").startsWith("ar") ? "rtl" : "ltr"}
    style={{
      display: "inline-block",
      padding: "2px 8px",
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 600,
      lineHeight: 1.5,
      whiteSpace: "nowrap",
      background: "rgba(0,0,0,0.65)",
      color: "#fff",
      letterSpacing: 0.2,
      verticalAlign: "middle",
      ...style,
    }}
  >
    {comingSoonText(lang)}
  </span>
);

/** Friendly message shown instead of an empty product list. */
export const ComingSoonEmptyState = ({ lang, style, className }) => (
  <div
    className={className}
    dir={String(lang || "").startsWith("ar") ? "rtl" : "ltr"}
    style={{
      width: "100%",
      padding: "40px 16px",
      textAlign: "center",
      fontSize: 15,
      opacity: 0.75,
      gridColumn: "1 / -1",
      ...style,
    }}
  >
    {comingSoonEmptyText(lang)}
  </div>
);

export default ComingSoonBadge;

import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { getAnnouncementText } from "../../utilities/checkoutSettings";

/*
 * The super admin's announcement message (e.g. "Free delivery for orders above $40"),
 * shown as a thin bar above the navbar and as a banner in the cart.
 * Both render nothing unless features.announcement_enabled is true and there is text.
 */

const parseTheme = (restaurant) => {
  const raw = restaurant?.theme;
  if (!raw) return {};
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
};

const isHex = (c) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(c || "").trim());

/** Black or white, whichever reads better on the given hex colour. */
const readableOn = (hex) => {
  let h = String(hex).trim().slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (lum + 0.05) / 0.05 > 1.05 / (lum + 0.05) ? "#111111" : "#ffffff";
};

const brandColors = (restaurant) => {
  const theme = parseTheme(restaurant);
  const bg = [theme.mainColor, theme.maincolor].find(isHex) || "#111111";
  return { bg, fg: readableOn(bg) };
};

const dismissKey = (restaurant, text) => `menugic_announcement_closed_${restaurant?.id || ""}_${text}`;

const Bar = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  min-height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 36px;
  box-sizing: border-box;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
`;

// One line for short messages; a long one wraps instead of being cut off on small phones
const BarText = styled.span`
  max-width: 100%;
  overflow-wrap: anywhere;
`;

const Close = styled.button`
  position: absolute;
  inset-inline-end: 4px;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.8;

  &:hover,
  &:focus-visible {
    opacity: 1;
  }
`;

export function AnnouncementBar({ restaurant, activeLanguage = "en" }) {
  const lang = activeLanguage === "ar" ? "ar" : "en";
  const text = getAnnouncementText(restaurant, lang);
  const { bg, fg } = useMemo(() => brandColors(restaurant), [restaurant]);
  const [closed, setClosed] = useState(() => {
    try {
      return sessionStorage.getItem(dismissKey(restaurant, text)) === "1";
    } catch {
      return false;
    }
  });

  if (!text || closed) return null;

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(dismissKey(restaurant, text), "1");
    } catch {
      /* private mode: just hide for this page view */
    }
  };

  return (
    <Bar $bg={bg} $fg={fg} dir={lang === "ar" ? "rtl" : "ltr"} role="note">
      <BarText>{text}</BarText>
      <Close type="button" onClick={close} aria-label={lang === "ar" ? "إغلاق" : "Close"}>
        ✕
      </Close>
    </Bar>
  );
}

const Banner = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 0 4px;
  padding: 10px 12px;
  border-radius: 10px;
  background: ${({ $bg }) => `${$bg}14`};
  border: 1px solid ${({ $bg }) => `${$bg}40`};
  color: ${({ theme }) => theme?.popupTextColor || theme?.textColor || "#111827"};
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
`;

const BannerIcon = styled.span`
  flex: none;
  font-size: 16px;
  line-height: 1;
`;

export function CartAnnouncement({ restaurant, activeLanguage = "en", style }) {
  const lang = activeLanguage === "ar" ? "ar" : "en";
  const text = getAnnouncementText(restaurant, lang);
  const { bg } = useMemo(() => brandColors(restaurant), [restaurant]);
  if (!text) return null;
  return (
    <Banner $bg={bg} dir={lang === "ar" ? "rtl" : "ltr"} role="note" style={style}>
      <BannerIcon aria-hidden="true">📣</BannerIcon>
      <span>{text}</span>
    </Banner>
  );
}

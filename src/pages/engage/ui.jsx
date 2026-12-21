/**
 * Small UI kit for the customer pages and the staff screen. The restaurant's
 * main colour arrives as --brand; everything else is neutral so any brand
 * colour works. Mobile first, large touch targets for the counter.
 */
import React from "react";
import styled, { keyframes } from "styled-components";

export const Page = styled.div`
  --brand: ${(p) => p.$brand || "#1f2937"};
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  min-height: 100vh;
  background: var(--soft);
  color: var(--ink);
  font-family: system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", sans-serif;
  direction: ${(p) => (p.$rtl ? "rtl" : "ltr")};
  -webkit-tap-highlight-color: transparent;
`;

export const Wrap = styled.div`
  max-width: ${(p) => p.$wide ? "1100px" : "520px"};
  margin: 0 auto;
  padding: 16px 16px calc(32px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Card = styled.section`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: ${(p) => (p.$tight ? "12px 14px" : "18px")};
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${(p) => p.$gap || "10px"};
  flex-wrap: ${(p) => (p.$wrap ? "wrap" : "nowrap")};
  justify-content: ${(p) => p.$between ? "space-between" : "flex-start"};
  min-width: 0;
`;

export const H1 = styled.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  text-wrap: balance;
`;
export const H2 = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
`;
export const Muted = styled.div`
  color: var(--muted);
  font-size: ${(p) => p.$small ? "12.5px" : "14px"};
  line-height: 1.45;
`;
export const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
`;

export const Button = styled.button`
  appearance: none;
  border: 1px solid ${(p) => (p.$variant === "ghost" ? "var(--line)" : "transparent")};
  background: ${(p) =>
    p.$variant === "link" ? "transparent" : p.$variant === "ghost" ? "#fff" : p.$variant === "danger" ? "var(--bad)" : p.$variant === "ok" ? "var(--ok)" : p.$variant === "whatsapp" ? "#1f9e55" : "var(--brand)"};
  color: ${(p) => (p.$variant === "ghost" ? "var(--ink)" : p.$variant === "link" ? "var(--brand)" : "#fff")};
  border-radius: 12px;
  min-height: ${(p) => (p.$big ? "60px" : p.$variant === "link" ? "auto" : "44px")};
  padding: ${(p) => (p.$variant === "link" ? "0" : "0 18px")};
  text-align: start;
  text-decoration: ${(p) => (p.$variant === "link" ? "underline" : "none")};
  text-underline-offset: 3px;
  font-size: ${(p) => (p.$big ? "19px" : "15px")};
  font-weight: ${(p) => (p.$variant === "link" ? 600 : 700)};
  cursor: pointer;
  width: ${(p) => (p.$block ? "100%" : "auto")};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.06s ease, opacity 0.15s ease;
  &:active { transform: scale(0.98); }
  &:disabled { opacity: 0.45; cursor: default; transform: none; }
  &:focus-visible { outline: 3px solid color-mix(in srgb, var(--brand) 40%, transparent); outline-offset: 2px; }
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 14px;
  font-size: 17px;
  background: #fff;
  color: var(--ink);
  &:focus { outline: 2px solid var(--brand); border-color: transparent; }
`;
export const Select = styled.select`
  width: 100%;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 12px;
  font-size: 16px;
  background: #fff;
`;
export const TextArea = styled.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: 90px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
`;

export const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12.5px;
  font-weight: 700;
  background: ${(p) => (p.$tone === "ok" ? "#e7f6ee" : p.$tone === "warn" ? "#fef3e2" : p.$tone === "bad" ? "#fdecea" : "var(--soft)")};
  color: ${(p) => (p.$tone === "ok" ? "var(--ok)" : p.$tone === "warn" ? "var(--warn)" : p.$tone === "bad" ? "var(--bad)" : "var(--muted)")};
  white-space: nowrap;
`;

export const Notice = styled.div`
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 14.5px;
  line-height: 1.45;
  background: ${(p) => (p.$tone === "ok" ? "#e7f6ee" : p.$tone === "bad" ? "#fdecea" : p.$tone === "warn" ? "#fef3e2" : "var(--soft)")};
  color: ${(p) => (p.$tone === "ok" ? "var(--ok)" : p.$tone === "bad" ? "var(--bad)" : p.$tone === "warn" ? "var(--warn)" : "var(--ink)")};
`;

const spin = keyframes`to { transform: rotate(360deg); }`;
export const Spinner = styled.div`
  width: 28px;
  height: 28px;
  border: 3px solid var(--line);
  border-top-color: var(--brand);
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  margin: 40px auto;
`;

const BrandBar = styled.header`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;
const Logo = styled.img`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: contain;
  background: #fff;
  border: 1px solid var(--line);
  flex: none;
`;
const BrandName = styled.div`
  font-weight: 800;
  font-size: 17px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
const LangBtn = styled.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;

export function Brand({ restaurant, lang, onLang, right }) {
  if (!restaurant) return null;
  return (
    <BrandBar>
      {restaurant.logo_url && <Logo src={restaurant.logo_url} alt="" />}
      <BrandName>{restaurant.display_name}</BrandName>
      {right}
      {onLang && restaurant.languages && String(restaurant.languages).includes("ar") && (
        <LangBtn type="button" onClick={onLang}>{lang === "ar" ? "English" : "عربي"}</LangBtn>
      )}
    </BrandBar>
  );
}

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${(p) => p.$min || "240px"}, 1fr));
  gap: 12px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th, td { padding: 10px 8px; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; }
  th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); font-weight: 600; }
  td { font-variant-numeric: tabular-nums; }
`;
export const Scroll = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

export const Tabs = styled.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
`;
export const TabBtn = styled.button`
  border: 1px solid ${(p) => (p.$active ? "var(--brand)" : "var(--line)")};
  background: ${(p) => (p.$active ? "var(--brand)" : "#fff")};
  color: ${(p) => (p.$active ? "#fff" : "var(--ink)")};
  border-radius: 999px;
  padding: 9px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
`;

/** Brand-coloured page shell used by the owner dashboard tabs too. */
export function Shell({ brand, rtl, wide, children }) {
  return (
    <Page $brand={brand} $rtl={rtl}>
      <Wrap $wide={wide}>{children}</Wrap>
    </Page>
  );
}

/**
 * Building blocks shared by the dashboard's design editors (loyalty card,
 * QR codes): collapsible groups, colour fields with hex input, choice tiles.
 */
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { FaXmark } from "react-icons/fa6";
import { Button } from "./ui";

export const isHexColor = (v) => /^#[0-9a-f]{6}$/i.test(v || "");

export const Group = styled.details`
  background: #fff;
  border: 1px solid #e9ebf1;
  border-radius: 18px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 6px 18px -12px rgba(16, 24, 40, 0.12);
  overflow: hidden;
  summary {
    list-style: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 18px;
    font-weight: 750;
    font-size: 15px;
  }
  summary::-webkit-details-marker { display: none; }
  summary > i {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: color-mix(in srgb, var(--accent) 12%, #fff);
    color: var(--accent);
    flex: none;
    svg { width: 15px; height: 15px; }
  }
  summary small { display: block; font-weight: 500; font-size: 12.5px; color: var(--muted); margin-top: 2px; }
  summary::after {
    content: "";
    margin-inline-start: auto;
    width: 9px;
    height: 9px;
    border-right: 2px solid #9aa1ad;
    border-bottom: 2px solid #9aa1ad;
    transform: rotate(45deg);
    transition: transform 0.2s ease;
  }
  &[open] summary::after { transform: rotate(-135deg); }
  > div { padding: 2px 18px 18px; display: flex; flex-direction: column; gap: 14px; }
`;

export const Colors = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
`;

const ColorBox = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px 8px 8px;
  border: 1px solid #e9ebf1;
  border-radius: 12px;
  background: #fff;
  min-width: 0;
  opacity: ${(p) => (p.$off ? 0.55 : 1)};
`;

const Swatch = styled.span`
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  flex: none;
  background: ${(p) => p.$c};
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
  input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; cursor: pointer; }
`;

const ColorText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
  b { font-size: 13px; }
  input {
    border: 0;
    padding: 0;
    font: 500 12.5px ui-monospace, SFMono-Regular, Menlo, monospace;
    color: var(--muted);
    background: transparent;
    width: 100%;
    text-transform: uppercase;
    &:focus { outline: none; color: var(--ink); }
  }
`;

export const Choice = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${(p) => p.$min || 150}px, 1fr));
  gap: 10px;
`;

export const ChoiceBtn = styled.button`
  border: 2px solid ${(p) => (p.$on ? "var(--accent)" : "#e9ebf1")};
  background: ${(p) => (p.$on ? "color-mix(in srgb, var(--accent) 6%, #fff)" : "#fff")};
  border-radius: 14px;
  padding: 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  color: var(--ink);
  text-align: start;
  em { font-style: normal; font-size: 26px; line-height: 1; }
  b { font-size: 13px; }
  small { font-size: 12px; color: var(--muted); }
`;

export const Line = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

export function ColorField({ label, value, onChange, optional }) {
  const [text, setText] = useState(value || "");
  useEffect(() => setText(value || ""), [value]);
  const off = optional && !value;
  return (
    <ColorBox $off={off}>
      <Swatch $c={value || "repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 10px 10px"}>
        <input type="color" value={value || "#ffffff"} onChange={(e) => onChange(e.target.value)} aria-label={label} />
      </Swatch>
      <ColorText>
        <b>{label}</b>
        <input
          value={off && !text ? "none" : text}
          onChange={(e) => {
            setText(e.target.value);
            if (isHexColor(e.target.value)) onChange(e.target.value.toLowerCase());
          }}
          onFocus={() => off && setText("#")}
          spellCheck={false}
          aria-label={`${label} hex`}
        />
      </ColorText>
      {optional && value && (
        <Button type="button" $variant="link" onClick={(e) => { e.preventDefault(); onChange(null); }} aria-label="Remove gradient"><FaXmark /></Button>
      )}
    </ColorBox>
  );
}

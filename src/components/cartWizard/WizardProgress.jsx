import React from "react";
import styled, { css } from "styled-components";
import { wizardText } from "./wizardText";

/*
 * The checkout steps along the top of every theme's cart.
 * Each circle is a button: earlier steps open straight away, later ones go
 * through the wizard's own checks (onSelect decides). The line fills up to
 * the current step and, being laid out with logical properties, runs
 * right-to-left in Arabic.
 */
export default function WizardProgress({ steps, current, onSelect, lang }) {
  const t = wizardText(lang);
  const last = Math.max(steps.length - 1, 1);
  return (
    <Track aria-label={t.progress}>
      <Rail aria-hidden="true" $n={steps.length}>
        <Fill style={{ transform: `scaleX(${Math.min(current, last) / last})` }} />
      </Rail>
      {steps.map((step, i) => {
        const state = i < current ? "done" : i === current ? "current" : "next";
        return (
          <Item key={step.id}>
            <Dot
              type="button"
              $state={state}
              aria-current={state === "current" ? "step" : undefined}
              aria-label={t.stepOf(i + 1, steps.length, step.label)}
              onClick={() => i !== current && onSelect(i)}
            >
              <span className="circle" aria-hidden="true">
                {state === "done" ? (
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className="label">{step.label}</span>
            </Dot>
          </Item>
        );
      })}
    </Track>
  );
}

const main = (p) => p.theme.mainColor || p.theme.maincolor || "#007bff";
const ink = (p) => p.theme.popupTextColor || p.theme.textColor || "#1f2328";
const CIRCLE = 28;

const Track = styled.nav`
  position: relative;
  display: flex;
  width: 100%;
  max-width: 600px;
  margin: 0 auto 22px;
  padding: 0;
  direction: inherit;
`;

/* The line runs between the first and last circle centres. */
const Rail = styled.div`
  position: absolute;
  top: ${CIRCLE / 2 + 6}px;
  inset-inline: calc(100% / ${(p) => p.$n} / 2);
  height: 2px;
  border-radius: 2px;
  background: color-mix(in srgb, ${ink} 12%, transparent);
  overflow: hidden;
  transform: translateY(-50%);
`;

const Fill = styled.span`
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background: ${main};
  transform-origin: left center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  [dir="rtl"] & { transform-origin: right center; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

const Item = styled.div`
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  justify-content: center;
`;

const Dot = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 44px;
  max-width: 100%;
  margin: 0;
  padding: 6px 2px 2px;
  border: 0;
  border-radius: 12px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: ${(p) => (p.$state === "current" ? "default" : "pointer")};
  -webkit-tap-highlight-color: transparent;

  &:focus { outline: none; }
  &:focus-visible .circle { outline: 2px solid ${main}; outline-offset: 3px; }

  .circle {
    display: grid;
    place-items: center;
    width: ${CIRCLE}px;
    height: ${CIRCLE}px;
    border-radius: 50%;
    font-size: 12px;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    transition: background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
  }

  .label {
    max-width: 100%;
    font-size: 11px;
    line-height: 1.2;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.25s ease;
  }

  ${(p) =>
    p.$state === "done" &&
    css`
      .circle { background: ${main(p)}; color: #fff; }
      .label { color: color-mix(in srgb, ${ink(p)} 70%, transparent); font-weight: 500; }
      &:hover .circle { transform: scale(1.08); }
    `}

  ${(p) =>
    p.$state === "current" &&
    css`
      .circle {
        background: ${main(p)};
        color: #fff;
        box-shadow: 0 0 0 4px color-mix(in srgb, ${main(p)} 18%, transparent);
      }
      .label { color: ${main(p)}; font-weight: 700; }
    `}

  ${(p) =>
    p.$state === "next" &&
    css`
      .circle {
        background: ${p.theme.popupbackgroundColor || p.theme.backgroundColor || "#fff"};
        color: color-mix(in srgb, ${ink(p)} 50%, transparent);
        box-shadow: inset 0 0 0 1.5px color-mix(in srgb, ${ink(p)} 22%, transparent);
      }
      .label { color: color-mix(in srgb, ${ink(p)} 50%, transparent); font-weight: 500; }
      &:hover .circle { box-shadow: inset 0 0 0 1.5px ${main(p)}; color: ${main(p)}; }
    `}

  @media (prefers-reduced-motion: reduce) {
    .circle, .label { transition: none; }
    &:hover .circle { transform: none; }
  }
`;

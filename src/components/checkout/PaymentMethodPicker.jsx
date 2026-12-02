import React from "react";
import styled from "styled-components";
import { getPaymentMethodHint, getPaymentMethodLabel } from "../../utilities/checkoutSettings";

const isHex = (c) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(c || "").trim());
const accent = (theme) => [theme?.mainColor, theme?.maincolor].find(isHex) || "#111827";
// Theme text colours can be names like "black", so only use them where any CSS colour is valid
const textColor = (theme) => theme?.popupTextColor || theme?.textColor || "#111827";

/** Hex colour with alpha (0–1); non-hex colours fall back to a neutral tint. */
const withAlpha = (color, alpha) => {
  if (!isHex(color)) return `rgba(127, 127, 127, ${alpha})`;
  let h = String(color).trim().slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const a = Math.round(alpha * 255).toString(16).padStart(2, "0");
  return `#${h}${a}`;
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
`;

// "&&" raises specificity so checkout-wide button styles can't override the cards
const Option = styled.button`
  && {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 52px;
    width: 100%;
    margin: 0;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1.5px solid
      ${({ theme, $selected, $hasError }) =>
        $selected ? accent(theme) : $hasError ? "#e53935" : withAlpha(textColor(theme), 0.22)};
    background: ${({ theme, $selected }) => ($selected ? withAlpha(accent(theme), 0.1) : "transparent")};
    box-shadow: none;
    color: ${({ theme }) => textColor(theme)};
    font: inherit;
    text-align: start;
    cursor: pointer;
    outline: none;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }

  &&:focus-visible {
    outline: 2px solid ${({ theme }) => accent(theme)};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      transition: none;
    }
  }
`;

const Radio = styled.span`
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${({ theme, $selected }) => ($selected ? accent(theme) : withAlpha(textColor(theme), 0.45))};
  display: grid;
  place-items: center;

  &::after {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => accent(theme)};
    transform: scale(${({ $selected }) => ($selected ? 1 : 0)});
    transition: transform 0.15s ease;
  }
`;

const Icon = styled.span`
  flex: none;
  font-size: 18px;
  line-height: 1;
`;

const Text = styled.span`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const Name = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
`;

const Hint = styled.span`
  font-size: 11.5px;
  opacity: 0.7;
  line-height: 1.3;
`;

/**
 * Radio-card list of the payment methods the restaurant enabled
 * (see utilities/checkoutSettings.js). Renders nothing when none are enabled.
 */
export default function PaymentMethodPicker({
  methods,
  value,
  onChange,
  activeLanguage = "en",
  deliveryType = "",
  hasError = false,
  ariaLabel,
}) {
  if (!methods || methods.length === 0) return null;
  const lang = activeLanguage === "ar" ? "ar" : "en";

  return (
    <Grid role="radiogroup" aria-label={ariaLabel}>
      {methods.map((m) => {
        const selected = value === m.id;
        const hint = getPaymentMethodHint(m.id, lang, deliveryType);
        return (
          <Option
            key={m.id}
            type="button"
            role="radio"
            aria-checked={selected}
            $selected={selected}
            $hasError={hasError && !value}
            onClick={() => onChange(m.id)}
          >
            <Radio $selected={selected} aria-hidden="true" />
            <Icon aria-hidden="true">{m.icon}</Icon>
            <Text>
              <Name>{getPaymentMethodLabel(m.id, lang, deliveryType)}</Name>
              {hint && <Hint>{hint}</Hint>}
            </Text>
          </Option>
        );
      })}
    </Grid>
  );
}

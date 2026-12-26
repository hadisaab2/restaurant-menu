import styled from "styled-components";
import { breakingPoints, dashboardColors } from "../../../../styles/theme";

const accent = dashboardColors.mainColor;
const cardBorder = "rgba(148, 163, 184, 0.22)";

// Same card as Settings → Logo.
export const Container = styled.form`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 560px;
  background-color: #ffffff;
  border-radius: 16px;
  margin-top: 16px;
  padding: 24px 24px 28px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
  border: 1px solid ${cardBorder};
  box-sizing: border-box;
  gap: 18px;
  text-align: start;

  @media (max-width: ${breakingPoints.sm}px) {
    padding: 18px 16px 22px;
    max-width: 100%;
  }
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: ${(p) => (p.dir === "rtl" ? "0" : "-0.02em")};
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #64748b;
  max-width: 32rem;
`;

export const LangButton = styled.button`
  flex-shrink: 0;
  border: 1.5px solid rgba(148, 163, 184, 0.45);
  background: #ffffff;
  color: #334155;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  &:hover { border-color: ${accent}; color: ${accent}; }
`;

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1.5px solid ${(p) => (p.$error ? "#dc2626" : "rgba(148, 163, 184, 0.55)")};
  font-size: 15px;
  font-weight: 400;
  color: #0f172a;
  background: #ffffff;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  &:focus {
    border-color: ${accent};
    box-shadow: 0 0 0 3px ${accent}26;
  }
`;

export const Hint = styled.span`
  font-size: 0.78rem;
  font-weight: 400;
  color: #64748b;
`;

export const Message = styled.p`
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: ${(p) => (p.$ok ? "#166534" : "#b42318")};
  background: ${(p) => (p.$ok ? "rgba(22, 163, 74, 0.08)" : "rgba(220, 38, 38, 0.07)")};
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-start;
`;

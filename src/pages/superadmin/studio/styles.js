import styled from "styled-components";

const C = {
  card: "#ffffff",
  line: "#e6e9f0",
  text: "#0f172a",
  sub: "#64748b",
  accent: "#5eabb1",
  stage: "#e9ecf3",
};

export const Wrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 12px;
  margin-bottom: 12px;
  background: ${C.card};
  border-radius: 14px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
`;

export const Spacer = styled.div`
  flex: 1 1 auto;
`;

export const ChangesPill = styled.span`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 700;
  background: ${(p) => (p.$on ? "#fff4e0" : "#f1f5f9")};
  color: ${(p) => (p.$on ? "#9a5b00" : C.sub)};
  white-space: nowrap;
`;

export const LinkText = styled.a`
  word-break: break-all;
  font-size: 12.5px;
`;

export const Empty = styled.div`
  padding: 56px 24px;
  text-align: center;
  background: ${C.card};
  border-radius: 14px;
  color: ${C.sub};
  h3 { margin: 0 0 8px; color: ${C.text}; font-size: 20px; }
  p { margin: 0 auto; max-width: 52ch; line-height: 1.5; }
`;

export const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 380px) minmax(0, 1fr);
  gap: 12px;
  height: calc(100vh - 140px);
  min-height: 620px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

export const Panel = styled.div`
  background: ${C.card};
  border-radius: 14px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
  overflow-y: auto;
  min-height: 0;
  @media (max-width: 900px) { max-height: 60vh; }
`;

export const SectionTitle = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 14.5px;
  color: ${C.text};
`;

export const Count = styled.span`
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: #fff4e0;
  color: #9a5b00;
  font-size: 11.5px;
  line-height: 20px;
  text-align: center;
`;

export const Label = styled.p`
  margin: 14px 0 8px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${C.sub};
`;

export const FieldRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
`;

export const SwitchLabel = styled.span`
  font-size: 14px;
`;

export const UndoBtn = styled.button`
  flex: none;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: #fff4e0;
  color: #9a5b00;
  display: grid;
  place-items: center;
  cursor: pointer;
  svg { width: 16px; height: 16px; }
  &:hover { background: #ffe8bf; }
`;

export const UndoSpacer = styled.span`
  flex: none;
  width: 28px;
`;

export const TemplateGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

export const TemplateCard = styled.button`
  position: relative;
  display: grid;
  gap: 4px;
  padding: 10px;
  border: 0;
  border-radius: 10px;
  background: ${(p) => (p.$active ? "#eef8f8" : "#f8fafc")};
  box-shadow: inset 0 0 0 ${(p) => (p.$active ? "2px " + C.accent : "1px " + C.line)};
  text-align: left;
  cursor: pointer;
  b { font-size: 13px; color: ${C.text}; }
  span { font-size: 11.5px; color: ${C.sub}; line-height: 1.35; }
`;

export const Current = styled.i`
  justify-self: start;
  margin-top: 2px;
  padding: 1px 7px;
  border-radius: 999px;
  background: #e2e8f0;
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  color: ${C.sub};
`;

export const Presets = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
`;

export const Preset = styled.button`
  display: grid;
  gap: 6px;
  padding: 8px;
  border: 0;
  border-radius: 10px;
  background: #f8fafc;
  box-shadow: inset 0 0 0 1px ${C.line};
  text-align: left;
  font-size: 12px;
  font-weight: 700;
  color: ${C.text};
  cursor: pointer;
  &:hover { box-shadow: inset 0 0 0 1.5px ${C.accent}; }
`;

export const Swatches = styled.span`
  display: flex;
  height: 16px;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  i { flex: 1; }
`;

export const ColorRow = styled.div`
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 92px 28px;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
`;

export const ColorInput = styled.input`
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  cursor: pointer;
  &::-webkit-color-swatch-wrapper { padding: 0; }
  &::-webkit-color-swatch { border: 1px solid rgba(0, 0, 0, 0.15); border-radius: 50%; }
  &::-moz-color-swatch { border: 1px solid rgba(0, 0, 0, 0.15); border-radius: 50%; }
`;

export const ColorName = styled.span`
  font-size: 13px;
  color: ${C.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Hex = styled.input`
  width: 92px;
  height: 30px;
  box-sizing: border-box;
  padding: 0 8px;
  border: 0;
  border-radius: 8px;
  background: #f1f5f9;
  color: ${C.text};
  font: 600 12px ui-monospace, Consolas, monospace;
  &:focus { outline: 2px solid ${C.accent}; }
`;

export const Stage = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 0;
  overflow: hidden;
  background: ${C.stage};
  border-radius: 14px;
  padding: 44px 16px 16px;
  @media (max-width: 900px) { height: 80vh; }
`;

export const StageBar = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  font-size: 12.5px;
  color: ${C.sub};
  b { color: ${C.text}; }
`;

export const StageLinks = styled.div`
  display: flex;
  gap: 14px;
  white-space: nowrap;
  button, a {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border: 0;
    background: none;
    padding: 0;
    font: inherit;
    font-weight: 700;
    color: #2f7f86;
    text-decoration: none;
    cursor: pointer;
  }
`;

export const DeviceBox = styled.div`
  position: relative;
  flex: none;
`;

export const Device = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
  border-radius: ${(p) => (p.$phone ? "36px" : "14px")};
  overflow: hidden;
  background: #fff;
  box-shadow: 0 0 0 ${(p) => (p.$phone ? "10px" : "6px")} #1d1f24, 0 30px 60px -20px rgba(15, 23, 42, 0.45);
  iframe { width: 100%; height: 100%; border: 0; display: block; }
`;

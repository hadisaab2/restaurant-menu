import styled from "styled-components";

export const OrderTypeContainer = styled.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const DropdownWrapper = styled.div`
  width: 100%;
  
  /* Override SelectWrapper width for BranchSelect and RegionSelect */
  > div[class*="SelectWrapper"],
  div[class*="SelectWrapper"] {
    width: 100% !important;
    max-width: 100% !important;
  }
  
  /* Enhance SelectWrapper styling */
  [class*="SelectWrapper"] {
    height: 44px !important;
    margin-top: 0 !important;
  }
  
  /* Enhance SelectedValue styling */
  [class*="SelectedValue"] {
    padding: 12px 14px !important;
    border-radius: 10px !important;
    border: 2px solid ${(props) => props.theme.mainColor || props.theme.maincolor || "#007bff"} !important;
    background-color: ${(props) => props.theme.categoryUnActive || "#ffffff"} !important;
    color: ${(props) => props.theme.popupTextColor || "#00112b"} !important;
    font-size: 14px !important;
    transition: all 0.2s ease !important;
    
    &:hover {
      border-color: ${(props) => props.theme.mainColor || props.theme.maincolor || "#007bff"} !important;
      box-shadow: 0 0 0 3px ${(props) => props.theme.mainColor ? `${props.theme.mainColor}20` : "rgba(0, 123, 255, 0.1)"} !important;
    }
  }
  
  /* Enhance OptionsList styling */
  [class*="OptionsList"] {
    border-radius: 10px !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15) !important;
    border: 1px solid ${(props) => props.theme.borderColor || "rgba(0, 0, 0, 0.1)"} !important;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${(props) => props.theme.popupTextColor || "#00112b"};
  margin-bottom: 8px;
`;

export const SectionDescription = styled.p`
  font-size: 13px;
  color: ${(props) => props.theme.popupTextColor || "#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  border: 2px solid
    ${(props) =>
      props.hasError
        ? "#ff4444"
        : props.theme.mainColor || props.theme.maincolor || "#007bff"};
  background-color: ${(props) => props.theme.categoryUnActive || "#ffffff"};
  color: ${(props) => props.theme.popupTextColor || "#00112b"};
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 12px;
  padding-right: 36px;

  [dir="rtl"] & {
    background-position: left 16px center;
    padding-right: 14px;
    padding-left: 36px;
  }

  &:focus {
    box-shadow: 0 0 0 3px
      ${(props) =>
        props.hasError
          ? "rgba(255, 68, 68, 0.1)"
          : props.theme.mainColor
          ? `${props.theme.mainColor}20`
          : "rgba(0, 123, 255, 0.1)"};
    border-color: ${(props) =>
      props.hasError
        ? "#ff4444"
        : props.theme.mainColor || props.theme.maincolor || "#007bff"};
  }

  &:hover {
    border-color: ${(props) =>
      props.hasError
        ? "#ff4444"
        : props.theme.mainColor || props.theme.maincolor || "#007bff"};
  }

  option {
    padding: 10px;
    background: ${(props) => props.theme.categoryUnActive || "#ffffff"};
    color: ${(props) => props.theme.popupTextColor || "#00112b"};
    font-size: 14px;
  }
`;

export const Error = styled.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`;


/* Order type as a segmented choice (Delivery / Take Away / Dine In) instead of a dropdown. */
const brandOf = (p) => p.theme.mainColor || p.theme.maincolor || "#007bff";
const textOf = (p) => p.theme.popupTextColor || "#00112b";

export const TypeChoices = styled.div`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$n || 1}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${textOf} 5%, transparent);
  border: 1px solid ${(p) => (p.$error ? "#ff4444" : `color-mix(in srgb, ${textOf(p)} 8%, transparent)`)};
`;

export const TypeChoice = styled.button`
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 9px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${textOf} 72%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  svg { transition: color 0.2s; }

  &:hover { color: ${textOf}; }

  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${(p) => p.theme.categoryUnActive || "#ffffff"});
    color: ${textOf};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1.5px ${brandOf};
  }
  &[aria-checked="true"] svg { color: ${brandOf}; }

  /* Bootstrap gives every focused button a ring, even after a tap; show it for keyboards only. */
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${brandOf}; outline-offset: 2px; }
`;

import styled, { keyframes } from "styled-components";

const rise = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulseRing = keyframes`
  0%   { transform: scale(1);   opacity: 0.4; }
  70%  { transform: scale(1.45); opacity: 0; }
  100% { transform: scale(1.45); opacity: 0; }
`;

const accent = (p) => p.theme?.mainColor || "#5700FF";
const ink = (p) => p.theme?.textColor || "#14161a";

export const Container = styled.div`
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: ${(p) => p.theme?.backgroundColor || "#f6f7f9"};
`;

export const Card = styled.div`
  width: 100%;
  max-width: 460px;
  background: ${(p) => p.theme?.BoxColor || "#ffffff"};
  border: 1px solid ${(p) => p.theme?.borderColor || "rgba(0, 0, 0, 0.07)"};
  border-radius: 22px;
  padding: 32px 22px 28px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  animation: ${rise} 0.45s ease-out both;

  @media (min-width: 768px) {
    max-width: 520px;
    padding: 44px 44px 38px;
  }
`;

export const LogoWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
`;

export const Logo = styled.img`
  max-width: 140px;
  max-height: 70px;
  width: auto;
  height: auto;
  object-fit: contain;
`;

export const RestaurantName = styled.p`
  margin: 0 0 22px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${ink};
  opacity: 0.55;
`;

export const IconBadge = styled.div`
  position: relative;
  width: 64px;
  height: 64px;
  margin: 0 auto 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${accent};
  background: ${(p) => `${accent(p)}14`};

  svg {
    width: 28px;
    height: 28px;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0; right: 0; bottom: 0; left: 0;
    border-radius: 50%;
    border: 2px solid ${accent};
    animation: ${pulseRing} 2.6s ease-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      opacity: 0.25;
    }
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 24px;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -0.2px;
  color: ${ink};
  direction: ltr;

  @media (min-width: 768px) {
    font-size: 28px;
  }
`;

export const TitleArabic = styled.p`
  margin: 6px 0 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
  color: ${ink};
  opacity: 0.72;
  direction: rtl;
  font-family: "Noto Kufi Arabic", "Arial", sans-serif;

  @media (min-width: 768px) {
    font-size: 19px;
  }
`;

export const Divider = styled.div`
  width: 44px;
  height: 3px;
  border-radius: 3px;
  margin: 20px auto;
  background: ${accent};
  opacity: 0.35;
`;

export const Message = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: ${ink};
  opacity: 0.7;
  direction: ltr;

  @media (min-width: 768px) {
    font-size: 15px;
  }
`;

export const MessageArabic = styled.p`
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.8;
  color: ${ink};
  opacity: 0.7;
  direction: rtl;
  font-family: "Noto Kufi Arabic", "Arial", sans-serif;

  @media (min-width: 768px) {
    font-size: 15px;
  }
`;

export const CTAButton = styled.a`
  margin-top: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 14px 20px;
  border-radius: 14px;
  background: ${accent};
  color: ${(p) => p.theme?.popupbuttonText || "#ffffff"};
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 8px 20px ${(p) => `${accent(p)}3d`};
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.07);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 3px solid ${accent};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover {
      transform: none;
    }
  }
`;

export const CTALabels = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  line-height: 1.3;

  span:first-child {
    font-size: 15px;
    font-weight: 600;
  }

  span:last-child {
    font-size: 13px;
    font-weight: 500;
    opacity: 0.85;
    direction: rtl;
    font-family: "Noto Kufi Arabic", "Arial", sans-serif;
  }
`;

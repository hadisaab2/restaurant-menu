import styled, { keyframes } from "styled-components";

export const Container = styled.div`
    width: ${props => props.$isFeatured ? '100%' : '50%'};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
    @media (min-width: 768px) and (max-width: 1023px) {
        width: ${props => props.$isFeatured ? '100%' : '33.333%'};
    }
    @media (min-width: 1024px) {
        width: ${props => props.$isFeatured ? '100%' : '20%'};
    }
`;
export const Wrapper = styled.div`
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: ${props=>props.theme.BoxColor};
    border-radius: 20px;
    position: relative;

    //cjhange loadeeerr wrappperr and this oneee colorrrr

`;

export const Image = styled.img`
  width: 90%;
  height: 100%;
  object-fit: ${(props) => (props.$isLogoFallback ? "none" : "cover")};
  border-radius: 10px;
  visibility: ${(props) => (props.imageLoaded ? "visible" : "hidden")};
`;
export const ImageContainer = styled.div`
position: relative;
width:100%;
height: 20vh;
overflow: hidden;
margin-top: 10px;
display: flex;
justify-content: center;
border-radius: 10px;
@media (min-width: 1024px) {
  height: 30vh;
    }


`;
export const TextContainer = styled.div`
width:90%;
display: flex;
justify-content: center;
flex-direction: column;
text-align: ${props=>props.activeLanuguage=="en"?"left":"right"};
position: relative;
align-items: flex-start;
gap:5px;
height: 10vh;
margin-top: 5px;

`;
export const PlateName = styled.span`
font-size: ${props=>props.fontSize};
font-weight: 500;
color:${props=>props.theme.BoxTextColor};

display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: 3em; /* Adjust based on line-height */
  line-height: 1.5em; /* Adjust based on your font size and design */



`;

export const PriceContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  justify-content: flex-start;
  text-align: ${(props) => (props.$isRtl ? "right" : "left")};
`;

export const PlatePrice = styled.span`
color:${props=>props.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;
text-decoration:${props=>props.discounted?"line-through":"none"};


`;

export const FromLabel = styled.span`
color:${props=>props.theme.BoxPriceColor};
font-size: 12px;
opacity: 0.8;
white-space: nowrap;
align-self: center;
`;

export const DiscountPrice = styled.span`
color:${props=>props.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;

`;



const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export const Loader = styled.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: #333; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${spin} 1s linear infinite; /* Apply animation */
`;

export const LoaderWrapper = styled.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:91%;
height: 20vh;
border-radius: 10px;
overflow: hidden;
top: 10px;
  z-index: 3;
  background-color: ${props=>props.theme.categoryUnactive};

`;

export const NEW = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  left: auto;
  bottom: auto;
  z-index: 4;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  background-color: ${(props) => props.theme.mainColor};
  color: ${(props) => props.theme.popupbuttonText};
  border-radius: 4px;
  line-height: 1.2;
`;

export const BestSellerBadge = styled.div`
  position: absolute;
  top: 8px;
  left: 8px;
  right: auto;
  font-size: 11px;
  padding: 4px 8px;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #fff;
  border-radius: 4px;
  font-weight: 600;
  z-index: 2;
`;

export const WishlistHeartBtn = styled.button`
  position: absolute;
  bottom: 8px;
  left: ${(props) => (props.activeLanuguage === "en" ? "8px" : "auto")};
  right: ${(props) => (props.activeLanuguage === "en" ? "auto" : "8px")};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: rgba(255, 255, 255, 0.95);
  color: ${(props) => (props.$filled ? "#e11d48" : props.theme.BoxTextColor)};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  transition: transform 0.2s ease, color 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);

  &:hover {
    transform: scale(1.08);
    color: ${(props) => (props.$filled ? "#be123c" : "#e11d48")};
  }

  &:active {
    transform: scale(0.95);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(225, 29, 72, 0.35);
  }

  svg {
    fill: none;
    stroke: currentColor;
  }
`;

export const QuickAddButton = styled.button`
  position: absolute;
  bottom: 8px;
  right: ${(props) => (props.activeLanuguage === "en" ? "8px" : "auto")};
  left: ${(props) => (props.activeLanuguage === "en" ? "auto" : "8px")};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: ${(props) => props.theme.mainColor};
  color: ${(props) => props.theme.popupbuttonText};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  pointer-events: auto;
  z-index: 1;
  transition: transform 0.2s ease, opacity 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${(props) => props.theme.mainColor}40;
  }
`;

export const OutOfStockBadge = styled.div`
  position: absolute;
  bottom: 8px;
  right: ${(props) => (props.activeLanuguage === "en" ? "8px" : "auto")};
  left: ${(props) => (props.activeLanuguage === "en" ? "auto" : "8px")};
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${(props) => props.theme.backgroundColor};
  color: ${(props) => props.theme.mainColor};
  border: 0;
`;
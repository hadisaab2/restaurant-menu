import styled from "styled-components";
import { keyframes } from "styled-components";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import _ from "lodash";


const slideAnimation = (x, y, width) => keyframes`
 0% { 
    right: -100%;
    
}
 100% { 
    right: 0;

}
`;

const slideAnimationScreen = (x, y, width) => keyframes`
 0% { 
    left: ${x}px;
    top:${y}px;
    width:${width}px;
    height:calc(var(--app-vh, 1vh) * 30);
    border-radius: 10px;
    
}
 100% { 
    left: 0;
    top:0;
    width:100%;
    height: calc(var(--app-vh, 1vh) * 100);
    border-radius: 0px;

}
`;

export const Wrapper = styled.div`
  
position: fixed;
height: calc(var(--app-vh, 1vh) * 100);
width: 100%;
align-items: center;
justify-content: center;
top:0;
right: ${props => props.CloseAnimation ? 0 : "-100%"};
color:${props => props.theme.textColor};
background-color:${props => props.theme.backgroundColor};
padding-bottom:150px;

  overflow-x: hidden;
  overflow-y: auto;
  transition: all 0.7s;
  animation: ${slideAnimation} 0.5s;
  z-index: 6;
  ::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 1024px) {
    /* animation: ${({ x, y, width }) => slideAnimationScreen(x, y, width)} 0.8s;
    height: ${(props) => (props.CloseAnimation ? "calc(var(--app-vh, 1vh) * 100)" : `calc(var(--app-vh, 1vh) * 30)`)}; */

    }

`;




const ImageAnimation = keyframes`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`;
const ImageAnimationScreen = keyframes`
 0% { 
    height:calc(var(--app-vh, 1vh) * 30);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 70);
    top:80px;

    }
`;

export const ImagesContainer = styled.div`
  width: 100%;
  height: ${(props) => (props.isNormalCarousel ? "auto" : (props.squareDimension ? "calc(var(--app-vh, 1vh) * 55)" : "calc(var(--app-vh, 1vh) * 70)"))};
  min-height: ${(props) => (props.isNormalCarousel ? (props.squareDimension ? "calc(var(--app-vh, 1vh) * 45)" : "calc(var(--app-vh, 1vh) * 60)") : "unset")};
  margin-top: ${(props) => (props.isNormalCarousel ? "80px" : "65px")};
  padding: ${(props) => (props.isNormalCarousel ? "0 5%" : "10px 0")};
  transition: all 0.8s;
  display: flex;
  flex-direction: ${(props) => (props.isNormalCarousel ? "column" : "row")};
  justify-content: center;
  align-items: center;
  overflow: visible;
  position: relative;
  @media (min-width: 1024px) {
    min-height: ${(props) => (props.isNormalCarousel ? (props.squareDimension ? "calc(var(--app-vh, 1vh) * 50)" : "calc(var(--app-vh, 1vh) * 65)") : "unset")};
    margin-top: ${(props) => (props.isNormalCarousel ? "90px" : "65px")};
  }
`;

export const SwiperWrapper = styled.div`
  width: 85%;
  height: 100%;
  .swiper {
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: none !important;
  }
`;

export const Carousel = styled.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position: relative;
  transform: ${(props) => `translateX(-${props.carouselIndex * 100}%)`};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
`;
export const CarouselItem = styled.div`
  height: 100%;
  width: 100%;
  min-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: top;
  flex-shrink: 0;
`;
export const ImageWrapper = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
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
  border-left-color: ${(props) => props.theme.mainColor}; /* Change color as needed */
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
  width:100%;
height: 100%;
`;

export const Image = styled.img`
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: ${(props) =>
    props.$cardSlide ? "0" : (props.CloseAnimation ? "40px" : "10px")};
  width: ${(props) =>
    props.$cardSlide ? "100%" : (props.CloseAnimation ? "90%" : "100%")};
  display: ${(props) => (props.Loaded ? "block" : "none")};
  transition: all 0.8s;
  margin: 0 auto;
  @media (min-width: 1024px) {
    width: ${(props) =>
      props.$cardSlide ? "100%" : (props.CloseAnimation ? "50%" : "100%")};
  }
`;
const BackIconAnimation = keyframes`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`;

export const BackIcon = styled(IoIosArrowBack)`
  font-size: 22px;
  background-color: ${(props) => props.theme.mainColor};
  color: ${(props) => props.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
`;

export const CarouselBack = styled(IoIosArrowBack)`
  font-size: 26px;
  padding: 8px;
  background-color: ${(props) => props.theme.mainColor || "#007bff"};
  color: ${(props) => props.theme.backgroundColor || "#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  left: 4%;
  top: 45%;
  z-index: 20;
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  @media (min-width: 1024px) {
    left: 27%;
  }
`;

export const CarouselForward = styled(IoIosArrowForward)`
  font-size: 26px;
  padding: 8px;
  background-color: ${(props) => props.theme.mainColor || "#007bff"};
  color: ${(props) => props.theme.backgroundColor || "#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  right: 4%;
  top: 45%;
  z-index: 20;
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  @media (min-width: 1024px) {
    right: 27%;
  }
`;
export const BackBtn = styled.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  animation: ${BackIconAnimation} 0.4s ease-in-out;
`;

export const ItemCategory = styled.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  justify-content: center;
  align-items: center;
`;
const CategoryAnimation = keyframes`
 0% { 
    margin-top: -50px;
    opacity: 0;
}
50%{
  margin-top: -50px;
    opacity: 0;
}
 100% { 
    margin-top: 0px;
    opacity: 1;

}
`;
export const Category = styled.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${(props) => props.theme.textColor};
  animation: ${CategoryAnimation} 1s ease-in-out;
`;

export const FakeContainer = styled.div`
  width:90%;
  /* height: ${(props) => (props.CloseAnimation ? "calc(var(--app-vh, 1vh) * 45)" : "calc(var(--app-vh, 1vh) * 25)")}; */
  height: ${(props)=>props.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)"};

  border-radius:40px;
  margin-top: 0px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${ImageAnimation} 0.4s;
  @media (min-width: 1024px) {
    height: calc(var(--app-vh, 1vh) * 70);
    }
  /* background-color: red; */
`;
const QuantityAnimation = keyframes`
 0% { 
  margin-left: -70px;
  opacity: 0;
}
50%{
  margin-left: -70px;
  opacity: 0;
}
100% { 
  margin-left: 0;
  opacity: 1;
}
`;
export const ItemInfoWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const InfoContainer = styled.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${QuantityAnimation} 0.8s ease-in-out;

`;

export const ItemInfo = styled.div`
  width: 90%;
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  align-items: flex-start;
  flex-direction: column;
  /* align-items: center; */
  position: relative;
  margin-top: 20px;
  padding-bottom: calc(var(--app-vh, 1vh) * 10);
  color: ${(props) => props.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
    /* background-color: red; */
`;

export const ItemName = styled.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${props => props.activeLanguage == "en" ? "0px" : null} ;
  margin-right:${props => props.activeLanguage == "en" ? null : "0px"} ;
  text-align:${props => props.activeLanguage == "en" ? "left" : "right"} ;
  opacity: 1;
  margin-top: 5px;
`;


export const ItemDescription = styled.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${props => props.activeLanguage == "en" ? "left" : "right"};
  direction: ${props => props.activeLanguage == "en" ? "ltr" : "rtl"} ;
  opacity: 0.8;
`;

export const OutOfStockNotice = styled.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => props.theme.mainColor};
  background: ${(props) => props.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`;

export const PriceContainer = styled.div`
display: flex;
flex-direction: row;
gap:8px;
`;

export const ItemPrice = styled.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${(props) => props.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${props=>props.discounted?"line-through":"none"};
  word-spacing: 0px;

`;
export const DiscountPrice = styled.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${(props) => props.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`;


const AddToCartAnimation = keyframes`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`;

export const ButtonWrapper = styled.div`
  width: 100%;
  position: fixed;
  bottom: 0;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${AddToCartAnimation} 0.7s ease-in-out;
  background-color: ${(props) => props.theme.backgroundColor};

  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1); /* Slight shadow on the top */
  padding-bottom: 10px;
  margin-top: 30px;
  @media (min-width: 1024px) {
        width: 50%;
    }
`;
export const AddToCart = styled.button`
  outline: none;
  border: 0;
  cursor: pointer;
  position: relative;
    width: 90%;
    border-radius: 10px;
    height: 40px;
  color: ${(props) => props.theme.popupbuttonText};
  font-weight: 400;
  background-color: ${(props) => props.theme.mainColor};
  font-size: 12px;
`;
export const QuantityPrice = styled.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${(props) => props.theme.popupbuttonText};
  word-spacing: 1px;

`;


export const QuantityWrapper = styled.div`
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  flex-direction: row;
  height: 45px;
  color: ${(props) => props.theme.mainColor};
  width: 60%;
  z-index: 2000;

`;

export const Plus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`;
export const Minus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`;

export const Quantity = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`;


const CopyBtnAnimation = keyframes`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`;

export const CopyButton = styled.div`
  display: flex;
 align-items: center;
 justify-content: center;
 height: 27px;
 width: 27px;
 border-radius: 50%;
 position: fixed;
  z-index: 8;
  top: 30px;
  background-color: ${props => props.theme.mainColor};
  color: ${props => props.theme.backgroundColor};
  right: 30px;
  display: ${(props) => (props.CloseAnimation ? "flex" : "none")};
  animation: ${CopyBtnAnimation} 0.4s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`;

export const InstructionContainer = styled.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`;


export const InstructionLabel = styled.span`
 
  font-size: 13px;
  color:${(props) => props.theme.formColor};

`;



export const Instruction = styled.input`
background-color: transparent;
border: 1px solid ${(props) => {
    let color = props?.theme?.formColor; // Get the color
    const opacity = 0.8; // Desired opacity (e.g., 50%)

    if (color.startsWith("#")) {
      // HEX to RGBA conversion
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    } else if (color.startsWith("rgb")) {
      // Adjust existing RGB/RGBA
      return color.replace(/rgba?\(([^)]+)\)/, (_, values) => {
        const rgbValues = values.split(",").slice(0, 3).join(","); // Extract RGB values
        return `rgba(${rgbValues}, ${opacity})`;
      });
    }
    return color; // Fallback if format is unsupported
  }};
  text-align:${props => props.activeLanguage == "en" ? "left" : "right"};
direction: ${props => props.activeLanguage == "en" ? "ltr" : "rtl"} ;
&:focus{
  outline: none;
}
&::placeholder{
  color:${(props) => props.theme.formColor};
  opacity: 0.5;
}
font-size: 13px;
color:${(props) => props.theme.formColor};
width: 100%;
padding: 10px;
border-radius: 10px;

`;

export const MagnifyBtn = styled.button`
  position: absolute;
  bottom: 12px;
  right: 12px;
  z-index: 25;
  background: rgba(0, 0, 0, 0.45);
  border: none;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #fff;
  font-size: 20px;
  backdrop-filter: blur(4px);
  transition: background 0.2s;
  &:active {
    background: rgba(0, 0, 0, 0.65);
  }
`;

export const ZoomOverlay = styled.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
`;

export const ZoomCloseBtn = styled.button`
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 10000;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 26px;
  cursor: pointer;
  backdrop-filter: blur(4px);
`;

export const ZoomImage = styled.img`
  max-width: 95vw;
  max-height: calc(var(--app-vh, 1vh) * 90);
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;

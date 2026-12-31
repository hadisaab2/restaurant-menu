import styled from "styled-components";
import { MdOutlineChevronRight } from "react-icons/md";
import { BASE_FONT_PX, VISIBLE_PILLS } from "./pillText";

// Card geometry: the same in every card, whatever the name.
// padding 10 + icon tile 42 + gap 6 + text box 36 (two lines) + padding 10 = 104.
const PILL_HEIGHT = 104;
const ICON = 42;
const TEXT_BOX = 36;
const CARD_RADIUS = 16; // product cards use 20px; 16 reads better at this size
const TILE_RADIUS = 12;

export const Container = styled.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`;
export const CarouselContainer = styled.div`
  overflow-x: scroll;
  overflow-y: hidden;
  width: 90%;
  display: flex;
  align-items: center;
  position:relative;
  justify-content: center;
  flex-direction: column;
  /* Room for the pill shadow and the focus ring, which the scroll box would clip. */
  padding: 4px 0 6px;
  /* Hide scrollbar in WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar in Firefox */
  scrollbar-width: none;
  -ms-overflow-style: none; /* Hide scrollbar in IE and Edge */
`;
export const Carousel = styled.div`
  display: flex;
  flex-direction: row;
  height: ${PILL_HEIGHT}px;
  width: 100%;
`;

export const CarouselItem = styled.div`
  /* About 4 cards across the row; the peek of the next one shows that the row scrolls. */
  min-width: calc(100% / ${VISIBLE_PILLS});
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition:all 0.2s ease-in-out;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  color:${props => props.categoryId == props.activeCategory ? props.theme.categoryactive : props.theme.categoryunactive};
  font-size: 14px;
  &:focus-visible > div {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`;

export const CategoryWrapper = styled.div`
  /* Same width for every card, with an even 6px gap between cards. */
  width: calc(100% - 6px);
  /* Wide screens: a card, not a banner. */
  max-width: 200px;
  height: ${PILL_HEIGHT}px;
  box-sizing: border-box;
  padding: 10px 3px;
  border-radius: ${CARD_RADIUS}px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  gap: 6px;
  background-color:${props => props.categoryId == props.activeCategory ? props.theme.categoryActive : props.theme.categoryUnActive};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
  transition: 0.2s all ease-in-out;
  color:${props => props.categoryId == props.activeCategory ? "white" : "black"};
`;

export const IconWrapper = styled.div`
flex: none;
width:${ICON}px;
height:${ICON}px;
border-radius: ${TILE_RADIUS}px;
display: flex;
align-items: center;
justify-content: center;
overflow: hidden;
background-color:${props => props.categoryId == props.activeCategory ? props.theme.categoryActiveIcon : props.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;
`;
export const Icon = styled.img`
width:20px;
height:20px;
object-fit: contain;
`;

// No image: the first letter of the name, cut out of the tile in the card's own colour.
export const Initial = styled.span`
  font-size: 18px;
  font-weight: 600;
  line-height: 1;
  user-select: none;
  color: ${(props) =>
    props.categoryId == props.activeCategory
      ? props.theme.categoryActive || props.theme.categoryActiveText || props.theme.categoryactivetext || "#fff"
      : props.theme.categoryUnActive || props.theme.categoryUnactiveText || props.theme.categoryunactivetext || "#333"};
`;

// Fixed two-line box: every name sits in the same place, centred in the box.
export const TextContainer = styled.div`
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: ${TEXT_BOX}px;
  overflow: hidden;
`;
export const CategoryName = styled.span`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  width: 100%;
  text-align: center;
  white-space: normal;
  /* Never split a word: it stays whole or moves whole to the next line. */
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
  font-size: ${BASE_FONT_PX}px;
  line-height: ${(props) => (props.$lang === "ar" ? 1.45 : 1.25)};
  color: ${(props) => (props.categoryId == props.activeCategory ? (props.theme.categoryActiveText || props.theme.categoryactivetext) : (props.theme.categoryUnactiveText || props.theme.categoryunactivetext || props.theme.textColor || "#333"))};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`;


export const ArrowIcon = styled(MdOutlineChevronRight)`
position: absolute;
font-size: 22px;
inset-inline-end: 0px;
cursor: pointer;
[dir="rtl"] & { transform: scaleX(-1); }
color:${props => props.theme.textColor};
@media (min-width: 1024px) {
        inset-inline-end: 20px;
    }
`;
// Back arrow at the start edge: left in English, right in Arabic (pointing outwards).
export const LeftArrowIcon = styled(MdOutlineChevronRight)`
position: absolute;
font-size: 22px;
inset-inline-start: 0px;
cursor: pointer;
color:${props => props.theme.textColor};
transform: scaleX(-1);
[dir="rtl"] & { transform: none; }
@media (min-width: 1024px) {
        inset-inline-start: 20px;
    }
`;

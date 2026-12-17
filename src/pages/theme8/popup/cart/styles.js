import styled from "styled-components";
import { IoMdClose } from "react-icons/io";
import { MdOutlineDelete } from "react-icons/md";



export const Container = styled.div`
position: fixed;
bottom: var(--browser-bottom, 0px);
left: 0;
right: 0;
min-height: calc(var(--app-vh, 1vh) * 45);
max-height: calc(var(--app-vh, 1vh) * 95);
overflow-y: auto;
background-color: ${props=>props.theme.popupbackgroundColor};
width: 100%;
transform: translateY(${props=>props.showPopup=="cart"?"0%":"100%"});
/* hidden once slid away, so its shadow doesn't show as a band along the bottom of the screen */
visibility: ${props=>props.showPopup==="cart"?"visible":"hidden"};
transition: transform 0.8s ease-in-out, visibility 0s linear ${props=>props.showPopup==="cart"?"0s":"0.8s"};
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 1500;
padding-bottom: ${props=>props.$compact?"env(safe-area-inset-bottom, 0px)":"20px"};
${props=>props.$compact?"min-height: 0;":""}
`;

/* Dims the page behind the open cart; tapping it closes the cart. */
export const Backdrop = styled.div`
position: fixed;
top: 0; right: 0; bottom: 0; left: 0;
z-index: 1499;
background: rgba(0, 0, 0, 0.35);
opacity: ${props=>props.$open?1:0};
pointer-events: ${props=>props.$open?"auto":"none"};
transition: opacity 0.4s ease;
`;
export const Close = styled(IoMdClose)`
font-size: 20px;
position: fixed;
top: 24px;
right: 24px;
cursor: pointer;
color:${props=>props.theme.popupTextColor}
z-index: 20000;
pointer-events: auto;
background: transparent;
border: none;
padding: 4px;
line-height: 1;
width: 36px;
height: 36px;
display: flex;
align-items: center;
justify-content: center;
border-radius: 18px;

&:hover {
  background: rgba(0, 0, 0, 0.05);
}

`;


export const Wrapper = styled.div`
width: 90%;
display: flex;
flex-direction: column;
`;

export const Title = styled.div`
font-size: 25px;
font-weight:600;
margin-top:40px;
color: ${props=>props.theme.popupTextColor};

`;
export const Border = styled.div`
height: 0.25px;
width: 100%;
background-color: ${props=>props.theme.popupTextColor};
opacity: 0.1;
margin-top:10px;

`;
export const ItemsWrap = styled.div`
max-height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
overflow: scroll;
margin-top: 20px;

`;
export const NoItems = styled.div`
height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
display: flex;
justify-content: center;
align-items: center;
color:${props=>props.theme.popupTextColor};
font-size: 18px;
`;

export const ItemsContainer = styled.div`
width: 100%;
display: flex;
flex-direction: row;
height: calc(var(--app-vh, 1vh) * 11);
margin-top: calc(var(--app-vh, 1vh) * 1);
position: relative;

`;
export const ImageContainer = styled.div`
flex: 1;
display: flex;
justify-content: center;
`;
export const Image = styled.img`
width: 70%;
height: 100%;
object-fit: cover;
border-radius: 3px;
`;
export const PriceContainer = styled.div`
flex: 1;
display: flex;
flex-direction: column;
gap:2px;
`;

export const QuantityContainer = styled.div`
flex: 1;
display: flex;
align-items: flex-end;
justify-content: flex-end;


`;
export const QuantityWrapper = styled.div`
width: 50%;
display: flex;
flex-direction: row;
height: 20px;
background-color:${props=>props.theme.mainColor};
color:${props=>props.theme.popupbackgroundColor};
border-radius: 20px;
margin-right: 20px;
margin-bottom: 10px;

`;

export const Plus = styled.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`;
export const Minus = styled.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`;

export const Quantity = styled.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`;
export const Name = styled.span`
font-size: 13px;
font-weight: 500;
color:${props=>props.theme.popupTextColor};

`;
export const Price = styled.span`
color:${props=>props.theme.popupTextColor};
font-size: 13px;


`;


export const TotalPrice = styled.span`
color:${props=>props.theme.popupTextColor};
font-size: 13px;
margin-top: 30px;


`;

export const Purchase = styled.button`
outline: none;
border: 0;
cursor: pointer;
color: ${props=>props.theme.backgroundColor};
width: 100%;
margin-top: 10px;
background-color: ${props=>props.theme.mainColor};
border-radius: 20px;
padding-top: 8px;
padding-bottom: 8px;

`;

export const DeleteIcon = styled(MdOutlineDelete)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${props=>props.theme.popupTextColor}

`;


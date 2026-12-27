/*! For license information please see 3855.0c148ac9.chunk.js.LICENSE.txt */
(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[3855],{88631:(e,t,i)=>{"use strict";i.d(t,{y:()=>a});var o=i(11222),n=i(81132),r=i(27303);const a=(e,t)=>(0,r.I)({queryKey:["bestsellers",e,t||"all"],queryFn:()=>(async(e,t)=>e&&(await o.A.get((0,n.dl)(e,t))).data||[])(e,t),enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},40499:(e,t,i)=>{"use strict";i.d(t,{O:()=>a});var o=i(11222),n=i(81132),r=i(27303);const a=(e,t)=>(0,r.I)({queryKey:["featured-products",e,t||"all"],queryFn:()=>(async(e,t)=>{if(!e)return[];const i=(0,n.b5)(e,t);return(await o.A.get(i)).data||[]})(e,t),enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},21358:(e,t,i)=>{"use strict";i.r(t),i.d(t,{default:()=>Fn});var o=i(82483),n=i(83279),r=i(41190),a=i(42751),l=i(22829);const s=r.Ay.div`
min-height: 100vh;
width: 100%;
position: relative;
background-color: ${e=>e.theme.backgroundColor};
font-family: ${e=>`${e.theme.font||"system-ui"}, "Noto Kufi Arabic" !important`};
overflow: visible;
`,d=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
height: 100%;
position: relative;
padding-bottom: 70px; /* Space for bottom tab bar */
`,c=r.Ay.div`
    position: fixed;
    z-index: 4;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    backdrop-filter:${e=>e.showPopup?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
transition: all 1s ease-in-out;

    pointer-events: ${e=>e.showPopup?"auto":"none"}; /* while a popup is open, a tap outside it lands here and closes it */
`;r.Ay.div`
position: fixed;
bottom: 24px;
right: 20px;
width: 56px;
height: 56px;
background: ${e=>e.theme.mainColor||"#007bff"};
border-radius: 50%;
display: flex;
align-items: center;
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1);
justify-content: center;
color: white;
font-size: 22px;
cursor: pointer;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
z-index: 50;

&:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.15);
}

&:active {
  transform: scale(1.05);
  transition: all 0.15s ease;
}

@media (min-width: 768px) {
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  font-size: 24px;
}
`,r.Ay.div`
position: fixed;
bottom: 90px;
right: 20px;
width: 56px;
height: 56px;
background: ${e=>e.theme.mainColor||"#007bff"};
border-radius: 50%;
display: flex;
align-items: center;
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1);
justify-content: center;
color: white;
font-size: 22px;
cursor: pointer;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
z-index: 50;

&:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.15);
}

&:active {
  transform: scale(1.05);
  transition: all 0.15s ease;
}

@media (min-width: 768px) {
  bottom: 100px;
  right: 30px;
  width: 60px;
  height: 60px;
  font-size: 24px;
}
`,r.Ay.div`
position: absolute;
left: -6px;
top: -6px;
min-width: 22px;
height: 22px;
border-radius: 12px;
font-size: 11px;
font-weight: 700;
display: flex;
align-items: center;
justify-content: center;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
color: ${e=>e.theme.textColor||"#ffffff"};
background: ${e=>e.theme.backgroundColor||"#ff4444"};
padding: 0 6px;
border: 2px solid ${e=>e.theme.mainColor||"#007bff"};
`,(0,r.Ay)(a.meu)`
transform: rotate(270deg);
width: 20px;
height: 20px;
`,(0,r.Ay)(l.vlb)`
width: 20px;
height: 20px;
`,r.Ay.div`
position: fixed;
height: 100vh;
width: 100%;
display: flex;
align-items: center;
justify-content: center;
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};
`,r.Ay.div`
  position: fixed;
  top: 20px;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  z-index: 10000;
  
  @media (min-width: 768px) {
    top: 30px;
    ${e=>"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
  }
`,r.Ay.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: none;
  box-shadow: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${e=>e.theme.mainColor||"#333333"};
  font-size: 18px;
  
  &:hover {
    transform: scale(1.1);
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
  
  &:active {
    transform: scale(1);
  }
  
  @media (min-width: 768px) {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
`;var p=i(27320);const u=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
background-color: ${e=>e.theme.backgroundColor};
`,x=(r.Ay.div`
width: 90%;
display: flex;
align-items: flex-start;
flex-direction: column;
margin-top: 30px;
margin-bottom: 30px;
font-weight: 600;
color:${e=>e.theme.textColor}
`,r.Ay.div`
font-size: 27px;


`,r.Ay.div`
width: 90%;
max-width: 600px;
display: flex;
align-items: center;
margin: 25px auto 0;
color:${e=>e.theme.searchTextColor};
height: 48px;
border-radius: 12px;
overflow: visible;
position: relative;
flex-direction: row;
gap: 10px;

@media (min-width: 768px) {
  height: 52px;
  gap: 12px;
}
`),h=r.Ay.div`
flex: 1;
display: flex;
align-items: center;
color:${e=>e.theme.searchTextColor};
height: 100%;
border-radius: 12px;
overflow: hidden;
position: relative;
background: ${e=>e.theme.searchbackground||"#ffffff"};
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
transition: all 0.3s ease;

&:focus-within {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transform: translateY(-1px);
}
`,g=r.Ay.input`
width: 100%;
height: 100%;
background-color: ${e=>e.theme.searchbackground||"#ffffff"};
border: 1px solid rgba(0, 0, 0, 0.08);
outline: none;
padding-left: ${e=>"en"==e.activeLanguage?"48px":"0px"};
padding-right: ${e=>"en"==e.activeLanguage?"0px":"48px"};
color:${e=>e.theme.searchTextColor||"#333333"};
font-size: 15px;
transition: all 0.3s ease;

&::placeholder{
    color:${e=>e.theme.searchTextColor||"#999999"};
    opacity: 0.6;
}

&:focus {
  border-color: ${e=>e.theme.mainColor||"#007bff"}40;
}

@media (min-width: 768px) {
  font-size: 16px;
}
`,m=(0,r.Ay)(p.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"16px":null};
right: ${e=>"en"==e.activeLanguage?null:"16px"};
font-size: 20px;
color: ${e=>e.theme.searchTextColor||"#999999"};
z-index: 1;
`,f=(r.Ay.div`
width: 90%;
display: flex;
align-items: center;
justify-content: flex-start;
margin-top: 10px;
margin-left: 10px;

font-weight: 600;
color:${e=>e.theme.searchTextColor};
height: 40px;
font-size: 13px;

`,r.Ay.div`
height: 100%;
min-width: 56px;
font-size: 14px;
padding: 0 16px;
border-radius: 12px;
font-weight: 500;
gap: 6px;
flex-direction: row;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.theme.searchbackground||"#ffffff"};
color:${e=>e.theme.searchTextColor||"#333333"};
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
cursor: pointer;
transition: all 0.3s ease;
border: 1px solid rgba(0, 0, 0, 0.08);
margin-bottom: 20px;
&:hover {
  background-color: ${e=>e.theme.mainColor||"#007bff"}15;
  color: ${e=>e.theme.mainColor||"#007bff"};
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

&:active {
  transform: translateY(0);
  transition: all 0.15s ease;
}

@media (min-width: 768px) {
  min-width: 64px;
  padding: 0 18px;
  font-size: 15px;
}
`);(0,r.Ay)(l.LZ_)`
color: inherit;
font-size: 18px;
transition: transform 0.3s ease;

${f}:hover & {
  transform: scale(1.1);
}

@media (min-width: 768px) {
  font-size: 20px;
}
`;var v=i(1901);r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;

`,r.Ay.div`
  overflow: scroll;
  width: 90%;
  display: flex;
  align-items: center;
  position:relative;
  justify-content: center;
  flex-direction: column;
  gap: 4px;
  height: 100px;
  /* Hide scrollbar in WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar in Firefox */
  scrollbar-width: none;
  -ms-overflow-style: none; /* Hide scrollbar in IE and Edge */
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;
  /* transform: ${e=>`translateX(-${100*e.carouselPosition/4}%)`}; */
`,r.Ay.div`
  min-width: calc(100% / 4);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition:all 0.2s ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?e.theme.categoryactive:e.theme.categoryunactive};
  line-height: ${e=>"ar"==e.activeLanuguage?"1.5":"null"};
  font-size: 14px;
`,r.Ay.div`
  width:75%;
  height:100%;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.isAllItems?e.theme.mainColor:e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.isAllItems?e.theme.popupbuttonText:e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;

`,r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
background-color: black;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.isAllItems?e.theme.popupbuttonText:e.categoryId==e.activeCategory?e.theme.categoryActiveIcon:e.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;

`,r.Ay.img`
width:20px;
height:20px;

`,r.Ay.div`
 display: flex;
justify-content: center; 
flex:0.8;
width: 100%;
`,r.Ay.span`
    width: 92%;
    /* overflow: hidden;
    text-overflow: ellipsis; */
    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 12px;
    color: ${e=>e.isAllItems?e.theme.popupbuttonText:"inherit"};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,(0,r.Ay)(v.NaI)`
position: absolute;
font-size: 22px;
inset-inline-end: 0px;
[dir="rtl"] & { transform: scaleX(-1); }
color:${e=>e.theme.textColor};
@media (min-width: 1024px) {
        right: 20px;
    }
`,(0,r.Ay)(v.NaI)`
position: absolute;
font-size: 22px;
left: 0px;
color:${e=>e.theme.textColor};
rotate: calc(180deg);
@media (min-width: 1024px) {
        left: 20px;
    }
`;i(22139);var b=i(35979),y=i(27470),w=i(56723);r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,r.Ay.div`
  overflow: scroll;
  width: 90%;
  display: flex;
  align-items: center;
  position:relative;
  justify-content: center;
  flex-direction: column;
  gap: 4px;
  height: 40px;
  /* Hide scrollbar in WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar in Firefox */
  scrollbar-width: none;
  -ms-overflow-style: none; /* Hide scrollbar in IE and Edge */
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;

`,r.Ay.div`
  display: inline-flex;
  box-sizing: border-box;
  min-width: calc(100% / 4);
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition:all 0.2s ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?e.theme.categoryactive:e.theme.categoryunactive};
  line-height: ${e=>"ar"==e.activeLanuguage?"1.5":"null"};
  font-size: 14px;
  white-space: nowrap; /* Prevent wrapping of text */
  flex-shrink: 0; /* Prevent shrinking of the item */
  height: 100%;
  margin-inline-start: ${e=>0!=e.index&&"8px"};

`,r.Ay.div`
  height:100%;
  width: 100%;

  border-radius: 50px;
  padding-left: 10px; /* Add padding to left and right */
  padding-right: 10px; /* Add padding to left and right */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.isAllItems?e.theme.mainColor:e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.isAllItems?e.theme.popupbuttonText:e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;

`,r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
background-color: black;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveIcon:e.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;

`,r.Ay.img`
width:20px;
height:20px;

`,r.Ay.div`
 display: flex;
justify-content: center; 

width: auto;

`,r.Ay.span`

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 12px;
    color: ${e=>e.isAllItems?e.theme.popupbuttonText:"inherit"};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,(0,r.Ay)(v.NaI)`
position: absolute;
font-size: 22px;
inset-inline-end: 0px;
[dir="rtl"] & { transform: scaleX(-1); }
color:${e=>e.theme.textColor};
`;var $=i(93376),j=i(91965);function C(e){let{activeCategory:t,setactiveCategory:i,categories:o,setSearchText:n,searchText:r,setshowSidebar:a,showSidebar:l,carouselPosition:s,setcarouselPosition:d,popupHandler:c}=e;const{restaurantName:p}=(0,$.g)(),f=window.location.hostname.split(".")[0],v="menugic"!==f&&"localhost"!==f&&"www"!==f&&"api"!==f&&"staging-api"!==f?f:p,b=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[v].activeLanguage}));return(0,w.jsx)(u,{children:(0,w.jsx)(x,{children:(0,w.jsxs)(h,{children:[(0,w.jsx)(m,{activeLanguage:b}),(0,w.jsx)(g,{type:"text",activeLanguage:b,dir:"en"==b?"ltr":"rtl",placeholder:"en"==b?"Search Category":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{n(e.target.value)},value:r})]})})})}var k=i(99891),A=(i(17123),i(11222));const L=r.Ay.div`
 width: 100%;
 padding-bottom: 20px;
 display: flex;
 justify-content: center;
 background-color: ${e=>e.theme.backgroundColor||"#f8f9fa"};
`,z=r.Ay.div`
 flex-wrap: wrap;
  display: flex;
  align-content: flex-start;
  width: 95%;
  min-height: 0vh;
  opacity: 1;
  transition:all 0.7s ease-in-out;
`,S=r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`,P=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
`,E=r.Ay.h3`
  margin: 0 auto;
  width: 95%;
  max-width: 600px;
  font-size: 19px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor};
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  letter-spacing: 0.3px;
  padding: 10px 14px;
  border-radius: 12px;
  background: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||e.theme.categoryUnActive};
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
`,_=(r.Ay.button`
  position: fixed;
  bottom: 25px;
  left: 20px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 0;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.18);
  z-index: 60;
  animation: gotoPulse 1.6s ease-in-out infinite;

  @keyframes gotoPulse {
    0% { opacity: 0.7; transform: scale(0.98); }
    50% { opacity: 1; transform: scale(1.05); }
    100% { opacity: 0.7; transform: scale(0.98); }
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`),I=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0 20px;
`,F=r.Ay.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.theme.mainColor};
  animation: pulse 0.8s ease-in-out infinite;

  @keyframes pulse {
    0% { opacity: 0.3; transform: scale(0.9); }
    50% { opacity: 1; transform: scale(1.1); }
    100% { opacity: 0.3; transform: scale(0.9); }
  }
`,T=(r.Ay.p`
  margin: 6px 0 0 0;
  font-size: 12px;
  color: ${e=>e.theme.textColor};
  opacity: 0.7;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`),N=r.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  background-color: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||"#fff"};
  border-radius: 12px;
  padding: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  align-items: center;
  min-height: 100px;
`,O=r.Ay.div`
  width: 80px;
  min-width: 80px;
  height: 80px;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.theme.categoryUnactive||"#f0f0f0"};
  
  img {
    width: 100%;
    height: 100%;
    object-fit: ${e=>e.$isLogoFallback?"none":"cover"};
  }
`,R=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,B=r.Ay.h4`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor||"#333"};
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`,D=r.Ay.div`
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  gap: 8px;
  flex-direction: ${e=>"ar"===e.activeLanguage?"row-reverse":"row"};
`,U=r.Ay.span`
  font-size: 14px;
  color: ${e=>e.theme.BoxPriceColor||e.theme.textColor||"#666"};
  text-decoration: line-through;
  opacity: 0.6;
`,Y=r.Ay.button`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: ${e=>e.disabled?.5:1};
  pointer-events: ${e=>e.disabled?"none":"auto"};
  z-index: 1;
  transition: transform 0.2s ease, opacity 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`,W=r.Ay.div`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanguage?"auto":"8px"};
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${e=>e.theme.backgroundColor};
  color: ${e=>e.theme.mainColor};
  border: 0;
`,M=r.Ay.div`
  position: relative;
  width: 100%;
`,q=r.Ay.div`
    width: ${e=>e.$isFeatured?"100%":"50%"};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
    @media (min-width: 768px) and (max-width: 1023px) {
        width: ${e=>e.$isFeatured?"100%":"33.333%"};
    }
    @media (min-width: 1024px) {
        width: ${e=>e.$isFeatured?"100%":"20%"};
    }
`,H=r.Ay.div`
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: ${e=>e.theme.BoxColor};
    border-radius: 20px;
    position: relative;

    //cjhange loadeeerr wrappperr and this oneee colorrrr

`,V=r.Ay.img`
  width: 90%;
  height: 100%;
  object-fit: ${e=>e.$isLogoFallback?"none":"cover"};
  border-radius: 10px;
  visibility: ${e=>e.imageLoaded?"visible":"hidden"};
`,X=r.Ay.div`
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


`,K=r.Ay.div`
width:90%;
display: flex;
justify-content: center;
flex-direction: column;
text-align: ${e=>"en"==e.activeLanuguage?"left":"right"};
position: relative;
align-items: flex-start;
gap:5px;
height: 10vh;
margin-top: 5px;

`,J=r.Ay.span`
font-size: ${e=>e.fontSize};
font-weight: 500;
color:${e=>e.theme.BoxTextColor};

display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: 3em; /* Adjust based on line-height */
  line-height: 1.5em; /* Adjust based on your font size and design */



`,Z=r.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  justify-content: flex-start;
  text-align: ${e=>e.$isRtl?"right":"left"};
`,Q=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;
text-decoration:${e=>e.discounted?"line-through":"none"};


`,G=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;

`,ee=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,te=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: #333; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${ee} 1s linear infinite; /* Apply animation */
`,ie=r.Ay.div`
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
  background-color: ${e=>e.theme.categoryUnactive};

`,oe=r.Ay.div`
  position: absolute;
  top: 8px;
  right: 8px;
  left: auto;
  bottom: auto;
  z-index: 4;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  border-radius: 4px;
  line-height: 1.2;
`,ne=r.Ay.div`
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
`,re=r.Ay.button`
  position: absolute;
  bottom: 8px;
  left: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  right: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: rgba(255, 255, 255, 0.95);
  color: ${e=>e.$filled?"#e11d48":e.theme.BoxTextColor};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  transition: transform 0.2s ease, color 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);

  &:hover {
    transform: scale(1.08);
    color: ${e=>e.$filled?"#be123c":"#e11d48"};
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
`,ae=r.Ay.button`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: ${e=>e.disabled?.5:1};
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
    box-shadow: 0 0 0 2px ${e=>e.theme.mainColor}40;
  }
`,le=r.Ay.div`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${e=>e.theme.backgroundColor};
  color: ${e=>e.theme.mainColor};
  border: 0;
`;var se=i(42186),de=i(88282),ce=i(18907),pe=i(58821),ue=i(86001),xe=i(81132),he=i(70268),ge=i(71481),me=i(73422),fe=i(81926),ve=i(2200);const be=i(34304),ye=l.phF,we=o.forwardRef(((e,t)=>{var i,n,r,a,l;let{plate:s,setactivePlate:d,activePlate:c,index:p,showPopup:u,setSearchParams:x,searchParams:h,activeCategoryId:g,categories:m,disableDetails:f,$isFeatured:v,onAddToCart:y,wishlistIds:C,onWishlistChange:k}=e;const{restaurantName:L}=(0,$.g)(),z=window.location.hostname.split(".")[0],S="menugic"!==z&&"localhost"!==z&&"www"!==z&&"api"!==z&&"staging-api"!==z?z:L,P=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[S]})),[E,_]=((0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[S].activeLanguage})),(0,o.useState)(!1)),I=(0,o.useRef)(null),F=(0,se.jE)(),T=(0,o.useCallback)((()=>{!f&&null!==s&&void 0!==s&&s.id&&F.prefetchQuery({queryKey:(0,de.Nb)(s.id),queryFn:()=>(0,de.oo)(s.id),staleTime:3e5})}),[f,null===s||void 0===s?void 0:s.id,F]),N=()=>{if(!new URLSearchParams(window.location.search).get("productId")&&null===c&&E&&!u){f||d(p);const i=new URLSearchParams(h);if(i.set("productId",null===s||void 0===s?void 0:s.id),"all-items"===g?i.set("categoryId","all-items"):g&&"all-items"!==g&&i.set("categoryId",g),x(i),window.history.pushState({},"",`?${i.toString()}`),null!==P&&void 0!==P&&P.id&&null!==s&&void 0!==s&&s.id){var e,t;const i="all-items"===g?s.category_id:g,o=(null===P||void 0===P||null===(e=P.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,fe.trackItemView)(P.id,s.id,i,o)}document.body.style.overflow="hidden"}},O=(0,j.wA)(),R=(0,he.wU)(S),B=C&&"function"===typeof C.has&&C.has(s.id),D=(0,ve.Q)(null===P||void 0===P?void 0:P.currency),U="all-items"===g?s.category_id:g,Y=m.find((e=>e.id==U));let W;W=Y&&0!==parseFloat(Y.discount||0)?parseFloat(Y.discount||0):parseFloat(s.discount||0);let M={};try{M="string"===typeof(null===P||void 0===P?void 0:P.features)?JSON.parse(P.features||"{}"):(null===P||void 0===P?void 0:P.features)||{}}catch(be){M={}}const ee=(0,b.Ah)(s,(null===P||void 0===P?void 0:P.categories)||m),we=ee||Boolean(null===s||void 0===s?void 0:s.out_of_stock)||1===Number(null===s||void 0===s?void 0:s.out_of_stock),$e=null!==(i=null===(n=s.images)||void 0===n?void 0:n.findIndex((e=>e.id===s.new_cover_id)))&&void 0!==i?i:-1,je=$e>=0&&(null===(r=s.images)||void 0===r||null===(a=r[$e])||void 0===a?void 0:a.url),Ce=null!==P&&void 0!==P&&P.logoURL?(0,pe.V)(P.logoURL):null,ke=je?(0,pe.V)(s.images[$e].url):Ce||"",Ae=!be.isEmpty(null===s||void 0===s?void 0:s.form_json)&&!be.isEmpty(JSON.parse((null===s||void 0===s?void 0:s.form_json)||"{}")),Le=!be.isEmpty(null===Y||void 0===Y?void 0:Y.form_json)&&!be.isEmpty(JSON.parse((null===Y||void 0===Y?void 0:Y.form_json)||"{}")),ze=Ae||Le,Se=(0,o.useCallback)((e=>{const t=document.getElementById("cart-tab-icon");if(!t)return;const i=(null===e||void 0===e?void 0:e.currentTarget)||(null===e||void 0===e?void 0:e.target),o=i?i.getBoundingClientRect():null,n=t.getBoundingClientRect();if(!o)return;const r=(null===P||void 0===P?void 0:P.mainColor)||(null===P||void 0===P?void 0:P.maincolor)||"#a6ce39",a=o.left+o.width/2,l=o.top+o.height/2,s=n.left+n.width/2,d=n.top+n.height/2,c=document.createElement("div");c.style.cssText=`\n        position: fixed;\n        left: ${a-14}px;\n        top: ${l-14}px;\n        width: 28px; height: 28px;\n        border-radius: 50%;\n        background: ${r};\n        box-shadow: 0 4px 15px ${r}88, 0 2px 6px rgba(0,0,0,0.3);\n        z-index: 99999;\n        pointer-events: none;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n      `,c.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>',document.body.appendChild(c);const p=document.createElement("div");p.style.cssText=`\n        position: fixed;\n        left: ${a-10}px;\n        top: ${l-10}px;\n        width: 20px; height: 20px;\n        border-radius: 50%;\n        background: ${r}55;\n        z-index: 99998;\n        pointer-events: none;\n      `,document.body.appendChild(p);const u=(a+s)/2+(a>s?60:-60),x=Math.min(l,d)-120,h=c.animate([{left:a-14+"px",top:l-14+"px",width:"28px",height:"28px",opacity:1,transform:"scale(1)"},{left:u-12+"px",top:x-12+"px",width:"24px",height:"24px",opacity:1,transform:"scale(1.1)",offset:.35},{left:s-8+"px",top:d-8+"px",width:"16px",height:"16px",opacity:.6,transform:"scale(0.6)"}],{duration:650,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"});p.animate([{left:a-10+"px",top:l-10+"px",width:"20px",height:"20px",opacity:.5},{left:u-8+"px",top:x-8+"px",width:"16px",height:"16px",opacity:.3,offset:.4},{left:s-4+"px",top:d-4+"px",width:"8px",height:"8px",opacity:0}],{duration:700,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"}),h.onfinish=()=>{c.remove(),p.remove();(t.closest("[data-tab]")||t.parentElement||t).animate([{transform:"scale(1)"},{transform:"scale(1.35)",offset:.25},{transform:"scale(0.85)",offset:.5},{transform:"scale(1.15)",offset:.75},{transform:"scale(1)"}],{duration:500,easing:"ease-out"})}}),[P]),Pe=e=>{var t,i;e&&(e.preventDefault(),e.stopPropagation(),null!==(i=e.nativeEvent)&&void 0!==i&&i.stopImmediatePropagation&&e.nativeEvent.stopImmediatePropagation());if(M&&!1===M.cart)return;if(we)return;if(!0===(null===(t=M)||void 0===t?void 0:t.quick_add_requires_options)&&ze)return void N();const o=parseFloat((null===s||void 0===s?void 0:s.en_price)||"0")*(1-parseFloat(W)/100);if(O((0,ue.bE)(S,s,1,{},o,"")),null!==P&&void 0!==P&&P.id&&null!==s&&void 0!==s&&s.id){var n,r;const e="all-items"===g?s.category_id:g,t=(null===P||void 0===P||null===(n=P.branches)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.id)||null;(0,fe.trackAddToCart)(P.id,s.id,e,1,t)}Se(e)};return(0,w.jsx)(q,{ref:I,"data-product-container":!0,index:p,activePlate:c,className:"lazy-load",$isFeatured:v,children:(0,w.jsxs)(H,{children:[(s.is_best_seller||s.isBestSeller)&&(0,w.jsx)(ne,{activeLanuguage:null===P||void 0===P?void 0:P.activeLanguage,children:"en"===(null===P||void 0===P?void 0:P.activeLanguage)?"Bestseller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b"}),!E&&(0,w.jsx)(ie,{children:(0,w.jsx)(te,{})}),(0,w.jsxs)(X,{onClick:N,onMouseEnter:T,onTouchStart:T,children:[s.new&&(0,w.jsx)(oe,{children:"en"===(null===P||void 0===P?void 0:P.activeLanguage)?"NEW !":"! \u062c\u062f\u064a\u062f"}),(0,w.jsx)(V,{ref:t,onLoad:()=>{_(!0)},src:ke,imageLoaded:E,$isLogoFallback:!je}),R&&(0,w.jsx)(re,{type:"button",activeLanuguage:null===P||void 0===P?void 0:P.activeLanguage,$filled:B,title:"en"===(null===P||void 0===P?void 0:P.activeLanguage)?B?"Remove from wishlist":"Add to wishlist":B?"\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629":"\u0623\u0636\u0641 \u0644\u0644\u0645\u0641\u0636\u0644\u0629",onClick:e=>{var t;e&&(e.preventDefault(),e.stopPropagation(),null!==(t=e.nativeEvent)&&void 0!==t&&t.stopImmediatePropagation&&e.nativeEvent.stopImmediatePropagation());R&&null!==s&&void 0!==s&&s.id&&(async()=>{try{B?await A.A.delete((0,xe.Vr)(s.id),{headers:{Authorization:`Bearer ${R}`}}):await A.A.post(xe.Vb,{product_id:s.id},{headers:{Authorization:`Bearer ${R}`}}),null===k||void 0===k||k(),me.oR.success("en"===(null===P||void 0===P?void 0:P.activeLanguage)?B?"Removed from wishlist":"Saved to wishlist":B?"\u0623\u064f\u0632\u064a\u0644\u062a \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629":"\u0623\u064f\u0636\u064a\u0641\u062a \u0625\u0644\u0649 \u0627\u0644\u0645\u0641\u0636\u0644\u0629")}catch{me.oR.error("en"===(null===P||void 0===P?void 0:P.activeLanguage)?"Could not update wishlist":"\u062a\u0639\u0630\u0631 \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0645\u0641\u0636\u0644\u0629")}})()},onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchStart:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:(0,w.jsx)(ye,{size:18})})]}),(!1!==(null===(l=M)||void 0===l?void 0:l.cart)||ee)&&(we?(0,w.jsx)(le,{activeLanuguage:null===P||void 0===P?void 0:P.activeLanguage,children:ee?(0,b.YO)(null===P||void 0===P?void 0:P.activeLanguage):"en"===(null===P||void 0===P?void 0:P.activeLanguage)?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,w.jsx)(ae,{type:"button",onClick:Pe,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),Pe(e)},onTouchStart:e=>{e.stopPropagation()},onPointerDown:e=>{e.stopPropagation()},activeLanuguage:null===P||void 0===P?void 0:P.activeLanguage,title:"en"===(null===P||void 0===P?void 0:P.activeLanguage)?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,w.jsx)(ge._xK,{size:12})})),(0,w.jsxs)(K,{activeLanuguage:null===P||void 0===P?void 0:P.activeLanguage,children:[(0,w.jsx)(J,{fontSize:null===P||void 0===P?void 0:P.font_size,children:"en"===(null===P||void 0===P?void 0:P.activeLanguage)?s.en_name:s.ar_name}),!be.isEmpty(s.en_price)&&(0,w.jsxs)(Z,{$isRtl:"ar"===(null===P||void 0===P?void 0:P.activeLanguage),children:[(0,w.jsx)(Q,{discounted:0!=W,children:(0,ce.T)(parseFloat(s.en_price),D)}),(0,w.jsx)(G,{children:0!=W&&(0,ce.T)(parseFloat(s.en_price)*(1-parseFloat(W)/100),D)})]})]})]})})}));var $e=i(10448),je=i(34304),Ce=i.n(je);const ke=r.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,Ae=r.i7`
  0% {
    width: 0%;
    height: 2px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  35% {
    width: 92%;
    height: 2px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
  }
  65% {
    width: 92%;
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(0.98);
    border-radius: 20px;
    opacity: 1;
  }
  85% {
    transform: translate(-50%, -50%) scale(1.01);
  }
  100% {
    width: 92%;
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
`,Le=r.i7`
  0% {
    width: 92%;
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
  20% {
    transform: translate(-50%, -50%) scale(0.98);
    opacity: 0.95;
  }
  50% {
    width: 92%;
    height: 2px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
    opacity: 0.6;
  }
  80% {
    opacity: 0.3;
  }
  100% {
    width: 0%;
    height: 2px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
    opacity: 0;
  }
`,ze=r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?ke:"none"} 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transition: opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  /* Always capture clicks while mounted so closing doesn't let taps pass through to product grid (avoids reopen on 2nd close) */
  pointer-events: auto;
`,Se=r.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  max-height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  align-items: center;
  justify-content: flex-start;
  top: calc(50% - var(--browser-bottom, 0px) / 2);
  left: 50%;
  transform: translate(-50%, -50%);
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
  padding-bottom: 0;
  overflow-y: ${e=>e.CloseAnimation?"auto":"hidden"};
  overflow-x: hidden;
  z-index: 300;
  border-radius: 24px;
  box-shadow: ${e=>e.CloseAnimation?"0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  display: flex;
  flex-direction: column;
  
  animation: ${e=>e.CloseAnimation?Ae:Le} 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: forwards;
  
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  
  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||"#007bff"}40;
    border-radius: 10px;
    &:hover {
      background: ${e=>e.theme.mainColor||"#007bff"}60;
    }
  }
  
  @media (min-width: 768px) {
    width: 88%;
    max-width: 900px;
    height: calc(calc(var(--app-vh, 1vh) * 100) - 60px);
    max-height: calc(calc(var(--app-vh, 1vh) * 100) - 60px);
    border-radius: 28px;
    box-shadow: ${e=>e.CloseAnimation?"0 24px 80px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  }
  
  @media (min-width: 1024px) {
    width: 85%;
    max-width: 1000px;
    border-radius: 32px;
    box-shadow: ${e=>e.CloseAnimation?"0 32px 100px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  }
`,Pe=r.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`,Ee=(r.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 30);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 70);
    top:80px;

    }
`,r.Ay.div`
  width: 100%;
  height: ${e=>e.squareDimension?"calc(var(--app-vh, 1vh) * 55)":"calc(var(--app-vh, 1vh) * 70)"};
  margin-top: 65px;
  padding: 10px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-x: hidden;
  overflow-y: visible;
  position: relative;
`),_e=r.Ay.div`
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
  .swiper-pagination {
    bottom: 8px;
  }
  .swiper-pagination-fraction {
    color: ${e=>e.theme.textColor||"#333"};
    font-size: 14px;
  }
`,Ie=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position: relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
`,Fe=r.Ay.div`
  height: 100%;
  width: 100%;
  min-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: top;
  flex-shrink: 0;
`,Te=r.Ay.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`,Ne=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,Oe=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Ne} 1s linear infinite; /* Apply animation */
`,Re=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Be=r.Ay.img`
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  margin: 0 auto;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,De=(r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,(0,r.Ay)($e.m6W)`
  font-size: 14px;
  color: ${e=>e.theme.backgroundColor||"#ffffff"};
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
`),Ue=(0,r.Ay)($e.m6W)`
  font-size: 26px;
  color: ${e=>e.theme.backgroundColor||"#fff"};
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  border-radius: 50%;
  padding: 8px;
  position:absolute;
  left:4%;
  top:45%;
  z-index:20;
  cursor: pointer;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    left:27%;
  }
`,Ye=(0,r.Ay)($e.OQo)`
  font-size: 26px;
  color: ${e=>e.theme.backgroundColor||"#fff"};
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  border-radius: 50%;
  padding: 8px;
  position:absolute;
  right:4%;
  top:45%;
  z-index:20;
  cursor: pointer;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    right:27%;
  }
`,We=r.Ay.div`
  position: sticky;
  top: 0;
  width: 100%;
  flex-shrink: 0;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  z-index: 301;
  background-color: ${e=>e.theme.backgroundColor||"#fff"};
  transition: opacity 0.4s ease-in-out;
  
  @media (min-width: 1024px) {
    padding: 20px 40px;
  }
`,Me=r.Ay.h2`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0;
  text-align: center;
  flex: 1;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 20px;
  
  @media (min-width: 768px) {
    font-size: 22px;
    font-weight: 700;
  }
`,qe=r.Ay.button`
  position: relative;
  z-index: 302;
  outline: none;
  border: 0;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  width: 27px;
  height: 27px;
  border-radius: 50%;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    opacity: 0.9;
  }
  
  &:active {
    transform: scale(0.95);
  }
`,He=(r.Ay.div`
  width: 100%;
  height: 90px;
  position: relative;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,r.i7`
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
`),Ve=(r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${He} 1s ease-in-out;
`,r.Ay.div`
  width:90%;
  /* height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 25)"}; */
  height: ${e=>e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)"};

  border-radius:40px;
  margin-top: 80px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${Pe} 0.4s;
  @media (min-width: 1024px) {
    height: calc(var(--app-vh, 1vh) * 70);
    }
  /* background-color: red; */
`,r.i7`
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
`),Xe=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Ke=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${Ve} 0.8s ease-in-out;

`,Je=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: flex-start; 
  flex-direction: column;
  /* align-items: center; */
  position: relative;
  margin-top: 20px;
  padding-bottom: 100px;
  color: ${e=>e.theme.textColor};
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
        width: 50%;
    }
    /* background-color: red; */
`,Ze=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-bottom: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid ${e=>e.theme.mainColor?`${e.theme.mainColor}18`:"rgba(0,0,0,0.06)"};
  flex-wrap: wrap;
  direction: ${e=>"en"===e.activeLanguage?"ltr":"rtl"};
`,Qe=r.Ay.span`
  font-size: clamp(1.3rem, 3.8vw, 1.55rem);
  font-weight: 700;
  letter-spacing: ${e=>"en"===e.activeLanguage?"0.02em":"0"};
  line-height: 1.35;
  text-align: ${e=>"en"===e.activeLanguage?"left":"right"};
  color: ${e=>e.theme.textColor};
  flex: 1;
  min-width: 0;
  margin: 0;
`,Ge=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,et=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.popupbackgroundColor};
  background: ${e=>e.theme.mainColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,tt=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 12px;
  background: ${e=>e.theme.mainColor?`${e.theme.mainColor}14`:"rgba(0,0,0,0.06)"};
  border: 1px solid ${e=>e.theme.mainColor?`${e.theme.mainColor}28`:"rgba(0,0,0,0.08)"};
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
`,it=r.Ay.span`
  font-size: clamp(0.9rem, 2.2vw, 1rem);
  font-weight: ${e=>e.discounted?"500":"600"};
  color: ${e=>e.discounted?e.theme.textColor?`${e.theme.textColor}88`:"rgba(0,0,0,0.45)":e.theme.mainColor||"inherit"};
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  letter-spacing: 0.02em;
`,ot=r.Ay.span`
  font-size: clamp(1.15rem, 3vw, 1.4rem);
  font-weight: 700;
  color: ${e=>e.theme.mainColor||"inherit"};
  letter-spacing: 0.03em;
`,nt=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,rt=r.Ay.div`
  width: 100%;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${nt} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};
  display: flex;
  padding-bottom: max(10px, env(safe-area-inset-bottom));
  padding-top: 16px;
  margin-top: 8px;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
    width: 50%;
  }
`,at=r.Ay.button`
  outline: none;
  border: 0;
  cursor: pointer;
  position: relative;
    width: 90%;
    border-radius: 10px;
    height: 40px;
  color: ${e=>e.theme.popupbuttonText};
  font-weight: 400;
  background-color: ${e=>e.theme.mainColor};
  font-size: 12px;
`,lt=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,st=r.Ay.div`
  display: flex;
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};

`,dt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,ct=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,pt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,ut=(r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 27px;
  width: 27px;
  border-radius: 50%;
  position: relative;
  z-index: 302;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};
  flex-shrink: 0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (min-width: 1024px) {
    height: 30px;
    width: 30px;
    font-size: 16px;
  }
`),xt=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`,ht=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,gt=r.Ay.input`
background-color: transparent;
border: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.8)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.8)`)):i}};
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
&:focus{
  outline: none;
}
&::placeholder{
  color:${e=>e.theme.formColor};
  opacity: 0.5;
}
font-size: 13px;
color:${e=>e.theme.formColor};
width: 100%;
padding: 10px;
border-radius: 10px;

`,mt=r.Ay.button`
  position: absolute;
  bottom: 14px;
  right: 25px;
  z-index: 25;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  transition: transform 0.2s ease;
  &:active {
    transform: scale(0.9);
  }
`,ft=r.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 9999;
  background: rgba(0,0,0,0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
`,vt=r.Ay.button`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10000;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.15);
  color: #fff;
  font-size: 22px;
  cursor: pointer;
  backdrop-filter: blur(4px);
`,bt=r.Ay.img`
  max-width: none;
  max-height: none;
  transform-origin: center center;
  transform: ${e=>`scale(${e.$scale}) translate(${e.$translateX}px, ${e.$translateY}px)`};
  transition: ${e=>e.$dragging?"none":"transform 0.2s ease"};
  user-select: none;
  -webkit-user-drag: none;
  width: 100vw;
  height: auto;
  object-fit: contain;
`;var yt=i(88620),wt=i(57526);i(44014),i(70045),i(5084);const $t=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  flex-direction: column;
`,jt=r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
`,Ct=r.Ay.div`
  width: 15px;
  height: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 0;
  top: 0;
  transition: transform 0.4s ease-in-out;
  transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,kt=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,At=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,Lt=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,zt=r.Ay.div`
  margin-top: 20px;
  font-size: 12px;
  color: ${e=>e.theme.mainColor};
  position: relative;
  width: 60px;
  display: flex;
  align-items: center;
`,St=r.Ay.span`
position: absolute;
left: 0;

`,Pt=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Et=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${Pt}  linear infinite ;
    position: absolute;
`;function _t(e){let{carouselIndex:t,images:i,CloseAnimation:o,carouselSwiped:n}=e;return(0,w.jsxs)($t,{CloseAnimation:o,children:[(0,w.jsxs)(jt,{children:[(0,w.jsx)(Ct,{carouselIndex:t,children:(0,w.jsx)(kt,{})}),i.map((e=>(0,w.jsx)(At,{children:(0,w.jsx)(Lt,{})})))]}),!n&&(0,w.jsxs)(zt,{children:[(0,w.jsx)(St,{children:"Swipe"}),(0,w.jsx)(Et,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const It=r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,Ft=(r.Ay.label`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  input[type="checkbox"] {
    margin-right: 8px;
    accent-color: ${e=>e.theme.mainColor}; /* Change this color to your desired checkbox color */
  }
`,r.Ay.select`
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  color: ${e=>e.theme.backgroundColor};
  background-color: ${e=>e.theme.mainColor};
  &:active{
    outline: none;
    border: 0px;

  }
  `,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,r.Ay.label`
  display: flex;
  align-items: center;
  input[type="radio"] {
    margin-right: 8px;
    accent-color:${e=>e.theme.mainColor}; /* Change this color to your desired radio button color */
  }
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ce().isEmpty(i)&&(i="rgb(0,0,0)"),i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.08)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):i}};
`),Tt=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,Nt=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Ot=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(Ce().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.1)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.1)`)):t}};
  font-size:10px;

`,Rt=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Bt=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 8px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);var Dt=i(41235);function Ut(e){let{component:t,formData:i,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,o.useState)(i[t.key]||[]);return(0,w.jsxs)(Ft,{index:r,children:[(0,w.jsx)(It,{children:t.label}),t.values.map((e=>(0,w.jsxs)(Nt,{children:[s.some((t=>t===e.label))?(0,w.jsx)(Rt,{onClick:()=>{(e=>{let i=s.filter((t=>t!==e.label));d(i),n(t.key,i)})(e)},children:(0,w.jsx)(Dt.RXm,{size:"15px"})}):(0,w.jsx)(Ot,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,w.jsx)(ge.OiG,{})}),(0,w.jsx)(Tt,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(Bt,{children:"This field is required"}):null)]});var c}const Yt=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 10px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  border-top: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ce().isEmpty(i)&&(i="rgb(0,0,0)"),i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.08)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):i}};
`,Wt=r.Ay.div`
  padding: 7px;
  background: #f0f0f0;
  border: 1px solid #ccc;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 4px;
  background-color:transparent;
  color:${e=>e.theme.formColor};
  width: 70%;
  border: 1px solid ${e=>e.theme.formColor};

font-size: 13px;
`,Mt=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,qt=r.Ay.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  border-radius: 4px;
  overflow-y: auto;
  z-index: 1000;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: ${e=>e.isOpen?"200px":"0px"};
  transition: 0.2s all ease-in-out;
  background-color:${e=>e.theme.mainColor};
  color:${e=>e.theme.popupbuttonText};
  width: 70%;

`,Ht=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Vt=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Xt=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Kt=r.Ay.div`
  display: flex;
  justify-content: center;
  width: 90%;
  align-items: center;
  border-radius:30px;
  border: 1px solid ${e=>e.theme.mainColor};
  background-color: ${e=>e.selected?e.theme.mainColor:"transparent"};
  font-size: 12px;
  color: ${e=>e.selected?e.theme.popupbackgroundColor:e.theme.formColor};
  height: 40px;
  text-align: center;
  padding: 3px;
  margin-top: 10px;
`,Jt=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.formColor};
  margin-bottom: 5px;
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 12px;
  font-size: 10px;

`);function Zt(e){var t;let{component:i,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;console.log(s),console.log(d);const[c,p]=(0,o.useState)(!1),[u,x]=(0,o.useState)((null===(t=n[i.key])||void 0===t?void 0:t.value)||""),h=(0,o.useRef)(null),g=e=>{x(e.label),p(!1),r(i.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,o.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,w.jsxs)(Yt,{ref:h,index:l,children:[(0,w.jsx)(It,{children:i.label}),i.data.values.length>8?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(Wt,{onClick:()=>p((e=>!e)),children:[u||a,(0,w.jsx)(Mt,{className:c?"up":"",children:"\u25bc"})]}),(0,w.jsx)(qt,{isOpen:c,children:i.data.values.map(((e,t)=>(0,w.jsx)(Ht,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Vt,{children:i.data.values.map(((e,t)=>(0,w.jsx)(Xt,{children:(0,w.jsx)(Kt,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,w.jsx)(Jt,{children:"This field is required"}):null)]});var f}const Qt=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ce().isEmpty(i)&&(i="rgb(0,0,0)"),i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.08)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):i}};
`,Gt=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,ei=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,ti=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,ii=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,oi=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function ni(e){let{component:t,formData:i,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,o.useState)(i[t.key]||"");return(0,w.jsxs)(Qt,{index:r,children:[(0,w.jsx)(It,{children:t.label}),t.values.map((e=>(0,w.jsxs)(ei,{children:[(0,w.jsx)(ti,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,w.jsx)(ii,{selected:s.label==e.label})}),(0,w.jsx)(Gt,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(oi,{children:"This field is required"}):null)]});var c}function ri(e){let{formSchema:t,onPriceChange:i,basePrice:n,formData:r,setFormData:a,finalDiscount:l,formErrors:s}=e;(0,o.useEffect)((()=>{c(r)}),[r]);const d=(e,t)=>{a((i=>({...i,[e]:t})))},c=e=>{let o=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const i=t.values.find((t=>t.label===e)),o=!isNaN(Number(i.value));i&&i.value&&o&&(i.value.startsWith("+")?r+=parseFloat(i.value.slice(1)):i.value.startsWith("-")&&(r-=parseFloat(i.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const i=t.data.values.find((i=>{var o;return i.value===(null===(o=e[t.key])||void 0===o?void 0:o.value)})),n=!isNaN(Number(i.value));i&&n&&(i.value.startsWith("+")?r+=parseFloat(i.value.slice(1)):i.value.startsWith("-")?r-=parseFloat(i.value.slice(1)):o=parseFloat(i.value))}else if("radio"===t.type&&t.values){const i=t.values.find((i=>{var o;return i.value===(null===(o=e[t.key])||void 0===o?void 0:o.value)})),n=!isNaN(Number(i.value));i&&n&&(i.value.startsWith("+")?r+=parseFloat(i.value.slice(1)):i.value.startsWith("-")?r-=parseFloat(i.value.slice(1)):o=parseFloat(i.value))}}));const a=o+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);i(l)};return(0,w.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return console.log(e.key),(0,w.jsx)(Ut,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"select":return console.log(e.key),(0,w.jsx)(Zt,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"radio":return(0,w.jsx)(ni,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});default:return null}})(e,t)))})}var ai=i(59162),li=i(5633),si=i(73556),di=(i(20965),i(16104)),ci=i(97563);const pi=i(34304);function ui(e){var t,i,n,r,a,s,d,c,p,u,x,h,g,m,f,y;let{activePlate:C,setactivePlate:k,menu:A,plates:L,productPositions:z,categories:S,activeCategoryId:P,setSearchParams:E,searchParams:_}=e;const{restaurantName:I}=(0,$.g)(),F=window.location.hostname.split(".")[0],T="menugic"!==F&&"localhost"!==F&&"www"!==F&&"api"!==F&&"staging-api"!==F?F:I,N=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[T]})),O=S.find((e=>e.id==P)),{response:R}=(0,di.$)({productId:null===(t=L[C])||void 0===t?void 0:t.id});(0,o.useEffect)((()=>{var e;let t=null;var i,o;pi.isEmpty(null===(e=L[C])||void 0===e?void 0:e.form_json)||(t=pi.isEmpty(JSON.parse(null===(i=L[C])||void 0===i?void 0:i.form_json))?null===O||void 0===O?void 0:O.form_json:null===(o=L[C])||void 0===o?void 0:o.form_json);if(pi.isEmpty(t))D({});else{var n;const e=JSON.parse(t);if(D(e),2===(null===e||void 0===e?void 0:e.version)&&(null===e||void 0===e||null===(n=e.sizes)||void 0===n?void 0:n.length)>0){var r;const t=parseFloat(null===(r=L[C])||void 0===r?void 0:r.en_price)||0,i=e.sizes.find((e=>"absolute"===e.priceMode&&Number(e.priceModifier)===t));ee((()=>({...(0,si.KE)(),sizeId:i?i.id:e.sizes[0].id})))}}}),[N.activeLanguage]),(0,o.useEffect)((()=>{var e;if(null!==(e=L[C])&&void 0!==e&&e.id&&null!==N&&void 0!==N&&N.id){var t,i;const e=(null===N||void 0===N||null===(t=N.branches)||void 0===t||null===(i=t[0])||void 0===i?void 0:i.id)||null;(0,fe.trackItemView)(N.id,L[C].id,L[C].category_id,e)}}),[C,L,null===N||void 0===N?void 0:N.id]);const[B,D]=(0,o.useState)({}),[U,Y]=(0,o.useState)(!1),[W,M]=(0,o.useState)(1),[q,H]=(0,o.useState)({x:0,y:0}),[V,X]=(0,o.useState)(!1),K=(0,o.useRef)(null),J=(0,o.useRef)(null),Z=e=>{e.stopPropagation(),M(1),H({x:0,y:0}),Y(!0)},Q=()=>{Y(!1)},[G,ee]=(0,o.useState)({}),[te,ie]=(0,o.useState)({}),oe=(0,j.wA)(),[ne,re]=(0,o.useState)(1),[ae,le]=(0,o.useState)(!1);let se;se=0===parseFloat(O.discount)?parseFloat(L[C].discount):parseFloat(O.discount);const de=(null===(i=L[C])||void 0===i?void 0:i.en_price)||"0",xe=de.includes(".")?parseFloat(de).toFixed(2):parseFloat(de).toFixed(0),[he,be]=(0,o.useState)(xe),[ye,we]=(0,o.useState)(""),$e=e=>{be(e)},[je,Ce]=(0,o.useState)(!0),[ke,Ae]=(0,o.useState)(0),Le=450,Pe=(0,o.useRef)(!1);(0,o.useEffect)((()=>(document.body.style.overflow=je?"hidden":"auto",()=>{document.body.style.overflow="auto"})),[je]);const Ne=e=>{if(e&&(e.preventDefault(),e.stopPropagation()),Pe.current)return;Pe.current=!0,k(null),Ce(!1);const t=new URLSearchParams(_);t.delete("productId"),P&&!t.get("categoryId")&&t.set("categoryId",P),window.history.replaceState({},"",`?${t.toString()}`),E(t),setTimeout((()=>{document.body.style.overflow="auto",Pe.current=!1}),Le)},[He,Ve]=(0,o.useState)(!1),nt=()=>{le(!0),Ae(ke+1)},$t=()=>{le(!0),Ae(ke-1)},jt=(0,o.useRef)(null),Ct=(0,o.useRef)(null),[kt,At]=(0,o.useState)(null);(0,o.useEffect)((()=>{const e=()=>{k(null);const e=new URLSearchParams(_);e.delete("productId"),P&&!e.get("categoryId")&&e.set("categoryId",P),E(e),Ce(!1),setTimeout((()=>{document.body.style.overflow="auto"}),Le)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[P,_,E,k,Le]);const Lt=2===(null===B||void 0===B?void 0:B.version)&&Array.isArray(null===B||void 0===B?void 0:B.sizes);const zt=null!==N&&void 0!==N&&N.logoURL?(0,pe.V)(N.logoURL):null;let St=[...null!==(n=null===(r=L[C])||void 0===r?void 0:r.images)&&void 0!==n?n:[]];0===St.length&&zt&&(St=[{id:"fallback-logo",url:N.logoURL,isFallback:!0}]);const Pt=St.findIndex((e=>{var t;return e.id===(null===(t=L[C])||void 0===t?void 0:t.new_cover_id)}));if(Pt>0){const[e]=St.splice(Pt,1);St.unshift(e)}const[Et,It]=(0,o.useState)({}),Ft=e=>{It((t=>({...t,[e]:!0})))},Tt="en"===(null===N||void 0===N?void 0:N.activeLanguage)?null===(a=L[C])||void 0===a?void 0:a.en_description:null===(s=L[C])||void 0===s?void 0:s.ar_description,Nt=Tt?Tt.replace(/<br\s*\/?>/gi,""):"",Ot=(0,ve.Q)(null===N||void 0===N?void 0:N.currency);let Rt=JSON.parse(N.features);const Bt=Boolean(null===(d=L[C])||void 0===d?void 0:d.out_of_stock)||1===Number(null===(c=L[C])||void 0===c?void 0:c.out_of_stock),Ut=(0,b.Ah)(L[C],S),Yt=O?"en"===(null===N||void 0===N?void 0:N.activeLanguage)?O.en_category:O.ar_category:"",Wt=(null===N||void 0===N?void 0:N.product_details_carousel_style)||"normal";return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ze,{CloseAnimation:je,onClick:Ne}),(0,w.jsxs)(Se,{CloseAnimation:je,children:[(0,w.jsxs)(We,{CloseAnimation:je,children:[(0,w.jsx)(qe,{onClick:Ne,CloseAnimation:je,children:(0,w.jsx)(De,{})}),(0,w.jsx)(Me,{activeLanguage:null===N||void 0===N?void 0:N.activeLanguage,children:Yt}),(0,w.jsx)(ut,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),Ve(!0),setTimeout((()=>{Ve(!1)}),4e3)},CloseAnimation:je,children:He?(0,w.jsx)(Dt.RXm,{}):(0,w.jsx)(ge.zU_,{})})]}),(0,w.jsx)(Ee,{squareDimension:null===(p=L[C])||void 0===p?void 0:p.square_dimension,CloseAnimation:je,children:1===St.length?(0,w.jsx)(Ie,{ref:jt,carouselIndex:0,children:(0,w.jsx)(Fe,{children:(0,w.jsxs)(Te,{children:[!Et[0]&&(0,w.jsx)(Re,{children:(0,w.jsx)(Oe,{})}),(0,w.jsx)(Be,{src:null!==(u=St[0])&&void 0!==u&&u.url?(0,pe.V)(St[0].url):zt||"",onLoad:()=>Ft(0),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Et[0],alt:"Image 0"}),(0,w.jsx)(mt,{onClick:Z,children:(0,w.jsx)(v.gff,{})})]})})}):"normal"===Wt?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ue,{CloseAnimation:je,onClick:()=>{le(!0),0!==ke&&$t()}}),(0,w.jsx)(Ye,{CloseAnimation:je,onClick:()=>{le(!0),St.length>ke+1&&nt()}}),(0,w.jsx)(Ie,{carouselIndex:ke,ref:jt,onTouchStart:e=>{At(e.touches[0].clientX)},onTouchMove:e=>{if(kt){const n=e.touches[0].clientX-kt;if(n>5)0!==ke&&$t();else if(n<-5){var t,i,o;(null!==(t=null===(i=L[C])||void 0===i||null===(o=i.images)||void 0===o?void 0:o.length)&&void 0!==t?t:0)>ke+1&&nt()}At(null)}},children:St.map(((e,t)=>(0,w.jsx)(Fe,{children:(0,w.jsxs)(Te,{children:[!Et[t]&&(0,w.jsx)(Re,{children:(0,w.jsx)(Oe,{})}),(0,w.jsx)(Be,{src:Et[t]||t===ke?e.url?(0,pe.V)(e.url):zt||"":"",onLoad:()=>Ft(t),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Et[t],alt:`Image ${t}`}),t===ke&&(0,w.jsx)(mt,{onClick:Z,children:(0,w.jsx)(v.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Wt?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ue,{CloseAnimation:je,onClick:()=>{var e;le(!0),null===(e=Ct.current)||void 0===e||e.slidePrev()}}),(0,w.jsx)(_e,{$closeAnimation:je,children:(0,w.jsx)(yt.RC,{onSwiper:e=>{Ct.current=e},onSlideChange:e=>{Ae(e.realIndex),le(!0)},modules:[wt.ZD],effect:"cards",grabCursor:!0,className:"product-details-swiper",initialSlide:0,children:St.map(((e,t)=>(0,w.jsx)(yt.qr,{children:(0,w.jsxs)(Te,{children:[!Et[t]&&(0,w.jsx)(Re,{children:(0,w.jsx)(Oe,{})}),(0,w.jsx)(Be,{$cardSlide:!0,src:Et[t]||t===ke?e.url?(0,pe.V)(e.url):zt||"":"",onLoad:()=>Ft(t),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Et[t],alt:`Image ${t}`}),t===ke&&(0,w.jsx)(mt,{onClick:Z,children:(0,w.jsx)(v.gff,{})})]})},e.id||t)))},null===(x=L[C])||void 0===x?void 0:x.id)}),(0,w.jsx)(Ye,{CloseAnimation:je,onClick:()=>{var e;le(!0),null===(e=Ct.current)||void 0===e||e.slideNext()}})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(_e,{$closeAnimation:je,$paginationFraction:!0,children:(0,w.jsx)(yt.RC,{onSwiper:e=>{Ct.current=e},onSlideChange:e=>{Ae(e.realIndex),le(!0)},modules:[wt.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:St.map(((e,t)=>(0,w.jsx)(yt.qr,{children:(0,w.jsxs)(Te,{children:[!Et[t]&&(0,w.jsx)(Re,{children:(0,w.jsx)(Oe,{})}),(0,w.jsx)(Be,{$cardSlide:!0,src:Et[t]||t===ke?e.url?(0,pe.V)(e.url):zt||"":"",onLoad:()=>Ft(t),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Et[t],alt:`Image ${t}`}),t===ke&&(0,w.jsx)(mt,{onClick:Z,children:(0,w.jsx)(v.gff,{})})]})},e.id||t)))},null===(h=L[C])||void 0===h?void 0:h.id)})})}),1!==St.length&&(0,w.jsx)(_t,{images:St,carouselIndex:ke,CloseAnimation:je,carouselSwiped:ae}),(0,w.jsx)(Xe,{children:(0,w.jsx)(Ke,{children:(0,w.jsxs)(Je,{CloseAnimation:je,activeLanguage:N.activeLanguage,children:[(0,w.jsxs)(Ze,{activeLanguage:N.activeLanguage,children:[(0,w.jsx)(Qe,{activeLanguage:N.activeLanguage,children:"en"==N.activeLanguage?null===(g=L[C])||void 0===g?void 0:g.en_name:null===(m=L[C])||void 0===m?void 0:m.ar_name}),!pi.isEmpty(null===(f=L[C])||void 0===f?void 0:f.en_price)&&(0,w.jsxs)(tt,{children:[(0,w.jsx)(it,{activeLanguage:N.activeLanguage,discounted:0!=se,children:(0,ce.T)(he,Ot)}),0!=se&&(0,w.jsx)(ot,{activeLanguage:N.activeLanguage,children:(0,ce.T)(he*(1-parseFloat(se)/100),Ot)})]})]}),!pi.isEmpty(Nt)&&(0,w.jsx)(Ge,{activeLanguage:N.activeLanguage,dangerouslySetInnerHTML:(0,ci.b5)(Nt)}),(Ut?!(null!==Rt&&void 0!==Rt&&Rt.cart):Bt)&&(0,w.jsx)(et,{children:Ut?(0,b.YO)(null===N||void 0===N?void 0:N.activeLanguage):"en"===N.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,w.jsx)(li.A,{macros:null===(y=L[C])||void 0===y?void 0:y.macros,activeLanguage:null===N||void 0===N?void 0:N.activeLanguage}),Lt&&(0,w.jsx)(ai.A,{options:B,formData:G,setFormData:ee,formErrors:te,activeLanguage:N.activeLanguage,basePrice:xe,onPriceChange:$e}),!Lt&&(null===B||void 0===B?void 0:B.components)&&(0,w.jsx)(ri,{formSchema:B,onPriceChange:$e,formData:G,setFormData:ee,basePrice:xe,formErrors:te}),(0,w.jsxs)(xt,{activeLanguage:N.activeLanguage,children:[(0,w.jsx)(ht,{children:"en"==N.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,w.jsx)(gt,{activeLanguage:N.activeLanguage,onChange:e=>we(e.target.value),placeholder:"en"==N.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),(null===Rt||void 0===Rt?void 0:Rt.cart)&&Ut&&(0,w.jsx)(rt,{CloseAnimation:je,children:(0,w.jsx)(at,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed"},children:(0,b.YO)(null===N||void 0===N?void 0:N.activeLanguage)})}),(null===Rt||void 0===Rt?void 0:Rt.cart)&&!Bt&&!Ut&&(0,w.jsxs)(rt,{CloseAnimation:je,children:[(0,w.jsxs)(st,{CloseAnimation:je,children:[(0,w.jsx)(dt,{onClick:()=>{re(ne+1)},children:"+"}),(0,w.jsx)(pt,{children:ne}),(0,w.jsx)(ct,{onClick:()=>{ne>1&&re(ne-1)},children:"-"})]}),(0,w.jsxs)(at,{onClick:()=>{var e;if(Lt){var t;const e={};if((null===(t=B.sizes)||void 0===t?void 0:t.length)>0&&(null===G||void 0===G||!G.sizeId)&&(e.size="Please select a size."),Object.keys(e).length>0)return void ie(e)}else if("{}"!==JSON.stringify(B)){const e=function(e,t){const i={},o=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return o.forEach((e=>{var o;e in t&&0!==(null===(o=t[e])||void 0===o?void 0:o.length)&&"{}"!==JSON.stringify(t[e])||(i[e]="This field is required.")})),i}(B,G);if(Object.keys(e).length>0)return void ie(e)}let i=he*(1-parseFloat(se)/100);if(Pe.current||(Pe.current=!0,Ce(!1),k(null),setTimeout((()=>{document.body.style.overflow="auto",Pe.current=!1}),Le)),oe((0,ue.bE)(T,L[C],ne,G,i,ye)),null!==N&&void 0!==N&&N.id&&null!==(e=L[C])&&void 0!==e&&e.id){var o,n;const e=(null===N||void 0===N||null===(o=N.branches)||void 0===o||null===(n=o[0])||void 0===n?void 0:n.id)||null;(0,fe.trackAddToCart)(N.id,L[C].id,L[C].category_id,ne,e)}me.oR.success("en"===(null===N||void 0===N?void 0:N.activeLanguage)?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629"),re(1),ie({})},children:["en"==N.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,w.jsx)(lt,{children:(0,ce.T)(ne*(he*(1-parseFloat(se)/100)),Ot)})]})]})]}),U&&(0,w.jsxs)(ft,{onClick:Q,onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,i=e.touches[0].clientY-e.touches[1].clientY;J.current=Math.hypot(t,i)}else 1===e.touches.length&&(X(!0),K.current={x:e.touches[0].clientX,y:e.touches[0].clientY})},onTouchMove:e=>{if(2===e.touches.length&&J.current){const t=e.touches[0].clientX-e.touches[1].clientX,i=e.touches[0].clientY-e.touches[1].clientY,o=Math.hypot(t,i),n=o/J.current;M((e=>Math.min(Math.max(e*n,1),5))),J.current=o}else if(1===e.touches.length&&V&&W>1){const t=e.touches[0],i=t.clientX-K.current.x,o=t.clientY-K.current.y;H((e=>({x:e.x+i/W,y:e.y+o/W}))),K.current={x:t.clientX,y:t.clientY}}},onTouchEnd:()=>{X(!1),J.current=null,K.current=null},children:[(0,w.jsx)(vt,{onClick:Q,children:(0,w.jsx)(l.$8F,{})}),(0,w.jsx)(bt,{src:(()=>{const e=St[ke];return e&&e.url?(0,pe.V)(e.url):zt||""})(),alt:"Zoomed",$scale:W,$translateX:q.x,$translateY:q.y,$dragging:V,onClick:e=>e.stopPropagation(),onDoubleClick:()=>{W>1?(M(1),H({x:0,y:0})):M(2.5)}})]})]})}var xi=i(9328),hi=i(32415);const gi=i(34304);function mi(e){var t,n,r;let{menu:a,activeCategory:l,showPopup:s,searchText:d,carouselPosition:c,setcarouselPosition:p,setactiveCategory:u,categories:x,onAddToCart:h}=e;const[g,m]=(0,o.useState)(null),[f,v]=(0,k.ok)(),{restaurantName:C}=(0,$.g)(),q=window.location.hostname.split(".")[0],H="menugic"!==q&&"localhost"!==q&&"www"!==q&&"api"!==q&&"staging-api"!==q?q:C,V=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[H].activeLanguage})),X=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[H]})),K=(0,j.wA)(),[J,Z]=(0,o.useState)((()=>new Set)),Q=(0,o.useCallback)((async()=>{const e=(0,he.wU)(H);if(e)try{const{data:t}=await A.A.get(xe.Vb,{headers:{Authorization:`Bearer ${e}`}}),i=(Array.isArray(t)?t:[]).map((e=>e.id));Z(new Set(i))}catch{Z(new Set)}else Z(new Set)}),[H]);(0,o.useEffect)((()=>{Q()}),[Q]),(0,o.useEffect)((()=>{const e=e=>{var t;null!==e&&void 0!==e&&null!==(t=e.detail)&&void 0!==t&&t.restaurantName&&e.detail.restaurantName!==H||Q()};return window.addEventListener("menugic-customer-auth",e),()=>window.removeEventListener("menugic-customer-auth",e)}),[H,Q]);const[G,ee]=(0,o.useState)([]),[te,ie]=(0,o.useState)([]),oe=(0,o.useRef)(),ne=(0,o.useRef)(),re=(0,se.jE)(),ae=(0,o.useCallback)((e=>{e&&re.prefetchQuery({queryKey:(0,de.Nb)(e),queryFn:()=>(0,de.oo)(e),staleTime:3e5})}),[re]),le="all-items"===l,fe=l&&!le?String(l):null,be=(null===X||void 0===X?void 0:X.all_items_style)||"grid",{data:ye,fetchNextPage:$e,hasNextPage:je,isFetchingNextPage:Ce}=(0,xi.w)(fe),{data:ke,fetchNextPage:Ae,hasNextPage:Le,isFetchingNextPage:ze}=(0,hi.u)(le?null===X||void 0===X?void 0:X.id:null),Se=(null===ke||void 0===ke||null===(t=ke.pages)||void 0===t?void 0:t.flat())||[],Pe=()=>{const e=null===te||void 0===te?void 0:te.map((e=>{if(e.current){var t;const i=null===(t=e.current)||void 0===t?void 0:t.getBoundingClientRect();return{x:i.left,y:i.top,width:i.width}}return null}));ee(e)};(0,o.useEffect)((()=>{Pe()}),[te]),(0,o.useEffect)((()=>{var e;if(a&&null!==l&&(null===ye||void 0===ye||null===(e=ye.pages)||void 0===e?void 0:e.flat().length)>0){var t,i;const e=null===ye||void 0===ye||null===(t=ye.pages)||void 0===t||null===(i=t.flat())||void 0===i?void 0:i.filter((e=>e["en"===V?"en_name":"ar_name"].toLowerCase().includes(d.toLowerCase()))).map((()=>o.createRef()));ie(e)}}),[a,l,d,ye]),(0,o.useEffect)((()=>{const e=()=>{Pe()};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[te]),(0,o.useEffect)((()=>{const e=new IntersectionObserver((e=>{e[0].isIntersecting&&je&&!Ce&&$e()}),{threshold:.1});return oe.current&&e.observe(oe.current),()=>{oe.current&&e.unobserve(oe.current)}}),[je,Ce,$e]),(0,o.useEffect)((()=>{if(!le)return;let e,t;return t=setTimeout((()=>{e=new IntersectionObserver((e=>{e[0].isIntersecting&&Le&&!ze&&Ae()}),{threshold:.2}),ne.current&&e.observe(ne.current)}),100),()=>{clearTimeout(t),e&&ne.current&&e.unobserve(ne.current)}}),[Ae,Le,le,ze,Se]);const Ee=(null===ye||void 0===ye||null===(n=ye.pages)||void 0===n||null===(r=n.flat())||void 0===r?void 0:r.filter((e=>!(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))&&e["en"===V?"en_name":"ar_name"].toLowerCase().includes(d.toLowerCase()))))||[],_e=o.useMemo((()=>{if(!le)return[];return(x||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((e=>{const t=Se.filter((t=>{if(Boolean(null===t||void 0===t?void 0:t.hide)||1===Number(null===t||void 0===t?void 0:t.hide))return!1;if(t.category_id!=e.id)return!1;const i=t["en"===V?"en_name":"ar_name"]||"";return!d||function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").toLowerCase().includes(d.toLowerCase())}(i)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:e,items:t}})).filter((e=>e.items.length>0))}),[V,Se,x,le,d]);console.log(Ee);const[Ie,Fe]=(0,o.useState)(c),[Te,Ne]=(0,o.useState)(!1),[Oe,Re]=(0,o.useState)(x.length<4?3:4);(0,o.useRef)(0),(0,o.useRef)(0);return(0,o.useEffect)((()=>{Fe(x.findIndex((e=>e.id==l)))}),[l]),(0,o.useEffect)((()=>{le&&m(null)}),[le]),(0,o.useEffect)((()=>{f.get("productId")||m(null)}),[f]),(0,w.jsx)(L,{activeCategory:l,children:le?(0,w.jsxs)(S,{children:[_e.map((e=>(0,w.jsxs)(P,{children:[(0,w.jsx)(E,{activeLanguage:V,children:"en"===V?e.category.en_category:e.category.ar_category}),"list"===be?(0,w.jsx)(T,{children:e.items.map(((e,t)=>{var o,n,r,a;const s=x.find((t=>t.id==e.category_id));let d;d=s&&0!==parseFloat(s.discount||0)?parseFloat(s.discount||0):parseFloat(e.discount||0);const c=0!==d?parseFloat(e.en_price)*(1-parseFloat(d)/100):parseFloat(e.en_price),p=(0,ve.Q)(null===X||void 0===X?void 0:X.currency),u=null!==(o=null===(n=e.images)||void 0===n?void 0:n.findIndex((t=>t.id==e.new_cover_id)))&&void 0!==o?o:0,g=null===(r=e.images)||void 0===r||null===(a=r[u])||void 0===a?void 0:a.url,m=null!==X&&void 0!==X&&X.logoURL?(0,pe.V)(X.logoURL):null,y=JSON.parse((null===X||void 0===X?void 0:X.features)||"{}"),$=(0,b.Ah)(e,x),j=$||Boolean(null===e||void 0===e?void 0:e.out_of_stock)||1===Number(null===e||void 0===e?void 0:e.out_of_stock),C=!gi.isEmpty(null===e||void 0===e?void 0:e.form_json)&&!gi.isEmpty(JSON.parse((null===e||void 0===e?void 0:e.form_json)||"{}")),k=!gi.isEmpty(null===s||void 0===s?void 0:s.form_json)&&!gi.isEmpty(JSON.parse((null===s||void 0===s?void 0:s.form_json)||"{}")),A=C||k,L=t=>{if(t.preventDefault(),t.stopPropagation(),null===y||void 0===y||!y.cart||j)return;if(A){const t=new URLSearchParams(f);return t.set("productId",e.id),t.set("categoryId","all-items"),v(t),window.history.pushState({},"",`?${t.toString()}`),void(document.body.style.overflow="hidden")}const o=parseFloat((null===e||void 0===e?void 0:e.en_price)||"0")*(1-parseFloat(d)/100);if(K((0,ue.bE)(H,e,1,{},o,"")),null!==X&&void 0!==X&&X.id&&null!==e&&void 0!==e&&e.id){var n,r;const{trackAddToCart:t}=i(81926),o="all-items"===l?e.category_id:l,a=(null===X||void 0===X||null===(n=X.branches)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.id)||null;t(X.id,e.id,o,1,a)}h&&t.currentTarget&&h(t.currentTarget),me.oR.success("en"===V?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")};return(0,w.jsxs)(M,{children:[(0,w.jsxs)(N,{onClick:()=>{const t=new URLSearchParams(f);t.set("productId",e.id),t.set("categoryId","all-items"),v(t),window.history.pushState({},"",`?${t.toString()}`),document.body.style.overflow="hidden"},onMouseEnter:()=>ae(e.id),onTouchStart:()=>ae(e.id),style:{cursor:"pointer"},children:[(0,w.jsx)(O,{$isLogoFallback:!g,children:g?(0,w.jsx)("img",{src:(0,pe.V)(g),alt:"en"===V?e.en_name:e.ar_name,onError:e=>{m&&e.target.src!==m&&(e.target.src=m)}}):m?(0,w.jsx)("img",{src:m,alt:"en"===V?e.en_name:e.ar_name}):null}),(0,w.jsxs)(R,{activeLanguage:V,children:[(0,w.jsx)(B,{children:"en"===V?e.en_name:e.ar_name}),e.en_price&&(0,w.jsxs)(D,{activeLanguage:V,children:[0!==d&&(0,w.jsx)(U,{children:(0,ce.T)(parseFloat(e.en_price),p)}),(0,w.jsx)("span",{children:(0,ce.T)(c,p)})]})]})]}),((null===y||void 0===y?void 0:y.cart)||$)&&(j?(0,w.jsx)(W,{activeLanguage:V,children:$?(0,b.YO)(V):"en"===V?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,w.jsx)(Y,{type:"button",onClick:L,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),L(e)},activeLanguage:V,title:"en"===V?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,w.jsx)(ge._xK,{size:12})}))]},e.id)}))}):(0,w.jsx)(z,{children:e.items.map(((e,t)=>(0,w.jsx)(we,{index:t,plate:e,activePlate:null,setactivePlate:m,showPopup:s,setSearchParams:v,searchParams:f,activeCategoryId:l,categories:x,disableDetails:!1,onAddToCart:h,wishlistIds:J,onWishlistChange:Q},e.id)))})]},e.category.id))),Le&&(0,w.jsx)("div",{ref:ne,style:{height:"40px"}}),ze&&(0,w.jsx)(I,{children:(0,w.jsxs)(_,{children:[(0,w.jsx)(F,{}),"en"===V?"Loading more...":"\u062c\u0627\u0631\u064a \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f..."]})})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(z,{activePlate:g,children:[null===a||void 0===a?void 0:a.map(((e,t)=>{if(l==e.id)return(0,w.jsxs)(w.Fragment,{children:[Ee.map(((e,t)=>(0,w.jsx)(we,{index:t,plate:e,activePlate:g,setactivePlate:m,ref:te[t],showPopup:s,setSearchParams:v,searchParams:f,activeCategoryId:l,categories:x,onAddToCart:h,wishlistIds:J,onWishlistChange:Q}))),ye&&!d&&0===Ee.length&&(0,b.$1)(e)&&(0,w.jsx)(y.nE,{lang:V})]})})),(0,w.jsx)("div",{ref:oe,style:{height:"20px"}})]}),null!==g&&!f.get("productId")&&g<Ee.length&&(0,w.jsx)(ui,{menu:null===a||void 0===a?void 0:a.find((e=>e.id===l)),activePlate:g,setactivePlate:m,plates:Ee,productPositions:G,activeCategoryId:l,categories:x,setSearchParams:v,searchParams:f})]})})}var fi=i(24192),vi=i(50795),bi=i(31088),yi=i(85327),wi=i(5677),$i=i(38495),ji=i(79111),Ci=i(58169);const ki=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  flex-direction: column;
`,Ai=r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
`,Li=r.Ay.div`
  width: 15px;
  height: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 0;
  top: 0;
  transition: transform 0.4s ease-in-out;
  transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,zi=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,Si=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,Pi=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,Ei=r.Ay.div`
  margin-top: 20px;
  font-size: 12px;
  color: ${e=>e.theme.mainColor};
  position: relative;
  width: 60px;
  display: flex;
  align-items: center;
`,_i=r.Ay.span`
position: absolute;
left: 0;

`,Ii=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Fi=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${Ii}  linear infinite ;
    position: absolute;
`;function Ti(e){let{carouselIndex:t,images:i,CloseAnimation:o,carouselSwiped:n}=e;return(0,w.jsxs)(ki,{CloseAnimation:o,children:[(0,w.jsxs)(Ai,{children:[(0,w.jsx)(Li,{carouselIndex:t,children:(0,w.jsx)(zi,{})}),i.map((e=>(0,w.jsx)(Si,{children:(0,w.jsx)(Pi,{})})))]}),!n&&(0,w.jsxs)(Ei,{children:[(0,w.jsx)(_i,{children:"Swipe"}),(0,w.jsx)(Fi,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const Ni=r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,Oi=(r.Ay.label`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  input[type="checkbox"] {
    margin-right: 8px;
    accent-color: ${e=>e.theme.mainColor}; /* Change this color to your desired checkbox color */
  }
`,r.Ay.select`
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  color: ${e=>e.theme.backgroundColor};
  background-color: ${e=>e.theme.mainColor};
  &:active{
    outline: none;
    border: 0px;

  }
  `,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,r.Ay.label`
  display: flex;
  align-items: center;
  input[type="radio"] {
    margin-right: 8px;
    accent-color:${e=>e.theme.mainColor}; /* Change this color to your desired radio button color */
  }
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ce().isEmpty(i)&&(i="rgb(0,0,0)"),i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.08)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):i}};
`),Ri=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,Bi=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Di=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(Ce().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,Ui=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Yi=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Wi(e){let{component:t,formData:i,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,o.useState)(i[t.key]||[]);return(0,w.jsxs)(Oi,{index:r,children:[(0,w.jsx)(Ni,{children:t.label}),t.values.map((e=>(0,w.jsxs)(Bi,{children:[s.some((t=>t===e.label))?(0,w.jsx)(Ui,{onClick:()=>{(e=>{let i=s.filter((t=>t!==e.label));d(i),n(t.key,i)})(e)},children:(0,w.jsx)(Dt.RXm,{size:"15px"})}):(0,w.jsx)(Di,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,w.jsx)(ge.OiG,{})}),(0,w.jsx)(Ri,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(Yi,{children:"This field is required"}):null)]});var c}const Mi=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ce().isEmpty(i)&&(i="rgb(0,0,0)"),i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.08)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):i}};
`,qi=r.Ay.div`
  padding: 7px;
  background: #f0f0f0;
  border: 1px solid #ccc;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 4px;
  background-color:transparent;
  color:${e=>e.theme.formColor};
  width: 70%;
  border: 1px solid ${e=>e.theme.formColor};

font-size: 13px;
`,Hi=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Vi=r.Ay.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  border-radius: 4px;
  overflow-y: auto;
  z-index: 1000;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: ${e=>e.isOpen?"200px":"0px"};
  transition: 0.2s all ease-in-out;
  background-color:${e=>e.theme.mainColor};
  color:${e=>e.theme.popupbuttonText};
  width: 70%;

`,Xi=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Ki=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Ji=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Zi=r.Ay.div`
  display: flex;
  justify-content: center;
  width: 90%;
  align-items: center;
  border-radius:30px;
  border: 1px solid ${e=>e.theme.mainColor};
  background-color: ${e=>e.selected?e.theme.mainColor:"transparent"};
  font-size: 12px;
  color: ${e=>e.selected?e.theme.popupbackgroundColor:e.theme.formColor};
  height: 40px;
  text-align: center;
  padding: 3px;
  margin-top: 10px;
`,Qi=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  margin-top: 20px;
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Gi(e){var t;let{component:i,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;const[c,p]=(0,o.useState)(!1),[u,x]=(0,o.useState)((null===(t=n[i.key])||void 0===t?void 0:t.value)||""),h=(0,o.useRef)(null),g=e=>{x(e.label),p(!1),r(i.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,o.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,w.jsxs)(Mi,{ref:h,index:l,children:[(0,w.jsx)(Ni,{children:i.label}),i.data.values.length>8?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(qi,{onClick:()=>p((e=>!e)),children:[u||a,(0,w.jsx)(Hi,{className:c?"up":"",children:"\u25bc"})]}),(0,w.jsx)(Vi,{isOpen:c,children:i.data.values.map(((e,t)=>(0,w.jsx)(Xi,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ki,{children:i.data.values.map(((e,t)=>(0,w.jsx)(Ji,{children:(0,w.jsx)(Zi,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,w.jsx)(Qi,{children:"This field is required"}):null)]});var f}const eo=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ce().isEmpty(i)&&(i="rgb(0,0,0)"),i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.08)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):i}};
`,to=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,io=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,oo=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,no=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,ro=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function ao(e){let{component:t,formData:i,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,o.useState)(i[t.key]||"");return(0,w.jsxs)(eo,{index:r,children:[(0,w.jsx)(Ni,{children:t.label}),t.values.map((e=>(0,w.jsxs)(io,{children:[(0,w.jsx)(oo,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,w.jsx)(no,{selected:s.label==e.label})}),(0,w.jsx)(to,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(ro,{children:"This field is required"}):null)]});var c}function lo(e){let{formSchema:t,onPriceChange:i,basePrice:n,formData:r,setFormData:a,formErrors:l}=e;(0,o.useEffect)((()=>{d(r)}),[r]);const s=(e,t)=>{a((i=>({...i,[e]:t})))},d=e=>{let o=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const i=t.values.find((t=>t.label===e)),o=!isNaN(Number(i.value));i&&i.value&&o&&(i.value.startsWith("+")?r+=parseFloat(i.value.slice(1)):i.value.startsWith("-")&&(r-=parseFloat(i.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const i=t.data.values.find((i=>{var o;return i.value===(null===(o=e[t.key])||void 0===o?void 0:o.value)})),n=!isNaN(Number(i.value));i&&n&&(i.value.startsWith("+")?r+=parseFloat(i.value.slice(1)):i.value.startsWith("-")?r-=parseFloat(i.value.slice(1)):o=parseFloat(i.value))}else if("radio"===t.type&&t.values){const i=t.values.find((i=>{var o;return i.value===(null===(o=e[t.key])||void 0===o?void 0:o.value)})),n=!isNaN(Number(i.value));i&&n&&(i.value.startsWith("+")?r+=parseFloat(i.value.slice(1)):i.value.startsWith("-")?r-=parseFloat(i.value.slice(1)):o=parseFloat(i.value))}}));const a=o+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);i(l)};return(0,w.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,w.jsx)(Wi,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,w.jsx)(Gi,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,w.jsx)(ao,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}function so(e){var t,i,n,r;let{productId:s,setSearchParams:d,searchParams:c}=e;const{restaurantName:p}=(0,$.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:p,h=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let g=null;const{response:m,isLoading:f}=(0,de.VL)({productId:s,onSuccess:()=>{}}),{response:y}=(0,di.$)({productId:s});var C;((0,o.useEffect)((()=>{var e,t;null!==m&&void 0!==m&&m.en_price&&!f&&(Z(parseFloat(m.en_price)),G(parseFloat(null===m||void 0===m?void 0:m.en_price)),0===parseFloat(null===m||void 0===m||null===(e=m.category)||void 0===e?void 0:e.discount)?oe(parseFloat(null===m||void 0===m?void 0:m.discount)||0):oe(parseFloat(null===m||void 0===m||null===(t=m.category)||void 0===t?void 0:t.discount)||0))}),[f]),Ce().isEmpty(null===m||void 0===m?void 0:m.form_json))||(g=Ce().isEmpty(JSON.parse(null===m||void 0===m?void 0:m.form_json))?null===m||void 0===m||null===(C=m.category)||void 0===C?void 0:C.form_json:null===m||void 0===m?void 0:m.form_json);const[k,A]=(0,o.useState)({});(0,o.useEffect)((()=>{if(!Ce().isEmpty(g)){var e;const t=JSON.parse(g);if(A(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===m||void 0===m?void 0:m.en_price)||0,i=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));z((()=>({...(0,si.KE)(),sizeId:i?i.id:t.sizes[0].id})))}}}),[g]);const[L,z]=(0,o.useState)({}),[S,P]=(0,o.useState)({}),E=Boolean(null===m||void 0===m?void 0:m.out_of_stock)||1===Number(null===m||void 0===m?void 0:m.out_of_stock),_=(0,b.Ah)(m,null===h||void 0===h?void 0:h.categories),[I,F]=(0,o.useState)(!1),[T,N]=(0,o.useState)(1),[O,R]=(0,o.useState)({x:0,y:0}),[B,D]=(0,o.useState)(!1),U=(0,o.useRef)(null),Y=(0,o.useRef)(null),W=e=>{e.stopPropagation(),N(1),R({x:0,y:0}),F(!0)},M=()=>{F(!1)},q=(0,j.wA)(),[H,V]=(0,o.useState)(1),[X,K]=(0,o.useState)(!1),[J,Z]=(0,o.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[Q,G]=(0,o.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[ee,te]=(0,o.useState)(""),[ie,oe]=(0,o.useState)(0),ne=e=>{G(parseFloat(e)||0)},[re,ae]=(0,o.useState)(!0),[le,se]=(0,o.useState)(0),xe=(0,o.useRef)(!1);(0,o.useEffect)((()=>(document.body.style.overflow=re?"hidden":"auto",()=>{document.body.style.overflow="auto"})),[re]);const he=e=>{if(e&&(e.preventDefault(),e.stopPropagation()),xe.current)return;xe.current=!0,document.body.style.overflow="auto";const t=new URLSearchParams(c);t.delete("productId"),window.history.replaceState({},"",`${window.location.pathname}${t.toString()?`?${t.toString()}`:""}`),d(t),ae(!1),se(0)},[ge,me]=(0,o.useState)(!1),fe=()=>{K(!0),se(le+1)},be=()=>{K(!0),se(le-1)},ye=(0,o.useRef)(null),we=(0,o.useRef)(null),[$e,je]=(0,o.useState)(null);(0,o.useEffect)((()=>{const e=()=>{he()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const ke=2===(null===k||void 0===k?void 0:k.version)&&Array.isArray(null===k||void 0===k?void 0:k.sizes);const Ae=null!==h&&void 0!==h&&h.logoURL?`https://storage.googleapis.com/menugic-images/${h.logoURL}`:null;let Le=[...null!==(t=null===m||void 0===m?void 0:m.images)&&void 0!==t?t:[]];0===Le.length&&Ae&&(Le=[{id:"fallback-logo",url:h.logoURL,isFallback:!0}]);const ze=Le.findIndex((e=>e.id===(null===m||void 0===m?void 0:m.new_cover_id)));if(ze>0){const[e]=Le.splice(ze,1);Le.unshift(e)}const[Se,Pe]=(0,o.useState)({}),Ee=e=>{Pe((t=>({...t,[e]:!0})))},_e="en"===(null===h||void 0===h?void 0:h.activeLanguage)?null===m||void 0===m?void 0:m.en_description:null===m||void 0===m?void 0:m.ar_description,Ie=(0,ve.Q)(null===h||void 0===h?void 0:h.currency),Fe=(null===h||void 0===h?void 0:h.product_details_carousel_style)||"normal";return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ci.zs,{CloseAnimation:re,onClick:he}),(0,w.jsxs)(Ci.Zh,{CloseAnimation:re,children:[(0,w.jsxs)(Ci.Tn,{CloseAnimation:re,children:[(0,w.jsx)(Ci.k8,{onClick:he,CloseAnimation:re,children:(0,w.jsx)(Ci.Z3,{})}),(0,w.jsx)(Ci.N0,{activeLanguage:null===h||void 0===h?void 0:h.activeLanguage,children:f?"\u2014":"en"===(null===h||void 0===h?void 0:h.activeLanguage)?null===m||void 0===m||null===(i=m.category)||void 0===i?void 0:i.en_category:null===m||void 0===m||null===(n=m.category)||void 0===n?void 0:n.ar_category}),(0,w.jsx)(Ci.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),me(!0),setTimeout((()=>{me(!1)}),4e3)},CloseAnimation:re,style:{visibility:f?"hidden":"visible"},children:ge?(0,w.jsx)(Dt.RXm,{}):(0,w.jsx)(a.zU_,{})})]}),f?(0,w.jsxs)(Ci.uL,{children:[(0,w.jsx)(Ci.fk,{width:"100%",height:"40vh",radius:"16px",style:{maxWidth:"400px",marginBottom:"20px"}}),(0,w.jsx)(Ci.fk,{width:"85%",height:"28px",style:{marginBottom:"12px"}}),(0,w.jsx)(Ci.fk,{width:"45%",height:"22px",style:{marginBottom:"8px"}}),(0,w.jsx)(Ci.fk,{width:"70%",height:"14px",style:{marginBottom:"6px"}}),(0,w.jsx)(Ci.fk,{width:"60%",height:"14px"})]}):(0,w.jsxs)(o.Fragment,{children:[(0,w.jsx)(Ci.I,{squareDimension:null===m||void 0===m?void 0:m.square_dimension,CloseAnimation:re,children:1===Le.length?(0,w.jsx)(Ci.FN,{ref:ye,carouselIndex:0,children:(0,w.jsx)(Ci.A7,{children:(0,w.jsxs)(Ci.xW,{children:[!Se[0]&&(0,w.jsx)(Ci.rL,{children:(0,w.jsx)(Ci.aH,{})}),(0,w.jsx)(Ci._V,{src:null!==(r=Le[0])&&void 0!==r&&r.url?(0,pe.V)(Le[0].url):Ae||"",onLoad:()=>Ee(0),onError:e=>{Ae&&e.target.src!==Ae&&(e.target.src=Ae)},CloseAnimation:re,Loaded:Se[0],alt:"Image 0"}),(0,w.jsx)(Ci.IP,{onClick:W,children:(0,w.jsx)(v.gff,{})})]})})}):"normal"===Fe?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ci.mK,{CloseAnimation:re,onClick:()=>{K(!0),0!==le&&be()}}),(0,w.jsx)(Ci.eo,{CloseAnimation:re,onClick:()=>{K(!0),Le.length>le+1&&fe()}}),(0,w.jsx)(Ci.FN,{carouselIndex:le,ref:ye,onTouchStart:e=>{je(e.touches[0].clientX)},onTouchMove:e=>{if($e){const o=e.touches[0].clientX-$e;if(o>5)0!==le&&be();else if(o<-5){var t,i;(null!==(t=null===m||void 0===m||null===(i=m.images)||void 0===i?void 0:i.length)&&void 0!==t?t:0)>le+1&&fe()}je(null)}},children:Le.map(((e,t)=>(0,w.jsx)(Ci.A7,{children:(0,w.jsxs)(Ci.xW,{children:[!Se[t]&&(0,w.jsx)(Ci.rL,{children:(0,w.jsx)(Ci.aH,{})}),(0,w.jsx)(Ci._V,{src:Se[t]||t===le?null!==e&&void 0!==e&&e.url?(0,pe.V)(e.url):Ae||"":"",onLoad:()=>Ee(t),onError:e=>{Ae&&e.target.src!==Ae&&(e.target.src=Ae)},CloseAnimation:re,Loaded:Se[t],alt:`Image ${t}`}),t===le&&(0,w.jsx)(Ci.IP,{onClick:W,children:(0,w.jsx)(v.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Fe?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ci.mK,{CloseAnimation:re,onClick:()=>{var e;K(!0),null===(e=we.current)||void 0===e||e.slidePrev()}}),(0,w.jsx)(Ci.AL,{$closeAnimation:re,children:(0,w.jsx)(yt.RC,{onSwiper:e=>{we.current=e},onSlideChange:e=>{se(e.realIndex),K(!0)},modules:[wt.ZD],effect:"cards",grabCursor:!0,className:"product-details-swiper",initialSlide:0,children:Le.map(((e,t)=>(0,w.jsx)(yt.qr,{children:(0,w.jsxs)(Ci.xW,{children:[!Se[t]&&(0,w.jsx)(Ci.rL,{children:(0,w.jsx)(Ci.aH,{})}),(0,w.jsx)(Ci._V,{$cardSlide:!0,src:Se[t]||t===le?null!==e&&void 0!==e&&e.url?(0,pe.V)(e.url):Ae||"":"",onLoad:()=>Ee(t),onError:e=>{Ae&&e.target.src!==Ae&&(e.target.src=Ae)},CloseAnimation:re,Loaded:Se[t],alt:`Image ${t}`}),t===le&&(0,w.jsx)(Ci.IP,{onClick:W,children:(0,w.jsx)(v.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)}),(0,w.jsx)(Ci.eo,{CloseAnimation:re,onClick:()=>{var e;K(!0),null===(e=we.current)||void 0===e||e.slideNext()}})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ci.AL,{$closeAnimation:re,$paginationFraction:!0,children:(0,w.jsx)(yt.RC,{onSwiper:e=>{we.current=e},onSlideChange:e=>{se(e.realIndex),K(!0)},modules:[wt.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:Le.map(((e,t)=>(0,w.jsx)(yt.qr,{children:(0,w.jsxs)(Ci.xW,{children:[!Se[t]&&(0,w.jsx)(Ci.rL,{children:(0,w.jsx)(Ci.aH,{})}),(0,w.jsx)(Ci._V,{$cardSlide:!0,src:Se[t]||t===le?null!==e&&void 0!==e&&e.url?(0,pe.V)(e.url):Ae||"":"",onLoad:()=>Ee(t),onError:e=>{Ae&&e.target.src!==Ae&&(e.target.src=Ae)},CloseAnimation:re,Loaded:Se[t],alt:`Image ${t}`}),t===le&&(0,w.jsx)(Ci.IP,{onClick:W,children:(0,w.jsx)(v.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)})})}),1!==Le.length&&(0,w.jsx)(Ti,{images:Le,carouselIndex:le,CloseAnimation:re,carouselSwiped:X}),(0,w.jsx)(Ci.$D,{children:(0,w.jsx)(Ci.qm,{children:(0,w.jsxs)(Ci.iF,{CloseAnimation:re,activeLanguage:h.activeLanguage,children:[(0,w.jsxs)(Ci.GH,{activeLanguage:h.activeLanguage,children:[(0,w.jsx)(Ci.Pz,{activeLanguage:h.activeLanguage,children:"en"==h.activeLanguage?null===m||void 0===m?void 0:m.en_name:null===m||void 0===m?void 0:m.ar_name}),!Ce().isEmpty(null===m||void 0===m?void 0:m.en_price)&&(0,w.jsxs)(Ci.tK,{children:[(0,w.jsx)(Ci.$y,{activeLanguage:h.activeLanguage,discounted:0!=ie,children:(0,ce.T)(Q,Ie)}),0!=ie&&(0,w.jsx)(Ci.FL,{activeLanguage:h.activeLanguage,children:(0,ce.T)(Q*(1-parseFloat(ie)/100),Ie)})]})]}),(0,w.jsx)(Ci.gR,{activeLanguage:h.activeLanguage,dangerouslySetInnerHTML:(0,ci.b5)(_e)}),E&&!_&&(0,w.jsx)(Ci.wh,{children:"en"===h.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,w.jsx)(li.A,{macros:null===m||void 0===m?void 0:m.macros,activeLanguage:null===h||void 0===h?void 0:h.activeLanguage}),ke&&(0,w.jsx)(ai.A,{options:k,formData:L,setFormData:z,formErrors:S,activeLanguage:h.activeLanguage,basePrice:null===m||void 0===m?void 0:m.en_price,onPriceChange:ne}),!ke&&(null===k||void 0===k?void 0:k.components)&&(0,w.jsx)(lo,{formSchema:k,onPriceChange:ne,formData:L,setFormData:z,basePrice:null===m||void 0===m?void 0:m.en_price,formErrors:S}),(0,w.jsxs)(Ci.Uy,{activeLanguage:h.activeLanguage,children:[(0,w.jsx)(Ci.LO,{children:"en"==h.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,w.jsx)(Ci.bQ,{activeLanguage:h.activeLanguage,onChange:e=>te(e.target.value),placeholder:"en"==h.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),_?(0,w.jsx)(Ci.eM,{CloseAnimation:re,children:(0,w.jsx)(Ci.pj,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed"},children:(0,b.YO)(null===h||void 0===h?void 0:h.activeLanguage)})}):!E&&(0,w.jsxs)(Ci.eM,{CloseAnimation:re,children:[(0,w.jsxs)(Ci.nk,{CloseAnimation:re,children:[(0,w.jsx)(Ci.FW,{onClick:()=>{V(H+1)},children:"+"}),(0,w.jsx)(Ci.Q1,{children:H}),(0,w.jsx)(Ci.Hs,{onClick:()=>{H>1&&V(H-1)},children:"-"})]}),(0,w.jsxs)(Ci.pj,{onClick:()=>{if(ke){var e;const t={};if((null===(e=k.sizes)||void 0===e?void 0:e.length)>0&&(null===L||void 0===L||!L.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void P(t)}else if("{}"!==JSON.stringify(k)){const e=function(e,t){const i={},o=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return o.forEach((e=>{var o;e in t&&0!==(null===(o=t[e])||void 0===o?void 0:o.length)&&"{}"!==JSON.stringify(t[e])||(i[e]="This field is required.")})),i}(k,L);if(Object.keys(e).length>0)return void P(e)}let t=Q*(1-parseFloat(ie)/100);setTimeout((()=>{c.delete("productId"),d(c),document.body.style.overflow="auto"}),800),q((0,ue.bE)(x,m,H,L,t,ee)),ae(!1),V(1)},children:["en"==h.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,w.jsx)(Ci.zr,{children:(0,ce.T)(H*(Q*(1-parseFloat(ie)/100)),Ie)})]})]})]})]}),I&&(0,w.jsxs)(Ci.kA,{onClick:M,onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,i=e.touches[0].clientY-e.touches[1].clientY;Y.current=Math.hypot(t,i)}else 1===e.touches.length&&(D(!0),U.current={x:e.touches[0].clientX,y:e.touches[0].clientY})},onTouchMove:e=>{if(2===e.touches.length&&Y.current){const t=e.touches[0].clientX-e.touches[1].clientX,i=e.touches[0].clientY-e.touches[1].clientY,o=Math.hypot(t,i),n=o/Y.current;N((e=>Math.min(Math.max(e*n,1),5))),Y.current=o}else if(1===e.touches.length&&B&&T>1){const t=e.touches[0],i=t.clientX-U.current.x,o=t.clientY-U.current.y;R((e=>({x:e.x+i/T,y:e.y+o/T}))),U.current={x:t.clientX,y:t.clientY}}},onTouchEnd:()=>{D(!1),Y.current=null,U.current=null},children:[(0,w.jsx)(Ci.uF,{onClick:M,children:(0,w.jsx)(l.$8F,{})}),(0,w.jsx)(Ci.T0,{src:(()=>{const e=Le[le];return e&&null!==e&&void 0!==e&&e.url?(0,pe.V)(e.url):Ae||""})(),alt:"Zoomed",$scale:T,$translateX:O.x,$translateY:O.y,$dragging:B,onClick:e=>e.stopPropagation(),onDoubleClick:()=>{T>1?(N(1),R({x:0,y:0})):N(2.5)}})]})]})}var co=i(88564);const po=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,uo=r.Ay.div`
  position: fixed;
  top: ${e=>e.showInstallPopup?"20px":"-100%"};
  left: 50%;
  transform: translateX(-50%);
  background: ${e=>e.theme.popupbackgroundColor};
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 2000;
  animation: ${po} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,xo=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,ho=r.Ay.div`
  display: flex;
  gap: 10px;
`,go=r.Ay.button`
  background:${e=>e.theme.mainColor};;
  color: ${e=>e.theme.popupbackgroundColor};
  padding: 10px 15px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 5px;
  &:focus{
    outline: none;
  }
`,mo=r.Ay.button`
  background:${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbackgroundColor};
  padding: 10px 15px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 5px;
  &:focus{
    outline: none;
  }

`,fo=e=>{let{onInstall:t,onDismiss:i,restaurantName:o,showInstallPopup:n}=e;return(0,w.jsxs)(uo,{showInstallPopup:n,children:[(0,w.jsxs)(xo,{children:["Access ",(0,w.jsx)("b",{children:o})," anytime with one tap ",(0,w.jsx)("b",{children:"Install The App!"})]}),(0,w.jsxs)(ho,{children:[(0,w.jsx)(go,{onClick:t,children:"Install"}),(0,w.jsx)(mo,{onClick:i,children:"Dismiss"})]})]})},vo=r.Ay.div`
  width: 100%;
  padding: 12px 4%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  background-color: ${e=>e.theme.backgroundColor};
  
  @media (min-width: 768px) {
    padding: 16px 5%;
  }
`,bo=r.Ay.div`
  display: grid;
  grid-template-columns: ${e=>e.showOnePerLine?"1fr":"repeat(3, 1fr)"};
  gap: 8px;
  width: 100%;
  
  @media (min-width: 480px) {
    gap: 10px;
  }
  
  @media (min-width: 768px) {
    gap: 12px;
  }
  
  @media (min-width: 1024px) {
    gap: 14px;
  }
`,yo=r.Ay.div`
  display: flex;
  flex-direction: ${e=>e.showOnePerLine?"row":"column"};
  align-items: ${e=>(e.showOnePerLine,"center")};
  justify-content: ${e=>e.showOnePerLine?"flex-start":"center"};
  padding: ${e=>e.showOnePerLine?"12px 16px":"12px 10px"};
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  min-height: ${e=>e.showOnePerLine?"auto":"85px"};
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.04);
  gap: ${e=>e.showOnePerLine?"20px":"0"};
  direction: ${e=>e.showOnePerLine&&"ar"===e.activeLanguage?"rtl":"ltr"};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, ${e=>e.theme.mainColor||"#007bff"}15 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.35s ease;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    border-color: ${e=>e.theme.mainColor||"#007bff"}30;
    
    &::before {
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(-4px) scale(1.01);
    transition: all 0.15s ease;
  }
  
  @media (min-width: 768px) {
    padding: ${e=>e.showOnePerLine?"14px 20px":"16px 14px"};
    min-height: ${e=>e.showOnePerLine?"auto":"100px"};
    gap: ${e=>e.showOnePerLine?"16px":"0"};
  }
`,wo=r.Ay.div`
  width: ${e=>e.showOnePerLine?"60px":"65px"};
  height: ${e=>e.showOnePerLine?"60px":"65px"};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${e=>e.theme.categoryActive};
  margin-bottom: ${e=>e.showOnePerLine?"0":"10px"};
  margin-right: ${e=>(e.showOnePerLine&&e.activeLanguage,"0")};
  margin-left: ${e=>(e.showOnePerLine&&e.activeLanguage,"0")};
  flex-shrink: 0;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  position: relative;
  z-index: 1;
  order: ${e=>e.showOnePerLine&&"ar"===e.activeLanguage?"2":"1"};
  
  ${yo}:hover & {
    background: ${e=>e.theme.categoryActiveIcon||e.theme.mainColor||"#007bff"};
    transform: scale(1.1);
    box-shadow: 0 4px 16px ${e=>e.theme.mainColor||"#007bff"}40;
  }
  
  @media (min-width: 768px) {
    width: ${e=>e.showOnePerLine?"70px":"75px"};
    height: ${e=>e.showOnePerLine?"70px":"75px"};
    margin-bottom: ${e=>e.showOnePerLine?"0":"12px"};
  }
`,$o=r.Ay.img`
  width: 42px;
  height: 42px;
  object-fit: contain;
  transition: transform 0.35s ease;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  color: ${e=>e.theme.categoryActiveIcon||"#333333"};
  ${yo}:hover & {
    transform: scale(1.1);
  }
  
  @media (min-width: 768px) {
    width: 46px;
    height: 46px;
  }
`,jo=r.Ay.div`
  font-size: ${e=>e.showOnePerLine?"14px":"13px"};
  font-weight: 600;
  color: ${e=>e.theme.categoryActiveText||"#333333"};
  text-align: ${e=>e.showOnePerLine?"ar"===e.activeLanguage?"right":"left":"center"};
  word-wrap: break-word;
  white-space: normal;
  line-height: 1.3;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: 0.1px;
  position: relative;
  z-index: 1;
  transition: color 0.3s ease;
  flex: 1;
  display: flex;
  align-items: center;
  order: ${e=>e.showOnePerLine&&"ar"===e.activeLanguage?"1":"2"};
  
  ${yo}:hover & {
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
  
  @media (min-width: 768px) {
    font-size: ${e=>e.showOnePerLine?"16px":"14px"};
    line-height: 1.4;
  }
`,Co=e=>{let{category:t,logoURL:i,activeLanguage:n,showOnePerLine:r,onCategoryClick:a}=e;const[l,s]=(0,o.useState)(!1),d=t.image_url?(0,pe.V)(t.image_url):null;return(0,w.jsxs)(yo,{onClick:()=>a(t.id),showOnePerLine:r,activeLanguage:n,children:[(0,w.jsx)(wo,{showOnePerLine:r,activeLanguage:n,children:(0,w.jsx)($o,{src:l||!d?i:d,alt:"en"===n?t.en_category:t.ar_category,onError:()=>s(!0)})}),(0,w.jsxs)(jo,{activeLanguage:n,showOnePerLine:r,children:["en"===n?t.en_category:t.ar_category,(0,b.$1)(t)&&(0,w.jsx)(y.MV,{lang:n,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})]})};function ko(e){let{categories:t,onCategoryClick:i}=e;const{restaurantName:o}=(0,$.g)(),n=window.location.hostname.split(".")[0],r="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:o,a=(0,j.d4)((e=>{var t,i;return null===(t=e.restaurant)||void 0===t||null===(i=t[r])||void 0===i?void 0:i.activeLanguage})),l=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[r]})),s=((null===t||void 0===t?void 0:t.length)||0)<9,d=null!==l&&void 0!==l&&l.logoURL?`https://storage.googleapis.com/menugic-images/${l.logoURL}`:null;return(0,w.jsx)(vo,{children:(0,w.jsx)(bo,{showOnePerLine:s,children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map((e=>(0,w.jsx)(Co,{category:e,logoURL:d,activeLanguage:a,showOnePerLine:s,onCategoryClick:i},e.id)))})})}const Ao=r.Ay.div`
  width: 100%;
  background-color: ${e=>e.theme.backgroundColor||e.theme.backgroundcolor||"#F6F5F5"};
  position: relative;
  z-index: 100;
  margin-bottom: 0;
`,Lo=(r.Ay.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  position: relative;
  padding: 12px 5%;
  min-height: 50px;
  
  @media (min-width: 768px) {
    padding: 14px 5%;
    min-height: 60px;
  }
`,r.Ay.div`
  position: absolute;
  left: 5%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  
  @media (min-width: 768px) {
    left: 5%;
  }
`,r.Ay.img`
  max-width: 200px;
  max-height: 60px;
  object-fit: contain;
  
  @media (min-width: 768px) {
    max-width: 250px;
    max-height: 70px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1;
  flex-shrink: 0;
  
  @media (min-width: 768px) {
    gap: 16px;
  }
`),zo=(r.Ay.div`
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  font-size: 27px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`,r.Ay.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: none;
  box-shadow: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${e=>e.theme.mainColor||"#333333"};
  font-size: 18px;
  
  &:hover {
    transform: scale(1.1);
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
  
  &:active {
    transform: scale(1);
  }
  
  @media (min-width: 768px) {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 0;
  min-height: 44px;
  
  @media (min-width: 768px) {
    padding: 14px 0;
  }
`),So=r.Ay.div`
  width: 100%;
  padding: 0 5% 14px 5%;
  
  @media (min-width: 768px) {
    padding: 0 5% 16px 5%;
  }
`,Po=r.Ay.div`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  height: 48px;
  display: flex;
  align-items: center;
  gap: 10px;
  
  @media (min-width: 768px) {
    height: 52px;
    gap: 12px;
  }
`,Eo=r.Ay.div`
  flex: 1;
  display: flex;
  align-items: center;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  background: ${e=>e.theme.searchbackground||e.theme.backgroundColor||"#ffffff"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  &:focus-within {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    transform: translateY(-1px);
  }
`,_o=r.Ay.div`
  position: absolute;
  left: ${e=>"en"===e.activeLanguage?"16px":"auto"};
  right: ${e=>"en"===e.activeLanguage?"auto":"16px"};
  font-size: 20px;
  color: ${e=>e.theme.searchTextColor||"#999999"};
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`,Io=r.Ay.input`
  width: 100%;
  height: 100%;
  background-color: ${e=>e.theme.searchbackground||e.theme.backgroundColor||"#ffffff"};
  border: 1px solid rgba(0, 0, 0, 0.08);
  outline: none;
  padding-left: ${e=>"en"===e.activeLanguage?"48px":"16px"};
  padding-right: ${e=>"en"===e.activeLanguage?"16px":"48px"};
  color: ${e=>e.theme.searchTextColor||e.theme.textColor||"#333333"};
  font-size: 15px;
  transition: all 0.3s ease;

  &::placeholder {
    color: ${e=>e.theme.searchTextColor||"#999999"};
    opacity: 0.6;
  }

  &:focus {
    border-color: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}40`};
  }

  @media (min-width: 768px) {
    font-size: 16px;
  }
`,Fo=r.Ay.button`
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}20`};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  border-radius: 10px;
  cursor: pointer;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  min-width: 44px;
  min-height: 44px;
  flex-shrink: 0;
  
  &:hover {
    background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
    border-color: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}50`};
    transform: translateX(-1px);
    box-shadow: 0 2px 6px ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}25`};
  }
  
  &:active {
    transform: translateX(0) scale(0.98);
    transition: all 0.1s ease;
  }
  
  @media (min-width: 768px) {
    padding: 11px;
    border-radius: 11px;
  }
`,To=r.Ay.div`
  font-size: 20px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  
  @media (min-width: 768px) {
    font-size: 22px;
  }
`,No=r.Ay.h2`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||e.theme.textcolor||"#1a1a1a"};
  margin: 0;
  flex: 1;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.2px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 4px;
  
  @media (min-width: 768px) {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.3px;
    padding: 0 6px;
  }
`,Oo=r.Ay.button`
  height: 100%;
  min-width: 64px;
  font-size: 14px;
  padding: 0 16px;
  border-radius: 12px;
  font-weight: 500;
  gap: 6px;
  flex-direction: row;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.theme.searchbackground||e.theme.backgroundColor||"#ffffff"};
  color: ${e=>e.theme.searchTextColor||e.theme.textColor||"#333333"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.08);
  outline: none;
  -webkit-tap-highlight-color: transparent;
  flex-shrink: 0;
  
  &:hover {
    background-color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"}15;
    color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  &:active {
    transform: translateY(0);
    transition: all 0.15s ease;
  }

  @media (min-width: 768px) {
    min-width: 72px;
    padding: 0 18px;
    font-size: 15px;
  }
`,Ro=r.Ay.div`
  color: inherit;
  font-size: 18px;
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${Oo}:hover & {
    transform: scale(1.1);
  }

  @media (min-width: 768px) {
    font-size: 20px;
  }
`;function Bo(e){let{categoryId:t,categories:i,onBack:o,searchText:n,setSearchText:r,setshowSidebar:a,showSidebar:s,popupHandler:d}=e;const{restaurantName:c}=(0,$.g)(),u=((0,j.wA)(),window.location.hostname.split(".")[0]),x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:c,h=((0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]})),(0,j.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[x])||void 0===i?void 0:i.activeLanguage)||"en"}))),g=null===i||void 0===i?void 0:i.find((e=>e.id==t||e.id===t)),m=g?"en"===h?g.en_category:g.ar_category:"Category";return(0,w.jsxs)(Ao,{children:[(0,w.jsxs)(zo,{children:[(0,w.jsx)(Fo,{onClick:o,"aria-label":"Back to categories",children:(0,w.jsx)(To,{as:l.NEn})}),(0,w.jsxs)(No,{activeLanguage:h,children:[m,(0,b.$1)(g)&&(0,w.jsx)(y.MV,{lang:h,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]}),(0,w.jsx)(Lo,{})]}),(0,w.jsx)(So,{children:(0,w.jsxs)(Po,{children:[(0,w.jsxs)(Eo,{children:[(0,w.jsx)(_o,{activeLanguage:h,children:(0,w.jsx)(p.Xj1,{})}),(0,w.jsx)(Io,{type:"text",activeLanguage:h,dir:"en"===h?"ltr":"rtl",placeholder:"en"===h?"Search Products":"\u0627\u0644\u0628\u062d\u062b \u0639\u0646 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a",onChange:e=>{r(e.target.value)},value:n||""})]}),(0,w.jsxs)(Oo,{onClick:()=>{window.history.pushState({},""),d("share")},activeLanguage:h,children:["en"===h&&(0,w.jsx)(Ro,{children:(0,w.jsx)(l.LZ_,{})}),"en"===h?"Share":"\u0646\u0634\u0631","en"!==h&&(0,w.jsx)(Ro,{children:(0,w.jsx)(l.LZ_,{})})]})]})})]})}const Do=r.i7`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Uo=r.Ay.div`
  width: 100%;
  min-height: 100vh;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  animation: ${Do} 0.5s ease-in;
  position: relative;
  display: flex;
  flex-direction: column;
`,Yo=(r.Ay.section`
  width: 100%;
  padding: 48px 48px 0px 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  
  @media (min-width: 768px) {
    padding: 64px 5%;
  }
`,r.Ay.img`
  max-width: 430px;
  max-height: 320px;
  object-fit: contain;
  margin-bottom: 24px;
  
  @media (min-width: 768px) {
    max-width: 520px;
    max-height: 390px;
    margin-bottom: 32px;
  }
`,r.Ay.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 16px 0px;
  margin-bottom: 24px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  position: relative;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.homepageCategoriesBackgroundColor)||"transparent"}};
  
  /* Hide scrollbar */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
  
  /* Scrollable indicator gradient - right side for LTR, left side for RTL */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    ${e=>"ar"===e.activeLanguage?"left: 0;":"right: 0;"}
    width: 60px;
    
    pointer-events: none;
    z-index: 1;
    opacity: ${e=>e.showScrollIndicator?.6:0};
    transition: opacity 0.3s ease;
  }
  
  /* Show indicator when content is scrollable and hovering */
  &:hover::after {
    opacity: ${e=>e.showScrollIndicator?.9:0};
  }
  
  @media (min-width: 768px) {
    padding: 24px 0px;
    margin-bottom: 32px;
    
    &::after {
      width: 70px;
    }
  }
`),Wo=r.Ay.div`
  position: absolute;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  top: 95%;
  transform: translateY(-50%);
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666"}};
  opacity: 0.7;
  white-space: nowrap;
  pointer-events: none;
  z-index: 2;
  animation: fadeInOut 2s ease-in-out infinite;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @keyframes fadeInOut {
    0%, 100% {
      opacity: 0.7;
    }
    50% {
      opacity: 0.4;
    }
  }
  
  @media (min-width: 768px) {
    ${e=>"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
    font-size: 13px;
  }
`,Mo=r.Ay.div`
  display: flex;
  gap: 0px;
  padding: 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  align-items: flex-start;
  width: max-content;
  
  @media (min-width: 768px) {
    gap: 15px;
  }
`,qo=(r.Ay.button`
  position: relative;
  width: 100%;
  max-width: 320px;
  height: 56px;
  font-size: 16px;
  font-weight: 600;
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 14px;
  padding: 0;
  cursor: ${e=>e.swipeProgress>=.6?"pointer":"default"};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 4px 16px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}40`:"rgba(0, 123, 255, 0.4)"}};
  margin: 32px auto;
  overflow: hidden;
  user-select: none;
  display: block;
  
  &:hover {
    ${e=>e.swipeProgress>=.6?`\n      background: ${e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#0056b3"};\n      transform: translateY(-2px);\n      box-shadow: 0 6px 20px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}50`:"rgba(0, 123, 255, 0.5)"}};\n    `:""}
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    max-width: 380px;
    height: 64px;
    font-size: 18px;
    margin: 32px auto;
  }
`,r.Ay.span`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: ${e=>"ar"===e.activeLanguage?"translate(calc(-50% - 30px), -50%)":"translate(-50%, -50%)"};
  transition: opacity 0.3s ease;
  opacity: ${e=>1-e.swipeProgress};
  white-space: nowrap;
  z-index: 2;
  margin: 0px 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  
  @media (min-width: 768px) {
    transform: ${e=>"ar"===e.activeLanguage?"translate(calc(-50% - 35px), -50%)":"translate(-50%, -50%)"};
  }
`,r.Ay.div`
  position: absolute;
  ${e=>{const t=16+240*e.swipeProgress;return"ar"===e.activeLanguage?`right: ${t}px;`:`left: ${t}px;`}}
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #ffffff;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 3;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  
  &:hover {
    background: rgba(255, 255, 255, 0.35);
    transform: translateY(-50%) scale(1.1);
  }
  
  @media (min-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 22px;
    ${e=>{const t=20+324*e.swipeProgress;return"ar"===e.activeLanguage?`right: ${t}px;`:`left: ${t}px;`}}
  }
`,r.Ay.div`
  position: fixed;
  top: 20px;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  z-index: 1000;
  
  @media (min-width: 768px) {
    top: 30px;
    ${e=>"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
  }
`,r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
  border-radius: 10px;
  width: 60px;
  height: 25px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`,r.Ay.div`
  width: 100%;
  background-color: ${e=>e.theme.languagebackground||"#f0f0f0"};
  opacity: 0.6;
  position: absolute;
  height: 100%;
  z-index: 1;
  border-radius: 10px;
`,r.Ay.div`
  position: absolute;
  background-color: ${e=>e.theme.languagebackground||"#f0f0f0"};
  left: ${e=>"en"===e.activeLanguage?"0px":"32px"};
  transition: all ease-in-out 0.2s;
  height: 100%;
  width: 50%;
  z-index: 2;
  border-radius: 10px;
`,r.Ay.div`
  z-index: 3;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  color: ${e=>e.activeLanguage===e.language?e.theme.mainColor||"#007bff":e.theme.languageTextColor||"#333333"};
  transition: color 0.2s ease;
  user-select: none;
  
  &:hover {
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
`,r.Ay.section`
  width: 100%;
  position: relative;
  margin-bottom: 40px;
  
  @media (min-width: 768px) {
    margin-bottom: 60px;
  }
`,r.Ay.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  background: ${e=>e.theme.mainColor||"#007bff"};
`,r.Ay.div`
  display: flex;
  width: 100%;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
`,r.Ay.div`
  min-width: 100%;
  width: 100%;
  flex-shrink: 0;
  opacity: ${e=>e.active?1:0};
  transition: opacity 0.5s ease;
  display: ${e=>e.active?"block":"none"};
`,r.Ay.img`
  width: 100%;
  height: 50vh;
  object-fit: cover;
  display: block;
  
  @media (min-width: 768px) {
    height: 60vh;
  }
  
  @media (min-width: 1024px) {
    height: 70vh;
  }
`,r.Ay.button`
  position: absolute;
  top: 50%;
  ${e=>"prev"===e.direction?"ar"===e.activeLanguage?"right: 20px;":"left: 20px;":"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 24px;
  color: ${e=>e.theme.mainColor||"#007bff"};
  transition: all 0.3s ease;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  
  &:hover {
    background: #ffffff;
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  
  &:active {
    transform: translateY(-50%) scale(0.95);
  }
  
  @media (min-width: 768px) {
    width: 56px;
    height: 56px;
    font-size: 28px;
    ${e=>"prev"===e.direction?"ar"===e.activeLanguage?"right: 30px;":"left: 30px;":"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
  }
`,r.Ay.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
  
  @media (min-width: 768px) {
    bottom: 30px;
    gap: 12px;
  }
`,r.Ay.button`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.active?"#ffffff":"rgba(255, 255, 255, 0.5)"};
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  
  &:hover {
    background: ${e=>e.active?"#ffffff":"rgba(255, 255, 255, 0.8)"};
    transform: scale(1.2);
  }
  
  @media (min-width: 768px) {
    width: 12px;
    height: 12px;
  }
`,r.Ay.h2`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0 0 24px 0;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 16px;
    margin-bottom: 32px;
  }
`),Ho=r.Ay.section`
  width: 100%;
  padding: 20px 0px;
  max-width: 1200px;
  margin: 0 auto;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    padding: 60px 5%;
  }
`,Vo=r.Ay.div`
  min-width: 120px;
  width: 120px;
  flex-shrink: 0;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: flex-start;
  gap: 10px;
  
  &:hover {
    transform: translateY(-4px) scale(1.05);
  }
  
  @media (min-width: 768px) {
    min-width: 160px;
    width: 160px;
    gap: 14px;
  }
`,Xo=(r.Ay.div`
  display: flex;
  align-items: center;
  gap: 16px;
  background: ${e=>e.theme.BoxColor||"#ffffff"};
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
  flex-direction: ${e=>(e.isEven,"ar"===e.activeLanguage?"row-reverse":"row")};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  width: 100%;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    ${e=>e.isEven?"ar"===e.activeLanguage?"right: 0;":"left: 0;":"ar"===e.activeLanguage?"left: 0;":"right: 0;"}
    width: 4px;
    height: 100%;
    background: linear-gradient(180deg, ${e=>e.theme.mainColor||"#007bff"} 0%, ${e=>e.theme.mainColor||"#0056b3"} 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    
    &::before {
      opacity: 1;
    }
  }
  
  @media (min-width: 768px) {
    padding: 22px 26px;
    gap: 26px;
  }
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  z-index: 2;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,r.Ay.h3`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0;
  line-height: 1.3;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  max-width: 90px;
  text-align: center;
  word-wrap: break-word;
  word-break: break-word;
  white-space: normal;
  
  @media (min-width: 768px) {
    font-size: 14px;
    max-width: 120px;
  }
`),Ko=(r.Ay.p`
  font-size: 13px;
  font-weight: 400;
  color: ${e=>e.theme.textColor||"#666"};
  margin: 6px 0 0 0;
  line-height: 1.5;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 14px;
    margin-top: 8px;
  }
`,r.Ay.img`
  width: 84px;
  height: 84px;
  border-radius: 16px;    
  padding: 8px;
  object-fit: contain;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 2px solid ${e=>e.theme.mainColor||"#007bff"}20;
  transition: all 0.3s ease;
  z-index: 2;
  position: relative;
  
  ${Vo}:hover & {
    transform: scale(1.05) rotate(${e=>e.isEven?"-5deg":"5deg"});
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    border-color: ${e=>e.theme.mainColor||"#007bff"}40;
  }
  
  @media (min-width: 768px) {
    width: 120px;
    height: 120px;
    border-radius: 22px;
  }
`),Jo=(r.Ay.button`
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background: ${e=>e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 16px ${e=>e.theme.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"};
  display: block;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${e=>e.theme.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.4)"};
    background: ${e=>e.theme.mainColor||"#0056b3"};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    padding: 16px 36px;
    font-size: 16px;
    max-width: 440px;
  }
`,r.Ay.section`
  width: 100%;
  padding: 0px 20px 0px 20px;
  max-width: 1200px;
  margin: 0 auto;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};

  @media (min-width: 768px) {
    padding: 40px 5%;
  }
`),Zo=r.Ay.div`
  background: ${e=>e.theme.hplocationBackgroundColor||e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 8px 16px;
  margin-bottom: 10px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    ${e=>"ar"===e.activeLanguage?"right: 0;":"left: 0;"}
    width: 4px;
    height: 100%;
    background: linear-gradient(180deg, ${e=>e.theme.mainColor||"#007bff"} 0%, ${e=>e.theme.mainColor||"#0056b3"} 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    border-color: rgba(0, 123, 255, 0.2);
    
    &::before {
      opacity: 1;
    }
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  @media (min-width: 768px) {
    padding: 14px 20px;
    margin-bottom: 12px;
  }
`,Qo=r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`,Go=r.Ay.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
`,en=r.Ay.div`
  position: relative;
  background: #ffffff;
  border-radius: 20px;
  padding: 32px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  z-index: 1001;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  animation: ${Do} 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  @media (min-width: 768px) {
    padding: 40px;
    max-width: 450px;
  }
`,tn=r.Ay.button`
  position: absolute;
  top: 16px;
  ${e=>"ar"===e.activeLanguage?"left: 16px;":"right: 16px;"}
  background: transparent;
  border: none;
  font-size: 32px;
  color: #999;
  cursor: pointer;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f0f0f0;
    color: #333;
    transform: rotate(90deg);
  }
`,on=r.Ay.h3`
  font-size: 24px;
  font-weight: 700;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0 0 24px 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  text-align: center;
  
  @media (min-width: 768px) {
    font-size: 26px;
    margin-bottom: 28px;
  }
`,nn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  align-items: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,rn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  align-items: center;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,an=r.Ay.p`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#666"};
  margin: 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  text-align: center;
  
  ${e=>e.location&&`\n    font-weight: 400;\n    line-height: 1.6;\n    color: ${e.theme.textColor||"#555"};\n    margin-top: 4px;\n  `}
  
  @media (min-width: 768px) {
    font-size: 15px;
  }
`,ln=r.Ay.a`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.whatsapp?"#25D366":e.theme.mainColor||"#007bff"};
  text-decoration: none;
  display: block;
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  text-align: center;
  
  &:hover {
    color: ${e=>e.whatsapp?"#128C7E":e.theme.mainColor||"#0056b3"};
    text-decoration: underline;
  }
  
  @media (min-width: 768px) {
    font-size: 20px;
  }
`,sn=r.Ay.a`
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background: ${e=>e.theme.mainColor||"#007bff"};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 2px 8px ${e=>e.theme.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"};
  margin-top: 8px;
  width: 70%;
  max-width: 280px;
  
  &:hover {
    background: ${e=>e.theme.mainColor||"#0056b3"};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${e=>e.theme.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.4)"};
    text-decoration: none;
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    font-size: 17px;
    padding: 16px 36px;
  }
`,dn=r.Ay.h3`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>e.theme.hplocationTextColor||e.theme.textColor||"#1a1a1a"};
  margin: 0;
  text-align: left;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.02em;
  line-height: 1.3;
  flex: 1;
  
  @media (min-width: 768px) {
    font-size: 18px;
  }
`,cn=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  flex-wrap: nowrap;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  flex-shrink: 0;
  
  @media (min-width: 768px) {
    gap: 12px;
  }
`,pn=r.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  
  background: ${e=>e.whatsapp?"rgba(37, 211, 102, 0.12)":e.location||e.map?"rgba(0, 123, 255, 0.12)":e.theme.mainColor?`${e.theme.mainColor}12`:"rgba(0, 123, 255, 0.12)"};
  
  color: ${e=>e.whatsapp?"#25D366":(e.location||e.map,e.theme.mainColor||"#007bff")};
  
  &:hover {
    transform: translateY(-2px) scale(1.05);
    background: ${e=>e.whatsapp?"rgba(37, 211, 102, 0.2)":(e.location||e.map,e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.2)")};
    box-shadow: 0 4px 12px ${e=>e.whatsapp?"rgba(37, 211, 102, 0.3)":e.theme.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"};
  }
  
  &:active {
    transform: translateY(0) scale(0.98);
  }
  
  @media (min-width: 768px) {
    width: 52px;
    height: 52px;
    font-size: 22px;
  }
`,un=(r.Ay.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  padding: 10px 14px;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  border-radius: 10px;
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  gap: 10px;
  
  &:hover {
    background: ${e=>e.theme.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.08)"};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-2px":"2px"});
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  @media (min-width: 768px) {
    padding: 11px 16px;
    margin-bottom: 12px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  font-size: 16px;
  flex-shrink: 0;
  background: ${e=>e.whatsapp?"rgba(37, 211, 102, 0.12)":e.theme.mainColor?`${e.theme.mainColor}12`:"rgba(0, 123, 255, 0.12)"};
  color: ${e=>e.whatsapp?"#25D366":e.theme.mainColor||"#007bff"};
  
  @media (min-width: 768px) {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
`,r.Ay.a`
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.whatsapp?"#25D366":e.theme.mainColor||"#007bff"};
  text-decoration: none;
  transition: all 0.2s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  flex: 1;
  letter-spacing: 0.01em;
  
  &:hover {
    color: ${e=>e.whatsapp?"#128C7E":e.theme.mainColor||"#0056b3"};
    text-decoration: none;
  }
  
  @media (min-width: 768px) {
    font-size: 16px;
  }
`,r.Ay.footer`
  width: 100%;
  padding: 5px 5%;
  margin-top: auto;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    padding: 40px 5%;
  }
`),xn=r.Ay.p`
  font-size: 14px;
  font-weight: 400;
  color: ${e=>e.theme.textColor||"#666"};
  margin: 0;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 15px;
  }
`,hn=r.Ay.section`
  width: 100%;
  padding: 12px;
  max-width: 1200px;
  margin: 10px auto;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};

  @media (min-width: 768px) {
    padding: 32px 5%;
  }
`,gn=r.Ay.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  max-width: 100%;
  margin: 0 auto;
  
  @media (min-width: 768px) {
    gap: 16px;
  }
`,mn=r.Ay.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 12px;
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.04);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  }
  
  span {
    font-size: 12px;
    font-weight: 500;
    color: ${e=>e.theme.textColor||"#1a1a1a"};
    
    @media (min-width: 768px) {
      font-size: 13px;
    }
  }
`,fn=r.Ay.div`
  font-size: 24px;
  color: ${e=>{var t,i,o,n;return null!==(t=e.platform)&&void 0!==t&&t.toLowerCase().includes("facebook")?"#1877F2":null!==(i=e.platform)&&void 0!==i&&i.toLowerCase().includes("instagram")?"#E4405F":null!==(o=e.platform)&&void 0!==o&&o.toLowerCase().includes("twitter")?"#1DA1F2":null!==(n=e.platform)&&void 0!==n&&n.toLowerCase().includes("whatsapp")?"#25D366":e.theme.mainColor||"#007bff"}};
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (min-width: 768px) {
    font-size: 28px;
  }
`,vn=r.Ay.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 20px 0px 20px;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  min-height: 340px;
  
  @media (min-width: 768px) {
    padding: 96px 20px 80px 20px;
    min-height: 420px;
  }
`,bn=r.Ay.h1`
  font-size: 30px;
  font-weight: 700;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0 0 32px 0;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.02em;
  
  @media (min-width: 768px) {
    font-size: 40px;
    margin-bottom: 40px;
  }
`,yn=r.Ay.img`
  max-width: 240px;
  max-height: 240px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1));
  
  @media (min-width: 768px) {
    max-width: 320px;
    max-height: 320px;
  }
`,wn=r.Ay.section`
  width: 100%;
  padding: 0px 20px 40px 20px;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    padding: 60px 5%;
  }
`,$n=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 0;
  margin-bottom:50px;
  
  @media (min-width: 768px) {
    gap: 24px;
    margin-top: 0;
  }

  @media (min-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`,jn=r.Ay.button`
  width: 50%;
  max-width: 280px;
  height: 48px;
  margin: 24px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 4px 16px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}40`:"rgba(0, 123, 255, 0.4)"}};
  
  &:hover {
    background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#0056b3"};
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}50`:"rgba(0, 123, 255, 0.5)"}};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    max-width: 320px;
    height: 52px;
    font-size: 16px;
  }
`,Cn=r.Ay.p`
  width: 100%;
  padding: 24px 20px;
  text-align: center;
  font-size: 18px;
  font-weight: 500;
  color: ${e=>e.theme.textColor||"#333333"};
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  margin: 0;
  line-height: 1.6;
  
  @media (min-width: 768px) {
    padding: 32px 5%;
    font-size: 20px;
  }
`,kn=r.Ay.button`
  width: 55%;
  max-width: 280px;
  height: 48px;
  margin: 18px auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 4px 16px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}40`:"rgba(0, 123, 255, 0.4)"}};
  
  &:hover {
    background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#0056b3"};
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}50`:"rgba(0, 123, 255, 0.5)"}};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    max-width: 320px;
    height: 52px;
    font-size: 16px;
    margin: 24px auto 0;
  }
`;var An=i(76279),Ln=i(40499),zn=i(88631);const Sn=e=>{let{category:t,activeLanguage:i,onExploreClick:n,logoURL:r}=e;const[a,l]=(0,o.useState)(!1),s="en"===i?t.en_category:t.ar_category,d=t.image_url?(0,pe.V)(t.image_url):null;return(0,w.jsxs)(Vo,{onClick:()=>n(t.id),activeLanguage:i,children:[(0,w.jsx)(Ko,{src:a||!d?r:d,alt:s,activeLanguage:i,onError:()=>l(!0)}),(0,w.jsxs)(Xo,{activeLanguage:i,children:[s,(0,b.$1)(t)&&(0,w.jsx)(y.MV,{lang:i,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})]})};function Pn(e){var t;let{onExploreClick:i,categories:n,setSearchParams:r,searchParams:a}=e;const{restaurantName:s}=(0,$.g)(),d=window.location.hostname.split(".")[0],c="menugic"!==d&&"localhost"!==d&&"www"!==d&&"api"!==d&&"staging-api"!==d?d:s,p=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[c]})),u=(0,j.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[c])||void 0===i?void 0:i.activeLanguage)||"en"})),[x,h]=(0,o.useState)((()=>new Set)),g=(0,o.useCallback)((async()=>{const e=(0,he.wU)(c);if(e)try{const{data:t}=await A.A.get(xe.Vb,{headers:{Authorization:`Bearer ${e}`}}),i=(Array.isArray(t)?t:[]).map((e=>e.id));h(new Set(i))}catch{h(new Set)}else h(new Set)}),[c]);(0,o.useEffect)((()=>{g()}),[g]),(0,o.useEffect)((()=>{const e=e=>{var t;null!==e&&void 0!==e&&null!==(t=e.detail)&&void 0!==t&&t.restaurantName&&e.detail.restaurantName!==c||g()};return window.addEventListener("menugic-customer-auth",e),()=>window.removeEventListener("menugic-customer-auth",e)}),[c,g]);const m=(null===p||void 0===p?void 0:p.branches)||[],f=(null===p||void 0===p?void 0:p.socialMedia)||[],v=(null===p||void 0===p?void 0:p.sliderImages)||[],b=(null===p||void 0===p?void 0:p.has_slider)||(null===p||void 0===p?void 0:p.show_slider_image)||!1,y=null!==(t=null===p||void 0===p?void 0:p.id)&&void 0!==t?t:null===p||void 0===p?void 0:p.restaurant_id,{data:C=[],isLoading:k}=(0,Ln.O)(y),{data:L}=(0,zn.y)(y),z=Array.isArray(L)?L:[],S=new Set((C||[]).map((e=>e.id))),P=[...C||[],...z.filter((e=>!S.has(e.id)))],[E,_]=(0,o.useState)(!1),[I,F]=(0,o.useState)(!1),T=(0,o.useRef)(null);(0,o.useEffect)((()=>{console.log("Theme3 HomePage - Slider Debug:",{hasSlider:b,sliderImagesCount:v.length,sliderImages:v,restaurant:p?{has_slider:p.has_slider,sliderImages:p.sliderImages}:null})}),[b,v,p]),(0,o.useEffect)((()=>{F(!1)}),[n]),(0,o.useEffect)((()=>{const e=()=>{if(T.current){const e=T.current,t=e.scrollWidth>e.clientWidth;_(t&&!I)}},t=()=>{T.current&&!I&&(F(!0),_(!1))};e();const i=T.current;return i&&(i.addEventListener("scroll",t),window.addEventListener("resize",e)),()=>{i&&i.removeEventListener("scroll",t),window.removeEventListener("resize",e)}}),[n,I]);const[N,O]=(0,o.useState)(null),[R,B]=(0,o.useState)(null),D=(null===p||void 0===p||p.name,e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,w.jsx)(ge.iYk,{}):t.includes("instagram")?(0,w.jsx)(ge.ao$,{}):t.includes("tiktok")?(0,w.jsx)(ge.kkU,{}):t.includes("whatsapp")?(0,w.jsx)(ge.EcP,{}):(0,w.jsx)(ge.f35,{})}),U=e=>e?e.replace(/\s/g,""):"",Y="en"===u?"Top Categories":"\u0627\u0644\u0641\u0626\u0627\u062a \u0627\u0644\u0645\u0645\u064a\u0632\u0629",W="en"===u?"Our Locations":"\u0641\u0631\u0648\u0639\u0646\u0627",M="en"===u?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627",q="en"===u?"View on Map":"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629",H=(null===p||void 0===p?void 0:p.business_type)||"restaurant",V="en"===u?"restaurant"===H?"Explore Menu":"Explore Products":"restaurant"===H?"\u0627\u0633\u062a\u0643\u0634\u0641 \u0627\u0644\u0642\u0627\u0626\u0645\u0629":"\u0627\u0633\u062a\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a",X="en"===u?`\xa9 ${(new Date).getFullYear()} Menugic. All rights reserved.`:`\xa9 ${(new Date).getFullYear()} Menugic. \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.`,K=(e,t)=>{O(e),B(t)},J=()=>{O(null),B(null)};return(0,w.jsxs)(Uo,{children:[b&&v.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(An.A,{images:v,activeLanguage:u}),null!==p&&void 0!==p&&p.en_slogan||null!==p&&void 0!==p&&p.ar_slogan?(0,w.jsx)(Cn,{activeLanguage:u,children:"en"===u?p.en_slogan||p.ar_slogan:p.ar_slogan||p.en_slogan}):null]}),(!b||0===v.length)&&(0,w.jsxs)(vn,{activeLanguage:u,children:[(0,w.jsx)(bn,{activeLanguage:u,children:"en"===u?"Welcome to":"\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0643\u0645 \u0641\u064a"}),(null===p||void 0===p?void 0:p.logoURL)&&(0,w.jsx)(yn,{src:`https://storage.googleapis.com/menugic-images/${p.logoURL}`,alt:(null===p||void 0===p?void 0:p.name)||c,activeLanguage:u})]}),n&&n.length>0&&(0,w.jsxs)(Ho,{activeLanguage:u,children:[(0,w.jsx)(qo,{activeLanguage:u,children:Y}),(0,w.jsxs)(Yo,{ref:T,activeLanguage:u,showScrollIndicator:E,theme:null!==p&&void 0!==p&&p.theme?"string"===typeof p.theme?JSON.parse(p.theme):p.theme:{},children:[(0,w.jsx)(Mo,{activeLanguage:u,children:n.sort(((e,t)=>(t.priority||0)-(e.priority||0))).map((e=>(0,w.jsx)(Sn,{category:e,activeLanguage:u,onExploreClick:i,logoURL:null!==p&&void 0!==p&&p.logoURL?`https://storage.googleapis.com/menugic-images/${p.logoURL}`:null},e.id)))}),E&&(0,w.jsx)(Wo,{activeLanguage:u,theme:null!==p&&void 0!==p&&p.theme?"string"===typeof p.theme?JSON.parse(p.theme):p.theme:{},children:"en"===u?"Scroll \u2192":"\u0627\u0633\u062d\u0628 \u2190"})]}),(0,w.jsxs)(jn,{onClick:()=>i(),activeLanguage:u,theme:null!==p&&void 0!==p&&p.theme?"string"===typeof p.theme?JSON.parse(p.theme):p.theme:{},children:[V,"ar"===u?(0,w.jsx)(ge._Jj,{}):(0,w.jsx)(ge.X6T,{})]})]}),P.length>0&&(0,w.jsxs)(wn,{activeLanguage:u,children:[(0,w.jsx)(qo,{activeLanguage:u,children:"en"===u?"Featured Products":"\u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0627\u0644\u0645\u0645\u064a\u0632\u0629"}),(0,w.jsx)($n,{children:P.map(((e,t)=>(0,w.jsx)(we,{plate:e,index:t,activePlate:null,setactivePlate:()=>{},showPopup:null,setSearchParams:r,searchParams:a,activeCategoryId:e.category_id,categories:n,disableDetails:!1,$isFeatured:!0,wishlistIds:x,onWishlistChange:g},e.id)))}),(0,w.jsxs)(kn,{onClick:()=>i(),activeLanguage:u,theme:null!==p&&void 0!==p&&p.theme?"string"===typeof p.theme?JSON.parse(p.theme):p.theme:{},children:["en"===u?"View All Products":"\u0639\u0631\u0636 \u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a","ar"===u?(0,w.jsx)(ge._Jj,{}):(0,w.jsx)(ge.X6T,{})]})]}),m.length>0&&(0,w.jsxs)(Jo,{id:"branches-section",activeLanguage:u,children:[(0,w.jsx)(qo,{activeLanguage:u,children:W}),m.map((e=>(0,w.jsxs)(Zo,{activeLanguage:u,children:[(0,w.jsx)(dn,{activeLanguage:u,children:e.name}),(0,w.jsxs)(cn,{activeLanguage:u,children:[e.phone_number&&(0,w.jsx)(pn,{onClick:()=>K(e,"phone"),phone:!0,activeLanguage:u,children:(0,w.jsx)(ge.Cab,{})}),e.whatsapp_number&&(0,w.jsx)(pn,{onClick:()=>K(e,"whatsapp"),whatsapp:!0,activeLanguage:u,children:(0,w.jsx)(ge.EcP,{})}),(e.location||e.mapLink)&&(0,w.jsx)(pn,{onClick:()=>K(e,"location"),location:!0,activeLanguage:u,children:(0,w.jsx)(l.o9J,{})})]})]},e.id)))]}),f.length>0&&(0,w.jsxs)(hn,{id:"social-media-section",activeLanguage:u,children:[(0,w.jsx)(qo,{activeLanguage:u,children:M}),(0,w.jsx)(gn,{children:f.map(((e,t)=>{const i=e.platform||e.name||"",o=e.link||e.url||"",n=o.startsWith("http")?o:`https://${o}`;return(0,w.jsx)(mn,{href:n,target:"_blank",rel:"noopener noreferrer",platform:i,children:(0,w.jsx)(fn,{platform:i,children:D(i)})},t)}))})]}),N&&R&&(0,w.jsxs)(Qo,{children:[(0,w.jsx)(Go,{onClick:J}),(0,w.jsxs)(en,{activeLanguage:u,children:[(0,w.jsx)(tn,{onClick:J,activeLanguage:u,children:"\xd7"}),(0,w.jsx)(on,{activeLanguage:u,children:N.name}),(0,w.jsxs)(nn,{activeLanguage:u,children:["phone"===R&&N.phone_number&&(0,w.jsxs)(rn,{activeLanguage:u,children:[(0,w.jsx)(an,{activeLanguage:u,children:"en"===u?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641"}),(0,w.jsx)(ln,{href:`tel:${U(N.phone_number)}`,activeLanguage:u,children:N.phone_number})]}),"whatsapp"===R&&N.whatsapp_number&&(0,w.jsxs)(rn,{activeLanguage:u,children:[(0,w.jsx)(an,{activeLanguage:u,children:"en"===u?"WhatsApp Number":"\u0631\u0642\u0645 \u0648\u0627\u062a\u0633\u0627\u0628"}),(0,w.jsx)(ln,{href:`https://wa.me/${U(N.whatsapp_number)}`,target:"_blank",rel:"noopener noreferrer",activeLanguage:u,whatsapp:!0,children:N.whatsapp_number})]}),"location"===R&&(0,w.jsxs)(w.Fragment,{children:[N.location&&(0,w.jsxs)(rn,{activeLanguage:u,children:[(0,w.jsx)(an,{activeLanguage:u,children:"en"===u?"Location":"\u0627\u0644\u0645\u0648\u0642\u0639"}),(0,w.jsx)(an,{activeLanguage:u,location:!0,children:N.location})]}),N.mapLink&&(0,w.jsx)(sn,{href:`https://${N.mapLink}`,target:"_blank",rel:"noopener noreferrer",activeLanguage:u,children:q})]})]})]})]}),(0,w.jsx)(un,{activeLanguage:u,children:(0,w.jsx)(xn,{activeLanguage:u,children:X})})]})}var En=i(34500),_n=i(42978),In=i(15831);function Fn(){const[e,t]=(0,k.ok)(),i=e.get("productId"),r=e.get("categoryId"),a=e.get("page"),[l,p]=(0,o.useState)(!1),{restaurantName:u}=(0,$.g)(),x=window.location.hostname.split(".")[0],h="menugic"!==x&&"localhost"!==x&&"www"!==x&&"api"!==x&&"staging-api"!==x?x:u,g=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[h]})),m=(0,j.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[h])||void 0===i?void 0:i.activeLanguage)||"en"}));(0,j.wA)();(0,o.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===m?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[m]);const f=3===Number(null===g||void 0===g?void 0:g.template_id)&&(!0===(null===g||void 0===g?void 0:g.show_all_items_category)||1===(null===g||void 0===g?void 0:g.show_all_items_category)||"1"===(null===g||void 0===g?void 0:g.show_all_items_category)),v=[...(null===g||void 0===g?void 0:g.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),b=f?[{id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999},...v]:v,y=()=>{window.history.pushState({},""),te("feedback")},A=()=>{window.history.pushState({},""),te("contactForm")},[L,z]=(0,o.useState)(null),[S,P]=(0,o.useState)("");(0,o.useEffect)((()=>{if(!S||S.length<2||null===g||void 0===g||!g.id)return;const e=setTimeout((()=>{(0,fe.trackSearch)(g.id,S)}),1500);return()=>clearTimeout(e)}),[S,null===g||void 0===g?void 0:g.id]);const[E,_]=(0,o.useState)(null),[I,F]=(0,o.useState)(null),[T,N]=(0,o.useState)(!0),O=(()=>{if(!r)return 0;const e=b.findIndex((e=>e.id==r));return e>=0?e:0})(),[R,B]=(0,o.useState)(O),[D,U]=(0,o.useState)(r?"products":"home"),Y=(0,o.useRef)(D),W=(0,o.useRef)(L),M=(0,o.useRef)(E),[q,H]=(0,o.useState)(0),[V,X]=(0,o.useState)(null),[K,J]=((0,j.d4)((e=>(e.cart[h]||[]).reduce(((e,t)=>e+t.quantity),0))),(0,o.useState)(r||null)),Z=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;e?Q(e):(U("categories"),window.scrollTo({top:0,behavior:"smooth"}))},Q=i=>{J(i),U("products"),P("");const o=new URLSearchParams(e);o.set("categoryId",i),t(o)},G=()=>{U("categories"),J(null),P("");const i=new URLSearchParams(e);i.delete("categoryId"),t(i),window.scrollTo({top:0,behavior:"smooth"})},ee=()=>{U("home"),J(null),P(""),t({})},te=e=>{document.body.style.overflow=null==e?"auto":"hidden",z(e)};(0,o.useEffect)((()=>{console.log("\ud83d\udd0d PWA Debug Info:"),console.log("- Protocol:",window.location.protocol),console.log("- Host:",window.location.hostname),console.log("- Navigator:",navigator.userAgent);const e=e=>{e.preventDefault(),console.log("\u2705 Install prompt event captured!"),F(e),N(!0)};return window.addEventListener("beforeinstallprompt",e),window.addEventListener("appinstalled",(e=>{console.log("\ud83c\udf89 Application installed successfully!")})),()=>{window.removeEventListener("beforeinstallprompt",e)}}),[]),(0,o.useEffect)((()=>{if(null!==g&&void 0!==g&&g.id){var e,t;const i=(null===g||void 0===g||null===(e=g.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,fe.trackVisit)(g.id,i),(0,fe.trackPageView)(g.id,i)}}),[null===g||void 0===g?void 0:g.id]),(0,o.useEffect)((()=>{const i=e.get("popup");if("feedback"===i||"contactForm"===i){te(i);const o=new URLSearchParams(e);o.delete("popup"),t(o,{replace:!0})}}),[]);let ie=JSON.parse((null===g||void 0===g?void 0:g.features)||"{}");return(0,o.useEffect)((()=>{r&&(J(r),U("products"))}),[r]),(0,o.useEffect)((()=>{!i&&!r||!L||"feedback"!==L&&"contactForm"!==L||te(null)}),[i,r]),(0,o.useEffect)((()=>{"categories"===D&&window.scrollTo({top:0,behavior:"smooth"})}),[D]),(0,o.useEffect)((()=>{Y.current!==D&&("categories"!==D||r||i||a||window.history.pushState({viewMode:"categories"},"",window.location.href),Y.current=D)}),[D,r,i,a]),(0,o.useEffect)((()=>{W.current!==L&&(L&&window.history.pushState({popup:L},"",window.location.href),W.current=L)}),[L]),(0,o.useEffect)((()=>{M.current!==E&&(E&&(te(null),window.history.pushState({sidebar:!0},"",window.location.href)),M.current=E)}),[E]),(0,o.useEffect)((()=>{const e=()=>{const e=null!==new URLSearchParams(window.location.search).get("productId");p(e)};e();const t=window.history.pushState,i=window.history.replaceState;return window.history.pushState=function(){for(var i=arguments.length,o=new Array(i),n=0;n<i;n++)o[n]=arguments[n];t.apply(window.history,o),setTimeout(e,0)},window.history.replaceState=function(){for(var t=arguments.length,o=new Array(t),n=0;n<t;n++)o[n]=arguments[n];i.apply(window.history,o),setTimeout(e,0)},window.addEventListener("popstate",e),()=>{window.history.pushState=t,window.history.replaceState=i,window.removeEventListener("popstate",e)}}),[e]),(0,o.useEffect)((()=>{const e=e=>{var t;const i=new URLSearchParams(window.location.search),o=i.get("productId"),n=i.get("categoryId"),r=i.get("page");if(E)return void _(!1);if(L)return void te(null);if(o||r||n)return;const a="categories"===(null===e||void 0===e||null===(t=e.state)||void 0===t?void 0:t.viewMode)?"categories":"home";U(a),J(null),P("")};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[L]),(0,w.jsxs)(s,{id:"wrapper",children:[(0,w.jsx)(n.Z,{restaurant:g,activeLanguage:m}),(0,w.jsx)(En.A,{onProductsClick:()=>{"home"===D?Z():"products"===D?G():U("categories")},onSocialMediaClick:()=>{if("home"!==D)ee(),setTimeout((()=>{const e=document.getElementById("social-media-section");e&&e.scrollIntoView({behavior:"smooth"})}),100);else{const e=document.getElementById("social-media-section");e&&e.scrollIntoView({behavior:"smooth"})}},onBranchesClick:()=>{window.history.pushState({},""),te("location")},onContactFormClick:A,onFeedbackClick:y,onAboutClick:!1!==(null===g||void 0===g?void 0:g.show_about_us)?()=>{window.history.pushState({},""),te("about")}:void 0,onOrderClick:()=>{null!==ie&&void 0!==ie&&ie.cart&&te("cart")},onHomeClick:ee,onCategoryClick:Q,onContactClick:A,categories:b,activeCategory:K,setshowSidebar:_,showSidebar:E,popupHandler:te,isProductDetailsOpen:l||"about"===L}),(0,w.jsxs)(d,{onClick:()=>{null!=L&&te(null)},children:[(0,w.jsx)(c,{showPopup:L}),"home"===D&&(0,w.jsx)(Pn,{onExploreClick:Z,setSearchParams:t,searchParams:e,categories:b}),"categories"===D&&(0,w.jsx)(C,{categories:b,activeCategory:K,setactiveCategory:J,setSearchText:P,searchText:S,setshowSidebar:_,showSidebar:E,carouselPosition:R,setcarouselPosition:B,popupHandler:te}),"products"===D&&K&&!i&&(0,w.jsx)(Bo,{categoryId:K,categories:b,onBack:G,searchText:S,setSearchText:P,popupHandler:te,setshowSidebar:_,showSidebar:E}),"categories"===D&&(0,w.jsx)(ko,{categories:S?b.filter((e=>"en"===m?(e.en_category||"").toLowerCase().includes(S.toLowerCase()):(e.ar_category||"").toLowerCase().includes(S.toLowerCase()))):b,onCategoryClick:Q}),"products"===D&&K&&(0,w.jsx)(mi,{menu:(null===g||void 0===g?void 0:g.categories)||[],activeCategory:K,showPopup:L,searchText:S,setactiveCategory:J,setcarouselPosition:B,carouselPosition:R,categories:b})]}),(0,w.jsx)(fi.A,{restaurant:g,showPopup:L,popupHandler:te}),(null===ie||void 0===ie?void 0:ie.cart)&&(0,w.jsx)(vi.A,{restaurant:g,showPopup:L,popupHandler:te}),(0,w.jsx)(co.A,{showPopup:L,popupHandler:te,activeCategory:K}),(0,w.jsx)(yi.A,{restaurant:g,showPopup:L,popupHandler:te}),(0,w.jsx)(bi.A,{restaurant:g,showPopup:L,popupHandler:te,isPage:!1}),(0,w.jsx)(wi.A,{restaurant:g,showPopup:L,popupHandler:te,isPage:!1}),(0,w.jsx)($i.A,{showPopup:L,popupHandler:te}),(0,w.jsx)(ji.A,{categories:b,activeCategory:K,setactiveCategory:J,setshowSidebar:_,showSidebar:E,setcarouselPosition:B,onHomeClick:ee,onCategoryClick:Q,onFeedbackClick:y,onContactClick:A,onBranchesClick:()=>{window.history.pushState({},""),te("location")},branches:(null===g||void 0===g?void 0:g.branches)||[]}),i&&(0,w.jsx)(so,{productId:i,searchParams:e,setSearchParams:t}),(null===ie||void 0===ie?void 0:ie.install_app)&&(0,w.jsx)(fo,{showInstallPopup:T,onInstall:async()=>{if(!I)return;I.prompt();"accepted"===(await I.userChoice).outcome?console.log("User accepted the install"):console.log("User dismissed the install"),F(null),N(!1)},restaurantName:h,onDismiss:()=>N(!1)}),(0,w.jsx)(_n.A,{isProductDetailsOpen:l||"about"===L,activeView:D,showPopup:L,onHomeClick:ee,onCategoriesClick:()=>{if("products"===D)G();else{U("categories"),J(null);const i=new URLSearchParams(e);i.delete("categoryId"),t(i),window.scrollTo({top:0,behavior:"smooth"})}},onCartClick:()=>{null!==ie&&void 0!==ie&&ie.cart&&te("cart")},onBranchesClick:()=>{window.history.pushState({},""),te("location")},onContactClick:A,onFeedbackClick:y,restaurantName:h,branches:(null===g||void 0===g?void 0:g.branches)||[]}),(0,w.jsx)(In.A,{trigger:q,sourceElement:V,onComplete:()=>{X(null)}})]})}},20965:(e,t,i)=>{"use strict";i(42564).default},34848:e=>{"use strict";function t(e,t){if("function"!==typeof e)throw new TypeError("argument fn must be a function");return e}function i(e,t,i){if(!e||"object"!==typeof e&&"function"!==typeof e)throw new TypeError("argument obj must be object");var o=Object.getOwnPropertyDescriptor(e,t);if(!o)throw new TypeError("must call property on owner object");if(!o.configurable)throw new TypeError("property must be configurable")}e.exports=function(e){if(!e)throw new TypeError("argument namespace is required");function o(e){}return o._file=void 0,o._ignored=!0,o._namespace=e,o._traced=!1,o._warned=Object.create(null),o.function=t,o.property=i,o}},26340:(e,t,i)=>{"use strict";var o,n=i(34848)("http-errors"),r=i(40203),a=i(53910),l=i(61033),s=i(51798);function d(e){return Number(String(e).charAt(0)+"00")}function c(e,t){var i=Object.getOwnPropertyDescriptor(e,"name");i&&i.configurable&&(i.value=t,Object.defineProperty(e,"name",i))}function p(e){return"Error"!==e.substr(-5)?e+"Error":e}e.exports=function e(){for(var t,i,o=500,r={},l=0;l<arguments.length;l++){var s=arguments[l],c=typeof s;if("object"===c&&s instanceof Error)o=(t=s).status||t.statusCode||o;else if("number"===c&&0===l)o=s;else if("string"===c)i=s;else{if("object"!==c)throw new TypeError("argument #"+(l+1)+" unsupported type "+c);r=s}}"number"===typeof o&&(o<400||o>=600)&&n("non-error status code; use only 4xx or 5xx status codes");("number"!==typeof o||!a.message[o]&&(o<400||o>=600))&&(o=500);var p=e[o]||e[d(o)];t||(t=p?new p(i):new Error(i||a.message[o]),Error.captureStackTrace(t,e));p&&t instanceof p&&t.status===o||(t.expose=o<500,t.status=t.statusCode=o);for(var u in r)"status"!==u&&"statusCode"!==u&&(t[u]=r[u]);return t},e.exports.HttpError=function(){function e(){throw new TypeError("cannot construct abstract class")}return l(e,Error),e}(),e.exports.isHttpError=(o=e.exports.HttpError,function(e){return!(!e||"object"!==typeof e)&&(e instanceof o||e instanceof Error&&"boolean"===typeof e.expose&&"number"===typeof e.statusCode&&e.status===e.statusCode)}),function(e,t,i){t.forEach((function(t){var o,n=s(a.message[t]);switch(d(t)){case 400:o=function(e,t,i){var o=p(t);function n(e){var t=null!=e?e:a.message[i],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:o,writable:!0}),l}return l(n,e),c(n,o),n.prototype.status=i,n.prototype.statusCode=i,n.prototype.expose=!0,n}(i,n,t);break;case 500:o=function(e,t,i){var o=p(t);function n(e){var t=null!=e?e:a.message[i],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:o,writable:!0}),l}return l(n,e),c(n,o),n.prototype.status=i,n.prototype.statusCode=i,n.prototype.expose=!1,n}(i,n,t)}o&&(e[t]=o,e[n]=o)}))}(e.exports,a.codes,e.exports.HttpError)},61033:e=>{"function"===typeof Object.create?e.exports=function(e,t){t&&(e.super_=t,e.prototype=Object.create(t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:e.exports=function(e,t){if(t){e.super_=t;var i=function(){};i.prototype=t.prototype,e.prototype=new i,e.prototype.constructor=e}}},29477:(e,t,i)=>{"use strict";var o=function(){if("undefined"!==typeof self)return self;if("undefined"!==typeof window)return window;if("undefined"!==typeof i.g)return i.g;throw new Error("unable to locate global object")}();e.exports=t=o.fetch,o.fetch&&(t.default=o.fetch.bind(o)),t.Headers=o.Headers,t.Request=o.Request,t.Response=o.Response},40203:e=>{"use strict";e.exports=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){return e.__proto__=t,e}:function(e,t){for(var i in t)Object.prototype.hasOwnProperty.call(e,i)||(e[i]=t[i]);return e})},53910:(e,t,i)=>{"use strict";var o=i(17662);function n(e){if(!Object.prototype.hasOwnProperty.call(r.message,e))throw new Error("invalid status code: "+e);return r.message[e]}function r(e){if("number"===typeof e)return n(e);if("string"!==typeof e)throw new TypeError("code must be a number or string");var t=parseInt(e,10);return isNaN(t)?function(e){var t=e.toLowerCase();if(!Object.prototype.hasOwnProperty.call(r.code,t))throw new Error('invalid status message: "'+e+'"');return r.code[t]}(e):n(t)}e.exports=r,r.message=o,r.code=function(e){var t={};return Object.keys(e).forEach((function(i){var o=e[i],n=Number(i);t[o.toLowerCase()]=n})),t}(o),r.codes=function(e){return Object.keys(e).map((function(e){return Number(e)}))}(o),r.redirect={300:!0,301:!0,302:!0,303:!0,305:!0,307:!0,308:!0},r.empty={204:!0,205:!0,304:!0},r.retry={502:!0,503:!0,504:!0}},51798:e=>{"use strict";e.exports=function(e){return e.split(" ").map((function(e){return e.slice(0,1).toUpperCase()+e.slice(1)})).join("").replace(/[^ _0-9a-z]/gi,"")}},42564:(e,t,i)=>{"use strict";i(29477),i(26340)},17662:e=>{"use strict";e.exports=JSON.parse('{"100":"Continue","101":"Switching Protocols","102":"Processing","103":"Early Hints","200":"OK","201":"Created","202":"Accepted","203":"Non-Authoritative Information","204":"No Content","205":"Reset Content","206":"Partial Content","207":"Multi-Status","208":"Already Reported","226":"IM Used","300":"Multiple Choices","301":"Moved Permanently","302":"Found","303":"See Other","304":"Not Modified","305":"Use Proxy","307":"Temporary Redirect","308":"Permanent Redirect","400":"Bad Request","401":"Unauthorized","402":"Payment Required","403":"Forbidden","404":"Not Found","405":"Method Not Allowed","406":"Not Acceptable","407":"Proxy Authentication Required","408":"Request Timeout","409":"Conflict","410":"Gone","411":"Length Required","412":"Precondition Failed","413":"Payload Too Large","414":"URI Too Long","415":"Unsupported Media Type","416":"Range Not Satisfiable","417":"Expectation Failed","418":"I\'m a Teapot","421":"Misdirected Request","422":"Unprocessable Entity","423":"Locked","424":"Failed Dependency","425":"Too Early","426":"Upgrade Required","428":"Precondition Required","429":"Too Many Requests","431":"Request Header Fields Too Large","451":"Unavailable For Legal Reasons","500":"Internal Server Error","501":"Not Implemented","502":"Bad Gateway","503":"Service Unavailable","504":"Gateway Timeout","505":"HTTP Version Not Supported","506":"Variant Also Negotiates","507":"Insufficient Storage","508":"Loop Detected","509":"Bandwidth Limit Exceeded","510":"Not Extended","511":"Network Authentication Required"}')}}]);
//# sourceMappingURL=3855.0c148ac9.chunk.js.map
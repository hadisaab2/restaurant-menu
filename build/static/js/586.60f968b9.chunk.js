/*! For license information please see 586.60f968b9.chunk.js.LICENSE.txt */
(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[586],{22139:(e,t,o)=>{"use strict";o.d(t,{c:()=>r});var i=o(11222),n=o(81132);function r(e){if(null==e||""===e)return;if("all-items"===e)return;const t="string"===typeof e?e.trim():String(e);t&&"all-items"!==t&&i.A.put((0,n.O8)(t)).catch((()=>{}))}},9328:(e,t,o)=>{"use strict";o.d(t,{w:()=>d});var i=o(11222),n=o(81132),r=o(62205),a=o(22139);const l=new Set;const s=async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=arguments.length>2?arguments[2]:void 0;try{0===t&&function(e){if(!e||"all-items"===e)return;const t=String(e);l.has(t)||(l.add(t),(0,a.c)(e))}(e);const r=(0,n.cI)(e,t,o);return(await i.A.get(r)).data}catch(r){throw r}},d=(e,t)=>{const o=null!=e?String(e):null;return(0,r.q)({queryKey:["products",o,t||"all"],queryFn:e=>{let{pageParam:i=0}=e;return s(o,i,t)},getNextPageParam:(e,t)=>{if(!(e.length<10))return t.length},keepPreviousData:!0,retry:!1,refetchOnWindowFocus:!1,staleTime:0,enabled:!!o})}},32415:(e,t,o)=>{"use strict";o.d(t,{u:()=>a});var i=o(11222),n=o(81132),r=o(62205);const a=(e,t)=>(0,r.q)({queryKey:["products-by-restaurant",e,t||"all"],queryFn:o=>{let{pageParam:r=0}=o;return async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=arguments.length>2?arguments[2]:void 0;if(!e)return[];const r=(0,n.qw)(e,t,o);return(await i.A.get(r)).data||[]}(e,r,t)},getNextPageParam:(e,t)=>{if(!(e.length<10))return t.length},enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},82436:(e,t,o)=>{"use strict";o.d(t,{A:()=>p});o(82483);var i=o(41190),n=o(58821),r=o(56723);const a=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${e=>e.$accent+"14"};
  cursor: pointer;
  transition: background 0.2s ease;
  &:hover {
    background: ${e=>e.$accent+"22"};
  }
  [dir="rtl"] & {
    flex-direction: row-reverse;
  }
`,l=i.Ay.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  border: none;
`,s=i.Ay.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${e=>e.$accent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
`,d=i.Ay.span`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.$accent};
  @media (max-width: 374px) {
    font-size: 12px;
  }
`,c=i.Ay.svg`
  width: 14px;
  height: 14px;
  color: ${e=>e.$accent};
  [dir="rtl"] & {
    transform: scaleX(-1);
  }
`;function p(e){let{parent:t,activeLanguage:o,accentColor:i}=e;if(null===t||void 0===t||!t.name)return null;const p="ar"===o,u=i||"#8b6f4e";return(0,r.jsxs)(a,{$accent:u,onClick:()=>{const e=window.location.hostname;e.includes("localhost")||e.includes("127.0.0.1")?window.location.href=`/${t.name}`:window.location.href=`https://${t.name}.menugic.com`},children:[(0,r.jsx)(c,{$accent:u,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,r.jsx)("path",{d:"M19 12H5M12 19l-7-7 7-7"})}),t.logoURL?(0,r.jsx)(l,{src:(0,n.V)(t.logoURL),alt:t.name,$accent:u}):(0,r.jsx)(s,{$accent:u,children:t.name.charAt(0).toUpperCase()}),(0,r.jsx)(d,{$accent:u,children:p?`\u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 ${t.name}`:`Back to ${t.name}`})]})}},92733:(e,t,o)=>{"use strict";o.d(t,{A:()=>c});o(82483);var i=o(76279),n=o(41190);const r=n.Ay.section`
  width: 100%;
  position: relative;
  padding: 0 0 8px;
  margin-bottom: ${e=>"theme1"===e.$variant?"4px":"12px"};
`,a=n.Ay.div`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(96%, 720px);
  height: 120px;
  background: radial-gradient(
    ellipse 80% 70% at 50% 0%,
    ${e=>e.theme.mainColor||"#2563eb"}22,
    transparent 72%
  );
  pointer-events: none;
  z-index: 0;
`,l=n.Ay.div`
  position: relative;
  z-index: 1;
  margin: 0 auto;
  width: 100%;
  max-width: 100%;
  border-radius: 0 0 20px 20px;
  background: linear-gradient(
    180deg,
    ${e=>e.theme.BoxColor||"rgba(255,255,255,0.6)"} 0%,
    ${e=>e.theme.backgroundColor||"#f8f9fa"} 100%
  );
  box-shadow: none;
  overflow: hidden;

  @media (min-width: 768px) {
    border-radius: 0 0 24px 24px;
    max-width: min(100%, 960px);
  }
`,s=n.Ay.div`
  width: 100%;

  /* Tighten theme3 slider padding inside this frame */
  #swiper {
    padding-top: 0;
    padding-bottom: 28px;
  }
`;var d=o(56723);function c(e){let{images:t,activeLanguage:o="en",variant:n="theme1"}=e;return null!==t&&void 0!==t&&t.length?(0,d.jsxs)(r,{$variant:n,"data-theme12-slider":!0,children:[(0,d.jsx)(a,{"aria-hidden":!0}),(0,d.jsx)(l,{children:(0,d.jsx)(s,{children:(0,d.jsx)(i.A,{images:t,activeLanguage:o})})})]}):null}},76279:(e,t,o)=>{"use strict";o.d(t,{A:()=>f});var i=o(82483),n=o(88620),r=o(57526),a=(o(44014),o(41190));a.i7`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`,a.i7`
  from {
    transform: scale(0.95);
    opacity: 0.8;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;const l=a.Ay.div`
  width: 100%;
  position: relative;
  padding: 12px 0 8px 0;
  background: ${e=>e.theme.backgroundColor||"transparent"};
`,s=a.Ay.div`
  width: 100%;
  overflow: hidden;
  padding: 0;
  margin-bottom: 6px;
  position: relative;

  .home-banner-swiper {
    overflow: hidden;
    padding: 0 12px;
  }

  .home-banner-swiper .swiper-wrapper {
    align-items: stretch;
  }

  .home-banner-swiper .swiper-slide {
    height: auto;
    display: flex;
    box-sizing: border-box;
  }
`,d=(a.Ay.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
  padding: 10px calc(12.5% - 8px);
  background: transparent;
  box-shadow: none;
  
  &::-webkit-scrollbar {
    display: none;
  }
  
  &:active {
    cursor: grabbing;
  }
  
  @media (max-width: 768px) {
    gap: 12px;
    padding: 8px calc(10% - 6px);
  }
  
  @media (min-width: 1200px) {
    gap: 20px;
    padding: 12px calc(15% - 10px);
  }
`,a.Ay.div`
  width: 100%;
  height: 100%;
  min-height: 260px;
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  background-color: ${e=>e.theme.categoryUnactive||"#e0e0e0"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: box-shadow 0.3s ease;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  @media (max-width: 767px) {
    min-height: 240px;
    border-radius: 14px;
  }

  @media (min-width: 768px) {
    min-height: 300px;
  }

  @media (min-width: 1200px) {
    min-height: 340px;
    border-radius: 18px;
  }
`),c=a.Ay.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 16px;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    transparent 40%,
    rgba(0, 0, 0, 0.35) 100%
  );

  @media (min-width: 1200px) {
    padding: 20px;
  }
`,p=a.Ay.div`
  width: 70%;
  max-width: 100%;
`,u=a.Ay.h4`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  line-height: 1.3;
  
  @media (min-width: 768px) {
    font-size: 16px;
  }
`,x=(a.Ay.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  padding: 0 16px;
  pointer-events: none;
  z-index: 10;
  
  @media (max-width: 768px) {
    padding: 0 8px;
  }
  
  @media (min-width: 1200px) {
    padding: 0 32px;
  }
`,a.Ay.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.theme.backgroundColor||"transparent"};
  color: ${e=>e.theme.mainColor||"#1a1a1a"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  pointer-events: auto;
  font-size: 18px;
  border: solid 1px ${e=>e.theme.mainColor||"#1a1a1a"};
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  box-shadow: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  
  &:hover {
    transform: scale(1.12);
    background: ${e=>e.theme.backgroundColor||"transparent"};
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:focus {
    outline: none;
  }
  
  @media (max-width: 768px) {
    width: 30px;
    height: 30px;
    font-size: 14px;
  }
  
  @media (min-width: 1200px) {
    width: 56px;
    height: 56px;
    font-size: 20px;
  }
`,a.Ay.div`
  display: none;
`,a.Ay.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  padding-bottom: 8px;
  
  @media (max-width: 768px) {
    gap: 8px;
    margin-top: 16px;
    padding-bottom: 6px;
  }
`),h=a.Ay.button`
  width: ${e=>e.$active?"28px":"10px"};
  height: 10px;
  border-radius: 5px;
  border: none;
  background: ${e=>e.$active?e.theme.mainColor||"#007bff":"rgba(0, 0, 0, 0.2)"};
  cursor: pointer;
  padding: 0;
  transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  outline: none;
  -webkit-tap-highlight-color: transparent;
  
  &:hover {
    background: ${e=>e.$active?e.theme.mainColor||"#007bff":"rgba(0, 0, 0, 0.4)"};
    transform: scale(1.15);
  }
  
  &:focus {
    outline: none;
  }
  
  @media (max-width: 768px) {
    width: ${e=>e.$active?"24px":"8px"};
    height: 8px;
    border-radius: 4px;
  }
`;var g=o(56723);const m="https://storage.googleapis.com/menugic-images";function f(e){let{images:t,activeLanguage:o}=e;const a=(0,i.useRef)(null),[f,v]=(0,i.useState)(0),b=(null===t||void 0===t?void 0:t.length)||0;if(!t||0===t.length)return null;return(0,g.jsxs)(l,{className:"m-b10",id:"swiper",children:[(0,g.jsx)(s,{className:"swiper-btn-center-lr1",children:(0,g.jsx)(n.RC,{onSwiper:e=>{a.current=e},onSlideChange:e=>{v(e.realIndex)},modules:[r.Ij],slidesPerView:1.06,spaceBetween:10,loop:!0,loopAdditionalSlides:2,grabCursor:!0,speed:800,autoplay:{delay:3500,disableOnInteraction:!1,pauseOnMouseEnter:!0},className:"home-banner-swiper tag-group recomand-swiper",children:t.map(((e,t)=>{const i=e.url?`${m}/${e.url}`:"",r="ar"===o?e.ar_title:e.en_title;return(0,g.jsx)(n.qr,{children:(0,g.jsx)(d,{className:"card add-banner",style:{backgroundImage:i?`url(${i})`:void 0},children:(0,g.jsx)(c,{className:"card-body",children:(0,g.jsx)(p,{className:"card-info w-70",children:(0,g.jsx)(u,{className:"title mb-2 text-white",children:r||""})})})})},e.id||t)}))})}),b>1&&(0,g.jsx)(g.Fragment,{children:(0,g.jsx)(x,{children:t.map(((e,t)=>(0,g.jsx)(h,{$active:t===f,onClick:()=>(e=>{a.current&&a.current.slideToLoop(e),v(e)})(t),"aria-label":`Go to slide ${t+1}`},t)))})})]})}},25813:(e,t,o)=>{"use strict";o.r(t),o.d(t,{default:()=>nd});var i=o(82483),n=o(83279),r=o(41190),a=o(42751),l=o(22829);const s=r.Ay.div`
min-height: 100vh;
width: 100%;
position: relative;
background-color: ${e=>e.theme.backgroundColor};
font-family: ${e=>`${e.theme.font}, "Noto Kufi Arabic" !important`};
/* @media (min-width: 1024px) {
        width: 30%;
    } */
`,d=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
height: 100%;
position: relative;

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

    pointer-events: none; /* Allows pointer events to go through the overlay */
`,p=r.Ay.div`
position: fixed;
bottom:20px;
right:20px;
width:40px;
height:40px;
background-color:${e=>e.theme.mainColor};
border-radius:50%;
display: flex;
align-items: center;
box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
justify-content: center;
color:white;
font-size: 25px;
cursor: pointer;
`,u=r.Ay.div`
position: fixed;
bottom:70px;
right:20px;
width:40px;
height:40px;
background-color:${e=>e.theme.mainColor};
border-radius:50%;
display: flex;
align-items: center;
box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
justify-content: center;
color:white;
font-size: 25px;
cursor: pointer;
`,x=r.Ay.div`
position: absolute;
left: -5px;
top:-5px;
width:20px;
height:20px;
border-radius: 50%;
font-size: 10px;
display: flex;
align-items: center;
justify-content: center;
box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.5);
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};

`,h=(0,r.Ay)(a.meu)`
transform: rotate(270deg);
width: 20px;
height: 20px;
`,g=(0,r.Ay)(l.vlb)`
width: 20px;
height: 20px;
`;r.Ay.div`
position: fixed;
height: 100vh;
width: 100%;
display: flex;
align-items: center;
justify-content: center;
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};
`;var m=o(27320);const f=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
`,v=(r.Ay.div`
width: 90%;
display: flex;
align-items: ${e=>"en"==e.activeLanuguage?"flex-start":"flex-end"};
flex-direction: column;
margin-top: 30px;
margin-bottom: 30px;
font-weight: 600;
color:${e=>e.theme.textColor}
`,r.Ay.div`
font-size: 27px;


`,r.Ay.div`
width: 90%;
display: flex;
align-items: center;
margin-top: 30px;
color:${e=>e.theme.searchTextColor};
height: 40px;
border-radius: 10px;
overflow: hidden;
position: relative;
flex-direction: row;
gap:5px

`),b=r.Ay.div`
width: 90%;
display: flex;
align-items: center;
color:${e=>e.theme.searchTextColor};
height: 40px;
border-radius: 10px;
overflow: hidden;
position: relative;

`,y=r.Ay.input`
width: 100%;
height:100%;
background-color: ${e=>e.theme.searchbackground};
border: 0;
outline: none;
padding-left: ${e=>"en"==e.activeLanguage?"30px":"0px"};
padding-right: ${e=>"en"==e.activeLanguage?"0px":"30px"};
color:${e=>e.theme.searchTextColor};
&::placeholder{
    color:${e=>e.theme.searchTextColor};
    opacity: 0.5;
}

`,w=(0,r.Ay)(m.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};

`,j=(r.Ay.div`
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
font-size: 14px;
padding-left: 10px;
padding-right: 10px;
border-radius: 10px;
font-weight: 300;
gap:5px;
flex-direction: row;
display: flex;
align-items:center;
justify-content: center;
background-color:${e=>e.theme.searchbackground};
color:${e=>e.theme.searchTextColor};
`),$=(0,r.Ay)(l.LZ_)`
color:${e=>e.theme.searchTextColor};
font-size: 14px;
`,C=r.Ay.button`
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 12px auto 0;
  padding: 8px 20px;
  border-radius: 24px;
  border: 1.5px solid ${e=>e.theme.mainColor||"#333"};
  background: ${e=>e.theme.mainColor||"#333"};
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);

  &:hover {
    opacity: 0.9;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
`,A=r.Ay.span`
  display: flex;
  align-items: center;
  font-size: 18px;
`;var k=o(91965),z=o(93376),S=o(35979),L=o(27470),_=o(1901);const T=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,I=r.Ay.div`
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
`,E=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;
  /* transform: ${e=>`translateX(-${100*e.carouselPosition/4}%)`}; */
`,N=r.Ay.div`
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
`,P=r.Ay.div`
  width:75%;
  height:100%;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,F=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;

`,M=r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
background-color: black;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveIcon:e.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;

`,R=r.Ay.img`
width:20px;
height:20px;

`,D=r.Ay.div`
 display: flex;
justify-content: center; 
flex:0.8;
width: 100%;
`,O=r.Ay.span`
    width: 92%;
    /* overflow: hidden;
    text-overflow: ellipsis; */
    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 12px;
    color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveText||e.theme.categoryactivetext:e.theme.categoryUnactiveText||e.theme.categoryunactivetext||e.theme.textColor||"#333"};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,U=(0,r.Ay)(_.NaI)`
position: absolute;
font-size: 22px;
right: 0px;
color:${e=>e.theme.textColor};
@media (min-width: 1024px) {
        right: 20px;
    }
`,B=(0,r.Ay)(_.NaI)`
position: absolute;
font-size: 22px;
left: 0px;
color:${e=>e.theme.textColor};
rotate: calc(180deg);
@media (min-width: 1024px) {
        left: 20px;
    }
`;var q=o(22139),W=o(58821),Y=o(56723);function V(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,z.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d]})),u=(0,i.useRef)([]);return(0,i.useEffect)((()=>{u.current=u.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{u.current[r]&&u.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,Y.jsxs)(T,{children:[(null===t||void 0===t?void 0:t.length)>4&&r>=1&&(0,Y.jsx)(B,{onClick:()=>{r>0&&a(r-1)}}),(0,Y.jsx)(I,{children:(0,Y.jsx)(E,{carouselPosition:r,children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,Y.jsx)(N,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,q.c)(e),n(e),a(t)})(e.id,t),ref:e=>u.current[t]=e,children:(0,Y.jsxs)(P,{activeCategory:o,categoryId:e.id,children:[(0,Y.jsx)(F,{children:(0,Y.jsx)(M,{activeCategory:o,categoryId:e.id,children:(0,Y.jsx)(R,{src:e.image_url?(0,W.V)(e.image_url):e.isAllItems&&null!==p&&void 0!==p&&p.logoURL?`https://storage.googleapis.com/menugic-images/${p.logoURL}`:e.isAllItems&&null!==p&&void 0!==p&&p.cover_url?`https://storage.googleapis.com/menugic-images/${p.cover_url}`:""})})}),(0,Y.jsx)(D,{children:(0,Y.jsxs)(O,{activeCategory:o,categoryId:e.id,children:["en"==c?e.en_category:e.ar_category,(0,S.$1)(e)&&(0,Y.jsx)(L.MV,{lang:c,style:{marginInlineStart:6,fontSize:9,padding:"1px 6px"}})]})})]})})))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,Y.jsx)(U,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}const H=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,X=r.Ay.div`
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
`,K=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;

`,J=r.Ay.div`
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
  margin-left: ${e=>0!=e.index&&"8px"};

`,Q=r.Ay.div`
  height:100%;
  width: 100%;

  border-radius: 50px;
  padding-left: 10px; /* Add padding to left and right */
  padding-right: 10px; /* Add padding to left and right */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,Z=(r.Ay.div`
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

`),G=r.Ay.span`

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 12px;
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,ee=(0,r.Ay)(_.NaI)`
position: absolute;
font-size: 22px;
right: 0px;
color:${e=>e.theme.textColor};
`;function te(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,z.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,i.useRef)([]);return(0,i.useEffect)((()=>{p.current=p.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{p.current[r]&&p.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,Y.jsxs)(H,{children:[(0,Y.jsx)(X,{children:(0,Y.jsx)(K,{children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,Y.jsx)(J,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,q.c)(e),n(e),a(t)})(e.id,t),index:t,ref:e=>p.current[t]=e,children:(0,Y.jsx)(Q,{activeCategory:o,categoryId:e.id,children:(0,Y.jsx)(Z,{children:(0,Y.jsxs)(G,{activeCategory:o,categoryId:e.id,children:["en"===c?e.en_category:e.ar_category,(0,S.$1)(e)&&(0,Y.jsx)(L.MV,{lang:c,style:{marginInlineStart:6,fontSize:9,padding:"1px 6px"}})]})})})},e.id)))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,Y.jsx)(ee,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}function oe(e){let{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}=e;const{restaurantName:a}=(0,z.g)(),l=window.location.hostname.split(".")[0],s="menugic"!==l&&"localhost"!==l&&"www"!==l&&"api"!==l&&"staging-api"!==l?l:a,d=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[s]}));return(0,Y.jsxs)(Y.Fragment,{children:["vertical-category"==d.category_type&&(0,Y.jsx)(V,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}),"horizantal-withoutIcon"==d.category_type&&(0,Y.jsx)(te,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r})]})}var ie=o(11671);const ne=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
position: relative;
height: 10vh;
width: 100%;
`,re=r.Ay.div`
display: flex;
align-items: center;
position: relative;
height: 10vh;
justify-content: space-between;
width: 90%;
position: relative;

`,ae=r.Ay.img`
max-width: 250px;
max-height: 120px;
position: absolute;
margin-right: 7px;
/* margin-left: 20px; */

`,le=r.Ay.div`
display: flex;
flex-direction: row;
align-items: center;
justify-content: center;

`,se=r.Ay.div`
display: flex;
flex-direction: row;
position: relative;
border-radius: 10px;
width:60px;
height: 25px;
display: flex;
align-items: center;
justify-content: center;

overflow: hidden;
`,de=r.Ay.div`
width: 100%;
background-color: ${e=>e.theme.languagebackground};
opacity: 0.6;
position: absolute;
height: 100%;
z-index: 1;
border-radius: 10px;


`,ce=r.Ay.div`
position: absolute;
background-color: ${e=>e.theme.languagebackground};
left:${e=>"en"==e.activeLanguage?"0px":"32px"} ;
transition:all ease-in-out 0.2s;
height: 100%;
width: 50%;
z-index: 2;

`,pe=r.Ay.div`
z-index: 3;
flex:1;
height: 100%;
color:${e=>e.theme.languageTextColor};
text-align: center;
display: flex;
align-items: center;
justify-content: center;
font-size: 14px;

/* opacity: ${e=>e.activeLanguage==e.language?"1":"0.7"} ;
/* transition:all ease-in-out 0.2s; */
`,ue=(0,r.Ay)(ie.IMk)`
color: ${e=>e.theme.mainColor};
font-size: 27px;

`;var xe=o(17123);function he(e){let{setshowSidebar:t,showSidebar:o}=e;const{restaurantName:i}=(0,z.g)(),n=window.location.hostname.split(".")[0],r="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,a=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[r]})),l=(0,k.wA)(),s=e=>{l((0,xe.y)({name:r,activeLanguage:e}))};return(0,Y.jsxs)(ne,{children:[(0,Y.jsx)(ae,{src:a.logoURL&&`https://storage.googleapis.com/menugic-images/${a.logoURL}`}),(0,Y.jsxs)(re,{children:[(0,Y.jsx)(le,{children:(0,Y.jsx)(ue,{onClick:()=>{t(!o)}})}),(0,Y.jsx)(le,{children:"en&ar"==(null===a||void 0===a?void 0:a.languages)&&(0,Y.jsxs)(se,{children:[(0,Y.jsx)(de,{}),(0,Y.jsx)(ce,{activeLanguage:a.activeLanguage}),(0,Y.jsx)(pe,{activeLanguage:a.activeLanguage,language:"en",onClick:()=>s("en"),children:"En"}),(0,Y.jsx)(pe,{activeLanguage:a.activeLanguage,language:"ar",onClick:()=>s("ar"),children:"Ar"})]})})]})]})}var ge=o(92733);function me(e){var t,o;let{activeCategory:i,setactiveCategory:n,categories:r,setSearchText:a,searchText:l,setshowSidebar:s,showSidebar:d,carouselPosition:c,setcarouselPosition:p,popupHandler:u,showMenuSlider:x,sliderImages:h,menuMode:g,onModeChange:m}=e;const{restaurantName:S}=(0,z.g)(),L=window.location.hostname.split(".")[0],T="menugic"!==L&&"localhost"!==L&&"www"!==L&&"api"!==L&&"staging-api"!==L?L:S,I=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[T].activeLanguage})),E={dine_in:{en:"Dine In",ar:"\u062a\u0646\u0627\u0648\u0644 \u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645"},delivery:{en:"Delivery",ar:"\u062a\u0648\u0635\u064a\u0644"}};return(0,Y.jsxs)(f,{children:[(0,Y.jsx)(he,{setshowSidebar:s,showSidebar:d}),g&&(0,Y.jsxs)(C,{onClick:()=>m("dine_in"===g?"delivery":"dine_in"),children:[(0,Y.jsx)(A,{children:"dine_in"===g?(0,Y.jsx)(_.NtI,{}):(0,Y.jsx)(_.Xpo,{})}),"ar"===I?null===(t=E[g])||void 0===t?void 0:t.ar:null===(o=E[g])||void 0===o?void 0:o.en]}),x&&(0,Y.jsx)(ge.A,{images:h,activeLanguage:I||"en",variant:"theme2"}),(0,Y.jsx)(oe,{categories:r,activeCategory:i,setactiveCategory:n,carouselPosition:c,setcarouselPosition:p}),(0,Y.jsxs)(v,{children:[(0,Y.jsxs)(b,{children:[(0,Y.jsx)(w,{activeLanguage:I}),(0,Y.jsx)(y,{type:"text",activeLanguage:I,dir:"en"==I?"ltr":"rtl",placeholder:"en"==I?"Search Category":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{a(e.target.value)},value:l})]}),(0,Y.jsxs)(j,{onClick:()=>{window.history.pushState({},""),u("share")},children:["en"==I&&(0,Y.jsx)($,{}),"en"==I?"Share":"\u0646\u0634\u0631","en"!==I&&(0,Y.jsx)($,{})]})]})]})}var fe=o(99891),ve=o(11222);const be=r.Ay.div`
 width: 100%;
 margin-top: 30px;
 padding-bottom: 20px;
 display: flex;
 justify-content: center;
`,ye=r.Ay.div`
 flex-wrap: wrap;
  display: flex;
  align-content: flex-start;
  width: 95%;
  min-height: ${e=>e.$noMinHeight?"0":"70vh"};
  opacity: 1;
  transition:all 0.7s ease-in-out;
`,we=(r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
`,r.Ay.h3`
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
`,r.Ay.button`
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
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0 20px;
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`,r.Ay.div`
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
`,r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`),je=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
`,$e=r.Ay.h3`
  margin: 0 auto;
  width: 95%;
  max-width: 600px;
  font-size: 19px;
  font-weight: 700;
  color: ${e=>e.theme.BoxTextColor};
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  letter-spacing: 0.3px;
  padding: 10px 14px;
  border-radius: 12px;
  background: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||e.theme.categoryUnActive};
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
`,Ce=(r.Ay.button`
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
    0% {
      opacity: 0.7;
      transform: scale(0.98);
    }
    50% {
      opacity: 1;
      transform: scale(1.05);
    }
    100% {
      opacity: 0.7;
      transform: scale(0.98);
    }
  }
`,r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0 20px;
`),Ae=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`,ke=r.Ay.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.theme.mainColor};
  animation: pulse 0.8s ease-in-out infinite;

  @keyframes pulse {
    0% {
      opacity: 0.3;
      transform: scale(0.9);
    }
    50% {
      opacity: 1;
      transform: scale(1.1);
    }
    100% {
      opacity: 0.3;
      transform: scale(0.9);
    }
  }
`,ze=r.Ay.button`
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
`,Se=r.Ay.div`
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
`,Le=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`,_e=r.Ay.div`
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
`,Te=r.Ay.div`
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
    object-fit: cover;
  }
`,Ie=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,Ee=r.Ay.h4`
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
`,Ne=r.Ay.div`
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  gap: 8px;
  flex-direction: ${e=>"ar"===e.activeLanguage?"row-reverse":"row"};
`,Pe=r.Ay.span`
  font-size: 14px;
  color: ${e=>e.theme.BoxPriceColor||e.theme.textColor||"#666"};
  text-decoration: line-through;
  opacity: 0.6;
`,Fe=r.Ay.div`
  position: relative;
  width: 100%;
`,Me=r.Ay.div`
    width:50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
    @media (min-width: 1024px) {
        width: 20%;
    }
`,Re=r.Ay.div`
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: ${e=>e.theme.BoxColor};
    border-radius: 20px;
    position: relative;

    //cjhange loadeeerr wrappperr and this oneee colorrrr

`,De=r.Ay.img`
width:90%;
height:100%;
object-fit: cover;
border-radius: 10px;
visibility: ${e=>e.imageLoaded?"visible":"hidden"};
/* display:${e=>e.imageLoaded?"block":"none"} */
`,Oe=r.Ay.div`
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


`,Ue=r.Ay.div`
width:90%;
display: flex;
justify-content: center;
flex-direction: column;
text-align: ${e=>"en"==e.activeLanuguage?"left":"right"};
position: relative;
align-items: ${e=>"en"==e.activeLanuguage?"flex-start":"flex-end"};
gap:5px;
height: 10vh;
margin-top: 5px;

`,Be=r.Ay.span`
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



`,qe=r.Ay.div`
display: flex;
flex-direction: row;
gap:5px;
`,We=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;
text-decoration:${e=>e.discounted?"line-through":"none"};


`,Ye=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;

`,Ve=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,He=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: #333; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Ve} 1s linear infinite; /* Apply animation */
`,Xe=r.Ay.div`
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

`,Ke=r.Ay.div`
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
`,Je=r.Ay.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
  border-radius: 10px;
  span {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #fff;
    background: rgba(0, 0, 0, 0.6);
    padding: 4px 12px;
    border-radius: 4px;
  }
`,Qe=r.Ay.button`
  position: absolute;
  bottom: 8px;
  left: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  right: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: rgba(255, 255, 255, 0.95);
  color: ${e=>e.$filled?"#e11d48":e.theme.BoxTextColor||"#333"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
  transition: transform 0.2s ease, color 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);
  &:hover { transform: scale(1.08); }
  &:active { transform: scale(0.95); }
`;var Ze=o(18907);const Ge=(e,t)=>"delivery"===t&&e.delivery_price?parseFloat(e.delivery_price):parseFloat(e.en_price);var et=o(81132),tt=o(70268),ot=o(2200);o(34304);const it=i.forwardRef(((e,t)=>{var o,n,r,a;let{plate:s,setactivePlate:d,activePlate:c,index:p,showPopup:u,setSearchParams:x,searchParams:h,activeCategoryId:g,categories:m,disableDetails:f,menuMode:v,wishlistIds:b,onWishlistChange:y}=e;const{restaurantName:w}=(0,z.g)(),j=window.location.hostname.split(".")[0],$="menugic"!==j&&"localhost"!==j&&"www"!==j&&"api"!==j&&"staging-api"!==j?j:w,C=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[$]})),[A,L]=((0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[$].activeLanguage})),(0,i.useState)(!1)),_=(0,ot.Q)(null===C||void 0===C?void 0:C.currency),T=(0,tt.wU)($),I=b&&"function"===typeof b.has&&b.has(s.id),E=m.find((e=>e.id==g));let N;N=0===parseFloat(E.discount)?parseFloat(s.discount):parseFloat(E.discount);const P=Boolean(null===s||void 0===s?void 0:s.out_of_stock)||1===Number(null===s||void 0===s?void 0:s.out_of_stock),F=(0,S.Ah)(s,m||(null===C||void 0===C?void 0:C.categories)),M=null!==(o=null===(n=s.images)||void 0===n?void 0:n.findIndex((e=>e.id===s.new_cover_id)))&&void 0!==o?o:-1,R=M>=0&&(null===(r=s.images)||void 0===r||null===(a=r[M])||void 0===a?void 0:a.url),D=null!==C&&void 0!==C&&C.logoURL?(0,W.V)(C.logoURL):null,O=R?(0,W.V)(s.images[M].url):D||"";return(0,Y.jsx)(Me,{index:p,activePlate:c,className:"lazy-load",children:(0,Y.jsxs)(Re,{children:[!A&&(0,Y.jsx)(Xe,{children:(0,Y.jsx)(He,{})}),(0,Y.jsxs)(Oe,{onClick:()=>{if(null==c&&A&&!u){f||d(p);const e=new URLSearchParams(h);e.set("productId",null===s||void 0===s?void 0:s.id),g&&e.set("categoryId",g),x(e),window.history.pushState({},"",`?${e.toString()}`),document.body.style.overflow="hidden"}},children:[s.new&&!P&&!F&&(0,Y.jsx)(Ke,{children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"NEW !":"! \u062c\u062f\u064a\u062f"}),(P||F)&&(0,Y.jsx)(Je,{children:(0,Y.jsx)("span",{children:F?(0,S.YO)(null===C||void 0===C?void 0:C.activeLanguage):"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631"})}),(0,Y.jsx)(De,{ref:t,onLoad:()=>{L(!0)},src:O,imageLoaded:A}),T&&(0,Y.jsx)(Qe,{type:"button",activeLanuguage:null===C||void 0===C?void 0:C.activeLanguage,$filled:I,onClick:e=>{e&&(e.preventDefault(),e.stopPropagation()),T&&null!==s&&void 0!==s&&s.id&&(async()=>{try{I?await ve.A.delete((0,et.Vr)(s.id),{headers:{Authorization:`Bearer ${T}`}}):await ve.A.post(et.Vb,{product_id:s.id},{headers:{Authorization:`Bearer ${T}`}}),null===y||void 0===y||y()}catch(e){console.error("Wishlist error:",e)}})()},onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchStart:e=>e.stopPropagation(),children:(0,Y.jsx)(l.phF,{size:16})})]}),(0,Y.jsxs)(Ue,{activeLanuguage:null===C||void 0===C?void 0:C.activeLanguage,children:[(0,Y.jsx)(Be,{fontSize:null===C||void 0===C?void 0:C.font_size,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?s.en_name:s.ar_name}),(()=>{const e=Ge(s,v);return!isNaN(e)&&e>0?(0,Y.jsxs)(qe,{children:[(0,Y.jsx)(We,{discounted:0!=N,children:(0,Ze.T)(e,_)}),(0,Y.jsx)(Ye,{children:0!=N&&(0,Ze.T)(e*(1-parseFloat(N)/100),_)})]}):null})()]})]})})}));var nt=o(10448),rt=o(34304),at=o.n(rt);const lt=r.Ay.div`
  
position: fixed;
height: 100vh;
width: 100%;
align-items: center;
justify-content: center;
top:0;
right: ${e=>e.CloseAnimation?0:"-100%"};
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};
padding-bottom:150px;

  overflow-x: hidden;
  overflow-y: auto;
  transition: all 0.7s;
  animation: ${(e,t,o)=>r.i7`
 0% { 
    right: -100%;
    
}
 100% { 
    right: 0;

}
`} 0.5s;
  z-index: 6;
  ::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 1024px) {
    /* animation: ${e=>{let{x:t,y:o,width:i}=e;return((e,t,o)=>r.i7`
 0% { 
    left: ${e}px;
    top:${t}px;
    width:${o}px;
    height:30vh;
    border-radius: 10px;
    
}
 100% { 
    left: 0;
    top:0;
    width:100%;
    height: 100vh;
    border-radius: 0px;

}
`)(t,o,i)}} 0.8s;
    height: ${e=>e.CloseAnimation?"100vh":"30vh"}; */

    }

`,st=r.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,dt=(r.i7`
 0% { 
    height:30vh;
    top:0px;
}

 100% { 
    height:70vh;
    top:80px;

    }
`,r.Ay.div`
  width: 100%;
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"55vh":"70vh"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"45vh":"60vh":"unset"};
  margin-top: ${e=>e.isNormalCarousel?"80px":"65px"};
  padding: ${e=>e.isNormalCarousel?"0 5%":"10px 0"};
  transition: all 0.8s;
  display: flex;
  flex-direction: ${e=>e.isNormalCarousel?"column":"row"};
  justify-content: center;
  align-items: center;
  overflow: visible;
  position: relative;
  @media (min-width: 1024px) {
    min-height: ${e=>e.isNormalCarousel?e.squareDimension?"50vh":"65vh":"unset"};
    margin-top: ${e=>e.isNormalCarousel?"90px":"65px"};
  }
`),ct=r.Ay.div`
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
`,pt=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position: relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
`,ut=r.Ay.div`
  height: 100%;
  width: 100%;
  min-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: top;
  flex-shrink: 0;
`,xt=r.Ay.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`,ht=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,gt=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${ht} 1s linear infinite; /* Apply animation */
`,mt=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,ft=r.Ay.img`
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
`,vt=r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,bt=(0,r.Ay)(nt.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
`,yt=(0,r.Ay)(nt.m6W)`
  font-size: 26px;
  padding: 8px;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  left: 4%;
  top: 45%;
  z-index: 20;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    left: 27%;
  }
`,wt=(0,r.Ay)(nt.OQo)`
  font-size: 26px;
  padding: 8px;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  right: 4%;
  top: 45%;
  z-index: 20;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    right: 27%;
  }
`,jt=r.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${vt} 0.4s ease-in-out;
`,$t=r.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,Ct=r.i7`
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
`,At=r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${Ct} 1s ease-in-out;
`,kt=(r.Ay.div`
  width:90%;
  /* height: ${e=>e.CloseAnimation?"45vh":"25vh"}; */
  height: ${e=>e.squareDimension?"45vh":"60vh"};

  border-radius:40px;
  margin-top: 0px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${st} 0.4s;
  @media (min-width: 1024px) {
    height: 70vh;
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
`),zt=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,St=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${kt} 0.8s ease-in-out;

`,Lt=r.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;
  flex-direction: column;
  /* align-items: center; */
  position: relative;
  margin-top: 20px;
  padding-bottom: 10vh;
  color: ${e=>e.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
    /* background-color: red; */
`,_t=r.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:${e=>"en"==e.activeLanguage?"left":"right"} ;
  opacity: 1;
  margin-top: 5px;
`,Tt=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,It=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,Et=r.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,Nt=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,Pt=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Ft=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Mt=r.Ay.div`
  width: 100%;
  position: fixed;
  bottom: 0;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Ft} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};

  display: ${e=>e.CloseAnimation?"flex":"none"};
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1); /* Slight shadow on the top */
  padding-bottom: 10px;
  margin-top: 30px;
  @media (min-width: 1024px) {
        width: 50%;
    }
`,Rt=r.Ay.button`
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
`,Dt=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Ot=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,Ut=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Bt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,qt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,Wt=r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,Yt=r.Ay.div`
  display: flex;
 align-items: center;
 justify-content: center;
 height: 27px;
 width: 27px;
 border-radius: 50%;
 position: fixed;
  z-index: 8;
  top: 30px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};
  right: 30px;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${Wt} 0.4s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,Vt=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`,Ht=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,Xt=r.Ay.input`
background-color: transparent;
border: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.8)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.8)`)):o}};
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

`,Kt=r.Ay.button`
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
`,Jt=r.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
`,Qt=r.Ay.button`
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
`,Zt=r.Ay.img`
  max-width: 95vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var Gt=o(86001);const eo=r.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display: flex;
`,to=r.Ay.div`
display: flex;
flex-direction: row;
`,oo=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,io=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,no=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,ro=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,ao=r.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,lo=r.Ay.span`
position: absolute;
left: 0;

`,so=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,co=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${so}  linear infinite ;
    position: absolute;
`;function po(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,Y.jsxs)(eo,{CloseAnimation:i,children:[(0,Y.jsxs)(to,{children:[(0,Y.jsx)(oo,{carouselIndex:t,children:(0,Y.jsx)(io,{})}),o.map((e=>(0,Y.jsx)(no,{children:(0,Y.jsx)(ro,{})})))]}),!n&&(0,Y.jsxs)(ao,{children:[(0,Y.jsx)(lo,{children:"Swipe"}),(0,Y.jsx)(co,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const uo=r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,xo=(r.Ay.label`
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
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),ho=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,go=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,mo=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(at().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.1)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.1)`)):t}};
  font-size:10px;

`,fo=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,vo=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 8px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);var bo=o(71481),yo=o(41235);function wo(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,Y.jsxs)(xo,{index:r,children:[(0,Y.jsx)(uo,{children:t.label}),t.values.map((e=>(0,Y.jsxs)(go,{children:[s.some((t=>t===e.label))?(0,Y.jsx)(fo,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,Y.jsx)(yo.RXm,{size:"15px"})}):(0,Y.jsx)(mo,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,Y.jsx)(bo.OiG,{})}),(0,Y.jsx)(ho,{children:e.label})]}))),(c=a,c in l?(0,Y.jsx)(vo,{children:"This field is required"}):null)]});var c}const jo=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 10px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,$o=r.Ay.div`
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
`,Co=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Ao=r.Ay.ul`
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

`,ko=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,zo=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,So=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Lo=r.Ay.div`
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
`,_o=(r.Ay.label`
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

`);function To(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;console.log(s),console.log(d);const[c,p]=(0,i.useState)(!1),[u,x]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),h=(0,i.useRef)(null),g=e=>{x(e.label),p(!1),r(o.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,Y.jsxs)(jo,{ref:h,index:l,children:[(0,Y.jsx)(uo,{children:o.label}),o.data.values.length>8?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)($o,{onClick:()=>p((e=>!e)),children:[u||a,(0,Y.jsx)(Co,{className:c?"up":"",children:"\u25bc"})]}),(0,Y.jsx)(Ao,{isOpen:c,children:o.data.values.map(((e,t)=>(0,Y.jsx)(ko,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(zo,{children:o.data.values.map(((e,t)=>(0,Y.jsx)(So,{children:(0,Y.jsx)(Lo,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,Y.jsx)(_o,{children:"This field is required"}):null)]});var f}const Io=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Eo=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,No=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Po=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Fo=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Mo=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Ro(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,Y.jsxs)(Io,{index:r,children:[(0,Y.jsx)(uo,{children:t.label}),t.values.map((e=>(0,Y.jsxs)(No,{children:[(0,Y.jsx)(Po,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,Y.jsx)(Fo,{selected:s.label==e.label})}),(0,Y.jsx)(Eo,{children:e.label})]}))),(c=a,c in l?(0,Y.jsx)(Mo,{children:"This field is required"}):null)]});var c}function Do(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,finalDiscount:l,formErrors:s}=e;(0,i.useEffect)((()=>{c(r)}),[r]);const d=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,Y.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return console.log(e.key),(0,Y.jsx)(wo,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"select":return console.log(e.key),(0,Y.jsx)(To,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"radio":return(0,Y.jsx)(Ro,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});default:return null}})(e,t)))})}var Oo=o(59162),Uo=o(405),Bo=o(5633),qo=o(73556),Wo=(o(20965),o(16104)),Yo=o(88620),Vo=o(57526);o(44014),o(70045),o(5084);const Ho=o(34304);function Xo(e){var t,o,n,r,a,s,d,c,p,u,x,h,g,m,f;let{activePlate:v,setactivePlate:b,menu:y,plates:w,productPositions:j,categories:$,activeCategoryId:C,setSearchParams:A,searchParams:L}=e;const{restaurantName:T}=(0,z.g)(),I=window.location.hostname.split(".")[0],E="menugic"!==I&&"localhost"!==I&&"www"!==I&&"api"!==I&&"staging-api"!==I?I:T,N=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[E]})),P=$.find((e=>e.id==C)),{response:F}=(0,Wo.$)({productId:null===(t=w[v])||void 0===t?void 0:t.id});(0,i.useEffect)((()=>{var e;let t=null;var o,i;Ho.isEmpty(null===(e=w[v])||void 0===e?void 0:e.form_json)||(t=Ho.isEmpty(JSON.parse(null===(o=w[v])||void 0===o?void 0:o.form_json))?null===P||void 0===P?void 0:P.form_json:null===(i=w[v])||void 0===i?void 0:i.form_json);if(Ho.isEmpty(t))R({});else{var n;const e=JSON.parse(t);if(R(e),2===(null===e||void 0===e?void 0:e.version)&&(null===e||void 0===e||null===(n=e.sizes)||void 0===n?void 0:n.length)>0){var r;const t=parseFloat(null===(r=w[v])||void 0===r?void 0:r.en_price)||0,o=e.sizes.find((e=>"absolute"===e.priceMode&&Number(e.priceModifier)===t));O((()=>({...(0,qo.KE)(),sizeId:o?o.id:e.sizes[0].id})))}}}),[N.activeLanguage]);const[M,R]=(0,i.useState)({}),[D,O]=(0,i.useState)({}),[U,B]=(0,i.useState)({}),q=(0,k.wA)(),[V,H]=(0,i.useState)(1),[X,K]=(0,i.useState)(!1),J=(0,i.useRef)(null),[Q,Z]=(0,i.useState)(!1),[G,ee]=(0,i.useState)(1),[te,oe]=(0,i.useState)({x:0,y:0}),[ie,ne]=(0,i.useState)(!1),re=(0,i.useRef)(null),ae=(0,i.useRef)(null),le=(0,i.useRef)(0);let se;se=0===parseFloat(P.discount)?parseFloat(w[v].discount):parseFloat(P.discount);const de=(null===(o=w[v])||void 0===o?void 0:o.en_price)||"0",ce=de.includes(".")?parseFloat(de).toFixed(2):parseFloat(de).toFixed(0),[pe,ue]=(0,i.useState)(ce),[xe,he]=(0,i.useState)(""),ge=(0,i.useRef)(!1),me=e=>{!ge.current&&_e||ue(e)},[fe,ve]=(0,i.useState)(!0),[be,ye]=(0,i.useState)(0),we=()=>{setTimeout((()=>{b(null),document.body.style.overflow="auto"}),700),ve(!1),L.delete("productId"),A(L)},[je,$e]=(0,i.useState)(!1),Ce=()=>{K(!0),ye(be+1)},Ae=()=>{K(!0),ye(be-1)},ke=(0,i.useRef)(null),[ze,Se]=(0,i.useState)(null),Le=()=>{ee(1),oe({x:0,y:0}),Z(!0)};(0,i.useEffect)((()=>{const e=()=>{we()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const _e=2===(null===M||void 0===M?void 0:M.version)&&Array.isArray(null===M||void 0===M?void 0:M.sizes);const Te=null!==N&&void 0!==N&&N.logoURL?(0,W.V)(N.logoURL):null;let Ie=[...null!==(n=null===(r=w[v])||void 0===r?void 0:r.images)&&void 0!==n?n:[]];0===Ie.length&&Te&&(Ie=[{id:"fallback-logo",url:N.logoURL,isFallback:!0}]);const Ee=Ie.findIndex((e=>{var t;return e.id===(null===(t=w[v])||void 0===t?void 0:t.new_cover_id)}));if(Ee>0){const[e]=Ie.splice(Ee,1);Ie.unshift(e)}const[Ne,Pe]=(0,i.useState)({}),Fe=e=>{Pe((t=>({...t,[e]:!0})))},Me="en"===(null===N||void 0===N?void 0:N.activeLanguage)?null===(a=w[v])||void 0===a?void 0:a.en_description:null===(s=w[v])||void 0===s?void 0:s.ar_description,Re=(0,ot.Q)(null===N||void 0===N?void 0:N.currency);let De=JSON.parse(N.features);const Oe=Boolean(null===(d=w[v])||void 0===d?void 0:d.out_of_stock)||1===Number(null===(c=w[v])||void 0===c?void 0:c.out_of_stock),Ue=(0,S.Ah)(w[v],$||(null===N||void 0===N?void 0:N.categories)),Be=(null===N||void 0===N?void 0:N.product_details_carousel_style)||"normal";return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(lt,{CloseAnimation:fe,children:[(0,Y.jsx)($t,{CloseAnimation:fe,children:(0,Y.jsx)(At,{children:"en"==N.activeLanguage?null===y||void 0===y?void 0:y.en_category:null===y||void 0===y?void 0:y.ar_category})}),(0,Y.jsx)(dt,{squareDimension:null===(p=w[v])||void 0===p?void 0:p.square_dimension,CloseAnimation:fe,isNormalCarousel:"normal"===Be,children:1===Ie.length?(0,Y.jsx)(pt,{carouselIndex:0,children:(0,Y.jsx)(ut,{children:(0,Y.jsxs)(xt,{children:[!Ne[0]&&(0,Y.jsx)(mt,{children:(0,Y.jsx)(gt,{})}),(0,Y.jsx)(ft,{src:Ie[0].url?(0,W.V)(Ie[0].url):Te||"",onLoad:()=>Fe(0),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[0],alt:"Image 0"}),(0,Y.jsx)(Kt,{onClick:Le,children:(0,Y.jsx)(_.gff,{})})]})})}):"normal"===Be?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(yt,{CloseAnimation:fe,onClick:()=>{K(!0),0!==be&&Ae()}}),(0,Y.jsx)(wt,{CloseAnimation:fe,onClick:()=>{K(!0),Ie.length>be+1&&Ce()}}),(0,Y.jsx)(pt,{carouselIndex:be,ref:ke,onTouchStart:e=>{Se(e.touches[0].clientX)},onTouchMove:e=>{if(ze){const t=e.touches[0].clientX-ze;t>5?0!==be&&Ae():t<-5&&Ie.length>be+1&&Ce(),Se(null)}},children:Ie.map(((e,t)=>(0,Y.jsx)(ut,{children:(0,Y.jsxs)(xt,{children:[!Ne[t]&&(0,Y.jsx)(mt,{children:(0,Y.jsx)(gt,{})}),(0,Y.jsx)(ft,{src:Ne[t]||t===be?e.url?(0,W.V)(e.url):Te||"":"",onLoad:()=>Fe(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[t],alt:`Image ${t}`}),be===t&&(0,Y.jsx)(Kt,{onClick:Le,children:(0,Y.jsx)(_.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Be?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(yt,{CloseAnimation:fe,onClick:()=>J.current&&J.current.slidePrev()}),(0,Y.jsx)(ct,{children:(0,Y.jsx)(Yo.RC,{modules:[Vo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{J.current=e},onSlideChange:e=>{ye(e.realIndex),K(!0)},children:Ie.map(((e,t)=>(0,Y.jsx)(Yo.qr,{children:(0,Y.jsxs)(xt,{children:[!Ne[t]&&(0,Y.jsx)(mt,{children:(0,Y.jsx)(gt,{})}),(0,Y.jsx)(ft,{src:Ne[t]||t===be?e.url?(0,W.V)(e.url):Te||"":"",onLoad:()=>Fe(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[t],$cardSlide:!0,alt:`Image ${t}`}),be===t&&(0,Y.jsx)(Kt,{onClick:Le,children:(0,Y.jsx)(_.gff,{})})]})},e.id||t)))},null===(u=w[v])||void 0===u?void 0:u.id)}),(0,Y.jsx)(wt,{CloseAnimation:fe,onClick:()=>J.current&&J.current.slideNext()})]}):(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(ct,{children:(0,Y.jsx)(Yo.RC,{onSwiper:e=>{J.current=e},onSlideChange:e=>{ye(e.realIndex),K(!0)},modules:[Vo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:Ie.map(((e,t)=>(0,Y.jsx)(Yo.qr,{children:(0,Y.jsxs)(xt,{children:[!Ne[t]&&(0,Y.jsx)(mt,{children:(0,Y.jsx)(gt,{})}),(0,Y.jsx)(ft,{src:Ne[t]||t===be?e.url?(0,W.V)(e.url):Te||"":"",onLoad:()=>Fe(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[t],$cardSlide:!0,alt:`Image ${t}`}),be===t&&(0,Y.jsx)(Kt,{onClick:Le,children:(0,Y.jsx)(_.gff,{})})]})},e.id||t)))},null===(x=w[v])||void 0===x?void 0:x.id)})})}),1!==Ie.length&&(0,Y.jsx)(po,{images:Ie,carouselIndex:be,CloseAnimation:fe,carouselSwiped:X}),(0,Y.jsx)(zt,{children:(0,Y.jsx)(St,{children:(0,Y.jsxs)(Lt,{CloseAnimation:fe,activeLanguage:N.activeLanguage,children:[(0,Y.jsx)(_t,{activeLanguage:N.activeLanguage,children:"en"==N.activeLanguage?null===(h=w[v])||void 0===h?void 0:h.en_name:null===(g=w[v])||void 0===g?void 0:g.ar_name}),!Ho.isEmpty(null===(m=w[v])||void 0===m?void 0:m.en_price)&&(0,Y.jsxs)(Et,{children:[(0,Y.jsx)(Nt,{activeLanguage:N.activeLanguage,discounted:0!=se,children:(0,Ze.T)(pe,Re)}),0!=se&&(0,Y.jsx)(Pt,{activeLanguage:N.activeLanguage,children:(0,Ze.T)(pe*(1-parseFloat(se)/100),Re)})]}),!Ho.isEmpty(Me)&&(0,Y.jsx)(Tt,{activeLanguage:N.activeLanguage,dangerouslySetInnerHTML:{__html:Me}}),(Oe||Ue)&&(0,Y.jsx)(It,{children:Ue?(0,S.YO)(N.activeLanguage):"en"===N.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,Y.jsx)(Bo.A,{macros:null===(f=w[v])||void 0===f?void 0:f.macros,activeLanguage:null===N||void 0===N?void 0:N.activeLanguage}),_e&&(0,Y.jsx)(Oo.A,{options:M,formData:D,setFormData:O,formErrors:U,activeLanguage:N.activeLanguage,basePrice:ce,onPriceChange:me,onUserSizeChange:()=>{ge.current=!0}}),!_e&&(null===M||void 0===M?void 0:M.components)&&(0,Y.jsx)(Do,{formSchema:M,onPriceChange:me,formData:D,setFormData:O,basePrice:ce,formErrors:U}),(0,Y.jsxs)(Vt,{activeLanguage:N.activeLanguage,children:[(0,Y.jsx)(Ht,{children:"en"==N.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,Y.jsx)(Xt,{activeLanguage:N.activeLanguage,onChange:e=>he(e.target.value),placeholder:"en"==N.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),(null===De||void 0===De?void 0:De.cart)&&!Oe&&!Ue&&(0,Y.jsxs)(Mt,{CloseAnimation:fe,children:[(0,Y.jsxs)(Ot,{CloseAnimation:fe,children:[(0,Y.jsx)(Ut,{onClick:()=>{H(V+1)},children:"+"}),(0,Y.jsx)(qt,{children:V}),(0,Y.jsx)(Bt,{onClick:()=>{V>1&&H(V-1)},children:"-"})]}),(0,Y.jsxs)(Rt,{onClick:()=>{if(Ue)return;if(_e){var e;const t={};if((null===(e=M.sizes)||void 0===e?void 0:e.length)>0&&(null===D||void 0===D||!D.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void B(t)}else if("{}"!==JSON.stringify(M)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(M,D);if(Object.keys(e).length>0)return void B(e)}let t=(_e?parseFloat((0,Uo.$)(ce,M,D)):parseFloat(pe))*(1-parseFloat(se)/100);setTimeout((()=>{b(null),document.body.style.overflow="auto"}),800),q((0,Gt.bE)(E,w[v],V,D,t,xe)),ve(!1),H(1),B({})},children:["en"==N.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,Y.jsx)(Dt,{children:(0,Ze.T)(V*((_e?parseFloat((0,Uo.$)(ce,M,D)):pe)*(1-parseFloat(se)/100)),Re)})]})]}),(null===De||void 0===De?void 0:De.cart)&&Ue&&(0,Y.jsx)(Mt,{CloseAnimation:fe,children:(0,Y.jsx)(Rt,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,S.YO)(N.activeLanguage)})})]}),(0,Y.jsx)(jt,{onClick:we,CloseAnimation:fe,children:(0,Y.jsx)(bt,{})}),(0,Y.jsx)(Yt,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),$e(!0),setTimeout((()=>{$e(!1)}),4e3)},CloseAnimation:fe,children:je?(0,Y.jsx)(yo.RXm,{}):(0,Y.jsx)(bo.zU_,{})}),Q&&(0,Y.jsxs)(Jt,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;ae.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-le.current<300&&(ee((e=>e>1?1:2.5)),oe({x:0,y:0})),le.current=t,re.current={x:e.touches[0].clientX,y:e.touches[0].clientY},ne(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(ae.current){const e=i/ae.current;ee((t=>Math.min(Math.max(t*e,1),5)))}ae.current=i}else if(1===e.touches.length&&ie&&G>1){const t=e.touches[0].clientX-re.current.x,o=e.touches[0].clientY-re.current.y;oe((e=>({x:e.x+t,y:e.y+o}))),re.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{ae.current=null,ne(!1)},children:[(0,Y.jsx)(Qt,{onClick:()=>Z(!1),children:(0,Y.jsx)(l.$8F,{})}),(0,Y.jsx)(Zt,{src:(()=>{const e=Ie[be];return e?e.url?(0,W.V)(e.url):Te||"":""})(),style:{transform:`scale(${G}) translate(${te.x/G}px, ${te.y/G}px)`},alt:"Zoom"})]})]})}var Ko=o(9328),Jo=o(32415),Qo=o(73422);const Zo=o(34304);function Go(e){var t,o,n;let{menu:r,activeCategory:a,showPopup:l,searchText:s,carouselPosition:d,setcarouselPosition:c,setactiveCategory:p,categories:u,menuMode:x}=e;const[h,g]=(0,i.useState)(null),[m,f]=(0,fe.ok)(),{restaurantName:v}=(0,z.g)(),b=window.location.hostname.split(".")[0],y="menugic"!==b&&"localhost"!==b&&"www"!==b&&"api"!==b&&"staging-api"!==b?b:v,w=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y].activeLanguage})),j=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y]})),$=(0,k.wA)(),[C,A]=(0,i.useState)((()=>new Set)),_=(0,i.useCallback)((async()=>{const e=(0,tt.wU)(y);if(e)try{const{data:t}=await ve.A.get(et.Vb,{headers:{Authorization:`Bearer ${e}`}}),o=(Array.isArray(t)?t:[]).map((e=>e.id));A(new Set(o))}catch{A(new Set)}else A(new Set)}),[y]);(0,i.useEffect)((()=>{_()}),[_]);const[T,I]=(0,i.useState)([]),[E,N]=(0,i.useState)([]),P=(0,i.useRef)(),F=(0,i.useRef)(),M="all-items"===a,R=(null===j||void 0===j?void 0:j.all_items_style)||"grid",D=a&&!M?String(a):null,{data:O,fetchNextPage:U,hasNextPage:B,isFetchingNextPage:q}=(0,Ko.w)(D,x),{data:V,fetchNextPage:H,hasNextPage:X,isFetchingNextPage:K}=(0,Jo.u)(M?null===j||void 0===j?void 0:j.id:null,x),J=(null===V||void 0===V||null===(t=V.pages)||void 0===t?void 0:t.flat())||[],Q=()=>{const e=null===E||void 0===E?void 0:E.map((e=>{if(e.current){var t;const o=null===(t=e.current)||void 0===t?void 0:t.getBoundingClientRect();return{x:o.left,y:o.top,width:o.width}}return null}));I(e)};(0,i.useEffect)((()=>{m.get("productId")&&g(null)}),[m]),(0,i.useEffect)((()=>{Q()}),[E]),(0,i.useEffect)((()=>{var e;if(r&&null!==a&&(null===O||void 0===O||null===(e=O.pages)||void 0===e?void 0:e.flat().length)>0){var t,o;const e=null===O||void 0===O||null===(t=O.pages)||void 0===t||null===(o=t.flat())||void 0===o?void 0:o.filter((e=>e["en"===w?"en_name":"ar_name"].toLowerCase().includes(s.toLowerCase()))).map((()=>i.createRef()));N(e)}}),[r,a,s,O]),(0,i.useEffect)((()=>{const e=()=>{Q()};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[E]),(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e[0].isIntersecting&&B&&!q&&U()}),{threshold:.1});return P.current&&e.observe(P.current),()=>{P.current&&e.unobserve(P.current)}}),[B,q,U]),(0,i.useEffect)((()=>{if(!M)return;const e=new IntersectionObserver((e=>{e[0].isIntersecting&&X&&!K&&H()}),{threshold:.2});return F.current&&e.observe(F.current),()=>{F.current&&e.unobserve(F.current)}}),[H,X,M,K]);const Z=(null===O||void 0===O||null===(o=O.pages)||void 0===o||null===(n=o.flat())||void 0===n?void 0:n.filter((e=>!(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))&&e["en"===w?"en_name":"ar_name"].toLowerCase().includes(s.toLowerCase()))))||[],G=i.useMemo((()=>{if(!M)return[];return(u||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((e=>{const t=J.filter((t=>{if(Boolean(null===t||void 0===t?void 0:t.hide)||1===Number(null===t||void 0===t?void 0:t.hide))return!1;if(t.category_id!=e.id)return!1;const o=t["en"===w?"en_name":"ar_name"]||"";return!s||function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").toLowerCase().includes(s.toLowerCase())}(o)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:e,items:t}})).filter((e=>e.items.length>0))}),[w,J,u,M,s]);console.log(Z);const[ee,te]=(0,i.useState)(d),[oe,ie]=(0,i.useState)(!1),[ne,re]=(0,i.useState)(u.length<4?3:4);(0,i.useRef)(0),(0,i.useRef)(0);return(0,i.useEffect)((()=>{te(u.findIndex((e=>e.id==a)))}),[a]),(0,i.useEffect)((()=>{M&&g(null)}),[M]),(0,Y.jsx)(be,{activeCategory:a,children:M?(0,Y.jsxs)(we,{children:[G.map((e=>(0,Y.jsxs)(je,{children:[(0,Y.jsxs)($e,{activeLanguage:w,children:["en"===w?e.category.en_category:e.category.ar_category,(0,S.$1)(e.category)&&(0,Y.jsx)(L.MV,{lang:w,style:{marginInlineStart:8}})]}),"list"===R?(0,Y.jsx)(Le,{children:e.items.map(((e,t)=>{var o,i,n,r;const a=u.find((t=>t.id==e.category_id));let l;l=a&&0!==parseFloat(a.discount||0)?parseFloat(a.discount||0):parseFloat(e.discount||0);const s=Ge(e,x),d=0!==l?s*(1-parseFloat(l)/100):s,c=(0,ot.Q)(null===j||void 0===j?void 0:j.currency),p=null!==(o=null===(i=e.images)||void 0===i?void 0:i.findIndex((t=>t.id==e.new_cover_id)))&&void 0!==o?o:0,h=null===(n=e.images)||void 0===n||null===(r=n[p])||void 0===r?void 0:r.url,g=JSON.parse((null===j||void 0===j?void 0:j.features)||"{}"),v=Boolean(null===e||void 0===e?void 0:e.out_of_stock)||1===Number(null===e||void 0===e?void 0:e.out_of_stock),b=(0,S.Ah)(e,u),C=!Zo.isEmpty(null===e||void 0===e?void 0:e.form_json)&&!Zo.isEmpty(JSON.parse((null===e||void 0===e?void 0:e.form_json)||"{}")),A=!Zo.isEmpty(null===a||void 0===a?void 0:a.form_json)&&!Zo.isEmpty(JSON.parse((null===a||void 0===a?void 0:a.form_json)||"{}")),k=C||A,z=t=>{if(t.preventDefault(),t.stopPropagation(),null===g||void 0===g||!g.cart||v||b)return;if(k){const t=new URLSearchParams(m);return t.set("productId",e.id),t.set("categoryId","all-items"),f(t),window.history.pushState({},"",`?${t.toString()}`),void(document.body.style.overflow="hidden")}const o=Ge(e,x)*(1-parseFloat(l)/100);$((0,Gt.bE)(y,e,1,{},o,"",x)),Qo.oR.success("en"===w?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")};return(0,Y.jsxs)(Fe,{children:[(0,Y.jsxs)(_e,{onClick:()=>{const t=new URLSearchParams(m);t.set("productId",e.id),t.set("categoryId","all-items"),f(t),window.history.pushState({},"",`?${t.toString()}`),document.body.style.overflow="hidden"},style:{cursor:"pointer"},children:[(0,Y.jsx)(Te,{children:h&&(0,Y.jsx)("img",{src:(0,W.V)(h),alt:"en"===w?e.en_name:e.ar_name})}),(0,Y.jsxs)(Ie,{activeLanguage:w,children:[(0,Y.jsx)(Ee,{children:"en"===w?e.en_name:e.ar_name}),s>0&&(0,Y.jsxs)(Ne,{activeLanguage:w,children:[0!==l&&(0,Y.jsx)(Pe,{children:(0,Ze.T)(s,c)}),(0,Y.jsx)("span",{children:(0,Ze.T)(d,c)})]})]})]}),((null===g||void 0===g?void 0:g.cart)||b)&&(v||b?(0,Y.jsx)(Se,{activeLanguage:w,children:b?(0,S.YO)(w):"en"===w?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,Y.jsx)(ze,{type:"button",onClick:z,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),z(e)},activeLanguage:w,title:"en"===w?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,Y.jsx)(bo._xK,{size:12})}))]},e.id)}))}):(0,Y.jsx)(ye,{$noMinHeight:!0,children:e.items.map(((t,o)=>(0,Y.jsx)(it,{index:o,plate:t,activePlate:null,setactivePlate:g,showPopup:l,setSearchParams:f,searchParams:m,activeCategoryId:e.category.id,categories:u,disableDetails:!1,menuMode:x,wishlistIds:C,onWishlistChange:_},t.id)))})]},e.category.id))),X&&(0,Y.jsx)("div",{ref:F,style:{height:"40px"}}),K&&(0,Y.jsx)(Ce,{children:(0,Y.jsxs)(Ae,{children:[(0,Y.jsx)(ke,{}),"en"===w?"Loading more...":"\u062c\u0627\u0631\u064a \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f..."]})})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(ye,{activePlate:h,children:[null===r||void 0===r?void 0:r.map(((e,t)=>{if(a==e.id)return(0,Y.jsxs)(Y.Fragment,{children:[Z.map(((e,t)=>(0,Y.jsx)(it,{index:t,plate:e,activePlate:h,setactivePlate:g,ref:E[t],showPopup:l,setSearchParams:f,searchParams:m,activeCategoryId:a,categories:u,menuMode:x,wishlistIds:C,onWishlistChange:_}))),(0,S.$1)(e)&&O&&!s&&0===(Z||[]).length&&(0,Y.jsx)(L.nE,{lang:w})]})})),(0,Y.jsx)("div",{ref:P,style:{height:"20px"}})]}),null!==h&&!m.get("productId")&&(0,Y.jsx)(Xo,{menu:null===r||void 0===r?void 0:r.find((e=>e.id===a)),activePlate:h,setactivePlate:g,plates:Z,productPositions:T,activeCategoryId:a,categories:u,setSearchParams:f,searchParams:m})]})})}var ei=o(76143);const ti=r.Ay.div`
position: fixed;
bottom: ${e=>"location"==e.showPopup?"0%":"-100%"};
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: all 0.8s ease-in-out;
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 5;
padding-bottom: 10vh;
`,oi=(r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),ii=r.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: 10vh;
`,ni=r.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,ri=(r.Ay.div`
display: flex;
  flex-direction: row;
  gap:10px;
  align-items: center;
  

`,r.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor}

`,r.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor};
 text-decoration: none;


`,(0,r.Ay)(a.meu)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,r.Ay)(nt.IW4)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(_.gwi)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(nt.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),ai=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,li=r.Ay.div`
width: 90%;
margin-top: 10px;

`,si=r.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,di=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,ci=(r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;

`,r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`),pi=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,ui=(0,r.Ay)(bo.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,xi=((0,r.Ay)(nt._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,r.Ay)(bo.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),hi=(0,r.Ay)(ei.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,gi=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,mi=r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,fi=(0,r.Ay)(_.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`,vi=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 50px;
gap:25px;
margin-top: 30px;
`,bi=r.Ay.button`
display: flex;
justify-content: center;
flex-direction: row;
align-items: center;
background-color:${e=>e.theme.mainColor} ;
width:${e=>"Call"==e.activeButton?"80%":"50%"};
height: 100%;
border:0;
color: ${e=>e.theme.popupbackgroundColor};
border-radius: 10px;
font-size: 18px;
gap:15px;
position: relative;
&:focus{
  outline: none;
}
/* overflow: hidden; */
transition: all 0.2s ease-in-out;
`,yi=r.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,wi=r.Ay.div`
position: absolute;
width:10%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,ji=r.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${yi} 0.5s ease-in-out infinite; /* Infinite animation */

 `,$i=r.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,Ci=r.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${$i} 0.5s ease-in-out;
 z-index: 4;

 `,Ai=r.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,ki=(0,r.Ay)(nt.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${Ai} 0.7s ease-in-out;

`,zi=r.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Si=r.Ay.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  border-radius: 4px;
  /* overflow-y: auto; */
  z-index: 1000;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 300px;
  background-color:${e=>e.theme.mainColor} ;
  color:${e=>e.theme.popupbackgroundColor};
  width: 100%;
  animation: ${zi} 1s ease-in-out;
  overflow: hidden;

`,Li=r.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: 17px;

`,_i=r.Ay.button`
display: flex;
justify-content: center;
flex-direction: row;
gap:15px;
align-items: center;
flex-direction: row;
background-color:transparent ;
width:${e=>"Message"==e.activeButton?"80%":"50%"};
height: 100%;
border:1px solid ${e=>e.theme.mainColor} ;
color: ${e=>e.theme.popupTextColor};
border-radius: 10px;
font-size: 18px;
&:focus{
  outline: none;
};
position: relative;
`,Ti=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Ii=r.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,Ei=r.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 50px;
`,Ni=r.Ay.div`
  display: flex;
  flex-direction: row;
  width: 15px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,Pi=(r.Ay.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${e=>e.theme.mainColor};
`,r.Ay.div`
  width: 5px;
  height: 5px;
  position: absolute;
  border-radius: 50%;
  background-color: ${e=>e.theme.popupbackgroundColor};
`,r.Ay.a`
 font-size:15px;
 font-weight: 300;
 flex: 1;
 color: ${e=>e.theme.popupTextColor};
 display: flex;
 align-items: center;
 margin-left: 20px;
 height: 100%;

 `),Fi=r.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Mi=r.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Ri=o(72599),Di=o(67059);function Oi(e){var t,o,n,r;let{restaurant:l,showPopup:s,popupHandler:d}=e;const{restaurantName:c}=(0,z.g)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:c,x=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u].activeLanguage})),[h,g]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{d(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,Y.jsxs)(ti,{showPopup:s,children:[(0,Y.jsx)(ri,{onClick:()=>{d(null)}}),(0,Y.jsx)(ii,{children:(0,Y.jsx)(oi,{children:(m=null===l||void 0===l?void 0:l.name,m.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,Y.jsxs)(vi,{children:[(0,Y.jsx)(bi,{activeButton:h,onClick:()=>{g("Call"==h?"":"Call")},children:"Call"!==h?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ri._Xz,{size:"25px"}),"en"==x?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Si,{activeButton:h,children:null===l||void 0===l||null===(t=l.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,Y.jsx)(Li,{children:(0,Y.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,Y.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,Y.jsx)(wi,{activeButton:h,children:(0,Y.jsx)(ji,{activeButton:h})}),(0,Y.jsx)(Ci,{activeButton:h,children:"en"==x?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,Y.jsx)(ki,{activeButton:h})]})}),(0,Y.jsx)(_i,{activeButton:h,onClick:()=>{g("Message"==h?"":"Message")},children:"Message"!==h?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(bo.EcP,{size:"25px"}),"en"==x?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Si,{activeButton:h,children:null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.map((e=>(0,Y.jsx)(Li,{children:(0,Y.jsxs)("a",{href:`https://wa.me/${(0,Di.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===l||void 0===l?void 0:l.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,Y.jsx)(wi,{activeButton:h,children:(0,Y.jsx)(ji,{activeButton:h})}),(0,Y.jsx)(Ci,{activeButton:h,children:"en"==x?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,Y.jsx)(ki,{activeButton:h})]})})]}),(0,Y.jsxs)(ni,{children:[(null===l||void 0===l||null===(n=l.branches)||void 0===n?void 0:n.name)&&(0,Y.jsx)(Ti,{children:"Branches"}),(0,Y.jsx)(Ii,{children:null===l||void 0===l||null===(r=l.branches)||void 0===r?void 0:r.map(((e,t)=>{var o;return e.name&&(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsxs)(Ei,{children:[t!==(null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.length)-1&&(0,Y.jsx)(Fi,{index:t,children:(0,Y.jsx)(Mi,{})}),(0,Y.jsx)(Ni,{children:(0,Y.jsx)(a.sIY,{})}),(0,Y.jsx)(Pi,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,Y.jsx)(li,{children:(0,Y.jsx)(ai,{children:"en"==x?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,Y.jsxs)(si,{children:[l.socialMedia.find((e=>"Instagram"==e.platform))&&(0,Y.jsx)(di,{href:`https://${l.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,Y.jsx)(xi,{})}),l.socialMedia.find((e=>"Facebook"==e.platform))&&(0,Y.jsx)(pi,{href:`https://${l.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,Y.jsx)(ui,{})}),l.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,Y.jsx)(ci,{href:`https://${l.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,Y.jsx)(hi,{})})]}),(0,Y.jsxs)(gi,{children:["Copyright",(0,Y.jsx)(fi,{})," ",(new Date).getFullYear()," "," ",(0,Y.jsx)(mi,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var m}const Ui=r.Ay.div`
position: fixed;
bottom: 0;
left: 0;
right: 0;
min-height: 45vh;
max-height: 95vh;
overflow-y: auto;
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: transform 0.8s ease-in-out;
transform: translateY(${e=>"cart"==e.showPopup?"0%":"100%"});
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 1500;
padding-bottom: 20px;
`,Bi=((0,r.Ay)(nt.WQq)`
font-size: 20px;
position: fixed;
top: 24px;
right: 24px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}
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

`,r.Ay.div`
width: 90%;
display: flex;
flex-direction: column;
`,r.Ay.div`
font-size: 25px;
font-weight:600;
margin-top:40px;
color: ${e=>e.theme.popupTextColor};

`,r.Ay.div`
height: 0.25px;
width: 100%;
background-color: ${e=>e.theme.popupTextColor};
opacity: 0.1;
margin-top:10px;

`,r.Ay.div`
max-height: 35vh;
width: 100%;
overflow: scroll;
margin-top: 20px;

`,r.Ay.div`
height: 35vh;
width: 100%;
display: flex;
justify-content: center;
align-items: center;
color:${e=>e.theme.popupTextColor};
font-size: 18px;
`);r.Ay.div`
width: 100%;
display: flex;
flex-direction: row;
height: 11vh;
margin-top: 1vh;
position: relative;

`,r.Ay.div`
flex: 1;
display: flex;
justify-content: center;
`,r.Ay.img`
width: 70%;
height: 100%;
object-fit: cover;
border-radius: 3px;
`,r.Ay.div`
flex: 1;
display: flex;
flex-direction: column;
gap:2px;
`,r.Ay.div`
flex: 1;
display: flex;
align-items: flex-end;
justify-content: flex-end;


`,r.Ay.div`
width: 50%;
display: flex;
flex-direction: row;
height: 20px;
background-color:${e=>e.theme.mainColor};
color:${e=>e.theme.popupbackgroundColor};
border-radius: 20px;
margin-right: 20px;
margin-bottom: 10px;

`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,r.Ay.span`
font-size: 13px;
font-weight: 500;
color:${e=>e.theme.popupTextColor};

`,r.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;


`,r.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;
margin-top: 30px;


`,r.Ay.button`
outline: none;
border: 0;
cursor: pointer;
color: ${e=>e.theme.backgroundColor};
width: 100%;
margin-top: 10px;
background-color: ${e=>e.theme.mainColor};
border-radius: 20px;
padding-top: 8px;
padding-bottom: 8px;

`,(0,r.Ay)(_.pS_)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`;var qi=o(29334),Wi=o(81926),Yi=o(3454),Vi=o(7966);const Hi=r.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,Xi=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ki=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 380px;
  overflow-y: auto;
  padding-bottom: 12px;
  flex: 1;
  min-height: 0;
  padding-right: 4px;
  scrollbar-gutter: stable;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
    border-radius: 4px;
  }
`,Ji=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  background: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  border-radius: 14px;
  position: relative;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  animation: ${Hi} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,Qi=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,Zi=r.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,Gi=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,en=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,tn=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,on=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,nn=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,rn=r.Ay.button`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  color: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  line-height: 1;
  flex-shrink: 0;

  &:hover {
    transform: scale(1.15);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  &:active {
    transform: scale(0.9);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,an=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,ln=r.Ay.button`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.45;
  transition: opacity 0.2s ease, color 0.2s ease, transform 0.2s ease;

  svg { font-size: 11px; }

  &:hover {
    opacity: 1;
    color: #e53935;
    transform: scale(1.15);
  }
  &:active {
    transform: scale(0.9);
  }
`,sn=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,dn="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",cn=r.Ay.span`
  ${dn}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,pn=r.Ay.span`
  ${dn}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,un=r.Ay.span`
  ${dn}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,xn=r.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,hn=r.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,gn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,mn=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,fn=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,vn=r.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,bn=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var yn=o(50074);const wn=["Size:","\u0627\u0644\u062d\u062c\u0645:"],jn=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],$n=["Remove:","\u0628\u062f\u0648\u0646:"];function Cn(e){let{restaurant:t,activeLanguage:o}=e;const i=(0,k.wA)(),{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,k.d4)((e=>e.cart[l]||[])),d=s.reduce(((e,t)=>e+t.price*t.quantity),0),c="ar"===o?"ar":"en",p=e=>{const t=(0,yn.qh)(e,c);if(!t.length)return null;const{sizeLabel:o,addonLabels:i,removalLabels:n,legacyLines:r}=function(e){const t={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let o=null;for(const i of e)"heading"===i.type?o=wn.includes(i.text)?"size":jn.includes(i.text)?"addons":$n.includes(i.text)?"removals":"legacy":"size"===o?t.sizeLabel=i.text:"addons"===o?t.addonLabels.push(i.text):"removals"===o?t.removalLabels.push(i.text):t.legacyLines.push(i.text);return t}(t),a=o||i.length||n.length;return(0,Y.jsxs)(Y.Fragment,{children:[a&&(0,Y.jsxs)(sn,{children:[o&&(0,Y.jsx)(cn,{children:"ar"===c?`\u0627\u0644\u062d\u062c\u0645: ${o}`:`Size: ${o}`}),i.map((e=>(0,Y.jsxs)(pn,{children:["+ ",e]},e))),n.map((e=>(0,Y.jsx)(un,{children:e},e)))]}),r.map(((e,t)=>(0,Y.jsx)(hn,{children:e},t)))]})},u=(0,ot.Q)(null===t||void 0===t?void 0:t.currency);if(0===s.length)return(0,Y.jsx)(Xi,{children:(0,Y.jsx)(bn,{children:"ar"===c?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const x=e=>{var t;const o=null===(t=e.images)||void 0===t?void 0:t[0];return o&&o.url?(0,W.V)(o.url):""};return(0,Y.jsx)(Xi,{children:(0,Y.jsxs)(Ki,{children:[s.map((e=>{const t="ar"===c?e.ar_name:e.en_name,o=(0,Ze.T)(e.price*e.quantity,u);return(0,Y.jsx)(Ji,{children:(0,Y.jsxs)(Qi,{children:[(0,Y.jsx)(Zi,{src:x(e),alt:t}),(0,Y.jsxs)(Gi,{children:[(0,Y.jsxs)(en,{title:t,children:[t,e.menuMode&&"both"!==e.menuMode&&(0,Y.jsx)("span",{style:{display:"inline-block",fontSize:"10px",fontWeight:600,padding:"2px 6px",borderRadius:"8px",marginLeft:"6px",marginRight:"6px",background:"dine_in"===e.menuMode?"#e8f5e9":"#e3f2fd",color:"dine_in"===e.menuMode?"#2e7d32":"#1565c0",verticalAlign:"middle"},children:"dine_in"===e.menuMode?"ar"===c?"\u0645\u0637\u0639\u0645":"Dine In":"ar"===c?"\u062a\u0648\u0635\u064a\u0644":"Delivery"})]}),p(e),e.instruction&&(0,Y.jsxs)(xn,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,Y.jsxs)(tn,{children:[(0,Y.jsx)(on,{children:o}),(0,Y.jsxs)(nn,{children:[(0,Y.jsx)(rn,{onClick:()=>{return t=e.uniqueId,void((o=e.quantity)>1&&i((0,Gt.v)(l,t,o-1)));var t,o},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,Y.jsx)(an,{children:e.quantity}),(0,Y.jsx)(rn,{onClick:()=>{return t=e.uniqueId,o=e.quantity,i((0,Gt.v)(l,t,o+1));var t,o},"aria-label":"increase quantity",children:"+"})]}),(0,Y.jsx)(ln,{onClick:()=>{return t=e.uniqueId,i((0,Gt.dt)(l,t));var t},"aria-label":"remove item",children:(0,Y.jsx)(bo.qbC,{})})]})]})},e.uniqueId)})),(0,Y.jsx)(n.o,{restaurant:t,activeLanguage:o}),(0,Y.jsx)(gn,{children:(0,Y.jsxs)(mn,{children:[(0,Y.jsx)(fn,{children:"ar"===c?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,Y.jsx)(vn,{children:(0,Ze.T)(d,u)})]})})]})})}var An=o(13491);const kn=r.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`;r.Ay.div`
  padding: 14px 16px;
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border: 2px solid ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  font-size: 16px;
  transition: all 0.2s ease;

`,r.Ay.ul`
  position: absolute;
  top: 135%;
  left: 0;
  width: 100%;
  max-height: ${e=>e.isOpen?"200px":"0px"};
  overflow-y: auto;
  border-radius: 10px;
  border: none;
  margin: 0;
  padding: 0;
  list-style: none;
  transition: all  0.2s ease-in-out ;
  z-index: 16;
  box-shadow: 0px 4px 9px rgba(0, 0, 0, 0.2);
  background-color:${e=>e.theme.categoryUnActive||"#ffffff"}; 

`,r.Ay.li`
  height: 50px;
  cursor: pointer;
  padding-left: 7px;
  padding-right: 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color 0.2s;
  background-color: ${e=>e.branchName==e.selectedBranch?e.theme.categoryUnActive||"#ffffff":e.disable?"rgba(0, 0, 0, 0.08)":"transparent"};
  color: ${e=>e.branchName==e.selectedBranch?e.theme.popupTextColor||"#00112b":e.disable?"#999":e.theme.popupTextColor||"#00112b"};

`,r.Ay.span`

`,r.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`;function zn(e){let{deliveryType:t,branches:o,selectedBranch:i,setSelectedBranch:n,setErrors:a,errors:l}=e;const s=(0,r.DP)(),d=(o||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===t}))),c={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:t.isDisabled?"#999":s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent",cursor:t.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,Y.jsx)(kn,{children:(0,Y.jsx)(An.Ay,{value:d.find((e=>{var t;return(null===(t=e.branch)||void 0===t?void 0:t.id)===(null===i||void 0===i?void 0:i.id)})),onChange:e=>{e&&!e.isDisabled&&(n(e.branch),a({...l,branch:""}))},options:d,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:c,formatOptionLabel:e=>(0,Y.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,Y.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===t&&(0,Y.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}const Sn=r.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,Ln=(r.Ay.div`
  padding: 14px 16px;
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border: 2px solid ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  font-size: 16px;
  transition: all 0.2s ease;

`,r.Ay.ul`
  position: absolute;
  top: 130%;
  left: 0;
  width: 100%;
  max-height: ${e=>e.isOpen?"220px":"0px"};
  overflow-y: auto;
  border-radius: 10px;
  border: none;
  margin: 0;
  padding: 0;
  list-style: none;
  transition: all  0.2s ease-in-out ;
  z-index: 10;
  box-shadow: 0px 4px 9px rgba(0, 0, 0, 0.2);
  background-color:${e=>e.theme.categoryUnActive||"#ffffff"}; 

`,r.Ay.li`
  height: 50px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
  background-color: ${e=>e.regionName==e.selectedRegion?e.theme.categoryUnActive||"#ffffff":"transparent"};
  color: ${e=>(e.regionName,e.selectedRegion,e.theme.popupTextColor||"#00112b")};
  &:hover {
    background-color: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  }
`,r.Ay.span`
width: 90%;
`,r.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`,r.Ay.div`
height: 70px;
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgb(0,0,0,0.2);
`),_n=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,Tn=r.Ay.input`
width: 100%;
  padding-left: 10px;
  border-radius: 5px;
  height: 60%;
  background-color:${e=>e.theme.popupbackgroundColor}; ;
  color: ${e=>e.theme.mainColor};
  border: 0;
  
  &:focus{
    outline: none;
  }
  &::placeholder{
    color: ${e=>e.theme.mainColor};
    font-size: 13px;

  }
`,In=(0,r.Ay)(m.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,En=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;r.Ay.div`
height: 100px;
display: flex;
align-items: center;
justify-content: center;
`,r.Ay.div`
  border: 3px solid ${e=>e.theme.popupbackgroundColor};
  border-left-color:${e=>e.theme.popupTextColor};; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${En} 1s linear infinite; /* Apply animation */
`;var Nn=o(89993);function Pn(e){var t;let{selectedBranch:o,selectedRegion:n,onRegionChange:a,setErrors:l,errors:s,onRegionsChange:d}=e;const c=(0,r.DP)(),[p,u]=(0,i.useState)(!1),[x,h]=(0,i.useState)(""),{response:g,isLoading:m}=(0,Nn.w)({branch_id:o.id,onSuccess:()=>{}});(0,i.useEffect)((()=>{var e;m||d((null===g||void 0===g||null===(e=g.data)||void 0===e?void 0:e.regions)||[])}),[m,g,d]),(0,i.useEffect)((()=>{a("")}),[o,a]);const f=((null===g||void 0===g||null===(t=g.data)||void 0===t?void 0:t.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=f.filter((e=>e.label.toLowerCase().includes(x.toLowerCase()))),b={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==s&&void 0!==s&&s.region?"rgba(255, 68, 68, 0.1)":c.mainColor?`${c.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:c.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:c.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:c.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:c.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:c.categoryUnActive||"#ffffff",border:`1px solid ${c.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:c.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?c.categoryUnActive||"#ffffff":t.isFocused?c.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!m&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Sn,{children:(0,Y.jsx)(An.Ay,{value:f.find((e=>e.value===n)),onMenuOpen:()=>u(!0),onMenuClose:()=>u(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),h(""),l({...s,region:""})},options:v,placeholder:"Select Region",styles:b,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),p&&(0,Y.jsx)(Ln,{children:(0,Y.jsxs)(_n,{children:[(0,Y.jsx)(Tn,{placeholder:"Search",value:x,onChange:e=>{h(e.target.value)}}),(0,Y.jsx)(In,{})]})})]})}const Fn=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Mn=r.Ay.div`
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
    border: 2px solid ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"} !important;
    background-color: ${e=>e.theme.categoryUnActive||"#ffffff"} !important;
    color: ${e=>e.theme.popupTextColor||"#00112b"} !important;
    font-size: 14px !important;
    transition: all 0.2s ease !important;
    
    &:hover {
      border-color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"} !important;
      box-shadow: 0 0 0 3px ${e=>e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"} !important;
    }
  }
  
  /* Enhance OptionsList styling */
  [class*="OptionsList"] {
    border-radius: 10px !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15) !important;
    border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"} !important;
  }
`,Rn=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,Dn=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,On=(r.Ay.select`
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  border: 2px solid
    ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 12px;
  padding-right: 36px;

  &:focus {
    box-shadow: 0 0 0 3px
      ${e=>e.hasError?"rgba(255, 68, 68, 0.1)":e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"};
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
  }

  &:hover {
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
  }

  option {
    padding: 10px;
    background: ${e=>e.theme.categoryUnActive||"#ffffff"};
    color: ${e=>e.theme.popupTextColor||"#00112b"};
    font-size: 14px;
  }
`,r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`);function Un(e){var t,o;let{formData:i,updateFormData:n,restaurant:a,errors:l,setErrors:s}=e;const d=(0,r.DP)();let c={};try{c=JSON.parse((null===a||void 0===a?void 0:a.features)||"{}")}catch(x){c={}}const p=[c.delivery_order&&{value:"Delivery",label:"Delivery"},c.takeaway_order&&{value:"TakeAway",label:"Take Away"},c.dinein_order&&{value:"DineIn",label:"Dine In"}].filter(Boolean),u={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:l.deliveryType?"#ff4444":d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(l.deliveryType?"rgba(255, 68, 68, 0.1)":d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:l.deliveryType?"#ff4444":d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,Y.jsxs)(Fn,{children:[(0,Y.jsx)(Rn,{children:"Select Order Type"}),(0,Y.jsx)(Dn,{children:"Choose how you would like to receive your order"}),(0,Y.jsxs)(Mn,{children:[(0,Y.jsx)(An.Ay,{value:p.find((e=>e.value===i.deliveryType)),onChange:e=>{var t;n({deliveryType:(null===e||void 0===e?void 0:e.value)||"",selectedBranch:(null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t[0])||null,selectedRegion:""}),s({})},options:p,placeholder:"Select Order Type",isSearchable:!1,styles:u,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"}),l.deliveryType&&(0,Y.jsx)(On,{children:l.deliveryType})]}),(null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t.length)>1&&!(()=>{var e;return null===a||void 0===a||null===(e=a.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,Y.jsxs)(Mn,{children:[(0,Y.jsx)(zn,{deliveryType:i.deliveryType,branches:null===a||void 0===a?void 0:a.branches,selectedBranch:i.selectedBranch,setSelectedBranch:e=>n({selectedBranch:e,selectedRegion:""}),setErrors:s,errors:l}),l.branch&&(0,Y.jsx)(On,{children:l.branch})]}),i.selectedBranch&&"Delivery"===i.deliveryType&&Array.isArray(i.regions)&&i.regions.length>0&&(0,Y.jsxs)(Mn,{children:[(0,Y.jsx)(Pn,{selectedRegion:i.selectedRegion,onRegionChange:e=>n({selectedRegion:e}),selectedBranch:1===(null===a||void 0===a||null===(o=a.branches)||void 0===o?void 0:o.length)?null===a||void 0===a?void 0:a.branches[0]:i.selectedBranch,setErrors:s,errors:l,onRegionsChange:e=>n({regions:e})}),l.region&&(0,Y.jsx)(On,{children:l.region})]})]})}var Bn=o(16106);const qn=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Wn=r.Ay.button`
  width: 100%;
  padding: 14px 16px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid
    ${e=>"current"===e.variant?e.theme.mainColor||e.theme.maincolor||"#007bff":e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  background: ${e=>"current"===e.variant?e.theme.mainColor||e.theme.maincolor||"#007bff":e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>"current"===e.variant?"#ffffff":e.theme.popupTextColor||"#00112b"};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  outline: none;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px
      ${e=>"current"===e.variant?"rgba(0, 123, 255, 0.3)":"rgba(0, 0, 0, 0.1)"};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  svg {
    font-size: 18px;
  }
`,Yn=r.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Vn=r.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,Hn=r.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,Xn=r.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,Kn=r.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function Jn(e){let{onLocationSelect:t,selectedLocation:o,hasError:i,googleMapsApiKey:n,activeLanguage:a="en"}=e;const l=(0,r.DP)();return n?(0,Y.jsx)(Bn.A,{apiKey:n,onLocationConfirm:t,selectedLocation:o,hasError:i,theme:l,activeLanguage:a}):(0,Y.jsx)(Qn,{onLocationSelect:t,selectedLocation:o,hasError:i})}function Qn(e){let{onLocationSelect:t,selectedLocation:o,hasError:n}=e;const[r,a]=(0,i.useState)(!1),[l,s]=(0,i.useState)("");return(0,Y.jsxs)(qn,{children:[(0,Y.jsxs)(Wn,{type:"button",onClick:()=>{navigator.geolocation?(a(!0),s(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:o,longitude:i}=e.coords,n={latitude:o,longitude:i,address:`${o.toFixed(6)}, ${i.toFixed(6)}`};t(n),a(!1)}),(()=>{s("Unable to retrieve your location. Please try again."),a(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):s("Geolocation is not supported by your browser")},disabled:r,variant:"current",children:[(0,Y.jsx)(bo.hO$,{}),r?"Getting Location...":"Use Current Location"]}),(0,Y.jsxs)(Wn,{type:"button",onClick:()=>{if(o){const e=`https://www.google.com/maps?q=${o.latitude},${o.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,Y.jsx)(bo.vq8,{}),o?"View on Map":"Select on Map"]}),o&&(0,Y.jsxs)(Yn,{children:[(0,Y.jsx)(Vn,{children:"Selected Location:"}),(0,Y.jsx)(Hn,{children:o.address||`${o.latitude}, ${o.longitude}`}),o.latitude&&o.longitude&&(0,Y.jsx)(Xn,{href:`https://www.google.com/maps?q=${o.latitude},${o.longitude}`,target:"_blank",rel:"noopener noreferrer",children:"Open in Google Maps"})]}),l&&(0,Y.jsx)(Kn,{children:l}),n&&!o&&(0,Y.jsx)(Kn,{children:"Please select a location"})]})}var Zn=o(58661);const Gn=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,er=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,tr=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,or=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,ir=r.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,nr=r.Ay.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  border: 2px solid
    ${e=>e.hasError?"#ff4444":e.theme.mainColor||"rgba(0, 0, 0, 0.1)"};
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  transition: all 0.2s ease;
  outline: none;

  &:focus {
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
    box-shadow: 0 0 0 3px
      ${e=>e.hasError?"rgba(255, 68, 68, 0.1)":e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"};
  }

  &::placeholder {
    color: ${e=>e.theme.popupTextColor||"#999"};
    opacity: 0.6;
  }
`,rr=r.Ay.textarea`
  width: 100%;
  min-width: 100%;
  min-height: 80px;
  height: ${e=>18*(e.rows||3)+24+4+"px"};
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.5;
  border: 2px solid
    ${e=>e.hasError?"#ff4444":e.theme.mainColor||"rgba(0, 0, 0, 0.1)"};
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  transition: all 0.2s ease;
  outline: none;
  resize: vertical;
  font-family: inherit;
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  overflow: auto;

  &:focus {
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
    box-shadow: 0 0 0 3px
      ${e=>e.hasError?"rgba(255, 68, 68, 0.1)":e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"};
  }

  &::placeholder {
    color: ${e=>e.theme.popupTextColor||"#999"};
    opacity: 0.6;
  }

  /* Ensure visibility on Android/Samsung devices */
  @media screen and (-webkit-min-device-pixel-ratio: 0) {
    -webkit-appearance: textarea;
    display: block !important;
  }
`,ar=r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,lr=r.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function sr(e){let{formData:t,updateFormData:o,errors:n,restaurantName:a,restaurant:l,activeLanguage:s="en"}=e;const d=(0,r.DP)(),[c,p]=(0,i.useState)([]),[u,x]=(0,i.useState)(!1),h=(0,i.useRef)(!1),g=(e,t)=>"ar"===s?t:e,m=(0,i.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,f=(0,i.useMemo)((()=>(0,Vi.u0)(l)),[l]),v=(0,i.useMemo)((()=>({control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[d]),b=(0,i.useMemo)((()=>[{value:"__manual__",label:0===c.length?g("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):g("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...c.map((e=>({value:String(e.id),label:`${e.label||g("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${g("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[c,s]),y=(0,i.useMemo)((()=>{if(null==t.selectedAddressId)return b[0]||null;const e=String(t.selectedAddressId);return b.find((t=>t.value===e))||b[0]||null}),[b,t.selectedAddressId]);(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType||!a)return void p([]);const e=(0,tt.wU)(a);if(!e)return void p([]);let o=!1;return x(!0),ve.A.get(et.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:t}=e;o||p(t.addresses||[])})).catch((()=>{o||p([])})).finally((()=>{o||x(!1)})),()=>{o=!0}}),[t.deliveryType,a]),(0,i.useEffect)((()=>{"Delivery"!==t.deliveryType&&(h.current=!1)}),[t.deliveryType]),(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType)return;if(!c.length||h.current)return;const e=c.find((e=>e.is_default));e&&!String(t.fullAddress||"").trim()&&(h.current=!0,o({selectedAddressId:e.id,fullAddress:e.full_address}))}),[c,t.deliveryType,t.fullAddress,o]);const w=e=>{const{name:t,value:i}=e.target;o("fullAddress"!==t?{[t]:i}:{[t]:i,selectedAddressId:null})};return(0,Y.jsxs)(Gn,{children:[(0,Y.jsx)(er,{children:g("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,Y.jsx)(tr,{children:g("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{children:g("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,Y.jsx)(nr,{type:"text",name:"fullName",value:t.fullName,onChange:w,placeholder:g("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!n.fullName}),n.fullName&&(0,Y.jsx)(ar,{children:n.fullName})]}),(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{children:g("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,Y.jsx)(nr,{type:"tel",name:"phoneNumber",value:t.phoneNumber,onChange:w,placeholder:g("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!n.phoneNumber}),n.phoneNumber&&(0,Y.jsx)(ar,{children:n.phoneNumber})]}),"Delivery"===t.deliveryType&&(0,Y.jsxs)(Y.Fragment,{children:[(0,tt.wU)(a)&&(0,Y.jsxs)(or,{children:[(0,Y.jsxs)(ir,{children:[g("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),u?` (${g("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,Y.jsx)(Mn,{children:(0,Y.jsx)(An.Ay,{value:y,onChange:e=>{if(!e||"__manual__"===e.value)return void o({selectedAddressId:null});const t=parseInt(e.value,10),i=c.find((e=>e.id===t));i&&o({selectedAddressId:t,fullAddress:i.full_address})},options:b,isSearchable:!1,isDisabled:u,styles:v,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===s})}),(0,Y.jsx)(lr,{children:g("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),m&&(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{children:g("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,Y.jsx)(Jn,{onLocationSelect:e=>{o({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:t.selectedLocation,hasError:!!n.fullAddress&&!t.selectedLocation,googleMapsApiKey:m,activeLanguage:s})]}),(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{children:g("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,Y.jsx)(rr,{name:"fullAddress",value:t.fullAddress,onChange:w,placeholder:g("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!n.fullAddress,rows:"3"}),n.fullAddress&&(0,Y.jsx)(ar,{children:n.fullAddress})]})]}),"DineIn"===t.deliveryType&&(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{children:g("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,Y.jsx)(nr,{type:"number",name:"tableNumber",value:t.tableNumber,onChange:w,placeholder:g("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!n.tableNumber}),n.tableNumber&&(0,Y.jsx)(ar,{children:n.tableNumber})]}),f.length>0&&(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{as:"span",id:"checkout-payment-label",children:g("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,Y.jsx)(Zn.A,{methods:f,value:t.paymentMethod,onChange:e=>o({paymentMethod:e}),activeLanguage:s,deliveryType:t.deliveryType,hasError:!!n.paymentMethod,ariaLabel:g("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),n.paymentMethod&&(0,Y.jsx)(ar,{children:n.paymentMethod})]}),(0,Y.jsxs)(or,{children:[(0,Y.jsx)(ir,{children:g("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,Y.jsx)(rr,{name:"note",value:t.note,onChange:w,placeholder:g("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const dr=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: 440px;
  overflow-y: auto;
  padding-right: 5px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${e=>e.theme.categoryUnActive||"#f5f5f5"};
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
    border-radius: 3px;
  }
`,cr=r.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,pr=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,ur=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,xr=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,hr=r.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: right;
  flex: 1;
  word-break: break-word;
`,gr=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,mr=r.Ay.div`
  padding: 8px 0;
`,fr=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,vr=r.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,br=r.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,yr=r.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: right;
`;function wr(e){let{formData:t,restaurant:o,activeLanguage:i}=e;const{restaurantName:n}=(0,z.g)(),r=window.location.hostname.split(".")[0],a="menugic"!==r&&"localhost"!==r&&"www"!==r&&"api"!==r&&"staging-api"!==r?r:n,l=(0,k.d4)((e=>e.cart[a]||[])),s=l.reduce(((e,t)=>e+t.price*t.quantity),0),d=(0,ot.Q)(null===o||void 0===o?void 0:o.currency);return(0,Y.jsxs)(dr,{children:[(0,Y.jsx)(pr,{children:"Review Your Order"}),(0,Y.jsxs)(cr,{children:[(0,Y.jsx)(pr,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Items"}),(0,Y.jsx)(gr,{children:l.map((e=>{var t,o;return(0,Y.jsx)(mr,{children:(0,Y.jsxs)(fr,{children:[(0,Y.jsx)(vr,{src:(0,W.V)(null===(t=e.images)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.url),alt:"en"===i?e.en_name:e.ar_name}),(0,Y.jsxs)(hr,{style:{flex:2},children:[e.quantity,"x"," ",(0,Y.jsx)("strong",{children:"en"===i?e.en_name:e.ar_name})]}),(0,Y.jsx)(hr,{children:(0,Ze.T)(e.price*e.quantity,d)})]})},e.uniqueId)}))}),(0,Y.jsx)(br,{}),(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Total:"}),(0,Y.jsx)(yr,{children:(0,Ze.T)(s,d)})]})]}),(0,Y.jsxs)(cr,{children:[(0,Y.jsx)(pr,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Details"}),(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Order Type:"}),(0,Y.jsx)(hr,{children:t.deliveryType})]}),t.selectedBranch&&(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Branch:"}),(0,Y.jsx)(hr,{children:t.selectedBranch.name})]}),t.selectedRegion&&(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Region:"}),(0,Y.jsx)(hr,{children:t.selectedRegion})]}),t.paymentMethod&&(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Payment:"}),(0,Y.jsx)(hr,{children:(0,Vi._M)(t.paymentMethod,i,t.deliveryType)})]})]}),(0,Y.jsxs)(cr,{children:[(0,Y.jsx)(pr,{style:{fontSize:"18px",marginBottom:"15px"},children:"Contact Information"}),(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Name:"}),(0,Y.jsx)(hr,{children:t.fullName})]}),(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Phone:"}),(0,Y.jsx)(hr,{children:t.phoneNumber})]}),"Delivery"===t.deliveryType&&t.fullAddress&&(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Address:"}),(0,Y.jsx)(hr,{children:t.fullAddress})]}),"DineIn"===t.deliveryType&&t.tableNumber&&(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Table Number:"}),(0,Y.jsx)(hr,{children:t.tableNumber})]}),t.note&&(0,Y.jsxs)(ur,{children:[(0,Y.jsx)(xr,{children:"Notes:"}),(0,Y.jsx)(hr,{children:t.note})]})]})]})}const jr=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  min-height: 60vh;
  max-height: 85vh;
  overflow-y: auto;
  position: relative;
      margin-bottom: 50px;
`,$r=r.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,Cr=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,Ar=(0,r.Ay)($r)`
  margin-bottom: 0;
  flex: 1;
`,kr=r.Ay.button`
  border: none;
  background: transparent;
  color: ${e=>e.theme.mainColor||"#00112b"};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 3px 6px;
  line-height: 1;
  border-radius: 8px;

  &:hover {
    background: rgba(0, 0, 0, 0.06);
  }
`,zr=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  position: relative;
  
  &::before {
    content: "";
    position: absolute;
    top: 15px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${e=>e.theme.mainColor||"rgba(0, 0, 0, 0.1)"};
    z-index: 0;
  }
  
  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
`,Sr=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
  z-index: 1;
  
  span {
    font-size: 11px;
    color: ${e=>e.active?e.theme.mainColor||e.theme.maincolor||"#007bff":"#999"};
    margin-top: 6px;
    font-weight: ${e=>e.active?"600":"400"};
    text-align: center;
    
    @media (max-width: 768px) {
      font-size: 9px;
    }
  }
`,Lr=r.Ay.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  background: ${e=>e.completed||e.active?e.theme.mainColor||e.theme.maincolor||"#007bff":e.theme.categoryUnActive||"#e0e0e0"};
  color: ${e=>e.completed||e.active?"#ffffff":"#999"};
  border: 2px solid
    ${e=>e.active||e.completed?e.theme.mainColor||e.theme.maincolor||"#007bff":"transparent"};
  transition: all 0.3s ease;
  box-shadow: ${e=>e.active||e.completed?"0 4px 12px rgba(0, 123, 255, 0.3)":"none"};
  
  @media (max-width: 768px) {
    width: 28px;
    height: 28px;
    font-size: 12px;
  }
`,_r=r.Ay.div`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  min-height: 260px;
  overflow-y: auto;
  max-height: calc(85vh - 230px);
  
  @media (max-width: 768px) {
    padding: 12px 0;
    min-height: 220px;
    max-height: calc(85vh - 200px);
  }
`,Tr=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 16px;
  position: sticky;
  bottom: 0;
  background: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  z-index: 10;
  
  @media (max-width: 768px) {
    padding-top: 12px;
  }
`,Ir=r.Ay.button`
  flex: ${e=>"primary"===e.variant?"1.5":"1"};
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  
  ${e=>"primary"===e.variant?`\n    background: ${e.theme.mainColor||e.theme.maincolor||"#007bff"};\n    color: white;\n    box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);\n    \n    &:hover:not(:disabled) {\n      transform: translateY(-2px);\n      box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);\n    }\n    \n    &:active:not(:disabled) {\n      transform: translateY(0);\n    }\n    \n    &:disabled {\n      opacity: 0.6;\n      cursor: not-allowed;\n    }\n  `:`\n    background: ${e.theme.categoryUnActive||"#f5f5f5"};\n    color: ${e.theme.textColor||"#333"};\n    border: 1px solid ${e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};\n    \n    &:hover {\n      background: ${e.theme.categoryUnActive||"#e0e0e0"};\n      transform: translateY(-1px);\n    }\n    \n    &:active {\n      background: ${e.theme.categoryUnActive||"#f5f5f5"};\n      color: ${e.theme.textColor||"#333"};\n      transform: translateY(0);\n    }\n  `}
  
  @media (max-width: 768px) {
    padding: 10px 18px;
    font-size: 13px;
  }
`,Er=[{id:"cart",label:"Cart",number:1},{id:"orderType",label:"Order Type",number:2},{id:"details",label:"Details",number:3},{id:"review",label:"Review",number:4}];function Nr(e){var t;let{popupHandler:o,restaurant:n}=e;const{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,k.d4)((e=>e.cart[l]||[])),d=(0,k.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=(0,k.wA)(),[p,u]=(0,i.useState)(0),[x,h]=(0,i.useState)({deliveryType:"",selectedBranch:(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[g,m]=(0,i.useState)({}),f=(0,i.useMemo)((()=>(0,Vi.u0)(n)),[n]);(0,i.useEffect)((()=>{1===f.length&&h((e=>e.paymentMethod?e:{...e,paymentMethod:f[0].id}))}),[f]);const{handleApiCallAsync:v,isPending:b}=(0,qi.h)({onSuccess:()=>{}});(0,i.useEffect)((()=>{(async()=>{const e=(0,tt.wU)(l);if(e)try{const{data:t}=await ve.A.get(et.EY,{headers:{Authorization:`Bearer ${e}`}});h((e=>({...e,fullName:t.full_name||e.fullName,phoneNumber:t.phone_number||e.phoneNumber})))}catch{}})()}),[l]),(0,i.useEffect)((()=>{if(null!==n&&void 0!==n&&n.features){const e=JSON.parse(n.features),t=Object.entries(e).filter((e=>{let[t,o]=e;return!0===o})).map((e=>{let[t]=e;return"delivery_order"===t?"Delivery":"takeaway_order"===t?"TakeAway":"dinein_order"===t?"DineIn":null})).filter(Boolean);1===t.length&&h((e=>({...e,deliveryType:t[0]})))}}),[n]);const y=e=>{h((t=>({...t,...e})));const t=Object.keys(e);m((e=>{const o={...e};return t.forEach((e=>{o[e]&&delete o[e]})),o}))},w=e=>{const t={};if(1===e){var o;if(x.deliveryType||(t.deliveryType="Order Type is required."),!x.selectedBranch&&(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)>1){var i;(null===n||void 0===n||null===(i=n.branches)||void 0===i?void 0:i.some((e=>e.is_online)))||(t.branch="Branch is required.")}"Delivery"===x.deliveryType&&x.selectedBranch&&Array.isArray(x.regions)&&x.regions.length>0&&!x.selectedRegion&&(t.region="Region is required.")}else 2===e&&(x.fullName||(t.fullName="Full Name is required."),x.phoneNumber||(t.phoneNumber="Phone Number is required."),"Delivery"!==x.deliveryType||x.fullAddress||(t.fullAddress="Full Address is required for delivery."),"DineIn"!==x.deliveryType||x.tableNumber||(t.tableNumber="Table Number is required."),f.length>0&&!x.paymentMethod&&(t.paymentMethod="ar"===d?"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639.":"Please choose a payment method."));return m(t),0===Object.keys(t).length};return(0,Y.jsxs)(jr,{children:[(0,Y.jsxs)(Cr,{children:[(0,Y.jsx)(Ar,{children:Er[p].label}),(0,Y.jsx)(kr,{onClick:()=>o(null),"aria-label":"Close cart",children:"\u2715"})]}),(0,Y.jsx)(zr,{children:Er.map(((e,t)=>(0,Y.jsxs)(Sr,{active:t<=p,children:[(0,Y.jsx)(Lr,{active:t<=p,completed:t<p,children:t<p?"\u2713":e.number}),(0,Y.jsx)("span",{children:e.label})]},e.id)))}),(0,Y.jsx)(_r,{children:(()=>{switch(p){case 0:return(0,Y.jsx)(Cn,{formData:x,updateFormData:y,restaurant:n,activeLanguage:d});case 1:return(0,Y.jsx)(Un,{formData:x,updateFormData:y,restaurant:n,errors:g,setErrors:m});case 2:return(0,Y.jsx)(sr,{formData:x,updateFormData:y,restaurant:n,errors:g,restaurantName:l,activeLanguage:d});case 3:return(0,Y.jsx)(wr,{formData:x,restaurant:n,activeLanguage:d});default:return null}})()}),(0,Y.jsxs)(Tr,{children:[p>0&&(0,Y.jsx)(Ir,{onClick:()=>{p>0&&u(p-1)},variant:"secondary",children:"Back"}),p<Er.length-1?(0,Y.jsx)(Ir,{onClick:()=>{if(w(p)){if(0===p&&null!==n&&void 0!==n&&n.id){var e;const t=(null===(e=x.selectedBranch)||void 0===e?void 0:e.id)||null;(0,Wi.trackCheckoutStart)(n.id,t,x.deliveryType||null)}p<Er.length-1&&u(p+1)}},variant:"primary",children:"Next"}):(0,Y.jsx)(Ir,{onClick:async()=>{var e,t,i,r;if(!w(2))return;const a=(0,ot.Q)(null===n||void 0===n?void 0:n.currency),p=(()=>{try{return JSON.parse(n.features||"{}")}catch{return{}}})(),u=(0,Yi.fy)(null===n||void 0===n?void 0:n.whatsapp_template_id,{restaurantName:(null===n||void 0===n?void 0:n.en_slogan)||l,orderType:x.deliveryType,cart:s,currencySymbol:a,activeLanguage:d,customerName:x.fullName,customerPhone:x.phoneNumber,fullAddress:"Delivery"===x.deliveryType?x.fullAddress:null,selectedLocation:x.selectedLocation,tableNumber:"DineIn"===x.deliveryType?x.tableNumber:null,note:x.note,selectedRegion:x.selectedRegion,customWhatsappTemplate:p.custom_whatsapp_template||"",itemFormat:p.whatsapp_item_format||"default",...(0,Vi.QT)(x.paymentMethod,x.deliveryType)});let h=0;s.forEach((e=>{h+=e.price*e.quantity}));const g=null!==(e=x.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,Di.JW)(x.selectedBranch.whatsapp_number,null===n||void 0===n?void 0:n.country_code):n.phone_number,m=[...s.map((e=>{var t;return{id:e.id,quantity:e.quantity,branch_id:null===(t=x.selectedBranch)||void 0===t?void 0:t.id,restaurant_id:n.id}}))],f=[...s.map((e=>({product_id:e.id,product_name:"en"===d?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",menu_mode:e.menuMode||"both",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];v({products:m,restaurant_id:n.id,branch_id:null===(t=x.selectedBranch)||void 0===t?void 0:t.id,delivery_type:x.deliveryType,customer_name:x.fullName,customer_phone:x.phoneNumber,customer_address:"Delivery"===x.deliveryType?x.fullAddress:null,customer_latitude:(null===(i=x.selectedLocation)||void 0===i?void 0:i.latitude)||null,customer_longitude:(null===(r=x.selectedLocation)||void 0===r?void 0:r.longitude)||null,table_number:"DineIn"===x.deliveryType?x.tableNumber:null,note:x.note,items:f,subtotal:h,total:h,currency:n.currency,...x.paymentMethod?{payment_method:x.paymentMethod}:{}},l).then((e=>{if(null!==n&&void 0!==n&&n.id){var t,o,i;const r=(null===(t=x.selectedBranch)||void 0===t?void 0:t.id)||null;(0,Wi.trackOrderPlaced)(n.id,(null===e||void 0===e||null===(o=e.data)||void 0===o||null===(i=o.order)||void 0===i?void 0:i.id)||null,x.deliveryType,h,r,{items:f,customerName:x.fullName})}})).catch((e=>console.error("Order creation failed:",e))),(0,Di.JT)(g,u),c((0,Gt.sX)(l)),o(null)},variant:"primary",disabled:b,children:b?"Submitting...":"Submit Order"})]})]})}function Pr(e){let{restaurant:t,showPopup:o,popupHandler:n=(()=>{})}=e;const{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,k.d4)((e=>e.cart[l]||[])),d=(0,k.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=0===s.length;(0,i.useEffect)((()=>{const e=()=>{n(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,Y.jsx)(Ui,{showPopup:o,children:c?(0,Y.jsx)(Bi,{children:"en"===d?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,Y.jsx)(Nr,{popupHandler:n,restaurant:t})})}const Fr=r.Ay.div`
height: 100vh;
position: fixed;
width: 100%;
left: ${e=>e.showSidebar?"0":"-100%"};
top:0;
  transition:all  0.5s ease-in-out;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
z-index: 100;
`,Mr=r.Ay.div`
width: 100%;
height: 100%;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
`,Rr=r.Ay.div`
height: 100%;
background-color: ${e=>e.theme.sidebarbackground};
width: 80%;
position: absolute;
left: 0;
top:0;
box-shadow: 10px 0 15px -5px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  @media (min-width: 1024px) {
        width: 25%;
    }
`,Dr=r.Ay.div`
width: 100%;
  height: 60%; /* 60% of the sidebar height */
  overflow-y: auto;
  margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,Or=r.Ay.div`
width: 100%;
height: 50px;
display: flex;
flex-direction: row;
align-items: center;
justify-content:flex-start;
`,Ur=r.Ay.span`
    /* overflow: hidden;
    text-overflow: ellipsis; */
    margin-left:${e=>e.categoryType?"10%":"0%"};

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 13px;
    color: ${e=>e.theme.sidebartext};

`,Br=r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin-left: 10%;

`,qr=r.Ay.img`
width:20px;
height:20px;
`,Wr=r.Ay.div`
height: 20vh;
display: flex;
align-items: center;
justify-content: center;
margin-top: 5vh;
`,Yr=r.Ay.img`
max-width: 200px;
max-height: 200px;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,Vr=r.Ay.div`
display: flex;
align-items: center;
font-weight: 600;
height: 35px;
overflow: hidden;
position: relative;
width: 80%;
margin-bottom: 20px;
margin-top: 10px;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,Hr=r.Ay.input`
width: 100%;
height:100%;
background-color:${e=>e.theme.sidebarsearch};
border: 0;
outline: none;
font-size: 12px;
padding-left: ${e=>"en"==e.activeLanguage?"30px":"0px"};
padding-right: ${e=>"en"==e.activeLanguage?"0px":"30px"};
color:${e=>e.theme.sidebarsearchText};
&::placeholder{
    color:${e=>e.theme.sidebarsearchText};
    opacity: 0.5;
}

`,Xr=(0,r.Ay)(m.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};
color:${e=>e.theme.sidebarsearchText};

`,Kr=(0,r.Ay)(ie.IMk)`
position: absolute;
left: 20px;
top: 20px;
color: ${e=>e.theme.sidebarsearch};
font-size: 27px;

`;function Jr(e){let{activeCategory:t,setactiveCategory:o,categories:n,showSidebar:r,setshowSidebar:a,setcarouselPosition:l}=e;const{restaurantName:s}=(0,z.g)(),[d,c]=(0,fe.ok)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:s,x=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u]})),[h,g]=(0,i.useState)(""),m=null===n||void 0===n?void 0:n.filter((e=>"en"===(null===x||void 0===x?void 0:x.activeLanguage)?(e.en_category||"").toLowerCase().includes(h.toLowerCase()):(e.ar_category||"").toLowerCase().includes(h.toLowerCase())));return(0,Y.jsxs)(Fr,{showSidebar:r,children:[(0,Y.jsx)(Mr,{onClick:()=>{a(!1)},showSidebar:r}),(0,Y.jsxs)(Rr,{children:[(0,Y.jsx)(Kr,{}),(0,Y.jsx)(Wr,{children:(0,Y.jsx)(Yr,{showSidebar:r,src:x.logoURL&&`https://storage.googleapis.com/menugic-images/${x.logoURL}`})}),(0,Y.jsxs)(Vr,{showSidebar:r,children:[(0,Y.jsx)(Xr,{activeLanguage:null===x||void 0===x?void 0:x.activeLanguage}),(0,Y.jsx)(Hr,{type:"text",activeLanguage:null===x||void 0===x?void 0:x.activeLanguage,dir:"en"==(null===x||void 0===x?void 0:x.activeLanguage)?"ltr":"rtl",placeholder:"en"==(null===x||void 0===x?void 0:x.activeLanguage)?"Search Categories":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{g(e.target.value)},value:h})]}),(0,Y.jsx)(Dr,{showSidebar:r,children:null===m||void 0===m?void 0:m.sort(((e,t)=>t.priority-e.priority)).map(((e,i)=>(0,Y.jsxs)(Or,{onClick:()=>((e,t)=>{o(e),l(t),a(!1)})(e.id,i),children:["horizantal-withoutIcon"!=x.category_type&&(0,Y.jsx)(Br,{activeCategory:t,categoryId:e.id,children:(0,Y.jsx)(qr,{src:e.image_url?(0,W.V)(e.image_url):e.isAllItems&&null!==x&&void 0!==x&&x.logoURL?`https://storage.googleapis.com/menugic-images/${x.logoURL}`:e.isAllItems&&null!==x&&void 0!==x&&x.cover_url?`https://storage.googleapis.com/menugic-images/${x.cover_url}`:""})}),(0,Y.jsxs)(Ur,{categoryType:"horizantal-withoutIcon"==x.category_type,activeCategory:t,categoryId:e.id,children:["en"==(null===x||void 0===x?void 0:x.activeLanguage)?e.en_category:e.ar_category,(0,S.$1)(e)&&(0,Y.jsx)(L.MV,{lang:null===x||void 0===x?void 0:x.activeLanguage,style:{marginInlineStart:6}})]})]},i)))})]})]})}var Qr=o(72929),Zr=o(58169);r.Ay.div`

position: fixed;
height: 100vh;
width: 100%;
align-items: center;
justify-content: center;
top:0;
right: ${e=>e.CloseAnimation?0:"-100%"};
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};
padding-bottom:150px;

  overflow-x: hidden;
  overflow-y: auto;
  transition: all 1s;
  animation: ${(e,t,o)=>r.i7`
 0% { 
    right: -100%;
    
}
 100% { 
    right: 0;

}
`} 1.1s;
  z-index: 6;
  ::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 1024px) {
    /* animation: ${e=>{let{x:t,y:o,width:i}=e;return((e,t,o)=>r.i7`
 0% { 
    left: ${e}px;
    top:${t}px;
    width:${o}px;
    height:30vh;
    border-radius: 10px;
    
}
 100% { 
    left: 0;
    top:0;
    width:100%;
    height: 100vh;
    border-radius: 0px;

}
`)(t,o,i)}} 0.8s;
    height: ${e=>e.CloseAnimation?"100vh":"30vh"}; */

    }

`;const Gr=r.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,ea=(r.i7`
 0% { 
    height:30vh;
    top:0px;
}

 100% { 
    height:70vh;
    top:80px;

    }
`,r.Ay.div`
  width: 100%;
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"55vh":"70vh"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"45vh":"60vh":"unset"};
  margin-top: ${e=>e.isNormalCarousel?"80px":"65px"};
  padding: ${e=>e.isNormalCarousel?"0 5%":"10px 0"};
  transition: all 0.8s;
  display: flex;
  flex-direction: ${e=>e.isNormalCarousel?"column":"row"};
  justify-content: center;
  align-items: center;
  overflow: visible;
  position: relative;
  @media (min-width: 1024px) {
    min-height: ${e=>e.isNormalCarousel?e.squareDimension?"50vh":"65vh":"unset"};
    margin-top: ${e=>e.isNormalCarousel?"90px":"65px"};
  }
`),ta=r.Ay.div`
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
`,oa=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,ia=r.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;

`,na=r.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;

`,ra=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,aa=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${ra} 1s linear infinite; /* Apply animation */
`,la=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,sa=r.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,da=r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,ca=((0,r.Ay)(nt.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
`,(0,r.Ay)(nt.m6W)`
  font-size: 26px;
  padding: 8px;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  left: 4%;
  top: 45%;
  z-index: 20;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    left: 27%;
  }
`),pa=(0,r.Ay)(nt.OQo)`
  font-size: 26px;
  padding: 8px;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  right: 4%;
  top: 45%;
  z-index: 20;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    right: 27%;
  }
`,ua=(r.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${da} 0.8s ease-in-out;
`,r.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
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
`),xa=(r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${ua} 1.8s ease-in-out;
`,r.Ay.div`
  width:90%;
  height: 45vh;
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${Gr} 0.8s;
  @media (min-width: 1024px) {
    height: ${e=>e.CloseAnimation?"70vh":"30vh"};
    }
`,r.i7`
 0% { 
  margin-top: -20px;
  opacity: 0;
}
100% { 
  margin-top: 10px;
  opacity: 1;
}
`),ha=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,ga=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${xa} 1.8s ease-in-out;

`,ma=r.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;
  flex-direction: column;
  position: relative;
  margin-top: 20px;
  padding-bottom: 24px;
  color: ${e=>e.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
`,fa=r.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:center;
  opacity: 1;
  margin-top: 5px;
`,va=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,ba=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,ya=r.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,wa=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,ja=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,$a=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Ca=r.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${$a} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};
  z-index: 301;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1);
  padding-bottom: 10px;
  padding-top: 10px;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
    width: 50%;
  }
`,Aa=r.Ay.button`
  outline: none;
  border: 0;
  position: relative;
  cursor: pointer;
    width: 90%;
    border-radius: 10px;
    height: 40px;
  color: ${e=>e.theme.popupbuttonText};
  font-weight: 400;
  background-color: ${e=>e.theme.mainColor};
  font-size: 12px;
`,ka=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,za=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,Sa=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,La=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,_a=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,Ta=r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,Ia=(r.Ay.div`
  display: flex;
 align-items: center;
 justify-content: center;
 height: 27px;
 width: 27px;
 border-radius: 50%;
 position: fixed;
  z-index: 8;
  top: 30px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};
  right: 30px;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${Ta} 0.8s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`),Ea=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,Na=r.Ay.input`
background-color: transparent;
border: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.8)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.8)`)):o}};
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

`,Pa=r.Ay.button`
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
`,Fa=r.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
`,Ma=r.Ay.button`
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
`,Ra=r.Ay.img`
  max-width: 95vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var Da=o(88282);const Oa=r.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display:flex;
`,Ua=r.Ay.div`
display: flex;
flex-direction: row;
`,Ba=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,qa=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,Wa=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,Ya=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,Va=r.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,Ha=r.Ay.span`
position: absolute;
left: 0;

`,Xa=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Ka=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${Xa}  linear infinite ;
    position: absolute;
`;function Ja(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,Y.jsxs)(Oa,{CloseAnimation:i,children:[(0,Y.jsxs)(Ua,{children:[(0,Y.jsx)(Ba,{carouselIndex:t,children:(0,Y.jsx)(qa,{})}),o.map((e=>(0,Y.jsx)(Wa,{children:(0,Y.jsx)(Ya,{})})))]}),!n&&(0,Y.jsxs)(Va,{children:[(0,Y.jsx)(Ha,{children:"Swipe"}),(0,Y.jsx)(Ka,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const Qa=r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,Za=(r.Ay.label`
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
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),Ga=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,el=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,tl=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(at().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,ol=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,il=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function nl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,Y.jsxs)(Za,{index:r,children:[(0,Y.jsx)(Qa,{children:t.label}),t.values.map((e=>(0,Y.jsxs)(el,{children:[s.some((t=>t===e.label))?(0,Y.jsx)(ol,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,Y.jsx)(yo.RXm,{size:"15px"})}):(0,Y.jsx)(tl,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,Y.jsx)(bo.OiG,{})}),(0,Y.jsx)(Ga,{children:e.label})]}))),(c=a,c in l?(0,Y.jsx)(il,{children:"This field is required"}):null)]});var c}const rl=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,al=r.Ay.div`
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
`,ll=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,sl=r.Ay.ul`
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

`,dl=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,cl=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,pl=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,ul=r.Ay.div`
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
`,xl=(r.Ay.label`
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

`);function hl(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;const[c,p]=(0,i.useState)(!1),[u,x]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),h=(0,i.useRef)(null),g=e=>{x(e.label),p(!1),r(o.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,Y.jsxs)(rl,{ref:h,index:l,children:[(0,Y.jsx)(Qa,{children:o.label}),o.data.values.length>8?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(al,{onClick:()=>p((e=>!e)),children:[u||a,(0,Y.jsx)(ll,{className:c?"up":"",children:"\u25bc"})]}),(0,Y.jsx)(sl,{isOpen:c,children:o.data.values.map(((e,t)=>(0,Y.jsx)(dl,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(cl,{children:o.data.values.map(((e,t)=>(0,Y.jsx)(pl,{children:(0,Y.jsx)(ul,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,Y.jsx)(xl,{children:"This field is required"}):null)]});var f}const gl=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,ml=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,fl=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,vl=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,bl=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,yl=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function wl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,Y.jsxs)(gl,{index:r,children:[(0,Y.jsx)(Qa,{children:t.label}),t.values.map((e=>(0,Y.jsxs)(fl,{children:[(0,Y.jsx)(vl,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,Y.jsx)(bl,{selected:s.label==e.label})}),(0,Y.jsx)(ml,{children:e.label})]}))),(c=a,c in l?(0,Y.jsx)(yl,{children:"This field is required"}):null)]});var c}function jl(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,formErrors:l}=e;(0,i.useEffect)((()=>{d(r)}),[r]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},d=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,Y.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,Y.jsx)(nl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,Y.jsx)(hl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,Y.jsx)(wl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}const $l=(0,i.createContext)({menuMode:null,setMenuMode:()=>{}}),Cl=()=>(0,i.useContext)($l),Al=$l;function kl(e){var t,o,n;let{productId:r,setSearchParams:s,searchParams:d}=e;const{menuMode:c}=Cl(),{restaurantName:p}=(0,z.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:p,h=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let g=null;const{response:m,isLoading:f}=(0,Da.VL)({productId:r,onSuccess:()=>{}}),{response:v}=(0,Wo.$)({productId:r});var b;((0,i.useEffect)((()=>{if(null!==m&&void 0!==m&&m.en_price&&!f){var e;const n=Ge(m,c);var t;if(J(n),Z(n),0===parseFloat(null===m||void 0===m||null===(e=m.category)||void 0===e?void 0:e.discount))oe(parseFloat(null===m||void 0===m?void 0:m.discount)||0);else oe(parseFloat(null===m||void 0===m||null===(t=m.category)||void 0===t?void 0:t.discount)||0);if(null!==h&&void 0!==h&&h.id&&null!==m&&void 0!==m&&m.id){var o,i;const e=(null===h||void 0===h||null===(o=h.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,Wi.trackItemView)(h.id,m.id,m.category_id,e,{name:m.en_name,price:parseFloat(m.en_price)||0})}}}),[f]),at().isEmpty(null===m||void 0===m?void 0:m.form_json))||(g=at().isEmpty(JSON.parse(null===m||void 0===m?void 0:m.form_json))?null===m||void 0===m||null===(b=m.category)||void 0===b?void 0:b.form_json:null===m||void 0===m?void 0:m.form_json);const[y,w]=(0,i.useState)({});(0,i.useEffect)((()=>{if(!at().isEmpty(g)){var e;const t=JSON.parse(g);if(w(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===m||void 0===m?void 0:m.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));$((()=>({...(0,qo.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[g]);const[j,$]=(0,i.useState)({}),[C,A]=(0,i.useState)({}),L=(0,k.wA)(),[T,I]=(0,i.useState)(1),[E,N]=(0,i.useState)(!1),P=(0,i.useRef)(null),[F,M]=(0,i.useState)(!1),[R,D]=(0,i.useState)(1),[O,U]=(0,i.useState)({x:0,y:0}),[B,q]=(0,i.useState)(!1),V=(0,i.useRef)(null),H=(0,i.useRef)(null),X=(0,i.useRef)(0),[K,J]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[Q,Z]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[G,ee]=(0,i.useState)(""),[te,oe]=(0,i.useState)(0),ie=Boolean(null===m||void 0===m?void 0:m.out_of_stock)||1===Number(null===m||void 0===m?void 0:m.out_of_stock),ne=(0,S.Ah)(m,null===h||void 0===h?void 0:h.categories),re=(0,i.useRef)(!1),ae=e=>{!re.current&&we||Z(parseFloat(e)||0)},[le,se]=(0,i.useState)(!0),[de,ce]=(0,i.useState)(0),pe=()=>{se(!1),ce(0),setTimeout((()=>{const e=new URLSearchParams(d);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800)},[ue,xe]=(0,i.useState)(!1),he=()=>{N(!0),ce(de+1)},ge=()=>{N(!0),ce(de-1)},me=(0,i.useRef)(null),[fe,ve]=(0,i.useState)(null),be=null!==h&&void 0!==h&&h.logoURL?`https://storage.googleapis.com/menugic-images/${h.logoURL}`:null,ye=()=>{D(1),U({x:0,y:0}),M(!0)};(0,i.useEffect)((()=>{const e=()=>{pe()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const we=2===(null===y||void 0===y?void 0:y.version)&&Array.isArray(null===y||void 0===y?void 0:y.sizes);let je=[...null!==(t=null===m||void 0===m?void 0:m.images)&&void 0!==t?t:[]];const $e=je.findIndex((e=>e.id===m.new_cover_id));if($e>0){const[e]=je.splice($e,1);je.unshift(e)}const[Ce,Ae]=(0,i.useState)({}),ke=e=>{Ae((t=>({...t,[e]:!0})))},ze="en"===(null===h||void 0===h?void 0:h.activeLanguage)?null===m||void 0===m?void 0:m.en_description:null===m||void 0===m?void 0:m.ar_description,Se=(0,ot.Q)(null===h||void 0===h?void 0:h.currency),Le=(null===h||void 0===h?void 0:h.product_details_carousel_style)||"normal";return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Qr.z,{CloseAnimation:le,onClick:pe}),(0,Y.jsx)(Qr.Z,{CloseAnimation:le,$premiumMobile:!f,children:!f&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(Zr.Tn,{CloseAnimation:le,children:[(0,Y.jsx)(Zr.k8,{onClick:pe,CloseAnimation:le,type:"button",children:(0,Y.jsx)(Zr.Z3,{})}),(0,Y.jsx)(Zr.N0,{activeLanguage:null===h||void 0===h?void 0:h.activeLanguage,children:"en"==h.activeLanguage?null===m||void 0===m||null===(o=m.category)||void 0===o?void 0:o.en_category:null===m||void 0===m||null===(n=m.category)||void 0===n?void 0:n.ar_category}),(0,Y.jsx)(Zr.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),xe(!0),setTimeout((()=>{xe(!1)}),4e3)},CloseAnimation:le,children:ue?(0,Y.jsx)(yo.RXm,{}):(0,Y.jsx)(a.zU_,{})})]}),(0,Y.jsx)(ea,{squareDimension:null===m||void 0===m?void 0:m.square_dimension,CloseAnimation:le,isNormalCarousel:"normal"===Le,children:1===je.length?(0,Y.jsx)(oa,{carouselIndex:0,children:(0,Y.jsx)(ia,{children:(0,Y.jsxs)(na,{children:[!Ce[0]&&(0,Y.jsx)(la,{children:(0,Y.jsx)(aa,{})}),(0,Y.jsx)(sa,{src:je[0].url?(0,W.V)(je[0].url):be||"",onLoad:()=>ke(0),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[0],alt:"Image 0"}),(0,Y.jsx)(Pa,{onClick:ye,children:(0,Y.jsx)(_.gff,{})})]})})}):"normal"===Le?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ca,{CloseAnimation:le,onClick:()=>{N(!0),0!==de&&ge()}}),(0,Y.jsx)(pa,{CloseAnimation:le,onClick:()=>{N(!0),je.length>de+1&&he()}}),(0,Y.jsx)(oa,{carouselIndex:de,ref:me,onTouchStart:e=>{ve(e.touches[0].clientX)},onTouchMove:e=>{if(fe){const t=e.touches[0].clientX-fe;t>5?0!==de&&ge():t<-5&&m.images.length>de+1&&he(),ve(null)}},children:je.map(((e,t)=>(0,Y.jsx)(ia,{children:(0,Y.jsxs)(na,{children:[!Ce[t]&&(0,Y.jsx)(la,{children:(0,Y.jsx)(aa,{})}),(0,Y.jsx)(sa,{src:Ce[t]||t===de?null!==e&&void 0!==e&&e.url?(0,W.V)(e.url):be||"":"",onLoad:()=>ke(t),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[t],alt:`Image ${t}`}),de===t&&(0,Y.jsx)(Pa,{onClick:ye,children:(0,Y.jsx)(_.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Le?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ca,{CloseAnimation:le,onClick:()=>P.current&&P.current.slidePrev()}),(0,Y.jsx)(ta,{children:(0,Y.jsx)(Yo.RC,{modules:[Vo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{P.current=e},onSlideChange:e=>{ce(e.realIndex),N(!0)},children:je.map(((e,t)=>(0,Y.jsx)(Yo.qr,{children:(0,Y.jsxs)(na,{children:[!Ce[t]&&(0,Y.jsx)(la,{children:(0,Y.jsx)(aa,{})}),(0,Y.jsx)(sa,{src:Ce[t]||t===de?null!==e&&void 0!==e&&e.url?(0,W.V)(e.url):be||"":"",onLoad:()=>ke(t),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[t],$cardSlide:!0,alt:`Image ${t}`}),de===t&&(0,Y.jsx)(Pa,{onClick:ye,children:(0,Y.jsx)(_.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)}),(0,Y.jsx)(pa,{CloseAnimation:le,onClick:()=>P.current&&P.current.slideNext()})]}):(0,Y.jsx)(Y.Fragment,{children:(0,Y.jsx)(ta,{children:(0,Y.jsx)(Yo.RC,{onSwiper:e=>{P.current=e},onSlideChange:e=>{ce(e.realIndex),N(!0)},modules:[Vo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:je.map(((e,t)=>(0,Y.jsx)(Yo.qr,{children:(0,Y.jsxs)(na,{children:[!Ce[t]&&(0,Y.jsx)(la,{children:(0,Y.jsx)(aa,{})}),(0,Y.jsx)(sa,{src:Ce[t]||t===de?null!==e&&void 0!==e&&e.url?(0,W.V)(e.url):be||"":"",onLoad:()=>ke(t),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[t],$cardSlide:!0,alt:`Image ${t}`}),de===t&&(0,Y.jsx)(Pa,{onClick:ye,children:(0,Y.jsx)(_.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)})})}),1!==je.length&&"normal"!==Le&&(0,Y.jsx)(Ja,{images:je,carouselIndex:de,CloseAnimation:le,carouselSwiped:E}),(0,Y.jsx)(ha,{children:(0,Y.jsx)(ga,{children:(0,Y.jsxs)(ma,{CloseAnimation:le,activeLanguage:h.activeLanguage,children:[(0,Y.jsx)(fa,{activeLanguage:h.activeLanguage,children:"en"==h.activeLanguage?null===m||void 0===m?void 0:m.en_name:null===m||void 0===m?void 0:m.ar_name}),!at().isEmpty(null===m||void 0===m?void 0:m.en_price)&&(0,Y.jsxs)(ya,{children:[(0,Y.jsx)(wa,{activeLanguage:h.activeLanguage,discounted:0!=te,children:(0,Ze.T)(Q,Se)}),0!=te&&(0,Y.jsx)(ja,{activeLanguage:h.activeLanguage,children:(0,Ze.T)(Q*(1-parseFloat(te)/100),Se)})]}),(0,Y.jsx)(va,{activeLanguage:h.activeLanguage,dangerouslySetInnerHTML:{__html:ze}}),(ie||ne)&&(0,Y.jsx)(ba,{children:ne?(0,S.YO)(h.activeLanguage):"en"===h.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,Y.jsx)(Bo.A,{macros:null===m||void 0===m?void 0:m.macros,activeLanguage:null===h||void 0===h?void 0:h.activeLanguage}),we&&(0,Y.jsx)(Oo.A,{options:y,formData:j,setFormData:$,formErrors:C,activeLanguage:h.activeLanguage,basePrice:String(Ge(m,c)),onPriceChange:ae,onUserSizeChange:()=>{re.current=!0}}),!we&&(null===y||void 0===y?void 0:y.components)&&(0,Y.jsx)(jl,{formSchema:y,onPriceChange:ae,formData:j,setFormData:$,basePrice:String(Ge(m,c)),formErrors:C}),(0,Y.jsxs)(Ia,{activeLanguage:h.activeLanguage,children:[(0,Y.jsx)(Ea,{children:"en"==h.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,Y.jsx)(Na,{activeLanguage:h.activeLanguage,onChange:e=>ee(e.target.value),placeholder:"en"==h.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),!ie&&!ne&&(0,Y.jsxs)(Ca,{CloseAnimation:le,children:[(0,Y.jsxs)(za,{CloseAnimation:le,children:[(0,Y.jsx)(Sa,{onClick:()=>{I(T+1)},children:"+"}),(0,Y.jsx)(_a,{children:T}),(0,Y.jsx)(La,{onClick:()=>{T>1&&I(T-1)},children:"-"})]}),(0,Y.jsxs)(Aa,{onClick:()=>{if(ne)return;if(we){var e;const t={};if((null===(e=y.sizes)||void 0===e?void 0:e.length)>0&&(null===j||void 0===j||!j.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void A(t)}else if("{}"!==JSON.stringify(y)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(y,j);if(Object.keys(e).length>0)return void A(e)}let t=(we?parseFloat((0,Uo.$)(String(Ge(m,c)),y,j)):Q)*(1-parseFloat(te)/100);if(setTimeout((()=>{const e=new URLSearchParams(d);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800),null!==h&&void 0!==h&&h.id&&null!==m&&void 0!==m&&m.id){var o,i;const e=(null===h||void 0===h||null===(o=h.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,Wi.trackAddToCart)(h.id,m.id,m.category_id,T,e,{name:m.en_name,price:t})}L((0,Gt.bE)(x,m,T,j,t,G,c)),se(!1),I(1)},children:["en"==h.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,Y.jsx)(ka,{children:(0,Ze.T)(T*((we?parseFloat((0,Uo.$)(String(Ge(m,c)),y,j)):Q)*(1-parseFloat(te)/100)),Se)})]})]}),ne&&(0,Y.jsx)(Ca,{CloseAnimation:le,children:(0,Y.jsx)(Aa,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,S.YO)(h.activeLanguage)})})]})}),F&&(0,Y.jsxs)(Fa,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;H.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-X.current<300&&(D((e=>e>1?1:2.5)),U({x:0,y:0})),X.current=t,V.current={x:e.touches[0].clientX,y:e.touches[0].clientY},q(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(H.current){const e=i/H.current;D((t=>Math.min(Math.max(t*e,1),5)))}H.current=i}else if(1===e.touches.length&&B&&R>1){const t=e.touches[0].clientX-V.current.x,o=e.touches[0].clientY-V.current.y;U((e=>({x:e.x+t,y:e.y+o}))),V.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{H.current=null,q(!1)},children:[(0,Y.jsx)(Ma,{onClick:()=>M(!1),children:(0,Y.jsx)(l.$8F,{})}),(0,Y.jsx)(Ra,{src:(()=>{const e=je[de];return e?e.url?(0,W.V)(e.url):be||"":""})(),style:{transform:`scale(${R}) translate(${O.x/R}px, ${O.y/R}px)`},alt:"Zoom"})]})]})}const zl=r.Ay.div`
position: fixed;
bottom: ${e=>"share"==e.showPopup?"0%":"-100%"};
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: all 0.8s ease-in-out;
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 5;
padding-bottom: 10vh;
`,Sl=r.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,Ll=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,_l=(r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,r.Ay)(_.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),Tl=(0,r.Ay)(nt.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,Il=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,El=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,Nl=r.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,Pl=r.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,Fl=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,Ml=(0,r.Ay)(a.EcP)`
font-size: 24px;
color:#51C288;
`,Rl=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background: linear-gradient(45deg, 
    rgba(254, 218, 117, 0.2),  /* Light Yellow */
    rgba(250, 126, 30, 0.2),   /* Orange */
    rgba(214, 41, 118, 0.2),   /* Pink */
    rgba(150, 47, 191, 0.2),   /* Purple */
    rgba(79, 91, 213, 0.2)     /* Blue */
  );

background-size: 300% 300%; /* Creates a smooth animated effect */`,Dl=(0,r.Ay)(a.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,Ol=r.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,Ul=r.Ay.div`
width: 100%;
margin-top: 20px;
background-color: ${e=>e.theme.mainColor};
display: flex;
align-items: center;
position: relative;
padding-top: 10px;
padding-bottom: 10px;
padding-left: 5px;
border-radius: 5px;

`,Bl=r.Ay.div`
width: 85%;
overflow: hidden;

`,ql=r.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,Wl=(0,r.Ay)(a.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,Yl=(0,r.Ay)(yo.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function Vl(e){let{showPopup:t,popupHandler:o,activeCategory:n}=e;const{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r;(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[l].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[s,d]=(0,i.useState)(!1);return(0,Y.jsxs)(zl,{showPopup:t,children:[(0,Y.jsx)(Tl,{onClick:()=>{o(null)}}),(0,Y.jsxs)(Sl,{children:[(0,Y.jsx)(Il,{children:"Share Category"}),(0,Y.jsxs)(Nl,{children:[(0,Y.jsxs)(Pl,{children:[(0,Y.jsx)(Fl,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(n),children:(0,Y.jsx)(Ml,{})}),(0,Y.jsx)(Ol,{children:"Whatsapp"})]}),(0,Y.jsxs)(Pl,{children:[(0,Y.jsx)(Rl,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,Y.jsx)(Dl,{})}),(0,Y.jsx)(Ol,{children:"Instagram"})]})]}),(0,Y.jsx)(El,{children:"Get Link"}),(0,Y.jsxs)(Ul,{children:[(0,Y.jsx)(Bl,{children:(0,Y.jsx)(ql,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(n)})}),s?(0,Y.jsx)(Yl,{}):(0,Y.jsx)(Wl,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),d(!0),setTimeout((()=>{d(!1)}),4e3)})(n)})]})]}),(0,Y.jsxs)(Ll,{children:["Copyright",(0,Y.jsx)(_l,{}),"2024 ",(0,Y.jsx)(fe.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var Hl=o(31088),Xl=o(5677),Kl=o(38495);const Jl=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,Ql=r.Ay.div`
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
  animation: ${Jl} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,Zl=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,Gl=r.Ay.div`
  display: flex;
  gap: 10px;
`,es=r.Ay.button`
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
`,ts=r.Ay.button`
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

`,os=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:n}=e;return(0,Y.jsxs)(Ql,{showInstallPopup:n,children:[(0,Y.jsxs)(Zl,{children:["Access ",(0,Y.jsx)("b",{children:i})," anytime with one tap ",(0,Y.jsx)("b",{children:"Install The App!"})]}),(0,Y.jsxs)(Gl,{children:[(0,Y.jsx)(es,{onClick:t,children:"Install"}),(0,Y.jsx)(ts,{onClick:o,children:"Dismiss"})]})]})},is=r.i7`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ns=r.i7`
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.05); }
`,rs=r.i7`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`,as=r.Ay.div`
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
  position: relative;
  overflow: hidden;
  background: ${e=>{let{theme:t}=e;return`linear-gradient(160deg, ${t.mainColor||"#1a1a2e"} 0%, ${t.backgroundColor||"#16213e"} 40%, #0d1117 100%)`}};

  /* Animated ambient glow orbs */
  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    filter: blur(80px);
    animation: ${ns} 6s ease-in-out infinite;
  }

  &::before {
    width: 300px;
    height: 300px;
    top: -80px;
    right: -60px;
    background: ${e=>{let{theme:t}=e;return t.mainColor||"#4a90d9"}};
    opacity: 0.25;
  }

  &::after {
    width: 250px;
    height: 250px;
    bottom: -60px;
    left: -60px;
    background: ${e=>{let{theme:t}=e;return t.categoryActive||t.mainColor||"#6c5ce7"}};
    opacity: 0.2;
    animation-delay: 3s;
  }
`,ls=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  max-width: 440px;
  width: 100%;
  z-index: 1;
`,ss=r.Ay.div`
  animation: ${is} 0.7s ease-out;
  position: relative;

  /* Soft ring behind logo */
  &::before {
    content: "";
    position: absolute;
    inset: -12px;
    border-radius: 32px;
    background: ${e=>{let{theme:t}=e;return`linear-gradient(135deg, ${t.mainColor||"#4a90d9"}44, transparent 60%)`}};
    filter: blur(16px);
    z-index: -1;
  }
`,ds=r.Ay.img`
  width: 110px;
  height: 110px;
  border-radius: 28px;
  object-fit: cover;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.12);
`,cs=r.Ay.h1`
  color: #ffffff;
  font-size: 26px;
  font-weight: 800;
  text-align: center;
  margin: 0;
  animation: ${is} 0.7s ease-out 0.12s both;
  line-height: 1.35;
  letter-spacing: -0.3px;

  span {
    display: block;
    background: linear-gradient(
      90deg,
      #fff 0%,
      ${e=>{let{theme:t}=e;return t.categoryActive||"#a5b4fc"}} 50%,
      #fff 100%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${rs} 4s linear infinite;
  }
`,ps=r.Ay.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 15px;
  text-align: center;
  margin: -8px 0 0;
  animation: ${is} 0.7s ease-out 0.2s both;
  font-weight: 400;
  letter-spacing: 0.2px;
`,us=r.Ay.div`
  width: 48px;
  height: 3px;
  border-radius: 2px;
  background: ${e=>{let{theme:t}=e;return`linear-gradient(90deg, transparent, ${t.mainColor||"#4a90d9"}, transparent)`}};
  animation: ${is} 0.7s ease-out 0.25s both;
`,xs=r.Ay.div`
  display: flex;
  gap: 14px;
  width: 100%;
  animation: ${is} 0.7s ease-out 0.32s both;

  @media (max-width: 380px) {
    flex-direction: column;
    gap: 12px;
  }
`,hs=r.Ay.button`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 32px 16px 28px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, 0.03) 100%
  );
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  cursor: pointer;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  color: #ffffff;
  position: relative;
  overflow: hidden;

  /* Top accent line */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 20%;
    right: 20%;
    height: 2px;
    border-radius: 0 0 4px 4px;
    background: ${e=>{let{$accent:t,theme:o}=e;return t||o.mainColor||"#4a90d9"}};
    opacity: 0.6;
    transition: all 0.35s ease;
  }

  &:hover,
  &:active {
    background: linear-gradient(
      165deg,
      rgba(255, 255, 255, 0.16) 0%,
      rgba(255, 255, 255, 0.06) 100%
    );
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-6px);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25),
      0 0 40px ${e=>{let{$accent:t,theme:o}=e;return(t||o.mainColor||"#4a90d9")+"20"}};

    &::before {
      left: 10%;
      right: 10%;
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(-3px);
  }
`,gs=r.Ay.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${e=>{let{$accent:t,theme:o}=e;return`linear-gradient(135deg, ${t||o.mainColor||"#4a90d9"}33, ${t||o.mainColor||"#4a90d9"}11)`}};
  border: 1px solid ${e=>{let{$accent:t,theme:o}=e;return(t||o.mainColor||"#4a90d9")+"44"}};
  font-size: 32px;
  color: ${e=>{let{$accent:t,theme:o}=e;return t||o.categoryActive||"#fff"}};
  transition: transform 0.35s ease;

  ${hs}:hover & {
    transform: scale(1.1);
  }
`,ms=r.Ay.span`
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.3px;
`,fs=r.Ay.span`
  font-size: 12.5px;
  opacity: 0.55;
  text-align: center;
  line-height: 1.5;
  font-weight: 400;
`,vs=r.Ay.button`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 2;
  padding: 7px 16px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  animation: ${is} 0.7s ease-out 0.4s both;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
  }
`,bs=r.Ay.div`
  position: absolute;
  bottom: 20px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.25);
  font-weight: 400;
  z-index: 1;
  animation: ${is} 0.7s ease-out 0.5s both;
  letter-spacing: 0.5px;

  a {
    color: rgba(255, 255, 255, 0.4);
    text-decoration: none;
    font-weight: 600;

    &:hover {
      color: rgba(255, 255, 255, 0.6);
    }
  }
`,ys={en:{welcome:"Welcome to",choose:"How would you like to enjoy your meal?",dineInTitle:"Dine In",dineInSub:"Browse our in-house menu",deliveryTitle:"Delivery",deliverySub:"Order to your doorstep",langSwitch:"\u0639\u0631\u0628\u064a"},ar:{welcome:"\u0623\u0647\u0644\u0627\u064b \u0628\u0643 \u0641\u064a",choose:"\u0643\u064a\u0641 \u062a\u062d\u0628 \u0623\u0646 \u062a\u0633\u062a\u0645\u062a\u0639 \u0628\u0648\u062c\u0628\u062a\u0643\u061f",dineInTitle:"\u062a\u0646\u0627\u0648\u0644 \u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645",dineInSub:"\u062a\u0635\u0641\u062d \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0639\u0627\u0645 \u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645",deliveryTitle:"\u062a\u0648\u0635\u064a\u0644",deliverySub:"\u0627\u0637\u0644\u0628 \u0625\u0644\u0649 \u0628\u0627\u0628 \u0645\u0646\u0632\u0644\u0643",langSwitch:"EN"}};function ws(e){let{restaurant:t,restaurantName:o,activeLanguage:i,onSelect:n}=e;const r=(0,k.wA)(),a="ar"===i?"ar":"en",l=ys[a],s=null!==t&&void 0!==t&&t.logoURL?t.logoURL.startsWith("http")?t.logoURL:`https://storage.googleapis.com/menugic-images/${t.logoURL}`:null,d="ar"===a&&null!==t&&void 0!==t&&t.ar_name?t.ar_name:(null===t||void 0===t?void 0:t.name)||o,c="en&ar"===(null===t||void 0===t?void 0:t.languages)||"en&ar"===(null===t||void 0===t?void 0:t.default_language);return(0,Y.jsxs)(as,{children:[c&&(0,Y.jsx)(vs,{onClick:()=>{const e="en"===a?"ar":"en";r((0,xe.y)({restaurantName:o,language:e})),document.documentElement.dir="ar"===e?"rtl":"ltr"},children:l.langSwitch}),(0,Y.jsxs)(ls,{children:[s&&(0,Y.jsx)(ss,{children:(0,Y.jsx)(ds,{src:s,alt:d})}),(0,Y.jsxs)(cs,{children:[l.welcome,(0,Y.jsx)("span",{children:d})]}),(0,Y.jsx)(ps,{children:l.choose}),(0,Y.jsx)(us,{}),(0,Y.jsxs)(xs,{children:[(0,Y.jsxs)(hs,{onClick:()=>n("dine_in"),$accent:"#10b981",children:[(0,Y.jsx)(gs,{$accent:"#10b981",children:(0,Y.jsx)(_.NtI,{})}),(0,Y.jsx)(ms,{children:l.dineInTitle}),(0,Y.jsx)(fs,{children:l.dineInSub})]}),(0,Y.jsxs)(hs,{onClick:()=>n("delivery"),$accent:"#3b82f6",children:[(0,Y.jsx)(gs,{$accent:"#3b82f6",children:(0,Y.jsx)(_.Xpo,{})}),(0,Y.jsx)(ms,{children:l.deliveryTitle}),(0,Y.jsx)(fs,{children:l.deliverySub})]})]})]}),(0,Y.jsxs)(bs,{children:["Powered by ",(0,Y.jsx)("a",{href:"https://menugic.com",target:"_blank",rel:"noopener noreferrer",children:"Menugic"})]})]})}const js=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"#333333";if(!e||"string"!==typeof e)return t;const o=e.trim();return""===o||"null"===o||"undefined"===o?t:o},$s=e=>{try{let t=js(e,"#000000").replace(/^#/,"");return 3===t.length&&(t=t.split("").map((e=>e+e)).join("")),6!==t.length?null:{r:parseInt(t.substr(0,2),16),g:parseInt(t.substr(2,2),16),b:parseInt(t.substr(4,2),16)}}catch{return null}},Cs=e=>{const t=$s(js(e,"#ffffff"));return!t||(.299*t.r+.587*t.g+.114*t.b)/255>.55},As=(e,t)=>{const o=$s(js(e,"#000000"));return o?`rgba(${o.r}, ${o.g}, ${o.b}, ${t})`:e},ks=r.DU`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Almarai:wght@300;400;700;800&display=swap');

  :root {
    --c-bg: ${e=>e.$bg||"#fdfcfa"};
    --c-surface: ${e=>{const t=e.$bg||"#fdfcfa";return Cs(t)?"#ffffff":function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:20;const o=$s(js(e,"#cccccc"));return o?`#${[Math.min(255,o.r+t),Math.min(255,o.g+t),Math.min(255,o.b+t)].map((e=>e.toString(16).padStart(2,"0"))).join("")}`:e}(t,15)}};
    --c-text: ${e=>e.$text||"#1a1a1a"};
    --c-text-2: ${e=>As(e.$text||"#1a1a1a",.65)};
    --c-text-3: ${e=>As(e.$text||"#1a1a1a",.4)};
    --c-accent: ${e=>e.$accent||"#8b6f4e"};
    --c-accent-light: ${e=>e.$accentLight||"#c4a97d"};
    --c-accent-bg: ${e=>e.$accentBg||"rgba(139, 111, 78, 0.06)"};
    --c-border: ${e=>As(e.$text||"#1a1a1a",.12)};
    --c-border-light: ${e=>As(e.$text||"#1a1a1a",.06)};
    --c-gold: ${e=>e.$accentLight||"#c4a97d"};
    --font-display: 'Playfair Display', Georgia, serif;
    --font-body: 'Inter', -apple-system, sans-serif;
    --font-ar: 'Almarai', sans-serif;
  }

  html, body, #root {
    height: 100%;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: var(--font-body);
    background: var(--c-bg) !important;
    -webkit-font-smoothing: antialiased;
  }
  [dir="rtl"] body { font-family: var(--font-ar); }
`,zs=r.i7`
  from { opacity: 0; transform: scale(0.8); }
  to   { opacity: 1; transform: scale(1); }
`,Ss=r.i7`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`,Ls=r.i7`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`,_s=r.Ay.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--c-bg);
  position: relative;
  overflow-x: hidden;
  direction: ${e=>e.dir||"ltr"};
  &[dir="rtl"] { font-family: var(--font-ar); }
`,Ts=r.Ay.button`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  border-radius: 100px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  color: var(--c-text-2);
  cursor: pointer;
  transition: all 0.2s ease;
  &:hover {
    color: var(--c-accent);
  }
  svg { width: 16px; height: 16px; }
  [dir="rtl"] & { right: auto; left: 20px; }
  @media (max-width: 374px) {
    padding: 5px 10px;
    font-size: 12px;
    top: 12px;
    right: 12px;
    [dir="rtl"] & { right: auto; left: 12px; }
  }
`,Is=r.Ay.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 32px 24px 20px;
  position: relative;
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, var(--c-accent-bg) 0%, transparent 70%);
    pointer-events: none;
  }
  @media (min-width: 375px) and (max-width: 639px) {
    padding: 0 0 10px;
  }
  @media (max-width: 374px) {
    padding: 0 0 8px;
  }
`,Es=r.Ay.img`
  width: 220px;
  height: 220px;
  object-fit: contain;
  animation: ${zs} 0.8s cubic-bezier(0.16,1,0.3,1) both;
  position: relative;
  z-index: 1;
  @media (min-width: 375px) and (max-width: 639px) {
    width: 150px;
    height: 150px;
  }
  @media (max-width: 374px) {
    width: 120px;
    height: 120px;
  }
`,Ns=r.Ay.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--c-accent-light), var(--c-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 700;
  color: #fff;
  animation: ${zs} 0.8s cubic-bezier(0.16,1,0.3,1) both;
  position: relative;
  z-index: 1;
  @media (min-width: 375px) and (max-width: 639px) {
    width: 88px;
    height: 88px;
    font-size: 32px;
  }
  @media (max-width: 374px) {
    width: 72px;
    height: 72px;
    font-size: 28px;
  }
`,Ps=r.Ay.h1`
  font-family: var(--font-display);
  font-size: 38px;
  font-weight: 700;
  color: var(--c-text);
  margin-top: 12px;
  letter-spacing: -0.02em;
  line-height: 1.15;
  animation: ${Ss} 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s both;
  [dir="rtl"] & { font-family: var(--font-ar); letter-spacing: 0; }
  @media (min-width: 375px) and (max-width: 639px) {
    font-size: 26px;
    margin-top: 10px;
  }
  @media (max-width: 374px) {
    font-size: 22px;
    margin-top: 8px;
  }
`,Fs=r.Ay.p`
  font-size: 16px;
  font-weight: 400;
  color: var(--c-text-3);
  margin-top: 12px;
  max-width: 400px;
  line-height: 1.6;
  padding: 0 8px;
  animation: ${Ss} 0.7s cubic-bezier(0.16,1,0.3,1) 0.25s both;
  @media (min-width: 375px) and (max-width: 639px) { font-size: 14px; }
  @media (max-width: 374px) { font-size: 13px; }
`,Ms=r.Ay.div`
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--c-gold), transparent);
  margin-top: 32px;
  animation: ${Ss} 0.7s cubic-bezier(0.16,1,0.3,1) 0.35s both;
  @media (min-width: 375px) and (max-width: 639px) { margin-top: 24px; }
  @media (max-width: 374px) { margin-top: 20px; }
`,Rs=r.Ay.section`
  flex: 1;
  max-width: 960px;
  margin: 0 auto;
  padding: 0 24px 64px;
  @media (min-width: 375px) and (max-width: 639px) { padding: 0 14px 40px; }
  @media (max-width: 374px) { padding: 0 10px 32px; }
`,Ds=r.Ay.h2`
  text-align: center;
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--c-accent);
  margin-bottom: 40px;
  animation: ${Ss} 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both;
  [dir="rtl"] & { font-family: var(--font-ar); }
  @media (min-width: 375px) and (max-width: 639px) { margin-bottom: 24px; font-size: 12px; }
  @media (max-width: 374px) { margin-bottom: 20px; font-size: 11px; }
`,Os=r.Ay.div`
  display: grid;
  grid-template-columns: ${e=>e.$count<=2?"1fr":"repeat(2, 1fr)"};
  gap: ${e=>e.$count<=2?"20px":"16px"};
  @media (min-width: 640px) { gap: 24px; }
  @media (max-width: 374px) { gap: ${e=>e.$count<=2?"14px":"10px"}; }
`,Us=r.Ay.article`
  background: var(--c-surface);
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.16,1,0.3,1),
              box-shadow 0.35s cubic-bezier(0.16,1,0.3,1);
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
  animation: ${Ls} 0.7s cubic-bezier(0.16,1,0.3,1) ${e=>.45+.1*(e.$index||0)}s both;
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.10);
  }
  &:hover img.cover-img { transform: scale(1.05); }
  &:hover .card-cta svg {
    transform: translateX(4px);
    [dir="rtl"] & { transform: translateX(-4px) scaleX(-1); }
  }
  @media (min-width: 375px) and (max-width: 639px) { border-radius: 16px; }
  @media (max-width: 374px) { border-radius: 16px; }
`,Bs=r.Ay.div`
  position: relative;
  height: ${e=>e.$single?"360px":"280px"};
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.08) 50%, transparent 100%);
  }
  @media (min-width: 375px) and (max-width: 639px) { height: ${e=>e.$single?"220px":"180px"}; }
  @media (max-width: 374px) { height: ${e=>e.$single?"180px":"140px"}; }
`,qs=r.Ay.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
`,Ws=r.Ay.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--c-border) 0%, var(--c-border-light) 100%);
`,Ys=r.Ay.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  z-index: 1;
  @media (min-width: 375px) and (max-width: 639px) { padding: 12px; }
  @media (max-width: 374px) { padding: 10px; }
`,Vs=r.Ay.h3`
  font-family: var(--font-display);
  font-size: ${e=>e.$single?"28px":"20px"};
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  text-shadow: 0 1px 4px rgba(0,0,0,0.3);
  [dir="rtl"] & { font-family: var(--font-ar); text-align: right; }
  @media (min-width: 375px) and (max-width: 639px) { font-size: ${e=>e.$single?"20px":"15px"}; }
  @media (max-width: 374px) { font-size: ${e=>e.$single?"17px":"13px"}; }
`,Hs=r.Ay.p`
  font-size: ${e=>e.$single?"15px":"13px"};
  color: rgba(255,255,255,0.85);
  line-height: 1.5;
  margin-top: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  [dir="rtl"] & { text-align: right; }
  @media (min-width: 375px) and (max-width: 639px) { font-size: ${e=>e.$single?"13px":"11px"}; }
  @media (max-width: 374px) { font-size: ${e=>e.$single?"12px":"10px"}; -webkit-line-clamp: ${e=>e.$single?"2":"1"}; }
`,Xs=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${e=>e.$single?"14px 20px":"12px 16px"};
  border-top: 1px solid var(--c-border-light);
  @media (min-width: 375px) and (max-width: 639px) { padding: ${e=>e.$single?"12px 16px":"10px 12px"}; }
  @media (max-width: 374px) { padding: ${e=>e.$single?"10px 14px":"8px 10px"}; }
`,Ks=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  @media (min-width: 375px) and (max-width: 639px) { gap: 5px; }
  @media (max-width: 374px) { gap: 4px; }
`,Js=r.Ay.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  color: var(--c-text-3);
  background: var(--c-accent-bg);
  transition: color 0.2s ease, background 0.2s ease, transform 0.2s ease;
  text-decoration: none;
  position: relative;
  z-index: 2;
  &:hover {
    color: var(--c-accent);
    background: var(--c-border);
    transform: translateY(-1px);
  }
  svg { width: 14px; height: 14px; }
  @media (min-width: 375px) and (max-width: 639px) {
    width: 26px; height: 26px;
    svg { width: 12px; height: 12px; }
  }
  @media (max-width: 374px) {
    width: 24px; height: 24px;
    svg { width: 11px; height: 11px; }
  }
`,Qs=r.Ay.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: ${e=>e.$single?"13px":"12px"};
  font-weight: 600;
  color: var(--c-accent);
  margin-left: auto;
  svg {
    width: ${e=>e.$single?"16px":"14px"};
    height: ${e=>e.$single?"16px":"14px"};
    transition: transform 0.2s ease;
  }
  [dir="rtl"] & { margin-left: 0; margin-right: auto; }
  [dir="rtl"] & svg { transform: scaleX(-1); }
  @media (min-width: 375px) and (max-width: 639px) { font-size: ${e=>e.$single?"11px":"10px"}; gap: 4px; svg { width: 12px; height: 12px; } }
  @media (max-width: 374px) { font-size: ${e=>e.$single?"10px":"9px"}; gap: 3px; svg { width: 11px; height: 11px; } }
`,Zs=r.Ay.footer`
  text-align: center;
  padding: 16px 24px;
  border-top: 1px solid var(--c-border-light);
  margin-top: auto;
  animation: ${Ss} 0.7s cubic-bezier(0.16,1,0.3,1) 0.8s both;
`,Gs=r.Ay.p`
  font-size: 13px;
  color: var(--c-text-3);
  a {
    color: var(--c-accent);
    text-decoration: none;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`,ed={en:{toggle:"\u0639\u0631\u0628\u064a",explore:"Our Brands",visit:"Visit",powered:"Powered by"},ar:{toggle:"EN",explore:"\u0639\u0644\u0627\u0645\u0627\u062a\u0646\u0627 \u0627\u0644\u062a\u062c\u0627\u0631\u064a\u0629",visit:"\u0632\u064a\u0627\u0631\u0629",powered:"\u0645\u062f\u0639\u0648\u0645 \u0628\u0648\u0627\u0633\u0637\u0629"}},td=e=>{let{platform:t}=e;switch(null===t||void 0===t?void 0:t.toLowerCase()){case"instagram":return(0,Y.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,Y.jsx)("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5"}),(0,Y.jsx)("circle",{cx:"12",cy:"12",r:"5"}),(0,Y.jsx)("circle",{cx:"17.5",cy:"6.5",r:"1.5",fill:"currentColor",stroke:"none"})]});case"tiktok":return(0,Y.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,Y.jsx)("path",{d:"M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.48z"})});case"facebook":return(0,Y.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,Y.jsx)("path",{d:"M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"})});case"whatsapp":return(0,Y.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:[(0,Y.jsx)("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"}),(0,Y.jsx)("path",{d:"M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"})]});case"twitter":case"x":return(0,Y.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,Y.jsx)("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})});case"snapchat":return(0,Y.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,Y.jsx)("path",{d:"M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12.922-.214.094-.03.189-.048.284-.048.246 0 .482.105.655.3.17.2.255.476.205.742-.105.6-.645.93-1.109 1.2-.15.09-.285.16-.406.24-.39.24-.605.45-.615.6-.009.12.056.285.195.54.33.6.63 1.14.78 1.44.105.21.18.39.21.555.165.9-.36 1.125-.615 1.215l-.045.015c-.087.03-.178.054-.294.084-.465.12-.918.237-1.424.487-.225.12-.39.254-.555.39-.57.48-1.245 1.05-3.21 1.05-1.905 0-2.592-.54-3.15-1.02-.195-.165-.375-.315-.615-.435-.51-.255-.96-.375-1.425-.495-.12-.03-.21-.054-.285-.075-.27-.105-.78-.315-.615-1.215.03-.165.105-.345.21-.555.15-.3.45-.84.78-1.44.135-.255.21-.42.195-.54-.015-.15-.225-.36-.615-.6-.12-.075-.255-.15-.405-.24-.42-.24-1.005-.585-1.11-1.2-.045-.255.03-.525.195-.72.165-.195.39-.3.63-.3.105 0 .21.015.315.05.255.09.59.2.885.21.03 0 .06 0 .09-.015.21-.015.375-.075.405-.09-.006-.12-.015-.27-.027-.45l-.003-.06c-.105-1.635-.225-3.66.3-4.86C7.44 1.065 10.785.793 11.775.793h.435z"})});default:return(0,Y.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,Y.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,Y.jsx)("path",{d:"M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"})]})}};function od(e){var t,o;let{restaurant:i,restaurantName:n,activeLanguage:r,children:a}=e;const l=(0,k.wA)(),s=r||"en",d="ar"===s,c=ed[s],p=(null===i||void 0===i||null===(t=i.languages)||void 0===t?void 0:t.includes(","))||(null===i||void 0===i||null===(o=i.languages)||void 0===o?void 0:o.includes("&")),u=e=>d?e.ar_slogan||e.en_slogan||"":e.en_slogan||"",x=e=>d?e.ar_slogan_subtext||e.en_slogan_subtext||"":e.en_slogan_subtext||"";let h="#8b6f4e",g="#fdfcfa",m="#1a1a1a";try{const e="string"===typeof(null===i||void 0===i?void 0:i.theme)?JSON.parse(i.theme):null===i||void 0===i?void 0:i.theme;null!==e&&void 0!==e&&e.mainColor&&(h=e.mainColor),null!==e&&void 0!==e&&e.backgroundColor&&(g=e.backgroundColor),null!==e&&void 0!==e&&e.textColor&&(m=e.textColor)}catch(b){}const f=d?(null===i||void 0===i?void 0:i.ar_slogan)||(null===i||void 0===i?void 0:i.en_slogan)||"":(null===i||void 0===i?void 0:i.en_slogan)||"",v=d?(null===i||void 0===i?void 0:i.ar_slogan_subtext)||(null===i||void 0===i?void 0:i.en_slogan_subtext)||"":(null===i||void 0===i?void 0:i.en_slogan_subtext)||"";return(0,Y.jsxs)(_s,{dir:d?"rtl":"ltr",children:[(0,Y.jsx)(ks,{$accent:h,$bg:g,$text:m}),p&&(0,Y.jsxs)(Ts,{onClick:()=>{const e=d?"en":"ar";document.documentElement.dir="ar"===e?"rtl":"ltr",document.documentElement.lang=e,l((0,xe.y)({name:n,activeLanguage:e}))},children:[(0,Y.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,Y.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,Y.jsx)("path",{d:"M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"})]}),c.toggle]}),(0,Y.jsxs)(Is,{children:[null!==i&&void 0!==i&&i.logoURL?(0,Y.jsx)(Es,{src:(0,W.V)(i.logoURL),alt:n}):(0,Y.jsx)(Ns,{children:(n||"M").charAt(0).toUpperCase()}),(0,Y.jsx)(Ps,{children:f||n}),v&&(0,Y.jsx)(Fs,{children:v}),(0,Y.jsx)(Ms,{})]}),(0,Y.jsxs)(Rs,{children:[(0,Y.jsx)(Ds,{children:c.explore}),(0,Y.jsx)(Os,{$count:a.length,children:a.map(((e,t)=>{var o;const i=a.length<=2;return(0,Y.jsxs)(Us,{$index:t,onClick:()=>(e=>{const t=window.location.hostname;t.includes("localhost")||t.includes("127.0.0.1")?window.location.href=`/${e}`:window.location.href=`https://${e}.menugic.com`})(e.name),children:[(0,Y.jsxs)(Bs,{$single:i,children:[e.cover_url?(0,Y.jsx)(qs,{className:"cover-img",src:(0,W.V)(e.cover_url),alt:e.name,loading:"lazy"}):(0,Y.jsx)(Ws,{}),(0,Y.jsxs)(Ys,{children:[(0,Y.jsx)(Vs,{$single:i,children:u(e)||e.name}),x(e)&&(0,Y.jsx)(Hs,{$single:i,children:x(e)})]})]}),(0,Y.jsxs)(Xs,{$single:i,children:[(null===(o=e.socialMedia)||void 0===o?void 0:o.filter((e=>{var t;return"whatsapp"!==(null===(t=e.platform)||void 0===t?void 0:t.toLowerCase())})).length)>0&&(0,Y.jsx)(Ks,{children:e.socialMedia.filter((e=>{var t;return"whatsapp"!==(null===(t=e.platform)||void 0===t?void 0:t.toLowerCase())})).map(((e,t)=>{const o=e.link&&!/^https?:\/\//i.test(e.link)?`https://${e.link}`:e.link;return(0,Y.jsx)(Js,{href:o,target:"_blank",rel:"noopener noreferrer",title:e.platform,onClick:e=>e.stopPropagation(),children:(0,Y.jsx)(td,{platform:e.platform})},t)}))}),(0,Y.jsxs)(Qs,{className:"card-cta",$single:i,children:[c.visit,(0,Y.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,Y.jsx)("path",{d:"M5 12h14M12 5l7 7-7 7"})})]})]})]},e.id)}))})]}),(0,Y.jsx)(Zs,{children:(0,Y.jsxs)(Gs,{children:[c.powered," ",(0,Y.jsx)("a",{href:"https://menugic.com",target:"_blank",rel:"noopener noreferrer",children:"Menugic"})]})})]})}var id=o(82436);function nd(){var e,t,o,r;const[a,l]=(0,fe.ok)(),m=a.get("productId"),f=a.get("categoryId"),{restaurantName:v}=(0,z.g)(),b=window.location.hostname.split(".")[0],y="menugic"!==b&&"localhost"!==b&&"www"!==b&&"api"!==b&&"staging-api"!==b?b:v,w=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y]})),j=(0,k.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[y])||void 0===o?void 0:o.activeLanguage)||"en"}));(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===j?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[j]);const $=!(!m&&!f),[C,A]=(0,i.useState)((()=>$?"dine_in":null)),S=e=>{A(e)},[L,_]=(0,i.useState)(null),[T,I]=(0,i.useState)("");(0,i.useEffect)((()=>{if(!T||T.length<2||null===w||void 0===w||!w.id)return;const e=setTimeout((()=>{(0,Wi.trackSearch)(w.id,T)}),1500);return()=>clearTimeout(e)}),[T,null===w||void 0===w?void 0:w.id]);const[E,N]=(0,i.useState)(null),[P,F]=(0,i.useState)(null),[M,R]=(0,i.useState)(!0),D=(2===Number(null===w||void 0===w?void 0:w.template_id)||5===Number(null===w||void 0===w?void 0:w.template_id))&&(!0===(null===w||void 0===w?void 0:w.show_all_items_category)||1===(null===w||void 0===w?void 0:w.show_all_items_category)||"1"===(null===w||void 0===w?void 0:w.show_all_items_category)),O={id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999,image_url:(null===w||void 0===w?void 0:w.logoURL)||(null===w||void 0===w?void 0:w.cover_url)||null},U=[...(null===w||void 0===w?void 0:w.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),B=D?[O,...U]:U,[q,W]=(0,i.useState)(f?B.findIndex((e=>e.id==f)):0),V=(0,k.d4)((e=>(e.cart[y]||[]).reduce(((e,t)=>e+t.quantity),0))),[H,X]=(0,i.useState)(f||(null===B||void 0===B||null===(e=B[0])||void 0===e?void 0:e.id)),K=(0,i.useCallback)((e=>{X(e);const t=new URLSearchParams(a);"all-items"===e?t.delete("categoryId"):t.set("categoryId",e),l(t)}),[a,l]),J=e=>{document.body.style.overflow=null==e?"auto":"hidden",_(e)};(0,i.useEffect)((()=>{if(null!==w&&void 0!==w&&w.id){var e,t;const o=(null===w||void 0===w||null===(e=w.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,Wi.trackVisit)(w.id,o),(0,Wi.trackPageView)(w.id,o)}}),[null===w||void 0===w?void 0:w.id]),(0,i.useEffect)((()=>{const e=a.get("popup");if("feedback"===e||"contactForm"===e){J(e);const t=new URLSearchParams(a);t.delete("popup"),l(t,{replace:!0})}}),[]),(0,i.useEffect)((()=>{const e=e=>{e.preventDefault(),F(e),R(!0)};return window.addEventListener("beforeinstallprompt",e),window.addEventListener("appinstalled",(e=>{console.log("\ud83c\udf89 Application installed successfully!")})),()=>{window.removeEventListener("beforeinstallprompt",e)}}),[]);let Q={};try{Q=JSON.parse((null===w||void 0===w?void 0:w.features)||"{}")}catch(oe){Q={}}const Z=(null===w||void 0===w?void 0:w.sliderImages)||[],G=(!0===(null===w||void 0===w?void 0:w.show_slider_image)||1===(null===w||void 0===w?void 0:w.show_slider_image)||"1"===(null===w||void 0===w?void 0:w.show_slider_image))&&Z.length>0,ee=(null===w||void 0===w?void 0:w.children)||[];if(ee.length>0)return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(n.Z,{restaurant:w,activeLanguage:j}),(0,Y.jsx)(od,{restaurant:w,restaurantName:y,activeLanguage:j,children:ee})]});let te="#8b6f4e";try{const e="string"===typeof(null===w||void 0===w?void 0:w.theme)?JSON.parse(w.theme):null===w||void 0===w?void 0:w.theme;null!==e&&void 0!==e&&e.mainColor&&(te=e.mainColor)}catch(oe){}return C?(0,Y.jsxs)(Al.Provider,{value:{menuMode:C,setMenuMode:S},children:[(0,Y.jsx)(n.Z,{restaurant:w,activeLanguage:j}),(0,Y.jsx)(id.A,{parent:null===w||void 0===w?void 0:w.parent,activeLanguage:j,accentColor:te}),(0,Y.jsxs)(s,{id:"wrapper",children:[(0,Y.jsxs)(d,{onClick:()=>{null!=L&&J(null)},children:[(0,Y.jsx)(c,{showPopup:L}),(0,Y.jsx)(me,{categories:B,activeCategory:H,setactiveCategory:K,setSearchText:I,searchText:T,setshowSidebar:N,showSidebar:E,carouselPosition:q,setcarouselPosition:W,popupHandler:J,showMenuSlider:G,sliderImages:Z,menuMode:C,onModeChange:S}),(0,Y.jsx)(Go,{menu:w.categories,activeCategory:H,showPopup:L,searchText:T,setactiveCategory:K,setcarouselPosition:W,carouselPosition:q,categories:B,menuMode:C})]}),(0,Y.jsx)(p,{onClick:()=>{window.history.pushState({},""),J("location")},children:(0,Y.jsx)(h,{})}),(null===(t=Q)||void 0===t?void 0:t.cart)&&(0,Y.jsxs)(u,{onClick:()=>{window.history.pushState({},""),J("cart")},children:[(0,Y.jsx)(x,{children:V}),(0,Y.jsx)(g,{})]}),(0,Y.jsx)(Oi,{restaurant:w,showPopup:L,popupHandler:J}),(null===(o=Q)||void 0===o?void 0:o.cart)&&(0,Y.jsx)(Pr,{restaurant:w,showPopup:L,popupHandler:J}),(0,Y.jsx)(Vl,{showPopup:L,popupHandler:J,activeCategory:H}),(0,Y.jsx)(Hl.A,{restaurant:w,showPopup:L,popupHandler:J}),(0,Y.jsx)(Xl.A,{restaurant:w,showPopup:L,popupHandler:J}),(0,Y.jsx)(Kl.A,{restaurant:w,showPopup:L,popupHandler:J}),(0,Y.jsx)(Jr,{categories:B,activeCategory:H,setactiveCategory:K,setshowSidebar:N,showSidebar:E,setcarouselPosition:W}),m&&(0,Y.jsx)(kl,{productId:m,searchParams:a,setSearchParams:l}),(null===(r=Q)||void 0===r?void 0:r.install_app)&&(0,Y.jsx)(os,{showInstallPopup:M,onInstall:async()=>{if(!P)return;P.prompt();"accepted"===(await P.userChoice).outcome?console.log("User accepted the install"):console.log("User dismissed the install"),F(null),R(!1)},restaurantName:y,onDismiss:()=>R(!1)})]})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(n.Z,{restaurant:w,activeLanguage:j}),(0,Y.jsx)(id.A,{parent:null===w||void 0===w?void 0:w.parent,activeLanguage:j,accentColor:te}),(0,Y.jsx)(ws,{restaurant:w,restaurantName:y,activeLanguage:j,onSelect:S})]})}},72929:(e,t,o)=>{"use strict";o.d(t,{Z:()=>s,z:()=>l});var i=o(41190);const n=i.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,r=i.i7`
  0% {
    width: 0%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    border-radius: 0px;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  40% {
    width: 92%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
  }
  100% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }

  @media (min-width: 768px) {
    40% {
      width: 88%;
      border-radius: 28px;
    }
    100% {
      width: 88%;
      border-radius: 28px;
    }
  }

  @media (min-width: 1024px) {
    40% {
      width: 85%;
      border-radius: 32px;
    }
    100% {
      width: 85%;
      border-radius: 32px;
    }
  }
`,a=i.i7`
  0% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
  60% {
    width: 92%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 0.5;
  }
  90% {
    opacity: 0.3;
  }
  100% {
    width: 0%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    border-radius: 0px;
    opacity: 0;
  }

  @media (min-width: 768px) {
    0% {
      width: 88%;
      border-radius: 28px;
    }
    60% {
      width: 88%;
      border-radius: 28px;
    }
  }

  @media (min-width: 1024px) {
    0% {
      width: 85%;
      border-radius: 32px;
    }
    60% {
      width: 85%;
      border-radius: 32px;
    }
  }
`,l=i.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?n:"none"}
    0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: auto;
`,s=i.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(
    100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  max-height: calc(
    100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  top: 50%;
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

  animation: ${e=>e.CloseAnimation?r:a}
    0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: forwards;

  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;

  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||"#007bff"}40;
    border-radius: 3px;
  }

  @media (min-width: 768px) {
    width: 88%;
    border-radius: 28px;
  }

  @media (min-width: 1024px) {
    width: 85%;
    border-radius: 32px;
  }
`},20965:(e,t,o)=>{"use strict";o(42564).default},34848:e=>{"use strict";function t(e,t){if("function"!==typeof e)throw new TypeError("argument fn must be a function");return e}function o(e,t,o){if(!e||"object"!==typeof e&&"function"!==typeof e)throw new TypeError("argument obj must be object");var i=Object.getOwnPropertyDescriptor(e,t);if(!i)throw new TypeError("must call property on owner object");if(!i.configurable)throw new TypeError("property must be configurable")}e.exports=function(e){if(!e)throw new TypeError("argument namespace is required");function i(e){}return i._file=void 0,i._ignored=!0,i._namespace=e,i._traced=!1,i._warned=Object.create(null),i.function=t,i.property=o,i}},26340:(e,t,o)=>{"use strict";var i,n=o(34848)("http-errors"),r=o(40203),a=o(53910),l=o(61033),s=o(51798);function d(e){return Number(String(e).charAt(0)+"00")}function c(e,t){var o=Object.getOwnPropertyDescriptor(e,"name");o&&o.configurable&&(o.value=t,Object.defineProperty(e,"name",o))}function p(e){return"Error"!==e.substr(-5)?e+"Error":e}e.exports=function e(){for(var t,o,i=500,r={},l=0;l<arguments.length;l++){var s=arguments[l],c=typeof s;if("object"===c&&s instanceof Error)i=(t=s).status||t.statusCode||i;else if("number"===c&&0===l)i=s;else if("string"===c)o=s;else{if("object"!==c)throw new TypeError("argument #"+(l+1)+" unsupported type "+c);r=s}}"number"===typeof i&&(i<400||i>=600)&&n("non-error status code; use only 4xx or 5xx status codes");("number"!==typeof i||!a.message[i]&&(i<400||i>=600))&&(i=500);var p=e[i]||e[d(i)];t||(t=p?new p(o):new Error(o||a.message[i]),Error.captureStackTrace(t,e));p&&t instanceof p&&t.status===i||(t.expose=i<500,t.status=t.statusCode=i);for(var u in r)"status"!==u&&"statusCode"!==u&&(t[u]=r[u]);return t},e.exports.HttpError=function(){function e(){throw new TypeError("cannot construct abstract class")}return l(e,Error),e}(),e.exports.isHttpError=(i=e.exports.HttpError,function(e){return!(!e||"object"!==typeof e)&&(e instanceof i||e instanceof Error&&"boolean"===typeof e.expose&&"number"===typeof e.statusCode&&e.status===e.statusCode)}),function(e,t,o){t.forEach((function(t){var i,n=s(a.message[t]);switch(d(t)){case 400:i=function(e,t,o){var i=p(t);function n(e){var t=null!=e?e:a.message[o],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:i,writable:!0}),l}return l(n,e),c(n,i),n.prototype.status=o,n.prototype.statusCode=o,n.prototype.expose=!0,n}(o,n,t);break;case 500:i=function(e,t,o){var i=p(t);function n(e){var t=null!=e?e:a.message[o],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:i,writable:!0}),l}return l(n,e),c(n,i),n.prototype.status=o,n.prototype.statusCode=o,n.prototype.expose=!1,n}(o,n,t)}i&&(e[t]=i,e[n]=i)}))}(e.exports,a.codes,e.exports.HttpError)},61033:e=>{"function"===typeof Object.create?e.exports=function(e,t){t&&(e.super_=t,e.prototype=Object.create(t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:e.exports=function(e,t){if(t){e.super_=t;var o=function(){};o.prototype=t.prototype,e.prototype=new o,e.prototype.constructor=e}}},29477:(e,t,o)=>{"use strict";var i=function(){if("undefined"!==typeof self)return self;if("undefined"!==typeof window)return window;if("undefined"!==typeof o.g)return o.g;throw new Error("unable to locate global object")}();e.exports=t=i.fetch,i.fetch&&(t.default=i.fetch.bind(i)),t.Headers=i.Headers,t.Request=i.Request,t.Response=i.Response},40203:e=>{"use strict";e.exports=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){return e.__proto__=t,e}:function(e,t){for(var o in t)Object.prototype.hasOwnProperty.call(e,o)||(e[o]=t[o]);return e})},53910:(e,t,o)=>{"use strict";var i=o(17662);function n(e){if(!Object.prototype.hasOwnProperty.call(r.message,e))throw new Error("invalid status code: "+e);return r.message[e]}function r(e){if("number"===typeof e)return n(e);if("string"!==typeof e)throw new TypeError("code must be a number or string");var t=parseInt(e,10);return isNaN(t)?function(e){var t=e.toLowerCase();if(!Object.prototype.hasOwnProperty.call(r.code,t))throw new Error('invalid status message: "'+e+'"');return r.code[t]}(e):n(t)}e.exports=r,r.message=i,r.code=function(e){var t={};return Object.keys(e).forEach((function(o){var i=e[o],n=Number(o);t[i.toLowerCase()]=n})),t}(i),r.codes=function(e){return Object.keys(e).map((function(e){return Number(e)}))}(i),r.redirect={300:!0,301:!0,302:!0,303:!0,305:!0,307:!0,308:!0},r.empty={204:!0,205:!0,304:!0},r.retry={502:!0,503:!0,504:!0}},51798:e=>{"use strict";e.exports=function(e){return e.split(" ").map((function(e){return e.slice(0,1).toUpperCase()+e.slice(1)})).join("").replace(/[^ _0-9a-z]/gi,"")}},42564:(e,t,o)=>{"use strict";o(29477),o(26340)},17662:e=>{"use strict";e.exports=JSON.parse('{"100":"Continue","101":"Switching Protocols","102":"Processing","103":"Early Hints","200":"OK","201":"Created","202":"Accepted","203":"Non-Authoritative Information","204":"No Content","205":"Reset Content","206":"Partial Content","207":"Multi-Status","208":"Already Reported","226":"IM Used","300":"Multiple Choices","301":"Moved Permanently","302":"Found","303":"See Other","304":"Not Modified","305":"Use Proxy","307":"Temporary Redirect","308":"Permanent Redirect","400":"Bad Request","401":"Unauthorized","402":"Payment Required","403":"Forbidden","404":"Not Found","405":"Method Not Allowed","406":"Not Acceptable","407":"Proxy Authentication Required","408":"Request Timeout","409":"Conflict","410":"Gone","411":"Length Required","412":"Precondition Failed","413":"Payload Too Large","414":"URI Too Long","415":"Unsupported Media Type","416":"Range Not Satisfiable","417":"Expectation Failed","418":"I\'m a Teapot","421":"Misdirected Request","422":"Unprocessable Entity","423":"Locked","424":"Failed Dependency","425":"Too Early","426":"Upgrade Required","428":"Precondition Required","429":"Too Many Requests","431":"Request Header Fields Too Large","451":"Unavailable For Legal Reasons","500":"Internal Server Error","501":"Not Implemented","502":"Bad Gateway","503":"Service Unavailable","504":"Gateway Timeout","505":"HTTP Version Not Supported","506":"Variant Also Negotiates","507":"Insufficient Storage","508":"Loop Detected","509":"Bandwidth Limit Exceeded","510":"Not Extended","511":"Network Authentication Required"}')}}]);
//# sourceMappingURL=586.60f968b9.chunk.js.map
/*! For license information please see 3897.eaf73ca9.chunk.js.LICENSE.txt */
(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[3897],{1202:(e,t,o)=>{"use strict";o.d(t,{c:()=>r});var i=o(32462),n=o(90385);function r(e){if(null==e||""===e)return;if("all-items"===e)return;const t="string"===typeof e?e.trim():String(e);t&&"all-items"!==t&&i.A.put((0,n.O8)(t)).catch((()=>{}))}},88233:(e,t,o)=>{"use strict";o.d(t,{w:()=>c});var i=o(32462),n=o(81432),r=o(90385),a=o(85757),l=o(1202);const s=new Set;const d=async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=arguments.length>2?arguments[2]:void 0;try{0===t&&function(e){if(!e||"all-items"===e)return;const t=String(e);s.has(t)||(s.add(t),(0,l.c)(e))}(e);const a=(0,r.cI)(e,t,o),d=(0,n.getCookie)("accessToken");return(await i.A.get(a,d?{headers:{Authorization:`Bearer ${d}`}}:void 0)).data}catch(a){throw a}},c=(e,t)=>{const o=null!=e?String(e):null;return(0,a.q)({queryKey:["products",o,t||"all"],queryFn:e=>{let{pageParam:i=0}=e;return d(o,i,t)},getNextPageParam:(e,t)=>{if(!(e.length<10))return t.length},keepPreviousData:!0,retry:!1,refetchOnWindowFocus:!1,staleTime:0,enabled:!!o})}},59534:(e,t,o)=>{"use strict";o.d(t,{u:()=>l});var i=o(32462),n=o(81432),r=o(90385),a=o(85757);const l=(e,t)=>(0,a.q)({queryKey:["products-by-restaurant",e,t||"all"],queryFn:o=>{let{pageParam:a=0}=o;return async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=arguments.length>2?arguments[2]:void 0;if(!e)return[];const a=(0,r.qw)(e,t,o),l=(0,n.getCookie)("accessToken");return(await i.A.get(a,l?{headers:{Authorization:`Bearer ${l}`}}:void 0)).data||[]}(e,a,t)},getNextPageParam:(e,t)=>{if(!(e.length<10))return t.length},enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},2743:(e,t,o)=>{"use strict";o.d(t,{A:()=>p});o(88094);var i=o(16750),n=o(50474),r=o(15678);const a=i.Ay.div`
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
`;function p(e){let{parent:t,activeLanguage:o,accentColor:i}=e;if(null===t||void 0===t||!t.name)return null;const p="ar"===o,u=i||"#8b6f4e";return(0,r.jsxs)(a,{$accent:u,onClick:()=>{const e=window.location.hostname;e.includes("localhost")||e.includes("127.0.0.1")?window.location.href=`/${t.name}`:window.location.href=`https://${t.name}.menugic.com`},children:[(0,r.jsx)(c,{$accent:u,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,r.jsx)("path",{d:"M19 12H5M12 19l-7-7 7-7"})}),t.logoURL?(0,r.jsx)(l,{src:(0,n.V)(t.logoURL),alt:t.name,$accent:u}):(0,r.jsx)(s,{$accent:u,children:t.name.charAt(0).toUpperCase()}),(0,r.jsx)(d,{$accent:u,children:p?`\u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 ${t.name}`:`Back to ${t.name}`})]})}},9762:(e,t,o)=>{"use strict";o.d(t,{A:()=>c});o(88094);var i=o(28443),n=o(16750);const r=n.Ay.section`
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
`;var d=o(15678);function c(e){let{images:t,activeLanguage:o="en",variant:n="theme1"}=e;return null!==t&&void 0!==t&&t.length?(0,d.jsxs)(r,{$variant:n,"data-theme12-slider":!0,children:[(0,d.jsx)(a,{"aria-hidden":!0}),(0,d.jsx)(l,{children:(0,d.jsx)(s,{children:(0,d.jsx)(i.A,{images:t,activeLanguage:o})})})]}):null}},28443:(e,t,o)=>{"use strict";o.d(t,{A:()=>f});var i=o(88094),n=o(33578),r=o(95305),a=(o(99425),o(16750));a.i7`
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
  top: 0; right: 0; bottom: 0; left: 0;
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
`;var g=o(15678);const m="https://storage.googleapis.com/menugic-images";function f(e){let{images:t,activeLanguage:o}=e;const a=(0,i.useRef)(null),[f,v]=(0,i.useState)(0),b=(null===t||void 0===t?void 0:t.length)||0;if(!t||0===t.length)return null;return(0,g.jsxs)(l,{className:"m-b10",id:"swiper",children:[(0,g.jsx)(s,{className:"swiper-btn-center-lr1",children:(0,g.jsx)(n.RC,{onSwiper:e=>{a.current=e},onSlideChange:e=>{v(e.realIndex)},modules:[r.Ij],slidesPerView:1.06,spaceBetween:10,loop:!0,loopAdditionalSlides:2,grabCursor:!0,speed:800,autoplay:{delay:3500,disableOnInteraction:!1,pauseOnMouseEnter:!0},className:"home-banner-swiper tag-group recomand-swiper",children:t.map(((e,t)=>{const i=e.url?`${m}/${e.url}`:"",r="ar"===o?e.ar_title:e.en_title;return(0,g.jsx)(n.qr,{children:(0,g.jsx)(d,{className:"card add-banner",style:{backgroundImage:i?`url(${i})`:void 0},children:(0,g.jsx)(c,{className:"card-body",children:(0,g.jsx)(p,{className:"card-info w-70",children:(0,g.jsx)(u,{className:"title mb-2 text-white",children:r||""})})})})},e.id||t)}))})}),b>1&&(0,g.jsx)(g.Fragment,{children:(0,g.jsx)(x,{children:t.map(((e,t)=>(0,g.jsx)(h,{$active:t===f,onClick:()=>(e=>{a.current&&a.current.slideToLoop(e),v(e)})(t),"aria-label":`Go to slide ${t+1}`},t)))})})]})}},23494:(e,t,o)=>{"use strict";o.r(t),o.d(t,{default:()=>dd});var i=o(88094),n=o(69536),r=o(16750),a=o(19366),l=o(38924);const s=r.Ay.div`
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

    pointer-events: ${e=>e.showPopup?"auto":"none"}; /* while a popup is open, a tap outside it lands here and closes it */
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
`;var m=o(92667);const f=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
`,v=(r.Ay.div`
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
`;var k=o(90414),z=o(23373),L=o(42496),S=o(81565),_=o(31894);const T=r.Ay.div`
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

`,D=r.Ay.img`
width:20px;
height:20px;

`,R=r.Ay.div`
 display: flex;
justify-content: center; 
flex:0.8;
width: 100%;
`,B=r.Ay.span`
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
inset-inline-end: 0px;
[dir="rtl"] & { transform: scaleX(-1); }
color:${e=>e.theme.textColor};
@media (min-width: 1024px) {
        right: 20px;
    }
`,O=(0,r.Ay)(_.NaI)`
position: absolute;
font-size: 22px;
left: 0px;
color:${e=>e.theme.textColor};
rotate: calc(180deg);
@media (min-width: 1024px) {
        left: 20px;
    }
`;var q=o(1202),W=o(50474),V=o(15678);function Y(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,z.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d]})),u=(0,i.useRef)([]);return(0,i.useEffect)((()=>{u.current=u.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{u.current[r]&&u.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,V.jsxs)(T,{children:[(null===t||void 0===t?void 0:t.length)>4&&r>=1&&(0,V.jsx)(O,{onClick:()=>{r>0&&a(r-1)}}),(0,V.jsx)(I,{children:(0,V.jsx)(E,{carouselPosition:r,children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,V.jsx)(N,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,q.c)(e),n(e),a(t)})(e.id,t),ref:e=>u.current[t]=e,children:(0,V.jsxs)(P,{activeCategory:o,categoryId:e.id,children:[(0,V.jsx)(F,{children:(0,V.jsx)(M,{activeCategory:o,categoryId:e.id,children:(0,V.jsx)(D,{src:e.image_url?(0,W.V)(e.image_url):e.isAllItems&&null!==p&&void 0!==p&&p.logoURL?`https://storage.googleapis.com/menugic-images/${p.logoURL}`:e.isAllItems&&null!==p&&void 0!==p&&p.cover_url?`https://storage.googleapis.com/menugic-images/${p.cover_url}`:""})})}),(0,V.jsx)(R,{children:(0,V.jsxs)(B,{activeCategory:o,categoryId:e.id,children:["en"==c?e.en_category:e.ar_category,(0,L.$1)(e)&&(0,V.jsx)(S.MV,{lang:c,style:{marginInlineStart:6,fontSize:9,padding:"1px 6px"}})]})})]})})))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,V.jsx)(U,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}const X=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,H=r.Ay.div`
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
  margin-inline-start: ${e=>0!=e.index&&"8px"};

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
inset-inline-end: 0px;
[dir="rtl"] & { transform: scaleX(-1); }
color:${e=>e.theme.textColor};
`;function te(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,z.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,i.useRef)([]);return(0,i.useEffect)((()=>{p.current=p.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{p.current[r]&&p.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,V.jsxs)(X,{children:[(0,V.jsx)(H,{children:(0,V.jsx)(K,{children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,V.jsx)(J,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,q.c)(e),n(e),a(t)})(e.id,t),index:t,ref:e=>p.current[t]=e,children:(0,V.jsx)(Q,{activeCategory:o,categoryId:e.id,children:(0,V.jsx)(Z,{children:(0,V.jsxs)(G,{activeCategory:o,categoryId:e.id,children:["en"===c?e.en_category:e.ar_category,(0,L.$1)(e)&&(0,V.jsx)(S.MV,{lang:c,style:{marginInlineStart:6,fontSize:9,padding:"1px 6px"}})]})})})},e.id)))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,V.jsx)(ee,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}function oe(e){let{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}=e;const{restaurantName:a}=(0,z.g)(),l=window.location.hostname.split(".")[0],s="menugic"!==l&&"localhost"!==l&&"www"!==l&&"api"!==l&&"staging-api"!==l?l:a,d=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[s]}));return(0,V.jsxs)(V.Fragment,{children:["vertical-category"==d.category_type&&(0,V.jsx)(Y,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}),"horizantal-withoutIcon"==d.category_type&&(0,V.jsx)(te,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r})]})}var ie=o(82204);const ne=r.Ay.div`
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

`;var xe=o(37816);function he(e){let{setshowSidebar:t,showSidebar:o}=e;const{restaurantName:i}=(0,z.g)(),n=window.location.hostname.split(".")[0],r="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,a=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[r]})),l=(0,k.wA)(),s=e=>{l((0,xe.y)({name:r,activeLanguage:e}))};return(0,V.jsxs)(ne,{children:[(0,V.jsx)(ae,{src:a.logoURL&&`https://storage.googleapis.com/menugic-images/${a.logoURL}`}),(0,V.jsxs)(re,{children:[(0,V.jsx)(le,{children:(0,V.jsx)(ue,{onClick:()=>{t(!o)}})}),(0,V.jsx)(le,{children:"en&ar"==(null===a||void 0===a?void 0:a.languages)&&(0,V.jsxs)(se,{children:[(0,V.jsx)(de,{}),(0,V.jsx)(ce,{activeLanguage:a.activeLanguage}),(0,V.jsx)(pe,{activeLanguage:a.activeLanguage,language:"en",onClick:()=>s("en"),children:"En"}),(0,V.jsx)(pe,{activeLanguage:a.activeLanguage,language:"ar",onClick:()=>s("ar"),children:"Ar"})]})})]})]})}var ge=o(9762);function me(e){var t,o;let{activeCategory:i,setactiveCategory:n,categories:r,setSearchText:a,searchText:l,setshowSidebar:s,showSidebar:d,carouselPosition:c,setcarouselPosition:p,popupHandler:u,showMenuSlider:x,sliderImages:h,menuMode:g,onModeChange:m}=e;const{restaurantName:L}=(0,z.g)(),S=window.location.hostname.split(".")[0],T="menugic"!==S&&"localhost"!==S&&"www"!==S&&"api"!==S&&"staging-api"!==S?S:L,I=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[T].activeLanguage})),E={dine_in:{en:"Dine In",ar:"\u062a\u0646\u0627\u0648\u0644 \u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645"},delivery:{en:"Delivery",ar:"\u062a\u0648\u0635\u064a\u0644"}};return(0,V.jsxs)(f,{children:[(0,V.jsx)(he,{setshowSidebar:s,showSidebar:d}),g&&(0,V.jsxs)(C,{onClick:()=>m("dine_in"===g?"delivery":"dine_in"),children:[(0,V.jsx)(A,{children:"dine_in"===g?(0,V.jsx)(_.NtI,{}):(0,V.jsx)(_.Xpo,{})}),"ar"===I?null===(t=E[g])||void 0===t?void 0:t.ar:null===(o=E[g])||void 0===o?void 0:o.en]}),x&&(0,V.jsx)(ge.A,{images:h,activeLanguage:I||"en",variant:"theme2"}),(0,V.jsx)(oe,{categories:r,activeCategory:i,setactiveCategory:n,carouselPosition:c,setcarouselPosition:p}),(0,V.jsxs)(v,{children:[(0,V.jsxs)(b,{children:[(0,V.jsx)(w,{activeLanguage:I}),(0,V.jsx)(y,{type:"text",activeLanguage:I,dir:"en"==I?"ltr":"rtl",placeholder:"en"==I?"Search Category":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{a(e.target.value)},value:l})]}),(0,V.jsxs)(j,{onClick:()=>{window.history.pushState({},""),u("share")},children:["en"==I&&(0,V.jsx)($,{}),"en"==I?"Share":"\u0646\u0634\u0631","en"!==I&&(0,V.jsx)($,{})]})]})]})}var fe=o(43930),ve=o(32462);const be=r.Ay.div`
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
`,Le=r.Ay.div`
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
`,Se=r.Ay.div`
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
`,De=r.Ay.div`
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: ${e=>e.theme.BoxColor};
    border-radius: 20px;
    position: relative;

    //cjhange loadeeerr wrappperr and this oneee colorrrr

`,Re=r.Ay.img`
width:90%;
height:100%;
object-fit: cover;
border-radius: 10px;
visibility: ${e=>e.imageLoaded?"visible":"hidden"};
/* display:${e=>e.imageLoaded?"block":"none"} */
`,Be=r.Ay.div`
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
align-items: flex-start;
gap:5px;
height: 10vh;
margin-top: 5px;

`,Oe=r.Ay.span`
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


`,Ve=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;

`,Ye=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,Xe=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: #333; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Ye} 1s linear infinite; /* Apply animation */
`,He=r.Ay.div`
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
`;var Ze=o(29212);const Ge=(e,t)=>"delivery"===t&&e.delivery_price?parseFloat(e.delivery_price):parseFloat(e.en_price);var et=o(90385),tt=o(22269),ot=o(76913);o(78037);const it=i.forwardRef(((e,t)=>{var o,n,r,a;let{plate:s,setactivePlate:d,activePlate:c,index:p,showPopup:u,setSearchParams:x,searchParams:h,activeCategoryId:g,categories:m,disableDetails:f,menuMode:v,wishlistIds:b,onWishlistChange:y}=e;const{restaurantName:w}=(0,z.g)(),j=window.location.hostname.split(".")[0],$="menugic"!==j&&"localhost"!==j&&"www"!==j&&"api"!==j&&"staging-api"!==j?j:w,C=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[$]})),[A,S]=((0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[$].activeLanguage})),(0,i.useState)(!1)),_=(0,ot.Q)(null===C||void 0===C?void 0:C.currency),T=(0,tt.wU)($),I=b&&"function"===typeof b.has&&b.has(s.id),E=m.find((e=>e.id==g));let N;N=0===parseFloat(E.discount)?parseFloat(s.discount):parseFloat(E.discount);const P=Boolean(null===s||void 0===s?void 0:s.out_of_stock)||1===Number(null===s||void 0===s?void 0:s.out_of_stock),F=(0,L.Ah)(s,m||(null===C||void 0===C?void 0:C.categories)),M=null!==(o=null===(n=s.images)||void 0===n?void 0:n.findIndex((e=>e.id===s.new_cover_id)))&&void 0!==o?o:-1,D=M>=0&&(null===(r=s.images)||void 0===r||null===(a=r[M])||void 0===a?void 0:a.url),R=null!==C&&void 0!==C&&C.logoURL?(0,W.V)(C.logoURL):null,B=D?(0,W.V)(s.images[M].url):R||"";return(0,V.jsx)(Me,{index:p,activePlate:c,className:"lazy-load",children:(0,V.jsxs)(De,{children:[!A&&(0,V.jsx)(He,{children:(0,V.jsx)(Xe,{})}),(0,V.jsxs)(Be,{onClick:()=>{if(null==c&&A&&!u){f||d(p);const e=new URLSearchParams(h);e.set("productId",null===s||void 0===s?void 0:s.id),g&&e.set("categoryId",g),x(e),window.history.pushState({},"",`?${e.toString()}`),document.body.style.overflow="hidden"}},children:[s.new&&!P&&!F&&(0,V.jsx)(Ke,{children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"NEW !":"! \u062c\u062f\u064a\u062f"}),(P||F)&&(0,V.jsx)(Je,{children:(0,V.jsx)("span",{children:F?(0,L.YO)(null===C||void 0===C?void 0:C.activeLanguage):"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631"})}),(0,V.jsx)(Re,{ref:t,onLoad:()=>{S(!0)},src:B,imageLoaded:A}),T&&(0,V.jsx)(Qe,{type:"button",activeLanuguage:null===C||void 0===C?void 0:C.activeLanguage,$filled:I,onClick:e=>{e&&(e.preventDefault(),e.stopPropagation()),T&&null!==s&&void 0!==s&&s.id&&(async()=>{try{I?await ve.A.delete((0,et.Vr)(s.id),{headers:{Authorization:`Bearer ${T}`}}):await ve.A.post(et.Vb,{product_id:s.id},{headers:{Authorization:`Bearer ${T}`}}),null===y||void 0===y||y()}catch(e){console.error("Wishlist error:",e)}})()},onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchStart:e=>e.stopPropagation(),children:(0,V.jsx)(l.phF,{size:16})})]}),(0,V.jsxs)(Ue,{activeLanuguage:null===C||void 0===C?void 0:C.activeLanguage,children:[(0,V.jsx)(Oe,{fontSize:null===C||void 0===C?void 0:C.font_size,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?s.en_name:s.ar_name}),(()=>{const e=Ge(s,v);return!isNaN(e)&&e>0?(0,V.jsxs)(qe,{children:[(0,V.jsx)(We,{discounted:0!=N,children:(0,Ze.T)(e,_)}),(0,V.jsx)(Ve,{children:0!=N&&(0,Ze.T)(e*(1-parseFloat(N)/100),_)})]}):null})()]})]})})}));var nt=o(40271),rt=o(78037),at=o.n(rt);const lt=r.Ay.div`
  
position: fixed;
height: calc(var(--app-vh, 1vh) * 100);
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
`)(t,o,i)}} 0.8s;
    height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 100)":"calc(var(--app-vh, 1vh) * 30)"}; */

    }

`,st=r.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`,dt=(r.i7`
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
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"calc(var(--app-vh, 1vh) * 55)":"calc(var(--app-vh, 1vh) * 70)"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)":"unset"};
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
    min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 50)":"calc(var(--app-vh, 1vh) * 65)":"unset"};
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
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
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
  /* height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 25)"}; */
  height: ${e=>e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)"};

  border-radius:40px;
  margin-top: 0px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${st} 0.4s;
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
`),zt=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Lt=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${kt} 0.8s ease-in-out;

`,St=r.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: flex-start;
  flex-direction: column;
  /* align-items: center; */
  position: relative;
  margin-top: 20px;
  padding-bottom: calc(var(--app-vh, 1vh) * 10);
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
`,Dt=r.Ay.button`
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
`,Rt=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Bt=r.Ay.div`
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
`,Ot=r.Ay.div`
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
`,Vt=r.Ay.div`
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
`,Yt=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`,Xt=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,Ht=r.Ay.input`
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
  top: 0; right: 0; bottom: 0; left: 0;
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
  max-height: calc(var(--app-vh, 1vh) * 90);
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var Gt=o(86770);const eo=r.Ay.div`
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
`;function po(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,V.jsxs)(eo,{CloseAnimation:i,children:[(0,V.jsxs)(to,{children:[(0,V.jsx)(oo,{carouselIndex:t,children:(0,V.jsx)(io,{})}),o.map((e=>(0,V.jsx)(no,{children:(0,V.jsx)(ro,{})})))]}),!n&&(0,V.jsxs)(ao,{children:[(0,V.jsx)(lo,{children:"Swipe"}),(0,V.jsx)(co,{})]})]})}r.Ay.form`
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

`);var bo=o(6602),yo=o(11616);function wo(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,V.jsxs)(xo,{index:r,children:[(0,V.jsx)(uo,{children:t.label}),t.values.map((e=>(0,V.jsxs)(go,{children:[s.some((t=>t===e.label))?(0,V.jsx)(fo,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,V.jsx)(yo.RXm,{size:"15px"})}):(0,V.jsx)(mo,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,V.jsx)(bo.OiG,{})}),(0,V.jsx)(ho,{children:e.label})]}))),(c=a,c in l?(0,V.jsx)(vo,{children:"This field is required"}):null)]});var c}const jo=r.Ay.div`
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
`,Lo=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,So=r.Ay.div`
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

`);function To(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;console.log(s),console.log(d);const[c,p]=(0,i.useState)(!1),[u,x]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),h=(0,i.useRef)(null),g=e=>{x(e.label),p(!1),r(o.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,V.jsxs)(jo,{ref:h,index:l,children:[(0,V.jsx)(uo,{children:o.label}),o.data.values.length>8?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)($o,{onClick:()=>p((e=>!e)),children:[u||a,(0,V.jsx)(Co,{className:c?"up":"",children:"\u25bc"})]}),(0,V.jsx)(Ao,{isOpen:c,children:o.data.values.map(((e,t)=>(0,V.jsx)(ko,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,V.jsx)(V.Fragment,{children:(0,V.jsx)(zo,{children:o.data.values.map(((e,t)=>(0,V.jsx)(Lo,{children:(0,V.jsx)(So,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,V.jsx)(_o,{children:"This field is required"}):null)]});var f}const Io=r.Ay.div`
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

`);function Do(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,V.jsxs)(Io,{index:r,children:[(0,V.jsx)(uo,{children:t.label}),t.values.map((e=>(0,V.jsxs)(No,{children:[(0,V.jsx)(Po,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,V.jsx)(Fo,{selected:s.label==e.label})}),(0,V.jsx)(Eo,{children:e.label})]}))),(c=a,c in l?(0,V.jsx)(Mo,{children:"This field is required"}):null)]});var c}function Ro(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,finalDiscount:l,formErrors:s}=e;(0,i.useEffect)((()=>{c(r)}),[r]);const d=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,V.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return console.log(e.key),(0,V.jsx)(wo,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"select":return console.log(e.key),(0,V.jsx)(To,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"radio":return(0,V.jsx)(Do,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});default:return null}})(e,t)))})}var Bo=o(28479),Uo=o(63696),Oo=o(37844),qo=o(11727),Wo=(o(91928),o(61971)),Vo=o(33578),Yo=o(95305),Xo=(o(99425),o(31978),o(49071),o(91312));const Ho=o(78037);function Ko(e){var t,o,n,r,a,s,d,c,p,u,x,h,g,m,f;let{activePlate:v,setactivePlate:b,menu:y,plates:w,productPositions:j,categories:$,activeCategoryId:C,setSearchParams:A,searchParams:S}=e;const{restaurantName:T}=(0,z.g)(),I=window.location.hostname.split(".")[0],E="menugic"!==I&&"localhost"!==I&&"www"!==I&&"api"!==I&&"staging-api"!==I?I:T,N=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[E]})),P=$.find((e=>e.id==C)),{response:F}=(0,Wo.$)({productId:null===(t=w[v])||void 0===t?void 0:t.id});(0,i.useEffect)((()=>{var e;let t=null;var o,i;Ho.isEmpty(null===(e=w[v])||void 0===e?void 0:e.form_json)||(t=Ho.isEmpty(JSON.parse(null===(o=w[v])||void 0===o?void 0:o.form_json))?null===P||void 0===P?void 0:P.form_json:null===(i=w[v])||void 0===i?void 0:i.form_json);if(Ho.isEmpty(t))D({});else{var n;const e=JSON.parse(t);if(D(e),2===(null===e||void 0===e?void 0:e.version)&&(null===e||void 0===e||null===(n=e.sizes)||void 0===n?void 0:n.length)>0){var r;const t=parseFloat(null===(r=w[v])||void 0===r?void 0:r.en_price)||0,o=e.sizes.find((e=>"absolute"===e.priceMode&&Number(e.priceModifier)===t));B((()=>({...(0,qo.KE)(),sizeId:o?o.id:e.sizes[0].id})))}}}),[N.activeLanguage]);const[M,D]=(0,i.useState)({}),[R,B]=(0,i.useState)({}),[U,O]=(0,i.useState)({}),q=(0,k.wA)(),[Y,X]=(0,i.useState)(1),[H,K]=(0,i.useState)(!1),J=(0,i.useRef)(null),[Q,Z]=(0,i.useState)(!1),[G,ee]=(0,i.useState)(1),[te,oe]=(0,i.useState)({x:0,y:0}),[ie,ne]=(0,i.useState)(!1),re=(0,i.useRef)(null),ae=(0,i.useRef)(null),le=(0,i.useRef)(0);let se;se=0===parseFloat(P.discount)?parseFloat(w[v].discount):parseFloat(P.discount);const de=(null===(o=w[v])||void 0===o?void 0:o.en_price)||"0",ce=de.includes(".")?parseFloat(de).toFixed(2):parseFloat(de).toFixed(0),[pe,ue]=(0,i.useState)(ce),[xe,he]=(0,i.useState)(""),ge=(0,i.useRef)(!1),me=e=>{!ge.current&&_e||ue(e)},[fe,ve]=(0,i.useState)(!0),[be,ye]=(0,i.useState)(0),we=()=>{setTimeout((()=>{b(null),document.body.style.overflow="auto"}),700),ve(!1),S.delete("productId"),A(S)},[je,$e]=(0,i.useState)(!1),Ce=()=>{K(!0),ye(be+1)},Ae=()=>{K(!0),ye(be-1)},ke=(0,i.useRef)(null),[ze,Le]=(0,i.useState)(null),Se=()=>{ee(1),oe({x:0,y:0}),Z(!0)};(0,i.useEffect)((()=>{const e=()=>{we()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const _e=2===(null===M||void 0===M?void 0:M.version)&&Array.isArray(null===M||void 0===M?void 0:M.sizes);const Te=null!==N&&void 0!==N&&N.logoURL?(0,W.V)(N.logoURL):null;let Ie=[...null!==(n=null===(r=w[v])||void 0===r?void 0:r.images)&&void 0!==n?n:[]];0===Ie.length&&Te&&(Ie=[{id:"fallback-logo",url:N.logoURL,isFallback:!0}]);const Ee=Ie.findIndex((e=>{var t;return e.id===(null===(t=w[v])||void 0===t?void 0:t.new_cover_id)}));if(Ee>0){const[e]=Ie.splice(Ee,1);Ie.unshift(e)}const[Ne,Pe]=(0,i.useState)({}),Fe=e=>{Pe((t=>({...t,[e]:!0})))},Me="en"===(null===N||void 0===N?void 0:N.activeLanguage)?null===(a=w[v])||void 0===a?void 0:a.en_description:null===(s=w[v])||void 0===s?void 0:s.ar_description,De=(0,ot.Q)(null===N||void 0===N?void 0:N.currency);let Re=JSON.parse(N.features);const Be=Boolean(null===(d=w[v])||void 0===d?void 0:d.out_of_stock)||1===Number(null===(c=w[v])||void 0===c?void 0:c.out_of_stock),Ue=(0,L.Ah)(w[v],$||(null===N||void 0===N?void 0:N.categories)),Oe=(null===N||void 0===N?void 0:N.product_details_carousel_style)||"normal";return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(lt,{CloseAnimation:fe,children:[(0,V.jsx)($t,{CloseAnimation:fe,children:(0,V.jsx)(At,{children:"en"==N.activeLanguage?null===y||void 0===y?void 0:y.en_category:null===y||void 0===y?void 0:y.ar_category})}),(0,V.jsx)(dt,{squareDimension:null===(p=w[v])||void 0===p?void 0:p.square_dimension,CloseAnimation:fe,isNormalCarousel:"normal"===Oe,children:1===Ie.length?(0,V.jsx)(pt,{carouselIndex:0,children:(0,V.jsx)(ut,{children:(0,V.jsxs)(xt,{children:[!Ne[0]&&(0,V.jsx)(mt,{children:(0,V.jsx)(gt,{})}),(0,V.jsx)(ft,{src:Ie[0].url?(0,W.V)(Ie[0].url):Te||"",onLoad:()=>Fe(0),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[0],alt:"Image 0"}),(0,V.jsx)(Kt,{onClick:Se,children:(0,V.jsx)(_.gff,{})})]})})}):"normal"===Oe?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(yt,{CloseAnimation:fe,onClick:()=>{K(!0),0!==be&&Ae()}}),(0,V.jsx)(wt,{CloseAnimation:fe,onClick:()=>{K(!0),Ie.length>be+1&&Ce()}}),(0,V.jsx)(pt,{carouselIndex:be,ref:ke,onTouchStart:e=>{Le(e.touches[0].clientX)},onTouchMove:e=>{if(ze){const t=e.touches[0].clientX-ze;t>5?0!==be&&Ae():t<-5&&Ie.length>be+1&&Ce(),Le(null)}},children:Ie.map(((e,t)=>(0,V.jsx)(ut,{children:(0,V.jsxs)(xt,{children:[!Ne[t]&&(0,V.jsx)(mt,{children:(0,V.jsx)(gt,{})}),(0,V.jsx)(ft,{src:Ne[t]||t===be?e.url?(0,W.V)(e.url):Te||"":"",onLoad:()=>Fe(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[t],alt:`Image ${t}`}),be===t&&(0,V.jsx)(Kt,{onClick:Se,children:(0,V.jsx)(_.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Oe?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(yt,{CloseAnimation:fe,onClick:()=>J.current&&J.current.slidePrev()}),(0,V.jsx)(ct,{children:(0,V.jsx)(Vo.RC,{modules:[Yo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{J.current=e},onSlideChange:e=>{ye(e.realIndex),K(!0)},children:Ie.map(((e,t)=>(0,V.jsx)(Vo.qr,{children:(0,V.jsxs)(xt,{children:[!Ne[t]&&(0,V.jsx)(mt,{children:(0,V.jsx)(gt,{})}),(0,V.jsx)(ft,{src:Ne[t]||t===be?e.url?(0,W.V)(e.url):Te||"":"",onLoad:()=>Fe(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[t],$cardSlide:!0,alt:`Image ${t}`}),be===t&&(0,V.jsx)(Kt,{onClick:Se,children:(0,V.jsx)(_.gff,{})})]})},e.id||t)))},null===(u=w[v])||void 0===u?void 0:u.id)}),(0,V.jsx)(wt,{CloseAnimation:fe,onClick:()=>J.current&&J.current.slideNext()})]}):(0,V.jsx)(V.Fragment,{children:(0,V.jsx)(ct,{children:(0,V.jsx)(Vo.RC,{onSwiper:e=>{J.current=e},onSlideChange:e=>{ye(e.realIndex),K(!0)},modules:[Yo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:Ie.map(((e,t)=>(0,V.jsx)(Vo.qr,{children:(0,V.jsxs)(xt,{children:[!Ne[t]&&(0,V.jsx)(mt,{children:(0,V.jsx)(gt,{})}),(0,V.jsx)(ft,{src:Ne[t]||t===be?e.url?(0,W.V)(e.url):Te||"":"",onLoad:()=>Fe(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:fe,Loaded:Ne[t],$cardSlide:!0,alt:`Image ${t}`}),be===t&&(0,V.jsx)(Kt,{onClick:Se,children:(0,V.jsx)(_.gff,{})})]})},e.id||t)))},null===(x=w[v])||void 0===x?void 0:x.id)})})}),1!==Ie.length&&(0,V.jsx)(po,{images:Ie,carouselIndex:be,CloseAnimation:fe,carouselSwiped:H}),(0,V.jsx)(zt,{children:(0,V.jsx)(Lt,{children:(0,V.jsxs)(St,{CloseAnimation:fe,activeLanguage:N.activeLanguage,children:[(0,V.jsx)(_t,{activeLanguage:N.activeLanguage,children:"en"==N.activeLanguage?null===(h=w[v])||void 0===h?void 0:h.en_name:null===(g=w[v])||void 0===g?void 0:g.ar_name}),!Ho.isEmpty(null===(m=w[v])||void 0===m?void 0:m.en_price)&&(0,V.jsxs)(Et,{children:[(0,V.jsx)(Nt,{activeLanguage:N.activeLanguage,discounted:0!=se,children:(0,Ze.T)(pe,De)}),0!=se&&(0,V.jsx)(Pt,{activeLanguage:N.activeLanguage,children:(0,Ze.T)(pe*(1-parseFloat(se)/100),De)})]}),!Ho.isEmpty(Me)&&(0,V.jsx)(Tt,{activeLanguage:N.activeLanguage,dangerouslySetInnerHTML:(0,Xo.b5)(Me)}),(Be||Ue)&&(0,V.jsx)(It,{children:Ue?(0,L.YO)(N.activeLanguage):"en"===N.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,V.jsx)(Oo.A,{macros:null===(f=w[v])||void 0===f?void 0:f.macros,activeLanguage:null===N||void 0===N?void 0:N.activeLanguage}),_e&&(0,V.jsx)(Bo.A,{options:M,formData:R,setFormData:B,formErrors:U,activeLanguage:N.activeLanguage,basePrice:ce,onPriceChange:me,onUserSizeChange:()=>{ge.current=!0}}),!_e&&(null===M||void 0===M?void 0:M.components)&&(0,V.jsx)(Ro,{formSchema:M,onPriceChange:me,formData:R,setFormData:B,basePrice:ce,formErrors:U}),(0,V.jsxs)(Yt,{activeLanguage:N.activeLanguage,children:[(0,V.jsx)(Xt,{children:"en"==N.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,V.jsx)(Ht,{activeLanguage:N.activeLanguage,onChange:e=>he(e.target.value),placeholder:"en"==N.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),(null===Re||void 0===Re?void 0:Re.cart)&&!Be&&!Ue&&(0,V.jsxs)(Mt,{CloseAnimation:fe,children:[(0,V.jsxs)(Bt,{CloseAnimation:fe,children:[(0,V.jsx)(Ut,{onClick:()=>{X(Y+1)},children:"+"}),(0,V.jsx)(qt,{children:Y}),(0,V.jsx)(Ot,{onClick:()=>{Y>1&&X(Y-1)},children:"-"})]}),(0,V.jsxs)(Dt,{onClick:()=>{if(Ue)return;if(_e){var e;const t={};if((null===(e=M.sizes)||void 0===e?void 0:e.length)>0&&(null===R||void 0===R||!R.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void O(t)}else if("{}"!==JSON.stringify(M)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(M,R);if(Object.keys(e).length>0)return void O(e)}let t=(_e?parseFloat((0,Uo.$)(ce,M,R)):parseFloat(pe))*(1-parseFloat(se)/100);setTimeout((()=>{b(null),document.body.style.overflow="auto"}),800),q((0,Gt.bE)(E,w[v],Y,R,t,xe)),ve(!1),X(1),O({})},children:["en"==N.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,V.jsx)(Rt,{children:(0,Ze.T)(Y*((_e?parseFloat((0,Uo.$)(ce,M,R)):pe)*(1-parseFloat(se)/100)),De)})]})]}),(null===Re||void 0===Re?void 0:Re.cart)&&Ue&&(0,V.jsx)(Mt,{CloseAnimation:fe,children:(0,V.jsx)(Dt,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,L.YO)(N.activeLanguage)})})]}),(0,V.jsx)(jt,{onClick:we,CloseAnimation:fe,children:(0,V.jsx)(bt,{})}),(0,V.jsx)(Vt,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),$e(!0),setTimeout((()=>{$e(!1)}),4e3)},CloseAnimation:fe,children:je?(0,V.jsx)(yo.RXm,{}):(0,V.jsx)(bo.zU_,{})}),Q&&(0,V.jsxs)(Jt,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;ae.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-le.current<300&&(ee((e=>e>1?1:2.5)),oe({x:0,y:0})),le.current=t,re.current={x:e.touches[0].clientX,y:e.touches[0].clientY},ne(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(ae.current){const e=i/ae.current;ee((t=>Math.min(Math.max(t*e,1),5)))}ae.current=i}else if(1===e.touches.length&&ie&&G>1){const t=e.touches[0].clientX-re.current.x,o=e.touches[0].clientY-re.current.y;oe((e=>({x:e.x+t,y:e.y+o}))),re.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{ae.current=null,ne(!1)},children:[(0,V.jsx)(Qt,{onClick:()=>Z(!1),children:(0,V.jsx)(l.$8F,{})}),(0,V.jsx)(Zt,{src:(()=>{const e=Ie[be];return e?e.url?(0,W.V)(e.url):Te||"":""})(),style:{transform:`scale(${G}) translate(${te.x/G}px, ${te.y/G}px)`},alt:"Zoom"})]})]})}var Jo=o(88233),Qo=o(59534),Zo=o(49301);const Go=o(78037);function ei(e){var t,o,n;let{menu:r,activeCategory:a,showPopup:l,searchText:s,carouselPosition:d,setcarouselPosition:c,setactiveCategory:p,categories:u,menuMode:x}=e;const[h,g]=(0,i.useState)(null),[m,f]=(0,fe.ok)(),{restaurantName:v}=(0,z.g)(),b=window.location.hostname.split(".")[0],y="menugic"!==b&&"localhost"!==b&&"www"!==b&&"api"!==b&&"staging-api"!==b?b:v,w=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y].activeLanguage})),j=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y]})),$=(0,k.wA)(),[C,A]=(0,i.useState)((()=>new Set)),_=(0,i.useCallback)((async()=>{const e=(0,tt.wU)(y);if(e)try{const{data:t}=await ve.A.get(et.Vb,{headers:{Authorization:`Bearer ${e}`}}),o=(Array.isArray(t)?t:[]).map((e=>e.id));A(new Set(o))}catch{A(new Set)}else A(new Set)}),[y]);(0,i.useEffect)((()=>{_()}),[_]);const[T,I]=(0,i.useState)([]),[E,N]=(0,i.useState)([]),P=(0,i.useRef)(),F=(0,i.useRef)(),M="all-items"===a,D=(null===j||void 0===j?void 0:j.all_items_style)||"grid",R=a&&!M?String(a):null,{data:B,fetchNextPage:U,hasNextPage:O,isFetchingNextPage:q}=(0,Jo.w)(R,x),{data:Y,fetchNextPage:X,hasNextPage:H,isFetchingNextPage:K}=(0,Qo.u)(M?null===j||void 0===j?void 0:j.id:null,x),J=(null===Y||void 0===Y||null===(t=Y.pages)||void 0===t?void 0:t.flat())||[],Q=()=>{const e=null===E||void 0===E?void 0:E.map((e=>{if(e.current){var t;const o=null===(t=e.current)||void 0===t?void 0:t.getBoundingClientRect();return{x:o.left,y:o.top,width:o.width}}return null}));I(e)};(0,i.useEffect)((()=>{m.get("productId")&&g(null)}),[m]),(0,i.useEffect)((()=>{Q()}),[E]),(0,i.useEffect)((()=>{var e;if(r&&null!==a&&(null===B||void 0===B||null===(e=B.pages)||void 0===e?void 0:e.flat().length)>0){var t,o;const e=null===B||void 0===B||null===(t=B.pages)||void 0===t||null===(o=t.flat())||void 0===o?void 0:o.filter((e=>e["en"===w?"en_name":"ar_name"].toLowerCase().includes(s.toLowerCase()))).map((()=>i.createRef()));N(e)}}),[r,a,s,B]),(0,i.useEffect)((()=>{const e=()=>{Q()};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[E]),(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e[0].isIntersecting&&O&&!q&&U()}),{threshold:.1});return P.current&&e.observe(P.current),()=>{P.current&&e.unobserve(P.current)}}),[O,q,U]),(0,i.useEffect)((()=>{if(!M)return;const e=new IntersectionObserver((e=>{e[0].isIntersecting&&H&&!K&&X()}),{threshold:.2});return F.current&&e.observe(F.current),()=>{F.current&&e.unobserve(F.current)}}),[X,H,M,K]);const Z=(null===B||void 0===B||null===(o=B.pages)||void 0===o||null===(n=o.flat())||void 0===n?void 0:n.filter((e=>!(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))&&e["en"===w?"en_name":"ar_name"].toLowerCase().includes(s.toLowerCase()))))||[],G=i.useMemo((()=>{if(!M)return[];return(u||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((e=>{const t=J.filter((t=>{if(Boolean(null===t||void 0===t?void 0:t.hide)||1===Number(null===t||void 0===t?void 0:t.hide))return!1;if(t.category_id!=e.id)return!1;const o=t["en"===w?"en_name":"ar_name"]||"";return!s||function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").toLowerCase().includes(s.toLowerCase())}(o)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:e,items:t}})).filter((e=>e.items.length>0))}),[w,J,u,M,s]);console.log(Z);const[ee,te]=(0,i.useState)(d),[oe,ie]=(0,i.useState)(!1),[ne,re]=(0,i.useState)(u.length<4?3:4);(0,i.useRef)(0),(0,i.useRef)(0);return(0,i.useEffect)((()=>{te(u.findIndex((e=>e.id==a)))}),[a]),(0,i.useEffect)((()=>{M&&g(null)}),[M]),(0,V.jsx)(be,{activeCategory:a,children:M?(0,V.jsxs)(we,{children:[G.map((e=>(0,V.jsxs)(je,{children:[(0,V.jsxs)($e,{activeLanguage:w,children:["en"===w?e.category.en_category:e.category.ar_category,(0,L.$1)(e.category)&&(0,V.jsx)(S.MV,{lang:w,style:{marginInlineStart:8}})]}),"list"===D?(0,V.jsx)(Se,{children:e.items.map(((e,t)=>{var o,i,n,r;const a=u.find((t=>t.id==e.category_id));let l;l=a&&0!==parseFloat(a.discount||0)?parseFloat(a.discount||0):parseFloat(e.discount||0);const s=Ge(e,x),d=0!==l?s*(1-parseFloat(l)/100):s,c=(0,ot.Q)(null===j||void 0===j?void 0:j.currency),p=null!==(o=null===(i=e.images)||void 0===i?void 0:i.findIndex((t=>t.id==e.new_cover_id)))&&void 0!==o?o:0,h=null===(n=e.images)||void 0===n||null===(r=n[p])||void 0===r?void 0:r.url,g=JSON.parse((null===j||void 0===j?void 0:j.features)||"{}"),v=Boolean(null===e||void 0===e?void 0:e.out_of_stock)||1===Number(null===e||void 0===e?void 0:e.out_of_stock),b=(0,L.Ah)(e,u),C=!Go.isEmpty(null===e||void 0===e?void 0:e.form_json)&&!Go.isEmpty(JSON.parse((null===e||void 0===e?void 0:e.form_json)||"{}")),A=!Go.isEmpty(null===a||void 0===a?void 0:a.form_json)&&!Go.isEmpty(JSON.parse((null===a||void 0===a?void 0:a.form_json)||"{}")),k=C||A,z=t=>{if(t.preventDefault(),t.stopPropagation(),null===g||void 0===g||!g.cart||v||b)return;if(k){const t=new URLSearchParams(m);return t.set("productId",e.id),t.set("categoryId","all-items"),f(t),window.history.pushState({},"",`?${t.toString()}`),void(document.body.style.overflow="hidden")}const o=Ge(e,x)*(1-parseFloat(l)/100);$((0,Gt.bE)(y,e,1,{},o,"",x)),Zo.oR.success("en"===w?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")};return(0,V.jsxs)(Fe,{children:[(0,V.jsxs)(_e,{onClick:()=>{const t=new URLSearchParams(m);t.set("productId",e.id),t.set("categoryId","all-items"),f(t),window.history.pushState({},"",`?${t.toString()}`),document.body.style.overflow="hidden"},style:{cursor:"pointer"},children:[(0,V.jsx)(Te,{children:h&&(0,V.jsx)("img",{src:(0,W.V)(h),alt:"en"===w?e.en_name:e.ar_name})}),(0,V.jsxs)(Ie,{activeLanguage:w,children:[(0,V.jsx)(Ee,{children:"en"===w?e.en_name:e.ar_name}),s>0&&(0,V.jsxs)(Ne,{activeLanguage:w,children:[0!==l&&(0,V.jsx)(Pe,{children:(0,Ze.T)(s,c)}),(0,V.jsx)("span",{children:(0,Ze.T)(d,c)})]})]})]}),((null===g||void 0===g?void 0:g.cart)||b)&&(v||b?(0,V.jsx)(Le,{activeLanguage:w,children:b?(0,L.YO)(w):"en"===w?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,V.jsx)(ze,{type:"button",onClick:z,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),z(e)},activeLanguage:w,title:"en"===w?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,V.jsx)(bo._xK,{size:12})}))]},e.id)}))}):(0,V.jsx)(ye,{$noMinHeight:!0,children:e.items.map(((t,o)=>(0,V.jsx)(it,{index:o,plate:t,activePlate:null,setactivePlate:g,showPopup:l,setSearchParams:f,searchParams:m,activeCategoryId:e.category.id,categories:u,disableDetails:!1,menuMode:x,wishlistIds:C,onWishlistChange:_},t.id)))})]},e.category.id))),H&&(0,V.jsx)("div",{ref:F,style:{height:"40px"}}),K&&(0,V.jsx)(Ce,{children:(0,V.jsxs)(Ae,{children:[(0,V.jsx)(ke,{}),"en"===w?"Loading more...":"\u062c\u0627\u0631\u064a \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f..."]})})]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(ye,{activePlate:h,children:[null===r||void 0===r?void 0:r.map(((e,t)=>{if(a==e.id)return(0,V.jsxs)(V.Fragment,{children:[Z.map(((e,t)=>(0,V.jsx)(it,{index:t,plate:e,activePlate:h,setactivePlate:g,ref:E[t],showPopup:l,setSearchParams:f,searchParams:m,activeCategoryId:a,categories:u,menuMode:x,wishlistIds:C,onWishlistChange:_}))),(0,L.$1)(e)&&B&&!s&&0===(Z||[]).length&&(0,V.jsx)(S.nE,{lang:w})]})})),(0,V.jsx)("div",{ref:P,style:{height:"20px"}})]}),null!==h&&!m.get("productId")&&(0,V.jsx)(Ko,{menu:null===r||void 0===r?void 0:r.find((e=>e.id===a)),activePlate:h,setactivePlate:g,plates:Z,productPositions:T,activeCategoryId:a,categories:u,setSearchParams:f,searchParams:m})]})})}var ti=o(53552);const oi=r.Ay.div`
position: fixed;
bottom: ${e=>"location"==e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
visibility: ${e=>"location"==e.showPopup?"visible":"hidden"};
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
padding-bottom: calc(var(--app-vh, 1vh) * 10);
`,ii=(r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),ni=r.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: calc(var(--app-vh, 1vh) * 10);
`,ri=r.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,ai=(r.Ay.div`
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

`),li=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,si=r.Ay.div`
width: 90%;
margin-top: 10px;

`,di=r.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,ci=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,pi=(r.Ay.a`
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
`),ui=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,xi=(0,r.Ay)(bo.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,hi=((0,r.Ay)(nt._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,r.Ay)(bo.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),gi=(0,r.Ay)(ti.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,mi=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,fi=r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,vi=(0,r.Ay)(_.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`,bi=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 50px;
gap:25px;
margin-top: 30px;
`,yi=r.Ay.button`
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
`,wi=r.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,ji=r.Ay.div`
position: absolute;
width:10%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,$i=r.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${wi} 0.5s ease-in-out infinite; /* Infinite animation */

 `,Ci=r.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,Ai=r.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${Ci} 0.5s ease-in-out;
 z-index: 4;

 `,ki=r.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,zi=(0,r.Ay)(nt.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${ki} 0.7s ease-in-out;

`,Li=r.i7`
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
  animation: ${Li} 1s ease-in-out;
  overflow: hidden;

`,_i=r.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: 17px;

`,Ti=r.Ay.button`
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
`,Ii=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Ei=r.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,Ni=r.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 50px;
`,Pi=r.Ay.div`
  display: flex;
  flex-direction: row;
  width: 15px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,Fi=(r.Ay.div`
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

 `),Mi=r.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Di=r.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Ri=o(37444),Bi=o(37740);function Ui(e){var t,o,n,r;let{restaurant:l,showPopup:s,popupHandler:d}=e;const{restaurantName:c}=(0,z.g)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:c,x=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u].activeLanguage})),[h,g]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{d(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,V.jsxs)(oi,{showPopup:s,children:[(0,V.jsx)(ai,{onClick:()=>{d(null)}}),(0,V.jsx)(ni,{children:(0,V.jsx)(ii,{children:(m=null===l||void 0===l?void 0:l.name,m.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,V.jsxs)(bi,{children:[(0,V.jsx)(yi,{activeButton:h,onClick:()=>{g("Call"==h?"":"Call")},children:"Call"!==h?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Ri._Xz,{size:"25px"}),"en"==x?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Si,{activeButton:h,children:null===l||void 0===l||null===(t=l.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,V.jsx)(_i,{children:(0,V.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,V.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,V.jsx)(ji,{activeButton:h,children:(0,V.jsx)($i,{activeButton:h})}),(0,V.jsx)(Ai,{activeButton:h,children:"en"==x?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,V.jsx)(zi,{activeButton:h})]})}),(0,V.jsx)(Ti,{activeButton:h,onClick:()=>{g("Message"==h?"":"Message")},children:"Message"!==h?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(bo.EcP,{size:"25px"}),"en"==x?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Si,{activeButton:h,children:null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.map((e=>(0,V.jsx)(_i,{children:(0,V.jsxs)("a",{href:`https://wa.me/${(0,Bi.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===l||void 0===l?void 0:l.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,V.jsx)(ji,{activeButton:h,children:(0,V.jsx)($i,{activeButton:h})}),(0,V.jsx)(Ai,{activeButton:h,children:"en"==x?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,V.jsx)(zi,{activeButton:h})]})})]}),(0,V.jsxs)(ri,{children:[(null===l||void 0===l||null===(n=l.branches)||void 0===n?void 0:n.name)&&(0,V.jsx)(Ii,{children:"Branches"}),(0,V.jsx)(Ei,{children:null===l||void 0===l||null===(r=l.branches)||void 0===r?void 0:r.map(((e,t)=>{var o;return e.name&&(0,V.jsx)(V.Fragment,{children:(0,V.jsxs)(Ni,{children:[t!==(null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.length)-1&&(0,V.jsx)(Mi,{index:t,children:(0,V.jsx)(Di,{})}),(0,V.jsx)(Pi,{children:(0,V.jsx)(a.sIY,{})}),(0,V.jsx)(Fi,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,V.jsx)(si,{children:(0,V.jsx)(li,{children:"en"==x?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,V.jsxs)(di,{children:[l.socialMedia.find((e=>"Instagram"==e.platform))&&(0,V.jsx)(ci,{href:`https://${l.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,V.jsx)(hi,{})}),l.socialMedia.find((e=>"Facebook"==e.platform))&&(0,V.jsx)(ui,{href:`https://${l.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,V.jsx)(xi,{})}),l.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,V.jsx)(pi,{href:`https://${l.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,V.jsx)(gi,{})})]}),(0,V.jsxs)(mi,{children:["Copyright",(0,V.jsx)(vi,{})," ",(new Date).getFullYear()," "," ",(0,V.jsx)(fi,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var m}const Oi=r.Ay.div`
position: fixed;
bottom: var(--browser-bottom, 0px);
left: 0;
right: 0;
min-height: calc(var(--app-vh, 1vh) * 45);
max-height: calc(var(--app-vh, 1vh) * 95);
overflow-y: auto;
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: transform 0.8s ease-in-out, visibility 0.8s ease-in-out;
transform: translateY(${e=>"cart"==e.showPopup?"0%":"100%"});
visibility: ${e=>"cart"==e.showPopup?"visible":"hidden"};
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 1500;
padding-bottom: 20px;
`,qi=((0,r.Ay)(nt.WQq)`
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
max-height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
overflow: scroll;
margin-top: 20px;

`,r.Ay.div`
height: calc(var(--app-vh, 1vh) * 35);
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
height: calc(var(--app-vh, 1vh) * 11);
margin-top: calc(var(--app-vh, 1vh) * 1);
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

`;var Wi=o(84063),Vi=o(64247),Yi=o(479),Xi=o(69677);const Hi=r.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,Ki=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ji=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 380px;
  overflow-y: auto;
  padding-bottom: 12px;
  flex: 1;
  min-height: 0;
  padding-inline-end: 4px;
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
`,Qi=r.Ay.div`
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
`,Zi=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,Gi=r.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,en=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,tn=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,on=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,nn=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,rn=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,an=r.Ay.button`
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
`,ln=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,sn=r.Ay.button`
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
`,dn=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,cn="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",pn=r.Ay.span`
  ${cn}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,un=r.Ay.span`
  ${cn}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,xn=r.Ay.span`
  ${cn}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,hn=r.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,gn=r.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,mn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,fn=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,vn=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,bn=r.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,yn=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var wn=o(39585);const jn=["Size:","\u0627\u0644\u062d\u062c\u0645:"],$n=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],Cn=["Remove:","\u0628\u062f\u0648\u0646:"];function An(e){let{restaurant:t,activeLanguage:o}=e;const i=(0,k.wA)(),{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,k.d4)((e=>e.cart[l]||[])),d=s.reduce(((e,t)=>e+t.price*t.quantity),0),c="ar"===o?"ar":"en",p=e=>{const t=(0,wn.qh)(e,c);if(!t.length)return null;const{sizeLabel:o,addonLabels:i,removalLabels:n,legacyLines:r}=function(e){const t={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let o=null;for(const i of e)"heading"===i.type?o=jn.includes(i.text)?"size":$n.includes(i.text)?"addons":Cn.includes(i.text)?"removals":"legacy":"size"===o?t.sizeLabel=i.text:"addons"===o?t.addonLabels.push(i.text):"removals"===o?t.removalLabels.push(i.text):t.legacyLines.push(i.text);return t}(t),a=o||i.length||n.length;return(0,V.jsxs)(V.Fragment,{children:[a&&(0,V.jsxs)(dn,{children:[o&&(0,V.jsx)(pn,{children:"ar"===c?`\u0627\u0644\u062d\u062c\u0645: ${o}`:`Size: ${o}`}),i.map((e=>(0,V.jsxs)(un,{children:["+ ",e]},e))),n.map((e=>(0,V.jsx)(xn,{children:e},e)))]}),r.map(((e,t)=>(0,V.jsx)(gn,{children:e},t)))]})},u=(0,ot.Q)(null===t||void 0===t?void 0:t.currency);if(0===s.length)return(0,V.jsx)(Ki,{children:(0,V.jsx)(yn,{children:"ar"===c?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const x=e=>{var t;const o=null===(t=e.images)||void 0===t?void 0:t[0];return o&&o.url?(0,W.V)(o.url):""};return(0,V.jsx)(Ki,{children:(0,V.jsxs)(Ji,{children:[s.map((e=>{const t="ar"===c?e.ar_name:e.en_name,o=(0,Ze.T)(e.price*e.quantity,u);return(0,V.jsx)(Qi,{children:(0,V.jsxs)(Zi,{children:[(0,V.jsx)(Gi,{src:x(e),alt:t}),(0,V.jsxs)(en,{children:[(0,V.jsxs)(tn,{title:t,children:[t,e.menuMode&&"both"!==e.menuMode&&(0,V.jsx)("span",{style:{display:"inline-block",fontSize:"10px",fontWeight:600,padding:"2px 6px",borderRadius:"8px",marginLeft:"6px",marginRight:"6px",background:"dine_in"===e.menuMode?"#e8f5e9":"#e3f2fd",color:"dine_in"===e.menuMode?"#2e7d32":"#1565c0",verticalAlign:"middle"},children:"dine_in"===e.menuMode?"ar"===c?"\u0645\u0637\u0639\u0645":"Dine In":"ar"===c?"\u062a\u0648\u0635\u064a\u0644":"Delivery"})]}),p(e),e.instruction&&(0,V.jsxs)(hn,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,V.jsxs)(on,{children:[(0,V.jsx)(nn,{children:o}),(0,V.jsxs)(rn,{children:[(0,V.jsx)(an,{onClick:()=>{return t=e.uniqueId,void((o=e.quantity)>1&&i((0,Gt.v)(l,t,o-1)));var t,o},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,V.jsx)(ln,{children:e.quantity}),(0,V.jsx)(an,{onClick:()=>{return t=e.uniqueId,o=e.quantity,i((0,Gt.v)(l,t,o+1));var t,o},"aria-label":"increase quantity",children:"+"})]}),(0,V.jsx)(sn,{onClick:()=>{return t=e.uniqueId,i((0,Gt.dt)(l,t));var t},"aria-label":"remove item",children:(0,V.jsx)(bo.qbC,{})})]})]})},e.uniqueId)})),(0,V.jsx)(n.o,{restaurant:t,activeLanguage:o}),(0,V.jsx)(mn,{children:(0,V.jsxs)(fn,{children:[(0,V.jsx)(vn,{children:"ar"===c?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,V.jsx)(bn,{children:(0,Ze.T)(d,u)})]})})]})})}var kn=o(55738);const zn=r.Ay.div`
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

`;function Ln(e){let{deliveryType:t,branches:o,selectedBranch:i,setSelectedBranch:n,setErrors:a,errors:l}=e;const s=(0,r.DP)(),d=(o||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===t}))),c={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:t.isDisabled?"#999":s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent",cursor:t.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,V.jsx)(zn,{children:(0,V.jsx)(kn.Ay,{value:d.find((e=>{var t;return(null===(t=e.branch)||void 0===t?void 0:t.id)===(null===i||void 0===i?void 0:i.id)})),onChange:e=>{e&&!e.isDisabled&&(n(e.branch),a({...l,branch:""}))},options:d,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:c,formatOptionLabel:e=>(0,V.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,V.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===t&&(0,V.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}const Sn=r.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,_n=(r.Ay.div`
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
`),Tn=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,In=r.Ay.input`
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
`,En=(0,r.Ay)(m.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,Nn=r.i7`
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
  animation: ${Nn} 1s linear infinite; /* Apply animation */
`;var Pn=o(78536);function Fn(e){var t;let{selectedBranch:o,selectedRegion:n,onRegionChange:a,setErrors:l,errors:s,onRegionsChange:d}=e;const c=(0,r.DP)(),[p,u]=(0,i.useState)(!1),[x,h]=(0,i.useState)(""),{response:g,isLoading:m}=(0,Pn.w)({branch_id:o.id,onSuccess:()=>{}});(0,i.useEffect)((()=>{var e;m||d((null===g||void 0===g||null===(e=g.data)||void 0===e?void 0:e.regions)||[])}),[m,g,d]),(0,i.useEffect)((()=>{a("")}),[o,a]);const f=((null===g||void 0===g||null===(t=g.data)||void 0===t?void 0:t.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=f.filter((e=>e.label.toLowerCase().includes(x.toLowerCase()))),b={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==s&&void 0!==s&&s.region?"rgba(255, 68, 68, 0.1)":c.mainColor?`${c.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:c.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:c.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:c.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:c.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:c.categoryUnActive||"#ffffff",border:`1px solid ${c.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:c.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?c.categoryUnActive||"#ffffff":t.isFocused?c.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!m&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Sn,{children:(0,V.jsx)(kn.Ay,{value:f.find((e=>e.value===n)),onMenuOpen:()=>u(!0),onMenuClose:()=>u(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),h(""),l({...s,region:""})},options:v,placeholder:"Select Region",styles:b,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),p&&(0,V.jsx)(_n,{children:(0,V.jsxs)(Tn,{children:[(0,V.jsx)(In,{placeholder:"Search",value:x,onChange:e=>{h(e.target.value)}}),(0,V.jsx)(En,{})]})})]})}const Mn=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Dn=r.Ay.div`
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
`,Bn=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,Un=(r.Ay.select`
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

  [dir="rtl"] & {
    background-position: left 16px center;
    padding-right: 14px;
    padding-left: 36px;
  }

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
`),On=e=>e.theme.mainColor||e.theme.maincolor||"#007bff",qn=e=>e.theme.popupTextColor||"#00112b",Wn=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$n||1}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${qn} 5%, transparent);
  border: 1px solid ${e=>e.$error?"#ff4444":`color-mix(in srgb, ${qn(e)} 8%, transparent)`};
`,Vn=r.Ay.button`
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 9px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${qn} 72%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  svg { transition: color 0.2s; }

  &:hover { color: ${qn}; }

  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${e=>e.theme.categoryUnActive||"#ffffff"});
    color: ${qn};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1.5px ${On};
  }
  &[aria-checked="true"] svg { color: ${On}; }

  /* Bootstrap gives every focused button a ring, even after a tap; show it for keyboards only. */
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${On}; outline-offset: 2px; }
`,Yn=e=>(0,V.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),Xn={Delivery:Yn((0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("circle",{cx:"6",cy:"16.5",r:"3"}),(0,V.jsx)("circle",{cx:"18",cy:"16.5",r:"3"}),(0,V.jsx)("path",{d:"M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5"})]})),TakeAway:Yn((0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("path",{d:"M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"}),(0,V.jsx)("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]})),DineIn:Yn((0,V.jsx)("path",{d:"M7 4v8h10M7 12v8M17 12v8M5 12h14"}))};function Hn(e){var t,o;let{formData:i,updateFormData:n,restaurant:r,errors:a,setErrors:l,activeLanguage:s="en"}=e;const d="ar"===s;let c={};try{c=JSON.parse((null===r||void 0===r?void 0:r.features)||"{}")}catch(u){c={}}const p=[c.delivery_order&&{value:"Delivery",label:d?"\u062a\u0648\u0635\u064a\u0644":"Delivery"},c.takeaway_order&&{value:"TakeAway",label:d?"\u0627\u0633\u062a\u0644\u0627\u0645":"Take Away"},c.dinein_order&&{value:"DineIn",label:d?"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645":"Dine In"}].filter(Boolean);return(0,V.jsxs)(Mn,{children:[(0,V.jsx)(Rn,{children:d?"\u0643\u064a\u0641 \u062a\u0631\u064a\u062f \u0637\u0644\u0628\u0643\u061f":"How do you want it?"}),(0,V.jsx)(Bn,{children:d?"\u0627\u062e\u062a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643":"Choose how you would like to receive your order"}),(0,V.jsxs)(Dn,{children:[(0,V.jsx)(Wn,{role:"radiogroup","aria-label":d?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0637\u0644\u0628":"Order type",$n:p.length,$error:!!a.deliveryType,children:p.map((e=>(0,V.jsxs)(Vn,{type:"button",role:"radio","aria-checked":i.deliveryType===e.value,onClick:()=>(e=>{var t;e!==i.deliveryType&&(n({deliveryType:e||"",selectedBranch:(null===r||void 0===r||null===(t=r.branches)||void 0===t?void 0:t[0])||null,selectedRegion:""}),l({}))})(e.value),children:[Xn[e.value],(0,V.jsx)("span",{children:e.label})]},e.value)))}),a.deliveryType&&(0,V.jsx)(Un,{children:a.deliveryType})]}),(null===r||void 0===r||null===(t=r.branches)||void 0===t?void 0:t.length)>1&&!(()=>{var e;return null===r||void 0===r||null===(e=r.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,V.jsxs)(Dn,{children:[(0,V.jsx)(Ln,{deliveryType:i.deliveryType,branches:null===r||void 0===r?void 0:r.branches,selectedBranch:i.selectedBranch,setSelectedBranch:e=>n({selectedBranch:e,selectedRegion:""}),setErrors:l,errors:a}),a.branch&&(0,V.jsx)(Un,{children:a.branch})]}),i.selectedBranch&&"Delivery"===i.deliveryType&&Array.isArray(i.regions)&&i.regions.length>0&&(0,V.jsxs)(Dn,{children:[(0,V.jsx)(Fn,{selectedRegion:i.selectedRegion,onRegionChange:e=>n({selectedRegion:e}),selectedBranch:1===(null===r||void 0===r||null===(o=r.branches)||void 0===o?void 0:o.length)?null===r||void 0===r?void 0:r.branches[0]:i.selectedBranch,setErrors:l,errors:a,onRegionsChange:e=>n({regions:e})}),a.region&&(0,V.jsx)(Un,{children:a.region})]})]})}var Kn=o(39019),Jn=o(29380);const Qn=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Zn=r.Ay.button`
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
`,Gn=r.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,er=r.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,tr=r.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,or=r.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,ir=r.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function nr(e){let{onLocationSelect:t,selectedLocation:o,hasError:i,googleMapsApiKey:n,activeLanguage:a="en"}=e;const l=(0,r.DP)();return n?(0,V.jsx)(Kn.A,{apiKey:n,onLocationConfirm:t,selectedLocation:o,hasError:i,theme:l,activeLanguage:a}):(0,V.jsx)(rr,{onLocationSelect:t,selectedLocation:o,hasError:i,activeLanguage:a})}function rr(e){let{onLocationSelect:t,selectedLocation:o,hasError:n,activeLanguage:r}=e;const a=(0,Jn.J)(r).location,[l,s]=(0,i.useState)(!1),[d,c]=(0,i.useState)("");return(0,V.jsxs)(Qn,{children:[(0,V.jsxs)(Zn,{type:"button",onClick:()=>{navigator.geolocation?(s(!0),c(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:o,longitude:i}=e.coords,n={latitude:o,longitude:i,address:`${o.toFixed(6)}, ${i.toFixed(6)}`};t(n),s(!1)}),(()=>{c(a.failed),s(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):c(a.unsupported)},disabled:l,variant:"current",children:[(0,V.jsx)(bo.hO$,{}),l?a.locating:a.useCurrent]}),(0,V.jsxs)(Zn,{type:"button",onClick:()=>{if(o){const e=`https://www.google.com/maps?q=${o.latitude},${o.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,V.jsx)(bo.vq8,{}),o?a.view:a.select]}),o&&(0,V.jsxs)(Gn,{children:[(0,V.jsx)(er,{children:a.selected}),(0,V.jsx)(tr,{children:o.address||`${o.latitude}, ${o.longitude}`}),o.latitude&&o.longitude&&(0,V.jsx)(or,{href:`https://www.google.com/maps?q=${o.latitude},${o.longitude}`,target:"_blank",rel:"noopener noreferrer",children:a.openMaps})]}),d&&(0,V.jsx)(ir,{children:d}),n&&!o&&(0,V.jsx)(ir,{children:a.required})]})}var ar=o(63262);const lr=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,sr=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,dr=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,cr=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,pr=r.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,ur=r.Ay.input`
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
`,xr=r.Ay.textarea`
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
`,hr=r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,gr=r.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function mr(e){let{formData:t,updateFormData:o,errors:n,restaurantName:a,restaurant:l,activeLanguage:s="en"}=e;const d=(0,r.DP)(),[c,p]=(0,i.useState)([]),[u,x]=(0,i.useState)(!1),h=(0,i.useRef)(!1),g=(e,t)=>"ar"===s?t:e,m=(0,i.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,f=(0,i.useMemo)((()=>(0,Xi.u0)(l)),[l]),v=(0,i.useMemo)((()=>({control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[d]),b=(0,i.useMemo)((()=>[{value:"__manual__",label:0===c.length?g("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):g("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...c.map((e=>({value:String(e.id),label:`${e.label||g("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${g("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[c,s]),y=(0,i.useMemo)((()=>{if(null==t.selectedAddressId)return b[0]||null;const e=String(t.selectedAddressId);return b.find((t=>t.value===e))||b[0]||null}),[b,t.selectedAddressId]);(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType||!a)return void p([]);const e=(0,tt.wU)(a);if(!e)return void p([]);let o=!1;return x(!0),ve.A.get(et.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:t}=e;o||p(t.addresses||[])})).catch((()=>{o||p([])})).finally((()=>{o||x(!1)})),()=>{o=!0}}),[t.deliveryType,a]),(0,i.useEffect)((()=>{"Delivery"!==t.deliveryType&&(h.current=!1)}),[t.deliveryType]),(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType)return;if(!c.length||h.current)return;const e=c.find((e=>e.is_default));e&&!String(t.fullAddress||"").trim()&&(h.current=!0,o({selectedAddressId:e.id,fullAddress:e.full_address}))}),[c,t.deliveryType,t.fullAddress,o]);const w=e=>{const{name:t,value:i}=e.target;o("fullAddress"!==t?{[t]:i}:{[t]:i,selectedAddressId:null})};return(0,V.jsxs)(lr,{children:[(0,V.jsx)(sr,{children:g("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,V.jsx)(dr,{children:g("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{children:g("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,V.jsx)(ur,{type:"text",name:"fullName",value:t.fullName,onChange:w,placeholder:g("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!n.fullName}),n.fullName&&(0,V.jsx)(hr,{children:n.fullName})]}),(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{children:g("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,V.jsx)(ur,{type:"tel",name:"phoneNumber",value:t.phoneNumber,onChange:w,placeholder:g("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!n.phoneNumber}),n.phoneNumber&&(0,V.jsx)(hr,{children:n.phoneNumber})]}),"Delivery"===t.deliveryType&&(0,V.jsxs)(V.Fragment,{children:[(0,tt.wU)(a)&&(0,V.jsxs)(cr,{children:[(0,V.jsxs)(pr,{children:[g("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),u?` (${g("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,V.jsx)(Dn,{children:(0,V.jsx)(kn.Ay,{value:y,onChange:e=>{if(!e||"__manual__"===e.value)return void o({selectedAddressId:null});const t=parseInt(e.value,10),i=c.find((e=>e.id===t));i&&o({selectedAddressId:t,fullAddress:i.full_address})},options:b,isSearchable:!1,isDisabled:u,styles:v,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===s})}),(0,V.jsx)(gr,{children:g("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),m&&(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{children:g("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,V.jsx)(nr,{onLocationSelect:e=>{o({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:t.selectedLocation,hasError:!!n.fullAddress&&!t.selectedLocation,googleMapsApiKey:m,activeLanguage:s})]}),(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{children:g("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,V.jsx)(xr,{name:"fullAddress",value:t.fullAddress,onChange:w,placeholder:g("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!n.fullAddress,rows:"3"}),n.fullAddress&&(0,V.jsx)(hr,{children:n.fullAddress})]})]}),"DineIn"===t.deliveryType&&(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{children:g("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,V.jsx)(ur,{type:"number",name:"tableNumber",value:t.tableNumber,onChange:w,placeholder:g("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!n.tableNumber}),n.tableNumber&&(0,V.jsx)(hr,{children:n.tableNumber})]}),f.length>0&&(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{as:"span",id:"checkout-payment-label",children:g("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,V.jsx)(ar.A,{methods:f,value:t.paymentMethod,onChange:e=>o({paymentMethod:e}),activeLanguage:s,deliveryType:t.deliveryType,hasError:!!n.paymentMethod,ariaLabel:g("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),n.paymentMethod&&(0,V.jsx)(hr,{children:n.paymentMethod})]}),(0,V.jsxs)(cr,{children:[(0,V.jsx)(pr,{children:g("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,V.jsx)(xr,{name:"note",value:t.note,onChange:w,placeholder:g("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const fr=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: 440px;
  overflow-y: auto;
  padding-inline-end: 5px;
  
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
`,vr=r.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,br=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,yr=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,wr=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,jr=r.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: end;
  flex: 1;
  word-break: break-word;
`,$r=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,Cr=r.Ay.div`
  padding: 8px 0;
`,Ar=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,kr=r.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,zr=r.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,Lr=r.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: end;
`;function Sr(e){let{formData:t,restaurant:o,activeLanguage:i}=e;const{restaurantName:n}=(0,z.g)(),r=window.location.hostname.split(".")[0],a="menugic"!==r&&"localhost"!==r&&"www"!==r&&"api"!==r&&"staging-api"!==r?r:n,l=(0,k.d4)((e=>e.cart[a]||[])),s=l.reduce(((e,t)=>e+t.price*t.quantity),0),d=(0,ot.Q)(null===o||void 0===o?void 0:o.currency),c=(0,Jn.J)(i),p=c.review;return(0,V.jsxs)(fr,{children:[(0,V.jsx)(br,{children:p.title}),(0,V.jsxs)(vr,{children:[(0,V.jsx)(br,{style:{fontSize:"18px",marginBottom:"15px"},children:p.items}),(0,V.jsx)($r,{children:l.map((e=>{var t,o;return(0,V.jsx)(Cr,{children:(0,V.jsxs)(Ar,{children:[(0,V.jsx)(kr,{src:(0,W.V)(null===(t=e.images)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.url),alt:"en"===i?e.en_name:e.ar_name}),(0,V.jsxs)(jr,{style:{flex:2},children:[e.quantity,"x"," ",(0,V.jsx)("strong",{children:"en"===i?e.en_name:e.ar_name})]}),(0,V.jsx)(jr,{children:(0,Ze.T)(e.price*e.quantity,d)})]})},e.uniqueId)}))}),(0,V.jsx)(zr,{}),(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.total}),(0,V.jsx)(Lr,{children:(0,Ze.T)(s,d)})]})]}),(0,V.jsxs)(vr,{children:[(0,V.jsx)(br,{style:{fontSize:"18px",marginBottom:"15px"},children:p.details}),(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.orderType}),(0,V.jsx)(jr,{children:c.orderTypes[t.deliveryType]||t.deliveryType})]}),t.selectedBranch&&(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.branch}),(0,V.jsx)(jr,{children:t.selectedBranch.name})]}),t.selectedRegion&&(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.region}),(0,V.jsx)(jr,{children:t.selectedRegion})]}),t.paymentMethod&&(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.payment}),(0,V.jsx)(jr,{children:(0,Xi._M)(t.paymentMethod,i,t.deliveryType)})]})]}),(0,V.jsxs)(vr,{children:[(0,V.jsx)(br,{style:{fontSize:"18px",marginBottom:"15px"},children:p.contact}),(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.name}),(0,V.jsx)(jr,{children:t.fullName})]}),(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.phone}),(0,V.jsx)(jr,{children:t.phoneNumber})]}),"Delivery"===t.deliveryType&&t.fullAddress&&(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.address}),(0,V.jsx)(jr,{children:t.fullAddress})]}),"DineIn"===t.deliveryType&&t.tableNumber&&(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.table}),(0,V.jsx)(jr,{children:t.tableNumber})]}),t.note&&(0,V.jsxs)(yr,{children:[(0,V.jsx)(wr,{children:p.notes}),(0,V.jsx)(jr,{children:t.note})]})]})]})}var _r=o(21344);const Tr=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  min-height: calc(var(--app-vh, 1vh) * 60);
  max-height: calc(var(--app-vh, 1vh) * 85);
  overflow-y: auto;
  position: relative;
      margin-bottom: 50px;
`,Ir=r.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,Er=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,Nr=(0,r.Ay)(Ir)`
  margin-bottom: 0;
  flex: 1;
`,Pr=r.Ay.button`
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
`,Fr=(r.Ay.div`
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
`,r.Ay.div`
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
`,r.Ay.div`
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
`,r.Ay.div`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  min-height: 260px;
  overflow-y: auto;
  max-height: calc(calc(var(--app-vh, 1vh) * 85) - 230px);
  
  @media (max-width: 768px) {
    padding: 12px 0;
    min-height: 220px;
    max-height: calc(calc(var(--app-vh, 1vh) * 85) - 200px);
  }
`),Mr=r.Ay.div`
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
`,Dr=r.Ay.button`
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
`;function Rr(e){var t;let{popupHandler:o,restaurant:n}=e;const{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,k.d4)((e=>e.cart[l]||[])),d=(0,k.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=(0,k.wA)(),p=(0,Jn.J)(d),u=(0,Jn.bd)(["cart","orderType","details","review"],d),[x,h]=(0,i.useState)(0),[g,m]=(0,i.useState)(0);(0,i.useEffect)((()=>m((e=>Math.max(e,x)))),[x]);const[f,v]=(0,i.useState)({deliveryType:"",selectedBranch:(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[b,y]=(0,i.useState)({}),w=(0,i.useMemo)((()=>(0,Xi.u0)(n)),[n]);(0,i.useEffect)((()=>{1===w.length&&v((e=>e.paymentMethod?e:{...e,paymentMethod:w[0].id}))}),[w]);const{handleApiCallAsync:j,isPending:$}=(0,Wi.h)({onSuccess:()=>{}});(0,i.useEffect)((()=>{(async()=>{const e=(0,tt.wU)(l);if(e)try{const{data:t}=await ve.A.get(et.EY,{headers:{Authorization:`Bearer ${e}`}});v((e=>({...e,fullName:t.full_name||e.fullName,phoneNumber:t.phone_number||e.phoneNumber})))}catch{}})()}),[l]),(0,i.useEffect)((()=>{const e=(0,Jn.MQ)(null===n||void 0===n?void 0:n.features);e&&v((t=>t.deliveryType?t:{...t,deliveryType:e}))}),[n]);const C=e=>{v((t=>({...t,...e})));const t=Object.keys(e);y((e=>{const o={...e};return t.forEach((e=>{o[e]&&delete o[e]})),o}))},A=e=>{const t={};if(1===e){var o;if(f.deliveryType||(t.deliveryType=p.errors.deliveryType),!f.selectedBranch&&(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)>1){var i;(null===n||void 0===n||null===(i=n.branches)||void 0===i?void 0:i.some((e=>e.is_online)))||(t.branch=p.errors.branch)}"Delivery"===f.deliveryType&&f.selectedBranch&&Array.isArray(f.regions)&&f.regions.length>0&&!f.selectedRegion&&(t.region=p.errors.region)}else 2===e&&(f.fullName||(t.fullName=p.errors.fullName),f.phoneNumber||(t.phoneNumber=p.errors.phoneNumber),"Delivery"!==f.deliveryType||f.fullAddress||(t.fullAddress=p.errors.fullAddress),"DineIn"!==f.deliveryType||f.tableNumber||(t.tableNumber=p.errors.tableNumber),w.length>0&&!f.paymentMethod&&(t.paymentMethod=p.errors.paymentMethod));return y(t),0===Object.keys(t).length};return(0,V.jsxs)(Tr,{children:[(0,V.jsxs)(Er,{children:[(0,V.jsx)(Nr,{children:u[x].label}),(0,V.jsx)(Pr,{onClick:()=>o(null),"aria-label":p.close,children:"\u2715"})]}),(0,V.jsx)(_r.A,{steps:u,current:x,onSelect:e=>{const t=Math.min(e,g+1,u.length-1);if(t!==x){if(t<x)return y({}),void h(t);for(let e=x;e<t;e++)if(!A(e))return void h(e);var o;if(0===x&&null!==n&&void 0!==n&&n.id)(0,Vi.trackCheckoutStart)(n.id,(null===(o=f.selectedBranch)||void 0===o?void 0:o.id)||null,f.deliveryType||null);h(t)}},lang:d}),(0,V.jsx)(Fr,{children:(()=>{switch(x){case 0:return(0,V.jsx)(An,{formData:f,updateFormData:C,restaurant:n,activeLanguage:d});case 1:return(0,V.jsx)(Hn,{formData:f,updateFormData:C,restaurant:n,errors:b,setErrors:y,activeLanguage:d});case 2:return(0,V.jsx)(mr,{formData:f,updateFormData:C,restaurant:n,errors:b,restaurantName:l,activeLanguage:d});case 3:return(0,V.jsx)(Sr,{formData:f,restaurant:n,activeLanguage:d});default:return null}})()}),(0,V.jsxs)(Mr,{children:[x>0&&(0,V.jsx)(Dr,{onClick:()=>{x>0&&h(x-1)},variant:"secondary",children:p.back}),x<u.length-1?(0,V.jsx)(Dr,{onClick:()=>{if(A(x)){if(0===x&&null!==n&&void 0!==n&&n.id){var e;const t=(null===(e=f.selectedBranch)||void 0===e?void 0:e.id)||null;(0,Vi.trackCheckoutStart)(n.id,t,f.deliveryType||null)}x<u.length-1&&h(x+1)}},variant:"primary",children:p.next}):(0,V.jsx)(Dr,{onClick:async()=>{var e,t,i,r;if(!A(2))return;const a=(0,ot.Q)(null===n||void 0===n?void 0:n.currency),p=(()=>{try{return JSON.parse(n.features||"{}")}catch{return{}}})(),u=(0,Yi.fy)(null===n||void 0===n?void 0:n.whatsapp_template_id,{restaurantName:(null===n||void 0===n?void 0:n.en_slogan)||l,orderType:f.deliveryType,cart:s,currencySymbol:a,activeLanguage:d,customerName:f.fullName,customerPhone:f.phoneNumber,fullAddress:"Delivery"===f.deliveryType?f.fullAddress:null,selectedLocation:f.selectedLocation,tableNumber:"DineIn"===f.deliveryType?f.tableNumber:null,note:f.note,selectedRegion:f.selectedRegion,customWhatsappTemplate:p.custom_whatsapp_template||"",itemFormat:p.whatsapp_item_format||"default",...(0,Xi.QT)(f.paymentMethod,f.deliveryType)});let x=0;s.forEach((e=>{x+=e.price*e.quantity}));const h=null!==(e=f.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,Bi.JW)(f.selectedBranch.whatsapp_number,null===n||void 0===n?void 0:n.country_code):n.phone_number,g=[...s.map((e=>{var t;return{id:e.id,quantity:e.quantity,branch_id:null===(t=f.selectedBranch)||void 0===t?void 0:t.id,restaurant_id:n.id}}))],m=[...s.map((e=>({product_id:e.id,product_name:"en"===d?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",menu_mode:e.menuMode||"both",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];j({products:g,restaurant_id:n.id,branch_id:null===(t=f.selectedBranch)||void 0===t?void 0:t.id,delivery_type:f.deliveryType,customer_name:f.fullName,customer_phone:f.phoneNumber,customer_address:"Delivery"===f.deliveryType?f.fullAddress:null,customer_latitude:(null===(i=f.selectedLocation)||void 0===i?void 0:i.latitude)||null,customer_longitude:(null===(r=f.selectedLocation)||void 0===r?void 0:r.longitude)||null,table_number:"DineIn"===f.deliveryType?f.tableNumber:null,note:f.note,items:m,subtotal:x,total:x,currency:n.currency,...f.paymentMethod?{payment_method:f.paymentMethod}:{}},l).then((e=>{if(null!==n&&void 0!==n&&n.id){var t,o,i;const r=(null===(t=f.selectedBranch)||void 0===t?void 0:t.id)||null;(0,Vi.trackOrderPlaced)(n.id,(null===e||void 0===e||null===(o=e.data)||void 0===o||null===(i=o.order)||void 0===i?void 0:i.id)||null,f.deliveryType,x,r,{items:m})}})).catch((e=>console.error("Order creation failed:",e))),(0,Bi.JT)(h,u),c((0,Gt.sX)(l)),o(null)},variant:"primary",disabled:$,children:$?p.submitting:p.submit})]})]})}function Br(e){let{restaurant:t,showPopup:o,popupHandler:n=(()=>{})}=e;const{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,k.d4)((e=>e.cart[l]||[])),d=(0,k.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=0===s.length;(0,i.useEffect)((()=>{const e=()=>{n(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,V.jsx)(Oi,{showPopup:o,children:c?(0,V.jsx)(qi,{children:"en"===d?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,V.jsx)(Rr,{popupHandler:n,restaurant:t})})}const Ur=r.Ay.div`
height: 100vh;
position: fixed;
width: 100%;
left: ${e=>e.showSidebar?"0":"-100%"};
top:0;
  transition:all  0.5s ease-in-out;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
z-index: 100;
`,Or=r.Ay.div`
width: 100%;
height: 100%;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
`,qr=r.Ay.div`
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
`,Wr=r.Ay.div`
width: 100%;
  height: 60%; /* 60% of the sidebar height */
  overflow-y: auto;
  margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,Vr=r.Ay.div`
width: 100%;
height: 50px;
display: flex;
flex-direction: row;
align-items: center;
justify-content:flex-start;
`,Yr=r.Ay.span`
    /* overflow: hidden;
    text-overflow: ellipsis; */
    margin-left:${e=>e.categoryType?"10%":"0%"};

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 13px;
    color: ${e=>e.theme.sidebartext};

`,Xr=r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin-left: 10%;

`,Hr=r.Ay.img`
width:20px;
height:20px;
`,Kr=r.Ay.div`
height: 20vh;
display: flex;
align-items: center;
justify-content: center;
margin-top: 5vh;
`,Jr=r.Ay.img`
max-width: 200px;
max-height: 200px;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,Qr=r.Ay.div`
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

`,Zr=r.Ay.input`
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

`,Gr=(0,r.Ay)(m.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};
color:${e=>e.theme.sidebarsearchText};

`,ea=(0,r.Ay)(ie.IMk)`
position: absolute;
left: 20px;
top: 20px;
color: ${e=>e.theme.sidebarsearch};
font-size: 27px;

`;function ta(e){let{activeCategory:t,setactiveCategory:o,categories:n,showSidebar:r,setshowSidebar:a,setcarouselPosition:l}=e;const{restaurantName:s}=(0,z.g)(),[d,c]=(0,fe.ok)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:s,x=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u]})),[h,g]=(0,i.useState)(""),m=null===n||void 0===n?void 0:n.filter((e=>"en"===(null===x||void 0===x?void 0:x.activeLanguage)?(e.en_category||"").toLowerCase().includes(h.toLowerCase()):(e.ar_category||"").toLowerCase().includes(h.toLowerCase())));return(0,V.jsxs)(Ur,{showSidebar:r,children:[(0,V.jsx)(Or,{onClick:()=>{a(!1)},showSidebar:r}),(0,V.jsxs)(qr,{children:[(0,V.jsx)(ea,{}),(0,V.jsx)(Kr,{children:(0,V.jsx)(Jr,{showSidebar:r,src:x.logoURL&&`https://storage.googleapis.com/menugic-images/${x.logoURL}`})}),(0,V.jsxs)(Qr,{showSidebar:r,children:[(0,V.jsx)(Gr,{activeLanguage:null===x||void 0===x?void 0:x.activeLanguage}),(0,V.jsx)(Zr,{type:"text",activeLanguage:null===x||void 0===x?void 0:x.activeLanguage,dir:"en"==(null===x||void 0===x?void 0:x.activeLanguage)?"ltr":"rtl",placeholder:"en"==(null===x||void 0===x?void 0:x.activeLanguage)?"Search Categories":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{g(e.target.value)},value:h})]}),(0,V.jsx)(Wr,{showSidebar:r,children:null===m||void 0===m?void 0:m.sort(((e,t)=>t.priority-e.priority)).map(((e,i)=>(0,V.jsxs)(Vr,{onClick:()=>((e,t)=>{o(e),l(t),a(!1)})(e.id,i),children:["horizantal-withoutIcon"!=x.category_type&&(0,V.jsx)(Xr,{activeCategory:t,categoryId:e.id,children:(0,V.jsx)(Hr,{src:e.image_url?(0,W.V)(e.image_url):e.isAllItems&&null!==x&&void 0!==x&&x.logoURL?`https://storage.googleapis.com/menugic-images/${x.logoURL}`:e.isAllItems&&null!==x&&void 0!==x&&x.cover_url?`https://storage.googleapis.com/menugic-images/${x.cover_url}`:""})}),(0,V.jsxs)(Yr,{categoryType:"horizantal-withoutIcon"==x.category_type,activeCategory:t,categoryId:e.id,children:["en"==(null===x||void 0===x?void 0:x.activeLanguage)?e.en_category:e.ar_category,(0,L.$1)(e)&&(0,V.jsx)(S.MV,{lang:null===x||void 0===x?void 0:x.activeLanguage,style:{marginInlineStart:6}})]})]},i)))})]})]})}var oa=o(46190),ia=o(71450);r.Ay.div`

position: fixed;
height: calc(var(--app-vh, 1vh) * 100);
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
`)(t,o,i)}} 0.8s;
    height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 100)":"calc(var(--app-vh, 1vh) * 30)"}; */

    }

`;const na=r.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`,ra=(r.i7`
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
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"calc(var(--app-vh, 1vh) * 55)":"calc(var(--app-vh, 1vh) * 70)"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)":"unset"};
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
    min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 50)":"calc(var(--app-vh, 1vh) * 65)":"unset"};
    margin-top: ${e=>e.isNormalCarousel?"90px":"65px"};
  }
`),aa=r.Ay.div`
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
`,la=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,sa=r.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;

`,da=r.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;

`,ca=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,pa=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${ca} 1s linear infinite; /* Apply animation */
`,ua=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,xa=r.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,ha=r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,ga=((0,r.Ay)(nt.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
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
`),ma=(0,r.Ay)(nt.OQo)`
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
`,fa=(r.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${ha} 0.8s ease-in-out;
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
`),va=(r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${fa} 1.8s ease-in-out;
`,r.Ay.div`
  width:90%;
  height: calc(var(--app-vh, 1vh) * 45);
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${na} 0.8s;
  @media (min-width: 1024px) {
    height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 70)":"calc(var(--app-vh, 1vh) * 30)"};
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
`),ba=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,ya=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${va} 1.8s ease-in-out;

`,wa=r.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: flex-start;
  flex-direction: column;
  position: relative;
  margin-top: 20px;
  padding-bottom: 24px;
  color: ${e=>e.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
`,ja=r.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:center;
  opacity: 1;
  margin-top: 5px;
`,$a=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,Ca=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,Aa=r.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,ka=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,za=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,La=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Sa=r.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${La} 0.7s ease-in-out;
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
`,_a=r.Ay.button`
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
`,Ta=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Ia=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,Ea=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Na=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Pa=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,Fa=r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,Ma=(r.Ay.div`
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
  animation: ${Fa} 0.8s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`),Da=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,Ra=r.Ay.input`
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

`,Ba=r.Ay.button`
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
`,Ua=r.Ay.div`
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
`,Oa=r.Ay.button`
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
`,qa=r.Ay.img`
  max-width: 95vw;
  max-height: calc(var(--app-vh, 1vh) * 90);
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var Wa=o(95573);const Va=r.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display:flex;
`,Ya=r.Ay.div`
display: flex;
flex-direction: row;
`,Xa=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,Ha=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,Ka=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,Ja=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,Qa=r.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,Za=r.Ay.span`
position: absolute;
left: 0;

`,Ga=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,el=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${Ga}  linear infinite ;
    position: absolute;
`;function tl(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,V.jsxs)(Va,{CloseAnimation:i,children:[(0,V.jsxs)(Ya,{children:[(0,V.jsx)(Xa,{carouselIndex:t,children:(0,V.jsx)(Ha,{})}),o.map((e=>(0,V.jsx)(Ka,{children:(0,V.jsx)(Ja,{})})))]}),!n&&(0,V.jsxs)(Qa,{children:[(0,V.jsx)(Za,{children:"Swipe"}),(0,V.jsx)(el,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const ol=r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,il=(r.Ay.label`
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
`),nl=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,rl=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,al=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(at().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,ll=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,sl=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function dl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,V.jsxs)(il,{index:r,children:[(0,V.jsx)(ol,{children:t.label}),t.values.map((e=>(0,V.jsxs)(rl,{children:[s.some((t=>t===e.label))?(0,V.jsx)(ll,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,V.jsx)(yo.RXm,{size:"15px"})}):(0,V.jsx)(al,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,V.jsx)(bo.OiG,{})}),(0,V.jsx)(nl,{children:e.label})]}))),(c=a,c in l?(0,V.jsx)(sl,{children:"This field is required"}):null)]});var c}const cl=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,pl=r.Ay.div`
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
`,ul=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,xl=r.Ay.ul`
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

`,hl=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,gl=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,ml=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,fl=r.Ay.div`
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
`,vl=(r.Ay.label`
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

`);function bl(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;const[c,p]=(0,i.useState)(!1),[u,x]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),h=(0,i.useRef)(null),g=e=>{x(e.label),p(!1),r(o.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,V.jsxs)(cl,{ref:h,index:l,children:[(0,V.jsx)(ol,{children:o.label}),o.data.values.length>8?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(pl,{onClick:()=>p((e=>!e)),children:[u||a,(0,V.jsx)(ul,{className:c?"up":"",children:"\u25bc"})]}),(0,V.jsx)(xl,{isOpen:c,children:o.data.values.map(((e,t)=>(0,V.jsx)(hl,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,V.jsx)(V.Fragment,{children:(0,V.jsx)(gl,{children:o.data.values.map(((e,t)=>(0,V.jsx)(ml,{children:(0,V.jsx)(fl,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,V.jsx)(vl,{children:"This field is required"}):null)]});var f}const yl=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(at().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,wl=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,jl=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,$l=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Cl=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Al=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function kl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,V.jsxs)(yl,{index:r,children:[(0,V.jsx)(ol,{children:t.label}),t.values.map((e=>(0,V.jsxs)(jl,{children:[(0,V.jsx)($l,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,V.jsx)(Cl,{selected:s.label==e.label})}),(0,V.jsx)(wl,{children:e.label})]}))),(c=a,c in l?(0,V.jsx)(Al,{children:"This field is required"}):null)]});var c}function zl(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,formErrors:l}=e;(0,i.useEffect)((()=>{d(r)}),[r]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},d=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,V.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,V.jsx)(dl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,V.jsx)(bl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,V.jsx)(kl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}const Ll=(0,i.createContext)({menuMode:null,setMenuMode:()=>{}}),Sl=()=>(0,i.useContext)(Ll),_l=Ll;function Tl(e){var t,o,n;let{productId:r,setSearchParams:s,searchParams:d}=e;const{menuMode:c}=Sl(),{restaurantName:p}=(0,z.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:p,h=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let g=null;const{response:m,isLoading:f}=(0,Wa.VL)({productId:r,onSuccess:()=>{}}),{response:v}=(0,Wo.$)({productId:r});var b;((0,i.useEffect)((()=>{if(null!==m&&void 0!==m&&m.en_price&&!f){var e;const n=Ge(m,c);var t;if(J(n),Z(n),0===parseFloat(null===m||void 0===m||null===(e=m.category)||void 0===e?void 0:e.discount))oe(parseFloat(null===m||void 0===m?void 0:m.discount)||0);else oe(parseFloat(null===m||void 0===m||null===(t=m.category)||void 0===t?void 0:t.discount)||0);if(null!==h&&void 0!==h&&h.id&&null!==m&&void 0!==m&&m.id){var o,i;const e=(null===h||void 0===h||null===(o=h.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,Vi.trackItemView)(h.id,m.id,m.category_id,e,{name:m.en_name,price:parseFloat(m.en_price)||0})}}}),[f]),at().isEmpty(null===m||void 0===m?void 0:m.form_json))||(g=at().isEmpty(JSON.parse(null===m||void 0===m?void 0:m.form_json))?null===m||void 0===m||null===(b=m.category)||void 0===b?void 0:b.form_json:null===m||void 0===m?void 0:m.form_json);const[y,w]=(0,i.useState)({});(0,i.useEffect)((()=>{if(!at().isEmpty(g)){var e;const t=JSON.parse(g);if(w(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===m||void 0===m?void 0:m.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));$((()=>({...(0,qo.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[g]);const[j,$]=(0,i.useState)({}),[C,A]=(0,i.useState)({}),S=(0,k.wA)(),[T,I]=(0,i.useState)(1),[E,N]=(0,i.useState)(!1),P=(0,i.useRef)(null),[F,M]=(0,i.useState)(!1),[D,R]=(0,i.useState)(1),[B,U]=(0,i.useState)({x:0,y:0}),[O,q]=(0,i.useState)(!1),Y=(0,i.useRef)(null),X=(0,i.useRef)(null),H=(0,i.useRef)(0),[K,J]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[Q,Z]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[G,ee]=(0,i.useState)(""),[te,oe]=(0,i.useState)(0),ie=Boolean(null===m||void 0===m?void 0:m.out_of_stock)||1===Number(null===m||void 0===m?void 0:m.out_of_stock),ne=(0,L.Ah)(m,null===h||void 0===h?void 0:h.categories),re=(0,i.useRef)(!1),ae=e=>{!re.current&&we||Z(parseFloat(e)||0)},[le,se]=(0,i.useState)(!0),[de,ce]=(0,i.useState)(0),pe=()=>{se(!1),ce(0),setTimeout((()=>{const e=new URLSearchParams(d);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800)},[ue,xe]=(0,i.useState)(!1),he=()=>{N(!0),ce(de+1)},ge=()=>{N(!0),ce(de-1)},me=(0,i.useRef)(null),[fe,ve]=(0,i.useState)(null),be=null!==h&&void 0!==h&&h.logoURL?`https://storage.googleapis.com/menugic-images/${h.logoURL}`:null,ye=()=>{R(1),U({x:0,y:0}),M(!0)};(0,i.useEffect)((()=>{const e=()=>{pe()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const we=2===(null===y||void 0===y?void 0:y.version)&&Array.isArray(null===y||void 0===y?void 0:y.sizes);let je=[...null!==(t=null===m||void 0===m?void 0:m.images)&&void 0!==t?t:[]];const $e=je.findIndex((e=>e.id===m.new_cover_id));if($e>0){const[e]=je.splice($e,1);je.unshift(e)}const[Ce,Ae]=(0,i.useState)({}),ke=e=>{Ae((t=>({...t,[e]:!0})))},ze="en"===(null===h||void 0===h?void 0:h.activeLanguage)?null===m||void 0===m?void 0:m.en_description:null===m||void 0===m?void 0:m.ar_description,Le=(0,ot.Q)(null===h||void 0===h?void 0:h.currency),Se=(null===h||void 0===h?void 0:h.product_details_carousel_style)||"normal";return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(oa.z,{CloseAnimation:le,onClick:pe}),(0,V.jsx)(oa.Z,{CloseAnimation:le,$premiumMobile:!f,children:!f&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(ia.Tn,{CloseAnimation:le,children:[(0,V.jsx)(ia.k8,{onClick:pe,CloseAnimation:le,type:"button",children:(0,V.jsx)(ia.Z3,{})}),(0,V.jsx)(ia.N0,{activeLanguage:null===h||void 0===h?void 0:h.activeLanguage,children:"en"==h.activeLanguage?null===m||void 0===m||null===(o=m.category)||void 0===o?void 0:o.en_category:null===m||void 0===m||null===(n=m.category)||void 0===n?void 0:n.ar_category}),(0,V.jsx)(ia.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),xe(!0),setTimeout((()=>{xe(!1)}),4e3)},CloseAnimation:le,children:ue?(0,V.jsx)(yo.RXm,{}):(0,V.jsx)(a.zU_,{})})]}),(0,V.jsx)(ra,{squareDimension:null===m||void 0===m?void 0:m.square_dimension,CloseAnimation:le,isNormalCarousel:"normal"===Se,children:1===je.length?(0,V.jsx)(la,{carouselIndex:0,children:(0,V.jsx)(sa,{children:(0,V.jsxs)(da,{children:[!Ce[0]&&(0,V.jsx)(ua,{children:(0,V.jsx)(pa,{})}),(0,V.jsx)(xa,{src:je[0].url?(0,W.V)(je[0].url):be||"",onLoad:()=>ke(0),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[0],alt:"Image 0"}),(0,V.jsx)(Ba,{onClick:ye,children:(0,V.jsx)(_.gff,{})})]})})}):"normal"===Se?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(ga,{CloseAnimation:le,onClick:()=>{N(!0),0!==de&&ge()}}),(0,V.jsx)(ma,{CloseAnimation:le,onClick:()=>{N(!0),je.length>de+1&&he()}}),(0,V.jsx)(la,{carouselIndex:de,ref:me,onTouchStart:e=>{ve(e.touches[0].clientX)},onTouchMove:e=>{if(fe){const t=e.touches[0].clientX-fe;t>5?0!==de&&ge():t<-5&&m.images.length>de+1&&he(),ve(null)}},children:je.map(((e,t)=>(0,V.jsx)(sa,{children:(0,V.jsxs)(da,{children:[!Ce[t]&&(0,V.jsx)(ua,{children:(0,V.jsx)(pa,{})}),(0,V.jsx)(xa,{src:Ce[t]||t===de?null!==e&&void 0!==e&&e.url?(0,W.V)(e.url):be||"":"",onLoad:()=>ke(t),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[t],alt:`Image ${t}`}),de===t&&(0,V.jsx)(Ba,{onClick:ye,children:(0,V.jsx)(_.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Se?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(ga,{CloseAnimation:le,onClick:()=>P.current&&P.current.slidePrev()}),(0,V.jsx)(aa,{children:(0,V.jsx)(Vo.RC,{modules:[Yo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{P.current=e},onSlideChange:e=>{ce(e.realIndex),N(!0)},children:je.map(((e,t)=>(0,V.jsx)(Vo.qr,{children:(0,V.jsxs)(da,{children:[!Ce[t]&&(0,V.jsx)(ua,{children:(0,V.jsx)(pa,{})}),(0,V.jsx)(xa,{src:Ce[t]||t===de?null!==e&&void 0!==e&&e.url?(0,W.V)(e.url):be||"":"",onLoad:()=>ke(t),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[t],$cardSlide:!0,alt:`Image ${t}`}),de===t&&(0,V.jsx)(Ba,{onClick:ye,children:(0,V.jsx)(_.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)}),(0,V.jsx)(ma,{CloseAnimation:le,onClick:()=>P.current&&P.current.slideNext()})]}):(0,V.jsx)(V.Fragment,{children:(0,V.jsx)(aa,{children:(0,V.jsx)(Vo.RC,{onSwiper:e=>{P.current=e},onSlideChange:e=>{ce(e.realIndex),N(!0)},modules:[Yo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:je.map(((e,t)=>(0,V.jsx)(Vo.qr,{children:(0,V.jsxs)(da,{children:[!Ce[t]&&(0,V.jsx)(ua,{children:(0,V.jsx)(pa,{})}),(0,V.jsx)(xa,{src:Ce[t]||t===de?null!==e&&void 0!==e&&e.url?(0,W.V)(e.url):be||"":"",onLoad:()=>ke(t),onError:e=>{be&&e.target.src!==be&&(e.target.src=be)},CloseAnimation:le,Loaded:Ce[t],$cardSlide:!0,alt:`Image ${t}`}),de===t&&(0,V.jsx)(Ba,{onClick:ye,children:(0,V.jsx)(_.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)})})}),1!==je.length&&"normal"!==Se&&(0,V.jsx)(tl,{images:je,carouselIndex:de,CloseAnimation:le,carouselSwiped:E}),(0,V.jsx)(ba,{children:(0,V.jsx)(ya,{children:(0,V.jsxs)(wa,{CloseAnimation:le,activeLanguage:h.activeLanguage,children:[(0,V.jsx)(ja,{activeLanguage:h.activeLanguage,children:"en"==h.activeLanguage?null===m||void 0===m?void 0:m.en_name:null===m||void 0===m?void 0:m.ar_name}),!at().isEmpty(null===m||void 0===m?void 0:m.en_price)&&(0,V.jsxs)(Aa,{children:[(0,V.jsx)(ka,{activeLanguage:h.activeLanguage,discounted:0!=te,children:(0,Ze.T)(Q,Le)}),0!=te&&(0,V.jsx)(za,{activeLanguage:h.activeLanguage,children:(0,Ze.T)(Q*(1-parseFloat(te)/100),Le)})]}),(0,V.jsx)($a,{activeLanguage:h.activeLanguage,dangerouslySetInnerHTML:(0,Xo.b5)(ze)}),(ie||ne)&&(0,V.jsx)(Ca,{children:ne?(0,L.YO)(h.activeLanguage):"en"===h.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,V.jsx)(Oo.A,{macros:null===m||void 0===m?void 0:m.macros,activeLanguage:null===h||void 0===h?void 0:h.activeLanguage}),we&&(0,V.jsx)(Bo.A,{options:y,formData:j,setFormData:$,formErrors:C,activeLanguage:h.activeLanguage,basePrice:String(Ge(m,c)),onPriceChange:ae,onUserSizeChange:()=>{re.current=!0}}),!we&&(null===y||void 0===y?void 0:y.components)&&(0,V.jsx)(zl,{formSchema:y,onPriceChange:ae,formData:j,setFormData:$,basePrice:String(Ge(m,c)),formErrors:C}),(0,V.jsxs)(Ma,{activeLanguage:h.activeLanguage,children:[(0,V.jsx)(Da,{children:"en"==h.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,V.jsx)(Ra,{activeLanguage:h.activeLanguage,onChange:e=>ee(e.target.value),placeholder:"en"==h.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),!ie&&!ne&&(0,V.jsxs)(Sa,{CloseAnimation:le,children:[(0,V.jsxs)(Ia,{CloseAnimation:le,children:[(0,V.jsx)(Ea,{onClick:()=>{I(T+1)},children:"+"}),(0,V.jsx)(Pa,{children:T}),(0,V.jsx)(Na,{onClick:()=>{T>1&&I(T-1)},children:"-"})]}),(0,V.jsxs)(_a,{onClick:()=>{if(ne)return;if(we){var e;const t={};if((null===(e=y.sizes)||void 0===e?void 0:e.length)>0&&(null===j||void 0===j||!j.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void A(t)}else if("{}"!==JSON.stringify(y)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(y,j);if(Object.keys(e).length>0)return void A(e)}let t=(we?parseFloat((0,Uo.$)(String(Ge(m,c)),y,j)):Q)*(1-parseFloat(te)/100);if(setTimeout((()=>{const e=new URLSearchParams(d);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800),null!==h&&void 0!==h&&h.id&&null!==m&&void 0!==m&&m.id){var o,i;const e=(null===h||void 0===h||null===(o=h.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,Vi.trackAddToCart)(h.id,m.id,m.category_id,T,e,{name:m.en_name,price:t})}S((0,Gt.bE)(x,m,T,j,t,G,c)),se(!1),I(1)},children:["en"==h.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,V.jsx)(Ta,{children:(0,Ze.T)(T*((we?parseFloat((0,Uo.$)(String(Ge(m,c)),y,j)):Q)*(1-parseFloat(te)/100)),Le)})]})]}),ne&&(0,V.jsx)(Sa,{CloseAnimation:le,children:(0,V.jsx)(_a,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,L.YO)(h.activeLanguage)})})]})}),F&&(0,V.jsxs)(Ua,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;X.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-H.current<300&&(R((e=>e>1?1:2.5)),U({x:0,y:0})),H.current=t,Y.current={x:e.touches[0].clientX,y:e.touches[0].clientY},q(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(X.current){const e=i/X.current;R((t=>Math.min(Math.max(t*e,1),5)))}X.current=i}else if(1===e.touches.length&&O&&D>1){const t=e.touches[0].clientX-Y.current.x,o=e.touches[0].clientY-Y.current.y;U((e=>({x:e.x+t,y:e.y+o}))),Y.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{X.current=null,q(!1)},children:[(0,V.jsx)(Oa,{onClick:()=>M(!1),children:(0,V.jsx)(l.$8F,{})}),(0,V.jsx)(qa,{src:(()=>{const e=je[de];return e?e.url?(0,W.V)(e.url):be||"":""})(),style:{transform:`scale(${D}) translate(${B.x/D}px, ${B.y/D}px)`},alt:"Zoom"})]})]})}const Il=r.Ay.div`
position: fixed;
bottom: ${e=>"share"==e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
visibility: ${e=>"share"==e.showPopup?"visible":"hidden"};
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
padding-bottom: calc(var(--app-vh, 1vh) * 10);
`,El=r.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,Nl=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,Pl=(r.Ay.a`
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

`),Fl=(0,r.Ay)(nt.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,Ml=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,Dl=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,Rl=r.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,Bl=r.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,Ul=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,Ol=(0,r.Ay)(a.EcP)`
font-size: 24px;
color:#51C288;
`,ql=r.Ay.div`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,Wl=(0,r.Ay)(a.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,Vl=r.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,Yl=r.Ay.div`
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

`,Xl=r.Ay.div`
width: 85%;
overflow: hidden;

`,Hl=r.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,Kl=(0,r.Ay)(a.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,Jl=(0,r.Ay)(yo.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function Ql(e){let{showPopup:t,popupHandler:o,activeCategory:n}=e;const{restaurantName:r}=(0,z.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r;(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[l].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[s,d]=(0,i.useState)(!1);return(0,V.jsxs)(Il,{showPopup:t,children:[(0,V.jsx)(Fl,{onClick:()=>{o(null)}}),(0,V.jsxs)(El,{children:[(0,V.jsx)(Ml,{children:"Share Category"}),(0,V.jsxs)(Rl,{children:[(0,V.jsxs)(Bl,{children:[(0,V.jsx)(Ul,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(n),children:(0,V.jsx)(Ol,{})}),(0,V.jsx)(Vl,{children:"Whatsapp"})]}),(0,V.jsxs)(Bl,{children:[(0,V.jsx)(ql,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,V.jsx)(Wl,{})}),(0,V.jsx)(Vl,{children:"Instagram"})]})]}),(0,V.jsx)(Dl,{children:"Get Link"}),(0,V.jsxs)(Yl,{children:[(0,V.jsx)(Xl,{children:(0,V.jsx)(Hl,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(n)})}),s?(0,V.jsx)(Jl,{}):(0,V.jsx)(Kl,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),d(!0),setTimeout((()=>{d(!1)}),4e3)})(n)})]})]}),(0,V.jsxs)(Nl,{children:["Copyright",(0,V.jsx)(Pl,{}),"2024 ",(0,V.jsx)(fe.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var Zl=o(36215),Gl=o(59928),es=o(76102);const ts=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,os=r.Ay.div`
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
  animation: ${ts} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,is=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,ns=r.Ay.div`
  display: flex;
  gap: 10px;
`,rs=r.Ay.button`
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
`,as=r.Ay.button`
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

`,ls=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:n}=e;return(0,V.jsxs)(os,{showInstallPopup:n,children:[(0,V.jsxs)(is,{children:["Access ",(0,V.jsx)("b",{children:i})," anytime with one tap ",(0,V.jsx)("b",{children:"Install The App!"})]}),(0,V.jsxs)(ns,{children:[(0,V.jsx)(rs,{onClick:t,children:"Install"}),(0,V.jsx)(as,{onClick:o,children:"Dismiss"})]})]})},ss=r.i7`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ds=r.i7`
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.05); }
`,cs=r.i7`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`,ps=r.Ay.div`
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
    animation: ${ds} 6s ease-in-out infinite;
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
`,us=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  max-width: 440px;
  width: 100%;
  z-index: 1;
`,xs=r.Ay.div`
  animation: ${ss} 0.7s ease-out;
  position: relative;

  /* Soft ring behind logo */
  &::before {
    content: "";
    position: absolute;
    top: -12px; right: -12px; bottom: -12px; left: -12px;
    border-radius: 32px;
    background: ${e=>{let{theme:t}=e;return`linear-gradient(135deg, ${t.mainColor||"#4a90d9"}44, transparent 60%)`}};
    filter: blur(16px);
    z-index: -1;
  }
`,hs=r.Ay.img`
  width: 110px;
  height: 110px;
  border-radius: 28px;
  object-fit: cover;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.12);
`,gs=r.Ay.h1`
  color: #ffffff;
  font-size: 26px;
  font-weight: 800;
  text-align: center;
  margin: 0;
  animation: ${ss} 0.7s ease-out 0.12s both;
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
    animation: ${cs} 4s linear infinite;
  }
`,ms=r.Ay.p`
  color: rgba(255, 255, 255, 0.6);
  font-size: 15px;
  text-align: center;
  margin: -8px 0 0;
  animation: ${ss} 0.7s ease-out 0.2s both;
  font-weight: 400;
  letter-spacing: 0.2px;
`,fs=r.Ay.div`
  width: 48px;
  height: 3px;
  border-radius: 2px;
  background: ${e=>{let{theme:t}=e;return`linear-gradient(90deg, transparent, ${t.mainColor||"#4a90d9"}, transparent)`}};
  animation: ${ss} 0.7s ease-out 0.25s both;
`,vs=r.Ay.div`
  display: flex;
  gap: 14px;
  width: 100%;
  animation: ${ss} 0.7s ease-out 0.32s both;

  @media (max-width: 380px) {
    flex-direction: column;
    gap: 12px;
  }
`,bs=r.Ay.button`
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
`,ys=r.Ay.div`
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

  ${bs}:hover & {
    transform: scale(1.1);
  }
`,ws=r.Ay.span`
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.3px;
`,js=r.Ay.span`
  font-size: 12.5px;
  opacity: 0.55;
  text-align: center;
  line-height: 1.5;
  font-weight: 400;
`,$s=r.Ay.button`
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
  animation: ${ss} 0.7s ease-out 0.4s both;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
  }
`,Cs=r.Ay.div`
  position: absolute;
  bottom: 20px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.25);
  font-weight: 400;
  z-index: 1;
  animation: ${ss} 0.7s ease-out 0.5s both;
  letter-spacing: 0.5px;

  a {
    color: rgba(255, 255, 255, 0.4);
    text-decoration: none;
    font-weight: 600;

    &:hover {
      color: rgba(255, 255, 255, 0.6);
    }
  }
`,As={en:{welcome:"Welcome to",choose:"How would you like to enjoy your meal?",dineInTitle:"Dine In",dineInSub:"Browse our in-house menu",deliveryTitle:"Delivery",deliverySub:"Order to your doorstep",langSwitch:"\u0639\u0631\u0628\u064a"},ar:{welcome:"\u0623\u0647\u0644\u0627\u064b \u0628\u0643 \u0641\u064a",choose:"\u0643\u064a\u0641 \u062a\u062d\u0628 \u0623\u0646 \u062a\u0633\u062a\u0645\u062a\u0639 \u0628\u0648\u062c\u0628\u062a\u0643\u061f",dineInTitle:"\u062a\u0646\u0627\u0648\u0644 \u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645",dineInSub:"\u062a\u0635\u0641\u062d \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0639\u0627\u0645 \u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645",deliveryTitle:"\u062a\u0648\u0635\u064a\u0644",deliverySub:"\u0627\u0637\u0644\u0628 \u0625\u0644\u0649 \u0628\u0627\u0628 \u0645\u0646\u0632\u0644\u0643",langSwitch:"EN"}};function ks(e){let{restaurant:t,restaurantName:o,activeLanguage:i,onSelect:n}=e;const r=(0,k.wA)(),a="ar"===i?"ar":"en",l=As[a],s=null!==t&&void 0!==t&&t.logoURL?t.logoURL.startsWith("http")?t.logoURL:`https://storage.googleapis.com/menugic-images/${t.logoURL}`:null,d="ar"===a&&null!==t&&void 0!==t&&t.ar_name?t.ar_name:(null===t||void 0===t?void 0:t.name)||o,c="en&ar"===(null===t||void 0===t?void 0:t.languages)||"en&ar"===(null===t||void 0===t?void 0:t.default_language);return(0,V.jsxs)(ps,{children:[c&&(0,V.jsx)($s,{onClick:()=>{const e="en"===a?"ar":"en";r((0,xe.y)({restaurantName:o,language:e})),document.documentElement.dir="ar"===e?"rtl":"ltr"},children:l.langSwitch}),(0,V.jsxs)(us,{children:[s&&(0,V.jsx)(xs,{children:(0,V.jsx)(hs,{src:s,alt:d})}),(0,V.jsxs)(gs,{children:[l.welcome,(0,V.jsx)("span",{children:d})]}),(0,V.jsx)(ms,{children:l.choose}),(0,V.jsx)(fs,{}),(0,V.jsxs)(vs,{children:[(0,V.jsxs)(bs,{onClick:()=>n("dine_in"),$accent:"#10b981",children:[(0,V.jsx)(ys,{$accent:"#10b981",children:(0,V.jsx)(_.NtI,{})}),(0,V.jsx)(ws,{children:l.dineInTitle}),(0,V.jsx)(js,{children:l.dineInSub})]}),(0,V.jsxs)(bs,{onClick:()=>n("delivery"),$accent:"#3b82f6",children:[(0,V.jsx)(ys,{$accent:"#3b82f6",children:(0,V.jsx)(_.Xpo,{})}),(0,V.jsx)(ws,{children:l.deliveryTitle}),(0,V.jsx)(js,{children:l.deliverySub})]})]})]}),(0,V.jsxs)(Cs,{children:["Powered by ",(0,V.jsx)("a",{href:"https://menugic.com",target:"_blank",rel:"noopener noreferrer",children:"Menugic"})]})]})}const zs=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"#333333";if(!e||"string"!==typeof e)return t;const o=e.trim();return""===o||"null"===o||"undefined"===o?t:o},Ls=e=>{try{let t=zs(e,"#000000").replace(/^#/,"");return 3===t.length&&(t=t.split("").map((e=>e+e)).join("")),6!==t.length?null:{r:parseInt(t.substr(0,2),16),g:parseInt(t.substr(2,2),16),b:parseInt(t.substr(4,2),16)}}catch{return null}},Ss=e=>{const t=Ls(zs(e,"#ffffff"));return!t||(.299*t.r+.587*t.g+.114*t.b)/255>.55},_s=(e,t)=>{const o=Ls(zs(e,"#000000"));return o?`rgba(${o.r}, ${o.g}, ${o.b}, ${t})`:e},Ts=r.DU`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Almarai:wght@300;400;700;800&display=swap');

  :root {
    --c-bg: ${e=>e.$bg||"#fdfcfa"};
    --c-surface: ${e=>{const t=e.$bg||"#fdfcfa";return Ss(t)?"#ffffff":function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:20;const o=Ls(zs(e,"#cccccc"));return o?`#${[Math.min(255,o.r+t),Math.min(255,o.g+t),Math.min(255,o.b+t)].map((e=>e.toString(16).padStart(2,"0"))).join("")}`:e}(t,15)}};
    --c-text: ${e=>e.$text||"#1a1a1a"};
    --c-text-2: ${e=>_s(e.$text||"#1a1a1a",.65)};
    --c-text-3: ${e=>_s(e.$text||"#1a1a1a",.4)};
    --c-accent: ${e=>e.$accent||"#8b6f4e"};
    --c-accent-light: ${e=>e.$accentLight||"#c4a97d"};
    --c-accent-bg: ${e=>e.$accentBg||"rgba(139, 111, 78, 0.06)"};
    --c-border: ${e=>_s(e.$text||"#1a1a1a",.12)};
    --c-border-light: ${e=>_s(e.$text||"#1a1a1a",.06)};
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
`,Is=r.i7`
  from { opacity: 0; transform: scale(0.8); }
  to   { opacity: 1; transform: scale(1); }
`,Es=r.i7`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`,Ns=r.i7`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`,Ps=r.Ay.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--c-bg);
  position: relative;
  overflow-x: hidden;
  direction: ${e=>e.dir||"ltr"};
  &[dir="rtl"] { font-family: var(--font-ar); }
`,Fs=r.Ay.button`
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
`,Ms=r.Ay.section`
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
`,Ds=r.Ay.img`
  width: 220px;
  height: 220px;
  object-fit: contain;
  animation: ${Is} 0.8s cubic-bezier(0.16,1,0.3,1) both;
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
`,Rs=r.Ay.div`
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
  animation: ${Is} 0.8s cubic-bezier(0.16,1,0.3,1) both;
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
`,Bs=r.Ay.h1`
  font-family: var(--font-display);
  font-size: 38px;
  font-weight: 700;
  color: var(--c-text);
  margin-top: 12px;
  letter-spacing: -0.02em;
  line-height: 1.15;
  animation: ${Es} 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s both;
  [dir="rtl"] & { font-family: var(--font-ar); letter-spacing: 0; }
  @media (min-width: 375px) and (max-width: 639px) {
    font-size: 26px;
    margin-top: 10px;
  }
  @media (max-width: 374px) {
    font-size: 22px;
    margin-top: 8px;
  }
`,Us=r.Ay.p`
  font-size: 16px;
  font-weight: 400;
  color: var(--c-text-3);
  margin-top: 12px;
  max-width: 400px;
  line-height: 1.6;
  padding: 0 8px;
  animation: ${Es} 0.7s cubic-bezier(0.16,1,0.3,1) 0.25s both;
  @media (min-width: 375px) and (max-width: 639px) { font-size: 14px; }
  @media (max-width: 374px) { font-size: 13px; }
`,Os=r.Ay.div`
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--c-gold), transparent);
  margin-top: 32px;
  animation: ${Es} 0.7s cubic-bezier(0.16,1,0.3,1) 0.35s both;
  @media (min-width: 375px) and (max-width: 639px) { margin-top: 24px; }
  @media (max-width: 374px) { margin-top: 20px; }
`,qs=r.Ay.section`
  flex: 1;
  max-width: 960px;
  margin: 0 auto;
  padding: 0 24px 64px;
  @media (min-width: 375px) and (max-width: 639px) { padding: 0 14px 40px; }
  @media (max-width: 374px) { padding: 0 10px 32px; }
`,Ws=r.Ay.h2`
  text-align: center;
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--c-accent);
  margin-bottom: 40px;
  animation: ${Es} 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both;
  [dir="rtl"] & { font-family: var(--font-ar); }
  @media (min-width: 375px) and (max-width: 639px) { margin-bottom: 24px; font-size: 12px; }
  @media (max-width: 374px) { margin-bottom: 20px; font-size: 11px; }
`,Vs=r.Ay.div`
  display: grid;
  grid-template-columns: ${e=>e.$count<=2?"1fr":"repeat(2, 1fr)"};
  gap: ${e=>e.$count<=2?"20px":"16px"};
  @media (min-width: 640px) { gap: 24px; }
  @media (max-width: 374px) { gap: ${e=>e.$count<=2?"14px":"10px"}; }
`,Ys=r.Ay.article`
  background: var(--c-surface);
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.16,1,0.3,1),
              box-shadow 0.35s cubic-bezier(0.16,1,0.3,1);
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
  animation: ${Ns} 0.7s cubic-bezier(0.16,1,0.3,1) ${e=>.45+.1*(e.$index||0)}s both;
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
`,Xs=r.Ay.div`
  position: relative;
  height: ${e=>e.$single?"360px":"280px"};
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    top: 0; right: 0; bottom: 0; left: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.08) 50%, transparent 100%);
  }
  @media (min-width: 375px) and (max-width: 639px) { height: ${e=>e.$single?"220px":"180px"}; }
  @media (max-width: 374px) { height: ${e=>e.$single?"180px":"140px"}; }
`,Hs=r.Ay.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
`,Ks=r.Ay.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--c-border) 0%, var(--c-border-light) 100%);
`,Js=r.Ay.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  z-index: 1;
  @media (min-width: 375px) and (max-width: 639px) { padding: 12px; }
  @media (max-width: 374px) { padding: 10px; }
`,Qs=r.Ay.h3`
  font-family: var(--font-display);
  font-size: ${e=>e.$single?"28px":"20px"};
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  text-shadow: 0 1px 4px rgba(0,0,0,0.3);
  [dir="rtl"] & { font-family: var(--font-ar); text-align: right; }
  @media (min-width: 375px) and (max-width: 639px) { font-size: ${e=>e.$single?"20px":"15px"}; }
  @media (max-width: 374px) { font-size: ${e=>e.$single?"17px":"13px"}; }
`,Zs=r.Ay.p`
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
`,Gs=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${e=>e.$single?"14px 20px":"12px 16px"};
  border-top: 1px solid var(--c-border-light);
  @media (min-width: 375px) and (max-width: 639px) { padding: ${e=>e.$single?"12px 16px":"10px 12px"}; }
  @media (max-width: 374px) { padding: ${e=>e.$single?"10px 14px":"8px 10px"}; }
`,ed=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  @media (min-width: 375px) and (max-width: 639px) { gap: 5px; }
  @media (max-width: 374px) { gap: 4px; }
`,td=r.Ay.a`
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
`,od=r.Ay.span`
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
`,id=r.Ay.footer`
  text-align: center;
  padding: 16px 24px;
  border-top: 1px solid var(--c-border-light);
  margin-top: auto;
  animation: ${Es} 0.7s cubic-bezier(0.16,1,0.3,1) 0.8s both;
`,nd=r.Ay.p`
  font-size: 13px;
  color: var(--c-text-3);
  a {
    color: var(--c-accent);
    text-decoration: none;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`,rd={en:{toggle:"\u0639\u0631\u0628\u064a",explore:"Our Brands",visit:"Visit",powered:"Powered by"},ar:{toggle:"EN",explore:"\u0639\u0644\u0627\u0645\u0627\u062a\u0646\u0627 \u0627\u0644\u062a\u062c\u0627\u0631\u064a\u0629",visit:"\u0632\u064a\u0627\u0631\u0629",powered:"\u0645\u062f\u0639\u0648\u0645 \u0628\u0648\u0627\u0633\u0637\u0629"}},ad=e=>{let{platform:t}=e;switch(null===t||void 0===t?void 0:t.toLowerCase()){case"instagram":return(0,V.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,V.jsx)("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5"}),(0,V.jsx)("circle",{cx:"12",cy:"12",r:"5"}),(0,V.jsx)("circle",{cx:"17.5",cy:"6.5",r:"1.5",fill:"currentColor",stroke:"none"})]});case"tiktok":return(0,V.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,V.jsx)("path",{d:"M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.48z"})});case"facebook":return(0,V.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,V.jsx)("path",{d:"M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"})});case"whatsapp":return(0,V.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:[(0,V.jsx)("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"}),(0,V.jsx)("path",{d:"M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"})]});case"twitter":case"x":return(0,V.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,V.jsx)("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})});case"snapchat":return(0,V.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,V.jsx)("path",{d:"M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12.922-.214.094-.03.189-.048.284-.048.246 0 .482.105.655.3.17.2.255.476.205.742-.105.6-.645.93-1.109 1.2-.15.09-.285.16-.406.24-.39.24-.605.45-.615.6-.009.12.056.285.195.54.33.6.63 1.14.78 1.44.105.21.18.39.21.555.165.9-.36 1.125-.615 1.215l-.045.015c-.087.03-.178.054-.294.084-.465.12-.918.237-1.424.487-.225.12-.39.254-.555.39-.57.48-1.245 1.05-3.21 1.05-1.905 0-2.592-.54-3.15-1.02-.195-.165-.375-.315-.615-.435-.51-.255-.96-.375-1.425-.495-.12-.03-.21-.054-.285-.075-.27-.105-.78-.315-.615-1.215.03-.165.105-.345.21-.555.15-.3.45-.84.78-1.44.135-.255.21-.42.195-.54-.015-.15-.225-.36-.615-.6-.12-.075-.255-.15-.405-.24-.42-.24-1.005-.585-1.11-1.2-.045-.255.03-.525.195-.72.165-.195.39-.3.63-.3.105 0 .21.015.315.05.255.09.59.2.885.21.03 0 .06 0 .09-.015.21-.015.375-.075.405-.09-.006-.12-.015-.27-.027-.45l-.003-.06c-.105-1.635-.225-3.66.3-4.86C7.44 1.065 10.785.793 11.775.793h.435z"})});default:return(0,V.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,V.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,V.jsx)("path",{d:"M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"})]})}};function ld(e){var t,o;let{restaurant:i,restaurantName:n,activeLanguage:r,children:a}=e;const l=(0,k.wA)(),s=r||"en",d="ar"===s,c=rd[s],p=(null===i||void 0===i||null===(t=i.languages)||void 0===t?void 0:t.includes(","))||(null===i||void 0===i||null===(o=i.languages)||void 0===o?void 0:o.includes("&")),u=e=>d?e.ar_slogan||e.en_slogan||"":e.en_slogan||"",x=e=>d?e.ar_slogan_subtext||e.en_slogan_subtext||"":e.en_slogan_subtext||"";let h="#8b6f4e",g="#fdfcfa",m="#1a1a1a";try{const e="string"===typeof(null===i||void 0===i?void 0:i.theme)?JSON.parse(i.theme):null===i||void 0===i?void 0:i.theme;null!==e&&void 0!==e&&e.mainColor&&(h=e.mainColor),null!==e&&void 0!==e&&e.backgroundColor&&(g=e.backgroundColor),null!==e&&void 0!==e&&e.textColor&&(m=e.textColor)}catch(b){}const f=d?(null===i||void 0===i?void 0:i.ar_slogan)||(null===i||void 0===i?void 0:i.en_slogan)||"":(null===i||void 0===i?void 0:i.en_slogan)||"",v=d?(null===i||void 0===i?void 0:i.ar_slogan_subtext)||(null===i||void 0===i?void 0:i.en_slogan_subtext)||"":(null===i||void 0===i?void 0:i.en_slogan_subtext)||"";return(0,V.jsxs)(Ps,{dir:d?"rtl":"ltr",children:[(0,V.jsx)(Ts,{$accent:h,$bg:g,$text:m}),p&&(0,V.jsxs)(Fs,{onClick:()=>{const e=d?"en":"ar";document.documentElement.dir="ar"===e?"rtl":"ltr",document.documentElement.lang=e,l((0,xe.y)({name:n,activeLanguage:e}))},children:[(0,V.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,V.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,V.jsx)("path",{d:"M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"})]}),c.toggle]}),(0,V.jsxs)(Ms,{children:[null!==i&&void 0!==i&&i.logoURL?(0,V.jsx)(Ds,{src:(0,W.V)(i.logoURL),alt:n}):(0,V.jsx)(Rs,{children:(n||"M").charAt(0).toUpperCase()}),(0,V.jsx)(Bs,{children:f||n}),v&&(0,V.jsx)(Us,{children:v}),(0,V.jsx)(Os,{})]}),(0,V.jsxs)(qs,{children:[(0,V.jsx)(Ws,{children:c.explore}),(0,V.jsx)(Vs,{$count:a.length,children:a.map(((e,t)=>{var o;const i=a.length<=2;return(0,V.jsxs)(Ys,{$index:t,onClick:()=>(e=>{const t=window.location.hostname;t.includes("localhost")||t.includes("127.0.0.1")?window.location.href=`/${e}`:window.location.href=`https://${e}.menugic.com`})(e.name),children:[(0,V.jsxs)(Xs,{$single:i,children:[e.cover_url?(0,V.jsx)(Hs,{className:"cover-img",src:(0,W.V)(e.cover_url),alt:e.name,loading:"lazy"}):(0,V.jsx)(Ks,{}),(0,V.jsxs)(Js,{children:[(0,V.jsx)(Qs,{$single:i,children:u(e)||e.name}),x(e)&&(0,V.jsx)(Zs,{$single:i,children:x(e)})]})]}),(0,V.jsxs)(Gs,{$single:i,children:[(null===(o=e.socialMedia)||void 0===o?void 0:o.filter((e=>{var t;return"whatsapp"!==(null===(t=e.platform)||void 0===t?void 0:t.toLowerCase())})).length)>0&&(0,V.jsx)(ed,{children:e.socialMedia.filter((e=>{var t;return"whatsapp"!==(null===(t=e.platform)||void 0===t?void 0:t.toLowerCase())})).map(((e,t)=>{const o=e.link&&!/^https?:\/\//i.test(e.link)?`https://${e.link}`:e.link;return(0,V.jsx)(td,{href:o,target:"_blank",rel:"noopener noreferrer",title:e.platform,onClick:e=>e.stopPropagation(),children:(0,V.jsx)(ad,{platform:e.platform})},t)}))}),(0,V.jsxs)(od,{className:"card-cta",$single:i,children:[c.visit,(0,V.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,V.jsx)("path",{d:"M5 12h14M12 5l7 7-7 7"})})]})]})]},e.id)}))})]}),(0,V.jsx)(id,{children:(0,V.jsxs)(nd,{children:[c.powered," ",(0,V.jsx)("a",{href:"https://menugic.com",target:"_blank",rel:"noopener noreferrer",children:"Menugic"})]})})]})}var sd=o(2743);function dd(){var e,t,o,r;const[a,l]=(0,fe.ok)(),m=a.get("productId"),f=a.get("categoryId"),{restaurantName:v}=(0,z.g)(),b=window.location.hostname.split(".")[0],y="menugic"!==b&&"localhost"!==b&&"www"!==b&&"api"!==b&&"staging-api"!==b?b:v,w=(0,k.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y]})),j=(0,k.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[y])||void 0===o?void 0:o.activeLanguage)||"en"}));(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===j?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[j]);const $=!(!m&&!f),[C,A]=(0,i.useState)((()=>$?"dine_in":null)),L=e=>{A(e)},[S,_]=(0,i.useState)(null),[T,I]=(0,i.useState)("");(0,i.useEffect)((()=>{if(!T||T.length<2||null===w||void 0===w||!w.id)return;const e=setTimeout((()=>{(0,Vi.trackSearch)(w.id,T)}),1500);return()=>clearTimeout(e)}),[T,null===w||void 0===w?void 0:w.id]);const[E,N]=(0,i.useState)(null),[P,F]=(0,i.useState)(null),[M,D]=(0,i.useState)(!0),R=(2===Number(null===w||void 0===w?void 0:w.template_id)||5===Number(null===w||void 0===w?void 0:w.template_id))&&(!0===(null===w||void 0===w?void 0:w.show_all_items_category)||1===(null===w||void 0===w?void 0:w.show_all_items_category)||"1"===(null===w||void 0===w?void 0:w.show_all_items_category)),B={id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999,image_url:(null===w||void 0===w?void 0:w.logoURL)||(null===w||void 0===w?void 0:w.cover_url)||null},U=[...(null===w||void 0===w?void 0:w.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),O=R?[B,...U]:U,[q,W]=(0,i.useState)(f?O.findIndex((e=>e.id==f)):0),Y=(0,k.d4)((e=>(e.cart[y]||[]).reduce(((e,t)=>e+t.quantity),0))),[X,H]=(0,i.useState)(f||(null===O||void 0===O||null===(e=O[0])||void 0===e?void 0:e.id)),K=(0,i.useCallback)((e=>{H(e);const t=new URLSearchParams(a);"all-items"===e?t.delete("categoryId"):t.set("categoryId",e),l(t)}),[a,l]),J=e=>{document.body.style.overflow=null==e?"auto":"hidden",_(e)};(0,i.useEffect)((()=>{if(null!==w&&void 0!==w&&w.id){var e,t;const o=(null===w||void 0===w||null===(e=w.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,Vi.trackVisit)(w.id,o),(0,Vi.trackPageView)(w.id,o)}}),[null===w||void 0===w?void 0:w.id]),(0,i.useEffect)((()=>{const e=a.get("popup");if("feedback"===e||"contactForm"===e){J(e);const t=new URLSearchParams(a);t.delete("popup"),l(t,{replace:!0})}}),[]),(0,i.useEffect)((()=>{const e=e=>{e.preventDefault(),F(e),D(!0)};return window.addEventListener("beforeinstallprompt",e),window.addEventListener("appinstalled",(e=>{console.log("\ud83c\udf89 Application installed successfully!")})),()=>{window.removeEventListener("beforeinstallprompt",e)}}),[]);let Q={};try{Q=JSON.parse((null===w||void 0===w?void 0:w.features)||"{}")}catch(oe){Q={}}const Z=(null===w||void 0===w?void 0:w.sliderImages)||[],G=(!0===(null===w||void 0===w?void 0:w.show_slider_image)||1===(null===w||void 0===w?void 0:w.show_slider_image)||"1"===(null===w||void 0===w?void 0:w.show_slider_image))&&Z.length>0,ee=(null===w||void 0===w?void 0:w.children)||[];if(ee.length>0)return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(n.Z,{restaurant:w,activeLanguage:j}),(0,V.jsx)(ld,{restaurant:w,restaurantName:y,activeLanguage:j,children:ee})]});let te="#8b6f4e";try{const e="string"===typeof(null===w||void 0===w?void 0:w.theme)?JSON.parse(w.theme):null===w||void 0===w?void 0:w.theme;null!==e&&void 0!==e&&e.mainColor&&(te=e.mainColor)}catch(oe){}return C?(0,V.jsxs)(_l.Provider,{value:{menuMode:C,setMenuMode:L},children:[(0,V.jsx)(n.Z,{restaurant:w,activeLanguage:j}),(0,V.jsx)(sd.A,{parent:null===w||void 0===w?void 0:w.parent,activeLanguage:j,accentColor:te}),(0,V.jsxs)(s,{id:"wrapper",children:[(0,V.jsxs)(d,{onClick:()=>{null!=S&&J(null)},children:[(0,V.jsx)(c,{showPopup:S}),(0,V.jsx)(me,{categories:O,activeCategory:X,setactiveCategory:K,setSearchText:I,searchText:T,setshowSidebar:N,showSidebar:E,carouselPosition:q,setcarouselPosition:W,popupHandler:J,showMenuSlider:G,sliderImages:Z,menuMode:C,onModeChange:L}),(0,V.jsx)(ei,{menu:w.categories,activeCategory:X,showPopup:S,searchText:T,setactiveCategory:K,setcarouselPosition:W,carouselPosition:q,categories:O,menuMode:C})]}),(0,V.jsx)(p,{onClick:()=>{window.history.pushState({},""),J("location")},children:(0,V.jsx)(h,{})}),(null===(t=Q)||void 0===t?void 0:t.cart)&&(0,V.jsxs)(u,{onClick:()=>{window.history.pushState({},""),J("cart")},children:[(0,V.jsx)(x,{children:Y}),(0,V.jsx)(g,{})]}),(0,V.jsx)(Ui,{restaurant:w,showPopup:S,popupHandler:J}),(null===(o=Q)||void 0===o?void 0:o.cart)&&(0,V.jsx)(Br,{restaurant:w,showPopup:S,popupHandler:J}),(0,V.jsx)(Ql,{showPopup:S,popupHandler:J,activeCategory:X}),(0,V.jsx)(Zl.A,{restaurant:w,showPopup:S,popupHandler:J}),(0,V.jsx)(Gl.A,{restaurant:w,showPopup:S,popupHandler:J}),(0,V.jsx)(es.A,{restaurant:w,showPopup:S,popupHandler:J}),(0,V.jsx)(ta,{categories:O,activeCategory:X,setactiveCategory:K,setshowSidebar:N,showSidebar:E,setcarouselPosition:W}),m&&(0,V.jsx)(Tl,{productId:m,searchParams:a,setSearchParams:l}),(null===(r=Q)||void 0===r?void 0:r.install_app)&&(0,V.jsx)(ls,{showInstallPopup:M,onInstall:async()=>{if(!P)return;P.prompt();"accepted"===(await P.userChoice).outcome?console.log("User accepted the install"):console.log("User dismissed the install"),F(null),D(!1)},restaurantName:y,onDismiss:()=>D(!1)})]})]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(n.Z,{restaurant:w,activeLanguage:j}),(0,V.jsx)(sd.A,{parent:null===w||void 0===w?void 0:w.parent,activeLanguage:j,accentColor:te}),(0,V.jsx)(ks,{restaurant:w,restaurantName:y,activeLanguage:j,onSelect:L})]})}},46190:(e,t,o)=>{"use strict";o.d(t,{Z:()=>s,z:()=>l});var i=o(16750);const n=i.i7`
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
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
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
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
  60% {
    width: 92%;
    height: 3px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
    calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  max-height: calc(
    calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  display: flex;
  flex-direction: column;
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
`},91928:(e,t,o)=>{"use strict";o(38319).default},88359:e=>{"use strict";function t(e,t){if("function"!==typeof e)throw new TypeError("argument fn must be a function");return e}function o(e,t,o){if(!e||"object"!==typeof e&&"function"!==typeof e)throw new TypeError("argument obj must be object");var i=Object.getOwnPropertyDescriptor(e,t);if(!i)throw new TypeError("must call property on owner object");if(!i.configurable)throw new TypeError("property must be configurable")}e.exports=function(e){if(!e)throw new TypeError("argument namespace is required");function i(e){}return i._file=void 0,i._ignored=!0,i._namespace=e,i._traced=!1,i._warned=Object.create(null),i.function=t,i.property=o,i}},62473:(e,t,o)=>{"use strict";var i,n=o(88359)("http-errors"),r=o(59436),a=o(3469),l=o(97244),s=o(72393);function d(e){return Number(String(e).charAt(0)+"00")}function c(e,t){var o=Object.getOwnPropertyDescriptor(e,"name");o&&o.configurable&&(o.value=t,Object.defineProperty(e,"name",o))}function p(e){return"Error"!==e.substr(-5)?e+"Error":e}e.exports=function e(){for(var t,o,i=500,r={},l=0;l<arguments.length;l++){var s=arguments[l],c=typeof s;if("object"===c&&s instanceof Error)i=(t=s).status||t.statusCode||i;else if("number"===c&&0===l)i=s;else if("string"===c)o=s;else{if("object"!==c)throw new TypeError("argument #"+(l+1)+" unsupported type "+c);r=s}}"number"===typeof i&&(i<400||i>=600)&&n("non-error status code; use only 4xx or 5xx status codes");("number"!==typeof i||!a.message[i]&&(i<400||i>=600))&&(i=500);var p=e[i]||e[d(i)];t||(t=p?new p(o):new Error(o||a.message[i]),Error.captureStackTrace(t,e));p&&t instanceof p&&t.status===i||(t.expose=i<500,t.status=t.statusCode=i);for(var u in r)"status"!==u&&"statusCode"!==u&&(t[u]=r[u]);return t},e.exports.HttpError=function(){function e(){throw new TypeError("cannot construct abstract class")}return l(e,Error),e}(),e.exports.isHttpError=(i=e.exports.HttpError,function(e){return!(!e||"object"!==typeof e)&&(e instanceof i||e instanceof Error&&"boolean"===typeof e.expose&&"number"===typeof e.statusCode&&e.status===e.statusCode)}),function(e,t,o){t.forEach((function(t){var i,n=s(a.message[t]);switch(d(t)){case 400:i=function(e,t,o){var i=p(t);function n(e){var t=null!=e?e:a.message[o],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:i,writable:!0}),l}return l(n,e),c(n,i),n.prototype.status=o,n.prototype.statusCode=o,n.prototype.expose=!0,n}(o,n,t);break;case 500:i=function(e,t,o){var i=p(t);function n(e){var t=null!=e?e:a.message[o],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:i,writable:!0}),l}return l(n,e),c(n,i),n.prototype.status=o,n.prototype.statusCode=o,n.prototype.expose=!1,n}(o,n,t)}i&&(e[t]=i,e[n]=i)}))}(e.exports,a.codes,e.exports.HttpError)},97244:e=>{"function"===typeof Object.create?e.exports=function(e,t){t&&(e.super_=t,e.prototype=Object.create(t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:e.exports=function(e,t){if(t){e.super_=t;var o=function(){};o.prototype=t.prototype,e.prototype=new o,e.prototype.constructor=e}}},77710:(e,t,o)=>{"use strict";var i=function(){if("undefined"!==typeof self)return self;if("undefined"!==typeof window)return window;if("undefined"!==typeof o.g)return o.g;throw new Error("unable to locate global object")}();e.exports=t=i.fetch,i.fetch&&(t.default=i.fetch.bind(i)),t.Headers=i.Headers,t.Request=i.Request,t.Response=i.Response},59436:e=>{"use strict";e.exports=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){return e.__proto__=t,e}:function(e,t){for(var o in t)Object.prototype.hasOwnProperty.call(e,o)||(e[o]=t[o]);return e})},3469:(e,t,o)=>{"use strict";var i=o(17662);function n(e){if(!Object.prototype.hasOwnProperty.call(r.message,e))throw new Error("invalid status code: "+e);return r.message[e]}function r(e){if("number"===typeof e)return n(e);if("string"!==typeof e)throw new TypeError("code must be a number or string");var t=parseInt(e,10);return isNaN(t)?function(e){var t=e.toLowerCase();if(!Object.prototype.hasOwnProperty.call(r.code,t))throw new Error('invalid status message: "'+e+'"');return r.code[t]}(e):n(t)}e.exports=r,r.message=i,r.code=function(e){var t={};return Object.keys(e).forEach((function(o){var i=e[o],n=Number(o);t[i.toLowerCase()]=n})),t}(i),r.codes=function(e){return Object.keys(e).map((function(e){return Number(e)}))}(i),r.redirect={300:!0,301:!0,302:!0,303:!0,305:!0,307:!0,308:!0},r.empty={204:!0,205:!0,304:!0},r.retry={502:!0,503:!0,504:!0}},72393:e=>{"use strict";e.exports=function(e){return e.split(" ").map((function(e){return e.slice(0,1).toUpperCase()+e.slice(1)})).join("").replace(/[^ _0-9a-z]/gi,"")}},38319:(e,t,o)=>{"use strict";o(77710),o(62473)},17662:e=>{"use strict";e.exports=JSON.parse('{"100":"Continue","101":"Switching Protocols","102":"Processing","103":"Early Hints","200":"OK","201":"Created","202":"Accepted","203":"Non-Authoritative Information","204":"No Content","205":"Reset Content","206":"Partial Content","207":"Multi-Status","208":"Already Reported","226":"IM Used","300":"Multiple Choices","301":"Moved Permanently","302":"Found","303":"See Other","304":"Not Modified","305":"Use Proxy","307":"Temporary Redirect","308":"Permanent Redirect","400":"Bad Request","401":"Unauthorized","402":"Payment Required","403":"Forbidden","404":"Not Found","405":"Method Not Allowed","406":"Not Acceptable","407":"Proxy Authentication Required","408":"Request Timeout","409":"Conflict","410":"Gone","411":"Length Required","412":"Precondition Failed","413":"Payload Too Large","414":"URI Too Long","415":"Unsupported Media Type","416":"Range Not Satisfiable","417":"Expectation Failed","418":"I\'m a Teapot","421":"Misdirected Request","422":"Unprocessable Entity","423":"Locked","424":"Failed Dependency","425":"Too Early","426":"Upgrade Required","428":"Precondition Required","429":"Too Many Requests","431":"Request Header Fields Too Large","451":"Unavailable For Legal Reasons","500":"Internal Server Error","501":"Not Implemented","502":"Bad Gateway","503":"Service Unavailable","504":"Gateway Timeout","505":"HTTP Version Not Supported","506":"Variant Also Negotiates","507":"Insufficient Storage","508":"Loop Detected","509":"Bandwidth Limit Exceeded","510":"Not Extended","511":"Network Authentication Required"}')}}]);
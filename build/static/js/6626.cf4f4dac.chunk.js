"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[6626],{1202:(e,t,i)=>{i.d(t,{c:()=>r});var n=i(32462),a=i(90385);function r(e){if(null==e||""===e)return;if("all-items"===e)return;const t="string"===typeof e?e.trim():String(e);t&&"all-items"!==t&&n.A.put((0,a.O8)(t)).catch((()=>{}))}},88233:(e,t,i)=>{i.d(t,{w:()=>c});var n=i(32462),a=i(81432),r=i(90385),o=i(85757),l=i(1202);const d=new Set;const s=async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=arguments.length>2?arguments[2]:void 0;try{0===t&&function(e){if(!e||"all-items"===e)return;const t=String(e);d.has(t)||(d.add(t),(0,l.c)(e))}(e);const o=(0,r.cI)(e,t,i),s=(0,a.getCookie)("accessToken");return(await n.A.get(o,s?{headers:{Authorization:`Bearer ${s}`}}:void 0)).data}catch(o){throw o}},c=(e,t)=>{const i=null!=e?String(e):null;return(0,o.q)({queryKey:["products",i,t||"all"],queryFn:e=>{let{pageParam:n=0}=e;return s(i,n,t)},getNextPageParam:(e,t)=>{if(!(e.length<10))return t.length},keepPreviousData:!0,retry:!1,refetchOnWindowFocus:!1,staleTime:0,enabled:!!i})}},59534:(e,t,i)=>{i.d(t,{u:()=>l});var n=i(32462),a=i(81432),r=i(90385),o=i(85757);const l=(e,t)=>(0,o.q)({queryKey:["products-by-restaurant",e,t||"all"],queryFn:i=>{let{pageParam:o=0}=i;return async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=arguments.length>2?arguments[2]:void 0;if(!e)return[];const o=(0,r.qw)(e,t,i),l=(0,a.getCookie)("accessToken");return(await n.A.get(o,l?{headers:{Authorization:`Bearer ${l}`}}:void 0)).data||[]}(e,o,t)},getNextPageParam:(e,t)=>{if(!(e.length<10))return t.length},enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},11782:(e,t,i)=>{i.d(t,{A:()=>g});i(88094);var n=i(16750);const a=n.Ay.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  transition: bottom 0.15s ease-out;
  width: 100%;
  height: auto;
  min-height: 56px;
  padding-bottom: max(8px, env(safe-area-inset-bottom, 8px));
  background: ${e=>{var t,i,n;return(null===(t=e.theme)||void 0===t?void 0:t.bottomTabBarBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.navigationBarBackgroundColor)||(null===(n=e.theme)||void 0===n?void 0:n.backgroundColor)||"#ffffff"}};
  border-top: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0, 0, 0, 0.1)"}};
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 8px 0 calc(8px + env(safe-area-inset-bottom));
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08);
  z-index: 298;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: opacity 0.4s ease, transform 0.4s ease;
  opacity: ${e=>e.$isProductDetailsOpen?0:1};
  transform: ${e=>e.$isProductDetailsOpen?"translateY(20px)":"translateY(0)"};
  pointer-events: ${e=>e.$isProductDetailsOpen?"none":"auto"};
  
  /* Safe area for devices with notches */
  padding-bottom: max(8px, env(safe-area-inset-bottom));
`,r=n.Ay.button`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 4px;
  transition: all 0.2s ease;
  position: relative;
  border-radius: 12px;
  color: ${e=>{var t,i,n;return e.$active?(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff":(null===(i=e.theme)||void 0===i?void 0:i.bottomTabBarTextColor)||(null===(n=e.theme)||void 0===n?void 0:n.textColor)||"#666666"}};
  outline: none;
  -webkit-tap-highlight-color: transparent;
  
  &:active {
    transform: scale(0.95);
    opacity: 0.8;
    outline: none;
    border: none;
  }
  
  &:focus {
    outline: none;
    border: none;
  }
  
  &:hover {
    opacity: 0.8;
    background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.08)"}};
  }
`,o=n.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${e=>e.$isLanguage&&"ar"===e.$activeLanguage?"20px":"22px"};
  transition: transform 0.2s ease, font-size 0.2s ease;
  
  ${r}:active & {
    transform: scale(0.9);
  }
`,l=n.Ay.span`
  font-size: 11px;
  font-weight: 500;
  text-align: center;
  white-space: nowrap;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  line-height: 1.2;
`,d=n.Ay.span`
  position: absolute;
  top: -6px;
  right: -8px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupbuttonText)||"#ffffff"}};
  border-radius: 10px;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  padding: 0 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  border: 2px solid ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.popupbackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#ffffff"}};
`;n.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
  border-radius: 8px;
  width: 50px;
  height: 24px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||(null===(i=e.theme)||void 0===i?void 0:i.categoryUnactive)||"rgba(0, 0, 0, 0.05)"}};
  opacity: 0.8;
`,n.Ay.div`
  width: 100%;
  background-color: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||(null===(i=e.theme)||void 0===i?void 0:i.categoryUnactive)||"rgba(0, 0, 0, 0.05)"}};
  opacity: 0.6;
  position: absolute;
  height: 100%;
  z-index: 1;
  border-radius: 8px;
`,n.Ay.div`
  position: absolute;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  left: ${e=>"en"===e.$activeLanguage?"0px":"25px"};
  transition: all ease-in-out 0.2s;
  height: 100%;
  width: 50%;
  z-index: 2;
  border-radius: 8px;
`,n.Ay.div`
  z-index: 3;
  flex: 1;
  height: 100%;
  color: ${e=>{var t,i,n;return e.$activeLanguage===e.$language?(null===(t=e.theme)||void 0===t?void 0:t.popupbuttonText)||"#ffffff":(null===(i=e.theme)||void 0===i?void 0:i.bottomTabBarTextColor)||(null===(n=e.theme)||void 0===n?void 0:n.textColor)||"#666666"}};
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
  user-select: none;
`,n.Ay.div`
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 4px;
  transition: all 0.2s ease;
  position: relative;
`;var s=i(6602),c=i(90414),u=(i(37816),i(717)),p=i(15678);function g(e){let{activeView:t,showPopup:i=null,onHomeClick:n,hideHome:g=!1,hideCategories:x=!1,onCategoriesClick:h,onCartClick:v,onContactClick:m,onFeedbackClick:f,onBranchesClick:b,restaurantName:y,branches:w,isProductDetailsOpen:k=!1}=e;(0,c.wA)();const $=(0,u.A)(),j=(0,c.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[y])||void 0===i?void 0:i.activeLanguage)||"en"})),C=(0,c.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y]})),L=(0,c.d4)((e=>{var t;return(null===(t=e.cart)||void 0===t?void 0:t[y])||[]})).reduce(((e,t)=>e+t.quantity),0),A=(()=>{try{const e=(null===C||void 0===C?void 0:C.features)||"{}";return"string"===typeof e?JSON.parse(e):e}catch{return{}}})(),z=[{id:"home",icon:s.rQ8,label:"en"===j?"Home":"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",onClick:n,active:!i&&"home"===t},{id:"categories",icon:s.QJV,label:"en"===j?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a",onClick:h,active:!i&&("categories"===t||"products"===t)},{id:"cart",icon:s.AsH,label:"en"===j?"Cart":"\u0627\u0644\u0633\u0644\u0629",onClick:v,active:"cart"===i,badge:L>0?L:null},{id:"branches",icon:s.vq8,label:"en"===j?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639",onClick:b,active:"location"===i},{id:"feedback",icon:s.g5D,label:"en"===j?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a",onClick:f,active:"feedback"===i}].filter((e=>(!g||"home"!==e.id)&&((!x||"categories"!==e.id)&&("branches"===e.id?w&&w.length>0:"feedback"!==e.id||!0===A.feedback))));null===C||void 0===C||C.languages;return(0,p.jsx)(a,{"data-tab-bar":!0,$isProductDetailsOpen:k,style:$>0?{bottom:`${$}px`}:void 0,children:z.map((e=>(0,p.jsxs)(r,{"data-tab":e.id,onClick:e.onClick,$active:e.active,activeLanguage:j,children:[(0,p.jsxs)(o,{id:"cart"===e.id?"cart-tab-icon":void 0,$isLanguage:!1,$activeLanguage:j,children:[(0,p.jsx)(e.icon,{"data-icon":e.id}),e.badge&&(0,p.jsx)(d,{children:e.badge})]}),(0,p.jsx)(l,{activeLanguage:j,children:e.label})]},e.id)))})}},28443:(e,t,i)=>{i.d(t,{A:()=>m});var n=i(88094),a=i(33578),r=i(95305),o=(i(99425),i(16750));o.i7`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`,o.i7`
  from {
    transform: scale(0.95);
    opacity: 0.8;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;const l=o.Ay.div`
  width: 100%;
  position: relative;
  padding: 12px 0 8px 0;
  background: ${e=>e.theme.backgroundColor||"transparent"};
`,d=o.Ay.div`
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
`,s=(o.Ay.div`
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
`,o.Ay.div`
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
`),c=o.Ay.div`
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
`,u=o.Ay.div`
  width: 70%;
  max-width: 100%;
`,p=o.Ay.h4`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  line-height: 1.3;
  
  @media (min-width: 768px) {
    font-size: 16px;
  }
`,g=(o.Ay.div`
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
`,o.Ay.button`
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
`,o.Ay.div`
  display: none;
`,o.Ay.div`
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
`),x=o.Ay.button`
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
`;var h=i(15678);const v="https://storage.googleapis.com/menugic-images";function m(e){let{images:t,activeLanguage:i}=e;const o=(0,n.useRef)(null),[m,f]=(0,n.useState)(0),b=(null===t||void 0===t?void 0:t.length)||0;if(!t||0===t.length)return null;return(0,h.jsxs)(l,{className:"m-b10",id:"swiper",children:[(0,h.jsx)(d,{className:"swiper-btn-center-lr1",children:(0,h.jsx)(a.RC,{onSwiper:e=>{o.current=e},onSlideChange:e=>{f(e.realIndex)},modules:[r.Ij],slidesPerView:1.06,spaceBetween:10,loop:!0,loopAdditionalSlides:2,grabCursor:!0,speed:800,autoplay:{delay:3500,disableOnInteraction:!1,pauseOnMouseEnter:!0},className:"home-banner-swiper tag-group recomand-swiper",children:t.map(((e,t)=>{const n=e.url?`${v}/${e.url}`:"",r="ar"===i?e.ar_title:e.en_title;return(0,h.jsx)(a.qr,{children:(0,h.jsx)(s,{className:"card add-banner",style:{backgroundImage:n?`url(${n})`:void 0},children:(0,h.jsx)(c,{className:"card-body",children:(0,h.jsx)(u,{className:"card-info w-70",children:(0,h.jsx)(p,{className:"title mb-2 text-white",children:r||""})})})})},e.id||t)}))})}),b>1&&(0,h.jsx)(h.Fragment,{children:(0,h.jsx)(g,{children:t.map(((e,t)=>(0,h.jsx)(x,{$active:t===m,onClick:()=>(e=>{o.current&&o.current.slideToLoop(e),f(e)})(t),"aria-label":`Go to slide ${t+1}`},t)))})})]})}},88118:(e,t,i)=>{i.d(t,{A:()=>G});var n=i(88094),a=i(16750);const r=a.Ay.nav`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  background: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.navigationBarBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#ffffff"}};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  z-index: 1000;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: opacity 0.4s ease, transform 0.4s ease;
  opacity: ${e=>e.$isProductDetailsOpen?0:1};
  transform: ${e=>e.$isProductDetailsOpen?"translateY(-20px)":"translateY(0)"};
  pointer-events: ${e=>e.$isProductDetailsOpen?"none":"auto"};
`,o=a.Ay.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100px;
  gap: 24px;
  position: relative;

  @media (min-width: 969px) {
    justify-content: flex-start;
  }

  @media (max-width: 768px) {
    padding: 0 16px;
    height: 70px;
    gap: 16px;
  }
`,l=a.Ay.div`
  display: flex;
  align-items: center;
  gap: 0;
  flex-shrink: 0;
  margin-inline-start: auto;
  /* Use dir=rtl/ltr on NavContent only — row-reverse here undoes RTL and keeps icons LTR */

  @media (max-width: 968px) {
    margin-inline-start: 0;
    /* Same order for EN/AR; NavContent dir handles mirroring (burger / actions swap sides). */
    order: 1;
  }

  @media (min-width: 969px) {
    order: unset;
  }
`,d=a.Ay.div`
  position: relative;
  left: auto;
  top: auto;
  transform: none;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  transition: transform 0.2s ease;
  z-index: 1;
  max-height: 100%;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 968px) {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    max-width: 50vw;

    &:hover {
      transform: translate(-50%, -50%) scale(1.05);
    }
  }
`,s=a.Ay.img`
  height: auto;
  max-height: 85px;
  width: auto;
  max-width: min(280px, 40vw);
  object-fit: contain;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    max-height: 60px;
    max-width: min(200px, 45vw);
  }
`,c=a.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  justify-content: flex-start;

  @media (max-width: 968px) {
    display: none;
  }
`,u=a.Ay.button`
  padding: 10px 20px;
  background: transparent;
  border: none;
  color: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.navigationBarTextColor)||(null===(i=e.theme)||void 0===i?void 0:i.textColor)||"#333333"}};
  font-size: 15px;
  font-weight: 500;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  white-space: nowrap;
  font-family: ${e=>{var t;return`${(null===(t=e.theme)||void 0===t?void 0:t.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  opacity: ${e=>e.disabled?.6:1};

  &:hover {
    ${e=>{var t,i;return e.disabled?"":`\n      background: ${(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}15;\n      color: ${(null===(i=e.theme)||void 0===i?void 0:i.mainColor)||"#007bff"};\n      transform: translateY(-2px);\n    `}}
  }

  &:active {
    transform: translateY(0);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    transition: width 0.3s ease;
  }

  &:hover::after {
    ${e=>e.disabled?"":"width: 60%;"}
  }
`,p=a.Ay.span`
  display: inline-block;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,g=(a.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
  border-radius: 10px;
  width: 50px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,a.Ay.div`
  width: 100%;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||"#f0f0f0"}};
  opacity: 0.6;
  position: absolute;
  height: 100%;
  z-index: 1;
  border-radius: 10px;
`,a.Ay.div`
  position: absolute;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||"#f0f0f0"}};
  left: ${e=>"en"===e.activeLanguage?"0px":"25px"};
  transition: all ease-in-out 0.2s;
  height: 100%;
  width: 50%;
  z-index: 2;
  border-radius: 10px;
`,a.Ay.div`
  z-index: 3;
  flex: 1;
  height: 100%;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.languageTextColor)||"#333333"}};
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  cursor: pointer;
  user-select: none;
`,a.Ay.button`
  display: flex;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(i=e.theme)||void 0===i?void 0:i.maincolor)||"#007bff"}};
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 22px;
  flex-shrink: 0;
  z-index: 2;

  &:hover {
    transform: scale(1.05);
    opacity: 0.8;
  }

  @media (min-width: 969px) {
    display: none;
    order: unset;
  }

  @media (max-width: 968px) {
    order: 0;
  }

  @media (max-width: 768px) {
    width: 34px;
    height: 34px;
    font-size: 22px;
  }
`),x=(a.Ay.div`
  font-size: 24px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,a.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`),h=a.Ay.div`
  position: fixed;
  top: 0;
  left: ${e=>"ar"===e.activeLanguage?"auto":"0"};
  right: ${e=>"ar"===e.activeLanguage?"0":"auto"};
  width: 280px;
  max-width: 85vw;
  height: 100%;

  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  box-shadow: ${e=>"ar"===e.activeLanguage?"-2px 0 20px rgba(0, 0, 0, 0.15)":"2px 0 20px rgba(0, 0, 0, 0.15)"};
  z-index: 5000;
  padding: 0;
  padding-top: 50px;
  display: flex;
  flex-direction: column;
  gap: 0;
  transform: ${e=>e.isOpen?"translateX(0)":"ar"===e.activeLanguage?"translateX(100%)":"translateX(-100%)"};
  transition: transform 0.3s ease;
  overflow-y: auto;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  border-top-right-radius: ${e=>"ar"===e.activeLanguage?"0":"20px"};
  border-bottom-right-radius: ${e=>"ar"===e.activeLanguage?"0":"20px"};
  border-top-left-radius: ${e=>"ar"===e.activeLanguage?"20px":"0"};
  border-bottom-left-radius: ${e=>"ar"===e.activeLanguage?"20px":"0"};
`,v=(a.Ay.button`
  padding: 16px 20px;
  background: transparent;
  border: none;
  border-radius: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  font-family: ${e=>{var t;return`${(null===(t=e.theme)||void 0===t?void 0:t.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  width: 100%;
  display: flex;
  align-items: center;
  ${e=>"ar"===e.activeLanguage?"justify-content: flex-end;":"justify-content: flex-start;"}

  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-4px":"4px"});
  }

  &:active {
    transform: translateX(0);
  }
`,a.Ay.div`
  width: 100%;
  margin-bottom: 4px;
  animation: slideInFromLeft 0.4s ease-out;
  animation-fill-mode: both;
  
  @keyframes slideInFromLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  &:nth-child(1) { animation-delay: 0.05s; }
  &:nth-child(2) { animation-delay: 0.1s; }
  &:nth-child(3) { animation-delay: 0.15s; }
  &:nth-child(4) { animation-delay: 0.2s; }
  &:nth-child(5) { animation-delay: 0.25s; }
`),m=a.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: all 0.3s ease;
  border-bottom: none;
  opacity: ${e=>e.disabled?.6:1};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: transparent;

  &:hover {
    ${e=>{var t;return e.disabled?"":`\n      background: ${(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}10;\n    `}}
  }
`,f=a.Ay.div`
  font-size: 20px;
  color: ${e=>{var t,i,n;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(i=e.theme)||void 0===i?void 0:i.maincolor)||(null===(n=e.theme)||void 0===n?void 0:n.textColor)||"#333333"}};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  flex-shrink: 0;
`,b=a.Ay.span`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  flex: 1;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,y=a.Ay.div`
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}};
  margin-${e=>"ar"===e.activeLanguage?"right":"left"}: auto;
  transition: transform 0.3s ease;
  flex-shrink: 0;
`,w=a.Ay.div`
  width: 100%;
  padding: 8px 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"rgba(0, 0, 0, 0.02)"}};
`,k=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0;
`,$=a.Ay.button`
  width: 100%;
  padding: 12px 24px;
  padding-left: ${e=>"ar"===e.activeLanguage?"24px":"48px"};
  padding-right: ${e=>"ar"===e.activeLanguage?"48px":"24px"};
  border: none;
  background: ${e=>{var t,i;return e.active?((null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(i=e.theme)||void 0===i?void 0:i.maincolor)||"#007bff")+"20":"transparent"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  font-size: 15px;
  font-weight: 400;
  cursor: pointer;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  border-bottom: none;
  display: flex;
  align-items: center;
  gap: 12px;
  
  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
    color: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(i=e.theme)||void 0===i?void 0:i.maincolor)||"#007bff"}};
  }
`,j=a.Ay.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  flex-shrink: 0;
  border-radius: 4px;
`,C=a.Ay.span`
  flex: 1;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,L=a.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0px 24px;
  margin-bottom: 5px;
  animation: slideInFromLeft 0.3s ease-out;
  
  @keyframes slideInFromLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`,A=a.Ay.img`
  height: 60px;
  max-height: 60px;
  width: auto;
  max-width: min(200px, 50vw);
  object-fit: contain;
`,z=a.Ay.button`
  position: absolute;
  top: 20px;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  background: transparent;
  border: none;
  font-size: 24px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  z-index: 10;
  
  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    transform: rotate(90deg);
  }
`,F=(a.Ay.div`
  width: 100%;
  height: 1px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.borderColor)||"rgba(0, 0, 0, 0.1)"}};
  margin: 4px 0;
`,a.Ay.div`
  width: 100%;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  margin-top: 10px;
`),O=a.Ay.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,S=a.Ay.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.boxColor)||"#f8f9fa"}};
  color: ${e=>{var t,i,n,a,r,o;return null!==(t=e.platform)&&void 0!==t&&t.toLowerCase().includes("facebook")?"#1877F2":null!==(i=e.platform)&&void 0!==i&&i.toLowerCase().includes("instagram")?"#E4405F":null!==(n=e.platform)&&void 0!==n&&n.toLowerCase().includes("twitter")?"#1DA1F2":null!==(a=e.platform)&&void 0!==a&&a.toLowerCase().includes("whatsapp")?"#25D366":null!==(r=e.platform)&&void 0!==r&&r.toLowerCase().includes("tiktok")?"#000000":(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#007bff"}};
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px) scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`,N=a.Ay.div`
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`,P=a.Ay.div`
  width: 100%;
  padding: 20px 24px;
  text-align: center;
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}};
  margin-top: auto;
  margin-bottom: 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  line-height: 1.6;
  
  @media (min-width: 768px) {
    font-size: 13px;
  }
`,_=a.Ay.div`
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,T=a.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: transparent;
  color: ${e=>{var t,i;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(i=e.theme)||void 0===i?void 0:i.textColor)||"#1e293b"}};
  transition: color 0.2s ease, transform 0.15s ease;

  &:hover {
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#0f172a"}};
    opacity: 0.8;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#3b82f6"}}55;
  }

  svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }
`,E=a.Ay.div`
  position: absolute;
  top: calc(100% + 8px);
  ${e=>e.$rtl?"left: 0;":"right: 0;"}
  min-width: 168px;
  padding: 6px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 12px 40px -12px rgba(15, 23, 42, 0.25);
  z-index: 10060;
`,B=a.Ay.button`
  display: block;
  width: 100%;
  text-align: ${e=>e.$rtl?"right":"left"};
  padding: 10px 14px;
  margin: 0;
  border: none;
  border-radius: 8px;
  background: ${e=>{var t;return e.$active?`${(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#3b82f6"}22`:"transparent"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#0f172a"}};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: ${e=>{var t;return`${(null===(t=e.theme)||void 0===t?void 0:t.font)||"system-ui"}, "Noto Kufi Arabic"`}};

  &:hover {
    background: rgba(15, 23, 42, 0.06);
  }
`;var D=i(82204),I=i(38924),R=i(6602),M=i(23373),U=i(90414),Y=i(37816),q=i(19366),H=i(61306),X=i(50474),Q=i(42496),V=i(81565),K=i(15678);const W=I.phF;function G(e){let{onProductsClick:t,onSocialMediaClick:i,onBranchesClick:a,onFeedbackClick:G,onOrderClick:J,onHomeClick:Z,onCategoryClick:ee,onContactClick:te,onContactFormClick:ie,onAboutClick:ne,categories:ae,activeCategory:re,setshowSidebar:oe,showSidebar:le,restaurant:de,popupHandler:se,isProductDetailsOpen:ce=!1}=e;const{restaurantName:ue}=(0,M.g)(),pe=window.location.hostname.split(".")[0],ge="menugic"!==pe&&"localhost"!==pe&&"www"!==pe&&"api"!==pe&&"staging-api"!==pe?pe:ue,xe=(0,U.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[ge]})),he=de||xe,ve=(()=>{try{const e=(null===he||void 0===he?void 0:he.features)||"{}";return"string"===typeof e?JSON.parse(e):e}catch{return{}}})(),me=G&&!0===ve.feedback,fe=ne&&!0===ve.about_us,be=ie&&!0===ve.contact_info,ye=!0===ve.user_registration,we=!!a,ke=(0,U.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[ge])||void 0===i?void 0:i.activeLanguage)||"en"})),$e=(0,U.wA)(),[je,Ce]=(0,n.useState)(!1),[Le,Ae]=(0,n.useState)(!1),[ze,Fe]=(0,n.useState)(!1),Oe=(0,n.useRef)(null),Se=(0,n.useRef)(null),Ne=e=>{$e((0,Y.y)({name:ge,activeLanguage:e}))};(0,n.useEffect)((()=>{if(!ze)return;const e=e=>{Se.current&&!Se.current.contains(e.target)&&Fe(!1)};return document.addEventListener("mousedown",e),document.addEventListener("touchstart",e),()=>{document.removeEventListener("mousedown",e),document.removeEventListener("touchstart",e)}}),[ze]);const Pe=()=>{Ce(!1)},_e=e=>{e&&e(),Pe()};null===he||void 0===he||he.branches;let Te={},Ee=!1;if(null!==he&&void 0!==he&&he.social_media)try{Te="string"===typeof he.social_media?JSON.parse(he.social_media):he.social_media,Ee=Object.keys(Te).length>0}catch(Be){Te={}}return!Ee&&null!==he&&void 0!==he&&he.socialMedia&&Array.isArray(he.socialMedia)&&(he.socialMedia.forEach((e=>{if(e.platform&&e.link){const t=e.platform.toLowerCase();Te[t]=e.link.startsWith("http")?e.link:`https://${e.link}`}})),Ee=Object.keys(Te).length>0),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(r,{activeLanguage:ke,$isProductDetailsOpen:ce,children:(0,K.jsxs)(o,{dir:"ar"===ke?"rtl":"ltr",children:[(0,K.jsx)(d,{onClick:()=>{Z&&Z()},style:{cursor:Z?"pointer":"default"},children:(null===he||void 0===he?void 0:he.logoURL)&&(0,K.jsx)(s,{src:`https://storage.googleapis.com/menugic-images/${he.logoURL}`,alt:(null===he||void 0===he?void 0:he.name)||"Restaurant Logo"})}),(0,K.jsxs)(c,{activeLanguage:ke,children:[Z&&(0,K.jsx)(u,{onClick:()=>_e(Z),activeLanguage:ke,children:(0,K.jsx)(p,{activeLanguage:ke,children:"en"===ke?"Homepage":"\u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"})}),(0,K.jsx)(u,{onClick:()=>_e(t),activeLanguage:ke,children:(0,K.jsx)(p,{activeLanguage:ke,children:"en"===ke?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"})}),me&&(0,K.jsx)(u,{onClick:()=>_e(G),activeLanguage:ke,children:(0,K.jsx)(p,{activeLanguage:ke,children:"en"===ke?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"})}),fe&&(0,K.jsx)(u,{onClick:()=>_e(ne),activeLanguage:ke,children:(0,K.jsx)(p,{activeLanguage:ke,children:"en"===ke?"About us":"\u0645\u0646 \u0646\u062d\u0646"})}),we&&(0,K.jsx)(u,{onClick:()=>_e(a),activeLanguage:ke,children:(0,K.jsx)(p,{activeLanguage:ke,children:"en"===ke?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"})}),be&&(0,K.jsx)(u,{onClick:()=>_e(ie),activeLanguage:ke,children:(0,K.jsx)(p,{activeLanguage:ke,children:"en"===ke?"Questions & Suggestions":"\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a"})})]}),(0,K.jsx)(g,{onClick:()=>{se&&se(null),Ce(!je)},activeLanguage:ke,$lang:ke,children:je?(0,K.jsx)(R.QCr,{}):(0,K.jsx)(D.IMk,{})}),(0,K.jsxs)(l,{children:[ye&&(0,K.jsx)(H.A,{ref:Oe,restaurant:he,restaurantName:ge,activeLanguage:ke,popupHandler:se}),"en&ar"===(null===he||void 0===he?void 0:he.languages)&&(0,K.jsxs)(_,{ref:Se,children:[(0,K.jsx)(T,{type:"button","aria-label":"en"===ke?"Language":"\u0627\u0644\u0644\u063a\u0629","aria-expanded":ze,onClick:()=>Fe((e=>!e)),children:(0,K.jsx)(I.S6y,{"aria-hidden":!0})}),ze&&(0,K.jsxs)(E,{$rtl:"ar"===ke,dir:"ar"===ke?"rtl":"ltr",children:[(0,K.jsx)(B,{type:"button",$active:"en"===ke,$rtl:"ar"===ke,onClick:()=>{Ne("en"),Fe(!1)},children:"English"}),(0,K.jsx)(B,{type:"button",$active:"ar"===ke,$rtl:"ar"===ke,onClick:()=>{Ne("ar"),Fe(!1)},children:"\u0627\u0644\u0639\u0631\u0628\u064a\u0629"})]})]})]})]})}),je&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(x,{onClick:Pe}),(0,K.jsxs)(h,{activeLanguage:ke,isOpen:je,children:[(0,K.jsx)(z,{onClick:Pe,activeLanguage:ke,children:(0,K.jsx)(R.QCr,{})}),(null===he||void 0===he?void 0:he.logoURL)&&(0,K.jsx)(L,{onClick:()=>{Z&&(Z(),Pe())},style:{cursor:Z?"pointer":"default"},children:(0,K.jsx)(A,{src:`https://storage.googleapis.com/menugic-images/${he.logoURL}`,alt:(null===he||void 0===he?void 0:he.name)||"Restaurant Logo"})}),Z&&(0,K.jsx)(K.Fragment,{children:(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>_e(Z),children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.rQ8,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Homepage":"\u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"})]})})}),(0,K.jsx)(K.Fragment,{children:(0,K.jsxs)(v,{children:[(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>Ae(!Le),children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.svy,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"}),(0,K.jsx)(y,{activeLanguage:ke,children:Le?(0,K.jsx)(R.Ucs,{}):(0,K.jsx)(R.Vr3,{})})]}),Le&&(0,K.jsx)(w,{activeLanguage:ke,children:(0,K.jsx)(k,{children:null===ae||void 0===ae?void 0:ae.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,K.jsxs)($,{activeLanguage:ke,onClick:()=>{return t=e.id,ee&&ee(t),void Pe();var t},active:re===e.id,activeLanguage:ke,children:["horizantal-withoutIcon"!==(null===he||void 0===he?void 0:he.category_type)&&e.image_url&&(0,K.jsx)(j,{src:(0,X.V)(e.image_url),alt:"en"===ke?e.en_category:e.ar_category}),(0,K.jsxs)(C,{activeLanguage:ke,children:["en"===ke?e.en_category:e.ar_category,(0,Q.$1)(e)&&(0,K.jsx)(V.MV,{lang:ke,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})]},t)))})})]})}),me&&(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>{G&&G(),Pe()},children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.g5D,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"})]})}),ye&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>{var e,t;se&&se(null),null===(e=Oe.current)||void 0===e||null===(t=e.openOrders)||void 0===t||t.call(e),Pe()},children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.kkc,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Orders":"\u0627\u0644\u0637\u0644\u0628\u0627\u062a"})]})}),(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>{var e,t;se&&se(null),null===(e=Oe.current)||void 0===e||null===(t=e.openWishlist)||void 0===t||t.call(e),Pe()},children:[(0,K.jsx)(f,{children:(0,K.jsx)(W,{style:{fill:"none",stroke:"currentColor"}})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Wishlist":"\u0627\u0644\u0645\u0641\u0636\u0644\u0629"})]})})]}),fe&&(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>{ne&&ne(),Pe()},children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.__w,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"About us":"\u0645\u0646 \u0646\u062d\u0646"})]})}),we&&(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>{a&&a(),Pe()},children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.toK,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"})]})}),be&&(0,K.jsx)(v,{children:(0,K.jsxs)(m,{activeLanguage:ke,onClick:()=>{ie&&ie(),Pe()},children:[(0,K.jsx)(f,{children:(0,K.jsx)(R.gZZ,{})}),(0,K.jsx)(b,{activeLanguage:ke,children:"en"===ke?"Questions & Suggestions":"\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a"})]})}),Ee&&(0,K.jsx)(F,{activeLanguage:ke,children:(0,K.jsx)(O,{children:Object.entries(Te).map((e=>{let[t,i]=e;if(!i)return null;return(0,K.jsx)(S,{href:i.startsWith("http")?i:`https://${i}`,target:"_blank",rel:"noopener noreferrer",platform:t,children:(0,K.jsx)(N,{platform:t,children:(e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,K.jsx)(R.iYk,{}):t.includes("instagram")?(0,K.jsx)(R.ao$,{}):t.includes("tiktok")?(0,K.jsx)(R.kkU,{}):t.includes("twitter")?(0,K.jsx)(R.feZ,{}):t.includes("linkedin")?(0,K.jsx)(R.QEs,{}):t.includes("youtube")?(0,K.jsx)(R.Vk6,{}):t.includes("whatsapp")?(0,K.jsx)(q.EcP,{}):(0,K.jsx)(R.f35,{})})(t)})},t)}))})}),(0,K.jsx)(P,{activeLanguage:ke,children:"ar"===ke?`\xa9 ${(new Date).getFullYear()} \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629 - \u0635\u064f\u0645\u0651\u0645 \u0628\u0648\u0627\u0633\u0637\u0629 MENUGIC`:`MENUGIC \xa9 Copyright ${(new Date).getFullYear()} - All rights reserved. Created by "MENUGIC".`})]})]})]})}},717:(e,t,i)=>{i.d(t,{A:()=>a});var n=i(88094);function a(){const[e,t]=(0,n.useState)(0),i=(0,n.useRef)(null),a=(0,n.useRef)(0);return(0,n.useEffect)((()=>{const e=window.visualViewport;if(!e)return;const n=()=>{const n=Math.round(window.innerHeight-e.height-e.offsetTop),r=Math.max(0,n);Math.abs(r-a.current)>5&&(a.current=r,i.current&&clearTimeout(i.current),i.current=setTimeout((()=>{t(r)}),100))};return n(),e.addEventListener("resize",n),()=>{e.removeEventListener("resize",n),i.current&&clearTimeout(i.current)}}),[]),e}}}]);
/*! For license information please see 2705.e7087dd0.chunk.js.LICENSE.txt */
(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[2705],{92733:(e,t,o)=>{"use strict";o.d(t,{A:()=>c});o(82483);var i=o(76279),n=o(41190);const r=n.Ay.section`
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
`;var d=o(56723);function c(e){let{images:t,activeLanguage:o="en",variant:n="theme1"}=e;return null!==t&&void 0!==t&&t.length?(0,d.jsxs)(r,{$variant:n,"data-theme12-slider":!0,children:[(0,d.jsx)(a,{"aria-hidden":!0}),(0,d.jsx)(l,{children:(0,d.jsx)(s,{children:(0,d.jsx)(i.A,{images:t,activeLanguage:o})})})]}):null}},81084:(e,t,o)=>{"use strict";o.r(t),o.d(t,{default:()=>_s});var i=o(82483),n=o(83279),r=o(41190);const a=r.Ay.div`
  min-height: 100vh;
  width: 100%;
  position: relative;
  background-color: ${e=>e.theme.backgroundColor};
  font-family: ${e=>`${e.theme.font}, "Noto Kufi Arabic" !important`};
`,l=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  /* Bottom padding so content is never hidden behind the fixed tab bar */
  padding-bottom: calc(72px + env(safe-area-inset-bottom, 0px));
`,s=r.Ay.div`
  position: fixed;
  z-index: 4;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
  -webkit-backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
  transition: all 1s ease-in-out;
  pointer-events: none;
`;r.Ay.div`
  display: none;
`,r.Ay.div`
  display: none;
`,r.Ay.div`
  display: none;
`,r.Ay.div``,r.Ay.div``,r.Ay.div`
  position: fixed;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
`;var d=o(27320),c=o(22829);const p=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: ${e=>e.theme.backgroundColor};
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.06);
`,u=(r.Ay.div`
  width: 90%;
  display: flex;
  align-items: ${e=>"en"===e.activeLanuguage?"flex-start":"flex-end"};
  flex-direction: column;
  margin-top: 20px;
  margin-bottom: 20px;
  font-weight: 600;
  color: ${e=>e.theme.textColor};
`,r.Ay.div`
  font-size: 22px;
`,r.Ay.div`
  width: 92%;
  display: flex;
  align-items: center;
  margin: 10px auto 14px;
  gap: 10px;
  direction: ltr;
`),h=r.Ay.div`
  flex: 1;
  display: flex;
  align-items: center;
  color: ${e=>e.theme.searchTextColor};
  height: 46px;
  border-radius: 999px;
  overflow: hidden;
  position: relative;
  background-color: ${e=>e.theme.searchbackground};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.07);
  border: 1px solid ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.07)"};
  padding: 0 14px;
`,x=r.Ay.input`
  flex: 1;
  height: 100%;
  background: transparent;
  border: 0;
  outline: none;
  padding-left: ${e=>"en"===e.activeLanguage?"10px":"0px"};
  padding-right: ${e=>"en"===e.activeLanguage?"0px":"10px"};
  color: ${e=>e.theme.searchTextColor};
  font-size: 14px;

  &::placeholder {
    color: ${e=>e.theme.searchTextColor};
    opacity: 0.45;
  }
`,g=(0,r.Ay)(d.Xj1)`
  font-size: 18px;
  color: ${e=>e.theme.searchTextColor};
  opacity: 0.55;
  flex-shrink: 0;
`,m=(r.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-top: 10px;
  margin-left: 10px;
  font-weight: 600;
  color: ${e=>e.theme.searchTextColor};
  height: 40px;
  font-size: 13px;
`,r.Ay.div``,r.Ay.div`
  height: 46px;
  min-width: 46px;
  font-size: 13px;
  padding: 0 16px;
  border-radius: 999px;
  font-weight: 600;
  gap: 6px;
  flex-direction: row;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.theme.searchbackground};
  color: ${e=>e.theme.searchTextColor};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.07);
  border: 1px solid ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.07)"};
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.15s;
  -webkit-tap-highlight-color: transparent;

  &:active {
    opacity: 0.7;
  }
`),f=(0,r.Ay)(c.LZ_)`
  color: ${e=>e.theme.searchTextColor};
  font-size: 15px;
  flex-shrink: 0;
`;var v=o(91965),y=o(93376),b=o(35979),w=o(27470),j=o(1901);const C=r.i7`
  0%   { transform: scale(1); }
  50%  { transform: scale(1.08); }
  100% { transform: scale(1); }
`,$=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 14px;
  position: relative;
`,A=r.Ay.div`
  overflow: hidden;
  width: 92%;
  display: flex;
  align-items: center;
  position: relative;
  justify-content: center;
  flex-direction: column;
  height: 108px;

  &::-webkit-scrollbar { display: none; }
  scrollbar-width: none;
  -ms-overflow-style: none;
`,k=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;
  overflow-x: auto;
  gap: 8px;
  padding: 4px 0;

  &::-webkit-scrollbar { display: none; }
  scrollbar-width: none;
`,z=r.Ay.div`
  min-width: calc(25% - 6px);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition: all 0.2s ease-in-out;
  line-height: ${e=>"ar"===e.activeLanuguage?"1.5":"1.3"};
  font-size: 12px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:active {
    transform: scale(0.94);
  }
`,S=r.Ay.div`
  width: 90%;
  height: 90%;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  background-color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: ${e=>e.categoryId==e.activeCategory?"0 4px 16px rgba(0,0,0,0.18)":"0 1px 6px rgba(0,0,0,0.07)"};
  border: 1.5px solid ${e=>e.categoryId==e.activeCategory?e.theme.categoryActive||"transparent":e.theme.categoryUnActive||"rgba(0,0,0,0.06)"};
  transition: all 0.22s ease-in-out;
  padding: 6px 4px;
  animation: ${e=>e.categoryId==e.activeCategory?C:"none"} 0.3s ease;
`,L=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
`,T=r.Ay.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveIcon||"rgba(255,255,255,0.25)":e.theme.categoryUnactiveIcon||"rgba(0,0,0,0.06)"};
  transition: all 0.22s ease-in-out;
  overflow: hidden;
`,_=r.Ay.img`
  width: 22px;
  height: 22px;
  object-fit: contain;
`,I=r.Ay.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 0 4px;
`,E=r.Ay.span`
  width: 95%;
  text-align: center;
  white-space: normal;
  word-wrap: break-word;
  font-size: 11px;
  font-weight: ${e=>e.categoryId==e.activeCategory?"700":"500"};
  color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveText||e.theme.categoryactivetext||"#ffffff":e.theme.categoryUnactiveText||e.theme.categoryunactivetext||e.theme.textColor||"#333"};
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  transition: color 0.2s;
  line-height: 1.3;
`,P=(0,r.Ay)(j.NaI)`
  position: absolute;
  font-size: 22px;
  right: 0px;
  color: ${e=>e.theme.textColor};
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.15s;

  &:hover { opacity: 1; }

  @media (min-width: 1024px) {
    right: 20px;
  }
`,N=(0,r.Ay)(j.NaI)`
  position: absolute;
  font-size: 22px;
  left: 0px;
  color: ${e=>e.theme.textColor};
  rotate: 180deg;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.15s;

  &:hover { opacity: 1; }

  @media (min-width: 1024px) {
    left: 20px;
  }
`;var F=o(22139),R=o(58821),D=o(56723);function U(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,y.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d]})),u=(0,i.useRef)([]);return(0,i.useEffect)((()=>{u.current=u.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{u.current[r]&&u.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,D.jsxs)($,{children:[(null===t||void 0===t?void 0:t.length)>4&&r>=1&&(0,D.jsx)(N,{onClick:()=>{r>0&&a(r-1)}}),(0,D.jsx)(A,{children:(0,D.jsx)(k,{carouselPosition:r,children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,D.jsx)(z,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,F.c)(e),n(e),a(t)})(e.id,t),ref:e=>u.current[t]=e,children:(0,D.jsxs)(S,{activeCategory:o,categoryId:e.id,children:[(0,D.jsx)(L,{children:(0,D.jsx)(T,{activeCategory:o,categoryId:e.id,children:(0,D.jsx)(_,{src:e.image_url?(0,R.V)(e.image_url):e.isAllItems&&null!==p&&void 0!==p&&p.logoURL?`https://storage.googleapis.com/menugic-images/${p.logoURL}`:e.isAllItems&&null!==p&&void 0!==p&&p.cover_url?`https://storage.googleapis.com/menugic-images/${p.cover_url}`:""})})}),(0,D.jsx)(I,{children:(0,D.jsxs)(E,{activeCategory:o,categoryId:e.id,children:["en"==c?e.en_category:e.ar_category,(0,b.$1)(e)&&(0,D.jsx)(w.MV,{lang:c,style:{marginInlineStart:6,fontSize:9,padding:"1px 6px"}})]})})]})})))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,D.jsx)(P,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}const B=r.i7`
  from { opacity: 0.5; transform: scaleX(0.92); }
  to   { opacity: 1; transform: scaleX(1); }
`,O=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 14px;
  position: relative;
`,M=r.Ay.div`
  overflow-x: auto;
  width: 92%;
  display: flex;
  align-items: center;
  position: relative;
  height: 48px;
  padding: 2px 0;

  &::-webkit-scrollbar { display: none; }
  scrollbar-width: none;
  -ms-overflow-style: none;
`,q=r.Ay.div`
  display: flex;
  flex-direction: row;
  height: 100%;
  width: max-content;
  gap: 8px;
  align-items: center;
`,W=r.Ay.div`
  display: inline-flex;
  box-sizing: border-box;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition: all 0.2s ease-in-out;
  line-height: ${e=>"ar"===e.activeLanuguage?"1.5":"1.3"};
  font-size: 13px;
  white-space: nowrap;
  flex-shrink: 0;
  height: 44px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:active {
    transform: scale(0.93);
  }
`,H=r.Ay.div`
  height: 100%;
  border-radius: 999px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: ${e=>e.categoryId==e.activeCategory?"0 3px 14px rgba(0,0,0,0.18)":"0 1px 5px rgba(0,0,0,0.06)"};
  border: 1.5px solid ${e=>e.categoryId==e.activeCategory?e.theme.categoryActive||"transparent":e.theme.categoryUnActive||"rgba(0,0,0,0.07)"};
  transition: all 0.22s ease-in-out;
  animation: ${e=>e.categoryId==e.activeCategory?B:"none"} 0.25s ease;
`,V=(r.Ay.div`
  display: none;
`,r.Ay.div`
  display: none;
`,r.Ay.img`
  display: none;
`,r.Ay.div`
  display: flex;
  justify-content: center;
  align-items: center;
`),Y=r.Ay.span`
  text-align: center;
  white-space: nowrap;
  font-size: 13px;
  font-weight: ${e=>e.categoryId==e.activeCategory?"700":"500"};
  color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveText||e.theme.categoryactivetext||"#ffffff":e.theme.categoryUnactiveText||e.theme.categoryunactivetext||e.theme.textColor||"#333"};
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  transition: color 0.2s, font-weight 0.2s;
  letter-spacing: 0.2px;
`,X=(0,r.Ay)(j.NaI)`
  position: absolute;
  font-size: 22px;
  right: 0px;
  color: ${e=>e.theme.textColor};
  opacity: 0.6;
  cursor: pointer;
  transition: opacity 0.15s;

  &:hover { opacity: 1; }
`;function J(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,y.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,i.useRef)([]);return(0,i.useEffect)((()=>{p.current=p.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{p.current[r]&&p.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,D.jsxs)(O,{children:[(0,D.jsx)(M,{children:(0,D.jsx)(q,{children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,D.jsx)(W,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,F.c)(e),n(e),a(t)})(e.id,t),index:t,ref:e=>p.current[t]=e,children:(0,D.jsx)(H,{activeCategory:o,categoryId:e.id,children:(0,D.jsx)(V,{children:(0,D.jsxs)(Y,{activeCategory:o,categoryId:e.id,children:["en"===c?e.en_category:e.ar_category,(0,b.$1)(e)&&(0,D.jsx)(w.MV,{lang:c,style:{marginInlineStart:6,fontSize:9,padding:"1px 6px"}})]})})})},e.id)))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,D.jsx)(X,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}function K(e){let{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}=e;const{restaurantName:a}=(0,y.g)(),l=window.location.hostname.split(".")[0],s="menugic"!==l&&"localhost"!==l&&"www"!==l&&"api"!==l&&"staging-api"!==l?l:a,d=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[s]}));return(0,D.jsxs)(D.Fragment,{children:["vertical-category"==d.category_type&&(0,D.jsx)(U,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}),"horizantal-withoutIcon"==d.category_type&&(0,D.jsx)(J,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r})]})}var Q=o(11671);const Z=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 14px 0 18px;
  background: linear-gradient(
    160deg,
    ${e=>e.theme.backgroundColor||"#fff"} 0%,
    ${e=>e.theme.BoxColor||"#f9f9f9"} 100%
  );
  position: relative;
  overflow: hidden;
  direction: ${e=>e.isRtl?"rtl":"ltr"};

  /* Decorative soft radial glow — oven/pizza warmth from admin mainColor */
  &::before {
    content: "";
    position: absolute;
    top: -50px;
    right: ${e=>e.isRtl?"auto":"-50px"};
    left: ${e=>e.isRtl?"-50px":"auto"};
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: ${e=>e.theme.mainColor||"#e53e3e"};
    opacity: 0.07;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -30px;
    left: ${e=>e.isRtl?"auto":"-30px"};
    right: ${e=>e.isRtl?"-30px":"auto"};
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: ${e=>e.theme.mainColor||"#e53e3e"};
    opacity: 0.05;
    pointer-events: none;
  }
`,G=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 92%;
  flex-direction: ${e=>e.isRtl?"row-reverse":"row"};
`,ee=r.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 50%;
  outline: none;
  flex-shrink: 0;
  transition: background 0.18s;
  -webkit-tap-highlight-color: transparent;

  &:active {
    background: ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.06)"};
    transform: scale(0.92);
  }
`,te=(0,r.Ay)(Q.IMk)`
  color: ${e=>e.theme.mainColor};
  font-size: 26px;
`,oe=r.Ay.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  background: ${e=>e.theme.BoxColor||"#ffffff"};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.12),
    0 0 0 3px ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.06)"};
  flex-shrink: 0;
  position: relative;
`,ie=r.Ay.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,ne=r.Ay.span`
  font-size: 24px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||"#e53e3e"};
  letter-spacing: -0.5px;
  user-select: none;
`,re=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 12px;
  gap: 4px;
  width: 92%;
`,ae=r.Ay.h1`
  font-size: 20px;
  font-weight: 800;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0;
  text-align: center;
  letter-spacing: -0.4px;
  line-height: 1.2;
`,le=r.Ay.p`
  font-size: 12px;
  color: ${e=>e.theme.textColor||"#666"};
  opacity: 0.55;
  margin: 0;
  text-align: center;
  letter-spacing: 0.2px;
`,se=r.Ay.div`
  display: flex;
  flex-direction: row;
  background: ${e=>e.theme.languagebackground||e.theme.mainColor||"#e53e3e"};
  border-radius: 999px;
  padding: 3px;
  gap: 0;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
`,de=r.Ay.button`
  border: none;
  background: ${e=>e.active?"rgba(255, 255, 255, 0.28)":"transparent"};
  color: ${e=>e.theme.languageTextColor||"#fff"};
  font-size: 11px;
  font-weight: ${e=>e.active?"700":"400"};
  padding: 5px 11px;
  border-radius: 999px;
  cursor: pointer;
  outline: none;
  transition: all 0.18s;
  line-height: 1;
  letter-spacing: 0.4px;
  -webkit-tap-highlight-color: transparent;

  &:active {
    opacity: 0.7;
  }
`;r.Ay.img`
  max-width: 250px;
  max-height: 120px;
`,r.Ay.div`
  display: flex;
  align-items: center;
  height: 10vh;
  justify-content: space-between;
  width: 90%;
`,r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`,r.Ay.div``,r.Ay.div``;var ce=o(17123);function pe(e){let{setshowSidebar:t,showSidebar:o}=e;const{restaurantName:i}=(0,y.g)(),n=window.location.hostname.split(".")[0],r="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,a=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[r]})),l=(0,v.wA)(),s=e=>{l((0,ce.y)({name:r,activeLanguage:e}))},d="ar"===(null===a||void 0===a?void 0:a.activeLanguage),c=null!==a&&void 0!==a&&a.logoURL?`https://storage.googleapis.com/menugic-images/${a.logoURL}`:null,p=d?(null===a||void 0===a?void 0:a.ar_name)||(null===a||void 0===a?void 0:a.en_name)||"":(null===a||void 0===a?void 0:a.en_name)||"",u=d?(null===a||void 0===a?void 0:a.ar_branch_name)||(null===a||void 0===a?void 0:a.branch_name)||"":(null===a||void 0===a?void 0:a.branch_name)||"",h=p?p.split(" ").slice(0,2).map((e=>e[0])).join("").toUpperCase():"\ud83c\udf55";return(0,D.jsxs)(Z,{isRtl:d,children:[(0,D.jsxs)(G,{isRtl:d,children:[(0,D.jsx)(ee,{onClick:()=>t(!o),"aria-label":d?"\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062c\u0627\u0646\u0628\u064a\u0629":"Open menu",children:(0,D.jsx)(te,{})}),(0,D.jsx)(oe,{children:c?(0,D.jsx)(ie,{src:c,alt:p}):(0,D.jsx)(ne,{children:h})}),"en&ar"===(null===a||void 0===a?void 0:a.languages)?(0,D.jsxs)(se,{children:[(0,D.jsx)(de,{active:"en"===(null===a||void 0===a?void 0:a.activeLanguage),onClick:()=>s("en"),children:"EN"}),(0,D.jsx)(de,{active:"ar"===(null===a||void 0===a?void 0:a.activeLanguage),onClick:()=>s("ar"),children:"AR"})]}):(0,D.jsx)("div",{style:{width:56}})]}),p&&(0,D.jsxs)(re,{children:[(0,D.jsx)(ae,{children:p}),u?(0,D.jsx)(le,{children:u}):null]})]})}var ue=o(92733);function he(e){let{activeCategory:t,setactiveCategory:o,categories:i,setSearchText:n,searchText:r,setshowSidebar:a,showSidebar:l,carouselPosition:s,setcarouselPosition:d,popupHandler:c,showMenuSlider:b,sliderImages:w}=e;const{restaurantName:j}=(0,y.g)(),C=window.location.hostname.split(".")[0],$="menugic"!==C&&"localhost"!==C&&"www"!==C&&"api"!==C&&"staging-api"!==C?C:j,A=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[$].activeLanguage}));return(0,D.jsxs)(p,{children:[(0,D.jsx)(pe,{setshowSidebar:a,showSidebar:l}),b&&(0,D.jsx)(ue.A,{images:w,activeLanguage:A||"en",variant:"theme2"}),(0,D.jsx)(K,{categories:i,activeCategory:t,setactiveCategory:o,carouselPosition:s,setcarouselPosition:d}),(0,D.jsxs)(u,{children:[(0,D.jsxs)(h,{children:[(0,D.jsx)(g,{activeLanguage:A}),(0,D.jsx)(x,{id:"theme6-search-input",type:"text",activeLanguage:A,dir:"en"==A?"ltr":"rtl",placeholder:"en"==A?"Search Category":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{n(e.target.value)},value:r})]}),(0,D.jsxs)(m,{onClick:()=>{window.history.pushState({},""),c("share")},children:["en"==A&&(0,D.jsx)(f,{}),"en"==A?"Share":"\u0646\u0634\u0631","en"!==A&&(0,D.jsx)(f,{})]})]})]})}var xe=o(99891),ge=o(11222);const me=r.i7`
  0%   { opacity: 0.3; transform: scale(0.9); }
  50%  { opacity: 1;   transform: scale(1.1); }
  100% { opacity: 0.3; transform: scale(0.9); }
`,fe=r.i7`
  0%   { opacity: 0.7; transform: scale(0.98); }
  50%  { opacity: 1;   transform: scale(1.05); }
  100% { opacity: 0.7; transform: scale(0.98); }
`,ve=r.Ay.div`
  width: 100%;
  margin-top: 18px;
  padding-bottom: 12px;
  display: flex;
  justify-content: center;
`,ye=r.Ay.div`
  width: 95%;
  max-width: 700px;
  margin: 0 auto 12px;
  padding: 12px 16px;
  background: ${e=>e.theme.BoxColor||"#fff"};
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 3px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,be=r.Ay.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor};
  letter-spacing: -0.3px;
  line-height: 1.2;
`,we=r.Ay.span`
  font-size: 12px;
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor};
  opacity: 0.45;
  font-weight: 400;
`,je=r.Ay.div`
  flex-wrap: wrap;
  display: flex;
  align-content: flex-start;
  width: 95%;
  min-height: ${e=>e.$noMinHeight?"0":"70vh"};
  opacity: 1;
  transition: all 0.7s ease-in-out;
`,Ce=(r.Ay.div`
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
  font-size: 17px;
  font-weight: 800;
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor};
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  letter-spacing: -0.2px;
  padding: 10px 16px;
  border-radius: 14px;
  background: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||e.theme.categoryUnActive};
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.07);
`,r.Ay.button`
  position: fixed;
  bottom: calc(80px + env(safe-area-inset-bottom, 0px));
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
  z-index: 200;
  animation: ${fe} 1.6s ease-in-out infinite;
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
  animation: ${me} 0.8s ease-in-out infinite;
`,r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`),$e=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
`,Ae=r.Ay.h3`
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
`,ke=(r.Ay.button`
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
`),ze=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`,Se=r.Ay.div`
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
`,Le=r.Ay.button`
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
`,Te=r.Ay.div`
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
`,_e=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`,Ie=r.Ay.div`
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
`,Ee=r.Ay.div`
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
`,Pe=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,Ne=r.Ay.h4`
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
`,Fe=r.Ay.div`
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  gap: 8px;
  flex-direction: ${e=>"ar"===e.activeLanguage?"row-reverse":"row"};
`,Re=r.Ay.span`
  font-size: 14px;
  color: ${e=>e.theme.BoxPriceColor||e.theme.textColor||"#666"};
  text-decoration: line-through;
  opacity: 0.6;
`,De=r.Ay.div`
  position: relative;
  width: 100%;
`,Ue=r.i7`
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`,Be=r.i7`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`,Oe=r.Ay.div`
  width: 50%;
  display: flex;
  align-items: stretch;
  justify-content: center;
  margin-top: 14px;
  animation: ${Be} 0.3s ease both;
  box-sizing: border-box;

  @media (min-width: 768px) {
    width: 33.333%;
  }
  @media (min-width: 1024px) {
    width: 25%;
  }
`,Me=r.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  background-color: ${e=>e.theme.BoxColor};
  border-radius: 22px;
  position: relative;
  box-shadow: 0 3px 14px rgba(0, 0, 0, 0.09);
  border: 1px solid ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.05)"};
  overflow: hidden;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  cursor: pointer;

  &:active {
    transform: scale(0.97);
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.08);
  }
`,qe=r.Ay.div`
  position: relative;
  width: 100%;
  height: 20vh;
  overflow: hidden;
  border-radius: 22px 22px 0 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${e=>e.theme.categoryUnActive||"#f5f5f5"};

  @media (min-width: 768px) {
    height: 24vh;
  }
  @media (min-width: 1024px) {
    height: 28vh;
  }
`,We=r.Ay.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  visibility: ${e=>e.imageLoaded?"visible":"hidden"};
  transition: transform 0.4s ease;

  ${Me}:hover & {
    transform: scale(1.04);
  }
`,He=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  text-align: ${e=>"en"===e.activeLanuguage?"left":"right"};
  align-items: ${e=>"en"===e.activeLanuguage?"flex-start":"flex-end"};
  gap: 4px;
  padding: 10px 12px 12px;
  box-sizing: border-box;
  flex: 1;
`,Ve=r.Ay.span`
  font-size: ${e=>e.fontSize||"14px"};
  font-weight: 700;
  color: ${e=>e.theme.BoxTextColor};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.35;
`,Ye=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`,Xe=r.Ay.span`
  color: ${e=>e.discounted?e.theme.BoxTextColor||"#999":e.theme.BoxPriceColor};
  font-size: 13px;
  font-weight: ${e=>e.discounted?"400":"700"};
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  opacity: ${e=>e.discounted?"0.55":"1"};
`,Je=r.Ay.span`
  color: ${e=>e.theme.BoxPriceColor};
  font-size: 14px;
  font-weight: 800;
`,Ke=r.Ay.div`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 4;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 9px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  border-radius: 999px;
  letter-spacing: 0.4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
`,Qe=r.Ay.div`
  border: 2.5px solid rgba(0, 0, 0, 0.08);
  border-left-color: ${e=>e.theme.mainColor||"#e53e3e"};
  border-radius: 50%;
  width: 22px;
  height: 22px;
  animation: ${Ue} 0.9s linear infinite;
`,Ze=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  inset: 0;
  z-index: 3;
  background-color: ${e=>e.theme.categoryUnActive||"#f0f0f0"};
  border-radius: 22px 22px 0 0;
`,Ge=r.Ay.button`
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
`;var et=o(18907),tt=o(81132),ot=o(70268),it=o(2200);const nt=o(34304),rt=i.forwardRef(((e,t)=>{var o,n,r,a;let{plate:l,setactivePlate:s,activePlate:d,index:p,showPopup:u,setSearchParams:h,searchParams:x,activeCategoryId:g,categories:m,disableDetails:f,wishlistIds:w,onWishlistChange:j}=e;const{restaurantName:C}=(0,y.g)(),$=window.location.hostname.split(".")[0],A="menugic"!==$&&"localhost"!==$&&"www"!==$&&"api"!==$&&"staging-api"!==$?$:C,k=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[A]})),[z,S]=((0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[A].activeLanguage})),(0,i.useState)(!1)),L=(0,it.Q)(null===k||void 0===k?void 0:k.currency),T=(0,ot.wU)(A),_=w&&"function"===typeof w.has&&w.has(l.id),I=m.find((e=>e.id==g)),E=(0,b.Ah)(l,m||(null===k||void 0===k?void 0:k.categories));let P;P=0===parseFloat(I.discount)?parseFloat(l.discount):parseFloat(I.discount);const N=null!==(o=null===(n=l.images)||void 0===n?void 0:n.findIndex((e=>e.id===l.new_cover_id)))&&void 0!==o?o:-1,F=N>=0&&(null===(r=l.images)||void 0===r||null===(a=r[N])||void 0===a?void 0:a.url),U=null!==k&&void 0!==k&&k.logoURL?(0,R.V)(k.logoURL):null,B=F?(0,R.V)(l.images[N].url):U||"";return(0,D.jsx)(Oe,{index:p,activePlate:d,className:"lazy-load",children:(0,D.jsxs)(Me,{children:[!z&&(0,D.jsx)(Ze,{children:(0,D.jsx)(Qe,{})}),(0,D.jsxs)(qe,{onClick:()=>{if(null==d&&z&&!u){f||s(p);const e=new URLSearchParams(x);e.set("productId",null===l||void 0===l?void 0:l.id),g&&e.set("categoryId",g),h(e),window.history.pushState({},"",`?${e.toString()}`),document.body.style.overflow="hidden"}},children:[l.new&&!E&&(0,D.jsx)(Ke,{children:"en"===(null===k||void 0===k?void 0:k.activeLanguage)?"NEW !":"! \u062c\u062f\u064a\u062f"}),E&&(0,D.jsx)(Ke,{children:(0,b.YO)(null===k||void 0===k?void 0:k.activeLanguage)}),(0,D.jsx)(We,{ref:t,onLoad:()=>{S(!0)},src:B,imageLoaded:z}),T&&(0,D.jsx)(Ge,{type:"button",activeLanuguage:null===k||void 0===k?void 0:k.activeLanguage,$filled:_,onClick:e=>{e&&(e.preventDefault(),e.stopPropagation()),T&&null!==l&&void 0!==l&&l.id&&(async()=>{try{_?await ge.A.delete((0,tt.Vr)(l.id),{headers:{Authorization:`Bearer ${T}`}}):await ge.A.post(tt.Vb,{product_id:l.id},{headers:{Authorization:`Bearer ${T}`}}),null===j||void 0===j||j()}catch(e){console.error("Wishlist error:",e)}})()},onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchStart:e=>e.stopPropagation(),children:(0,D.jsx)(c.phF,{size:16})})]}),(0,D.jsxs)(He,{activeLanuguage:null===k||void 0===k?void 0:k.activeLanguage,children:[(0,D.jsx)(Ve,{fontSize:null===k||void 0===k?void 0:k.font_size,children:"en"===(null===k||void 0===k?void 0:k.activeLanguage)?l.en_name:l.ar_name}),!nt.isEmpty(l.en_price)&&(0,D.jsxs)(Ye,{children:[(0,D.jsx)(Xe,{discounted:0!=P,children:(0,et.T)(parseFloat(l.en_price),L)}),(0,D.jsx)(Je,{children:0!=P&&(0,et.T)(parseFloat(l.en_price)*(1-parseFloat(P)/100),L)})]})]})]})})}));var at=o(10448),lt=o(34304),st=o.n(lt);const dt=r.Ay.div`
  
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

`,ct=r.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,pt=(r.i7`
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
`),ut=r.Ay.div`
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
`,ht=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position: relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
`,xt=r.Ay.div`
  height: 100%;
  width: 100%;
  min-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: top;
  flex-shrink: 0;
`,gt=r.Ay.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`,mt=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,ft=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${mt} 1s linear infinite; /* Apply animation */
`,vt=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,yt=r.Ay.img`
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
`,bt=r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,wt=(0,r.Ay)(at.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
`,jt=(0,r.Ay)(at.m6W)`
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
`,Ct=(0,r.Ay)(at.OQo)`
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
`,$t=r.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${bt} 0.4s ease-in-out;
`,At=r.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,kt=r.i7`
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
`,zt=r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${kt} 1s ease-in-out;
`,St=(r.Ay.div`
  width:90%;
  /* height: ${e=>e.CloseAnimation?"45vh":"25vh"}; */
  height: ${e=>e.squareDimension?"45vh":"60vh"};

  border-radius:40px;
  margin-top: 0px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${ct} 0.4s;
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
`),Lt=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Tt=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${St} 0.8s ease-in-out;

`,_t=r.Ay.div`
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
`,It=r.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:${e=>"en"==e.activeLanguage?"left":"right"} ;
  opacity: 1;
  margin-top: 5px;
`,Et=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,Pt=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,Nt=r.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,Ft=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,Rt=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Dt=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Ut=r.Ay.div`
  width: 100%;
  position: fixed;
  bottom: 0;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Dt} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};

  display: ${e=>e.CloseAnimation?"flex":"none"};
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1); /* Slight shadow on the top */
  padding-bottom: 10px;
  margin-top: 30px;
  @media (min-width: 1024px) {
        width: 50%;
    }
`,Bt=r.Ay.button`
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
`,Ot=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Mt=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,qt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Wt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Ht=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,Vt=r.i7`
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
  animation: ${Vt} 0.4s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,Xt=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`,Jt=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,Kt=r.Ay.input`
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

`,Qt=r.Ay.button`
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
`,Zt=r.Ay.div`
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
`,Gt=r.Ay.button`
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
`,eo=r.Ay.img`
  max-width: 95vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var to=o(86001),oo=o(42751);const io=r.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display: flex;
`,no=r.Ay.div`
display: flex;
flex-direction: row;
`,ro=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,ao=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,lo=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,so=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,co=r.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,po=r.Ay.span`
position: absolute;
left: 0;

`,uo=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,ho=(0,r.Ay)(oo.Z0P)`
    animation:1.2s ${uo}  linear infinite ;
    position: absolute;
`;function xo(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,D.jsxs)(io,{CloseAnimation:i,children:[(0,D.jsxs)(no,{children:[(0,D.jsx)(ro,{carouselIndex:t,children:(0,D.jsx)(ao,{})}),o.map((e=>(0,D.jsx)(lo,{children:(0,D.jsx)(so,{})})))]}),!n&&(0,D.jsxs)(co,{children:[(0,D.jsx)(po,{children:"Swipe"}),(0,D.jsx)(ho,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const go=r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,mo=(r.Ay.label`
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
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(st().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),fo=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,vo=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,yo=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(st().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.1)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.1)`)):t}};
  font-size:10px;

`,bo=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,wo=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 8px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);var jo=o(71481),Co=o(41235);function $o(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,D.jsxs)(mo,{index:r,children:[(0,D.jsx)(go,{children:t.label}),t.values.map((e=>(0,D.jsxs)(vo,{children:[s.some((t=>t===e.label))?(0,D.jsx)(bo,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,D.jsx)(Co.RXm,{size:"15px"})}):(0,D.jsx)(yo,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,D.jsx)(jo.OiG,{})}),(0,D.jsx)(fo,{children:e.label})]}))),(c=a,c in l?(0,D.jsx)(wo,{children:"This field is required"}):null)]});var c}const Ao=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 10px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(st().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,ko=r.Ay.div`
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
`,zo=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,So=r.Ay.ul`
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

`,Lo=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,To=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,_o=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Io=r.Ay.div`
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
`,Eo=(r.Ay.label`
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

`);function Po(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;console.log(s),console.log(d);const[c,p]=(0,i.useState)(!1),[u,h]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),x=(0,i.useRef)(null),g=e=>{h(e.label),p(!1),r(o.key,e)},m=e=>{x.current&&!x.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,D.jsxs)(Ao,{ref:x,index:l,children:[(0,D.jsx)(go,{children:o.label}),o.data.values.length>8?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(ko,{onClick:()=>p((e=>!e)),children:[u||a,(0,D.jsx)(zo,{className:c?"up":"",children:"\u25bc"})]}),(0,D.jsx)(So,{isOpen:c,children:o.data.values.map(((e,t)=>(0,D.jsx)(Lo,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,D.jsx)(D.Fragment,{children:(0,D.jsx)(To,{children:o.data.values.map(((e,t)=>(0,D.jsx)(_o,{children:(0,D.jsx)(Io,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,D.jsx)(Eo,{children:"This field is required"}):null)]});var f}const No=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(st().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Fo=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,Ro=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Do=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Uo=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Bo=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Oo(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,D.jsxs)(No,{index:r,children:[(0,D.jsx)(go,{children:t.label}),t.values.map((e=>(0,D.jsxs)(Ro,{children:[(0,D.jsx)(Do,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,D.jsx)(Uo,{selected:s.label==e.label})}),(0,D.jsx)(Fo,{children:e.label})]}))),(c=a,c in l?(0,D.jsx)(Bo,{children:"This field is required"}):null)]});var c}function Mo(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,finalDiscount:l,formErrors:s}=e;(0,i.useEffect)((()=>{c(r)}),[r]);const d=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,D.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return console.log(e.key),(0,D.jsx)($o,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"select":return console.log(e.key),(0,D.jsx)(Po,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"radio":return(0,D.jsx)(Oo,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});default:return null}})(e,t)))})}var qo=o(59162),Wo=o(5633),Ho=o(73556),Vo=(o(20965),o(16104)),Yo=o(88620),Xo=o(57526);o(44014),o(70045),o(5084);const Jo=o(34304);function Ko(e){var t,o,n,r,a,l,s,d,p,u,h,x,g,m,f;let{activePlate:w,setactivePlate:C,menu:$,plates:A,productPositions:k,categories:z,activeCategoryId:S,setSearchParams:L,searchParams:T}=e;const{restaurantName:_}=(0,y.g)(),I=window.location.hostname.split(".")[0],E="menugic"!==I&&"localhost"!==I&&"www"!==I&&"api"!==I&&"staging-api"!==I?I:_,P=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[E]})),N=z.find((e=>e.id==S)),{response:F}=(0,Vo.$)({productId:null===(t=A[w])||void 0===t?void 0:t.id});(0,i.useEffect)((()=>{var e;let t=null;var o,i;Jo.isEmpty(null===(e=A[w])||void 0===e?void 0:e.form_json)||(t=Jo.isEmpty(JSON.parse(null===(o=A[w])||void 0===o?void 0:o.form_json))?null===N||void 0===N?void 0:N.form_json:null===(i=A[w])||void 0===i?void 0:i.form_json);if(Jo.isEmpty(t))B({});else{var n;const e=JSON.parse(t);if(B(e),2===(null===e||void 0===e?void 0:e.version)&&(null===e||void 0===e||null===(n=e.sizes)||void 0===n?void 0:n.length)>0){var r;const t=parseFloat(null===(r=A[w])||void 0===r?void 0:r.en_price)||0,o=e.sizes.find((e=>"absolute"===e.priceMode&&Number(e.priceModifier)===t));M((()=>({...(0,Ho.KE)(),sizeId:o?o.id:e.sizes[0].id})))}}}),[P.activeLanguage]);const[U,B]=(0,i.useState)({}),[O,M]=(0,i.useState)({}),[q,W]=(0,i.useState)({}),H=(0,v.wA)(),[V,Y]=(0,i.useState)(1),[X,J]=(0,i.useState)(!1),K=(0,i.useRef)(null),[Q,Z]=(0,i.useState)(!1),[G,ee]=(0,i.useState)(1),[te,oe]=(0,i.useState)({x:0,y:0}),[ie,ne]=(0,i.useState)(!1),re=(0,i.useRef)(null),ae=(0,i.useRef)(null),le=(0,i.useRef)(0);let se;se=0===parseFloat(N.discount)?parseFloat(A[w].discount):parseFloat(N.discount);const de=(null===(o=A[w])||void 0===o?void 0:o.en_price)||"0",ce=de.includes(".")?parseFloat(de).toFixed(2):parseFloat(de).toFixed(0),[pe,ue]=(0,i.useState)(ce),[he,xe]=(0,i.useState)(""),ge=e=>{ue(e)},[me,fe]=(0,i.useState)(!0),[ve,ye]=(0,i.useState)(0),be=()=>{setTimeout((()=>{C(null),document.body.style.overflow="auto"}),700),fe(!1),T.delete("productId"),L(T)},[we,je]=(0,i.useState)(!1),Ce=()=>{J(!0),ye(ve+1)},$e=()=>{J(!0),ye(ve-1)},Ae=(0,i.useRef)(null),[ke,ze]=(0,i.useState)(null),Se=()=>{ee(1),oe({x:0,y:0}),Z(!0)};(0,i.useEffect)((()=>{const e=()=>{be()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const Le=2===(null===U||void 0===U?void 0:U.version)&&Array.isArray(null===U||void 0===U?void 0:U.sizes);const Te=null!==P&&void 0!==P&&P.logoURL?(0,R.V)(P.logoURL):null;let _e=[...null!==(n=null===(r=A[w])||void 0===r?void 0:r.images)&&void 0!==n?n:[]];0===_e.length&&Te&&(_e=[{id:"fallback-logo",url:P.logoURL,isFallback:!0}]);const Ie=_e.findIndex((e=>{var t;return e.id===(null===(t=A[w])||void 0===t?void 0:t.new_cover_id)}));if(Ie>0){const[e]=_e.splice(Ie,1);_e.unshift(e)}const[Ee,Pe]=(0,i.useState)({}),Ne=e=>{Pe((t=>({...t,[e]:!0})))},Fe="en"===(null===P||void 0===P?void 0:P.activeLanguage)?null===(a=A[w])||void 0===a?void 0:a.en_description:null===(l=A[w])||void 0===l?void 0:l.ar_description,Re=(0,it.Q)(null===P||void 0===P?void 0:P.currency);let De=JSON.parse(P.features);const Ue=Boolean(null===(s=A[w])||void 0===s?void 0:s.out_of_stock)||1===Number(null===(d=A[w])||void 0===d?void 0:d.out_of_stock),Be=(0,b.Ah)(A[w],z||(null===P||void 0===P?void 0:P.categories)),Oe=(null===P||void 0===P?void 0:P.product_details_carousel_style)||"normal";return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(dt,{CloseAnimation:me,children:[(0,D.jsx)(At,{CloseAnimation:me,children:(0,D.jsx)(zt,{children:"en"==P.activeLanguage?null===$||void 0===$?void 0:$.en_category:null===$||void 0===$?void 0:$.ar_category})}),(0,D.jsx)(pt,{squareDimension:null===(p=A[w])||void 0===p?void 0:p.square_dimension,CloseAnimation:me,isNormalCarousel:"normal"===Oe,children:1===_e.length?(0,D.jsx)(ht,{carouselIndex:0,children:(0,D.jsx)(xt,{children:(0,D.jsxs)(gt,{children:[!Ee[0]&&(0,D.jsx)(vt,{children:(0,D.jsx)(ft,{})}),(0,D.jsx)(yt,{src:_e[0].url?(0,R.V)(_e[0].url):Te||"",onLoad:()=>Ne(0),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:me,Loaded:Ee[0],alt:"Image 0"}),(0,D.jsx)(Qt,{onClick:Se,children:(0,D.jsx)(j.gff,{})})]})})}):"normal"===Oe?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(jt,{CloseAnimation:me,onClick:()=>{J(!0),0!==ve&&$e()}}),(0,D.jsx)(Ct,{CloseAnimation:me,onClick:()=>{J(!0),_e.length>ve+1&&Ce()}}),(0,D.jsx)(ht,{carouselIndex:ve,ref:Ae,onTouchStart:e=>{ze(e.touches[0].clientX)},onTouchMove:e=>{if(ke){const t=e.touches[0].clientX-ke;t>5?0!==ve&&$e():t<-5&&_e.length>ve+1&&Ce(),ze(null)}},children:_e.map(((e,t)=>(0,D.jsx)(xt,{children:(0,D.jsxs)(gt,{children:[!Ee[t]&&(0,D.jsx)(vt,{children:(0,D.jsx)(ft,{})}),(0,D.jsx)(yt,{src:Ee[t]||t===ve?e.url?(0,R.V)(e.url):Te||"":"",onLoad:()=>Ne(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:me,Loaded:Ee[t],alt:`Image ${t}`}),ve===t&&(0,D.jsx)(Qt,{onClick:Se,children:(0,D.jsx)(j.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Oe?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(jt,{CloseAnimation:me,onClick:()=>K.current&&K.current.slidePrev()}),(0,D.jsx)(ut,{children:(0,D.jsx)(Yo.RC,{modules:[Xo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{K.current=e},onSlideChange:e=>{ye(e.realIndex),J(!0)},children:_e.map(((e,t)=>(0,D.jsx)(Yo.qr,{children:(0,D.jsxs)(gt,{children:[!Ee[t]&&(0,D.jsx)(vt,{children:(0,D.jsx)(ft,{})}),(0,D.jsx)(yt,{src:Ee[t]||t===ve?e.url?(0,R.V)(e.url):Te||"":"",onLoad:()=>Ne(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:me,Loaded:Ee[t],$cardSlide:!0,alt:`Image ${t}`}),ve===t&&(0,D.jsx)(Qt,{onClick:Se,children:(0,D.jsx)(j.gff,{})})]})},e.id||t)))},null===(u=A[w])||void 0===u?void 0:u.id)}),(0,D.jsx)(Ct,{CloseAnimation:me,onClick:()=>K.current&&K.current.slideNext()})]}):(0,D.jsx)(D.Fragment,{children:(0,D.jsx)(ut,{children:(0,D.jsx)(Yo.RC,{onSwiper:e=>{K.current=e},onSlideChange:e=>{ye(e.realIndex),J(!0)},modules:[Xo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:_e.map(((e,t)=>(0,D.jsx)(Yo.qr,{children:(0,D.jsxs)(gt,{children:[!Ee[t]&&(0,D.jsx)(vt,{children:(0,D.jsx)(ft,{})}),(0,D.jsx)(yt,{src:Ee[t]||t===ve?e.url?(0,R.V)(e.url):Te||"":"",onLoad:()=>Ne(t),onError:e=>{Te&&e.target.src!==Te&&(e.target.src=Te)},CloseAnimation:me,Loaded:Ee[t],$cardSlide:!0,alt:`Image ${t}`}),ve===t&&(0,D.jsx)(Qt,{onClick:Se,children:(0,D.jsx)(j.gff,{})})]})},e.id||t)))},null===(h=A[w])||void 0===h?void 0:h.id)})})}),1!==_e.length&&(0,D.jsx)(xo,{images:_e,carouselIndex:ve,CloseAnimation:me,carouselSwiped:X}),(0,D.jsx)(Lt,{children:(0,D.jsx)(Tt,{children:(0,D.jsxs)(_t,{CloseAnimation:me,activeLanguage:P.activeLanguage,children:[(0,D.jsx)(It,{activeLanguage:P.activeLanguage,children:"en"==P.activeLanguage?null===(x=A[w])||void 0===x?void 0:x.en_name:null===(g=A[w])||void 0===g?void 0:g.ar_name}),!Jo.isEmpty(null===(m=A[w])||void 0===m?void 0:m.en_price)&&(0,D.jsxs)(Nt,{children:[(0,D.jsx)(Ft,{activeLanguage:P.activeLanguage,discounted:0!=se,children:(0,et.T)(pe,Re)}),0!=se&&(0,D.jsx)(Rt,{activeLanguage:P.activeLanguage,children:(0,et.T)(pe*(1-parseFloat(se)/100),Re)})]}),!Jo.isEmpty(Fe)&&(0,D.jsx)(Et,{activeLanguage:P.activeLanguage,dangerouslySetInnerHTML:{__html:Fe}}),(Ue||Be)&&(0,D.jsx)(Pt,{children:Be?(0,b.YO)(P.activeLanguage):"en"===P.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,D.jsx)(Wo.A,{macros:null===(f=A[w])||void 0===f?void 0:f.macros,activeLanguage:null===P||void 0===P?void 0:P.activeLanguage}),Le&&(0,D.jsx)(qo.A,{options:U,formData:O,setFormData:M,formErrors:q,activeLanguage:P.activeLanguage,basePrice:ce,onPriceChange:ge}),!Le&&(null===U||void 0===U?void 0:U.components)&&(0,D.jsx)(Mo,{formSchema:U,onPriceChange:ge,formData:O,setFormData:M,basePrice:ce,formErrors:q}),(0,D.jsxs)(Xt,{activeLanguage:P.activeLanguage,children:[(0,D.jsx)(Jt,{children:"en"==P.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,D.jsx)(Kt,{activeLanguage:P.activeLanguage,onChange:e=>xe(e.target.value),placeholder:"en"==P.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),(null===De||void 0===De?void 0:De.cart)&&!Ue&&!Be&&(0,D.jsxs)(Ut,{CloseAnimation:me,children:[(0,D.jsxs)(Mt,{CloseAnimation:me,children:[(0,D.jsx)(qt,{onClick:()=>{Y(V+1)},children:"+"}),(0,D.jsx)(Ht,{children:V}),(0,D.jsx)(Wt,{onClick:()=>{V>1&&Y(V-1)},children:"-"})]}),(0,D.jsxs)(Bt,{onClick:()=>{if(Be)return;if(Le){var e;const t={};if((null===(e=U.sizes)||void 0===e?void 0:e.length)>0&&(null===O||void 0===O||!O.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void W(t)}else if("{}"!==JSON.stringify(U)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(U,O);if(Object.keys(e).length>0)return void W(e)}let t=pe*(1-parseFloat(se)/100);setTimeout((()=>{C(null),document.body.style.overflow="auto"}),800),H((0,to.bE)(E,A[w],V,O,t,he)),fe(!1),Y(1),W({})},children:["en"==P.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,D.jsx)(Ot,{children:(0,et.T)(V*(pe*(1-parseFloat(se)/100)),Re)})]})]}),(null===De||void 0===De?void 0:De.cart)&&Be&&(0,D.jsx)(Ut,{CloseAnimation:me,children:(0,D.jsx)(Bt,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,b.YO)(P.activeLanguage)})})]}),(0,D.jsx)($t,{onClick:be,CloseAnimation:me,children:(0,D.jsx)(wt,{})}),(0,D.jsx)(Yt,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),je(!0),setTimeout((()=>{je(!1)}),4e3)},CloseAnimation:me,children:we?(0,D.jsx)(Co.RXm,{}):(0,D.jsx)(jo.zU_,{})}),Q&&(0,D.jsxs)(Zt,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;ae.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-le.current<300&&(ee((e=>e>1?1:2.5)),oe({x:0,y:0})),le.current=t,re.current={x:e.touches[0].clientX,y:e.touches[0].clientY},ne(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(ae.current){const e=i/ae.current;ee((t=>Math.min(Math.max(t*e,1),5)))}ae.current=i}else if(1===e.touches.length&&ie&&G>1){const t=e.touches[0].clientX-re.current.x,o=e.touches[0].clientY-re.current.y;oe((e=>({x:e.x+t,y:e.y+o}))),re.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{ae.current=null,ne(!1)},children:[(0,D.jsx)(Gt,{onClick:()=>Z(!1),children:(0,D.jsx)(c.$8F,{})}),(0,D.jsx)(eo,{src:(()=>{const e=_e[ve];return e?e.url?(0,R.V)(e.url):Te||"":""})(),style:{transform:`scale(${G}) translate(${te.x/G}px, ${te.y/G}px)`},alt:"Zoom"})]})]})}var Qo=o(9328),Zo=o(32415),Go=o(73422);const ei=o(34304);function ti(e){var t,o,n;let{menu:r,activeCategory:a,showPopup:l,searchText:s,carouselPosition:d,setcarouselPosition:c,setactiveCategory:p,categories:u}=e;const[h,x]=(0,i.useState)(null),[g,m]=(0,xe.ok)(),{restaurantName:f}=(0,y.g)(),j=window.location.hostname.split(".")[0],C="menugic"!==j&&"localhost"!==j&&"www"!==j&&"api"!==j&&"staging-api"!==j?j:f,$=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[C].activeLanguage})),A=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[C]})),k=(0,v.wA)(),[z,S]=(0,i.useState)((()=>new Set)),L=(0,i.useCallback)((async()=>{const e=(0,ot.wU)(C);if(e)try{const{data:t}=await ge.A.get(tt.Vb,{headers:{Authorization:`Bearer ${e}`}}),o=(Array.isArray(t)?t:[]).map((e=>e.id));S(new Set(o))}catch{S(new Set)}else S(new Set)}),[C]);(0,i.useEffect)((()=>{L()}),[L]);const[T,_]=(0,i.useState)([]),[I,E]=(0,i.useState)([]),P=(0,i.useRef)(),N=(0,i.useRef)(),F="all-items"===a,U=(null===A||void 0===A?void 0:A.all_items_style)||"grid",B=a&&!F?String(a):null,{data:O,fetchNextPage:M,hasNextPage:q,isFetchingNextPage:W}=(0,Qo.w)(B),{data:H,fetchNextPage:V,hasNextPage:Y,isFetchingNextPage:X}=(0,Zo.u)(F?null===A||void 0===A?void 0:A.id:null),J=(null===H||void 0===H||null===(t=H.pages)||void 0===t?void 0:t.flat())||[],K=()=>{const e=null===I||void 0===I?void 0:I.map((e=>{if(e.current){var t;const o=null===(t=e.current)||void 0===t?void 0:t.getBoundingClientRect();return{x:o.left,y:o.top,width:o.width}}return null}));_(e)};(0,i.useEffect)((()=>{g.get("productId")&&x(null)}),[g]),(0,i.useEffect)((()=>{K()}),[I]),(0,i.useEffect)((()=>{var e;if(r&&null!==a&&(null===O||void 0===O||null===(e=O.pages)||void 0===e?void 0:e.flat().length)>0){var t,o;const e=null===O||void 0===O||null===(t=O.pages)||void 0===t||null===(o=t.flat())||void 0===o?void 0:o.filter((e=>e["en"===$?"en_name":"ar_name"].toLowerCase().includes(s.toLowerCase()))).map((()=>i.createRef()));E(e)}}),[r,a,s,O]),(0,i.useEffect)((()=>{const e=()=>{K()};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[I]),(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e[0].isIntersecting&&q&&!W&&M()}),{threshold:.1});return P.current&&e.observe(P.current),()=>{P.current&&e.unobserve(P.current)}}),[q,W,M]),(0,i.useEffect)((()=>{if(!F)return;const e=new IntersectionObserver((e=>{e[0].isIntersecting&&Y&&!X&&V()}),{threshold:.2});return N.current&&e.observe(N.current),()=>{N.current&&e.unobserve(N.current)}}),[V,Y,F,X]);const Q=(null===O||void 0===O||null===(o=O.pages)||void 0===o||null===(n=o.flat())||void 0===n?void 0:n.filter((e=>!(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))&&e["en"===$?"en_name":"ar_name"].toLowerCase().includes(s.toLowerCase()))))||[],Z=i.useMemo((()=>{if(!F)return[];return(u||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((e=>{const t=J.filter((t=>{if(Boolean(null===t||void 0===t?void 0:t.hide)||1===Number(null===t||void 0===t?void 0:t.hide))return!1;if(t.category_id!=e.id)return!1;const o=t["en"===$?"en_name":"ar_name"]||"";return!s||function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").toLowerCase().includes(s.toLowerCase())}(o)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:e,items:t}})).filter((e=>e.items.length>0))}),[$,J,u,F,s]);console.log(Q);const[G,ee]=(0,i.useState)(d),[te,oe]=(0,i.useState)(!1),[ie,ne]=(0,i.useState)(u.length<4?3:4);(0,i.useRef)(0),(0,i.useRef)(0);return(0,i.useEffect)((()=>{ee(u.findIndex((e=>e.id==a)))}),[a]),(0,i.useEffect)((()=>{F&&x(null)}),[F]),(0,D.jsx)(ve,{activeCategory:a,children:F?(0,D.jsxs)(Ce,{children:[Z.map((e=>(0,D.jsxs)($e,{children:[(0,D.jsxs)(Ae,{activeLanguage:$,children:["en"===$?e.category.en_category:e.category.ar_category,(0,b.$1)(e.category)&&(0,D.jsx)(w.MV,{lang:$,style:{marginInlineStart:8}})]}),"list"===U?(0,D.jsx)(_e,{children:e.items.map(((e,t)=>{var o,i,n,r;const a=u.find((t=>t.id==e.category_id));let l;l=a&&0!==parseFloat(a.discount||0)?parseFloat(a.discount||0):parseFloat(e.discount||0);const s=0!==l?parseFloat(e.en_price)*(1-parseFloat(l)/100):parseFloat(e.en_price),d=(0,it.Q)(null===A||void 0===A?void 0:A.currency),c=null!==(o=null===(i=e.images)||void 0===i?void 0:i.findIndex((t=>t.id==e.new_cover_id)))&&void 0!==o?o:0,p=null===(n=e.images)||void 0===n||null===(r=n[c])||void 0===r?void 0:r.url,h=JSON.parse((null===A||void 0===A?void 0:A.features)||"{}"),x=Boolean(null===e||void 0===e?void 0:e.out_of_stock)||1===Number(null===e||void 0===e?void 0:e.out_of_stock),f=(0,b.Ah)(e,u),v=!ei.isEmpty(null===e||void 0===e?void 0:e.form_json)&&!ei.isEmpty(JSON.parse((null===e||void 0===e?void 0:e.form_json)||"{}")),y=!ei.isEmpty(null===a||void 0===a?void 0:a.form_json)&&!ei.isEmpty(JSON.parse((null===a||void 0===a?void 0:a.form_json)||"{}")),w=v||y,j=t=>{if(t.preventDefault(),t.stopPropagation(),null===h||void 0===h||!h.cart||x||f)return;if(w){const t=new URLSearchParams(g);return t.set("productId",e.id),t.set("categoryId","all-items"),m(t),window.history.pushState({},"",`?${t.toString()}`),void(document.body.style.overflow="hidden")}const o=parseFloat((null===e||void 0===e?void 0:e.en_price)||"0")*(1-parseFloat(l)/100);k((0,to.bE)(C,e,1,{},o,"")),Go.oR.success("en"===$?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")};return(0,D.jsxs)(De,{children:[(0,D.jsxs)(Ie,{onClick:()=>{const t=new URLSearchParams(g);t.set("productId",e.id),t.set("categoryId","all-items"),m(t),window.history.pushState({},"",`?${t.toString()}`),document.body.style.overflow="hidden"},style:{cursor:"pointer"},children:[(0,D.jsx)(Ee,{children:p&&(0,D.jsx)("img",{src:(0,R.V)(p),alt:"en"===$?e.en_name:e.ar_name})}),(0,D.jsxs)(Pe,{activeLanguage:$,children:[(0,D.jsx)(Ne,{children:"en"===$?e.en_name:e.ar_name}),e.en_price&&(0,D.jsxs)(Fe,{activeLanguage:$,children:[0!==l&&(0,D.jsx)(Re,{children:(0,et.T)(parseFloat(e.en_price),d)}),(0,D.jsx)("span",{children:(0,et.T)(s,d)})]})]})]}),((null===h||void 0===h?void 0:h.cart)||f)&&(x||f?(0,D.jsx)(Te,{activeLanguage:$,children:f?(0,b.YO)($):"en"===$?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,D.jsx)(Le,{type:"button",onClick:j,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),j(e)},activeLanguage:$,title:"en"===$?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,D.jsx)(jo._xK,{size:12})}))]},e.id)}))}):(0,D.jsx)(je,{$noMinHeight:!0,children:e.items.map(((t,o)=>(0,D.jsx)(rt,{index:o,plate:t,activePlate:null,setactivePlate:x,showPopup:l,setSearchParams:m,searchParams:g,activeCategoryId:e.category.id,categories:u,disableDetails:!1,wishlistIds:z,onWishlistChange:L},t.id)))})]},e.category.id))),Y&&(0,D.jsx)("div",{ref:N,style:{height:"40px"}}),X&&(0,D.jsx)(ke,{children:(0,D.jsxs)(ze,{children:[(0,D.jsx)(Se,{}),"en"===$?"Loading more...":"\u062c\u0627\u0631\u064a \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f..."]})})]}):(0,D.jsxs)(D.Fragment,{children:[(()=>{const e=null===u||void 0===u?void 0:u.find((e=>e.id==a)),t=e?"ar"===$?e.ar_category:e.en_category:null;return t?(0,D.jsxs)(ye,{activeLanguage:$,children:[(0,D.jsx)(be,{children:t}),(0,D.jsx)(we,{children:"ar"===$?"\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0623\u064a \u0635\u0646\u0641 \u0644\u0644\u062a\u062e\u0635\u064a\u0635":"Tap any item to customize"})]}):null})(),(0,D.jsxs)(je,{activePlate:h,children:[null===r||void 0===r?void 0:r.map(((e,t)=>{if(a==e.id)return(0,D.jsxs)(D.Fragment,{children:[Q.map(((e,t)=>(0,D.jsx)(rt,{index:t,plate:e,activePlate:h,setactivePlate:x,ref:I[t],showPopup:l,setSearchParams:m,searchParams:g,activeCategoryId:a,categories:u,wishlistIds:z,onWishlistChange:L}))),(0,b.$1)(e)&&O&&!s&&0===(Q||[]).length&&(0,D.jsx)(w.nE,{lang:$})]})})),(0,D.jsx)("div",{ref:P,style:{height:"20px"}})]}),null!==h&&!g.get("productId")&&(0,D.jsx)(Ko,{menu:null===r||void 0===r?void 0:r.find((e=>e.id===a)),activePlate:h,setactivePlate:x,plates:Q,productPositions:T,activeCategoryId:a,categories:u,setSearchParams:m,searchParams:g})]})})}var oi=o(76143);const ii=r.Ay.div`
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
`,ni=(r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),ri=r.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: 10vh;
`,ai=r.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,li=(r.Ay.div`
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


`,(0,r.Ay)(oo.meu)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,r.Ay)(at.IW4)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(j.gwi)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(at.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),si=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,di=r.Ay.div`
width: 90%;
margin-top: 10px;

`,ci=r.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,pi=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,ui=(r.Ay.a`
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
`),hi=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,xi=(0,r.Ay)(jo.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,gi=((0,r.Ay)(at._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,r.Ay)(jo.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),mi=(0,r.Ay)(oi.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,fi=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,vi=r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,yi=(0,r.Ay)(j.Pxy)`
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
`,wi=r.Ay.button`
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
`,ji=r.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,Ci=r.Ay.div`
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
 animation: ${ji} 0.5s ease-in-out infinite; /* Infinite animation */

 `,Ai=r.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,ki=r.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${Ai} 0.5s ease-in-out;
 z-index: 4;

 `,zi=r.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,Si=(0,r.Ay)(at.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${zi} 0.7s ease-in-out;

`,Li=r.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Ti=r.Ay.ul`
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

`,Ii=r.Ay.button`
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
`,Ei=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Pi=r.Ay.div`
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
`,Fi=r.Ay.div`
  display: flex;
  flex-direction: row;
  width: 15px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,Ri=(r.Ay.div`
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

 `),Di=r.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Ui=r.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Bi=o(72599),Oi=o(67059);function Mi(e){var t,o,n,r;let{restaurant:a,showPopup:l,popupHandler:s}=e;const{restaurantName:d}=(0,y.g)(),c=window.location.hostname.split(".")[0],p="menugic"!==c&&"localhost"!==c&&"www"!==c&&"api"!==c&&"staging-api"!==c?c:d,u=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[p].activeLanguage})),[h,x]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{s(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,D.jsxs)(ii,{showPopup:l,children:[(0,D.jsx)(li,{onClick:()=>{s(null)}}),(0,D.jsx)(ri,{children:(0,D.jsx)(ni,{children:(g=null===a||void 0===a?void 0:a.name,g.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,D.jsxs)(bi,{children:[(0,D.jsx)(wi,{activeButton:h,onClick:()=>{x("Call"==h?"":"Call")},children:"Call"!==h?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Bi._Xz,{size:"25px"}),"en"==u?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ti,{activeButton:h,children:null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,D.jsx)(_i,{children:(0,D.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,D.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,D.jsx)(Ci,{activeButton:h,children:(0,D.jsx)($i,{activeButton:h})}),(0,D.jsx)(ki,{activeButton:h,children:"en"==u?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,D.jsx)(Si,{activeButton:h})]})}),(0,D.jsx)(Ii,{activeButton:h,onClick:()=>{x("Message"==h?"":"Message")},children:"Message"!==h?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(jo.EcP,{size:"25px"}),"en"==u?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ti,{activeButton:h,children:null===a||void 0===a||null===(o=a.branches)||void 0===o?void 0:o.map((e=>(0,D.jsx)(_i,{children:(0,D.jsxs)("a",{href:`https://wa.me/${(0,Oi.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===a||void 0===a?void 0:a.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,D.jsx)(Ci,{activeButton:h,children:(0,D.jsx)($i,{activeButton:h})}),(0,D.jsx)(ki,{activeButton:h,children:"en"==u?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,D.jsx)(Si,{activeButton:h})]})})]}),(0,D.jsxs)(ai,{children:[(null===a||void 0===a||null===(n=a.branches)||void 0===n?void 0:n.name)&&(0,D.jsx)(Ei,{children:"Branches"}),(0,D.jsx)(Pi,{children:null===a||void 0===a||null===(r=a.branches)||void 0===r?void 0:r.map(((e,t)=>{var o;return e.name&&(0,D.jsx)(D.Fragment,{children:(0,D.jsxs)(Ni,{children:[t!==(null===a||void 0===a||null===(o=a.branches)||void 0===o?void 0:o.length)-1&&(0,D.jsx)(Di,{index:t,children:(0,D.jsx)(Ui,{})}),(0,D.jsx)(Fi,{children:(0,D.jsx)(oo.sIY,{})}),(0,D.jsx)(Ri,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,D.jsx)(di,{children:(0,D.jsx)(si,{children:"en"==u?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,D.jsxs)(ci,{children:[a.socialMedia.find((e=>"Instagram"==e.platform))&&(0,D.jsx)(pi,{href:`https://${a.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,D.jsx)(gi,{})}),a.socialMedia.find((e=>"Facebook"==e.platform))&&(0,D.jsx)(hi,{href:`https://${a.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,D.jsx)(xi,{})}),a.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,D.jsx)(ui,{href:`https://${a.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,D.jsx)(mi,{})})]}),(0,D.jsxs)(fi,{children:["Copyright",(0,D.jsx)(yi,{})," ",(new Date).getFullYear()," "," ",(0,D.jsx)(vi,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var g}const qi=r.Ay.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  min-height: 55vh;
  max-height: 92vh;
  overflow-y: auto;
  background-color: ${e=>e.theme.popupbackgroundColor};
  width: 100%;
  transition: transform 0.42s cubic-bezier(0.32, 0.72, 0, 1);
  transform: translateY(${e=>"cart"===e.showPopup?"0%":"100%"});
  border-top-right-radius: 28px;
  border-top-left-radius: 28px;
  box-shadow: 0 -8px 36px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1500;
  padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  overflow: hidden;

  /* Drag handle */
  &::before {
    content: "";
    display: block;
    width: 40px;
    height: 4px;
    border-radius: 999px;
    background: ${e=>e.theme.popupTextColor||"#333"};
    opacity: 0.18;
    margin: 10px auto 0;
    flex-shrink: 0;
  }
`,Wi=((0,r.Ay)(at.WQq)`
  font-size: 20px;
  position: absolute;
  top: 16px;
  right: 20px;
  cursor: pointer;
  color: ${e=>e.theme.popupTextColor};
  z-index: 20000;
  pointer-events: auto;
  background: ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.06)"};
  border: none;
  padding: 6px;
  line-height: 1;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.2s;

  &:hover {
    background: ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.1)"};
  }
`,r.Ay.div`
  width: 92%;
  display: flex;
  flex-direction: column;
`,r.Ay.div`
  font-size: 22px;
  font-weight: 800;
  margin-top: 36px;
  color: ${e=>e.theme.popupTextColor};
  letter-spacing: -0.3px;
`,r.Ay.div`
  height: 1px;
  width: 100%;
  background-color: ${e=>e.theme.popupTextColor};
  opacity: 0.08;
  margin-top: 10px;
`,r.Ay.div`
  max-height: 38vh;
  width: 100%;
  overflow-y: auto;
  margin-top: 16px;
  padding-right: 2px;

  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||"#e53e3e"};
    border-radius: 3px;
  }
`,r.Ay.div`
  height: 42vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  color: ${e=>e.theme.popupTextColor};
  font-size: 16px;
  font-weight: 600;
  opacity: 0.6;
  text-align: center;
  padding: 0 20px;
`);r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  min-height: 80px;
  margin-top: 10px;
  position: relative;
  background: ${e=>e.theme.BoxColor||"#fff"};
  border-radius: 16px;
  padding: 10px;
  box-sizing: border-box;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
`,r.Ay.div`
  flex-shrink: 0;
  width: 64px;
  display: flex;
  justify-content: center;
  align-items: center;
`,r.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 2px 0;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  padding: 2px 0;
`,r.Ay.div`
  display: flex;
  flex-direction: row;
  height: 28px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  border-radius: 999px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  font-size: 12px;
  font-weight: 700;
`,r.Ay.span`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor};
  line-height: 1.3;
`,r.Ay.span`
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor};
  font-size: 13px;
  font-weight: 700;
`,r.Ay.span`
  color: ${e=>e.theme.popupTextColor};
  font-size: 14px;
  font-weight: 700;
  margin-top: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 92%;
`,r.Ay.button`
  outline: none;
  border: 0;
  cursor: pointer;
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  width: 92%;
  margin-top: 12px;
  background-color: ${e=>e.theme.mainColor};
  border-radius: 999px;
  padding: 14px;
  font-size: 15px;
  font-weight: 700;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);
  transition: opacity 0.2s, transform 0.2s;
  letter-spacing: 0.3px;

  &:active {
    opacity: 0.85;
    transform: scale(0.98);
  }
`,(0,r.Ay)(j.pS_)`
  font-size: 18px;
  cursor: pointer;
  color: ${e=>e.theme.popupTextColor};
  opacity: 0.45;
  transition: opacity 0.2s, color 0.2s;

  &:hover {
    opacity: 1;
    color: #e53935;
  }
`;var Hi=o(29334),Vi=o(81926),Yi=o(3454),Xi=o(7966);const Ji=r.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,Ki=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Qi=r.Ay.div`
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
`,Zi=r.Ay.div`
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
  animation: ${Ji} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,Gi=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,en=r.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,tn=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,on=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,nn=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,rn=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,an=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,ln=r.Ay.button`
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
`,sn=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,dn=r.Ay.button`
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
`,cn=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,pn="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",un=r.Ay.span`
  ${pn}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,hn=r.Ay.span`
  ${pn}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,xn=r.Ay.span`
  ${pn}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,gn=r.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,mn=r.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,fn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,vn=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,yn=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,bn=r.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,wn=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var jn=o(50074);const Cn=["Size:","\u0627\u0644\u062d\u062c\u0645:"],$n=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],An=["Remove:","\u0628\u062f\u0648\u0646:"];function kn(e){let{restaurant:t,activeLanguage:o}=e;const i=(0,v.wA)(),{restaurantName:r}=(0,y.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,v.d4)((e=>e.cart[l]||[])),d=s.reduce(((e,t)=>e+t.price*t.quantity),0),c="ar"===o?"ar":"en",p=e=>{const t=(0,jn.qh)(e,c);if(!t.length)return null;const{sizeLabel:o,addonLabels:i,removalLabels:n,legacyLines:r}=function(e){const t={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let o=null;for(const i of e)"heading"===i.type?o=Cn.includes(i.text)?"size":$n.includes(i.text)?"addons":An.includes(i.text)?"removals":"legacy":"size"===o?t.sizeLabel=i.text:"addons"===o?t.addonLabels.push(i.text):"removals"===o?t.removalLabels.push(i.text):t.legacyLines.push(i.text);return t}(t),a=o||i.length||n.length;return(0,D.jsxs)(D.Fragment,{children:[a&&(0,D.jsxs)(cn,{children:[o&&(0,D.jsx)(un,{children:"ar"===c?`\u0627\u0644\u062d\u062c\u0645: ${o}`:`Size: ${o}`}),i.map((e=>(0,D.jsxs)(hn,{children:["+ ",e]},e))),n.map((e=>(0,D.jsx)(xn,{children:e},e)))]}),r.map(((e,t)=>(0,D.jsx)(mn,{children:e},t)))]})},u=(0,it.Q)(null===t||void 0===t?void 0:t.currency);if(0===s.length)return(0,D.jsx)(Ki,{children:(0,D.jsx)(wn,{children:"ar"===c?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const h=e=>{var t;const o=null===(t=e.images)||void 0===t?void 0:t[0];return o&&o.url?(0,R.V)(o.url):""};return(0,D.jsx)(Ki,{children:(0,D.jsxs)(Qi,{children:[s.map((e=>{const t="ar"===c?e.ar_name:e.en_name,o=(0,et.T)(e.price*e.quantity,u);return(0,D.jsx)(Zi,{children:(0,D.jsxs)(Gi,{children:[(0,D.jsx)(en,{src:h(e),alt:t}),(0,D.jsxs)(tn,{children:[(0,D.jsx)(on,{title:t,children:t}),p(e),e.instruction&&(0,D.jsxs)(gn,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,D.jsxs)(nn,{children:[(0,D.jsx)(rn,{children:o}),(0,D.jsxs)(an,{children:[(0,D.jsx)(ln,{onClick:()=>{return t=e.uniqueId,void((o=e.quantity)>1&&i((0,to.v)(l,t,o-1)));var t,o},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,D.jsx)(sn,{children:e.quantity}),(0,D.jsx)(ln,{onClick:()=>{return t=e.uniqueId,o=e.quantity,i((0,to.v)(l,t,o+1));var t,o},"aria-label":"increase quantity",children:"+"})]}),(0,D.jsx)(dn,{onClick:()=>{return t=e.uniqueId,i((0,to.dt)(l,t));var t},"aria-label":"remove item",children:(0,D.jsx)(jo.qbC,{})})]})]})},e.uniqueId)})),(0,D.jsx)(n.o,{restaurant:t,activeLanguage:o}),(0,D.jsx)(fn,{children:(0,D.jsxs)(vn,{children:[(0,D.jsx)(yn,{children:"ar"===c?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,D.jsx)(bn,{children:(0,et.T)(d,u)})]})})]})})}var zn=o(13491);const Sn=r.Ay.div`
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

`;function Ln(e){let{deliveryType:t,branches:o,selectedBranch:i,setSelectedBranch:n,setErrors:a,errors:l}=e;const s=(0,r.DP)(),d=(o||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===t}))),c={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:t.isDisabled?"#999":s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent",cursor:t.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,D.jsx)(Sn,{children:(0,D.jsx)(zn.Ay,{value:d.find((e=>{var t;return(null===(t=e.branch)||void 0===t?void 0:t.id)===(null===i||void 0===i?void 0:i.id)})),onChange:e=>{e&&!e.isDisabled&&(n(e.branch),a({...l,branch:""}))},options:d,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:c,formatOptionLabel:e=>(0,D.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,D.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===t&&(0,D.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}const Tn=r.Ay.div`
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
`),In=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,En=r.Ay.input`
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
`,Pn=(0,r.Ay)(d.Xj1)`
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
`;var Fn=o(89993);function Rn(e){var t;let{selectedBranch:o,selectedRegion:n,onRegionChange:a,setErrors:l,errors:s,onRegionsChange:d}=e;const c=(0,r.DP)(),[p,u]=(0,i.useState)(!1),[h,x]=(0,i.useState)(""),{response:g,isLoading:m}=(0,Fn.w)({branch_id:o.id,onSuccess:()=>{}});(0,i.useEffect)((()=>{var e;m||d((null===g||void 0===g||null===(e=g.data)||void 0===e?void 0:e.regions)||[])}),[m,g,d]),(0,i.useEffect)((()=>{a("")}),[o,a]);const f=((null===g||void 0===g||null===(t=g.data)||void 0===t?void 0:t.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=f.filter((e=>e.label.toLowerCase().includes(h.toLowerCase()))),y={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==s&&void 0!==s&&s.region?"rgba(255, 68, 68, 0.1)":c.mainColor?`${c.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:c.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:c.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:c.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:c.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:c.categoryUnActive||"#ffffff",border:`1px solid ${c.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:c.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?c.categoryUnActive||"#ffffff":t.isFocused?c.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!m&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Tn,{children:(0,D.jsx)(zn.Ay,{value:f.find((e=>e.value===n)),onMenuOpen:()=>u(!0),onMenuClose:()=>u(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),x(""),l({...s,region:""})},options:v,placeholder:"Select Region",styles:y,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),p&&(0,D.jsx)(_n,{children:(0,D.jsxs)(In,{children:[(0,D.jsx)(En,{placeholder:"Search",value:h,onChange:e=>{x(e.target.value)}}),(0,D.jsx)(Pn,{})]})})]})}const Dn=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Un=r.Ay.div`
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
`,Bn=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,On=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,Mn=(r.Ay.select`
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
`);function qn(e){var t,o;let{formData:i,updateFormData:n,restaurant:a,errors:l,setErrors:s}=e;const d=(0,r.DP)();let c={};try{c=JSON.parse((null===a||void 0===a?void 0:a.features)||"{}")}catch(h){c={}}const p=[c.delivery_order&&{value:"Delivery",label:"Delivery"},c.takeaway_order&&{value:"TakeAway",label:"Take Away"},c.dinein_order&&{value:"DineIn",label:"Dine In"}].filter(Boolean),u={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:l.deliveryType?"#ff4444":d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(l.deliveryType?"rgba(255, 68, 68, 0.1)":d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:l.deliveryType?"#ff4444":d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,D.jsxs)(Dn,{children:[(0,D.jsx)(Bn,{children:"Select Order Type"}),(0,D.jsx)(On,{children:"Choose how you would like to receive your order"}),(0,D.jsxs)(Un,{children:[(0,D.jsx)(zn.Ay,{value:p.find((e=>e.value===i.deliveryType)),onChange:e=>{var t;n({deliveryType:(null===e||void 0===e?void 0:e.value)||"",selectedBranch:(null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t[0])||null,selectedRegion:""}),s({})},options:p,placeholder:"Select Order Type",isSearchable:!1,styles:u,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"}),l.deliveryType&&(0,D.jsx)(Mn,{children:l.deliveryType})]}),(null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t.length)>1&&!(()=>{var e;return null===a||void 0===a||null===(e=a.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,D.jsxs)(Un,{children:[(0,D.jsx)(Ln,{deliveryType:i.deliveryType,branches:null===a||void 0===a?void 0:a.branches,selectedBranch:i.selectedBranch,setSelectedBranch:e=>n({selectedBranch:e,selectedRegion:""}),setErrors:s,errors:l}),l.branch&&(0,D.jsx)(Mn,{children:l.branch})]}),i.selectedBranch&&"Delivery"===i.deliveryType&&Array.isArray(i.regions)&&i.regions.length>0&&(0,D.jsxs)(Un,{children:[(0,D.jsx)(Rn,{selectedRegion:i.selectedRegion,onRegionChange:e=>n({selectedRegion:e}),selectedBranch:1===(null===a||void 0===a||null===(o=a.branches)||void 0===o?void 0:o.length)?null===a||void 0===a?void 0:a.branches[0]:i.selectedBranch,setErrors:s,errors:l,onRegionsChange:e=>n({regions:e})}),l.region&&(0,D.jsx)(Mn,{children:l.region})]})]})}var Wn=o(16106);const Hn=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Vn=r.Ay.button`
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
`,Xn=r.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,Jn=r.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,Kn=r.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,Qn=r.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function Zn(e){let{onLocationSelect:t,selectedLocation:o,hasError:i,googleMapsApiKey:n,activeLanguage:a="en"}=e;const l=(0,r.DP)();return n?(0,D.jsx)(Wn.A,{apiKey:n,onLocationConfirm:t,selectedLocation:o,hasError:i,theme:l,activeLanguage:a}):(0,D.jsx)(Gn,{onLocationSelect:t,selectedLocation:o,hasError:i})}function Gn(e){let{onLocationSelect:t,selectedLocation:o,hasError:n}=e;const[r,a]=(0,i.useState)(!1),[l,s]=(0,i.useState)("");return(0,D.jsxs)(Hn,{children:[(0,D.jsxs)(Vn,{type:"button",onClick:()=>{navigator.geolocation?(a(!0),s(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:o,longitude:i}=e.coords,n={latitude:o,longitude:i,address:`${o.toFixed(6)}, ${i.toFixed(6)}`};t(n),a(!1)}),(()=>{s("Unable to retrieve your location. Please try again."),a(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):s("Geolocation is not supported by your browser")},disabled:r,variant:"current",children:[(0,D.jsx)(jo.hO$,{}),r?"Getting Location...":"Use Current Location"]}),(0,D.jsxs)(Vn,{type:"button",onClick:()=>{if(o){const e=`https://www.google.com/maps?q=${o.latitude},${o.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,D.jsx)(jo.vq8,{}),o?"View on Map":"Select on Map"]}),o&&(0,D.jsxs)(Yn,{children:[(0,D.jsx)(Xn,{children:"Selected Location:"}),(0,D.jsx)(Jn,{children:o.address||`${o.latitude}, ${o.longitude}`}),o.latitude&&o.longitude&&(0,D.jsx)(Kn,{href:`https://www.google.com/maps?q=${o.latitude},${o.longitude}`,target:"_blank",rel:"noopener noreferrer",children:"Open in Google Maps"})]}),l&&(0,D.jsx)(Qn,{children:l}),n&&!o&&(0,D.jsx)(Qn,{children:"Please select a location"})]})}var er=o(58661);const tr=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,or=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,ir=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,nr=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,rr=r.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,ar=r.Ay.input`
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
`,lr=r.Ay.textarea`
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
`,sr=r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,dr=r.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function cr(e){let{formData:t,updateFormData:o,errors:n,restaurantName:a,restaurant:l,activeLanguage:s="en"}=e;const d=(0,r.DP)(),[c,p]=(0,i.useState)([]),[u,h]=(0,i.useState)(!1),x=(0,i.useRef)(!1),g=(e,t)=>"ar"===s?t:e,m=(0,i.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,f=(0,i.useMemo)((()=>(0,Xi.u0)(l)),[l]),v=(0,i.useMemo)((()=>({control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[d]),y=(0,i.useMemo)((()=>[{value:"__manual__",label:0===c.length?g("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):g("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...c.map((e=>({value:String(e.id),label:`${e.label||g("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${g("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[c,s]),b=(0,i.useMemo)((()=>{if(null==t.selectedAddressId)return y[0]||null;const e=String(t.selectedAddressId);return y.find((t=>t.value===e))||y[0]||null}),[y,t.selectedAddressId]);(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType||!a)return void p([]);const e=(0,ot.wU)(a);if(!e)return void p([]);let o=!1;return h(!0),ge.A.get(tt.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:t}=e;o||p(t.addresses||[])})).catch((()=>{o||p([])})).finally((()=>{o||h(!1)})),()=>{o=!0}}),[t.deliveryType,a]),(0,i.useEffect)((()=>{"Delivery"!==t.deliveryType&&(x.current=!1)}),[t.deliveryType]),(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType)return;if(!c.length||x.current)return;const e=c.find((e=>e.is_default));e&&!String(t.fullAddress||"").trim()&&(x.current=!0,o({selectedAddressId:e.id,fullAddress:e.full_address}))}),[c,t.deliveryType,t.fullAddress,o]);const w=e=>{const{name:t,value:i}=e.target;o("fullAddress"!==t?{[t]:i}:{[t]:i,selectedAddressId:null})};return(0,D.jsxs)(tr,{children:[(0,D.jsx)(or,{children:g("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,D.jsx)(ir,{children:g("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{children:g("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,D.jsx)(ar,{type:"text",name:"fullName",value:t.fullName,onChange:w,placeholder:g("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!n.fullName}),n.fullName&&(0,D.jsx)(sr,{children:n.fullName})]}),(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{children:g("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,D.jsx)(ar,{type:"tel",name:"phoneNumber",value:t.phoneNumber,onChange:w,placeholder:g("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!n.phoneNumber}),n.phoneNumber&&(0,D.jsx)(sr,{children:n.phoneNumber})]}),"Delivery"===t.deliveryType&&(0,D.jsxs)(D.Fragment,{children:[(0,ot.wU)(a)&&(0,D.jsxs)(nr,{children:[(0,D.jsxs)(rr,{children:[g("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),u?` (${g("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,D.jsx)(Un,{children:(0,D.jsx)(zn.Ay,{value:b,onChange:e=>{if(!e||"__manual__"===e.value)return void o({selectedAddressId:null});const t=parseInt(e.value,10),i=c.find((e=>e.id===t));i&&o({selectedAddressId:t,fullAddress:i.full_address})},options:y,isSearchable:!1,isDisabled:u,styles:v,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===s})}),(0,D.jsx)(dr,{children:g("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),m&&(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{children:g("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,D.jsx)(Zn,{onLocationSelect:e=>{o({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:t.selectedLocation,hasError:!!n.fullAddress&&!t.selectedLocation,googleMapsApiKey:m,activeLanguage:s})]}),(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{children:g("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,D.jsx)(lr,{name:"fullAddress",value:t.fullAddress,onChange:w,placeholder:g("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!n.fullAddress,rows:"3"}),n.fullAddress&&(0,D.jsx)(sr,{children:n.fullAddress})]})]}),"DineIn"===t.deliveryType&&(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{children:g("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,D.jsx)(ar,{type:"number",name:"tableNumber",value:t.tableNumber,onChange:w,placeholder:g("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!n.tableNumber}),n.tableNumber&&(0,D.jsx)(sr,{children:n.tableNumber})]}),f.length>0&&(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{as:"span",id:"checkout-payment-label",children:g("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,D.jsx)(er.A,{methods:f,value:t.paymentMethod,onChange:e=>o({paymentMethod:e}),activeLanguage:s,deliveryType:t.deliveryType,hasError:!!n.paymentMethod,ariaLabel:g("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),n.paymentMethod&&(0,D.jsx)(sr,{children:n.paymentMethod})]}),(0,D.jsxs)(nr,{children:[(0,D.jsx)(rr,{children:g("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,D.jsx)(lr,{name:"note",value:t.note,onChange:w,placeholder:g("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const pr=r.Ay.div`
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
`,ur=r.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,hr=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,xr=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,gr=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,mr=r.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: right;
  flex: 1;
  word-break: break-word;
`,fr=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,vr=r.Ay.div`
  padding: 8px 0;
`,yr=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,br=r.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,wr=r.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,jr=r.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: right;
`;function Cr(e){let{formData:t,restaurant:o,activeLanguage:i}=e;const{restaurantName:n}=(0,y.g)(),r=window.location.hostname.split(".")[0],a="menugic"!==r&&"localhost"!==r&&"www"!==r&&"api"!==r&&"staging-api"!==r?r:n,l=(0,v.d4)((e=>e.cart[a]||[])),s=l.reduce(((e,t)=>e+t.price*t.quantity),0),d=(0,it.Q)(null===o||void 0===o?void 0:o.currency);return(0,D.jsxs)(pr,{children:[(0,D.jsx)(hr,{children:"Review Your Order"}),(0,D.jsxs)(ur,{children:[(0,D.jsx)(hr,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Items"}),(0,D.jsx)(fr,{children:l.map((e=>{var t,o;return(0,D.jsx)(vr,{children:(0,D.jsxs)(yr,{children:[(0,D.jsx)(br,{src:(0,R.V)(null===(t=e.images)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.url),alt:"en"===i?e.en_name:e.ar_name}),(0,D.jsxs)(mr,{style:{flex:2},children:[e.quantity,"x"," ",(0,D.jsx)("strong",{children:"en"===i?e.en_name:e.ar_name})]}),(0,D.jsx)(mr,{children:(0,et.T)(e.price*e.quantity,d)})]})},e.uniqueId)}))}),(0,D.jsx)(wr,{}),(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Total:"}),(0,D.jsx)(jr,{children:(0,et.T)(s,d)})]})]}),(0,D.jsxs)(ur,{children:[(0,D.jsx)(hr,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Details"}),(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Order Type:"}),(0,D.jsx)(mr,{children:t.deliveryType})]}),t.selectedBranch&&(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Branch:"}),(0,D.jsx)(mr,{children:t.selectedBranch.name})]}),t.selectedRegion&&(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Region:"}),(0,D.jsx)(mr,{children:t.selectedRegion})]}),t.paymentMethod&&(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Payment:"}),(0,D.jsx)(mr,{children:(0,Xi._M)(t.paymentMethod,i,t.deliveryType)})]})]}),(0,D.jsxs)(ur,{children:[(0,D.jsx)(hr,{style:{fontSize:"18px",marginBottom:"15px"},children:"Contact Information"}),(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Name:"}),(0,D.jsx)(mr,{children:t.fullName})]}),(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Phone:"}),(0,D.jsx)(mr,{children:t.phoneNumber})]}),"Delivery"===t.deliveryType&&t.fullAddress&&(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Address:"}),(0,D.jsx)(mr,{children:t.fullAddress})]}),"DineIn"===t.deliveryType&&t.tableNumber&&(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Table Number:"}),(0,D.jsx)(mr,{children:t.tableNumber})]}),t.note&&(0,D.jsxs)(xr,{children:[(0,D.jsx)(gr,{children:"Notes:"}),(0,D.jsx)(mr,{children:t.note})]})]})]})}const $r=r.Ay.div`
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
`,Ar=r.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,kr=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,zr=(0,r.Ay)(Ar)`
  margin-bottom: 0;
  flex: 1;
`,Sr=r.Ay.button`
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
`,Lr=r.Ay.div`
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
`,Tr=r.Ay.div`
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
`,_r=r.Ay.div`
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
`,Ir=r.Ay.div`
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
`,Er=r.Ay.div`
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
`,Pr=r.Ay.button`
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
`,Nr=[{id:"cart",label:"Cart",number:1},{id:"orderType",label:"Order Type",number:2},{id:"details",label:"Details",number:3},{id:"review",label:"Review",number:4}];function Fr(e){var t;let{popupHandler:o,restaurant:n}=e;const{restaurantName:r}=(0,y.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,v.d4)((e=>e.cart[l]||[])),d=(0,v.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=(0,v.wA)(),[p,u]=(0,i.useState)(0),[h,x]=(0,i.useState)({deliveryType:"",selectedBranch:(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[g,m]=(0,i.useState)({}),f=(0,i.useMemo)((()=>(0,Xi.u0)(n)),[n]);(0,i.useEffect)((()=>{1===f.length&&x((e=>e.paymentMethod?e:{...e,paymentMethod:f[0].id}))}),[f]);const{handleApiCallAsync:b,isPending:w}=(0,Hi.h)({onSuccess:()=>{}});(0,i.useEffect)((()=>{(async()=>{const e=(0,ot.wU)(l);if(e)try{const{data:t}=await ge.A.get(tt.EY,{headers:{Authorization:`Bearer ${e}`}});x((e=>({...e,fullName:t.full_name||e.fullName,phoneNumber:t.phone_number||e.phoneNumber})))}catch{}})()}),[l]),(0,i.useEffect)((()=>{if(null!==n&&void 0!==n&&n.features){const e=JSON.parse(n.features),t=Object.entries(e).filter((e=>{let[t,o]=e;return!0===o})).map((e=>{let[t]=e;return"delivery_order"===t?"Delivery":"takeaway_order"===t?"TakeAway":"dinein_order"===t?"DineIn":null})).filter(Boolean);1===t.length&&x((e=>({...e,deliveryType:t[0]})))}}),[n]);const j=e=>{x((t=>({...t,...e})));const t=Object.keys(e);m((e=>{const o={...e};return t.forEach((e=>{o[e]&&delete o[e]})),o}))},C=e=>{const t={};if(1===e){var o;if(h.deliveryType||(t.deliveryType="Order Type is required."),!h.selectedBranch&&(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)>1){var i;(null===n||void 0===n||null===(i=n.branches)||void 0===i?void 0:i.some((e=>e.is_online)))||(t.branch="Branch is required.")}"Delivery"===h.deliveryType&&h.selectedBranch&&Array.isArray(h.regions)&&h.regions.length>0&&!h.selectedRegion&&(t.region="Region is required.")}else 2===e&&(h.fullName||(t.fullName="Full Name is required."),h.phoneNumber||(t.phoneNumber="Phone Number is required."),"Delivery"!==h.deliveryType||h.fullAddress||(t.fullAddress="Full Address is required for delivery."),"DineIn"!==h.deliveryType||h.tableNumber||(t.tableNumber="Table Number is required."),f.length>0&&!h.paymentMethod&&(t.paymentMethod="ar"===d?"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639.":"Please choose a payment method."));return m(t),0===Object.keys(t).length};return(0,D.jsxs)($r,{children:[(0,D.jsxs)(kr,{children:[(0,D.jsx)(zr,{children:Nr[p].label}),(0,D.jsx)(Sr,{onClick:()=>o(null),"aria-label":"Close cart",children:"\u2715"})]}),(0,D.jsx)(Lr,{children:Nr.map(((e,t)=>(0,D.jsxs)(Tr,{active:t<=p,children:[(0,D.jsx)(_r,{active:t<=p,completed:t<p,children:t<p?"\u2713":e.number}),(0,D.jsx)("span",{children:e.label})]},e.id)))}),(0,D.jsx)(Ir,{children:(()=>{switch(p){case 0:return(0,D.jsx)(kn,{formData:h,updateFormData:j,restaurant:n,activeLanguage:d});case 1:return(0,D.jsx)(qn,{formData:h,updateFormData:j,restaurant:n,errors:g,setErrors:m});case 2:return(0,D.jsx)(cr,{formData:h,updateFormData:j,restaurant:n,errors:g,restaurantName:l,activeLanguage:d});case 3:return(0,D.jsx)(Cr,{formData:h,restaurant:n,activeLanguage:d});default:return null}})()}),(0,D.jsxs)(Er,{children:[p>0&&(0,D.jsx)(Pr,{onClick:()=>{p>0&&u(p-1)},variant:"secondary",children:"Back"}),p<Nr.length-1?(0,D.jsx)(Pr,{onClick:()=>{if(C(p)){if(0===p&&null!==n&&void 0!==n&&n.id){var e;const t=(null===(e=h.selectedBranch)||void 0===e?void 0:e.id)||null;(0,Vi.trackCheckoutStart)(n.id,t,h.deliveryType||null)}p<Nr.length-1&&u(p+1)}},variant:"primary",children:"Next"}):(0,D.jsx)(Pr,{onClick:async()=>{var e,t,i,r;if(!C(2))return;const a=(0,it.Q)(null===n||void 0===n?void 0:n.currency),p=(()=>{try{return JSON.parse(n.features||"{}")}catch{return{}}})(),u=(0,Yi.fy)(null===n||void 0===n?void 0:n.whatsapp_template_id,{restaurantName:(null===n||void 0===n?void 0:n.en_slogan)||l,orderType:h.deliveryType,cart:s,currencySymbol:a,activeLanguage:d,customerName:h.fullName,customerPhone:h.phoneNumber,fullAddress:"Delivery"===h.deliveryType?h.fullAddress:null,selectedLocation:h.selectedLocation,tableNumber:"DineIn"===h.deliveryType?h.tableNumber:null,note:h.note,selectedRegion:h.selectedRegion,customWhatsappTemplate:p.custom_whatsapp_template||"",itemFormat:p.whatsapp_item_format||"default",...(0,Xi.QT)(h.paymentMethod,h.deliveryType)});let x=0;s.forEach((e=>{x+=e.price*e.quantity}));const g=null!==(e=h.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,Oi.JW)(h.selectedBranch.whatsapp_number,null===n||void 0===n?void 0:n.country_code):n.phone_number,m=[...s.map((e=>{var t;return{id:e.id,quantity:e.quantity,branch_id:null===(t=h.selectedBranch)||void 0===t?void 0:t.id,restaurant_id:n.id}}))],f=[...s.map((e=>({product_id:e.id,product_name:"en"===d?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];b({products:m,restaurant_id:n.id,branch_id:null===(t=h.selectedBranch)||void 0===t?void 0:t.id,delivery_type:h.deliveryType,customer_name:h.fullName,customer_phone:h.phoneNumber,customer_address:"Delivery"===h.deliveryType?h.fullAddress:null,customer_latitude:(null===(i=h.selectedLocation)||void 0===i?void 0:i.latitude)||null,customer_longitude:(null===(r=h.selectedLocation)||void 0===r?void 0:r.longitude)||null,table_number:"DineIn"===h.deliveryType?h.tableNumber:null,note:h.note,items:f,subtotal:x,total:x,currency:n.currency,...h.paymentMethod?{payment_method:h.paymentMethod}:{}},l).then((e=>{if(null!==n&&void 0!==n&&n.id){var t,o,i;const r=(null===(t=h.selectedBranch)||void 0===t?void 0:t.id)||null;(0,Vi.trackOrderPlaced)(n.id,(null===e||void 0===e||null===(o=e.data)||void 0===o||null===(i=o.order)||void 0===i?void 0:i.id)||null,h.deliveryType,x,r,{items:f,customerName:h.fullName})}})).catch((e=>console.error("Order creation failed:",e))),(0,Oi.JT)(g,u),c((0,to.sX)(l)),o(null)},variant:"primary",disabled:w,children:w?"Submitting...":"Submit Order"})]})]})}function Rr(e){let{restaurant:t,showPopup:o,popupHandler:n=(()=>{})}=e;const{restaurantName:r}=(0,y.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,v.d4)((e=>e.cart[l]||[])),d=(0,v.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=0===s.length;(0,i.useEffect)((()=>{const e=()=>{n(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,D.jsx)(qi,{showPopup:o,children:c?(0,D.jsx)(Wi,{children:"en"===d?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,D.jsx)(Fr,{popupHandler:n,restaurant:t})})}const Dr=r.Ay.div`
height: 100vh;
position: fixed;
width: 100%;
left: ${e=>e.showSidebar?"0":"-100%"};
top:0;
  transition:all  0.5s ease-in-out;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
z-index: 100;
`,Ur=r.Ay.div`
width: 100%;
height: 100%;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
`,Br=r.Ay.div`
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
`,Or=r.Ay.div`
width: 100%;
  height: 60%; /* 60% of the sidebar height */
  overflow-y: auto;
  margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,Mr=r.Ay.div`
width: 100%;
height: 50px;
display: flex;
flex-direction: row;
align-items: center;
justify-content:flex-start;
`,qr=r.Ay.span`
    /* overflow: hidden;
    text-overflow: ellipsis; */
    margin-left:${e=>e.categoryType?"10%":"0%"};

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 13px;
    color: ${e=>e.theme.sidebartext};

`,Wr=r.Ay.div`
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
`,Vr=r.Ay.div`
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

`,Xr=r.Ay.div`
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

`,Jr=r.Ay.input`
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

`,Kr=(0,r.Ay)(d.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};
color:${e=>e.theme.sidebarsearchText};

`,Qr=(0,r.Ay)(Q.IMk)`
position: absolute;
left: 20px;
top: 20px;
color: ${e=>e.theme.sidebarsearch};
font-size: 27px;

`;function Zr(e){let{activeCategory:t,setactiveCategory:o,categories:n,showSidebar:r,setshowSidebar:a,setcarouselPosition:l}=e;const{restaurantName:s}=(0,y.g)(),[d,c]=(0,xe.ok)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:s,h=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u]})),[x,g]=(0,i.useState)(""),m=null===n||void 0===n?void 0:n.filter((e=>"en"===(null===h||void 0===h?void 0:h.activeLanguage)?(e.en_category||"").toLowerCase().includes(x.toLowerCase()):(e.ar_category||"").toLowerCase().includes(x.toLowerCase())));return(0,D.jsxs)(Dr,{showSidebar:r,children:[(0,D.jsx)(Ur,{onClick:()=>{a(!1)},showSidebar:r}),(0,D.jsxs)(Br,{children:[(0,D.jsx)(Qr,{}),(0,D.jsx)(Vr,{children:(0,D.jsx)(Yr,{showSidebar:r,src:h.logoURL&&`https://storage.googleapis.com/menugic-images/${h.logoURL}`})}),(0,D.jsxs)(Xr,{showSidebar:r,children:[(0,D.jsx)(Kr,{activeLanguage:null===h||void 0===h?void 0:h.activeLanguage}),(0,D.jsx)(Jr,{type:"text",activeLanguage:null===h||void 0===h?void 0:h.activeLanguage,dir:"en"==(null===h||void 0===h?void 0:h.activeLanguage)?"ltr":"rtl",placeholder:"en"==(null===h||void 0===h?void 0:h.activeLanguage)?"Search Categories":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{g(e.target.value)},value:x})]}),(0,D.jsx)(Or,{showSidebar:r,children:null===m||void 0===m?void 0:m.sort(((e,t)=>t.priority-e.priority)).map(((e,i)=>(0,D.jsxs)(Mr,{onClick:()=>((e,t)=>{o(e),l(t),a(!1)})(e.id,i),children:["horizantal-withoutIcon"!=h.category_type&&(0,D.jsx)(Wr,{activeCategory:t,categoryId:e.id,children:(0,D.jsx)(Hr,{src:e.image_url?(0,R.V)(e.image_url):e.isAllItems&&null!==h&&void 0!==h&&h.logoURL?`https://storage.googleapis.com/menugic-images/${h.logoURL}`:e.isAllItems&&null!==h&&void 0!==h&&h.cover_url?`https://storage.googleapis.com/menugic-images/${h.cover_url}`:""})}),(0,D.jsxs)(qr,{categoryType:"horizantal-withoutIcon"==h.category_type,activeCategory:t,categoryId:e.id,children:["en"==(null===h||void 0===h?void 0:h.activeLanguage)?e.en_category:e.ar_category,(0,b.$1)(e)&&(0,D.jsx)(w.MV,{lang:null===h||void 0===h?void 0:h.activeLanguage,style:{marginInlineStart:6}})]})]},i)))})]})]})}var Gr=o(72929),ea=o(58169);r.Ay.div`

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

`;const ta=r.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,oa=(r.i7`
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
`),ia=r.Ay.div`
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
`,na=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,ra=r.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;

`,aa=r.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;

`,la=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,sa=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${la} 1s linear infinite; /* Apply animation */
`,da=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,ca=r.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,pa=r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,ua=((0,r.Ay)(at.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
`,(0,r.Ay)(at.m6W)`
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
`),ha=(0,r.Ay)(at.OQo)`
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
`,xa=(r.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${pa} 0.8s ease-in-out;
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
`),ga=(r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${xa} 1.8s ease-in-out;
`,r.Ay.div`
  width:90%;
  height: 45vh;
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${ta} 0.8s;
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
`),ma=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,fa=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${ga} 1.8s ease-in-out;

`,va=r.Ay.div`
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
`,ya=r.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:center;
  opacity: 1;
  margin-top: 5px;
`,ba=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,wa=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,ja=r.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,Ca=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,$a=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Aa=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,ka=r.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Aa} 0.7s ease-in-out;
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
`,za=r.Ay.button`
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
`,Sa=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,La=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,Ta=r.Ay.div`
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
  font-size: 18px;
`,Ia=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,Ea=r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,Pa=(r.Ay.div`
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
  animation: ${Ea} 0.8s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`),Na=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,Fa=r.Ay.input`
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

`,Ra=r.Ay.button`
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
`,Da=r.Ay.div`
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
`,Ua=r.Ay.button`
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
`,Ba=r.Ay.img`
  max-width: 95vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var Oa=o(88282);const Ma=r.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display:flex;
`,qa=r.Ay.div`
display: flex;
flex-direction: row;
`,Wa=r.Ay.div`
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
`,Va=r.Ay.div`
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
`,Xa=r.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,Ja=r.Ay.span`
position: absolute;
left: 0;

`,Ka=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Qa=(0,r.Ay)(oo.Z0P)`
    animation:1.2s ${Ka}  linear infinite ;
    position: absolute;
`;function Za(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,D.jsxs)(Ma,{CloseAnimation:i,children:[(0,D.jsxs)(qa,{children:[(0,D.jsx)(Wa,{carouselIndex:t,children:(0,D.jsx)(Ha,{})}),o.map((e=>(0,D.jsx)(Va,{children:(0,D.jsx)(Ya,{})})))]}),!n&&(0,D.jsxs)(Xa,{children:[(0,D.jsx)(Ja,{children:"Swipe"}),(0,D.jsx)(Qa,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const Ga=r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,el=(r.Ay.label`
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
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(st().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),tl=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,ol=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,il=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(st().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,nl=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,rl=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function al(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,D.jsxs)(el,{index:r,children:[(0,D.jsx)(Ga,{children:t.label}),t.values.map((e=>(0,D.jsxs)(ol,{children:[s.some((t=>t===e.label))?(0,D.jsx)(nl,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,D.jsx)(Co.RXm,{size:"15px"})}):(0,D.jsx)(il,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,D.jsx)(jo.OiG,{})}),(0,D.jsx)(tl,{children:e.label})]}))),(c=a,c in l?(0,D.jsx)(rl,{children:"This field is required"}):null)]});var c}const ll=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(st().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,sl=r.Ay.div`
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
`,dl=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,cl=r.Ay.ul`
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

`,pl=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,ul=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,hl=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,xl=r.Ay.div`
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
`,gl=(r.Ay.label`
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

`);function ml(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;const[c,p]=(0,i.useState)(!1),[u,h]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),x=(0,i.useRef)(null),g=e=>{h(e.label),p(!1),r(o.key,e)},m=e=>{x.current&&!x.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,D.jsxs)(ll,{ref:x,index:l,children:[(0,D.jsx)(Ga,{children:o.label}),o.data.values.length>8?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(sl,{onClick:()=>p((e=>!e)),children:[u||a,(0,D.jsx)(dl,{className:c?"up":"",children:"\u25bc"})]}),(0,D.jsx)(cl,{isOpen:c,children:o.data.values.map(((e,t)=>(0,D.jsx)(pl,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,D.jsx)(D.Fragment,{children:(0,D.jsx)(ul,{children:o.data.values.map(((e,t)=>(0,D.jsx)(hl,{children:(0,D.jsx)(xl,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,D.jsx)(gl,{children:"This field is required"}):null)]});var f}const fl=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(st().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,vl=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,yl=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,bl=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,wl=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,jl=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Cl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,D.jsxs)(fl,{index:r,children:[(0,D.jsx)(Ga,{children:t.label}),t.values.map((e=>(0,D.jsxs)(yl,{children:[(0,D.jsx)(bl,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,D.jsx)(wl,{selected:s.label==e.label})}),(0,D.jsx)(vl,{children:e.label})]}))),(c=a,c in l?(0,D.jsx)(jl,{children:"This field is required"}):null)]});var c}function $l(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,formErrors:l}=e;(0,i.useEffect)((()=>{d(r)}),[r]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},d=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,D.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,D.jsx)(al,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,D.jsx)(ml,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,D.jsx)(Cl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}function Al(e){var t,o,n;let{productId:r,setSearchParams:a,searchParams:l}=e;const{restaurantName:s}=(0,y.g)(),d=window.location.hostname.split(".")[0],p="menugic"!==d&&"localhost"!==d&&"www"!==d&&"api"!==d&&"staging-api"!==d?d:s,u=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[p]}));let h=null;const{response:x,isLoading:g}=(0,Oa.VL)({productId:r,onSuccess:()=>{}}),{response:m}=(0,Vo.$)({productId:r});var f;((0,i.useEffect)((()=>{if(null!==x&&void 0!==x&&x.en_price&&!g){var e,t;if(X(parseFloat(x.en_price)),K(parseFloat(null===x||void 0===x?void 0:x.en_price)),0===parseFloat(null===x||void 0===x||null===(e=x.category)||void 0===e?void 0:e.discount))ee(parseFloat(null===x||void 0===x?void 0:x.discount)||0);else ee(parseFloat(null===x||void 0===x||null===(t=x.category)||void 0===t?void 0:t.discount)||0);if(null!==u&&void 0!==u&&u.id&&null!==x&&void 0!==x&&x.id){var o,i;const e=(null===u||void 0===u||null===(o=u.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,Vi.trackItemView)(u.id,x.id,x.category_id,e,{name:x.en_name,price:parseFloat(x.en_price)||0})}}}),[g]),st().isEmpty(null===x||void 0===x?void 0:x.form_json))||(h=st().isEmpty(JSON.parse(null===x||void 0===x?void 0:x.form_json))?null===x||void 0===x||null===(f=x.category)||void 0===f?void 0:f.form_json:null===x||void 0===x?void 0:x.form_json);const[w,C]=(0,i.useState)({});(0,i.useEffect)((()=>{if(!st().isEmpty(h)){var e;const t=JSON.parse(h);if(C(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===x||void 0===x?void 0:x.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));A((()=>({...(0,Ho.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[h]);const[$,A]=(0,i.useState)({}),[k,z]=(0,i.useState)({}),S=(0,v.wA)(),[L,T]=(0,i.useState)(1),[_,I]=(0,i.useState)(!1),E=(0,i.useRef)(null),[P,N]=(0,i.useState)(!1),[F,U]=(0,i.useState)(1),[B,O]=(0,i.useState)({x:0,y:0}),[M,q]=(0,i.useState)(!1),W=(0,i.useRef)(null),H=(0,i.useRef)(null),V=(0,i.useRef)(0),[Y,X]=(0,i.useState)(parseFloat(null===x||void 0===x?void 0:x.en_price)||0),[J,K]=(0,i.useState)(parseFloat(null===x||void 0===x?void 0:x.en_price)||0),[Q,Z]=(0,i.useState)(""),[G,ee]=(0,i.useState)(0),te=Boolean(null===x||void 0===x?void 0:x.out_of_stock)||1===Number(null===x||void 0===x?void 0:x.out_of_stock),oe=(0,b.Ah)(x,null===u||void 0===u?void 0:u.categories),ie=e=>{K(parseFloat(e)||0)},[ne,re]=(0,i.useState)(!0),[ae,le]=(0,i.useState)(0),se=()=>{re(!1),le(0),setTimeout((()=>{const e=new URLSearchParams(l);e.delete("productId"),a(e),document.body.style.overflow="auto"}),800)},[de,ce]=(0,i.useState)(!1),pe=()=>{I(!0),le(ae+1)},ue=()=>{I(!0),le(ae-1)},he=(0,i.useRef)(null),[xe,ge]=(0,i.useState)(null),me=null!==u&&void 0!==u&&u.logoURL?`https://storage.googleapis.com/menugic-images/${u.logoURL}`:null,fe=()=>{U(1),O({x:0,y:0}),N(!0)};(0,i.useEffect)((()=>{const e=()=>{se()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const ve=2===(null===w||void 0===w?void 0:w.version)&&Array.isArray(null===w||void 0===w?void 0:w.sizes);let ye=[...null!==(t=null===x||void 0===x?void 0:x.images)&&void 0!==t?t:[]];const be=ye.findIndex((e=>e.id===x.new_cover_id));if(be>0){const[e]=ye.splice(be,1);ye.unshift(e)}const[we,je]=(0,i.useState)({}),Ce=e=>{je((t=>({...t,[e]:!0})))},$e="en"===(null===u||void 0===u?void 0:u.activeLanguage)?null===x||void 0===x?void 0:x.en_description:null===x||void 0===x?void 0:x.ar_description,Ae=(0,it.Q)(null===u||void 0===u?void 0:u.currency),ke=(null===u||void 0===u?void 0:u.product_details_carousel_style)||"normal";return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Gr.z,{CloseAnimation:ne,onClick:se}),(0,D.jsx)(Gr.Z,{CloseAnimation:ne,$premiumMobile:!g,children:!g&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(ea.Tn,{CloseAnimation:ne,children:[(0,D.jsx)(ea.k8,{onClick:se,CloseAnimation:ne,type:"button",children:(0,D.jsx)(ea.Z3,{})}),(0,D.jsx)(ea.N0,{activeLanguage:null===u||void 0===u?void 0:u.activeLanguage,children:"en"==u.activeLanguage?null===x||void 0===x||null===(o=x.category)||void 0===o?void 0:o.en_category:null===x||void 0===x||null===(n=x.category)||void 0===n?void 0:n.ar_category}),(0,D.jsx)(ea.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),ce(!0),setTimeout((()=>{ce(!1)}),4e3)},CloseAnimation:ne,children:de?(0,D.jsx)(Co.RXm,{}):(0,D.jsx)(oo.zU_,{})})]}),(0,D.jsx)(oa,{squareDimension:null===x||void 0===x?void 0:x.square_dimension,CloseAnimation:ne,isNormalCarousel:"normal"===ke,children:1===ye.length?(0,D.jsx)(na,{carouselIndex:0,children:(0,D.jsx)(ra,{children:(0,D.jsxs)(aa,{children:[!we[0]&&(0,D.jsx)(da,{children:(0,D.jsx)(sa,{})}),(0,D.jsx)(ca,{src:ye[0].url?(0,R.V)(ye[0].url):me||"",onLoad:()=>Ce(0),onError:e=>{me&&e.target.src!==me&&(e.target.src=me)},CloseAnimation:ne,Loaded:we[0],alt:"Image 0"}),(0,D.jsx)(Ra,{onClick:fe,children:(0,D.jsx)(j.gff,{})})]})})}):"normal"===ke?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ua,{CloseAnimation:ne,onClick:()=>{I(!0),0!==ae&&ue()}}),(0,D.jsx)(ha,{CloseAnimation:ne,onClick:()=>{I(!0),ye.length>ae+1&&pe()}}),(0,D.jsx)(na,{carouselIndex:ae,ref:he,onTouchStart:e=>{ge(e.touches[0].clientX)},onTouchMove:e=>{if(xe){const t=e.touches[0].clientX-xe;t>5?0!==ae&&ue():t<-5&&x.images.length>ae+1&&pe(),ge(null)}},children:ye.map(((e,t)=>(0,D.jsx)(ra,{children:(0,D.jsxs)(aa,{children:[!we[t]&&(0,D.jsx)(da,{children:(0,D.jsx)(sa,{})}),(0,D.jsx)(ca,{src:we[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,R.V)(e.url):me||"":"",onLoad:()=>Ce(t),onError:e=>{me&&e.target.src!==me&&(e.target.src=me)},CloseAnimation:ne,Loaded:we[t],alt:`Image ${t}`}),ae===t&&(0,D.jsx)(Ra,{onClick:fe,children:(0,D.jsx)(j.gff,{})})]})},e.id||t)))})]}):"effect-cards"===ke?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ua,{CloseAnimation:ne,onClick:()=>E.current&&E.current.slidePrev()}),(0,D.jsx)(ia,{children:(0,D.jsx)(Yo.RC,{modules:[Xo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{E.current=e},onSlideChange:e=>{le(e.realIndex),I(!0)},children:ye.map(((e,t)=>(0,D.jsx)(Yo.qr,{children:(0,D.jsxs)(aa,{children:[!we[t]&&(0,D.jsx)(da,{children:(0,D.jsx)(sa,{})}),(0,D.jsx)(ca,{src:we[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,R.V)(e.url):me||"":"",onLoad:()=>Ce(t),onError:e=>{me&&e.target.src!==me&&(e.target.src=me)},CloseAnimation:ne,Loaded:we[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,D.jsx)(Ra,{onClick:fe,children:(0,D.jsx)(j.gff,{})})]})},e.id||t)))},null===x||void 0===x?void 0:x.id)}),(0,D.jsx)(ha,{CloseAnimation:ne,onClick:()=>E.current&&E.current.slideNext()})]}):(0,D.jsx)(D.Fragment,{children:(0,D.jsx)(ia,{children:(0,D.jsx)(Yo.RC,{onSwiper:e=>{E.current=e},onSlideChange:e=>{le(e.realIndex),I(!0)},modules:[Xo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:ye.map(((e,t)=>(0,D.jsx)(Yo.qr,{children:(0,D.jsxs)(aa,{children:[!we[t]&&(0,D.jsx)(da,{children:(0,D.jsx)(sa,{})}),(0,D.jsx)(ca,{src:we[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,R.V)(e.url):me||"":"",onLoad:()=>Ce(t),onError:e=>{me&&e.target.src!==me&&(e.target.src=me)},CloseAnimation:ne,Loaded:we[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,D.jsx)(Ra,{onClick:fe,children:(0,D.jsx)(j.gff,{})})]})},e.id||t)))},null===x||void 0===x?void 0:x.id)})})}),1!==ye.length&&"normal"!==ke&&(0,D.jsx)(Za,{images:ye,carouselIndex:ae,CloseAnimation:ne,carouselSwiped:_}),(0,D.jsx)(ma,{children:(0,D.jsx)(fa,{children:(0,D.jsxs)(va,{CloseAnimation:ne,activeLanguage:u.activeLanguage,children:[(0,D.jsx)(ya,{activeLanguage:u.activeLanguage,children:"en"==u.activeLanguage?null===x||void 0===x?void 0:x.en_name:null===x||void 0===x?void 0:x.ar_name}),!st().isEmpty(null===x||void 0===x?void 0:x.en_price)&&(0,D.jsxs)(ja,{children:[(0,D.jsx)(Ca,{activeLanguage:u.activeLanguage,discounted:0!=G,children:(0,et.T)(J,Ae)}),0!=G&&(0,D.jsx)($a,{activeLanguage:u.activeLanguage,children:(0,et.T)(J*(1-parseFloat(G)/100),Ae)})]}),(0,D.jsx)(ba,{activeLanguage:u.activeLanguage,dangerouslySetInnerHTML:{__html:$e}}),(te||oe)&&(0,D.jsx)(wa,{children:oe?(0,b.YO)(u.activeLanguage):"en"===u.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,D.jsx)(Wo.A,{macros:null===x||void 0===x?void 0:x.macros,activeLanguage:null===u||void 0===u?void 0:u.activeLanguage}),ve&&(0,D.jsx)(qo.A,{options:w,formData:$,setFormData:A,formErrors:k,activeLanguage:u.activeLanguage,basePrice:null===x||void 0===x?void 0:x.en_price,onPriceChange:ie}),!ve&&(null===w||void 0===w?void 0:w.components)&&(0,D.jsx)($l,{formSchema:w,onPriceChange:ie,formData:$,setFormData:A,basePrice:null===x||void 0===x?void 0:x.en_price,formErrors:k}),(0,D.jsxs)(Pa,{activeLanguage:u.activeLanguage,children:[(0,D.jsx)(Na,{children:"en"==u.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,D.jsx)(Fa,{activeLanguage:u.activeLanguage,onChange:e=>Z(e.target.value),placeholder:"en"==u.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),!te&&!oe&&(0,D.jsxs)(ka,{CloseAnimation:ne,children:[(0,D.jsxs)(La,{CloseAnimation:ne,children:[(0,D.jsx)(Ta,{onClick:()=>{T(L+1)},children:"+"}),(0,D.jsx)(Ia,{children:L}),(0,D.jsx)(_a,{onClick:()=>{L>1&&T(L-1)},children:"-"})]}),(0,D.jsxs)(za,{onClick:()=>{if(oe)return;if(ve){var e;const t={};if((null===(e=w.sizes)||void 0===e?void 0:e.length)>0&&(null===$||void 0===$||!$.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void z(t)}else if("{}"!==JSON.stringify(w)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(w,$);if(Object.keys(e).length>0)return void z(e)}let t=J*(1-parseFloat(G)/100);if(setTimeout((()=>{const e=new URLSearchParams(l);e.delete("productId"),a(e),document.body.style.overflow="auto"}),800),null!==u&&void 0!==u&&u.id&&null!==x&&void 0!==x&&x.id){var o,i;const e=(null===u||void 0===u||null===(o=u.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,Vi.trackAddToCart)(u.id,x.id,x.category_id,L,e,{name:x.en_name,price:t})}S((0,to.bE)(p,x,L,$,t,Q)),re(!1),T(1)},children:["en"==u.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,D.jsx)(Sa,{children:(0,et.T)(L*(J*(1-parseFloat(G)/100)),Ae)})]})]}),oe&&(0,D.jsx)(ka,{CloseAnimation:ne,children:(0,D.jsx)(za,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,b.YO)(u.activeLanguage)})})]})}),P&&(0,D.jsxs)(Da,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;H.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-V.current<300&&(U((e=>e>1?1:2.5)),O({x:0,y:0})),V.current=t,W.current={x:e.touches[0].clientX,y:e.touches[0].clientY},q(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(H.current){const e=i/H.current;U((t=>Math.min(Math.max(t*e,1),5)))}H.current=i}else if(1===e.touches.length&&M&&F>1){const t=e.touches[0].clientX-W.current.x,o=e.touches[0].clientY-W.current.y;O((e=>({x:e.x+t,y:e.y+o}))),W.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{H.current=null,q(!1)},children:[(0,D.jsx)(Ua,{onClick:()=>N(!1),children:(0,D.jsx)(c.$8F,{})}),(0,D.jsx)(Ba,{src:(()=>{const e=ye[ae];return e?e.url?(0,R.V)(e.url):me||"":""})(),style:{transform:`scale(${F}) translate(${B.x/F}px, ${B.y/F}px)`},alt:"Zoom"})]})]})}const kl=r.Ay.div`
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
`,zl=r.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,Sl=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,Ll=(r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,r.Ay)(j.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),Tl=(0,r.Ay)(at.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,_l=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,Il=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,El=r.Ay.div`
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

`,Nl=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,Fl=(0,r.Ay)(oo.EcP)`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,Dl=(0,r.Ay)(oo.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,Ul=r.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,Bl=r.Ay.div`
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

`,Ol=r.Ay.div`
width: 85%;
overflow: hidden;

`,Ml=r.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,ql=(0,r.Ay)(oo.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,Wl=(0,r.Ay)(Co.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function Hl(e){let{showPopup:t,popupHandler:o,activeCategory:n}=e;const{restaurantName:r}=(0,y.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r;(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[l].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[s,d]=(0,i.useState)(!1);return(0,D.jsxs)(kl,{showPopup:t,children:[(0,D.jsx)(Tl,{onClick:()=>{o(null)}}),(0,D.jsxs)(zl,{children:[(0,D.jsx)(_l,{children:"Share Category"}),(0,D.jsxs)(El,{children:[(0,D.jsxs)(Pl,{children:[(0,D.jsx)(Nl,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(n),children:(0,D.jsx)(Fl,{})}),(0,D.jsx)(Ul,{children:"Whatsapp"})]}),(0,D.jsxs)(Pl,{children:[(0,D.jsx)(Rl,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,D.jsx)(Dl,{})}),(0,D.jsx)(Ul,{children:"Instagram"})]})]}),(0,D.jsx)(Il,{children:"Get Link"}),(0,D.jsxs)(Bl,{children:[(0,D.jsx)(Ol,{children:(0,D.jsx)(Ml,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(n)})}),s?(0,D.jsx)(Wl,{}):(0,D.jsx)(ql,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),d(!0),setTimeout((()=>{d(!1)}),4e3)})(n)})]})]}),(0,D.jsxs)(Sl,{children:["Copyright",(0,D.jsx)(Ll,{}),"2024 ",(0,D.jsx)(xe.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var Vl=o(31088),Yl=o(5677),Xl=o(38495);const Jl=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,Kl=r.Ay.div`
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

`,Ql=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,Zl=r.Ay.div`
  display: flex;
  gap: 10px;
`,Gl=r.Ay.button`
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
`,es=r.Ay.button`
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

`,ts=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:n}=e;return(0,D.jsxs)(Kl,{showInstallPopup:n,children:[(0,D.jsxs)(Ql,{children:["Access ",(0,D.jsx)("b",{children:i})," anytime with one tap ",(0,D.jsx)("b",{children:"Install The App!"})]}),(0,D.jsxs)(Zl,{children:[(0,D.jsx)(Gl,{onClick:t,children:"Install"}),(0,D.jsx)(es,{onClick:o,children:"Dismiss"})]})]})},os=r.Ay.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1200;
  display: flex;
  flex-direction: row;
  background-color: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||"#ffffff"};
  border-top: 1px solid ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.08)"};
  box-shadow: 0 -4px 28px rgba(0, 0, 0, 0.1);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  border-radius: 20px 20px 0 0;
  overflow: hidden;
`,is=r.Ay.button`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  padding: 10px 4px 8px;
  cursor: pointer;
  outline: none;
  gap: 3px;
  min-height: 58px;
  transition: all 0.18s ease;
  color: ${e=>e.active?e.theme.categoryActive||e.theme.mainColor||"#e53e3e":e.theme.textColor||"#666"};
  opacity: ${e=>e.active?1:.6};

  &:active {
    transform: scale(0.92);
  }
`,ns=r.Ay.span`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  font-size: 22px;
  color: inherit;
  transition: transform 0.18s ease;

  ${is}:active & {
    transform: scale(0.88);
  }
`,rs=r.Ay.span`
  font-size: 10px;
  font-weight: ${e=>e.active?"700":"400"};
  color: inherit;
  letter-spacing: 0.3px;
  line-height: 1;
`,as=r.Ay.span`
  position: absolute;
  top: -7px;
  right: -9px;
  min-width: 18px;
  height: 18px;
  border-radius: 999px;
  background-color: ${e=>e.theme.mainColor||"#e53e3e"};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
  line-height: 1;
  border: 1.5px solid ${e=>e.theme.BoxColor||"#fff"};
`;var ls=o(94430);function ss(e){let{activeTab:t,onMenuClick:o,onSearchClick:i,onCartClick:n,onMoreClick:r,cartCount:a,activeLanguage:l,cartEnabled:s}=e;const d="ar"===l,c=(0,ls.A)();return(0,D.jsxs)(os,{dir:d?"rtl":"ltr",role:"navigation","aria-label":"Main navigation",style:c>0?{bottom:`${c}px`}:void 0,children:[(0,D.jsxs)(is,{active:"menu"===t,onClick:o,"aria-label":d?"\u0627\u0644\u0642\u0627\u0626\u0645\u0629":"Menu",children:[(0,D.jsx)(ns,{active:"menu"===t,children:(0,D.jsx)(j.K8N,{size:22})}),(0,D.jsx)(rs,{active:"menu"===t,children:d?"\u0627\u0644\u0642\u0627\u0626\u0645\u0629":"Menu"})]}),(0,D.jsxs)(is,{active:"search"===t,onClick:i,"aria-label":d?"\u0628\u062d\u062b":"Search",children:[(0,D.jsx)(ns,{active:"search"===t,children:(0,D.jsx)(j.gZ7,{size:22})}),(0,D.jsx)(rs,{active:"search"===t,children:d?"\u0628\u062d\u062b":"Search"})]}),s&&(0,D.jsxs)(is,{active:"cart"===t,onClick:n,"aria-label":d?"\u0627\u0644\u0633\u0644\u0629":"Cart",children:[(0,D.jsxs)(ns,{active:"cart"===t,style:{position:"relative"},children:[(0,D.jsx)(j.c,{size:22}),a>0&&(0,D.jsx)(as,{children:a>99?"99+":a})]}),(0,D.jsx)(rs,{active:"cart"===t,children:d?"\u0627\u0644\u0633\u0644\u0629":"Cart"})]}),(0,D.jsxs)(is,{active:"more"===t,onClick:r,"aria-label":d?"\u0627\u0644\u0645\u0632\u064a\u062f":"More",children:[(0,D.jsx)(ns,{active:"more"===t,children:(0,D.jsx)(j.DJH,{size:22})}),(0,D.jsx)(rs,{active:"more"===t,children:d?"\u0627\u0644\u0645\u0632\u064a\u062f":"More"})]})]})}var ds=o(34500),cs=o(42978);const ps=r.i7`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`,us=r.Ay.div`
  min-height: 100vh;
  width: 100%;
  background-color: ${e=>e.theme.backgroundColor};
  font-family: ${e=>`${e.theme.font}, "Noto Kufi Arabic" !important`};
  display: flex;
  flex-direction: column;
  padding-bottom: 70px;
`,hs=r.Ay.div`
  width: 100%;
  margin-bottom: 8px;
  padding: 0 12px;
  animation: ${ps} 0.5s ease;
`,xs=r.Ay.div`
  width: 100%;
  height: 200px;
  border-radius: 16px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: ${e=>e.theme.categoryUnActive||"#e5e7eb"};
`,gs=r.Ay.div`
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 10px;
`,ms=r.Ay.div`
  width: ${e=>e.$active?"20px":"6px"};
  height: 6px;
  border-radius: 3px;
  background: ${e=>e.$active?e.theme.mainColor:e.theme.categoryUnActive||"#d1d5db"};
  transition: all 0.3s ease;
  cursor: pointer;
`,fs=r.Ay.h2`
  font-size: 18px;
  font-weight: 800;
  color: ${e=>e.theme.textColor||e.theme.BoxTextColor||"#0f172a"};
  padding: 16px 16px 8px;
  margin: 0;
  text-align: ${e=>e.$rtl?"right":"left"};
  letter-spacing: -0.3px;
`,vs=r.Ay.p`
  font-size: 12px;
  color: ${e=>e.theme.textColor||"#64748b"}90;
  padding: 0 16px 12px;
  margin: 0;
  text-align: ${e=>e.$rtl?"right":"left"};
`,ys=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 0 12px;
  animation: ${ps} 0.6s ease 0.1s both;

  @media (max-width: 400px) {
    grid-template-columns: 1fr;
  }
`,bs=r.i7`
  0% { transform: scale(1); }
  50% { transform: scale(0.98); }
  100% { transform: scale(1); }
`,ws=r.Ay.div`
  background: ${e=>e.theme.BoxColor||"#fff"};
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.categoryUnActive||"rgba(0,0,0,0.06)"};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all 0.2s ease;
  cursor: pointer;

  &:active {
    animation: ${bs} 0.2s ease;
  }

  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border-color: ${e=>e.theme.mainColor}40;
  }
`,js=r.Ay.h3`
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 6px;
`,Cs=r.Ay.p`
  font-size: 11px;
  color: ${e=>e.theme.textColor||"#64748b"};
  margin: 0;
  line-height: 1.4;
  display: flex;
  align-items: flex-start;
  gap: 5px;
`,$s=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11px;
  color: ${e=>e.theme.textColor||"#64748b"};

  a {
    color: inherit;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 5px;
  }
`,As=r.Ay.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,ks=r.Ay.span`
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 20px;
  background: ${e=>e.$active?"rgba(16,185,129,0.1)":"rgba(148,163,184,0.1)"};
  color: ${e=>e.$active?"#10b981":"#94a3b8"};
  display: flex;
  align-items: center;
  gap: 3px;
`,zs=r.Ay.button`
  width: 100%;
  padding: 10px 0;
  border-radius: 10px;
  border: none;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.15s;
  font-family: inherit;

  &:active {
    opacity: 0.85;
  }
`,Ss=r.Ay.a`
  font-size: 10px;
  color: ${e=>e.theme.mainColor};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 4px;
  justify-content: center;
  opacity: 0.8;

  &:hover {
    opacity: 1;
  }
`,Ls="https://storage.googleapis.com/menugic-images/";function Ts(e){var t;let{restaurant:o,restaurantName:n,activeLanguage:r,showPopup:a,sliderImages:l,onBranchSelect:d,onCartClick:c,onBranchesClick:p,onFeedbackClick:u,popupHandler:h,setshowSidebar:x,showSidebar:g}=e;(0,v.wA)();const[m,f]=(0,i.useState)(0),y=(null===o||void 0===o?void 0:o.branches)||[],b="ar"===r,w=(!0===(null===o||void 0===o?void 0:o.show_slider_image)||1===(null===o||void 0===o?void 0:o.show_slider_image)||"1"===(null===o||void 0===o?void 0:o.show_slider_image))&&(null===l||void 0===l?void 0:l.length)>0;(0,i.useEffect)((()=>{if(!w||l.length<=1)return;const e=setInterval((()=>{f((e=>(e+1)%l.length))}),4e3);return()=>clearInterval(e)}),[w,null===l||void 0===l?void 0:l.length]);let j={};try{j="string"===typeof(null===o||void 0===o?void 0:o.features)?JSON.parse(o.features):(null===o||void 0===o?void 0:o.features)||{}}catch{j={}}null!==o&&void 0!==o&&o.logoURL&&(o.logoURL.startsWith("http"),o.logoURL);return(0,D.jsxs)(us,{style:{direction:b?"rtl":"ltr"},onClick:()=>{null!=a&&(null===h||void 0===h||h(null))},children:[(0,D.jsx)(s,{showPopup:a}),(0,D.jsx)(ds.A,{onProductsClick:()=>{},onBranchesClick:p,onContactFormClick:()=>null===h||void 0===h?void 0:h("contactForm"),onFeedbackClick:u,onAboutClick:()=>null===h||void 0===h?void 0:h("about"),onOrderClick:c,onHomeClick:void 0,onCategoryClick:()=>{},onContactClick:()=>null===h||void 0===h?void 0:h("contactForm"),categories:[],activeCategory:null,setshowSidebar:x,showSidebar:g,popupHandler:h,isProductDetailsOpen:!1}),w&&(0,D.jsxs)(hs,{children:[(0,D.jsx)(xs,{style:{backgroundImage:`url(${Ls}${null===(t=l[m])||void 0===t?void 0:t.url})`}}),l.length>1&&(0,D.jsx)(gs,{children:l.map(((e,t)=>(0,D.jsx)(ms,{$active:t===m,onClick:()=>f(t)},t)))})]}),(0,D.jsx)(fs,{$rtl:b,children:b?"\u0641\u0631\u0648\u0639\u0646\u0627":"Our Branches"}),(0,D.jsx)(vs,{$rtl:b,children:b?"\u0627\u062e\u062a\u0631 \u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0623\u0642\u0631\u0628 \u0625\u0644\u064a\u0643 \u0644\u0644\u0637\u0644\u0628":"Select a branch near you to start ordering"}),(0,D.jsx)(ys,{children:y.map((e=>(0,D.jsxs)(ws,{children:[(0,D.jsxs)(js,{children:[(0,D.jsx)(jo.vq8,{size:14}),e.name]}),e.location&&(0,D.jsxs)(Cs,{children:[(0,D.jsx)(jo.jHd,{size:10,style:{marginTop:2,flexShrink:0}}),e.location]}),(0,D.jsxs)($s,{children:[e.phone_number&&(0,D.jsxs)("a",{href:`tel:${e.phone_number}`,children:[(0,D.jsx)(jo.Cab,{size:10})," ",e.phone_number]}),e.whatsapp_number&&(0,D.jsxs)("a",{href:`https://wa.me/${(0,Oi.JW)(e.whatsapp_number,null===o||void 0===o?void 0:o.country_code)}`,target:"_blank",rel:"noopener noreferrer",children:[(0,D.jsx)(jo.EcP,{size:11})," ",e.whatsapp_number]})]}),(0,D.jsxs)(As,{children:[(0,D.jsxs)(ks,{$active:e.has_delivery,children:[(0,D.jsx)(jo.dv1,{size:9}),b?"\u062a\u0648\u0635\u064a\u0644":"Delivery"]}),(0,D.jsxs)(ks,{$active:!0,children:[(0,D.jsx)(jo.Tvt,{size:9}),b?"\u0627\u0633\u062a\u0644\u0627\u0645":"Takeaway"]})]}),(0,D.jsx)(zs,{onClick:()=>d(e),children:b?"\u0627\u0637\u0644\u0628 \u0645\u0646 \u0647\u0646\u0627":"Order From Here"}),e.mapLink&&(0,D.jsxs)(Ss,{href:`https://${e.mapLink.startsWith("http"),""}${e.mapLink}`,target:"_blank",rel:"noopener noreferrer",children:[(0,D.jsx)(jo.vq8,{size:9}),b?"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629":"View on Map"]})]},e.id)))}),(0,D.jsx)(cs.A,{hideHome:!1,hideCategories:!0,activeView:"home",showPopup:a,onHomeClick:()=>{},onCartClick:c,onFeedbackClick:u,onBranchesClick:p,restaurantName:n,branches:y})]})}function _s(){var e,t,o,r;const[d,c]=(0,xe.ok)(),p=d.get("productId"),u=d.get("categoryId"),{restaurantName:h}=(0,y.g)(),x=window.location.hostname.split(".")[0],g="menugic"!==x&&"localhost"!==x&&"www"!==x&&"api"!==x&&"staging-api"!==x?x:h,m=(0,v.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[g]})),f=(0,v.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[g])||void 0===o?void 0:o.activeLanguage)||"en"}));(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===f?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[f]);const[b,w]=(0,i.useState)(null),[j,C]=(0,i.useState)(""),[$,A]=(0,i.useState)(null),[k,z]=(0,i.useState)(null),[S,L]=(0,i.useState)(!0),[T,_]=(0,i.useState)("menu"),I=(null===m||void 0===m?void 0:m.branches)||[],E=I.length>1,[P,N]=(0,i.useState)((()=>!p&&!u&&E)),[F,R]=(0,i.useState)((()=>E?null:I[0]||null)),U=e=>{R(e),N(!1)},B=(2===Number(null===m||void 0===m?void 0:m.template_id)||6===Number(null===m||void 0===m?void 0:m.template_id))&&(!0===(null===m||void 0===m?void 0:m.show_all_items_category)||1===(null===m||void 0===m?void 0:m.show_all_items_category)||"1"===(null===m||void 0===m?void 0:m.show_all_items_category)),O={id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999,image_url:(null===m||void 0===m?void 0:m.logoURL)||(null===m||void 0===m?void 0:m.cover_url)||null},M=[...(null===m||void 0===m?void 0:m.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),q=B?[O,...M]:M,[W,H]=(0,i.useState)(u?q.findIndex((e=>e.id==u)):0),V=(0,v.d4)((e=>(e.cart[g]||[]).reduce(((e,t)=>e+t.quantity),0))),[Y,X]=(0,i.useState)(u||(null===q||void 0===q||null===(e=q[0])||void 0===e?void 0:e.id)),J=(0,i.useCallback)((e=>{X(e);const t=new URLSearchParams(d);"all-items"===e?t.delete("categoryId"):t.set("categoryId",e),c(t)}),[d,c]),K=e=>{document.body.style.overflow=null==e?"auto":"hidden",w(e)};(0,i.useEffect)((()=>{if(null!==m&&void 0!==m&&m.id){var e,t;const o=(null===m||void 0===m||null===(e=m.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,Vi.trackVisit)(m.id,o),(0,Vi.trackPageView)(m.id,o)}}),[null===m||void 0===m?void 0:m.id]),(0,i.useEffect)((()=>{const e=d.get("popup");if("feedback"===e||"contactForm"===e){K(e);const t=new URLSearchParams(d);t.delete("popup"),c(t,{replace:!0})}}),[]),(0,i.useEffect)((()=>{const e=e=>{e.preventDefault(),z(e),L(!0)};return window.addEventListener("beforeinstallprompt",e),()=>{window.removeEventListener("beforeinstallprompt",e)}}),[]);let Q={};try{Q=JSON.parse((null===m||void 0===m?void 0:m.features)||"{}")}catch(nt){Q={}}const Z=(null===m||void 0===m?void 0:m.sliderImages)||[],G=(!0===(null===m||void 0===m?void 0:m.show_slider_image)||1===(null===m||void 0===m?void 0:m.show_slider_image)||"1"===(null===m||void 0===m?void 0:m.show_slider_image))&&Z.length>0,ee=()=>{var e;null!==(e=Q)&&void 0!==e&&e.cart&&(_("cart"),window.history.pushState({},""),K("cart"))},te=()=>{_("more"),window.history.pushState({},""),K("location")};var oe;return P&&E&&!p?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(n.Z,{restaurant:m,activeLanguage:f}),(0,D.jsx)(Ts,{restaurant:m,restaurantName:g,activeLanguage:f,showPopup:b,sliderImages:Z,onBranchSelect:U,onCartClick:ee,onBranchesClick:te,onFeedbackClick:()=>{window.history.pushState({},""),K("feedback")},popupHandler:K,setshowSidebar:A,showSidebar:$}),(0,D.jsx)(Mi,{restaurant:m,showPopup:b,popupHandler:K}),(null===(oe=Q)||void 0===oe?void 0:oe.cart)&&(0,D.jsx)(Rr,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Vl.A,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Yl.A,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Xl.A,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Zr,{categories:q,activeCategory:Y,setactiveCategory:J,setshowSidebar:A,showSidebar:$,setcarouselPosition:H,onFeedbackClick:()=>{window.history.pushState({},""),K("feedback")},onContactClick:()=>{window.history.pushState({},""),K("contactForm")},onBranchesClick:()=>{window.history.pushState({},""),K("location")},onAboutClick:()=>{window.history.pushState({},""),K("about")},onShareClick:()=>{window.history.pushState({},""),K("share")},branches:I})]}):(0,D.jsxs)(a,{id:"wrapper",children:[(0,D.jsx)(n.Z,{restaurant:m,activeLanguage:f}),(0,D.jsxs)(l,{onClick:()=>{null!=b&&K(null)},children:[(0,D.jsx)(s,{showPopup:b}),(0,D.jsx)(he,{categories:q,activeCategory:Y,setactiveCategory:J,setSearchText:C,searchText:j,setshowSidebar:A,showSidebar:$,carouselPosition:W,setcarouselPosition:H,popupHandler:K,showMenuSlider:G,sliderImages:Z}),(0,D.jsx)(ti,{menu:m.categories,activeCategory:Y,showPopup:b,searchText:j,setactiveCategory:J,setcarouselPosition:H,carouselPosition:W,categories:q})]}),(0,D.jsx)(Mi,{restaurant:m,showPopup:b,popupHandler:K}),(null===(t=Q)||void 0===t?void 0:t.cart)&&(0,D.jsx)(Rr,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Hl,{showPopup:b,popupHandler:K,activeCategory:Y}),(0,D.jsx)(Vl.A,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Yl.A,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Xl.A,{restaurant:m,showPopup:b,popupHandler:K}),(0,D.jsx)(Zr,{categories:q,activeCategory:Y,setactiveCategory:J,setshowSidebar:A,showSidebar:$,setcarouselPosition:H}),p&&(0,D.jsx)(Al,{productId:p,searchParams:d,setSearchParams:c}),(null===(o=Q)||void 0===o?void 0:o.install_app)&&(0,D.jsx)(ts,{showInstallPopup:S,onInstall:async()=>{if(!k)return;k.prompt();"accepted"===(await k.userChoice).outcome?console.log("User accepted the install"):console.log("User dismissed the install"),z(null),L(!1)},restaurantName:g,onDismiss:()=>L(!1)}),(0,D.jsx)(ss,{activeTab:T,activeLanguage:f,cartEnabled:!(null===(r=Q)||void 0===r||!r.cart),cartCount:V,onMenuClick:()=>{_("menu"),window.scrollTo({top:0,behavior:"smooth"})},onSearchClick:()=>{_("search");const e=document.getElementById("theme6-search-input");e&&(e.scrollIntoView({behavior:"smooth",block:"center"}),setTimeout((()=>e.focus()),300))},onCartClick:ee,onMoreClick:te})]})}},72929:(e,t,o)=>{"use strict";o.d(t,{Z:()=>s,z:()=>l});var i=o(41190);const n=i.i7`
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
//# sourceMappingURL=2705.e7087dd0.chunk.js.map
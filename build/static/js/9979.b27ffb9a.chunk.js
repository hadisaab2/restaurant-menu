"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9979],{29334:(e,t,r)=>{r.d(t,{h:()=>d});var i=r(11222),n=r(81132),o=r(13332),l=r(26557),a=r(70268);const s=async e=>{let{payload:t,restaurantName:r}=e;try{const e=n.FS,o=r?(0,a.wU)(r):null,s=(0,l.getCookie)("accessToken"),d=o||s,c={};d&&(c.Authorization=`Bearer ${d}`);return await i.A.post(e,t,{headers:c})}catch(o){throw o}},d=e=>{let{onSuccess:t}=e;const{error:r,mutate:i,mutateAsync:n,isPending:l}=(0,o.n)({mutationFn:s,onSuccess:t});return{isPending:l,error:r,handleApiCall:(e,t)=>i({payload:e,restaurantName:t}),handleApiCallAsync:(e,t)=>n({payload:e,restaurantName:t})}}},27470:(e,t,r)=>{r.d(t,{MV:()=>o,nE:()=>l});r(82483);var i=r(35979),n=r(56723);const o=e=>{let{lang:t,style:r,className:o}=e;return(0,n.jsx)("span",{className:o,dir:String(t||"").startsWith("ar")?"rtl":"ltr",style:{display:"inline-block",padding:"2px 8px",borderRadius:999,fontSize:11,fontWeight:600,lineHeight:1.5,whiteSpace:"nowrap",background:"rgba(0,0,0,0.65)",color:"#fff",letterSpacing:.2,verticalAlign:"middle",...r},children:(0,i.YO)(t)})},l=e=>{let{lang:t,style:r,className:o}=e;return(0,n.jsx)("div",{className:o,dir:String(t||"").startsWith("ar")?"rtl":"ltr",style:{width:"100%",padding:"40px 16px",textAlign:"center",fontSize:15,opacity:.75,gridColumn:"1 / -1",...r},children:(0,i.RM)(t)})}},83279:(e,t,r)=>{r.d(t,{Z:()=>h,o:()=>v});var i=r(82483),n=r(41190),o=r(7966),l=r(56723);const a=e=>/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(e||"").trim()),s=e=>{let t=String(e).trim().slice(1);3===t.length&&(t=t.split("").map((e=>e+e)).join(""));const[r,i,n]=[0,2,4].map((e=>{const r=parseInt(t.slice(e,e+2),16)/255;return r<=.03928?r/12.92:((r+.055)/1.055)**2.4})),o=.2126*r+.7152*i+.0722*n;return(o+.05)/.05>1.05/(o+.05)?"#111111":"#ffffff"},d=e=>{const t=(e=>{const t=null===e||void 0===e?void 0:e.theme;if(!t)return{};if("object"===typeof t)return t;try{return JSON.parse(t)||{}}catch{return{}}})(e),r=[t.mainColor,t.maincolor].find(a)||"#111111";return{bg:r,fg:s(r)}},c=(e,t)=>`menugic_announcement_closed_${(null===e||void 0===e?void 0:e.id)||""}_${t}`,u=n.Ay.div`
  position: relative;
  z-index: 2;
  width: 100%;
  min-height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 36px;
  box-sizing: border-box;
  background: ${e=>{let{$bg:t}=e;return t}};
  color: ${e=>{let{$fg:t}=e;return t}};
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
`,p=n.Ay.span`
  max-width: 100%;
  overflow-wrap: anywhere;
`,m=n.Ay.button`
  position: absolute;
  inset-inline-end: 4px;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.8;

  &:hover,
  &:focus-visible {
    opacity: 1;
  }
`;function h(e){let{restaurant:t,activeLanguage:r="en"}=e;const n="ar"===r?"ar":"en",a=(0,o.tb)(t,n),{bg:s,fg:h}=(0,i.useMemo)((()=>d(t)),[t]),[g,x]=(0,i.useState)((()=>{try{return"1"===sessionStorage.getItem(c(t,a))}catch{return!1}}));if(!a||g)return null;return(0,l.jsxs)(u,{$bg:s,$fg:h,dir:"ar"===n?"rtl":"ltr",role:"note",children:[(0,l.jsx)(p,{children:a}),(0,l.jsx)(m,{type:"button",onClick:()=>{x(!0);try{sessionStorage.setItem(c(t,a),"1")}catch{}},"aria-label":"ar"===n?"\u0625\u063a\u0644\u0627\u0642":"Close",children:"\u2715"})]})}const g=n.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 0 4px;
  padding: 10px 12px;
  border-radius: 10px;
  background: ${e=>{let{$bg:t}=e;return`${t}14`}};
  border: 1px solid ${e=>{let{$bg:t}=e;return`${t}40`}};
  color: ${e=>{let{theme:t}=e;return(null===t||void 0===t?void 0:t.popupTextColor)||(null===t||void 0===t?void 0:t.textColor)||"#111827"}};
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
`,x=n.Ay.span`
  flex: none;
  font-size: 16px;
  line-height: 1;
`;function v(e){let{restaurant:t,activeLanguage:r="en",style:n}=e;const a="ar"===r?"ar":"en",s=(0,o.tb)(t,a),{bg:c}=(0,i.useMemo)((()=>d(t)),[t]);return s?(0,l.jsxs)(g,{$bg:c,dir:"ar"===a?"rtl":"ltr",role:"note",style:n,children:[(0,l.jsx)(x,{"aria-hidden":"true",children:"\ud83d\udce3"}),(0,l.jsx)("span",{children:s})]}):null}},58661:(e,t,r)=>{r.d(t,{A:()=>v});r(82483);var i=r(41190),n=r(7966),o=r(56723);const l=e=>/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(e||"").trim()),a=e=>[null===e||void 0===e?void 0:e.mainColor,null===e||void 0===e?void 0:e.maincolor].find(l)||"#111827",s=e=>(null===e||void 0===e?void 0:e.popupTextColor)||(null===e||void 0===e?void 0:e.textColor)||"#111827",d=(e,t)=>{if(!l(e))return`rgba(127, 127, 127, ${t})`;let r=String(e).trim().slice(1);3===r.length&&(r=r.split("").map((e=>e+e)).join(""));return`#${r}${Math.round(255*t).toString(16).padStart(2,"0")}`},c=i.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
`,u=i.Ay.button`
  && {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 52px;
    width: 100%;
    margin: 0;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1.5px solid
      ${e=>{let{theme:t,$selected:r,$hasError:i}=e;return r?a(t):i?"#e53935":d(s(t),.22)}};
    background: ${e=>{let{theme:t,$selected:r}=e;return r?d(a(t),.1):"transparent"}};
    box-shadow: none;
    color: ${e=>{let{theme:t}=e;return s(t)}};
    font: inherit;
    text-align: start;
    cursor: pointer;
    outline: none;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }

  &&:focus-visible {
    outline: 2px solid ${e=>{let{theme:t}=e;return a(t)}};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      transition: none;
    }
  }
`,p=i.Ay.span`
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${e=>{let{theme:t,$selected:r}=e;return r?a(t):d(s(t),.45)}};
  display: grid;
  place-items: center;

  &::after {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${e=>{let{theme:t}=e;return a(t)}};
    transform: scale(${e=>{let{$selected:t}=e;return t?1:0}});
    transition: transform 0.15s ease;
  }
`,m=i.Ay.span`
  flex: none;
  font-size: 18px;
  line-height: 1;
`,h=i.Ay.span`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,g=i.Ay.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
`,x=i.Ay.span`
  font-size: 11.5px;
  opacity: 0.7;
  line-height: 1.3;
`;function v(e){let{methods:t,value:r,onChange:i,activeLanguage:l="en",deliveryType:a="",hasError:s=!1,ariaLabel:d}=e;if(!t||0===t.length)return null;const v="ar"===l?"ar":"en";return(0,o.jsx)(c,{role:"radiogroup","aria-label":d,children:t.map((e=>{const t=r===e.id,l=(0,n.Hc)(e.id,v,a);return(0,o.jsxs)(u,{type:"button",role:"radio","aria-checked":t,$selected:t,$hasError:s&&!r,onClick:()=>i(e.id),children:[(0,o.jsx)(p,{$selected:t,"aria-hidden":"true"}),(0,o.jsx)(m,{"aria-hidden":"true",children:e.icon}),(0,o.jsxs)(h,{children:[(0,o.jsx)(g,{children:(0,n._M)(e.id,v,a)}),l&&(0,o.jsx)(x,{children:l})]})]},e.id)}))})}},38495:(e,t,r)=>{r.d(t,{A:()=>O});var i=r(82483),n=r(91965),o=r(93376),l=r(41190),a=r(10448);const s=l.i7`
  0% { opacity: 0; backdrop-filter: blur(0); }
  100% { opacity: 1; backdrop-filter: blur(8px); }
`,d=l.i7`
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.98);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
`,c=l.i7`
  0% { transform: scaleX(0); opacity: 0; }
  60% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1); opacity: 1; }
`,u=l.i7`
  0% { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0); }
`,p=l.Ay.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1699;
  animation: ${s} 0.35s ease-out forwards;
  pointer-events: auto;
`,m=l.Ay.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 94%;
  max-width: 720px;
  /* Fit all phone heights: use min() so small screens get top/bottom margin and content scrolls */
  max-height: min(
    calc(100dvh - env(safe-area-inset-top, 0) - env(safe-area-inset-bottom, 0) - 24px),
    calc(100vh - env(safe-area-inset-top, 0) - env(safe-area-inset-bottom, 0) - 24px)
  );
  min-height: 200px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#fff"}};
  border-radius: 28px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.06);
  z-index: 1700;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: ${d} 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  direction: ${e=>e.$rtl?"rtl":"ltr"};

  @media (min-width: 768px) {
    max-height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 32px);
    border-radius: 32px;
  }
`,h=(0,l.Ay)(a.WQq)`
  position: absolute;
  top: 16px;
  right: ${e=>e.$rtl?"auto":"16px"};
  left: ${e=>e.$rtl?"16px":"auto"};
  width: 44px;
  height: 44px;
  padding: 10px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333"}};
  cursor: pointer;
  z-index: 10;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  transition: background 0.2s, transform 0.2s, color 0.2s;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(0, 0, 0, 0.12);
    transform: scale(1.05);
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#111"}};
  }
`,g=l.Ay.div`
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  min-height: 0;
  padding: 56px 24px calc(24px + env(safe-area-inset-bottom, 0));
  -webkit-overflow-scrolling: touch;

  @media (min-width: 768px) {
    padding: 64px 40px 40px;
  }
`,x=l.Ay.div`
  text-align: center;
  margin-bottom: 32px;
  animation: ${u} 0.5s ease-out 0.1s both;
`,v=l.Ay.h1`
  font-size: clamp(28px, 5vw, 38px);
  font-weight: 700;
  margin: 0 0 8px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  letter-spacing: -0.02em;
  line-height: 1.15;
`,f=l.Ay.span`
  background: linear-gradient(135deg, ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#2563eb"}} 0%, #7c3aed 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`,b=l.Ay.p`
  font-size: 15px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"cc":"rgba(0,0,0,0.7)"}};
  margin: 0;
  font-weight: 500;
`,y=l.Ay.div`
  width: 64px;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(90deg, ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#2563eb"}}, transparent);
  margin: 20px auto 0;
  transform-origin: center;
  animation: ${c} 0.6s ease-out 0.25s both;
  direction: ltr;
`,w=l.Ay.section`
  margin-bottom: 28px;
  animation: ${u} 0.5s ease-out both;
  animation-delay: ${e=>{var t;return(null!==(t=e.$delay)&&void 0!==t?t:.2)+"s"}};
`,j=l.Ay.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#2563eb"}};
  margin: 0 0 12px;
  letter-spacing: 0.02em;
`,_=(l.Ay.p`
  font-size: 15px;
  line-height: 1.65;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"ee":"#333"}};
  margin: 0;
`,l.Ay.div`
  font-size: 15px;
  line-height: 1.65;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"ee":"#333"}};
`),A=l.Ay.p`
  margin: 0 0 1em;
  font-size: inherit;
  line-height: inherit;
  color: inherit;

  &:last-child {
    margin-bottom: 0;
  }
`,$=l.Ay.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 16px;

  @media (min-width: 480px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
`,k=l.Ay.div`
  background: linear-gradient(145deg, ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?e.theme.mainColor+"18":"rgba(37,99,235,0.08)"}} 0%, ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?e.theme.mainColor+"08":"rgba(37,99,235,0.05)"}} 100%);
  border: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?e.theme.mainColor+"30":"rgba(37,99,235,0.2)"}};
  border-radius: 16px;
  padding: 18px 14px;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }
`,C=l.Ay.div`
  width: 40px;
  height: 40px;
  margin: 0 auto 10px;
  border-radius: 12px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#2563eb"}};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
`,S=l.Ay.span`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  display: block;
  margin-bottom: 4px;
`,z=l.Ay.span`
  font-size: 12px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"aa":"#666"}};
  line-height: 1.4;
`,I=l.Ay.div`
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"20":"rgba(0,0,0,0.08)"}};
  text-align: center;
  font-size: 12px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"99":"#888"}};
`;var T=r(71481),W=r(56723);const N={heart:T.Mbv,leaf:T.sHz,users:T.YXz,award:T.Z0L},E={en:{title:"About Us",subtitle:"Our story, values, and commitment to you",storyTitle:"Our Story",story:"We are passionate about bringing you the finest dining experience. From our kitchen to your table, we focus on quality ingredients, authentic recipes, and a welcoming atmosphere. Every dish tells a story of tradition and care.",valuesTitle:"What We Stand For",values:[{icon:T.Mbv,title:"Passion",desc:"Love in every recipe"},{icon:T.sHz,title:"Fresh",desc:"Quality ingredients daily"},{icon:T.YXz,title:"Community",desc:"Together at the table"},{icon:T.Z0L,title:"Excellence",desc:"Consistent quality"}],footer:"Thank you for being part of our journey."},ar:{title:"\u0645\u0646 \u0646\u062d\u0646",subtitle:"\u0642\u0635\u062a\u0646\u0627 \u0648\u0642\u064a\u0645\u0646\u0627 \u0648\u0627\u0644\u062a\u0632\u0627\u0645\u0646\u0627 \u062a\u062c\u0627\u0647\u0643\u0645",storyTitle:"\u0642\u0635\u062a\u0646\u0627",story:"\u0646\u062d\u0646 \u0646\u0624\u0645\u0646 \u0628\u062a\u0642\u062f\u064a\u0645 \u0623\u0641\u0636\u0644 \u062a\u062c\u0631\u0628\u0629 \u0637\u0639\u0627\u0645 \u0644\u0643\u0645. \u0645\u0646 \u0645\u0637\u0628\u062e\u0646\u0627 \u0625\u0644\u0649 \u0645\u0627\u0626\u062f\u062a\u0643\u0645\u060c \u0646\u0631\u0643\u0632 \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a \u0627\u0644\u062c\u064a\u062f\u0629 \u0648\u0627\u0644\u0648\u0635\u0641\u0627\u062a \u0627\u0644\u0623\u0635\u064a\u0644\u0629 \u0648\u0627\u0644\u062c\u0648 \u0627\u0644\u062a\u0631\u062d\u064a\u0628\u064a. \u0643\u0644 \u0637\u0628\u0642 \u064a\u062d\u0643\u064a \u0642\u0635\u0629 \u0645\u0646 \u0627\u0644\u062a\u0642\u0627\u0644\u064a\u062f \u0648\u0627\u0644\u0627\u0647\u062a\u0645\u0627\u0645.",valuesTitle:"\u0645\u0627 \u0646\u0624\u0645\u0646 \u0628\u0647",values:[{icon:T.Mbv,title:"\u0627\u0644\u0634\u063a\u0641",desc:"\u062d\u0628 \u0641\u064a \u0643\u0644 \u0648\u0635\u0641\u0629"},{icon:T.sHz,title:"\u0627\u0644\u0637\u0627\u0632\u062c\u0629",desc:"\u0645\u0643\u0648\u0646\u0627\u062a \u064a\u0648\u0645\u064a\u0629 \u0645\u062a\u0645\u064a\u0632\u0629"},{icon:T.YXz,title:"\u0627\u0644\u0645\u062c\u062a\u0645\u0639",desc:"\u0645\u0639\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0627\u0626\u062f\u0629"},{icon:T.Z0L,title:"\u0627\u0644\u062a\u0645\u064a\u0632",desc:"\u062c\u0648\u062f\u0629 \u0645\u062a\u0633\u0642\u0629"}],footer:"\u0634\u0643\u0631\u0627\u064b \u0644\u0643\u0648\u0646\u0643\u0645 \u062c\u0632\u0621\u0627\u064b \u0645\u0646 \u0631\u062d\u0644\u062a\u0646\u0627."}};function O(e){let{showPopup:t,popupHandler:r}=e;const{restaurantName:l}=(0,o.g)(),a=window.location.hostname.split(".")[0],s="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:l,d=(0,n.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[s]})),c=(0,n.d4)((e=>{var t,r;return(null===(t=e.restaurant)||void 0===t||null===(r=t[s])||void 0===r?void 0:r.activeLanguage)||"en"})),u="ar"===c,O=function(e,t){var r,i;const n=null===t||void 0===t?void 0:t.aboutUs,o=null===t||void 0===t?void 0:t.aboutUsValues,l="en"===e;if(!n&&!(o&&o.length>0))return E[e]||E.en;const a=l?(null===n||void 0===n?void 0:n.en_title)||"About Us":(null===n||void 0===n?void 0:n.ar_title)||"\u0645\u0646 \u0646\u062d\u0646",s=l?(null===n||void 0===n?void 0:n.en_subtitle)||"":(null===n||void 0===n?void 0:n.ar_subtitle)||"",d=l?(null===n||void 0===n?void 0:n.en_story_title)||"Our Story":(null===n||void 0===n?void 0:n.ar_story_title)||"\u0642\u0635\u062a\u0646\u0627",c=l?(null===n||void 0===n?void 0:n.en_story)||"":(null===n||void 0===n?void 0:n.ar_story)||"",u=l?(null===n||void 0===n?void 0:n.en_values_title)||"What We Stand For":(null===n||void 0===n?void 0:n.ar_values_title)||"\u0645\u0627 \u0646\u0624\u0645\u0646 \u0628\u0647",p=l?(null===n||void 0===n?void 0:n.en_footer)||"":(null===n||void 0===n?void 0:n.ar_footer)||"",m=(o||[]).map((e=>({icon:N[(e.icon_type||"").toLowerCase()]||T.__w,title:l?e.en_title||"":e.ar_title||"",desc:l?e.en_description||"":e.ar_description||""}))).filter((e=>e.title||e.desc));return{title:a,subtitle:s,storyTitle:d,story:c,valuesTitle:u,values:m.length?m:(null===(r=E[e])||void 0===r?void 0:r.values)||E.en.values,footer:p||(null===(i=E[e])||void 0===i?void 0:i.footer)||E.en.footer}}(c,d);if((0,i.useEffect)((()=>("about"===t&&(document.body.style.overflow="hidden"),()=>{document.body.style.overflow=""})),[t]),"about"!==t)return null;const M=()=>r(null);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(p,{onClick:M}),(0,W.jsxs)(m,{$rtl:u,children:[(0,W.jsx)(h,{$rtl:u,onClick:M,"aria-label":"Close"}),(0,W.jsxs)(g,{children:[(0,W.jsxs)(x,{children:[(0,W.jsx)(v,{children:(0,W.jsx)(f,{children:O.title})}),(0,W.jsx)(b,{children:O.subtitle}),(0,W.jsx)(y,{})]}),(0,W.jsxs)(w,{$delay:.25,children:[(0,W.jsx)(j,{children:O.storyTitle}),(0,W.jsx)(_,{children:(()=>{const e=O.story||"",t=e.split(/\n\n+|\n/).map((e=>e.trim())).filter(Boolean);return 0===t.length&&e.trim()?(0,W.jsx)(A,{children:e.trim()}):t.map(((e,t)=>(0,W.jsx)(A,{children:e},t)))})()})]}),(0,W.jsxs)(w,{$delay:.35,children:[(0,W.jsx)(j,{children:O.valuesTitle}),(0,W.jsx)($,{children:O.values.map(((e,t)=>{const r=e.icon;return(0,W.jsxs)(k,{children:[(0,W.jsx)(C,{children:(0,W.jsx)(r,{})}),(0,W.jsx)(S,{children:e.title}),(0,W.jsx)(z,{children:e.desc})]},t)}))})]}),(0,W.jsx)(I,{children:O.footer})]})]})]})}},5633:(e,t,r)=>{r.d(t,{A:()=>s});r(82483);var i=r(52891),n=r(65470),o=r(41190),l=r(42103),a=r(56723);function s(e){let{macros:t,activeLanguage:r="en"}=e;const s=(0,o.DP)(),d=(0,l.yO)((0,l.Rt)(t));if(0===d.length)return null;const c="ar"===r,u=(null===s||void 0===s?void 0:s.mainColor)||(null===s||void 0===s?void 0:s.maincolor)||"#a6ce39",p=(null===s||void 0===s?void 0:s.BoxTextColor)||(null===s||void 0===s?void 0:s.textColor)||"#1a1a1a",m=(null===s||void 0===s?void 0:s.borderColor)||"rgba(128,128,128,0.22)",h=(null===s||void 0===s?void 0:s.BoxColor)||"transparent";return(0,a.jsx)(i.A,{dir:c?"rtl":"ltr",sx:{width:"100%",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(68px, 1fr))",gap:"6px",margin:"8px 0"},children:d.map((e=>(0,a.jsxs)(i.A,{sx:{background:h,border:`1px solid ${m}`,borderRadius:"8px",padding:"6px 4px",textAlign:"center",minWidth:0},children:[(0,a.jsx)(n.A,{component:"div",sx:{fontSize:"12px",fontWeight:700,lineHeight:1.25,color:u,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(0,l.VP)(e)}),(0,a.jsx)(n.A,{component:"div",sx:{fontSize:"9px",fontWeight:600,marginTop:"2px",letterSpacing:"0.2px",color:p,opacity:.6,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(0,l.PC)(e,r)})]},e.id)))})}},42103:(e,t,r)=>{r.d(t,{Nw:()=>l,PC:()=>c,Rt:()=>a,VP:()=>u,Y7:()=>p,l9:()=>o,yO:()=>d});var i=r(70061);const n=1;function o(){return{version:n,items:[]}}function l(e){const t=((null===e||void 0===e?void 0:e.items)||[]).map((e=>{var t,r,n,o;return{...e,id:e.id||(0,i.A)(),labelEn:String(null!==(t=e.labelEn)&&void 0!==t?t:""),labelAr:String(null!==(r=e.labelAr)&&void 0!==r?r:""),value:String(null!==(n=e.value)&&void 0!==n?n:""),unit:String(null!==(o=e.unit)&&void 0!==o?o:""),showOnCard:Boolean(e.showOnCard)}}));let r=!1;for(const i of t)i.showOnCard&&(r?i.showOnCard=!1:r=!0);return{version:n,items:t}}function a(e){if(null==e||""===e)return o();let t=e;if("string"===typeof t){const e=t.trim();if(!e)return o();try{t=JSON.parse(e)}catch{return o()}}return t&&"object"===typeof t&&Array.isArray(t.items)?l(t):o()}function s(e){var t;if(!e)return!1;const r=Boolean((e.labelEn||"").trim()||(e.labelAr||"").trim()),i=Boolean(String(null!==(t=e.value)&&void 0!==t?t:"").trim());return r&&i}function d(e){return((null===e||void 0===e?void 0:e.items)||[]).filter(s)}function c(e,t){const r=((null===e||void 0===e?void 0:e.labelEn)||"").trim(),i=((null===e||void 0===e?void 0:e.labelAr)||"").trim();return"ar"===t?i||r:r||i}function u(e){var t;const r=String(null!==(t=null===e||void 0===e?void 0:e.value)&&void 0!==t?t:"").trim(),i=((null===e||void 0===e?void 0:e.unit)||"").trim();return r?i?`${r} ${i}`:r:""}function p(e){const t=l(e);return t.items=t.items.filter(s),0===t.items.length?null:JSON.stringify(t)}},59162:(e,t,r)=>{r.d(t,{A:()=>u});var i=r(82483),n=r(52891),o=r(65470),l=r(41190),a=r(405),s=r(73556),d=r(45745),c=r(56723);function u(e){var t,r,u;let{options:p,formData:m,setFormData:h,formErrors:g={},activeLanguage:x,basePrice:v,onPriceChange:f,onUserSizeChange:b}=e;const y=(0,l.DP)(),w=(0,s.jB)(m)?m:(0,s.KE)(),j="ar"===x,_=(null===y||void 0===y?void 0:y.mainColor)||(null===y||void 0===y?void 0:y.maincolor)||"#a6ce39",A=(null===y||void 0===y?void 0:y.popupbackgroundColor)||"#ffffff",$=(null===y||void 0===y?void 0:y.popupTextColor)||(null===y||void 0===y?void 0:y.textColor)||"#333333",k=_+"12",C=_+"40",S=(w.addonIds||[]).slice().sort().join(","),z=(w.removalIds||[]).slice().sort().join(","),I=w.groups?JSON.stringify(w.groups):"";(0,i.useEffect)((()=>{const e=(0,a.$)(v,p,w);f(e)}),[v,p,w.sizeId,S,z,I]);const T=(e,t,r)=>{null===b||void 0===b||b(),h((i=>(0,s.Nr)(i,e,t,r)))},W=e=>j?e.labelAr||e.labelEn:e.labelEn||e.labelAr,N=e=>{const t=Number(e);return t&&0!==t?t>0?`+${t}`:`${t}`:null},E=e=>{let{children:t}=e;return(0,c.jsxs)(n.A,{sx:{display:"flex",alignItems:"center",gap:1,mb:1.5},children:[(0,c.jsx)(n.A,{sx:{width:3,height:16,borderRadius:1,bgcolor:_}}),(0,c.jsx)(o.A,{sx:{fontSize:12,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:$,opacity:.7},children:t})]})};return(0,c.jsxs)(n.A,{sx:{width:"100%",mt:2,mb:1},children:[(null===p||void 0===p||null===(t=p.sizes)||void 0===t?void 0:t.length)>0&&(0,c.jsxs)(n.A,{sx:{mb:3},children:[(0,c.jsx)(E,{children:j?"\u0627\u0644\u062d\u062c\u0645":"Size"}),(0,c.jsx)(n.A,{sx:{display:"flex",flexWrap:"wrap",gap:1},children:p.sizes.map((e=>{const t=w.sizeId===e.id;return(0,c.jsx)(n.A,{onClick:()=>{null===b||void 0===b||b(),h((t=>({...(0,s.jB)(t)?t:(0,s.KE)(),sizeId:e.id})))},sx:{display:"flex",alignItems:"center",gap:.8,px:2,py:1,borderRadius:"12px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${t?_:C}`,bgcolor:t?_:k,color:t?A:$,boxShadow:t?`0 2px 8px ${_}30`:"none","&:hover":{borderColor:_,bgcolor:t?_:_+"1A"}},children:(0,c.jsx)(o.A,{sx:{fontSize:13,fontWeight:600},children:W(e)})},e.id)}))}),g.size&&(0,c.jsx)(o.A,{variant:"caption",color:"error",sx:{mt:.5,display:"block"},children:j?"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062d\u062c\u0645":"Please select a size"})]}),(null===p||void 0===p||null===(r=p.addons)||void 0===r?void 0:r.length)>0&&(0,c.jsxs)(n.A,{sx:{mb:3},children:[(0,c.jsx)(E,{children:j?"\u0625\u0636\u0627\u0641\u0627\u062a":"Add-ons"}),(0,c.jsx)(n.A,{sx:{display:"flex",flexDirection:"column",gap:.8},children:p.addons.map((e=>{const t=(w.addonIds||[]).includes(e.id),r=N(e.priceModifier);return(0,c.jsxs)(n.A,{onClick:()=>{null===b||void 0===b||b(),h((t=>{const r=(0,s.jB)(t)?t:(0,s.KE)(),i=new Set(r.addonIds||[]);return i.has(e.id)?i.delete(e.id):i.add(e.id),{...r,addonIds:[...i]}}))},sx:{display:"flex",alignItems:"center",gap:1.5,px:1.5,py:1.2,borderRadius:"10px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${t?_:C}`,bgcolor:t?k:"transparent","&:hover":{borderColor:_}},children:[(0,c.jsx)(n.A,{sx:{width:22,height:22,borderRadius:"6px",border:`2px solid ${t?_:C}`,bgcolor:t?_:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s ease",flexShrink:0},children:t&&(0,c.jsx)(d.YrT,{size:14,color:A,strokeWidth:3})}),(0,c.jsx)(o.A,{sx:{flex:1,fontSize:14,fontWeight:t?600:400,color:$},children:W(e)}),r&&(0,c.jsx)(o.A,{sx:{fontSize:12,fontWeight:600,color:_,flexShrink:0},children:r})]},e.id)}))})]}),((null===p||void 0===p?void 0:p.groups)||[]).map((e=>{var t;const r=(null===(t=w.groups)||void 0===t?void 0:t[e.id])||{},i=Object.keys(r).filter((e=>r[e]>0)).length,l=e.required?j?"\u0645\u0637\u0644\u0648\u0628":"Required":e.max?j?`\u062d\u062a\u0649 ${e.max}`:`Up to ${e.max}`:null;return(0,c.jsxs)(n.A,{sx:{mb:3},children:[(0,c.jsxs)(E,{children:[W(e),l&&(0,c.jsxs)("span",{style:{marginInlineStart:8,opacity:.8,textTransform:"none",letterSpacing:0},children:["\xb7 ",l]})]}),"single"===e.type?(0,c.jsx)(n.A,{sx:{display:"flex",flexWrap:"wrap",gap:1},children:(e.items||[]).map((t=>{const r=(0,s.bj)(w,e.id,t.id)>0,i=N(t.priceModifier);return(0,c.jsxs)(n.A,{role:"button",tabIndex:0,onClick:()=>T(e,t,r&&!e.required?0:1),sx:{display:"flex",alignItems:"center",gap:.8,px:2,py:1,borderRadius:"12px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${r?_:C}`,bgcolor:r?_:k,color:r?A:$},children:[(0,c.jsx)(o.A,{sx:{fontSize:13,fontWeight:600},children:W(t)}),i&&(0,c.jsx)(o.A,{sx:{fontSize:11,fontWeight:600,opacity:.85},children:i})]},t.id)}))}):(0,c.jsx)(n.A,{sx:{display:"flex",flexDirection:"column",gap:.8},children:(e.items||[]).map((t=>{const r=(0,s.bj)(w,e.id,t.id),l=N(t.priceModifier),a=(Number(t.maxQty)||1)>1,u=!r&&e.max&&i>=e.max;return(0,c.jsxs)(n.A,{onClick:a?void 0:()=>!u&&T(e,t,r?0:1),sx:{display:"flex",alignItems:"center",gap:1.5,px:1.5,py:1.2,borderRadius:"10px",cursor:a?"default":u?"not-allowed":"pointer",opacity:u?.5:1,border:`1.5px solid ${r?_:C}`,bgcolor:r?k:"transparent"},children:[!a&&(0,c.jsx)(n.A,{sx:{width:22,height:22,borderRadius:"6px",flexShrink:0,border:`2px solid ${r?_:C}`,bgcolor:r?_:"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:r>0&&(0,c.jsx)(d.YrT,{size:14,color:A,strokeWidth:3})}),(0,c.jsx)(o.A,{sx:{flex:1,fontSize:14,fontWeight:r?600:400,color:$},children:W(t)}),l&&(0,c.jsx)(o.A,{sx:{fontSize:12,fontWeight:600,color:_,flexShrink:0},children:l}),a&&(0,c.jsxs)(n.A,{sx:{display:"flex",alignItems:"center",gap:.5,flexShrink:0},children:[(0,c.jsx)(n.A,{component:"button",type:"button","aria-label":j?"\u0623\u0642\u0644":"Less",disabled:!r,onClick:()=>T(e,t,r-1),sx:{width:28,height:28,borderRadius:"50%",border:`1.5px solid ${C}`,bgcolor:"transparent",color:$,display:"grid",placeItems:"center",cursor:r?"pointer":"not-allowed",opacity:r?1:.4},children:(0,c.jsx)(d.QLg,{size:14})}),(0,c.jsx)(o.A,{sx:{minWidth:18,textAlign:"center",fontWeight:700,color:$},children:r}),(0,c.jsx)(n.A,{component:"button",type:"button","aria-label":j?"\u0623\u0643\u062b\u0631":"More",disabled:r>=(Number(t.maxQty)||1)||u,onClick:()=>T(e,t,r+1),sx:{width:28,height:28,borderRadius:"50%",border:0,bgcolor:_,color:A,display:"grid",placeItems:"center",cursor:"pointer","&:disabled":{opacity:.4,cursor:"not-allowed"}},children:(0,c.jsx)(d.GGD,{size:14})})]})]},t.id)}))}),g[`group_${e.id}`]&&(0,c.jsx)(o.A,{variant:"caption",color:"error",sx:{mt:.5,display:"block"},children:j?"\u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631":"Please make a choice"})]},e.id)})),(null===p||void 0===p||null===(u=p.removals)||void 0===u?void 0:u.length)>0&&(0,c.jsxs)(n.A,{sx:{mb:1},children:[(0,c.jsx)(E,{children:j?"\u0625\u0632\u0627\u0644\u0629":"Remove"}),(0,c.jsx)(n.A,{sx:{display:"flex",flexWrap:"wrap",gap:.8},children:p.removals.map((e=>{const t=(w.removalIds||[]).includes(e.id);return(0,c.jsxs)(n.A,{onClick:()=>{null===b||void 0===b||b(),h((t=>{const r=(0,s.jB)(t)?t:(0,s.KE)(),i=new Set(r.removalIds||[]);return i.has(e.id)?i.delete(e.id):i.add(e.id),{...r,removalIds:[...i]}}))},sx:{display:"flex",alignItems:"center",gap:.8,px:1.5,py:.8,borderRadius:"8px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${t?"#ef4444":C}`,bgcolor:t?"#fef2f2":"transparent","&:hover":{borderColor:t?"#ef4444":_}},children:[(0,c.jsx)(n.A,{sx:{width:18,height:18,borderRadius:"4px",border:`2px solid ${t?"#ef4444":C}`,bgcolor:t?"#ef4444":"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s ease",flexShrink:0},children:t&&(0,c.jsx)(d.yGN,{size:12,color:"#fff",strokeWidth:3})}),(0,c.jsx)(o.A,{sx:{fontSize:13,fontWeight:t?500:400,color:t?"#ef4444":$,textDecoration:t?"line-through":"none",opacity:t?.8:1},children:W(e)})]},e.id)}))})]})]})}},405:(e,t,r)=>{r.d(t,{$:()=>n});var i=r(73556);function n(e,t,r){var n;const o=r||(0,i.KE)(),l=parseFloat(e)||0;let a=l;if(null!==t&&void 0!==t&&null!==(n=t.sizes)&&void 0!==n&&n.length&&o.sizeId){const e=t.sizes.find((e=>e.id===o.sizeId));e&&(a=function(e,t){const r=parseFloat(e)||0;if(!t)return r;const i=Number(t.priceModifier);return Number.isNaN(i)?r:"absolute"===t.priceMode?i:r+i}(l,e))}let s=0;(o.addonIds||[]).forEach((e=>{var r;const i=null===t||void 0===t||null===(r=t.addons)||void 0===r?void 0:r.find((t=>t.id===e));i&&(s+=Number(i.priceModifier)||0)}));let d=0;o.groups&&Array.isArray(null===t||void 0===t?void 0:t.groups)&&Object.entries(o.groups).forEach((e=>{let[r,i]=e;const n=t.groups.find((e=>e.id===r));n&&i&&Object.entries(i).forEach((e=>{let[t,r]=e;const i=(n.items||[]).find((e=>e.id===t));if(!i)return;const o=Math.max(0,Math.min(Number(i.maxQty)||1,Math.floor(Number(r)||0)));d+=(Number(i.priceModifier)||0)*o}))}));const c=a+s+d;return c%1!==0?c.toFixed(2):c.toFixed(0)}},81926:(e,t,r)=>{r.r(t),r.d(t,{trackAddToCart:()=>h,trackCheckoutStart:()=>g,trackEvent:()=>u,trackItemView:()=>m,trackOrderPlaced:()=>v,trackPageView:()=>p,trackSearch:()=>x,trackVisit:()=>c});var i=r(7763);const n="https://api.menugic.com",o=()=>{let e=localStorage.getItem("menugic_visitor_id");return e||(e=`visitor_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,localStorage.setItem("menugic_visitor_id",e)),e},l=()=>{let e=sessionStorage.getItem("menugic_session_id");return e||(e=`session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,sessionStorage.setItem("menugic_session_id",e)),e},a=()=>{const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"},s={},d=e=>!!s[e]||(s[e]=!0,!1),c=async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(!d(`visit_${e}`))try{const r=(()=>{const e=new URLSearchParams(window.location.search),t=e.get("utm_source"),r=e.get("utm_medium"),i=e.get("utm_campaign");if("true"===e.get("qr")||"qr"===e.get("source"))return{source:"QR",medium:r||null,campaign:i||null,utm_source:t,utm_medium:r,utm_campaign:i};const n=document.referrer;if(n)try{const e=new URL(n).hostname.toLowerCase();if(e.includes("instagram.com"))return{source:"Instagram",medium:r||"social",campaign:i||null,utm_source:t||"instagram",utm_medium:r||"social",utm_campaign:i};if(e.includes("facebook.com"))return{source:"Facebook",medium:r||"social",campaign:i||null,utm_source:t||"facebook",utm_medium:r||"social",utm_campaign:i};if(e.includes("tiktok.com"))return{source:"TikTok",medium:r||"social",campaign:i||null,utm_source:t||"tiktok",utm_medium:r||"social",utm_campaign:i};if(e.includes("google.com")||e.includes("google."))return{source:"Google",medium:r||"organic",campaign:i||null,utm_source:t||"google",utm_medium:r||"organic",utm_campaign:i};if(e.includes("whatsapp.com")||e.includes("wa.me"))return{source:"WhatsApp",medium:r||"messaging",campaign:i||null,utm_source:t||"whatsapp",utm_medium:r||"messaging",utm_campaign:i}}catch(o){}return{source:t||"Direct",medium:r||null,campaign:i||null,utm_source:t,utm_medium:r,utm_campaign:i}})(),i=o(),s={restaurant_id:e,branch_id:t,session_id:l(),visitor_id:i,source:r.source,medium:r.medium,campaign:r.campaign,utm_source:r.utm_source,utm_medium:r.utm_medium,utm_campaign:r.utm_campaign,landing_page:window.location.pathname,device_type:a(),language:navigator.language||navigator.userLanguage||"en",referrer:document.referrer||null};fetch(`${n}/analytics/track/visit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}).catch((e=>console.error("Error tracking visit:",e)))}catch(r){console.error("Error in trackVisit:",r)}},u=async function(e,t){let{branchId:r=null,productId:i=null,categoryId:a=null,orderId:s=null,orderType:d=null,revenue:c=null,quantity:u=null,metadata:p=null}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{const m=o(),h={restaurant_id:e,branch_id:r,session_id:l(),visitor_id:m,event_type:t,product_id:i,category_id:a,order_id:s,order_type:d,revenue:c,quantity:u,metadata:p};fetch(`${n}/analytics/track/event`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)}).catch((e=>{console.error("Error tracking event:",e)}))}catch(m){console.error("Error in trackEvent:",m)}},p=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;d(`pageview_${e}`)||(u(e,"page_view",{branchId:t}),(0,i.y$)())},m=function(e,t,r){let n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{};u(e,"item_view",{branchId:arguments.length>3&&void 0!==arguments[3]?arguments[3]:null,productId:t,categoryId:r}),(0,i.KP)({productId:t,productName:n.name||"",price:n.price||0,category:n.category||""})},h=function(e,t,r){let n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1,o=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};u(e,"add_to_cart",{branchId:arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,productId:t,categoryId:r,quantity:n}),(0,i.Ku)({productId:t,productName:o.name||"",price:o.price||0,quantity:n})},g=function(e){let t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};u(e,"checkout_start",{branchId:arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,orderType:arguments.length>2&&void 0!==arguments[2]?arguments[2]:null}),(0,i.PU)({items:t.items||[],totalValue:t.totalValue||0})},x=function(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;!t||t.trim().length<2||u(e,"search",{searchQuery:t.trim().toLowerCase(),resultsCount:r})},v=function(e,t,r,n){let o=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;u(e,"order_placed",{branchId:arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,orderId:t,orderType:r,revenue:n,metadata:o}),(0,i.r0)({orderId:t,items:(null===o||void 0===o?void 0:o.items)||[],totalValue:n||0})}},7966:(e,t,r)=>{r.d(t,{Hc:()=>a,QT:()=>s,_M:()=>l,tb:()=>d,u0:()=>o});const i=[{id:"cod",icon:"\ud83d\udcb5",label:{en:"Cash",ar:"\u0646\u0642\u062f\u0627\u064b"},deliveryLabel:{en:"Cash on delivery",ar:"\u0627\u0644\u062f\u0641\u0639 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645"}},{id:"omt",icon:"\ud83c\udfe6",label:{en:"OMT",ar:"OMT"}},{id:"whish",icon:"\ud83d\udcf1",label:{en:"Whish",ar:"Whish"}},{id:"visa",icon:"\ud83d\udcb3",label:{en:"Visa",ar:"\u0641\u064a\u0632\u0627"},hint:{en:"Card on pickup",ar:"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645"},deliveryHint:{en:"Card on delivery",ar:"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644"}}],n=e=>{const t=null===e||void 0===e?void 0:e.features;if(!t)return{};if("object"===typeof t)return t;try{return JSON.parse(t)||{}}catch{return{}}};function o(e){const t=n(e);if(!0===t.online_payment)return[];const r=t.checkout_payment_methods;return Array.isArray(r)?i.filter((e=>r.includes(e.id))):[]}function l(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";const n=i.find((t=>t.id===e));if(!n)return"";const o="ar"===t?"ar":"en";return("Delivery"===r&&n.deliveryLabel?n.deliveryLabel:n.label)[o]}function a(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";const n=i.find((t=>t.id===e));if(!n)return"";const o="ar"===t?"ar":"en",l="Delivery"===r&&n.deliveryHint?n.deliveryHint:n.hint;return l?l[o]:""}function s(e,t){if(!e)return{};const r=l(e,"en",t);return r?{paymentMethod:r,paymentMethodAr:l(e,"ar",t)}:{}}function d(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en";const r=n(e);if(!0!==r.announcement_enabled)return"";const i=(r.announcement_en||"").trim(),o=(r.announcement_ar||"").trim();return"ar"===t?o||i:i||o}},70268:(e,t,r)=>{r.d(t,{gO:()=>o,wU:()=>n,zV:()=>l});const i=e=>`menugic_customer_token_${e||"default"}`,n=e=>{try{return localStorage.getItem(i(e))||""}catch{return""}},o=(e,t)=>{try{t?localStorage.setItem(i(e),t):localStorage.removeItem(i(e))}catch{}(e=>{try{"undefined"!==typeof window&&window.dispatchEvent(new CustomEvent("menugic-customer-auth",{detail:{restaurantName:e||""}}))}catch{}})(e)},l=e=>{o(e,null)}},58821:(e,t,r)=>{r.d(t,{V:()=>i});const i=e=>e?e.startsWith("http://")||e.startsWith("https://")?e:`https://storage.googleapis.com/menugic-images/${e}`:""}}]);
//# sourceMappingURL=9979.b27ffb9a.chunk.js.map
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[4319],{27470:(e,t,r)=>{r.d(t,{MV:()=>n,nE:()=>l});r(82483);var i=r(35979),o=r(56723);const n=e=>{let{lang:t,style:r,className:n}=e;return(0,o.jsx)("span",{className:n,dir:String(t||"").startsWith("ar")?"rtl":"ltr",style:{display:"inline-block",padding:"2px 8px",borderRadius:999,fontSize:11,fontWeight:600,lineHeight:1.5,whiteSpace:"nowrap",background:"rgba(0,0,0,0.65)",color:"#fff",letterSpacing:.2,verticalAlign:"middle",...r},children:(0,i.YO)(t)})},l=e=>{let{lang:t,style:r,className:n}=e;return(0,o.jsx)("div",{className:n,dir:String(t||"").startsWith("ar")?"rtl":"ltr",style:{width:"100%",padding:"40px 16px",textAlign:"center",fontSize:15,opacity:.75,gridColumn:"1 / -1",...r},children:(0,i.RM)(t)})}},38495:(e,t,r)=>{r.d(t,{A:()=>E});var i=r(82483),o=r(91965),n=r(93376),l=r(41190),a=r(10448);const s=l.i7`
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
`,p=l.i7`
  0% { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0); }
`,x=l.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1699;
  animation: ${s} 0.35s ease-out forwards;
  pointer-events: auto;
`,u=l.Ay.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 94%;
  max-width: 720px;
  /* Fit all phone heights: use min() so small screens get top/bottom margin and content scrolls */
  max-height: min(
    calc(100dvh - env(safe-area-inset-top, 0) - env(safe-area-inset-bottom, 0) - 24px),
    calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top, 0) - env(safe-area-inset-bottom, 0) - 24px)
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
    max-height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 32px);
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
`,m=l.Ay.div`
  text-align: center;
  margin-bottom: 32px;
  animation: ${p} 0.5s ease-out 0.1s both;
`,f=l.Ay.h1`
  font-size: clamp(28px, 5vw, 38px);
  font-weight: 700;
  margin: 0 0 8px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  letter-spacing: -0.02em;
  line-height: 1.15;
`,v=l.Ay.span`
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
`,A=l.Ay.section`
  margin-bottom: 28px;
  animation: ${p} 0.5s ease-out both;
  animation-delay: ${e=>{var t;return(null!==(t=e.$delay)&&void 0!==t?t:.2)+"s"}};
`,j=l.Ay.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#2563eb"}};
  margin: 0 0 12px;
  letter-spacing: 0.02em;
`,w=(l.Ay.p`
  font-size: 15px;
  line-height: 1.65;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"ee":"#333"}};
  margin: 0;
`,l.Ay.div`
  font-size: 15px;
  line-height: 1.65;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"ee":"#333"}};
`),k=l.Ay.p`
  margin: 0 0 1em;
  font-size: inherit;
  line-height: inherit;
  color: inherit;

  &:last-child {
    margin-bottom: 0;
  }
`,C=l.Ay.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 16px;

  @media (min-width: 480px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
`,z=l.Ay.div`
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
`,$=l.Ay.div`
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
`,_=l.Ay.span`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  display: block;
  margin-bottom: 4px;
`,S=l.Ay.span`
  font-size: 12px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"aa":"#666"}};
  line-height: 1.4;
`,W=l.Ay.div`
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"20":"rgba(0,0,0,0.08)"}};
  text-align: center;
  font-size: 12px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?e.theme.textColor+"99":"#888"}};
`;var I=r(71481),T=r(56723);const R={heart:I.Mbv,leaf:I.sHz,users:I.YXz,award:I.Z0L},L={en:{title:"About Us",subtitle:"Our story, values, and commitment to you",storyTitle:"Our Story",story:"We are passionate about bringing you the finest dining experience. From our kitchen to your table, we focus on quality ingredients, authentic recipes, and a welcoming atmosphere. Every dish tells a story of tradition and care.",valuesTitle:"What We Stand For",values:[{icon:I.Mbv,title:"Passion",desc:"Love in every recipe"},{icon:I.sHz,title:"Fresh",desc:"Quality ingredients daily"},{icon:I.YXz,title:"Community",desc:"Together at the table"},{icon:I.Z0L,title:"Excellence",desc:"Consistent quality"}],footer:"Thank you for being part of our journey."},ar:{title:"\u0645\u0646 \u0646\u062d\u0646",subtitle:"\u0642\u0635\u062a\u0646\u0627 \u0648\u0642\u064a\u0645\u0646\u0627 \u0648\u0627\u0644\u062a\u0632\u0627\u0645\u0646\u0627 \u062a\u062c\u0627\u0647\u0643\u0645",storyTitle:"\u0642\u0635\u062a\u0646\u0627",story:"\u0646\u062d\u0646 \u0646\u0624\u0645\u0646 \u0628\u062a\u0642\u062f\u064a\u0645 \u0623\u0641\u0636\u0644 \u062a\u062c\u0631\u0628\u0629 \u0637\u0639\u0627\u0645 \u0644\u0643\u0645. \u0645\u0646 \u0645\u0637\u0628\u062e\u0646\u0627 \u0625\u0644\u0649 \u0645\u0627\u0626\u062f\u062a\u0643\u0645\u060c \u0646\u0631\u0643\u0632 \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062a \u0627\u0644\u062c\u064a\u062f\u0629 \u0648\u0627\u0644\u0648\u0635\u0641\u0627\u062a \u0627\u0644\u0623\u0635\u064a\u0644\u0629 \u0648\u0627\u0644\u062c\u0648 \u0627\u0644\u062a\u0631\u062d\u064a\u0628\u064a. \u0643\u0644 \u0637\u0628\u0642 \u064a\u062d\u0643\u064a \u0642\u0635\u0629 \u0645\u0646 \u0627\u0644\u062a\u0642\u0627\u0644\u064a\u062f \u0648\u0627\u0644\u0627\u0647\u062a\u0645\u0627\u0645.",valuesTitle:"\u0645\u0627 \u0646\u0624\u0645\u0646 \u0628\u0647",values:[{icon:I.Mbv,title:"\u0627\u0644\u0634\u063a\u0641",desc:"\u062d\u0628 \u0641\u064a \u0643\u0644 \u0648\u0635\u0641\u0629"},{icon:I.sHz,title:"\u0627\u0644\u0637\u0627\u0632\u062c\u0629",desc:"\u0645\u0643\u0648\u0646\u0627\u062a \u064a\u0648\u0645\u064a\u0629 \u0645\u062a\u0645\u064a\u0632\u0629"},{icon:I.YXz,title:"\u0627\u0644\u0645\u062c\u062a\u0645\u0639",desc:"\u0645\u0639\u0627\u064b \u0639\u0644\u0649 \u0627\u0644\u0645\u0627\u0626\u062f\u0629"},{icon:I.Z0L,title:"\u0627\u0644\u062a\u0645\u064a\u0632",desc:"\u062c\u0648\u062f\u0629 \u0645\u062a\u0633\u0642\u0629"}],footer:"\u0634\u0643\u0631\u0627\u064b \u0644\u0643\u0648\u0646\u0643\u0645 \u062c\u0632\u0621\u0627\u064b \u0645\u0646 \u0631\u062d\u0644\u062a\u0646\u0627."}};function E(e){let{showPopup:t,popupHandler:r}=e;const{restaurantName:l}=(0,n.g)(),a=window.location.hostname.split(".")[0],s="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:l,d=(0,o.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[s]})),c=(0,o.d4)((e=>{var t,r;return(null===(t=e.restaurant)||void 0===t||null===(r=t[s])||void 0===r?void 0:r.activeLanguage)||"en"})),p="ar"===c,E=function(e,t){var r,i;const o=null===t||void 0===t?void 0:t.aboutUs,n=null===t||void 0===t?void 0:t.aboutUsValues,l="en"===e;if(!o&&!(n&&n.length>0))return L[e]||L.en;const a=l?(null===o||void 0===o?void 0:o.en_title)||"About Us":(null===o||void 0===o?void 0:o.ar_title)||"\u0645\u0646 \u0646\u062d\u0646",s=l?(null===o||void 0===o?void 0:o.en_subtitle)||"":(null===o||void 0===o?void 0:o.ar_subtitle)||"",d=l?(null===o||void 0===o?void 0:o.en_story_title)||"Our Story":(null===o||void 0===o?void 0:o.ar_story_title)||"\u0642\u0635\u062a\u0646\u0627",c=l?(null===o||void 0===o?void 0:o.en_story)||"":(null===o||void 0===o?void 0:o.ar_story)||"",p=l?(null===o||void 0===o?void 0:o.en_values_title)||"What We Stand For":(null===o||void 0===o?void 0:o.ar_values_title)||"\u0645\u0627 \u0646\u0624\u0645\u0646 \u0628\u0647",x=l?(null===o||void 0===o?void 0:o.en_footer)||"":(null===o||void 0===o?void 0:o.ar_footer)||"",u=(n||[]).map((e=>({icon:R[(e.icon_type||"").toLowerCase()]||I.__w,title:l?e.en_title||"":e.ar_title||"",desc:l?e.en_description||"":e.ar_description||""}))).filter((e=>e.title||e.desc));return{title:a,subtitle:s,storyTitle:d,story:c,valuesTitle:p,values:u.length?u:(null===(r=L[e])||void 0===r?void 0:r.values)||L.en.values,footer:x||(null===(i=L[e])||void 0===i?void 0:i.footer)||L.en.footer}}(c,d);if((0,i.useEffect)((()=>("about"===t&&(document.body.style.overflow="hidden"),()=>{document.body.style.overflow=""})),[t]),"about"!==t)return null;const N=()=>r(null);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(x,{onClick:N}),(0,T.jsxs)(u,{$rtl:p,children:[(0,T.jsx)(h,{$rtl:p,onClick:N,"aria-label":"Close"}),(0,T.jsxs)(g,{children:[(0,T.jsxs)(m,{children:[(0,T.jsx)(f,{children:(0,T.jsx)(v,{children:E.title})}),(0,T.jsx)(b,{children:E.subtitle}),(0,T.jsx)(y,{})]}),(0,T.jsxs)(A,{$delay:.25,children:[(0,T.jsx)(j,{children:E.storyTitle}),(0,T.jsx)(w,{children:(()=>{const e=E.story||"",t=e.split(/\n\n+|\n/).map((e=>e.trim())).filter(Boolean);return 0===t.length&&e.trim()?(0,T.jsx)(k,{children:e.trim()}):t.map(((e,t)=>(0,T.jsx)(k,{children:e},t)))})()})]}),(0,T.jsxs)(A,{$delay:.35,children:[(0,T.jsx)(j,{children:E.valuesTitle}),(0,T.jsx)(C,{children:E.values.map(((e,t)=>{const r=e.icon;return(0,T.jsxs)(z,{children:[(0,T.jsx)($,{children:(0,T.jsx)(r,{})}),(0,T.jsx)(_,{children:e.title}),(0,T.jsx)(S,{children:e.desc})]},t)}))})]}),(0,T.jsx)(W,{children:E.footer})]})]})]})}},59162:(e,t,r)=>{r.d(t,{A:()=>p});var i=r(82483),o=r(52891),n=r(65470),l=r(41190),a=r(405),s=r(73556),d=r(45745),c=r(56723);function p(e){var t,r,p;let{options:x,formData:u,setFormData:h,formErrors:g={},activeLanguage:m,basePrice:f,onPriceChange:v,onUserSizeChange:b}=e;const y=(0,l.DP)(),A=(0,s.jB)(u)?u:(0,s.KE)(),j="ar"===m,w=(null===y||void 0===y?void 0:y.mainColor)||(null===y||void 0===y?void 0:y.maincolor)||"#a6ce39",k=(null===y||void 0===y?void 0:y.popupbackgroundColor)||"#ffffff",C=(null===y||void 0===y?void 0:y.popupTextColor)||(null===y||void 0===y?void 0:y.textColor)||"#333333",z=w+"12",$=w+"40",_=(A.addonIds||[]).slice().sort().join(","),S=(A.removalIds||[]).slice().sort().join(","),W=A.groups?JSON.stringify(A.groups):"";(0,i.useEffect)((()=>{const e=(0,a.$)(f,x,A);v(e)}),[f,x,A.sizeId,_,S,W]);const I=(e,t,r)=>{null===b||void 0===b||b(),h((i=>(0,s.Nr)(i,e,t,r)))},T=e=>j?e.labelAr||e.labelEn:e.labelEn||e.labelAr,R=e=>{const t=Number(e);return t&&0!==t?t>0?`+${t}`:`${t}`:null},L=e=>{let{children:t}=e;return(0,c.jsxs)(o.A,{sx:{display:"flex",alignItems:"center",gap:1,mb:1.5},children:[(0,c.jsx)(o.A,{sx:{width:3,height:16,borderRadius:1,bgcolor:w}}),(0,c.jsx)(n.A,{sx:{fontSize:12,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:C,opacity:.7},children:t})]})};return(0,c.jsxs)(o.A,{sx:{width:"100%",mt:2,mb:1},children:[(null===x||void 0===x||null===(t=x.sizes)||void 0===t?void 0:t.length)>0&&(0,c.jsxs)(o.A,{sx:{mb:3},children:[(0,c.jsx)(L,{children:j?"\u0627\u0644\u062d\u062c\u0645":"Size"}),(0,c.jsx)(o.A,{sx:{display:"flex",flexWrap:"wrap",gap:1},children:x.sizes.map((e=>{const t=A.sizeId===e.id;return(0,c.jsx)(o.A,{onClick:()=>{null===b||void 0===b||b(),h((t=>({...(0,s.jB)(t)?t:(0,s.KE)(),sizeId:e.id})))},sx:{display:"flex",alignItems:"center",gap:.8,px:2,py:1,borderRadius:"12px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${t?w:$}`,bgcolor:t?w:z,color:t?k:C,boxShadow:t?`0 2px 8px ${w}30`:"none","&:hover":{borderColor:w,bgcolor:t?w:w+"1A"}},children:(0,c.jsx)(n.A,{sx:{fontSize:13,fontWeight:600},children:T(e)})},e.id)}))}),g.size&&(0,c.jsx)(n.A,{variant:"caption",color:"error",sx:{mt:.5,display:"block"},children:j?"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062d\u062c\u0645":"Please select a size"})]}),(null===x||void 0===x||null===(r=x.addons)||void 0===r?void 0:r.length)>0&&(0,c.jsxs)(o.A,{sx:{mb:3},children:[(0,c.jsx)(L,{children:j?"\u0625\u0636\u0627\u0641\u0627\u062a":"Add-ons"}),(0,c.jsx)(o.A,{sx:{display:"flex",flexDirection:"column",gap:.8},children:x.addons.map((e=>{const t=(A.addonIds||[]).includes(e.id),r=R(e.priceModifier);return(0,c.jsxs)(o.A,{onClick:()=>{null===b||void 0===b||b(),h((t=>{const r=(0,s.jB)(t)?t:(0,s.KE)(),i=new Set(r.addonIds||[]);return i.has(e.id)?i.delete(e.id):i.add(e.id),{...r,addonIds:[...i]}}))},sx:{display:"flex",alignItems:"center",gap:1.5,px:1.5,py:1.2,borderRadius:"10px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${t?w:$}`,bgcolor:t?z:"transparent","&:hover":{borderColor:w}},children:[(0,c.jsx)(o.A,{sx:{width:22,height:22,borderRadius:"6px",border:`2px solid ${t?w:$}`,bgcolor:t?w:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s ease",flexShrink:0},children:t&&(0,c.jsx)(d.YrT,{size:14,color:k,strokeWidth:3})}),(0,c.jsx)(n.A,{sx:{flex:1,fontSize:14,fontWeight:t?600:400,color:C},children:T(e)}),r&&(0,c.jsx)(n.A,{sx:{fontSize:12,fontWeight:600,color:w,flexShrink:0},children:r})]},e.id)}))})]}),((null===x||void 0===x?void 0:x.groups)||[]).map((e=>{var t;const r=(null===(t=A.groups)||void 0===t?void 0:t[e.id])||{},i=Object.keys(r).filter((e=>r[e]>0)).length,l=e.required?j?"\u0645\u0637\u0644\u0648\u0628":"Required":e.max?j?`\u062d\u062a\u0649 ${e.max}`:`Up to ${e.max}`:null;return(0,c.jsxs)(o.A,{sx:{mb:3},children:[(0,c.jsxs)(L,{children:[T(e),l&&(0,c.jsxs)("span",{style:{marginInlineStart:8,opacity:.8,textTransform:"none",letterSpacing:0},children:["\xb7 ",l]})]}),"single"===e.type?(0,c.jsx)(o.A,{sx:{display:"flex",flexWrap:"wrap",gap:1},children:(e.items||[]).map((t=>{const r=(0,s.bj)(A,e.id,t.id)>0,i=R(t.priceModifier);return(0,c.jsxs)(o.A,{role:"button",tabIndex:0,onClick:()=>I(e,t,r&&!e.required?0:1),sx:{display:"flex",alignItems:"center",gap:.8,px:2,py:1,borderRadius:"12px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${r?w:$}`,bgcolor:r?w:z,color:r?k:C},children:[(0,c.jsx)(n.A,{sx:{fontSize:13,fontWeight:600},children:T(t)}),i&&(0,c.jsx)(n.A,{sx:{fontSize:11,fontWeight:600,opacity:.85},children:i})]},t.id)}))}):(0,c.jsx)(o.A,{sx:{display:"flex",flexDirection:"column",gap:.8},children:(e.items||[]).map((t=>{const r=(0,s.bj)(A,e.id,t.id),l=R(t.priceModifier),a=(Number(t.maxQty)||1)>1,p=!r&&e.max&&i>=e.max;return(0,c.jsxs)(o.A,{onClick:a?void 0:()=>!p&&I(e,t,r?0:1),sx:{display:"flex",alignItems:"center",gap:1.5,px:1.5,py:1.2,borderRadius:"10px",cursor:a?"default":p?"not-allowed":"pointer",opacity:p?.5:1,border:`1.5px solid ${r?w:$}`,bgcolor:r?z:"transparent"},children:[!a&&(0,c.jsx)(o.A,{sx:{width:22,height:22,borderRadius:"6px",flexShrink:0,border:`2px solid ${r?w:$}`,bgcolor:r?w:"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:r>0&&(0,c.jsx)(d.YrT,{size:14,color:k,strokeWidth:3})}),(0,c.jsx)(n.A,{sx:{flex:1,fontSize:14,fontWeight:r?600:400,color:C},children:T(t)}),l&&(0,c.jsx)(n.A,{sx:{fontSize:12,fontWeight:600,color:w,flexShrink:0},children:l}),a&&(0,c.jsxs)(o.A,{sx:{display:"flex",alignItems:"center",gap:.5,flexShrink:0},children:[(0,c.jsx)(o.A,{component:"button",type:"button","aria-label":j?"\u0623\u0642\u0644":"Less",disabled:!r,onClick:()=>I(e,t,r-1),sx:{width:28,height:28,borderRadius:"50%",border:`1.5px solid ${$}`,bgcolor:"transparent",color:C,display:"grid",placeItems:"center",cursor:r?"pointer":"not-allowed",opacity:r?1:.4},children:(0,c.jsx)(d.QLg,{size:14})}),(0,c.jsx)(n.A,{sx:{minWidth:18,textAlign:"center",fontWeight:700,color:C},children:r}),(0,c.jsx)(o.A,{component:"button",type:"button","aria-label":j?"\u0623\u0643\u062b\u0631":"More",disabled:r>=(Number(t.maxQty)||1)||p,onClick:()=>I(e,t,r+1),sx:{width:28,height:28,borderRadius:"50%",border:0,bgcolor:w,color:k,display:"grid",placeItems:"center",cursor:"pointer","&:disabled":{opacity:.4,cursor:"not-allowed"}},children:(0,c.jsx)(d.GGD,{size:14})})]})]},t.id)}))}),g[`group_${e.id}`]&&(0,c.jsx)(n.A,{variant:"caption",color:"error",sx:{mt:.5,display:"block"},children:j?"\u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631":"Please make a choice"})]},e.id)})),(null===x||void 0===x||null===(p=x.removals)||void 0===p?void 0:p.length)>0&&(0,c.jsxs)(o.A,{sx:{mb:1},children:[(0,c.jsx)(L,{children:j?"\u0625\u0632\u0627\u0644\u0629":"Remove"}),(0,c.jsx)(o.A,{sx:{display:"flex",flexWrap:"wrap",gap:.8},children:x.removals.map((e=>{const t=(A.removalIds||[]).includes(e.id);return(0,c.jsxs)(o.A,{onClick:()=>{null===b||void 0===b||b(),h((t=>{const r=(0,s.jB)(t)?t:(0,s.KE)(),i=new Set(r.removalIds||[]);return i.has(e.id)?i.delete(e.id):i.add(e.id),{...r,removalIds:[...i]}}))},sx:{display:"flex",alignItems:"center",gap:.8,px:1.5,py:.8,borderRadius:"8px",cursor:"pointer",transition:"all 0.2s ease",border:`1.5px solid ${t?"#ef4444":$}`,bgcolor:t?"#fef2f2":"transparent","&:hover":{borderColor:t?"#ef4444":w}},children:[(0,c.jsx)(o.A,{sx:{width:18,height:18,borderRadius:"4px",border:`2px solid ${t?"#ef4444":$}`,bgcolor:t?"#ef4444":"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s ease",flexShrink:0},children:t&&(0,c.jsx)(d.yGN,{size:12,color:"#fff",strokeWidth:3})}),(0,c.jsx)(n.A,{sx:{fontSize:13,fontWeight:t?500:400,color:t?"#ef4444":C,textDecoration:t?"line-through":"none",opacity:t?.8:1},children:T(e)})]},e.id)}))})]})]})}},97563:(e,t,r)=>{r.d(t,{b5:()=>c});var i=r(3583);const o={ALLOWED_TAGS:["p","div","span","br","hr","b","strong","i","em","u","s","strike","del","ins","sub","sup","small","big","mark","font","ul","ol","li","h1","h2","h3","h4","h5","h6","blockquote","code","pre","a"],ALLOWED_ATTR:["style","class","dir","align","title","color","size","face","href","target","rel"],ALLOWED_URI_REGEXP:/^(?:https?:|mailto:|tel:)/i,ADD_URI_SAFE_ATTR:["target","rel","color","size","face","align","dir"],ALLOW_DATA_ATTR:!1,ALLOW_UNKNOWN_PROTOCOLS:!1},n=/url\s*\(|expression\s*\(|javascript:|vbscript:|behaviou?r\s*:|-moz-binding|@import|position\s*:\s*(fixed|sticky)/i,l=["noopener","noreferrer"];let a=null;const s=()=>a||("undefined"===typeof window?null:(a=(0,i.A)(window),a.addHook("uponSanitizeAttribute",((e,t)=>{if("style"===t.attrName){if(!n.test(t.attrValue))return;const e=(r=t.attrValue,String(r).split(";").filter((e=>e.trim()&&!n.test(e))).join(";"));e.trim()?t.attrValue=e:t.keepAttr=!1}var r})),a.addHook("afterSanitizeAttributes",(e=>{if("A"===e.nodeName){if(e.hasAttribute("target")){const t=e.getAttribute("target");"_blank"!==t&&"_self"!==t&&e.setAttribute("target","_blank")}if(e.hasAttribute("href")||e.hasAttribute("target")){const t=(e.getAttribute("rel")||"").split(/\s+/).filter(Boolean),r=l.filter((e=>!t.includes(e)));r.length&&e.setAttribute("rel",[...t,...r].join(" "))}}})),a)),d=e=>{const t=null==e?"":String(e);if(!t)return"";const r=s();return r?r.sanitize(t,o):t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")},c=e=>({__html:d(e)})}}]);
//# sourceMappingURL=4319.0b17d49b.chunk.js.map
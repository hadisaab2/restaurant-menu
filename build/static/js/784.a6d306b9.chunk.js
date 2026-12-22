"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[784],{85270:(e,t,r)=>{r.d(t,{A:()=>g});r(82483);var a=r(41190),n=r(42751),o=r(56723);const l={instagram:{Icon:n.ao$,label:"Instagram"},tiktok:{Icon:n.kkU,label:"TikTok"},facebook:{Icon:n.ok6,label:"Facebook"},whatsapp:{Icon:n.EcP,label:"WhatsApp"},twitter:{Icon:n.TCj,label:"X"},x:{Icon:n.TCj,label:"X"},youtube:{Icon:n.Vk6,label:"YouTube"},snapchat:{Icon:n.OHR,label:"Snapchat"}},i=e=>{const t=String(e||"").trim();let r=t.replace(/\D/g,"");return r?t.startsWith("+")||r.startsWith("961")?r:r.startsWith("00")?r.slice(2):(r.startsWith("0")&&(r=r.slice(1)),r.length<=8?`961${r}`:r):null},s=(e,t)=>{const r=String(t||"").trim();if(/^https?:\/\//i.test(r))return r;if("whatsapp"===e)return i(r)?`https://wa.me/${i(r)}`:null;const a=r.replace(/^@/,"");return a?"instagram"===e?`https://instagram.com/${a}`:"tiktok"===e?`https://www.tiktok.com/@${a}`:"facebook"===e?`https://facebook.com/${a}`:/\./.test(a)?`https://${a}`:null:null},c=a.Ay.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 6px 0 4px;
`,f=a.Ay.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
`,d=a.Ay.a`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #fff;
  color: var(--ink);
  border: 1px solid var(--line);
  box-shadow: 0 4px 12px -8px rgba(0, 0, 0, 0.35);
  transition: transform 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  svg { width: 19px; height: 19px; }
  &:hover { transform: translateY(-2px); color: var(--brand); border-color: var(--brand); }
  &:focus-visible { outline: 3px solid color-mix(in srgb, var(--brand) 40%, transparent); outline-offset: 2px; }
`,p=a.Ay.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  background: var(--brand);
  color: #fff;
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;
  box-shadow: 0 8px 18px -10px rgba(0, 0, 0, 0.5);
  svg { width: 15px; height: 15px; }
`,h=a.Ay.div`
  font-size: 12px;
  color: var(--muted);
  a { color: inherit; }
`;function g(e){let{contacts:t,lang:r,menuUrl:a="/",showMenu:g=!0}=e;const b="ar"===r,m=(t&&t.social||[]).map((e=>({...e,meta:l[e.platform]||{Icon:n.f35,label:e.platform},href:s(e.platform,e.link)}))).filter((e=>e.href)),u=(t&&t.branches||[])[0],w=m.some((e=>"whatsapp"===e.platform)),y=[];return u&&u.whatsapp&&!w&&i(u.whatsapp)&&y.push({key:"wa",href:`https://wa.me/${i(u.whatsapp)}`,Icon:n.EcP,label:"WhatsApp"}),u&&u.phone&&y.push({key:"tel",href:`tel:${String(u.phone).replace(/[^\d+]/g,"")}`,Icon:n.Cab,label:b?"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627":"Call us"}),u&&u.map&&y.push({key:"map",href:u.map,Icon:n.sIY,label:b?"\u0627\u0644\u0645\u0648\u0642\u0639":"Location"}),(0,o.jsxs)(c,{children:[g&&(0,o.jsxs)(p,{href:a,children:[(0,o.jsx)(n.xBk,{"aria-hidden":!0})," ",b?"\u0634\u0648\u0641 \u0627\u0644\u0645\u0646\u064a\u0648":"See our menu"]}),(m.length>0||y.length>0)&&(0,o.jsxs)(f,{children:[m.map((e=>{let{platform:t,href:r,meta:{Icon:a,label:n}}=e;return(0,o.jsx)(d,{href:r,target:"_blank",rel:"noopener noreferrer","aria-label":n,title:n,children:(0,o.jsx)(a,{"aria-hidden":!0})},t+r)})),y.map((e=>{let{key:t,href:r,Icon:a,label:n}=e;return(0,o.jsx)(d,{href:r,target:"tel"===t?void 0:"_blank",rel:"noopener noreferrer","aria-label":n,title:n,children:(0,o.jsx)(a,{"aria-hidden":!0})},t)}))]}),(0,o.jsxs)(h,{children:["Powered by ",(0,o.jsx)("a",{href:"https://www.menugic.com",target:"_blank",rel:"noopener noreferrer",children:"Menugic"})]})]})}},81557:(e,t,r)=>{r.d(t,{A:()=>q});var a=r(82483),n=r(41190),o=r(42751),l=r(24232),i=r(68959),s=r(56723);const c=`url("data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.25  0 0 0 0 0.17  0 0 0 0 0.08  0 0 0 0.2 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>")}")`,f=e=>e<=4?e:e<=6?3:e<=8?4:e<=10?5:6,d=n.i7`
  0% { transform: scale(.3); opacity: 0; }
  65% { transform: scale(1.12); opacity: 1; }
  100% { transform: scale(1); }
`,p=n.Ay.div`
  container-type: inline-size;
  width: 100%;
`,h=n.Ay.div`
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  width: 100%;
  ${e=>e.$split?"aspect-ratio: 1.75;":""}
  border-radius: 4.2cqw;
  padding: 5.4cqw 6cqw 4.8cqw;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.$split?"0":"3.2cqw"};
  overflow: hidden;
  color: ${e=>e.$c.text};
  background: ${e=>e.$bg};
  box-shadow: 0 2.6cqw 6cqw -3cqw rgba(10, 12, 20, 0.5), 0 0.3cqw 0.8cqw rgba(10, 12, 20, 0.1);
  font-family: ${e=>e.$font.family};
  ${e=>e.$texture&&n.AH`
    &::before { content: ""; position: absolute; inset: 0; background: ${c}; z-index: -1; pointer-events: none; }
  `}
`,g=n.Ay.div`
  height: max(1.5px, 0.45cqw);
  background: ${e=>e.$c.lines};
  border-radius: 1cqw;
  flex: ${e=>e.$grow?"1":"none"};
  min-width: 6cqw;
`,b=n.Ay.div`
  flex: 1;
  min-height: 0;
  display: ${e=>e.$split?"grid":"flex"};
  ${e=>e.$split?"grid-template-columns: 40% 1fr; align-items: center; gap: 4cqw;":"flex-direction: column; align-items: center; gap: 3.4cqw;"}
`,m=n.Ay.div`
  display: grid;
  place-items: center;
  min-width: 0;
  height: 100%;
  img {
    max-width: ${e=>e.$split?"100%":"56%"};
    max-height: ${e=>e.$split?"26cqw":"20cqw"};
    object-fit: contain;
    display: block;
  }
`,u=n.Ay.div`
  font-size: 6cqw;
  font-weight: ${e=>e.$font.weight};
  line-height: 1.05;
  text-align: center;
  overflow-wrap: anywhere;
`,w=n.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2.4cqw;
  min-width: 0;
`,y=n.Ay.div`
  font-size: ${e=>e.$split?"5.6cqw":"7cqw"};
  font-weight: ${e=>e.$font.weight};
  letter-spacing: ${e=>e.$ar?"0":e.$font.spacing};
  text-transform: ${e=>e.$ar?"none":"uppercase"};
  line-height: 1;
  text-align: center;
  white-space: nowrap;
`,$=n.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$cols}, ${e=>e.$size}cqw);
  gap: ${e=>e.$gap}cqw;
  justify-content: center;
`,x=n.Ay.div`
  width: ${e=>e.$size}cqw;
  height: ${e=>e.$size}cqw;
  border-radius: 50%;
  display: grid;
  place-items: center;
  position: relative;
  background: ${e=>e.$reward?e.$c.reward:e.$on?e.$c.filled:e.$c.empty};
  color: ${e=>e.$reward?e.$c.reward_text:e.$c.icon};
  box-shadow: ${e=>e.$on&&e.$glow?`0 0 0 0.3cqw ${(0,i.B3)(e.$reward?e.$c.reward:e.$c.filled,.5)}, 0 0 2.4cqw ${(0,i.B3)(e.$reward?e.$c.reward:e.$c.filled,.7)}`:"none"};
  svg, img { width: 58%; height: 58%; object-fit: contain; }
  ${e=>e.$animate&&n.AH`
    animation: ${d} 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  `}
`,k=n.Ay.span`
  /* Long badges (FREE, 50%, مجاناً) shrink to stay inside the circle. */
  font-size: ${e=>e.$size*(e.$len>4?.2:e.$len>3?.23:.27)}cqw;
  font-weight: ${e=>e.$font.weight};
  letter-spacing: -0.01em;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
`,v=n.Ay.span`
  position: absolute;
  inset-inline-end: -0.4cqw;
  top: -0.4cqw;
  width: 34%;
  height: 34%;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${e=>e.$c.text};
  color: ${e=>e.$c.bg};
  svg { width: 60% !important; height: 60% !important; }
`,j=n.Ay.div`
  font-size: ${e=>e.$split?"2.5cqw":"3.2cqw"};
  font-weight: ${e=>Math.min(700,e.$font.weight)};
  letter-spacing: ${e=>e.$ar?"0":"0.05em"};
  text-transform: ${e=>e.$ar?"none":"uppercase"};
  text-align: center;
  line-height: 1.25;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,_=n.Ay.div`
  display: flex;
  align-items: center;
  gap: 3cqw;
  min-height: 3cqw;
  margin-top: ${e=>e.$split?"2.6cqw":"0"};
`,I=n.Ay.div`
  font-size: 3cqw;
  font-weight: ${e=>e.$font.weight};
  letter-spacing: ${e=>e.$ar?"0":"0.07em"};
  text-transform: ${e=>e.$ar?"none":"uppercase"};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 62%;
  font-variant-numeric: tabular-nums;
`;function q(e){let{restaurant:t,design:r={},stamps:n=0,needed:c=8,holder:d,code:q,rewardEn:A="",rewardAr:C="",lang:z="en",animateLast:E=!1,labels:M={},style:O}=e;(0,a.useEffect)(i.HK,[]);const B=Math.max(1,Math.min(50,Number(c)||8)),S=Math.max(0,Math.min(B,Number(n)||0)),F=O||(0,i.m)({design:r,brandColor:t&&t.main_color,needed:B,rewardEn:A,rewardAr:C}),P=F.colors,N=i.pQ[F.font]||i.pQ.fredoka,T="ar"===z,W="split"===F.layout&&B<=10,H=f(B),L=W?H<=4?10.4:8.8:H<=4?13:5===H?11.6:10.2,R=W?H<=4?1.8:1.4:2.2,Y=(0,l.dx)(r.stamp_icon),G=r.stamp_icon_url?(0,s.jsx)("img",{src:r.stamp_icon_url,alt:""}):(0,s.jsx)(Y,{"aria-hidden":!0}),Q=[F.photo?`linear-gradient(${(0,i.B3)("#000000",F.overlay)}, ${(0,i.B3)("#000000",F.overlay)}), url("${F.photo}") center/cover`:null,P.bg2?`linear-gradient(135deg, ${P.bg} 0%, ${P.bg2} 100%)`:P.bg].filter(Boolean).join(", "),D=T?F.title_ar:F.title_en,K=T?F.tagline_ar:F.tagline_en,J=T?F.badge_ar:F.badge_en,U=[d,q].filter(Boolean).join(" \xb7 ");return(0,s.jsx)(p,{children:(0,s.jsxs)(h,{$split:W,$c:P,$bg:Q,$font:N,$texture:F.texture,dir:T?"rtl":"ltr",role:"group","aria-label":M.aria||`${S} / ${B}`,children:[F.showLines&&(0,s.jsx)(g,{$c:P,style:{marginBottom:W?"3.2cqw":0}}),(0,s.jsxs)(b,{$split:W,children:[(0,s.jsx)(m,{$split:W,children:t&&t.logo_url?(0,s.jsx)("img",{src:t.logo_url,alt:t.display_name||""}):(0,s.jsx)(u,{$font:N,children:t?t.display_name:""})}),(0,s.jsxs)(w,{children:[D&&(0,s.jsx)(y,{$split:W,$font:N,$ar:T,children:D}),(0,s.jsx)($,{$cols:H,$size:L,$gap:R,children:Array.from({length:B},((e,t)=>{const r=t<S,a=t===B-1;return(0,s.jsxs)(x,{$on:r,$reward:a,$c:P,$size:L,$glow:F.glow,$animate:E&&r&&t===S-1,children:[a?(0,s.jsx)(k,{$size:L,$font:N,$len:(J||"\u2605").length,children:J||"\u2605"}):r?G:null,a&&r&&(0,s.jsx)(v,{$c:P,children:(0,s.jsx)(o.CMH,{"aria-hidden":!0})})]},t)}))}),K&&(0,s.jsx)(j,{$split:W,$font:N,$ar:T,children:K})]})]}),(0,s.jsxs)(_,{$split:W,children:[U&&(0,s.jsx)(I,{$font:N,$ar:T,dir:"auto",children:U}),F.showLines&&(0,s.jsx)(g,{$c:P,$grow:!0})]})]})})}},68959:(e,t,r)=>{r.d(t,{B3:()=>o,Gf:()=>m,HK:()=>d,_Y:()=>y,gm:()=>i,jh:()=>n,ji:()=>g,kY:()=>b,m:()=>u,mZ:()=>w,pQ:()=>c,zG:()=>p});const a=e=>{const t=/^#?([0-9a-f]{6})$/i.exec(String(e||"").trim());if(!t)return[31,41,55];const r=parseInt(t[1],16);return[r>>16&255,r>>8&255,255&r]},n=(e,t,r)=>{const n=a(e),o=a(t);return`#${n.map(((e,t)=>e+(o[t]-e)*r)).map((e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"))).join("")}`},o=(e,t)=>`rgba(${a(e).join(",")},${t})`,l=e=>{const[t,r,n]=a(e);return(.299*t+.587*r+.114*n)/255},i=e=>l(e)>.62?"#14161a":"#ffffff",s=e=>/^#[0-9a-f]{6}$/i.test(e||""),c={fredoka:{label:"Rounded",family:'"Fredoka", "Cairo", system-ui, sans-serif',weight:700,spacing:"0.03em"},playfair:{label:"Classic serif",family:'"Playfair Display", "Cairo", Georgia, serif',weight:700,spacing:"0.04em"},montserrat:{label:"Modern",family:'"Montserrat", "Cairo", system-ui, sans-serif',weight:800,spacing:"0.08em"},cairo:{label:"Arabic-first",family:'"Cairo", system-ui, sans-serif',weight:800,spacing:"0.02em"}};let f=!1;const d=()=>{if(f||"undefined"===typeof document)return;f=!0;const e=document.createElement("link");e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Fredoka:wght@500;600;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@600;700&display=swap",document.head.appendChild(e)},p=[{key:"forest",label:"Forest & Cream",layout:"split",font:"fredoka",colors:{bg:"#1a3a2f",bg2:null,text:"#ffffff",lines:"#ffffff",empty:"#e2d6c8",filled:"#e2d6c8",icon:"#7a4a24",reward:"#fbbd56",reward_text:"#3a2412"}},{key:"brand",label:"Your brand",layout:"split",font:"fredoka",brand:!0},{key:"midnight",label:"Midnight Gold",layout:"split",font:"playfair",colors:{bg:"#121216",bg2:"#23232c",text:"#f3e9cf",lines:"#c9a54a",empty:"#2c2c36",filled:"#c9a54a",icon:"#121216",reward:"#f3e9cf",reward_text:"#121216"}},{key:"espresso",label:"Espresso",layout:"split",font:"fredoka",colors:{bg:"#3b2417",bg2:null,text:"#f6e7d3",lines:"#f6e7d3",empty:"#f6e7d3",filled:"#f6e7d3",icon:"#3b2417",reward:"#d98c3f",reward_text:"#ffffff"}},{key:"kraft",label:"Kraft Paper",layout:"split",font:"fredoka",texture:!0,colors:{bg:"#d9bd8f",bg2:null,text:"#3a2716",lines:"#3a2716",empty:"#f3e7cf",filled:"#f3e7cf",icon:"#9b2c1f",reward:"#9b2c1f",reward_text:"#fff6e6"}},{key:"minimal",label:"Clean White",layout:"split",font:"montserrat",colors:{bg:"#ffffff",bg2:null,text:"#111111",lines:"#111111",empty:"#efefef",filled:"#111111",icon:"#ffffff",reward:"#e85d3f",reward_text:"#ffffff"}},{key:"blush",label:"Blush",layout:"split",font:"playfair",colors:{bg:"#f5e6e2",bg2:null,text:"#5b2a33",lines:"#5b2a33",empty:"#ffffff",filled:"#ffffff",icon:"#b0646a",reward:"#b0646a",reward_text:"#ffffff"}},{key:"ocean",label:"Ocean",layout:"split",font:"montserrat",colors:{bg:"#0f3b5f",bg2:"#08243b",text:"#ffffff",lines:"#7cc6e8",empty:"#dceef7",filled:"#dceef7",icon:"#0f3b5f",reward:"#ffd166",reward_text:"#0f3b5f"}},{key:"neon",label:"Night Neon",layout:"split",font:"montserrat",glow:!0,colors:{bg:"#0b0b12",bg2:"#15152a",text:"#ffffff",lines:"#ff3d81",empty:"#1f1f30",filled:"#ff3d81",icon:"#0b0b12",reward:"#3df5c4",reward_text:"#0b0b12"}},{key:"photo",label:"Your photo",layout:"split",font:"fredoka",photo:!0}],h={wallet:"brand",midnight:"midnight",kraft:"kraft",minimal:"minimal",photo:"photo",neon:"neon"},g=e=>p.find((t=>t.key===(h[e]||e)))||p[0],b=(e,t)=>{if(e.colors)return{...e.colors};const r=s(t)?t:"#1f2937",a=i(r);return e.photo?{bg:n(r,"#000000",.35),bg2:null,text:"#ffffff",lines:"#ffffff",empty:"#ffffff",filled:"#ffffff",icon:l(r)>.8?"#14161a":r,reward:"#fbbd56",reward_text:"#2b1d05"}:{bg:r,bg2:n(r,"#000000",.28),text:a,lines:a,empty:"#ffffff"===a?n(r,"#ffffff",.84):n(r,"#000000",.08),filled:"#ffffff"===a?"#ffffff":"#14161a",icon:"#ffffff"===a?r:"#ffffff",reward:"#fbbd56",reward_text:"#2b1d05"}},m=(e,t,r)=>({title_en:"Loyalty card",title_ar:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0648\u0644\u0627\u0621",tagline_en:t?`Collect ${e} stamps, get ${t}`:"",tagline_ar:r?`\u0627\u062c\u0645\u0639 ${e} \u0637\u0648\u0627\u0628\u0639 \u0648\u0627\u062d\u0635\u0644 \u0639\u0644\u0649 ${r}`:"",badge_en:"FREE",badge_ar:"\u0645\u062c\u0627\u0646\u0627\u064b"}),u=e=>{let{design:t={},brandColor:r,needed:a=8,rewardEn:n="",rewardAr:o=""}=e;const l=t.style||{},i=g(l.preset&&"custom"!==l.preset?l.preset:t.card_design),f={...b(i,t.accent_color||r)};for(const[c,p]of Object.entries(l.colors||{}))s(p)&&(f[c]=p);l.colors&&"bg2"in l.colors&&(f.bg2=s(l.colors.bg2)?l.colors.bg2:null);const d=m(a,n,o);for(const s of Object.keys(d))l[s]&&(d[s]=l[s]);return{theme:i.key,layout:l.layout||i.layout,font:c[l.font]?l.font:i.font,colors:f,showLines:!1!==l.show_lines,texture:Boolean(i.texture),glow:Boolean(i.glow),photo:i.photo&&t.card_bg_url||null,overlay:"number"===typeof l.photo_overlay?l.photo_overlay:.55,...d}},w=function(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return{preset:e.key,layout:e.layout,font:e.font,colors:b(e,t),show_lines:!0,photo_overlay:.55,...r}},y=e=>l(e.bg)>.85?e.text:e.bg},24232:(e,t,r)=>{r.d(t,{$7:()=>o,dx:()=>l});var a=r(42751),n=r(3087);const o=[{key:"star",label:"Star",Icon:a.gt3},{key:"heart",label:"Heart",Icon:a.Mbv},{key:"pizza",label:"Pizza slice",Icon:n.Fc6},{key:"coffee",label:"Coffee",Icon:n.hR2},{key:"burger",label:"Burger",Icon:n.c9V},{key:"donut",label:"Donut",Icon:n.TKb},{key:"icecream",label:"Ice cream",Icon:n.Zw8},{key:"croissant",label:"Croissant",Icon:n.Rf7},{key:"cake",label:"Cake",Icon:n.JQW},{key:"cupcake",label:"Cupcake",Icon:n.F3g},{key:"shawarma",label:"Shawarma",Icon:n.iwp},{key:"sushi",label:"Sushi",Icon:n.upc},{key:"taco",label:"Taco",Icon:n.Fok},{key:"fries",label:"Fries",Icon:n.AJQ},{key:"chicken",label:"Chicken",Icon:n.Mp$},{key:"drink",label:"Soft drink",Icon:n.aPB},{key:"juice",label:"Juice",Icon:n.Rr},{key:"flame",label:"Flame",Icon:a.Itl},{key:"leaf",label:"Leaf",Icon:a.sHz},{key:"crown",label:"Crown",Icon:n.GuV}],l=e=>(o.find((t=>t.key===e))||o[0]).Icon},24731:(e,t,r)=>{r.d(t,{k5:()=>c});var a=r(82483),n={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},o=a.createContext&&a.createContext(n),l=function(){return l=Object.assign||function(e){for(var t,r=1,a=arguments.length;r<a;r++)for(var n in t=arguments[r])Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e},l.apply(this,arguments)},i=function(e,t){var r={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&t.indexOf(a)<0&&(r[a]=e[a]);if(null!=e&&"function"===typeof Object.getOwnPropertySymbols){var n=0;for(a=Object.getOwnPropertySymbols(e);n<a.length;n++)t.indexOf(a[n])<0&&Object.prototype.propertyIsEnumerable.call(e,a[n])&&(r[a[n]]=e[a[n]])}return r};function s(e){return e&&e.map((function(e,t){return a.createElement(e.tag,l({key:t},e.attr),s(e.child))}))}function c(e){return function(t){return a.createElement(f,l({attr:l({},e.attr)},t),s(e.child))}}function f(e){var t=function(t){var r,n=e.attr,o=e.size,s=e.title,c=i(e,["attr","size","title"]),f=o||t.size||"1em";return t.className&&(r=t.className),e.className&&(r=(r?r+" ":"")+e.className),a.createElement("svg",l({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},t.attr,n,c,{className:r,style:l(l({color:e.color||t.color},t.style),e.style),height:f,width:f,xmlns:"http://www.w3.org/2000/svg"}),s&&a.createElement("title",null,s),e.children)};return void 0!==o?a.createElement(o.Consumer,null,(function(e){return t(e)})):t(n)}}}]);
//# sourceMappingURL=784.a6d306b9.chunk.js.map
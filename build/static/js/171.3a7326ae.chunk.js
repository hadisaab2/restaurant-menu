"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[171],{29334:(e,t,n)=>{n.d(t,{h:()=>c});var r=n(11222),i=n(81132),o=n(13332),a=n(26557),l=n(70268),u=n(50102);const s=async e=>{let{payload:t,restaurantName:n}=e;try{const e=i.FS,o=n?(0,l.wU)(n):null,s=(0,a.getCookie)("accessToken"),c=o||s,d={};c&&(d.Authorization=`Bearer ${c}`);const m=(0,u.XM)(),p=m&&!t.public_token?{...t,public_token:m}:t,g=await r.A.post(e,p,{headers:d});return(0,u.p6)(),g}catch(o){throw o}},c=e=>{let{onSuccess:t}=e;const{error:n,mutate:r,mutateAsync:i,isPending:a}=(0,o.n)({mutationFn:s,onSuccess:t});return{isPending:a,error:n,handleApiCall:(e,t)=>r({payload:e,restaurantName:t}),handleApiCallAsync:(e,t)=>i({payload:e,restaurantName:t})}}},83279:(e,t,n)=>{n.d(t,{Z:()=>g,o:()=>f});var r=n(82483),i=n(41190),o=n(7966),a=n(56723);const l=e=>/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(e||"").trim()),u=e=>{let t=String(e).trim().slice(1);3===t.length&&(t=t.split("").map((e=>e+e)).join(""));const[n,r,i]=[0,2,4].map((e=>{const n=parseInt(t.slice(e,e+2),16)/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4})),o=.2126*n+.7152*r+.0722*i;return(o+.05)/.05>1.05/(o+.05)?"#111111":"#ffffff"},s=e=>{const t=(e=>{const t=null===e||void 0===e?void 0:e.theme;if(!t)return{};if("object"===typeof t)return t;try{return JSON.parse(t)||{}}catch{return{}}})(e),n=[t.mainColor,t.maincolor].find(l)||"#111111";return{bg:n,fg:u(n)}},c=(e,t)=>`menugic_announcement_closed_${(null===e||void 0===e?void 0:e.id)||""}_${t}`,d=i.Ay.div`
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
`,m=i.Ay.span`
  max-width: 100%;
  overflow-wrap: anywhere;
`,p=i.Ay.button`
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
`;function g(e){let{restaurant:t,activeLanguage:n="en"}=e;const i="ar"===n?"ar":"en",l=(0,o.tb)(t,i),{bg:u,fg:g}=(0,r.useMemo)((()=>s(t)),[t]),[h,v]=(0,r.useState)((()=>{try{return"1"===sessionStorage.getItem(c(t,l))}catch{return!1}}));if(!l||h)return null;return(0,a.jsxs)(d,{$bg:u,$fg:g,dir:"ar"===i?"rtl":"ltr",role:"note",children:[(0,a.jsx)(m,{children:l}),(0,a.jsx)(p,{type:"button",onClick:()=>{v(!0);try{sessionStorage.setItem(c(t,l),"1")}catch{}},"aria-label":"ar"===i?"\u0625\u063a\u0644\u0627\u0642":"Close",children:"\u2715"})]})}const h=i.Ay.div`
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
`,v=i.Ay.span`
  flex: none;
  font-size: 16px;
  line-height: 1;
`;function f(e){let{restaurant:t,activeLanguage:n="en",style:i}=e;const l="ar"===n?"ar":"en",u=(0,o.tb)(t,l),{bg:c}=(0,r.useMemo)((()=>s(t)),[t]);return u?(0,a.jsxs)(h,{$bg:c,dir:"ar"===l?"rtl":"ltr",role:"note",style:i,children:[(0,a.jsx)(v,{"aria-hidden":"true",children:"\ud83d\udce3"}),(0,a.jsx)("span",{children:u})]}):null}},58661:(e,t,n)=>{n.d(t,{A:()=>f});n(82483);var r=n(41190),i=n(7966),o=n(56723);const a=e=>/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(e||"").trim()),l=e=>[null===e||void 0===e?void 0:e.mainColor,null===e||void 0===e?void 0:e.maincolor].find(a)||"#111827",u=e=>(null===e||void 0===e?void 0:e.popupTextColor)||(null===e||void 0===e?void 0:e.textColor)||"#111827",s=(e,t)=>{if(!a(e))return`rgba(127, 127, 127, ${t})`;let n=String(e).trim().slice(1);3===n.length&&(n=n.split("").map((e=>e+e)).join(""));return`#${n}${Math.round(255*t).toString(16).padStart(2,"0")}`},c=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
`,d=r.Ay.button`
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
      ${e=>{let{theme:t,$selected:n,$hasError:r}=e;return n?l(t):r?"#e53935":s(u(t),.22)}};
    background: ${e=>{let{theme:t,$selected:n}=e;return n?s(l(t),.1):"transparent"}};
    box-shadow: none;
    color: ${e=>{let{theme:t}=e;return u(t)}};
    font: inherit;
    text-align: start;
    cursor: pointer;
    outline: none;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }

  &&:focus-visible {
    outline: 2px solid ${e=>{let{theme:t}=e;return l(t)}};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    && {
      transition: none;
    }
  }
`,m=r.Ay.span`
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${e=>{let{theme:t,$selected:n}=e;return n?l(t):s(u(t),.45)}};
  display: grid;
  place-items: center;

  &::after {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${e=>{let{theme:t}=e;return l(t)}};
    transform: scale(${e=>{let{$selected:t}=e;return t?1:0}});
    transition: transform 0.15s ease;
  }
`,p=r.Ay.span`
  flex: none;
  font-size: 18px;
  line-height: 1;
`,g=r.Ay.span`
  display: flex;
  flex-direction: column;
  min-width: 0;
`,h=r.Ay.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
`,v=r.Ay.span`
  font-size: 11.5px;
  opacity: 0.7;
  line-height: 1.3;
`;function f(e){let{methods:t,value:n,onChange:r,activeLanguage:a="en",deliveryType:l="",hasError:u=!1,ariaLabel:s}=e;if(!t||0===t.length)return null;const f="ar"===a?"ar":"en";return(0,o.jsx)(c,{role:"radiogroup","aria-label":s,children:t.map((e=>{const t=n===e.id,a=(0,i.Hc)(e.id,f,l);return(0,o.jsxs)(d,{type:"button",role:"radio","aria-checked":t,$selected:t,$hasError:u&&!n,onClick:()=>r(e.id),children:[(0,o.jsx)(m,{$selected:t,"aria-hidden":"true"}),(0,o.jsx)(p,{"aria-hidden":"true",children:e.icon}),(0,o.jsxs)(g,{children:[(0,o.jsx)(h,{children:(0,i._M)(e.id,f,l)}),a&&(0,o.jsx)(v,{children:a})]})]},e.id)}))})}},5633:(e,t,n)=>{n.d(t,{A:()=>u});n(82483);var r=n(52891),i=n(65470),o=n(41190),a=n(42103),l=n(56723);function u(e){let{macros:t,activeLanguage:n="en"}=e;const u=(0,o.DP)(),s=(0,a.yO)((0,a.Rt)(t));if(0===s.length)return null;const c="ar"===n,d=(null===u||void 0===u?void 0:u.mainColor)||(null===u||void 0===u?void 0:u.maincolor)||"#a6ce39",m=(null===u||void 0===u?void 0:u.BoxTextColor)||(null===u||void 0===u?void 0:u.textColor)||"#1a1a1a",p=(null===u||void 0===u?void 0:u.borderColor)||"rgba(128,128,128,0.22)",g=(null===u||void 0===u?void 0:u.BoxColor)||"transparent";return(0,l.jsx)(r.A,{dir:c?"rtl":"ltr",sx:{width:"100%",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(68px, 1fr))",gap:"6px",margin:"8px 0"},children:s.map((e=>(0,l.jsxs)(r.A,{sx:{background:g,border:`1px solid ${p}`,borderRadius:"8px",padding:"6px 4px",textAlign:"center",minWidth:0},children:[(0,l.jsx)(i.A,{component:"div",sx:{fontSize:"12px",fontWeight:700,lineHeight:1.25,color:d,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(0,a.VP)(e)}),(0,l.jsx)(i.A,{component:"div",sx:{fontSize:"9px",fontWeight:600,marginTop:"2px",letterSpacing:"0.2px",color:m,opacity:.6,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(0,a.PC)(e,n)})]},e.id)))})}},42103:(e,t,n)=>{n.d(t,{Nw:()=>a,PC:()=>c,Rt:()=>l,VP:()=>d,Y7:()=>m,l9:()=>o,yO:()=>s});var r=n(70061);const i=1;function o(){return{version:i,items:[]}}function a(e){const t=((null===e||void 0===e?void 0:e.items)||[]).map((e=>{var t,n,i,o;return{...e,id:e.id||(0,r.A)(),labelEn:String(null!==(t=e.labelEn)&&void 0!==t?t:""),labelAr:String(null!==(n=e.labelAr)&&void 0!==n?n:""),value:String(null!==(i=e.value)&&void 0!==i?i:""),unit:String(null!==(o=e.unit)&&void 0!==o?o:""),showOnCard:Boolean(e.showOnCard)}}));let n=!1;for(const r of t)r.showOnCard&&(n?r.showOnCard=!1:n=!0);return{version:i,items:t}}function l(e){if(null==e||""===e)return o();let t=e;if("string"===typeof t){const e=t.trim();if(!e)return o();try{t=JSON.parse(e)}catch{return o()}}return t&&"object"===typeof t&&Array.isArray(t.items)?a(t):o()}function u(e){var t;if(!e)return!1;const n=Boolean((e.labelEn||"").trim()||(e.labelAr||"").trim()),r=Boolean(String(null!==(t=e.value)&&void 0!==t?t:"").trim());return n&&r}function s(e){return((null===e||void 0===e?void 0:e.items)||[]).filter(u)}function c(e,t){const n=((null===e||void 0===e?void 0:e.labelEn)||"").trim(),r=((null===e||void 0===e?void 0:e.labelAr)||"").trim();return"ar"===t?r||n:n||r}function d(e){var t;const n=String(null!==(t=null===e||void 0===e?void 0:e.value)&&void 0!==t?t:"").trim(),r=((null===e||void 0===e?void 0:e.unit)||"").trim();return n?r?`${n} ${r}`:n:""}function m(e){const t=a(e);return t.items=t.items.filter(u),0===t.items.length?null:JSON.stringify(t)}},405:(e,t,n)=>{n.d(t,{$:()=>o,B:()=>i});var r=n(73556);function i(e,t){const n=parseFloat(e)||0;if(!t)return n;const r=Number(t.priceModifier);return Number.isNaN(r)?n:"absolute"===t.priceMode?r:n+r}function o(e,t,n){var o;const a=n||(0,r.KE)(),l=parseFloat(e)||0;let u=l;if(null!==t&&void 0!==t&&null!==(o=t.sizes)&&void 0!==o&&o.length&&a.sizeId){const e=t.sizes.find((e=>e.id===a.sizeId));e&&(u=i(l,e))}let s=0;(a.addonIds||[]).forEach((e=>{var n;const r=null===t||void 0===t||null===(n=t.addons)||void 0===n?void 0:n.find((t=>t.id===e));r&&(s+=Number(r.priceModifier)||0)}));let c=0;a.groups&&Array.isArray(null===t||void 0===t?void 0:t.groups)&&Object.entries(a.groups).forEach((e=>{let[n,r]=e;const i=t.groups.find((e=>e.id===n));i&&r&&Object.entries(r).forEach((e=>{let[t,n]=e;const r=(i.items||[]).find((e=>e.id===t));if(!r)return;const o=Math.max(0,Math.min(Number(r.maxQty)||1,Math.floor(Number(n)||0)));c+=(Number(r.priceModifier)||0)*o}))}));const d=u+s+c;return d%1!==0?d.toFixed(2):d.toFixed(0)}},81926:(e,t,n)=>{n.r(t),n.d(t,{trackAddToCart:()=>g,trackCheckoutStart:()=>h,trackEvent:()=>d,trackItemView:()=>p,trackOrderPlaced:()=>f,trackPageView:()=>m,trackSearch:()=>v,trackVisit:()=>c});var r=n(7763);const i="https://api.menugic.com",o=()=>{let e=localStorage.getItem("menugic_visitor_id");return e||(e=`visitor_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,localStorage.setItem("menugic_visitor_id",e)),e},a=()=>{let e=sessionStorage.getItem("menugic_session_id");return e||(e=`session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,sessionStorage.setItem("menugic_session_id",e)),e},l=()=>{const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"},u={},s=e=>!!u[e]||(u[e]=!0,!1),c=async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(!s(`visit_${e}`))try{const n=(()=>{const e=new URLSearchParams(window.location.search),t=e.get("utm_source"),n=e.get("utm_medium"),r=e.get("utm_campaign");if("true"===e.get("qr")||"qr"===e.get("source"))return{source:"QR",medium:n||null,campaign:r||null,utm_source:t,utm_medium:n,utm_campaign:r};const i=document.referrer;if(i)try{const e=new URL(i).hostname.toLowerCase();if(e.includes("instagram.com"))return{source:"Instagram",medium:n||"social",campaign:r||null,utm_source:t||"instagram",utm_medium:n||"social",utm_campaign:r};if(e.includes("facebook.com"))return{source:"Facebook",medium:n||"social",campaign:r||null,utm_source:t||"facebook",utm_medium:n||"social",utm_campaign:r};if(e.includes("tiktok.com"))return{source:"TikTok",medium:n||"social",campaign:r||null,utm_source:t||"tiktok",utm_medium:n||"social",utm_campaign:r};if(e.includes("google.com")||e.includes("google."))return{source:"Google",medium:n||"organic",campaign:r||null,utm_source:t||"google",utm_medium:n||"organic",utm_campaign:r};if(e.includes("whatsapp.com")||e.includes("wa.me"))return{source:"WhatsApp",medium:n||"messaging",campaign:r||null,utm_source:t||"whatsapp",utm_medium:n||"messaging",utm_campaign:r}}catch(o){}return{source:t||"Direct",medium:n||null,campaign:r||null,utm_source:t,utm_medium:n,utm_campaign:r}})(),r=o(),u={restaurant_id:e,branch_id:t,session_id:a(),visitor_id:r,source:n.source,medium:n.medium,campaign:n.campaign,utm_source:n.utm_source,utm_medium:n.utm_medium,utm_campaign:n.utm_campaign,landing_page:window.location.pathname,device_type:l(),language:navigator.language||navigator.userLanguage||"en",referrer:document.referrer||null};fetch(`${i}/analytics/track/visit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}).catch((e=>console.error("Error tracking visit:",e)))}catch(n){console.error("Error in trackVisit:",n)}},d=async function(e,t){let{branchId:n=null,productId:r=null,categoryId:l=null,orderId:u=null,orderType:s=null,revenue:c=null,quantity:d=null,metadata:m=null}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{const p=o(),g={restaurant_id:e,branch_id:n,session_id:a(),visitor_id:p,event_type:t,product_id:r,category_id:l,order_id:u,order_type:s,revenue:c,quantity:d,metadata:m};fetch(`${i}/analytics/track/event`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}).catch((e=>{console.error("Error tracking event:",e)}))}catch(p){console.error("Error in trackEvent:",p)}},m=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;s(`pageview_${e}`)||(d(e,"page_view",{branchId:t}),(0,r.y$)())},p=function(e,t,n){let i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{};d(e,"item_view",{branchId:arguments.length>3&&void 0!==arguments[3]?arguments[3]:null,productId:t,categoryId:n}),(0,r.KP)({productId:t,productName:i.name||"",price:i.price||0,category:i.category||""})},g=function(e,t,n){let i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1,o=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};d(e,"add_to_cart",{branchId:arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,productId:t,categoryId:n,quantity:i}),(0,r.Ku)({productId:t,productName:o.name||"",price:o.price||0,quantity:i})},h=function(e){let t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};d(e,"checkout_start",{branchId:arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,orderType:arguments.length>2&&void 0!==arguments[2]?arguments[2]:null}),(0,r.PU)({items:t.items||[],totalValue:t.totalValue||0})},v=function(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;!t||t.trim().length<2||d(e,"search",{searchQuery:t.trim().toLowerCase(),resultsCount:n})},f=function(e,t,n,i){let o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,a=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;const l=((null===a||void 0===a?void 0:a.items)||[]).map((e=>{var t,n,r,i;return{product_id:null!==(t=null!==(n=e.product_id)&&void 0!==n?n:e.id)&&void 0!==t?t:null,quantity:null!==(r=e.quantity)&&void 0!==r?r:null,price:null!==(i=e.price)&&void 0!==i?i:null}}));d(e,"order_placed",{branchId:o,orderId:t,orderType:n,revenue:i,metadata:{items:l}}),(0,r.r0)({orderId:t,items:l,totalValue:i||0})}},7966:(e,t,n)=>{n.d(t,{Hc:()=>l,QT:()=>u,_M:()=>a,tb:()=>s,u0:()=>o});const r=[{id:"cod",icon:"\ud83d\udcb5",label:{en:"Cash",ar:"\u0646\u0642\u062f\u0627\u064b"},deliveryLabel:{en:"Cash on delivery",ar:"\u0627\u0644\u062f\u0641\u0639 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645"}},{id:"omt",icon:"\ud83c\udfe6",label:{en:"OMT",ar:"OMT"}},{id:"whish",icon:"\ud83d\udcf1",label:{en:"Whish",ar:"Whish"}},{id:"visa",icon:"\ud83d\udcb3",label:{en:"Visa",ar:"\u0641\u064a\u0632\u0627"},hint:{en:"Card on pickup",ar:"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645"},deliveryHint:{en:"Card on delivery",ar:"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644"}}],i=e=>{const t=null===e||void 0===e?void 0:e.features;if(!t)return{};if("object"===typeof t)return t;try{return JSON.parse(t)||{}}catch{return{}}};function o(e){const t=i(e);if(!0===t.online_payment)return[];const n=t.checkout_payment_methods;return Array.isArray(n)?r.filter((e=>n.includes(e.id))):[]}function a(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";const i=r.find((t=>t.id===e));if(!i)return"";const o="ar"===t?"ar":"en";return("Delivery"===n&&i.deliveryLabel?i.deliveryLabel:i.label)[o]}function l(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";const i=r.find((t=>t.id===e));if(!i)return"";const o="ar"===t?"ar":"en",a="Delivery"===n&&i.deliveryHint?i.deliveryHint:i.hint;return a?a[o]:""}function u(e,t){if(!e)return{};const n=a(e,"en",t);return n?{paymentMethod:n,paymentMethodAr:a(e,"ar",t)}:{}}function s(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en";const n=i(e);if(!0!==n.announcement_enabled)return"";const r=(n.announcement_en||"").trim(),o=(n.announcement_ar||"").trim();return"ar"===t?o||r:r||o}},70268:(e,t,n)=>{n.d(t,{gO:()=>o,wU:()=>i,zV:()=>a});const r=e=>`menugic_customer_token_${e||"default"}`,i=e=>{try{return localStorage.getItem(r(e))||""}catch{return""}},o=(e,t)=>{try{t?localStorage.setItem(r(e),t):localStorage.removeItem(r(e))}catch{}(e=>{try{"undefined"!==typeof window&&window.dispatchEvent(new CustomEvent("menugic-customer-auth",{detail:{restaurantName:e||""}}))}catch{}})(e)},a=e=>{o(e,null)}},58821:(e,t,n)=>{n.d(t,{V:()=>r});const r=e=>e?e.startsWith("http://")||e.startsWith("https://")?e:`https://storage.googleapis.com/menugic-images/${e}`:""}}]);
//# sourceMappingURL=171.3a7326ae.chunk.js.map
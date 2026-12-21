/*! For license information please see 9170.e471c99b.chunk.js.LICENSE.txt */
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9170,6557],{49170:(e,t,n)=>{n.r(t),n.d(t,{default:()=>l});var r=n(82483),a=n(93376),o=n(45243),i=n(73607),d=n(34827),s=n(56723);function l(e){let{slug:t}=e;const n=(0,a.Zp)(),[l,p]=(0,r.useState)(null),[c,u]=(0,r.useState)(null),[f,h]=(0,r.useState)(""),[g,x]=(0,r.useState)(""),[m,v]=(0,r.useState)("phone"),[b,y]=(0,r.useState)(!1),[$,w]=(0,r.useState)(null),[k,C]=(0,r.useState)(null);(0,r.useEffect)((()=>{o.FH.get(`/p/${t}/info`).then((e=>{p(e),u(e.restaurant.default_language)})).catch((e=>w({tone:"bad",text:e.message})))}),[t]);const A=(0,i.t)(c);if(!l)return(0,s.jsx)(d.YW,{children:$?(0,s.jsx)(d.B_,{children:(0,s.jsx)(d.$T,{$tone:"bad",children:$.text})}):(0,s.jsx)(d.y$,{})});return(0,s.jsx)(d.YW,{$brand:l.restaurant.main_color,$rtl:"ar"===c,children:(0,s.jsxs)(d.B_,{children:[(0,s.jsx)(d.mz,{restaurant:l.restaurant,lang:c,onLang:()=>u("ar"===c?"en":"ar")}),(0,s.jsxs)(d.Zp,{as:"form",onSubmit:"phone"===m?async e=>{e.preventDefault(),y(!0),w(null);try{const e=await o.FH.post(`/p/${t}/otp`,{phone:f,lang:c});C(e.dev_code||null),v("code"),w({tone:"ok",text:A.codeSent})}catch(n){w({tone:"bad",text:n.message})}finally{y(!1)}}:async e=>{e.preventDefault(),y(!0),w(null);try{const e=await o.FH.post(`/p/${t}/otp/verify`,{phone:f,code:g});n(`/c/${e.card_token}`)}catch(r){w({tone:"bad",text:r.message})}finally{y(!1)}},children:[(0,s.jsx)(d.H1,{children:A.myRewards}),(0,s.jsx)(d.JU,{htmlFor:"phone",children:A.enterPhone}),(0,s.jsx)(d.pd,{id:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",dir:"ltr",value:f,onChange:e=>h(e.target.value),disabled:"code"===m,placeholder:"70 123 456"}),"code"===m&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(d.JU,{htmlFor:"code",children:A.enterCode}),(0,s.jsx)(d.pd,{id:"code",inputMode:"numeric",autoComplete:"one-time-code",dir:"ltr",maxLength:6,value:g,onChange:e=>x(e.target.value.replace(/\D/g,""))})]}),$&&(0,s.jsx)(d.$T,{$tone:$.tone,children:$.text}),k&&(0,s.jsx)(d.QX,{$small:!0,children:A.devCode(k)}),(0,s.jsx)(d.$n,{type:"submit",$big:!0,disabled:b||("phone"===m?f.replace(/\D/g,"").length<7:6!==g.length),children:"phone"===m?A.sendCode:A.open})]})]})})}},45243:(e,t,n)=>{n.d(t,{FH:()=>l,JT:()=>f,M6:()=>u,hB:()=>i,hs:()=>p,uz:()=>c});var r=n(11222),a=n(26557);const o=e=>`menugic_staff_${e}`,i={get(e){try{return JSON.parse(localStorage.getItem(o(e))||"null")}catch(t){return null}},set(e,t){try{localStorage.setItem(o(e),JSON.stringify(t))}catch(n){}},clear(e){try{localStorage.removeItem(o(e))}catch(t){}}},d=e=>{const t=e&&e.response&&e.response.data,n=new Error(t&&t.message||"Something went wrong. Check the connection and try again.");return n.status=e&&e.response&&e.response.status,n.code=t&&t.code,n.data=t,n},s=async function(e,t){let{token:n,data:a,params:o,headers:i}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{return(await(0,r.A)({method:e,url:`https://api.menugic.com/public/engage${t}`,data:a,params:o,headers:{...n?{Authorization:`Bearer ${n}`}:{},...i||{}}})).data}catch(s){throw d(s)}},l={get:(e,t)=>s("get",e,t),post:function(e,t){return s("post",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},put:function(e,t){return s("put",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},patch:function(e,t){return s("patch",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},del:(e,t)=>s("delete",e,t)},p=()=>(0,a.getCookie)("accessToken"),c=async(e,t)=>{try{return(await r.A.post("https://api.menugic.com/auth/signin",{username:e,password:t})).data}catch(n){throw d(n)}},u=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,f=e=>{if(!e)return;window.open(e,"_blank","noopener")||(window.location.href=e)}},73607:(e,t,n)=>{n.d(t,{Yq:()=>i,fU:()=>d,t:()=>a,up:()=>o});const r={en:{loading:"Loading\u2026",notFound:"We couldn't find this page. Check the link you were sent.",retry:"Try again",langSwitch:"\u0639\u0631\u0628\u064a",order:"Order",received:"Received",preparing:"Preparing",ready:"Ready",onTheWay:"On the way",completed:"Done",delivered:"Delivered",cancelled:"Cancelled",orderCancelled:"This order was cancelled. Contact the restaurant if this is a mistake.",readyHeadline:"Your order is ready",onTheWayHeadline:"Your order is on the way",preparingHeadline:"We're preparing your order",receivedHeadline:"We've got your order",completedHeadline:"Enjoy your order!",branch:"Branch",items:"Items",total:"Total",updatesLive:"This page updates by itself.",yourCard:"Your loyalty card",stampsOf:(e,t)=>`${e} of ${t} stamps`,toGo:(e,t)=>`${e} more for ${t}`,rewardReady:"Reward ready",showAtCounter:"Show this screen at the counter",memberCode:"Member code",recentVisits:"Recent visits",noVisits:"No visits yet.",offersLabel:"Send me offers on WhatsApp",offersHelp:"Card and order updates always come. Offers are optional.",deleteCard:"Delete my card",deleteConfirm:"Delete your card and stamps? This can't be undone.",deleteYes:"Yes, delete it",cancel:"Cancel",deleted:"Your card was deleted.",saved:"Saved",myRewards:"My rewards",enterPhone:"Your phone number",sendCode:"Send me a code on WhatsApp",enterCode:"Enter the 6-digit code",open:"Open my card",codeSent:"If this number has a card, a code is on its way on WhatsApp.",devCode:e=>`Staging test code: ${e}`},ar:{loading:"\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026",notFound:"\u0644\u0645 \u0646\u062c\u062f \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629. \u062a\u0623\u0643\u0651\u062f \u0645\u0646 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0630\u064a \u0648\u0635\u0644\u0643.",retry:"\u062d\u0627\u0648\u0644 \u0645\u062c\u062f\u062f\u064b\u0627",langSwitch:"English",order:"\u0627\u0644\u0637\u0644\u0628",received:"\u0627\u0633\u062a\u0644\u0645\u0646\u0627",preparing:"\u0642\u064a\u062f \u0627\u0644\u062a\u062d\u0636\u064a\u0631",ready:"\u062c\u0627\u0647\u0632",onTheWay:"\u0628\u0627\u0644\u0637\u0631\u064a\u0642",completed:"\u062a\u0645\u0651",delivered:"\u0648\u0635\u0644",cancelled:"\u0623\u064f\u0644\u063a\u064a",orderCancelled:"\u062a\u0645 \u0625\u0644\u063a\u0627\u0621 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0645\u0637\u0639\u0645 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0630\u0644\u0643 \u062e\u0637\u0623.",readyHeadline:"\u0637\u0644\u0628\u0643 \u062c\u0627\u0647\u0632",onTheWayHeadline:"\u0637\u0644\u0628\u0643 \u0628\u0627\u0644\u0637\u0631\u064a\u0642 \u0625\u0644\u064a\u0643",preparingHeadline:"\u0646\u062d\u0636\u0651\u0631 \u0637\u0644\u0628\u0643 \u0627\u0644\u0622\u0646",receivedHeadline:"\u0648\u0635\u0644\u0646\u0627 \u0637\u0644\u0628\u0643",completedHeadline:"\u0628\u0627\u0644\u0647\u0646\u0627 \u0648\u0627\u0644\u0634\u0641\u0627!",branch:"\u0627\u0644\u0641\u0631\u0639",items:"\u0627\u0644\u0623\u0635\u0646\u0627\u0641",total:"\u0627\u0644\u0645\u062c\u0645\u0648\u0639",updatesLive:"\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629 \u062a\u062a\u062d\u062f\u0651\u062b \u062a\u0644\u0642\u0627\u0626\u064a\u064b\u0627.",yourCard:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0648\u0644\u0627\u0621",stampsOf:(e,t)=>`${e} \u0645\u0646 ${t} \u0637\u0648\u0627\u0628\u0639`,toGo:(e,t)=>`\u0628\u0627\u0642\u064a ${e} \u0644\u0640${t}`,rewardReady:"\u0645\u0643\u0627\u0641\u0623\u062a\u0643 \u062c\u0627\u0647\u0632\u0629",showAtCounter:"\u0623\u0628\u0631\u0632 \u0647\u0630\u0647 \u0627\u0644\u0634\u0627\u0634\u0629 \u0639\u0646\u062f \u0627\u0644\u0635\u0646\u062f\u0648\u0642",memberCode:"\u0631\u0645\u0632 \u0627\u0644\u0639\u0636\u0648\u064a\u0629",recentVisits:"\u0622\u062e\u0631 \u0627\u0644\u0632\u064a\u0627\u0631\u0627\u062a",noVisits:"\u0644\u0627 \u0632\u064a\u0627\u0631\u0627\u062a \u0628\u0639\u062f.",offersLabel:"\u0623\u0631\u0633\u0644\u0648\u0627 \u0644\u064a \u0627\u0644\u0639\u0631\u0648\u0636 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628",offersHelp:"\u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0648\u0627\u0644\u0637\u0644\u0628\u0627\u062a \u062a\u0635\u0644\u0643 \u062f\u0627\u0626\u0645\u064b\u0627. \u0627\u0644\u0639\u0631\u0648\u0636 \u0627\u062e\u062a\u064a\u0627\u0631\u064a\u0629.",deleteCard:"\u0627\u062d\u0630\u0641 \u0628\u0637\u0627\u0642\u062a\u064a",deleteConfirm:"\u062d\u0630\u0641 \u0628\u0637\u0627\u0642\u062a\u0643 \u0648\u0637\u0648\u0627\u0628\u0639\u0643\u061f \u0644\u0627 \u064a\u0645\u0643\u0646 \u0627\u0644\u062a\u0631\u0627\u062c\u0639.",deleteYes:"\u0646\u0639\u0645\u060c \u0627\u062d\u0630\u0641\u0647\u0627",cancel:"\u0625\u0644\u063a\u0627\u0621",deleted:"\u062a\u0645 \u062d\u0630\u0641 \u0628\u0637\u0627\u0642\u062a\u0643.",saved:"\u062a\u0645 \u0627\u0644\u062d\u0641\u0638",myRewards:"\u0645\u0643\u0627\u0641\u0622\u062a\u064a",enterPhone:"\u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643",sendCode:"\u0623\u0631\u0633\u0644\u0648\u0627 \u0644\u064a \u0631\u0645\u0632\u064b\u0627 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628",enterCode:"\u0623\u062f\u062e\u0644 \u0627\u0644\u0631\u0645\u0632 \u0627\u0644\u0645\u0624\u0644\u0641 \u0645\u0646 \u0666 \u0623\u0631\u0642\u0627\u0645",open:"\u0627\u0641\u062a\u062d \u0628\u0637\u0627\u0642\u062a\u064a",codeSent:"\u0625\u0630\u0627 \u0643\u0627\u0646 \u0644\u0647\u0630\u0627 \u0627\u0644\u0631\u0642\u0645 \u0628\u0637\u0627\u0642\u0629\u060c \u0633\u064a\u0635\u0644\u0643 \u0631\u0645\u0632 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628.",devCode:e=>`\u0631\u0645\u0632 \u062a\u062c\u0631\u0628\u0629: ${e}`}},a=e=>r["ar"===e?"ar":"en"],o=(e,t)=>{const n=Number(e||0);return"lb"===t?`${Math.round(n).toLocaleString("en-US")} L.L.`:`$${n.toFixed(n%1?2:0)}`},i=function(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{day:"numeric",month:"short"};return e?new Intl.DateTimeFormat("ar"===t?"ar-LB":"en-GB",{timeZone:"Asia/Beirut",...n}).format(new Date(e)):""},d=(e,t)=>i(e,t,{hour:"2-digit",minute:"2-digit"})},34827:(e,t,n)=>{n.d(t,{$T:()=>v,$n:()=>f,B_:()=>i,Ez:()=>T,H1:()=>l,H2:()=>p,JU:()=>u,OY:()=>z,QX:()=>c,XI:()=>j,YW:()=>o,Zp:()=>d,ab:()=>m,fI:()=>s,fs:()=>x,l6:()=>g,mz:()=>A,pd:()=>h,tU:()=>H,xA:()=>S,y$:()=>y});n(82483);var r=n(41190),a=n(56723);const o=r.Ay.div`
  --brand: ${e=>e.$brand||"#1f2937"};
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  min-height: 100vh;
  background: var(--soft);
  color: var(--ink);
  font-family: system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", sans-serif;
  direction: ${e=>e.$rtl?"rtl":"ltr"};
  -webkit-tap-highlight-color: transparent;
`,i=r.Ay.div`
  max-width: ${e=>e.$wide?"1100px":"520px"};
  margin: 0 auto;
  padding: 16px 16px calc(32px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 14px;
`,d=r.Ay.section`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: ${e=>e.$tight?"12px 14px":"18px"};
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`,s=r.Ay.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.$gap||"10px"};
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: ${e=>e.$between?"space-between":"flex-start"};
  min-width: 0;
`,l=r.Ay.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  text-wrap: balance;
`,p=r.Ay.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
`,c=r.Ay.div`
  color: var(--muted);
  font-size: ${e=>e.$small?"12.5px":"14px"};
  line-height: 1.45;
`,u=r.Ay.label`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
`,f=r.Ay.button`
  appearance: none;
  border: 1px solid ${e=>"ghost"===e.$variant?"var(--line)":"transparent"};
  background: ${e=>"link"===e.$variant?"transparent":"ghost"===e.$variant?"#fff":"danger"===e.$variant?"var(--bad)":"ok"===e.$variant?"var(--ok)":"whatsapp"===e.$variant?"#1f9e55":"var(--brand)"};
  color: ${e=>"ghost"===e.$variant?"var(--ink)":"link"===e.$variant?"var(--brand)":"#fff"};
  border-radius: 12px;
  min-height: ${e=>e.$big?"60px":"link"===e.$variant?"auto":"44px"};
  padding: ${e=>"link"===e.$variant?"0":"0 18px"};
  text-align: start;
  text-decoration: ${e=>"link"===e.$variant?"underline":"none"};
  text-underline-offset: 3px;
  font-size: ${e=>e.$big?"19px":"15px"};
  font-weight: ${e=>"link"===e.$variant?600:700};
  cursor: pointer;
  width: ${e=>e.$block?"100%":"auto"};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.06s ease, opacity 0.15s ease;
  &:active { transform: scale(0.98); }
  &:disabled { opacity: 0.45; cursor: default; transform: none; }
  &:focus-visible { outline: 3px solid color-mix(in srgb, var(--brand) 40%, transparent); outline-offset: 2px; }
`,h=r.Ay.input`
  width: 100%;
  box-sizing: border-box;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 14px;
  font-size: 17px;
  background: #fff;
  color: var(--ink);
  &:focus { outline: 2px solid var(--brand); border-color: transparent; }
`,g=r.Ay.select`
  width: 100%;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 12px;
  font-size: 16px;
  background: #fff;
`,x=r.Ay.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: 90px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
`,m=r.Ay.span`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12.5px;
  font-weight: 700;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"warn"===e.$tone?"#fef3e2":"bad"===e.$tone?"#fdecea":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"warn"===e.$tone?"var(--warn)":"bad"===e.$tone?"var(--bad)":"var(--muted)"};
  white-space: nowrap;
`,v=r.Ay.div`
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 14.5px;
  line-height: 1.45;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"bad"===e.$tone?"#fdecea":"warn"===e.$tone?"#fef3e2":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"bad"===e.$tone?"var(--bad)":"warn"===e.$tone?"var(--warn)":"var(--ink)"};
`,b=r.i7`to { transform: rotate(360deg); }`,y=r.Ay.div`
  width: 28px;
  height: 28px;
  border: 3px solid var(--line);
  border-top-color: var(--brand);
  border-radius: 50%;
  animation: ${b} 0.8s linear infinite;
  margin: 40px auto;
`,$=r.Ay.header`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,w=r.Ay.img`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: contain;
  background: #fff;
  border: 1px solid var(--line);
  flex: none;
`,k=r.Ay.div`
  font-weight: 800;
  font-size: 17px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,C=r.Ay.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;function A(e){let{restaurant:t,lang:n,onLang:r,right:o}=e;return t?(0,a.jsxs)($,{children:[t.logo_url&&(0,a.jsx)(w,{src:t.logo_url,alt:""}),(0,a.jsx)(k,{children:t.display_name}),o,r&&t.languages&&String(t.languages).includes("ar")&&(0,a.jsx)(C,{type:"button",onClick:r,children:"ar"===n?"English":"\u0639\u0631\u0628\u064a"})]}):null}const S=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$min||"240px"}, 1fr));
  gap: 12px;
`,j=r.Ay.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th, td { padding: 10px 8px; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; }
  th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); font-weight: 600; }
  td { font-variant-numeric: tabular-nums; }
`,z=r.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,H=r.Ay.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
`,T=r.Ay.button`
  border: 1px solid ${e=>e.$active?"var(--brand)":"var(--line)"};
  background: ${e=>e.$active?"var(--brand)":"#fff"};
  color: ${e=>e.$active?"#fff":"var(--ink)"};
  border-radius: 999px;
  padding: 9px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
`},26557:(e,t,n)=>{n.d(t,{TV:()=>d,Yj:()=>l,getCookie:()=>s,w2:()=>i});var r=n(38);const a=["accessToken","userInfo"];let o=null;const i=(e,t)=>{o={accessToken:e,userInfo:t}},d=(e,t)=>{if(o&&a.includes(e))return void(o[e]=t);const n=new Date;n.setFullYear(n.getFullYear()+1),r.A.set(e,t,{expires:n})},s=e=>o&&a.includes(e)?o[e]:r.A.get(e),l=e=>{o&&a.includes(e)||r.A.remove(e)}},38:(e,t,n)=>{function r(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)e[r]=n[r]}return e}n.d(t,{A:()=>a});var a=function e(t,n){function a(e,a,o){if("undefined"!==typeof document){"number"===typeof(o=r({},n,o)).expires&&(o.expires=new Date(Date.now()+864e5*o.expires)),o.expires&&(o.expires=o.expires.toUTCString()),e=encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var i="";for(var d in o)o[d]&&(i+="; "+d,!0!==o[d]&&(i+="="+o[d].split(";")[0]));return document.cookie=e+"="+t.write(a,e)+i}}return Object.create({set:a,get:function(e){if("undefined"!==typeof document&&(!arguments.length||e)){for(var n=document.cookie?document.cookie.split("; "):[],r={},a=0;a<n.length;a++){var o=n[a].split("="),i=o.slice(1).join("=");try{var d=decodeURIComponent(o[0]);if(r[d]=t.read(i,d),e===d)break}catch(s){}}return e?r[e]:r}},remove:function(e,t){a(e,"",r({},t,{expires:-1}))},withAttributes:function(t){return e(this.converter,r({},this.attributes,t))},withConverter:function(t){return e(r({},this.converter,t),this.attributes)}},{attributes:{value:Object.freeze(n)},converter:{value:Object.freeze(t)}})}({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})}}]);
//# sourceMappingURL=9170.e471c99b.chunk.js.map
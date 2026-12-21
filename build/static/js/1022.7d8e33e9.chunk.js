/*! For license information please see 1022.7d8e33e9.chunk.js.LICENSE.txt */
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[1022,6557],{81022:(e,t,r)=>{r.r(t),r.d(t,{default:()=>x});var n=r(82483),a=r(93376),i=r(41190),o=r(45243),d=r(73607),s=r(34827),l=r(56723);const c=i.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 6px 0;
`,p=i.Ay.div`
  width: 52px;
  height: 52px;
  flex: none;
  border-radius: 50%;
  border: 2px ${e=>e.$on?"solid":"dashed"} ${e=>e.$on?"var(--brand)":"#c9ced6"};
  background: ${e=>e.$on?"var(--brand)":"transparent"};
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 20px;
  font-weight: 800;
`,u=i.Ay.div`
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-align: center;
  font-variant-numeric: tabular-nums;
  padding: 8px 0;
`,f=(0,i.Ay)(s.Zp)`
  border: 2px solid var(--brand);
  text-align: center;
  align-items: center;
`,h=i.Ay.label`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  input { width: 22px; height: 22px; accent-color: var(--brand); flex: none; }
`;function x(){const{token:e}=(0,a.g)(),[t,r]=(0,n.useState)(null),[i,x]=(0,n.useState)(null),[g,m]=(0,n.useState)(null),[v,b]=(0,n.useState)(!1),[y,w]=(0,n.useState)(null),[$,k]=(0,n.useState)(!1),[j,A]=(0,n.useState)(!1),C=(0,n.useCallback)((async()=>{try{const t=await o.FH.get(`/p/cards/${e}`);r(t),m((e=>e||t.restaurant.default_language))}catch(t){x(t)}}),[e]);(0,n.useEffect)((()=>{C()}),[C]);const S=(0,d.t)(g);if(j)return(0,l.jsx)(s.YW,{children:(0,l.jsx)(s.B_,{children:(0,l.jsx)(s.Zp,{children:(0,l.jsx)(s.QX,{children:S.deleted})})})});if(i&&!t)return(0,l.jsx)(s.YW,{children:(0,l.jsx)(s.B_,{children:(0,l.jsx)(s.Zp,{children:(0,l.jsx)(s.QX,{children:404===i.status?S.notFound:i.message})})})});if(!t)return(0,l.jsx)(s.YW,{children:(0,l.jsx)(s.y$,{})});const{restaurant:z,card:_}=t,H=_.needed||8,Y="ar"===g?_.reward_ar:_.reward_en;return(0,l.jsx)(s.YW,{$brand:z.main_color,$rtl:"ar"===g,children:(0,l.jsxs)(s.B_,{children:[(0,l.jsx)(s.mz,{restaurant:z,lang:g,onLang:()=>m("ar"===g?"en":"ar")}),_.rewards.length>0&&(0,l.jsxs)(f,{children:[(0,l.jsx)(s.QX,{children:S.rewardReady}),(0,l.jsxs)(s.H1,{children:["\ud83c\udf81 ","ar"===g?_.rewards[0].reward_ar:_.rewards[0].reward_en]}),(0,l.jsx)(s.QX,{children:S.showAtCounter})]}),(0,l.jsxs)(s.Zp,{children:[(0,l.jsxs)(s.fI,{$between:!0,children:[(0,l.jsx)(s.H2,{children:S.yourCard}),_.name&&(0,l.jsx)(s.QX,{children:_.name})]}),(0,l.jsx)(c,{$n:H,role:"img","aria-label":S.stampsOf(_.stamps,H),children:Array.from({length:H},((e,t)=>(0,l.jsx)(p,{$on:t<_.stamps,children:t<_.stamps?"\u2713":""},t)))}),(0,l.jsx)("strong",{children:S.stampsOf(_.stamps,H)}),Y&&(0,l.jsx)(s.QX,{children:S.toGo(Math.max(H-_.stamps,0),Y)})]}),(0,l.jsxs)(s.Zp,{children:[(0,l.jsx)(s.QX,{children:S.memberCode}),(0,l.jsx)(u,{children:_.member_code}),(0,l.jsx)(s.QX,{$small:!0,dir:"ltr",style:{textAlign:"center"},children:_.phone})]}),(0,l.jsxs)(s.Zp,{children:[(0,l.jsx)(s.H2,{children:S.recentVisits}),_.recent_visits.length?_.recent_visits.map((e=>(0,l.jsx)(s.QX,{children:(0,d.Yq)(e,g,{weekday:"short",day:"numeric",month:"short"})},e))):(0,l.jsx)(s.QX,{children:S.noVisits})]}),(0,l.jsxs)(s.Zp,{children:[(0,l.jsxs)(h,{children:[(0,l.jsx)("input",{type:"checkbox",checked:_.offers_opt_in,disabled:v,onChange:n=>(async a=>{b(!0),w(null);try{await o.FH.patch(`/p/cards/${e}`,{offers_opt_in:a}),r({...t,card:{..._,offers_opt_in:a}}),w({tone:"ok",text:S.saved})}catch(n){w({tone:"bad",text:n.message})}finally{b(!1)}})(n.target.checked)}),S.offersLabel]}),(0,l.jsx)(s.QX,{$small:!0,children:S.offersHelp}),y&&(0,l.jsx)(s.$T,{$tone:y.tone,children:y.text}),$?(0,l.jsxs)(s.$T,{$tone:"bad",children:[(0,l.jsx)("div",{style:{marginBottom:10},children:S.deleteConfirm}),(0,l.jsxs)(s.fI,{$wrap:!0,children:[(0,l.jsx)(s.$n,{$variant:"danger",onClick:async()=>{try{await o.FH.del(`/p/cards/${e}`),A(!0)}catch(t){w({tone:"bad",text:t.message})}},children:S.deleteYes}),(0,l.jsx)(s.$n,{$variant:"ghost",onClick:()=>k(!1),children:S.cancel})]})]}):(0,l.jsx)(s.$n,{$variant:"ghost",onClick:()=>k(!0),children:S.deleteCard})]})]})})}},45243:(e,t,r)=>{r.d(t,{FH:()=>l,JT:()=>f,M6:()=>u,hB:()=>o,hs:()=>c,uz:()=>p});var n=r(11222),a=r(26557);const i=e=>`menugic_staff_${e}`,o={get(e){try{return JSON.parse(localStorage.getItem(i(e))||"null")}catch(t){return null}},set(e,t){try{localStorage.setItem(i(e),JSON.stringify(t))}catch(r){}},clear(e){try{localStorage.removeItem(i(e))}catch(t){}}},d=e=>{const t=e&&e.response&&e.response.data,r=new Error(t&&t.message||"Something went wrong. Check the connection and try again.");return r.status=e&&e.response&&e.response.status,r.code=t&&t.code,r.data=t,r},s=async function(e,t){let{token:r,data:a,params:i,headers:o}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{return(await(0,n.A)({method:e,url:`https://api.menugic.com/public/engage${t}`,data:a,params:i,headers:{...r?{Authorization:`Bearer ${r}`}:{},...o||{}}})).data}catch(s){throw d(s)}},l={get:(e,t)=>s("get",e,t),post:function(e,t){return s("post",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},put:function(e,t){return s("put",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},patch:function(e,t){return s("patch",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},del:(e,t)=>s("delete",e,t)},c=()=>(0,a.getCookie)("accessToken"),p=async(e,t)=>{try{return(await n.A.post("https://api.menugic.com/auth/signin",{username:e,password:t})).data}catch(r){throw d(r)}},u=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,f=e=>{if(!e)return;window.open(e,"_blank","noopener")||(window.location.href=e)}},73607:(e,t,r)=>{r.d(t,{Yq:()=>o,fU:()=>d,t:()=>a,up:()=>i});const n={en:{loading:"Loading\u2026",notFound:"We couldn't find this page. Check the link you were sent.",retry:"Try again",langSwitch:"\u0639\u0631\u0628\u064a",order:"Order",received:"Received",preparing:"Preparing",ready:"Ready",onTheWay:"On the way",completed:"Done",delivered:"Delivered",cancelled:"Cancelled",orderCancelled:"This order was cancelled. Contact the restaurant if this is a mistake.",readyHeadline:"Your order is ready",onTheWayHeadline:"Your order is on the way",preparingHeadline:"We're preparing your order",receivedHeadline:"We've got your order",completedHeadline:"Enjoy your order!",branch:"Branch",items:"Items",total:"Total",updatesLive:"This page updates by itself.",yourCard:"Your loyalty card",stampsOf:(e,t)=>`${e} of ${t} stamps`,toGo:(e,t)=>`${e} more for ${t}`,rewardReady:"Reward ready",showAtCounter:"Show this screen at the counter",memberCode:"Member code",recentVisits:"Recent visits",noVisits:"No visits yet.",offersLabel:"Send me offers on WhatsApp",offersHelp:"Card and order updates always come. Offers are optional.",deleteCard:"Delete my card",deleteConfirm:"Delete your card and stamps? This can't be undone.",deleteYes:"Yes, delete it",cancel:"Cancel",deleted:"Your card was deleted.",saved:"Saved",myRewards:"My rewards",enterPhone:"Your phone number",sendCode:"Send me a code on WhatsApp",enterCode:"Enter the 6-digit code",open:"Open my card",codeSent:"If this number has a card, a code is on its way on WhatsApp.",devCode:e=>`Staging test code: ${e}`},ar:{loading:"\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026",notFound:"\u0644\u0645 \u0646\u062c\u062f \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629. \u062a\u0623\u0643\u0651\u062f \u0645\u0646 \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0630\u064a \u0648\u0635\u0644\u0643.",retry:"\u062d\u0627\u0648\u0644 \u0645\u062c\u062f\u062f\u064b\u0627",langSwitch:"English",order:"\u0627\u0644\u0637\u0644\u0628",received:"\u0627\u0633\u062a\u0644\u0645\u0646\u0627",preparing:"\u0642\u064a\u062f \u0627\u0644\u062a\u062d\u0636\u064a\u0631",ready:"\u062c\u0627\u0647\u0632",onTheWay:"\u0628\u0627\u0644\u0637\u0631\u064a\u0642",completed:"\u062a\u0645\u0651",delivered:"\u0648\u0635\u0644",cancelled:"\u0623\u064f\u0644\u063a\u064a",orderCancelled:"\u062a\u0645 \u0625\u0644\u063a\u0627\u0621 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0645\u0637\u0639\u0645 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0630\u0644\u0643 \u062e\u0637\u0623.",readyHeadline:"\u0637\u0644\u0628\u0643 \u062c\u0627\u0647\u0632",onTheWayHeadline:"\u0637\u0644\u0628\u0643 \u0628\u0627\u0644\u0637\u0631\u064a\u0642 \u0625\u0644\u064a\u0643",preparingHeadline:"\u0646\u062d\u0636\u0651\u0631 \u0637\u0644\u0628\u0643 \u0627\u0644\u0622\u0646",receivedHeadline:"\u0648\u0635\u0644\u0646\u0627 \u0637\u0644\u0628\u0643",completedHeadline:"\u0628\u0627\u0644\u0647\u0646\u0627 \u0648\u0627\u0644\u0634\u0641\u0627!",branch:"\u0627\u0644\u0641\u0631\u0639",items:"\u0627\u0644\u0623\u0635\u0646\u0627\u0641",total:"\u0627\u0644\u0645\u062c\u0645\u0648\u0639",updatesLive:"\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629 \u062a\u062a\u062d\u062f\u0651\u062b \u062a\u0644\u0642\u0627\u0626\u064a\u064b\u0627.",yourCard:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0648\u0644\u0627\u0621",stampsOf:(e,t)=>`${e} \u0645\u0646 ${t} \u0637\u0648\u0627\u0628\u0639`,toGo:(e,t)=>`\u0628\u0627\u0642\u064a ${e} \u0644\u0640${t}`,rewardReady:"\u0645\u0643\u0627\u0641\u0623\u062a\u0643 \u062c\u0627\u0647\u0632\u0629",showAtCounter:"\u0623\u0628\u0631\u0632 \u0647\u0630\u0647 \u0627\u0644\u0634\u0627\u0634\u0629 \u0639\u0646\u062f \u0627\u0644\u0635\u0646\u062f\u0648\u0642",memberCode:"\u0631\u0645\u0632 \u0627\u0644\u0639\u0636\u0648\u064a\u0629",recentVisits:"\u0622\u062e\u0631 \u0627\u0644\u0632\u064a\u0627\u0631\u0627\u062a",noVisits:"\u0644\u0627 \u0632\u064a\u0627\u0631\u0627\u062a \u0628\u0639\u062f.",offersLabel:"\u0623\u0631\u0633\u0644\u0648\u0627 \u0644\u064a \u0627\u0644\u0639\u0631\u0648\u0636 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628",offersHelp:"\u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0648\u0627\u0644\u0637\u0644\u0628\u0627\u062a \u062a\u0635\u0644\u0643 \u062f\u0627\u0626\u0645\u064b\u0627. \u0627\u0644\u0639\u0631\u0648\u0636 \u0627\u062e\u062a\u064a\u0627\u0631\u064a\u0629.",deleteCard:"\u0627\u062d\u0630\u0641 \u0628\u0637\u0627\u0642\u062a\u064a",deleteConfirm:"\u062d\u0630\u0641 \u0628\u0637\u0627\u0642\u062a\u0643 \u0648\u0637\u0648\u0627\u0628\u0639\u0643\u061f \u0644\u0627 \u064a\u0645\u0643\u0646 \u0627\u0644\u062a\u0631\u0627\u062c\u0639.",deleteYes:"\u0646\u0639\u0645\u060c \u0627\u062d\u0630\u0641\u0647\u0627",cancel:"\u0625\u0644\u063a\u0627\u0621",deleted:"\u062a\u0645 \u062d\u0630\u0641 \u0628\u0637\u0627\u0642\u062a\u0643.",saved:"\u062a\u0645 \u0627\u0644\u062d\u0641\u0638",myRewards:"\u0645\u0643\u0627\u0641\u0622\u062a\u064a",enterPhone:"\u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643",sendCode:"\u0623\u0631\u0633\u0644\u0648\u0627 \u0644\u064a \u0631\u0645\u0632\u064b\u0627 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628",enterCode:"\u0623\u062f\u062e\u0644 \u0627\u0644\u0631\u0645\u0632 \u0627\u0644\u0645\u0624\u0644\u0641 \u0645\u0646 \u0666 \u0623\u0631\u0642\u0627\u0645",open:"\u0627\u0641\u062a\u062d \u0628\u0637\u0627\u0642\u062a\u064a",codeSent:"\u0625\u0630\u0627 \u0643\u0627\u0646 \u0644\u0647\u0630\u0627 \u0627\u0644\u0631\u0642\u0645 \u0628\u0637\u0627\u0642\u0629\u060c \u0633\u064a\u0635\u0644\u0643 \u0631\u0645\u0632 \u0639\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628.",devCode:e=>`\u0631\u0645\u0632 \u062a\u062c\u0631\u0628\u0629: ${e}`}},a=e=>n["ar"===e?"ar":"en"],i=(e,t)=>{const r=Number(e||0);return"lb"===t?`${Math.round(r).toLocaleString("en-US")} L.L.`:`$${r.toFixed(r%1?2:0)}`},o=function(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{day:"numeric",month:"short"};return e?new Intl.DateTimeFormat("ar"===t?"ar-LB":"en-GB",{timeZone:"Asia/Beirut",...r}).format(new Date(e)):""},d=(e,t)=>o(e,t,{hour:"2-digit",minute:"2-digit"})},34827:(e,t,r)=>{r.d(t,{$T:()=>v,$n:()=>f,B_:()=>o,Ez:()=>H,H1:()=>l,H2:()=>c,JU:()=>u,OY:()=>z,QX:()=>p,XI:()=>S,YW:()=>i,Zp:()=>d,ab:()=>m,fI:()=>s,fs:()=>g,l6:()=>x,mz:()=>A,pd:()=>h,tU:()=>_,xA:()=>C,y$:()=>y});r(82483);var n=r(41190),a=r(56723);const i=n.Ay.div`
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
`,o=n.Ay.div`
  max-width: ${e=>e.$wide?"1100px":"520px"};
  margin: 0 auto;
  padding: 16px 16px calc(32px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 14px;
`,d=n.Ay.section`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: ${e=>e.$tight?"12px 14px":"18px"};
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`,s=n.Ay.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.$gap||"10px"};
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: ${e=>e.$between?"space-between":"flex-start"};
  min-width: 0;
`,l=n.Ay.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  text-wrap: balance;
`,c=n.Ay.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
`,p=n.Ay.div`
  color: var(--muted);
  font-size: ${e=>e.$small?"12.5px":"14px"};
  line-height: 1.45;
`,u=n.Ay.label`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
`,f=n.Ay.button`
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
`,h=n.Ay.input`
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
`,x=n.Ay.select`
  width: 100%;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 12px;
  font-size: 16px;
  background: #fff;
`,g=n.Ay.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: 90px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
`,m=n.Ay.span`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12.5px;
  font-weight: 700;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"warn"===e.$tone?"#fef3e2":"bad"===e.$tone?"#fdecea":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"warn"===e.$tone?"var(--warn)":"bad"===e.$tone?"var(--bad)":"var(--muted)"};
  white-space: nowrap;
`,v=n.Ay.div`
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 14.5px;
  line-height: 1.45;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"bad"===e.$tone?"#fdecea":"warn"===e.$tone?"#fef3e2":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"bad"===e.$tone?"var(--bad)":"warn"===e.$tone?"var(--warn)":"var(--ink)"};
`,b=n.i7`to { transform: rotate(360deg); }`,y=n.Ay.div`
  width: 28px;
  height: 28px;
  border: 3px solid var(--line);
  border-top-color: var(--brand);
  border-radius: 50%;
  animation: ${b} 0.8s linear infinite;
  margin: 40px auto;
`,w=n.Ay.header`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,$=n.Ay.img`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: contain;
  background: #fff;
  border: 1px solid var(--line);
  flex: none;
`,k=n.Ay.div`
  font-weight: 800;
  font-size: 17px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=n.Ay.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;function A(e){let{restaurant:t,lang:r,onLang:n,right:i}=e;return t?(0,a.jsxs)(w,{children:[t.logo_url&&(0,a.jsx)($,{src:t.logo_url,alt:""}),(0,a.jsx)(k,{children:t.display_name}),i,n&&t.languages&&String(t.languages).includes("ar")&&(0,a.jsx)(j,{type:"button",onClick:n,children:"ar"===r?"English":"\u0639\u0631\u0628\u064a"})]}):null}const C=n.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$min||"240px"}, 1fr));
  gap: 12px;
`,S=n.Ay.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th, td { padding: 10px 8px; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; }
  th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); font-weight: 600; }
  td { font-variant-numeric: tabular-nums; }
`,z=n.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,_=n.Ay.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
`,H=n.Ay.button`
  border: 1px solid ${e=>e.$active?"var(--brand)":"var(--line)"};
  background: ${e=>e.$active?"var(--brand)":"#fff"};
  color: ${e=>e.$active?"#fff":"var(--ink)"};
  border-radius: 999px;
  padding: 9px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
`},26557:(e,t,r)=>{r.d(t,{TV:()=>d,Yj:()=>l,getCookie:()=>s,w2:()=>o});var n=r(38);const a=["accessToken","userInfo"];let i=null;const o=(e,t)=>{i={accessToken:e,userInfo:t}},d=(e,t)=>{if(i&&a.includes(e))return void(i[e]=t);const r=new Date;r.setFullYear(r.getFullYear()+1),n.A.set(e,t,{expires:r})},s=e=>i&&a.includes(e)?i[e]:n.A.get(e),l=e=>{i&&a.includes(e)||n.A.remove(e)}},38:(e,t,r)=>{function n(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)e[n]=r[n]}return e}r.d(t,{A:()=>a});var a=function e(t,r){function a(e,a,i){if("undefined"!==typeof document){"number"===typeof(i=n({},r,i)).expires&&(i.expires=new Date(Date.now()+864e5*i.expires)),i.expires&&(i.expires=i.expires.toUTCString()),e=encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var o="";for(var d in i)i[d]&&(o+="; "+d,!0!==i[d]&&(o+="="+i[d].split(";")[0]));return document.cookie=e+"="+t.write(a,e)+o}}return Object.create({set:a,get:function(e){if("undefined"!==typeof document&&(!arguments.length||e)){for(var r=document.cookie?document.cookie.split("; "):[],n={},a=0;a<r.length;a++){var i=r[a].split("="),o=i.slice(1).join("=");try{var d=decodeURIComponent(i[0]);if(n[d]=t.read(o,d),e===d)break}catch(s){}}return e?n[e]:n}},remove:function(e,t){a(e,"",n({},t,{expires:-1}))},withAttributes:function(t){return e(this.converter,n({},this.attributes,t))},withConverter:function(t){return e(n({},this.converter,t),this.attributes)}},{attributes:{value:Object.freeze(r)},converter:{value:Object.freeze(t)}})}({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})}}]);
//# sourceMappingURL=1022.7d8e33e9.chunk.js.map
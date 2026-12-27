/*! For license information please see 9692.8c89e815.chunk.js.LICENSE.txt */
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9692,6557],{93327:(e,t,n)=>{n.d(t,{A:()=>p});var a=n(82483),r=n(45243),s=n(34827),i=n(56723);const o=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Beirut"}).format(new Date),l=e=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Beirut",hour:"2-digit",minute:"2-digit"}).format(new Date(e)),d={booked:"warn",confirmed:void 0,came:"ok",no_show:"bad",cancelled:"bad"},c={booked:"Booked",confirmed:"Confirmed",came:"Came",no_show:"No-show",cancelled:"Cancelled"};function p(e){let{token:t,loyaltyOn:n}=e;const[p,u]=(0,a.useState)(o()),[h,m]=(0,a.useState)(null),[x,f]=(0,a.useState)(null),[g,$]=(0,a.useState)(!1),[b,v]=(0,a.useState)({customer_name:"",phone:"",time:"10:00",duration_minutes:30,product_id:"",note:""}),[y,w]=(0,a.useState)(!1),[j,k]=(0,a.useState)(null),_=(0,a.useCallback)((async()=>{try{m(await r.FH.get("/staff/appointments",{token:t,params:{date:p}})),f(null)}catch(e){f(e.message)}}),[t,p]);(0,a.useEffect)((()=>{m(null),_()}),[_]);const C=async(e,a)=>{w(!0),k(null);try{const s=await r.FH.post(`/staff/appointments/${e.id}/status`,{status:a},{token:t});"confirmed"===a&&k({tone:"ok",text:`${e.customer_name} confirmed.`,link:s.confirm_link,label:"Send confirmation on WhatsApp"}),"came"===a&&s.can_stamp&&n&&k({tone:"ok",text:`${e.customer_name} came.`,stampFor:e}),_()}catch(s){k({tone:"bad",text:s.message})}finally{w(!1)}},S=e=>t=>v({...b,[e]:t.target.value}),A=h&&h.services||[];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.Zp,{$tight:!0,children:(0,i.jsxs)(s.fI,{$between:!0,$wrap:!0,children:[(0,i.jsx)(s.pd,{type:"date",value:p,onChange:e=>u(e.target.value||o()),style:{maxWidth:200}}),(0,i.jsx)(s.$n,{onClick:()=>$(!g),children:g?"Close":"+ New appointment"})]})}),g&&(0,i.jsxs)(s.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),w(!0),k(null);try{const e=await r.FH.post("/staff/appointments",{...b,product_id:b.product_id||null,start_at:`${p}T${b.time}`},{token:t});k({tone:"ok",text:`Booked ${e.appointment.customer_name} at ${l(e.appointment.start_at)}.`,link:e.confirm_link,label:"Send confirmation on WhatsApp"}),$(!1),v({...b,customer_name:"",phone:"",note:""}),_()}catch(n){k({tone:"bad",text:n.message})}finally{w(!1)}},children:[(0,i.jsxs)(s.H2,{children:["New appointment \xb7 ",p]}),(0,i.jsx)(s.JU,{htmlFor:"an",children:"Name"}),(0,i.jsx)(s.pd,{id:"an",required:!0,value:b.customer_name,onChange:S("customer_name")}),(0,i.jsx)(s.JU,{htmlFor:"ap",children:"Phone"}),(0,i.jsx)(s.pd,{id:"ap",required:!0,type:"tel",inputMode:"tel",dir:"ltr",placeholder:"70 123 456",value:b.phone,onChange:S("phone")}),(0,i.jsxs)(s.fI,{$wrap:!0,children:[(0,i.jsxs)("div",{style:{flex:1,minWidth:120},children:[(0,i.jsx)(s.JU,{htmlFor:"at",children:"Time"}),(0,i.jsx)(s.pd,{id:"at",type:"time",required:!0,value:b.time,onChange:S("time")})]}),(0,i.jsxs)("div",{style:{flex:1,minWidth:120},children:[(0,i.jsx)(s.JU,{htmlFor:"ad",children:"Minutes"}),(0,i.jsx)(s.pd,{id:"ad",type:"number",min:"5",max:"600",value:b.duration_minutes,onChange:S("duration_minutes")})]})]}),A.length>0&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.JU,{htmlFor:"as",children:"Service"}),(0,i.jsxs)(s.l6,{id:"as",value:b.product_id,onChange:S("product_id"),children:[(0,i.jsx)("option",{value:"",children:"\u2014"}),A.map((e=>(0,i.jsx)("option",{value:e.id,children:e.en_name},e.id)))]})]}),(0,i.jsx)(s.JU,{htmlFor:"ano",children:"Note"}),(0,i.jsx)(s.fs,{id:"ano",value:b.note,onChange:S("note")}),(0,i.jsx)(s.$n,{type:"submit",$big:!0,disabled:y,children:"Book"})]}),j&&(0,i.jsxs)(s.$T,{$tone:j.tone,children:[(0,i.jsx)("div",{children:j.text}),j.link&&(0,i.jsx)(s.fI,{style:{marginTop:8},children:(0,i.jsx)(s.$n,{$variant:"whatsapp",onClick:()=>(0,r.JT)(j.link),children:j.label})}),j.stampFor&&(0,i.jsx)(s.fI,{style:{marginTop:8},children:(0,i.jsx)(s.$n,{disabled:y,onClick:()=>(async e=>{w(!0);try{const n=await r.FH.post("/staff/stamps",{phone:e.phone,name:e.customer_name,confirm_new:!0,offers_opt_in:!1,idempotency_key:`appt-${e.id}-${(0,r.M6)()}`},{token:t});k({tone:"ok",text:`Stamp added: ${n.customer.stamps}/${n.customer.needed}${n.reward_issued?" \xb7 reward unlocked \ud83c\udf89":""}.`,link:n.queued?null:n.receipt_link,label:"Send stamp receipt"})}catch(n){k({tone:"warn",text:n.message})}finally{w(!1)}})(j.stampFor),children:"+1 loyalty stamp"})})]}),x&&(0,i.jsx)(s.$T,{$tone:"bad",children:x}),!h&&!x&&(0,i.jsx)(s.y$,{}),h&&0===h.appointments.length&&(0,i.jsx)(s.Zp,{children:(0,i.jsx)(s.QX,{children:"No appointments on this day."})}),h&&h.appointments.map((e=>{const t=A.find((t=>t.id===e.product_id)),n="booked"===e.status||"confirmed"===e.status;return(0,i.jsxs)(s.Zp,{children:[(0,i.jsxs)(s.fI,{$between:!0,children:[(0,i.jsxs)(s.H2,{children:[l(e.start_at)," \xb7 ",e.customer_name]}),(0,i.jsx)(s.ab,{$tone:d[e.status],children:c[e.status]})]}),(0,i.jsxs)(s.QX,{$small:!0,dir:"ltr",children:[e.phone," \xb7 ",e.duration_minutes," min",t?` \xb7 ${t.en_name}`:"",e.reminded?" \xb7 reminder sent":""]}),e.note&&(0,i.jsx)(s.QX,{children:e.note}),n&&(0,i.jsxs)(s.fI,{$wrap:!0,children:["booked"===e.status&&(0,i.jsx)(s.$n,{disabled:y,onClick:()=>C(e,"confirmed"),children:"Confirm"}),(0,i.jsx)(s.$n,{$variant:"ok",disabled:y,onClick:()=>C(e,"came"),children:"Came"}),(0,i.jsx)(s.$n,{$variant:"ghost",disabled:y,onClick:()=>C(e,"no_show"),children:"No-show"}),(0,i.jsx)(s.$n,{$variant:"ghost",disabled:y,onClick:()=>C(e,"cancelled"),children:"Cancel"}),!e.reminded&&(0,i.jsx)(s.$n,{$variant:"whatsapp",onClick:()=>(0,r.JT)(e.reminder_link),children:"Remind"})]})]},e.id)}))]})}},69692:(e,t,n)=>{n.r(t),n.d(t,{default:()=>A});var a=n(82483),r=n(41190),s=n(45243),i=n(34827),o=n(56723);const l=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`,d=r.Ay.button`
  min-height: 58px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: #fff;
  font-size: 24px;
  font-weight: 700;
  cursor: pointer;
  &:active { background: var(--soft); }
`,c=r.Ay.div`
  font-size: 30px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-align: center;
  font-variant-numeric: tabular-nums;
  min-height: 40px;
  direction: ltr;
`,p=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  span {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px solid var(--brand);
  }
  span.on { background: var(--brand); }
`,u=8,h=e=>e.length>2?`${e.slice(0,2)} ${e.slice(2,5)}${e.length>5?` ${e.slice(5)}`:""}`:e;function m(e){let{value:t,onChange:n,max:a=8}=e;return(0,o.jsx)(l,{children:["1","2","3","4","5","6","7","8","9","C","0","\u232b"].map((e=>(0,o.jsx)(d,{type:"button",onClick:()=>(e=>{"\u232b"===e?n(t.slice(0,-1)):"C"===e?n(""):t.length<a&&n(t+e)})(e),"aria-label":"\u232b"===e?"Delete":"C"===e?"Clear":e,children:e},e)))})}function x(e){let{token:t,program:n}=e;const[r,l]=(0,a.useState)(""),[d,x]=(0,a.useState)(null),[f,g]=(0,a.useState)(!1),[$,b]=(0,a.useState)(null),[v,y]=(0,a.useState)(null),[w,j]=(0,a.useState)(!1),[k,_]=(0,a.useState)(""),[C,S]=(0,a.useState)(null),[A,T]=(0,a.useState)(""),I=(0,a.useRef)(""),F=n&&n.min_amount?Number(n.min_amount):null;(0,a.useEffect)((()=>{if(y(null),j(!1),r.length<7)return x(null),void(I.current="");r.length<u&&(7!==r.length||!r.startsWith("3"))||I.current!==r&&(I.current=r,b(null),s.FH.get("/staff/customers/lookup",{token:t,params:{phone:r}}).then((e=>I.current===r&&x(e))).catch((e=>b({tone:"bad",text:e.message}))))}),[r,t]);const z=d&&d.customer,H=z&&z.needed||n&&n.stamps_needed||8,B=(0,a.useMemo)((()=>Array.from({length:H},((e,t)=>t<(z&&z.stamps||0)))),[H,z]),N=d&&d.is_new&&null===C;return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(i.Zp,{children:[(0,o.jsx)(i.JU,{children:"Customer phone"}),(0,o.jsx)(c,{"aria-live":"polite",children:r?`+961 ${h(r)}`:(0,o.jsx)(i.QX,{children:"+961 \u2026"})}),(0,o.jsx)(m,{value:r,onChange:l})]}),d&&d.is_new&&!v&&(0,o.jsxs)(i.Zp,{children:[(0,o.jsxs)(i.fI,{$between:!0,children:[(0,o.jsx)(i.H2,{children:"New customer"}),(0,o.jsx)(i.ab,{$tone:"warn",children:"Not on the card yet"})]}),(0,o.jsx)(i.JU,{htmlFor:"cname",children:"Name (optional)"}),(0,o.jsx)(i.pd,{id:"cname",value:k,onChange:e=>_(e.target.value),autoComplete:"off"}),(0,o.jsx)(i.JU,{children:'Ask: "Can we send you offers on WhatsApp?"'}),(0,o.jsxs)(i.fI,{children:[(0,o.jsx)(i.$n,{type:"button",$block:!0,$variant:!0===C?void 0:"ghost",onClick:()=>S(!0),children:"Yes"}),(0,o.jsx)(i.$n,{type:"button",$block:!0,$variant:!1===C?void 0:"ghost",onClick:()=>S(!1),children:"No"})]})]}),z&&!d.is_new&&(0,o.jsxs)(i.Zp,{children:[(0,o.jsxs)(i.fI,{$between:!0,children:[(0,o.jsx)(i.H2,{children:z.name||"Customer"}),(0,o.jsxs)(i.QX,{$small:!0,children:[z.visits," visit",1===z.visits?"":"s"]})]}),(0,o.jsx)(p,{children:B.map(((e,t)=>(0,o.jsx)("span",{className:e?"on":""},t)))}),(0,o.jsxs)("strong",{children:[z.stamps," / ",H," stamps"]}),z.last_visit_at&&(0,o.jsxs)(i.QX,{$small:!0,children:["Last visit ",new Date(z.last_visit_at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})]}),z.rewards&&z.rewards.map((e=>(0,o.jsxs)(i.$n,{$big:!0,$variant:"ok",disabled:f,onClick:()=>(async e=>{g(!0),b(null);try{await s.FH.post(`/staff/rewards/${e.id}/redeem`,{idempotency_key:(0,s.M6)()},{token:t}),b({tone:"ok",text:`Redeemed: ${e.reward_en}. Give it to the customer now.`});const n=await s.FH.get("/staff/customers/lookup",{token:t,params:{phone:r}});x(n),y(null)}catch(n){b({tone:"bad",text:n.message})}finally{g(!1)}})(e),children:["\ud83c\udf81 Redeem ",e.reward_en]},e.id))),(0,o.jsx)(i.$n,{type:"button",$variant:"ghost",onClick:async()=>{try{const e=await s.FH.post(`/staff/customers/${d.customer.id}/card-link`,{},{token:t});(0,s.JT)(e.whatsapp_link)}catch(e){b({tone:"bad",text:e.message})}},children:"Send card link on WhatsApp"})]}),F&&d&&!v&&(0,o.jsxs)(i.Zp,{children:[(0,o.jsxs)(i.JU,{htmlFor:"amount",children:["Bill amount (a stamp needs at least ",F,")"]}),(0,o.jsx)(i.pd,{id:"amount",type:"number",inputMode:"decimal",value:A,onChange:e=>T(e.target.value)})]}),w&&(0,o.jsxs)(i.$T,{$tone:"warn",children:["Is this number right? ",(0,o.jsxs)("strong",{dir:"ltr",children:["+961 ",h(r)]})," \u2014 tap again to add them."]}),$&&(0,o.jsx)(i.$T,{$tone:$.tone,children:$.text}),d&&!v&&(0,o.jsx)(i.$n,{$big:!0,$block:!0,disabled:f||N||F&&!A,onClick:async()=>{if(d&&d.is_new&&!w)j(!0);else{g(!0),b(null);try{const e=await s.FH.post("/staff/stamps",{phone:r,name:k||void 0,offers_opt_in:!0===C,confirm_new:Boolean(d&&d.is_new),amount:A||void 0,idempotency_key:(0,s.M6)()},{token:t});y(e),x({is_new:!1,customer:e.customer}),j(!1)}catch(e){e.data&&e.data.customer&&x({is_new:!1,customer:e.data.customer}),b({tone:"daily_limit"===e.code||"too_soon"===e.code?"warn":"bad",text:e.message})}finally{g(!1)}}},children:d.is_new?w?"Yes, add customer + 1 stamp":"Add customer + 1 stamp":"+1 stamp"}),v&&(0,o.jsxs)(i.Zp,{children:[(0,o.jsxs)(i.$T,{$tone:"ok",children:[(0,o.jsx)(i.H1,{as:"div",children:v.reward_issued?"\ud83c\udf89 Reward unlocked!":v.duplicate?"Already stamped":"\u2713 Stamp added"}),(0,o.jsxs)("div",{children:[v.customer.stamps," / ",H," stamps",v.joined?" \xb7 new member":""]})]}),v.queued?(0,o.jsx)(i.QX,{children:"Receipt sent to WhatsApp automatically."}):v.receipt_link&&(0,o.jsx)(i.$n,{$variant:"whatsapp",$big:!0,onClick:()=>(0,s.JT)(v.receipt_link),children:"Send receipt on WhatsApp"}),(0,o.jsx)(i.$n,{$variant:"ghost",$big:!0,onClick:()=>{l(""),x(null),b(null),y(null),j(!1),_(""),S(null),T(""),I.current=""},children:"Next customer"})]})]})}const f=15e3,g={pending:"preparing",confirmed:"preparing",preparing:"ready",ready:"completed"},$={pending:"warn",confirmed:"warn",preparing:void 0,ready:"ok",completed:"ok",cancelled:"bad"},b=r.Ay.div`
  font-size: 14.5px;
  line-height: 1.5;
`,v=e=>{const t=g[e.status];return"preparing"===t?"Start preparing":"ready"===t?"Delivery"===e.delivery_type?"On the way":"Ready":"completed"===t?"Delivery"===e.delivery_type?"Delivered":"Picked up":null},y=e=>"ready"===e.status&&"Delivery"===e.delivery_type?"on the way":e.status,w=e=>{const t=Math.max(0,Math.round((Date.now()-new Date(e))/6e4));return t<60?`${t} min ago`:`${Math.floor(t/60)} h ${t%60} min ago`};function j(e){let{token:t}=e;const[n,r]=(0,a.useState)("open"),[l,d]=(0,a.useState)(null),[c,p]=(0,a.useState)(null),[u,h]=(0,a.useState)(null),[m,x]=(0,a.useState)({}),[j,k]=(0,a.useState)(null),_=(0,a.useCallback)((async()=>{try{const e=await s.FH.get("/staff/orders",{token:t,params:{scope:n}});d(e.orders),p(null)}catch(e){p(e.message)}}),[t,n]);(0,a.useEffect)((()=>{d(null),_();const e=setInterval((()=>"visible"===document.visibilityState&&_()),f);return()=>clearInterval(e)}),[_]);const C=async(e,n)=>{k(null),h(e.id);try{const a=await s.FH.post(`/staff/orders/${e.id}/status`,{status:n},{token:t});x((t=>({...t,[e.id]:a.order}))),await _()}catch(a){x((t=>({...t,[e.id]:{error:a.message}})))}finally{h(null)}},S=l||[],A=Object.entries(m).filter((e=>{let[t]=e;return!S.some((e=>String(e.id)===t))}));return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(i.tU,{children:[(0,o.jsx)(i.Ez,{$active:"open"===n,onClick:()=>r("open"),children:"Open"}),(0,o.jsx)(i.Ez,{$active:"done"===n,onClick:()=>r("done"),children:"Done today"})]}),c&&(0,o.jsx)(i.$T,{$tone:"bad",children:c}),A.map((e=>{let[t,n]=e;return n.auto_stamp?(0,o.jsxs)(i.$T,{$tone:n.auto_stamp.ok?"ok":"warn",children:["Order completed. ",n.auto_stamp.ok?`Stamp added (${n.auto_stamp.stamps}/${n.auto_stamp.needed}${n.auto_stamp.reward?", reward unlocked \ud83c\udf89":""}).`:`No stamp: ${n.auto_stamp.message}.`,n.auto_stamp.receipt_link&&!n.auto_stamp.queued&&(0,o.jsx)(i.fI,{style:{marginTop:8},children:(0,o.jsx)(i.$n,{$variant:"whatsapp",onClick:()=>(0,s.JT)(n.auto_stamp.receipt_link),children:"Send stamp receipt"})})]},t):null})),!l&&!c&&(0,o.jsx)(i.y$,{}),l&&0===l.length&&(0,o.jsx)(i.Zp,{children:(0,o.jsx)(i.QX,{children:"open"===n?"No open orders right now.":"Nothing finished yet today."})}),S.map((e=>{const t=m[e.id];return(0,o.jsxs)(i.Zp,{children:[(0,o.jsxs)(i.fI,{$between:!0,children:[(0,o.jsx)(i.H2,{children:e.number}),(0,o.jsx)(i.ab,{$tone:$[e.status],children:y(e)})]}),(0,o.jsxs)(i.QX,{$small:!0,children:[e.delivery_type,e.table_number?` \xb7 table ${e.table_number}`:""," \xb7 ",e.customer_name||"\u2014"," \xb7 ",w(e.created_at)]}),(0,o.jsx)(b,{children:e.items.map(((e,t)=>(0,o.jsxs)("div",{children:[e.quantity," \xd7 ",e.name]},t)))}),t&&t.error&&(0,o.jsx)(i.$T,{$tone:"bad",children:t.error}),"ready"===e.status&&t&&t.whatsapp_link&&(t.queued?(0,o.jsx)(i.QX,{children:"Customer told on WhatsApp automatically."}):(0,o.jsx)(i.$n,{$variant:"whatsapp",$big:!0,onClick:()=>(0,s.JT)(t.whatsapp_link),children:"Tell the customer on WhatsApp"})),"ready"===e.status&&!e.has_phone&&(0,o.jsx)(i.QX,{$small:!0,children:"No phone on this order: call the customer by name."}),g[e.status]&&(0,o.jsxs)(i.fI,{children:[(0,o.jsx)(i.$n,{$big:!0,$block:!0,disabled:u===e.id,onClick:()=>C(e,g[e.status]),children:v(e)}),j===e.id?(0,o.jsx)(i.$n,{$variant:"danger",disabled:u===e.id,onClick:()=>C(e,"cancelled"),children:"Confirm cancel"}):(0,o.jsx)(i.$n,{$variant:"ghost",disabled:u===e.id,onClick:()=>k(e.id),"aria-label":"Cancel order",children:"\u2715"})]})]},e.id)}))]})}var k=n(93327);const _=r.Ay.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 6px 0;
  span { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--brand); }
  span.on { background: var(--brand); }
`,C=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`;function S(e){let{slug:t,onSignedIn:n}=e;const[r,l]=(0,a.useState)(null),[d,c]=(0,a.useState)(null),[p,u]=(0,a.useState)(null),[h,x]=(0,a.useState)(""),[f,g]=(0,a.useState)(!1),[$,b]=(0,a.useState)(!1),[v,y]=(0,a.useState)({username:t,password:""});(0,a.useEffect)((()=>{s.FH.get(`/p/${t}/staff`).then(l).catch((e=>c(e.message)))}),[t]);const w=(0,a.useCallback)((async e=>{g(!0),c(null);try{const a=await s.FH.post("/staff/login",{restaurant:t,staff_id:p.id,pin:e});n({token:a.accessToken,name:a.staff.name})}catch(a){c(a.message),x("")}finally{g(!1)}}),[t,p,n]);return r?(0,o.jsx)(i.YW,{$brand:r.restaurant.main_color,children:(0,o.jsxs)(i.B_,{children:[(0,o.jsx)(i.mz,{restaurant:r.restaurant}),!p&&!$&&(0,o.jsxs)(i.Zp,{children:[(0,o.jsx)(i.H1,{children:"Who's at the counter?"}),0===r.staff.length&&(0,o.jsx)(i.QX,{children:"No staff yet. The owner adds staff and PINs in the dashboard (Staff tab)."}),(0,o.jsx)(C,{children:r.staff.map((e=>(0,o.jsx)(i.$n,{$big:!0,$variant:"ghost",onClick:()=>{u(e),x(""),c(null)},children:e.name},e.id)))}),(0,o.jsx)(i.$n,{$variant:"ghost",onClick:()=>b(!0),children:"I'm the owner"})]}),p&&(0,o.jsxs)(i.Zp,{children:[(0,o.jsxs)(i.fI,{$between:!0,children:[(0,o.jsx)(i.H2,{children:p.name}),(0,o.jsx)(i.$n,{$variant:"ghost",onClick:()=>u(null),children:"Back"})]}),(0,o.jsx)(i.QX,{children:"Enter your PIN"}),(0,o.jsx)(_,{"aria-label":`${h.length} digits entered`,children:[0,1,2,3,4,5].slice(0,Math.max(4,h.length)).map((e=>(0,o.jsx)("span",{className:e<h.length?"on":""},e)))}),(0,o.jsx)(m,{value:h,onChange:x,max:6}),(0,o.jsx)(i.$n,{$big:!0,disabled:f||h.length<4,onClick:()=>w(h),children:"Sign in"}),d&&(0,o.jsx)(i.$T,{$tone:"bad",children:d})]}),$&&(0,o.jsxs)(i.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),g(!0),c(null);try{const e=await(0,s.uz)(v.username,v.password);if((await s.FH.get("/staff/me",{token:e.accessToken})).restaurant.name!==t)throw new Error("This login belongs to another restaurant.");n({token:e.accessToken,name:"Owner"})}catch(a){c(a.message)}finally{g(!1)}},children:[(0,o.jsxs)(i.fI,{$between:!0,children:[(0,o.jsx)(i.H2,{children:"Owner sign-in"}),(0,o.jsx)(i.$n,{type:"button",$variant:"ghost",onClick:()=>b(!1),children:"Back"})]}),(0,o.jsx)(i.JU,{htmlFor:"u",children:"Username"}),(0,o.jsx)(i.pd,{id:"u",value:v.username,onChange:e=>y({...v,username:e.target.value}),autoComplete:"username"}),(0,o.jsx)(i.JU,{htmlFor:"p",children:"Password"}),(0,o.jsx)(i.pd,{id:"p",type:"password",value:v.password,onChange:e=>y({...v,password:e.target.value}),autoComplete:"current-password"}),d&&(0,o.jsx)(i.$T,{$tone:"bad",children:d}),(0,o.jsx)(i.$n,{type:"submit",$big:!0,disabled:f,children:"Sign in"})]}),!p&&!$&&d&&(0,o.jsx)(i.$T,{$tone:"bad",children:d})]})}):(0,o.jsx)(i.YW,{children:d?(0,o.jsx)(i.B_,{children:(0,o.jsx)(i.$T,{$tone:"bad",children:d})}):(0,o.jsx)(i.y$,{})})}function A(e){let{slug:t}=e;const[n,r]=(0,a.useState)((()=>s.hB.get(t))),[l,d]=(0,a.useState)(null),[c,p]=(0,a.useState)(null),[u,h]=(0,a.useState)(null),m=(0,a.useCallback)((()=>{s.hB.clear(t),r(null),d(null),h(null)}),[t]);if((0,a.useEffect)((()=>{n&&s.FH.get("/staff/me",{token:n.token}).then((e=>{d(e),p(null)})).catch((e=>401===e.status||403===e.status?m():p(e.message)))}),[n,m]),!n)return(0,o.jsx)(S,{slug:t,onSignedIn:e=>{s.hB.set(t,e),r(e)}});if(!l)return(0,o.jsx)(i.YW,{children:c?(0,o.jsxs)(i.B_,{children:[(0,o.jsx)(i.$T,{$tone:"bad",children:c}),(0,o.jsx)(i.$n,{onClick:m,children:"Sign out"})]}):(0,o.jsx)(i.y$,{})});const f=e=>l.features.includes(e),g=[f("loyalty")&&l.permissions.includes("stamps.add")&&{key:"stamp",label:"Stamp"},f("order_tracking")&&l.permissions.includes("orders.view")&&{key:"orders",label:"Orders"},f("appointments")&&l.permissions.includes("appointments.view")&&{key:"appointments",label:"Appointments"}].filter(Boolean),$=u||g[0]&&g[0].key,b=l.program&&l.program.is_active;return(0,o.jsx)(i.YW,{$brand:l.restaurant.main_color,children:(0,o.jsxs)(i.B_,{children:[(0,o.jsx)(i.mz,{restaurant:l.restaurant,right:(0,o.jsx)(i.$n,{$variant:"ghost",onClick:m,children:"Sign out"})}),(0,o.jsxs)(i.QX,{$small:!0,children:["Signed in as ",l.actor.name," (",l.actor.role,")"]}),g.length>1&&(0,o.jsx)(i.tU,{children:g.map((e=>(0,o.jsx)(i.Ez,{$active:$===e.key,onClick:()=>h(e.key),children:e.label},e.key)))}),0===g.length&&(0,o.jsx)(i.$T,{children:"Nothing is switched on for your role yet. Ask the owner."}),"stamp"===$&&(b?(0,o.jsx)(x,{token:n.token,program:l.program}):(0,o.jsx)(i.$T,{$tone:"warn",children:"The loyalty card isn't set up yet. The owner sets it up in the dashboard (Loyalty tab)."})),"orders"===$&&(0,o.jsx)(j,{token:n.token}),"appointments"===$&&(0,o.jsx)(k.A,{token:n.token,loyaltyOn:f("loyalty")&&b})]})})}},45243:(e,t,n)=>{n.d(t,{Eq:()=>d,FH:()=>u,JT:()=>f,M6:()=>x,UY:()=>s,hB:()=>o,hs:()=>h,uz:()=>m});var a=n(11222),r=n(26557);const s="https://api.menugic.com/public/engage",i=e=>`menugic_staff_${e}`,o={get(e){try{return JSON.parse(localStorage.getItem(i(e))||"null")}catch(t){return null}},set(e,t){try{localStorage.setItem(i(e),JSON.stringify(t))}catch(n){}},clear(e){try{localStorage.removeItem(i(e))}catch(t){}}},l=e=>`menugic_card_${e}`,d={get(e){try{return localStorage.getItem(l(e))||null}catch(t){return null}},set(e,t){try{localStorage.setItem(l(e),t)}catch(n){}},clear(e){try{localStorage.removeItem(l(e))}catch(t){}}},c=e=>{const t=e&&e.response&&e.response.data,n=new Error(t&&t.message||"Something went wrong. Check the connection and try again.");return n.status=e&&e.response&&e.response.status,n.code=t&&t.code,n.data=t,n},p=async function(e,t){let{token:n,data:r,params:i,headers:o}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{return(await(0,a.A)({method:e,url:`${s}${t}`,data:r,params:i,headers:{...n?{Authorization:`Bearer ${n}`}:{},...o||{}}})).data}catch(l){throw c(l)}},u={get:(e,t)=>p("get",e,t),post:function(e,t){return p("post",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},put:function(e,t){return p("put",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},patch:function(e,t){return p("patch",e,{...arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},data:t})},del:(e,t)=>p("delete",e,t)},h=()=>(0,r.getCookie)("accessToken"),m=async(e,t)=>{try{return(await a.A.post("https://api.menugic.com/auth/signin",{username:e,password:t})).data}catch(n){throw c(n)}},x=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,f=e=>{if(!e)return;window.open(e,"_blank","noopener")||(window.location.href=e)}},34827:(e,t,n)=>{n.d(t,{$T:()=>$,$n:()=>h,B_:()=>i,Ez:()=>I,H1:()=>d,H2:()=>c,JU:()=>u,OY:()=>A,QX:()=>p,XI:()=>S,YW:()=>s,Zp:()=>o,ab:()=>g,fI:()=>l,fs:()=>f,l6:()=>x,mz:()=>_,pd:()=>m,tU:()=>T,xA:()=>C,y$:()=>v});n(82483);var a=n(41190),r=n(56723);const s=a.Ay.div`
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
`,i=a.Ay.div`
  max-width: ${e=>e.$wide?"1100px":"520px"};
  margin: 0 auto;
  padding: 16px 16px calc(32px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 14px;
`,o=a.Ay.section`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: ${e=>e.$tight?"12px 14px":"18px"};
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`,l=a.Ay.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.$gap||"10px"};
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: ${e=>e.$between?"space-between":"flex-start"};
  min-width: 0;
`,d=a.Ay.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  text-wrap: balance;
`,c=a.Ay.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
`,p=a.Ay.div`
  color: var(--muted);
  font-size: ${e=>e.$small?"12.5px":"14px"};
  line-height: 1.45;
`,u=a.Ay.label`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
`,h=a.Ay.button`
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
`,m=a.Ay.input`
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
`,x=a.Ay.select`
  width: 100%;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 12px;
  font-size: 16px;
  background: #fff;
`,f=a.Ay.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: 90px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
`,g=a.Ay.span`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12.5px;
  font-weight: 700;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"warn"===e.$tone?"#fef3e2":"bad"===e.$tone?"#fdecea":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"warn"===e.$tone?"var(--warn)":"bad"===e.$tone?"var(--bad)":"var(--muted)"};
  white-space: nowrap;
`,$=a.Ay.div`
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 14.5px;
  line-height: 1.45;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"bad"===e.$tone?"#fdecea":"warn"===e.$tone?"#fef3e2":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"bad"===e.$tone?"var(--bad)":"warn"===e.$tone?"var(--warn)":"var(--ink)"};
`,b=a.i7`to { transform: rotate(360deg); }`,v=a.Ay.div`
  width: 28px;
  height: 28px;
  border: 3px solid var(--line);
  border-top-color: var(--brand);
  border-radius: 50%;
  animation: ${b} 0.8s linear infinite;
  margin: 40px auto;
`,y=a.Ay.header`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,w=a.Ay.img`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: contain;
  background: #fff;
  border: 1px solid var(--line);
  flex: none;
`,j=a.Ay.div`
  font-weight: 800;
  font-size: 17px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,k=a.Ay.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;function _(e){let{restaurant:t,lang:n,onLang:a,right:s}=e;return t?(0,r.jsxs)(y,{children:[t.logo_url&&(0,r.jsx)(w,{src:t.logo_url,alt:""}),(0,r.jsx)(j,{children:t.display_name}),s,a&&t.languages&&String(t.languages).includes("ar")&&(0,r.jsx)(k,{type:"button",onClick:a,children:"ar"===n?"English":"\u0639\u0631\u0628\u064a"})]}):null}const C=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$min||"240px"}, 1fr));
  gap: 12px;
`,S=a.Ay.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th, td { padding: 10px 8px; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; }
  th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); font-weight: 600; }
  td { font-variant-numeric: tabular-nums; }
`,A=a.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,T=a.Ay.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
`,I=a.Ay.button`
  border: 1px solid ${e=>e.$active?"var(--brand)":"var(--line)"};
  background: ${e=>e.$active?"var(--brand)":"#fff"};
  color: ${e=>e.$active?"#fff":"var(--ink)"};
  border-radius: 999px;
  padding: 9px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
`},26557:(e,t,n)=>{n.d(t,{TV:()=>o,Yj:()=>c,getCookie:()=>d,w2:()=>i});var a=n(38);const r=["accessToken","userInfo"];let s=null;const i=(e,t)=>{s={accessToken:e,userInfo:t}},o=(e,t)=>{if(s&&r.includes(e))return void(s[e]=t);const n=new Date;n.setFullYear(n.getFullYear()+1),a.A.set(e,t,{expires:n,...l()})},l=()=>({secure:"undefined"!==typeof window&&"https:"===window.location.protocol,sameSite:"Lax"}),d=e=>s&&r.includes(e)?s[e]:a.A.get(e),c=e=>{s&&r.includes(e)||a.A.remove(e)}},38:(e,t,n)=>{function a(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)e[a]=n[a]}return e}n.d(t,{A:()=>r});var r=function e(t,n){function r(e,r,s){if("undefined"!==typeof document){"number"===typeof(s=a({},n,s)).expires&&(s.expires=new Date(Date.now()+864e5*s.expires)),s.expires&&(s.expires=s.expires.toUTCString()),e=encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var i="";for(var o in s)s[o]&&(i+="; "+o,!0!==s[o]&&(i+="="+s[o].split(";")[0]));return document.cookie=e+"="+t.write(r,e)+i}}return Object.create({set:r,get:function(e){if("undefined"!==typeof document&&(!arguments.length||e)){for(var n=document.cookie?document.cookie.split("; "):[],a={},r=0;r<n.length;r++){var s=n[r].split("="),i=s.slice(1).join("=");try{var o=decodeURIComponent(s[0]);if(a[o]=t.read(i,o),e===o)break}catch(l){}}return e?a[e]:a}},remove:function(e,t){r(e,"",a({},t,{expires:-1}))},withAttributes:function(t){return e(this.converter,a({},this.attributes,t))},withConverter:function(t){return e(a({},this.converter,t),this.attributes)}},{attributes:{value:Object.freeze(n)},converter:{value:Object.freeze(t)}})}({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})}}]);
//# sourceMappingURL=9692.8c89e815.chunk.js.map
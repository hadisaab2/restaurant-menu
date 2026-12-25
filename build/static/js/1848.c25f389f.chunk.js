"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[1848],{93327:(e,n,t)=>{t.d(n,{A:()=>p});var s=t(82483),a=t(45243),r=t(34827),i=t(56723);const l=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Beirut"}).format(new Date),o=e=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Beirut",hour:"2-digit",minute:"2-digit"}).format(new Date(e)),d={booked:"warn",confirmed:void 0,came:"ok",no_show:"bad",cancelled:"bad"},c={booked:"Booked",confirmed:"Confirmed",came:"Came",no_show:"No-show",cancelled:"Cancelled"};function p(e){let{token:n,loyaltyOn:t}=e;const[p,h]=(0,s.useState)(l()),[m,x]=(0,s.useState)(null),[u,g]=(0,s.useState)(null),[f,j]=(0,s.useState)(!1),[b,y]=(0,s.useState)({customer_name:"",phone:"",time:"10:00",duration_minutes:30,product_id:"",note:""}),[w,$]=(0,s.useState)(!1),[_,v]=(0,s.useState)(null),k=(0,s.useCallback)((async()=>{try{x(await a.FH.get("/staff/appointments",{token:n,params:{date:p}})),g(null)}catch(e){g(e.message)}}),[n,p]);(0,s.useEffect)((()=>{x(null),k()}),[k]);const S=async(e,s)=>{$(!0),v(null);try{const r=await a.FH.post(`/staff/appointments/${e.id}/status`,{status:s},{token:n});"confirmed"===s&&v({tone:"ok",text:`${e.customer_name} confirmed.`,link:r.confirm_link,label:"Send confirmation on WhatsApp"}),"came"===s&&r.can_stamp&&t&&v({tone:"ok",text:`${e.customer_name} came.`,stampFor:e}),k()}catch(r){v({tone:"bad",text:r.message})}finally{$(!1)}},C=e=>n=>y({...b,[e]:n.target.value}),A=m&&m.services||[];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r.Zp,{$tight:!0,children:(0,i.jsxs)(r.fI,{$between:!0,$wrap:!0,children:[(0,i.jsx)(r.pd,{type:"date",value:p,onChange:e=>h(e.target.value||l()),style:{maxWidth:200}}),(0,i.jsx)(r.$n,{onClick:()=>j(!f),children:f?"Close":"+ New appointment"})]})}),f&&(0,i.jsxs)(r.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),$(!0),v(null);try{const e=await a.FH.post("/staff/appointments",{...b,product_id:b.product_id||null,start_at:`${p}T${b.time}`},{token:n});v({tone:"ok",text:`Booked ${e.appointment.customer_name} at ${o(e.appointment.start_at)}.`,link:e.confirm_link,label:"Send confirmation on WhatsApp"}),j(!1),y({...b,customer_name:"",phone:"",note:""}),k()}catch(t){v({tone:"bad",text:t.message})}finally{$(!1)}},children:[(0,i.jsxs)(r.H2,{children:["New appointment \xb7 ",p]}),(0,i.jsx)(r.JU,{htmlFor:"an",children:"Name"}),(0,i.jsx)(r.pd,{id:"an",required:!0,value:b.customer_name,onChange:C("customer_name")}),(0,i.jsx)(r.JU,{htmlFor:"ap",children:"Phone"}),(0,i.jsx)(r.pd,{id:"ap",required:!0,type:"tel",inputMode:"tel",dir:"ltr",placeholder:"70 123 456",value:b.phone,onChange:C("phone")}),(0,i.jsxs)(r.fI,{$wrap:!0,children:[(0,i.jsxs)("div",{style:{flex:1,minWidth:120},children:[(0,i.jsx)(r.JU,{htmlFor:"at",children:"Time"}),(0,i.jsx)(r.pd,{id:"at",type:"time",required:!0,value:b.time,onChange:C("time")})]}),(0,i.jsxs)("div",{style:{flex:1,minWidth:120},children:[(0,i.jsx)(r.JU,{htmlFor:"ad",children:"Minutes"}),(0,i.jsx)(r.pd,{id:"ad",type:"number",min:"5",max:"600",value:b.duration_minutes,onChange:C("duration_minutes")})]})]}),A.length>0&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r.JU,{htmlFor:"as",children:"Service"}),(0,i.jsxs)(r.l6,{id:"as",value:b.product_id,onChange:C("product_id"),children:[(0,i.jsx)("option",{value:"",children:"\u2014"}),A.map((e=>(0,i.jsx)("option",{value:e.id,children:e.en_name},e.id)))]})]}),(0,i.jsx)(r.JU,{htmlFor:"ano",children:"Note"}),(0,i.jsx)(r.fs,{id:"ano",value:b.note,onChange:C("note")}),(0,i.jsx)(r.$n,{type:"submit",$big:!0,disabled:w,children:"Book"})]}),_&&(0,i.jsxs)(r.$T,{$tone:_.tone,children:[(0,i.jsx)("div",{children:_.text}),_.link&&(0,i.jsx)(r.fI,{style:{marginTop:8},children:(0,i.jsx)(r.$n,{$variant:"whatsapp",onClick:()=>(0,a.JT)(_.link),children:_.label})}),_.stampFor&&(0,i.jsx)(r.fI,{style:{marginTop:8},children:(0,i.jsx)(r.$n,{disabled:w,onClick:()=>(async e=>{$(!0);try{const t=await a.FH.post("/staff/stamps",{phone:e.phone,name:e.customer_name,confirm_new:!0,offers_opt_in:!1,idempotency_key:`appt-${e.id}-${(0,a.M6)()}`},{token:n});v({tone:"ok",text:`Stamp added: ${t.customer.stamps}/${t.customer.needed}${t.reward_issued?" \xb7 reward unlocked \ud83c\udf89":""}.`,link:t.queued?null:t.receipt_link,label:"Send stamp receipt"})}catch(t){v({tone:"warn",text:t.message})}finally{$(!1)}})(_.stampFor),children:"+1 loyalty stamp"})})]}),u&&(0,i.jsx)(r.$T,{$tone:"bad",children:u}),!m&&!u&&(0,i.jsx)(r.y$,{}),m&&0===m.appointments.length&&(0,i.jsx)(r.Zp,{children:(0,i.jsx)(r.QX,{children:"No appointments on this day."})}),m&&m.appointments.map((e=>{const n=A.find((n=>n.id===e.product_id)),t="booked"===e.status||"confirmed"===e.status;return(0,i.jsxs)(r.Zp,{children:[(0,i.jsxs)(r.fI,{$between:!0,children:[(0,i.jsxs)(r.H2,{children:[o(e.start_at)," \xb7 ",e.customer_name]}),(0,i.jsx)(r.ab,{$tone:d[e.status],children:c[e.status]})]}),(0,i.jsxs)(r.QX,{$small:!0,dir:"ltr",children:[e.phone," \xb7 ",e.duration_minutes," min",n?` \xb7 ${n.en_name}`:"",e.reminded?" \xb7 reminder sent":""]}),e.note&&(0,i.jsx)(r.QX,{children:e.note}),t&&(0,i.jsxs)(r.fI,{$wrap:!0,children:["booked"===e.status&&(0,i.jsx)(r.$n,{disabled:w,onClick:()=>S(e,"confirmed"),children:"Confirm"}),(0,i.jsx)(r.$n,{$variant:"ok",disabled:w,onClick:()=>S(e,"came"),children:"Came"}),(0,i.jsx)(r.$n,{$variant:"ghost",disabled:w,onClick:()=>S(e,"no_show"),children:"No-show"}),(0,i.jsx)(r.$n,{$variant:"ghost",disabled:w,onClick:()=>S(e,"cancelled"),children:"Cancel"}),!e.reminded&&(0,i.jsx)(r.$n,{$variant:"whatsapp",onClick:()=>(0,a.JT)(e.reminder_link),children:"Remind"})]})]},e.id)}))]})}},81557:(e,n,t)=>{t.d(n,{A:()=>C});var s=t(82483),a=t(41190),r=t(42751),i=t(24232),l=t(68959),o=t(56723);const d=`url("data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.25  0 0 0 0 0.17  0 0 0 0 0.08  0 0 0 0.2 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>")}")`,c=e=>e<=4?e:e<=6?3:e<=8?4:e<=10?5:6,p=a.i7`
  0% { transform: scale(.3); opacity: 0; }
  65% { transform: scale(1.12); opacity: 1; }
  100% { transform: scale(1); }
`,h=a.Ay.div`
  container-type: inline-size;
  width: 100%;
`,m=a.Ay.div`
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
  ${e=>e.$texture&&a.AH`
    &::before { content: ""; position: absolute; inset: 0; background: ${d}; z-index: -1; pointer-events: none; }
  `}
`,x=a.Ay.div`
  height: max(1.5px, 0.45cqw);
  background: ${e=>e.$c.lines};
  border-radius: 1cqw;
  flex: ${e=>e.$grow?"1":"none"};
  min-width: 6cqw;
`,u=a.Ay.div`
  flex: 1;
  min-height: 0;
  display: ${e=>e.$split?"grid":"flex"};
  ${e=>e.$split?"grid-template-columns: 40% 1fr; align-items: center; gap: 4cqw;":"flex-direction: column; align-items: center; gap: 3.4cqw;"}
`,g=a.Ay.div`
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
`,f=a.Ay.div`
  font-size: 6cqw;
  font-weight: ${e=>e.$font.weight};
  line-height: 1.05;
  text-align: center;
  overflow-wrap: anywhere;
`,j=a.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2.4cqw;
  min-width: 0;
`,b=a.Ay.div`
  font-size: ${e=>e.$split?"5.6cqw":"7cqw"};
  font-weight: ${e=>e.$font.weight};
  letter-spacing: ${e=>e.$ar?"0":e.$font.spacing};
  text-transform: ${e=>e.$ar?"none":"uppercase"};
  line-height: 1;
  text-align: center;
  white-space: nowrap;
`,y=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$cols}, ${e=>e.$size}cqw);
  gap: ${e=>e.$gap}cqw;
  justify-content: center;
`,w=a.Ay.div`
  width: ${e=>e.$size}cqw;
  height: ${e=>e.$size}cqw;
  border-radius: 50%;
  display: grid;
  place-items: center;
  position: relative;
  background: ${e=>e.$reward?e.$c.reward:e.$on?e.$c.filled:e.$c.empty};
  color: ${e=>e.$reward?e.$c.reward_text:e.$c.icon};
  box-shadow: ${e=>e.$on&&e.$glow?`0 0 0 0.3cqw ${(0,l.B3)(e.$reward?e.$c.reward:e.$c.filled,.5)}, 0 0 2.4cqw ${(0,l.B3)(e.$reward?e.$c.reward:e.$c.filled,.7)}`:"none"};
  svg, img { width: 58%; height: 58%; object-fit: contain; }
  ${e=>e.$animate&&a.AH`
    animation: ${p} 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  `}
`,$=a.Ay.span`
  /* Long badges (FREE, 50%, مجاناً) shrink to stay inside the circle. */
  font-size: ${e=>e.$size*(e.$len>4?.2:e.$len>3?.23:.27)}cqw;
  font-weight: ${e=>e.$font.weight};
  letter-spacing: -0.01em;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
`,_=a.Ay.span`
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
`,v=a.Ay.div`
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
`,k=a.Ay.div`
  display: flex;
  align-items: center;
  gap: 3cqw;
  min-height: 3cqw;
  margin-top: ${e=>e.$split?"2.6cqw":"0"};
`,S=a.Ay.div`
  font-size: 3cqw;
  font-weight: ${e=>e.$font.weight};
  letter-spacing: ${e=>e.$ar?"0":"0.07em"};
  text-transform: ${e=>e.$ar?"none":"uppercase"};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 62%;
  font-variant-numeric: tabular-nums;
`;function C(e){let{restaurant:n,design:t={},stamps:a=0,needed:d=8,holder:p,code:C,rewardEn:A="",rewardAr:I="",lang:F="en",animateLast:N=!1,labels:z={},style:T}=e;(0,s.useEffect)(l.HK,[]);const q=Math.max(1,Math.min(50,Number(d)||8)),R=Math.max(0,Math.min(q,Number(a)||0)),E=T||(0,l.m)({design:t,brandColor:n&&n.main_color,needed:q,rewardEn:A,rewardAr:I}),H=E.colors,M=l.pQ[E.font]||l.pQ.fredoka,J="ar"===F,L="split"===E.layout&&q<=10,D=c(q),O=L?D<=4?10.4:8.8:D<=4?13:5===D?11.6:10.2,B=L?D<=4?1.8:1.4:2.2,Q=(0,i.dx)(t.stamp_icon),U=t.stamp_icon_url?(0,o.jsx)("img",{src:t.stamp_icon_url,alt:""}):(0,o.jsx)(Q,{"aria-hidden":!0}),W=[E.photo?`linear-gradient(${(0,l.B3)("#000000",E.overlay)}, ${(0,l.B3)("#000000",E.overlay)}), url("${E.photo}") center/cover`:null,H.bg2?`linear-gradient(135deg, ${H.bg} 0%, ${H.bg2} 100%)`:H.bg].filter(Boolean).join(", "),Z=J?E.title_ar:E.title_en,P=J?E.tagline_ar:E.tagline_en,X=J?E.badge_ar:E.badge_en,Y=[p,C].filter(Boolean).join(" \xb7 ");return(0,o.jsx)(h,{children:(0,o.jsxs)(m,{$split:L,$c:H,$bg:W,$font:M,$texture:E.texture,dir:J?"rtl":"ltr",role:"group","aria-label":z.aria||`${R} / ${q}`,children:[E.showLines&&(0,o.jsx)(x,{$c:H,style:{marginBottom:L?"3.2cqw":0}}),(0,o.jsxs)(u,{$split:L,children:[(0,o.jsx)(g,{$split:L,children:n&&n.logo_url?(0,o.jsx)("img",{src:n.logo_url,alt:n.display_name||""}):(0,o.jsx)(f,{$font:M,children:n?n.display_name:""})}),(0,o.jsxs)(j,{children:[Z&&(0,o.jsx)(b,{$split:L,$font:M,$ar:J,children:Z}),(0,o.jsx)(y,{$cols:D,$size:O,$gap:B,children:Array.from({length:q},((e,n)=>{const t=n<R,s=n===q-1;return(0,o.jsxs)(w,{$on:t,$reward:s,$c:H,$size:O,$glow:E.glow,$animate:N&&t&&n===R-1,children:[s?(0,o.jsx)($,{$size:O,$font:M,$len:(X||"\u2605").length,children:X||"\u2605"}):t?U:null,s&&t&&(0,o.jsx)(_,{$c:H,children:(0,o.jsx)(r.CMH,{"aria-hidden":!0})})]},n)}))}),P&&(0,o.jsx)(v,{$split:L,$font:M,$ar:J,children:P})]})]}),(0,o.jsxs)(k,{$split:L,children:[Y&&(0,o.jsx)(S,{$font:M,$ar:J,dir:"auto",children:Y}),E.showLines&&(0,o.jsx)(x,{$c:H,$grow:!0})]})]})})}},24232:(e,n,t)=>{t.d(n,{$7:()=>r,dx:()=>i});var s=t(42751),a=t(3087);const r=[{key:"star",label:"Star",Icon:s.gt3},{key:"heart",label:"Heart",Icon:s.Mbv},{key:"pizza",label:"Pizza slice",Icon:a.Fc6},{key:"coffee",label:"Coffee",Icon:a.hR2},{key:"burger",label:"Burger",Icon:a.c9V},{key:"donut",label:"Donut",Icon:a.TKb},{key:"icecream",label:"Ice cream",Icon:a.Zw8},{key:"croissant",label:"Croissant",Icon:a.Rf7},{key:"cake",label:"Cake",Icon:a.JQW},{key:"cupcake",label:"Cupcake",Icon:a.F3g},{key:"shawarma",label:"Shawarma",Icon:a.iwp},{key:"sushi",label:"Sushi",Icon:a.upc},{key:"taco",label:"Taco",Icon:a.Fok},{key:"fries",label:"Fries",Icon:a.AJQ},{key:"chicken",label:"Chicken",Icon:a.Mp$},{key:"drink",label:"Soft drink",Icon:a.aPB},{key:"juice",label:"Juice",Icon:a.Rr},{key:"flame",label:"Flame",Icon:s.Itl},{key:"leaf",label:"Leaf",Icon:s.sHz},{key:"crown",label:"Crown",Icon:a.GuV}],i=e=>(r.find((n=>n.key===e))||r[0]).Icon},1848:(e,n,t)=>{t.r(n),t.d(n,{default:()=>Fe,engageSections:()=>Ae.S});var s=t(82483),a=t(41190),r=t(26557),i=t(45243),l=t(93327),o=t(82519),d=t(23934),c=t(918),p=t(73817),h=t(8426),m=t(57783),x=t(84543),u=t(25844),g=t(45745),f=t(81557),j=t(13778),b=t(42751),y=t(24232),w=t(68959),$=t(85973),_=t(79720),v=t(56723);const k=a.Ay.div`
  display: grid;
  grid-template-columns: minmax(320px, 460px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  @media (max-width: 1000px) { grid-template-columns: 1fr; }
`,S=a.Ay.div`
  position: sticky;
  top: 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  @media (max-width: 1000px) { position: static; }
`,C=a.Ay.div`
  border-radius: 22px;
  padding: 34px 26px;
  background:
    radial-gradient(120% 90% at 0% 0%, #eef0f8 0%, transparent 60%),
    radial-gradient(120% 90% at 100% 100%, #f6efe7 0%, transparent 60%),
    #f7f7fa;
  border: 1px solid #e9ebf1;
  display: flex;
  flex-direction: column;
  gap: 18px;
`,A=a.Ay.div`
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
`,I=a.Ay.div`
  display: inline-flex;
  padding: 3px;
  gap: 3px;
  border-radius: 10px;
  background: #e9ebf3;
  button {
    border: 0;
    background: transparent;
    padding: 6px 12px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 12.5px;
    color: #5d6470;
    cursor: pointer;
  }
  button[aria-pressed="true"] { background: #fff; color: #1e1b4b; box-shadow: 0 1px 3px rgba(16, 24, 40, 0.15); }
`,F=a.Ay.label`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
  input { flex: 1; accent-color: var(--accent); }
  b { min-width: 46px; text-align: end; color: var(--ink); font-variant-numeric: tabular-nums; }
`,N=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  padding-bottom: 84px;
`,z=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 12px;
`,T=a.Ay.button`
  border: 2px solid ${e=>e.$on?"var(--accent)":"transparent"};
  background: ${e=>e.$on?"color-mix(in srgb, var(--accent) 7%, #fff)":"#f6f7fb"};
  border-radius: 16px;
  padding: 10px 10px 9px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 9px;
  color: var(--ink);
  text-align: start;
  transition: transform 0.15s ease, border-color 0.15s ease;
  &:hover { transform: translateY(-2px); }
  span { display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 700; padding: 0 2px; }
  span svg { width: 12px; height: 12px; color: var(--accent); }
`,q=a.Ay.span`
  width: 100%;
  aspect-ratio: 1.75;
  border-radius: 8px;
  background: #1a3a2f;
  display: grid;
  gap: 4px;
  padding: 8px;
  box-sizing: border-box;
  grid-template-columns: ${e=>e.$split?"38% 1fr":"1fr"};
  i { border-radius: 3px; background: rgba(255, 255, 255, 0.85); }
  i:first-child { background: #d3b27a; ${e=>e.$split?"":"width: 30%; justify-self: center; height: 12px;"} }
  i:last-child { background: repeating-radial-gradient(circle at 6px 6px, #e2d6c8 0 4px, transparent 4.5px 11px); }
`,R=a.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  input { width: 18px; height: 18px; accent-color: var(--accent); }
`,E=a.Ay.div`
  display: grid;
  grid-template-columns: 130px 1fr 1fr;
  gap: 10px 12px;
  align-items: center;
  label { font-size: 13px; font-weight: 700; color: var(--muted); }
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`,H=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: 8px;
`,M=a.Ay.button`
  aspect-ratio: 1;
  border-radius: 14px;
  border: 2px solid ${e=>e.$on?"var(--accent)":"#e9ebf1"};
  background: ${e=>e.$on?e.$bg:"#fff"};
  color: ${e=>e.$on?e.$fg:"var(--ink)"};
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform 0.12s ease;
  &:hover { transform: translateY(-1px); }
  svg { width: 24px; height: 24px; }
  img { width: 60%; height: 60%; object-fit: contain; }
`,J=a.Ay.div`
  position: sticky;
  bottom: 12px;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px 12px 18px;
  border-radius: 16px;
  background: #111827;
  color: #fff;
  box-shadow: 0 18px 40px -18px rgba(15, 23, 42, 0.7);
  font-size: 14px;
  font-weight: 600;
  span { display: flex; align-items: center; gap: 8px; }
  span i { width: 8px; height: 8px; border-radius: 50%; background: ${e=>e.$dirty?"#fbbd56":"#34d399"}; }
`,L=[["bg","Background"],["bg2","Second background (gradient)"],["text","Text"],["lines","Lines"],["empty","Empty circle"],["filled","Stamped circle"],["icon","Stamp icon"],["reward","Reward circle"],["reward_text","Reward text"]],D=e=>{try{return e?JSON.parse(e):null}catch(n){return null}};function O(){var e,n;const[t,a]=(0,s.useState)(null),[r,l]=(0,s.useState)(null),[o,d]=(0,s.useState)(null),[c,p]=(0,s.useState)(""),[h,m]=(0,s.useState)(null),[x,u]=(0,s.useState)(!1),[g,j]=(0,s.useState)("en"),[O,B]=(0,s.useState)(null),Q=(0,s.useRef)(null),U=(0,s.useRef)(null);(0,s.useEffect)(w.HK,[]),(0,s.useEffect)((()=>{i.FH.get("/owner/program",{token:(0,i.hs)()}).then((e=>{const n=e.restaurant&&e.restaurant.main_color,t=D(e.program.card_style)||(0,w.mZ)((0,w.ji)(e.program.card_design),e.program.accent_color||n);a(e.program),l(e.restaurant),d(t),p(JSON.stringify([t,e.program.stamp_icon,e.program.stamp_icon_url,e.program.card_bg_url])),B(Math.max(1,(e.program.stamps_needed||8)-2))})).catch((e=>m({tone:"bad",text:e.message})))}),[]);const W=r&&r.main_color||"#1f2937",Z=t&&Number(t.stamps_needed)||8,P=t?{card_design:o.preset,stamp_icon:t.stamp_icon,stamp_icon_url:t.stamp_icon_url,card_bg_url:t.card_bg_url,style:o}:{},X=(0,s.useMemo)((()=>t?(0,w.m)({design:P,brandColor:W,needed:Z,rewardEn:t.reward_en,rewardAr:t.reward_ar}):null),[t,o,W,Z]);if(!t||!o)return h?(0,v.jsx)($.$T,{$tone:"bad",children:h.text}):(0,v.jsx)($.y$,{});const Y=JSON.stringify([o,t.stamp_icon,t.stamp_icon_url,t.card_bg_url])!==c,G=(e,n)=>d({...o,[e]:n}),V=e=>{const n={};for(const t of["title_en","title_ar","tagline_en","tagline_ar","badge_en","badge_ar"])o[t]&&(n[t]=o[t]);d((0,w.mZ)(e,W,n))},K=(0,w.Gf)(Z,t.reward_en,t.reward_ar),ee=async(e,n)=>{if(e){u(!0),m(null);try{const s=new FormData;s.append("image",e);const r=await i.FH.post(`/owner/program/image?kind=${n}`,s,{token:(0,i.hs)()});"icon"===n?a({...t,stamp_icon_url:r.image_url}):(a({...t,card_bg_url:r.image_url}),"photo"!==o.preset&&V((0,w.ji)("photo")))}catch(s){m({tone:"bad",text:s.message})}finally{u(!1)}}};return(0,v.jsxs)(k,{children:[(0,v.jsxs)(S,{children:[(0,v.jsxs)(C,{children:[(0,v.jsxs)(A,{children:["Live preview",(0,v.jsxs)(I,{children:[(0,v.jsx)("button",{type:"button","aria-pressed":"en"===g,onClick:()=>j("en"),children:"English"}),(0,v.jsx)("button",{type:"button","aria-pressed":"ar"===g,onClick:()=>j("ar"),children:"\u0627\u0644\u0639\u0631\u0628\u064a\u0629"})]})]}),(0,v.jsx)(f.A,{restaurant:r,design:P,style:X,stamps:O,needed:Z,holder:"ar"===g?"\u0631\u0627\u0645\u064a":"Rami K.",code:"GBBX52",lang:g}),(0,v.jsxs)(F,{children:["Stamps shown",(0,v.jsx)("input",{type:"range",min:0,max:Z,value:O,onChange:e=>B(Number(e.target.value))}),(0,v.jsxs)("b",{children:[O," / ",Z]})]})]}),(0,v.jsx)($.QX,{$small:!0,children:"This is the card customers open on their phone from the QR code or the WhatsApp link."})]}),(0,v.jsxs)(N,{children:[(0,v.jsxs)(_.YJ,{open:!0,children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("i",{children:(0,v.jsx)(b.lV_,{})}),(0,v.jsxs)("div",{children:["Theme",(0,v.jsx)("small",{children:"Start from a look, then change anything below"})]})]}),(0,v.jsx)("div",{children:(0,v.jsx)(z,{children:w.zG.map((e=>{const n={...(0,w.m)({design:{...P,style:(0,w.mZ)(e,W)},brandColor:W,needed:6,rewardEn:t.reward_en,rewardAr:t.reward_ar}),title_en:"Loyalty card",tagline_en:""};return(0,v.jsxs)(T,{type:"button",$on:o.preset===e.key,"aria-pressed":o.preset===e.key,onClick:()=>V(e),children:[(0,v.jsx)(f.A,{restaurant:r,design:P,style:n,stamps:3,needed:6}),(0,v.jsxs)("span",{children:[e.label,o.preset===e.key&&(0,v.jsx)(b.CMH,{"aria-hidden":!0})]})]},e.key)}))})})]}),(0,v.jsxs)(_.YJ,{open:!0,children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("i",{children:(0,v.jsx)(b.wsQ,{})}),(0,v.jsxs)("div",{children:["Colours",(0,v.jsx)("small",{children:"Every part of the card has its own colour"})]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)(_.Jy,{children:L.map((e=>{let[n,t]=e;return(0,v.jsx)(_.SG,{label:t,optional:"bg2"===n,value:"bg2"===n?X.colors.bg2:X.colors[n],onChange:e=>((e,n)=>d({...o,colors:{...X.colors,...o.colors,[e]:n}}))(n,e)},n)}))}),(0,v.jsxs)(_.N1,{children:[(0,v.jsxs)($.$n,{type:"button",$variant:"ghost",onClick:()=>d({...o,colors:(0,w.kY)((0,w.ji)(o.preset),W)}),children:[(0,v.jsx)(b.CLj,{"aria-hidden":!0})," Theme colours"]}),(0,v.jsxs)($.$n,{type:"button",$variant:"ghost",onClick:()=>d({...o,colors:(0,w.kY)((0,w.ji)("brand"),W)}),children:[(0,v.jsx)(b.lV_,{"aria-hidden":!0})," Use my menu colour"]})]})]})]}),(0,v.jsxs)(_.YJ,{open:!0,children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("i",{children:(0,v.jsx)(b.DJg,{})}),(0,v.jsx)("div",{children:"Layout and font"})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)(_.GR,{$min:170,children:[["split","Logo beside","Like a printed card"],["stacked","Logo on top","Taller, for many stamps"]].map((e=>{let[n,t,s]=e;return(0,v.jsxs)(_.el,{type:"button",$on:o.layout===n,"aria-pressed":o.layout===n,onClick:()=>G("layout",n),children:[(0,v.jsxs)(q,{$split:"split"===n,children:[(0,v.jsx)("i",{}),(0,v.jsx)("i",{})]}),(0,v.jsx)("b",{children:t}),(0,v.jsx)("small",{children:s})]},n)}))}),(0,v.jsx)(_.GR,{$min:130,children:Object.entries(w.pQ).map((e=>{let[n,t]=e;return(0,v.jsxs)(_.el,{type:"button",$on:o.font===n,"aria-pressed":o.font===n,onClick:()=>G("font",n),children:[(0,v.jsx)("em",{style:{fontFamily:t.family,fontWeight:t.weight},children:"Aa \u0623\u0628"}),(0,v.jsx)("b",{children:t.label})]},n)}))}),(0,v.jsxs)(R,{children:[(0,v.jsx)("input",{type:"checkbox",checked:!1!==o.show_lines,onChange:e=>G("show_lines",e.target.checked)}),"Decorative lines (top and bottom)"]})]})]}),(0,v.jsxs)(_.YJ,{children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("i",{children:(0,v.jsx)(b.SEu,{})}),(0,v.jsxs)("div",{children:["Card text",(0,v.jsx)("small",{children:"Leave empty to use the default"})]})]}),(0,v.jsxs)("div",{children:[(0,v.jsxs)(E,{children:[(0,v.jsx)("span",{}),(0,v.jsx)($.QX,{$small:!0,children:"English"}),(0,v.jsx)($.QX,{$small:!0,children:"Arabic"}),[["title","Title",30],["tagline","Tagline",80],["badge","Reward circle",10]].map((e=>{let[n,t,a]=e;return(0,v.jsxs)(s.Fragment,{children:[(0,v.jsx)("label",{htmlFor:`${n}_en`,children:t}),(0,v.jsx)($.pd,{id:`${n}_en`,maxLength:a,value:o[`${n}_en`]||"",placeholder:K[`${n}_en`],onChange:e=>G(`${n}_en`,e.target.value)}),(0,v.jsx)($.pd,{dir:"rtl",maxLength:a,value:o[`${n}_ar`]||"",placeholder:K[`${n}_ar`],onChange:e=>G(`${n}_ar`,e.target.value),"aria-label":`${t} Arabic`})]},n)}))]}),(0,v.jsx)($.QX,{$small:!0,children:"The reward circle is the last circle on the card, for example FREE, 50% or 1+1."})]})]}),(0,v.jsxs)(_.YJ,{open:!0,children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("i",{children:(0,v.jsx)(b.dVW,{})}),(0,v.jsxs)("div",{children:["Stamp icon",(0,v.jsx)("small",{children:"Drawn inside every stamped circle"})]})]}),(0,v.jsxs)("div",{children:[(0,v.jsxs)(H,{children:[y.$7.map((e=>{let{key:n,label:s,Icon:r}=e;const i=!t.stamp_icon_url&&t.stamp_icon===n;return(0,v.jsx)(M,{type:"button",title:s,"aria-label":s,"aria-pressed":i,$on:i,$bg:X.colors.filled,$fg:X.colors.icon,onClick:()=>a({...t,stamp_icon:n,stamp_icon_url:null}),children:(0,v.jsx)(r,{"aria-hidden":!0})},n)})),t.stamp_icon_url&&(0,v.jsx)(M,{type:"button",$on:!0,$bg:X.colors.filled,$fg:X.colors.icon,title:"Your icon","aria-label":"Your icon",children:(0,v.jsx)("img",{src:t.stamp_icon_url,alt:""})})]}),(0,v.jsxs)(_.N1,{children:[(0,v.jsx)("input",{ref:Q,type:"file",accept:"image/png,image/webp,image/jpeg",hidden:!0,onChange:e=>ee(e.target.files[0],"icon")}),(0,v.jsxs)($.$n,{type:"button",$variant:"ghost",onClick:()=>Q.current.click(),disabled:x,children:[(0,v.jsx)(b.HVe,{"aria-hidden":!0})," Upload your own"]}),t.stamp_icon_url&&(0,v.jsxs)($.$n,{type:"button",$variant:"ghost",onClick:()=>a({...t,stamp_icon_url:null}),children:[(0,v.jsx)(b.V2x,{"aria-hidden":!0})," Remove it"]}),(0,v.jsx)($.QX,{$small:!0,children:"A PNG with a transparent background works best."})]})]})]}),(0,v.jsxs)(_.YJ,{open:"photo"===o.preset,children:[(0,v.jsxs)("summary",{children:[(0,v.jsx)("i",{children:(0,v.jsx)(b.dkL,{})}),(0,v.jsxs)("div",{children:["Background photo",(0,v.jsx)("small",{children:'Used by the "Your photo" theme'})]})]}),(0,v.jsxs)("div",{children:[(0,v.jsxs)(_.N1,{children:[(0,v.jsx)("input",{ref:U,type:"file",accept:"image/jpeg,image/png,image/webp",hidden:!0,onChange:e=>ee(e.target.files[0],"bg")}),(0,v.jsxs)($.$n,{type:"button",$variant:"ghost",onClick:()=>U.current.click(),disabled:x,children:[(0,v.jsx)(b.HVe,{"aria-hidden":!0})," ",t.card_bg_url?"Change photo":"Upload a photo"]}),t.card_bg_url&&(0,v.jsxs)($.$n,{type:"button",$variant:"ghost",onClick:()=>a({...t,card_bg_url:null}),children:[(0,v.jsx)(b.V2x,{"aria-hidden":!0})," Remove"]})]}),"photo"===o.preset&&(0,v.jsxs)(F,{children:["Darken photo",(0,v.jsx)("input",{type:"range",min:0,max:.9,step:.05,value:null!==(e=o.photo_overlay)&&void 0!==e?e:.55,onChange:e=>G("photo_overlay",Number(e.target.value))}),(0,v.jsxs)("b",{children:[Math.round(100*(null!==(n=o.photo_overlay)&&void 0!==n?n:.55)),"%"]})]})]})]}),h&&(0,v.jsx)($.$T,{$tone:h.tone,children:h.text}),(0,v.jsxs)(J,{$dirty:Y,children:[(0,v.jsxs)("span",{children:[(0,v.jsx)("i",{}),Y?"Unsaved changes":"All changes saved"]}),(0,v.jsxs)(_.N1,{children:[Y&&(0,v.jsx)($.$n,{type:"button",$variant:"ghost",onClick:()=>{const[e,n,s,r]=JSON.parse(c);d(e),a({...t,stamp_icon:n,stamp_icon_url:s,card_bg_url:r}),m(null)},disabled:x,children:"Discard"}),(0,v.jsx)($.$n,{type:"button",onClick:async()=>{u(!0),m(null);try{const e={card_design:"custom"===o.preset?t.card_design:o.preset,stamp_icon:t.stamp_icon,stamp_icon_url:t.stamp_icon_url,card_bg_url:t.card_bg_url,card_style:o},n=await i.FH.put("/owner/program",e,{token:(0,i.hs)()}),s=D(n.program.card_style)||o;a(n.program),d(s),p(JSON.stringify([s,n.program.stamp_icon,n.program.stamp_icon_url,n.program.card_bg_url])),m({tone:"ok",text:"Saved. Customers see the new card the next time they open it."})}catch(e){m({tone:"bad",text:e.message})}finally{u(!1)}},disabled:x||!Y,style:{background:"#fff",color:"#111827"},children:"Save design"})]})]})]})]})}const B=e=>e?new Date(e).toLocaleString("en-GB",{timeZone:"Asia/Beirut",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"\u2014",Q=e=>{if(!e)return"\u2014";const n=Math.round((Date.now()-new Date(e))/1e3);return n<60?"just now":n<3600?`${Math.floor(n/60)} min ago`:n<86400?`${Math.floor(n/3600)} h ago`:n<604800?`${Math.floor(n/86400)} d ago`:B(e)},U=e=>{const[,n,t]=e.split("-").map(Number);return`${t} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][n-1]}`},W={SIGNUP_BONUS:{label:"Joined",tone:"#14b8a6",Icon:g.vq3,verb:"joined the card"},STAMP:{label:"Stamp",tone:"#5b5bf0",Icon:g.usP,verb:"got a stamp"},REWARD_ISSUED:{label:"Reward unlocked",tone:"#f59e0b",Icon:g.YyZ,verb:"unlocked a reward"},REDEEM:{label:"Reward used",tone:"#ec4899",Icon:g.TPq,verb:"used a reward"},REVERSAL:{label:"Reversal",tone:"#ef4444",Icon:g.cO3,verb:"had an entry reversed"},ADJUSTMENT:{label:"Correction",tone:"#8b5cf6",Icon:g.Pj4,verb:"had a correction"}},Z=a.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  background: ${e=>`color-mix(in srgb, ${e.$c} 12%, #fff)`};
  color: ${e=>e.$c};
  svg { width: 12px; height: 12px; }
`,P=e=>{let{type:n,delta:t}=e;const s=W[n]||{label:n,tone:"#64748b",Icon:g.z1n};return(0,v.jsxs)(Z,{$c:s.tone,children:[(0,v.jsx)(s.Icon,{"aria-hidden":!0}),s.label,t?` ${t>0?"+":""}${t}`:""]})},X=()=>{try{return JSON.parse((0,r.getCookie)("userInfo")||"{}").restaurant_name||null}catch(e){return null}},Y=a.Ay.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(240px, 340px);
  gap: 22px;
  align-items: center;
  @media (max-width: 820px) { grid-template-columns: 1fr; }
`,G=a.Ay.div`
  font-size: 14px;
  color: rgba(226, 232, 240, 0.82);
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 6px;
  b { color: #fff; }
`,V=a.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  a {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 14px;
    border-radius: 11px;
    font-size: 13.5px;
    font-weight: 700;
    text-decoration: none;
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.16);
    transition: background-color 0.15s ease;
  }
  a:hover { background: rgba(255, 255, 255, 0.18); }
  a.primary { background: #fff; color: #111827; border-color: #fff; }
  svg { width: 14px; height: 14px; }
`,K=a.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: ${e=>e.$on?"rgba(52, 211, 153, 0.16)":"rgba(248, 113, 113, 0.18)"};
  color: ${e=>e.$on?"#6ee7b7":"#fca5a5"};
  i { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
`,ee=a.Ay.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
`,ne=a.Ay.li`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 11px 2px;
  border-bottom: 1px solid #f0f1f5;
  &:last-child { border-bottom: 0; }
  p { margin: 0; font-size: 14px; line-height: 1.35; min-width: 0; }
  p button { all: unset; cursor: pointer; font-weight: 700; color: var(--ink); }
  p button:hover { text-decoration: underline; }
  small { display: block; font-size: 12px; color: var(--muted); margin-top: 2px; }
  time { font-size: 12px; color: var(--muted); white-space: nowrap; }
`,te=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,se=a.Ay.button`
  all: unset;
  cursor: pointer;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  border-radius: 12px;
  padding: 6px;
  margin: -6px;
  &:hover { background: #f6f7fb; }
  b { font-size: 14px; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  small { font-size: 12px; color: var(--muted); }
  em { font-style: normal; font-weight: 800; font-size: 15px; font-variant-numeric: tabular-nums; }
`,ae=a.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  font-size: 14px;
  svg { color: #ea580c; flex: none; }
`,re=a.Ay.label`
  position: relative;
  flex: 1;
  max-width: 360px;
  min-width: 200px;
  svg { position: absolute; inset-inline-start: 13px; top: 50%; transform: translateY(-50%); color: #94a3b8; }
  input { padding-inline-start: 38px; }
`,ie=a.Ay.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  &::before { content: ""; position: absolute; inset-inline-start: 15px; top: 8px; bottom: 8px; width: 2px; background: #eef0f4; }
  li {
    position: relative;
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    padding: 9px 0;
  }
  li > i {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    z-index: 1;
    svg { width: 14px; height: 14px; }
  }
  li p { margin: 0; font-size: 14px; }
  li small { display: block; color: var(--muted); font-size: 12px; }
  li.reversed p { text-decoration: line-through; opacity: 0.6; }
`,le=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
  div { padding: 12px 14px; border-radius: 14px; background: #f6f7fb; }
  small { display: block; font-size: 12px; color: var(--muted); font-weight: 600; }
  b { font-size: 22px; font-weight: 800; font-variant-numeric: tabular-nums; }
`,oe=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`,de=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  small { color: var(--muted); font-size: 12px; line-height: 1.4; }
`,ce=a.Ay.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 18px;
  border-radius: 16px;
  background: linear-gradient(135deg, #eef2ff 0%, #f0fdfa 100%);
  border: 1px solid #e0e7ff;
  font-size: 15px;
  line-height: 1.55;
  svg { flex: none; width: 22px; height: 22px; color: var(--accent); margin-top: 2px; }
  b { color: #1e1b4b; }
`,pe=a.Ay.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid #e9ebf1;
  cursor: pointer;
  div b { display: block; font-size: 14px; }
  div small { color: var(--muted); font-size: 12.5px; }
  input { appearance: none; width: 42px; height: 24px; border-radius: 999px; background: #d1d5db; position: relative; cursor: pointer; flex: none; transition: background-color 0.2s ease; }
  input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform 0.2s ease; }
  input:checked { background: var(--accent); }
  input:checked::after { transform: translateX(18px); }
`;function he(e){let{program:n,restaurant:t,onOpenCustomer:a,onTab:r}=e;const[l,b]=(0,s.useState)(30),[y,w]=(0,s.useState)(null),[_,k]=(0,s.useState)(null),[S,C]=(0,s.useState)(null),A=(0,s.useCallback)((()=>{i.FH.get("/staff/overview",{token:(0,i.hs)(),params:{days:l}}).then(w).catch((e=>C(e.message))),i.FH.get("/staff/activity",{token:(0,i.hs)(),params:{days:7}}).then(k).catch((()=>k({entries:[],alerts:[],undo_requests:[]})))}),[l]);(0,s.useEffect)((()=>{A()}),[A]);const I=X(),F=n?{card_design:n.card_design,stamp_icon:n.stamp_icon,stamp_icon_url:n.stamp_icon_url,card_bg_url:n.card_bg_url,accent_color:n.accent_color,style:(()=>{try{return JSON.parse(n.card_style||"null")}catch(e){return null}})()}:{},N=e=>y?y.series.map((n=>n[e])):null;return S&&!y?(0,v.jsx)($.$T,{$tone:"bad",children:S}):y?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)($.lq,{children:(0,v.jsxs)(Y,{children:[(0,v.jsxs)("div",{children:[(0,v.jsxs)($.fI,{$gap:"10px",$wrap:!0,children:[(0,v.jsx)($.Dr,{children:"Loyalty card"}),n&&(0,v.jsxs)(K,{$on:n.is_active,children:[(0,v.jsx)("i",{}),n.is_active?"Active":"Paused"]})]}),(0,v.jsxs)($.Eg,{children:[y.members.toLocaleString()," members"]}),(0,v.jsxs)(G,{children:[(0,v.jsxs)("span",{children:[(0,v.jsxs)("b",{children:["+",y.joined]})," joined in ",y.days," days"]}),(0,v.jsxs)("span",{children:[(0,v.jsx)("b",{children:y.returning})," came back 2+ times"]}),n&&(0,v.jsxs)("span",{children:[n.stamps_needed," stamps = ",(0,v.jsx)("b",{children:n.reward_en})]})]}),(0,v.jsxs)(V,{children:[I&&(0,v.jsxs)("a",{className:"primary",href:`${(0,j.ii)(I)}/staff`,target:"_blank",rel:"noopener noreferrer",children:[(0,v.jsx)(g.FrA,{"aria-hidden":!0}),"Counter screen"]}),I&&(0,v.jsxs)("a",{href:`${(0,j.ii)(I)}/rewards?new=1`,target:"_blank",rel:"noopener noreferrer",children:[(0,v.jsx)(g.HaR,{"aria-hidden":!0}),"Customer page"]}),(0,v.jsxs)("a",{href:"#design",onClick:e=>{e.preventDefault(),r("design")},children:[(0,v.jsx)(g.Iy6,{"aria-hidden":!0}),"Edit card"]}),(0,v.jsxs)("a",{href:"#qr",onClick:e=>{e.preventDefault(),r("qr")},children:[(0,v.jsx)(g.QPV,{"aria-hidden":!0}),"QR to print"]})]})]}),n&&(0,v.jsx)(f.A,{restaurant:t,design:F,stamps:Math.max(1,n.stamps_needed-2),needed:n.stamps_needed,holder:"Your customer",rewardEn:n.reward_en,rewardAr:n.reward_ar})]})}),(0,v.jsxs)($.fI,{$between:!0,$wrap:!0,children:[(0,v.jsxs)($.QX,{children:["Compared with the ",y.days," days before."]}),(0,v.jsxs)($.l6,{value:l,onChange:e=>b(Number(e.target.value)),style:{maxWidth:170},"aria-label":"Period",children:[(0,v.jsx)("option",{value:7,children:"Last 7 days"}),(0,v.jsx)("option",{value:30,children:"Last 30 days"}),(0,v.jsx)("option",{value:90,children:"Last 90 days"})]})]}),(0,v.jsxs)($.F_,{$min:180,children:[(0,v.jsx)($.hm,{label:"New members",num:y.joined,delta:y.joined_change,icon:g.vq3,color:"#14b8a6",spark:N("joins")}),(0,v.jsx)($.hm,{label:"Stamps given",num:y.stamps,delta:y.stamps_change,icon:g.usP,color:"#5b5bf0",spark:N("stamps")}),(0,v.jsx)($.hm,{label:"Rewards used",num:y.rewards_redeemed,delta:y.redeemed_change,icon:g.TPq,color:"#ec4899",spark:N("rewards")}),(0,v.jsx)($.hm,{label:"Unused rewards",num:y.rewards_waiting,icon:g.YyZ,color:"#f59e0b",hint:"unlocked, not used yet"}),(0,v.jsx)($.hm,{label:"Returning",num:y.returning,icon:g.jEl,color:"#8b5cf6",hint:y.members?`${Math.round(y.returning/y.members*100)}% of members`:""}),(0,v.jsx)($.hm,{label:"Accept offers",num:y.offers_opt_in,icon:g.X6_,color:"#0ea5e9",hint:y.members?`${Math.round(y.offers_opt_in/y.members*100)}% on WhatsApp`:""})]}),(0,v.jsxs)($.B1,{$cols:"minmax(0, 1.7fr) minmax(280px, 1fr)",children:[(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Stamps and new members",note:"Every day of the period"}),(0,v.jsx)("div",{style:{width:"100%",height:260},children:(0,v.jsx)(o.u,{children:(0,v.jsxs)(d.X,{data:y.series,margin:{top:10,right:4,bottom:0,left:-18},children:[(0,v.jsx)(c.d,{stroke:"#eef0f5",vertical:!1}),(0,v.jsx)(p.W,{dataKey:"day",tickFormatter:U,tick:{fontSize:11,fill:"#64748b"},tickLine:!1,axisLine:!1,minTickGap:18}),(0,v.jsx)(h.h,{allowDecimals:!1,tick:{fontSize:11,fill:"#64748b"},tickLine:!1,axisLine:!1}),(0,v.jsx)(m.m,{content:e=>{let{active:n,payload:t}=e;if(!n||!t||!t.length)return null;const s=t[0].payload;return(0,v.jsxs)($.yU,{children:[(0,v.jsx)("b",{children:U(s.day)}),(0,v.jsxs)("span",{children:[(0,v.jsx)("i",{style:{background:"#5b5bf0"}}),s.stamps," stamps"]}),(0,v.jsxs)("span",{children:[(0,v.jsx)("i",{style:{background:"#14b8a6"}}),s.joins," joined"]}),(0,v.jsxs)("span",{children:[(0,v.jsx)("i",{style:{background:"#ec4899"}}),s.rewards," rewards used"]})]})},cursor:{fill:"rgba(91,91,240,.06)"}}),(0,v.jsx)(x.yP,{dataKey:"stamps",fill:"#7c7ef5",radius:[6,6,0,0],maxBarSize:20,animationDuration:700}),(0,v.jsx)(u.N1,{dataKey:"joins",stroke:"#14b8a6",strokeWidth:2.5,dot:!1,type:"monotone"})]})})})]}),(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Best customers",note:"Most visits"}),0===y.top.length?(0,v.jsx)($.QX,{children:"No members yet. Print the loyalty QR and put it on the counter."}):(0,v.jsx)(te,{children:y.top.map(((e,n)=>(0,v.jsxs)(se,{type:"button",onClick:()=>a(e.id),children:[(0,v.jsx)($.eu,{name:e.name||e.phone,size:36}),(0,v.jsxs)("div",{style:{minWidth:0},children:[(0,v.jsx)("b",{children:e.name||"Customer"}),(0,v.jsx)($.kI,{value:e.stamps,max:y.stamps_needed||1,h:5,color:["#f59e0b","#94a3b8","#c2410c"][n]||void 0})]}),(0,v.jsxs)("div",{style:{textAlign:"end"},children:[(0,v.jsx)("em",{children:e.visits}),(0,v.jsx)("small",{style:{display:"block"},children:"visits"})]})]},e.id)))})]})]}),_&&(_.alerts.length>0||_.undo_requests.length>0)&&(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Needs your attention",note:"Unusual stamping and undo requests from staff"}),_.alerts.map((e=>(0,v.jsxs)(ae,{children:[(0,v.jsxs)($.fI,{$gap:"10px",children:[(0,v.jsx)(g.eHT,{"aria-hidden":!0}),(0,v.jsxs)("span",{children:[(0,v.jsx)("b",{children:e.name||e.phone})," got ",e.stamps_24h," stamps in 24 hours"]})]}),(0,v.jsx)($.$n,{$variant:"ghost",onClick:()=>a(e.customer_id),children:"Check card"})]},`a${e.customer_id}`))),_.undo_requests.map((e=>(0,v.jsxs)(ae,{children:[(0,v.jsxs)($.fI,{$gap:"10px",children:[(0,v.jsx)(g.cO3,{"aria-hidden":!0}),(0,v.jsxs)("span",{children:[(0,v.jsx)("b",{children:e.staff})," asked to undo entry #",e.ledger_id,e.details.reason?`: \u201c${e.details.reason}\u201d`:""," \xb7 ",Q(e.at)]})]}),(0,v.jsx)($.$n,{$variant:"danger",onClick:()=>(async e=>{try{await i.FH.post(`/staff/ledger/${e}/reverse`,{reason:"Undo requested by staff"},{token:(0,i.hs)()}),A()}catch(n){C(n.message)}})(e.ledger_id),children:"Reverse it"})]},`u${e.id}`)))]}),(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Latest activity",note:"Last 7 days, newest first"}),_?0===_.entries.length?(0,v.jsx)($.QX,{children:"No activity yet. Open the counter screen to add the first stamp."}):(0,v.jsx)(ee,{children:_.entries.slice(0,25).map((e=>{const n=W[e.type]||W.STAMP,t=e.customer&&(e.customer.name||e.customer.phone)||`#${e.customer_id}`;return(0,v.jsxs)(ne,{children:[(0,v.jsx)($.eu,{name:t,size:36}),(0,v.jsxs)("p",{children:[(0,v.jsx)("button",{type:"button",onClick:()=>a(e.customer_id),children:t})," ",n.verb,(0,v.jsxs)("small",{children:[e.staff?`by ${e.staff}`:"customer"===e.actor?"from the QR code":"system"===e.actor?"automatic, from an order":`by ${e.actor}`,e.order_id?` \xb7 order #${e.order_id}`:""]})]}),(0,v.jsxs)($.fI,{$gap:"8px",children:[e.reversed?(0,v.jsx)($.ab,{$tone:"bad",children:"reversed"}):(0,v.jsx)(P,{type:e.type,delta:"STAMP"===e.type?null:e.delta}),(0,v.jsx)("time",{dateTime:e.created_at,children:Q(e.created_at)})]})]},e.id)}))}):(0,v.jsx)($.y$,{})]})]}):(0,v.jsx)($.y$,{})}function me(e){let{id:n,onBack:t,program:a,restaurant:r}=e;const[l,o]=(0,s.useState)(null),[d,c]=(0,s.useState)(null),[p,h]=(0,s.useState)({delta:"",reason:""}),m=(0,s.useCallback)((()=>i.FH.get(`/staff/customers/${n}`,{token:(0,i.hs)()}).then(o).catch((e=>c(e.message)))),[n]);(0,s.useEffect)((()=>{m()}),[m]);if(!l)return d?(0,v.jsx)($.$T,{$tone:"bad",children:d}):(0,v.jsx)($.y$,{});const x=l.customer,u=a?{card_design:a.card_design,stamp_icon:a.stamp_icon,stamp_icon_url:a.stamp_icon_url,card_bg_url:a.card_bg_url,accent_color:a.accent_color,style:(()=>{try{return JSON.parse(a.card_style||"null")}catch(e){return null}})()}:{};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("div",{children:(0,v.jsxs)($.$n,{$variant:"ghost",onClick:t,children:[(0,v.jsx)(g.kRp,{"aria-hidden":!0})," All customers"]})}),(0,v.jsxs)($.B1,{$cols:"minmax(0, 1.2fr) minmax(280px, 1fr)",children:[(0,v.jsxs)($.Zp,{children:[(0,v.jsxs)($.fI,{$gap:"14px",$wrap:!0,children:[(0,v.jsx)($.eu,{name:x.name||x.phone,size:54}),(0,v.jsxs)("div",{style:{minWidth:0,flex:1},children:[(0,v.jsx)("h1",{style:{margin:0,fontSize:22,fontWeight:800},children:x.name||"Customer"}),(0,v.jsxs)($.QX,{dir:"ltr",style:{textAlign:"start"},children:[x.phone||"deleted"," \xb7 joined ",B(x.created_at)," \xb7 via ","qr"===x.source?"QR code":x.source]})]}),(0,v.jsx)($.ab,{$tone:x.offers_opt_in?"ok":void 0,children:x.offers_opt_in?"Accepts offers":"No offers"})]}),(0,v.jsxs)(le,{children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("small",{children:"Stamps"}),(0,v.jsxs)("b",{children:[x.stamps," / ",x.needed]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("small",{children:"Visits"}),(0,v.jsx)("b",{children:x.visits})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("small",{children:"Rewards waiting"}),(0,v.jsx)("b",{children:x.rewards.length})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("small",{children:"Last visit"}),(0,v.jsx)("b",{style:{fontSize:15},children:x.last_visit_at?Q(x.last_visit_at):"\u2014"})]})]})]}),a&&(0,v.jsx)(f.A,{restaurant:r,design:u,stamps:x.stamps,needed:x.needed,holder:x.name,rewardEn:a.reward_en,rewardAr:a.reward_ar})]}),d&&(0,v.jsx)($.$T,{$tone:"bad",children:d}),(0,v.jsxs)($.B1,{$cols:"minmax(0, 1.4fr) minmax(280px, 1fr)",children:[(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"History",note:"Every stamp, reward and correction"}),(0,v.jsx)(ie,{children:l.ledger.map((e=>{const n=W[e.type]||W.STAMP;return(0,v.jsxs)("li",{className:e.reversed?"reversed":void 0,children:[(0,v.jsx)("i",{style:{background:`color-mix(in srgb, ${n.tone} 14%, #fff)`,color:n.tone},children:(0,v.jsx)(n.Icon,{"aria-hidden":!0})}),(0,v.jsxs)("p",{children:[n.label,e.delta?` (${e.delta>0?"+":""}${e.delta})`:"",e.note?` \xb7 ${e.note}`:"",(0,v.jsxs)("small",{children:[B(e.created_at)," \xb7 ",e.staff||e.actor,e.reversed?" \xb7 reversed":""]})]}),["STAMP","SIGNUP_BONUS","ADJUSTMENT","REDEEM"].includes(e.type)&&!e.reversed&&(0,v.jsx)($.$n,{$variant:"ghost",onClick:()=>(async e=>{try{await i.FH.post(`/staff/ledger/${e.id}/reverse`,{reason:"Reversed by owner"},{token:(0,i.hs)()}),m()}catch(n){c(n.message)}})(e),children:"Reverse"})]},e.id)}))})]}),(0,v.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[(0,v.jsxs)($.Zp,{as:"form",onSubmit:async e=>{e.preventDefault();try{await i.FH.post(`/staff/customers/${n}/adjust`,{delta:Number(p.delta),reason:p.reason},{token:(0,i.hs)()}),h({delta:"",reason:""}),m()}catch(t){c(t.message)}},children:[(0,v.jsx)($.dI,{title:"Correct the balance",note:"For example, moving a paper card over. The reason is kept."}),(0,v.jsxs)($.fI,{$wrap:!0,children:[(0,v.jsx)($.pd,{type:"number",placeholder:"+2 or -1",value:p.delta,onChange:e=>h({...p,delta:e.target.value}),style:{maxWidth:120},"aria-label":"Stamps to add or remove"}),(0,v.jsx)($.pd,{placeholder:"Reason",value:p.reason,onChange:e=>h({...p,reason:e.target.value}),style:{flex:1,minWidth:140},"aria-label":"Reason"})]}),(0,v.jsx)($.$n,{type:"submit",disabled:!p.delta||!p.reason,children:"Save correction"})]}),(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Consent record"}),l.consents.map(((e,n)=>(0,v.jsxs)($.fI,{$between:!0,children:[(0,v.jsxs)($.QX,{$small:!0,children:["offers"===e.type?"Offers on WhatsApp":"Card & order updates"," \xb7 ",e.source]}),(0,v.jsx)($.ab,{$tone:e.value?"ok":void 0,children:e.value?"yes":"no"})]},n)))]})]})]})]})}function xe(e){let{openId:n,setOpenId:t,program:a,restaurant:r}=e;const[l,o]=(0,s.useState)(""),d=(0,$.lW)(l,250),[c,p]=(0,s.useState)(null),[h,m]=(0,s.useState)(null);if((0,s.useEffect)((()=>{n||i.FH.get("/staff/customers",{token:(0,i.hs)(),params:{search:d}}).then(p).catch((e=>m(e.message)))}),[d,n]),n)return(0,v.jsx)(me,{id:n,onBack:()=>t(null),program:a,restaurant:r});const x=a&&a.stamps_needed||8,u=[{key:"name",label:"Customer",render:e=>(0,v.jsxs)($.fI,{$gap:"10px",children:[(0,v.jsx)($.eu,{name:e.name||e.phone,size:32}),(0,v.jsxs)("div",{children:[(0,v.jsx)("b",{children:e.name||"\u2014"}),(0,v.jsx)($.QX,{$small:!0,dir:"ltr",style:{textAlign:"start"},children:e.phone})]})]})},{key:"stamps",label:"Progress",render:e=>(0,v.jsxs)("div",{style:{minWidth:130},children:[(0,v.jsxs)($.fI,{$between:!0,children:[(0,v.jsxs)($.QX,{$small:!0,children:[e.stamps," / ",x]}),e.rewards?(0,v.jsxs)(Z,{$c:"#f59e0b",children:[(0,v.jsx)(g.YyZ,{"aria-hidden":!0}),e.rewards]}):null]}),(0,v.jsx)($.kI,{value:e.stamps,max:x,h:6})]})},{key:"visits",label:"Visits",align:"end"},{key:"last",label:"Last visit",render:e=>Q(e.last_visit_at)},{key:"offers",label:"Offers",render:e=>(0,v.jsx)($.ab,{$tone:e.offers_opt_in?"ok":void 0,children:e.offers_opt_in?"yes":"no"})}];return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)($.fI,{$between:!0,$wrap:!0,children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("h2",{style:{margin:0,fontSize:18},children:c?`${c.total.toLocaleString()} member${1===c.total?"":"s"}`:"Members"}),(0,v.jsx)($.QX,{$small:!0,children:"Tap a customer to see their card, history and corrections."})]}),(0,v.jsxs)(re,{children:[(0,v.jsx)(g.CKj,{"aria-hidden":!0}),(0,v.jsx)($.pd,{placeholder:"Search name or last digits",value:l,onChange:e=>o(e.target.value),"aria-label":"Search customers"})]})]}),(0,v.jsx)($.bQ,{columns:u,rows:c?c.customers:[],loading:!c,error:h,empty:"No members match.",onRowClick:e=>t(e.id)})]})}function ue(e){let{onSaved:n}=e;const[t,a]=(0,s.useState)(null),[r,l]=(0,s.useState)(null),[o,d]=(0,s.useState)(!1);if((0,s.useEffect)((()=>{i.FH.get("/owner/program",{token:(0,i.hs)()}).then((e=>a(e.program))).catch((e=>l({tone:"bad",text:e.message})))}),[]),!t)return r?(0,v.jsx)($.$T,{$tone:"bad",children:r.text}):(0,v.jsx)($.y$,{});const c=e=>n=>a({...t,[e]:"checkbox"===n.target.type?n.target.checked:n.target.value}),p=function(e,n,s){var a;let r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};return(0,v.jsxs)(de,{children:[(0,v.jsx)($.JU,{htmlFor:n,children:e}),(0,v.jsx)($.pd,{id:n,value:null!==(a=t[n])&&void 0!==a?a:"",onChange:c(n),...r}),s&&(0,v.jsx)("small",{children:s})]})};return(0,v.jsxs)("form",{onSubmit:async e=>{e.preventDefault(),l(null),d(!0);try{const e=await i.FH.put("/owner/program",{is_active:t.is_active,stamps_needed:Number(t.stamps_needed),signup_bonus:Number(t.signup_bonus),reward_en:t.reward_en,reward_ar:t.reward_ar,min_amount:""===t.min_amount||null===t.min_amount?null:Number(t.min_amount),max_per_day:Number(t.max_per_day),min_minutes_between:Number(t.min_minutes_between),reward_expiry_days:t.reward_expiry_days?Number(t.reward_expiry_days):null,auto_stamp_orders:t.auto_stamp_orders,cashier_only:Boolean(t.cashier_only)},{token:(0,i.hs)()});a(e.program),n(e.program),l({tone:"ok",text:"Saved. The counter screen uses the new rules right away."})}catch(s){l({tone:"bad",text:s.message})}finally{d(!1)}},style:{display:"flex",flexDirection:"column",gap:16},children:[(0,v.jsxs)(ce,{children:[(0,v.jsx)(g.icx,{"aria-hidden":!0}),(0,v.jsxs)("div",{children:["Customers get ",(0,v.jsx)("b",{children:t.reward_en||"a reward"})," after ",(0,v.jsxs)("b",{children:[t.stamps_needed," stamps"]}),Number(t.signup_bonus)>0&&(0,v.jsxs)(v.Fragment,{children:[", starting with ",(0,v.jsxs)("b",{children:[t.signup_bonus," free"]})," when they join"]}),"."," ","Up to ",(0,v.jsxs)("b",{children:[t.max_per_day," stamp",1===Number(t.max_per_day)?"":"s"," a day"]}),Number(t.min_minutes_between)>0&&(0,v.jsxs)(v.Fragment,{children:[", ",(0,v.jsxs)("b",{children:[t.min_minutes_between," min"]})," apart"]}),t.min_amount?(0,v.jsxs)(v.Fragment,{children:[", on bills from ",(0,v.jsx)("b",{children:t.min_amount})]}):null,".",t.reward_expiry_days?(0,v.jsxs)(v.Fragment,{children:[" Rewards expire after ",(0,v.jsxs)("b",{children:[t.reward_expiry_days," days"]}),"."]}):(0,v.jsx)(v.Fragment,{children:" Rewards never expire."}),t.cashier_only&&(0,v.jsx)(v.Fragment,{children:" Only the cashier enrols new members."})]})]}),(0,v.jsxs)(pe,{children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("b",{children:"Card is active"}),(0,v.jsx)("small",{children:"When off, the counter can't add stamps and new customers can't join."})]}),(0,v.jsx)("input",{type:"checkbox",checked:Boolean(t.is_active),onChange:c("is_active")})]}),(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"The reward",note:"What customers are collecting for"}),(0,v.jsxs)(oe,{children:[p("Stamps for a reward","stamps_needed","2 to 50. 6 to 10 works best.",{type:"number",min:2,max:50}),p("Reward (English)","reward_en","For example Free Pizza or 50% off."),p("Reward (Arabic)","reward_ar",null,{dir:"rtl"}),p("Reward expires after (days)","reward_expiry_days","Empty means never.",{type:"number",min:1})]})]}),(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Joining"}),(0,v.jsx)(oe,{children:p("Free stamps when joining","signup_bonus","Cards that start with 2 of 10 get finished far more often than empty 8-stamp cards.",{type:"number",min:0,max:10})}),(0,v.jsxs)(pe,{style:{marginTop:12},children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("b",{children:"Only the cashier can enrol new members"}),(0,v.jsx)("small",{children:"Customers can't join from the QR code or the rewards page, and menu orders don't create new cards. Members still open their card."})]}),(0,v.jsx)("input",{type:"checkbox","aria-label":"Only the cashier can enrol new members",checked:Boolean(t.cashier_only),onChange:c("cashier_only")})]})]}),(0,v.jsxs)($.Zp,{children:[(0,v.jsx)($.dI,{title:"Limits",note:"Protect the card from mistakes and abuse"}),(0,v.jsxs)(oe,{children:[p("Stamps per day per card","max_per_day",null,{type:"number",min:0,max:20}),p("Minutes between stamps","min_minutes_between","Stops double stamping the same visit.",{type:"number",min:0,max:1440}),p("Minimum bill for a stamp","min_amount","Empty means any bill.",{type:"number",min:0,step:"0.5"})]})]}),(0,v.jsxs)(pe,{children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("b",{children:"Stamp menu orders automatically"}),(0,v.jsxs)("small",{children:["Adds a stamp when an online order is marked completed.",t.cashier_only?" Only for customers who already have a card.":""]})]}),(0,v.jsx)("input",{type:"checkbox",checked:Boolean(t.auto_stamp_orders),onChange:c("auto_stamp_orders")})]}),r&&(0,v.jsx)($.$T,{$tone:r.tone,children:r.text}),(0,v.jsx)("div",{children:(0,v.jsx)($.$n,{type:"submit",$big:!0,disabled:o,children:"Save rules"})})]})}function ge(){const[e,n]=(0,s.useState)(null),[t,a]=(0,s.useState)(30);(0,s.useEffect)((()=>{i.FH.get("/staff/reports/staff",{token:(0,i.hs)(),params:{days:t}}).then(n).catch((()=>n({rows:[]})))}),[t]);const r=(0,s.useMemo)((()=>Math.max(1,...e&&e.rows.map((e=>e.stamps))||[1])),[e]),l=[{key:"who",label:"Who",render:e=>(0,v.jsxs)($.fI,{$gap:"10px",children:[(0,v.jsx)($.eu,{name:e.who,size:30}),(0,v.jsx)("b",{children:e.who})]})},{key:"stamps",label:"Stamps",render:e=>(0,v.jsxs)("div",{style:{minWidth:160},children:[(0,v.jsx)($.fI,{$between:!0,children:(0,v.jsx)("b",{children:e.stamps})}),(0,v.jsx)($.kI,{value:e.stamps,max:r,h:6})]})},{key:"redemptions",label:"Rewards used",align:"end"},{key:"reversals",label:"Reversals",align:"end",render:e=>e.reversals?(0,v.jsx)(Z,{$c:"#ef4444",children:e.reversals}):0},{key:"adjustments",label:"Corrections",align:"end"}];return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)($.fI,{$between:!0,$wrap:!0,children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("h2",{style:{margin:0,fontSize:18},children:"Stamps and rewards by staff"}),(0,v.jsx)($.QX,{$small:!0,children:"Many reversals for one person is worth a conversation."})]}),(0,v.jsxs)($.l6,{value:t,onChange:e=>a(Number(e.target.value)),style:{maxWidth:170},"aria-label":"Period",children:[(0,v.jsx)("option",{value:7,children:"Last 7 days"}),(0,v.jsx)("option",{value:30,children:"Last 30 days"}),(0,v.jsx)("option",{value:90,children:"Last 90 days"})]})]}),(0,v.jsx)($.bQ,{columns:l,rows:e?e.rows.map((e=>({...e,id:e.who}))):[],loading:!e,empty:"No stamps in this period."})]})}const fe=[["overview","Overview",g.z1n],["customers","Customers",g.cfS],["design","Card design",g.Iy6],["qr","QR codes",g.QPV],["rules","Rules",g.VSk],["staff","Staff",g.pcC]];function je(){const[e,n]=(0,s.useState)("overview"),[t,a]=(0,s.useState)(null),[r,l]=(0,s.useState)(null),[o,d]=(0,s.useState)(null);(0,s.useEffect)((()=>{i.FH.get("/owner/program",{token:(0,i.hs)()}).then((e=>{l(e.program),d(e.restaurant)})).catch((()=>null))}),[e]);return(0,v.jsxs)($.wn,{children:[(0,v.jsx)($.tU,{role:"tablist",children:fe.map((t=>{let[s,r,i]=t;return(0,v.jsxs)($.Ez,{role:"tab","aria-selected":e===s,$active:e===s,onClick:()=>{n(s),"customers"!==s&&a(null)},children:[(0,v.jsx)(i,{"aria-hidden":!0}),r]},s)}))}),"overview"===e&&(0,v.jsx)(he,{program:r,restaurant:o,onOpenCustomer:e=>{a(e),n("customers")},onTab:n}),"customers"===e&&(0,v.jsx)(xe,{openId:t,setOpenId:a,program:r,restaurant:o}),"design"===e&&(0,v.jsx)(O,{}),"qr"===e&&(0,v.jsx)(j.Ay,{slug:X(),kinds:["loyalty","menu"]}),"rules"===e&&(0,v.jsx)(ue,{onSaved:l}),"staff"===e&&(0,v.jsx)(ge,{})]})}var be=t(34827);const ye={name:"",staff_role:"cashier",pin:"",phone:"",branch_id:""};function we(e){let{branches:n=[]}=e;const[t,a]=(0,s.useState)(null),[r,l]=(0,s.useState)(ye),[o,d]=(0,s.useState)(null),[c,p]=(0,s.useState)(null),h=(0,s.useCallback)((()=>i.FH.get("/owner/staff",{token:(0,i.hs)()}).then(a).catch((e=>p({tone:"bad",text:e.message})))),[]);(0,s.useEffect)((()=>{h()}),[h]);if(!t)return c?(0,v.jsx)(be.$T,{$tone:"bad",children:c.text}):(0,v.jsx)(be.y$,{});const m=e=>n=>l({...r,[e]:n.target.value});return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(be.Zp,{children:[(0,v.jsx)(be.H2,{children:"Counter screen"}),(0,v.jsx)(be.QX,{children:"Open this on the counter phone or tablet and bookmark it. Staff tap their name and type their PIN."}),(0,v.jsxs)(be.fI,{$wrap:!0,children:[(0,v.jsx)(be.pd,{readOnly:!0,value:t.staff_url,dir:"ltr",onFocus:e=>e.target.select()}),(0,v.jsx)(be.$n,{onClick:()=>window.open(t.staff_url,"_blank","noopener"),children:"Open"})]})]}),(0,v.jsxs)(be.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),p(null);const n={name:r.name,staff_role:r.staff_role,phone:r.phone||null,branch_id:r.branch_id||null};r.pin&&(n.pin=r.pin);try{o?await i.FH.patch(`/owner/staff/${o}`,n,{token:(0,i.hs)()}):await i.FH.post("/owner/staff",n,{token:(0,i.hs)()}),p({tone:"ok",text:o?"Saved.":`${r.name} can now sign in on the counter screen with their PIN.`}),l(ye),d(null),h()}catch(t){p({tone:"bad",text:t.message})}},children:[(0,v.jsx)(be.H2,{children:o?"Edit staff member":"Add a staff member"}),(0,v.jsxs)(be.xA,{$min:"200px",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"sn",children:"Name"}),(0,v.jsx)(be.pd,{id:"sn",required:!0,value:r.name,onChange:m("name")})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"sr",children:"Role"}),(0,v.jsxs)(be.l6,{id:"sr",value:r.staff_role,onChange:m("staff_role"),children:[(0,v.jsx)("option",{value:"cashier",children:"Cashier: orders, stamps, rewards"}),(0,v.jsx)("option",{value:"manager",children:"Manager: + undo, corrections, reports"})]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"sp",children:o?"New PIN (leave empty to keep)":"PIN (4-6 digits)"}),(0,v.jsx)(be.pd,{id:"sp",inputMode:"numeric",pattern:"\\d{4,6}",required:!o,value:r.pin,onChange:e=>l({...r,pin:e.target.value.replace(/\D/g,"").slice(0,6)})})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"sph",children:"Their own phone (optional)"}),(0,v.jsx)(be.pd,{id:"sph",type:"tel",dir:"ltr",value:r.phone,onChange:m("phone")})]}),n.length>1&&(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"sb",children:"Branch"}),(0,v.jsxs)(be.l6,{id:"sb",value:r.branch_id,onChange:m("branch_id"),children:[(0,v.jsx)("option",{value:"",children:"All branches"}),n.map((e=>(0,v.jsx)("option",{value:e.id,children:e.name},e.id)))]})]})]}),(0,v.jsx)(be.QX,{$small:!0,children:"With their phone saved, a cashier can't stamp their own card; a manager must."}),c&&(0,v.jsx)(be.$T,{$tone:c.tone,children:c.text}),(0,v.jsxs)(be.fI,{children:[(0,v.jsx)(be.$n,{type:"submit",children:o?"Save":"Add"}),o&&(0,v.jsx)(be.$n,{type:"button",$variant:"ghost",onClick:()=>{d(null),l(ye)},children:"Cancel"})]})]}),(0,v.jsxs)(be.Zp,{children:[(0,v.jsx)(be.H2,{children:"Team"}),0===t.staff.length?(0,v.jsx)(be.QX,{children:"No staff yet."}):(0,v.jsx)(be.OY,{children:(0,v.jsxs)(be.XI,{children:[(0,v.jsx)("thead",{children:(0,v.jsxs)("tr",{children:[(0,v.jsx)("th",{children:"Name"}),(0,v.jsx)("th",{children:"Role"}),(0,v.jsx)("th",{children:"Last sign-in"}),(0,v.jsx)("th",{children:"Status"}),(0,v.jsx)("th",{})]})}),(0,v.jsx)("tbody",{children:t.staff.map((e=>(0,v.jsxs)("tr",{children:[(0,v.jsx)("td",{children:e.name}),(0,v.jsx)("td",{children:e.staff_role}),(0,v.jsx)("td",{children:e.last_login_at?new Date(e.last_login_at).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"never"}),(0,v.jsx)("td",{children:(0,v.jsx)(be.ab,{$tone:e.is_active?"ok":"bad",children:e.is_active?"active":"off"})}),(0,v.jsx)("td",{children:(0,v.jsxs)(be.fI,{$wrap:!0,$gap:"6px",children:[(0,v.jsx)(be.$n,{$variant:"ghost",onClick:()=>{d(e.id),l({name:e.name,staff_role:e.staff_role,pin:"",phone:e.phone||"",branch_id:e.branch_id||""})},children:"Edit"}),(0,v.jsx)(be.$n,{$variant:"ghost",onClick:()=>(async e=>{try{await i.FH.patch(`/owner/staff/${e.id}`,{is_active:!e.is_active},{token:(0,i.hs)()}),h()}catch(n){p({tone:"bad",text:n.message})}})(e),children:e.is_active?"Switch off":"Switch on"}),(0,v.jsx)(be.$n,{$variant:"ghost",onClick:()=>(async e=>{await i.FH.post(`/owner/staff/${e.id}/revoke`,{},{token:(0,i.hs)()}).catch((()=>{})),p({tone:"ok",text:`${e.name} was signed out of every device.`})})(e),children:"Sign out everywhere"})]})})]},e.id)))})]})})]})]})}const $e={winback:{name:"We miss you",segment:"lapsed_60",en:"We miss you! Come back this week and get 10% off your order.",ar:"\u0627\u0634\u062a\u0642\u0646\u0627\u0644\u0643! \u0627\u0631\u062c\u0639 \u0647\u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0648\u062e\u0648\u062f \u062e\u0635\u0645 \u0661\u0660\u066a \u0639\u0644\u0649 \u0637\u0644\u0628\u0643."},birthday:{name:"Birthday treat",segment:"birthday_month",en:"Happy birthday! A treat is waiting for you this month.",ar:"\u0639\u064a\u062f \u0645\u064a\u0644\u0627\u062f \u0633\u0639\u064a\u062f! \u0641\u064a \u0647\u062f\u064a\u0629 \u0628\u0627\u0646\u062a\u0638\u0627\u0631\u0643 \u0647\u0627\u0644\u0634\u0647\u0631."},newitem:{name:"New on the menu",segment:"regulars",en:"New on our menu: come try it before anyone else!",ar:"\u062c\u062f\u064a\u062f \u0639\u0646\u0627: \u062a\u0639\u0627 \u062c\u0631\u0651\u0628\u0647 \u0642\u0628\u0644 \u0627\u0644\u0643\u0644!"},oneaway:{name:"One stamp away",segment:"one_away",en:"You're one stamp away from your reward. See you soon!",ar:"\u0628\u0627\u0642\u064a \u0637\u0627\u0628\u0639 \u0648\u0627\u062d\u062f \u0644\u0645\u0643\u0627\u0641\u0623\u062a\u0643. \u0645\u0646\u0634\u0648\u0641\u0643 \u0642\u0631\u064a\u0628\u064b\u0627!"}},_e=300,ve=e=>e?new Date(e).toLocaleString("en-GB",{timeZone:"Asia/Beirut",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"\u2014",ke={sent:"ok",delivered:"ok",read:"ok",failed:"bad",skipped:"warn",queued:void 0,sending:void 0};function Se(e){let{segments:n,balance:t,onDone:a}=e;const[r,l]=(0,s.useState)((()=>{let e="all";try{e=sessionStorage.getItem("menugic_campaign_segment")||"all",sessionStorage.removeItem("menugic_campaign_segment")}catch(t){}return{name:"",segment:n[e]?e:"all",message_en:"",message_ar:"",image_url:"",schedule:""}})),[o,d]=(0,s.useState)(null),[c,p]=(0,s.useState)(null),[h,m]=(0,s.useState)(!1),x=(0,s.useRef)(null);(0,s.useEffect)((()=>{d(null),i.FH.post("/owner/campaigns/preview",{segment:r.segment},{token:(0,i.hs)()}).then(d).catch((e=>p({tone:"bad",text:e.message})))}),[r.segment]);const u=o&&o.recipients>t;return(0,v.jsxs)(be.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),m(!0),p(null);try{let e;if(r.schedule){const[n,t]=r.schedule.split("T"),s=new Date(`${n}T${t}:00Z`),a=(new Date(s.toLocaleString("en-US",{timeZone:"Asia/Beirut"}))-new Date(s.toLocaleString("en-US",{timeZone:"UTC"})))/6e4;e=new Date(s.getTime()-6e4*a).toISOString()}const n=await i.FH.post("/owner/campaigns",{name:r.name,segment:r.segment,message_en:r.message_en,message_ar:r.message_ar,image_url:r.image_url||null,scheduled_at:e},{token:(0,i.hs)()});p({tone:"ok",text:"sent"===n.campaign.status?`Sent to ${n.campaign.queued_count} customers.`:`Scheduled for ${ve(n.campaign.scheduled_at)}.`}),a()}catch(n){p({tone:"bad",text:n.message})}finally{m(!1)}},children:[(0,v.jsx)(be.H2,{children:"New campaign"}),(0,v.jsx)(be.fI,{$wrap:!0,$gap:"6px",children:Object.entries($e).map((e=>{let[n,t]=e;return(0,v.jsx)(be.$n,{type:"button",$variant:"ghost",onClick:()=>(e=>l({...r,name:e.name,segment:e.segment,message_en:e.en,message_ar:e.ar}))(t),children:t.name},n)}))}),(0,v.jsxs)(be.xA,{$min:"220px",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"cn",children:"Name (only you see it)"}),(0,v.jsx)(be.pd,{id:"cn",required:!0,value:r.name,onChange:e=>l({...r,name:e.target.value})})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)(be.JU,{htmlFor:"cs",children:"Who gets it"}),(0,v.jsx)(be.l6,{id:"cs",value:r.segment,onChange:e=>l({...r,segment:e.target.value}),children:Object.entries(n).map((e=>{let[n,t]=e;return(0,v.jsx)("option",{value:n,children:t},n)}))})]})]}),(0,v.jsxs)(be.JU,{htmlFor:"ce",children:["Message in English (",r.message_en.length,"/",_e,")"]}),(0,v.jsx)(be.fs,{id:"ce",maxLength:_e,value:r.message_en,onChange:e=>l({...r,message_en:e.target.value})}),(0,v.jsxs)(be.JU,{htmlFor:"ca",children:["Message in Arabic (",r.message_ar.length,"/",_e,")"]}),(0,v.jsx)(be.fs,{id:"ca",dir:"rtl",maxLength:_e,value:r.message_ar,onChange:e=>l({...r,message_ar:e.target.value})}),(0,v.jsx)(be.JU,{children:"Image (optional, JPG or PNG, costs nothing extra)"}),(0,v.jsxs)(be.fI,{$wrap:!0,children:[(0,v.jsx)("input",{ref:x,type:"file",accept:"image/jpeg,image/png",onChange:async e=>{const n=e.target.files&&e.target.files[0];if(!n)return;const t=new FormData;t.append("image",n),m(!0);try{const e=await i.FH.post("/owner/campaigns/image",t,{token:(0,i.hs)()});l((n=>({...n,image_url:e.image_url})))}catch(s){p({tone:"bad",text:s.message})}finally{m(!1)}},hidden:!0}),(0,v.jsx)(be.$n,{type:"button",$variant:"ghost",disabled:h,onClick:()=>x.current&&x.current.click(),children:r.image_url?"Change image":"Add image"}),r.image_url&&(0,v.jsx)("img",{src:r.image_url,alt:"",style:{height:64,borderRadius:8}}),r.image_url&&(0,v.jsx)(be.$n,{type:"button",$variant:"ghost",onClick:()=>l({...r,image_url:""}),children:"Remove"})]}),(0,v.jsx)(be.JU,{htmlFor:"cw",children:"Send at (Beirut time, empty = now)"}),(0,v.jsx)(be.pd,{id:"cw",type:"datetime-local",value:r.schedule,onChange:e=>l({...r,schedule:e.target.value}),style:{maxWidth:260}}),o?(0,v.jsxs)(be.$T,{$tone:u?"bad":o.recipients?"ok":"warn",children:[(0,v.jsxs)("strong",{children:[o.recipients," customer",1===o.recipients?"":"s"," will receive this"]})," \xb7 ",o.recipients," credit",1===o.recipients?"":"s"," (you have ",t,").",o.capped>0&&` ${o.capped} already got an offer this week and will be skipped.`,u&&" Not enough credits: ask Menugic to top up."]}):(0,v.jsx)(be.y$,{}),(0,v.jsx)(be.QX,{$small:!0,children:"Only customers who said yes to offers get campaigns. Messages wait until 10:00 if sent between 21:00 and 10:00. Anything not delivered is refunded."}),c&&(0,v.jsx)(be.$T,{$tone:c.tone,children:c.text}),(0,v.jsx)(be.$n,{type:"submit",$big:!0,disabled:h||!o||!o.recipients||u||!r.message_en&&!r.message_ar,children:r.schedule?"Schedule campaign":"Send campaign"})]})}function Ce(e){let{campaignsOn:n}=e;const[t,a]=(0,s.useState)(n?"campaigns":"messages"),[r,l]=(0,s.useState)(null),[o,d]=(0,s.useState)(null),[c,p]=(0,s.useState)(null),h=(0,s.useCallback)((()=>{n&&i.FH.get("/owner/campaigns",{token:(0,i.hs)()}).then(l).catch((e=>p(e.message))),i.FH.get("/owner/messages",{token:(0,i.hs)()}).then(d).catch((()=>d({messages:[]})))}),[n]);(0,s.useEffect)((()=>{h()}),[h]);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(be.tU,{children:[n&&(0,v.jsx)(be.Ez,{$active:"campaigns"===t,onClick:()=>a("campaigns"),children:"Campaigns"}),(0,v.jsx)(be.Ez,{$active:"messages"===t,onClick:()=>a("messages"),children:"WhatsApp log"})]}),c&&(0,v.jsx)(be.$T,{$tone:"bad",children:c}),"campaigns"===t&&(r?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(be.Zp,{$tight:!0,children:(0,v.jsxs)(be.fI,{$between:!0,children:[(0,v.jsx)("strong",{children:"Message credits"}),(0,v.jsxs)(be.ab,{$tone:r.balance>0?"ok":"bad",children:[r.balance," left"]})]})}),(0,v.jsx)(Se,{segments:r.segments,balance:r.balance,onDone:h}),(0,v.jsxs)(be.Zp,{children:[(0,v.jsx)(be.H2,{children:"History"}),0===r.campaigns.length?(0,v.jsx)(be.QX,{children:"No campaigns yet."}):(0,v.jsx)(be.OY,{children:(0,v.jsxs)(be.XI,{children:[(0,v.jsx)("thead",{children:(0,v.jsxs)("tr",{children:[(0,v.jsx)("th",{children:"Name"}),(0,v.jsx)("th",{children:"Who"}),(0,v.jsx)("th",{children:"When"}),(0,v.jsx)("th",{children:"Status"}),(0,v.jsx)("th",{children:"Sent to WhatsApp"}),(0,v.jsx)("th",{children:"Not sent (refunded)"}),(0,v.jsx)("th",{children:"Waiting"}),(0,v.jsx)("th",{})]})}),(0,v.jsx)("tbody",{children:r.campaigns.map((e=>(0,v.jsxs)("tr",{children:[(0,v.jsx)("td",{children:e.name}),(0,v.jsx)("td",{children:r.segments[e.segment]||e.segment}),(0,v.jsx)("td",{children:ve(e.scheduled_at)}),(0,v.jsx)("td",{children:(0,v.jsx)(be.ab,{$tone:"sent"===e.status?"ok":"cancelled"===e.status?"bad":void 0,children:e.status})}),(0,v.jsx)("td",{children:e.outcome.sent}),(0,v.jsx)("td",{children:e.outcome.not_sent+e.skipped_count}),(0,v.jsx)("td",{children:e.outcome.waiting}),(0,v.jsx)("td",{children:"scheduled"===e.status&&(0,v.jsx)(be.$n,{$variant:"ghost",onClick:()=>(async e=>{await i.FH.post(`/owner/campaigns/${e}/cancel`,{},{token:(0,i.hs)()}).catch((e=>p(e.message))),h()})(e.id),children:"Cancel"})})]},e.id)))})]})})]})]}):(0,v.jsx)(be.y$,{})),"messages"===t&&(o?(0,v.jsxs)(be.Zp,{children:[(0,v.jsxs)(be.fI,{$between:!0,$wrap:!0,children:[(0,v.jsx)(be.H2,{children:"WhatsApp messages"}),(0,v.jsx)(be.ab,{$tone:"live"===o.mode?"ok":"warn",children:"live"===o.mode?"Sending live":"sandbox"===o.mode?"Test mode":"Automatic sending off"})]}),!o.automatic&&(0,v.jsx)(be.QX,{children:'Automatic messages are off for this restaurant: staff send receipts and "ready" messages with one tap from the counter screen.'}),0===o.messages.length?(0,v.jsx)(be.QX,{children:"Nothing yet."}):(0,v.jsx)(be.OY,{children:(0,v.jsxs)(be.XI,{children:[(0,v.jsx)("thead",{children:(0,v.jsxs)("tr",{children:[(0,v.jsx)("th",{children:"When"}),(0,v.jsx)("th",{children:"What"}),(0,v.jsx)("th",{children:"To"}),(0,v.jsx)("th",{children:"Status"}),(0,v.jsx)("th",{children:"Note"})]})}),(0,v.jsx)("tbody",{children:o.messages.map((e=>(0,v.jsxs)("tr",{children:[(0,v.jsx)("td",{children:ve(e.created_at)}),(0,v.jsx)("td",{children:e.kind.replace(/_/g," ")}),(0,v.jsx)("td",{dir:"ltr",children:e.to}),(0,v.jsx)("td",{children:(0,v.jsx)(be.ab,{$tone:ke[e.status],children:"sent"===e.status?"sent to WhatsApp":e.status})}),(0,v.jsx)("td",{children:e.last_error||""})]},e.id)))})]})})]}):(0,v.jsx)(be.y$,{}))]})}var Ae=t(14715);const Ie=a.Ay.div`
  --brand: #1f2937;
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  color: var(--ink);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 1100px;
  min-width: 0;
`;function Fe(e){let{section:n,features:t={}}=e;const s=(()=>{try{return JSON.parse((0,r.getCookie)("userInfo")||"{}").branches||[]}catch(e){return[]}})();return"Loyalty"===n?(0,v.jsx)(je,{}):(0,v.jsxs)(Ie,{children:["Staff"===n&&(0,v.jsx)(we,{branches:s}),"Campaigns"===n&&(0,v.jsx)(Ce,{campaignsOn:!0===t.campaigns}),"Appointments"===n&&(0,v.jsx)(l.A,{token:(0,i.hs)(),loyaltyOn:!0===t.loyalty})]})}},23934:(e,n,t)=>{t.d(n,{X:()=>l});var s=t(82483),a=t(7395),r=t(61194),i=["axis"],l=(0,s.forwardRef)(((e,n)=>s.createElement(r.P,{chartName:"ComposedChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:i,tooltipPayloadSearcher:a.uN,categoricalChartProps:e,ref:n})))}}]);
//# sourceMappingURL=1848.c25f389f.chunk.js.map
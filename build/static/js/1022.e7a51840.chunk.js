"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[1022],{81022:(e,r,n)=>{n.r(r),n.d(r,{default:()=>Y});var a=n(82483),t=n(93376),s=n(41190),i=n(42751),d=n(45243),l=n(73607),o=n(34827),c=n(81557),p=n(68959),x=n(85270),h=n(56723);const u=s.Ay.div`
  display: flex;
  justify-content: flex-end;
  min-height: 34px;
`,g=s.Ay.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`,m=s.i7`from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; }`,f=s.Ay.section`
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 18px;
  background: #fff;
  border: 2px dashed var(--brand);
  animation: ${m} 0.4s ease both;
  @media (prefers-reduced-motion: reduce) { animation: none; }
  &::before, &::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 18px;
    height: 18px;
    margin-top: -9px;
    border-radius: 50%;
    background: var(--soft);
    border: 2px dashed var(--brand);
  }
  &::before { left: -11px; clip-path: inset(0 0 0 50%); }
  &::after { right: -11px; clip-path: inset(0 50% 0 0); }
`,b=s.Ay.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: var(--brand);
  color: #fff;
  display: grid;
  place-items: center;
  svg { width: 24px; height: 24px; }
`,j=s.Ay.div`
  font-size: 18px;
  font-weight: 800;
  line-height: 1.2;
`,y=s.Ay.div`
  font-size: 32px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-align: center;
  font-variant-numeric: tabular-nums;
  padding: 4px 0;
`,v=s.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,w=s.Ay.span`
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--soft);
  border: 1px solid var(--line);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`,_=s.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 2px 4px 0;
`,$=s.Ay.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: var(--muted);
  strong { font-size: 15px; color: var(--ink); font-variant-numeric: tabular-nums; }
`,k=s.Ay.div`
  height: 8px;
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
  i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--brand);
    transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`,A=s.Ay.label`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  input { width: 22px; height: 22px; accent-color: var(--brand); flex: none; }
`,C=s.Ay.details`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 4px 18px;
  summary {
    cursor: pointer;
    padding: 12px 0;
    font-weight: 700;
    font-size: 15px;
    list-style-position: inside;
  }
  > div { display: flex; flex-direction: column; gap: 10px; padding: 4px 0 16px; }
`,S=e=>`menugic_card_seen_${e}`,z=(e,r)=>{try{const n=Number(localStorage.getItem(S(e))||-1);return localStorage.setItem(S(e),String(r)),n>=0&&r>n}catch(n){return!1}};function Y(){const{token:e}=(0,t.g)(),[r,n]=(0,a.useState)(null),[s,m]=(0,a.useState)(null),[S,Y]=(0,a.useState)(null),[Q,X]=(0,a.useState)(!1),[H,E]=(0,a.useState)(null),[W,q]=(0,a.useState)(!1),[B,F]=(0,a.useState)(!1),[I,Z]=(0,a.useState)(!1),L=(0,a.useCallback)((async()=>{try{const r=await d.FH.get(`/p/cards/${e}`);n(r),Y((e=>e||r.restaurant.default_language)),d.Eq.set(r.restaurant.name,e),Z(z(r.card.id,r.card.stamps))}catch(r){m(r)}}),[e]);(0,a.useEffect)((()=>{L()}),[L]);const M=(0,l.t)(S);if(B)return(0,h.jsx)(o.YW,{children:(0,h.jsx)(o.B_,{children:(0,h.jsx)(o.Zp,{children:(0,h.jsx)(o.QX,{children:M.deleted})})})});if(s&&!r)return(0,h.jsx)(o.YW,{children:(0,h.jsx)(o.B_,{children:(0,h.jsx)(o.Zp,{children:(0,h.jsx)(o.QX,{children:404===s.status?M.notFound:s.message})})})});if(!r)return(0,h.jsx)(o.YW,{children:(0,h.jsx)(o.y$,{})});const{restaurant:O,card:T}=r,V=r.design||{},G=T.needed||8,N=(0,p.m)({design:V,brandColor:O.main_color,needed:G,rewardEn:T.reward_en,rewardAr:T.reward_ar}),R=(0,p._Y)(N.colors),U="ar"===S,D=U?T.reward_ar:T.reward_en,J=Math.max(G-T.stamps,0),K=O.languages&&String(O.languages).includes("ar");return(0,h.jsx)(o.YW,{$brand:R,$rtl:U,children:(0,h.jsxs)(o.B_,{children:[(0,h.jsx)(u,{children:K&&(0,h.jsx)(g,{type:"button",onClick:()=>Y(U?"en":"ar"),children:U?"English":"\u0639\u0631\u0628\u064a"})}),(0,h.jsx)(c.A,{restaurant:O,design:V,stamps:T.stamps,needed:G,holder:T.name,code:T.member_code,rewardEn:T.reward_en,rewardAr:T.reward_ar,lang:S,animateLast:I,labels:{aria:M.stampsOf(T.stamps,G)}}),(0,h.jsxs)(_,{children:[(0,h.jsxs)($,{children:[(0,h.jsx)("strong",{children:M.stampsOf(T.stamps,G)}),D&&(0,h.jsx)("span",{children:M.toGo(J,D)})]}),(0,h.jsx)(k,{role:"progressbar","aria-valuemin":0,"aria-valuemax":G,"aria-valuenow":T.stamps,children:(0,h.jsx)("i",{style:{width:`${Math.min(100,T.stamps/G*100)}%`}})})]}),T.rewards.map((e=>(0,h.jsxs)(f,{children:[(0,h.jsx)(b,{children:(0,h.jsx)(i.Wp,{"aria-hidden":!0})}),(0,h.jsxs)("div",{children:[(0,h.jsx)(o.QX,{$small:!0,children:M.rewardReady}),(0,h.jsx)(j,{children:U?e.reward_ar:e.reward_en}),(0,h.jsxs)(o.QX,{$small:!0,children:[M.showAtCounter,e.expires_at?` \xb7 ${M.expires((0,l.Yq)(e.expires_at,S,{day:"numeric",month:"short",year:"numeric"}))}`:""]})]})]},e.id))),(0,h.jsxs)(o.Zp,{children:[(0,h.jsxs)(o.fI,{$between:!0,children:[(0,h.jsx)(o.H2,{children:M.memberCode}),(0,h.jsx)(o.QX,{$small:!0,dir:"ltr",children:T.phone})]}),(0,h.jsx)(y,{dir:"ltr",children:T.member_code}),(0,h.jsx)(o.QX,{$small:!0,style:{textAlign:"center"},children:M.memberHelp})]}),(0,h.jsxs)(o.Zp,{children:[(0,h.jsx)(o.H2,{children:M.recentVisits}),T.recent_visits.length?(0,h.jsx)(v,{children:T.recent_visits.map((e=>(0,h.jsx)(w,{children:(0,l.Yq)(e,S,{weekday:"short",day:"numeric",month:"short"})},e)))}):(0,h.jsx)(o.QX,{children:M.noVisits})]}),(0,h.jsxs)(C,{children:[(0,h.jsx)("summary",{children:M.cardSettings}),(0,h.jsxs)("div",{children:[(0,h.jsxs)(A,{children:[(0,h.jsx)("input",{type:"checkbox",checked:T.offers_opt_in,disabled:Q,onChange:a=>(async t=>{X(!0),E(null);try{await d.FH.patch(`/p/cards/${e}`,{offers_opt_in:t}),n({...r,card:{...T,offers_opt_in:t}}),E({tone:"ok",text:M.saved})}catch(a){E({tone:"bad",text:a.message})}finally{X(!1)}})(a.target.checked)}),M.offersLabel]}),(0,h.jsx)(o.QX,{$small:!0,children:M.offersHelp}),H&&(0,h.jsx)(o.$T,{$tone:H.tone,children:H.text}),W?(0,h.jsxs)(o.$T,{$tone:"bad",children:[(0,h.jsx)("div",{style:{marginBottom:10},children:M.deleteConfirm}),(0,h.jsxs)(o.fI,{$wrap:!0,children:[(0,h.jsx)(o.$n,{$variant:"danger",onClick:async()=>{try{await d.FH.del(`/p/cards/${e}`),d.Eq.clear(O.name),F(!0)}catch(r){E({tone:"bad",text:r.message})}},children:M.deleteYes}),(0,h.jsx)(o.$n,{$variant:"ghost",onClick:()=>q(!1),children:M.cancel})]})]}):(0,h.jsx)(o.$n,{$variant:"ghost",onClick:()=>q(!0),children:M.deleteCard})]})]}),(0,h.jsx)(x.A,{contacts:r.contacts,lang:S,menuUrl:"/"})]})})}}}]);
//# sourceMappingURL=1022.e7a51840.chunk.js.map
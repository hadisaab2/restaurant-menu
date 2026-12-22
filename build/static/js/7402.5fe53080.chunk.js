"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[7402],{37402:(e,n,r)=>{r.r(n),r.d(n,{default:()=>j});var t=r(82483),s=r(93376),a=r(41190),l=r(45243),i=r(73607),d=r(34827),c=r(56723);const o=1e4,u=["completed","cancelled"],p=a.Ay.ol`
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
`,x=a.Ay.li`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: ${e=>e.$on?"var(--ink)":"var(--muted)"};
  &::before {
    content: "";
    height: 6px;
    border-radius: 3px;
    background: ${e=>e.$on?"var(--brand)":"var(--line)"};
  }
`,h=a.Ay.div`
  font-size: 34px;
  line-height: 1;
`,f=a.Ay.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  li { display: flex; justify-content: space-between; gap: 12px; font-size: 15px; }
`,g=e=>{var n;return null!==(n={pending:0,confirmed:0,preparing:1,ready:2,completed:3}[e])&&void 0!==n?n:0};function j(){const{token:e}=(0,s.g)(),[n,r]=(0,t.useState)(null),[a,j]=(0,t.useState)(null),[m,y]=(0,t.useState)(null),v=(0,t.useCallback)((async()=>{try{const n=await l.FH.get(`/p/orders/${e}`);r(n),j(null),y((e=>e||n.restaurant.default_language))}catch(n){j(n)}}),[e]);(0,t.useEffect)((()=>{v()}),[v]);const $=n&&n.order.status;(0,t.useEffect)((()=>{if(!n||u.includes($))return;const e=setInterval((()=>{"visible"===document.visibilityState&&v()}),o);return()=>clearInterval(e)}),[n,$,v]),(0,t.useEffect)((()=>{if(!n)return;const e=n.restaurant.display_name;document.title="ready"===$?`\u2705 ${e}`:e}),[n,$]);const b=(0,i.t)(m);if(a&&!n)return(0,c.jsx)(d.YW,{children:(0,c.jsx)(d.B_,{children:(0,c.jsxs)(d.Zp,{children:[(0,c.jsx)(d.QX,{children:404===a.status?b.notFound:a.message}),(0,c.jsx)(d.$n,{$variant:"ghost",onClick:v,children:b.retry})]})})});if(!n)return(0,c.jsx)(d.YW,{children:(0,c.jsx)(d.y$,{})});const{restaurant:k,order:H}=n,_="Delivery"===H.delivery_type,w=g(H.status),C=[b.received,b.preparing,_?b.onTheWay:b.ready,_?b.delivered:b.completed],I={pending:b.receivedHeadline,confirmed:b.receivedHeadline,preparing:b.preparingHeadline,ready:_?b.onTheWayHeadline:b.readyHeadline,completed:b.completedHeadline}[H.status],Q={ready:_?"\ud83d\udef5":"\u2705",completed:"\ud83c\udf89",preparing:"\ud83d\udc68\u200d\ud83c\udf73"}[H.status]||"\ud83e\uddfe";return(0,c.jsx)(d.YW,{$brand:k.main_color,$rtl:"ar"===m,children:(0,c.jsxs)(d.B_,{children:[(0,c.jsx)(d.mz,{restaurant:k,lang:m,onLang:()=>y("ar"===m?"en":"ar")}),(0,c.jsxs)(d.Zp,{children:[(0,c.jsxs)(d.fI,{$between:!0,children:[(0,c.jsxs)(d.QX,{children:[b.order," ",H.number]}),(0,c.jsx)(d.QX,{$small:!0,children:(0,i.fU)(H.created_at,m)})]}),"cancelled"===H.status?(0,c.jsx)(d.$T,{$tone:"bad",children:b.orderCancelled}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(d.fI,{$gap:"14px",children:[(0,c.jsx)(h,{"aria-hidden":!0,children:Q}),(0,c.jsx)(d.H1,{role:"status","aria-live":"polite",children:I})]}),(0,c.jsx)(p,{children:C.map(((e,n)=>(0,c.jsx)(x,{$on:n<=w,children:e},e)))}),!u.includes(H.status)&&(0,c.jsx)(d.QX,{$small:!0,children:b.updatesLive})]})]}),(0,c.jsxs)(d.Zp,{children:[(0,c.jsx)(d.H2,{children:b.items}),(0,c.jsx)(f,{children:H.items.map(((e,n)=>(0,c.jsxs)("li",{children:[(0,c.jsx)("span",{children:e.name}),(0,c.jsxs)("span",{children:["\xd7",e.quantity]})]},n)))}),(0,c.jsxs)(d.fI,{$between:!0,children:[(0,c.jsx)("strong",{children:b.total}),(0,c.jsx)("strong",{children:(0,i.up)(H.total,H.currency)})]}),H.branch&&(0,c.jsxs)(d.QX,{$small:!0,children:[b.branch,": ",H.branch]})]})]})})}}}]);
//# sourceMappingURL=7402.5fe53080.chunk.js.map
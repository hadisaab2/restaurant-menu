"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[7402],{37402:(e,n,r)=>{r.r(n),r.d(n,{default:()=>y});var s=r(82483),t=r(93376),l=r(41190),a=r(45243),i=r(73607),d=r(34827),c=r(56723);const o=1e4,u=["completed","cancelled"],p=l.Ay.ol`
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
`,x=l.Ay.li`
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
`,h=l.Ay.div`
  font-size: 34px;
  line-height: 1;
`,j=l.Ay.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  li { display: flex; justify-content: space-between; gap: 12px; font-size: 15px; }
`,f=e=>{var n;return null!==(n={pending:0,confirmed:0,preparing:1,ready:2,completed:3}[e])&&void 0!==n?n:0};function y(){const{token:e}=(0,t.g)(),[n,r]=(0,s.useState)(null),[l,y]=(0,s.useState)(null),[g,m]=(0,s.useState)(null),v=(0,s.useCallback)((async()=>{try{const n=await a.FH.get(`/p/orders/${e}`);r(n),y(null),m((e=>e||n.restaurant.default_language))}catch(n){y(n)}}),[e]);(0,s.useEffect)((()=>{v()}),[v]);const $=n&&n.order.status;(0,s.useEffect)((()=>{if(!n||u.includes($))return;const e=setInterval((()=>{"visible"===document.visibilityState&&v()}),o);return()=>clearInterval(e)}),[n,$,v]),(0,s.useEffect)((()=>{if(!n)return;const e=n.restaurant.display_name;document.title="ready"===$?`\u2705 ${e}`:e}),[n,$]);const b=(0,i.t)(g);if(l&&!n)return(0,c.jsx)(d.YW,{children:(0,c.jsx)(d.B_,{children:(0,c.jsxs)(d.Zp,{children:[(0,c.jsx)(d.QX,{children:404===l.status?b.notFound:l.message}),(0,c.jsx)(d.$n,{$variant:"ghost",onClick:v,children:b.retry})]})})});if(!n)return(0,c.jsx)(d.YW,{children:(0,c.jsx)(d.y$,{})});const{restaurant:_,order:k}=n,H="Delivery"===k.delivery_type,w=f(k.status),z=[b.received,b.preparing,H?b.onTheWay:b.ready,H?b.delivered:b.completed],I={pending:b.receivedHeadline,confirmed:b.receivedHeadline,preparing:b.preparingHeadline,ready:H?b.onTheWayHeadline:b.readyHeadline,completed:b.completedHeadline}[k.status],Q={ready:H?"\ud83d\udef5":"\u2705",completed:"\ud83c\udf89",preparing:"\ud83d\udc68\u200d\ud83c\udf73"}[k.status]||"\ud83e\uddfe";return(0,c.jsx)(d.YW,{$brand:_.main_color,$rtl:"ar"===g,children:(0,c.jsxs)(d.B_,{children:[(0,c.jsx)(d.mz,{restaurant:_,lang:g,onLang:()=>m("ar"===g?"en":"ar")}),(0,c.jsxs)(d.Zp,{children:[(0,c.jsxs)(d.fI,{$between:!0,children:[(0,c.jsxs)(d.QX,{children:[b.order," ",k.number]}),(0,c.jsx)(d.QX,{$small:!0,children:(0,i.fU)(k.created_at,g)})]}),"cancelled"===k.status?(0,c.jsx)(d.$T,{$tone:"bad",children:b.orderCancelled}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(d.fI,{$gap:"14px",children:[(0,c.jsx)(h,{"aria-hidden":!0,children:Q}),(0,c.jsx)(d.H1,{role:"status","aria-live":"polite",children:I})]}),(0,c.jsx)(p,{children:z.map(((e,n)=>(0,c.jsx)(x,{$on:n<=w,children:e},e)))}),!u.includes(k.status)&&(0,c.jsx)(d.QX,{$small:!0,children:b.updatesLive})]})]}),(0,c.jsxs)(d.Zp,{children:[(0,c.jsx)(d.H2,{children:b.items}),(0,c.jsx)(j,{children:k.items.map(((e,n)=>(0,c.jsxs)("li",{children:[(0,c.jsx)("span",{children:e.name}),(0,c.jsxs)("span",{children:["\xd7",e.quantity]})]},n)))}),k.delivery_zone&&(0,c.jsxs)(d.fI,{$between:!0,children:[(0,c.jsxs)(d.QX,{children:[b.delivery," \xb7 ",k.delivery_zone]}),(0,c.jsx)("span",{children:(0,i.up)(k.delivery_fee,k.currency)})]}),(0,c.jsxs)(d.fI,{$between:!0,children:[(0,c.jsx)("strong",{children:b.total}),(0,c.jsx)("strong",{children:(0,i.up)(k.total,k.currency)})]}),k.branch&&(0,c.jsxs)(d.QX,{$small:!0,children:[b.branch,": ",k.branch]})]})]})})}}}]);
//# sourceMappingURL=7402.5875b698.chunk.js.map
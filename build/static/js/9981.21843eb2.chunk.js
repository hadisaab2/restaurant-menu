"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9981],{69981:(e,r,s)=>{s.r(r),s.d(r,{default:()=>re});var n=s(82483),i=s(41190),t=s(82519),a=s(23934),l=s(918),o=s(73817),d=s(8426),c=s(57783),p=s(84543),x=s(25844),h=s(33180),m=s(45745),u=s(85973),f=s(56723);const j=[["sales","Sales",m.ARf],["products","Products",m.est],["customers","Customers",m.cfS],["operations","Operations",m.Ohp],["traffic","Menu traffic",m.VeH],["loyalty","Loyalty",m.YyZ]],b={Delivery:"Delivery",TakeAway:"Takeaway",DineIn:"Dine-in",unknown:"Unknown"},g=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],y=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],v=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],w=e=>{if(!e)return"";const[r,s,n]=e.split("-").map(Number);return n?`${n} ${v[s-1]}`:`${v[s-1]} ${r}`},k=e=>`${String(e).padStart(2,"0")}:00`,$=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e3?+(e/1e3).toFixed(1)+"k":`${e}`,_=e=>Math.round((new Date(e.to)-new Date(e.from))/864e5)+1,z=e=>{const r=u.fG.find((r=>r[0]===e.preset));return r?r[1]:`${e.from} \u2192 ${e.to}`},I=(e,r,s)=>{const n=Object.keys(e||{});if(n.length>1)return{value:(0,u.Hc)(e,r)};const i=n[0]||s;return{num:e&&e[i]?e[i][r]:0,format:e=>(0,u.TG)("lb"===i?Math.round(e):Math.round(100*e)/100,i)}},C=i.Ay.div`
  display: grid;
  grid-template-columns: 38px repeat(24, minmax(16px, 1fr));
  gap: 3px;
  font-size: 11px;
  min-width: 560px;
  & > i {
    aspect-ratio: 1;
    border-radius: 5px;
    transition: transform .15s ease, box-shadow .15s ease;
    &:hover { transform: scale(1.25); box-shadow: 0 4px 10px -4px rgba(30, 27, 75, .5); position: relative; z-index: 1; }
  }
`,S=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--muted);
  span { width: 72px; height: 8px; border-radius: 999px; background: linear-gradient(90deg, #eef0ff, #5b5bf0 60%, #1e1b4b); }
`,A=(e,r)=>{if(!e)return"#f1f2f7";const s=e/r;return s>.85?"#1e1b4b":`rgba(91, 91, 240, ${.18+.75*s})`};function T(e){let{grid:r}=e;const s=Math.max(1,...r.flat());return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(u.OY,{children:(0,f.jsxs)(C,{role:"img","aria-label":"Orders by weekday and hour",children:[(0,f.jsx)("span",{}),Array.from({length:24},((e,r)=>(0,f.jsx)(u.QX,{$small:!0,style:{textAlign:"center"},children:r%3===0?r:""},r))),r.map(((e,r)=>(0,f.jsxs)(n.Fragment,{children:[(0,f.jsx)(u.QX,{$small:!0,style:{alignSelf:"center",fontWeight:600},children:g[r]}),e.map(((e,n)=>(0,f.jsx)("i",{title:`${y[r]} ${k(n)} \xb7 ${e} orders`,style:{background:A(e,s)}},n)))]},r)))]})}),(0,f.jsxs)(S,{children:["Fewer ",(0,f.jsx)("span",{})," More"]})]})}const O=i.Ay.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
  li { display: grid; gap: 6px; min-width: 0; }
  li > div { display: flex; justify-content: space-between; gap: 10px; font-size: 14px; min-width: 0; }
  li > div > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: flex; align-items: center; gap: 8px; min-width: 0; }
  li > div > b { font-variant-numeric: tabular-nums; font-weight: 700; white-space: nowrap; }
`;function q(e){let{rows:r,label:s,value:n,fmt:i=(e=>e.toLocaleString()),color:t,lead:a}=e;const l=Math.max(1,...r.map(n));return r.length?(0,f.jsx)(O,{children:r.map(((e,r)=>(0,f.jsxs)("li",{children:[(0,f.jsxs)("div",{children:[(0,f.jsxs)("span",{title:String(s(e)),children:[a&&a(e,r),s(e)]}),(0,f.jsx)("b",{children:i(n(e),e)})]}),(0,f.jsx)(u.kI,{value:n(e),max:l,color:t})]},r)))}):(0,f.jsx)(u.QX,{children:"No data in this period."})}const M=(e,r)=>e.revenue&&e.revenue[r]||0;function F(e){let{d:r}=e;const s=r.default_currency,n=r.previous_series||[],i=r.series.map(((e,r)=>({key:e.key,orders:e.orders,revenue:M(e,s),previous:n[r]?M(n[r],s):null,prevKey:n[r]&&n[r].key}))),m=e=>{let{active:n,payload:i}=e;if(!n||!i||!i.length)return null;const t=i[0].payload;return(0,f.jsxs)(u.yU,{children:[(0,f.jsx)("b",{children:"week"===r.group_by?`Week of ${w(t.key)}`:w(t.key)}),(0,f.jsxs)("span",{children:[(0,f.jsx)("i",{style:{background:"#5b5bf0"}}),"Revenue ",(0,u.TG)(t.revenue,s)]}),(0,f.jsxs)("span",{children:[(0,f.jsx)("i",{style:{background:"#99f6e4"}}),t.orders," orders"]}),null!=t.previous&&(0,f.jsxs)("span",{children:[(0,f.jsx)("i",{style:{background:"#94a3b8"}}),"Before: ",(0,u.TG)(t.previous,s),t.prevKey?` (${w(t.prevKey)})`:""]})]})};return(0,f.jsx)("div",{style:{width:"100%",height:300},children:(0,f.jsx)(t.u,{children:(0,f.jsxs)(a.X,{data:i,margin:{top:10,right:4,bottom:0,left:0},children:[(0,f.jsx)("defs",{children:(0,f.jsxs)("linearGradient",{id:"revFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,f.jsx)("stop",{offset:"0%",stopColor:"#5b5bf0",stopOpacity:.32}),(0,f.jsx)("stop",{offset:"100%",stopColor:"#5b5bf0",stopOpacity:0})]})}),(0,f.jsx)(l.d,{stroke:"#eef0f5",vertical:!1}),(0,f.jsx)(o.W,{dataKey:"key",tick:{fontSize:11,fill:"#64748b"},tickLine:!1,axisLine:!1,tickFormatter:w,minTickGap:18}),(0,f.jsx)(d.h,{yAxisId:"r",tick:{fontSize:11,fill:"#64748b"},tickLine:!1,axisLine:!1,width:48,tickFormatter:$}),(0,f.jsx)(d.h,{yAxisId:"o",orientation:"right",allowDecimals:!1,tick:{fontSize:11,fill:"#94a3b8"},tickLine:!1,axisLine:!1,width:28}),(0,f.jsx)(c.m,{content:(0,f.jsx)(m,{}),cursor:{fill:"rgba(91,91,240,.06)"}}),(0,f.jsx)(p.yP,{yAxisId:"o",dataKey:"orders",fill:"#ccfbf1",radius:[6,6,0,0],maxBarSize:22,animationDuration:700}),(0,f.jsx)(x.N1,{yAxisId:"r",dataKey:"previous",stroke:"#94a3b8",strokeDasharray:"4 4",strokeWidth:1.5,dot:!1,animationDuration:700}),(0,f.jsx)(h.Gk,{yAxisId:"r",type:"monotone",dataKey:"revenue",stroke:"#5b5bf0",strokeWidth:2.5,fill:"url(#revFill)",dot:!1,activeDot:{r:5,strokeWidth:2,stroke:"#fff"},animationDuration:900})]})})})}const N=i.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12.5px;
  color: var(--muted);
  span { display: inline-flex; align-items: center; gap: 6px; }
  i { width: 14px; height: 3px; border-radius: 2px; display: inline-block; }
`;function D(e){let{d:r,range:s}=e;const n=r.default_currency,i=r.summary,t=r.series,a=t.reduce(((e,r)=>M(r,n)>M(e,n)?r:e),t[0]||{});let l={n:0};r.heatmap.forEach(((e,r)=>e.forEach(((e,s)=>{e>l.n&&(l={n:e,wd:r,h:s})}))));const o=r.top_items&&r.top_items[0],d=r.by_type[0],c=t.map((e=>e.orders?M(e,n)/e.orders:0));return(0,f.jsxs)(u.Cm,{children:[(0,f.jsxs)(u.lq,{children:[(0,f.jsxs)(u.fI,{$between:!0,$wrap:!0,style:{alignItems:"flex-end"},children:[(0,f.jsxs)("div",{children:[(0,f.jsxs)(u.Dr,{children:["Revenue \xb7 ",z(s)]}),(0,f.jsx)(u.Eg,{children:(0,f.jsx)(u.T9,{value:i.byCurrency[n]?i.byCurrency[n].revenue:0,format:e=>(0,u.TG)("lb"===n?Math.round(e):Math.round(100*e)/100,n)})}),(0,f.jsxs)(u.fI,{$wrap:!0,$gap:"8px",style:{marginTop:8},children:[(0,f.jsx)(u.bW,{delta:r.changes[`revenue_${n}`],onDark:!0}),(0,f.jsxs)("span",{style:{fontSize:13,color:"rgba(226,232,240,.78)"},children:["vs the ",_(s)," days before \xb7 ",i.orders.toLocaleString()," orders"]})]})]}),r.top_items&&r.top_items.length>0&&(0,f.jsx)(u.fI,{$gap:"0","aria-label":"Best sellers",children:r.top_items.map(((e,r)=>(0,f.jsx)("span",{title:`${e.name} \xb7 ${e.quantity} sold`,style:{marginInlineStart:r?-12:0,borderRadius:14,boxShadow:"0 0 0 3px #151a3a"},children:(0,f.jsx)(u.zi,{src:e.image,name:e.name,size:56})},e.name)))})]}),(0,f.jsxs)(u.p,{children:[o&&(0,f.jsx)(u.bq,{image:o.image,label:"Star of the period",title:o.name,sub:`${o.quantity} sold`}),a&&a.key&&M(a,n)>0&&(0,f.jsx)(u.bq,{icon:m.wIk,label:"day"===r.group_by?"Best day":`Best ${r.group_by}`,title:w(a.key),sub:`${(0,u.TG)(M(a,n),n)} \xb7 ${a.orders} orders`}),l.n>0&&(0,f.jsx)(u.bq,{icon:m.FrA,label:"Busiest time",title:`${y[l.wd]}s, ${k(l.h)}`,sub:`${l.n} orders in that hour`}),d&&i.orders>0&&(0,f.jsx)(u.bq,{icon:m.BLY,label:"Most orders by",title:b[d.key]||d.key,sub:`${Math.round(d.orders/i.orders*100)}% of orders`})]})]}),(0,f.jsxs)(u.F_,{children:[(0,f.jsx)(u.hm,{icon:m.y52,label:"Orders",num:i.orders,delta:r.changes.orders,hint:"vs before",spark:t.map((e=>e.orders)),color:"#5b5bf0"}),(0,f.jsx)(u.hm,{icon:m.z8N,label:"Average order",...I(i.byCurrency,"aov",n),delta:r.changes[`aov_${n}`],hint:"vs before",spark:c,color:"#14b8a6"}),(0,f.jsx)(u.hm,{icon:m.q_G,label:"Cancelled",num:i.cancelled,hint:`${(0,u.Oe)(i.cancelled_rate)} of all orders`,spark:t.map((e=>e.cancelled)),color:"#f43f5e"})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:`Revenue by ${r.group_by}`,note:Object.keys(i.byCurrency).length>1?`Chart in ${"lb"===n?"L.L.":"$"}; also ${Object.keys(i.byCurrency).filter((e=>e!==n)).map((e=>(0,u.Hc)({[e]:i.byCurrency[e]},"revenue"))).join(", ")}`:null,children:(0,f.jsxs)(N,{children:[(0,f.jsxs)("span",{children:[(0,f.jsx)("i",{style:{background:"#5b5bf0"}}),"Revenue"]}),(0,f.jsxs)("span",{children:[(0,f.jsx)("i",{style:{background:"#99f6e4",height:8}}),"Orders"]}),(0,f.jsxs)("span",{children:[(0,f.jsx)("i",{style:{background:"repeating-linear-gradient(90deg,#94a3b8 0 4px,transparent 4px 7px)"}}),"Previous ",_(s)," days"]})]})}),(0,f.jsx)(F,{d:r})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Busiest times",note:"Orders by weekday and hour, Beirut time"}),(0,f.jsx)(T,{grid:r.heatmap})]}),(0,f.jsxs)(u.B1,{children:[(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Order type"}),(0,f.jsx)(u.RJ,{rows:r.by_type.map((e=>({label:b[e.key]||e.key,value:e.orders,sub:(0,u.TG)(M(e,n),n)}))),centerLabel:"orders",size:130})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Payment"}),(0,f.jsx)(u.RJ,{rows:r.by_payment.map((e=>({label:e.key.replace(/_/g," ").replace(/^\w/,(e=>e.toUpperCase())),value:e.orders}))),centerLabel:"orders",size:130})]}),r.by_branch.length>1&&(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Branches"}),(0,f.jsx)(q,{rows:r.by_branch,label:e=>e.key,value:e=>e.orders,fmt:(e,r)=>`${e} \xb7 ${(0,u.TG)(M(r,n),n)}`})]})]})]})}const R=i.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`,Z=(0,i.Ay)(u.Zp)`
  padding: 0;
  gap: 0;
  overflow: hidden;
  &:hover { transform: translateY(-2px); box-shadow: 0 1px 2px rgba(16,24,40,.05), 0 18px 34px -18px rgba(16,24,40,.3); }
  &:hover img { transform: scale(1.05); }
  figure { margin: 0; position: relative; aspect-ratio: 16 / 10; background: linear-gradient(135deg, #eef0ff, #e0f7f4); overflow: hidden; }
  figure > span { width: 100% !important; height: 100% !important; border-radius: 0 !important; font-size: 44px !important; }
  figure img { transition: transform .5s cubic-bezier(.2,.7,.2,1); }
  figure > b { position: absolute; top: 12px; inset-inline-start: 12px; }
  figure > em { position: absolute; bottom: 10px; inset-inline-end: 10px; font-style: normal; background: rgba(15,23,42,.72); color: #fff; border-radius: 999px; padding: 3px 10px; font-size: 12px; font-weight: 700; backdrop-filter: blur(4px); }
  & > div { padding: 14px 16px 16px; display: grid; gap: 8px; }
  h3 { margin: 0; font-size: 17px; font-weight: 750; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (prefers-reduced-motion: reduce) { &:hover, &:hover img { transform: none; } }
`,B=i.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  strong { font-size: 22px; font-weight: 800; }
  span { color: var(--muted); font-size: 13px; }
`,L=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 180px;
  div { min-width: 0; }
  b { display: block; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 260px; }
  small { color: var(--muted); font-size: 12px; }
`,G=i.Ay.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th { text-align: start; font-size: 11.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); font-weight: 700; padding: 10px 10px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  td { padding: 10px; border-bottom: 1px solid #f1f2f6; vertical-align: middle; font-variant-numeric: tabular-nums; }
  tbody tr { transition: background-color .15s ease; }
  tbody tr:hover { background: #f8f8ff; }
  tbody tr:last-child td { border-bottom: 0; }
  .num { text-align: end; white-space: nowrap; }
`,W=i.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 10px;
`,X=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 8px;
  border-radius: 12px;
  background: #f8f9fc;
  border: 1px solid #f0f1f6;
  div { min-width: 0; }
  b { display: block; font-size: 13.5px; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  small { color: var(--muted); font-size: 12px; }
`,P=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: #f8f9fc;
  min-width: 0;
  & > span:first-child { display: flex; flex: none; }
  & > span:first-child > span + span { margin-inline-start: -10px; box-shadow: 0 0 0 2px #f8f9fc; }
  div { min-width: 0; flex: 1; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  b { font-variant-numeric: tabular-nums; white-space: nowrap; font-size: 13px; }
`;function Q(e){let{d:r}=e;const s=r.default_currency,n=r.best_sellers,i=n.slice(0,3),t=Object.fromEntries(n.map((e=>[e.name,e.image]))),a=Math.max(1,...n.map((e=>e.quantity))),l=e=>e.prev_quantity?(e.quantity-e.prev_quantity)/e.prev_quantity:null;return n.length?(0,f.jsxs)(u.Cm,{children:[(0,f.jsxs)(u.F_,{children:[(0,f.jsx)(u.hm,{icon:m.est,label:"Items sold",num:r.total_quantity,color:"#5b5bf0"}),(0,f.jsx)(u.hm,{icon:m.usP,label:"Different items sold",num:n.length,color:"#f59e0b",hint:n.length>=50?"top 50 shown":null}),(0,f.jsx)(u.hm,{icon:m.del,label:"Never ordered",num:r.never_ordered.length,color:"#f43f5e",hint:"items on the menu"})]}),(0,f.jsx)(R,{children:i.map((e=>(0,f.jsxs)(Z,{children:[(0,f.jsxs)("figure",{children:[(0,f.jsx)(u.zi,{src:e.image,name:e.name,size:300}),(0,f.jsx)("b",{children:(0,f.jsx)(u.IW,{rank:e.rank,size:34})}),(0,f.jsxs)("em",{children:[Math.round(100*e.share),"% of items"]})]}),(0,f.jsxs)("div",{children:[(0,f.jsxs)(u.fI,{$between:!0,$gap:"8px",children:[(0,f.jsx)("h3",{title:e.name,children:e.name}),(0,f.jsx)(u.Gp,{rank:e.rank,prev:e.prev_rank})]}),e.category&&(0,f.jsx)(u.QX,{$small:!0,style:{marginTop:-6},children:e.category}),(0,f.jsxs)(B,{children:[(0,f.jsxs)("strong",{children:[(0,f.jsx)(u.T9,{value:e.quantity})," sold"]}),(0,f.jsx)("span",{children:(0,u.Hc)(e.revenue,null,s)})]}),(0,f.jsx)(u.kI,{value:e.quantity,max:a}),(0,f.jsxs)(u.QX,{$small:!0,children:[e.prev_quantity?`${e.prev_quantity} sold the period before`:"Not sold the period before",null!=l(e)&&(0,f.jsxs)(f.Fragment,{children:[" \xb7 ",(0,f.jsx)(u.bW,{delta:l(e)})]})]})]})]},e.name)))}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Best sellers",note:"Rank change compares with the previous period of the same length"}),(0,f.jsx)(u.OY,{children:(0,f.jsxs)(G,{children:[(0,f.jsx)("thead",{children:(0,f.jsxs)("tr",{children:[(0,f.jsx)("th",{children:"#"}),(0,f.jsx)("th",{children:"Item"}),(0,f.jsx)("th",{style:{minWidth:150},children:"Sold"}),(0,f.jsx)("th",{className:"num",children:"In orders"}),(0,f.jsx)("th",{className:"num",children:"Revenue"}),(0,f.jsx)("th",{className:"num",children:"Trend"})]})}),(0,f.jsx)("tbody",{children:n.slice(0,30).map((e=>(0,f.jsxs)("tr",{children:[(0,f.jsx)("td",{children:(0,f.jsx)(u.IW,{rank:e.rank})}),(0,f.jsx)("td",{children:(0,f.jsxs)(L,{children:[(0,f.jsx)(u.zi,{src:e.image,name:e.name,size:42}),(0,f.jsxs)("div",{children:[(0,f.jsx)("b",{title:e.name,children:e.name}),e.category&&(0,f.jsx)("small",{children:e.category})]})]})}),(0,f.jsx)("td",{children:(0,f.jsxs)("div",{style:{display:"grid",gap:5},children:[(0,f.jsxs)("b",{children:[e.quantity," ",(0,f.jsxs)(u.QX,{as:"span",$small:!0,children:["\xb7 ",(0,u.Oe)(e.share)]})]}),(0,f.jsx)(u.kI,{value:e.quantity,max:a,h:5})]})}),(0,f.jsx)("td",{className:"num",children:e.orders}),(0,f.jsx)("td",{className:"num",children:(0,f.jsx)("b",{children:(0,u.Hc)(e.revenue,null,s)})}),(0,f.jsx)("td",{className:"num",children:(0,f.jsx)(u.Gp,{rank:e.rank,prev:e.prev_rank})})]},e.name)))})]})})]}),(0,f.jsxs)(u.B1,{children:[(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Categories",note:"Share of items sold"}),(0,f.jsx)(u.RJ,{rows:r.by_category.map((e=>({label:e.category,value:e.quantity,sub:`\xd7${e.quantity}`}))),centerLabel:"items"})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Most chosen options"}),(0,f.jsx)(q,{rows:r.options.slice(0,8),label:e=>e.option,value:e=>e.quantity,fmt:e=>`\xd7${e}`,color:"linear-gradient(90deg,#14b8a6,#0ea5e9)"})]})]}),(0,f.jsxs)(u.B1,{children:[(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Often ordered together",note:"Good ideas for a combo"}),r.together.length?(0,f.jsx)("div",{style:{display:"grid",gap:8},children:r.together.slice(0,6).map((e=>{const[r,s]=e.pair.split(" + ");return(0,f.jsxs)(P,{children:[(0,f.jsxs)("span",{children:[(0,f.jsx)(u.zi,{src:t[r],name:r,size:34,round:!0}),(0,f.jsx)(u.zi,{src:t[s],name:s,size:34,round:!0})]}),(0,f.jsxs)("div",{title:e.pair,children:[r," ",(0,f.jsx)(u.QX,{as:"span",children:"+"})," ",s]}),(0,f.jsxs)("b",{children:[e.orders," orders"]})]},e.pair)}))}):(0,f.jsx)(u.QX,{children:"Not enough orders yet."})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:`Never ordered (${r.never_ordered.length})`,note:"A better photo, description or a promotion can wake these up"}),(0,f.jsx)(W,{children:r.never_ordered.slice(0,12).map((e=>(0,f.jsxs)(X,{children:[(0,f.jsx)(u.zi,{src:e.image,name:e.name,size:40}),(0,f.jsxs)("div",{children:[(0,f.jsx)("b",{title:e.name,children:e.name}),e.category&&(0,f.jsx)("small",{children:e.category})]})]},e.id)))}),r.never_ordered.length>12&&(0,f.jsxs)(u.QX,{$small:!0,children:["+ ",r.never_ordered.length-12," more in the Excel export."]})]})]})]}):(0,f.jsx)(u.$T,{children:"No items sold in this period."})}const E=i.Ay.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  li { display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 4px; border-bottom: 1px solid #f1f2f6; }
  li:last-child { border-bottom: 0; }
  li > div { min-width: 0; display: grid; gap: 5px; }
  li > div > b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li > div > small { color: var(--muted); font-size: 12px; }
  li > span:last-child { text-align: end; font-variant-numeric: tabular-nums; display: grid; }
  li > span:last-child b { font-size: 14.5px; }
  li > span:last-child small { color: var(--muted); font-size: 12px; }
`;function J(e){let{d:r}=e;const s=e=>Object.values(e.spent||{})[0]||0,n=Math.max(1,...r.top.map(s));return(0,f.jsxs)(u.Cm,{children:[(0,f.jsxs)(u.F_,{$min:180,children:[(0,f.jsx)(u.hm,{icon:m.cfS,label:"Customers",num:r.customers,hint:"who ordered",color:"#5b5bf0"}),(0,f.jsx)(u.hm,{icon:m.vq3,label:"New",num:r.new,hint:"first order ever",color:"#14b8a6"}),(0,f.jsx)(u.hm,{icon:m.jEl,label:"Returning",num:r.returning,color:"#8b5cf6"}),(0,f.jsx)(u.hm,{icon:m.icx,label:"Repeat rate",value:(0,u.Oe)(r.repeat_rate),hint:"2+ orders in the period",color:"#ec4899"}),(0,f.jsx)(u.hm,{icon:m.JOY,label:"Lapsed 60+ days",num:r.lapsed_60,hint:"worth a win-back offer",color:"#f59e0b"})]}),(0,f.jsxs)(u.B1,{$cols:"minmax(0, 1fr) minmax(0, 1.6fr)",children:[(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"New vs returning"}),(0,f.jsx)(u.RJ,{rows:[{label:"New",value:r.new,color:"#14b8a6"},{label:"Returning",value:r.returning,color:"#5b5bf0"}],centerLabel:"customers"})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Top customers",note:"By orders in this period"}),r.top.length?(0,f.jsx)(E,{children:r.top.slice(0,10).map(((e,r)=>(0,f.jsxs)("li",{children:[(0,f.jsx)(u.IW,{rank:r+1,size:24}),(0,f.jsx)(u.eu,{name:e.name||e.phone}),(0,f.jsxs)("div",{children:[(0,f.jsx)("b",{children:e.name||"Guest"}),(0,f.jsx)("small",{dir:"ltr",style:{textAlign:"start"},children:e.phone}),(0,f.jsx)(u.kI,{value:s(e),max:n,h:4})]}),(0,f.jsxs)("span",{children:[(0,f.jsx)("b",{children:(0,u.Hc)(e.spent)}),(0,f.jsxs)("small",{children:[e.orders," order",1===e.orders?"":"s"]})]})]},e.phone)))}):(0,f.jsx)(u.QX,{children:"No customers with a phone number in this period."})]})]})]})}function H(e){let{d:r}=e;const s=Object.entries(r.cancelled_from||{});return(0,f.jsxs)(u.Cm,{children:[(0,f.jsxs)(u.F_,{children:[(0,f.jsx)(u.hm,{icon:m.Ohp,label:"Average time to ready",value:null==r.avg_prep_minutes?"\u2014":`${r.avg_prep_minutes} min`,hint:`${r.measured_orders} orders measured`,color:"#5b5bf0"}),(0,f.jsx)(u.hm,{icon:m.TPq,label:"Average time to done",value:null==r.avg_complete_minutes?"\u2014":`${r.avg_complete_minutes} min`,color:"#14b8a6"}),(0,f.jsx)(u.hm,{icon:m.q_G,label:"Cancelled",num:r.cancelled,hint:`${(0,u.Oe)(r.cancelled_rate)} of orders`,color:"#f43f5e"}),(0,f.jsx)(u.hm,{icon:m.FrA,label:"Open right now",num:r.open_now,color:"#f59e0b"})]}),null==r.avg_prep_minutes&&(0,f.jsx)(u.$T,{children:"Times appear once staff move orders through Preparing \u2192 Ready \u2192 Completed (Orders page or the counter screen)."}),(0,f.jsxs)(u.B1,{children:[(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Peak hours",note:"The five busiest hours of the week"}),(0,f.jsx)(q,{rows:r.peak_hours,label:e=>`${y[e.weekday]} ${k(e.hour)}`,value:e=>e.orders,fmt:e=>`${e} orders`,lead:(e,r)=>(0,f.jsx)(u.IW,{rank:r+1,size:22})})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"When orders get cancelled"}),s.length?(0,f.jsx)(q,{rows:s.map((e=>{let[r,s]=e;return{k:r,v:s}})),label:e=>`From ${e.k}`,value:e=>e.v,color:"linear-gradient(90deg,#fb7185,#f43f5e)"}):(0,f.jsx)(u.QX,{children:"No cancellations recorded with a step."})]})]})]})}const K=i.Ay.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 6px;
  li { display: grid; grid-template-columns: minmax(110px, 170px) minmax(0, 1fr) 86px; gap: 12px; align-items: center; font-size: 14px; }
  li > span:first-child { font-weight: 600; }
  li > div { display: flex; justify-content: center; }
  li > div > i {
    display: block;
    height: 34px;
    border-radius: 10px;
    min-width: 6px;
    animation: funnelIn .7s cubic-bezier(.2,.7,.2,1) both;
  }
  li > b { text-align: end; font-variant-numeric: tabular-nums; }
  li > b small { display: block; color: var(--muted); font-weight: 600; font-size: 11.5px; }
  @keyframes funnelIn { from { transform: scaleX(0); opacity: 0; } to { transform: scaleX(1); opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { li > div > i { animation: none; } }
  @media (max-width: 520px) { li { grid-template-columns: 1fr 70px; } li > div { grid-column: 1 / -1; order: 3; justify-content: flex-start; } }
`,Y=["#c7d2fe","#a5b4fc","#818cf8","#6366f1","#14b8a6"];function U(e){let{d:r}=e;const s=Math.max(1,...r.funnel.map((e=>e.count)));return(0,f.jsxs)(u.Cm,{children:[(0,f.jsxs)(u.F_,{children:[(0,f.jsx)(u.hm,{icon:m.Vap,label:"Menu visits",num:r.visits,color:"#5b5bf0"}),(0,f.jsx)(u.hm,{icon:m.cfS,label:"Unique visitors",num:r.unique_visitors,color:"#8b5cf6"}),(0,f.jsx)(u.hm,{icon:m.fTJ,label:"Conversion",value:(0,u.Oe)(r.conversion),hint:"orders \xf7 visits",color:"#14b8a6"}),(0,f.jsx)(u.hm,{icon:m.QeK,label:"Left right away",value:(0,u.Oe)(r.bounce_rate),hint:"bounce rate",color:"#f59e0b"})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"From visit to order",note:'"Viewed an item" can exceed visits: one visit often opens several items'}),(0,f.jsx)(K,{children:r.funnel.map(((e,n)=>{const i=n?r.funnel[n-1].count:null;return(0,f.jsxs)("li",{children:[(0,f.jsx)("span",{children:e.step}),(0,f.jsx)("div",{children:(0,f.jsx)("i",{style:{width:`${Math.max(2,e.count/s*100)}%`,background:Y[n%Y.length],animationDelay:80*n+"ms"}})}),(0,f.jsxs)("b",{children:[e.count.toLocaleString(),i?(0,f.jsxs)("small",{children:[(0,u.Oe)(e.count/i)," of previous"]}):null]})]},e.step)}))})]}),(0,f.jsxs)(u.B1,{children:[(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Where visitors come from"}),(0,f.jsx)(u.RJ,{rows:r.sources.map((e=>({label:e.source,value:e.visits}))),centerLabel:"visits",size:130})]}),(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"Devices"}),(0,f.jsx)(u.RJ,{rows:r.devices.map((e=>({label:e.device.replace(/^\w/,(e=>e.toUpperCase())),value:e.visits}))),centerLabel:"visits",size:130})]}),r.searches.length>0&&(0,f.jsxs)(u.Zp,{children:[(0,f.jsx)(u.dI,{title:"What people search for"}),(0,f.jsx)(q,{rows:r.searches.slice(0,8),label:e=>`\u201c${e.term}\u201d`,value:e=>e.count,color:"linear-gradient(90deg,#8b5cf6,#ec4899)"})]})]})]})}function V(e){let{d:r}=e;return r.enabled?(0,f.jsx)(u.Cm,{children:(0,f.jsxs)(u.F_,{children:[(0,f.jsx)(u.hm,{icon:m.cfS,label:"Members",num:r.members,hint:`${r.new_members} new in this period`,color:"#5b5bf0"}),(0,f.jsx)(u.hm,{icon:m.usP,label:"Stamps given",num:r.stamps,color:"#f59e0b"}),(0,f.jsx)(u.hm,{icon:m.YyZ,label:"Rewards unlocked",num:r.rewards_unlocked,hint:`${r.rewards_used} used`,color:"#ec4899"}),(0,f.jsx)(u.hm,{icon:m.kGk,label:"Campaigns sent",num:r.campaigns,hint:`${r.marketing_sent} messages`,color:"#14b8a6"}),(0,f.jsx)(u.hm,{icon:m.jH2,label:"Receipts & alerts",num:r.utility_sent,color:"#0ea5e9"}),(0,f.jsx)(u.hm,{icon:m._cq,label:"Said stop to offers",num:r.opt_outs,color:"#94a3b8"})]})}):(0,f.jsx)(u.$T,{children:"The loyalty card isn't running for this restaurant yet. Ask Menugic to switch it on."})}const ee=(0,i.Ay)(u.Zp)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
`;function re(){const[e,r]=(0,n.useState)("sales"),[s,i]=(0,n.useState)((0,u.be)("30d")),[t,a]=(0,n.useState)(""),[l,o]=(0,n.useState)({}),[d,c]=(0,n.useState)(null),[p,x]=(0,n.useState)(null),h=(0,n.useMemo)((()=>({from:s.from,to:s.to,type:t||void 0})),[s,t]),b=`${e}|${h.from}|${h.to}|${h.type||""}`,g=(0,n.useCallback)((async()=>{c(null);try{const r=await(0,u.Cw)(`/analytics/reports/${e}`,h);o((e=>({...e,[b]:r})))}catch(r){c(r.message)}}),[e,h,b]);(0,n.useEffect)((()=>{l[b]||g()}),[b,g,l]);const y=async e=>{x(e);try{await(0,u.kN)("/analytics/reports/"+("pdf"===e?"pdf":"export"),h,"report."+("pdf"===e?"pdf":"xlsx"))}catch(r){c("Couldn't prepare the file. Try again.")}finally{x(null)}},v=l[b];return(0,f.jsxs)(u.wn,{children:[(0,f.jsxs)(u.fI,{$between:!0,$wrap:!0,style:{alignItems:"flex-end"},children:[(0,f.jsxs)("div",{children:[(0,f.jsxs)(u.H1,{style:{fontSize:26,display:"flex",alignItems:"center",gap:10},children:[(0,f.jsx)(m.vQY,{style:{color:"var(--accent)"},"aria-hidden":"true"}),"Reports"]}),(0,f.jsxs)(u.QX,{children:[z(s)," \xb7 ",s.from," \u2192 ",s.to," \xb7 Beirut time \xb7 cancelled orders excluded from revenue"]})]}),(0,f.jsxs)(u.fI,{$gap:"8px",children:[(0,f.jsxs)(u.$n,{$variant:"ghost",disabled:Boolean(p),onClick:()=>y("xlsx"),children:[(0,f.jsx)(m.a4x,{"aria-hidden":"true"}),"xlsx"===p?"Preparing\u2026":"Excel"]}),(0,f.jsxs)(u.$n,{disabled:Boolean(p),onClick:()=>y("pdf"),children:[(0,f.jsx)(m.jH2,{"aria-hidden":"true"}),"pdf"===p?"Preparing\u2026":"PDF report"]})]})]}),(0,f.jsxs)(ee,{$tight:!0,children:[(0,f.jsx)(u.tU,{role:"tablist","aria-label":"Report",children:j.map((s=>{let[n,i,t]=s;return(0,f.jsxs)(u.Ez,{role:"tab","aria-selected":e===n,$active:e===n,onClick:()=>r(n),children:[(0,f.jsx)(t,{"aria-hidden":"true"}),i]},n)}))}),(0,f.jsxs)(u.fI,{$wrap:!0,$gap:"8px",children:[(0,f.jsx)(u.ad,{value:s,onChange:i}),(0,f.jsxs)(u.l6,{value:t,onChange:e=>a(e.target.value),style:{width:"auto",minHeight:40,fontSize:14},"aria-label":"Order type",children:[(0,f.jsx)("option",{value:"",children:"All order types"}),(0,f.jsx)("option",{value:"Delivery",children:"Delivery"}),(0,f.jsx)("option",{value:"TakeAway",children:"Takeaway"}),(0,f.jsx)("option",{value:"DineIn",children:"Dine-in"})]})]})]}),d&&(0,f.jsx)(u.$T,{$tone:"bad",children:d}),!v&&!d&&(0,f.jsx)(u.y$,{}),v&&"sales"===e&&(0,f.jsx)(D,{d:v,range:s},b),v&&"products"===e&&(0,f.jsx)(Q,{d:v},b),v&&"customers"===e&&(0,f.jsx)(J,{d:v},b),v&&"operations"===e&&(0,f.jsx)(H,{d:v},b),v&&"traffic"===e&&(0,f.jsx)(U,{d:v},b),v&&"loyalty"===e&&(0,f.jsx)(V,{d:v},b)]})}},23934:(e,r,s)=>{s.d(r,{X:()=>l});var n=s(82483),i=s(7395),t=s(61194),a=["axis"],l=(0,n.forwardRef)(((e,r)=>n.createElement(t.P,{chartName:"ComposedChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:a,tooltipPayloadSearcher:i.uN,categoricalChartProps:e,ref:r})))}}]);
//# sourceMappingURL=9981.21843eb2.chunk.js.map
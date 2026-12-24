"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9981],{69981:(e,s,r)=>{r.r(s),r.d(s,{default:()=>re});var t=r(82483),n=r(41190),i=r(82519),a=r(23934),l=r(918),o=r(73817),d=r(8426),c=r(57783),p=r(84543),x=r(25844),h=r(33180),u=r(45745),m=r(85973),f=r(36127),j=r(56723);const b=[["sales",f.su,u.ARf],["products","Products",u.est],["customers","Customers",u.cfS],["operations","Operations",u.Ohp],["traffic","Menu traffic",u.VeH],["loyalty","Loyalty",u.YyZ]],g={Delivery:"Delivery",TakeAway:"Takeaway",DineIn:"Dine-in",unknown:"Unknown"},y=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],v=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],w=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],k=e=>{if(!e)return"";const[s,r,t]=e.split("-").map(Number);return t?`${t} ${w[r-1]}`:`${w[r-1]} ${s}`},$=e=>`${String(e).padStart(2,"0")}:00`,_=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e3?+(e/1e3).toFixed(1)+"k":`${e}`,z=e=>Math.round((new Date(e.to)-new Date(e.from))/864e5)+1,I=e=>{const s=m.fG.find((s=>s[0]===e.preset));return s?s[1]:`${e.from} \u2192 ${e.to}`},C=(e,s,r)=>{const t=Object.keys(e||{});if(t.length>1)return{value:(0,m.Hc)(e,s)};const n=t[0]||r;return{num:e&&e[n]?e[n][s]:0,format:e=>(0,m.TG)("lb"===n?Math.round(e):Math.round(100*e)/100,n)}},S=n.Ay.div`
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
`,T=n.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--muted);
  span { width: 72px; height: 8px; border-radius: 999px; background: linear-gradient(90deg, #eef0ff, #5b5bf0 60%, #1e1b4b); }
`,A=(e,s)=>{if(!e)return"#f1f2f7";const r=e/s;return r>.85?"#1e1b4b":`rgba(91, 91, 240, ${.18+.75*r})`};function O(e){let{grid:s}=e;const r=Math.max(1,...s.flat());return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(m.OY,{children:(0,j.jsxs)(S,{role:"img","aria-label":"Orders started by weekday and hour",children:[(0,j.jsx)("span",{}),Array.from({length:24},((e,s)=>(0,j.jsx)(m.QX,{$small:!0,style:{textAlign:"center"},children:s%3===0?s:""},s))),s.map(((e,s)=>(0,j.jsxs)(t.Fragment,{children:[(0,j.jsx)(m.QX,{$small:!0,style:{alignSelf:"center",fontWeight:600},children:y[s]}),e.map(((e,t)=>(0,j.jsx)("i",{title:`${v[s]} ${$(t)} \xb7 ${(0,f.xG)(e)}`,style:{background:A(e,r)}},t)))]},s)))]})}),(0,j.jsxs)(T,{children:["Fewer ",(0,j.jsx)("span",{})," More"]})]})}const q=n.Ay.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
  li { display: grid; gap: 6px; min-width: 0; }
  li > div { display: flex; justify-content: space-between; gap: 10px; font-size: 14px; min-width: 0; }
  li > div > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: flex; align-items: center; gap: 8px; min-width: 0; }
  li > div > b { font-variant-numeric: tabular-nums; font-weight: 700; white-space: nowrap; }
`;function M(e){let{rows:s,label:r,value:t,fmt:n=(e=>e.toLocaleString()),color:i,lead:a}=e;const l=Math.max(1,...s.map(t));return s.length?(0,j.jsx)(q,{children:s.map(((e,s)=>(0,j.jsxs)("li",{children:[(0,j.jsxs)("div",{children:[(0,j.jsxs)("span",{title:String(r(e)),children:[a&&a(e,s),r(e)]}),(0,j.jsx)("b",{children:n(t(e),e)})]}),(0,j.jsx)(m.kI,{value:t(e),max:l,color:i})]},s)))}):(0,j.jsx)(m.QX,{children:"No data in this period."})}const G=(e,s)=>e.revenue&&e.revenue[s]||0;function F(e){let{d:s}=e;const r=s.default_currency,t=s.previous_series||[],n=s.series.map(((e,s)=>({key:e.key,orders:e.orders,revenue:G(e,r),previous:t[s]?G(t[s],r):null,prevKey:t[s]&&t[s].key}))),u=e=>{let{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const i=n[0].payload;return(0,j.jsxs)(m.yU,{children:[(0,j.jsx)("b",{children:"week"===s.group_by?`Week of ${k(i.key)}`:k(i.key)}),(0,j.jsxs)("span",{children:[(0,j.jsx)("i",{style:{background:"#5b5bf0"}}),"Value ",(0,m.TG)(i.revenue,r)]}),(0,j.jsxs)("span",{children:[(0,j.jsx)("i",{style:{background:"#99f6e4"}}),(0,f.xG)(i.orders)]}),null!=i.previous&&(0,j.jsxs)("span",{children:[(0,j.jsx)("i",{style:{background:"#94a3b8"}}),"Before: ",(0,m.TG)(i.previous,r),i.prevKey?` (${k(i.prevKey)})`:""]})]})};return(0,j.jsx)("div",{style:{width:"100%",height:300},children:(0,j.jsx)(i.u,{children:(0,j.jsxs)(a.X,{data:n,margin:{top:10,right:4,bottom:0,left:0},children:[(0,j.jsx)("defs",{children:(0,j.jsxs)("linearGradient",{id:"revFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,j.jsx)("stop",{offset:"0%",stopColor:"#5b5bf0",stopOpacity:.32}),(0,j.jsx)("stop",{offset:"100%",stopColor:"#5b5bf0",stopOpacity:0})]})}),(0,j.jsx)(l.d,{stroke:"#eef0f5",vertical:!1}),(0,j.jsx)(o.W,{dataKey:"key",tick:{fontSize:11,fill:"#64748b"},tickLine:!1,axisLine:!1,tickFormatter:k,minTickGap:18}),(0,j.jsx)(d.h,{yAxisId:"r",tick:{fontSize:11,fill:"#64748b"},tickLine:!1,axisLine:!1,width:48,tickFormatter:_}),(0,j.jsx)(d.h,{yAxisId:"o",orientation:"right",allowDecimals:!1,tick:{fontSize:11,fill:"#94a3b8"},tickLine:!1,axisLine:!1,width:28}),(0,j.jsx)(c.m,{content:(0,j.jsx)(u,{}),cursor:{fill:"rgba(91,91,240,.06)"}}),(0,j.jsx)(p.yP,{yAxisId:"o",dataKey:"orders",fill:"#ccfbf1",radius:[6,6,0,0],maxBarSize:22,animationDuration:700}),(0,j.jsx)(x.N1,{yAxisId:"r",dataKey:"previous",stroke:"#94a3b8",strokeDasharray:"4 4",strokeWidth:1.5,dot:!1,animationDuration:700}),(0,j.jsx)(h.Gk,{yAxisId:"r",type:"monotone",dataKey:"revenue",stroke:"#5b5bf0",strokeWidth:2.5,fill:"url(#revFill)",dot:!1,activeDot:{r:5,strokeWidth:2,stroke:"#fff"},animationDuration:900})]})})})}const N=n.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12.5px;
  color: var(--muted);
  span { display: inline-flex; align-items: center; gap: 6px; }
  i { width: 14px; height: 3px; border-radius: 2px; display: inline-block; }
`;function D(e){let{d:s,range:r}=e;const t=s.default_currency,n=s.summary,i=s.series,a=i.reduce(((e,s)=>G(s,t)>G(e,t)?s:e),i[0]||{});let l={n:0};s.heatmap.forEach(((e,s)=>e.forEach(((e,r)=>{e>l.n&&(l={n:e,wd:s,h:r})}))));const o=s.top_items&&s.top_items[0],d=s.by_type[0],c=i.map((e=>e.orders?G(e,t)/e.orders:0));return(0,j.jsxs)(m.Cm,{children:[(0,j.jsxs)(m.lq,{children:[(0,j.jsxs)(m.fI,{$between:!0,$wrap:!0,style:{alignItems:"flex-end"},children:[(0,j.jsxs)("div",{children:[(0,j.jsxs)(m.Dr,{children:[f.Oe," \xb7 ",I(r)]}),(0,j.jsx)(m.Eg,{children:(0,j.jsx)(m.T9,{value:n.byCurrency[t]?n.byCurrency[t].revenue:0,format:e=>(0,m.TG)("lb"===t?Math.round(e):Math.round(100*e)/100,t)})}),(0,j.jsxs)(m.fI,{$wrap:!0,$gap:"8px",style:{marginTop:8},children:[(0,j.jsx)(m.bW,{delta:s.changes[`revenue_${t}`],onDark:!0}),(0,j.jsxs)("span",{style:{fontSize:13,color:"rgba(226,232,240,.78)"},children:["vs the ",z(r)," days before \xb7 ",n.orders.toLocaleString()," orders started"]})]})]}),s.top_items&&s.top_items.length>0&&(0,j.jsx)(m.fI,{$gap:"0","aria-label":"Most ordered items",children:s.top_items.map(((e,s)=>(0,j.jsx)("span",{title:`${e.name} \xb7 ${e.quantity} in orders started`,style:{marginInlineStart:s?-12:0,borderRadius:14,boxShadow:"0 0 0 3px #151a3a"},children:(0,j.jsx)(m.zi,{src:e.image,name:e.name,size:56})},e.name)))})]}),(0,j.jsxs)(m.p,{children:[o&&(0,j.jsx)(m.bq,{image:o.image,label:"Star of the period",title:o.name,sub:`${o.quantity} in orders started`}),a&&a.key&&G(a,t)>0&&(0,j.jsx)(m.bq,{icon:u.wIk,label:"day"===s.group_by?"Best day":`Best ${s.group_by}`,title:k(a.key),sub:`${(0,m.TG)(G(a,t),t)} \xb7 ${(0,f.xG)(a.orders)}`}),l.n>0&&(0,j.jsx)(m.bq,{icon:u.FrA,label:"Busiest time",title:`${v[l.wd]}s, ${$(l.h)}`,sub:`${(0,f.xG)(l.n)} in that hour`}),d&&n.orders>0&&(0,j.jsx)(m.bq,{icon:u.BLY,label:"Most orders started by",title:g[d.key]||d.key,sub:`${Math.round(d.orders/n.orders*100)}% of orders started`})]})]}),(0,j.jsxs)(m.F_,{children:[(0,j.jsx)(m.hm,{icon:u.y52,label:f.su,num:n.orders,delta:s.changes.orders,hint:"vs before",spark:i.map((e=>e.orders)),color:"#5b5bf0"}),(0,j.jsx)(m.hm,{icon:u.z8N,label:f.UI,...C(n.byCurrency,"aov",t),delta:s.changes[`aov_${t}`],hint:"vs before",spark:c,color:"#14b8a6"}),(0,j.jsx)(m.hm,{icon:u.q_G,label:"Cancelled",num:n.cancelled,hint:`${(0,m.Oe)(n.cancelled_rate)} of all orders started`,spark:i.map((e=>e.cancelled)),color:"#f43f5e"})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:`${f.Oe} by ${s.group_by}`,note:Object.keys(n.byCurrency).length>1?`Chart in ${"lb"===t?"L.L.":"$"}; also ${Object.keys(n.byCurrency).filter((e=>e!==t)).map((e=>(0,m.Hc)({[e]:n.byCurrency[e]},"revenue"))).join(", ")}`:null,children:(0,j.jsxs)(N,{children:[(0,j.jsxs)("span",{children:[(0,j.jsx)("i",{style:{background:"#5b5bf0"}}),"Value"]}),(0,j.jsxs)("span",{children:[(0,j.jsx)("i",{style:{background:"#99f6e4",height:8}}),f.su]}),(0,j.jsxs)("span",{children:[(0,j.jsx)("i",{style:{background:"repeating-linear-gradient(90deg,#94a3b8 0 4px,transparent 4px 7px)"}}),"Previous ",z(r)," days"]})]})}),(0,j.jsx)(F,{d:s})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Busiest times",note:"Orders started by weekday and hour, Beirut time"}),(0,j.jsx)(O,{grid:s.heatmap})]}),(0,j.jsxs)(m.B1,{children:[(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Orders started by type"}),(0,j.jsx)(m.RJ,{rows:s.by_type.map((e=>({label:g[e.key]||e.key,value:e.orders,sub:(0,m.TG)(G(e,t),t)}))),centerLabel:"started",size:130})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Payment chosen"}),(0,j.jsx)(m.RJ,{rows:s.by_payment.map((e=>({label:e.key.replace(/_/g," ").replace(/^\w/,(e=>e.toUpperCase())),value:e.orders}))),centerLabel:"started",size:130})]}),s.by_branch.length>1&&(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Branches"}),(0,j.jsx)(M,{rows:s.by_branch,label:e=>e.key,value:e=>e.orders,fmt:(e,s)=>`${e} \xb7 ${(0,m.TG)(G(s,t),t)}`})]})]})]})}const Z=n.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`,L=(0,n.Ay)(m.Zp)`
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
`,B=n.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  strong { font-size: 22px; font-weight: 800; }
  span { color: var(--muted); font-size: 13px; }
`,R=n.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 180px;
  div { min-width: 0; }
  b { display: block; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 260px; }
  small { color: var(--muted); font-size: 12px; }
`,W=n.Ay.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th { text-align: start; font-size: 11.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); font-weight: 700; padding: 10px 10px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  td { padding: 10px; border-bottom: 1px solid #f1f2f6; vertical-align: middle; font-variant-numeric: tabular-nums; }
  tbody tr { transition: background-color .15s ease; }
  tbody tr:hover { background: #f8f8ff; }
  tbody tr:last-child td { border-bottom: 0; }
  .num { text-align: end; white-space: nowrap; }
`,X=n.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 10px;
`,Q=n.Ay.div`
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
`,P=n.Ay.div`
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
`;function E(e){let{d:s}=e;const r=s.default_currency,t=s.best_sellers,n=t.slice(0,3),i=Object.fromEntries(t.map((e=>[e.name,e.image]))),a=Math.max(1,...t.map((e=>e.quantity))),l=e=>e.prev_quantity?(e.quantity-e.prev_quantity)/e.prev_quantity:null;return t.length?(0,j.jsxs)(m.Cm,{children:[(0,j.jsxs)(m.F_,{children:[(0,j.jsx)(m.hm,{icon:u.est,label:"Items in orders started",num:s.total_quantity,color:"#5b5bf0"}),(0,j.jsx)(m.hm,{icon:u.usP,label:"Different items",num:t.length,color:"#f59e0b",hint:t.length>=50?"top 50 shown":null}),(0,j.jsx)(m.hm,{icon:u.del,label:"Never ordered",num:s.never_ordered.length,color:"#f43f5e",hint:"items on the menu"})]}),(0,j.jsx)(Z,{children:n.map((e=>(0,j.jsxs)(L,{children:[(0,j.jsxs)("figure",{children:[(0,j.jsx)(m.zi,{src:e.image,name:e.name,size:300}),(0,j.jsx)("b",{children:(0,j.jsx)(m.IW,{rank:e.rank,size:34})}),(0,j.jsxs)("em",{children:[Math.round(100*e.share),"% of items"]})]}),(0,j.jsxs)("div",{children:[(0,j.jsxs)(m.fI,{$between:!0,$gap:"8px",children:[(0,j.jsx)("h3",{title:e.name,children:e.name}),(0,j.jsx)(m.Gp,{rank:e.rank,prev:e.prev_rank})]}),e.category&&(0,j.jsx)(m.QX,{$small:!0,style:{marginTop:-6},children:e.category}),(0,j.jsxs)(B,{children:[(0,j.jsxs)("strong",{children:[(0,j.jsx)(m.T9,{value:e.quantity})," in orders started"]}),(0,j.jsx)("span",{children:(0,m.Hc)(e.revenue,null,r)})]}),(0,j.jsx)(m.kI,{value:e.quantity,max:a}),(0,j.jsxs)(m.QX,{$small:!0,children:[e.prev_quantity?`${e.prev_quantity} the period before`:"None the period before",null!=l(e)&&(0,j.jsxs)(j.Fragment,{children:[" \xb7 ",(0,j.jsx)(m.bW,{delta:l(e)})]})]})]})]},e.name)))}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Most ordered",note:"Rank change compares with the previous period of the same length"}),(0,j.jsx)(m.OY,{children:(0,j.jsxs)(W,{children:[(0,j.jsx)("thead",{children:(0,j.jsxs)("tr",{children:[(0,j.jsx)("th",{children:"#"}),(0,j.jsx)("th",{children:"Item"}),(0,j.jsx)("th",{style:{minWidth:150},children:"Qty"}),(0,j.jsx)("th",{className:"num",children:"In orders started"}),(0,j.jsx)("th",{className:"num",children:"Value"}),(0,j.jsx)("th",{className:"num",children:"Trend"})]})}),(0,j.jsx)("tbody",{children:t.slice(0,30).map((e=>(0,j.jsxs)("tr",{children:[(0,j.jsx)("td",{children:(0,j.jsx)(m.IW,{rank:e.rank})}),(0,j.jsx)("td",{children:(0,j.jsxs)(R,{children:[(0,j.jsx)(m.zi,{src:e.image,name:e.name,size:42}),(0,j.jsxs)("div",{children:[(0,j.jsx)("b",{title:e.name,children:e.name}),e.category&&(0,j.jsx)("small",{children:e.category})]})]})}),(0,j.jsx)("td",{children:(0,j.jsxs)("div",{style:{display:"grid",gap:5},children:[(0,j.jsxs)("b",{children:[e.quantity," ",(0,j.jsxs)(m.QX,{as:"span",$small:!0,children:["\xb7 ",(0,m.Oe)(e.share)]})]}),(0,j.jsx)(m.kI,{value:e.quantity,max:a,h:5})]})}),(0,j.jsx)("td",{className:"num",children:e.orders}),(0,j.jsx)("td",{className:"num",children:(0,j.jsx)("b",{children:(0,m.Hc)(e.revenue,null,r)})}),(0,j.jsx)("td",{className:"num",children:(0,j.jsx)(m.Gp,{rank:e.rank,prev:e.prev_rank})})]},e.name)))})]})})]}),(0,j.jsxs)(m.B1,{children:[(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Categories",note:"Share of items sold"}),(0,j.jsx)(m.RJ,{rows:s.by_category.map((e=>({label:e.category,value:e.quantity,sub:`\xd7${e.quantity}`}))),centerLabel:"items"})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Most chosen options"}),(0,j.jsx)(M,{rows:s.options.slice(0,8),label:e=>e.option,value:e=>e.quantity,fmt:e=>`\xd7${e}`,color:"linear-gradient(90deg,#14b8a6,#0ea5e9)"})]})]}),(0,j.jsxs)(m.B1,{children:[(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Often ordered together",note:"Good ideas for a combo"}),s.together.length?(0,j.jsx)("div",{style:{display:"grid",gap:8},children:s.together.slice(0,6).map((e=>{const[s,r]=e.pair.split(" + ");return(0,j.jsxs)(P,{children:[(0,j.jsxs)("span",{children:[(0,j.jsx)(m.zi,{src:i[s],name:s,size:34,round:!0}),(0,j.jsx)(m.zi,{src:i[r],name:r,size:34,round:!0})]}),(0,j.jsxs)("div",{title:e.pair,children:[s," ",(0,j.jsx)(m.QX,{as:"span",children:"+"})," ",r]}),(0,j.jsx)("b",{children:(0,f.xG)(e.orders)})]},e.pair)}))}):(0,j.jsx)(m.QX,{children:"Not enough orders started yet."})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:`Never ordered (${s.never_ordered.length})`,note:"A better photo, description or a promotion can wake these up"}),(0,j.jsx)(X,{children:s.never_ordered.slice(0,12).map((e=>(0,j.jsxs)(Q,{children:[(0,j.jsx)(m.zi,{src:e.image,name:e.name,size:40}),(0,j.jsxs)("div",{children:[(0,j.jsx)("b",{title:e.name,children:e.name}),e.category&&(0,j.jsx)("small",{children:e.category})]})]},e.id)))}),s.never_ordered.length>12&&(0,j.jsxs)(m.QX,{$small:!0,children:["+ ",s.never_ordered.length-12," more in the Excel export."]})]})]})]}):(0,j.jsx)(m.$T,{children:"No orders started in this period."})}const J=n.Ay.ol`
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
`;function H(e){let{d:s}=e;const r=e=>Object.values(e.spent||{})[0]||0,t=Math.max(1,...s.top.map(r));return(0,j.jsxs)(m.Cm,{children:[(0,j.jsxs)(m.F_,{$min:180,children:[(0,j.jsx)(m.hm,{icon:u.cfS,label:"Customers",num:s.customers,hint:"who started an order",color:"#5b5bf0"}),(0,j.jsx)(m.hm,{icon:u.vq3,label:"New",num:s.new,hint:"first order started ever",color:"#14b8a6"}),(0,j.jsx)(m.hm,{icon:u.jEl,label:"Returning",num:s.returning,color:"#8b5cf6"}),(0,j.jsx)(m.hm,{icon:u.icx,label:"Repeat rate",value:(0,m.Oe)(s.repeat_rate),hint:"2+ orders started in the period",color:"#ec4899"}),(0,j.jsx)(m.hm,{icon:u.JOY,label:"Lapsed 60+ days",num:s.lapsed_60,hint:"worth a win-back offer",color:"#f59e0b"})]}),(0,j.jsxs)(m.B1,{$cols:"minmax(0, 1fr) minmax(0, 1.6fr)",children:[(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"New vs returning"}),(0,j.jsx)(m.RJ,{rows:[{label:"New",value:s.new,color:"#14b8a6"},{label:"Returning",value:s.returning,color:"#5b5bf0"}],centerLabel:"customers"})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Top customers",note:"By orders started in this period"}),s.top.length?(0,j.jsx)(J,{children:s.top.slice(0,10).map(((e,s)=>(0,j.jsxs)("li",{children:[(0,j.jsx)(m.IW,{rank:s+1,size:24}),(0,j.jsx)(m.eu,{name:e.name||e.phone}),(0,j.jsxs)("div",{children:[(0,j.jsx)("b",{children:e.name||"Guest"}),(0,j.jsx)("small",{dir:"ltr",style:{textAlign:"start"},children:e.phone}),(0,j.jsx)(m.kI,{value:r(e),max:t,h:4})]}),(0,j.jsxs)("span",{children:[(0,j.jsx)("b",{children:(0,m.Hc)(e.spent)}),(0,j.jsx)("small",{children:(0,f.xG)(e.orders)})]})]},e.phone)))}):(0,j.jsx)(m.QX,{children:"No customers with a phone number in this period."})]})]})]})}function K(e){let{d:s}=e;const r=Object.entries(s.cancelled_from||{});return(0,j.jsxs)(m.Cm,{children:[(0,j.jsxs)(m.F_,{children:[(0,j.jsx)(m.hm,{icon:u.Ohp,label:"Average time to ready",value:null==s.avg_prep_minutes?"\u2014":`${s.avg_prep_minutes} min`,hint:`${(0,f.xG)(s.measured_orders)} measured`,color:"#5b5bf0"}),(0,j.jsx)(m.hm,{icon:u.TPq,label:"Average time to done",value:null==s.avg_complete_minutes?"\u2014":`${s.avg_complete_minutes} min`,color:"#14b8a6"}),(0,j.jsx)(m.hm,{icon:u.q_G,label:"Cancelled",num:s.cancelled,hint:`${(0,m.Oe)(s.cancelled_rate)} of orders started`,color:"#f43f5e"}),(0,j.jsx)(m.hm,{icon:u.FrA,label:"Open right now",num:s.open_now,color:"#f59e0b"})]}),null==s.avg_prep_minutes&&(0,j.jsx)(m.$T,{children:"Times appear once staff move orders through Preparing \u2192 Ready \u2192 Completed (Orders page or the counter screen)."}),(0,j.jsxs)(m.B1,{children:[(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Peak hours",note:"The five busiest hours of the week"}),(0,j.jsx)(M,{rows:s.peak_hours,label:e=>`${v[e.weekday]} ${$(e.hour)}`,value:e=>e.orders,fmt:e=>(0,f.xG)(e),lead:(e,s)=>(0,j.jsx)(m.IW,{rank:s+1,size:22})})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"When orders get cancelled"}),r.length?(0,j.jsx)(M,{rows:r.map((e=>{let[s,r]=e;return{k:s,v:r}})),label:e=>`From ${e.k}`,value:e=>e.v,color:"linear-gradient(90deg,#fb7185,#f43f5e)"}):(0,j.jsx)(m.QX,{children:"No cancellations recorded with a step."})]})]})]})}const Y=n.Ay.ol`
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
`,U=["#c7d2fe","#a5b4fc","#818cf8","#6366f1","#14b8a6"];function V(e){let{d:s}=e;const r=Math.max(1,...s.funnel.map((e=>e.count)));return(0,j.jsxs)(m.Cm,{children:[(0,j.jsxs)(m.F_,{children:[(0,j.jsx)(m.hm,{icon:u.Vap,label:"Menu visits",num:s.visits,color:"#5b5bf0"}),(0,j.jsx)(m.hm,{icon:u.cfS,label:"Unique visitors",num:s.unique_visitors,color:"#8b5cf6"}),(0,j.jsx)(m.hm,{icon:u.fTJ,label:"Conversion",value:(0,m.Oe)(s.conversion),hint:"orders started \xf7 visits",color:"#14b8a6"}),(0,j.jsx)(m.hm,{icon:u.QeK,label:"Left right away",value:(0,m.Oe)(s.bounce_rate),hint:"bounce rate",color:"#f59e0b"})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"From visit to order started",note:'"Viewed an item" can exceed visits: one visit often opens several items'}),(0,j.jsx)(Y,{children:s.funnel.map(((e,t)=>{const n=t?s.funnel[t-1].count:null;return(0,j.jsxs)("li",{children:[(0,j.jsx)("span",{children:e.step}),(0,j.jsx)("div",{children:(0,j.jsx)("i",{style:{width:`${Math.max(2,e.count/r*100)}%`,background:U[t%U.length],animationDelay:80*t+"ms"}})}),(0,j.jsxs)("b",{children:[e.count.toLocaleString(),n?(0,j.jsxs)("small",{children:[(0,m.Oe)(e.count/n)," of previous"]}):null]})]},e.step)}))})]}),(0,j.jsxs)(m.B1,{children:[(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Where visitors come from"}),(0,j.jsx)(m.RJ,{rows:s.sources.map((e=>({label:e.source,value:e.visits}))),centerLabel:"visits",size:130})]}),(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"Devices"}),(0,j.jsx)(m.RJ,{rows:s.devices.map((e=>({label:e.device.replace(/^\w/,(e=>e.toUpperCase())),value:e.visits}))),centerLabel:"visits",size:130})]}),s.searches.length>0&&(0,j.jsxs)(m.Zp,{children:[(0,j.jsx)(m.dI,{title:"What people search for"}),(0,j.jsx)(M,{rows:s.searches.slice(0,8),label:e=>`\u201c${e.term}\u201d`,value:e=>e.count,color:"linear-gradient(90deg,#8b5cf6,#ec4899)"})]})]})]})}function ee(e){let{d:s}=e;return s.enabled?(0,j.jsx)(m.Cm,{children:(0,j.jsxs)(m.F_,{children:[(0,j.jsx)(m.hm,{icon:u.cfS,label:"Members",num:s.members,hint:`${s.new_members} new in this period`,color:"#5b5bf0"}),(0,j.jsx)(m.hm,{icon:u.usP,label:"Stamps given",num:s.stamps,color:"#f59e0b"}),(0,j.jsx)(m.hm,{icon:u.YyZ,label:"Rewards unlocked",num:s.rewards_unlocked,hint:`${s.rewards_used} used`,color:"#ec4899"}),(0,j.jsx)(m.hm,{icon:u.kGk,label:"Campaigns sent",num:s.campaigns,hint:`${s.marketing_sent} messages`,color:"#14b8a6"}),(0,j.jsx)(m.hm,{icon:u.jH2,label:"Receipts & alerts",num:s.utility_sent,color:"#0ea5e9"}),(0,j.jsx)(m.hm,{icon:u._cq,label:"Said stop to offers",num:s.opt_outs,color:"#94a3b8"})]})}):(0,j.jsx)(m.$T,{children:"The loyalty card isn't running for this restaurant yet. Ask Menugic to switch it on."})}const se=(0,n.Ay)(m.Zp)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
`;function re(){const[e,s]=(0,t.useState)("sales"),[r,n]=(0,t.useState)((0,m.be)("30d")),[i,a]=(0,t.useState)(""),[l,o]=(0,t.useState)({}),[d,c]=(0,t.useState)(null),[p,x]=(0,t.useState)(null),h=(0,t.useMemo)((()=>({from:r.from,to:r.to,type:i||void 0})),[r,i]),g=`${e}|${h.from}|${h.to}|${h.type||""}`,y=(0,t.useCallback)((async()=>{c(null);try{const s=await(0,m.Cw)(`/analytics/reports/${e}`,h);o((e=>({...e,[g]:s})))}catch(s){c(s.message)}}),[e,h,g]);(0,t.useEffect)((()=>{l[g]||y()}),[g,y,l]);const v=async e=>{x(e);try{await(0,m.kN)("/analytics/reports/"+("pdf"===e?"pdf":"export"),h,"report."+("pdf"===e?"pdf":"xlsx"))}catch(s){c("Couldn't prepare the file. Try again.")}finally{x(null)}},w=l[g];return(0,j.jsxs)(m.wn,{children:[(0,j.jsxs)(m.fI,{$between:!0,$wrap:!0,style:{alignItems:"flex-end"},children:[(0,j.jsxs)("div",{children:[(0,j.jsxs)(m.H1,{style:{fontSize:26,display:"flex",alignItems:"center",gap:10},children:[(0,j.jsx)(u.vQY,{style:{color:"var(--accent)"},"aria-hidden":"true"}),"Reports"]}),(0,j.jsxs)(m.QX,{children:[I(r)," \xb7 ",r.from," \u2192 ",r.to," \xb7 Beirut time \xb7 cancelled excluded from value"]}),(0,j.jsxs)(m.QX,{$small:!0,children:[f.su," = ",f.g3]})]}),(0,j.jsxs)(m.fI,{$gap:"8px",children:[(0,j.jsxs)(m.$n,{$variant:"ghost",disabled:Boolean(p),onClick:()=>v("xlsx"),children:[(0,j.jsx)(u.a4x,{"aria-hidden":"true"}),"xlsx"===p?"Preparing\u2026":"Excel"]}),(0,j.jsxs)(m.$n,{disabled:Boolean(p),onClick:()=>v("pdf"),children:[(0,j.jsx)(u.jH2,{"aria-hidden":"true"}),"pdf"===p?"Preparing\u2026":"PDF report"]})]})]}),(0,j.jsxs)(se,{$tight:!0,children:[(0,j.jsx)(m.tU,{role:"tablist","aria-label":"Report",children:b.map((r=>{let[t,n,i]=r;return(0,j.jsxs)(m.Ez,{role:"tab","aria-selected":e===t,$active:e===t,onClick:()=>s(t),children:[(0,j.jsx)(i,{"aria-hidden":"true"}),n]},t)}))}),(0,j.jsxs)(m.fI,{$wrap:!0,$gap:"8px",children:[(0,j.jsx)(m.ad,{value:r,onChange:n}),(0,j.jsxs)(m.l6,{value:i,onChange:e=>a(e.target.value),style:{width:"auto",minHeight:40,fontSize:14},"aria-label":"Order type",children:[(0,j.jsx)("option",{value:"",children:"All order types"}),(0,j.jsx)("option",{value:"Delivery",children:"Delivery"}),(0,j.jsx)("option",{value:"TakeAway",children:"Takeaway"}),(0,j.jsx)("option",{value:"DineIn",children:"Dine-in"})]})]})]}),d&&(0,j.jsx)(m.$T,{$tone:"bad",children:d}),!w&&!d&&(0,j.jsx)(m.y$,{}),w&&"sales"===e&&(0,j.jsx)(D,{d:w,range:r},g),w&&"products"===e&&(0,j.jsx)(E,{d:w},g),w&&"customers"===e&&(0,j.jsx)(H,{d:w},g),w&&"operations"===e&&(0,j.jsx)(K,{d:w},g),w&&"traffic"===e&&(0,j.jsx)(V,{d:w},g),w&&"loyalty"===e&&(0,j.jsx)(ee,{d:w},g)]})}},23934:(e,s,r)=>{r.d(s,{X:()=>l});var t=r(82483),n=r(7395),i=r(61194),a=["axis"],l=(0,t.forwardRef)(((e,s)=>t.createElement(i.P,{chartName:"ComposedChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:a,tooltipPayloadSearcher:n.uN,categoricalChartProps:e,ref:s})))}}]);
//# sourceMappingURL=9981.eba177fb.chunk.js.map
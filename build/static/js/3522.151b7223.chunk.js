"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[3522],{78536:(e,i,n)=>{n.d(i,{w:()=>d});var a=n(32462),r=n(90385),o=n(79192),t=n(81432);n(78037);const d=e=>{let{onSuccess:i,branch_id:n}=e;const{error:d,isLoading:s,status:l,data:c,refetch:g}=(0,o.I)({queryFn:()=>(async e=>{try{if(console.log(e),null!=e&&void 0!=e){const i=(0,r.yd)(e);return await a.A.get(i,{headers:{Authorization:`Bearer ${(0,t.getCookie)("accessToken")}`}})}}catch(d){throw d}})(n),queryKey:[`branch-${n}`],onSuccess:i,retry:!1,cacheTime:0,staleTime:0,refetchOnMount:!0,refetchOnWindowFocus:!0});return{error:d,isLoading:s,status:l,response:c,refetch:g}}},1202:(e,i,n)=>{n.d(i,{c:()=>o});var a=n(32462),r=n(90385);function o(e){if(null==e||""===e)return;if("all-items"===e)return;const i="string"===typeof e?e.trim():String(e);i&&"all-items"!==i&&a.A.put((0,r.O8)(i)).catch((()=>{}))}},88233:(e,i,n)=>{n.d(i,{w:()=>c});var a=n(32462),r=n(81432),o=n(90385),t=n(85757),d=n(1202);const s=new Set;const l=async function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2?arguments[2]:void 0;try{0===i&&function(e){if(!e||"all-items"===e)return;const i=String(e);s.has(i)||(s.add(i),(0,d.c)(e))}(e);const t=(0,o.cI)(e,i,n),l=(0,r.getCookie)("accessToken");return(await a.A.get(t,l?{headers:{Authorization:`Bearer ${l}`}}:void 0)).data}catch(t){throw t}},c=(e,i)=>{const n=null!=e?String(e):null;return(0,t.q)({queryKey:["products",n,i||"all"],queryFn:e=>{let{pageParam:a=0}=e;return l(n,a,i)},getNextPageParam:(e,i)=>{if(!(e.length<10))return i.length},keepPreviousData:!0,retry:!1,refetchOnWindowFocus:!1,staleTime:0,enabled:!!n})}},56621:(e,i,n)=>{n.d(i,{Ay:()=>F,ii:()=>x});var a=n(88094),r=n(16750),o=n(60089),t=n.n(o),d=n(28624),s=n(19366),l=n(54716),c=n(99568),g=n(18282),m=n(4567),p=n(15678);const u=e=>{const i=parseInt(String(e||"#000000").slice(1),16);return(.299*(i>>16&255)+.587*(i>>8&255)+.114*(255&i))/255},h=e=>{let i=/^#[0-9a-f]{6}$/i.test(e||"")?e:"#111827";for(let n=0;n<12&&u(i)>.22;n+=1)i=(0,g.jh)(i,"#000000",.15);return i},x=e=>`https://${e}.${String("https://api.menugic.com").includes("staging")?"staging.":""}menugic.com`,f=e=>{const i=h(e);return[{key:"classic",label:"Classic",dots:"square",corners:"square",corner_dots:"square",color:"#111111",corner_color:null,corner_dot_color:null},{key:"brand",label:"Rounded",dots:"rounded",corners:"extra-rounded",corner_dots:"dot",color:i,corner_color:h((0,g.jh)(i,"#000000",.3)),corner_dot_color:null},{key:"dots",label:"Dots",dots:"dots",corners:"extra-rounded",corner_dots:"dot",color:h((0,g.jh)(i,"#000000",.15)),corner_color:i,corner_dot_color:null},{key:"elegant",label:"Two-tone",dots:"rounded",corners:"extra-rounded",corner_dots:"dot",color:i,corner_color:"#111111",corner_dot_color:i},{key:"gold",label:"Gold",dots:"rounded",corners:"extra-rounded",corner_dots:"dot",color:h("#5c430c"),corner_color:null,corner_dot_color:null},{key:"soft",label:"Soft",dots:"extra-rounded",corners:"dot",corner_dots:"dot",color:h((0,g.jh)(i,"#000000",.25)),corner_color:null,corner_dot_color:null}]},b=(e,i,n,a)=>({width:a,height:a,type:"canvas",data:i,margin:Math.round(.02*a),image:e.logo&&n?n:void 0,qrOptions:{errorCorrectionLevel:"H"},imageOptions:{crossOrigin:"anonymous",margin:Math.round(.012*a),imageSize:.26,hideBackgroundDots:!0},dotsOptions:{type:"classy"===e.dots||"classy-rounded"===e.dots?"rounded":e.dots,color:h(e.color)},cornersSquareOptions:{type:e.corners,color:h(e.corner_color||e.color)},cornersDotOptions:{type:e.corner_dots,color:h(e.corner_dot_color||e.corner_color||e.color)},backgroundOptions:{color:"#ffffff"}}),y=(e,i)=>{const n=400,a=document.createElement("canvas");a.width=n,a.height=n;const r=a.getContext("2d");r.fillStyle=i,v(r,0,0,n,n,80),r.fill();const o=Math.min(288/e.width,288/e.height),t=e.width*o,d=e.height*o;return r.drawImage(e,(n-t)/2,(n-d)/2,t,d),a.toDataURL("image/png")},_=e=>new Promise(((i,n)=>{const a=new Image;a.crossOrigin="anonymous",a.onload=()=>i(a),a.onerror=n,a.src=e})),v=(e,i,n,a,r,o)=>{e.beginPath(),e.moveTo(i+o,n),e.arcTo(i+a,n,i+a,n+r,o),e.arcTo(i+a,n+r,i,n+r,o),e.arcTo(i,n+r,i,n,o),e.arcTo(i,n,i+a,n,o),e.closePath()},j='system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", Tahoma, sans-serif',w=(e,i,n,a,r)=>{let o=a;do{e.font=`${n} ${o}px ${j}`,o-=2}while(o>18&&e.measureText(i).width>r)},A=(e,i)=>{const n=e.frame_color||i;return{a:n,b:e.frame_color2||(0,g.jh)(n,"#000000",.35)}},k=async e=>{let{qrBlob:i,logoImg:n,style:a,brand:r,name:o,textEn:t,textAr:d,sub:s,url:l}=e;const c=URL.createObjectURL(i),m=await _(c);URL.revokeObjectURL(c);const p=document.createElement("canvas"),u=p.getContext("2d");if("none"===a.frame)return p.width=1100,p.height=1100,u.fillStyle="#ffffff",u.fillRect(0,0,p.width,p.height),u.drawImage(m,50,50,1e3,1e3),p;const x=1200,f=1700;p.width=x,p.height=f;const{a:b,b:y}=A(a,r),k="bold"===a.frame,$="card"===a.frame?{x:56,y:56,w:1088,h:1588}:{x:0,y:0,w:x,h:f},S=()=>{const e=u.createLinearGradient(0,0,x,f);return e.addColorStop(0,b),e.addColorStop(1,y),e};"card"===a.frame?(u.fillStyle=S(),u.fillRect(0,0,x,f),u.fillStyle="#ffffff",v(u,$.x,$.y,$.w,$.h,64),u.fill()):k?(u.fillStyle=S(),u.fillRect(0,0,x,f)):(u.fillStyle="#ffffff",u.fillRect(0,0,x,f),u.fillStyle=b,u.fillRect(0,0,x,26),u.fillRect(0,1674,x,26));const C=a.text_color||(k?(0,g.gm)(b):h(b));let z=$.y+70;if(n){const e=460,i=170,a=Math.min(e/n.width,i/n.height),r=n.width*a,o=n.height*a;k&&(u.fillStyle="#ffffff",v(u,(x-r)/2-34,z-18,r+68,i+36,36),u.fill()),u.drawImage(n,(x-r)/2,z+(i-o)/2,r,o),z+=i+(k?56:30)}else u.fillStyle=C,w(u,o,800,64,900),u.textAlign="center",u.fillText(o,600,z+90),z+=150;const M=k?760:800;return k&&(u.fillStyle="#ffffff",v(u,(x-M)/2-30,z-30,M+60,M+60,48),u.fill()),u.drawImage(m,(x-M)/2,z,M,M),z+=M+(k?120:92),u.textAlign="center",u.fillStyle=C,w(u,t,800,62,1e3),u.direction="ltr",u.fillText(t,600,z),z+=82,u.direction="rtl",w(u,d,700,56,1e3),u.fillText(d,600,z),u.direction="ltr",s&&(z+=66,u.fillStyle=k?C:"#4b5563",u.globalAlpha=k?.85:1,w(u,s,600,34,1e3),u.fillText(s,600,z),u.globalAlpha=1),u.fillStyle=k?C:"#9ca3af",u.globalAlpha=k?.7:1,u.font=`500 26px ${j}`,u.fillText(l.replace(/^https:\/\//,""),600,$.y+$.h-44),u.globalAlpha=1,p},$=(e,i)=>{const n=document.createElement("a");n.href=URL.createObjectURL(e),n.download=i,document.body.appendChild(n),n.click(),n.remove(),setTimeout((()=>URL.revokeObjectURL(n.href)),2e3)},S=r.Ay.div`
  --brand: ${e=>e.$brand||"#1f2937"};
  --accent: ${e=>e.$brand||"#5b5bf0"};
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  color: var(--ink);
  display: grid;
  grid-template-columns: minmax(280px, 420px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  @media (max-width: 960px) { grid-template-columns: 1fr; }
`,C=r.Ay.div`
  position: sticky;
  top: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 960px) { position: static; }
`,z=r.Ay.div`
  border-radius: 22px;
  background:
    radial-gradient(120% 90% at 0% 0%, #eef0f8 0%, transparent 60%),
    radial-gradient(120% 90% at 100% 100%, #f6efe7 0%, transparent 60%),
    #f7f7fa;
  border: 1px solid #e9ebf1;
  padding: 26px;
  display: grid;
  place-items: center;
  min-height: 300px;
  img { width: 100%; height: auto; border-radius: 10px; box-shadow: 0 18px 40px -20px rgba(0, 0, 0, 0.45); }
`,M=r.Ay.div`
  background: #fff;
  border: 1px solid #e9ebf1;
  border-radius: 18px;
  padding: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`,E=r.Ay.div`
  display: inline-flex;
  padding: 4px;
  gap: 4px;
  border-radius: 14px;
  background: #e9ebf3;
  align-self: flex-start;
`,B=r.Ay.button`
  border: 0;
  border-radius: 10px;
  padding: 8px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  background: ${e=>e.$on?"#fff":"transparent"};
  color: ${e=>e.$on?"var(--ink)":"var(--muted)"};
  box-shadow: ${e=>e.$on?"0 1px 3px rgba(16,24,40,.15)":"none"};
`,D=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
  @media (max-width: 1280px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
`,T=r.Ay.button`
  border: 2px solid ${e=>e.$on?"var(--accent)":"#e9ebf1"};
  background: #fff;
  border-radius: 14px;
  padding: 8px 8px 6px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ink);
  img { width: 100%; aspect-ratio: 1; border-radius: 6px; }
`,R=r.Ay.span`
  width: 100%;
  aspect-ratio: 0.72;
  border-radius: 8px;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  background: ${e=>"card"===e.$k||"bold"===e.$k?`linear-gradient(135deg, ${e.$a}, ${e.$b})`:"#fff"};
  border: 1px solid #e9ebf1;
  padding: ${e=>"card"===e.$k?"6px":"0"};
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    width: ${e=>"card"===e.$k?"100%":"62%"};
    height: ${e=>"card"===e.$k?"100%":"46%"};
    border-radius: 6px;
    background: ${e=>"card"===e.$k||"bold"===e.$k?"#fff":"transparent"};
    box-sizing: border-box;
  }
  &::after {
    content: "";
    position: absolute;
    width: 40%;
    aspect-ratio: 1;
    background: repeating-conic-gradient(#111 0 25%, #fff 0 50%) 50% / 25% 25%;
    border-radius: 3px;
  }
  ${e=>"tent"===e.$k?`box-shadow: inset 0 5px 0 ${e.$a}, inset 0 -5px 0 ${e.$a};`:""}
`,L=r.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  input { width: 18px; height: 18px; accent-color: var(--accent); }
`,H=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
`,q=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
`,I=[["card","Brand frame"],["bold","Bold"],["tent","White poster"],["none","QR only"]];function F(e){let{slug:i,kinds:n=["menu"],initialKind:r}=e;const[o,u]=(0,a.useState)(r||n[0]),[v,j]=(0,a.useState)(null),[w,F]=(0,a.useState)(null),[N,K]=(0,a.useState)(""),[P,O]=(0,a.useState)(!0),[Q,J]=(0,a.useState)(null),[W,G]=(0,a.useState)(null),[V,Y]=(0,a.useState)({}),[Z,U]=(0,a.useState)(null),[X,ee]=(0,a.useState)("a5"),[ie,ne]=(0,a.useState)(!1),ae=(0,a.useRef)(null);(0,a.useEffect)((()=>{if(!i)return;l.FH.get(`/p/${i}/info`).then(j).catch((e=>U({tone:"bad",text:e.message}))),l.FH.get("/owner/qr-style",{token:(0,l.hs)()}).then((e=>{F(e.style),K(JSON.stringify(e.style))})).catch((()=>{O(!1),F({preset:"custom",dots:"rounded",corners:"extra-rounded",corner_dots:"dot",color:"#111827",corner_color:null,corner_dot_color:null,background:"#ffffff",logo:!0,frame:"card",frame_color:null,frame_color2:null,text_color:null,menu_text_en:"Scan for our menu",menu_text_ar:"\u0627\u0645\u0633\u062d \u0627\u0644\u0631\u0645\u0632 \u0644\u0631\u0624\u064a\u0629 \u0627\u0644\u0645\u0646\u064a\u0648",loyalty_text_en:"Scan to collect stamps",loyalty_text_ar:"\u0627\u0645\u0633\u062d \u0627\u0644\u0631\u0645\u0632 \u0648\u0627\u062c\u0645\u0639 \u0627\u0644\u0637\u0648\u0627\u0628\u0639"})}));const e=`${l.UY}/p/${i}/logo.png`;_(e).then((i=>J({url:e,img:i}))).catch((()=>J(!1)))}),[i]),(0,a.useEffect)((()=>{v&&!v.program&&"loyalty"===o&&u("menu")}),[v,o]);const re=v&&v.restaurant.main_color||"#1f2937",oe=(0,a.useMemo)((()=>f(re)),[re]),te="loyalty"===o?`${x(i)}/rewards`:`${x(i)}/`,de=v&&v.program,se=Boolean(de&&de.cashier_only),le="loyalty"===o&&de?`${de.stamps_needed} stamps = ${de.reward_en} \xb7 ${de.stamps_needed} \u0637\u0648\u0627\u0628\u0639 = ${de.reward_ar}`:"",ce=w?"loyalty"===o?w.loyalty_text_en:w.menu_text_en:"",ge=w?"loyalty"===o?w.loyalty_text_ar:w.menu_text_ar:"",me=v&&w&&null!==Q,pe=w&&w.logo_bg,ue=(0,a.useMemo)((()=>{if(Q){if(!pe)return Q.url;try{return y(Q.img,pe)}catch(e){return Q.url}}}),[Q,pe]);(0,a.useEffect)((()=>{if(w&&"custom"===w.preset&&"#111827"===w.color&&v){const e=oe[1];F((i=>({...i,preset:e.key,dots:e.dots,corners:e.corners,corner_dots:e.corner_dots,color:e.color,corner_color:e.corner_color,corner_dot_color:e.corner_dot_color})))}}),[w,v,oe]);const he=(0,a.useCallback)((async()=>{if(!me)return null;const e=new(t())(b(w,te,ue,1e3)),i=await e.getRawData("png");return k({qrBlob:i,logoImg:Q&&Q.img,style:w,brand:re,name:v.restaurant.display_name,textEn:ce,textAr:ge,sub:le,url:te})}),[me,w,te,Q,ue,re,v,ce,ge,le]);(0,a.useEffect)((()=>{let e=!0;const i=setTimeout((async()=>{try{const i=await he();if(!i||!e)return;ae.current=i,G(i.toDataURL("image/png"))}catch(i){e&&U({tone:"bad",text:"The QR preview failed. Try another style."})}}),150);return()=>{e=!1,clearTimeout(i)}}),[he]),(0,a.useEffect)((()=>{if(!me)return;let e=!0;return(async()=>{const i={};for(const e of oe){const n=new(t())(b({...w,...e},te,ue,240)),a=await n.getRawData("png");i[e.key]=URL.createObjectURL(a)}e&&Y(i)})(),()=>{e=!1}}),[me,oe,te,ue]);const xe=n.filter((e=>"loyalty"!==e||v&&v.program));if(!i)return(0,p.jsx)(c.$T,{$tone:"bad",children:"Restaurant not found."});if(!me)return Z?(0,p.jsx)(c.$T,{$tone:Z.tone,children:Z.text}):(0,p.jsx)(c.y$,{});const fe=e=>F((i=>({...i,...e}))),be=e=>fe({preset:e.key,dots:e.dots,corners:e.corners,corner_dots:e.corner_dots,color:e.color,corner_color:e.corner_color,corner_dot_color:e.corner_dot_color}),ye=`${i}-${"loyalty"===o?"loyalty":"menu"}-qr`,_e=A(w,re),ve=P&&JSON.stringify(w)!==N;return(0,p.jsxs)(S,{$brand:h(re),children:[(0,p.jsxs)(C,{children:[xe.length>1&&(0,p.jsx)(E,{role:"tablist",children:xe.map((e=>(0,p.jsx)(B,{type:"button",role:"tab","aria-selected":o===e,$on:o===e,onClick:()=>u(e),children:"loyalty"===e?se?"Loyalty QR \xb7 join off":"Loyalty QR":"Menu QR"},e)))}),(0,p.jsx)(z,{children:W?(0,p.jsx)("img",{src:W,alt:`${o} QR code preview`}):(0,p.jsx)(c.y$,{})}),(0,p.jsxs)(M,{children:[(0,p.jsxs)(c.$n,{type:"button",onClick:()=>ae.current&&ae.current.toBlob((e=>$(e,`${ye}.png`)),"image/png"),children:[(0,p.jsx)(s.WCW,{"aria-hidden":!0})," PNG"]}),(0,p.jsxs)(c.l6,{value:X,onChange:e=>ee(e.target.value),style:{width:92,minHeight:44},"aria-label":"Paper size",children:[(0,p.jsx)("option",{value:"a6",children:"A6"}),(0,p.jsx)("option",{value:"a5",children:"A5"}),(0,p.jsx)("option",{value:"a4",children:"A4"})]}),(0,p.jsxs)(c.$n,{type:"button",onClick:async()=>{ne(!0);try{const e=ae.current,i={a6:[105,148],a5:[148,210],a4:[210,297]},[n,a]=i[X],r=new d.Ay({orientation:"portrait",unit:"mm",format:X}),o=8,t=Math.min((n-2*o)/e.width,(a-2*o)/e.height),s=e.width*t,l=e.height*t;r.addImage(e.toDataURL("image/jpeg",.95),"JPEG",(n-s)/2,(a-l)/2,s,l),r.save(`${ye}-${X}.pdf`)}finally{ne(!1)}},disabled:ie,children:[(0,p.jsx)(s.kl1,{"aria-hidden":!0})," PDF"]}),(0,p.jsxs)(c.$n,{type:"button",$variant:"ghost",onClick:async()=>{const e=new(t())({...b(w,te,ue,1e3),type:"svg"});$(await e.getRawData("svg"),`${ye}.svg`)},children:[(0,p.jsx)(s.w$S,{"aria-hidden":!0})," SVG"]})]}),"loyalty"===o&&se&&(0,p.jsx)(c.$T,{$tone:"warn",children:'Joining from this QR is off: only the cashier can enrol new members (Loyalty card \u2192 Rules). Customers who scan it see "Ask at the counter to join", and members can still open their card.'}),(0,p.jsxs)(c.QX,{$small:!0,children:["loyalty"===o?se?"Members scan it to open their card. New customers are asked to join at the counter. Stamps are added at the counter.":"Print it for the counter and tables. Customers scan it, join in seconds and open their card. Stamps are still added at the counter.":"Opens your menu."," ",(0,p.jsx)("span",{dir:"ltr",children:te.replace(/^https:\/\//,"")})]})]}),(0,p.jsxs)(q,{children:[(0,p.jsxs)(m.YJ,{open:!0,children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("i",{children:(0,p.jsx)(s.Acq,{})}),(0,p.jsxs)("div",{children:["Style",(0,p.jsx)("small",{children:"Every style was tested to scan with the logo inside"})]})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)(D,{children:oe.map((e=>(0,p.jsxs)(T,{type:"button",$on:w.preset===e.key,"aria-pressed":w.preset===e.key,onClick:()=>be(e),children:[V[e.key]?(0,p.jsx)("img",{src:V[e.key],alt:""}):(0,p.jsx)("div",{style:{width:"100%",aspectRatio:"1"}}),e.label]},e.key)))}),(0,p.jsxs)(L,{children:[(0,p.jsx)("input",{type:"checkbox",checked:w.logo&&Boolean(Q),disabled:!Q,onChange:e=>fe({logo:e.target.checked})}),Q?"Logo in the middle of the code":"Add a logo in Settings to put it in the code"]}),w.logo&&Q&&(0,p.jsx)(m.Jy,{children:(0,p.jsx)(m.SG,{label:"Colour behind the logo",optional:!0,value:w.logo_bg,onChange:e=>fe({logo_bg:e})})})]})]}),(0,p.jsxs)(m.YJ,{open:!0,children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("i",{children:(0,p.jsx)(s.h0H,{})}),(0,p.jsx)("div",{children:"Print frame"})]}),(0,p.jsx)("div",{children:(0,p.jsx)(m.GR,{$min:110,children:I.map((e=>{let[i,n]=e;return(0,p.jsxs)(m.el,{type:"button",$on:w.frame===i,"aria-pressed":w.frame===i,onClick:()=>fe({frame:i}),children:[(0,p.jsx)(R,{$k:i,$a:_e.a,$b:_e.b}),(0,p.jsxs)("b",{children:[n,w.frame===i&&(0,p.jsx)(s.CMH,{"aria-hidden":!0,style:{marginInlineStart:6,width:11,color:"var(--accent)"}})]})]},i)}))})})]}),(0,p.jsxs)(m.YJ,{open:!0,children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("i",{children:(0,p.jsx)(s.wsQ,{})}),(0,p.jsxs)("div",{children:["Colours",(0,p.jsx)("small",{children:"Code colours are darkened when needed so phones can scan them"})]})]}),(0,p.jsxs)("div",{children:[(0,p.jsxs)(m.Jy,{children:[(0,p.jsx)(m.SG,{label:"Dots",value:w.color,onChange:e=>fe({preset:"custom",color:e})}),(0,p.jsx)(m.SG,{label:"Corner frames",value:w.corner_color||w.color,onChange:e=>fe({preset:"custom",corner_color:e})}),(0,p.jsx)(m.SG,{label:"Corner centres",value:w.corner_dot_color||w.corner_color||w.color,onChange:e=>fe({preset:"custom",corner_dot_color:e})}),"none"!==w.frame&&(0,p.jsx)(m.SG,{label:"Frame",value:_e.a,onChange:e=>fe({frame_color:e})}),("card"===w.frame||"bold"===w.frame)&&(0,p.jsx)(m.SG,{label:"Frame second colour",value:_e.b,onChange:e=>fe({frame_color2:e})}),"none"!==w.frame&&(0,p.jsx)(m.SG,{label:"Text",value:w.text_color||("bold"===w.frame?(0,g.gm)(_e.a):h(_e.a)),onChange:e=>fe({text_color:e})})]}),(0,p.jsxs)(m.N1,{children:[de&&(0,p.jsxs)(c.$n,{type:"button",$variant:"ghost",onClick:()=>{const e=(0,g.m)({design:de.design||{},brandColor:re,needed:de.stamps_needed}).colors;fe({preset:"custom",color:h(e.bg),corner_color:h(e.bg),corner_dot_color:h(e.reward),frame_color:e.bg,frame_color2:e.bg2||(0,g.jh)(e.bg,"#000000",.3),text_color:"bold"===w.frame?e.text:h(e.bg)})},children:[(0,p.jsx)(s.EG0,{"aria-hidden":!0})," Match my loyalty card"]}),(0,p.jsx)(c.$n,{type:"button",$variant:"ghost",onClick:()=>{be(oe.find((e=>"brand"===e.key))),fe({frame_color:null,frame_color2:null,text_color:null})},children:"Reset colours"})]})]})]}),"none"!==w.frame&&(0,p.jsxs)(m.YJ,{open:!0,children:[(0,p.jsxs)("summary",{children:[(0,p.jsx)("i",{children:(0,p.jsx)(s.DJg,{})}),(0,p.jsx)("div",{children:"Text on the print"})]}),(0,p.jsx)("div",{children:(0,p.jsxs)(H,{children:[(0,p.jsxs)("div",{children:[(0,p.jsx)(c.JU,{htmlFor:"qr-en",children:"English"}),(0,p.jsx)(c.pd,{id:"qr-en",maxLength:60,value:ce,onChange:e=>fe("loyalty"===o?{loyalty_text_en:e.target.value}:{menu_text_en:e.target.value})})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)(c.JU,{htmlFor:"qr-ar",children:"Arabic"}),(0,p.jsx)(c.pd,{id:"qr-ar",dir:"rtl",maxLength:60,value:ge,onChange:e=>fe("loyalty"===o?{loyalty_text_ar:e.target.value}:{menu_text_ar:e.target.value})})]})]})})]}),Z&&(0,p.jsx)(c.$T,{$tone:Z.tone,children:Z.text}),P&&(0,p.jsxs)(m.N1,{children:[(0,p.jsx)(c.$n,{type:"button",onClick:async()=>{U(null);try{const e=await l.FH.put("/owner/qr-style",{style:w},{token:(0,l.hs)()});F(e.style),K(JSON.stringify(e.style)),U({tone:"ok",text:"Style saved. Menu and loyalty QR codes use it."})}catch(e){U({tone:"bad",text:e.message})}},disabled:!ve,children:ve?"Save QR style":"Style saved"}),(0,p.jsx)(c.QX,{$small:!0,children:"Saved styles are used for both the menu and the loyalty QR."})]})]})]})}},18282:(e,i,n)=>{n.d(i,{B3:()=>o,Gf:()=>x,HK:()=>g,_Y:()=>y,gm:()=>d,jh:()=>r,ji:()=>u,kY:()=>h,m:()=>f,mZ:()=>b,pQ:()=>l,zG:()=>m});const a=e=>{const i=/^#?([0-9a-f]{6})$/i.exec(String(e||"").trim());if(!i)return[31,41,55];const n=parseInt(i[1],16);return[n>>16&255,n>>8&255,255&n]},r=(e,i,n)=>{const r=a(e),o=a(i);return`#${r.map(((e,i)=>e+(o[i]-e)*n)).map((e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0"))).join("")}`},o=(e,i)=>`rgba(${a(e).join(",")},${i})`,t=e=>{const[i,n,r]=a(e);return(.299*i+.587*n+.114*r)/255},d=e=>t(e)>.62?"#14161a":"#ffffff",s=e=>/^#[0-9a-f]{6}$/i.test(e||""),l={fredoka:{label:"Rounded",family:'"Fredoka", "Cairo", system-ui, sans-serif',weight:700,spacing:"0.03em"},playfair:{label:"Classic serif",family:'"Playfair Display", "Cairo", Georgia, serif',weight:700,spacing:"0.04em"},montserrat:{label:"Modern",family:'"Montserrat", "Cairo", system-ui, sans-serif',weight:800,spacing:"0.08em"},cairo:{label:"Arabic-first",family:'"Cairo", system-ui, sans-serif',weight:800,spacing:"0.02em"}};let c=!1;const g=()=>{if(c||"undefined"===typeof document)return;c=!0;const e=document.createElement("link");e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Fredoka:wght@500;600;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@600;700&display=swap",document.head.appendChild(e)},m=[{key:"forest",label:"Forest & Cream",layout:"split",font:"fredoka",colors:{bg:"#1a3a2f",bg2:null,text:"#ffffff",lines:"#ffffff",empty:"#e2d6c8",filled:"#e2d6c8",icon:"#7a4a24",reward:"#fbbd56",reward_text:"#3a2412"}},{key:"brand",label:"Your brand",layout:"split",font:"fredoka",brand:!0},{key:"midnight",label:"Midnight Gold",layout:"split",font:"playfair",colors:{bg:"#121216",bg2:"#23232c",text:"#f3e9cf",lines:"#c9a54a",empty:"#2c2c36",filled:"#c9a54a",icon:"#121216",reward:"#f3e9cf",reward_text:"#121216"}},{key:"espresso",label:"Espresso",layout:"split",font:"fredoka",colors:{bg:"#3b2417",bg2:null,text:"#f6e7d3",lines:"#f6e7d3",empty:"#f6e7d3",filled:"#f6e7d3",icon:"#3b2417",reward:"#d98c3f",reward_text:"#ffffff"}},{key:"kraft",label:"Kraft Paper",layout:"split",font:"fredoka",texture:!0,colors:{bg:"#d9bd8f",bg2:null,text:"#3a2716",lines:"#3a2716",empty:"#f3e7cf",filled:"#f3e7cf",icon:"#9b2c1f",reward:"#9b2c1f",reward_text:"#fff6e6"}},{key:"minimal",label:"Clean White",layout:"split",font:"montserrat",colors:{bg:"#ffffff",bg2:null,text:"#111111",lines:"#111111",empty:"#efefef",filled:"#111111",icon:"#ffffff",reward:"#e85d3f",reward_text:"#ffffff"}},{key:"blush",label:"Blush",layout:"split",font:"playfair",colors:{bg:"#f5e6e2",bg2:null,text:"#5b2a33",lines:"#5b2a33",empty:"#ffffff",filled:"#ffffff",icon:"#b0646a",reward:"#b0646a",reward_text:"#ffffff"}},{key:"ocean",label:"Ocean",layout:"split",font:"montserrat",colors:{bg:"#0f3b5f",bg2:"#08243b",text:"#ffffff",lines:"#7cc6e8",empty:"#dceef7",filled:"#dceef7",icon:"#0f3b5f",reward:"#ffd166",reward_text:"#0f3b5f"}},{key:"neon",label:"Night Neon",layout:"split",font:"montserrat",glow:!0,colors:{bg:"#0b0b12",bg2:"#15152a",text:"#ffffff",lines:"#ff3d81",empty:"#1f1f30",filled:"#ff3d81",icon:"#0b0b12",reward:"#3df5c4",reward_text:"#0b0b12"}},{key:"photo",label:"Your photo",layout:"split",font:"fredoka",photo:!0}],p={wallet:"brand",midnight:"midnight",kraft:"kraft",minimal:"minimal",photo:"photo",neon:"neon"},u=e=>m.find((i=>i.key===(p[e]||e)))||m[0],h=(e,i)=>{if(e.colors)return{...e.colors};const n=s(i)?i:"#1f2937",a=d(n);return e.photo?{bg:r(n,"#000000",.35),bg2:null,text:"#ffffff",lines:"#ffffff",empty:"#ffffff",filled:"#ffffff",icon:t(n)>.8?"#14161a":n,reward:"#fbbd56",reward_text:"#2b1d05"}:{bg:n,bg2:r(n,"#000000",.28),text:a,lines:a,empty:"#ffffff"===a?r(n,"#ffffff",.84):r(n,"#000000",.08),filled:"#ffffff"===a?"#ffffff":"#14161a",icon:"#ffffff"===a?n:"#ffffff",reward:"#fbbd56",reward_text:"#2b1d05"}},x=(e,i,n)=>({title_en:"Loyalty card",title_ar:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0648\u0644\u0627\u0621",tagline_en:i?`Collect ${e} stamps, get ${i}`:"",tagline_ar:n?`\u0627\u062c\u0645\u0639 ${e} \u0637\u0648\u0627\u0628\u0639 \u0648\u0627\u062d\u0635\u0644 \u0639\u0644\u0649 ${n}`:"",badge_en:"FREE",badge_ar:"\u0645\u062c\u0627\u0646\u0627\u064b"}),f=e=>{let{design:i={},brandColor:n,needed:a=8,rewardEn:r="",rewardAr:o=""}=e;const t=i.style||{},d=u(t.preset&&"custom"!==t.preset?t.preset:i.card_design),c={...h(d,i.accent_color||n)};for(const[l,m]of Object.entries(t.colors||{}))s(m)&&(c[l]=m);t.colors&&"bg2"in t.colors&&(c.bg2=s(t.colors.bg2)?t.colors.bg2:null);const g=x(a,r,o);for(const s of Object.keys(g))t[s]&&(g[s]=t[s]);return{theme:d.key,layout:t.layout||d.layout,font:l[t.font]?t.font:d.font,colors:c,showLines:!1!==t.show_lines,texture:Boolean(d.texture),glow:Boolean(d.glow),photo:d.photo&&i.card_bg_url||null,overlay:"number"===typeof t.photo_overlay?t.photo_overlay:.55,...g}},b=function(e,i){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return{preset:e.key,layout:e.layout,font:e.font,colors:h(e,i),show_lines:!0,photo_overlay:.55,...n}},y=e=>t(e.bg)>.85?e.text:e.bg},4567:(e,i,n)=>{n.d(i,{GR:()=>u,Jy:()=>c,N1:()=>x,SG:()=>f,YJ:()=>l,el:()=>h});var a=n(88094),r=n(16750),o=n(19366),t=n(99568),d=n(15678);const s=e=>/^#[0-9a-f]{6}$/i.test(e||""),l=r.Ay.details`
  background: #fff;
  border: 1px solid #e9ebf1;
  border-radius: 18px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 6px 18px -12px rgba(16, 24, 40, 0.12);
  overflow: hidden;
  summary {
    list-style: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 18px;
    font-weight: 750;
    font-size: 15px;
  }
  summary::-webkit-details-marker { display: none; }
  summary > i {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: color-mix(in srgb, var(--accent) 12%, #fff);
    color: var(--accent);
    flex: none;
    svg { width: 15px; height: 15px; }
  }
  summary small { display: block; font-weight: 500; font-size: 12.5px; color: var(--muted); margin-top: 2px; }
  summary::after {
    content: "";
    margin-inline-start: auto;
    width: 9px;
    height: 9px;
    border-right: 2px solid #9aa1ad;
    border-bottom: 2px solid #9aa1ad;
    transform: rotate(45deg);
    transition: transform 0.2s ease;
  }
  &[open] summary::after { transform: rotate(-135deg); }
  > div { padding: 2px 18px 18px; display: flex; flex-direction: column; gap: 14px; }
`,c=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
`,g=r.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px 8px 8px;
  border: 1px solid #e9ebf1;
  border-radius: 12px;
  background: #fff;
  min-width: 0;
  opacity: ${e=>e.$off?.55:1};
`,m=r.Ay.span`
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  flex: none;
  background: ${e=>e.$c};
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
  input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; cursor: pointer; }
`,p=r.Ay.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
  b { font-size: 13px; }
  input {
    border: 0;
    padding: 0;
    font: 500 12.5px ui-monospace, SFMono-Regular, Menlo, monospace;
    color: var(--muted);
    background: transparent;
    width: 100%;
    text-transform: uppercase;
    &:focus { outline: none; color: var(--ink); }
  }
`,u=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$min||150}px, 1fr));
  gap: 10px;
`,h=r.Ay.button`
  border: 2px solid ${e=>e.$on?"var(--accent)":"#e9ebf1"};
  background: ${e=>e.$on?"color-mix(in srgb, var(--accent) 6%, #fff)":"#fff"};
  border-radius: 14px;
  padding: 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  color: var(--ink);
  text-align: start;
  em { font-style: normal; font-size: 26px; line-height: 1; }
  b { font-size: 13px; }
  small { font-size: 12px; color: var(--muted); }
`,x=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;function f(e){let{label:i,value:n,onChange:r,optional:l}=e;const[c,u]=(0,a.useState)(n||"");(0,a.useEffect)((()=>u(n||"")),[n]);const h=l&&!n;return(0,d.jsxs)(g,{$off:h,children:[(0,d.jsx)(m,{$c:n||"repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 10px 10px",children:(0,d.jsx)("input",{type:"color",value:n||"#ffffff",onChange:e=>r(e.target.value),"aria-label":i})}),(0,d.jsxs)(p,{children:[(0,d.jsx)("b",{children:i}),(0,d.jsx)("input",{value:h&&!c?"none":c,onChange:e=>{u(e.target.value),s(e.target.value)&&r(e.target.value.toLowerCase())},onFocus:()=>h&&u("#"),spellCheck:!1,"aria-label":`${i} hex`})]}),l&&n&&(0,d.jsx)(t.$n,{type:"button",$variant:"link",onClick:e=>{e.preventDefault(),r(null)},"aria-label":"Remove gradient",children:(0,d.jsx)(o.V2x,{})})]})}},99568:(e,i,n)=>{n.d(i,{$T:()=>b,$n:()=>p,B_:()=>t,Ez:()=>M,H1:()=>l,H2:()=>c,JU:()=>m,OY:()=>C,QX:()=>g,XI:()=>S,YW:()=>o,Zp:()=>d,ab:()=>f,fI:()=>s,fs:()=>x,l6:()=>h,mz:()=>k,pd:()=>u,tU:()=>z,xA:()=>$,y$:()=>_});n(88094);var a=n(16750),r=n(15678);const o=a.Ay.div`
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
`,t=a.Ay.div`
  max-width: ${e=>e.$wide?"1100px":"520px"};
  margin: 0 auto;
  padding: 16px 16px calc(32px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 14px;
`,d=a.Ay.section`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: ${e=>e.$tight?"12px 14px":"18px"};
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`,s=a.Ay.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.$gap||"10px"};
  flex-wrap: ${e=>e.$wrap?"wrap":"nowrap"};
  justify-content: ${e=>e.$between?"space-between":"flex-start"};
  min-width: 0;
`,l=a.Ay.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  text-wrap: balance;
`,c=a.Ay.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
`,g=a.Ay.div`
  color: var(--muted);
  font-size: ${e=>e.$small?"12.5px":"14px"};
  line-height: 1.45;
`,m=a.Ay.label`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
`,p=a.Ay.button`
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
`,u=a.Ay.input`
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
`,h=a.Ay.select`
  width: 100%;
  min-height: 48px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0 12px;
  font-size: 16px;
  background: #fff;
`,x=a.Ay.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: 90px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
`,f=a.Ay.span`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12.5px;
  font-weight: 700;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"warn"===e.$tone?"#fef3e2":"bad"===e.$tone?"#fdecea":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"warn"===e.$tone?"var(--warn)":"bad"===e.$tone?"var(--bad)":"var(--muted)"};
  white-space: nowrap;
`,b=a.Ay.div`
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 14.5px;
  line-height: 1.45;
  background: ${e=>"ok"===e.$tone?"#e7f6ee":"bad"===e.$tone?"#fdecea":"warn"===e.$tone?"#fef3e2":"var(--soft)"};
  color: ${e=>"ok"===e.$tone?"var(--ok)":"bad"===e.$tone?"var(--bad)":"warn"===e.$tone?"var(--warn)":"var(--ink)"};
`,y=a.i7`to { transform: rotate(360deg); }`,_=a.Ay.div`
  width: 28px;
  height: 28px;
  border: 3px solid var(--line);
  border-top-color: var(--brand);
  border-radius: 50%;
  animation: ${y} 0.8s linear infinite;
  margin: 40px auto;
`,v=a.Ay.header`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,j=a.Ay.img`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  object-fit: contain;
  background: #fff;
  border: 1px solid var(--line);
  flex: none;
`,w=a.Ay.div`
  font-weight: 800;
  font-size: 17px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=a.Ay.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;function k(e){let{restaurant:i,lang:n,onLang:a,right:o}=e;return i?(0,r.jsxs)(v,{children:[i.logo_url&&(0,r.jsx)(j,{src:i.logo_url,alt:""}),(0,r.jsx)(w,{children:i.display_name}),o,a&&i.languages&&String(i.languages).includes("ar")&&(0,r.jsx)(A,{type:"button",onClick:a,children:"ar"===n?"English":"\u0639\u0631\u0628\u064a"})]}):null}const $=a.Ay.div`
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
`,C=a.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,z=a.Ay.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
`,M=a.Ay.button`
  border: 1px solid ${e=>e.$active?"var(--brand)":"var(--line)"};
  background: ${e=>e.$active?"var(--brand)":"#fff"};
  color: ${e=>e.$active?"#fff":"var(--ink)"};
  border-radius: 999px;
  padding: 9px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
`},66292:(e,i,n)=>{n.d(i,{S:()=>a});const a=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};const i=i=>e&&!0===e[i];return[i("loyalty")&&{key:"Loyalty",label:"Loyalty card"},(i("loyalty")||i("order_tracking")||i("appointments"))&&{key:"Staff",label:"Staff & counter"},(i("campaigns")||i("whatsapp_auto"))&&{key:"Campaigns",label:i("campaigns")?"Campaigns":"WhatsApp log"},i("appointments")&&{key:"Appointments",label:"Appointments"}].filter(Boolean)}},63522:(e,i,n)=>{n.r(i),n.d(i,{default:()=>Dh});var a=n(88094),r=n(32462),o=n(16750),t=n(30410),d=n(29489),s=n(38924),l=n(40271);const c={sidebarBg:"#0c0f1d",sidebarBorder:"rgba(255,255,255,0.06)",sidebarText:"rgba(255,255,255,0.62)",sidebarTextActive:"#ffffff",accent:t.Jn.mainColor,accentGlow:"rgba(94,171,177,0.22)",pageBg:"#f0f2f8",headerBg:"rgba(255,255,255,0.82)",radius:"14px"},g=(o.i7`
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
`,o.Ay.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  background: ${c.pageBg};
`),m=o.Ay.nav`
  width: 220px;
  position: fixed;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${c.sidebarBg};
  border-right: 1px solid ${c.sidebarBorder};
  left: 0;
  top: 0;
  z-index: 200;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.28);

  @media (max-width: ${t.L8.sm}px) {
    display: none;
  }
`,p=o.Ay.div`
  height: 72px;
  min-height: 72px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  border-bottom: 1px solid ${c.sidebarBorder};
`,u=o.Ay.span`
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(120deg, ${c.accent}, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`,h=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 10px 12px;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,0.12);
    border-radius: 3px;
  }

  @media (max-width: ${t.L8.sm}px) {
    gap: 2px;
    padding: 10px 10px calc(100px + env(safe-area-inset-bottom, 0px));
  }
`,x=o.Ay.div`
  display: flex;
  width: 100%;
  flex-direction: row;
  min-height: 44px;
  height: auto;
  padding: 9px 12px;
  font-size: 13.5px;
  font-weight: ${e=>e.$active?"600":"400"};
  align-items: center;
  gap: 10px;
  color: ${e=>e.$active?c.sidebarTextActive:c.sidebarText};
  cursor: ${e=>e.$disabled?"not-allowed":"pointer"};
  opacity: ${e=>e.$disabled?.45:1};
  background: ${e=>e.$active?`linear-gradient(90deg, ${c.accentGlow} 0%, transparent 100%)`:"transparent"};
  border-radius: 10px;
  border-left: 2.5px solid
    ${e=>e.$active?c.accent:"transparent"};
  transition: all 0.18s ease;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  letter-spacing: 0.1px;

  &:hover {
    background: ${e=>e.$disabled?"transparent":e.$active?`linear-gradient(90deg, ${c.accentGlow} 0%, transparent 100%)`:"rgba(255,255,255,0.05)"};
    color: ${e=>e.$disabled?c.sidebarText:c.sidebarTextActive};
  }

  @media (max-width: ${t.L8.sm}px) {
    border-left: none;
    border-right: 2.5px solid
      ${e=>e.$active?c.accent:"transparent"};
    background: ${e=>e.$active?`linear-gradient(270deg, ${c.accentGlow} 0%, transparent 100%)`:"transparent"};
  }
`,f=o.Ay.span`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  line-height: 1.25;
`,b=o.Ay.div`
  display: flex;
  min-height: 68px;
  height: auto;
  width: 100%;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  border-top: 1px solid ${c.sidebarBorder};
  background: rgba(255, 255, 255, 0.03);
  flex-shrink: 0;
  margin-top: auto;
  padding: 12px 14px calc(12px + env(safe-area-inset-bottom, 0px));
  z-index: 2;
  box-sizing: border-box;
`,y=o.Ay.main`
  padding-left: 220px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;
  padding-bottom: 60px;
  justify-content: flex-start;
  background: ${c.pageBg};
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    padding-left: max(12px, env(safe-area-inset-left, 0px));
    padding-right: max(12px, env(safe-area-inset-right, 0px));
    padding-bottom: calc(60px + env(safe-area-inset-bottom, 0px));
    overflow-x: hidden;
  }
`,_=o.Ay.header`
  width: 90%;
  background: ${c.headerBg};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: ${c.radius};
  min-height: 60px;
  height: auto;
  margin-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
  overflow: hidden;
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    margin-top: 10px;
    min-height: 50px;
    border-radius: 10px;
    padding: 0 4px 0 0;
    gap: 4px;
  }
`,v=o.Ay.span`
  margin-left: 20px;
  font-weight: 600;
  font-size: 14px;
  color: #334155;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 13px;
    margin-left: 12px;
  }
`,j=(0,o.Ay)(d.vYi)`
  font-size: 17px;
  flex-shrink: 0;
  opacity: 0.85;
`,w=(0,o.Ay)(s.yap)`
  font-size: 28px;
  color: ${c.accent};
  flex-shrink: 0;
`,A=(0,o.Ay)(l.WQq)`
  font-size: 20px;
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  color: ${c.sidebarTextActive};
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s;

  &:hover  { background: rgba(255,255,255,0.1); }
  &:active { background: rgba(255,255,255,0.18); }
`,k=o.Ay.button`
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 0;
  margin-right: 8px;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s;

  /* three dashes via box-shadow on a single pseudo-element */
  &::before,
  &::after,
  span {
    content: "";
    display: block;
    width: 22px;
    height: 2.5px;
    border-radius: 2px;
    background: #334155;
    transition: background 0.15s;
  }

  &:hover  { background: rgba(15,23,42,0.06); }
  &:active { background: rgba(15,23,42,0.1);  }

  @media (max-width: ${t.L8.sm}px) {
    display: flex;
  }
`,$=o.Ay.span`
  font-weight: 500;
  font-size: 13px;
  color: ${c.sidebarText};
  text-transform: capitalize;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`,S=o.Ay.button`
  outline: none;
  border: 1px solid rgba(148,163,184,0.3);
  border-radius: 8px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
  flex-shrink: 0;
  margin-right: 16px;

  &:hover {
    background: #fef2f2;
    color: #ef4444;
    border-color: #fca5a5;
  }

  @media (max-width: ${t.L8.sm}px) {
    display: none;
  }
`,C=o.Ay.button`
  outline: none;
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 8px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 500;
  color: ${c.sidebarText};
  background: transparent;
  cursor: pointer;
  display: none;
  margin-left: auto;
  margin-right: 4px;
  flex-shrink: 0;
  transition: all 0.15s;

  &:hover {
    background: rgba(255,255,255,0.08);
    color: #fff;
  }

  @media (max-width: ${t.L8.sm}px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,z=o.Ay.div`
  display: none;
  @media (max-width: ${t.L8.sm}px) {
    display: ${e=>e.$open?"block":"none"};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    z-index: 1040;
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
  }
`,M=o.Ay.nav`
  width: min(280px, 88vw);
  max-width: 100%;
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  height: 100dvh;
  flex-direction: column;
  background: ${c.sidebarBg};
  box-shadow: 6px 0 32px rgba(0, 0, 0, 0.4);
  display: none;
  z-index: 1050;
  transform: ${e=>e.$showMobileSidebar?"translateX(0)":"translateX(-108%)"};
  transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1);
  padding-top: env(safe-area-inset-top, 0px);

  @media (max-width: ${t.L8.sm}px) {
    display: flex;
  }
`,E=o.Ay.div`
  width: 90%;
  max-width: 100%;
  margin-top: 24px;
  background: #ffffff;
  border-radius: ${c.radius};
  border: 1px solid rgba(148, 163, 184, 0.25);
  padding: 32px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
  text-align: center;
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    padding: 24px 18px;
  }
`,B=o.Ay.h3`
  margin: 0 0 10px 0;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
`,D=o.Ay.p`
  margin: 0;
  font-size: 14px;
  color: #64748b;
  line-height: 1.6;
  max-width: 460px;
  margin: 0 auto;
`;o.Ay.div``;var T=n(30744),R=n(48352);const L=t.Jn.mainColor,H=o.Ay.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 4px;
`,q=o.Ay.h2`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.02em;
`,I=o.Ay.p`
  margin: 0;
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.45;
  max-width: 42rem;
`,F=o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 90%;
  flex-direction: column;
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    align-items: stretch;
  }
`,N=o.Ay.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  padding: 18px 20px;
  background: #ffffff;
  border-radius: 14px;
  border: 1px solid ${"rgba(148, 163, 184, 0.22)"};
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    flex-direction: column;
    align-items: stretch;
    padding: 16px;
    margin-top: 12px;
  }
`,K=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 200px;
`,P=o.Ay.div`
  width: 100%;
  max-width: 1200px;
  display: grid;
  /* Desktop: 6 cards per row */
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 18px;
  margin-top: 20px;
  align-items: stretch;
  box-sizing: border-box;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 16px;
  }
`,O=(0,o.Ay)(T.A)`
  border-radius: 10px;

  .MuiOutlinedInput-notchedOutline {
    border-color: ${L} !important;
  }

  &:hover .MuiOutlinedInput-notchedOutline {
    border-color: ${L} !important;
  }

  &.Mui-focused .MuiOutlinedInput-notchedOutline {
    border-color: ${L} !important;
  }

  .MuiOutlinedInput-root {
    border-radius: 10px;
    background: rgba(248, 250, 252, 0.9);
  }
`,Q=(0,o.Ay)(R.A)`
  &.MuiInputLabel-outlined {
    color: ${L} !important;
  }

  &.Mui-focused {
    color: ${L} !important;
  }
`,J=o.Ay.button`
  min-width: 160px;
  outline: none;
  border: 0;
  color: white;
  cursor: pointer;
  border-radius: 12px;
  background: linear-gradient(135deg, ${L} 0%, #4a9499 100%);
  display: inline-flex;
  flex-direction: row;
  gap: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
  box-shadow: 0 4px 16px rgba(94, 171, 177, 0.35);
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 22px rgba(94, 171, 177, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    min-width: unset;
  }
`,W=o.Ay.div`
  grid-column: 1 / -1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
  padding-bottom: 8px;
`,G=o.Ay.div`
  width: 100%;
  max-width: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
`,V=o.Ay.button`
  width: 100%;
  outline: none;
  border: 1px solid rgba(94, 171, 177, 0.45);
  color: ${L};
  cursor: pointer;
  border-radius: 12px;
  background: rgba(94, 171, 177, 0.08);
  display: flex;
  gap: 8px;
  font-weight: 600;
  font-size: 0.875rem;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
  transition: background 0.15s, border-color 0.15s, color 0.15s;

  &:hover {
    background: rgba(94, 171, 177, 0.14);
    border-color: ${L};
  }
`;var Y=n(31894);const Z=t.Jn.mainColor,U=o.AH`
  width: 40px;
  height: 40px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  background: rgba(248, 250, 252, 0.95);
  color: #64748b;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
  transition: background 0.15s, color 0.15s, transform 0.15s;
  flex-shrink: 0;

  &:active {
    transform: scale(0.98);
  }
`,X=o.Ay.div`
  width: 100%;
  min-width: 0;
  height: auto;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
`,ee=o.Ay.div`
  position: relative;
  width: 100%;
  height: 100%;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 0 0 12px 0;
  border-radius: 16px;
  border: 1px solid ${"rgba(148, 163, 184, 0.2)"};
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(94, 171, 177, 0.35);
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.1);
    transform: translateY(-2px);
  }
`,ie=o.Ay.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  min-height: 140px;
  max-height: 200px;
  background: linear-gradient(
    145deg,
    rgba(148, 163, 184, 0.12) 0%,
    rgba(241, 245, 249, 0.95) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,ne=o.Ay.img`
  width: ${e=>e.JPG?"auto":"100%"};
  height: ${e=>e.JPG?"auto":"100%"};
  max-width: 100%;
  max-height: 100%;
  object-fit: ${e=>e.JPG?"contain":"cover"};
`,ae=o.Ay.div`
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 2;
`,re=o.Ay.button`
  ${U}

  &:hover {
    background: rgba(94, 171, 177, 0.14);
    color: ${Z};
    transform: scale(1.05);
  }
`,oe=o.Ay.button`
  ${U}

  &:hover {
    background: rgba(254, 226, 226, 0.95);
    color: #dc2626;
    transform: scale(1.05);
  }
`,te=(0,o.Ay)(Y.$Sw)`
  font-size: 1.35rem;
  pointer-events: none;
`,de=o.Ay.div`
  width: 100%;
  padding: 12px 14px 50px;
  display: flex;
  flex-direction: column;
  position: relative;
  box-sizing: border-box;
`,se=o.Ay.span`
  font-size: 0.95rem;
  font-weight: 600;
  color: #0f172a;
  line-height: 1.35;
  margin-top: 0;
  padding-right: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,le=o.Ay.span`
  margin-top: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #64748b;
  text-transform: capitalize;
`,ce=o.Ay.div`
  display: flex;
  gap: 6px;
  margin-top: 10px;
  flex-wrap: wrap;
`,ge=o.Ay.span`
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.45);
  color: ${e=>"hidden"===e.$variant?"#b45309":"soon"===e.$variant?"#1d4ed8":"#b91c1c"};
  background: ${e=>"hidden"===e.$variant?"rgba(251, 191, 36, 0.15)":"soon"===e.$variant?"rgba(59, 130, 246, 0.12)":"rgba(239, 68, 68, 0.12)"};
`,me=(0,o.Ay)(Y.b6i)`
  font-size: 1.35rem;
  pointer-events: none;
`,pe={EN:"en",AR:"ar",ENAR:"en&ar"};var ue=n(81432),he=n(50474),xe=n(15678);function fe(e){var i,n,r;let{product:o,setIsFormOpen:t,setSelectedProduct:d,setSelectedIdForAction:s,setIsDeletePopUpOpen:l}=e;const{category:c,images:g,cover_id:m}=o,p=(0,ue.getCookie)("userInfo")||"{}",[u]=(0,a.useState)(JSON.parse(p)),h=null===g||void 0===g||null===(i=g.find((e=>e.url.includes(m))))||void 0===i?void 0:i.url,x=null===g||void 0===g||null===(n=g[0])||void 0===n||null===(r=n.url)||void 0===r?void 0:r.includes("png");return(0,xe.jsx)(X,{children:(0,xe.jsxs)(ee,{children:[(0,xe.jsx)(ie,{children:h?(0,xe.jsx)(ne,{JPG:x,src:(0,he.V)(h),alt:""}):null}),(0,xe.jsxs)(de,{children:[(0,xe.jsx)(se,{children:(null===o||void 0===o?void 0:o.en_name)||(null===o||void 0===o?void 0:o.ar_name)}),(0,xe.jsx)(le,{children:u.Lang===pe.AR?c.ar_category:c.en_category}),((null===o||void 0===o?void 0:o.hide)||(null===o||void 0===o?void 0:o.out_of_stock)||(null===o||void 0===o?void 0:o.coming_soon))&&(0,xe.jsxs)(ce,{children:[(null===o||void 0===o?void 0:o.hide)&&(0,xe.jsx)(ge,{$variant:"hidden",children:"Hidden"}),(null===o||void 0===o?void 0:o.out_of_stock)&&(0,xe.jsx)(ge,{$variant:"out",children:"Out of stock"}),(null===o||void 0===o?void 0:o.coming_soon)&&(0,xe.jsx)(ge,{$variant:"soon",children:"Coming soon"})]})]}),(0,xe.jsxs)(ae,{children:[(0,xe.jsx)(re,{type:"button","aria-label":"Edit product",onClick:e=>{e.preventDefault(),e.stopPropagation(),d(o),t(!0)},children:(0,xe.jsx)(te,{})}),(0,xe.jsx)(oe,{type:"button","aria-label":"Delete product",onClick:e=>{e.preventDefault(),e.stopPropagation(),s(o.id),l(!0)},children:(0,xe.jsx)(me,{})})]})]})})}const be=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  align-items: flex-start;
  align-content: flex-start;
  gap: 0;
  row-gap: 0;
  position: relative;
  padding-top: 40px;
  margin-top: 20px;
  width:${e=>"formbuilder"==e.activeTab?"100%":"60%"};
  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
  }
`,ye=(0,o.Ay)(Y.b6i)`
  font-size: 15px;
  cursor: pointer;

`,_e=o.Ay.div`
width: 100%;
height:30px;
display: flex;
align-items: center;
justify-content: space-between;

`,ve=o.Ay.button`
  /* width: 150px; */
  height: 20px;
  outline: none;
  border: 0;
  color: white;
  cursor: pointer;
  border-radius: 5px;
  background-color: ${t.Jn.mainColor};
  font-weight: 500;
  font-size: 10px;

`,je=(0,o.Ay)(Y._Dy)`
  position: absolute;
  left: 0;
  top: 0;
  font-size: 20px;
`,we=o.Ay.input`
  display: none;
`,Ae=o.Ay.div`
  width: 100%;
`,ke=o.Ay.div`
  width: 80%;
  flex-wrap: wrap;
  display: flex;
  align-content: flex-start;
`,$e=o.Ay.div`
  width: 25%;
  display: flex;
  justify-content: center;
  margin-top: 20px;
  @media (max-width: ${t.L8.sm}px) {
    width: 50%;
  }
`,Se=o.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  position: relative;

`,Ce=o.Ay.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 5px;


`,ze=o.Ay.div`
   width: 100%;
  height: 150px;
  background-color: transparent;
  border:1px solid  #1976d2;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap:10px;
  border-radius: 5px;
`,Me={width:"100%",mb:0,alignSelf:"stretch"},Ee=Me,Be={...Me,display:"flex",flexDirection:"column",border:"1px solid rgba(0, 0, 0, 0.23)",borderRadius:1,overflow:"hidden",minHeight:260,"&:focus-within":{borderColor:"primary.main"},"& .product-rich-text-content":{flex:1,display:"flex",flexDirection:"column",minHeight:200},"& .ProseMirror":{flex:1,minHeight:200,padding:"12px 14px",outline:"none",fontSize:"1rem",lineHeight:1.5,"&:focus":{outline:"none"},"& p.is-editor-empty:first-child::before":{content:"attr(data-placeholder)",float:"left",color:"rgba(0, 0, 0, 0.38)",pointerEvents:"none",height:0}}},De=o.Ay.p`
  /* align-self: flex-end; */
  margin-left: 20px;
  font-size: 13px;
  color: red;
`,Te=o.Ay.div`
  display: flex;
  flex-direction: row;
  gap:10px;
  justify-content: center;
  align-items: center;
`,Re=o.Ay.div`
padding: 10px;
border-radius: 5px;
background-color:${e=>e.activeTab==e.tab?t.Jn.mainColor:"null"};
color:${e=>e.activeTab==e.tab?"white":"black"};

`;var Le=n(63347),He=n(89418),qe=n(66746),Ie=n(97690),Fe=n(12655),Ne=n(82867),Ke=n(16029),Pe=n(96826),Oe=n(96285),Qe=n(26751),Je=n(90385),We=n(78755);const Ge=async e=>{try{var i,n;const a=Je.ix,o=new FormData,{EN:t,ENAR:d,AR:s}=pe,{Lang:l}=JSON.parse((0,ue.getCookie)("userInfo"));switch(console.log(e.en_price),l){case t:o.append("en_name",e.en_name),e.en_description&&o.append("en_description",e.en_description),o.append("en_price",e.en_price);break;case s:o.append("ar_name",e.ar_name),e.ar_description&&o.append("ar_description",e.ar_description),o.append("en_price",e.en_price);break;case d:o.append("en_name",e.en_name),e.en_description&&o.append("en_description",e.en_description),o.append("en_price",e.en_price),o.append("ar_name",e.ar_name),e.ar_description&&o.append("ar_description",e.ar_description)}o.append("restaurant_id",e.restaurant_id),o.append("category_id",e.category_id),e.images.forEach(((e,i)=>{o.append(`images[${i}][url]`,e.url),o.append(`images[${i}][file]`,e.file)})),o.append("priority",e.priority),o.append("product_code",e.product_code),o.append("discount",e.discount),o.append("cover_id",e.cover_id),o.append("form_json",e.form_json),o.append("new",e.new),o.append("square_dimension",e.square_dimension),o.append("hide",e.hide),o.append("out_of_stock",e.out_of_stock),"coming_soon"in e&&o.append("coming_soon",Boolean(e.coming_soon)),o.append("featured",e.featured),o.append("is_best_seller",e.is_best_seller),e.menu_visibility&&o.append("menu_visibility",e.menu_visibility),"delivery_price"in e&&o.append("delivery_price",null!==(i=e.delivery_price)&&void 0!==i?i:""),"macros"in e&&o.append("macros",null!==(n=e.macros)&&void 0!==n?n:"");return await r.A.post(a,o,{headers:{"Content-Type":"multipart/form-data",Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}},Ve=e=>{let{onSuccess:i,onError:n=(()=>{})}=e;const{error:a,mutate:r,isPending:o}=(0,We.n)({mutationFn:Ge,onSuccess:i,onError:n});return{isPending:o,error:a,handleApiCall:e=>r(e)}};var Ye=n(14447),Ze=n(78037),Ue=n(17714);const Xe=Ue.Ik().shape({en_name:Ue.Yj().required("Required field"),en_description:Ue.Yj().optional(),en_price:Ue.Yj().optional(),category_id:Ue.ai().required("Required field"),priority:Ue.ai().required("Required field"),cover_id:Ue.Yj().required("Required field"),menu_visibility:Ue.Yj().oneOf(["both","dine_in","delivery"]).optional(),delivery_price:Ue.Yj().optional().nullable()}),ei=Ue.Ik().shape({ar_name:Ue.Yj().required("Required field"),ar_description:Ue.Yj().optional(),category_id:Ue.ai().required("Required field"),priority:Ue.ai().required("Required field"),en_price:Ue.Yj().optional(),cover_id:Ue.Yj().required("Required field"),menu_visibility:Ue.Yj().oneOf(["both","dine_in","delivery"]).optional(),delivery_price:Ue.Yj().optional().nullable()}),ii=Ue.Ik().shape({ar_name:Ue.Yj().required("Required field"),ar_description:Ue.Yj().optional(),en_name:Ue.Yj().required("Required field"),en_description:Ue.Yj().optional(),en_price:Ue.Yj().optional(),category_id:Ue.ai().required("Required field"),priority:Ue.ai().required("Required field"),cover_id:Ue.Yj().required("Required field"),menu_visibility:Ue.Yj().oneOf(["both","dine_in","delivery"]).optional(),delivery_price:Ue.Yj().optional().nullable()});var ni=n(78336),ai=n(79192);const ri=e=>{let{onSuccess:i,restaurantId:n}=e;const{error:a,isLoading:o,status:t,data:d,refetch:s}=(0,ai.I)({queryFn:()=>(async e=>{try{const i=(0,Je.Wr)(e);return await r.A.get(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(n),retry:!1,queryKey:[`categories-${n}`],enabled:Boolean(n),onSuccess:i});return{error:a,isLoading:o,status:t,response:d,refetch:s}},oi=e=>{let{onSuccess:i,onError:n=(()=>{})}=e;const{error:a,mutate:o,isPending:t}=(0,We.n)({mutationFn:e=>(async(e,i)=>{try{var n,o;const a=(0,Je.RX)(e),t=new FormData,{EN:d,ENAR:s,AR:l}=pe,{Lang:c}=JSON.parse((0,ue.getCookie)("userInfo"));switch(c){case d:t.append("en_name",i.en_name),i.en_description&&t.append("en_description",i.en_description),t.append("en_price",i.en_price);break;case l:t.append("ar_name",i.ar_name),i.ar_description&&t.append("ar_description",i.ar_description),t.append("en_price",i.en_price);break;case s:t.append("en_name",i.en_name),i.en_description&&t.append("en_description",i.en_description),t.append("en_price",i.en_price),t.append("ar_name",i.ar_name),i.ar_description&&t.append("ar_description",i.ar_description)}return t.append("restaurant_id",i.restaurant_id),t.append("category_id",i.category_id),i.images.forEach(((e,i)=>{t.append(`images[${i}][url]`,e.url),t.append(`images[${i}][file]`,null===e||void 0===e?void 0:e.file),t.append(`images[${i}][isDeleted]`,e.isDeleted),t.append(`images[${i}][id]`,e.id)})),t.append("priority",i.priority),t.append("product_code",i.product_code),t.append("discount",i.discount),t.append("cover_id",i.cover_id),t.append("form_json",i.form_json),t.append("new",i.new),t.append("square_dimension",i.square_dimension),t.append("hide",i.hide),t.append("out_of_stock",i.out_of_stock),"coming_soon"in i&&t.append("coming_soon",Boolean(i.coming_soon)),t.append("featured",i.featured),t.append("is_best_seller",i.is_best_seller),i.menu_visibility&&t.append("menu_visibility",i.menu_visibility),"delivery_price"in i&&t.append("delivery_price",null!==(n=i.delivery_price)&&void 0!==n?n:""),"macros"in i&&t.append("macros",null!==(o=i.macros)&&void 0!==o?o:""),await r.A.put(a,t,{headers:{"Content-Type":"multipart/form-data",Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(e[0],e[1]),onSuccess:i,onError:n});return{isPending:t,error:a,handleApiCall:(e,i)=>o([e,i])}},ti=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:o}=(0,We.n)({mutationFn:e=>(async e=>{try{const i=(0,Je.kB)(e);return await r.A.delete(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(n){throw n}})(e),onSuccess:i});return{isPending:o,error:n,handleApiCall:e=>a(e)}};var di=n(49301),si=n(22163),li=n(51023),ci=n(71897),gi=n(64302),mi=n(27988),pi=n(85239),ui=n(38495),hi=n(48029),xi=n(20780),fi=n(74692),bi=n(6943),yi=n(2052),_i=n(15807),vi=n(46521),ji=n(40207),wi=n(77722),Ai=n(62189),ki=n(6602);function $i(){return(0,xe.jsx)(vi.A,{flexItem:!0,orientation:"vertical",sx:{mx:.25,alignSelf:"stretch",borderColor:"divider"}})}function Si(e){let{value:i,onChange:n,placeholder:r,documentDir:o="ltr",sx:t}=e;const d=(0,a.useRef)(null!==i&&void 0!==i?i:""),[,s]=(0,a.useReducer)((e=>e+1),0),l=(0,ci.hG)({extensions:[gi.A.configure({heading:{levels:[2,3]}}),mi.A,ui.A,hi.A,xi.Ay.configure({multicolor:!0}),pi.A.configure({types:["heading","paragraph"]}),fi.Ay.configure({openOnClick:!1,HTMLAttributes:{rel:"noopener noreferrer",target:"_blank"}}),bi.A,yi.A,_i.A.configure({placeholder:r||""})],content:i||"",editorProps:{attributes:{dir:o}},onUpdate:e=>{let{editor:i}=e;const a=i.getHTML();d.current=a,n(a)}});if((0,a.useEffect)((()=>{if(!l||l.isDestroyed)return;const e=null!==i&&void 0!==i?i:"";e!==d.current&&(d.current=e,l.commands.setContent(e,!1))}),[l,i]),(0,a.useEffect)((()=>{l&&!l.isDestroyed&&l.view.dom.setAttribute("dir",o)}),[l,o]),(0,a.useEffect)((()=>{if(!l||l.isDestroyed)return;const e=()=>s();return l.on("selectionUpdate",e),l.on("transaction",e),()=>{l.off("selectionUpdate",e),l.off("transaction",e)}}),[l]),!l)return null;return(0,xe.jsxs)(qe.A,{sx:t,children:[(0,xe.jsxs)(qe.A,{className:"product-rich-text-toolbar",sx:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:.25,py:.5,px:.5,borderBottom:"1px solid rgba(0, 0, 0, 0.12)",bgcolor:"action.hover"},onMouseDown:e=>e.preventDefault(),children:[(0,xe.jsx)(ji.A,{title:"Bold",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"bold",selected:l.isActive("bold"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleBold().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.ljE,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Italic",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"italic",selected:l.isActive("italic"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleItalic().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki._Me,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Underline",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"underline",selected:l.isActive("underline"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleUnderline().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.INR,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Strikethrough",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"strike",selected:l.isActive("strike"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleStrike().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.RPD,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Subscript",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"sub",selected:l.isActive("subscript"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleSubscript().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.xAi,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Superscript",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"sup",selected:l.isActive("superscript"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleSuperscript().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.OwI,{size:14})})})}),(0,xe.jsx)($i,{}),(0,xe.jsx)(ji.A,{title:"Heading 2",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"h2",selected:l.isActive("heading",{level:2}),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleHeading({level:2}).run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.UEl,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Heading 3",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"h3",selected:l.isActive("heading",{level:3}),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleHeading({level:3}).run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)("span",{style:{fontSize:12,fontWeight:700},children:"H3"})})})}),(0,xe.jsx)(ji.A,{title:"Paragraph",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"p",selected:l.isActive("paragraph")&&!l.isActive("heading"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().setParagraph().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.Wti,{size:14})})})}),(0,xe.jsx)($i,{}),(0,xe.jsx)(ji.A,{title:"Bullet list",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"bullet",selected:l.isActive("bulletList"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleBulletList().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.v5n,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Numbered list",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"ordered",selected:l.isActive("orderedList"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleOrderedList().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.lfF,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Quote",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"quote",selected:l.isActive("blockquote"),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().toggleBlockquote().run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.K9h,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Horizontal rule",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(Ai.A,{size:"small",onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().setHorizontalRule().run(),sx:{p:.5},children:(0,xe.jsx)(ki.iu5,{size:14})})})}),(0,xe.jsx)($i,{}),(0,xe.jsx)(ji.A,{title:"Align left",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"left",selected:l.isActive({textAlign:"left"}),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().setTextAlign("left").run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.E7i,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Align center",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"center",selected:l.isActive({textAlign:"center"}),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().setTextAlign("center").run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.qAe,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Align right",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"right",selected:l.isActive({textAlign:"right"}),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().setTextAlign("right").run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.v$9,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Justify",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"justify",selected:l.isActive({textAlign:"justify"}),onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().setTextAlign("justify").run(),sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.f08,{size:14})})})}),(0,xe.jsx)($i,{}),(0,xe.jsx)(ji.A,{title:"Link",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(wi.A,{size:"small",value:"link",selected:l.isActive("link"),onMouseDown:e=>e.preventDefault(),onClick:e=>{e.preventDefault();const i=l.getAttributes("link").href,n=window.prompt("URL",i||"https://");null!==n&&(""!==n?l.chain().focus().extendMarkRange("link").setLink({href:n}).run():l.chain().focus().extendMarkRange("link").unsetLink().run())},sx:{py:.25,px:.5,minWidth:32},children:(0,xe.jsx)(ki.AnD,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Remove link",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(Ai.A,{size:"small",onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().unsetLink().run(),sx:{p:.5},children:(0,xe.jsx)(ki.fSB,{size:14})})})}),(0,xe.jsx)(ji.A,{title:"Text color",children:(0,xe.jsx)("span",{children:(0,xe.jsxs)(Ai.A,{size:"small",component:"label",sx:{p:.5,overflow:"hidden"},children:[(0,xe.jsx)(qe.A,{component:"input",type:"color",value:l.getAttributes("textStyle").color||"#000000",onInput:e=>l.chain().focus().setColor(e.target.value).run(),sx:{position:"absolute",opacity:0,width:0,height:0}}),(0,xe.jsx)(qe.A,{sx:{width:18,height:18,borderRadius:.5,border:"1px solid",borderColor:"divider",bgcolor:l.getAttributes("textStyle").color||"transparent"}})]})})}),(0,xe.jsx)(ji.A,{title:"Highlight",children:(0,xe.jsx)("span",{children:(0,xe.jsxs)(Ai.A,{size:"small",component:"label",sx:{p:.5,overflow:"hidden"},children:[(0,xe.jsx)(qe.A,{component:"input",type:"color",defaultValue:"#fff176",onInput:e=>l.chain().focus().toggleHighlight({color:e.target.value}).run(),sx:{position:"absolute",opacity:0,width:0,height:0}}),(0,xe.jsx)(qe.A,{sx:{width:18,height:18,borderRadius:.5,border:"1px solid",borderColor:"divider",bgcolor:l.getAttributes("highlight").color||"#fff176"}})]})})}),(0,xe.jsx)($i,{}),(0,xe.jsx)(ji.A,{title:"Clear formatting",children:(0,xe.jsx)("span",{children:(0,xe.jsx)(Ai.A,{size:"small",onMouseDown:e=>e.preventDefault(),onClick:()=>l.chain().focus().clearNodes().unsetAllMarks().setParagraph().run(),sx:{p:.5},children:(0,xe.jsx)(ki.hlM,{size:14})})})})]}),(0,xe.jsx)(qe.A,{sx:{flex:1,minHeight:0},children:(0,xe.jsx)(ci.$Z,{editor:l,className:"product-rich-text-content"})})]})}var Ci=n(19366),zi=n(39244),Mi=n(80402),Ei=n(78298),Bi=n(96639),Di=n(68927),Ti=n(11727),Ri=n(49574),Li=n(81066),Hi=n(53422),qi=n(21589),Ii=n(51637);function Fi(e){var i;return Boolean((null===e||void 0===e||null===(i=e.builder)||void 0===i?void 0:i.enabled)&&"box"===e.builder.kind)}function Ni(e){return Boolean(e&&(e.source||e.boxPart))}function Ki(e){return((null===e||void 0===e?void 0:e.groups)||[]).filter(Ni)}function Pi(){const e=0===(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0);return{id:(0,li.A)(),labelEn:e?"Pizzas":"",labelAr:e?"\u0628\u064a\u062a\u0632\u0627":"",type:"multi",required:!0,max:null,count:e?3:1,items:[],boxPart:!0}}function Oi(e,i){const n=(e.groups||[]).filter((e=>!Ni(e))),a=[...i.map(Qi),...n],r={...e,groups:a};return a.length||delete r.groups,(0,Ti.s3)(r)}function Qi(e){if(!e.source)return e;const{boxPart:i,...n}=e;return n}function Ji(e){var i;return Math.min(6,Math.max(0,Math.floor(Number(null===e||void 0===e||null===(i=e.builder)||void 0===i?void 0:i.dips)||0)))}function Wi(e){return(0,Ti.yX)(null===e||void 0===e?void 0:e.boxPrice)}function Gi(e){return!0===(null===e||void 0===e?void 0:e.boxOnly)}function Vi(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(!Fi(e))return[];const n=Ki(e);if(!n.length)return["Add at least one part to the box."];const a=[];return n.forEach(((e,n)=>{var r;const o=e.labelEn||e.labelAr||`Part ${n+1}`;String(e.labelEn||e.labelAr||"").trim()||a.push(`Part ${n+1} needs a name.`),Number(e.count)>0||a.push(`"${o}" needs how many pieces go in the box.`),null!==(r=e.source)&&void 0!==r&&r.categoryId?i.length&&!i.some((i=>String(i.id)===String(e.source.categoryId)))&&a.push(`"${o}" is linked to a category that no longer exists.`):a.push(`"${o}" needs the category its choices come from.`)})),[...a,...Ui(e)]}function Yi(e){return((null===e||void 0===e?void 0:e.groups)||[]).filter((e=>!Ni(e)))}function Zi(e,i){const n=[...Ki(e).map(Qi),...i],a={...e,groups:n};return n.length||delete a.groups,(0,Ti.s3)(a)}function Ui(e){const i=[];return Yi(e).forEach(((e,n)=>{const a=e.labelEn||e.labelAr||`Extra choice ${n+1}`;String(e.labelEn||e.labelAr||"").trim()||i.push(`Extra choice ${n+1} needs a name.`),(e.items||[]).length||i.push(`"${a}" needs at least one option.`),(e.items||[]).some((e=>!String(e.labelEn||e.labelAr||"").trim()))&&i.push(`Every option in "${a}" needs a name.`)})),i}var Xi=n(33485);const en=10;const nn=(e,i)=>(i?e.ar_category||e.en_category:e.en_category||e.ar_category)||`#${e.id}`,an=(e,i)=>(i?e.ar_name||e.en_name:e.en_name||e.ar_name)||`#${e.id}`;function rn(e){var i,n,a,o;let{part:t,index:d,canRemove:s,categories:l,ownCategoryId:c,isAr:g,byItems:m,onPatch:p,onRemove:u}=e;const h=(null===(i=t.source)||void 0===i?void 0:i.categoryId)||"",{data:x,isLoading:f}=function(e){return(0,ai.I)({queryKey:["box-editor-products",e],queryFn:async()=>(await r.A.get((0,Je.R5)(e))).data,enabled:Boolean(e),staleTime:6e4,retry:!1})}(h),b=Array.isArray(x)?x.filter((e=>!e.is_deleted)):[],y=new Set(((null===(n=t.source)||void 0===n?void 0:n.exclude)||[]).map(String)),_=l.filter((e=>String(e.id)!==String(c))),v=b.filter((e=>!y.has(String(e.id))&&!e.hide)),j=(null===(a=t.source)||void 0===a?void 0:a.also)||[];return(0,xe.jsxs)(qe.A,{sx:{p:1.5,borderRadius:2,bgcolor:"action.hover",border:"1px solid",borderColor:"divider"},children:[(0,xe.jsxs)(Bi.A,{direction:"row",alignItems:"center",justifyContent:"space-between",sx:{mb:1},children:[(0,xe.jsx)(Ei.A,{variant:"subtitle2",fontWeight:700,children:g?`\u0627\u0644\u062c\u0632\u0621 ${d+1}`:`Part ${d+1}`}),s&&(0,xe.jsx)(Ai.A,{size:"small",color:"error","aria-label":"remove part",onClick:u,children:(0,xe.jsx)(Ci.qbC,{size:14})})]}),(0,xe.jsxs)(Le.Ay,{container:!0,spacing:1.5,children:[(0,xe.jsx)(Le.Ay,{item:!0,xs:12,sm:6,md:3,children:(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,label:g?"\u0627\u0644\u0627\u0633\u0645 (\u0625\u0646\u062c\u0644\u064a\u0632\u064a)":"Name (English)",placeholder:"Pizzas",value:t.labelEn,onChange:e=>p({labelEn:e.target.value})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,sm:6,md:3,children:(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,label:g?"\u0627\u0644\u0627\u0633\u0645 (\u0639\u0631\u0628\u064a)":"Name (Arabic)",placeholder:"\u0628\u064a\u062a\u0632\u0627",value:t.labelAr,onChange:e=>p({labelAr:e.target.value})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:6,sm:4,md:2,children:(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,type:"number",label:g?"\u0627\u0644\u0639\u062f\u062f \u0641\u064a \u0627\u0644\u0639\u0644\u0628\u0629":"How many",inputProps:{min:1,max:12,step:1},value:null!==(o=t.count)&&void 0!==o?o:"",onChange:e=>p({count:""===e.target.value?"":Math.min(12,Math.max(1,Math.floor(Number(e.target.value)||1)))})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:6,sm:8,md:4,children:(0,xe.jsxs)(Li.A,{size:"small",exclusive:!0,fullWidth:!0,value:"rect"===t.shape?"rect":"round",onChange:(e,i)=>i&&p({shape:i}),"aria-label":"spot shape",children:[(0,xe.jsx)(wi.A,{value:"round",sx:{textTransform:"none"},children:g?"\u062f\u0627\u0626\u0631\u064a (\u0628\u064a\u062a\u0632\u0627)":"Round (pizza)"}),(0,xe.jsx)(wi.A,{value:"rect",sx:{textTransform:"none"},children:g?"\u0637\u0648\u064a\u0644 (\u0633\u0627\u0646\u062f\u0648\u064a\u0634)":"Long (sandwich)"})]})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsxs)(Ie.A,{size:"small",fullWidth:!0,children:[(0,xe.jsx)(R.A,{children:g?"\u0627\u0644\u062e\u064a\u0627\u0631\u0627\u062a \u0645\u0646 \u0641\u0626\u0629":"Choices come from category"}),(0,xe.jsxs)(T.A,{label:g?"\u0627\u0644\u062e\u064a\u0627\u0631\u0627\u062a \u0645\u0646 \u0641\u0626\u0629":"Choices come from category",value:h,onChange:e=>p({categoryId:e.target.value?Number(e.target.value):null}),children:[(0,xe.jsx)(Fe.A,{value:"",children:(0,xe.jsx)("em",{children:g?"\u0627\u062e\u062a\u0631 \u0641\u0626\u0629":"Choose a category"})}),_.map((e=>(0,xe.jsx)(Fe.A,{value:e.id,children:nn(e,g)},e.id)))]})]})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(Hi.A,{multiple:!0,size:"small",disabled:!h,loading:f,options:b,getOptionLabel:e=>an(e,g),isOptionEqualToValue:(e,i)=>String(e.id)===String(i.id),value:b.filter((e=>y.has(String(e.id)))),onChange:(e,i)=>p({exclude:i.map((e=>Number(e.id)))}),renderInput:e=>(0,xe.jsx)(He.A,{...e,label:g?"\u0627\u0633\u062a\u0628\u0639\u0627\u062f \u0645\u0646\u062a\u062c\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)":"Leave out (optional)"})})}),""!==h&&(0,xe.jsxs)(Le.Ay,{item:!0,xs:12,children:[(0,xe.jsx)(Hi.A,{multiple:!0,size:"small",options:_.filter((e=>String(e.id)!==String(h))),getOptionLabel:e=>nn(e,g),isOptionEqualToValue:(e,i)=>String(e.id)===String(i.id),value:j.map((e=>_.find((i=>String(i.id)===String(e.categoryId))))).filter(Boolean),onChange:(e,i)=>p({also:i.map((e=>j.find((i=>String(i.categoryId)===String(e.id)))||{categoryId:Number(e.id)}))}),renderInput:e=>(0,xe.jsx)(He.A,{...e,label:g?"\u0623\u064a\u0636\u0627\u064b \u0645\u0646 \u0641\u0626\u0627\u062a \u0623\u062e\u0631\u0649 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)":"Also from other categories (optional)",helperText:g?"\u0643\u0644 \u0645\u0643\u0627\u0646 \u0641\u064a \u0627\u0644\u0639\u0644\u0628\u0629 \u064a\u0642\u0628\u0644 \u0645\u0646\u062a\u062c\u0627\u064b \u0645\u0646 \u0623\u064a \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0641\u0626\u0627\u062a\u060c \u0645\u062b\u0644\u0627\u064b \u0628\u064a\u062a\u0632\u0627 \u0623\u0648 \u0628\u0627\u0646\u0648\u0632\u0648.":"Each spot takes a product from any of these categories, e.g. a pizza or a panuozzo."})}),j.map((e=>{const i=_.find((i=>String(i.id)===String(e.categoryId)));return(0,xe.jsxs)(Bi.A,{direction:"row",alignItems:"center",spacing:1,sx:{mt:1},children:[(0,xe.jsx)(Ei.A,{variant:"body2",sx:{minWidth:120},children:i?nn(i,g):`#${e.categoryId}`}),(0,xe.jsxs)(Li.A,{size:"small",exclusive:!0,value:"rect"===e.shape?"rect":"round",onChange:(i,n)=>n&&p({also:j.map((i=>i===e?"rect"===n?{categoryId:i.categoryId,shape:"rect"}:{categoryId:i.categoryId}:i))}),"aria-label":"shape in the box",children:[(0,xe.jsx)(wi.A,{value:"round",sx:{textTransform:"none"},children:g?"\u062f\u0627\u0626\u0631\u064a":"Round"}),(0,xe.jsx)(wi.A,{value:"rect",sx:{textTransform:"none"},children:g?"\u0637\u0648\u064a\u0644":"Long"})]})]},e.categoryId)}))]})]}),""!==h&&!f&&(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",display:"block",sx:{mt:1},children:v.length?`${g?"\u064a\u062e\u062a\u0627\u0631 \u0627\u0644\u0632\u0628\u0648\u0646 \u0645\u0646":"Customers choose from"}: ${v.map((e=>{const i=(0,Xi.Gl)(e);return m?`${an(e,g)} (${null==i?g?"\u0628\u062f\u0648\u0646 \u0633\u0639\u0631":"no box price":i})`:an(e,g)})).join(", ")}`:g?"\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0646\u062a\u062c\u0627\u062a \u0638\u0627\u0647\u0631\u0629 \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u0626\u0629.":"This category has no visible products yet."}),m&&!f&&v.some((e=>null==(0,Xi.Gl)(e)))&&(0,xe.jsx)(qi.A,{severity:"warning",sx:{mt:1},children:g?'\u0628\u0639\u0636 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0628\u062f\u0648\u0646 "\u0627\u0644\u0633\u0639\u0631 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628\u0629"\u060c \u0641\u062a\u064f\u062d\u0633\u0628 \u0645\u062c\u0627\u0646\u0627\u064b. \u0623\u0636\u0641\u0647 \u0645\u0646 \u062e\u064a\u0627\u0631\u0627\u062a \u0643\u0644 \u0645\u0646\u062a\u062c.':'Some products have no "Price inside a box", so they count as free. Set it in each product\'s options.'})]})}function on(e){var i;let{group:n,index:a,isAr:r,onPatch:o,onItem:t,onRemove:d}=e;return(0,xe.jsxs)(qe.A,{sx:{p:1.5,borderRadius:2,bgcolor:"action.hover",border:"1px solid",borderColor:"divider"},children:[(0,xe.jsxs)(Bi.A,{direction:"row",alignItems:"center",justifyContent:"space-between",sx:{mb:1},children:[(0,xe.jsx)(Ei.A,{variant:"subtitle2",fontWeight:700,children:r?`\u0627\u062e\u062a\u064a\u0627\u0631 \u0625\u0636\u0627\u0641\u064a ${a+1}`:`Extra choice ${a+1}`}),(0,xe.jsx)(Ai.A,{size:"small",color:"error","aria-label":"remove extra choice",onClick:d,children:(0,xe.jsx)(Ci.qbC,{size:14})})]}),(0,xe.jsxs)(Le.Ay,{container:!0,spacing:1.5,children:[(0,xe.jsx)(Le.Ay,{item:!0,xs:12,sm:6,md:4,children:(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,label:r?"\u0627\u0644\u0627\u0633\u0645 (\u0625\u0646\u062c\u0644\u064a\u0632\u064a)":"Name (English)",placeholder:"Dips",value:n.labelEn,onChange:e=>o({labelEn:e.target.value})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,sm:6,md:4,children:(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,label:r?"\u0627\u0644\u0627\u0633\u0645 (\u0639\u0631\u0628\u064a)":"Name (Arabic)",placeholder:"\u0635\u0644\u0635\u0627\u062a",value:n.labelAr,onChange:e=>o({labelAr:e.target.value})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:6,md:2,children:(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,type:"number",label:r?"\u062d\u062a\u0649 (\u0639\u062f\u062f)":"Pick up to",inputProps:{min:1,max:20,step:1},value:null!==(i=n.max)&&void 0!==i?i:"",helperText:n.max?"":r?"\u0628\u062f\u0648\u0646 \u062d\u062f":"No limit",onChange:e=>o({max:""===e.target.value?"":Math.max(1,Math.floor(Number(e.target.value)||1))})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:6,md:2,children:(0,xe.jsx)(Pe.A,{sx:{mt:.5},control:(0,xe.jsx)(Ii.A,{size:"small",checked:Boolean(n.required),onChange:e=>o({required:e.target.checked})}),label:r?"\u0625\u0644\u0632\u0627\u0645\u064a":"Required"})})]}),(0,xe.jsxs)(Bi.A,{spacing:1,sx:{mt:1.5},children:[(n.items||[]).map((e=>{var i;return(0,xe.jsxs)(Bi.A,{direction:{xs:"column",sm:"row"},spacing:1,alignItems:{sm:"center"},children:[(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,label:r?"\u0627\u0644\u062e\u064a\u0627\u0631 (\u0625\u0646\u062c\u0644\u064a\u0632\u064a)":"Option (English)",value:e.labelEn,onChange:i=>t({id:e.id,labelEn:i.target.value})}),(0,xe.jsx)(He.A,{size:"small",fullWidth:!0,label:r?"\u0627\u0644\u062e\u064a\u0627\u0631 (\u0639\u0631\u0628\u064a)":"Option (Arabic)",value:e.labelAr,onChange:i=>t({id:e.id,labelAr:i.target.value})}),(0,xe.jsx)(He.A,{size:"small",type:"number",sx:{minWidth:120},label:r?"\u0633\u0639\u0631 \u0625\u0636\u0627\u0641\u064a":"Extra price",inputProps:{step:"0.01",min:0},value:null!==(i=e.priceModifier)&&void 0!==i?i:"",onChange:i=>t({id:e.id,priceModifier:""===i.target.value?"":parseFloat(i.target.value)||0})}),(0,xe.jsx)(Ai.A,{size:"small",color:"error","aria-label":"remove option",onClick:()=>t({remove:e.id}),children:(0,xe.jsx)(Ci.qbC,{size:13})})]},e.id)})),(0,xe.jsx)(Di.A,{startIcon:(0,xe.jsx)(Ci.OiG,{size:12}),size:"small",sx:{alignSelf:"flex-start"},onClick:()=>t("add"),children:r?"\u0625\u0636\u0627\u0641\u0629 \u062e\u064a\u0627\u0631":"Add option"})]})]})}function tn(e){var i;let{options:n,onChange:a,categories:r=[],ownCategoryId:o,templateId:t,isAr:d}=e;const s=Fi(n),l=Number(t)===en;if(!l&&!s)return null;const c=function(e){var i;return"items"===(null===e||void 0===e||null===(i=e.builder)||void 0===i?void 0:i.priceBy)}(n),g=Ki(n),m=Yi(n),p=s?Vi(n,r):[],u=g.reduce(((e,i)=>e+(Number(i.count)||0)),0);return(0,xe.jsxs)(qe.A,{sx:{p:2,mb:2,borderRadius:2,border:"1px solid",borderColor:s?"primary.main":"divider",bgcolor:"background.paper"},children:[(0,xe.jsxs)(Bi.A,{direction:{xs:"column",sm:"row"},justifyContent:"space-between",alignItems:{sm:"center"},spacing:1,children:[(0,xe.jsxs)(qe.A,{children:[(0,xe.jsx)(Ei.A,{fontWeight:600,variant:"subtitle1",children:d?"\u0627\u0635\u0646\u0639 \u0639\u0644\u0628\u062a\u0643":"Build your box"}),(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",display:"block",children:d?"\u0627\u0644\u0632\u0628\u0648\u0646 \u064a\u0645\u0644\u0623 \u0627\u0644\u0639\u0644\u0628\u0629 \u0628\u0645\u0646\u062a\u062c\u0627\u062a \u0645\u0646 \u0641\u0626\u0629 \u0623\u062e\u0631\u0649. "+(c?"\u0633\u0639\u0631 \u0627\u0644\u0639\u0644\u0628\u0629 = \u0633\u0639\u0631 \u0627\u0644\u0645\u0646\u062a\u062c + \u0645\u062c\u0645\u0648\u0639 \u0645\u0627 \u0628\u062f\u0627\u062e\u0644\u0647\u0627.":"\u0633\u0639\u0631 \u0627\u0644\u0639\u0644\u0628\u0629 \u0647\u0648 \u0633\u0639\u0631 \u0627\u0644\u0645\u0646\u062a\u062c."):"Customers fill the box with products from another category. "+(c?"Box price = this product's price + the sum of what's inside.":"The box price is this product's price.")})]}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Ii.A,{checked:s,onChange:e=>a(e.target.checked?function(e){const i=Ki(e);return Oi({...e,builder:{...e.builder||{},enabled:!0,kind:"box"}},i.length?i:[Pi(0)])}(n):function(e){var i;const n={...e};return"box"===(null===(i=n.builder)||void 0===i?void 0:i.kind)&&delete n.builder,Oi(n,[])}(n))}),label:d?"\u0647\u0630\u0627 \u0627\u0644\u0645\u0646\u062a\u062c \u0639\u0644\u0628\u0629":"This product is a box"})]}),s&&!l&&(0,xe.jsx)(qi.A,{severity:"warning",sx:{mt:1.5},children:d?"\u0627\u0644\u0639\u0644\u0628 \u062a\u0638\u0647\u0631 \u0641\u0642\u0637 \u0641\u064a \u0642\u0627\u0644\u0628 Pizza Box (10). \u0641\u064a \u0627\u0644\u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0623\u062e\u0631\u0649 \u0644\u0627 \u064a\u0645\u0643\u0646 \u0637\u0644\u0628 \u0647\u0630\u0627 \u0627\u0644\u0645\u0646\u062a\u062c.":"Boxes only work in the Pizza Box theme (10). In other themes this product can't be ordered."}),!s&&l&&(0,xe.jsxs)(Bi.A,{direction:{xs:"column",sm:"row"},spacing:2,alignItems:{sm:"center"},sx:{mt:1.5},children:[(0,xe.jsx)(He.A,{size:"small",type:"number",sx:{width:200},label:d?"\u0627\u0644\u0633\u0639\u0631 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628\u0629":"Price inside a box",inputProps:{min:0,step:"0.01"},value:null!==(i=Wi(n))&&void 0!==i?i:"",onChange:e=>a(function(e,i){const n={...e},a=(0,Ti.yX)(i);return null==a?delete n.boxPrice:n.boxPrice=a,n}(n,e.target.value))}),(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",children:d?"\u064a\u064f\u0633\u062a\u0639\u0645\u0644 \u0639\u0646\u062f\u0645\u0627 \u064a\u062e\u062a\u0627\u0631 \u0627\u0644\u0632\u0628\u0648\u0646 \u0647\u0630\u0627 \u0627\u0644\u0645\u0646\u062a\u062c \u062f\u0627\u062e\u0644 \u0639\u0644\u0628\u0629 \u0633\u0639\u0631\u0647\u0627 \u062d\u0633\u0628 \u0645\u062d\u062a\u0648\u0627\u0647\u0627 (\u0645\u062b\u0644\u0627\u064b \u0645\u064a\u0646\u064a \u0628\u064a\u062a\u0632\u0627). \u0627\u062a\u0631\u0643\u0647 \u0641\u0627\u0631\u063a\u0627\u064b \u0625\u0646 \u0644\u0645 \u064a\u0643\u0646 \u064a\u062f\u062e\u0644 \u0641\u064a \u0639\u0644\u0628\u0629.":"Used when a customer picks this item inside a box priced by what's inside (e.g. a mini pizza). Leave empty if it never goes in a box."})]}),!s&&l&&(0,xe.jsx)(Pe.A,{sx:{mt:1},control:(0,xe.jsx)(Ii.A,{checked:Gi(n),onChange:e=>a(function(e,i){const n={...e};return i?n.boxOnly=!0:delete n.boxOnly,n}(n,e.target.checked))}),label:d?"\u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628 \u0641\u0642\u0637 (\u0644\u0627 \u064a\u0638\u0647\u0631 \u0648\u062d\u062f\u0647 \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629)":"Only inside boxes (not shown on its own in the menu)"}),s&&(0,xe.jsxs)(Bi.A,{spacing:1.5,sx:{mt:2},children:[(0,xe.jsxs)(qe.A,{children:[(0,xe.jsx)(Ei.A,{variant:"subtitle2",fontWeight:700,sx:{mb:.75},children:d?"\u0633\u0639\u0631 \u0627\u0644\u0639\u0644\u0628\u0629":"Box price"}),(0,xe.jsxs)(Li.A,{size:"small",exclusive:!0,value:c?"items":"fixed",onChange:(e,i)=>i&&a(function(e,i){const n={...e.builder||{}};return i?n.priceBy="items":delete n.priceBy,{...e,builder:n}}(n,"items"===i)),"aria-label":"box price",children:[(0,xe.jsx)(wi.A,{value:"fixed",sx:{textTransform:"none"},children:d?"\u0633\u0639\u0631 \u062b\u0627\u0628\u062a (\u0633\u0639\u0631 \u0627\u0644\u0645\u0646\u062a\u062c)":"Fixed (this product's price)"}),(0,xe.jsx)(wi.A,{value:"items",sx:{textTransform:"none"},children:d?"\u062d\u0633\u0628 \u0645\u0627 \u0628\u062f\u0627\u062e\u0644\u0647\u0627":"Sum of what's inside"})]}),c&&(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",display:"block",sx:{mt:.75},children:d?'\u0643\u0644 \u0645\u0646\u062a\u062c \u064a\u064f\u062d\u0633\u0628 \u0628\u0640"\u0627\u0644\u0633\u0639\u0631 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628\u0629" \u0627\u0644\u0645\u062d\u062f\u062f \u0641\u064a \u062e\u064a\u0627\u0631\u0627\u062a\u0647. \u0633\u0639\u0631 \u0647\u0630\u0627 \u0627\u0644\u0645\u0646\u062a\u062c \u064a\u064f\u0636\u0627\u0641 \u0643\u0631\u0633\u0645 \u062b\u0627\u0628\u062a (\u0636\u0639 \u0660 \u0625\u0646 \u0644\u0645 \u064a\u0643\u0646 \u0647\u0646\u0627\u0643 \u0631\u0633\u0645).':'Each item counts at the "Price inside a box" set in its own options. This product\'s price is added as a fixed fee (set it to 0 for none).'})]}),g.map(((e,i)=>(0,xe.jsx)(rn,{part:e,index:i,canRemove:g.length>1,categories:r,ownCategoryId:o,isAr:d,byItems:c,onPatch:i=>a(function(e,i,n){return Oi(e,Ki(e).map((e=>{if(e.id!==i)return e;const a={...e};if("labelEn"in n&&(a.labelEn=n.labelEn),"labelAr"in n&&(a.labelAr=n.labelAr),"count"in n&&(a.count=n.count),"shape"in n&&("rect"===n.shape?a.shape="rect":delete a.shape),"categoryId"in n){var r;const i=((null===(r=e.source)||void 0===r?void 0:r.also)||[]).filter((e=>String(e.categoryId)!==String(n.categoryId)));a.source=n.categoryId?{categoryId:n.categoryId,...i.length?{also:i}:{}}:null,a.source||(a.boxPart=!0)}if("also"in n&&a.source){const e=(n.also||[]).filter((e=>e&&e.categoryId&&String(e.categoryId)!==String(a.source.categoryId))),{also:i,...r}=a.source;a.source=e.length?{...r,also:e}:r}return"exclude"in n&&a.source&&(a.source={...a.source,exclude:n.exclude}),a.source||(a.boxPart=!0),a})))}(n,e.id,i)),onRemove:()=>a(function(e,i){return Oi(e,Ki(e).filter((e=>e.id!==i)))}(n,e.id))},e.id))),(0,xe.jsxs)(Bi.A,{direction:"row",spacing:2,alignItems:"center",flexWrap:"wrap",children:[(0,xe.jsx)(Di.A,{startIcon:(0,xe.jsx)(Ci.OiG,{size:14}),variant:"outlined",size:"small",onClick:()=>a(function(e){const i=Ki(e);return Oi(e,[...i,Pi(i.length)])}(n)),children:d?"\u0625\u0636\u0627\u0641\u0629 \u062c\u0632\u0621":"Add a part"}),(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",children:d?`${u} \u0642\u0637\u0639 \u0641\u064a \u0627\u0644\u0639\u0644\u0628\u0629. \u0645\u062b\u0627\u0644: \u062c\u0632\u0621 "\u0628\u064a\u062a\u0632\u0627" \xd72 \u0645\u0646 \u0641\u0626\u0629 \u0627\u0644\u0628\u064a\u062a\u0632\u0627 + \u062c\u0632\u0621 "\u0628\u0627\u0646\u0648\u0632\u0648" \xd71 \u0637\u0648\u064a\u0644.`:`${u} pieces in the box. Example: "Pizzas" \xd72 from your pizza category + "Panuozzo" \xd71, long.`})]}),(0,xe.jsxs)(Bi.A,{direction:{xs:"column",sm:"row"},spacing:2,alignItems:{sm:"center"},sx:{pt:1},children:[(0,xe.jsx)(He.A,{size:"small",type:"number",sx:{width:200},label:d?"\u0635\u0644\u0635\u0627\u062a \u0641\u064a \u0643\u0644 \u0639\u0644\u0628\u0629":"Dips in every box",inputProps:{min:0,max:6,step:1},value:Ji(n),onChange:e=>a(function(e,i){const n={...e.builder||{}},a=Math.min(6,Math.max(0,Math.floor(Number(i)||0)));return a?n.dips=a:delete n.dips,{...e,builder:n}}(n,e.target.value))}),(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",children:d?"\u062a\u064f\u0642\u062f\u064e\u0651\u0645 \u062f\u0627\u0626\u0645\u0627\u064b \u0645\u0639 \u0627\u0644\u0639\u0644\u0628\u0629 \u0648\u062a\u0638\u0647\u0631 \u062f\u0627\u062e\u0644\u0647\u0627. \u0644\u064a\u0633\u062a \u0627\u062e\u062a\u064a\u0627\u0631\u0627\u064b \u0644\u0644\u0632\u0628\u0648\u0646. \u0660 = \u0628\u062f\u0648\u0646.":"Always served with the box and drawn inside it. Not a choice for the customer. 0 = none."})]}),(0,xe.jsxs)(qe.A,{sx:{pt:1},children:[(0,xe.jsx)(Ei.A,{variant:"subtitle2",fontWeight:700,children:d?"\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0625\u0636\u0627\u0641\u064a\u0629 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628\u0629":"Extra choices in the box"}),(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",display:"block",children:d?"\u0645\u062b\u0644\u0627: \u0627\u0644\u0635\u0644\u0635\u0627\u062a \u2014 \u0627\u062e\u062a\u0631 \u062d\u062a\u0649 \u0663. \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0625\u0636\u0627\u0641\u064a \u064a\u064f\u0636\u0627\u0641 \u0625\u0644\u0649 \u0633\u0639\u0631 \u0627\u0644\u0639\u0644\u0628\u0629.":"For example Dips: pick up to 3. An extra price is added to the box price."})]}),m.map(((e,i)=>(0,xe.jsx)(on,{group:e,index:i,isAr:d,onPatch:i=>a(function(e,i,n){return Zi(e,Yi(e).map((e=>e.id===i?{...e,...n}:e)))}(n,e.id,i)),onItem:i=>a(function(e,i,n){return Zi(e,Yi(e).map((e=>{if(e.id!==i)return e;let a=e.items||[];return a="add"===n?[...a,{labelEn:"",labelAr:"",priceModifier:0,maxQty:1}]:n.remove?a.filter((e=>e.id!==n.remove)):a.map((e=>e.id===n.id?{...e,...n}:e)),{...e,items:a}})))}(n,e.id,i)),onRemove:()=>a(function(e,i){return Zi(e,Yi(e).filter((e=>e.id!==i)))}(n,e.id))},e.id))),(0,xe.jsx)(Di.A,{startIcon:(0,xe.jsx)(Ci.OiG,{size:14}),variant:"outlined",size:"small",sx:{alignSelf:"flex-start"},onClick:()=>a(function(e){return Zi(e,[...Yi(e),{id:(0,li.A)(),labelEn:"",labelAr:"",type:"multi",required:!1,max:3,items:[]}])}(n)),children:d?"\u0625\u0636\u0627\u0641\u0629 \u0627\u062e\u062a\u064a\u0627\u0631 \u0625\u0636\u0627\u0641\u064a":"Add an extra choice"}),p.length>0&&(0,xe.jsx)(qi.A,{severity:"info",children:p.map((e=>(0,xe.jsx)("div",{children:e},e)))})]})]})}function dn(e,i,n){const a=[...e],r=i+n;return r<0||r>=a.length?e:([a[i],a[r]]=[a[r],a[i]],a)}function sn(e){const i=(0,Ti.xC)(e);return"v2"===i.kind?(0,Ti.s3)(i.data):"legacy"===i.kind?(0,Ri.Oz)(i.data):(0,Ti.yu)()}function ln(e){let{value:i,onChange:n,languageHint:a="en",box:r}=e;const o=(0,Ti.s3)(i||(0,Ti.yu)()),t=(e,i)=>{n((0,Ti.s3)({...o,[e]:i}))},d="ar"===a,s=Boolean(r)&&10===Number(r.templateId)&&!Fi(o)||(o.addons||[]).some((e=>null!=e.boxPriceModifier));return(0,xe.jsxs)(xe.Fragment,{children:[r&&(0,xe.jsx)(qe.A,{sx:{width:"100%",maxWidth:1320,mx:"auto",pt:1},children:(0,xe.jsx)(tn,{options:o,onChange:n,categories:r.categories||[],ownCategoryId:r.ownCategoryId,templateId:r.templateId,isAr:d})}),(0,xe.jsx)(Le.Ay,{container:!0,spacing:2,sx:{width:"100%",maxWidth:1320,mx:"auto",py:1,alignItems:"stretch"},children:[{key:"sizes",titleEn:"Size options",titleAr:"\u062e\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u062d\u062c\u0645",subtitleEn:"Customer picks one size. Enter each size\u2019s price (0 = same as product list price).",subtitleAr:"\u0633\u0639\u0631 \u0643\u0644 \u062d\u062c\u0645\u061b 0 = \u0633\u0639\u0631 \u0627\u0644\u0645\u0646\u062a\u062c \u0627\u0644\u0623\u0633\u0627\u0633\u064a.",priceField:!0},{key:"addons",titleEn:"Add-ons",titleAr:"\u0625\u0636\u0627\u0641\u0627\u062a",subtitleEn:"Extra items with optional price.",subtitleAr:"\u0625\u0636\u0627\u0641\u0627\u062a \u0628\u0633\u0639\u0631 \u0627\u062e\u062a\u064a\u0627\u0631\u064a.",priceField:!0},{key:"removals",titleEn:"Remove / customize",titleAr:"\u0625\u0632\u0627\u0644\u0629 / \u062a\u062e\u0635\u064a\u0635",subtitleEn:"e.g. No onions, No sauce (no extra charge).",subtitleAr:"\u0645\u062b\u0644\u0627: \u0628\u062f\u0648\u0646 \u0628\u0635\u0644 \u2014 \u0628\u062f\u0648\u0646 \u062a\u0643\u0644\u0641\u0629 \u0625\u0636\u0627\u0641\u064a\u0629.",priceField:!1}].map((e=>{const i=o[e.key]||[];return(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:4,children:(0,xe.jsxs)(qe.A,{sx:{height:"100%",display:"flex",flexDirection:"column",p:2,borderRadius:2,border:"1px solid",borderColor:"divider",bgcolor:"background.paper"},children:[(0,xe.jsx)(Ei.A,{fontWeight:600,variant:"subtitle1",gutterBottom:!0,children:d?e.titleAr:e.titleEn}),(0,xe.jsx)(Ei.A,{variant:"caption",color:"text.secondary",display:"block",sx:{mb:2},children:d?e.subtitleAr:e.subtitleEn}),(0,xe.jsxs)(Bi.A,{spacing:2,sx:{flex:1,minWidth:0},children:[i.map(((n,a)=>{var r,o;return(0,xe.jsx)(qe.A,{sx:{p:1.5,borderRadius:2,bgcolor:"action.hover",border:"1px solid",borderColor:"divider"},children:(0,xe.jsxs)(Bi.A,{direction:"column",spacing:1,alignItems:"stretch",children:[(0,xe.jsx)(He.A,{size:"small",label:d?"\u0627\u0644\u0627\u0633\u0645 (\u0625\u0646\u062c\u0644\u064a\u0632\u064a)":"Label (English)",value:n.labelEn,onChange:r=>{const o=[...i];o[a]={...n,labelEn:r.target.value},t(e.key,o)},fullWidth:!0}),(0,xe.jsx)(He.A,{size:"small",label:d?"\u0627\u0644\u0627\u0633\u0645 (\u0639\u0631\u0628\u064a)":"Label (Arabic)",value:n.labelAr,onChange:r=>{const o=[...i];o[a]={...n,labelAr:r.target.value},t(e.key,o)},fullWidth:!0}),e.priceField&&(0,xe.jsx)(He.A,{size:"small",type:"number",label:"sizes"===e.key?d?"\u0627\u0644\u0633\u0639\u0631":"Price":d?"\u0633\u0639\u0631 \u0625\u0636\u0627\u0641\u064a":"Extra price",value:null!==(r=n.priceModifier)&&void 0!==r?r:"",onChange:r=>{const o=r.target.value,d=[...i];d[a]={...n,priceModifier:""===o?"":parseFloat(o)||0},t(e.key,d)},fullWidth:!0,inputProps:{step:"0.01"}}),"addons"===e.key&&s&&(0,xe.jsx)(He.A,{size:"small",type:"number",label:d?"\u0627\u0644\u0633\u0639\u0631 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628\u0629":"Price inside a box",placeholder:d?"\u0641\u0627\u0631\u063a = \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u0641\u064a \u0627\u0644\u0639\u0644\u0628":"Empty = not offered in boxes",InputLabelProps:{shrink:!0},helperText:null==n.boxPriceModifier?d?"\u0641\u0627\u0631\u063a: \u0644\u0627 \u062a\u064f\u0639\u0631\u0636 \u062f\u0627\u062e\u0644 \u0627\u0644\u0639\u0644\u0628.":"Empty: not offered inside boxes.":d?"\u062a\u064f\u0639\u0631\u0636 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u0646\u062a\u062c \u062f\u0627\u062e\u0644 \u0639\u0644\u0628\u0629 \u0633\u0639\u0631\u0647\u0627 \u062d\u0633\u0628 \u0645\u062d\u062a\u0648\u0627\u0647\u0627.":"Offered on this item inside boxes priced by what's inside.",value:null!==(o=n.boxPriceModifier)&&void 0!==o?o:"",onChange:r=>{const o=r.target.value,d=[...i];d[a]={...n,boxPriceModifier:""===o?null:o},t(e.key,d)},fullWidth:!0,inputProps:{min:0,step:"0.01"}}),(0,xe.jsxs)(Bi.A,{direction:"row",spacing:.5,flexWrap:"wrap",children:[(0,xe.jsx)(Ai.A,{size:"small","aria-label":"move up",onClick:()=>t(e.key,dn(i,a,-1)),disabled:0===a,children:(0,xe.jsx)(Ci.uCC,{size:14})}),(0,xe.jsx)(Ai.A,{size:"small","aria-label":"move down",onClick:()=>t(e.key,dn(i,a,1)),disabled:a===i.length-1,children:(0,xe.jsx)(Ci.$TP,{size:14})}),(0,xe.jsx)(Ai.A,{size:"small",color:"error","aria-label":"delete",onClick:()=>t(e.key,i.filter(((e,i)=>i!==a))),children:(0,xe.jsx)(Ci.qbC,{size:14})})]})]})},n.id)})),(0,xe.jsx)(Di.A,{startIcon:(0,xe.jsx)(Ci.OiG,{size:14}),variant:"outlined",size:"small",onClick:()=>{const n=e.priceField?{labelEn:"",labelAr:"",priceModifier:""}:{labelEn:"",labelAr:""};t(e.key,[...i,{...n,id:void 0}])},sx:{alignSelf:"flex-start"},children:d?"\u0625\u0636\u0627\u0641\u0629 \u062e\u064a\u0627\u0631":"Add option"})]})]})},e.key)}))})]})}var cn=n(79185),gn=n(53174);function mn(e,i,n){const a=[...e],r=i+n;return r<0||r>=a.length?e:([a[i],a[r]]=[a[r],a[i]],a)}function pn(e){let{value:i,onChange:n,languageHint:a="en"}=e;const r=(0,gn.Nw)(i||(0,gn.l9)()),o="ar"===a,t=r.items,d=e=>n((0,gn.Nw)({...r,items:e})),s=(e,i,n)=>d(t.map(((a,r)=>r===e?{...a,[i]:n}:a)));return(0,xe.jsxs)(Le.Ay,{container:!0,spacing:1,sx:{marginTop:1},children:[(0,xe.jsxs)(Le.Ay,{item:!0,xs:12,children:[(0,xe.jsx)(Ei.A,{sx:{fontWeight:700,fontSize:15},children:o?"\u0627\u0644\u0642\u064a\u0645 \u0627\u0644\u063a\u0630\u0627\u0626\u064a\u0629":"Macros / Nutrition"}),(0,xe.jsx)(Ei.A,{sx:{fontSize:12,opacity:.7,marginBottom:1},children:o?"\u0627\u062e\u062a\u064a\u0627\u0631\u064a. \u0627\u062a\u0631\u0643\u0647 \u0641\u0627\u0631\u063a\u064b\u0627 \u0648\u0644\u0646 \u064a\u0638\u0647\u0631 \u0634\u064a\u0621 \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629.":"Optional. Leave empty and nothing shows on the menu. Pick one row to display as a badge on the product card."})]}),t.map(((e,i)=>(0,xe.jsx)(Le.Ay,{item:!0,xs:12,children:(0,xe.jsx)(qe.A,{sx:{border:"1px solid rgba(0,0,0,0.12)",borderRadius:"10px",padding:"10px"},children:(0,xe.jsxs)(Bi.A,{direction:"row",spacing:1,alignItems:"center",flexWrap:"wrap",useFlexGap:!0,children:[(0,xe.jsx)(He.A,{size:"small",label:o?"\u0627\u0644\u0627\u0633\u0645 (EN)":"Label (EN)",placeholder:"Calories",value:e.labelEn,onChange:e=>s(i,"labelEn",e.target.value),sx:{flex:"1 1 150px"}}),(0,xe.jsx)(He.A,{size:"small",label:o?"\u0627\u0644\u0627\u0633\u0645 (AR)":"Label (AR)",placeholder:"\u0633\u0639\u0631\u0627\u062a \u062d\u0631\u0627\u0631\u064a\u0629",value:e.labelAr,onChange:e=>s(i,"labelAr",e.target.value),sx:{flex:"1 1 150px"}}),(0,xe.jsx)(He.A,{size:"small",label:o?"\u0627\u0644\u0642\u064a\u0645\u0629":"Value",placeholder:"320",value:e.value,onChange:e=>s(i,"value",e.target.value),sx:{flex:"0 1 110px"}}),(0,xe.jsx)(He.A,{size:"small",label:o?"\u0627\u0644\u0648\u062d\u062f\u0629":"Unit",placeholder:"kcal",value:e.unit,onChange:e=>s(i,"unit",e.target.value),sx:{flex:"0 1 90px"}}),(0,xe.jsx)(ji.A,{title:o?"\u0625\u0638\u0647\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0628\u0637\u0627\u0642\u0629":"Show as badge on the product card",children:(0,xe.jsx)(cn.A,{size:"small",checked:Boolean(e.showOnCard),onChange:()=>(e=>d(t.map(((i,n)=>({...i,showOnCard:n===e})))))(i),inputProps:{"aria-label":"Show on card"}})}),(0,xe.jsx)(Ai.A,{size:"small",onClick:()=>d(mn(t,i,-1)),disabled:0===i,"aria-label":"Move up",children:(0,xe.jsx)(Ci.uCC,{size:13})}),(0,xe.jsx)(Ai.A,{size:"small",onClick:()=>d(mn(t,i,1)),disabled:i===t.length-1,"aria-label":"Move down",children:(0,xe.jsx)(Ci.$TP,{size:13})}),(0,xe.jsx)(Ai.A,{size:"small",color:"error",onClick:()=>d(t.filter(((e,n)=>n!==i))),"aria-label":"Remove",children:(0,xe.jsx)(Ci.qbC,{size:13})})]})})},e.id))),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,children:(0,xe.jsxs)(Bi.A,{direction:"row",spacing:1,flexWrap:"wrap",useFlexGap:!0,children:[(0,xe.jsx)(Di.A,{size:"small",variant:"outlined",startIcon:(0,xe.jsx)(Ci.OiG,{size:11}),onClick:()=>d([...t,{labelEn:"",labelAr:"",value:"",unit:"",showOnCard:!1}]),children:o?"\u0625\u0636\u0627\u0641\u0629 \u0642\u064a\u0645\u0629":"Add macro"}),t.some((e=>e.showOnCard))&&(0,xe.jsx)(Di.A,{size:"small",onClick:()=>d(t.map((e=>({...e,showOnCard:!1})))),children:o?"\u0628\u062f\u0648\u0646 \u0634\u0627\u0631\u0629":"No card badge"})]})})]})}function un(e){var i,n,r,o;let{setIsFormOpen:d,selectedProduct:s,refetchProducts:l,setSelectedProduct:c,userInformation:g}=e;const m=(0,si.jE)(),[p,u]=(0,a.useState)([]),[h,x]=(0,a.useState)(""),[f,b]=(0,a.useState)(null),[y,_]=(0,a.useState)(!1),[v,j]=(0,a.useState)(null===g||void 0===g?void 0:g.square_dimension),[w,A]=(0,a.useState)(!1),[k,$]=(0,a.useState)(!1),[S,C]=(0,a.useState)(!1),[z,M]=(0,a.useState)(!1),[E,B]=(0,a.useState)(!1),[D,L]=(0,a.useState)("both"),[H,q]=(0,a.useState)((()=>(0,Ti.yu)())),[I,F]=(0,a.useState)((()=>(0,gn.l9)())),[N,K]=(0,a.useState)("productinfo"),[P,O]=(0,a.useState)([]),Q=(0,a.useRef)(null),{AR:J,EN:W,ENAR:G}=pe,V=g.Lang===pe.AR?ei:g.Lang===pe.EN?Xe:ii,{register:Y,handleSubmit:Z,formState:U,setValue:X,getValues:ee,watch:ie}=(0,Qe.mN)({resolver:(0,Ye.t)(V),defaultValues:{discount:0,priority:1,product_code:0}});(0,a.useLayoutEffect)((()=>{var e;if(!p||!Array.isArray(p)||0===p.length)return;const i=p.filter((e=>!e.isDeleted));if(0===i.length)return;const n=null===(e=i[0])||void 0===e?void 0:e.id;n&&b((e=>{if(null!=e&&""!==e){const n=i.some((i=>i.id===e)),a="string"===typeof e&&i.some((i=>String(i.url).includes(String(e))));if(n||a)return X("cover_id",e),e}return X("cover_id",n),n}))}),[p]);const{handleApiCall:ne,isPending:ae}=Ve({onSuccess:()=>{c(null),l(),d(!1),m.resetQueries(["products"],{exact:!0})},onError:()=>{di.oR.error("Failed to add product !!")}}),{handleApiCall:re,isPending:oe}=ti({onSuccess:()=>{c(null),l(),d(!1)}}),{handleApiCall:te,isPending:de}=oi({onSuccess:()=>{c(null),d(!1),m.resetQueries(["products"],{exact:!0})},onError:()=>{di.oR.error("Failed to edit product !!")}}),{isLoading:se,response:le}=ri({onSuccess:()=>d(!1),restaurantId:g.restaurant_id});(0,a.useEffect)((()=>{se||O(le.data)}),[se]),(0,a.useEffect)((()=>{if(s){var e;if(g.Lang===W){const{en_name:e,en_description:i,en_price:n}=s;X("en_name",e),i&&X("en_description",i),X("en_price",n)}else if(g.Lang===J){const{ar_name:e,ar_description:i,en_price:n}=s;X("en_price",n),X("ar_name",e),i&&X("ar_description",i)}else{const{en_name:e,en_description:i,en_price:n,ar_name:a,ar_description:r}=s;X("en_name",e),i&&X("en_description",i),X("en_price",n),X("ar_name",a),r&&X("ar_description",r)}const n=s.images.map((e=>({url:e.url,isDeleted:!1,id:e.id})));u(n),X("images",n),X("category_id",s.category_id),X("priority",s.priority),X("product_code",s.product_code),X("discount",null!==(e=s.discount)&&void 0!==e?e:0),X("cover_id",s.cover_id);const a=sn(s.form_json);X("form_json",(0,Ti.nD)(a)),b(s.cover_id),q(a),F((i=s.macros,(0,gn.Rt)(i))),X("new",s.new),X("square_dimension",s.square_dimension),X("hide",s.hide),X("out_of_stock",s.out_of_stock),X("featured",s.featured),X("is_best_seller",s.is_best_seller),_(s.new),j(s.square_dimension),A(Boolean(s.hide)),$(Boolean(s.out_of_stock)),C(Boolean(s.coming_soon)),M(Boolean(s.featured)),B(Boolean(s.is_best_seller)),L(s.menu_visibility||"both"),X("menu_visibility",s.menu_visibility||"both"),X("delivery_price",s.delivery_price||"")}else q((0,Ti.yu)()),u([]),b(null),X("discount",0),L("both"),X("menu_visibility","both"),X("delivery_price","");var i}),[s]);const ce=e=>i=>{X(e,i)},ge=g.Lang===pe.EN||g.Lang===pe.ENAR,me=g.Lang===pe.AR||g.Lang===pe.ENAR,ue=[{name:"en_name",label:"English name",display:ge,type:"text",mui_type:"textfield"},{name:"ar_name",label:"Arabic name",display:me,type:"text",mui_type:"textfield"},{name:"en_description",label:"English description",display:ge,type:"text",mui_type:"textarea"},{name:"ar_description",label:"Arabic description",display:me,type:"text",mui_type:"textarea"},{name:"en_price",label:"en_price",display:ge||me,type:"number",mui_type:"textfield"}].filter((e=>{let{display:i}=e;return i}));return(0,xe.jsx)(xe.Fragment,{children:(0,xe.jsxs)(be,{activeTab:N,children:[(0,xe.jsx)(je,{onClick:()=>{c(null),d(!1),u(null),b(null)}}),(0,xe.jsxs)(Te,{children:[(0,xe.jsx)(Re,{activeTab:N,tab:"productinfo",onClick:()=>{K("productinfo")},children:"Product Details"}),(0,xe.jsx)(Re,{activeTab:N,tab:"formbuilder",onClick:()=>{K("formbuilder")},children:"Product options"}),(0,xe.jsx)(Re,{activeTab:N,tab:"macros",onClick:()=>{K("macros")},children:"Macros"})]}),"productinfo"==N?(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(we,{type:"file",ref:Q,onChange:async e=>{const i=e.target.files;if(!i||0===i.length)return;if(i.length+p.length>8)return void x("Limit 8 images");if(Array.from(i).some(Mi.zE))return void x(Mi.l3);let n=!1;for(const r of i)try{const e={maxSizeMB:.3,maxWidthOrHeight:1920,useWebWorker:!1},i=await(0,zi.A)(r,e),n=(0,li.A)(),a=new File([i],`${n}`,{type:i.type});u((e=>[...e,{url:URL.createObjectURL(r),isDeleted:!1,file:a,id:n}]))}catch(a){console.error("Error compressing image:",a),x("Error compressing image"),n=!0;break}n||x(""),e.target.value=null},multiple:!0}),(0,xe.jsxs)(ke,{children:[(0,xe.jsx)($e,{children:(0,xe.jsx)(Se,{children:(0,xe.jsxs)(ze,{onClick:()=>{Q.current.click()},children:["Upload Image",(0,xe.jsx)(Ci.OiG,{style:{fontSize:"20px"}})]})})}),p.map((e=>{let{url:i,isDeleted:n,id:a}=e;const r=i.includes("blob")?i:(0,he.V)(i);if(!n)return(0,xe.jsx)($e,{children:(0,xe.jsxs)(Se,{children:[(0,xe.jsx)(Ce,{src:r,alt:"Uploaded"}),(0,xe.jsxs)(_e,{children:[(0,xe.jsx)(ve,{onClick:()=>(e=>{let i;if(e.includes("blob")){const n=p.find((i=>i.url===e));i=null===n||void 0===n?void 0:n.id}else i=e.replace(/^\d+-/,"");b(i),X("cover_id",i)})(i),children:f===a||i.includes(f)?"Selected":"Select Cover"}),(0,xe.jsx)(ye,{onClick:()=>{(e=>{const i=p.find((i=>i.url===e));let n;(e.includes(f)||i.id===f)&&b(null),n=e.includes("blob")?p.filter((i=>i.url!==e)):p.map((i=>i.url===e?{...i,isDeleted:!0}:i)),u(n),X("images",n)})(i)}})]})]})})}))]}),(0,xe.jsx)(Ae,{children:(0,xe.jsx)(De,{children:h})}),(0,xe.jsxs)(Le.Ay,{container:!0,spacing:2,sx:{width:"100%",mb:2},children:[ue.map((e=>{var i,n,a,r,o,t;let{name:d,label:l,type:c,mui_type:g}=e;return"textfield"===g?(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(He.A,{label:l,name:d,variant:"outlined",...Y(d),fullWidth:!0,sx:Ee,type:c,error:!(0,Ze.isEmpty)(null===U||void 0===U||null===(n=U.errors)||void 0===n?void 0:n[d]),helperText:!(0,Ze.isEmpty)(null===U||void 0===U||null===(a=U.errors)||void 0===a?void 0:a[d])&&(null===(r=U.errors)||void 0===r?void 0:r[d].message)})},`${null!==(i=null===s||void 0===s?void 0:s.id)&&void 0!==i?i:"new"}-${d}`):(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(Si,{value:null!==(t=ie(d))&&void 0!==t?t:"",onChange:ce(d),placeholder:l,documentDir:d.includes("ar_")?"rtl":"ltr",sx:Be})},`${null!==(o=null===s||void 0===s?void 0:s.id)&&void 0!==o?o:"new"}-${d}`)})),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(He.A,{label:"Priority",name:"priority",variant:"outlined",...Y("priority"),fullWidth:!0,sx:Ee,error:!(0,Ze.isEmpty)(null===U||void 0===U||null===(i=U.errors)||void 0===i?void 0:i.priority),helperText:!(0,Ze.isEmpty)(null===U||void 0===U||null===(n=U.errors)||void 0===n?void 0:n.priority)&&"Required Field",type:"number",inputProps:{min:1}})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(He.A,{label:"Product_code",name:"product_code",variant:"outlined",...Y("product_code"),fullWidth:!0,sx:Ee,type:"number"})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(He.A,{label:"Discount",name:"discount",variant:"outlined",...Y("discount"),fullWidth:!0,sx:Ee,type:"number"})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(qe.A,{sx:Ee,children:(0,xe.jsxs)(Ie.A,{fullWidth:!0,children:[(0,xe.jsx)(R.A,{children:"Category"}),(0,xe.jsxs)(T.A,{label:"Category",...Y("category_id"),error:!(0,Ze.isEmpty)(null===U||void 0===U||null===(r=U.errors)||void 0===r?void 0:r.category_id),defaultValue:null===s||void 0===s?void 0:s.category_id,children:[(0,xe.jsx)(Fe.A,{value:0,children:"Offer"}),P.map((e=>{let{id:i,en_category:n,ar_category:a}=e;return(0,xe.jsx)(Fe.A,{value:i,children:g.Lang===pe.AR?a:n},i)}))]}),!(0,Ze.isEmpty)(null===U||void 0===U||null===(o=U.errors)||void 0===o?void 0:o.category_id)&&(0,xe.jsx)(Ne.A,{style:{color:"#d64241"},children:"Required field"})]})})}),(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(qe.A,{sx:Ee,children:(0,xe.jsxs)(Ie.A,{fullWidth:!0,children:[(0,xe.jsx)(R.A,{children:"Menu Availability"}),(0,xe.jsxs)(T.A,{label:"Menu Availability",value:D,onChange:e=>{L(e.target.value),X("menu_visibility",e.target.value)},children:[(0,xe.jsx)(Fe.A,{value:"both",children:"Both Menus"}),(0,xe.jsx)(Fe.A,{value:"dine_in",children:"Dine-In Only"}),(0,xe.jsx)(Fe.A,{value:"delivery",children:"Delivery Only"})]})]})})}),"dine_in"!==D&&(0,xe.jsx)(Le.Ay,{item:!0,xs:12,md:6,children:(0,xe.jsx)(He.A,{label:"Delivery Price",name:"delivery_price",variant:"outlined",...Y("delivery_price"),fullWidth:!0,sx:Ee,type:"number",placeholder:"Same as main price if empty"})})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"New Item"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:y,onChange:e=>{_(!y)}}),label:"New Item"})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Square Dimension"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:v,onChange:e=>{j(!v)}}),label:"Square Dimension"})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Visibility"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:w,onChange:()=>{A(!w)}}),label:"Hide product"})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Stock"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:k,onChange:()=>{$(!k)}}),label:"Out of stock"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:S,onChange:()=>{C(!S)}}),label:"Coming soon"})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Featured"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:z,onChange:()=>{M(!z)}}),label:"Featured product"})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Bestseller"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:E,onChange:()=>{B(!E)}}),label:"Bestseller"})]})]}):"macros"==N?(0,xe.jsx)(pn,{value:I,onChange:F,languageHint:g.Lang===pe.AR?"ar":"en"}):(0,xe.jsx)(ln,{value:H,onChange:q,languageHint:g.Lang===pe.AR?"ar":"en",box:{categories:P,ownCategoryId:ie("category_id"),templateId:null===g||void 0===g?void 0:g.template_id}}),(0,xe.jsx)(Ae,{children:(0,xe.jsx)(ni.A,{loading:ae||de,variant:"contained",style:{backgroundColor:t.Jn.mainColor},onClick:()=>{if(!f)return void di.oR.error("Please select a cover for the product");const e=Vi(H,P);if(e.length)return K("formbuilder"),void di.oR.error(e[0]);Z((e=>{s?te(s.id,{...e,images:p,restaurant_id:g.restaurant_id,cover_id:f,form_json:(0,Ti.nD)(H),macros:(0,gn.Y7)(I),new:y,square_dimension:v,hide:w,out_of_stock:k,coming_soon:S,featured:z,is_best_seller:E,menu_visibility:D,delivery_price:e.delivery_price||null}):ne({...e,images:p,restaurant_id:g.restaurant_id,cover_id:f,form_json:(0,Ti.nD)(H),macros:(0,gn.Y7)(I),new:y,square_dimension:v,hide:w,out_of_stock:k,coming_soon:S,featured:z,is_best_seller:E,menu_visibility:D,delivery_price:e.delivery_price||null})}))()},children:"Save Product"})})]})})}var hn=n(10620),xn=n(29610),fn=n(8207),bn=n(87274),yn=n(95489);function _n(e){let{isOpen:i,setIsOpen:n,selectedIdForAction:r,setSelectedIdForAction:o,refetchProducts:t}=e;const d=(0,si.jE)(),{isPending:s,handleApiCall:l}=ti({onSuccess:()=>{o(null),d.resetQueries(["products"],{exact:!0}),n(!1)}}),c=()=>{n(!1)};return(0,xe.jsx)(a.Fragment,{children:(0,xe.jsxs)(hn.A,{open:i,onClose:c,children:[(0,xe.jsx)(yn.A,{children:"Delete Product"}),(0,xe.jsx)(fn.A,{children:(0,xe.jsx)(bn.A,{children:"Are you sure you want to delete this product?"})}),(0,xe.jsxs)(xn.A,{children:[(0,xe.jsx)(Di.A,{onClick:c,children:"Cancel"}),(0,xe.jsx)(ni.A,{onClick:()=>l(r),loading:s,children:"Delete"})]})]})})}var vn=n(88233);function jn(e){var i;let{}=e;const[n,r]=(0,a.useState)(null),[o,t]=(0,a.useState)(!1),[d,s]=(0,a.useState)(null),[c,g]=(0,a.useState)(!1),m=(0,ue.getCookie)("userInfo")||"{}",[p,u]=(0,a.useState)(JSON.parse(m)),[h,x]=(0,a.useState)([]),[f,b]=(0,a.useState)(null),{isLoading:y,response:_,refetch:v}=ri({onSuccess:()=>{},restaurantId:p.restaurant_id}),j=null===f||""===f?null:f,{data:w,fetchNextPage:A,hasNextPage:k,isFetchingNextPage:$,status:S}=(0,vn.w)(j);(0,a.useEffect)((()=>{if(!y&&null!==_&&void 0!==_&&_.data){const e=_.data;x(e),b((i=>{var n,a;return null!==i?i:null!==(n=null===(a=e[0])||void 0===a?void 0:a.id)&&void 0!==n?n:null}))}}),[y,null===_||void 0===_?void 0:_.data]);const C=()=>{};return(0,xe.jsx)(F,{children:o?(0,xe.jsx)(un,{setIsFormOpen:t,selectedProduct:n,setSelectedProduct:r,refetchProducts:C,userInformation:p}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(_n,{isOpen:c,setIsOpen:g,refetchProducts:C,selectedIdForAction:d,setSelectedIdForAction:s}),(0,xe.jsxs)(H,{children:[(0,xe.jsx)(q,{children:"Products"}),(0,xe.jsx)(I,{children:"Filter by category, then tap a card to edit. New products are added to the category you select in the menu above."})]}),(0,xe.jsxs)(N,{children:[(0,xe.jsx)(K,{children:(0,xe.jsx)(qe.A,{sx:{flex:1,minWidth:{xs:"100%",sm:220},maxWidth:440},children:(0,xe.jsxs)(Ie.A,{fullWidth:!0,size:"small",children:[(0,xe.jsx)(Q,{id:"demo-simple-select-label",children:"Category"}),(0,xe.jsxs)(O,{labelId:"demo-simple-select-label",id:"demo-simple-select",value:null!==f&&void 0!==f?f:"",label:"Category",onChange:e=>{const i=e.target.value;b(""===i?"":i)},children:[(0,xe.jsx)(Fe.A,{value:"",children:p.Lang===pe.AR?"\u0643\u0644 \u0627\u0644\u0641\u0626\u0627\u062a":"All Categories"}),h.map((e=>(0,xe.jsx)(Fe.A,{value:e.id,children:p.Lang===pe.AR?e.ar_category:e.en_category},e.id)))]})]})})}),(0,xe.jsxs)(J,{type:"button",onClick:()=>t(!0),children:[(0,xe.jsx)(l.t50,{size:22}),"Add Product"]})]}),(0,xe.jsxs)(P,{children:[null===w||void 0===w||null===(i=w.pages)||void 0===i?void 0:i.flat().map((e=>(0,xe.jsx)(fe,{product:e,setIsFormOpen:t,setSelectedProduct:r,setSelectedIdForAction:s,setIsDeletePopUpOpen:g},e.id))),k&&(0,xe.jsx)(W,{children:(0,xe.jsx)(G,{children:(0,xe.jsx)(V,{onClick:()=>{k&&!$&&A()},children:"Load More"})})})]})]})})}const wn=t.Jn.mainColor,An=o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 90%;
  flex-direction: column;
  margin-top: 20px;
  min-height: 100vh;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
`,kn=o.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  margin-top: 20px;
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding: 4px 0 8px;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`,$n=o.Ay.span`
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  flex-shrink: 0;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: ${e=>e.tab===e.activetab?"600":"500"};
  color: ${e=>e.tab===e.activetab?"#ffffff":"#64748b"};
  background: ${e=>e.tab===e.activetab?wn:"rgba(148,163,184,0.12)"};
  border: 1.5px solid ${e=>e.tab===e.activetab?wn:"transparent"};
  cursor: pointer;
  transition: all 0.18s ease;
  box-shadow: ${e=>e.tab===e.activetab?`0 3px 12px ${wn}40`:"none"};

  &:hover {
    background: ${e=>e.tab===e.activetab?wn:"rgba(148,163,184,0.2)"};
    color: ${e=>e.tab===e.activetab?"#ffffff":"#334155"};
  }

  @media (max-width: ${t.L8.sm}px) {
    font-size: 12.5px;
    padding: 7px 13px;
  }
`,Sn=t.Jn.mainColor,Cn=(o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 14px;
  margin-top: 16px;
  min-height: 60vh;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;
`,o.Ay.span`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 4px;
`,o.Ay.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin-top: 20px;
`),zn=o.Ay.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 500px;
`,Mn=o.Ay.th`
  border-bottom: 2px solid #e2e8f0;
  padding: 10px 12px;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  background: #f8fafc;
  white-space: nowrap;
`,En=o.Ay.td`
  border-bottom: 1px solid #f1f5f9;
  padding: 10px 12px;
  font-size: 14px;
  color: #334155;
`,Bn=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`,Dn=(0,o.Ay)(Y.b6i)`
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: #ef4444; }
`,Tn=(0,o.Ay)(Y.$Sw)`
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: ${Sn}; }
`,Rn=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  outline: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${Sn};
  margin-top: 20px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.15s, transform 0.15s;
  box-shadow: 0 3px 10px ${Sn}40;

  &:hover  { filter: brightness(1.1); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
    font-size: 13px;
  }
`,Ln=t.Jn.mainColor,Hn=(0,o.Ay)(Y._Dy)`
  position: absolute;
  left: 0;
  top: 20px;
  font-size: 22px;
  cursor: pointer;
  color: #64748b;
  transition: color 0.15s;
  &:hover { color: ${Ln}; }
`,qn=(o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  outline: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${Ln};
  margin-top: 20px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.15s, transform 0.15s;
  box-shadow: 0 3px 10px ${Ln}40;

  &:hover  { filter: brightness(1.1); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
    font-size: 13px;
  }
`,o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  position: relative;
  padding-top: 60px;
  width: 100%;
`),In=o.Ay.span`
  font-size: 12px;
  margin-top: 20px;
  font-weight: 600;
  color: #475569;
  line-height: 1.5;
  width: 100%;
  max-width: 480px;

  @media (max-width: ${t.L8.sm}px) {
    max-width: 100%;
    font-size: 11px;
  }
`,Fn=async e=>{try{const i=Je.RP;return await r.A.post(i,e,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(i){throw i}},Nn=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:r}=(0,We.n)({mutationFn:Fn,onSuccess:i});return{isPending:r,error:n,handleApiCall:e=>a(e)}},Kn=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:o}=(0,We.n)({mutationFn:e=>(async(e,i)=>{try{const n=(0,Je.ym)(e);return await r.A.put(n,i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(n){throw n}})(e[0],e[1]),onSuccess:i});return{isPending:o,error:n,handleApiCall:(e,i)=>a([e,i])}};var Pn=n(99435);const On=[{id:1,GovernorateDescription:"Akkar - \u0639\u0643\u0627\u0631",Districts:[{id:1,DistrictDescription:"Akkar - \u0639\u0643\u0627\u0631",Cities:[{id:1944,region_name:"Aadouiye - \u0639\u062f\u0648\u064a"},{id:1945,region_name:"Aaidamoun - \u0639\u064a\u062f\u0645\u0648\u0646"},{id:1946,region_name:"Aaiyat - \u0639\u064a\u0627\u062a"},{id:1947,region_name:"Aakkar El Attiqa - \u0639\u0643\u0627\u0631 \u0627\u0644\u0639\u062a\u064a\u0642\u0629"},{id:1948,region_name:"Aamara - \u0639\u0645\u0627\u0631\u0647"},{id:1949,region_name:"Aaouinat - \u0627\u0644\u0639\u0648\u064a\u0646\u0627\u062a"},{id:1950,region_name:"Aarab Jourmnaya - \u062c\u0631\u0645\u0646\u0627\u064a\u0627"},{id:1951,region_name:"Aarida - \u0639\u0631\u064a\u0636\u0627"},{id:1952,region_name:"Aarmeh - \u0639\u0631\u0645\u0647"},{id:1953,region_name:"Aarqa - \u0639\u0631\u0642\u0627"},{id:1954,region_name:"Aayoun - \u0639\u064a\u0648\u0646 "},{id:1955,region_name:"Aayoun El Ghezlane - \u0639\u064a\u0648\u0646 \u0627\u0644\u063a\u0632\u0644\u0627\u0646"},{id:1956,region_name:"Abde - \u0627\u0644\u0639\u0628\u062f\u0647"},{id:1957,region_name:"Ain er Rsas - \u0639\u064a\u0646 \u0627\u0644\u0631\u0627\u0633"},{id:1958,region_name:"Ain ez Zeit - \u0639\u064a\u0646 \u0627\u0644\u0632\u064a\u062a"},{id:1959,region_name:"Ain Faouar - \u0639\u064a\u0646\xa0\u0627\u0644\u0641\u0648\u0627\u0631"},{id:1960,region_name:"Ain Tinta - \u0639\u064a\u0646 \u062a\u0646\u062a\u0627"},{id:1961,region_name:"Ain Yaaqoub - \u0639\u064a\u0646 \u064a\u0639\u0642\u0648\u0628"},{id:1962,region_name:"Akroum - \u0627\u0643\u0631\u0648\u0645"},{id:1963,region_name:"Al-Massoudieh - \u0627\u0644\u0645\u0633\u0639\u0648\u062f\u064a\u0629"},{id:1964,region_name:"Amaret el Baykat - \u0639\u0645\u0627\u0631 \u0627\u0644\u0628\u064a\u0643\u0627\u062a"},{id:1965,region_name:"Amayer - \u0627\u0644\u0639\u0645\u0627\u064a\u0631"},{id:1966,region_name:"Andqat - \u0639\u0646\u062f\u0642\u062a"},{id:1967,region_name:"Ard es Soud - \u0627\u0631\u0636 \u0627\u0644\u0633\u0648\u062f"},{id:1968,region_name:"Awade - \u0627\u0644\u0639\u0648\u0627\u062f\u0647"},{id:1969,region_name:"Baaliye - \u0628\u0639\u0644\u064a\u0627"},{id:1970,region_name:"Baddouaa - \u0628\u062f\u0648\u064a\u0627"},{id:1971,region_name:"Bajaa - \u0628\u062c\u0639\u0629"},{id:1972,region_name:"Balde - \u0628\u0644\u062f\u064a"},{id:1973,region_name:"Bani Sakher - \u0628\u0646\u064a \u0635\u062e\u0631"},{id:1974,region_name:"Barcha - \u0628\u0631\u0634\u0627"},{id:1975,region_name:"Bebnine - \u0628\u0628\u0646\u064a\u0646"},{id:1976,region_name:"Beino - \u0628\u064a\u0646\u0648"},{id:1977,region_name:"Beit Ali Adraa - \u0628\u064a\u062a \u0639\u0644\u064a \u0639\u062f\u0631\u0629"},{id:1978,region_name:"Beit Ayoub - \u0628\u064a\u062a \u0627\u064a\u0648\u0628"},{id:1979,region_name:"Beit Daoud - \u0628\u064a\u062a \u062f\u0627\u0648\u0648\u062f"},{id:1980,region_name:"Beit el Haj - \u0628\u064a\u062a \u0627\u0644\u062d\u0627\u062c"},{id:1981,region_name:"Beit el Haouch - \u0628\u064a\u062a \u0627\u0644\u062d\u0648\u0634"},{id:1982,region_name:"Beit Ghattas - \u0628\u064a\u062a \u063a\u0637\u0627\u0633"},{id:1983,region_name:"Beit Khlaiyel - \u0628\u064a\u062a \u062e\u0644\u0627\u064a\u0644"},{id:1984,region_name:"Beit Mellat - \u0628\u064a\u062a \u0645\u0644\u0627\u062a"},{id:1985,region_name:"Beit Younes - \u0628\u064a\u062a \u064a\u0648\u0646\u0633"},{id:1986,region_name:"Bellanet el Hissa - \u0628\u0644\u0627\u0646\u0629 \u0627\u0644\u062d\u064a\u0635\u0629"},{id:1987,region_name:"Berbara - \u0628\u0631\u0628\u0627\u0631\u0647"},{id:1988,region_name:"Berqayel - \u0628\u0631\u0642\u0627\u064a\u0644"},{id:1989,region_name:"Bezbina - \u0628\u0632\u0628\u064a\u0646\u0627"},{id:1990,region_name:"Bire Akkar - \u0627\u0644\u0628\u064a\u0631\u0647 \u0639\u0643\u0627\u0631"},{id:1991,region_name:"Borj el Arab - \u0628\u0631\u062c \u0627\u0644\u0639\u0631\u0628"},{id:1992,region_name:"Boustane El Herch - \u0628\u0633\u062a\u0627\u0646 \u0627\u0644\u062d\u0631\u0634"},{id:1993,region_name:"Bqayaa - \u0627\u0644\u0628\u0642\u064a\u0639\u0647"},{id:1994,region_name:"Bqerzala - \u0628\u0642\u0631\u0632\u0644\u0627"},{id:1995,region_name:"Bzaita - \u0628\u0632\u064a\u062a\u0627"},{id:1996,region_name:"Bzal - \u0628\u0632\u0627\u0644"},{id:1997,region_name:"Chadra - \u0634\u062f\u0631\u0647"},{id:1998,region_name:"Chane - \u0634\u0627\u0646"},{id:1999,region_name:"Chaqdouf - \u0627\u0644\u0634\u0642\u062f\u0648\u0641"},{id:2e3,region_name:"Charbila - \u0634\u0631\u0628\u064a\u0644\u0627"},{id:2001,region_name:"Chattaha - \u0634\u0637\u0627\u062d\u0629"},{id:2002,region_name:"Cheik Mohammad - \u0627\u0644\u0634\u064a\u062e \u0645\u062d\u0645\u062f"},{id:2003,region_name:"Cheikh Aayash - \u0627\u0644\u0634\u064a\u062e \u0639\u064a\u0627\u0634"},{id:2004,region_name:"Cheikh Hmairine - \u0634\u064a\u062e \u062d\u0645\u0627\u0631\u064a\u0646"},{id:2005,region_name:"Cheikh Taba  - \u0627\u0644\u0634\u064a\u062e \u0637\u0627\u0628\u0627"},{id:2006,region_name:"Cheikh Taba es Sahl - \u0627\u0644\u0634\u064a\u062e \u0637\u0627\u0628\u0627 \u0627\u0644\u0633\u0647\u0644"},{id:2007,region_name:"Cheikh Zennad Talbibe - \u0627\u0644\u0634\u064a\u062e \u0632\u0646\u0627\u062f"},{id:2008,region_name:"Cheikhlar - \u0634\u064a\u062e\u0644\u0627\u0631"},{id:2009,region_name:"Chir Hmairine - \u0634\u064a\u0631 \u062d\u0645\u0627\u0631\u064a\u0646"},{id:2010,region_name:"Dabadeb - \u062f\u0627\u0628\u0627\u062f\u064a\u0628"},{id:2011,region_name:"Daghle - \u0627\u0644\u062f\u063a\u0644\u0629"},{id:2012,region_name:"Dahr Aayas - \u0636\u0647\u0631 \u0639\u064a\u0627\u0633"},{id:2013,region_name:"Dahr El Ballane - \u0636\u0647\u0631 \u0627\u0644\u0628\u0644\u0627\u0646\u0647"},{id:2014,region_name:"Dahr el Houssain - \u0636\u0647\u0631 \u0627\u0644\u062d\u0633\u064a\u0646"},{id:2015,region_name:"Dahr Laissineh - \u0636\u0647\u0631 \u0644\u064a\u0633\u064a\u0646\u0647"},{id:2016,region_name:"Danke et El Amriyeh - \u062f\u0646\u0643\u0629 \u0648 \u0627\u0644\u0639\u0627\u0645\u0631\u064a\u0629"},{id:2017,region_name:"Daousse Baghdadi - \u062f\u0648\u0633\u0629 \u0628\u063a\u062f\u0627\u062f\u064a"},{id:2018,region_name:"Darine - \u062f\u0627\u0631\u064a\u0646"},{id:2019,region_name:"Dayret Nahr el Kabir - \u062f\u0627\u0626\u0631\u0629 \u0627\u0644\u0646\u0647\u0631 \u0627\u0644\u0643\u0628\u064a\u0631"},{id:2020,region_name:"Deir Dalloum - \u062f\u064a\u0631 \u062f\u0644\u0648\u0645"},{id:2021,region_name:"Deir Janine - \u062f\u064a\u0631 \u062c\u0646\u064a\u0646"},{id:2022,region_name:"Deir Mar Jeryos - \u062f\u064a\u0631 \u0645\u0627\u0631 \u062c\u0631\u064a\u0633"},{id:2023,region_name:"Denke - \u062f\u0646\u0643\u064a"},{id:2024,region_name:"Dibbabiye - \u062f\u0628\u0627\u0628\u064a\u0629"},{id:2025,region_name:"Dinbou Ain al zahab - \u062f\u0646\u0628\u0648 \u0639\u064a\u0646 \u0627\u0644\u0630\u0647\u0628"},{id:2026,region_name:"Doueir Aadouiye - \u062f\u0648\u064a\u0631 \u0639\u062f\u0648\u064a\u0647"},{id:2027,region_name:"Ech Cheikh Maarouf - \u0627\u0644\u0634\u064a\u062e \u0645\u0639\u0631\u0648\u0641"},{id:2028,region_name:"Ed Daoura - \u0627\u0644\u062f\u0648\u0631\u0647"},{id:2029,region_name:"Ed Daousse - \u0627\u0644\u062f\u0648\u0633\u0629"},{id:2030,region_name:"Ed Debbabiye el Charqiye - \u0627\u0644\u062f\u0628\u0627\u0628\u064a\u0629 \u0627\u0644\u0634\u0631\u0642\u064a\u0629"},{id:2031,region_name:"Ed Debbabiye el Gharbiye - \u0627\u0644\u062f\u0628\u0627\u0628\u064a\u0629 \u0627\u0644\u063a\u0631\u0628\u064a\u0629"},{id:2032,region_name:"El Aabboudiye - \u0627\u0644\u0639\u0628\u0648\u062f\u064a\u0629"},{id:2033,region_name:"El Aamriye - \u0627\u0644\u0639\u0645\u0627\u0631\u064a\u0629"},{id:2034,region_name:"El Aaouaichat - \u0627\u0644\u0639\u0648\u064a\u0634\u0627\u062a"},{id:2035,region_name:"El Aarida - \u0627\u0644\u0639\u0631\u064a\u0636\u0629"},{id:2036,region_name:"El Aayoun - \u0627\u0644\u0639\u064a\u0648\u0646"},{id:2037,region_name:"El Barde - \u0628\u0631\u062f\u064a"},{id:2038,region_name:"El Borj Akkar - \u0627\u0644\u0628\u0631\u062c \u0639\u0643\u0627\u0631"},{id:2039,region_name:"El Fraidis - \u0641\u0631\u064a\u062f\u064a\u0633"},{id:2040,region_name:"El Ghawaya - \u0627\u0644\u0642\u0628\u064a\u0627\u062a \u063a\u0648\u0627\u064a\u0627"},{id:2041,region_name:"El Haissa - \u0627\u0644\u062d\u064a\u0635\u0629"},{id:2042,region_name:"El Hichi - \u0627\u0644\u0647\u064a\u0634\u0647"},{id:2043,region_name:"El Houaich - \u0627\u0644\u062d\u0648\u064a\u0634"},{id:2044,region_name:"El Kharnoubeh - \u0627\u0644\u062e\u0631\u0646\u0648\u0628\u0647"},{id:2045,region_name:"El Khirbe - \u0627\u0644\u062e\u0631\u0628\u0629 "},{id:2046,region_name:"El Khirbe Msalla - \u0627\u0644\u062e\u0631\u0628\u0629 \u0645\u0635\u0644\u0627"},{id:2047,region_name:"EL Khirbe Qleiaat - \u0627\u0644\u062e\u0631\u0628\u0629 \u0642\u0644\u064a\u0639\u0627\u062a"},{id:2048,region_name:"El Khoder - \u0627\u0644\u062e\u0636\u0631 \u0627\u0643\u0631\u0648\u0645"},{id:2049,region_name:"El Kneisse - \u0627\u0644\u0643\u0646\u064a\u0633\u0629"},{id:2050,region_name:"El Kouraniye - \u0627\u0644\u0643\u0648\u0631\u0627\u0646\u064a\u0629"},{id:2051,region_name:"El Krahne - \u0627\u0644\u0643\u0631\u0627\u0647\u0646\u0629"},{id:2052,region_name:"El Kroum - \u0627\u0644\u0643\u0631\u0648\u0645"},{id:2053,region_name:"El Majdal - \u0627\u0644\u0645\u062c\u062f\u0644 \u0627\u0644\u0639\u0645\u0627\u064a\u0631"},{id:2054,region_name:"El Majdel - \u0627\u0644\u0645\u062c\u062f\u0644 \u0639\u0643\u0627\u0631"},{id:2055,region_name:"El Mbar kiye - \u0627\u0644\u0645\u0628\u0627\u0631\u0643\u064a\u0629"},{id:2056,region_name:"El Melkiye - \u0627\u0644\u0645\u0644\u0643\u064a"},{id:2057,region_name:"El Mqaiteaa - \u0627\u0644\u0645\u0642\u064a\u0637\u0639"},{id:2058,region_name:"El Qantara - \u0627\u0644\u0642\u0646\u0637\u0631\u0629"},{id:2059,region_name:"El Qatlabe - \u0627\u0644\u0642\u0628\u064a\u0627\u062a \u0627\u0644\u0642\u0637\u0644\u0628\u0647"},{id:2060,region_name:"El Qlaiaat - \u0627\u0644\u0642\u0644\u064a\u0639\u0627\u062a"},{id:2061,region_name:"El Qorne - \u0627\u0644\u0642\u0631\u0646\u0629"},{id:2062,region_name:"El Qsair - \u0627\u0644\u0642\u0635\u064a\u0631"},{id:2063,region_name:"El Rama - \u0627\u0644\u0631\u0627\u0645\u0647"},{id:2064,region_name:"En Nabi Khaled - \u0627\u0644\u0646\u0628\u064a \u062e\u0627\u0644\u062f"},{id:2065,region_name:"Er Ransiye - \u0627\u0644\u0631\u0627\u0646\u0633\u064a\u0629"},{id:2066,region_name:"Er Rouaime - \u0627\u0644\u0631\u0648\u064a\u0645\u0629"},{id:2067,region_name:"Es Sayeh - \u0627\u0644\u0633\u0627\u064a\u062d"},{id:2068,region_name:"Es Souaisse - \u0627\u0644\u0633\u0648\u064a\u0633\u0629"},{id:2069,region_name:"Ez Zouq - \u0627\u0644\u0630\u0648\u0642"},{id:2070,region_name:"Fard - \u0627\u0644\u0641\u0631\u0636"},{id:2071,region_name:"Fnaideq - \u0641\u0646\u064a\u062f\u0642"},{id:2072,region_name:"Fsiqine et Ain Echma - \u0641\u0633\u0642\u064a\u0646 \u0648 \u0639\u064a\u0646 \u0627\u0634\u0645\u0627"},{id:2073,region_name:"Ghzaile - \u0627\u0644\u063a\u0632\u064a\u0644\u0647"},{id:2074,region_name:"Habchit - \u062d\u0628\u0634\u064a\u062a"},{id:2075,region_name:"Haider - \u062d\u064a\u062f\u0631"},{id:2076,region_name:"Haitla - \u0647\u064a\u062a\u0644\u0627"},{id:2077,region_name:"Haizouq - \u062d\u064a\u0632\u0648\u0642"},{id:2078,region_name:"Halba - \u062d\u0644\u0628\u0627"},{id:2079,region_name:"Haouch - \u062d\u0648\u0634"},{id:2080,region_name:"Haouchab - \u0647\u0648\u0634\u0628"},{id:2081,region_name:"Haret Beit Kessab - \u062d\u0627\u0631\u0629 \u0628\u064a\u062a \u0643\u0633\u0627\u0628"},{id:2082,region_name:"Haret ej Jdide - \u062d\u0627\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:2083,region_name:"Haret ej Jdide Mqaiteaa - \u062d\u0627\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u0645\u0642\u064a\u0637\u0639"},{id:2084,region_name:"Hedd - \u0627\u0644\u0647\u062f"},{id:2085,region_name:"Hikr Janine - \u062d\u0643\u0631 \u062c\u0646\u064a\u0646"},{id:2086,region_name:"Hissa - \u0627\u0644\u062d\u064a\u0635\u0627"},{id:2087,region_name:"Hmaireh Aakkar - \u0627\u0644\u062d\u0645\u064a\u0631\u0629"},{id:2088,region_name:"Hmais - \u062d\u0645\u064a\u0635"},{id:2089,region_name:"Hnaider - \u062d\u0646\u064a\u062f\u0631"},{id:2090,region_name:"Hokr ech Cheikh Taba - \u062d\u0643\u0631 \u0627\u0644\u0634\u064a\u062e \u0637\u0627\u0628\u0627"},{id:2091,region_name:"Hokr ed Dahri - \u062d\u0643\u0631 \u0627\u0644\u0636\u0627\u0647\u0631\u064a"},{id:2092,region_name:"Hokr el Kousse - \u062d\u0643\u0631 \u0627\u0644\u0643\u0648\u0633\u0627"},{id:2093,region_name:"Hokr El Mahmoudiye - \u062d\u0643\u0631 \u0627\u0644\u0645\u062d\u0645\u0648\u062f\u064a\u0629"},{id:2094,region_name:"Hokr Etti - \u062d\u0643\u0631 \u0642\u062a\u0629"},{id:2095,region_name:"Hokr Jouret Srar - \u062d\u0643\u0631 \u062c\u0648\u0631\u0629 \u0633\u0631\u0627\u0631"},{id:2096,region_name:"Hrar - \u062d\u0631\u0627\u0631"},{id:2097,region_name:"idbil - \u0639\u062f\u0628\u0644"},{id:2098,region_name:"Ilat - \u0627\u064a\u0644\u0627\u062a"},{id:2099,region_name:"Janine - \u062c\u0646\u064a\u0646"},{id:2100,region_name:"Jdaidet Ej Joumeh - \u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u062c\u0648\u0645\u0647"},{id:2101,region_name:"Jdeide - \u062c\u062f\u064a\u062f\u0629"},{id:2102,region_name:"Jdeidet El Qaitaa - \u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u0642\u064a\u0637\u0639"},{id:2103,region_name:"Jebrayel - \u062c\u0628\u0631\u0627\u0626\u064a\u0644"},{id:2104,region_name:"Jichet Aali Houssein - \u062c\u064a\u0634\u0629 \u0639\u0644\u064a \u062d\u0633\u064a\u0646"},{id:2105,region_name:"Jouret Srar - \u062c\u0648\u0631\u0629 \u0633\u0631\u0627\u0631"},{id:2106,region_name:"Kafr El Ftouh - \u0643\u0641\u0631 \u0627\u0644\u0641\u062a\u0648\u062d"},{id:2107,region_name:"Kafroun - \u0643\u0641\u0631\u0648\u0646"},{id:2108,region_name:"Kalkha - \u0643\u0644\u062e\u0627"},{id:2109,region_name:"Karm el Aasfour - \u0643\u0631\u0645 \u0639\u0635\u0641\u0648\u0631"},{id:2110,region_name:"Karm Zebdine - \u0643\u0631\u0645 \u0632\u0628\u062f\u064a\u0646"},{id:2111,region_name:"Kawashra - \u0627\u0644\u0643\u0648\u0627\u0634\u0631\u0629"},{id:2112,region_name:"Kfar Harra - \u0643\u0641\u0631\u062d\u0631\u0647"},{id:2113,region_name:"Kfar Melki - \u0643\u0641\u0631\u0645\u0644\u0643\u064a"},{id:2114,region_name:"Kfar Noun - \u0643\u0641\u0631\u0646\u0648\u0646"},{id:2115,region_name:"Kfartoun - \u0643\u0641\u0631\u062a\u0648\u0646"},{id:2116,region_name:"Khalsa - \u062e\u0627\u0644\u0635\u0629"},{id:2117,region_name:"Khane Hayat - \u062e\u0627\u0646 \u0627\u0644\u062d\u064a\u0627\u062a"},{id:2118,region_name:"Khat Petrol - \u062e\u0637 \u0627\u0644\u0628\u062a\u0631\u0648\u0644"},{id:2119,region_name:"Khirbet Char - \u062e\u0631\u0628\u0629 \u0634\u0627\u0631"},{id:2120,region_name:"Khirbet Daoud - \u062e\u0631\u0628\u0629 \u062f\u0627\u0648\u0648\u062f"},{id:2121,region_name:"Khirbet er Roummane - \u062e\u0631\u0628\u0629 \u0627\u0644\u0631\u0645\u0627\u0646"},{id:2122,region_name:"Khirbit Ej Jord - \u062e\u0631\u0628\u0629 \u0627\u0644\u062c\u0631\u062f"},{id:2123,region_name:"Khorab el Haiyat - \u062e\u0631\u0628 \u0627\u0644\u062d\u064a\u0627\u062a"},{id:2124,region_name:"Khraibe Akkar - \u0627\u0644\u062e\u0631\u064a\u0628\u0629"},{id:2125,region_name:"Khreibet ej Jindi - \u062e\u0631\u064a\u0628\u0629 \u0627\u0644\u062c\u0646\u062f\u064a"},{id:2126,region_name:"Knaisse Hnaider - \u0643\u0646\u064a\u0633\u0629 \u0647\u0646\u064a\u062f\u0631"},{id:2127,region_name:"Knisseh - \u0643\u0646\u064a\u0633\u0629"},{id:2128,region_name:"Kouikhat - \u0627\u0644\u0643\u0648\u064a\u062e\u0627\u062a"},{id:2129,region_name:"Kousha - \u0643\u0648\u0634\u0627"},{id:2130,region_name:"Kroum el Arab - \u0643\u0631\u0648\u0645 \u0627\u0644\u0639\u0631\u0628"},{id:2131,region_name:"Machha - \u0645\u0634\u062d\u0629"},{id:2132,region_name:"Machta Hammoud - \u0645\u0634\u062a\u0649 \u062d\u0645\u0648\u062f"},{id:2133,region_name:"Machta Hassan - \u0645\u0634\u062a\u0649 \u062d\u0633\u0646"},{id:2134,region_name:"Mahmoudiye - \u0627\u0644\u0645\u062d\u0645\u0648\u062f\u064a\u0629"},{id:2135,region_name:"Majdla - \u0645\u062c\u062f\u0644\u0627"},{id:2136,region_name:"Mar Lia Hdare - \u0645\u0627\u0631 \u0644\u064a\u0627 \u062d\u062f\u0627\u0631"},{id:2137,region_name:"Mar Sahllita - \u0645\u0627\u0631 \u0634\u0644\u064a\u0637\u0627"},{id:2138,region_name:"Mar Touma - \u0645\u0627\u0631 \u062a\u0648\u0645\u0627"},{id:2139,region_name:"Marlayet Haddara - \u0645\u0627\u0631\u0644\u064a\u0627\u062a \u062d\u062f\u0627\u0631\u0627"},{id:2140,region_name:"Marlayet Melhem - \u0645\u0627\u0631 \u0644\u064a\u0627 \u0645\u0644\u062d\u0645"},{id:2141,region_name:"Martmoura - \u0627\u0644\u0642\u0628\u064a\u0627\u062a \u0645\u0631\u062a\u0645\u0648\u0631\u0647"},{id:2142,region_name:"Mazraat Al Balde - \u0645\u0632\u0631\u0639\u0629 \u0628\u0644\u062f\u0629"},{id:2143,region_name:"Mechaeilha Hakour - \u0645\u0634\u064a\u0644\u062d\u0629 \u0627\u0644\u062d\u0627\u0643\u0648\u0631"},{id:2144,region_name:"Mechmech - \u0645\u0634\u0645\u0634"},{id:2145,region_name:"Meghraq - \u0627\u0644\u0645\u063a\u0631\u0627\u0642"},{id:2146,region_name:"Meghraqa - \u0645\u063a\u0631\u0627\u0642\u0627"},{id:2147,region_name:"Memnaa - \u0645\u0645\u0646\u0639"},{id:2148,region_name:"Mhamra - \u0627\u0644\u0645\u062d\u0645\u0631\u0629"},{id:2149,region_name:"Mhatat Siket el Hadid - \u0645\u062d\u0637\u0629 \u0633\u0643\u0629 \u0627\u0644\u062d\u062f\u064a\u062f"},{id:2150,region_name:"Minyara - \u0645\u0646\u064a\u0627\u0631\u0629"},{id:2151,region_name:"Mouanse - \u0627\u0644\u0645\u0648\u0646\u0633\u0647"},{id:2152,region_name:"Mounjez - \u0645\u0646\u062c\u0632"},{id:2153,region_name:"Mqaible - \u0627\u0644\u0645\u0642\u064a\u0628\u0644\u0629"},{id:2154,region_name:"Mqaitaa - \u0645\u0642\u064a\u0637\u0639 \u0627\u0644\u0633\u0645\u0627\u0643\u0644\u064a"},{id:2155,region_name:"Mrah Aakkar - \u0645\u0631\u0627\u0647 \u0639\u0643\u0627\u0631"},{id:2156,region_name:"Mrah Al Khawkh - \u0645\u0631\u0627\u062d \u0627\u0644\u062e\u0648\u062e"},{id:2157,region_name:"Mrah el Aainouni - \u0645\u0631\u0627\u0647 \u0627\u0644\u0639\u064a\u0646\u0648\u0646\u064a"},{id:2158,region_name:"Mrah el Bsatine - \u0645\u0631\u0627\u062d \u0627\u0644\u0628\u0633\u0627\u062a\u064a\u0646"},{id:2159,region_name:"Mrah Qamar ed Dine - \u0645\u0631\u0627\u062d \u0642\u0645\u0631 \u0627\u0644\u062f\u064a\u0646"},{id:2160,region_name:"Msalla - \u0645\u0635\u0644\u0627"},{id:2161,region_name:"Mzeihmeh - \u0645\u0632\u064a\u062d\u0645\u0629"},{id:2162,region_name:"Nabaa el Ghzaile - \u0646\u0628\u0639 \u0627\u0644\u063a\u0632\u064a\u0644\u0629"},{id:2163,region_name:"Nahr El Bared - \u0646\u0647\u0631 \u0627\u0644\u0628\u0627\u0631\u062f"},{id:2164,region_name:"Nahriye - \u0627\u0644\u0646\u0647\u0631\u064a\u0647 "},{id:2165,region_name:"Nassriye - \u0646\u0627\u0635\u0631\u064a\u0629"},{id:2166,region_name:"Nfaisseh - \u0627\u0644\u0646\u0641\u064a\u0633\u0629"},{id:2167,region_name:"Noura - \u0627\u0644\u0646\u0648\u0631\u0647"},{id:2168,region_name:"Noura el Faouqa et el Tahta - \u0646\u0648\u0631\u0627 \u0627\u0644\u0641\u0648\u0642\u0627 \u0648 \u0627\u0644\u062a\u062d\u062a\u0649"},{id:2169,region_name:"Noura el Tahta - \u0646\u0648\u0631\u0627 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2170,region_name:"Ouadi Ej jamous - \u0648\u0627\u062f\u064a \u0627\u0644\u062c\u0627\u0645\u0648\u0633"},{id:2171,region_name:"Qaabrine - \u0642\u0639\u0628\u0631\u064a\u0646"},{id:2172,region_name:"Qabaait - \u0642\u0628\u0639\u064a\u062a"},{id:2173,region_name:"Qanbar - \u0627\u0644\u0642\u0646\u0628\u0631"},{id:2174,region_name:"Qarha Akkar - \u0642\u0631\u062d\u0647 \u0639\u0643\u0627\u0631"},{id:2175,region_name:"Qarqaf - \u0627\u0644\u0642\u0631\u0642\u0641"},{id:2176,region_name:"Qbaiyat el Gharbiye - \u0627\u0644\u0642\u0628\u064a\u0627\u062a \u0627\u0644\u063a\u0631\u0628\u064a\u0629"},{id:2177,region_name:"Qbaiyat ez Zouq - \u0627\u0644\u0642\u0628\u064a\u0627\u062a \u0627\u0644\u0630\u0648\u0642"},{id:2178,region_name:"Qboula - \u0642\u0628\u0648\u0644\u0627"},{id:2179,region_name:"Qbour El Bid - \u0642\u0628\u0648\u0631 \u0627\u0644\u0628\u064a\u062f"},{id:2180,region_name:"Qinye - \u0642\u0646\u064a\u0629"},{id:2181,region_name:"Qloud El-Baqieh - \u0642\u0644\u0648\u062f \u0627\u0644\u0628\u0627\u0642\u064a\u0629"},{id:2182,region_name:"Qochloq - \u0642\u0634\u0644\u0642"},{id:2183,region_name:"Qoubaiyat - \u0627\u0644\u0642\u0628\u064a\u0627\u062a"},{id:2184,region_name:"Qoubbet Chamra - \u0642\u0628\u0629 \u0634\u0645\u0631\u0627"},{id:2185,region_name:"Qraiyat - \u0627\u0644\u0642\u0631\u064a\u0627\u062a"},{id:2186,region_name:"Rahbe - \u0631\u062d\u0628\u0629"},{id:2187,region_name:"Rajm Hssein - \u0631\u062c\u0645 \u062d\u0633\u064a\u0646"},{id:2188,region_name:"Rajm Issa - \u0631\u062c\u0645 \u0639\u064a\u0633\u0649"},{id:2189,region_name:"Rajm Khalaf - \u0631\u062c\u0645 \u062e\u0644\u0641"},{id:2190,region_name:"Rihaniye - \u0627\u0644\u0631\u064a\u062d\u0627\u0646\u064a\u0629"},{id:2191,region_name:"Rmah En Nahriyeh - \u0631\u0645\u0627\u062d \u0627\u0644\u0646\u0647\u0631\u064a\u0647"},{id:2192,region_name:"Rmoul - \u0631\u0645\u0648\u0644"},{id:2193,region_name:"Saadine - \u0633\u0639\u062f\u064a\u0646"},{id:2194,region_name:"Sadaqa - \u0635\u062f\u0642\u0629"},{id:2195,region_name:"Sahle - \u0627\u0644\u0633\u0647\u0644\u0647"},{id:2196,region_name:"Saidnaya - \u0627\u0644\u0633\u0646\u062f\u064a\u0627\u0646\u0629"},{id:2197,region_name:"Saissouq - \u0633\u064a\u0633\u0648\u0642"},{id:2198,region_name:"Sammouniye - \u0627\u0644\u0633\u0645\u0648\u0646\u064a\u0647"},{id:2199,region_name:"Saoualha - \u0633\u0627\u0648\u0644\u0647\u0627"},{id:2200,region_name:"Sbagha - \u0635\u0628\u0627\u063a\u0627"},{id:2201,region_name:"Semmaqiye - \u0627\u0644\u0633\u0645\u0627\u0642\u064a\u0629"},{id:2202,region_name:"Semmaqli - \u0633\u0645\u0642\u0627\u0644\u064a"},{id:2203,region_name:"Sfaynet El-Qaitaa - \u0633\u0641\u064a\u0646\u0629 \u0627\u0644\u0642\u064a\u0637\u0639"},{id:2204,region_name:"Sfinet ed Dreib - \u0633\u0641\u064a\u0646\u0629 \u0627\u0644\u062f\u0631\u064a\u0628"},{id:2205,region_name:"Shaqdouf Aakkar - \u0634\u0642\u062f\u0648\u0641 \u0639\u0643\u0627\u0631"},{id:2206,region_name:"Sindianet Zeidane - \u0633\u0646\u062f\u064a\u0627\u0646\u0629 \u0632\u064a\u062f\u0627\u0646"},{id:2207,region_name:"Srar - \u0633\u0631\u0627\u0631"},{id:2208,region_name:"Takrit - \u062a\u0643\u0631\u064a\u062a"},{id:2209,region_name:"Tal Meaayan - \u062a\u0644\u0645\u0639\u064a\u0627\u0646"},{id:2210,region_name:"Tall Aabbas Ech-Charqi - \u062a\u0644 \u0639\u0628\u0627\u0633 \u0627\u0644\u0634\u0631\u0642\u064a"},{id:2211,region_name:"Tall Aabbas el Gharbi - \u062a\u0644\u0639\u0628\u0627\u0633 \u063a\u0631\u0628\u064a"},{id:2212,region_name:"Tall Bire - \u062a\u0644\u0628\u064a\u0631\u0629"},{id:2213,region_name:"Tall Hmayra - \u062a\u0644\u062d\u0645\u064a\u0631\u0629"},{id:2214,region_name:"Tallet el Mjabber - \u062a\u0644\u0629 \u0627\u0644\u0645\u062c\u0627\u0628\u0631"},{id:2215,region_name:"Tallet ez Zefir - \u062a\u0644\u0629 \u0627\u0644\u0632\u0641\u064a\u0631"},{id:2216,region_name:"Tashea - \u062a\u0627\u0634\u0639"},{id:2217,region_name:"Tell Bibi - \u062a\u0644\u0628\u064a\u0628\u0629"},{id:2218,region_name:"Tell Hayat - \u062a\u0644 \u0627\u0644\u062d\u064a\u0627\u062a"},{id:2219,region_name:"Tell Kindi - \u062a\u0644 \u0643\u0646\u062f\u064a"},{id:2220,region_name:"Tell Kiri - \u062a\u0644 \u0643\u064a\u0631\u064a"},{id:2221,region_name:"Tell Sebael - \u062a\u0644 \u0633\u0628\u0639\u0644"},{id:2222,region_name:"Tleil - \u0627\u0644\u062a\u0644\u064a\u0644"},{id:2223,region_name:"Wadi Al Hoor - \u0648\u0627\u062f\u064a \u0627\u0644\u062d\u0648\u0631"},{id:2224,region_name:"Wadi Khaled - \u0648\u0627\u062f\u064a \u062e\u0627\u0644\u062f"},{id:2225,region_name:"Zouaitini Akkar - \u0627\u0644\u0632\u0648\u064a\u062a\u064a\u0646\u0629 \u0639\u0643\u0627\u0631"},{id:2226,region_name:"Zouarib - \u0627\u0644\u0632\u0648\u0627\u0631\u064a\u0628"},{id:2227,region_name:"Zouk Haddara - \u0630\u0648\u0642 \u062d\u062f\u0627\u0631\u0629"},{id:2228,region_name:"Zouq el Hassineh - \u0630\u0648\u0642 \u0627\u0644\u062d\u0635\u064a\u0646\u0629"},{id:2229,region_name:"Zouq El Mqachrine - \u0630\u0648\u0642 \u0627\u0644\u0645\u0642\u0634\u0631\u064a\u0646"},{id:2230,region_name:"Zouq El-Hbalsa - \u0630\u0648\u0642 \u0627\u0644\u062d\u0628\u0627\u0644\u0635\u0629"}]}]},{id:2,GovernorateDescription:"Baalbeck-Hermel - \u0628\u0639\u0644\u0628\u0643 - \u0627\u0644\u0647\u0631\u0645\u0644",Districts:[{id:2,DistrictDescription:"Baalbek - \u0628\u0639\u0644\u0628\u0643",Cities:[{id:2231,region_name:"Aadous - \u0639\u062f\u0651\u0648\u0633"},{id:2232,region_name:"Aallaq - \u0639\u0644\u0627\u0642"},{id:2233,region_name:"Aamchki - \u0639\u0645\u0634\u0643\u064a"},{id:2234,region_name:"Aarsal - \u0639\u0631\u0633\u0627\u0644"},{id:2235,region_name:"Aayoun Orghoush - \u0639\u064a\u0648\u0646 \u0627\u0631\u063a\u0634"},{id:2236,region_name:"Ain Bourday - \u0639\u064a\u0646 \u0628\u0648\u0631\u062f\u0627\u064a"},{id:2237,region_name:"Ain Ej Jaouze - \u0639\u064a\u0646 \u0627\u0644\u062c\u0648\u0632\u0629"},{id:2238,region_name:"Ain El Bnaiye - \u0639\u064a\u0646 \u0627\u0644\u0628\u0646\u064a\u0629"},{id:2239,region_name:"Ain es Saouda - \u0639\u064a\u0646 \u0627\u0644\u0633\u0648\u062f\u0627"},{id:2240,region_name:"Ainata - \u0639\u064a\u0646\u0627\u062a\u0627"},{id:2241,region_name:"Al Ansar Baalbek - \u0627\u0644\u0623\u0646\u0635\u0627\u0631 \u0628\u0639\u0644\u0628\u0643"},{id:2242,region_name:"Baalbek - \u0628\u0639\u0644\u0628\u0643"},{id:2243,region_name:"Baayoun - \u0642\u0627\u0639 \u0628\u0639\u064a\u0648\u0646"},{id:2244,region_name:"Barqa - \u0628\u0631\u0642\u0627"},{id:2245,region_name:"Bechouat - \u0628\u0634\u0648\u0627\u062a"},{id:2246,region_name:"Bednayel - \u0628\u062f\u0646\u0627\u064a\u0644"},{id:2247,region_name:"Beit Chama - \u0628\u064a\u062a \u0634\u0627\u0645\u0627"},{id:2248,region_name:"Beit es Satiti - \u0628\u064a\u062a \u0627\u0644\u0633\u062a\u064a\u062a\u0647"},{id:2249,region_name:"Beit Habchi - \u0628\u064a\u062a \u062d\u0628\u0634\u064a"},{id:2250,region_name:"Beit Mchik - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0645\u0634\u064a\u0643"},{id:2251,region_name:"Bejjaje - \u0628\u062c\u0627\u062c\u0629"},{id:2252,region_name:"Betdaai - \u0628\u062a\u062f\u0639\u064a"},{id:2253,region_name:"Blaiqa - \u0628\u0644\u064a\u0642\u0629"},{id:2254,region_name:"Boudai - \u0628\u0648\u062f\u0627\u064a"},{id:2255,region_name:"Britel - \u0628\u0631\u064a\u062a\u0627\u0644"},{id:2256,region_name:"Bsayleh al Fawka - \u0628\u0635\u064a\u0644\u0629 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2257,region_name:"Bsayleh al Tahta - \u0628\u0635\u064a\u0644\u0629 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2258,region_name:"Chaat - \u0634\u0639\u062a"},{id:2259,region_name:"Chlifa - \u0634\u0644\u064a\u0641\u0627"},{id:2260,region_name:"Chmistar - \u0634\u0645\u0633\u0637\u0627\u0631"},{id:2261,region_name:"Daouret en Naml - \u062f\u0648\u0631\u0629 \u0627\u0644\u0646\u0645\u0644"},{id:2262,region_name:"Dar el Ouassaa - \u062f\u0627\u0631 \u0627\u0644\u0648\u0627\u0633\u0639\u0629"},{id:2263,region_name:"Deir El Ahmar - \u062f\u064a\u0631 \u0627\u0644\u0627\u062d\u0645\u0631"},{id:2264,region_name:"Deir Mar Maroun Baalbek - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0645\u0627\u0631\u0648\u0646 \u0628\u0639\u0644\u0628\u0643"},{id:2265,region_name:"Douris - \u062f\u0648\u0631\u064a\u0633"},{id:2266,region_name:"El Aaiara - \u0639\u064a\u0627\u0631\u0629"},{id:2267,region_name:"El Ain - \u0627\u0644\u0639\u064a\u0646"},{id:2268,region_name:"El Barake - \u0627\u0644\u0628\u0631\u0643\u0629"},{id:2269,region_name:"El Faqrat - \u0641\u0642\u0631\u0627\u062a"},{id:2270,region_name:"El Laouze - \u0627\u0644\u0644\u0648\u0632\u0629"},{id:2271,region_name:"El Maalqa - \u0645\u0639\u0644\u0642\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:2272,region_name:"El Marmagha - \u0645\u0631\u0645\u0627\u063a\u0627"},{id:2273,region_name:"El Qaa - \u0627\u0644\u0642\u0627\u0639"},{id:2274,region_name:"El Qerrami - \u0642\u0631\u0627\u0645\u064a"},{id:2275,region_name:"En Nouqra - \u0646\u0642\u0631\u0629"},{id:2276,region_name:"Fakehe - \u0641\u0627\u0643\u0647\u0629"},{id:2277,region_name:"Flaoui - \u0641\u0644\u0627\u0648\u064a"},{id:2278,region_name:"Freij - \u0641\u0631\u064a\u062c"},{id:2279,region_name:"Hadet Hermel - \u062d\u062f\u062a \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2280,region_name:"Hai el Mathane - \u062d\u064a \u0627\u0644\u0645\u0637\u062d\u0646\u0629"},{id:2281,region_name:"Halbata - \u062d\u0644\u0628\u0627\u062a\u0627"},{id:2282,region_name:"Ham - \u062d\u0627\u0645"},{id:2283,region_name:"Haouch Barada - \u062d\u0648\u0634 \u0628\u0631\u062f\u0649"},{id:2284,region_name:"Haouch Ed Dahab - \u062d\u0648\u0634 \u0627\u0644\u062f\u0647\u0628"},{id:2285,region_name:"Haouch En Nabi - \u062d\u0648\u0634 \u0627\u0644\u0646\u0628\u064a"},{id:2286,region_name:"Haouch Snaid - \u062d\u0648\u0634 \u0633\u0646\u064a\u062f"},{id:2287,region_name:"Haouch Tall Safiye - \u062d\u0648\u0634 \u062a\u0644 \u0635\u0641\u064a\u0629"},{id:2288,region_name:"Haouerte - \u062d\u0648\u0627\u0631\u062a\u0647"},{id:2289,region_name:"Haour Taala - \u062d\u0648\u0631 \u062a\u0639\u0644\u0627"},{id:2290,region_name:"Harabta - \u062d\u0631\u0628\u062a\u0627"},{id:2291,region_name:"Harfouch - \u062d\u0631\u0641\u0648\u0634"},{id:2292,region_name:"Hfayer - \u062d\u0641\u0627\u064a\u0631"},{id:2293,region_name:"Hizzine - \u062d\u0632\u064a\u0646"},{id:2294,region_name:"Hosn ech Chadoura - \u062d\u0635\u0646 \u0627\u0644\u0634\u0627\u062f\u0648\u0631\u0627 "},{id:2295,region_name:"Houch Er Rafqa - \u062d\u0648\u0634 \u0627\u0644\u0631\u0627\u0641\u0642\u0629"},{id:2296,region_name:"Iaat - \u0627\u064a\u0639\u0627\u062a"},{id:2297,region_name:"Jabaa - \u062c\u0628\u0639\u0627"},{id:2298,region_name:"Jabal Ech Chaaibe - \u062c\u0628\u0644 \u0627\u0644\u0634\u0639\u064a\u0628\u0629"},{id:2299,region_name:"Jabboule - \u062c\u0628\u0648\u0644\u0629"},{id:2300,region_name:"Janta - \u062c\u0646\u062a\u0627"},{id:2301,region_name:"Jdaide Fekehe - \u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u0641\u0627\u0643\u0647\u0629"},{id:2302,region_name:"Joubaniyeh - \u062c\u0648\u0628\u0627\u0646\u064a\u0629"},{id:2303,region_name:"Kfar Dabach - \u0643\u0641\u0631 \u062f\u0628\u0634"},{id:2304,region_name:"Kfar Dane - \u0643\u0641\u0631 \u062f\u0627\u0646"},{id:2305,region_name:"Kharayeb - \u0627\u0644\u062e\u0631\u0627\u0626\u0628"},{id:2306,region_name:"Khermateh - \u062e\u0648\u0631\u0645\u0627\u062a\u0627"},{id:2307,region_name:"Khirbet Daoud Baalbek - \u062e\u0631\u0628\u0629 \u062f\u0627\u0648\u0648\u062f \u0628\u0639\u0644\u0628\u0643"},{id:2308,region_name:"Khirbet et Tine - \u062e\u0631\u0628\u0629 \u0627\u0644\u062a\u064a\u0646\u0647"},{id:2309,region_name:"Khirbet Haouerte - \u062e\u0631\u0628\u0629 \u062d\u0648\u0627\u0631\u062a\u0647"},{id:2310,region_name:"Khirbet Younine - \u062e\u0631\u0628\u0629 \u064a\u0648\u0646\u064a\u0646"},{id:2311,region_name:"Khodor - \u062e\u0636\u0631 "},{id:2312,region_name:"Khraibe - \u062e\u0631\u064a\u0628\u0629 "},{id:2313,region_name:"Knaisse - \u0643\u0646\u064a\u0633\u0629 "},{id:2314,region_name:"Laboue - \u0644\u0628\u0648\u0629"},{id:2315,region_name:"Maarboun - \u0645\u0639\u0631\u0628\u0648\u0646"},{id:2316,region_name:"Mahatta - \u0627\u0644\u0645\u062d\u0637\u0629"},{id:2317,region_name:"Majdaloun - \u0645\u062c\u062f\u0644\u0648\u0646"},{id:2318,region_name:"Maql el Bouadte - \u0645\u0642\u0644 \u0627\u0644\u0628\u0648\u0627\u062f\u062a\u064a"},{id:2319,region_name:"Maqne - \u0645\u0642\u0646\u0629"},{id:2320,region_name:"Masnaa - \u0627\u0644\u0645\u0635\u0646\u0639"},{id:2321,region_name:"Masnaa es Zohr - \u0645\u0635\u0646\u0639 \u0627\u0644\u0632\u0647\u0631"},{id:2322,region_name:"Mathanet Mousrayeh - \u0645\u0637\u062d\u0646\u0629 \u0645\u0635\u0631\u0627\u064a\u0629"},{id:2323,region_name:"Mazraat al Ramassy - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0631\u0645\u0627\u0633\u0627"},{id:2324,region_name:"Mazraat Al Souaydane - \u0645\u0632\u0631\u0639\u0629 \u0622\u0644 \u0633\u0648\u064a\u062f\u0627\u0646 "},{id:2325,region_name:"Mazraat al Takch - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0637\u0642\u0634"},{id:2326,region_name:"Mazraat Beit el Ghoussain - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0627\u0644\u063a\u0635\u064a\u0646"},{id:2327,region_name:"Mazraat Beit Slaibi - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0635\u0644\u064a\u0628\u064a"},{id:2328,region_name:"Mazraat Ed Dallil - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0636\u0644\u064a\u0644"},{id:2329,region_name:"Mazraat ed Dhour - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0636\u0647\u0648\u0631"},{id:2330,region_name:"Mazraat Es Saiyed - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0633\u064a\u062f"},{id:2331,region_name:"Mazraat Matar - \u0645\u0632\u0631\u0639\u0629 \u0645\u0637\u0631"},{id:2332,region_name:"Mazraat Oumm Aali - \u0645\u0632\u0631\u0639\u0629 \u0627\u0645 \u0639\u0644\u064a"},{id:2333,region_name:"Mchaitiye - \u0645\u0634\u064a\u062a\u064a\u0629"},{id:2334,region_name:"Mehairfe - \u0645\u062d\u064a\u0631\u0641\u0629"},{id:2335,region_name:"Mhattat Ras Baalbeck - \u0627\u0644\u0645\u062d\u0637\u0629 \u0631\u0627\u0633 \u0628\u0639\u0644\u0628\u0643"},{id:2336,region_name:"Mkaybel Al Kala' - \u0645\u0642\u064a\u0627\u0644 \u0627\u0644\u0642\u0644\u0639\u0629"},{id:2337,region_name:"Moqraq - \u0627\u0644\u0645\u0642\u0631\u0642"},{id:2338,region_name:"Mrah Beit Aassaf - \u0645\u0631\u0627\u062d \u0628\u064a\u062a \u0639\u0633\u0627\u0641"},{id:2339,region_name:"Mrah Beit el Qazah - \u0645\u0631\u0627\u062d \u0628\u064a\u062a \u0627\u0644\u0642\u0632\u062d"},{id:2340,region_name:"Mrah Beit Slim - \u0645\u0631\u0627\u062d \u0628\u064a\u062a \u0633\u0644\u064a\u0645"},{id:2341,region_name:"Mrah Bou Brahim - \u0645\u0631\u0627\u062d \u0628\u0648 \u0628\u0631\u0627\u0647\u064a\u0645"},{id:2342,region_name:"Mrah Bou Chahine - \u0645\u0631\u0627\u062d \u0628\u0648 \u0634\u0627\u0647\u064a\u0646"},{id:2343,region_name:"Mrah ech Chmis - \u0645\u0631\u0627\u062d \u0627\u0644\u0634\u0645\u064a\u0633"},{id:2344,region_name:"Mrah ech Choaab - \u0645\u0631\u0627\u062d \u0627\u0644\u0634\u0639\u0627\u0628"},{id:2345,region_name:"Mrah ej Jamal - \u0645\u0631\u0627\u062d "},{id:2346,region_name:"Mrah ej Jeddaoui - \u0645\u0631\u0627\u062d \u0627\u0644\u062c\u062f\u0627\u0648\u064a"},{id:2347,region_name:"Mrah El Aabed - \u0645\u0631\u0627\u0647 \u0627\u0644\u0639\u0628\u062f"},{id:2348,region_name:"Mrah El Aaouja - \u0645\u0631\u0627\u062d \u0627\u0644\u0639\u0648\u062c\u0627 "},{id:2349,region_name:"Mrah El Aassi - \u0645\u0631\u0627\u062d \u0627\u0644\u0639\u0627\u0635\u064a"},{id:2350,region_name:"Mrah el Ahmar - \u0645\u0631\u0627\u062d \u0627\u0644\u0627\u062d\u0645\u0631"},{id:2351,region_name:"Mrah el Blata - \u0645\u0631\u0627\u062d \u0627\u0644\u0628\u0644\u0627\u0637\u0629"},{id:2352,region_name:"Mrah EL Harfouch - \u0645\u0631\u0627\u062d \u0627\u0644\u062d\u0631\u0641\u0648\u0634"},{id:2353,region_name:"Mrah es Sirghane - \u0645\u0631\u0627\u062d \u0627\u0644\u0633\u0631\u063a\u0627\u0646\u0647"},{id:2354,region_name:"Mrah Haissoun - \u0645\u0631\u0627\u062d \u062d\u064a\u0635\u0648\u0646"},{id:2355,region_name:"Mrah Kloude - \u0645\u0631\u0627\u062d \u0627\u0644\u0642\u0644\u0648\u062f"},{id:2356,region_name:"Mrah Najib - \u0645\u0631\u0627\u062d \u0646\u062c\u064a\u0628"},{id:2357,region_name:"Mrah Rafi - \u0645\u0631\u0627\u062d \u0631\u0627\u0641\u064a"},{id:2358,region_name:"Mrah Semaan - \u0645\u0631\u0627\u062d \u0633\u0645\u0639\u0627\u0646"},{id:2359,region_name:"Mrah Soukkar - \u0645\u0631\u0627\u062d \u0633\u0643\u0631"},{id:2360,region_name:"Nabha - \u0646\u0628\u062d\u0627"},{id:2361,region_name:"Nabha Al Mohfara - \u0646\u0628\u062d\u0627 \u0627\u0644\u0645\u062d\u0641\u0627\u0631\u0629"},{id:2362,region_name:"Nabi Chit - \u0646\u0628\u064a \u0634\u064a\u062a"},{id:2363,region_name:"Nabi Osmane - \u0646\u0628\u064a \u0639\u062b\u0645\u0627\u0646"},{id:2364,region_name:"Nabi Rachade - \u0646\u0628\u064a \u0631\u0634\u0627\u062f\u0647"},{id:2365,region_name:"Nabi Sbat - \u0627\u0644\u0646\u0628\u064a \u0633\u0628\u0627\u0637"},{id:2366,region_name:"Nahle - \u0646\u062d\u0644\u0647 "},{id:2367,region_name:"Qaa Jouar Maqiyeh - \u0642\u0627\u0639 \u062c\u0648\u0627\u0631 \u0645\u0643\u064a\u0629"},{id:2368,region_name:"Qaa Ouadi el Khanzir - \u0642\u0627\u0639 \u0648\u0627\u062f\u064a \u0627\u0644\u062e\u0646\u0632\u064a\u0631"},{id:2369,region_name:"Qalaat Bakdach - \u0642\u0644\u0639\u0629 \u0628\u0643\u062f\u0627\u0634"},{id:2370,region_name:"Qalb es Sabaa - \u0645\u0632\u0631\u0639\u0629 \u0642\u0644\u062f \u0627\u0644\u0633\u0628\u0639"},{id:2371,region_name:"Qarha - \u0642\u0631\u062d\u0627"},{id:2372,region_name:"Qiddam - \u0627\u0644\u0642\u062f\u0627\u0645"},{id:2373,region_name:"Qlaile - \u0642\u0644\u064a\u0644\u0629 "},{id:2374,region_name:"Qsarnaba - \u0642\u0635\u0631\u0646\u0627\u0628\u0627"},{id:2375,region_name:"Ram - \u0627\u0644\u0631\u0627\u0645"},{id:2376,region_name:"Ras al Assy - \u0631\u0627\u0633 \u0627\u0644\u0639\u0627\u0635\u064a "},{id:2377,region_name:"Ras Baalbek - \u0631\u0627\u0633 \u0628\u0639\u0644\u0628\u0643"},{id:2378,region_name:"Ras Baalbek ech Charqi - \u0631\u0627\u0633 \u0628\u0639\u0644\u0628\u0643 \u0627\u0644\u0634\u0631\u0642\u064a"},{id:2379,region_name:"Ras Baalbek es Sahel - \u0631\u0627\u0633 \u0628\u0639\u0644\u0628\u0643 \u0627\u0644\u0633\u0647\u0644"},{id:2380,region_name:"Rasm El Hadet - \u0631\u0633\u0645 \u0627\u0644\u062d\u062f\u062b"},{id:2381,region_name:"Riha - \u0631\u064a\u062d\u0627"},{id:2382,region_name:"Saaide - \u0633\u0639\u064a\u062f\u0629"},{id:2383,region_name:"Safra - \u0635\u0641\u0631\u0627"},{id:2384,region_name:"Saidet ed Dalil - \u0633\u064a\u062f\u0629 \u0627\u0644\u0636\u0644\u064a\u0644"},{id:2385,region_name:"Saraain el Faouqa - \u0633\u0631\u0639\u064a\u0646 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2386,region_name:"Saraain et Tahta - \u0633\u0631\u0639\u064a\u0646 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2387,region_name:"Sbouba - \u0635\u0628\u0648\u0628\u0627"},{id:2388,region_name:"Sifri - \u0633\u0641\u0631\u064a"},{id:2389,region_name:"Siret Hanna - \u0633\u064a\u0631\u0629 \u0647\u0646\u0627"},{id:2390,region_name:"Slouqi - \u0633\u0644\u0648\u0642\u064a"},{id:2391,region_name:"Taibe Baalbek - \u0637\u064a\u0628\u0629 \u0628\u0639\u0644\u0628\u0643"},{id:2392,region_name:"Talia - \u0637\u0644\u064a\u0627"},{id:2393,region_name:"Tall Sougha - \u062a\u0644 \u0633\u063a\u0649"},{id:2394,region_name:"Tallet ed Deir - \u062a\u0644\u0629 \u0627\u0644\u062f\u064a\u0631"},{id:2395,region_name:"Tammine et Tahta - \u062a\u0645\u0646\u064a\u0646 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2396,region_name:"Tamnine El Faouqa - \u062a\u0645\u0646\u064a\u0646 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2397,region_name:"Taraiya - \u0637\u0627\u0631\u064a\u0627"},{id:2398,region_name:"Tfail - \u0637\u0641\u064a\u0644"},{id:2399,region_name:"Toufiqiye - \u0627\u0644\u062a\u0648\u0641\u064a\u0642\u064a\u0629"},{id:2400,region_name:"Wadi el Assouad - \u0648\u0627\u062f\u064a \u0627\u0644\u0627\u0633\u0648\u062f"},{id:2401,region_name:"Wadi el Oss - \u0648\u0627\u062f\u064a \u0627\u0644\u0642\u0635\u0635"},{id:2402,region_name:"Yahfoufa - \u064a\u062d\u0641\u0648\u0641\u0627"},{id:2403,region_name:"Yammoune - \u064a\u0645\u0648\u0646\u0629"},{id:2404,region_name:"Younine - \u064a\u0648\u0646\u064a\u0646"},{id:2405,region_name:"Zabboud - \u0632\u0628\u0648\u062f"},{id:2406,region_name:"Zarayeb - \u0632\u0631\u0627\u064a\u0628"},{id:2407,region_name:"Zarayeb Choukr - \u0632\u0631\u0627\u064a\u0628 \u0634\u0643\u0631"},{id:2408,region_name:"Zeribet es Sabha - \u0632\u0631\u064a\u0628\u0629 \u0627\u0644\u0635\u0628\u062d\u0627"},{id:2409,region_name:"Zrazir - \u0632\u0631\u0627\u0632\u064a\u0631"}]},{id:3,DistrictDescription:"El Hermel - \xa0\u0627\u0644\u0647\u0631\u0645\u0644",Cities:[{id:2410,region_name:"Aaqabe - \u0639\u0642\u0628\u0629"},{id:2411,region_name:"Ain al Jadideh - \u0639\u064a\u0646 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2412,region_name:"Ain el bayda - \u0639\u064a\u0646 \u0627\u0644\u0628\u064a\u0636\u0627\u0621"},{id:2413,region_name:"Bdita - \u0628\u062f\u064a\u062a\u0627"},{id:2414,region_name:"Beit Aallam - \u0628\u064a\u062a \u0639\u0644\u0627\u0645"},{id:2415,region_name:"Beit Aallaou - \u0628\u064a\u062a \u0639\u0644\u0627\u0651\u0648"},{id:2416,region_name:"Beit es Semmaqa - \u0628\u064a\u062a \u0627\u0644\u0633\u0645\u0627\u0642\u0629"},{id:2417,region_name:"Beit Hira - \u0628\u064a\u062a \u062d\u064a\u0631\u0627"},{id:2418,region_name:"Berghoch - \u0628\u0631\u063a\u0634"},{id:2419,region_name:"Biyout Aawad - \u0628\u064a\u0648\u062a \u0639\u0648\u0627\u062f"},{id:2420,region_name:"Biyout el Ain - \u0628\u064a\u0648\u062a \u0627\u0644\u0639\u064a\u0646"},{id:2421,region_name:"Biyout el Hajj Hassan - \u0628\u064a\u0648\u062a \u0627\u0644\u062d\u0627\u062c \u062d\u0633\u0646"},{id:2422,region_name:"Biyout er Rouais - \u0628\u064a\u0648\u062a \u0627\u0644\u0631\u0648\u064a\u0633"},{id:2423,region_name:"Biyout es Souh - \u0628\u064a\u0648\u062a \u0627\u0644\u0633\u0648\u062d"},{id:2424,region_name:"Bou Sawaya - \u0628\u0648 \u0635\u0648\u0627\u064a\u0627"},{id:2425,region_name:"Bouaida - \u0628\u0648\u064a\u0636\u0629 "},{id:2426,region_name:"Boustane - \u0628\u0633\u062a\u0627\u0646 "},{id:2427,region_name:"Breij - \u0627\u0644\u0628\u0631\u064a\u062c"},{id:2428,region_name:"Brissa - \u0628\u0631\u064a\u0635\u0627"},{id:2429,region_name:"Charbine - \u0634\u0631\u0628\u064a\u0646"},{id:2430,region_name:"Chouaghir - \u0634\u0648\u0627\u063a\u064a\u0631"},{id:2431,region_name:"Ed Daoura el hermel - \u0627\u0644\u062f\u0648\u0631\u0629 \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2432,region_name:"El Baaoul - \u0627\u0644\u0628\u0639\u0648\u0644"},{id:2433,region_name:"El Mdawesh - \u0645\u062f\u0627\u0648\u0634"},{id:2434,region_name:"El Ouaqf - \u0627\u0644\u0648\u0642\u0641"},{id:2435,region_name:"El Qraita - \u0642\u0631\u064a\u062a\u064a"},{id:2436,region_name:"Es Souaidiye - \u0633\u0648\u064a\u062f\u064a\u0629"},{id:2437,region_name:"Faara - \u0641\u0639\u0631\u0627"},{id:2438,region_name:"Fissane - \u0641\u064a\u0633\u0627\u0646"},{id:2439,region_name:"Haouch Es Saiyad Aali - \u062d\u0648\u0634 \u0627\u0644\u0633\u064a\u062f \u0639\u0644\u064a"},{id:2440,region_name:"Haouchariye - \u0647\u0648\u0634\u0631\u064a\u0629"},{id:2441,region_name:"Haret El Maasser - \u062d\u0627\u0631\u0629 \u0627\u0644\u0645\u0639\u0627\u0635\u0631"},{id:2442,region_name:"Hariqa el hermel - \u062d\u0631\u064a\u0642\u0629 \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2443,region_name:"Hawch Beit Ismail - \u062d\u0648\u0634 \u0628\u064a\u062a \u0627\u0633\u0645\u0627\u0639\u064a\u0644"},{id:2444,region_name:"Hermel - \u0647\u0631\u0645\u0644"},{id:2445,region_name:"Hermel Jbab - \u0647\u0631\u0645\u0644 \u062c\u0628\u0627\u0628"},{id:2446,region_name:"Hmaire - \u062d\u0645\u064a\u0631\u0629"},{id:2447,region_name:"Jawz - \u062c\u0648\u0632"},{id:2448,region_name:"Jisr el Aassi - \u062c\u0633\u0631 \u0627\u0644\u0639\u0627\u0635\u064a"},{id:2449,region_name:"Jouar El Hachich - \u062c\u0648\u0627\u0631 \u0627\u0644\u062d\u0634\u064a\u0634"},{id:2450,region_name:"Jouret el Mzar - \u062c\u0648\u0631\u0629 \u0627\u0644\u0645\u0632\u0627\u0631"},{id:2451,region_name:"Kouakh - \u0643\u0648\u0627\u062e"},{id:2452,region_name:"Maaisr - \u0645\u0639\u064a\u0635\u0631\u0629"},{id:2453,region_name:"Mansoureh - \u0645\u0646\u0635\u0648\u0631\u0629"},{id:2454,region_name:"Marj Hine - \u0645\u0631\u062c\u062d\u064a\u0646"},{id:2455,region_name:"Mazraat Beit el Fqih - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0627\u0644\u0641\u0642\u064a\u0647"},{id:2456,region_name:"Mazraat Beit Et Tachm - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0627\u0644\u0637\u0634\u0645"},{id:2457,region_name:"Mazraat Et Talle - \u0645\u0631\u0627\u062d \u0627\u0644\u062a\u0644\u0629"},{id:2458,region_name:"Mnaira - \u0645\u0646\u064a\u0631\u0629"},{id:2459,region_name:"Mrah Aabbas - \u0645\u0631\u0627\u062d \u0639\u0628\u0627\u0633"},{id:2460,region_name:"Mrah Beit Aalaoui - \u0645\u0631\u0627\u062d \u0628\u064a\u062a \u0639\u0644\u0627\u0648"},{id:2461,region_name:"Mrah Bou Kamar al Dine - \u0645\u0631\u0627\u062d \u0628\u0648 \u0642\u0645\u0631 \u0627\u0644\u062f\u064a\u0646"},{id:2462,region_name:"Mrah Ech Chaab - \u0645\u0631\u0627\u062d \u0627\u0644\u0634\u0639\u0627\u0628 \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2463,region_name:"Mrah ech Charqi - \u0645\u0631\u0627\u062d \u0627\u0644\u0634\u0631\u0642\u064a"},{id:2464,region_name:"Mrah ech Chnain - \u0645\u0631\u0627\u062d \u0634\u0646\u064a\u0646"},{id:2465,region_name:"Mrah el Aaqabe - \u0645\u0631\u0627\u062d \u0627\u0644\u0639\u0642\u0628\u0629"},{id:2466,region_name:"Mrah El Ain - \u0645\u0631\u0627\u062d \u0627\u0644\u0639\u064a\u0646"},{id:2467,region_name:"Mrah el Arab - \u0645\u0631\u0627\u062d \u0627\u0644\u0639\u0631\u0628"},{id:2468,region_name:"Mrah El Dalil - \u0645\u0631\u0627\u062d \u0627\u0644\u062f\u0644\u064a\u0644"},{id:2469,region_name:"Mrah el Gharbi - \u0645\u0631\u0627\u062d \u0627\u0644\u063a\u0631\u0628\u064a"},{id:2470,region_name:"Mrah el Mahlise - \u0645\u0631\u0627\u062d \u0627\u0644\u0645\u062d\u0644\u064a\u0633\u0629"},{id:2471,region_name:"Mrah El Mouchref - \u0645\u0631\u0627\u062d \u0627\u0644\u0645\u0634\u0631\u0641"},{id:2472,region_name:"Mrah El Mougher - \u0645\u0631\u0627\u062d \u0627\u0644\u0645\u063a\u0631"},{id:2473,region_name:"Mrah el Qorne - \u0645\u0631\u0627\u062d \u0627\u0644\u0642\u0631\u0646\u0629"},{id:2474,region_name:"Mrah el Qraita - \u0645\u0631\u0627\u062d \u0627\u0644\u0642\u0631\u064a\u062a\u0627"},{id:2475,region_name:"Mrah es Siyaid - \u0645\u0631\u0627\u062d \u0627\u0644\u0633\u064a\u0627\u062f"},{id:2476,region_name:"Mrah esh Shmis - \u0645\u0631\u0627\u062d \u0627\u0644\u0634\u0645\u064a\u0633 \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2477,region_name:"Mrah Ez Zakbe - \u0645\u0631\u0627\u062d \u0627\u0644\u0632\u0643\u0628\u0629"},{id:2478,region_name:"Mrah Houssain Taane - \u0645\u0631\u0627\u062d \u062d\u0633\u064a\u0646 \u0637\u0639\u0627\u0646"},{id:2479,region_name:"Mrah Naaouas - \u0645\u0631\u0627\u062d \u0627\u0644\u0646\u0648\u0627\u0633"},{id:2480,region_name:"Mrah Sejoud - \u0645\u0631\u0627\u062d \u0633\u062c\u062f"},{id:2481,region_name:"Mrah Yassine - \u0645\u0631\u0627\u062d \u064a\u0627\u0633\u064a\u0646"},{id:2482,region_name:"Nasriye - \u0646\u0627\u0635\u0631\u064a\u0629 \u0627\u0644\u0647\u0631\u0645\u0644"},{id:2483,region_name:"Ouadi en Nayra - \u0648\u0627\u062f\u064a \u0627\u0644\u0646\u064a\u0631\u0629"},{id:2484,region_name:"Ouadi Er Ratle - \u0648\u0627\u062f\u064a \u0627\u0644\u0631\u0637\u0644"},{id:2485,region_name:"Ouadi et Tourkmane - \u0648\u0627\u062f\u064a \u0627\u0644\u062a\u0631\u0643\u0645\u0627\u0646"},{id:2486,region_name:"Qanafez - \u0642\u0646\u0627\u0641\u0630"},{id:2487,region_name:"Qasr - \u0627\u0644\u0642\u0635\u0631"},{id:2488,region_name:"Quadi el Karm - \u0648\u0627\u062f\u064a \u0627\u0644\u0643\u0631\u0645"},{id:2489,region_name:"Ras Baalbek el Gharbi - \u0631\u0627\u0633 \u0628\u0639\u0644\u0628\u0643 \u0627\u0644\u063a\u0631\u0628\u064a"},{id:2490,region_name:"Ras Baalbek Ouadi Faara - \u0631\u0627\u0633 \u0628\u0639\u0644\u0628\u0643 \u0648\u0627\u062f\u064a \u0641\u0639\u0631\u0627"},{id:2491,region_name:"Salhat El Ma - \u0633\u0647\u0644\u0627\u062a \u0627\u0644\u0645\u064a"},{id:2492,region_name:"Sharbine el Faouqa - \u0634\u0631\u0628\u064a\u0646 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2493,region_name:"Souaisse - \u0627\u0644\u0633\u0648\u064a\u0633\u0629 "},{id:2494,region_name:"Tall El far - \u062a\u0644 \u0627\u0644\u0641\u0627\u0631"},{id:2495,region_name:"Wadi Bnit - \u0648\u0627\u062f\u064a \u0628\u0646\u064a\u062a"},{id:2496,region_name:"Wadi Faara - \u0648\u0627\u062f\u064a \u0641\u0639\u0631\u0627"},{id:2497,region_name:"Zighrine - \u0632\u063a\u0631\u064a\u0646"},{id:2498,region_name:"Zighrine Et Tahta - \u0632\u063a\u0631\u064a\u0646 \u0627\u0644\u062a\u062d\u062a\u0649"},{id:2499,region_name:"Zouaitini Zighrine - \u0627\u0644\u0632\u0648\u064a\u062a\u064a\u0646\u0647 \u0632\u063a\u0631\u064a\u0646"}]}]},{id:3,GovernorateDescription:"Beirut - \u0628\u064a\u0631\u0648\u062a",Districts:[{id:4,DistrictDescription:"Beirut - \u0628\u064a\u0631\u0648\u062a",Cities:[{id:2500,region_name:"Aadlyeh - \u0627\u0644\u0639\u062f\u0644\u064a\u0629"},{id:2501,region_name:"Achrafiye - \u0627\u0644\u0627\u0634\u0631\u0641\u064a\u0629"},{id:2502,region_name:"Ain El Tine - \u0639\u064a\u0646 \u0627\u0644\u062a\u064a\u0646\u0629"},{id:2503,region_name:"Ain Mreisse - \u0639\u064a\u0646 \u0627\u0644\u0645\u0631\u064a\u0633\u0647"},{id:2504,region_name:"Al Hikmat - \u062d\u0643\u0645\u0629"},{id:2505,region_name:"Bab idriss - \u0628\u0627\u0628 \u0625\u062f\u0631\u064a\u0633"},{id:2506,region_name:"Bachoura - \u0628\u0627\u0634\u0648\u0631\u0629"},{id:2507,region_name:"Basta Faouka - \u0628\u0633\u0637\u0627 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2508,region_name:"Basta Tahta - \u0628\u0633\u0637\u0627 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2509,region_name:"Beirut - \u0628\u064a\u0631\u0648\u062a"},{id:2510,region_name:"Beirut Central District - \u0648\u0633\u0637 \u0628\u064a\u0631\u0648\u062a"},{id:2511,region_name:"Bourj Abi Haidar - \u0628\u0631\u062c \u0623\u0628\u0648 \u062d\u064a\u062f\u0631"},{id:2512,region_name:"Champ de courses - \u0645\u064a\u062f\u0627\u0646 \u0633\u0628\u0627\u0642 \u0627\u0644\u062e\u064a\u0644"},{id:2513,region_name:"Corniche El Naher - \u0643\u0648\u0631\u0646\u064a\u0634 \u0627\u0644\u0646\u0647\u0631"},{id:2514,region_name:"Dar Al Fatwa - \u062f\u0627\u0631\u0627\u0644\u0641\u062a\u0648\u0649"},{id:2515,region_name:"Ej Jeitaoui - \u062c\u0639\u064a\u062a\u0627\u0648\u064a"},{id:2516,region_name:"El Aamliye - \u0639\u0627\u0645\u0644\u064a\u0629"},{id:2517,region_name:"El Ghabe - \u063a\u0627\u0628\u064a"},{id:2518,region_name:"El Hamra - \u062d\u0645\u0631\u0627"},{id:2519,region_name:"El Horge - \u062d\u0631\u0634"},{id:2520,region_name:"El Majidiye Beirut - \u0645\u062c\u064a\u062f\u064a\u0629 (\u0628\u064a\u0631\u0648\u062a)"},{id:2521,region_name:"El Manara - \u0645\u0646\u0627\u0631\u0629"},{id:2522,region_name:"El Wata - \u0627\u0644\u0648\u0637\u0649"},{id:2523,region_name:"El Zarif - \u0638\u0631\u064a\u0641"},{id:2524,region_name:"Fourn el Hayek - \u0641\u0631\u0646 \u0627\u0644\u062d\u0627\u064a\u0643"},{id:2525,region_name:"Gemmayze - \u062c\u0645\u064a\u0632\u0629"},{id:2526,region_name:"Grand Serail - \u0633\u0631\u0627\u064a \u0627\u0644\u0643\u0628\u064a\u0631"},{id:2527,region_name:"Hotel Dieu - \u0627\u0648\u062a\u064a\u0644 \u062f\u064a\u0648"},{id:2528,region_name:"Jamia - \u0627\u0644\u062c\u0627\u0645\u0639\u0629 "},{id:2529,region_name:"Jisr - \u062c\u0633\u0631"},{id:2530,region_name:"Jounblat - \u062c\u0646\u0628\u0644\u0627\u0637"},{id:2531,region_name:"Khodr - \u0627\u0644\u062e\u0636\u0631"},{id:2532,region_name:"La Sagesse - \u0627\u0644\u062d\u0643\u0645\u0629"},{id:2533,region_name:"Malaab - \u0645\u0644\u0639\u0628"},{id:2534,region_name:"Manara - \u0627\u0644\u0645\u0646\u0627\u0631\u0629"},{id:2535,region_name:"Mar Elias - \u0645\u0627\u0631 \u0627\u0644\u064a\u0627\u0633"},{id:2536,region_name:"Mar Maroun - \u0645\u0627\u0631 \u0645\u0627\u0631\u0648\u0646"},{id:2537,region_name:"Mar Mitr - \u0645\u0627\u0631 \u0645\u062a\u0631"},{id:2538,region_name:"Mar Mkhayel - \u0645\u0627\u0631 \u0645\u062e\u0627\u064a\u0644"},{id:2539,region_name:"Mar Nqoula - \u0645\u0627\u0631 \u0646\u0642\u0648\u0644\u0627"},{id:2540,region_name:"Marfaa - \u0645\u0631\u0641\u0623"},{id:2541,region_name:"Mazraa - \u0627\u0644\u0645\u0632\u0631\u0639\u0629"},{id:2542,region_name:"Medouar - \u0645\u062f\u0648\u0631"},{id:2543,region_name:"Minet el Hosn - \u0645\u064a\u0646\u0627 \u0627\u0644\u062d\u0635\u0646"},{id:2544,region_name:"Moussaitbe - \u0645\u0635\u064a\u0637\u0628\u0629"},{id:2545,region_name:"Moustachfa er Roum - \u0645\u0633\u062a\u0634\u0641\u0649 \u0627\u0644\u0631\u0648\u0645"},{id:2546,region_name:"Najmeh - \u0627\u0644\u0646\u062c\u0645\u0629"},{id:2547,region_name:"Nasra - \u0627\u0644\u0646\u0627\u0635\u0631\u0629"},{id:2548,region_name:"Palais De Justice - \u0642\u0635\u0631 \u0627\u0644\u0639\u062f\u0644"},{id:2549,region_name:"Parc - \u0633\u0628\u0627\u0642 \u0627\u0644\u062e\u064a\u0644"},{id:2550,region_name:"Patriarcat - \u0628\u0637\u0631\u0643\u064a\u0629"},{id:2551,region_name:"Place de l'Etoile - \u0633\u0627\u062d\u0629 \u0627\u0644\u0646\u062c\u0645\u0629"},{id:2552,region_name:"Qantari - \u0642\u0646\u0637\u0627\u0631\u064a"},{id:2553,region_name:"Qobaiyat - \u0642\u0628\u064a\u0627\u062a"},{id:2554,region_name:"Qoraitem - \u0642\u0631\u064a\u0637\u0645"},{id:2555,region_name:"Ramlet el Bayda - \u0627\u0644\u0631\u0645\u0644\u0629 \u0627\u0644\u0628\u064a\u0636\u0627"},{id:2556,region_name:"Raoucheh - \u0631\u0648\u0634\u0647"},{id:2557,region_name:"Ras Beirut - \u0631\u0627\u0633 \u0628\u064a\u0631\u0648\u062a"},{id:2558,region_name:"Ras El Nabaa - \u0631\u0627\u0633 \u0627\u0644\u0646\u0628\u0639"},{id:2559,region_name:"Remeil - \u0631\u0645\u064a\u0644"},{id:2560,region_name:"Saife - \u0635\u064a\u0641\u064a"},{id:2561,region_name:"Sanayeh - \u0627\u0644\u0635\u0646\u0627\u0626\u0639"},{id:2562,region_name:"Sioufi - \u0627\u0644\u0633\u064a\u0648\u0641\u064a"},{id:2563,region_name:"Snoubra - \u0635\u0646\u0648\u0628\u0631\u0647"},{id:2564,region_name:"Tallet Druze - \u062a\u0644\u0629 \u0627\u0644\u062f\u0631\u0648\u0632"},{id:2565,region_name:"Tallet el Khayat - \u062a\u0644\u0629 \u0627\u0644\u062e\u064a\u0627\u0637"},{id:2566,region_name:"Tariq El Jdide - \u0637\u0631\u064a\u0642 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:2567,region_name:"Unesco - \u0627\u0644\u0627\u0648\u0646\u0633\u0643\u0648"},{id:2568,region_name:"Universite Americaine - \u0627\u0644\u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0627\u0645\u064a\u0631\u0643\u064a\u0629"},{id:2569,region_name:"Universite St Joseph - \u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u062f\u064a\u0633 \u064a\u0648\u0633\u0641"},{id:2570,region_name:"Zoqaq el Blat - \u0632\u0642\u0627\u0642 \u0627\u0644\u0628\u0644\u0627\u0637"}]},{id:27,DistrictDescription:"Dahie - \u0636\u0627\u062d\u064a\u0629",Cities:[{id:3055,region_name:"Bir el AAbed - \u0628\u0626\u0631 \u0627\u0644\u0639\u0628\u062f"},{id:3056,region_name:"Bir Hassan - \u0628\u0626\u0631 \u062d\u0633\u0646"},{id:3058,region_name:"Borj el Brajne - \u0628\u0631\u062c \u0627\u0644\u0628\u0631\u0627\u062c\u0646\u0629"},{id:3068,region_name:"Chiayah - \u0634\u064a\u0627\u062d"},{id:3084,region_name:"El Ouzaai - \u0627\u0648\u0632\u0627\u0639\u064a"},{id:3086,region_name:"Er Rouais - \u0627\u0644\u0631\u0648\u064a\u0633"},{id:3088,region_name:"Et Tahouita - \u0627\u0644\u062a\u062d\u0648\u064a\u0637\u0629"},{id:3094,region_name:"Ghobeire - \u063a\u0628\u064a\u0631\u064a"},{id:3103,region_name:"Haret Hraik - \u062d\u0627\u0631\u0629 \u062d\u0631\u064a\u0643"},{id:3108,region_name:"Jnah - \u062c\u0646\u0627\u062d"},{id:3117,region_name:"Lailake - \u0644\u064a\u0644\u0643\u064a"},{id:3123,region_name:"Mraije - \u0645\u0631\u064a\u062c\u0629"},{id:3142,region_name:"Tahouitet el Ghadir - \u062a\u062d\u0648\u064a\u0637\u0629 \u0627\u0644\u063a\u062f\u064a\u0631"},{id:4676,region_name:"Ghobeiri - \u0627\u0644\u063a\u0628\u064a\u0631\u064a"},{id:4677,region_name:"Chiyah - \u0627\u0644\u0634\u064a\u0627\u062d"},{id:4678,region_name:"Rawdet El Chahidan - \u0631\u0648\u0636\u0629 \u0627\u0644\u0634\u0647\u064a\u062f\u064a\u0646"},{id:4679,region_name:"Kniset Mar Mkhayel - \u0643\u0646\u064a\u0633\u0629 \u0645\u0627\u0631 \u0645\u062e\u0627\u064a\u0644"},{id:4680,region_name:"Hay El Amerken - \u062d\u064a \u0627\u0644\u0623\u0645\u064a\u0631\u0643\u0627\u0646"},{id:4681,region_name:"Sfeir - \u0635\u0641\u064a\u0631"},{id:4682,region_name:"Jamous - \u062c\u0627\u0645\u0648\u0633"},{id:4683,region_name:"Saint Therese - \u0633\u0627\u0646\u062a \u062a\u064a\u0631\u064a\u0632"},{id:4684,region_name:"Autostrade Sayid Hadi - \u0623\u0648\u062a\u0648\u0633\u062a\u0631\u0627\u062f \u0633\u064a\u062f \u0647\u0627\u062f\u064a"},{id:4685,region_name:"Rweis - \u0627\u0644\u0631\u0648\u064a\u0633"},{id:4686,region_name:"Lebanese University - \u0627\u0644\u062c\u0627\u0645\u0639\u0629 \u0627\u0644\u0644\u0628\u0646\u0627\u0646\u064a\u0629"},{id:4687,region_name:"Tarik El Matar - \u0637\u0631\u064a\u0642 \u0627\u0644\u0645\u0637\u0627\u0631"},{id:4688,region_name:"Barakat - \u0628\u0631\u0643\u0627\u062a"},{id:4689,region_name:"Hay El Selom - \u062d\u064a \u0627\u0644\u0633\u0644\u0645"},{id:4690,region_name:"Ajniha El Khamsa - \u0623\u062c\u0646\u062d\u0629 \u0627\u0644\u062e\u0645\u0633\u0629"},{id:4691,region_name:"Bir Hassan - \u0628\u0626\u0631 \u062d\u0633\u0646"},{id:4692,region_name:"Jnah - \u0627\u0644\u062c\u0646\u0627\u062d"},{id:4693,region_name:"Ouzai - \u0627\u0644\u0623\u0648\u0632\u0627\u0639\u064a"},{id:4694,region_name:"Tarik EL Matar - \u0637\u0631\u064a\u0642 \u0627\u0644\u0645\u0637\u0627\u0631"}]}]},{id:4,GovernorateDescription:"Bekaa - \u0627\u0644\u0628\u0642\u0627\u0639",Districts:[{id:5,DistrictDescription:"Rachaya - \u0631\u0627\u0634\u064a\u0627",Cities:[{id:2571,region_name:"Aaiha - \u0639\u064a\u062d\u0627"},{id:2572,region_name:"Aaqbe - \u0639\u0642\u0628\u0629 \u0631\u0627\u0634\u064a\u0651\u0627"},{id:2573,region_name:"Aaz el Aarab - \u0639\u0632 \u0627\u0644\u0639\u0631\u0628"},{id:2574,region_name:"Ain Aarab - \u0639\u064a\u0646 \u0639\u0631\u0628"},{id:2575,region_name:"Ain Aata - \u0639\u064a\u0646 \u0639\u0637\u0627"},{id:2576,region_name:"Ain Hircha - \u0639\u064a\u0646 \u062d\u0631\u0634\u0629"},{id:2577,region_name:"Aita el Foukhar - \u0639\u064a\u062a\u0627 \u0627\u0644\u0641\u062e\u0627\u0631"},{id:2578,region_name:"Bakka - \u0628\u0643\u0627"},{id:2579,region_name:"Bakkifa - \u0628\u0643\u064a\u0641\u0627 \u0631\u0627\u0634\u064a\u0627"},{id:2580,region_name:"Bayader el Aadas - \u0628\u064a\u0627\u062f\u0631 \u0627\u0644\u0639\u062f\u0633"},{id:2581,region_name:"Beit Lahia - \u0628\u064a\u062a \u0644\u0647\u064a\u0627"},{id:2582,region_name:"Bire rachaya - \u0628\u064a\u0631\u0629 \u0631\u0627\u0634\u0651\u064a\u0627"},{id:2583,region_name:"Dahr el Ahmar - \u0636\u0647\u0631 \u0627\u0644\u0627\u062d\u0645\u0631"},{id:2584,region_name:"Deir el Aachayer - \u062f\u064a\u0631 \u0627\u0644\u0639\u0634\u0627\u064a\u0631"},{id:2585,region_name:"El Faqaa - \u0627\u0644\u0641\u0642\u0639\u0629"},{id:2586,region_name:"En Nabi Safa - \u0646\u0628\u064a \u0635\u0641\u0627"},{id:2587,region_name:"Haloua - \u062d\u0644\u0648\u0629"},{id:2588,region_name:"Haouch El Qinnabeh - \u062d\u0648\u0634 \u0627\u0644\u0642\u0646\u0639\u0628\u0629 "},{id:2589,region_name:"Haret el Kaouasbe - \u062d\u0627\u0631\u0629 \u0627\u0644\u0643\u0648\u0627\u0633\u0628\u0629"},{id:2590,region_name:"Jebb Farah - \u062c\u0628 \u0641\u0631\u062d"},{id:2591,region_name:"Kaoukaba - \u0643\u0648\u0643\u0628\u0627 "},{id:2592,region_name:"Kfar Danis - \u0643\u0641\u0631 \u062f\u0646\u064a\u0633"},{id:2593,region_name:"Kfar Mechki - \u0643\u0641\u0631 \u0645\u0634\u0643\u064a"},{id:2594,region_name:"Kfar Qouq - \u0643\u0641\u0631\u0642\u0648\u0642"},{id:2595,region_name:"Khirbet Rouha - \u062e\u0631\u0628\u0629 \u0631\u0648\u062d\u0627"},{id:2596,region_name:"Majdal Balhis - \u0645\u062c\u062f\u0644 \u0628\u0644\u0647\u064a\u0635"},{id:2597,region_name:"Marj es Simah - \u0645\u0631\u062c \u0627\u0644\u0633\u0645\u0627\u062d"},{id:2598,region_name:"Mazraat Aazzi - \u0645\u0632\u0631\u0639\u0629 \u0639\u0632\u0650\u064a"},{id:2599,region_name:"Mazraat Ain Qeniye - \u0645\u0632\u0631\u0639\u0629 \u0639\u064a\u0646 \u0642\u0646\u064a\u0629"},{id:2600,region_name:"Mazraat Deir el Aachaiyer - \u0645\u0632\u0631\u0639\u0629 \u062f\u064a\u0631 \u0627\u0644\u0639\u0634\u0627\u064a\u0631"},{id:2601,region_name:"Mazraat el Qalioun - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0642\u0644\u064a\u0648\u0646"},{id:2602,region_name:"Mazraat Jaafar - \u0645\u0632\u0631\u0639\u0629 \u062c\u0639\u0641\u0631"},{id:2603,region_name:"Mazret Al Chmis - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0634\u0645\u064a\u0633\u0629"},{id:2604,region_name:"Mdoukha - \u0645\u062f\u0648\u062e\u0627"},{id:2605,region_name:"Mhaidse - \u0645\u062d\u064a\u062f\u062b\u0647 "},{id:2606,region_name:"Qnaabe - \u0642\u0646\u0639\u0628\u0629"},{id:2607,region_name:"Rachaiya - \u0631\u0627\u0634\u064a\u0651\u0627 \u0627\u0644\u0648\u0627\u062f\u064a "},{id:2608,region_name:"Rafid - \u0627\u0644\u0631\u0627\u0641\u062f \u0631\u0627\u0634\u064a\u0627"},{id:2609,region_name:"Selsata Mazraat Dier el Aachayer - \u0645\u0632\u0631\u0639\u0629 \u0633\u0644\u0633\u0627\u062a\u0627"},{id:2610,region_name:"Tannoura - \u062a\u0646\u0648\u0631\u0629"},{id:2611,region_name:"Yanta - \u064a\u0646\u0637\u0627"}]},{id:6,DistrictDescription:"West Bekaa - \u0627\u0644\u0628\u0642\u0627\u0639 \u0627\u0644\u063a\u0631\u0628\u064a",Cities:[{id:2612,region_name:"Aammiq - \u0639\u0645\u064a\u0642"},{id:2613,region_name:"Aana - \u0639\u0627\u0646\u0627"},{id:2614,region_name:"Ain et Tine West Bekaa - \u0639\u064a\u0646 \u0627\u0644\u062a\u064a\u0646\u0629 \u0628\u0642\u0627\u0639 \u0627\u0644\u063a\u0631\u0628\u064a"},{id:2615,region_name:"Ain Zebde - \u0639\u064a\u0646 \u0632\u0628\u062f\u0629"},{id:2616,region_name:"Aitanit - \u0639\u064a\u062a\u0646\u064a\u062a"},{id:2617,region_name:"Al-Wakf - \u0627\u0644\u0648\u0642\u0641 \u0628\u0642\u0627\u0639 \u0627\u0644\u063a\u0631\u0628\u064a"},{id:2618,region_name:"Baaloul - \u0628\u0639\u0644\u0648\u0644"},{id:2619,region_name:"Bab Maraa - \u0628\u0627\u0628 \u0645\u0627\u0631\u0639"},{id:2620,region_name:"Chebreqiyet Aammiq - \u0634\u0628\u0631\u0642\u064a\u0629 \u0639\u0645\u064a\u0642"},{id:2621,region_name:"Dakoue - \u062f\u0643\u0648\u0629"},{id:2622,region_name:"Deir Ain ej Jaouze - \u062f\u064a\u0631 \u0639\u064a\u0646 \u0627\u0644\u062c\u0648\u0632\u0629"},{id:2623,region_name:"Deir Tahnich - \u062f\u064a\u0631 \u0637\u062d\u0646\u064a\u0634"},{id:2624,region_name:"El Jezire - \u0627\u0644\u062c\u0632\u064a\u0631\u0629"},{id:2625,region_name:"El Marj - \u0627\u0644\u0645\u0631\u062c"},{id:2626,region_name:"Ghazze - \u063a\u0632\u0629"},{id:2627,region_name:"Hammara - \u062d\u0645\u0627\u0631\u0629"},{id:2628,region_name:"Harime es Soughra - \u062d\u0631\u064a\u0645\u0629 \u0627\u0644\u0635\u063a\u0631\u0649"},{id:2629,region_name:"Houch Aammiq - \u062d\u0648\u0634 \u0639\u0645\u064a\u0642"},{id:2630,region_name:"Houch el Harime - \u062d\u0648\u0634 \u0627\u0644\u062d\u0631\u064a\u0645\u0629"},{id:2631,region_name:"Houch es Saalouk - \u062d\u0648\u0634 \u0627\u0644\u0633\u0639\u0644\u0648\u0643"},{id:2632,region_name:"Joub Jannine - \u062c\u0628 \u062c\u0646\u064a\u0646"},{id:2633,region_name:"Kafraiya West Bekaa - \u0643\u0641\u0631\u064a\u0627 \u0628\u0642\u0627\u0639 \u0627\u0644\u063a\u0631\u0628\u064a"},{id:2634,region_name:"Kamed el Laouz - \u0643\u0627\u0645\u062f \u0627\u0644\u0644\u0648\u0632"},{id:2635,region_name:"Khiara - \u0627\u0644\u062e\u064a\u0627\u0631\u0629"},{id:2636,region_name:"Khiara el Aatiqa - \u062e\u064a\u0627\u0631\u0629 \u0627\u0644\u0639\u062a\u064a\u0642\u0629"},{id:2637,region_name:"Khirbet Qanafar - \u062e\u0631\u0628\u0629 \u0642\u0646\u0627\u0641\u0627\u0631"},{id:2638,region_name:"Lala - \u0644\u0627\u0644\u0627"},{id:2639,region_name:"Libbaya - \u0644\u0628\u0627\u064a\u0627"},{id:2640,region_name:"Loussia - \u0644\u0648\u0633\u064a\u0627"},{id:2641,region_name:"Machgara - \u0645\u0634\u063a\u0631\u0629"},{id:2642,region_name:"Mansoura - \u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629"},{id:2643,region_name:"Meidoun - \u0645\u064a\u062f\u0648\u0646"},{id:2644,region_name:"Nabaa el Khraizat - \u0646\u0628\u0639 \u0627\u0644\u062e\u0631\u064a\u0632\u0627\u062a"},{id:2645,region_name:"Qaraoun - \u0627\u0644\u0642\u0631\u0639\u0648\u0646"},{id:2646,region_name:"Qillaya - \u0642\u0644\u0627\u064a\u0627"},{id:2647,region_name:"Raouda Istabl - \u0631\u0648\u0636\u0629 \u0625\u0633\u0637\u0628\u0644"},{id:2648,region_name:"Saghbine - \u0635\u063a\u0628\u064a\u0646"},{id:2649,region_name:"Sohmor - \u0633\u062d\u0645\u0631"},{id:2650,region_name:"Souairi - \u0635\u0648\u064a\u0631\u064a"},{id:2651,region_name:"Soultan Yaaqoub Aradi - \u0633\u0644\u0637\u0627\u0646 \u064a\u0639\u0642\u0648\u0628 \u0623\u0631\u0627\u0636\u064a"},{id:2652,region_name:"Soultane Yaaqoub el Faouqa - \u0633\u0644\u0637\u0627\u0646 \u064a\u0639\u0642\u0648\u0628 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2653,region_name:"Soultane Yaaqoub el Tahta - \u0633\u0644\u0637\u0627\u0646 \u064a\u0639\u0642\u0648\u0628 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2654,region_name:"Tall ez Zaazeaa - \u062a\u0644 \u0627\u0644\u0632\u0639\u0632\u0639"},{id:2655,region_name:"Tall Znoub - \u062a\u0644 \u0632\u0646\u0648\u0628"},{id:2656,region_name:"Tall Znoub ej Jdide - \u062a\u0644 \u0632\u0646\u0648\u0628 \u062c\u062f\u064a\u062f\u0629"},{id:2657,region_name:"Yohmor West Bekaa - \u064a\u062d\u0645\u0631 \u0628\u0642\u0627\u0639 \u0627\u0644\u063a\u0631\u0628\u064a"},{id:2658,region_name:"Zellaya - \u0632\u0644\u0627\u064a\u0627"}]},{id:7,DistrictDescription:"Zahle - \u0632\u062d\u0644\u0629",Cities:[{id:2659,region_name:"Aali en Nahri - \u0639\u0644\u064a \u0627\u0644\u0646\u0647\u0631\u064a"},{id:2660,region_name:"Ablah - \u0627\u0628\u0644\u062d"},{id:2661,region_name:"Ain el Ghmiqa - \u0639\u064a\u0646 \u0627\u0644\u063a\u0645\u064a\u0642\u0629"},{id:2662,region_name:"Ain Kfar Zabad - \u0639\u064a\u0646 \u0643\u0641\u0631 \u0632\u0628\u062f"},{id:2663,region_name:"Al Faour - \u0627\u0644\u0641\u0627\u0639\u0648\u0631"},{id:2664,region_name:"Anjar - \u0639\u0646\u062c\u0631"},{id:2665,region_name:"Bar Elias - \u0628\u0631 \u0627\u0644\u064a\u0627\u0633"},{id:2666,region_name:"Bayyadat - \u0627\u0644\u0628\u064a\u0627\u0636\u0629"},{id:2667,region_name:"Berbara zahle - \u0628\u0631\u0628\u0627\u0631\u0629 \u0632\u062d\u0644\u0629"},{id:2668,region_name:"Bouarej - \u0628\u0648\u0627\u0631\u062c"},{id:2669,region_name:"Chamssine - \u0634\u0645\u0633\u064a\u0646"},{id:2670,region_name:"Chebrqiyet Tabet - \u0634\u0628\u0631\u0642\u064a\u0629 \u062a\u0627\u0628\u062a"},{id:2671,region_name:"Chtaura - \u0634\u062a\u0648\u0631\u0627"},{id:2672,region_name:"Dahr al Harf - \u0636\u0647\u0631 \u0627\u0644\u062d\u0631\u0641"},{id:2673,region_name:"Dahr Blait - \u0636\u0647\u0631 \u0627\u0644\u0628\u0644\u0627\u064a\u0637"},{id:2674,region_name:"Dahr es Souane - \u0636\u0647\u0631 \u0627\u0644\u0635\u0648\u0627\u0646"},{id:2675,region_name:"Dalhamiye - \u062f\u0644\u0647\u0645\u064a\u0647"},{id:2676,region_name:"Deir el Ghazal - \u062f\u064a\u0631 \u0627\u0644\u063a\u0632\u0627\u0644"},{id:2677,region_name:"Deir Zenoun - \u062f\u064a\u0631 \u0632\u0646\u0648\u0646"},{id:2678,region_name:"Er Ramtaniye - \u0627\u0644\u0631\u0645\u0637\u0627\u0646\u064a\u0629"},{id:2679,region_name:"Es Sraij - \u0633\u0631\u064a\u062c"},{id:2680,region_name:"Fourzol - \u0641\u0631\u0632\u0644 "},{id:2681,region_name:"Hakl Hammana - \u062d\u0642\u0644 \u062d\u0645\u0627\u0646\u0627"},{id:2682,region_name:"Haouch ed Dibs - \u062d\u0648\u0634 \u0627\u0644\u062f\u0628\u0633"},{id:2683,region_name:"Haouch el Mendara - \u062d\u0648\u0634 \u0645\u0646\u062f\u0631\u0647"},{id:2684,region_name:"Haouch el Oumara Aradi - \u0632\u062d\u0644\u0629 \u062d\u0648\u0634 \u0627\u0644\u0627\u0645\u0631\u0627\u0621 \u0623\u0631\u0627\u0636\u064a"},{id:2685,region_name:"Haouch el Sayade - \u062d\u0648\u0634 \u0627\u0644\u0635\u064a\u0627\u062f\u064a"},{id:2686,region_name:"Haouch Moussa Anjar - \u062d\u0648\u0634 \u0645\u0648\u0633\u0649 \u0639\u0646\u062c\u0631"},{id:2687,region_name:"Haret el Fikani - \u062d\u0627\u0631\u0629 \u0627\u0644\u0641\u064a\u0643\u0627\u0646\u064a"},{id:2688,region_name:"Hazerta - \u062d\u0632\u0631\u062a\u0627"},{id:2689,region_name:"Hechmech - \u062d\u0634\u0645\u0634"},{id:2690,region_name:"Houch El-Ghanam - \u062d\u0648\u0634 \u0627\u0644\u063a\u0646\u0645"},{id:2691,region_name:"Houch ez Zaraane - \u062d\u0648\u0634 \u0627\u0644\u0632\u0631\u0627\u0639\u0646\u0629"},{id:2692,region_name:"Houch Hala - \u062d\u0648\u0634 \u062d\u0627\u0644\u0627"},{id:2693,region_name:"Jdita - \u062c\u062f\u064a\u062a\u0627"},{id:2694,region_name:"Jlala - \u062c\u0644\u0627\u0644\u0627"},{id:2695,region_name:"Karak Nouh - \u0643\u0631\u0643 \u0646\u0648\u062d "},{id:2696,region_name:"Kfar Zabad - \u0643\u0641\u0631 \u0632\u0628\u062f"},{id:2697,region_name:"Koussaya - \u0642\u0648\u0633\u0627\u064a\u0627"},{id:2698,region_name:"Ksara - \u0643\u0633\u0627\u0631\u0629"},{id:2699,region_name:"MADINAT AL SINA'IYAT - \u0645\u062f\u064a\u0646\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064a\u0629"},{id:2700,region_name:"Majdel Anjar - \u0645\u062c\u062f\u0644 \u0639\u0646\u062c\u0631"},{id:2701,region_name:"Mar Elias Zahle - \u0645\u0627\u0631 \u0627\u0644\u064a\u0627\u0633 \u0632\u062d\u0644\u0629"},{id:2702,region_name:"Masnaa Zahle - \u0627\u0644\u0645\u0635\u0646\u0639 \u0632\u062d\u0644\u0629"},{id:2703,region_name:"Massa - \u0645\u0633\u0627"},{id:2704,region_name:"Mazraat el Mehqane - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u062d\u0642\u0627\u0646"},{id:2705,region_name:"Mazraat Zahle - \u0645\u0632\u0631\u0639\u0629 \u0632\u062d\u0644\u0629"},{id:2706,region_name:"Meksi - \u0645\u0643\u0633\u0629"},{id:2707,region_name:"Mreijat - \u0645\u0631\u064a\u062c\u0627\u062a"},{id:2708,region_name:"Naassate - \u0646\u0639\u0635\u0627\u062a"},{id:2709,region_name:"Nabi Aila - \u0646\u0628\u064a \u0627\u064a\u0644\u0627"},{id:2710,region_name:"Nasriyet Rizq - \u0646\u0627\u0635\u0631\u064a\u0629 \u0631\u0632\u0642"},{id:2711,region_name:"Nasriyet Zahle - \u0646\u0627\u0635\u0631\u064a\u0629  \u0632\u062d\u0644\u0629"},{id:2712,region_name:"Niha zahle - \u0646\u064a\u062d\u0627 \u0632\u062d\u0644\u0629"},{id:2713,region_name:"Ouadi ed Deloum - \u0648\u0627\u062f\u064a \u0627\u0644\u062f\u0644\u0645"},{id:2714,region_name:"Ouadi el Aarayech - \u0648\u0627\u062f\u064a \u0627\u0644\u0639\u0631\u0627\u064a\u0634"},{id:2715,region_name:"Qaa er Rim - \u0642\u0627\u0639 \u0627\u0644\u0631\u064a\u0645"},{id:2716,region_name:"Qabb Elias - \u0642\u0628 \u0627\u0644\u064a\u0627\u0633"},{id:2717,region_name:"Qarqoud - \u0642\u0631\u0642\u0648\u062f"},{id:2718,region_name:"Qeisser - \u0642\u064a\u0635\u0631"},{id:2719,region_name:"Qommol - \u0642\u0645\u0651\u0644"},{id:2720,region_name:"Raait - \u0631\u0639\u064a\u062a"},{id:2721,region_name:"Ras el Ain Zahle - \u0631\u0627\u0633 \u0627\u0644\u0639\u064a\u0646 \u0632\u062d\u0644\u0629"},{id:2722,region_name:"Rassiyeh - \u0627\u0644\u0631\u0627\u0633\u064a\u0629"},{id:2723,region_name:"Rayak - \u0631\u064a\u0627\u0642"},{id:2724,region_name:"Saadnayel - \u0633\u0639\u062f\u0646\u0627\u064a\u0644"},{id:2725,region_name:"Sahret el Qach - \u0635\u062d\u0631\u0629 \u0627\u0644\u0642\u0634"},{id:2726,region_name:"Taalabaya - \u062a\u0639\u0644\u0628\u0627\u064a\u0627"},{id:2727,region_name:"Taanayel - \u062a\u0639\u0646\u0627\u064a\u0644"},{id:2728,region_name:"Tall el Akhdar - \u062a\u0644 \u0627\u0644\u0627\u062e\u0636\u0631"},{id:2729,region_name:"Tcheflik Eddeh Haouch - \u062a\u0634\u0641\u0644\u0643 \u0627\u062f\u0647 \u062d\u0648\u0634"},{id:2730,region_name:"Tcheflik Qiqano - \u062a\u0634\u0641\u0644\u0643 \u0642\u064a\u0642\u0627\u0646\u0648"},{id:2731,region_name:"Tell Chiha - \u062a\u0644 \u0634\u064a\u062d\u0627"},{id:2732,region_name:"Tell el Aamara - \u062a\u0644 \u0627\u0644\u0639\u0645\u0627\u0631\u0629"},{id:2733,region_name:"Terbol - \u062a\u0631\u0628\u0644"},{id:2734,region_name:"Touaite - \u062a\u0648\u064a\u062a\u064a"},{id:2735,region_name:"Zahle - \u0632\u062d\u0644\u0629"},{id:2736,region_name:"Zahle  Mar Antonios - \u0632\u062d\u0644\u0629 \u0645\u0627\u0631 \u0623\u0646\u0637\u0648\u0646\u064a\u0648\u0633"},{id:2737,region_name:"Zahle  Mar Gerges - \u0632\u062d\u0644\u0629 \u0645\u0627\u0631 \u062c\u0631\u062c\u0633"},{id:2738,region_name:"Zahle  Saydet En Najat - \u0632\u062d\u0644\u0629  \u0633\u064a\u062f\u0629 \u0627\u0644\u0646\u062c\u0627\u0629"},{id:2739,region_name:"Zahle Aradi - \u0632\u062d\u0644\u0629 \u0623\u0631\u0627\u0636\u064a"},{id:2740,region_name:"Zahle Maalaqa Aradi - \u0632\u062d\u0644\u0629 \u0645\u0639\u0644\u0642\u0629 \u0623\u0631\u0627\u0636\u064a"},{id:2741,region_name:"Zebdol - \u0632\u0628\u062f\u0644"}]}]},{id:5,GovernorateDescription:"El Nabatieh - \u0627\u0644\u0646\u0628\u0637\u064a\u0629",Districts:[{id:8,DistrictDescription:"Bent Jbeil - \u0628\u0646\u062a \u062c\u0628\u064a\u0644",Cities:[{id:2742,region_name:"Aainata - \u0639\u064a\u0646\u0627\u062a\u0627 \u0628\u0646\u062a \u062c\u0628\u064a\u0644"},{id:2743,region_name:"Aaitaroun - \u0639\u064a\u062a\u0631\u0648\u0646"},{id:2744,region_name:"Aayta ej Jabal Zott - \u0639\u064a\u062a\u0627 \u0627\u0644\u062c\u0628\u0644 \u0627\u0644\u0632\u0637"},{id:2745,region_name:"Ain Ebel - \u0639\u064a\u0646 \u0627\u0628\u0644"},{id:2746,region_name:"Aita Ech Chaab - \u0639\u064a\u062a\u0627 \u0627\u0644\u0634\u0639\u0628"},{id:2747,region_name:"Beit Lif - \u0628\u064a\u062a \u0644\u064a\u0641"},{id:2748,region_name:"Beit Yahnoun - \u0628\u064a\u062a \u064a\u0627\u062d\u0648\u0646"},{id:2749,region_name:"Bent Jubail - \u0628\u0646\u062a \u062c\u0628\u064a\u0644"},{id:2750,region_name:"Bir es Sanassel - \u0628\u064a\u0631 \u0627\u0644\u0633\u0646\u0627\u0633\u0644"},{id:2751,region_name:"Borj Qalaouiye - \u0628\u0631\u062c \u0642\u0644\u0648\u064a\u0647"},{id:2752,region_name:"Braachit - \u0628\u0631\u0639\u0634\u064a\u062a"},{id:2753,region_name:"Chaqra - \u0634\u0642\u0631\u0627 "},{id:2754,region_name:"Debl Oummiya - \u062f\u0628\u0644 \u0627\u0645\u064a\u0629"},{id:2755,region_name:"Deir Ntar - \u062f\u064a\u0631 \u0646\u0637\u0627\u0631"},{id:2756,region_name:"Doubiye - \u062f\u0648\u0628\u064a\u0629"},{id:2757,region_name:"El Birke -  \u0627\u0644\u0628\u0631\u0643\u0647 \u0628\u0646\u062a \u062c\u0628\u064a\u0644"},{id:2758,region_name:"El Biyad - \u0627\u0644\u0628\u064a\u0627\u062f"},{id:2759,region_name:"Froun - \u0641\u0631\u0648\u0646"},{id:2760,region_name:"Ghandouriye Bent Jbeil - \u063a\u0646\u062f\u0648\u0631\u064a\u0629 \u0628\u0646\u062a \u062c\u0628\u064a\u0644"},{id:2761,region_name:"Haddatha - \u062d\u062f\u0627\u062b\u0627"},{id:2762,region_name:"Hanine - \u062d\u0646\u064a\u0646"},{id:2763,region_name:"Hariss - \u062d\u0627\u0631\u064a\u0635"},{id:2764,region_name:"Hay el Jameaa - \u0627\u0644\u062c\u0627\u0645\u0639 \u0628\u0646\u062a \u062c\u0628\u064a\u0644 "},{id:2765,region_name:"Jmaijime - \u062c\u0645\u064a\u062c\u0645\u0629"},{id:2766,region_name:"Kafra Bent Jbeil - \u0643\u0641\u0631\u0627 \u0628\u0646\u062a \u062c\u0628\u064a\u0644"},{id:2767,region_name:"Kfar Dounine - \u0643\u0641\u0631 \u062f\u0648\u0646\u064a\u0646"},{id:2768,region_name:"Khirbit Silim - \u062e\u0631\u0628\u0629 \u0633\u0644\u0645"},{id:2769,region_name:"Kounine - \u0643\u0648\u0646\u064a\u0646"},{id:2770,region_name:"Maroun er Ras - \u0645\u0627\u0631\u0648\u0646 \u0627\u0644\u0631\u0627\u0633"},{id:2771,region_name:"Mazraat Aazze - \u0645\u0632\u0631\u0639\u0629 \u0639\u0632\u0647"},{id:2772,region_name:"Qalaouiye - \u0642\u0644\u0648\u064a\u0647"},{id:2773,region_name:"Qaouzah - \u0642\u0648\u0632\u062d"},{id:2774,region_name:"Qatmoun - \u0642\u0637\u0645\u0648\u0645"},{id:2775,region_name:"Rachaf - \u0631\u0634\u0627\u0641"},{id:2776,region_name:"Ramiye - \u0631\u0627\u0645\u064a\u0629 \u0628\u0646\u062a \u062c\u0628\u064a\u0644"},{id:2777,region_name:"Rmaich - \u0631\u0645\u064a\u0634"},{id:2778,region_name:"Safad el Battikh - \u0635\u0641\u062f \u0627\u0644\u0628\u0637\u064a\u062e"},{id:2779,region_name:"Salhani - \u0627\u0644\u0635\u0644\u062d\u0627\u0646\u064a"},{id:2780,region_name:"Soultaniye - \u0633\u0644\u0637\u0627\u0646\u064a\u0629 "},{id:2781,region_name:"Sribbine - \u0635\u0631\u0628\u064a\u0646"},{id:2782,region_name:"Taire - \u0637\u064a\u0631\u064a"},{id:2783,region_name:"Tebnine - \u062a\u0628\u0646\u064a\u0646"},{id:2784,region_name:"Yaroun - \u064a\u0627\u0631\u0648\u0646"},{id:2785,region_name:"Yater - \u064a\u0627\u0637\u0631"}]},{id:9,DistrictDescription:"El Nabatieh - \u0627\u0644\u0646\u0628\u0637\u064a\u0629",Cities:[{id:2786,region_name:"Aabba - \u0639\u0628\u0627"},{id:2787,region_name:"Aadchit ech Chqif - \u0639\u062f\u0634\u064a\u062a \u0627\u0644\u0634\u0642\u064a\u0641"},{id:2788,region_name:"Aali et Taher - \u0639\u0644\u064a \u0627\u0644\u0637\u0627\u0647\u0631"},{id:2789,region_name:"Aarnoun - \u0623\u0631\u0646\u0648\u0646"},{id:2790,region_name:"Aazze - \u0639\u0632\u0647"},{id:2791,region_name:"Ain Qana - \u0639\u064a\u0646 \u0642\u0627\u0646\u0627"},{id:2792,region_name:"Arab Salim - \u0639\u0631\u0628 \u0635\u0627\u0644\u064a\u0645"},{id:2793,region_name:"Braiqaa - \u0628\u0631\u064a\u0642\u0639"},{id:2794,region_name:"Charqiye - \u0634\u0631\u0642\u064a\u0629"},{id:2795,region_name:"Choukine - \u0634\u0648\u0643\u064a\u0646"},{id:2796,region_name:"Deir ez Zahrani - \u062f\u064a\u0631 \u0627\u0644\u0632\u0647\u0631\u0627\u0646\u064a"},{id:2797,region_name:"Doueir El Nabatieh - \u0627\u0644\u062f\u0648\u064a\u0631 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2798,region_name:"El Aaqide - \u0639\u0642\u064a\u062f\u0629 "},{id:2799,region_name:"El Bayad - \u0646\u0628\u0637\u064a\u0629 \u0627\u0644\u0628\u064a\u0627\u0636"},{id:2800,region_name:"El Midane - \u0627\u0644\u0645\u064a\u062f\u0627\u0646"},{id:2801,region_name:"Es Serail - \u0627\u0644\u0633\u0631\u0627\u064a"},{id:2802,region_name:"Habbouch - \u062d\u0628\u0648\u0634 "},{id:2803,region_name:"Hamra  En-Nabattiyeh - \u0627\u0644\u062d\u0645\u0631\u0627 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2804,region_name:"Harouf - \u062d\u0631\u0648\u0641"},{id:2805,region_name:"Hima Aarnoun - \u062d\u0645\u0649 \u0623\u0631\u0646\u0648\u0646"},{id:2806,region_name:"Hmaile - \u062d\u0645\u064a\u0644\u0629"},{id:2807,region_name:"Houmine el Faouqa - \u062d\u0648\u0645\u064a\u0646 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2808,region_name:"Houmine et Tahta - \u062d\u0648\u0645\u064a\u0646 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2809,region_name:"Insar - \u0625\u0646\u0635\u0627\u0631"},{id:2810,region_name:"Jaouhariye - \u062c\u0648\u0647\u0631\u064a\u0629"},{id:2811,region_name:"Jarjouaa - \u062c\u0631\u062c\u0648\u0639"},{id:2812,region_name:"Jbaa El Nabatieh - \u062c\u0628\u0627\u0639 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2813,region_name:"Jibchit - \u062c\u0628\u0634\u064a\u062a"},{id:2814,region_name:"Kafra - \u0643\u0641\u0631\u0627"},{id:2815,region_name:"Kfar Dajjal - \u0643\u0641\u0631\u062f\u062c\u0627\u0644"},{id:2816,region_name:"Kfar Fila - \u0643\u0641\u0631\u0641\u064a\u0644\u0627"},{id:2817,region_name:"Kfar Roummane - \u0643\u0641\u0631 \u0631\u0645\u0627\u0646"},{id:2818,region_name:"Kfar Sir - \u0643\u0641\u0631\u0635\u064a\u0631"},{id:2819,region_name:"Kfar Tebnit - \u0643\u0641\u0631 \u062a\u0628\u0646\u064a\u062a"},{id:2820,region_name:"Kfaroue - \u0643\u0641\u0631\u0648\u0629 \u0623\u0648 \u0628\u0641\u0631\u0648\u0629"},{id:2821,region_name:"Kfour El Nabatieh - \u0627\u0644\u0643\u0641\u0648\u0631 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2822,region_name:"Maifadoun - \u0645\u064a\u0641\u062f\u0648\u0646"},{id:2823,region_name:"Manzleh - \u0627\u0644\u0645\u0646\u0632\u0644\u0629"},{id:2824,region_name:"Mazraat Ain Bou Souar - \u0645\u0632\u0631\u0639\u0629 \u0639\u064a\u0646 \u0628\u0648\u0633\u0648\u0627\u0631"},{id:2825,region_name:"Mazraat Bsafour - \u0645\u0632\u0631\u0639\u0629 \u0628\u0635\u0641\u064f\u0648\u0631"},{id:2826,region_name:"Mazraat Chelbael - \u0645\u0632\u0631\u0639\u0629 \u0634\u0644\u0628\u0639\u0644"},{id:2827,region_name:"Mazraat Dmoul - \u0645\u0632\u0631\u0639\u0629 \u062f\u0645\u0648\u0644"},{id:2828,region_name:"Mazraat el Baiyad - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0628\u064a\u0627\u0636"},{id:2829,region_name:"Mazraat el Khraibe - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062e\u0631\u064a\u0628\u0629"},{id:2830,region_name:"Mazraat Kfar ej Jouz - \u0645\u0632\u0631\u0639\u0629 \u0643\u0641\u0631 \u062c\u0648\u0632"},{id:2831,region_name:"Mazraat Maqsam Aali et Taher - \u0645\u0632\u0631\u0639\u0629 \u0639\u0644\u064a \u0627\u0644\u0637\u0627\u0647\u0631"},{id:2832,region_name:"Mazraat Qalaat Meis - \u0645\u0632\u0631\u0639\u0629 \u0642\u0644\u0639\u0629 \u0645\u064a\u0633"},{id:2833,region_name:"Nabatiye el Faouqa - \u0646\u0628\u0637\u064a\u0629 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:2834,region_name:"Nabatiye el Tahta - \u0646\u0628\u0637\u064a\u0629 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:2835,region_name:"Nmairiye - \u0646\u0645\u064a\u0631\u064a\u0629"},{id:2836,region_name:"Qaaqaait ej Jisr - \u0642\u0639\u0642\u0639\u064a\u0629 \u0627\u0644\u062c\u0633\u0631"},{id:2837,region_name:"Qsaibe El Nabatieh - \u0642\u0635\u064a\u0628\u0629 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2838,region_name:"Roumine - \u0631\u0648\u0645\u064a\u0646"},{id:2839,region_name:"Sarba El Nabatieh - \u0635\u0631\u0628\u0627 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2840,region_name:"Sir el Gharbiye - \u0635\u064a\u0631 \u0627\u0644\u063a\u0631\u0628\u064a\u0629"},{id:2841,region_name:"Toul - \u062a\u0648\u0644"},{id:2842,region_name:"Yohmor - \u064a\u062d\u0645\u0631"},{id:2843,region_name:"Zaoutar ech Charqiye - \u0632\u0648\u0637\u0631 \u0627\u0644\u0634\u0631\u0642\u064a\u0629"},{id:2844,region_name:"Zaoutar el Gharbiye - \u0632\u0648\u0637\u0631 \u0627\u0644\u063a\u0631\u0628\u064a\u0629"},{id:2845,region_name:"Zebdine El Nabatieh - \u0632\u0628\u062f\u064a\u0646 \u0627\u0644\u0646\u0628\u0637\u064a\u0629"},{id:2846,region_name:"Zefta - \u0632\u0641\u062a\u0627"}]},{id:10,DistrictDescription:"Hasbaya - \u062d\u0627\u0635\u0628\u064a\u0627",Cities:[{id:2847,region_name:"Abou Qamha - \u0623\u0628\u0648 \u0642\u0645\u062d\u0629"},{id:2848,region_name:"Ain Jerfa - \u0639\u064a\u0646 \u062c\u0631\u0641\u0627"},{id:2849,region_name:"Ain Qenya - \u0639\u064a\u0646 \u0642\u0646\u064a\u0627"},{id:2850,region_name:"Ain Tanta - \u0639\u064a\u0646 \u062a\u0646\u062a\u0627 \u062d\u0627\u0635\u0628\u064a\u0627"},{id:2851,region_name:"Ayn et Tine - \u0639\u064a\u0646 \u0627\u0644\u062a\u064a\u0646\u0629 \u062d\u0627\u0635\u0628\u064a\u0627"},{id:2852,region_name:"Bathaniye - \u0628\u064a\u062a\u0633\u0646\u064a\u0627"},{id:2853,region_name:"Berghoz - \u0628\u0631\u063a\u0632"},{id:2854,region_name:"Chebaa - \u0634\u0628\u0639\u0627"},{id:2855,region_name:"Chouaia - \u0634\u0648\u064a\u0651\u0627 "},{id:2856,region_name:"Dehayrjate - \u0627\u0644\u062f\u062d\u064a\u0631\u062c\u0627\u062a"},{id:2857,region_name:"Dellafi - \u062f\u0644\u0627\u0641\u0629"},{id:2858,region_name:"El Majidiye - \u0645\u062c\u064a\u062f\u064a\u0629 \u062d\u0627\u0635\u0628\u064a\u0627"},{id:2859,region_name:"Fardis - \u0627\u0644\u0641\u0631\u062f\u064a\u0633"},{id:2860,region_name:"Fashkoul - \u0641\u0634\u0643\u0648\u0644"},{id:2861,region_name:"Halta Hasbaya - \u062d\u0644\u062a\u0627 \u062d\u0627\u0635\u0628\u064a\u0651\u0627"},{id:2862,region_name:"Hasbaiya - \u062d\u0627\u0635\u0628\u064a\u0651\u0627"},{id:2863,region_name:"Hebbariye - \u0647\u0628\u0651\u0627\u0631\u064a\u0629"},{id:2864,region_name:"Kaoukaba Hasbaya - \u0643\u0648\u0643\u0628\u0627 \u062d\u0627\u0635\u0628\u064a\u0651\u0627"},{id:2865,region_name:"Kfair - \u0643\u0641\u064a\u0631 \u0627\u0644\u0632\u064a\u062a"},{id:2866,region_name:"Kfar Chouba - \u0643\u0641\u0631 \u0634\u0648\u0628\u0627"},{id:2867,region_name:"Kfar Hamam - \u0643\u0641\u0631\u062d\u0645\u0627\u0645"},{id:2868,region_name:"Khallet el Ghazale - \u062e\u0644\u0629 \u0627\u0644\u063a\u0632\u0627\u0644\u0629"},{id:2869,region_name:"Khalouat el Biyada - \u062e\u0644\u0648\u0627\u062a \u0627\u0644\u0628\u064a\u0627\u0636\u0629"},{id:2870,region_name:"Khalouat Hasbaya - \u062e\u0644\u0648\u0627\u062a \u062d\u0627\u0635\u0628\u064a\u0651\u0627"},{id:2871,region_name:"Khirbet ed Dwayr - \u062e\u0631\u0628\u0629 \u0627\u0644\u062f\u0648\u064a\u0631"},{id:2872,region_name:"Khraibe Hasbaya - \u062e\u0631\u064a\u0628\u0629 \u062d\u0627\u0635\u0628\u064a\u0651\u0627"},{id:2873,region_name:"Mari - \u0645\u0627\u0631\u064a"},{id:2874,region_name:"Marj Ez Zouhour Dnaibe - \u0645\u0631\u062c \u0627\u0644\u0632\u0647\u0648\u0631 \u0627\u0644\u062f\u0646\u064a\u0628\u0629"},{id:2875,region_name:"Mazraat Qafoua - \u0645\u0632\u0631\u0639\u0629 \u0642\u0641\u0648\u0649"},{id:2876,region_name:"Mazraat Ras el Baidar - \u0645\u0632\u0631\u0639\u0629 \u0631\u0627\u0633 \u0627\u0644\u0628\u064a\u062f\u0631"},{id:2877,region_name:"Mimes - \u0645\u064a\u0645\u0633"},{id:2878,region_name:"Ouazzani - \u0648\u0632\u0627\u0646\u064a"},{id:2879,region_name:"Rachaiya el Foukhar - \u0631\u0627\u0634\u064a\u0651\u0627 \u0627\u0644\u0641\u062e\u0627\u0631"},{id:2880,region_name:"Slaiyeb - \u0635\u0644\u0627\u064a\u0628"},{id:2881,region_name:"Tallet el Qaaqour - \u062a\u0644\u0629 \u0627\u0644\u0642\u0639\u0642\u0648\u0631"},{id:2882,region_name:"Zaghla - \u0632\u063a\u0644\u0629"}]},{id:11,DistrictDescription:"Marjaayoun - \u0645\u0631\u062c\u0639\u064a\u0648\u0646",Cities:[{id:2883,region_name:" MAZRAAT ZAIYEH  - \u0645\u0632\u0631\u0639\u0629 \u0632\u0626\u064a\u0629"},{id:2884,region_name:"Aadaisse - \u0639\u062f\u064a\u0633\u0629 \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2885,region_name:"Aadchit el Qoussair - \u0639\u062f\u0634\u064a\u062a \u0627\u0644\u0642\u0635\u064a\u0631"},{id:2886,region_name:"Aalmane - \u0639\u0644\u0645\u0627\u0646\u0629"},{id:2887,region_name:"Aamra - \u0639\u0645\u0631\u0629"},{id:2888,region_name:"Aarab el Louaize - \u0639\u0631\u0628 \u0627\u0644\u0644\u0648\u064a\u0632\u0629"},{id:2889,region_name:"Ain Aarab Marjaayoun - \u0639\u064a\u0646 \u0639\u0631\u0628 \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2890,region_name:"Baiyouda - \u0628\u0648\u064a\u0636\u0629 \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2891,region_name:"Beni Haiyane - \u0628\u0646\u064a \u062d\u064a\u0627\u0646"},{id:2892,region_name:"Blat Marjaayoun - \u0628\u0644\u0627\u0637 \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2893,region_name:"Blida - \u0628\u0644\u064a\u062f\u0627"},{id:2894,region_name:"Borj El Mlouk - \u0628\u0631\u062c \u0627\u0644\u0645\u0644\u0648\u0643"},{id:2895,region_name:"Deir Mimas - \u062f\u064a\u0631 \u0645\u064a\u0645\u0627\u0633"},{id:2896,region_name:"Deir Siriane - \u062f\u064a\u0631 \u0633\u0631\u064a\u0627\u0646"},{id:2897,region_name:"Dibbine - \u062f\u0628\u064a\u0646"},{id:2898,region_name:"Houla - \u062d\u0648\u0644\u0627"},{id:2899,region_name:"Houra - \u062d\u0648\u0631\u0647"},{id:2900,region_name:"Ibl es Saqi - \u0625\u0628\u0644 \u0627\u0644\u0633\u0642\u064a"},{id:2901,region_name:"Jlali el Ghozlane - \u062c\u0644\u0627\u0644 \u0627\u0644\u063a\u0632\u0644\u0627\u0646"},{id:2902,region_name:"Kfar Kila - \u0643\u0641\u0631\u0643\u064a\u0644\u0627"},{id:2903,region_name:"Khiam - \u0627\u0644\u062e\u064a\u0627\u0645"},{id:2904,region_name:"Khirbe - \u062e\u0631\u0628\u0629 \u0628\u0631\u062c \u0627\u0644\u0645\u0644\u0648\u0643"},{id:2905,region_name:"Maissate - \u0627\u0644\u0645\u064a\u0633\u0627\u062a"},{id:2906,region_name:"Majdel Silim - \u0645\u062c\u062f\u0644 \u0633\u0644\u0645"},{id:2907,region_name:"Marjaayoun - \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2908,region_name:"Markaba - \u0645\u0631\u0643\u0628\u0627"},{id:2909,region_name:"Mazraat Doumiat - \u0645\u0632\u0631\u0639\u0629 \u062f\u0645\u064a\u0627\u0637"},{id:2910,region_name:"Mazraat ej Jreine - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062c\u0631\u064a\u0646"},{id:2911,region_name:"Mazraat Sahsahiye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0633\u0647\u0633\u0647\u064a\u0629"},{id:2912,region_name:"Meiss ej Jabal - \u0645\u064a\u0633 \u0627\u0644\u062c\u0628\u0644"},{id:2913,region_name:"Mhaibib - \u0645\u062d\u064a\u0628\u064a\u0628"},{id:2914,region_name:"Qabrikha - \u0642\u0628\u0631\u064a\u062e\u0627"},{id:2915,region_name:"Qalaat Doubai - \u0642\u0644\u0639\u0629 \u062f\u0628\u064a"},{id:2916,region_name:"Qantara - \u0642\u0646\u0637\u0631\u0629"},{id:2917,region_name:"Qlaiaa - \u0642\u0644\u064a\u0639\u0629"},{id:2918,region_name:"Qsair - \u0642\u0635\u064a\u0631"},{id:2919,region_name:"Rabb et Talatine - \u0631\u0628 \u0627\u0644\u062a\u0644\u0627\u062a\u064a\u0646"},{id:2920,region_name:"Sarda - \u0645\u0632\u0631\u0639\u0629  \u0633\u0631\u062f\u0629"},{id:2921,region_name:"Serail - \u0633\u0631\u0627\u064a "},{id:2922,region_name:"Souane Marjaayoun - \u0635\u0648\u0627\u0646\u0629 \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2923,region_name:"Taibe Marjaayoun - \u0637\u064a\u0628\u0629 \u0645\u0631\u062c\u0639\u064a\u0648\u0646"},{id:2924,region_name:"Tallouse - \u0637\u0644\u0648\u0633\u0629"},{id:2925,region_name:"Touline - \u062a\u0648\u0644\u064a\u0646"}]}]},{id:6,GovernorateDescription:"Mount Lebanon - \u062c\u0628\u0644 \u0644\u0628\u0646\u0627\u0646",Districts:[{id:12,DistrictDescription:"Aley - \u0639\u0627\u0644\u064a\u0647",Cities:[{id:2926,region_name:"Aabey - \u0639\u0628\u064a\u0647"},{id:2927,region_name:"Aaley ej Jdide - \u0639\u0627\u0644\u064a\u0647 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:2928,region_name:"Aamroussieh Choueifat - \u0639\u0645\u0631\u0648\u0633\u064a\u0629 \u0627\u0644\u0634\u0648\u064a\u0641\u0627\u062a"},{id:2929,region_name:"Aaramoun - \u0639\u0631\u0645\u0648\u0646"},{id:2930,region_name:"Aazzouniye - \u0627\u0644\u0639\u0632\u0648\u0646\u064a\u0647"},{id:2931,region_name:"Ain Al Saydeh -  \u0639\u064a\u0646 \u0627\u0644\u0633\u064a\u062f\u0629 "},{id:2932,region_name:"Ain Anoub - \u0639\u064a\u0646 \u0639\u0646\u0648\u0628"},{id:2933,region_name:"Ain Dara - \u0639\u064a\u0646 \u062f\u0627\u0631\u0647"},{id:2934,region_name:"Ain Drafil - \u0639\u064a\u0646 \u062f\u0631\u0627\u0641\u064a\u0644"},{id:2935,region_name:"Ain ej Jdide - \u0639\u064a\u0646 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:2936,region_name:"Ain el Fraidis -  \u0639\u064a\u0646 \u0627\u0644\u0641\u0631\u064a\u062f\u064a\u0633 "},{id:2937,region_name:"Ain el Halzoun - \u0639\u064a\u0646 \u0627\u0644\u062d\u0644\u0632\u0648\u0646"},{id:2938,region_name:"Ain el Jaouze - \u0639\u064a\u0646 \u0627\u0644\u062c\u0648\u0632\u0647"},{id:2939,region_name:"Ain el Marj - \u0639\u064a\u0646 \u0627\u0644\u0645\u0631\u062c"},{id:2940,region_name:"Ain er Remmane - \u0639\u064a\u0646 \u0627\u0644\u0631\u0645\u0627\u0646\u0629"},{id:2941,region_name:"Ain Hala - \u0639\u064a\u0646 \u062d\u0627\u0644\u0627"},{id:2942,region_name:"Ain Ksour - \u0639\u064a\u0646 \u0643\u0633\u0648\u0631"},{id:2943,region_name:"Ain Trez - \u0639\u064a\u0646 \u062a\u0631\u0627\u0632"},{id:2944,region_name:"Ainab - \u0639\u064a\u0646\u0627\u0628"},{id:2945,region_name:"Aitat - \u0639\u064a\u062a\u0627\u062a"},{id:2946,region_name:"Aley - \u0639\u0627\u0644\u064a\u0647"},{id:2947,region_name:"Baaouerta - \u0628\u0639\u0648\u0631\u062a\u0647"},{id:2948,region_name:"Baissour - \u0628\u064a\u0635\u0648\u0631"},{id:2949,region_name:"Bchamoun - \u0628\u0634\u0627\u0645\u0648\u0646"},{id:2950,region_name:"Bdedoun - \u0628\u062f\u0627\u062f\u0648\u0646"},{id:2951,region_name:"Bedghane - \u0628\u062f\u063a\u0627\u0646"},{id:2952,region_name:"Bhamdoun ed Dayaa - \u0628\u062d\u0645\u062f\u0648\u0646 \u0627\u0644\u0636\u064a\u0639\u0629"},{id:2953,region_name:"Bhamdoun el Mhatta - \u0628\u062d\u0645\u062f\u0648\u0646 \u0627\u0644\u0645\u062d\u0637\u0629"},{id:2954,region_name:"Bhouara - \u0628\u062d\u0648\u0627\u0631\u0627"},{id:2955,region_name:"Bihat - \u0628\u0647\u0627\u062a"},{id:2956,region_name:"Bkhechtay - \u0628\u062e\u0634\u062a\u064a\u0647"},{id:2957,region_name:"Blaibel - \u0628\u0644\u064a\u0628\u0644"},{id:2958,region_name:"Bmahray - \u0628\u0645\u0647\u0631\u064a\u0647"},{id:2959,region_name:"Bmekkine - \u0628\u0645\u0643\u064a\u0646"},{id:2960,region_name:"Bnaiye - \u0627\u0644\u0628\u064a\u0646\u0647"},{id:2961,region_name:"Botros - \u0628\u0637\u0631\u0633"},{id:2962,region_name:"Bou Zraid - \u0628\u0648 \u0632\u0631\u064a\u062f\u0629"},{id:2963,region_name:"Bou Zraide - \u0628\u0648 \u0632\u0631\u064a\u062f\u0647"},{id:2964,region_name:"Bourdine - \u0628\u0631\u062f\u064a\u0646"},{id:2965,region_name:"Bsatine - \u0627\u0644\u0628\u0633\u0627\u062a\u064a\u0646"},{id:2966,region_name:"Bserrine - \u0628\u0633\u0631\u064a\u0646"},{id:2967,region_name:"Bsous - \u0628\u0633\u0648\u0633"},{id:2968,region_name:"Btalloun - \u0628\u0637\u0644\u0648\u0646"},{id:2969,region_name:"Btater - \u0628\u062a\u0627\u062a\u0631"},{id:2970,region_name:"Chamlikh - \u0634\u0627\u0645\u0644\u062e"},{id:2971,region_name:"Chanay - \u0634\u0627\u0646\u064a\u0647"},{id:2972,region_name:"Charoun - \u0634\u0627\u0631\u0648\u0646"},{id:2973,region_name:"Chartoun - \u0634\u0631\u062a\u0648\u0646"},{id:2974,region_name:"Chemlane - \u0634\u0645\u0644\u0627\u0646"},{id:2975,region_name:"Chqif Btalloun - \u0634\u0642\u064a\u0641 \u0628\u0637\u0644\u0648\u0646"},{id:2976,region_name:"Dahr El Ouahch - \u0636\u0647\u0631 \u0627\u0644\u0648\u062d\u0634"},{id:2977,region_name:"Daqqoun - \u062f\u0642\u0648\u0646"},{id:2978,region_name:"Deir Qoubil - \u062f\u064a\u0631 \u0642\u0648\u0628\u0644"},{id:2979,region_name:"Dfoun - \u062f\u0641\u0648\u0646"},{id:2980,region_name:"Doueir er Remmane - \u062f\u0648\u064a\u0631 \u0627\u0644\u0631\u0645\u0627\u0646"},{id:2981,region_name:"El Blat -  \u0628\u0644\u0627\u0637  \u0633\u0644\u0641\u0627\u064a\u0627"},{id:2982,region_name:"El Ftaihat - \u0627\u0644\u0641\u062a\u064a\u062d\u0627\u062a"},{id:2983,region_name:"El Ouata - \u0627\u0644\u0648\u0637\u0627"},{id:2984,region_name:"En Njassa - \u0627\u0644\u0646\u062c\u0627\u0635\u0629"},{id:2985,region_name:"Es Shwayfate - \u0627\u0644\u0634\u0648\u064a\u0641\u0627\u062a"},{id:2986,region_name:"Fsaqine - \u0641\u0633\u0627\u0642\u064a\u0646"},{id:2987,region_name:"Ghaboun - \u0627\u0644\u063a\u0627\u0628\u0648\u0646"},{id:2988,region_name:"Ghadir - \u063a\u0627\u062f\u064a\u0631"},{id:2989,region_name:"Habramoun - \u062d\u0628\u0631\u0645\u0648\u0646"},{id:2990,region_name:"Haret Chbib - \u062d\u0627\u0631\u0629 \u0634\u0628\u064a\u0628"},{id:2991,region_name:"Haret el Mir - \u062d\u0627\u0631\u0629 \u0627\u0644\u0645\u064a\u0631"},{id:2992,region_name:"Haret Salem - \u062d\u0627\u0631\u0629 \u0633\u0627\u0644\u0645"},{id:2993,region_name:"Hay el Aarab - \u062d\u064a \u0627\u0644\u0639\u0631\u0628"},{id:2994,region_name:"Hay es Sellom - \u062d\u064a \u0627\u0644\u0633\u0644\u0645"},{id:2995,region_name:"Hay es Sindiane - \u062d\u064a \u0627\u0644\u0633\u0646\u062f\u064a\u0627\u0646\u0629"},{id:2996,region_name:"Homs Oua Hama -  \u062d\u0645\u0635 \u0648\u062d\u0645\u0649"},{id:2997,region_name:"Houmal - \u062d\u0648\u0645\u0627\u0644"},{id:2998,region_name:"Ighmid - \u0627\u063a\u0645\u064a\u062f"},{id:2999,region_name:"Jabal El Aarid - \u062c\u0628\u0644 \u0627\u0644\u0639\u0631\u064a\u0636"},{id:3e3,region_name:"Jisr el Qadi - \u062c\u0633\u0631 \u0627\u0644\u0642\u0627\u0636\u064a"},{id:3001,region_name:"Kahale - \u0627\u0644\u0643\u062d\u0627\u0644\u0647"},{id:3002,region_name:"Kaifoun - \u0643\u064a\u0641\u0648\u0646"},{id:3003,region_name:"Kfar Aamaiy - \u0643\u0641\u0631\u0639\u0645\u064a\u0647"},{id:3004,region_name:"Kfar Matta - \u0643\u0641\u0631\u0645\u062a\u0649"},{id:3005,region_name:"Khalde - \u062e\u0644\u062f\u0629"},{id:3006,region_name:"Kliliye - \u0643\u0644\u064a\u0644\u0629"},{id:3007,region_name:"Maaroufiye - \u0645\u0639\u0631\u0648\u0641\u064a\u0629"},{id:3008,region_name:"Maasraiti -  \u0645\u0639\u0635\u0631\u064a\u062a\u064a  "},{id:3009,region_name:"Majdalaya - \u0645\u062c\u062f\u0644\u064a\u0627"},{id:3010,region_name:"Mansouriye bhamdoun -  \u0645\u0646\u0635\u0648\u0631\u064a\u0629 \u0628\u062d\u0645\u062f\u0648\u0646 "},{id:3011,region_name:"Mantra - \u0627\u0644\u0645\u0646\u0637\u0631\u0629"},{id:3012,region_name:"Marj Chartoun - \u0645\u0631\u062c \u0634\u0631\u062a\u0648\u0646"},{id:3013,region_name:"Mazraat el Boueit -  \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0628\u0648\u064a\u062a "},{id:3014,region_name:"Mazraat en Nahr -  \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0646\u0647\u0631 "},{id:3015,region_name:"Mechakhti - \u0645\u0634\u0627\u0642\u062a\u064a"},{id:3016,region_name:"Mechrefe -  \u0645\u0634\u0631\u0641\u0647 "},{id:3017,region_name:"Mejdel Baana -  \u0645\u062c\u062f\u0644 \u0628\u0639\u0646\u0627 "},{id:3018,region_name:"Mounsa Aaley - \u0627\u0644\u0645\u0648\u0646\u0633\u0647 \u0639\u0627\u0644\u064a\u0647"},{id:3019,region_name:"Mreijat Aley -  \u0645\u0631\u064a\u062c\u0627\u062a \u0639\u0627\u0644\u064a\u0647"},{id:3020,region_name:"Oumara Choueifat - \u0627\u0644\u0634\u0648\u064a\u0641\u0627\u062a \u0627\u0644\u0627\u0645\u0631\u0627\u0621"},{id:3021,region_name:"Qabr Chamoun -  \u0642\u0628\u0631 \u0634\u0645\u0648\u0646 "},{id:3022,region_name:"Qmatiye -  \u0642\u0645\u0627\u0637\u064a\u0629 "},{id:3023,region_name:"Qoubbe Choueifat - \u0642\u0628\u0629 \u0627\u0644\u0634\u0648\u064a\u0641\u0627\u062a"},{id:3024,region_name:"Ram Bchamoun - \u0631\u0627\u0645 \u0628\u0634\u0627\u0645\u0648\u0646"},{id:3025,region_name:"Ramliye -  \u0631\u0645\u0644\u064a\u0629 "},{id:3026,region_name:"Rechmaiya -  \u0631\u0634\u0645\u064a\u0627 "},{id:3027,region_name:"Rejme -  \u0631\u062c\u0645\u0629 "},{id:3028,region_name:"Remhala - \u0631\u0645\u062d\u0627\u0644\u0627"},{id:3029,region_name:"Rjoum - \u0631\u062c\u0648\u0645"},{id:3030,region_name:"Rouissat Sofar -  \u0631\u0648\u064a\u0633\u0627\u062a \u0635\u0648\u0641\u0631 "},{id:3031,region_name:"Rouisset en Naamane -  \u0631\u0648\u064a\u0633\u0629 \u0627\u0644\u0646\u0639\u0645\u0627\u0646 "},{id:3032,region_name:"Sarahmoul -  \u0633\u0631\u062d\u0645\u0648\u0644 "},{id:3033,region_name:"Sibaal - \u0633\u0628\u0639\u0644"},{id:3034,region_name:"Sil - \u0633\u064a\u0644"},{id:3035,region_name:"Silfaya - \u0633\u0644\u0641\u0627\u064a\u0627"},{id:3036,region_name:"Sofar -  \u0635\u0648\u0641\u0631 "},{id:3037,region_name:"Souq el Gharb - \u0633\u0648\u0642 \u0627\u0644\u063a\u0631\u0628"},{id:3038,region_name:"Taazniye -  \u062a\u0639\u0632\u0627\u0646\u064a\u0629 "},{id:3039,region_name:"Touayte Ain Dara - \u062a\u0648\u064a\u062a\u0647 \u0639\u064a\u0646 \u062f\u0627\u0631\u0647"},{id:3040,region_name:"Watiye - \u0648\u0627\u0637\u064a\u0629"},{id:3041,region_name:"Yinnar - \u064a\u0646\u0627\u0631"}]},{id:13,DistrictDescription:"Baabda - \u0628\u0639\u0628\u062f\u0627",Cities:[{id:3042,region_name:"Aabadiye - \u0639\u0628\u0627\u062f\u064a\u0629"},{id:3043,region_name:"Aarbaniye - \u0639\u0631\u0628\u0627\u0646\u064a\u0629"},{id:3044,region_name:"Abbdiyeh al Jadideh - \u0639\u0628\u0627\u062f\u064a\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:3045,region_name:"Ain er Roummane - \u0639\u064a\u0646 \u0627\u0644\u0631\u0645\u0627\u0646\u0629 \u0628\u0639\u0628\u062f\u0627"},{id:3046,region_name:"Ain es Sihha - \u0639\u064a\u0646 \u0627\u0644\u0635\u062d\u0629"},{id:3047,region_name:"Ain Mouaffaq - \u0639\u064a\u0646 \u0645\u0648\u0641\u0642"},{id:3048,region_name:"Arayia - \u0639\u0627\u0631\u064a\u0627"},{id:3049,region_name:"Arsoun - \u0627\u0631\u0635\u0648\u0646"},{id:3050,region_name:"Baabda - \u0628\u0639\u0628\u062f\u0627"},{id:3051,region_name:"Baajour - \u0628\u0639\u062c\u0648\u0631"},{id:3052,region_name:"Baalchmay - \u0628\u0639\u0644\u0634\u0645\u064a\u0647"},{id:3053,region_name:"Baalchmay ej Jdide - \u0628\u0639\u0644\u0634\u0645\u064a\u0647 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:3054,region_name:"Bhala - \u0628\u062d\u0627\u0644\u0627"},{id:3057,region_name:"Bmariam - \u0628\u0645\u0631\u064a\u0645"},{id:3059,region_name:"Boutchai - \u0628\u0637\u0634\u064a\u0647"},{id:3060,region_name:"Brazilia - \u0628\u0631\u0627\u0632\u064a\u0644\u064a\u0627"},{id:3061,region_name:"Bsaba & Ouadi Dlab - \u0628\u0633\u0627\u0628\u0627 \u0648\u0627\u062f\u064a \u0627\u0644\u062f\u0644\u0628"},{id:3062,region_name:"Btaaline - \u0628\u062a\u0639\u0644\u064a\u0646"},{id:3063,region_name:"Btebyat - \u0628\u062a\u0628\u064a\u0627\u062a"},{id:3064,region_name:"Btekhnay - \u0628\u062a\u062e\u0646\u0627\u064a"},{id:3065,region_name:"Bzebdine - \u0628\u0632\u0628\u062f\u064a\u0646"},{id:3066,region_name:"Chatila - \u0634\u0627\u062a\u064a\u0644\u0627"},{id:3067,region_name:"Chbaniye - \u0634\u0628\u0627\u0646\u064a\u0629"},{id:3069,region_name:"Chmaissa - \u0634\u0645\u064a\u0633\u0629"},{id:3070,region_name:"Chouit - \u0634\u0648\u064a\u062a"},{id:3071,region_name:"Cite Sportive - \u0627\u0644\u0645\u062f\u064a\u0646\u0629 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0629"},{id:3072,region_name:"Dahr el Baidar - \u0636\u0647\u0631 \u0627\u0644\u0628\u064a\u062f\u0631"},{id:3073,region_name:"Deir el Harf - \u062f\u064a\u0631 \u0627\u0644\u062d\u0631\u0641"},{id:3074,region_name:"Deir Khouna - \u062f\u064a\u0631 \u062e\u0648\u0646\u0629"},{id:3075,region_name:"Deir Mar Elias - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0627\u0644\u064a\u0627\u0633"},{id:3076,region_name:"Deir Mar Youhanna - \u062f\u064a\u0631 \u0645\u0627\u0631 \u064a\u0648\u062d\u0646\u0627"},{id:3077,region_name:"Deir Saiya - \u062f\u064a\u0631 \u0633\u064a\u0627"},{id:3078,region_name:"Dhour Al Aabaydiyeh - \u0636\u0647\u0648\u0631 \u0627\u0644\u0639\u0628\u0627\u062f\u064a\u0629"},{id:3079,region_name:"Dlaibe - \u062f\u0644\u064a\u0628\u0647"},{id:3080,region_name:"El Baqle - \u0628\u0642\u0644\u0629"},{id:3081,region_name:"El Maadan - \u0627\u0644\u0645\u0639\u0627\u062f\u0646"},{id:3082,region_name:"El Marmah - \u0645\u0631\u0645\u062d"},{id:3083,region_name:"El Mdaoura - \u0645\u062f\u0648\u0631\u0627"},{id:3085,region_name:"Er Rihaniye - \u0631\u064a\u062d\u0627\u0646\u064a\u0629"},{id:3087,region_name:"Es Sheime - \u0627\u0644\u0634\u064a\u0645\u0629"},{id:3089,region_name:"Ez Zire - \u0632\u064a\u0631\u0647"},{id:3090,region_name:"Faiyadiye - \u0641\u064a\u0627\u0636\u064a\u0629"},{id:3091,region_name:"Falougha - \u0641\u0627\u0644\u0648\u063a\u0627"},{id:3092,region_name:"Fsakin - \u0641\u0633\u0627\u0642\u064a\u0646 \u062a\u0631\u0634\u064a\u0634"},{id:3093,region_name:"Furn ech Chebak - \u0641\u0631\u0646 \u0627\u0644\u0634\u0628\u0627\u0643"},{id:3095,region_name:"Hadet - \u062d\u062f\u062b"},{id:3096,region_name:"Hammana - \u062d\u0645\u0627\u0646\u0627"},{id:3097,region_name:"Haql Hassan - \u062d\u0642\u0644 \u062d\u0633\u0646"},{id:3098,region_name:"Haret El Botm - \u062d\u0627\u0631\u0629 \u0627\u0644\u0628\u0637\u0645"},{id:3099,region_name:"Haret el Mjadle - \u062d\u0627\u0631\u0629 \u0627\u0644\u0645\u062c\u0627\u062f\u0644\u0629"},{id:3100,region_name:"Haret er Roum - \u062d\u0627\u0631\u0629 \u0627\u0644\u0631\u0648\u0645"},{id:3101,region_name:"Haret es Set - \u062d\u0627\u0631\u0629 \u0627\u0644\u0633\u062a"},{id:3102,region_name:"Haret Hamze - \u062d\u0627\u0631\u0629 \u062d\u0645\u0632\u0629"},{id:3104,region_name:"Hasbaiya el Metn - \u062d\u0627\u0635\u0628\u064a\u0651\u0627 \u0627\u0644\u0645\u062a\u0646"},{id:3105,region_name:"Hazmiye - \u062d\u0627\u0632\u0645\u064a\u0629 "},{id:3106,region_name:"Hlaliye - \u0647\u0644\u0627\u0644\u064a\u0629"},{id:3107,region_name:"Jamhour - \u062c\u0645\u0647\u0648\u0631"},{id:3109,region_name:"Jouar el Haouz - \u062c\u0648\u0627\u0631 \u0627\u0644\u062d\u0648\u0632"},{id:3110,region_name:"Jouret Arsoun - \u062c\u0648\u0631\u0629 \u0627\u0631\u0635\u0648\u0646"},{id:3111,region_name:"Kahlouniye - \u0643\u062d\u0644\u0648\u0646\u064a\u0629"},{id:3112,region_name:"Kfar Selouane - \u0643\u0641\u0631\u0633\u0644\u0648\u0627\u0646"},{id:3113,region_name:"Kfarchima - \u0643\u0641\u0631\u0634\u064a\u0645\u0627"},{id:3114,region_name:"Khalouat - \u062e\u0644\u0648\u0627\u062a"},{id:3115,region_name:"Khraibe Baabda - \u062e\u0631\u064a\u0628\u0629 \u0628\u0639\u0628\u062f\u0627"},{id:3116,region_name:"Knisse - \u0643\u0646\u064a\u0633\u0629 \u0628\u0639\u0628\u062f\u0627"},{id:3118,region_name:"Louaize - \u0644\u0648\u064a\u0632\u0629"},{id:3119,region_name:"Mar Taqla - \u0645\u0627\u0631 \u062a\u0642\u0644\u0627"},{id:3120,region_name:"Mazzraat Maaissra - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u0639\u064a\u0635\u0631\u0629"},{id:3121,region_name:"Mdeyrej - \u0645\u062f\u064a\u0631\u062c"},{id:3122,region_name:"Merdache - \u0645\u0631\u062f\u0627\u0634\u0629"},{id:3124,region_name:"Mzayraa - \u0645\u0632\u064a\u0631\u0639\u0629 \u0628\u0639\u0628\u062f\u0627"},{id:3125,region_name:"Ouadi Chahrour el Olia - \u0648\u0627\u062f\u064a \u0634\u062d\u0631\u0648\u0631 \u0627\u0644\u0639\u0644\u064a\u0627"},{id:3126,region_name:"Ouadi Chahrour el Soufla - \u0648\u0627\u062f\u064a \u0634\u062d\u0631\u0648\u0631 \u0627\u0644\u0633\u0641\u0644\u0649"},{id:3127,region_name:"Qalaa - \u0627\u0644\u0642\u0644\u0639\u0629"},{id:3128,region_name:"Qirtada - \u0642\u0631\u0637\u0627\u062f\u0629"},{id:3129,region_name:"Qornayel - \u0642\u0631\u0646\u0627\u064a\u0644"},{id:3130,region_name:"Qoubbeiaa - \u0642\u0628\u064a\u0639"},{id:3131,region_name:"Qraiye - \u0642\u0631\u064a\u0629"},{id:3132,region_name:"Qsaibe - \u0642\u0635\u064a\u0628\u0629"},{id:3133,region_name:"Qtale - \u0642\u062a\u0627\u0644\u0629"},{id:3134,region_name:"Ras el Harf - \u0631\u0627\u0633 \u0627\u0644\u062d\u0631\u0641"},{id:3135,region_name:"Ras el Metn - \u0631\u0627\u0633 \u0627\u0644\u0645\u062a\u0646"},{id:3136,region_name:"Rouaisset Salima - \u0631\u0648\u064a\u0633\u0627\u062a \u0635\u0644\u064a\u0645\u0627"},{id:3137,region_name:"Rouisset el Ballout - \u0631\u0648\u064a\u0633\u0629 \u0627\u0644\u0628\u0644\u0648\u0637"},{id:3138,region_name:"Sabra  - \u0635\u0628\u0631\u0627"},{id:3139,region_name:"Salima Baabda - \u0635\u0644\u064a\u0645\u0627 \u0628\u0639\u0628\u062f\u0627"},{id:3140,region_name:"Saqi Ain el Hadath - \u0633\u0642\u064a \u0639\u064a\u0646 \u0627\u0644\u062d\u062f\u062b "},{id:3141,region_name:"Sibnay - \u0633\u0628\u0646\u064a\u0647"},{id:3143,region_name:"Tarchich - \u062a\u0631\u0634\u064a\u0634"},{id:3144,region_name:"Warware - \u0627\u0644\u0648\u0631\u0648\u0627\u0631"},{id:3145,region_name:"Yarzeh - \u0627\u0644\u064a\u0631\u0632\u0629"},{id:3146,region_name:"Zandouqa - \u0632\u0646\u062f\u0648\u0642\u0629"},{id:3147,region_name:"Zouaitini - \u0632\u0648\u064a\u062a\u064a\u0646\u0629 "}]},{id:14,DistrictDescription:"Chouf - \xa0\u0627\u0644\u0634\u0648\u0641",Cities:[{id:3148,region_name:"Aalmane Ech Chouf - \u0639\u0644\u0645\u0627\u0646 \u0627\u0644\u0634\u0648\u0641"},{id:3149,region_name:"Aammatour - \u0639\u0645\u0651\u0627\u0637\u0648\u0631"},{id:3150,region_name:"Aammiq chouf - \u0639\u0645\u064a\u0642 \u0627\u0644\u0634\u0648\u0641"},{id:3151,region_name:"Aanout - \u0639\u0627\u0646\u0648\u062a"},{id:3152,region_name:"Aaqline - \u0639\u0642\u0644\u064a\u0646"},{id:3153,region_name:"Aatrine - \u0639\u062a\u0631\u064a\u0646"},{id:3154,region_name:"Aazibett tahta - \u0639\u0632\u0628\u064a\u0627\u062a \u0627\u0644\u062a\u062d\u062a\u0627"},{id:3155,region_name:"Ain Aazime - \u0639\u064a\u0646 \u0639\u0632\u064a\u0645\u0629"},{id:3156,region_name:"Ain Bal - \u0639\u064a\u0646\u0628\u0627\u0644"},{id:3157,region_name:"Ain El Assad - \u0639\u064a\u0646 \u0627\u0644\u0627\u0633\u062f"},{id:3158,region_name:"Ain el Haour - \u0639\u064a\u0646 \u0627\u0644\u062d\u0648\u0631"},{id:3159,region_name:"Ain Ouzain - \u0639\u064a\u0646 \u0648\u0632\u064a\u0646"},{id:3160,region_name:"Ain Qeni - \u0639\u064a\u0646 \u0642\u0646\u064a"},{id:3161,region_name:"Ain Zhalta - \u0639\u064a\u0646 \u0632\u062d\u0644\u062a\u0627"},{id:3162,region_name:"Almane ed Daiaa - \u0639\u0644\u0645\u0627\u0646 \u0627\u0644\u0636\u064a\u0639\u0629 "},{id:3163,region_name:"Baadarane - \u0628\u0639\u062f\u0631\u0627\u0646"},{id:3164,region_name:"Baal en Naame - \u0628\u0639\u0644 \u0627\u0644\u0646\u0627\u0639\u0645\u0647"},{id:3165,region_name:"Baaqline - \u0628\u0639\u0642\u0644\u064a\u0646"},{id:3166,region_name:"Baasir - \u0628\u0639\u0627\u0635\u064a\u0631"},{id:3167,region_name:"Bachqiye - \u0628\u0627\u0634\u0642\u064a\u0629"},{id:3168,region_name:"Baiqoun - \u0628\u064a\u0642\u0648\u0646"},{id:3169,region_name:"Baqaoun - \u0628\u0642\u0639\u0648\u0646 "},{id:3170,region_name:"Baqse - \u0628\u0642\u0633\u0647"},{id:3171,region_name:"Barja - \u0628\u0631\u062c\u0627"},{id:3172,region_name:"Barouk - \u0627\u0644\u0628\u0627\u0631\u0648\u0643"},{id:3173,region_name:"Bater - \u0628\u0627\u062a\u0631"},{id:3174,region_name:"Batloun - \u0628\u062a\u0644\u0648\u0646"},{id:3175,region_name:"Bchatfine - \u0628\u0634\u062a\u0641\u064a\u0646"},{id:3176,region_name:"Bchella Ech Chouf - \u0628\u0634\u0644\u0647 \u0627\u0644\u0634\u0648\u0641"},{id:3177,region_name:"Beit ed Dine - \u0628\u064a\u062a \u0627\u0644\u062f\u064a\u0646"},{id:3178,region_name:"Benoeti - \u0628\u0646\u0648\u0627\u062a\u064a"},{id:3179,region_name:"Bire - \u0628\u064a\u0631\u0629 "},{id:3180,region_name:"Bkechtine - \u0628\u0643\u0634\u062a\u064a\u0646"},{id:3181,region_name:"Bkifa - \u0628\u0643\u064a\u0641\u0627"},{id:3182,region_name:"Boqaata - \u0628\u0642\u0639\u0627\u062a\u0627"},{id:3183,region_name:"Borjein - \u0627\u0644\u0628\u0631\u062c\u064a\u0646"},{id:3184,region_name:"Boudine - \u0628\u0648\u062f\u064a\u0646"},{id:3185,region_name:"Boutme - \u0628\u0637\u0645\u0629"},{id:3186,region_name:"Bqaiaa - \u0628\u0642\u064a\u0639\u0629"},{id:3187,region_name:"Brih  - \u0628\u0631\u064a\u062d"},{id:3188,region_name:"Bsaba - \u0628\u0633\u0627\u0628\u0627"},{id:3189,region_name:"Bsennay - \u0628\u0635\u0651\u0646\u064a"},{id:3190,region_name:"Bzina - \u0628\u0632\u064a\u0646\u0627"},{id:3191,region_name:"Chhim - \u0634\u062d\u064a\u0645"},{id:3192,region_name:"Chmaarine - \u0634\u0645\u0639\u0631\u064a\u0646"},{id:3193,region_name:"Chmis chouf - \u0634\u0645\u064a\u0633 "},{id:3194,region_name:"Choualiq Deir El Qamar - \u0634\u0648\u0627\u0644\u064a\u0642 \u062f\u064a\u0631 \u0627\u0644\u0642\u0645\u0631"},{id:3195,region_name:"Chourit - \u0634\u0648\u0631\u064a\u062a "},{id:3196,region_name:"Dabche - \u062f\u0628\u0634\u0647"},{id:3197,region_name:"Dahr ech Chqif - \u0636\u0647\u0631 \u0627\u0644\u0634\u0642\u064a\u0641"},{id:3198,region_name:"Dahr el Aaqline - \u0636\u0647\u0631 \u0639\u0642\u0644\u064a\u0646"},{id:3199,region_name:"Dahr el Mghara - \u0636\u0647\u0631 \u0627\u0644\u0645\u063a\u0627\u0631\u0629"},{id:3200,region_name:"Dalhoun - \u062f\u0644\u0647\u0648\u0646"},{id:3201,region_name:"Damour - \u0627\u0644\u062f\u0627\u0645\u0648\u0631"},{id:3202,region_name:"Daraiya - \u062f\u0627\u0631\u064a\u0627 \u0627\u0644\u0634\u0648\u0641"},{id:3203,region_name:"Dawha - \u0627\u0644\u062f\u0648\u062d\u0629"},{id:3204,region_name:"Deir Baba - \u062f\u064a\u0631 \u0628\u0627\u0628\u0627"},{id:3205,region_name:"Deir Dourite - \u062f\u064a\u0631 \u062f\u0648\u0631\u064a\u062a"},{id:3206,region_name:"Deir El MKhales - \u062f\u064a\u0631 \u0627\u0644\u0645\u062e\u0644\u0635 \u0627\u0644\u0634\u0648\u0641"},{id:3207,region_name:"Deir el Qamar - \u062f\u064a\u0631 \u0627\u0644\u0642\u0645\u0631"},{id:3208,region_name:"Deir er Rahbat - \u062f\u064a\u0631 \u0627\u0644\u0631\u0627\u0647\u0628\u0627\u062a"},{id:3209,region_name:"Deir es Saide - \u062f\u064a\u0631 \u0627\u0644\u0633\u064a\u062f\u0629"},{id:3210,region_name:"Deir Qouche - \u062f\u064a\u0631 \u0643\u0648\u0634\u0647"},{id:3211,region_name:"Delghani - \u062f\u0644\u063a\u0627\u0646\u064a"},{id:3212,region_name:"Dhour Ain Al Haour - \u0636\u0647\u0648\u0631 \u0639\u064a\u0646 \u0627\u0644\u062d\u0648\u0631"},{id:3213,region_name:"Dibbiye - \u062f\u0628\u064a\u0629"},{id:3214,region_name:"Dmit - \u062f\u0645\u064a\u062a"},{id:3215,region_name:"Douair Ed Dibbiye - \u062f\u0648\u064a\u0631 \u0627\u0644\u062f\u0628\u064a\u0629"},{id:3216,region_name:"Douair El Hara - \u062f\u0648\u064a\u0631 \u0627\u0644\u062d\u0627\u0631\u0629"},{id:3217,region_name:"Ech Charbine - \u0634\u0631\u0628\u064a\u0646 "},{id:3218,region_name:"Ed Dalhamiye - \u062f\u0644\u0647\u0645\u064a\u0647 \u0627\u0644\u062f\u0628\u064a\u0647"},{id:3219,region_name:"Ej Jreid - \u062c\u0631\u064a\u062f"},{id:3220,region_name:"El Aaqbe joun - \u0639\u0642\u0628\u0629 \u062c\u0648\u0646"},{id:3221,region_name:"El Battal - \u0628\u0637\u0627\u0644"},{id:3222,region_name:"El Kherbe - \u0627\u0644\u062e\u0631\u0628\u0629 \u0627\u0644\u0634\u0648\u0641"},{id:3223,region_name:"El Khraibe - \u062e\u0631\u064a\u0628\u0629 \u0628\u064a\u0631\u0629 \u0627\u0644\u0634\u0648\u0641"},{id:3224,region_name:"El Meghraiqa - \u0645\u063a\u0631\u064a\u0642\u0627"},{id:3225,region_name:"El Msayed - \u0627\u0644\u0645\u0635\u0627\u064a\u062f"},{id:3226,region_name:"El Qateaa - \u0642\u062a\u064a\u0639\u0627"},{id:3227,region_name:"Eskandarouna - \u0625\u0633\u0643\u0646\u062f\u0631\u0648\u0646\u0629 "},{id:3228,region_name:"Et Taamir - \u062a\u0639\u0645\u064a\u0631"},{id:3229,region_name:"Faouarat Jaafar - \u0641\u0648\u0627\u0631\u0629 \u062c\u0639\u0641\u0631"},{id:3230,region_name:"Fraidiss - \u0641\u0631\u064a\u062f\u064a\u0633 \u0627\u0644\u0634\u0648\u0641"},{id:3231,region_name:"Ghabet Jaafar - \u063a\u0627\u0628\u0629 \u062c\u0639\u0641\u0631"},{id:3232,region_name:"Ghandouriye - \u063a\u0646\u062f\u0648\u0631\u064a\u0629"},{id:3233,region_name:"Gharife - \u063a\u0631\u064a\u0641\u0629"},{id:3234,region_name:"Haffet el Hajal - \u062d\u0627\u0641\u0629 \u0627\u0644\u062d\u062c\u0644"},{id:3235,region_name:"Halioune el Faouqa - \u062d\u0644\u064a\u0648\u0646\u0629 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:3236,region_name:"Halioune et Tahta - \u062d\u0644\u064a\u0648\u0646\u0629 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:3237,region_name:"Hamra Ed Damour - \u062d\u0645\u0631\u0627 \u0627\u0644\u062f\u0627\u0645\u0648\u0631"},{id:3238,region_name:"Hardouch - \u062d\u0631\u062f\u0648\u0634"},{id:3239,region_name:"Haret Aalmane - \u062d\u0627\u0631\u0629 \u0639\u0644\u0645\u0627\u0646"},{id:3240,region_name:"Haret Baasir - \u062d\u0627\u0631\u0629 \u0628\u0639\u0627\u0635\u064a\u0631"},{id:3241,region_name:"Haret Beit Madi - \u062d\u0627\u0631\u0629 \u0628\u064a\u062a \u0645\u0627\u0636\u064a"},{id:3242,region_name:"Haret el Ouasta - \u062d\u0627\u0631\u0629 \u0627\u0644\u0648\u0627\u0633\u0637\u0629"},{id:3243,region_name:"Haret en Naame - \u062d\u0627\u0631\u0629 \u0627\u0644\u0646\u0627\u0639\u0645\u0647"},{id:3244,region_name:"Haret Jandal - \u062d\u0627\u0631\u0629 \u062c\u0646\u062f\u0644"},{id:3245,region_name:"Hasrout - \u062d\u0635\u0631\u0648\u062a"},{id:3246,region_name:"Hjaijiye - \u062d\u062c\u0627\u062c\u064a\u0629"},{id:3247,region_name:"Jadra - \u062c\u062f\u0631\u0627"},{id:3248,region_name:"Jahliye - \u062c\u0627\u0647\u0644\u064a\u0629"},{id:3249,region_name:"Jall Bou Haidar - \u062c\u0644 \u0628\u0648 \u062d\u064a\u062f\u0631"},{id:3250,region_name:"Jamailiye - \u062c\u0645\u064a\u0644\u064a\u0629"},{id:3251,region_name:"Jbaa - \u062c\u0628\u0627\u0639"},{id:3252,region_name:"Jdaide chouf - \u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u0634\u0648\u0641"},{id:3253,region_name:"Je'ayel - \u062c\u0639\u0627\u064a\u0644"},{id:3254,region_name:"Jiblaye - \u062c\u0628\u0644\u0627\u064a\u0627"},{id:3255,region_name:"Jiye - \u062c\u064a\u0629"},{id:3256,region_name:"Jlailiye - \u062c\u0644\u064a\u0644\u064a\u0629"},{id:3257,region_name:"Joun - \u062c\u0648\u0646"},{id:3258,region_name:"Kahlouniye chouf - \u0643\u062d\u0644\u0648\u0646\u064a\u0629 \u0627\u0644\u0634\u0648\u0641"},{id:3259,region_name:"Ketermaya - \u0643\u062a\u0631\u0645\u0627\u064a\u0627"},{id:3260,region_name:"Kfar Faqoud - \u0643\u0641\u0631\u0641\u0627\u0642\u0648\u062f"},{id:3261,region_name:"Kfar Hai - \u0643\u0641\u0631 \u062d\u064a"},{id:3262,region_name:"Kfar Hamal - \u0643\u0641\u0631 \u062d\u0645\u0644"},{id:3263,region_name:"Kfar Him - \u0643\u0641\u0631\u062d\u064a\u0645"},{id:3264,region_name:"Kfar Nabrakh - \u0643\u0641\u0631\u0646\u0628\u0631\u062e"},{id:3265,region_name:"Kfar Niss - \u0643\u0641\u0631\u0646\u064a\u0633"},{id:3266,region_name:"Kfar Qatra - \u0643\u0641\u0631\u0642\u0637\u0631\u0629"},{id:3267,region_name:"Khalouat Jernaya - \u062e\u0644\u0648\u0627\u062a \u062c\u0631\u0646\u0627\u064a\u0627"},{id:3268,region_name:"Khiam Ed Damour - \u062e\u064a\u0627\u0645 \u0627\u0644\u062f\u0627\u0645\u0648\u0631"},{id:3269,region_name:"Khirbet Dabach - \u062e\u0631\u0628\u0629 \u062f\u0628\u0634"},{id:3270,region_name:"Khirbit Bisri - \u062e\u0631\u0628\u0629 \u0628\u0633\u0631\u064a"},{id:3271,region_name:"Khraibe chouf - \u062e\u0631\u064a\u0628\u0629 \u0627\u0644\u0634\u0648\u0641"},{id:3272,region_name:"Knisse chouf - \u0643\u0646\u064a\u0633\u0629 \u0627\u0644\u0634\u0648\u0641"},{id:3273,region_name:"Lahbiye - \u0644\u0647\u0628\u064a\u0629"},{id:3274,region_name:"Maaniye - \u0645\u0639\u0646\u064a\u0647"},{id:3275,region_name:"Maaser Beit ed Dine - \u0645\u0639\u0627\u0635\u0631 \u0628\u064a\u062a \u0627\u0644\u062f\u064a\u0646"},{id:3276,region_name:"Maasser ech Chouf - \u0645\u0639\u0627\u0635\u0631 \u0627\u0644\u0634\u0648\u0641"},{id:3277,region_name:"Majdalouna - \u0645\u062c\u062f\u0644\u0648\u0646\u0627"},{id:3278,region_name:"Majdel el Meouch - \u0645\u062c\u062f\u0644 \u0627\u0644\u0645\u0639\u0648\u0634"},{id:3279,region_name:"Maqsabe - \u0645\u0642\u0635\u0628\u0629"},{id:3280,region_name:"Mar Mikheyel Ed Damour - \u0645\u0627\u0631 \u0645\u062e\u0627\u064a\u0644 \u0627\u0644\u062f\u0627\u0645\u0648\u0631"},{id:3281,region_name:"Mar Taqla En Naame - \u0645\u0627\u0631 \u062a\u0642\u0644\u0627 \u0627\u0644\u0646\u0627\u0639\u0645\u0647"},{id:3282,region_name:"Marj Aali - \u0645\u0631\u062c \u0639\u0644\u064a"},{id:3283,region_name:"Marj Barja - \u0645\u0631\u062c \u0628\u0631\u062c\u0627"},{id:3284,region_name:"Marj Ketermaya - \u0645\u0631\u062c \u0643\u062a\u0631\u0645\u0627\u064a\u0627"},{id:3285,region_name:"Marjiat - \u0645\u0631\u062c\u064a\u0627\u062a"},{id:3286,region_name:"Marjiat Borjein - \u0628\u0631\u062c\u064a\u0646 "},{id:3287,region_name:"Mazboud - \u0645\u0632\u0628\u0648\u062f"},{id:3288,region_name:"Mazmoura - \u0645\u0632\u0645\u0648\u0631\u0629"},{id:3289,region_name:"Mazraat ech Chouf - \u0645\u0632\u0631\u0639\u0629"},{id:3290,region_name:"Mazraat ed Dahr - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0636\u0647\u0631"},{id:3291,region_name:"Mazraat ed Doueir - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062f\u0648\u064a\u0631"},{id:3292,region_name:"Mazraat El Barghoutiye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0628\u0631\u063a\u0648\u062a\u064a\u0629"},{id:3293,region_name:"Mazraat er Rzaniye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0631\u0632\u064e\u0627\u0646\u064a\u0629"},{id:3294,region_name:"Mazraat ez Zaitounniyeh - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0632\u064a\u062a\u0648\u0646\u0647"},{id:3295,region_name:"Mazraat Khafiche - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062e\u0641\u064a\u0634"},{id:3296,region_name:"Mechref - \u0645\u0634\u0631\u0641"},{id:3297,region_name:"Mermata - \u0645\u0631\u0645\u0627\u062a\u0627"},{id:3298,region_name:"Mghaire - \u0645\u063a\u064a\u0631\u0647 "},{id:3299,region_name:"Mghairiye Chouf - \u0645\u063a\u064a\u0631\u064a\u0629 \xa0\u0627\u0644\u0634\u0648\u0641"},{id:3300,region_name:"Mouhtaqara - \u0645\u062d\u062a\u0642\u0631\u0647"},{id:3301,region_name:"Moukhtara - \u0645\u062e\u062a\u0627\u0631\u0629"},{id:3302,region_name:"Mristi - \u0645\u0631\u0633\u062a\u0649"},{id:3303,region_name:"Mtaile - \u0645\u0637\u064a\u0644\u0629"},{id:3304,region_name:"Mtairiyat - \u0645\u0637\u064a\u0631\u064a\u0629"},{id:3305,region_name:"Mtoulle  - \u0645\u0637\u0644\u0647 "},{id:3306,region_name:"Naame - \u0646\u0627\u0639\u0645\u0647"},{id:3307,region_name:"Nabaa es Safa - \u0646\u0628\u0639 \u0627\u0644\u0635\u0641\u0627"},{id:3308,region_name:"Nabi Younos - \u0646\u0628\u064a \u064a\u0648\u0646\u0633"},{id:3309,region_name:"Niha - \u0646\u064a\u062d\u0627"},{id:3310,region_name:"Ouadi Abou Youssef - \u0648\u0627\u062f\u064a \u0627\u0628\u0648 \u064a\u0648\u0633\u0641"},{id:3311,region_name:"Ouadi Bnahle - \u0648\u0627\u062f\u064a \u0628\u0646\u062d\u0644\u064a\u0647"},{id:3312,region_name:"Ouadi Deir Dourit - \u0648\u0627\u062f\u064a \u062f\u064a\u0631 \u062f\u0648\u0631\u064a\u062a"},{id:3313,region_name:"Ouadi ed Deir - \u0648\u0627\u062f\u064a \u0627\u0644\u062f\u064a\u0631"},{id:3314,region_name:"Ouadi es Sitt - \u0648\u0627\u062f\u064a \u0627\u0644\u0633\u062a"},{id:3315,region_name:"Ouadi Ez Zeyni - \u0648\u0627\u062f\u064a \u0627\u0644\u0632\u064a\u0646\u0629"},{id:3316,region_name:"Ouarhaniye - \u0648\u0631\u0647\u0627\u0646\u064a\u0629"},{id:3317,region_name:"Qalaat el Hosn - \u0642\u0644\u0639\u0629 \u0627\u0644\u062d\u0635\u0646"},{id:3318,region_name:"Qalaat En Nimiri - \u0642\u0644\u0639\u0629 \u0627\u0644\u0646\u0645\u0631\u064a"},{id:3319,region_name:"Qassoube - \u0642\u0635\u0648\u0628\u0629"},{id:3320,region_name:"Qraiaa - \u0642\u0631\u064a\u0639\u0629"},{id:3321,region_name:"Quardaniye - \u0648\u0631\u062f\u0627\u0646\u064a\u0647"},{id:3322,region_name:"Ras Aalous - \u0631\u0627\u0633 \u0639\u0644\u0648\u0633"},{id:3323,region_name:"Rmaile - \u0631\u0645\u064a\u0644\u0629 "},{id:3324,region_name:"Saadiyat - \u0627\u0644\u0633\u0639\u062f\u064a\u0627\u062a"},{id:3325,region_name:"Sabouniye - \u0635\u0627\u0628\u0648\u0646\u064a\u0629"},{id:3326,region_name:"Sahl Ej Jiye - \u0633\u0647\u0644 \u0627\u0644\u062c\u064a\u0629"},{id:3327,region_name:"Samqaniye - \u0633\u0645\u0642\u0627\u0646\u064a\u0629"},{id:3328,region_name:"Saraouniye - \u0633\u0631\u0639\u0648\u0646\u064a\u0629"},{id:3329,region_name:"Sibline - \u0633\u0628\u0644\u064a\u0646"},{id:3330,region_name:"Sirjbal - \u0633\u0631\u062c\u0628\u0627\u0644"},{id:3331,region_name:"Souane Bsaba - \u0635\u0648\u0627\u0646\u0629 \u0628\u0633\u0627\u0628\u0627"},{id:3332,region_name:"Traile - \u062a\u0631\u064a\u0644\u0647"},{id:3333,region_name:"Zaarour - \u0632\u0639\u0631\u0648\u0631"},{id:3334,region_name:"Zaarouriye - \u0632\u0639\u0631\u0648\u0631\u064a\u0629"}]},{id:15,DistrictDescription:"El Meten - \u0627\u0644\u0645\u062a\u0646",Cities:[{id:3335,region_name:"Aabdine - \u0639\u0628\u062f\u064a\u0646 \u0646\u0642\u0627\u0634"},{id:3336,region_name:"Aafs - \u0639\u0641\u0635"},{id:3337,region_name:"Aairoun - \u0639\u064a\u0631\u0648\u0646"},{id:3338,region_name:"Aammariye - \u0639\u0645\u0651\u0627\u0631\u064a\u0629"},{id:3339,region_name:"Aaqbe Zalqa - \u0639\u0642\u0628\u0629 \u0627\u0644\u0632\u0644\u0642\u0627"},{id:3340,region_name:"Aaraar - \u0639\u0631\u0639\u0627\u0631"},{id:3341,region_name:"Aatchane - \u0639\u0637\u0634\u0627\u0646\u0629"},{id:3342,region_name:"Abou Mizane - \u0623\u0628\u0648 \u0645\u064a\u0632\u0627\u0646"},{id:3343,region_name:"Ain Aalaq - \u0639\u064a\u0646 \u0639\u0644\u0642"},{id:3344,region_name:"Ain Aar - \u0639\u064a\u0646 \u0639\u0627\u0631"},{id:3345,region_name:"Ain El Kharroube - \u0639\u064a\u0646 \u0627\u0644\u062e\u0631\u0648\u0628\u0629"},{id:3346,region_name:"Ain El Qabou - \u0639\u064a\u0646 \u0627\u0644\u0642\u0628\u0648"},{id:3347,region_name:"Ain el Qassis - \u0639\u064a\u0646 \u0627\u0644\u0642\u0633\u064a\u0633"},{id:3348,region_name:"Ain el-Kach - \u0639\u064a\u0646 \u0627\u0644\u0642\u0634"},{id:3349,region_name:"Ain Er Rihane el meten - \u0639\u064a\u0646 \u0627\u0644\u0631\u064a\u062d\u0627\u0646 \u0627\u0644\u0645\u062a\u0646"},{id:3350,region_name:"Ain Es Safsaf el meten - \u0639\u064a\u0646 \u0627\u0644\u0635\u0641\u0635\u0627\u0641 \u0627\u0644\u0645\u062a\u0646"},{id:3351,region_name:"Ain Es Sindiane - \u0639\u064a\u0646 \u0627\u0644\u0633\u0646\u062f\u064a\u0627\u0646\u0629"},{id:3352,region_name:"Ain et Toufaha - \u0639\u064a\u0646 \u0627\u0644\u062a\u0641\u0627\u062d\u0629"},{id:3353,region_name:"Ain Najm - \u0639\u064a\u0646 \u0646\u062c\u0645"},{id:3354,region_name:"Ain Saade - \u0639\u064a\u0646 \u0633\u0639\u0627\u062f\u0629"},{id:3355,region_name:"Ain Zaitoune - \u0639\u064a\u0646 \u0627\u0644\u0632\u064a\u062a\u0648\u0646\u0629"},{id:3356,region_name:"Aintoura el meten - \u0639\u064a\u0646\u0637\u0648\u0631\u0629 \u0627\u0644\u0645\u062a\u0646"},{id:3357,region_name:"Aiyoun - \u0639\u064a\u0648\u0646 \u0627\u0644\u0645\u062a\u0646"},{id:3358,region_name:"Antelias - \u0627\u0646\u0637\u0644\u064a\u0627\u0633"},{id:3359,region_name:"Baabdat - \u0628\u0639\u0628\u062f\u0627\u062a"},{id:3360,region_name:"Baaqrif - \u0628\u0639\u0642\u0631\u064a\u0641"},{id:3361,region_name:"Balouaa - \u0628\u0627\u0644\u0648\u0639"},{id:3362,region_name:"Baouchriye - \u0628\u0648\u0634\u0631\u064a\u0629"},{id:3363,region_name:"Baskinta - \u0628\u0633\u0643\u0646\u062a\u0627"},{id:3364,region_name:"Bchellama - \u0628\u0634\u0644\u0627\u0645\u0629"},{id:3365,region_name:"Beit Chebab - \u0628\u064a\u062a \u0634\u0628\u0627\u0628"},{id:3366,region_name:"Beit El Koukko - \u0628\u064a\u062a \u0627\u0644\u0643\u0643\u0648"},{id:3367,region_name:"Beit Meri - \u0628\u064a\u062a \u0645\u0631\u064a"},{id:3368,region_name:"Belle Vue - \u0628\u0644\u0651\u0641\u0648"},{id:3369,region_name:"Beqaata En Nahr - \u0628\u0642\u0639\u0627\u062a\u0627 \u0627\u0644\u0646\u0647\u0631"},{id:3370,region_name:"Bhannes - \u0628\u062d\u0646\u0633"},{id:3371,region_name:"Bhersaf - \u0628\u062d\u0631\u0635\u0627\u0641"},{id:3372,region_name:"Biaqout - \u0628\u064a\u0627\u0642\u0648\u062a"},{id:3373,region_name:"Bikfayia - \u0628\u0643\u0641\u064a\u0627"},{id:3374,region_name:"Bnabil - \u0628\u0646\u0627\u0628\u064a\u0644"},{id:3375,region_name:"Bolonia - \u0628\u0648\u0644\u0648\u0646\u064a\u0627"},{id:3376,region_name:"Borj Hammoud - \u0628\u0631\u062c \u062d\u0645\u0651\u0648\u062f"},{id:3377,region_name:"Bqennaya - \u0628\u0642\u0646\u0627\u064a\u0627"},{id:3378,region_name:"Broumana - \u0628\u0631\u0645\u0627\u0646\u0627 \u0627\u0644\u0645\u062a\u0646"},{id:3379,region_name:"Bsalim - \u0628\u0635\u0627\u0644\u064a\u0645"},{id:3380,region_name:"Bsatine Ain Saade - \u0628\u0633\u0627\u062a\u064a\u0646 \u0639\u064a\u0646 \u0633\u0639\u0627\u062f\u0629"},{id:3381,region_name:"Bsifrine - \u0628\u0633\u0641\u0631\u064a\u0646"},{id:3382,region_name:"Bteghrine - \u0628\u062a\u063a\u0631\u064a\u0646"},{id:3383,region_name:"Chaouiye - \u0634\u0627\u0648\u064a\u0629"},{id:3384,region_name:"Chbouq - \u0634\u0628\u0648\u0642"},{id:3385,region_name:"Cherchar - \u0634\u0631\u0634\u0627\u0631"},{id:3386,region_name:"Cherin - \u0634\u0631\u064a\u0646"},{id:3387,region_name:"Chmis Antelias - \u0634\u0645\u064a\u0633 \u0623\u0646\u0637\u0644\u064a\u0627\u0633"},{id:3388,region_name:"Chouaiya - \u0634\u0648\u064a\u0627"},{id:3389,region_name:"Choueir - \u0634\u0648\u064a\u0631"},{id:3390,region_name:"Dahr Broummana - \u0636\u0647\u0631 \u0628\u0631\u0645\u0627\u0646\u0627"},{id:3391,region_name:"Dahr el Bacheq - \u0636\u0647\u0631 \u0627\u0644\u0628\u0627\u0634\u0642"},{id:3392,region_name:"Dahr el Hossein - \u0636\u0647\u0631 \u0627\u0644\u062d\u0633\u064a\u0646 \u0627\u0644\u0645\u062a\u0646"},{id:3393,region_name:"Dahr Es Souane Meten - \u0636\u0647\u0631 \u0627\u0644\u0635\u0648\u0627\u0646 \u0627\u0644\u0645\u062a\u0646"},{id:3394,region_name:"Daoura - \u062f\u0648\u0631\u0629 "},{id:3395,region_name:"Daychouniye - \u062f\u064a\u0634\u0648\u0646\u064a\u0629"},{id:3396,region_name:"Dbaiye - \u0636\u0628\u064a\u0629"},{id:3397,region_name:"Deir Chamra - \u062f\u064a\u0631 \u0634\u0645\u0631\u0627"},{id:3398,region_name:"Deir el Qalaa - \u062f\u064a\u0631 \u0627\u0644\u0642\u0644\u0639\u0629"},{id:3399,region_name:"Deir es Salib - \u062f\u064a\u0631 \u0627\u0644\u0635\u0644\u064a\u0628"},{id:3400,region_name:"Deir Ma Yohanna El Khenchara - \u062f\u064a\u0631\u0645\u0627\u0631 \u064a\u0648\u062d\u0646\u0627 \u0627\u0644\u062e\u0646\u0634\u0627\u0631\u0629"},{id:3401,region_name:"Deir Mar Chaaya - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0634\u0639\u064a\u0627"},{id:3402,region_name:"Deir Mar Jergos - \u062f\u064a\u0631 \u0645\u0627\u0631 \u062c\u0631\u062c\u0633"},{id:3403,region_name:"Deir Mar Simaane - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0633\u0645\u0639\u0627\u0646"},{id:3404,region_name:"Deir Tamich - \u062f\u064a\u0631 \u0637\u0627\u0645\u064a\u0634"},{id:3405,region_name:"Deir-er-Raai es Saleh - \u062f\u064a\u0631 \u0627\u0644\u0631\u0627\u0639\u064a \u0627\u0644\u0635\u0627\u0644\u062d"},{id:3406,region_name:"Dekouane - \u062f\u0643\u0648\u0627\u0646\u0629"},{id:3407,region_name:"Delb - \u062f\u0644\u0628"},{id:3408,region_name:"Dhour Ech Choueir - \u0636\u0647\u0648\u0631 \u0627\u0644\u0634\u0648\u064a\u0631"},{id:3409,region_name:"Dik El Mehdi - \u062f\u064a\u0643 \u0627\u0644\u0645\u062d\u062f\u064a"},{id:3410,region_name:"Douar - \u062f\u0648\u0627\u0631"},{id:3411,region_name:"Ej Jouaniye - \u0627\u0644\u062c\u0648\u0627\u0646\u064a\u0629"},{id:3412,region_name:"El Borj El Khenchara - \u0628\u0631\u062c \u0627\u0644\u062e\u0646\u0634\u0627\u0631\u0629"},{id:3413,region_name:"El Braij Qornet Chahouane - \u0628\u0631\u064a\u062c \u0642\u0631\u0646\u0629 \u0634\u0647\u0648\u0627\u0646"},{id:3414,region_name:"El Firdaous - \u0641\u0631\u062f\u0648\u0633"},{id:3415,region_name:"El Habach - \u062d\u0628\u0627\u0634"},{id:3416,region_name:"El Loueize - \u0644\u0648\u064a\u0632\u0629 \u0646\u0642\u0627\u0634"},{id:3417,region_name:"El Machrah - \u0645\u0634\u0631\u062d "},{id:3418,region_name:"El Manazil - \u0645\u0646\u0627\u0632\u0644"},{id:3419,region_name:"El Qalaa - \u0642\u0644\u0639\u0629"},{id:3420,region_name:"El Qalaa Sin el fil - \u0642\u0644\u0639\u0629 \u0633\u0646 \u0627\u0644\u0641\u064a\u0644"},{id:3421,region_name:"En Naas - \u0646\u0639\u0635"},{id:3422,region_name:"En Nabaa - \u0627\u0644\u0646\u0628\u0639\u0647"},{id:3423,region_name:"Er Rabie - \u0631\u0627\u0628\u064a\u0647"},{id:3424,region_name:"Er Raouda - \u0631\u0648\u0636\u0629"},{id:3425,region_name:"Er Rouaisse - \u0631\u0648\u064a\u0633\u0629 \u0628\u0631\u0645\u0627\u0646\u0627"},{id:3426,region_name:"Et Tabche - \u0637\u0628\u0634\u0629"},{id:3427,region_name:"Fanar - \u0627\u0644\u0641\u0646\u0627\u0631"},{id:3428,region_name:"Fanar ej Jdid - \u0641\u0646\u0627\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:3429,region_name:"Faouar - \u0641\u0648\u0627\u0631"},{id:3430,region_name:"Faouar el meten - \u0641\u0648\u0627\u0631 \u0627\u0644\u0645\u062a\u0646"},{id:3431,region_name:"Fraike - \u0641\u0631\u064a\u0643\u0647"},{id:3432,region_name:"Ghabe - \u063a\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0642\u0649"},{id:3433,region_name:"Ghabet Bolonia - \u063a\u0627\u0628\u0629 \u0628\u0648\u0644\u0648\u0646\u064a\u0627"},{id:3434,region_name:"Gharouch - \u063a\u0627\u0631\u0648\u0634"},{id:3435,region_name:"Hamlaya - \u062d\u0645\u0644\u0627\u064a\u0627"},{id:3436,region_name:"Haret el Bellane - \u062d\u0627\u0631\u0629 \u0627\u0644\u0628\u0644\u0627\u0646"},{id:3437,region_name:"Haret el Cheikh - \u062d\u0627\u0631\u0629 \u0627\u0644\u0634\u064a\u062e"},{id:3438,region_name:"Haret El Ghouarni - \u062d\u0627\u0631\u0629 \u0627\u0644\u063a\u0648\u0627\u0631\u0646\u064a"},{id:3439,region_name:"Hbous - \u062d\u0628\u0648\u0633"},{id:3440,region_name:"Horch Tabet - \u062d\u0631\u0634 \u062a\u0627\u0628\u062a"},{id:3441,region_name:"Jall Ed Dib - \u062c\u0644 \u0627\u0644\u062f\u064a\u0628"},{id:3442,region_name:"Jdaide el Meten - \u062c\u062f\u064a\u062f\u0629 \u0627\u0644\u0645\u062a\u0646"},{id:3443,region_name:"Jisr El Bacha - \u062c\u0633\u0631 \u0627\u0644\u0628\u0627\u0634\u0627"},{id:3444,region_name:"Jouar - \u062c\u0648\u0627\u0631 \u0627\u0644\u0645\u062a\u0646"},{id:3445,region_name:"Jouret El Ballout - \u062c\u0648\u0631\u0629 \u0627\u0644\u0628\u0644\u0648\u0637"},{id:3446,region_name:"Kafra El Meten - \u0643\u0641\u0631\u0627 \u0627\u0644\u0645\u062a\u0646"},{id:3447,region_name:"Kfar Aaqab - \u0643\u0641\u0631\u0639\u0642\u0627\u0628"},{id:3448,region_name:"Kfartay - \u0643\u0641\u0631\u062a\u064a\u0647 "},{id:3449,region_name:"Khalle - \u062e\u0644\u0629 \u0627\u0644\u0645\u062a\u064a\u0646"},{id:3450,region_name:"Khenchara - \u062e\u0646\u0634\u0627\u0631\u0629"},{id:3451,region_name:"Khirbit el Aadass - \u062e\u0631\u0628\u0629 \u0627\u0644\u0639\u062f\u0633"},{id:3452,region_name:"Ksayfiyeh - \u0642\u0635\u064a\u0641\u064a\u0629"},{id:3453,region_name:"Machraa - \u0645\u0634\u0631\u0639"},{id:3454,region_name:"Majdel Tarchich - \u0645\u062c\u062f\u0644 \u062a\u0631\u0634\u064a\u0634"},{id:3455,region_name:"Majzoub - \u0645\u062c\u0630\u0648\u0628"},{id:3456,region_name:"Makhadet Nahr el Kalb - \u0645\u062e\u0627\u0636\u0629 \u0646\u0647\u0631 \u0627\u0644\u0643\u0644\u0628"},{id:3457,region_name:"Mamboukh - \u0627\u0644\u0645\u0645\u0628\u0648\u062e"},{id:3458,region_name:"Mansouriye - \u0645\u0646\u0635\u0648\u0631\u064a\u0629"},{id:3459,region_name:"Mar Aabda el Mshammar - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0639\u0628\u062f\u0627 \u0627\u0644\u0645\u0634\u0645\u0631"},{id:3460,region_name:"Mar Boutrous Karm El- Tine - \u0645\u0627\u0631 \u0628\u0637\u0631\u0633 \u0643\u0631\u0645 \u0627\u0644\u062a\u064a\u0646"},{id:3461,region_name:"Mar Mkhayel Bnabil - \u0645\u0627\u0631 \u0645\u062e\u0627\u064a\u0644 \u0628\u0646\u0627\u0628\u064a\u0644"},{id:3462,region_name:"Mar Mousa Ed Daouar - \u0645\u0627\u0631 \u0645\u0648\u0633\u0649 \u0627\u0644\u062f\u0648\u0627\u0631"},{id:3463,region_name:"Mar Roukoz -  \u0645\u0627\u0631 \u0631\u0648\u0643\u0632"},{id:3464,region_name:"Marj Baskinta - \u0645\u0631\u062c \u0628\u0633\u0643\u0646\u062a\u0627"},{id:3465,region_name:"Marjaba - \u0645\u0631\u062c\u0628\u0627"},{id:3466,region_name:"Masqa - \u0627\u0644\u0645\u0633\u0642\u0649"},{id:3467,region_name:"Mayasse - \u0645\u064a\u0627\u0633\u0629"},{id:3468,region_name:"Mazraat Beit Ech Chaar - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u062a \u0627\u0644\u0634\u0639\u0651\u0627\u0631"},{id:3469,region_name:"Mazraat Deir Aaoukar - \u0645\u0632\u0631\u0639\u0629 \u062f\u064a\u0631 \u0639\u0648\u0643\u0631"},{id:3470,region_name:"Mazraat El Hdaira - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062d\u0636\u064a\u0631\u0629"},{id:3471,region_name:"Mazraat Yachoua - \u0645\u0632\u0631\u0639\u0629 \u064a\u0634\u0648\u0639"},{id:3472,region_name:"Mchaymcheh - \u0645\u0634\u064a\u0645\u0634\u0629"},{id:3473,region_name:"Mcheikha - \u0645\u0634\u064a\u062e\u0627"},{id:3474,region_name:"Mezher - \u0645\u0632\u0647\u0631"},{id:3475,region_name:"Mhaydse - \u0645\u062d\u064a\u062f\u062b\u0629 \u0627\u0644\u0645\u062a\u0646"},{id:3476,region_name:"Mkalless - \u0645\u0643\u0644\u0633"},{id:3477,region_name:"Montiverdi - \u0645\u0646\u062a\u0641\u0631\u062f\u064a"},{id:3478,region_name:"Mountazah - \u0645\u0646\u062a\u0632\u0647"},{id:3479,region_name:"Mrah Ghanem - \u0645\u0631\u0627\u062d \u063a\u0627\u0646\u0645"},{id:3480,region_name:"Mrouj - \u0627\u0644\u0645\u0631\u0648\u062c"},{id:3481,region_name:"Mtaileb - \u0645\u0637\u064a\u0644\u0628"},{id:3482,region_name:"Mtein - \u0627\u0644\u0645\u062a\u064a\u0646"},{id:3483,region_name:"Mzakke - \u0645\u0632\u0643\u0629"},{id:3484,region_name:"Nabay - \u0646\u0627\u0628\u064a\u0647"},{id:3485,region_name:"Naqqach - \u0646\u0642\u0627\u0634"},{id:3486,region_name:"Ouadi Chahine - \u0648\u0627\u062f\u064a \u0634\u0627\u0647\u064a\u0646"},{id:3487,region_name:"Ouadi ed Delb - \u0648\u0627\u062f\u064a \u0627\u0644\u062f\u0644\u0628"},{id:3488,region_name:"Ouadi El Amine - \u0648\u0627\u062f\u064a \u0627\u0644\u0627\u0645\u064a\u0646"},{id:3489,region_name:"Ouadi El Karm - \u0648\u0627\u062f\u064a \u0627\u0644\u0643\u0631\u0645 \u0627\u0644\u0645\u062a\u0646"},{id:3490,region_name:"Ouata El Mrouj - \u0648\u0637\u0649 \u0627\u0644\u0645\u0631\u0648\u062c"},{id:3491,region_name:"Qaaqour - \u0627\u0644\u0642\u0639\u0642\u0648\u0631"},{id:3492,region_name:"Qanat Bakich - \u0642\u0646\u0627\u0629 \u0628\u0627\u0643\u064a\u0634"},{id:3493,region_name:"Qennabet Broummana - \u0642\u0646\u0627\u0628\u0629 \u0628\u0631\u0645\u0627\u0646\u0627"},{id:3494,region_name:"Qennabet Salima - \u0642\u0646\u0627\u0628\u0629 \u0635\u0644\u064a\u0645\u0627"},{id:3495,region_name:"Qnaitra El Meten - \u0642\u0646\u064a\u0637\u0631\u0629 \u0627\u0644\u0645\u062a\u0646"},{id:3496,region_name:"Qornet Chahouane - \u0642\u0631\u0646\u0629 \u0634\u0647\u0648\u0627\u0646"},{id:3497,region_name:"Qornet El Hamra - \u0642\u0631\u0646\u0629 \u0627\u0644\u062d\u0645\u0631\u0627"},{id:3498,region_name:"Qottara Aintouret - \u0642\u0637\u0627\u0631\u0629 \u0639\u064a\u0646\u0637\u0648\u0631\u0629 \u0627\u0644\u0645\u062a\u0646"},{id:3499,region_name:"Raboue - \u0631\u0628\u0648\u0629"},{id:3500,region_name:"Ramie - \u0631\u0627\u0645\u064a\u0629 "},{id:3501,region_name:"Raqayeq - \u0631\u0642\u0627\u064a\u0642"},{id:3502,region_name:"Ras el Jdaide - \u0631\u0627\u0633 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:3503,region_name:"Roumie - \u0631\u0648\u0645\u064a\u0647 \u0627\u0644\u0645\u062a\u0646"},{id:3504,region_name:"Sabtiye - \u0633\u0628\u062a\u064a\u0647"},{id:3505,region_name:"Sad el Baouchriye - \u0633\u062f \u0627\u0644\u0628\u0648\u0634\u0631\u064a\u0629"},{id:3506,region_name:"Sannine - \u0635\u0646\u064a\u0646"},{id:3507,region_name:"Saqeit El Misk - \u0633\u0627\u0642\u064a\u0629 \u0627\u0644\u0645\u0633\u0643"},{id:3508,region_name:"Sfaile - \u0633\u0641\u064a\u0644\u0629"},{id:3509,region_name:"sfaileh Bikfaya - \u0633\u0641\u064a\u0644\u0629 \u0628\u0643\u0641\u064a\u0627"},{id:3510,region_name:"Sijn ej Jdid - \u0633\u062c\u0646 \u0627\u0644\u062c\u062f\u064a\u062f"},{id:3511,region_name:"Sinn el Fil - \u0633\u0646 \u0627\u0644\u0641\u064a\u0644"},{id:3512,region_name:"Tall ez Zaatar - \u062a\u0644 \u0627\u0644\u0632\u0639\u062a\u0631"},{id:3513,region_name:"Wata Amaret Chalhoub - \u0627\u0644\u0648\u0637\u0649 \u0639\u0645\u0627\u0631\u0629 \u0634\u0644\u0647\u0648\u0628"},{id:3514,region_name:"Zaaitriye - \u0632\u0639\u064a\u062a\u0631\u064a\u0647"},{id:3515,region_name:"Zabbougha - \u0632\u0628\u0648\u063a\u0627"},{id:3516,region_name:"Zaghrine El Meten - \u0632\u063a\u0631\u064a\u0646 \u0627\u0644\u0645\u062a\u0646"},{id:3517,region_name:"Zahriye El Meten - \u0632\u0627\u0647\u0631\u064a\u0629 \u0627\u0644\u0645\u062a\u0646"},{id:3518,region_name:"Zalqa - \u0627\u0644\u0632\u0644\u0642\u0627"},{id:3519,region_name:"Zaraaoun - \u0632\u0631\u0639\u0648\u0646"},{id:3520,region_name:"Zikrit - \u0632\u0643\u0631\u064a\u062a"},{id:3521,region_name:"Zouk el Kharab - \u0630\u0648\u0642 \u0627\u0644\u062e\u0631\u0627\u0628"}]},{id:16,DistrictDescription:"Jbeil - \u062c\u0628\u064a\u0644",Cities:[{id:3522,region_name:"Aabeidat - \u0639\u0628\u064a\u062f\u0627\u062a"},{id:3523,region_name:"Aaboud - \u0639\u0628\u0648\u062f"},{id:3524,region_name:"Aafs jbeil - \u0639\u0641\u0635 "},{id:3525,region_name:"Aainat - \u0639\u064a\u0646\u0627\u062a"},{id:3526,region_name:"Aalita - \u0639\u0627\u0644\u064a\u062a\u0627"},{id:3527,region_name:"Aamchit - \u0639\u0645\u0634\u064a\u062a"},{id:3528,region_name:"Aannaya - \u0639\u0646\u064e\u0627\u064a\u0627"},{id:3529,region_name:"Aaouaini - \u0639\u0648\u064a\u0646\u064a"},{id:3530,region_name:"Aaqoura - \u0639\u0627\u0642\u0648\u0631\u0629"},{id:3531,region_name:"Aarab el Lahib - \u0639\u0631\u0628 \u0627\u0644\u0644\u0647\u064a\u0628"},{id:3532,region_name:"Aarasta - \u0639\u0631\u0633\u062a\u0627"},{id:3533,region_name:"Aayoun el Aalaq - \u0639\u064a\u0648\u0646 \u0627\u0644\u0639\u0644\u0627\u0642"},{id:3534,region_name:"Adonis - \u0627\u062f\u0648\u0646\u064a\u0633"},{id:3535,region_name:"Afqa - \u0627\u0641\u0642\u0627"},{id:3536,region_name:"Ain Bqechqoch - \u0639\u064a\u0646 \u0628\u0642\u0634\u0642\u0634"},{id:3537,region_name:"Ain ed Deir - \u0639\u064a\u0646 \u0627\u0644\u062f\u064a\u0631"},{id:3538,region_name:"Ain Ed Delbe Jbeil - \u0639\u064a\u0646 \u0627\u0644\u062f\u0644\u0628\u0629 \u062c\u0628\u064a\u0644"},{id:3539,region_name:"Ain el Ghouaibe - \u0639\u064a\u0646 \u0627\u0644\u063a\u0648\u064a\u0628\u0629"},{id:3540,region_name:"Ain el Qadah - \u0639\u064a\u0646 \u0627\u0644\u0642\u062f\u062d"},{id:3541,region_name:"Ain es Salib - \u0639\u064a\u0646 \u0627\u0644\u0635\u0644\u064a\u0628"},{id:3542,region_name:"Ain Ghalboun - \u0639\u064a\u0646 \u063a\u0644\u0628\u0648\u0646"},{id:3543,region_name:"Ain Jrain - \u0639\u064a\u0646 \u062c\u0631\u064a\u0646"},{id:3544,region_name:"Ain Kfaa - \u0639\u064a\u0646 \u0643\u0641\u0627\u0639"},{id:3545,region_name:"Almat ech Chemaliye - \u0639\u0644\u0645\u0627\u062a \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629"},{id:3546,region_name:"Almat Ej Jnoubiye - \u0639\u0644\u0645\u0627\u062a \u0627\u0644\u062c\u0646\u0648\u0628\u064a\u0629"},{id:3547,region_name:"Aydamoun - \u0639\u064a\u062f\u0627\u0645\u0648\u0646"},{id:3548,region_name:"Baachta - \u0628\u0639\u0634\u062a\u0627"},{id:3549,region_name:"Balhoss - \u0628\u0644\u062d\u0635"},{id:3550,region_name:"Barbara - \u0628\u0631\u0628\u0627\u0631\u0629"},{id:3551,region_name:"Barij - \u0628\u0631\u064a\u062c"},{id:3552,region_name:"Bchelli - \u0628\u0634\u0644\u0651\u0644\u064a"},{id:3553,region_name:"Bechtelida - \u0628\u0634\u062a\u0644\u064a\u062f\u0627"},{id:3554,region_name:"Behdaidat - \u0628\u062d\u062f\u064a\u062f\u0627\u062a"},{id:3555,region_name:"Beit El Boume - \u0628\u064a\u062a \u0627\u0644\u0628\u0648\u0645\u0629"},{id:3556,region_name:"Beit Hbaq - \u0628\u064a\u062a \u062d\u0628\u0651\u0627\u0642"},{id:3557,region_name:"Bejje - \u0628\u062c\u0647"},{id:3558,region_name:"Bekhaaz - \u0628\u062e\u0639\u0627\u0632"},{id:3559,region_name:"Bekouane - \u0628\u0643\u0648\u0646\u0627"},{id:3560,region_name:"Bentaael - \u0628\u0646\u062a\u0627\u0639\u0644"},{id:3561,region_name:"Berket Hejoula - \u0628\u0631\u0643\u0629 \u062d\u062c\u0648\u0644\u0627"},{id:3562,region_name:"Beziyoun - \u0628\u0632\u064a\u0648\u0646"},{id:3563,region_name:"Bhassis - \u0628\u062d\u0633\u064a\u0633"},{id:3564,region_name:"Bir El Hait - \u0628\u064a\u0631 \u0627\u0644\u0647\u064a\u062a"},{id:3565,region_name:"Bkourkaz - \u0628\u0643\u0631\u0643\u0632"},{id:3566,region_name:"Blat - \u0628\u0644\u0627\u0637"},{id:3567,region_name:"Bmehrine - \u0628\u0645\u0647\u0631\u064a\u0646"},{id:3568,region_name:"Boaatara - \u0628\u0639\u062a\u0627\u0631\u0627"},{id:3569,region_name:"Bqarta - \u0628\u0642\u0631\u062a\u0627"},{id:3570,region_name:"Broqta - \u0628\u0631\u0642\u062a\u0627"},{id:3571,region_name:"Chaabiyat el Fawqa - \u0634\u0639\u0628\u064a\u0627\u062a \u0627\u0644\u0641\u0648\u0642\u0627"},{id:3572,region_name:"Chaloumas - \u0634\u0644\u0648\u0645\u0627\u0633"},{id:3573,region_name:"Chamat - \u0634\u0627\u0645\u0627\u062a"},{id:3574,region_name:"Charbine Mazraat Es Siyad - \u0634\u0631\u0628\u064a\u0646 \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0633\u064a\u0627\u062f"},{id:3575,region_name:"Chekhnaya - \u0634\u062e\u0646\u0627\u064a\u0627"},{id:3576,region_name:"Chikhane - \u0634\u064a\u062e\u0627\u0646"},{id:3577,region_name:"Chmout - \u0634\u0645\u0648\u062a"},{id:3578,region_name:"Chouata - \u0634\u0648\u0627\u062a\u0627"},{id:3579,region_name:"Daouret Edde Jbayl - \u062f\u0648\u0631\u0629 \u0625\u062f\u0647 \u062c\u0628\u064a\u0644"},{id:3580,region_name:"Deir el Qattara - \u062f\u064a\u0631 \u0627\u0644\u0642\u0637\u0627\u0631\u0629"},{id:3581,region_name:"Deir Mar Maroun - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0645\u0627\u0631\u0648\u0646"},{id:3582,region_name:"Deir Mar Sarkis - \u062f\u064a\u0631 \u0645\u0627\u0631 \u0633\u0631\u0643\u064a\u0633"},{id:3583,region_name:"Dmalsa - \u062f\u0645\u0644\u0635\u0627"},{id:3584,region_name:"Douar Bou chahine - \u062f\u0648\u0627\u0631 \u0628\u0648 \u0634\u0627\u0647\u064a\u0646"},{id:3585,region_name:"Doueir - \u0627\u0644\u062f\u0648\u064a\u0631"},{id:3586,region_name:"Ed Darje - \u062f\u0631\u062c\u0647"},{id:3587,region_name:"Edde - \u0625\u062f\u0647"},{id:3588,region_name:"Ehmej - \u0627\u0647\u0645\u062c"},{id:3589,region_name:"El Aambra - \u0627\u0644\u0639\u0645\u0628\u0631\u0627"},{id:3590,region_name:"El Aarich - \u0639\u0631\u064a\u0634"},{id:3591,region_name:"El Barraniye - \u0628\u0631\u0627\u0646\u064a\u0629"},{id:3592,region_name:"El Bhayri - \u0628\u062d\u064a\u0631\u064a"},{id:3593,region_name:"El Biyade - \u0627\u0644\u0628\u064a\u0627\u0636\u0629 \u062c\u0628\u064a\u0644"},{id:3594,region_name:"El Borj - \u0628\u0631\u062c"},{id:3595,region_name:"El Boustane - \u0628\u0633\u062a\u0627\u0646 \u064a\u0627\u0646\u0648\u062d"},{id:3596,region_name:"El Houssoun - \u062d\u0635\u0648\u0646"},{id:3597,region_name:"El Hraifat - \u0627\u0644\u062d\u0631\u064a\u0641\u0627\u062a"},{id:3598,region_name:"El Marj Lassa - \u0645\u0631\u062c \u0644\u0627\u0633\u0627"},{id:3599,region_name:"El Mtolle - \u0645\u0637\u0644\u0647 \u062c\u0628\u064a\u0644"},{id:3600,region_name:"El Owaynate - \u0639\u0648\u064a\u0646\u0627\u062a "},{id:3601,region_name:"El-Harf - \u062d\u0631\u0641 \u0642\u0631\u0637\u0628\u0648\u0646"},{id:3602,region_name:"Ernaya - \u0627\u0631\u0646\u0627\u064a\u0627"},{id:3603,region_name:"Es Saqi - \u0633\u0642\u064a "},{id:3604,region_name:"Es Sare - \u0633\u0627\u0631"},{id:3605,region_name:"Fatre - \u0641\u062a\u0631\u064a"},{id:3606,region_name:"Ferhet - \u0641\u0631\u062d\u062a"},{id:3607,region_name:"Fghal - \u0641\u063a\u0627\u0644"},{id:3608,region_name:"Fidar - \u0627\u0644\u0641\u064a\u062f\u0627\u0631"},{id:3609,region_name:"Fidar el Faouqa - \u0641\u062f\u0627\u0631 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:3610,region_name:"Fidar Et Tahta - \u0641\u062f\u0627\u0631 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:3611,region_name:"Frat - \u0641\u0631\u0627\u062a"},{id:3612,region_name:"Ghabate - \u063a\u0627\u0628\u0627\u062a"},{id:3613,region_name:"Ghabline - \u063a\u0628\u0627\u0644\u064a\u0646"},{id:3614,region_name:"Ghalboun - \u063a\u0644\u0628\u0648\u0646"},{id:3615,region_name:"Gharfine - \u063a\u0631\u0641\u064a\u0646"},{id:3616,region_name:"Gharzouz - \u063a\u0631\u0632\u0648\u0632"},{id:3617,region_name:"Habboub - \u062d\u0628\u0648\u0628"},{id:3618,region_name:"Habil - \u0647\u0627\u0628\u064a\u0644"},{id:3619,region_name:"Halat - \u062d\u0627\u0644\u0627\u062a"},{id:3620,region_name:"Haqel - \u062d\u0642\u0644"},{id:3621,region_name:"Haqlet et Tine - \u062d\u0642\u0644\u0629 \u0627\u0644\u062a\u064a\u0646\u0629"},{id:3622,region_name:"Hara Jbeil - \u062d\u0627\u0631\u0629"},{id:3623,region_name:"Harsha - \u0647\u0631\u0634\u0627"},{id:3624,region_name:"Hay El Aarbe - \u062d\u064a \u0627\u0644\u0639\u0631\u0628\u064a"},{id:3625,region_name:"Hay El Baalbakiye - \u062d\u064a \u0627\u0644\u0628\u0639\u0644\u0628\u0643\u064a\u0629"},{id:3626,region_name:"Hbalin - \u062d\u0628\u0627\u0644\u064a\u0646"},{id:3627,region_name:"Hedayne - \u0647\u062f\u064a\u0646\u0629"},{id:3628,region_name:"Heloue - \u062d\u0644\u0648\u0629 "},{id:3629,region_name:"Hima Er Rehbane - \u062d\u0645\u0649 \u0627\u0644\u0631\u0647\u0628\u0627\u0646"},{id:3630,region_name:"Hima Mar Maroun Aannaya - \u062d\u0645\u0649 \u0645\u0627\u0631 \u0645\u0627\u0631\u0648\u0646 \u0639\u0646\u064e\u0627\u064a\u0627"},{id:3631,region_name:"Hjoula - \u062d\u062c\u0648\u0644\u0627"},{id:3632,region_name:"Hosn Aar - \u062d\u0635\u0646 \u0627\u0644\u0639\u0631"},{id:3633,region_name:"Hosna - \u062d\u0635\u0646\u0627"},{id:3634,region_name:"Hosrayel - \u062d\u0635\u0631\u0627\u064a\u0644"},{id:3635,region_name:"Hourata - \u062d\u0648\u0631\u0627\u062a\u0627"},{id:3636,region_name:"Hrazmin - \u062d\u0631\u0627\u0632\u0645\u064a\u0646"},{id:3637,region_name:"Hsarat - \u062d\u0635\u0627\u0631\u0627\u062a"},{id:3638,region_name:"Jaj - \u062c\u0627\u062c"},{id:3639,region_name:"Janne - \u062c\u0646\u0629"},{id:3640,region_name:"Jbail - \u062c\u0628\u064a\u0644"},{id:3641,region_name:"Jdayel - \u062c\u062f\u0627\u064a\u0644"},{id:3642,region_name:"Jengel - \u062c\u0648\u0646\u062c\u0644"},{id:3643,region_name:"Jlaisse - \u062c\u0644\u064a\u0633\u0647"},{id:3644,region_name:"Jouret El Qattine - \u062c\u0648\u0631\u0629 \u0627\u0644\u0642\u0637\u064a\u0646"},{id:3645,region_name:"Jrebta Jbeil - \u062c\u0631\u0628\u062a\u0627 \u062c\u0628\u064a\u0644"},{id:3646,region_name:"Kafr - \u0643\u0641\u0631"},{id:3647,region_name:"Kelesh - \u0643\u0644\u0634"},{id:3648,region_name:"Kfar Chakha - \u0643\u0641\u0631 \u0634\u062e\u064a"},{id:3649,region_name:"Kfar Chilli - \u0643\u0641\u0631 \u0634\u0644\u064a"},{id:3650,region_name:"Kfar Hitta - \u0643\u0641\u0631 \u062d\u062a\u0649"},{id:3651,region_name:"Kfar Kahli - \u0643\u0641\u0631 \u0643\u062e\u0644\u0629"},{id:3652,region_name:"Kfar Kidda - \u0643\u0641\u0631 \u0643\u062f\u0647"},{id:3653,region_name:"Kfar Mashoun - \u0643\u0641\u0631 \u0645\u0633\u062d\u0648\u0646"},{id:3654,region_name:"Kfar Qaouass - \u0643\u0641\u0631 \u0642\u0648\u0627\u0635"},{id:3655,region_name:"Kfar Sal - \u0643\u0641\u0631 \u0633\u0627\u0644\u0627"},{id:3656,region_name:"Kfar Shabbouh - \u0643\u0641\u0631 \u0634\u0628\u0648\u062d"},{id:3657,region_name:"Kfar Zbouna - \u0643\u0641\u0631\u0632\u0628\u0648\u0646\u0627"},{id:3658,region_name:"Kfarbaal   - \u0643\u0641\u0631 \u0628\u0639\u0627\u0644"},{id:3659,region_name:"Kfoun - \u0643\u0641\u0648\u0646"},{id:3660,region_name:"Khaab - \u062e\u0639\u0628"},{id:3661,region_name:"Khaabiya - \u062e\u0627\u0639\u0628\u064a\u0629"},{id:3662,region_name:"Kharbe - \u062e\u0627\u0631\u0628\u0629 \u062c\u0628\u064a\u0644"},{id:3663,region_name:"Kour El Hooua - \u0643\u0648\u0631 \u0627\u0644\u0647\u0648\u0627"},{id:3664,region_name:"Laqlouq - \u0627\u0644\u0644\u0642\u0644\u0648\u0642"},{id:3665,region_name:"Lassa - \u0644\u0627\u0633\u0627"},{id:3666,region_name:"Lehfed - \u0644\u062d\u0641\u062f"},{id:3667,region_name:"Maad - \u0645\u0639\u0627\u062f"},{id:3668,region_name:"Maaytiq - \u0645\u0639\u064a\u062a\u064a\u0642"},{id:3669,region_name:"Mahmarat Bejje - \u0645\u062d\u0645\u0631\u0629 \u0628\u062c\u0651\u0647"},{id:3670,region_name:"Maifouq - \u0645\u064a\u0641\u0648\u0642"},{id:3671,region_name:"Majdel - \u0627\u0644\u0645\u062c\u062f\u0644"},{id:3672,region_name:"Malhoun - \u0645\u0644\u062d\u0648\u0646"},{id:3673,region_name:"Mar Meqna - \u0645\u0627\u0631 \u0645\u0642\u0627\u0646\u0629"},{id:3674,region_name:"Marbaa - \u0645\u0631\u0628\u0639\u0647"},{id:3675,region_name:"Marj Mokhtara - \u0645\u0631\u062c \u0645\u062e\u062a\u0627\u0631\u0629"},{id:3676,region_name:"Mazraa Lassa - \u0645\u0632\u0631\u0639\u0629 \u0644\u0627\u0633\u0627"},{id:3677,region_name:"Mazraat ej Jmaiyel - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062c\u0645\u064a\u0644"},{id:3678,region_name:"Mazraat el Hajj Khalil - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062d\u0627\u062c \u062e\u0644\u064a\u0644"},{id:3679,region_name:"Mazraat El Maadene - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u0639\u0627\u062f\u0646"},{id:3680,region_name:"Mazraat Es Siyad - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0633\u064a\u0627\u062f"},{id:3681,region_name:"Mdamit - \u0645\u062f\u0627\u0645\u064a\u062a"},{id:3682,region_name:"Mechane - \u0645\u0634\u0627\u0646"},{id:3683,region_name:"Mechhellene - \u0645\u0634\u062d\u0644\u0627\u0646"},{id:3684,region_name:"MechMech Jbeil - \u0645\u0634\u0645\u0634 \u062c\u0628\u064a\u0644"},{id:3685,region_name:"Meftah es Sellom - \u0645\u0641\u062a\u0627\u062d \u0627\u0644\u0633\u0644\u0645"},{id:3686,region_name:"Mestita - \u0645\u0633\u062a\u064a\u062a\u0627"},{id:3687,region_name:"Mghaira - \u0645\u063a\u064a\u0631\u0647"},{id:3688,region_name:"Mnaitra - \u0645\u0646\u064a\u0637\u0631\u0629"},{id:3689,region_name:"Monsef - \u0627\u0644\u0645\u0646\u0635\u0641"},{id:3690,region_name:"Mouftah el Mir - \u0645\u0641\u062a\u0627\u062d \u0627\u0644\u0645\u064a\u0631"},{id:3691,region_name:"Moukhada - \u0645\u062e\u0627\u0636\u0629"},{id:3692,region_name:"Mzarib - \u0627\u0644\u0645\u0632\u0627\u0631\u064a\u0628"},{id:3693,region_name:"Nabaa Tourzaiya - \u0646\u0628\u0639 \u0637\u0648\u0631\u0632\u064a\u0627"},{id:3694,region_name:"Nahrh Ibrahim - \u0646\u0647\u0631 \u0627\u0628\u0631\u0627\u0647\u064a\u0645"},{id:3695,region_name:"Naqour - \u0646\u0642\u0648\u0631"},{id:3696,region_name:"Ouata El Bane - \u0648\u0637\u0649 \u0627\u0644\u0628\u0627\u0646"},{id:3697,region_name:"Ouata el bourj - \u0648\u0637\u0649 \u0627\u0644\u0628\u0631\u062c"},{id:3698,region_name:"Ouata el Khirbe - \u0648\u0637\u0649 \u0627\u0644\u062e\u0631\u0628\u0629"},{id:3699,region_name:"Qartaba - \u0642\u0631\u0637\u0628\u0627"},{id:3700,region_name:"Qartaboun - \u0642\u0631\u0637\u0628\u0648\u0646"},{id:3701,region_name:"Qass - \u0627\u0644\u0642\u0635"},{id:3702,region_name:"Qateaa - \u0627\u0644\u0642\u0627\u0637\u0639\u0629"},{id:3703,region_name:"Qattara - \u0642\u0637\u0627\u0631\u0629"},{id:3704,region_name:"Qehmez - \u0642\u0647\u0645\u0632"},{id:3705,region_name:"Qerqraiya - \u0642\u0631\u0642\u0631\u064a\u0627"},{id:3706,region_name:"Qeryaqous - \u0642\u0631\u064a\u0627\u0642\u0633"},{id:3707,region_name:"Ramiet el Hsoun - \u0631\u0627\u0645\u064a\u0629 \u0627\u0644\u062d\u0635\u0648\u0646"},{id:3708,region_name:"Ramout - \u0627\u0644\u0631\u0627\u0645\u0648\u0637"},{id:3709,region_name:"Ras Osta - \u0631\u0627\u0633 \u0627\u0633\u0637\u0627"},{id:3710,region_name:"Rihani - \u0631\u064a\u062d\u0627\u0646\u0629"},{id:3711,region_name:"Rouaiss - \u0631\u0648\u064a\u0633"},{id:3712,region_name:"Saqi Lassa - \u0633\u0642\u064a \u0644\u0627\u0633\u0627"},{id:3713,region_name:"Saqi Rechmaiya - \u0633\u0642\u064a \u0631\u0634\u0645\u064a\u0627"},{id:3714,region_name:"Saqiet ed Delb - \u0633\u0627\u0642\u064a\u0629 \u0627\u0644\u062f\u0644\u0628"},{id:3715,region_name:"Saqiet el Khait - \u0633\u0627\u0642\u064a\u0629 \u0627\u0644\u062e\u064a\u0637"},{id:3716,region_name:"Sariita - \u0633\u0631\u0639\u064a\u062a\u0627"},{id:3717,region_name:"Sbail - \u0633\u0628\u0627\u064a\u0644"},{id:3718,region_name:"Sebrine - \u0633\u0631\u0628\u064a\u0646"},{id:3719,region_name:"Serghol - \u0633\u0631\u063a\u0644"},{id:3720,region_name:"Sinnawr - \u0633\u0646\u0648\u0631"},{id:3721,region_name:"Sirine - \u0633\u064a\u0631\u0627\u0646"},{id:3722,region_name:"Slaiyeb Ghalboun - \u0635\u0644\u0627\u064a\u0628 \u063a\u0644\u0628\u0648\u0646"},{id:3723,region_name:"Souane - \u0635\u0648\u0627\u0646\u0629 "},{id:3724,region_name:"Souq el Firi - \u0633\u0648\u0642 \u0627\u0644\u0641\u0627\u0631\u0629"},{id:3725,region_name:"Taht el Qalaa - \u062a\u062d\u062a \u0627\u0644\u0642\u0644\u0639\u0629"},{id:3726,region_name:"Talbita - \u062a\u0644\u0628\u064a\u062a\u0627"},{id:3727,region_name:"Tartij - \u062a\u0631\u062a\u062c"},{id:3728,region_name:"Tedmor - \u062a\u062f\u0645\u0631"},{id:3729,region_name:"Terouil - \u062a\u0631\u0648\u064a\u0644"},{id:3730,region_name:"Tourzaiya - \u0637\u0648\u0631\u0632\u064a\u0627"},{id:3731,region_name:"Wadi el Kalb - \u0648\u0627\u062f\u064a \u0627\u0644\u0643\u0644\u0628"},{id:3732,region_name:"Yanouh - \u064a\u0627\u0646\u0648\u062d"},{id:3733,region_name:"Zaayber - \u0632\u0639\u064a\u0628\u0631"},{id:3734,region_name:"Zebdine - \u0632\u0628\u062f\u064a\u0646"},{id:3735,region_name:"Zelhmaya - \u0632\u0644\u062d\u0645\u0627\u064a\u0627"},{id:3736,region_name:"Zmar - \u0632\u0645\u0627\u0631"}]},{id:17,DistrictDescription:"Kesrwane -  \u0643\u0633\u0631\u0648\u0627\u0646",Cities:[{id:3737,region_name:"Aabri - \u0639\u0628\u0631\u064a"},{id:3738,region_name:"Aachqout - \u0639\u0634\u0642\u0648\u062a"},{id:3739,region_name:"Aafs kesrwane - \u0639\u0641\u0635 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3740,region_name:"Aajaltoun - \u0639\u062c\u0644\u062a\u0648\u0646"},{id:3741,region_name:"Aarabe Ghosta - \u0639\u0631\u0628\u0629 \u063a\u0648\u0633\u0637\u0627"},{id:3742,region_name:"Aaramoun Kesrwane - \u0639\u0631\u0645\u0648\u0646 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3743,region_name:"Aayoun es Simane - \u0639\u064a\u0648\u0646 \u0627\u0644\u0633\u064a\u0645\u0627\u0646"},{id:3744,region_name:"Aazrane - \u0639\u0632\u0631\u0627\u0646\u0629"},{id:3745,region_name:"Adonis Kesserwan - \u0623\u062f\u0648\u0646\u064a\u0633 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3746,region_name:"Aghbe - \u0625\u063a\u0628\u0629"},{id:3747,region_name:"Ain Abaal - \u0639\u064a\u0646 \u0627\u0628\u0639\u0644"},{id:3748,region_name:"Ain Ed Delbe - \u0639\u064a\u0646 \u0627\u0644\u062f\u0644\u0628\u0629"},{id:3749,region_name:"Ain Ej Jorn - \u0639\u064a\u0646 \u0627\u0644\u062c\u0631\u0646"},{id:3750,region_name:"Ain Er Rihane - \u0639\u064a\u0646 \u0627\u0644\u0631\u064a\u062d\u0627\u0646"},{id:3751,region_name:"Ain Et Tannour - \u0639\u064a\u0646 \u0627\u0644\u062a\u0646\u0648\u0631"},{id:3752,region_name:"Ain Jouaiya - \u0639\u064a\u0646 \u062c\u0648\u064a\u0627"},{id:3753,region_name:"Aintoura - \u0639\u064a\u0646\u0637\u0648\u0631\u0629"},{id:3754,region_name:"Ayn Es Safra - \u0639\u064a\u0646 \u0627\u0644\u0635\u0641\u0631\u0627"},{id:3755,region_name:"Bahhara - \u0628\u062d\u0627\u0631\u0629"},{id:3756,region_name:"Balloune - \u0628\u0644\u0648\u0646\u0629"},{id:3757,region_name:"Batha - \u0628\u0637\u062d\u0627"},{id:3758,region_name:"Bayader Fatqa - \u0628\u064a\u0627\u062f\u0631 \u0641\u062a\u0642\u0627"},{id:3759,region_name:"Beit Eid - \u0628\u064a\u062a \u0639\u064a\u062f"},{id:3760,region_name:"Beit El Kreidi - \u0628\u064a\u062a \u0643\u0631\u064a\u062f\u064a"},{id:3761,region_name:"Beit Khachbou - \u0628\u064a\u062a \u062e\u0634\u0628\u0648"},{id:3762,region_name:"Beqaatet Aachqout - \u0628\u0642\u0639\u0627\u062a\u0629 \u0639\u0634\u0642\u0648\u062a"},{id:3763,region_name:"Biqaatet Kannane - \u0628\u0642\u0639\u0627\u062a\u0629 \u0643\u0646\u0639\u0627\u0646"},{id:3764,region_name:"Bizhel - \u0628\u0632\u062d\u0644"},{id:3765,region_name:"Bkirke - \u0628\u0643\u0631\u0643\u064a"},{id:3766,region_name:"Blat Mazraat Kfar Dibiane - \u0628\u0644\u0627\u0637 \u0643\u0641\u0631 \u0630\u0628\u064a\u0627\u0646"},{id:3767,region_name:"Bouar - \u0628\u0648\u0627\u0631"},{id:3768,region_name:"Bqaatouta - \u0628\u0642\u0639\u062a\u0648\u062a\u0627"},{id:3769,region_name:"Bqaq Ed Dine - \u0628\u0642\u0627\u0642 \u0627\u0644\u062f\u064a\u0646"},{id:3770,region_name:"Broummana Kfar Dibian - \u0628\u0631\u0645\u0627\u0646\u0627 \u0643\u0641\u0631 \u0630\u0628\u064a\u0627\u0646"},{id:3771,region_name:"Bzoummar - \u0628\u0632\u0645\u0627\u0631"},{id:3772,region_name:"Chaab - \u0634\u0639\u0628"},{id:3773,region_name:"Chahtoul - \u0634\u062d\u062a\u0648\u0644"},{id:3774,region_name:"Chehhara - \u0634\u062d\u0627\u0631\u0629"},{id:3775,region_name:"Chnanaair - \u0634\u0646\u0646\u0639\u064a\u0631"},{id:3776,region_name:"Chouaya - \u0634\u0648\u064a\u0627 \u064a\u062d\u0634\u0648\u0634"},{id:3777,region_name:"Chouene - \u0634\u0648\u0627\u0646"},{id:3778,region_name:"Christ Roi - \u064a\u0633\u0648\u0639 \u0627\u0644\u0645\u0644\u0643"},{id:3779,region_name:"Daasse - \u062f\u0639\u0633\u0647"},{id:3780,region_name:"Dahr Badris - \u0636\u0647\u0631 \u0628\u062f\u0631\u064a\u0633"},{id:3781,region_name:"Dahr el Qattine - \u0636\u0647\u0631 \u0627\u0644\u0642\u0637\u064a\u0646"},{id:3782,region_name:"Daraaoun - \u062f\u0631\u0639\u0648\u0646"},{id:3783,region_name:"Darayia Kesrwane - \u062f\u0627\u0631\u064a\u0627 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3784,region_name:"Dayr Saydet el Haqle - \u062f\u064a\u0631 \u0633\u064a\u062f\u0629 \u0627\u0644\u062d\u0642\u0644\u0629"},{id:3785,region_name:"Deir Baklouche - \u062f\u064a\u0631 \u0628\u0642\u0644\u0648\u0634"},{id:3786,region_name:"Deir Hrach - \u062f\u064a\u0631 \u062d\u0631\u0627\u0634"},{id:3787,region_name:"Deir Nisbey - \u062f\u064a\u0631 \u0646\u0633\u0628\u064a\u0647"},{id:3788,region_name:"Deir Ram Bou Daqen - \u062f\u064a\u0631 \u0631\u0627\u0645 \u0628\u0648 \u062f\u0642\u0646"},{id:3789,region_name:"Deir saydet Louaize - \u062f\u064a\u0631 \u0633\u064a\u062f\u0629 \u0627\u0644\u0644\u0648\u064a\u0632\u0629"},{id:3790,region_name:"Deir Ziraaya - \u062f\u064a\u0631 \u0632\u0631\u0639\u064a\u0627"},{id:3791,region_name:"Delbta - \u062f\u0644\u0628\u062a\u0627"},{id:3792,region_name:"Deraali - \u062f\u0631\u0639\u0644\u064a\u0647"},{id:3793,region_name:"Dqarine - \u062f\u0642\u0627\u0631\u064a\u0646"},{id:3794,region_name:"Ech Chqif Bqaatouta - \u0634\u0642\u064a\u0641 \u0628\u0642\u0639\u062a\u0648\u062a\u0627"},{id:3795,region_name:"Ed Dahr - \u0627\u0644\u0636\u0647\u0631"},{id:3796,region_name:"Ed Dahr Ghbale - \u0636\u0647\u0631 \u063a\u0628\u0627\u0644\u0629"},{id:3797,region_name:"Ed Daoura Shaile - \u062f\u0648\u0631\u0629 \u0633\u0647\u064a\u0644\u0629"},{id:3798,region_name:"Edma et Dafne - \u0623\u062f\u0645\u0627 \u0648\u0627\u0644\u062f\u0641\u0646\u0647"},{id:3799,region_name:"Ej Jaayel - \u062c\u0639\u0627\u064a\u0644 \u063a\u0628\u0627\u0644\u0629"},{id:3800,region_name:"El Aaqaybe Kesrouane - \u0639\u0642\u064a\u0628\u0629"},{id:3801,region_name:"El Aazra et el Aazr - \u0639\u0630\u0631\u0647 \u0648\u0627\u0644\u0639\u0630\u0631"},{id:3802,region_name:"El Ghouabi - \u063a\u0648\u0627\u0628\u064a"},{id:3803,region_name:"El Hara Mairouba - \u062d\u0627\u0631\u0629 \u0645\u064a\u0631\u0648\u0628\u0627"},{id:3804,region_name:"El Kharayeb - \u062e\u0631\u0627\u064a\u0628"},{id:3805,region_name:"El Kharayeb Dlebta - \u0627\u0644\u062e\u0631\u0627\u064a\u0628 \u062f\u0644\u0628\u062a\u0627"},{id:3806,region_name:"El Maaden - \u0645\u0639\u0627\u062f\u0646"},{id:3807,region_name:"El Marji - \u0645\u0631\u062c"},{id:3808,region_name:"El Massiaf - \u0645\u0635\u064a\u0641"},{id:3809,region_name:"El Qacha - \u0642\u0634\u0627"},{id:3810,region_name:"El Qarqouf - \u0642\u0631\u0642\u0648\u0641"},{id:3811,region_name:"Es Salhiye Bezhel - \u0635\u0627\u0644\u062d\u064a\u0629 \u0628\u0632\u062d\u0644"},{id:3812,region_name:"Es Shoum Kfar Debiane - \u0634\u0648\u0645 \u0643\u0641\u0631 \u0630\u0628\u064a\u0627\u0646"},{id:3813,region_name:"Es Slayekh - \u0627\u0644\u0633\u0644\u0627\u064a\u062e"},{id:3814,region_name:"Es Souhoum - \u0633\u0648\u062d\u0648\u0645 \u0627\u0644\u063a\u064a\u0646\u0629"},{id:3815,region_name:"Esh Shahoute - \u0627\u0644\u0634\u0627\u062d\u0648\u0637"},{id:3816,region_name:"Et Tarouaa - \u0627\u0644\u062a\u0631\u0648\u0639"},{id:3817,region_name:"Ez Zaaytriye - \u0632\u0639\u064a\u062a\u0631\u064a\u0629"},{id:3818,region_name:"Faitroun - \u0641\u064a\u0637\u0631\u0648\u0646"},{id:3819,region_name:"Fanyoun - \u0641\u0646\u064a\u0648\u0627\u0646"},{id:3820,region_name:"Faqra - \u0641\u0642\u0631\u0627"},{id:3821,region_name:"Faraiya - \u0641\u0627\u0631\u064a\u0627"},{id:3822,region_name:"Fatqa - \u0641\u062a\u0642\u0627"},{id:3823,region_name:"Ftah Ech Chouha - \u0641\u062a\u0627\u062d \u0627\u0644\u0634\u0648\u062d\u0627"},{id:3824,region_name:"Ftahate - \u0641\u062a\u0627\u062d\u0627\u062a \u062c\u0648\u0631\u0629 \u0627\u0644\u062a\u0631\u0645\u0633"},{id:3825,region_name:"Ghadir jounieh - \u063a\u0627\u062f\u064a\u0631 \u062c\u0648\u0646\u064a\u0647"},{id:3826,region_name:"Ghadras - \u063a\u062f\u0631\u0627\u0633"},{id:3827,region_name:"Ghazir - \u063a\u0632\u064a\u0631"},{id:3828,region_name:"Ghbale - \u063a\u0628\u0627\u0644\u0629 "},{id:3829,region_name:"Ghine - \u063a\u064a\u0646\u0629"},{id:3830,region_name:"Ghoshraiya - \u063a\u064a\u0634\u0631\u0627\u064a\u0647"},{id:3831,region_name:"Ghosta - \u063a\u0648\u0633\u0637\u0627"},{id:3832,region_name:"Hakl Er Raiyess - \u062d\u0642\u0644 \u0627\u0644\u0631\u064a\u0633"},{id:3833,region_name:"Hamassiyat - \u062d\u0645\u0627\u0633\u064a\u0627\u062a"},{id:3834,region_name:"Haret El Mir Zouk Mkayel - \u062d\u0627\u0631\u0629 \u0627\u0644\u0645\u064a\u0631 \u0630\u0648\u0642 \u0645\u0643\u0627\u064a\u0644"},{id:3835,region_name:"Haret Halane - \u062d\u0627\u0631\u0629 \u062d\u0644\u0627\u0646"},{id:3836,region_name:"Haret Sakher - \u062d\u0627\u0631\u0629 \u0635\u062e\u0631"},{id:3837,region_name:"Harharaya - \u0647\u0631\u0647\u0631\u064a\u0627"},{id:3838,region_name:"Hariqa - \u062d\u0631\u064a\u0642\u0629"},{id:3839,region_name:"Hariqa Chahtoul - \u062d\u0631\u064a\u0642 \u0634\u062d\u062a\u0648\u0644"},{id:3840,region_name:"Harissa - \u062d\u0631\u064a\u0635\u0627"},{id:3841,region_name:"Hayata - \u062d\u064a\u0627\u0637\u0629"},{id:3842,region_name:"Hilane - \u062d\u0644\u0627\u0646"},{id:3843,region_name:"Hrajel - \u062d\u0631\u0627\u062c\u0644"},{id:3844,region_name:"Hsayn - \u062d\u0635\u064a\u0646"},{id:3845,region_name:"Jdaidet Ghazir - \u062c\u062f\u064a\u062f\u0629 \u063a\u0632\u064a\u0631"},{id:3846,region_name:"Jitta - \u062c\u0639\u064a\u062a\u0627"},{id:3847,region_name:"Jouar El Baouechiq - \u062c\u0648\u0627\u0631 \u0627\u0644\u0628\u0648\u0627\u0634\u0642"},{id:3848,region_name:"Jouar El Hachich chahtoul - \u062c\u0648\u0627\u0631 \u0627\u0644\u062d\u0634\u064a\u0634 \u0634\u062d\u062a\u0648\u0644"},{id:3849,region_name:"Jounieh - \u062c\u0648\u0646\u064a\u0647"},{id:3850,region_name:"Jounieh Kaslik - \u062c\u0648\u0646\u064a\u0647 \u0643\u0633\u0644\u064a\u0643"},{id:3851,region_name:"Jouret Bedrane - \u062c\u0648\u0631\u0629 \u0628\u062f\u0631\u0627\u0646"},{id:3852,region_name:"Jouret Ed Dardour - \u062c\u0648\u0631\u0629 \u0627\u0644\u062f\u0631\u062f\u0648\u0631"},{id:3853,region_name:"Jouret Et Tormoss - \u062c\u0648\u0631\u0629 \u0627\u0644\u062a\u0631\u0645\u0633"},{id:3854,region_name:"Jouret Mghad - \u062c\u0648\u0631\u0629 \u0645\u0647\u0627\u062f"},{id:3855,region_name:"Kfar Hbab - \u0643\u0641\u0631\u062d\u0628\u0627\u0628"},{id:3856,region_name:"Kfar Jrif - \u0643\u0641\u0631 \u062c\u0631\u064a\u0641"},{id:3857,region_name:"Kfardibiane - \u0643\u0641\u0631 \u062f\u0628\u064a\u0627\u0646"},{id:3858,region_name:"Kfarshihham - \u0643\u0641\u0631 \u0634\u064a\u062d\u0627\u0645"},{id:3859,region_name:"Kfaryassine - \u0643\u0641\u0631 \u064a\u0627\u0633\u064a\u0646"},{id:3860,region_name:"Kfour - \u0627\u0644\u0643\u0641\u0648\u0631"},{id:3861,region_name:"Khalal - \u062e\u0644\u0627\u0644"},{id:3862,region_name:"Khdayra - \u062e\u0636\u064a\u0631\u0647"},{id:3863,region_name:"Ksayer - \u0643\u0633\u0627\u064a\u0631"},{id:3864,region_name:"Maamelteine - \u0645\u0639\u0627\u0645\u0644\u062a\u064a\u0646"},{id:3865,region_name:"Maarab - \u0645\u0639\u0631\u0627\u0628"},{id:3866,region_name:"Maaysra - \u0627\u0644\u0645\u0639\u064a\u0635\u0631\u0629"},{id:3867,region_name:"Mairouba - \u0645\u064a\u0631\u0648\u0628\u0627"},{id:3868,region_name:"Mar Nouhra - \u0645\u0627\u0631 \u0646\u0647\u0631\u0627"},{id:3869,region_name:"Mashhat - \u0645\u0634\u062d\u0627\u062a"},{id:3870,region_name:"Mazzarat Er Ras - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0631\u0627\u0633"},{id:3871,region_name:"Mchaa El Ftouh - \u0645\u0634\u0627\u0639 \u0627\u0644\u0641\u062a\u0648\u062d"},{id:3872,region_name:"Mchaa Faraya - \u0645\u0634\u0627\u0639 \u0641\u0627\u0631\u064a\u0627"},{id:3873,region_name:"Mchaa Kfar Dibian - \u0645\u0634\u0627\u0639 \u0643\u0641\u0631 \u0630\u0628\u064a\u0627\u0646"},{id:3874,region_name:"Mchati - \u0645\u0634\u0627\u062a\u0647"},{id:3875,region_name:"Mehqane el Mazloum - \u0645\u062d\u0642\u0627\u0646 \u0627\u0644\u0645\u0638\u0644\u0648\u0645"},{id:3876,region_name:"Mghayer - \u0627\u0644\u0645\u063a\u0627\u064a\u0631"},{id:3877,region_name:"Mradiye - \u0645\u0631\u0627\u062f\u064a\u0629"},{id:3878,region_name:"Mrah El Mir - \u0645\u0631\u0627\u062d \u0627\u0644\u0645\u064a\u0631"},{id:3879,region_name:"Mreijet Kesserwan - \u0645\u0631\u064a\u062c\u0629 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3880,region_name:"Nabaa el Mghara - \u0646\u0628\u0639 \u0627\u0644\u0645\u063a\u0627\u0631\u0629"},{id:3881,region_name:"Nahr Ed Dahab - \u0646\u0647\u0631 \u0627\u0644\u062f\u0647\u0628"},{id:3882,region_name:"Nahr El Hussein - \u0646\u0647\u0631 \u0627\u0644\u062d\u0635\u064a\u0646"},{id:3883,region_name:"Nahr el Kalb - \u0646\u0647\u0631 \u0627\u0644\u0643\u0644\u0628"},{id:3884,region_name:"Nammoura - \u0627\u0644\u0646\u0645\u0648\u0631\u0647"},{id:3885,region_name:"Nmoura - \u0646\u0645\u0648\u0631\u0629"},{id:3886,region_name:"Ouata Ej Jaouz - \u0648\u0637\u0649 \u0627\u0644\u062c\u0648\u0632"},{id:3887,region_name:"Ouata el Laouz - \u0648\u0637\u0649 \u0627\u0644\u0644\u0648\u0632"},{id:3888,region_name:"Ouata Nahr El Kelb - \u0648\u0637\u0649 \u0646\u0647\u0631 \u0627\u0644\u0643\u0644\u0628"},{id:3889,region_name:"Ouata Slam - \u0648\u0637\u0649 \u0633\u0644\u0627\u0645"},{id:3890,region_name:"Qalaa Kfardibiane - \u0642\u0644\u0639\u0629 \u0643\u0641\u0631 \u0630\u0628\u064a\u0627\u0646"},{id:3891,region_name:"Qalaat Maarab - \u0642\u0644\u0639\u0629 \u0645\u0639\u0631\u0627\u0628"},{id:3892,region_name:"Qarqara - \u0642\u0631\u0642\u0631\u0627"},{id:3893,region_name:"Qarqouf - \u0627\u0644\u0642\u0631\u0642\u0648\u0641"},{id:3894,region_name:"Qarsa - \u0642\u0631\u0635\u0629"},{id:3895,region_name:"Qattine - \u0627\u0644\u0642\u0637\u064a\u0646"},{id:3896,region_name:"Qlaiaat - \u0642\u0644\u064a\u0639\u0627\u062a \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3897,region_name:"Qmayrze - \u0642\u0645\u064a\u0632\u0631\u0629"},{id:3898,region_name:"Qouwale - \u0642\u0648\u0627\u0644\u0647"},{id:3899,region_name:"Raashine - \u0631\u0639\u0634\u064a\u0646"},{id:3900,region_name:"Raifoun - \u0631\u064a\u0641\u0648\u0646"},{id:3901,region_name:"Ramiet Kfaryasin - \u0631\u0627\u0645\u064a\u0629 \u0643\u0641\u0631 \u064a\u0627\u0633\u064a\u0646"},{id:3902,region_name:"Rihane Kesrwane - \u0631\u064a\u062d\u0627\u0646 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3903,region_name:"Safra kesrwane - \u0635\u0641\u0631\u0627 \u0643\u0633\u0631\u0648\u0627\u0646"},{id:3904,region_name:"Sahel Aalma - \u0633\u0627\u062d\u0644 \u0639\u0644\u0645\u0627"},{id:3905,region_name:"Saidet Bzoummar - \u062f\u064a\u0631 \u0633\u064a\u062f\u0629 \u0628\u0632\u0645\u0627\u0631"},{id:3906,region_name:"Sarba - \u0635\u0631\u0628\u0627"},{id:3907,region_name:"Shaile - \u0633\u0647\u064a\u0644\u0629"},{id:3908,region_name:"Sirje - \u0633\u064a\u0631\u062c\u0647"},{id:3909,region_name:"Snoubar - \u0635\u0646\u0648\u0628\u0631 \u064a\u062d\u0634\u0648\u0634"},{id:3910,region_name:"Tabarja - \u0637\u0628\u0631\u062c\u0627"},{id:3911,region_name:"Talle - \u062a\u0644\u0629"},{id:3912,region_name:"Wata Tabriye - \u0648\u0637\u0649 \u0637\u0628\u0631\u064a\u0629"},{id:3913,region_name:"Yahchouch - \u064a\u062d\u0634\u0648\u0634"},{id:3914,region_name:"Zaaitra - \u0632\u0639\u064a\u062a\u0631\u0647"},{id:3915,region_name:"Zayer - \u0632\u0627\u064a\u0631"},{id:3916,region_name:"Zeitoun - \u0632\u064a\u062a\u0648\u0646"},{id:3917,region_name:"Zleikat - \u0632\u0644\u064a\u0643\u0627\u062a"},{id:3918,region_name:"Zouk Mosbeh - \u0630\u0648\u0642 \u0645\u0635\u0628\u062d"},{id:3919,region_name:"Zouq Mkayel - \u0630\u0648\u0642 \u0645\u0643\u0627\u064a\u0644"}]}]},{id:7,GovernorateDescription:"North - \u0627\u0644\u0634\u0645\u0627\u0644",Districts:[{id:18,DistrictDescription:"Bcharre - \u0628\u0634\u0631\u064a",Cities:[{id:3920,region_name:"Aabdine Bcharre - \u0639\u0628\u062f\u064a\u0646 \u0628\u0634\u0631\u064a"},{id:3921,region_name:"Ariz - \u0623\u0631\u0632"},{id:3922,region_name:"Bane - \u0628\u0627\u0646"},{id:3923,region_name:"Barhalioun - \u0628\u0631\u062d\u0644\u064a\u0648\u0646"},{id:3924,region_name:"Bazaoun - \u0628\u0632\u0639\u0648\u0646"},{id:3925,region_name:"Bcharre - \u0628\u0634\u0631\u064a"},{id:3926,region_name:"Beit Menzer - \u0628\u064a\u062a \u0645\u0646\u0630\u0631"},{id:3927,region_name:"Billa - \u0628\u0644\u0627"},{id:3928,region_name:"Blaouza - \u0628\u0644\u0648\u0632\u0627"},{id:3929,region_name:"Bqaa Kafra - \u0628\u0642\u0627\u0639 \u0643\u0641\u0631\u0627"},{id:3930,region_name:"Bqerqacha - \u0628\u0642\u0631\u0642\u0627\u0634\u0627"},{id:3931,region_name:"Braissat - \u0628\u0631\u064a\u0633\u0627\u062a"},{id:3932,region_name:"Chira - \u0634\u064a\u0631\u0627"},{id:3933,region_name:"Dimane - \u062f\u064a\u0645\u0627\u0646"},{id:3934,region_name:"Hadchit - \u062d\u062f\u0634\u064a\u062a"},{id:3935,region_name:"Hadet Ej jebbe - \u062d\u062f\u062b \u0627\u0644\u062c\u0628\u0647"},{id:3936,region_name:"Hasroun - \u062d\u0635\u0631\u0648\u0646"},{id:3937,region_name:"Kfar Saroun dimane - \u0643\u0641\u0631 \u0635\u0627\u0631\u0648\u0646 \u0627\u0644\u062f\u064a\u0645\u0627\u0646"},{id:3938,region_name:"Mazraat Assaf - \u0645\u0632\u0631\u0639\u0629 \u0639\u0633\u0627\u0641"},{id:3939,region_name:"Mazraat Beni Saab - \u0645\u0632\u0631\u0639\u0629 \u0628\u0646\u064a \u0635\u0639\u0628"},{id:3940,region_name:"Mchaa ej Joubbeh - \u0645\u0634\u0627\u0639 \u0627\u0644\u062c\u0628\u0647"},{id:3941,region_name:"Moghr El Ahoual - \u0645\u063a\u0631 \u0627\u0644\u0627\u062d\u0648\u0644"},{id:3942,region_name:"Qnaiouer - \u0642\u0646\u064a\u0648\u0631"},{id:3943,region_name:"Qnat - \u0642\u0646\u0627\u0629"},{id:3944,region_name:"Tourza - \u0637\u0648\u0631\u0632\u0627"},{id:3945,region_name:"Wadi Qannoubine - \u0648\u0627\u062f\u064a \u0642\u0646\u0648\u0628\u064a\u0646"}]},{id:19,DistrictDescription:"El Batroun - \u0627\u0644\u0628\u062a\u0631\u0648\u0646",Cities:[{id:3946,region_name:"Aabdelle - \u0639\u0628\u062f\u0644\u0644\u064a"},{id:3947,region_name:"Aabrine - \u0639\u0628\u0631\u064a\u0646"},{id:3948,region_name:"Aalali - \u0639\u0644\u0627\u0644\u064a"},{id:3949,region_name:"Aaoura - \u0639\u0648\u0631\u0627 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:3950,region_name:"Aartez - \u0639\u0631\u0637\u0632"},{id:3951,region_name:"Ain el Batie - \u0639\u064a\u0646 \u0627\u0644\u0628\u0637\u064a\u0647"},{id:3952,region_name:"Ain el Blat - \u0639\u064a\u0646 \u0627\u0644\u0628\u0644\u0627\u0637"},{id:3953,region_name:"Ain er Raha - \u0639\u064a\u0646 \u0627\u0644\u0631\u0627\u062d\u0627"},{id:3954,region_name:"Assia - \u0627\u0633\u064a\u0627"},{id:3955,region_name:"Balaa - \u0628\u0644\u0639\u0629"},{id:3956,region_name:"Barzakine - \u0628\u0631\u0632\u0642\u064a\u0646"},{id:3957,region_name:"Basbina - \u0628\u0633\u0628\u064a\u0646\u0627"},{id:3958,region_name:"Batroun - \u0628\u062a\u0631\u0648\u0646"},{id:3959,region_name:"Bcheale - \u0628\u0634\u0639\u0644\u0629"},{id:3960,region_name:"Bechtoudar-Aoura - \u0628\u0634\u062a\u0648\u062f\u0627\u0631"},{id:3961,region_name:"Beit Chlala - \u0628\u064a\u062a \u0634\u0644\u0627\u0644\u0627"},{id:3962,region_name:"Beit Kassab - \u0628\u064a\u062a \u0643\u0633\u0651\u0627\u0628"},{id:3963,region_name:"Bijdarfel - \u0628\u062c\u062f\u0631\u0641\u0644"},{id:3964,region_name:"Borj - \u0627\u0644\u0628\u0631\u062c \u0643\u0641\u0631 \u0639\u0628\u064a\u062f\u0627"},{id:3965,region_name:"Boustane El Aassi - \u0628\u0633\u0627\u062a\u064a\u0646 \u0627\u0644\u0639\u0635\u064a"},{id:3966,region_name:"Bqaiaa et Dahr Abi Yaghi - \u0628\u0642\u064a\u0639\u0629 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:3967,region_name:"Bqosmaiya - \u0628\u0642\u0633\u0645\u064a\u0627"},{id:3968,region_name:"Chabtine - \u0634\u0628\u0637\u064a\u0646 "},{id:3969,region_name:"Chatine - \u0634\u0627\u062a\u064a\u0646"},{id:3970,region_name:"Chawi - \u0634\u0627\u0648\u064a"},{id:3971,region_name:"Chekka - \u0634\u0643\u064e\u0627"},{id:3972,region_name:"Chnata - \u0634\u0646\u0627\u062a\u0627"},{id:3973,region_name:"Daael - \u062f\u0627\u0639\u0644"},{id:3974,region_name:"Dahr Abi Yaghi - \u0636\u0647\u0631 \u0627\u0628\u064a \u064a\u0627\u063a\u064a"},{id:3975,region_name:"Dahr el Ghbare - \u0636\u0647\u0631 \u0627\u0644\u063a\u0628\u0627\u0631"},{id:3976,region_name:"Dahr El Qotlob - \u0636\u0647\u0631 \u0627\u0644\u0642\u0637\u0644\u0628"},{id:3977,region_name:"Dahr Mar Risha - \u0636\u0647\u0631 \u0645\u0627\u0631 \u0631\u064a\u0634\u0627"},{id:3978,region_name:"Dawrat - \u062f\u0648\u0631\u0629 \u0643\u0641\u0631 \u0639\u0628\u064a\u062f\u0627"},{id:3979,region_name:"Dayr Shouwah - \u062f\u064a\u0631 \u0634\u0648\u0627\u062d"},{id:3980,region_name:"Deir Billa - \u062f\u064a\u0631\u0628\u0644\u0627"},{id:3981,region_name:"Deir Kfifane - \u062f\u064a\u0631 \u0643\u0641\u064a\u0641\u0627\u0646"},{id:3982,region_name:"Deir Mar Youhanna Douma - \u062f\u064a\u0631 \u0645\u0627\u0631 \u064a\u0648\u062d\u0646\u0627 \u062f\u0648\u0645\u0627"},{id:3983,region_name:"Deir Mar Youssef Jrabta - \u062f\u064a\u0631 \u0645\u0627\u0631 \u064a\u0648\u0633\u0641 \u062c\u0631\u0628\u062a\u0627 "},{id:3984,region_name:"Derya - \u062f\u0631\u064a\u0627 "},{id:3985,region_name:"Douma - \u062f\u0648\u0645\u0627"},{id:3986,region_name:"Douq - \u062f\u0648\u0642"},{id:3987,region_name:"Edde el Batroun - \u0625\u062f\u0647 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:3988,region_name:"El Aazeqa - \u0639\u0632\u064a\u0642\u0647 "},{id:3989,region_name:"El Hamra JRANE - \u062d\u0645\u0631\u0627 \u062c\u0631\u0627\u0646"},{id:3990,region_name:"El Harf - \u062d\u0631\u0641"},{id:3991,region_name:"El Heri - \u0647\u0631\u064a"},{id:3992,region_name:"El Khraize - \u062e\u0631\u064a\u0632\u0647"},{id:3993,region_name:"El Midane Kfifane - \u0645\u064a\u062f\u0627\u0646 \u0643\u0641\u064a\u0641\u0627\u0646"},{id:3994,region_name:"El Qabaah - \u0642\u0628\u0639 \u0643\u0641\u064a\u0641\u0627\u0646"},{id:3995,region_name:"En Nahriye - \u0646\u0647\u0631\u064a\u0647"},{id:3996,region_name:"Fadaous - \u0641\u062f\u0639\u0648\u0633"},{id:3997,region_name:"Fehta - \u0641\u062d\u062a\u0627"},{id:3998,region_name:"Ftahat - \u0641\u062a\u0627\u062d\u0627\u062a"},{id:3999,region_name:"Ghouma - \u063a\u0648\u0645\u0627"},{id:4e3,region_name:"Hadtoun - \u062d\u062f\u062a\u0648\u0646"},{id:4001,region_name:"Hai el Birke - \u062d\u064a \u0627\u0644\u0628\u0631\u0643\u0629"},{id:4002,region_name:"Halta - \u062d\u0644\u062a\u0627 "},{id:4003,region_name:"Hamat - \u062d\u0627\u0645\u0627\u062a"},{id:4004,region_name:"Hannouch - \u062d\u0646\u064c\u0648\u0634"},{id:4005,region_name:"Harbouna - \u062d\u0631\u0628\u0648\u0646\u0627"},{id:4006,region_name:"Hardine - \u062d\u0631\u062f\u064a\u0646"},{id:4007,region_name:"Harissa el batroun - \u062d\u0631\u064a\u0635\u0627 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:4008,region_name:"Hazrita - \u062d\u0632\u0631\u064a\u062a\u0627"},{id:4009,region_name:"Hourata el batroun - \u062d\u0648\u0631\u0627\u062a\u0627 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:4010,region_name:"Hrayek - \u062d\u0631\u0627\u064a\u0642"},{id:4011,region_name:"Ijdabra - \u0627\u062c\u062f\u0628\u0631\u0627"},{id:4012,region_name:"Jibla - \u062c\u0628\u0644\u0627"},{id:4013,region_name:"Joundi - \u062c\u0646\u062f\u064a"},{id:4014,region_name:"Jrane - \u062c\u0631\u0627\u0646 "},{id:4015,region_name:"Jrebta - \u062c\u0631\u0628\u062a\u0627"},{id:4016,region_name:"Kandoula - \u0642\u0646\u062f\u0648\u0644\u0627"},{id:4017,region_name:"Kfar Aabida - \u0643\u0641\u0631 \u0639\u0628\u064a\u062f\u0627"},{id:4018,region_name:"Kfar Chlaimane - \u0643\u0641\u0631 \u0634\u0644\u064a\u0645\u0627\u0646"},{id:4019,region_name:"Kfar Hatna - \u0643\u0641\u0631\u062d\u062a\u0646\u0627"},{id:4020,region_name:"Kfar Hay - \u0643\u0641\u0631\u062d\u064a"},{id:4021,region_name:"Kfar Helda - \u0643\u0641\u0631 \u062d\u0644\u062f\u0627"},{id:4022,region_name:"Kfarhollos - \u0643\u0641\u0631 \u062e\u0644\u0635"},{id:4023,region_name:"Kfifane - \u0643\u0641\u064a\u0641\u0627\u0646"},{id:4024,region_name:"Kfour El Aarbi - \u0643\u0641\u0648\u0631 \u0627\u0644\u0639\u0631\u0628\u064a"},{id:4025,region_name:"Koubba - \u0643\u0648\u0628\u0627"},{id:4026,region_name:"Kour - \u0643\u0648\u0631"},{id:4027,region_name:"Madfoun - \u0645\u062f\u0641\u0648\u0646"},{id:4028,region_name:"Mahmerch - \u0645\u062d\u0645\u0631\u0634"},{id:4029,region_name:"Mar Mama - \u0645\u0627\u0631 \u0645\u0627\u0645\u0627"},{id:4030,region_name:"Mar Youhanna Maroun - \u0645\u0627\u0631 \u064a\u0648\u062d\u0646\u0627 \u0645\u0627\u0631\u0648\u0646"},{id:4031,region_name:"Mar Youssef - \u0645\u0627\u0631 \u064a\u0648\u0633\u0641"},{id:4032,region_name:"Masrah - \u0645\u0633\u0631\u062d"},{id:4033,region_name:"Mazraat Biyade - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u0627\u0636"},{id:4034,region_name:"Meghrak - \u0645\u063a\u0631\u0627\u0642"},{id:4035,region_name:"Mrah Chdid - \u0645\u0631\u0627\u062d \u0634\u062f\u064a\u062f"},{id:4036,region_name:"Mrah El Haj - \u0645\u0631\u0627\u062d \u0627\u0644\u062d\u0627\u062c"},{id:4037,region_name:"Mrah Ez Zaiat - \u0645\u0631\u0627\u062d \u0627\u0644\u0632\u064a\u0627\u062a"},{id:4038,region_name:"Myle - \u0645\u064a\u0644"},{id:4039,region_name:"Nabaa ej Jdid - \u0646\u0628\u0639 \u0627\u0644\u062c\u062f\u064a\u062f"},{id:4040,region_name:"Nahle batroun - \u0646\u062d\u0644\u0627  \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:4041,region_name:"Najmet es Sobh - \u0646\u062c\u0645\u0629 \u0627\u0644\u0635\u0628\u062d"},{id:4042,region_name:"Niha El Batroun - \u0646\u064a\u062d\u0627 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:4043,region_name:"Ouadi ej Jord - \u0648\u0627\u062f\u064a \u0627\u0644\u062c\u0631\u062f"},{id:4044,region_name:"Ouadi Tanourine Et Tahta - \u0648\u0627\u062f\u064a \u062a\u0646\u0648\u0631\u064a\u0646 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:4045,region_name:"Ouata Haub - \u0648\u0637\u0649 \u062d\u0648\u0628"},{id:4046,region_name:"Qarnaoun - \u0642\u0631\u0646\u0639\u0648\u0646"},{id:4047,region_name:"Qornet el Marj - \u0642\u0631\u0646\u0629 \u0627\u0644\u0645\u0631\u062c"},{id:4048,region_name:"Quajh El - Hajar - \u0648\u062c\u0647 \u0627\u0644\u062d\u062c\u0631"},{id:4049,region_name:"Racha - \u0631\u0627\u0634\u0627"},{id:4050,region_name:"Rachana - \u0631\u0627\u0634\u0627\u0646\u0627"},{id:4051,region_name:"Rachkida - \u0631\u0627\u0634\u0643\u064a\u062f\u0627"},{id:4052,region_name:"Rachkidde - \u0631\u0627\u0634\u0643\u0650\u062f\u0651\u0647"},{id:4053,region_name:"Ram el batroun - \u0627\u0644\u0631\u0627\u0645 \u0627\u0644\u0628\u062a\u0631\u0648\u0646"},{id:4054,region_name:"Ramate - \u0631\u0645\u0627\u062a"},{id:4055,region_name:"Ras Bnaiya - \u0631\u0627\u0633 \u0628\u0646\u064a\u0647"},{id:4056,region_name:"Ras Ed Daouali - \u0631\u0627\u0633 \u0627\u0644\u062f\u0648\u0627\u0644\u064a"},{id:4057,region_name:"Ras Nahhach - \u0631\u0627\u0633 \u0646\u062d\u0627\u0634"},{id:4058,region_name:"Selaata - \u0633\u0644\u0639\u0627\u062a\u0627"},{id:4059,region_name:"Sghar - \u0635\u063a\u0627\u0631"},{id:4060,region_name:"Smar Jbail - \u0633\u0645\u0627\u0631 \u062c\u0628\u064a\u0644"},{id:4061,region_name:"Sourat - \u0635\u0648\u0631\u0627\u062a"},{id:4062,region_name:"Ssel'aal - \u0633\u0644\u0639 "},{id:4063,region_name:"Tannourine el Faouqa - \u062a\u0646\u0648\u0631\u064a\u0646 \u0627\u0644\u0641\u0648\u0642\u0627"},{id:4064,region_name:"Tanourine Et Tahta - \u062a\u0646\u0648\u0631\u064a\u0646 \u0627\u0644\u062a\u062d\u062a\u0627"},{id:4065,region_name:"Thoum - \u062a\u062d\u0648\u0645"},{id:4066,region_name:"Toula - \u062a\u0648\u0644\u0627"},{id:4067,region_name:"Yarita - \u064a\u0627\u0631\u064a\u062a\u0627"},{id:4068,region_name:"Zane - \u0632\u0627\u0646"}]},{id:20,DistrictDescription:"El Koura - \u0627\u0644\u0643\u0648\u0631\u0629",Cities:[{id:4069,region_name:" DEIR EL BALAMAND  - \u062f\u064a\u0631 \u0627\u0644\u0628\u0644\u0645\u0646\u062f"},{id:4070,region_name:" KELBATA  - \u0643\u0644\u0628\u0627\u062a\u0627"},{id:4071,region_name:" MJEYDIL KFAR HAZIR - \u0645\u062c\u064a\u062f\u0644 \u0643\u0641\u0631 \u062d\u0632\u064a\u0631"},{id:4072,region_name:"Aaba - \u0639\u0628\u0627 \u0627\u0644\u0643\u0648\u0631\u0629"},{id:4073,region_name:"Aafsdiq - \u0639\u0641\u0635\u062f\u064a\u0642"},{id:4074,region_name:"Ain Aakrine - \u0639\u064a\u0646 \u0639\u0643\u0631\u064a\u0646"},{id:4075,region_name:"Al-Hraiche - \u062d\u0631\u064a\u0634\u0647"},{id:4076,region_name:"Amioun - \u0627\u0645\u064a\u0648\u0646"},{id:4077,region_name:"Bahbouch - \u0628\u062d\u0628\u0648\u0634 "},{id:4078,region_name:"Barghoun - \u0628\u0631\u063a\u0648\u0646"},{id:4079,region_name:"Barsa - \u0628\u0631\u0635\u0627"},{id:4080,region_name:"Batroumine - \u0628\u062a\u0631\u0648\u0645\u064a\u0646"},{id:4081,region_name:"Bdeihoun - \u0628\u062f\u0628\u0647\u0648\u0646"},{id:4082,region_name:"Bdibba - \u0628\u062f\u0628\u0627"},{id:4083,region_name:"Bechmizzine - \u0628\u0634\u0645\u0632\u064a\u0646"},{id:4084,region_name:"Bednayel el koura - \u0628\u062f\u0646\u0627\u064a\u0644 \u0627\u0644\u0643\u0648\u0631\u0629"},{id:4085,region_name:"Bkeftine - \u0628\u0643\u0641\u062a\u064a\u0646"},{id:4086,region_name:"Bnehrane - \u0628\u0646\u0647\u0631\u0627\u0646"},{id:4087,region_name:"Bsarma - \u0628\u0635\u0631\u0645\u0627"},{id:4088,region_name:"Btaaboura - \u0628\u062a\u0639\u0628\u0648\u0631\u0629"},{id:4089,region_name:"Btouratij - \u0628\u062a\u0648\u0631\u0627\u062a\u064a\u062c"},{id:4090,region_name:"Btourram - \u0628\u0637\u0631\u0627\u0645"},{id:4091,region_name:"Bziza - \u0628\u0632\u064a\u0632\u0627"},{id:4092,region_name:"Dahr AlAin - \u0636\u0647\u0631 \u0627\u0644\u0639\u064a\u0646"},{id:4093,region_name:"Dar Baachtar - \u062f\u0627\u0631 \u0628\u0639\u0634\u062a\u0627\u0631"},{id:4094,region_name:"Dar Chmizzine - \u062f\u0627\u0631 \u0634\u0645\u0632\u064a\u0646"},{id:4095,region_name:"Dedde - \u062f\u062f\u0647"},{id:4096,region_name:"El Aaqbe - \u0639\u0642\u0628\u0629 "},{id:4097,region_name:"El Bahsas - \u0628\u062d\u0635\u0627\u0635"},{id:4098,region_name:"El Bqaiaa - \u0627\u0644\u0628\u0642\u064a\u0639\u0629"},{id:4099,region_name:"En Nakhle - \u0646\u062e\u0644\u0629"},{id:4100,region_name:"Enfe - \u0623\u0646\u0641\u0647"},{id:4101,region_name:"Fiaa - \u0641\u064a\u0639"},{id:4102,region_name:"Haret El KHASSEH  - \u062d\u0627\u0631\u0629 \u0627\u0644\u062e\u0633\u0629"},{id:4103,region_name:"Ijdabrine - \u0627\u062c\u062f\u0639\u0628\u0631\u064a\u0646"},{id:4104,region_name:"Jdeideh Berkacha - \u062c\u062f\u064a\u062f\u0629 \u0628\u0631\u0642\u0627\u0634\u0627"},{id:4105,region_name:"Kaftoun - \u0643\u0641\u062a\u0648\u0646"},{id:4106,region_name:"Kefraiya - \u0643\u0641\u0631\u064a\u0627 \u0627\u0644\u0643\u0648\u0631\u0629"},{id:4107,region_name:"Kfar Aaqqa - \u0643\u0641\u0631 \u0639\u0642\u0627"},{id:4108,region_name:"Kfar Hata - \u0643\u0641\u0631\u062d\u0627\u062a\u0627"},{id:4109,region_name:"Kfar Hazir - \u0643\u0641\u0631\u062d\u0632\u064a\u0631"},{id:4110,region_name:"Kfar Qahel - \u0643\u0641\u0631\u0642\u0627\u0647\u0644"},{id:4111,region_name:"Kfar Saroun - \u0643\u0641\u0631\u0635\u0627\u0631\u0648\u0646"},{id:4112,region_name:"Kousba - \u0643\u0648\u0633\u0628\u0627"},{id:4113,region_name:"Majdel el Koura - \u0645\u062c\u062f\u0644 \u0627\u0644\u0643\u0648\u0631\u0629"},{id:4114,region_name:"Metrit - \u0645\u062a\u0631\u064a\u062a"},{id:4115,region_name:"Oueta Fares - \u0648\u0637\u0649 \u0641\u0627\u0631\u0633"},{id:4116,region_name:"Qalhat - \u0642\u0644\u062d\u0627\u062a"},{id:4117,region_name:"Ras Maska - \u0631\u0627\u0633 \u0645\u0633\u0642\u0627"},{id:4118,region_name:"Ras Masqa Ech Chmaliye - \u0631\u0627\u0633 \u0645\u0633\u0642\u0627 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629"},{id:4119,region_name:"Ras Masqa Ej Jnoubiye - \u0631\u0627\u0633 \u0645\u0633\u0642\u0627 \u0627\u0644\u062c\u0646\u0648\u0628\u064a\u0629"},{id:4120,region_name:"Rechdibbine - \u0631\u0634\u062f\u0628\u064a\u0646"},{id:4121,region_name:"Zakroun - \u0632\u0643\u0631\u0648\u0646"},{id:4122,region_name:"Zakzouk - \u0632\u0643\u0632\u0648\u0643"},{id:4123,region_name:"Zgharta el Mtaouleh - \u0632\u063a\u0631\u062a\u0627 \u0627\u0644\u0645\u062a\u0627\u0648\u0644\u0629"}]},{id:21,DistrictDescription:"El Minieh-Dennie - \u0627\u0644\u0645\u0646\u064a\u0629 \u0627\u0644\u0636\u0646\u064a\u0629",Cities:[{id:4124,region_name:" MAZRAAT KETRANE  - \u0645\u0632\u0631\u0639\u0629 \u0643\u062a\u0631\u0627\u0646"},{id:4125,region_name:"Aadoui - \u0639\u062f\u0648\u0629"},{id:4126,region_name:"Aassaimout - \u0639\u0635\u064a\u0645\u0648\u062a"},{id:4127,region_name:"Aassoun - \u0639\u0627\u0635\u0648\u0646"},{id:4128,region_name:"Abou Hamad - \u0627\u0628\u0648 \u062d\u0645\u062f"},{id:4129,region_name:"Afqa El Minieh - \u0627\u0641\u0642\u0627 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4130,region_name:"Ain es Safsaf - \u0639\u064a\u0646 \u0627\u0644\u0635\u0641\u0635\u0627\u0641"},{id:4131,region_name:"Ain Et Tine - \u0639\u064a\u0646 \u0627\u0644\u062a\u064a\u0646\u0647 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4132,region_name:"Amar - \u0639\u064a\u0645\u0631 "},{id:4133,region_name:"Azqey - \u0639\u0632\u0642\u064a "},{id:4134,region_name:"Baazqoun - \u0628\u0639\u0632\u0642\u0648\u0646"},{id:4135,region_name:"Bahsa - \u0627\u0644\u0628\u062d\u0635\u0629"},{id:4136,region_name:"Bakhaoun - \u0628\u062e\u0639\u0648\u0646"},{id:4137,region_name:"Bchennata - \u0628\u0634\u0646\u0627\u062a\u0627"},{id:4138,region_name:"Bechhara - \u0628\u0634\u062d\u0627\u0631\u0629"},{id:4139,region_name:"Bechtayel - \u0628\u0634\u062a\u0627\u064a\u0644"},{id:4140,region_name:"Behouaita - \u0628\u062d\u0648\u064a\u062a\u0627"},{id:4141,region_name:"Beit Bakkour - \u0628\u064a\u062a \u0628\u0643\u0648\u0631"},{id:4142,region_name:"Beit Daoud Izal - \u0628\u064a\u062a \u062f\u0627\u0648\u0648\u062f \u0639\u0632\u0627\u0644"},{id:4143,region_name:"Beit El Faqs - \u0628\u064a\u062a \u0627\u0644\u0641\u0642\u0633"},{id:4144,region_name:"Beit Haouik - \u0628\u064a\u062a \u062d\u0627\u0648\u064a\u0643"},{id:4145,region_name:"Beit Hasna - \u0628\u064a\u062a \u062d\u0633\u0646\u0629"},{id:4146,region_name:"Beit jida - \u0628\u064a\u062a \u062c\u062f\u0627"},{id:4147,region_name:"Beit Kanj - \u0628\u064a\u062a \u0643\u0646\u062c"},{id:4148,region_name:"Beit Moumne - \u0628\u064a\u062a \u0645\u0648\u0645\u0646\u0629"},{id:4149,region_name:"Beit Radouane - \u0628\u064a\u062a \u0631\u0636\u0648\u0627\u0646"},{id:4150,region_name:"Beit Zoud - \u0628\u064a\u062a \u0632\u0648\u062f"},{id:4151,region_name:"Bhannine El Minieh - \u0628\u062d\u0646\u064a\u0646 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4152,region_name:"Borj El Yahoudiye - \u0628\u0631\u062c \u0627\u0644\u064a\u0647\u0648\u062f\u064a\u0629"},{id:4153,region_name:"Bqaa Safrin - \u0628\u0642\u0627\u0639 \u0635\u0641\u0631\u064a\u0646"},{id:4154,region_name:"Bqarsouna - \u0628\u0642\u0631\u0635\u0648\u0646\u0647"},{id:4155,region_name:"Btahline - \u0628\u062a\u062d\u0644\u064a\u0646"},{id:4156,region_name:"Btellaiye - \u0628\u062a\u0644\u0627\u064a\u0647"},{id:4157,region_name:"Btermaz - \u0628\u0637\u0631\u0645\u0627\u0632"},{id:4158,region_name:"Chmis - \u0627\u0644\u0634\u0645\u064a\u0633"},{id:4159,region_name:"Dairaiya - \u062f\u0627\u0631\u064a\u0627 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4160,region_name:"Debaal El Minieh - \u062f\u0628\u0639\u0644 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4161,region_name:"Deir Amar - \u062f\u064a\u0631 \u0639\u0645\u0627\u0631"},{id:4162,region_name:"Deir Nbouh - \u062f\u064a\u0631 \u0646\u0628\u0648\u062d"},{id:4163,region_name:"Ech Chalout - \u0634\u0627\u0644\u0648\u0637"},{id:4164,region_name:"El Beddaoui - \u0628\u062f\u0627\u0648\u064a"},{id:4165,region_name:"El Hazmiye - \u062d\u0627\u0632\u0645\u064a\u0629 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4166,region_name:"El Kharnoub - \u062e\u0631\u0646\u0648\u0628 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4167,region_name:"El Medine ej jdide - \u0645\u062f\u064a\u0646\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:4168,region_name:"El Minie - \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4169,region_name:"En Nabi Kzaiber - \u0627\u0644\u0646\u0628\u064a \u0643\u0632\u064a\u0628\u0631"},{id:4170,region_name:"En Nabi Youchaa - \u0627\u0644\u0646\u0628\u064a \u064a\u0648\u0634\u0639"},{id:4171,region_name:"Er Rihaniye El Minieh - \u0631\u064a\u062d\u0627\u0646\u064a\u0647  \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4172,region_name:"Es Snoubar - \u0635\u0646\u0648\u0628\u0631"},{id:4173,region_name:"Haoura - \u062d\u0648\u0627\u0631\u0629 "},{id:4174,region_name:"Haql El Aazime - \u062d\u0642\u0644 \u0627\u0644\u0639\u0632\u064a\u0645\u0629"},{id:4175,region_name:"Haqlit - \u062d\u0642\u0644\u0629"},{id:4176,region_name:"Harf es siyad - \u062d\u0631\u0641 \u0627\u0644\u0633\u064a\u0627\u062f"},{id:4177,region_name:"Izal - \u0625\u064a\u0632\u0627\u0644"},{id:4178,region_name:"Jairoun - \u062c\u064a\u0631\u0648\u0646"},{id:4179,region_name:"Jarjour - \u062c\u0631\u062c\u0648\u0631"},{id:4180,region_name:"Kahf El - Malloul - \u0643\u0641\u064e \u0627\u0644\u0645\u0644\u0648\u0644"},{id:4181,region_name:"Karm El - Mohr - \u0643\u0631\u0645 \u0627\u0644\u0645\u0647\u0631"},{id:4182,region_name:"Karm El Akhras - \u0643\u0631\u0645 \u0627\u0644\u0627\u062e\u0631\u0633"},{id:4183,region_name:"Kfar Bebnine - \u0643\u0641\u0631 \u0628\u0628\u0646\u064a\u0646"},{id:4184,region_name:"Kfar Chillane - \u0643\u0641\u0631 \u0634\u0644\u0627\u0646"},{id:4185,region_name:"Kfar Habou - \u0643\u0641\u0631 \u062d\u0628\u0648"},{id:4186,region_name:"Kharnoub - \u062e\u0631\u0646\u0648\u0628"},{id:4187,region_name:"Maassarati - \u0645\u0639\u0635\u0631\u0627\u062a\u064a"},{id:4188,region_name:"Markabta - \u0645\u0631\u0643\u0628\u062a\u0627"},{id:4189,region_name:"Mazraat Aartoussi - \u0645\u0632\u0631\u0639\u0629 \u0639\u0631\u0637\u0648\u0633\u064a"},{id:4190,region_name:"MAZRAAT EL KREYM  - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0643\u0631\u064a\u0645"},{id:4191,region_name:"Mgharet ech Cheikh - \u0645\u063a\u0627\u0631\u0629 \u0627\u0644\u0634\u064a\u062e"},{id:4192,region_name:"Moulid - \u0645\u0648\u0644\u064a\u062f"},{id:4193,region_name:"Mrah Es Sfire - \u0645\u0631\u0627\u062d \u0627\u0644\u0633\u0641\u064a\u0631\u0629"},{id:4194,region_name:"Mrah Es Sreij - \u0645\u0631\u0627\u062d \u0627\u0644\u0633\u0631\u064a\u062c"},{id:4195,region_name:"Mrebbine - \u0645\u0631\u0628\u064a\u0646"},{id:4196,region_name:"Nemrine - \u0646\u0645\u0631\u064a\u0646"},{id:4197,region_name:"Ouadi En Nahle - \u0648\u0627\u062f\u064a \u0627\u0644\u0646\u062d\u0644\u0629"},{id:4198,region_name:"Ouatiye - \u0648\u0627\u0637\u064a\u0647"},{id:4199,region_name:"Qarhaiya - \u0642\u0631\u062d\u064a\u0627"},{id:4200,region_name:"Qarn - \u0627\u0644\u0642\u0631\u0646"},{id:4201,region_name:"Qarsita - \u0642\u0631\u0635\u064a\u062a\u0627"},{id:4202,region_name:"Qattine El Minieh - \u0627\u0644\u0642\u0637\u064a\u0646 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4203,region_name:"Qemmamine - \u0642\u0645\u0627\u0645\u064a\u0646"},{id:4204,region_name:"Qraine - \u0642\u0631\u064a\u0646"},{id:4205,region_name:"Raouda - \u0631\u0648\u0636\u0647 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4206,region_name:"Sertouka - \u0633\u0631\u062a\u0648\u0643\u0627"},{id:4207,region_name:"Sfire - \u0633\u0641\u064a\u0631\u0629"},{id:4208,region_name:"Sir Ed Danniye - \u0633\u064a\u0631 \u0627\u0644\u0636\u0646\u064a\u0629"},{id:4209,region_name:"Souaqi - \u0627\u0644\u0633\u0648\u0627\u0642\u064a"},{id:4210,region_name:"Tarane - \u0637\u0627\u0631\u0627\u0646"},{id:4211,region_name:"Terbol El Minieh - \u062a\u0631\u0628\u0644 \u0627\u0644\u0645\u0646\u064a\u0647"},{id:4212,region_name:"Wadi en Njass - \u0648\u0627\u062f\u064a \u0627\u0644\u0646\u062c\u0627\u0635"},{id:4213,region_name:"Zghartighrine - \u0632\u063a\u0631\u062a\u063a\u0631\u064a\u0646"},{id:4214,region_name:"Zouq Bhannine - \u0630\u0648\u0642 \u0628\u062d\u0646\u064a\u0646"}]},{id:22,DistrictDescription:"Tripoli - \u0637\u0631\u0627\u0628\u0644\u0633",Cities:[{id:4215,region_name:"Abou Samra - \u0627\u0628\u0648 \u0633\u0645\u0631\u0627"},{id:4216,region_name:"Bab Al Ramel - \u0628\u0627\u0628 \u0627\u0644\u0631\u0645\u0644 "},{id:4217,region_name:"Bahsas - \u0627\u0644\u0628\u062d\u0635\u0627\u0635"},{id:4218,region_name:"Dam Wal Farz - \u0627\u0644\u0636\u0645 \u0648 \u0627\u0644\u0641\u0631\u0632"},{id:4219,region_name:"Ed Debbagha - \u0627\u0644\u062f\u0628\u0627\u063a\u0629"},{id:4220,region_name:"El Maloula - \u0627\u0644\u0645\u0644\u0648\u0644\u0629"},{id:4221,region_name:"El Mina - \u0627\u0644\u0645\u064a\u0646\u0627"},{id:4222,region_name:"Hadid - \u0627\u0644\u062d\u062f\u064a\u062f"},{id:4223,region_name:"Hdadine - \u0627\u0644\u062d\u062f\u0627\u062f\u064a\u0646"},{id:4224,region_name:"Jessrine - \u062c\u0633\u0631\u064a\u0646"},{id:4225,region_name:"Mankoubin - \u0645\u0646\u0643\u0648\u0628\u064a\u0646"},{id:4226,region_name:"Mhatreh - \u0627\u0644\u0645\u0647\u0627\u062a\u0631\u0629"},{id:4227,region_name:"MINA 1 - \u0645\u064a\u0646\u0627 \u0637\u0631\u0627\u0628\u0644\u0633 1"},{id:4228,region_name:"MINA 2 - \u0645\u064a\u0646\u0627 \u0637\u0631\u0627\u0628\u0644\u0633 2"},{id:4229,region_name:"Mina Jardin - \u0628\u0633\u0627\u062a\u064a\u0646 \u0627\u0644\u0645\u064a\u0646\u0627"},{id:4230,region_name:"Noury - \u0627\u0644\u0646\u0648\u0631\u064a"},{id:4231,region_name:"Qalamoun - \u0627\u0644\u0642\u0644\u0645\u0648\u0646"},{id:4232,region_name:"Qoubbe - \u0627\u0644\u0642\u0628\u0629"},{id:4233,region_name:"Rammanet - \u0627\u0644\u0631\u0645\u0627\u0646\u0629"},{id:4234,region_name:"Shok - \u0634\u0642"},{id:4235,region_name:"Souayqa  - \u0627\u0644\u0633\u0648\u064a\u0642\u0629"},{id:4236,region_name:"Tabbaneh - \u0627\u0644\u062a\u0628\u0627\u0646\u0629"},{id:4237,region_name:"Tal - \u0627\u0644\u062a\u0644"},{id:4238,region_name:"Trablous Jardins - \u0628\u0633\u0627\u062a\u064a\u0646 \u0637\u0631\u0627\u0628\u0644\u0633"},{id:4239,region_name:"Trablous Zeitoun - \u0637\u0631\u0627\u0628\u0644\u0633 \u0627\u0644\u0632\u064a\u062a\u0648\u0646"},{id:4240,region_name:"Tripoli - \u0637\u0631\u0627\u0628\u0644\u0633"},{id:4241,region_name:"Zahrieh - \u0627\u0644\u0632\u0627\u0647\u0631\u064a\u0629"}]},{id:23,DistrictDescription:"Zgharta - \u0632\u063a\u0631\u062a\u0627",Cities:[{id:4242,region_name:" IAAL  - \u0625\u064a\u0639\u0627\u0644"},{id:4243,region_name:"Aachach - \u0639\u0634\u0627\u0634"},{id:4244,region_name:"Aalma - \u0639\u0644\u0645\u0627"},{id:4245,region_name:"Aaqbet Sibaal - \u0639\u0642\u0628\u0629 \u0633\u0628\u0639\u0644"},{id:4246,region_name:"Aarbet Qozhaiya - \u0639\u0631\u0628\u0629 \u0642\u0632\u062d\u064a\u0627"},{id:4247,region_name:"Aardat - \u0639\u0631\u062f\u0627\u062a"},{id:4248,region_name:"Aarjess - \u0639\u0631\u062c\u0633"},{id:4249,region_name:"Ain Tourine - \u0639\u064a\u0646\u0637\u0648\u0631\u064a\u0646"},{id:4250,region_name:"Aitou - \u0623\u064a\u0637\u0648"},{id:4251,region_name:"Al Aaqbe - \u0639\u0642\u0628\u0629 \u0639\u0644\u0645\u0627"},{id:4252,region_name:"Arde - \u0623\u0631\u062f\u0647"},{id:4253,region_name:"Aslout - \u0627\u0633\u0644\u0648\u062a"},{id:4254,region_name:"Asnoun - \u0627\u0635\u0646\u0648\u0646"},{id:4255,region_name:"Baslouqit - \u0628\u0633\u0644\u0648\u0642\u064a\u062a"},{id:4256,region_name:"Bayader Rachaaine - \u0628\u064a\u0627\u062f\u0631 \u0631\u0634\u0639\u064a\u0646"},{id:4257,region_name:"Bchama - \u0628\u0634\u0627\u0645\u0627"},{id:4258,region_name:"Bchannine - \u0628\u0634\u0646\u064a\u0646"},{id:4259,region_name:"Beit Aabeid - \u0628\u064a\u062a \u0639\u0628\u064a\u062f"},{id:4260,region_name:"Beit Aaoukar - \u0628\u064a\u062a \u0639\u0648\u0643\u0631"},{id:4261,region_name:"Beit Barakat - \u0628\u064a\u062a \u0628\u0631\u0643\u0627\u062a"},{id:4262,region_name:"Beit el Hraqsa - \u0628\u064a\u062a \u0627\u0644\u062d\u0631\u0642\u0635\u0649"},{id:4263,region_name:"Beit Knaty - \u0628\u064a\u062a \u0642\u0646\u0627\u0637\u064a"},{id:4264,region_name:"Bnechaai - \u0628\u0646\u0634\u0639\u064a"},{id:4265,region_name:"Bouhairet Toula - \u0628\u062d\u064a\u0631\u0629 \u062a\u0648\u0644\u0627"},{id:4266,region_name:"Bousit - \u0628\u0648\u0633\u064a\u0637"},{id:4267,region_name:"Bsebaal - \u0628\u0633\u0628\u0639\u0644"},{id:4268,region_name:"Danha - \u062f\u0646\u0647\u0627"},{id:4269,region_name:"Darayia - \u062f\u0627\u0631\u064a\u0627 "},{id:4270,region_name:"Ehden - \u0627\u0647\u062f\u0646"},{id:4271,region_name:"Ejbeaa - \u0627\u062c\u0628\u0639"},{id:4272,region_name:"El Hariq - \u062d\u0631\u064a\u0642"},{id:4273,region_name:"El Houakir - \u062d\u0648\u0627\u0643\u064a\u0631"},{id:4274,region_name:"El Khaldiye - \u062e\u0627\u0644\u062f\u064a\u0629"},{id:4275,region_name:"El Qadriye - \u0642\u0627\u062f\u0631\u064a\u0647"},{id:4276,region_name:"Er Rmaile - \u0631\u0645\u064a\u0644\u0647 \u0623\u0631\u062f\u0647"},{id:4277,region_name:"Et Talle - \u062a\u0644\u0629 \u0632\u063a\u0631\u062a\u0627"},{id:4278,region_name:"Fouwar zgharta - \u0641\u0648\u0627\u0631 \u0632\u063a\u0631\u062a\u0627"},{id:4279,region_name:"Fradis - \u0627\u0644\u0641\u0631\u0627\u062f\u064a\u0633"},{id:4280,region_name:"Haouqa Et En Naher - \u062d\u0648\u0642\u0627 \u0627\u0644\u0646\u0647\u0631"},{id:4281,region_name:"Haret al Fouwar - \u062d\u0627\u0631\u0629 \u0627\u0644\u0641\u0648\u0627\u0631"},{id:4282,region_name:"Haret Ej Jdide Zgharta - \u062d\u0627\u0631\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0632\u063a\u0631\u062a\u0627"},{id:4283,region_name:"Haret el Baklik - \u062d\u0627\u0631\u0629 \u0627\u0644\u0628\u0643\u0644\u064a\u0643"},{id:4284,region_name:"Harfe Arde - \u062d\u0631\u0641 \u0623\u0631\u062f\u0647"},{id:4285,region_name:"Hariq Zgharta - \u062d\u0631\u064a\u0642 \u0632\u063a\u0631\u062a\u0627"},{id:4286,region_name:"Harsoun Ej Jdide - \u062d\u0635\u0631\u0648\u0646 \u0627\u0644\u062c\u062f\u064a\u062f\u0629"},{id:4287,region_name:"Hilane zgharta - \u062d\u064a\u0644\u0627\u0646 \u0632\u063a\u0631\u062a\u0627"},{id:4288,region_name:"Hmais zgharta - \u062d\u0645\u064a\u0635 "},{id:4289,region_name:"Hraykess - \u062d\u0631\u064a\u0642\u0635"},{id:4290,region_name:"Jdeide zgharta - \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0632\u063a\u0631\u062a\u0627"},{id:4291,region_name:"Kaabouch - \u0643\u0628\u0648\u0634"},{id:4292,region_name:"Kafar Zeina - \u0643\u0641\u0631 \u0632\u064a\u0646\u0627"},{id:4293,region_name:"Kafraiya zgharta - \u0643\u0641\u0631\u064a\u0627 \u0632\u063a\u0631\u062a\u0627"},{id:4294,region_name:"Karbribe - \u0643\u0631\u0628\u0631\u064a\u0628"},{id:4295,region_name:"Karm Sadde - \u0643\u0631\u0645 \u0633\u062f\u0647"},{id:4296,region_name:"Kfar Chakhna - \u0643\u0641\u0631 \u0634\u062e\u0646\u0627"},{id:4297,region_name:"Kfar Dlaqous - \u0643\u0641\u0631\u062f\u0644\u0627\u0642\u0648\u0633"},{id:4298,region_name:"Kfar Fou - \u0643\u0641\u0631 \u0641\u0648"},{id:4299,region_name:"Kfar Haoura - \u0643\u0641\u0631 \u062d\u0648\u0631\u0627"},{id:4300,region_name:"Kfar Hata - \u0643\u0641\u0631 \u062d\u0627\u062a\u0627"},{id:4301,region_name:"Kfar Sghab - \u0643\u0641\u0631 \u0635\u063a\u0627\u0628"},{id:4302,region_name:"Kfar Sghab - \u0643\u0641\u0631\u0635\u063a\u0627\u0628"},{id:4303,region_name:"Kfar Yachit - \u0643\u0641\u0631 \u064a\u0627\u0634\u064a\u062a"},{id:4304,region_name:"Majdalaya zgharta - \u0645\u062c\u062f\u0644\u064a\u0627 \u0632\u063a\u0631\u062a\u0627"},{id:4305,region_name:"Mar Semaane - \u0645\u0627\u0631 \u0633\u0645\u0639\u0627\u0646"},{id:4306,region_name:"Mazraat Ejbeh - \u0645\u0632\u0631\u0639\u0629 \u0625\u062c\u0628\u0639"},{id:4307,region_name:"Mazraat Et Toufah - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062a\u0641\u0627\u062d"},{id:4308,region_name:"Mazraat Hraqs - \u0645\u0632\u0631\u0639\u0629 \u062d\u0631\u064a\u0642\u0635"},{id:4309,region_name:"Mazraat Jnaid - \u0645\u0632\u0631\u0639\u0629 \u062c\u0646\u064a\u062f"},{id:4310,region_name:"Mazret al Nahr - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0646\u0647\u0631 "},{id:4311,region_name:"Miryata - \u0645\u0631\u064a\u0627\u0637\u0627"},{id:4312,region_name:"Miziara - \u0645\u0632\u064a\u0627\u0631\u0629"},{id:4313,region_name:"Qarah Bach - \u0642\u0631\u0647 \u0628\u0627\u0634"},{id:4314,region_name:"Qareit Sakhra - \u0642\u0631\u0639\u064a\u0629 \u0635\u062e\u0631\u0627"},{id:4315,region_name:"Rachaaine - \u0631\u0634\u0639\u064a\u0646"},{id:4316,region_name:"Raskifa - \u0631\u0627\u0633 \u0643\u064a\u0641\u0627"},{id:4317,region_name:"Sahl Danha - \u0633\u0647\u0644 \u062f\u0646\u0647\u0627"},{id:4318,region_name:"Sakhra - \u0635\u062e\u0631\u0629"},{id:4319,region_name:"Sanaallah - \u0635\u0646\u0639 \u0627\u0644\u0644\u0647"},{id:4320,region_name:"Sebaal - \u0633\u0628\u0639\u0644 \u0632\u063a\u0631\u062a\u0627"},{id:4321,region_name:"Seraal - \u0633\u0631\u0639\u064a\u0644"},{id:4322,region_name:"Toula zgharta - \u062a\u0648\u0644\u0627 \u0632\u063a\u0631\u062a\u0627"},{id:4323,region_name:"Zgharta - \u0632\u063a\u0631\u062a\u0627"}]}]},{id:8,GovernorateDescription:"South - \u0627\u0644\u062c\u0646\u0648\u0628",Districts:[{id:24,DistrictDescription:"Jezzine - \u062c\u0632\u064a\u0646",Cities:[{id:4324,region_name:"Aadour - \u0639\u0627\u0636\u0648\u0631"},{id:4325,region_name:"Aaichiye - \u0639\u064a\u0634\u064a\u0629"},{id:4326,region_name:"Aaqmata - \u0639\u0642\u0645\u0627\u062a\u0627 "},{id:4327,region_name:"Aaramta - \u0639\u0631\u0645\u062a\u0649"},{id:4328,region_name:"Aariye - \u0639\u0627\u0631\u064a\u0647"},{id:4329,region_name:"Aarqoub - \u0627\u0644\u0639\u0631\u0642\u0648\u0628"},{id:4330,region_name:"Aazour - \u0639\u0627\u0632\u0648\u0631"},{id:4331,region_name:"Ain el Mir el Estabel - \u0639\u064a\u0646 \u0627\u0644\u0645\u064a\u0631 \u0625\u0633\u0637\u0628\u0644"},{id:4332,region_name:"Ain et Taghra - \u0639\u064a\u0646 \u0627\u0644\u062a\u063a\u0631\u0649"},{id:4333,region_name:"Ain Majdalain - \u0639\u064a\u0646 \u0645\u062c\u062f\u0644\u064a\u0646"},{id:4334,region_name:"Anane - \u0623\u0646\u0627\u0646"},{id:4335,region_name:"Azibeh - \u0639\u0632\u064a\u0628\u0629"},{id:4336,region_name:"Baanoub - \u0628\u0639\u0627\u0646\u0648\u0628"},{id:4337,region_name:"Baba - \u0628\u064a\u0628\u0647"},{id:4338,region_name:"Baissour Jezzine - \u0628\u064a\u0635\u0648\u0631 \u062c\u0632\u064a\u0646"},{id:4339,region_name:"Benouati - \u0628\u0646\u0648\u0627\u062a\u064a \u062c\u0632\u064a\u0646"},{id:4340,region_name:"Bhannine - \u0628\u062d\u0646\u064a\u0646"},{id:4341,region_name:"Bisri - \u0628\u0633\u0631\u064a"},{id:4342,region_name:"Biyad - \u0627\u0644\u0628\u064a\u0627\u0636"},{id:4343,region_name:"Bkassine - \u0628\u0643\u0627\u0633\u064a\u0646"},{id:4344,region_name:"Bouslaya - \u0628\u0648\u0635\u0644\u0627\u064a\u0627"},{id:4345,region_name:"Bteddine el Loqch - \u0628\u062a\u062f\u064a\u0646 \u0627\u0644\u0644\u0642\u0634"},{id:4346,region_name:"Chamkha - \u0634\u0627\u0645\u062e\u0629"},{id:4347,region_name:"Chbeil - \u0634\u0628\u064a\u0644"},{id:4348,region_name:"Choualiq - \u0634\u0648\u0627\u0644\u064a\u0642 \u062c\u0632\u064a\u0646"},{id:4349,region_name:"Dahr ed Deir - \u0636\u0647\u0631 \u0627\u0644\u062f\u064a\u0631"},{id:4350,region_name:"Dahr er Ramle - \u0636\u0647\u0631 \u0627\u0644\u0631\u0645\u0644\u0629"},{id:4351,region_name:"Darayia Jezzine - \u062f\u0627\u0631\u064a\u0627 \u062c\u0632\u064a\u0646"},{id:4352,region_name:"Deir Chkedif - \u0634\u0642\u0627\u062f\u064a\u0641"},{id:4353,region_name:"Deir El Qattine - \u062f\u064a\u0631 \u0642\u0637\u0650\u064a\u0646 "},{id:4354,region_name:"Deir Machmouche - \u062f\u064a\u0631 \u0645\u0634\u0645\u0648\u0634\u0647"},{id:4355,region_name:"Deir Moukhalles - \u062f\u064a\u0631  \u0627\u0644\u0645\u062e\u0644\u0635"},{id:4356,region_name:"Dimechqiye - \u062f\u0645\u0634\u0642\u064a\u0629"},{id:4357,region_name:"El Harf Jezzine - \u0627\u0644\u062d\u0631\u0641 \u062c\u0632\u064a\u0646"},{id:4358,region_name:"El Houraniye - \u062d\u0648\u0631\u0627\u0646\u064a\u0629"},{id:4359,region_name:"El Msous - \u0645\u0635\u0648\u0635"},{id:4360,region_name:"El Qabaa - \u0642\u0628\u0639"},{id:4361,region_name:"Ghbatiye - \u063a\u0628\u064e\u0627\u0637\u064a\u0629"},{id:4362,region_name:"Haidab - \u062d\u064a\u062f\u0627\u0628"},{id:4363,region_name:"Haitoule - \u062d\u064a\u062a\u0648\u0644\u0647"},{id:4364,region_name:"Haitoura - \u062d\u064a\u0637\u0648\u0631\u0629"},{id:4365,region_name:"Haret el Bayder - \u062d\u0627\u0631\u0629 \u0627\u0644\u0628\u064a\u0627\u062f\u0631"},{id:4366,region_name:"Harf - \u0627\u0644\u062d\u0631\u0641"},{id:4367,region_name:"Hassaniye - \u062d\u0633\u0627\u0646\u064a\u0629"},{id:4368,region_name:"Homsiye - \u062d\u0645\u0635\u064a\u0629"},{id:4369,region_name:"Jabal Toura - \u062c\u0628\u0644 \u0637\u0648\u0631\u0647"},{id:4370,region_name:"Jall Nachi - \u062c\u0644 \u0646\u0627\u0634\u064a"},{id:4371,region_name:"Jarmaq - \u0627\u0644\u062c\u0631\u0645\u0642"},{id:4372,region_name:"Jdaidet el Ouadi - \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0648\u0627\u062f\u064a \u062c\u0632\u064a\u0646"},{id:4373,region_name:"Jensnaya - \u062c\u0646\u0633\u0646\u0627\u064a\u0627"},{id:4374,region_name:"Jernaya - \u062c\u0631\u0646\u0627\u064a\u0627"},{id:4375,region_name:"Jezzine - \u062c\u0632\u064a\u0646"},{id:4376,region_name:"Karkha - \u0643\u0631\u062e\u0627"},{id:4377,region_name:"Kfar Falous - \u0643\u0641\u0631\u0641\u0627\u0644\u0648\u0633"},{id:4378,region_name:"Kfar Houne - \u0643\u0641\u0631\u062d\u0648\u0646"},{id:4379,region_name:"Kfar Jarra - \u0643\u0641\u0631\u062c\u0631\u0627"},{id:4380,region_name:"Kfar Taala - \u0643\u0641\u0631\u062a\u0639\u0644\u0627"},{id:4381,region_name:"Khallet Khazen - \u062e\u0644\u0629 \u062e\u0627\u0632\u0646"},{id:4382,region_name:"Khirkhaya - \u062e\u0631\u062e\u064a\u0627"},{id:4383,region_name:"Lebaa - \u0644\u0628\u0639\u0627"},{id:4384,region_name:"Louaiziye - \u0644\u0648\u064a\u0632\u0629 \u062c\u0632\u064a\u0646"},{id:4385,region_name:"Maarous el Branieh - \u0645\u0627\u0631\u0648\u0633 \u0627\u0644\u0628\u0631\u0627\u0646\u064a\u0629"},{id:4386,region_name:"Maarous el Jouanieh - \u0645\u0627\u0631\u0648\u0633 \u0627\u0644\u062c\u0648\u0627\u0646\u064a\u0629"},{id:4387,region_name:"Machmouche - \u0645\u0634\u0645\u0648\u0634\u0629"},{id:4388,region_name:"Mahmoudiye Jezzine - \u0645\u062d\u0645\u0648\u062f\u064a\u0629 \u062c\u0632\u064a\u0646"},{id:4389,region_name:"Maknouniye - \u0645\u0643\u0646\u0648\u0646\u064a\u0629 "},{id:4390,region_name:"Mazraat  Aarqoub - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0639\u0631\u0642\u0648\u0628"},{id:4391,region_name:"Mazraat  Jabal Toura - \u0645\u0632\u0631\u0639\u0629 \u062c\u0628\u0644 \u0637\u0648\u0631\u0647"},{id:4392,region_name:"Mazraat  Tamra - \u0645\u0632\u0631\u0639\u0629 \u0637\u0645\u0631\u0647"},{id:4393,region_name:"Mazraat Aaqmata - \u0645\u0632\u0631\u0639\u0629 \u0639\u0642\u0645\u0627\u062a\u0627 "},{id:4394,region_name:"Mazraat Aaraji - \u0645\u0632\u0631\u0639\u0629 \u0639\u0631\u0627\u062c\u064a"},{id:4395,region_name:"Mazraat Al Souairi - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0635\u0648\u064a\u0631\u064a"},{id:4396,region_name:"Mazraat el Btadiniye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0628\u062a\u062f\u064a\u0646\u064a\u0629"},{id:4397,region_name:"Mazraat el Khaoukh - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062e\u0648\u062e"},{id:4398,region_name:"Mazraat el Mathane - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u0637\u062d\u0646\u0629"},{id:4399,region_name:"Mazraat er Rohbane - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0631\u0647\u0628\u0627\u0646 "},{id:4400,region_name:"Mazraat Louzyde - \u0645\u0632\u0631\u0639\u0629 \u0644\u0648\u0632\u064a\u062f "},{id:4401,region_name:"Mharbiye - \u0645\u062d\u0627\u0631\u0628\u064a\u0629"},{id:4402,region_name:"Midane - \u0645\u064a\u062f\u0627\u0646 "},{id:4403,region_name:"Mjaydel - \u0645\u062c\u064a\u062f\u0644"},{id:4404,region_name:"Mlikh - \u0645\u0644\u064a\u062e"},{id:4405,region_name:"Mrah Abdu Chedid - \u0645\u0631\u0627\u062d \u0623\u0628\u0648 \u0634\u062f\u064a\u062f"},{id:4406,region_name:"Mrah El Hbas - \u0645\u0631\u0627\u062d \u0627\u0644\u062d\u0628\u0627\u0633"},{id:4407,region_name:"Mrah Mghaibe - \u0645\u0631\u0627\u062d \u0645\u063a\u0628\u064a\u0647"},{id:4408,region_name:"Mzairaa - \u0645\u0632\u064a\u0631\u0639\u0629"},{id:4409,region_name:"Nabaa - \u0646\u0628\u0639\u0647"},{id:4410,region_name:"Nabi Sejoud - \u0646\u0628\u064a \u0633\u062c\u062f"},{id:4411,region_name:"Ouadi Baanqoudine - \u0648\u0627\u062f\u064a \u0628\u0639\u0646\u0642\u0648\u062f\u064a\u0646"},{id:4412,region_name:"Ouadi el Leimoun - \u0648\u0627\u062f\u064a \u0627\u0644\u0644\u064a\u0645\u0648\u0646"},{id:4413,region_name:"Ouardiye - \u0648\u0631\u062f\u064a\u0629"},{id:4414,region_name:"Ouazaaiye - \u0627\u0648\u0632\u0627\u0639\u064a\u0629"},{id:4415,region_name:"Qaitoule - \u0642\u064a\u062a\u0648\u0644\u064a"},{id:4416,region_name:"Qotrani - \u0642\u0637\u0631\u0627\u0646\u064a"},{id:4417,region_name:"Qrouh - \u0642\u0631\u0648\u062d"},{id:4418,region_name:"Qtale Jezzine - \u0642\u062a\u0627\u0644\u0629 \u062c\u0632\u064a\u0646"},{id:4419,region_name:"Raimat - \u0631\u064a\u0645\u0627\u062a"},{id:4420,region_name:"Rihane Jezzine - \u0631\u064a\u062d\u0627\u0646\u0629 \u062c\u0632\u064a\u0646"},{id:4421,region_name:"Roum - \u0631\u0648\u0645"},{id:4422,region_name:"Roummane Jezzine - \u0631\u0645\u0627\u0646\u0629 "},{id:4423,region_name:"Rous El Franj - \u0631\u0627\u0633 \u0627\u0644\u0648\u0627\u062f\u064a \u0627\u0644\u062d\u0648\u0629"},{id:4424,region_name:"Sabah - \u0635\u0651\u0628\u0627\u062d"},{id:4425,region_name:"Salima - \u0635\u0644\u064a\u0645\u0627"},{id:4426,region_name:"Sejoud - \u0633\u062c\u062f"},{id:4427,region_name:"Sfarai - \u0635\u0641\u0627\u0631\u064a\u0647"},{id:4428,region_name:"Sidoun - \u0635\u064a\u062f\u0648\u0646"},{id:4429,region_name:"Sniye - \u0633\u0646\u064a\u064e\u0627"},{id:4430,region_name:"Sriri - \u0633\u0631\u064a\u0631\u0629"},{id:4431,region_name:"Taaid - \u062a\u0639\u064a\u062f"},{id:4432,region_name:"Tamra - \u0637\u0645\u0631\u0647"},{id:4433,region_name:"Wadi Jezzine - \u0648\u0627\u062f\u064a \u062c\u0632\u064a\u0646"},{id:4434,region_name:"Zaghrine Jezzine - \u0632\u063a\u0631\u064a\u0646 \u062c\u0632\u064a\u0646"},{id:4435,region_name:"Zhalta - \u0632\u062d\u0644\u062a\u0627"}]},{id:25,DistrictDescription:"Saida - \u0635\u064a\u062f\u0627",Cities:[{id:4436,region_name:"Aabra - \u0639\u0628\u0631\u0627 "},{id:4437,region_name:"Aaddoussiye - \u0639\u062f\u0651\u0648\u0633\u064a\u0629"},{id:4438,region_name:"Aadloun - \u0639\u062f\u0644\u0648\u0646"},{id:4439,region_name:"Aanqoun - \u0639\u0646\u0642\u0648\u0646"},{id:4440,region_name:"Aaqbiye - \u0627\u0644\u0639\u0627\u0642\u0628\u064a\u0629"},{id:4441,region_name:"Aaqtanit - \u0639\u0642\u062a\u0646\u064a\u062a"},{id:4442,region_name:"Aarnaba - \u0639\u0631\u0646\u0627\u0628\u0629"},{id:4443,region_name:"Abou el Assouad - \u0627\u0628\u0648 \u0627\u0644\u0627\u0633\u0648\u062f"},{id:4444,region_name:"Ain Ed Delb - \u0639\u064a\u0646 \u0627\u0644\u062f\u0644\u0628"},{id:4445,region_name:"Ain el Hiloue - \u0639\u064a\u0646 \u0627\u0644\u062d\u0644\u0648\u0629"},{id:4446,region_name:"Arkey - \u0627\u0631\u0643\u064a"},{id:4447,region_name:"Arzay - \u0623\u0631\u0632\u064a"},{id:4448,region_name:"Babliye - \u0628\u0627\u0628\u0644\u064a\u0629"},{id:4449,region_name:"Barti - \u0628\u0631\u062a\u064a"},{id:4450,region_name:"Bissariyeh - \u0628\u064a\u0633\u0627\u0631\u064a\u0629"},{id:4451,region_name:"Bnaafoul - \u0628\u0646\u0639\u0641\u0648\u0644"},{id:4452,region_name:"Bqosta - \u0628\u0642\u0633\u0637\u0627"},{id:4453,region_name:"Brak et Tall - \u0628\u0631\u0627\u0643 \u0627\u0644\u062a\u0644"},{id:4454,region_name:"Bramiye - \u0628\u0631\u0627\u0645\u064a\u0629"},{id:4455,region_name:"Daoudiye - \u0627\u0644\u062f\u0627\u0648\u062f\u064a\u0629"},{id:4456,region_name:"Darb es Sim - \u062f\u0631\u0628 \u0627\u0644\u0633\u064a\u0645"},{id:4457,region_name:"Deir Taqla - \u062f\u064a\u0631 \u062a\u0642\u0644\u0627"},{id:4458,region_name:"Dekerman - \u0627\u0644\u062f\u0643\u0631\u0645\u0627\u0646"},{id:4459,region_name:"Dhour Darb es Sim - \u0636\u0647\u0648\u0631 \u062f\u0631\u0628 \u0627\u0644\u0633\u064a\u0645"},{id:4460,region_name:"El Achrafiye - \u0623\u0634\u0631\u0641\u064a\u0629 \u0627\u0644\u0645\u064a\u0629 \u0648\u0645\u064a\u0629"},{id:4461,region_name:"El Mahmoudiye - \u0645\u062d\u0645\u0648\u062f\u064a\u0629"},{id:4462,region_name:"Er Rouayess - \u0631\u0648\u0627\u064a\u0633"},{id:4463,region_name:"Ez Zahrani - \u0627\u0644\u0632\u0647\u0631\u0627\u0646\u064a"},{id:4464,region_name:"Ghassaniye - \u063a\u0633\u0627\u0646\u064a\u0629"},{id:4465,region_name:"Ghaziye - \u063a\u0627\u0632\u064a\u0629"},{id:4466,region_name:"Hababiye - \u062d\u0628\u0627\u0628\u064a\u0629"},{id:4467,region_name:"Hajje - \u062d\u062c\u0629"},{id:4468,region_name:"Haret Saida - \u062d\u0627\u0631\u0629 \u0635\u064a\u062f\u0627"},{id:4469,region_name:"Hartai - \u062d\u0627\u0631\u062a\u064a\u0629"},{id:4470,region_name:"Hlaliye Saida - \u0647\u0644\u0627\u0644\u064a\u0629 \u0635\u064a\u062f\u0627"},{id:4471,region_name:"Insariye - \u0625\u0646\u0635\u0627\u0631\u064a\u0629"},{id:4472,region_name:"Jazire - \u062c\u0632\u064a\u0631\u0629 \u0635\u064a\u062f\u0627"},{id:4473,region_name:"Jdaide Arzai - \u062c\u062f\u064a\u062f\u0629  \u0623\u0631\u0632\u064a"},{id:4474,region_name:"Jinjlaya - \u062c\u0646\u062c\u0644\u0627\u064a\u0629"},{id:4475,region_name:"Kafraiya - \u0643\u0641\u0631\u064a\u0627"},{id:4476,region_name:"Kaouthariyet es Siyad - \u0643\u0648\u062b\u0631\u064a\u0629 \u0627\u0644\u0633\u064a\u0627\u062f"},{id:4477,region_name:"Kfar Badde - \u0643\u0641\u0631 \u0628\u062f\u064e\u0647"},{id:4478,region_name:"Kfar Beit - \u0643\u0641\u0631\u0628\u064a\u062a"},{id:4479,region_name:"Kfar Chellal - \u0643\u0641\u0631 \u0634\u0644\u0627\u0644"},{id:4480,region_name:"Kfar Hatta - \u0643\u0641\u0631\u062d\u062a\u0649"},{id:4481,region_name:"Kfar Melki Saida - \u0643\u0641\u0631\u0645\u0644\u0643\u064a \u0635\u064a\u062f\u0627"},{id:4482,region_name:"Khannoussiye - \u062e\u0646\u0648\u0633\u064a\u0629"},{id:4483,region_name:"Kharayeb Saida - \u0627\u0644\u062e\u0631\u0627\u0626\u0628 \u0635\u064a\u062f\u0627"},{id:4484,region_name:"Khartoum - \u062e\u0631\u0637\u0648\u0645"},{id:4485,region_name:"Khaziz - \u062e\u0632\u064a\u0632"},{id:4486,region_name:"Khirbet Ain el Qanater - \u062e\u0631\u0628\u0629 \u0639\u064a\u0646 \u0627\u0644\u0642\u0646\u0627\u0637\u0631"},{id:4487,region_name:"Khirbet Bassal - \u062e\u0631\u0628\u0629 \u0627\u0644\u0628\u0635\u0644"},{id:4488,region_name:"Khirbet ed Daoueir - \u062e\u0631\u0628\u0629 \u0627\u0644\u062f\u0648\u064a\u0631 \u0635\u064a\u062f\u0627"},{id:4489,region_name:"Loubiye - \u0644\u0648\u0628\u064a\u0629"},{id:4490,region_name:"Maamriye - \u0645\u0639\u0645\u0627\u0631\u064a\u0629"},{id:4491,region_name:"Maamriyet el Kharab - \u0645\u0639\u0645\u0631\u064a\u0629 \u0627\u0644\u062e\u0631\u0627\u0628"},{id:4492,region_name:"Maghdouche - \u0645\u063a\u062f\u0648\u0634\u0629"},{id:4493,region_name:"Majdelyoun - \u0645\u062c\u062f\u0644\u064a\u0648\u0646"},{id:4494,region_name:"Maqsam El  JAOUHARI - \u0645\u0642\u0633\u0645 \u0627\u0644\u062c\u0648\u0647\u0631\u064a"},{id:4495,region_name:"Matariyet ech Choumar - \u0645\u0637\u0631\u064a\u0629 \u0627\u0644\u0634\u0648\u0645\u0631"},{id:4496,region_name:"Mazraat Aabboudiye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0639\u0628\u0648\u062f\u064a\u0629"},{id:4497,region_name:"Mazraat Aarab ej Jall - \u0645\u0632\u0631\u0639\u0629 \u0639\u0631\u0628 \u0627\u0644\u062c\u0644"},{id:4498,region_name:"Mazraat Ain el Qantara - \u0645\u0632\u0631\u0639\u0629 \u0639\u064a\u0646 \u0627\u0644\u0642\u0646\u0637\u0631\u0629"},{id:4499,region_name:"Mazraat Arab Soukkar - \u0645\u0632\u0631\u0639\u0629 \u0639\u0631\u0628 \u0633\u0643\u0631"},{id:4500,region_name:"Mazraat Arab Tobbaya - \u0645\u0632\u0631\u0639\u0629 \u0639\u0631\u0628  \u0637\u0628\u064e\u0627\u064a\u0627"},{id:4501,region_name:"Mazraat ej Joudaye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062c\u0648\u062f\u064a\u0629"},{id:4502,region_name:"Mazraat el Aite Niye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0639\u064a\u062a\u0627\u0646\u064a\u0629"},{id:4503,region_name:"Mazraat el Daoudiye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062f\u0627\u0648\u062f\u064a\u0629"},{id:4504,region_name:"Mazraat el Hsainiye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u062d\u0633\u064a\u0646\u064a\u0629"},{id:4505,region_name:"Mazraat el Ouasta - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0648\u0627\u0633\u0637\u0629"},{id:4506,region_name:"Mazraat el Yahoudiye - \u0645\u0632\u0631\u0639\u0629  \u0627\u0644\u064a\u0647\u0648\u062f\u064a\u0629"},{id:4507,region_name:"Mazraat Iskandarouna - \u0645\u0632\u0631\u0639\u0629 \u0625\u0633\u0643\u0646\u062f\u0631\u0648\u0646\u0629"},{id:4508,region_name:"Mazraat Jemjim - \u0645\u0632\u0631\u0639\u0629 \u062c\u0645\u062c\u064a\u0645"},{id:4509,region_name:"Mazraat Khaizarane - \u0645\u0632\u0631\u0639\u0629 \u062e\u064a\u0632\u0631\u0627\u0646"},{id:4510,region_name:"Mazraat Khoutaryet er Rezz - \u0645\u0632\u0631\u0639\u0629 \u0643\u0648\u062b\u0631\u064a\u0629 \u0627\u0644\u0631\u0632"},{id:4511,region_name:"Mazraat Matariyet Jbaa - \u0645\u0632\u0631\u0639\u0629 \u0645\u0637\u064a\u0631\u064a\u0629 \u062c\u0628\u0627\u0639"},{id:4512,region_name:"Mazraat Sekkaniye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0633\u0643\u0646\u064a\u0629"},{id:4513,region_name:"Mazraat Sinai - \u0645\u0632\u0631\u0639\u0629 \u0633\u064a\u0646\u0627\u064a"},{id:4514,region_name:"Mazraat Zaita - \u0645\u0632\u0631\u0639\u0629 \u0632\u064a\u062a\u0627"},{id:4515,region_name:"Merouaniye - \u0645\u0631\u0648\u0627\u0646\u064a\u0629"},{id:4516,region_name:"Mghairiye - \u0645\u063a\u064a\u0631\u064a\u0629 "},{id:4517,region_name:"Mhaidle - \u0627\u0644\u0645\u062d\u064a\u062f\u0644\u0629"},{id:4518,region_name:"Miyeh ou Miyeh - \u0645\u064a\u0629 \u0648\u0645\u064a\u0629"},{id:4519,region_name:"Mrah Kiouane - \u0645\u0631\u0627\u062d \u0643\u064a\u0648\u0627\u0646"},{id:4520,region_name:"Msaileh - \u0627\u0644\u0645\u0635\u064a\u0644\u062d"},{id:4521,region_name:"Najjaryie - \u0646\u062c\u0627\u0631\u064a\u0629"},{id:4522,region_name:"Oussamiyat - \u0627\u0644\u0627\u0648\u0633\u0627\u0645\u064a\u0627\u062a"},{id:4523,region_name:"Qaaqaaii es Snoubar - \u0642\u0639\u0642\u0639\u064a\u0629 \u0627\u0644\u0635\u0646\u0648\u0628\u0631"},{id:4524,region_name:"Qennarit - \u0642\u0646\u0627\u0631\u064a\u062a"},{id:4525,region_name:"Qiyaa - \u0642\u064a\u0627\u0639\u0629"},{id:4526,region_name:"Qnaitra - \u0627\u0644\u0642\u0646\u064a\u0637\u0631\u0629"},{id:4527,region_name:"Qraiye Saida - \u0642\u0631\u064a\u0629 \u0635\u064a\u062f\u0627"},{id:4528,region_name:"Saida - \u0635\u064a\u062f\u0627"},{id:4529,region_name:"Saida Ed Dekermane - \u0635\u064a\u062f\u0627 \u0627\u0644\u062f\u0643\u0631\u0645\u0627\u0646"},{id:4530,region_name:"Saksakiye - \u0633\u0643\u0633\u0643\u064a\u0629"},{id:4531,region_name:"Salhiye - \u0635\u0627\u0644\u062d\u064a\u0629"},{id:4532,region_name:"Sarafand - \u0635\u0631\u0641\u0646\u062f"},{id:4533,region_name:"Sari - \u0633\u0627\u0631\u064a"},{id:4534,region_name:"Sfenti - \u0633\u0641\u0646\u062a\u0627"},{id:4535,region_name:"Sinai - \u0633\u064a\u0646\u0627\u064a"},{id:4536,region_name:"Snaiber - \u0645\u0632\u0631\u0639\u0629 \u0633\u0646\u064a\u0628\u0631"},{id:4537,region_name:"Tanbourit - \u0637\u0646\u0628\u0648\u0631\u064a\u062a"},{id:4538,region_name:"Tebna - \u062a\u0628\u0646\u0627"},{id:4539,region_name:"Toufahta - \u062a\u0641\u0627\u062d\u062a\u0627"},{id:4540,region_name:"Wastani - \u0627\u0644\u0648\u0633\u0637\u0627\u0646\u064a"},{id:4541,region_name:"Zaghdraiya - \u0632\u063a\u062f\u0631\u0627\u064a\u0627"},{id:4542,region_name:"Zaita - \u0632\u064a\u062a\u0627"},{id:4543,region_name:"Zrariye - \u0632\u0631\u0627\u0631\u064a\u0629"}]},{id:26,DistrictDescription:"Sour - \u0635\u0648\u0631",Cities:[{id:4544,region_name:"Aabbassiye - \u0639\u0628\u0627\u0633\u064a\u0629 "},{id:4545,region_name:"Aaitit - \u0639\u064a\u062a\u064a\u062a"},{id:4546,region_name:"Aalma ech Chaab - \u0639\u0644\u0645\u0627 \u0627\u0644\u0634\u0639\u0628"},{id:4547,region_name:"Aamrane - \u0639\u0645\u0631\u0627\u0646"},{id:4548,region_name:"Aazziye - \u0639\u0632\u0651\u0650\u064a\u0647"},{id:4549,region_name:"Abou Chach - \u0623\u0628\u0648 \u0634\u0627\u0634"},{id:4550,region_name:"Ain Abu Aabdalla - \u0639\u064a\u0646 \u0623\u0628\u0648 \u0639\u0628\u062f\u0627\u0644\u0644\u0647"},{id:4551,region_name:"Ain Baal - \u0639\u064a\u0646 \u0628\u0639\u0644"},{id:4552,region_name:"Arzoun - \u0627\u0631\u0632\u0648\u0646"},{id:4553,region_name:"Bafliye - \u0628\u0627\u0641\u0644\u064a\u0647"},{id:4554,region_name:"Barich - \u0628\u0627\u0631\u064a\u0634"},{id:4555,region_name:"Batouliye - \u0628\u0627\u062a\u0648\u0644\u064a\u0647"},{id:4556,region_name:"Bazouriye - \u0628\u0627\u0632\u0648\u0631\u064a\u0629"},{id:4557,region_name:"Bedias - \u0628\u062f\u064a\u0627\u0633"},{id:4558,region_name:"Bestiyat - \u0628\u0633\u062a\u064a\u0627\u062a"},{id:4559,region_name:"Biyad Sour - \u0627\u0644\u0628\u064a\u0627\u0636 \u0635\u0648\u0631"},{id:4560,region_name:"Borj ech Chmali - \u0628\u0631\u062c \u0627\u0644\u0634\u0645\u0627\u0644\u064a"},{id:4561,region_name:"Borj el Haoua - \u0628\u0631\u062c \u0627\u0644\u0647\u0648\u0627"},{id:4562,region_name:"Borj el Qibli - \u0628\u0631\u062c \u0642\u0628\u0644\u064a"},{id:4563,region_name:"Borj Rahhal - \u0628\u0631\u062c \u0631\u062d\u0627\u0644"},{id:4564,region_name:"Bourghliye - \u0628\u0631\u063a\u0644\u064a\u0629"},{id:4565,region_name:"Boustane Sour - \u0628\u0633\u062a\u0627\u0646 \u0635\u0648\u0631"},{id:4566,region_name:"Btaichiye - \u0628\u0637\u064a\u0634\u064a\u0629"},{id:4567,region_name:"Chaaitiyeh - \u0634\u0639\u064a\u062a\u064a\u0629"},{id:4568,region_name:"Chabriha - \u0634\u0628\u0631\u064a\u062d\u0627"},{id:4569,region_name:"Chahour - \u0634\u062d\u0648\u0631"},{id:4570,region_name:"Chamaa - \u0634\u0645\u0639"},{id:4571,region_name:"Charnaiye - \u0634\u0627\u0631\u0646\u064a\u0629"},{id:4572,region_name:"Chehabiye - \u0634\u0647\u0627\u0628\u064a\u0629 "},{id:4573,region_name:"Chihine - \u0634\u064a\u062d\u064a\u0646"},{id:4574,region_name:"Debaal - \u062f\u0628\u0639\u0644"},{id:4575,region_name:"Deir Aamess - \u062f\u064a\u0631\u0639\u0627\u0645\u0635"},{id:4576,region_name:"Deir Kifa - \u062f\u064a\u0631 \u0643\u064a\u0641\u0627"},{id:4577,region_name:"Deir Qanoun - \u062f\u064a\u0631 \u0642\u0627\u0646\u0648\u0646"},{id:4578,region_name:"Deir Qanoun en Nahr - \u062f\u064a\u0631 \u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0646\u0647\u0631"},{id:4579,region_name:"Derdghaiya - \u062f\u0631\u062f\u063a\u0627\u064a\u0627"},{id:4580,region_name:"Dhaira - \u0638\u0647\u064a\u0631\u0629 "},{id:4581,region_name:"Ech Choumara - \u0627\u0644\u0634\u0648\u0645\u0627\u0631\u0627"},{id:4582,region_name:"Ed Dikiye - \u0627\u0644\u062f\u064a\u0643\u064a\u0629"},{id:4583,region_name:"El Bass -  \u0627\u0644\u0628\u0635\u064e"},{id:4584,region_name:"El Biyada - \u0628\u064a\u0627\u0636\u0629"},{id:4585,region_name:"El Borj En-Naqoura - \u0628\u0631\u062c \u0627\u0644\u0646\u0627\u0642\u0648\u0631\u0629"},{id:4586,region_name:"El Kleile - \u0642\u0644\u064a\u0644\u0629"},{id:4587,region_name:"El Ouardani - \u0648\u0631\u062f\u0627\u0646\u064a"},{id:4588,region_name:"Er Rafid - \u0627\u0644\u0631\u0627\u0641\u062f"},{id:4589,region_name:"Hallousiyet el Faouqa - \u062d\u0644\u0648\u0633\u064a\u0629 \u0627\u0644\u0641\u0648\u0642\u0627 "},{id:4590,region_name:"Halloussiye - \u062d\u0644\u0648\u0633\u064a\u0629"},{id:4591,region_name:"Hammadiye - \u062d\u0645\u064e\u0627\u062f\u064a\u0629"},{id:4592,region_name:"Hamoul - \u062d\u0627\u0645\u0648\u0644"},{id:4593,region_name:"Hannaouiye - \u062d\u0646\u0627\u0648\u064a"},{id:4594,region_name:"Hanniye - \u062d\u0646\u064a\u0629"},{id:4595,region_name:"Haumeiri - \u062d\u0645\u064a\u0631\u064a "},{id:4596,region_name:"Iskandarouna Sour - \u0625\u0633\u0643\u0646\u062f\u0631\u0648\u0646\u0629"},{id:4597,region_name:"Jannata - \u062c\u0646\u0627\u062a\u0627"},{id:4598,region_name:"Jbal el Botm - \u062c\u0628\u0627\u0644 \u0627\u0644\u0628\u0637\u0645"},{id:4599,region_name:"Jebbain - \u062c\u0628\u064a\u0646"},{id:4600,region_name:"Jijim - \u062c\u062c\u064a\u0645"},{id:4601,region_name:"Jouaiya - \u062c\u0648\u064a\u0627"},{id:4602,region_name:"Jour en Nakhl - \u062c\u0648\u0627\u0631 \u0627\u0644\u0646\u062e\u0644"},{id:4603,region_name:"Kfarnay - \u0643\u0641\u0631\u0646\u064a\u0629"},{id:4604,region_name:"Knisse Sour - \u0643\u0646\u064a\u0633\u0629 \u0635\u0648\u0631"},{id:4605,region_name:"Labboune - \u0644\u0628\u0648\u0646\u0629"},{id:4606,region_name:"Maachouq - \u0645\u0639\u0634\u0648\u0642"},{id:4607,region_name:"Maaliye - \u0645\u0639\u0644\u064a\u064e\u0629"},{id:4608,region_name:"Maarake - \u0645\u0639\u0631\u0643\u0629"},{id:4609,region_name:"Maaroub - \u0645\u0639\u0631\u0648\u0628"},{id:4610,region_name:"Machta El Aaziye - \u0645\u0634\u062a\u0649 \u0627\u0644\u0639\u0632\u0650\u064a\u0629"},{id:4611,region_name:"Mahrouneh - \u0645\u062d\u0631\u0648\u0646\u0647"},{id:4612,region_name:"Majdel Zoun - \u0645\u062c\u062f\u0644 \u0632\u0648\u0646"},{id:4613,region_name:"Malkeit es Sahel - \u0645\u0627\u0644\u0643\u064a\u0629 \u0627\u0644\u0633\u0627\u062d\u0644"},{id:4614,region_name:"Mansouri - \u0627\u0644\u0645\u0646\u0635\u0648\u0631\u064a"},{id:4615,region_name:"Marnaba - \u0645\u0631\u0646\u0628\u0627"},{id:4616,region_name:"Marouahine - \u0645\u0631\u0648\u062d\u064a\u0646"},{id:4617,region_name:"Matmoura - \u0627\u0644\u0645\u0637\u0645\u0648\u0631\u0629"},{id:4618,region_name:"Mazraat Aaiye - \u0645\u0632\u0631\u0639\u0629 \u0639\u064a\u0627"},{id:4619,region_name:"Mazraat Ain ez Zarqa - \u0645\u0632\u0631\u0639\u0629 \u0639\u064a\u0646 \u0627\u0644\u0632\u0631\u0642\u0627"},{id:4620,region_name:"Mazraat Biout es Siyad - \u0645\u0632\u0631\u0639\u0629 \u0628\u064a\u0648\u062a \u0627\u0644\u0633\u064a\u0627\u062f"},{id:4621,region_name:"Mazraat Bsaile - \u0645\u0632\u0631\u0639\u0629 \u0628\u0633\u064a\u0644\u0629"},{id:4622,region_name:"Mazraat Deir Hanna - \u0645\u0632\u0631\u0639\u0629 \u062f\u064a\u0631 \u062d\u0646\u0627"},{id:4623,region_name:"Mazraat Mechref - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0645\u0634\u0631\u0641"},{id:4624,region_name:"Mheilib - \u0645\u062d\u064a\u0644\u064a\u0628"},{id:4625,region_name:"Mjadel - \u0627\u0644\u0645\u062c\u0627\u062f\u0644"},{id:4626,region_name:"Nabi Qassem - \u0646\u0628\u064a \u0642\u0627\u0633\u0645"},{id:4627,region_name:"Naffakhiye - \u0646\u0641\u0627\u062e\u064a\u0629"},{id:4628,region_name:"Naqoura - \u0627\u0644\u0646\u0627\u0642\u0648\u0631\u0629"},{id:4629,region_name:"Niha Sour - \u0646\u064a\u062d\u0627 \u0635\u0648\u0631"},{id:4630,region_name:"Ouadi Jilou - \u0648\u0627\u062f\u064a \u062c\u064a\u0644\u0648"},{id:4631,region_name:"Oum Toute - \u0627\u0645 \u0627\u0644\u062a\u0648\u062a"},{id:4632,region_name:"Qalaat Maroun - \u0642\u0644\u0639\u0629 \u0645\u0627\u0631\u0648\u0646"},{id:4633,region_name:"Qana - \u0642\u0627\u0646\u0627"},{id:4634,region_name:"Qasmiye - \u0642\u0627\u0633\u0645\u064a\u0629"},{id:4635,region_name:"Rachidiye - \u0627\u0644\u0631\u0634\u064a\u062f\u064a\u0629"},{id:4636,region_name:"Ras el Ain - \u0631\u0627\u0633 \u0627\u0644\u0639\u064a\u0646"},{id:4637,region_name:"Rechkananey - \u0631\u0634\u0643\u0646\u0627\u0646\u064a\u0647"},{id:4638,region_name:"Rmadiyeh - \u0631\u0645\u0627\u062f\u064a\u0629"},{id:4639,region_name:"Salaa - \u0633\u0644\u0639\u0627 "},{id:4640,region_name:"Sammaaiye - \u0633\u0645\u0627\u0639\u064a\u0629"},{id:4641,region_name:"Siddiqine - \u0635\u062f\u064a\u0642\u064a\u0646"},{id:4642,region_name:"Sour - \u0635\u0648\u0631"},{id:4643,region_name:"Srifa - \u0635\u0631\u064a\u0641\u0627"},{id:4644,region_name:"Taibe Sour - \u0627\u0644\u0637\u064a\u0628\u0629 \u0635\u0648\u0631"},{id:4645,region_name:"Tair Debba - \u0637\u064a\u0631 \u062f\u0628\u0651\u0647"},{id:4646,region_name:"Tair Filsay - \u0637\u064a\u0631 \u0641\u0644\u0633\u064a\u0647"},{id:4647,region_name:"Tair Harfa - \u0637\u064a\u0631 \u062d\u0631\u0641\u0627"},{id:4648,region_name:"Tair Semhat - \u0637\u064a\u0631 \u0633\u0645\u062d\u0627\u062a"},{id:4649,region_name:"Tair Zebna - \u0637\u064a\u0631 \u0632\u0628\u0646\u0627"},{id:4650,region_name:"Touairi - \u0637\u0648\u064a\u0631\u064a"},{id:4651,region_name:"Toura - \u0637\u0648\u0631\u0627"},{id:4652,region_name:"Yarine - \u064a\u0627\u0631\u064a\u0646"},{id:4653,region_name:"Ynouh - \u064a\u0627\u0646\u0648\u062d \u0635\u0648\u0631"},{id:4654,region_name:"Zabqine - \u0632\u0628\u0642\u064a\u0646"},{id:4655,region_name:"Zahriye - \u0632\u0647\u064a\u0631\u064a\u0629"},{id:4656,region_name:"Zalloutiye - \u0645\u0632\u0631\u0639\u0629 \u0627\u0644\u0632\u0644\u0648\u0637\u064a\u0629"}]}]}],Qn=o.Ay.div`
    display: flex;
    flex-direction: row;
    position: absolute;
    right: 10px;
    justify-content: center;
    align-items: center;
`,Jn=o.Ay.input`
    border: 0;
    flex: 1;
    width: 90px;
    border: none;
    font-size: 12px;

    &:focus{
        outline: none;
    }
    &::placeholder{
        font-size: 12px;
    }
`,Wn=o.Ay.button`
    background-color: #1976d2;
    color:white;
    flex: 1;
    border: none;
    &:focus{
        outline: none;
    }
   

`,Gn=o.Ay.input`
    border: 0;
    flex: 1;
    width: 35px;
    border: none;
    font-size: 12px;

    &:focus{
        outline: none;
    }
    &::placeholder{
        font-size: 12px;
    }
`;function Vn(e){let{location:i,setLocation:n,register:r}=e;const[o,t]=(0,a.useState)(1),[d,s]=(0,a.useState)({});return console.log(i),(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(Ie.A,{style:{width:"40%"},children:[(0,xe.jsx)(R.A,{id:"governorate-select-label",children:"Select Governorate"}),(0,xe.jsx)(T.A,{labelId:"governorate-select-label",multiple:!0,value:i.governorates,onChange:e=>{const i=e.target.value,a=On.filter((e=>i.includes(e.GovernorateDescription.trim()))).flatMap((e=>e.Districts.map((e=>e.DistrictDescription.trim())))),r=On.flatMap((e=>e.Districts.filter((e=>a.includes(e.DistrictDescription.trim()))))).flatMap((e=>e.Cities));n((e=>({...e,governorates:i,districts:a,cities:r}))),t(1)},renderValue:e=>e.join(", "),children:On.map((e=>(0,xe.jsxs)(Fe.A,{value:e.GovernorateDescription.trim(),children:[(0,xe.jsx)(Oe.A,{checked:i.governorates.includes(e.GovernorateDescription.trim())}),(0,xe.jsx)(Pn.A,{primary:e.GovernorateDescription.trim()})]},e.GovernorateDescription)))})]}),(0,xe.jsxs)(Ie.A,{style:{width:"30%"},children:[(0,xe.jsx)(R.A,{id:"district-select-label",children:"Select District"}),(0,xe.jsx)(T.A,{labelId:"district-select-label",multiple:!0,value:i.districts,onChange:e=>{const i=e.target.value,a=On.flatMap((e=>e.Districts)).filter((e=>i.includes(e.DistrictDescription.trim()))).flatMap((e=>e.Cities));n((e=>({...e,districts:i,cities:a}))),t(1)},renderValue:e=>e.join(", "),children:On.filter((e=>i.governorates.includes(e.GovernorateDescription.trim()))).flatMap((e=>e.Districts)).map((e=>(0,xe.jsxs)(Fe.A,{value:e.DistrictDescription.trim(),children:[(0,xe.jsx)(Oe.A,{checked:i.districts.includes(e.DistrictDescription.trim())}),(0,xe.jsx)(Pn.A,{primary:e.DistrictDescription.trim()}),(0,xe.jsxs)(Qn,{onClick:e=>e.stopPropagation(),children:[(0,xe.jsx)("div",{style:{width:"20px"}}),(0,xe.jsx)(Jn,{placeholder:"Delivery Rate",value:d[e.DistrictDescription.trim()]||"",onChange:a=>((e,a)=>{var r;s((i=>({...i,[e]:a})));const o=(null===(r=On.flatMap((e=>e.Districts)).find((i=>i.DistrictDescription.trim()===e)))||void 0===r?void 0:r.Cities)||[],t=i.cities.map((e=>o.some((i=>i.id===e.id))?{...e,deliveryRate:a}:e));n((e=>({...e,cities:t})))})(e.DistrictDescription.trim(),a.target.value)}),(0,xe.jsx)(Wn,{onClick:()=>{d[e.DistrictDescription.trim()],e.DistrictDescription.trim()},children:"+"})]})]},e.DistrictDescription)))})]}),(0,xe.jsxs)(Ie.A,{style:{width:"30%"},children:[(0,xe.jsx)(R.A,{id:"city-select-label",children:"Select Cities"}),(0,xe.jsxs)(T.A,{labelId:"city-select-label",multiple:!0,value:i.cities,onChange:e=>{const i=e.target.value;console.log("Selected Cities",i);i.some((e=>void 0===e))||n((e=>({...e,cities:i})))},renderValue:e=>e.map((e=>null===e||void 0===e?void 0:e.region_name)).join(", "),...r("regions"),children:[On.flatMap((e=>e.Districts.filter((e=>i.districts.includes(e.DistrictDescription.trim()))))).flatMap((e=>e.Cities)).slice(0,10*o).map((e=>{var n;return(0,xe.jsxs)(Fe.A,{value:e,children:[(0,xe.jsx)(Oe.A,{checked:i.cities.find((i=>i.id===e.id))}),(0,xe.jsx)(Pn.A,{primary:e.region_name.trim()}),(0,xe.jsxs)(Qn,{onClick:e=>e.stopPropagation(),children:[(0,xe.jsx)(Gn,{placeholder:"Delivery Rate",value:(null===(n=i.cities.find((i=>i.id==e.id)))||void 0===n?void 0:n.deliveryRate)||"0"}),(0,xe.jsx)(Wn,{onClick:()=>{},children:"edit"})]})]},e.id)})),10*o<i.cities.length&&(0,xe.jsx)(Fe.A,{onClick:e=>{e.stopPropagation(),t((e=>e+1))},children:(0,xe.jsx)(Pn.A,{primary:"Load More"})})]})]})]})}var Yn=n(78536);function Zn(e){var i,n,r,o,t,d,s,l,c,g,m,p,u,h,x;let{setShowAddComponent:f,refetchBranches:b,userInformation:y,selectedIdForAction:_,setSelectedIdForAction:v}=e;const[j,w]=(0,a.useState)({governorates:[],districts:[],cities:[]}),[A,k]=(0,a.useState)(!1),[$,S]=(0,a.useState)(!0),{register:C,handleSubmit:z,setValue:M,formState:E,reset:B}=(0,Qe.mN)(),{response:D,isLoading:T,refetch:R}=(0,Yn.w)({branch_id:_,onSuccess:()=>{}});(0,a.useEffect)((()=>{if(!T&&_){const{name:i,location:n,mapLink:a,phone_number:r,regions:o,is_online:t,whatsapp_number:d,has_delivery:s}=null===D||void 0===D?void 0:D.data;console.log(t),M("name",i),M("location",n),M("mapLink",a),M("phone_number",r),M("whatsapp_number",d);const l=(e=>Array.from(new Set(e.map((e=>{const i=On.flatMap((e=>e.Districts)).find((i=>i.id===e.district_id));return i?i.DistrictDescription:null})).filter(Boolean))))(o),c=(e=l,Array.from(new Set(On.filter((i=>i.Districts.some((i=>e.includes(i.DistrictDescription))))).map((e=>e.GovernorateDescription)))));M("regions",o),M("is_online",t),M("has_delivery",s),k(t),S(s),w({governorates:c,districts:l,cities:o.map((e=>{let{district_id:i,...n}=e;return n}))})}var e}),[T,null===D||void 0===D?void 0:D.data]);const{handleApiCall:L,isPending:H}=Nn({onSuccess:()=>{B({name:null,location:null,mapLink:null,phone_number:null,whatsapp_number:null}),b(),f(!1)}}),{handleApiCall:q,isPending:I}=Kn({onSuccess:()=>{v(null),B({name:null,location:null,mapLink:null,phone_number:null,whatsapp_number:null}),b(),f(!1)}});return(0,xe.jsx)(xe.Fragment,{children:!T&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(qn,{children:[(0,xe.jsx)(Hn,{onClick:()=>(B({name:null,location:null,mapLink:null,phone_number:null}),v(null),void f(!1))}),(0,xe.jsx)(He.A,{label:"Name",name:"name",variant:"outlined",...C("name"),error:!(0,Ze.isEmpty)(null===E||void 0===E||null===(i=E.errors)||void 0===i?void 0:i.name),helperText:!(0,Ze.isEmpty)(E.errors.link)&&(null===E||void 0===E||null===(n=E.errors)||void 0===n||null===(r=n.name)||void 0===r?void 0:r.message)}),(0,xe.jsx)(He.A,{label:"PhoneNumber",name:"phone_number",variant:"outlined",...C("phone_number",{pattern:{value:/^(\d+\s)*\d+$/,message:"Invalid phone number format."}}),error:!(0,Ze.isEmpty)(null===E||void 0===E||null===(o=E.errors)||void 0===o?void 0:o.phone_number),helperText:!(0,Ze.isEmpty)(E.errors.phone_number)&&(null===E||void 0===E||null===(t=E.errors)||void 0===t||null===(d=t.phone_number)||void 0===d?void 0:d.message)}),(0,xe.jsx)(He.A,{label:"WhatsappNumber",name:"whatsapp_number",variant:"outlined",...C("whatsapp_number",{pattern:{value:/^(\d+\s)*\d+$/,message:"Invalid phone number format."}}),error:!(0,Ze.isEmpty)(null===E||void 0===E||null===(s=E.errors)||void 0===s?void 0:s.whatsapp_number),helperText:!(0,Ze.isEmpty)(E.errors.whatsapp_number)&&(null===E||void 0===E||null===(l=E.errors)||void 0===l||null===(c=l.whatsapp_number)||void 0===c?void 0:c.message)}),(0,xe.jsx)(He.A,{label:"Location",variant:"outlined",name:"location",...C("location"),error:!(0,Ze.isEmpty)(null===E||void 0===E||null===(g=E.errors)||void 0===g?void 0:g.location),helperText:!(0,Ze.isEmpty)(E.errors.location)&&(null===E||void 0===E||null===(m=E.errors)||void 0===m||null===(p=m.location)||void 0===p?void 0:p.message)}),(0,xe.jsx)(He.A,{label:"Maps",variant:"outlined",name:"mapLink",...C("mapLink"),error:!(0,Ze.isEmpty)(null===E||void 0===E||null===(u=E.errors)||void 0===u?void 0:u.mapLink),helperText:!(0,Ze.isEmpty)(E.errors.mapLink)&&(null===E||void 0===E||null===(h=E.errors)||void 0===h||null===(x=h.mapLink)||void 0===x?void 0:x.message)}),!T&&(0,xe.jsx)(Vn,{location:j,setLocation:w,register:C}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Shop Type"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:A,onChange:e=>{k(!A)}}),label:"Online Shop"})]}),(0,xe.jsxs)(Ie.A,{component:"fieldset",children:[(0,xe.jsx)(Ke.A,{component:"legend",children:"Has Delivery"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:$,onChange:e=>{S(!$)}}),label:"Has Delivery"})]}),(0,xe.jsx)(ni.A,{loading:H||I,onClick:()=>{z((e=>{const i={...e,restaurant_id:y.restaurant_id,regions:j.cities.map((e=>e.id)),is_online:A,has_delivery:$};_?q(_,i):L(i)}))()},style:{backgroundColor:"turquoise",color:"white",width:"150px",height:"40px"},children:_?"Edit Branch":"Add Branch"})]}),(0,xe.jsx)(In,{children:"Note: When listing multiple phone numbers, please separate each with a single space."})]})})}const Un=e=>{let{onSuccess:i,restaurant_id:n}=e;const{error:a,isLoading:o,status:t,data:d,refetch:s}=(0,ai.I)({queryFn:()=>(async e=>{try{const i=(0,Je.uV)(e);return await r.A.get(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(n),retry:!1,queryKey:[`branches-${n}`],onSuccess:i});return{error:a,isLoading:o,status:t,response:d,refetch:s}},Xn=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:o}=(0,We.n)({mutationFn:e=>(async e=>{try{const i=(0,Je.z3)(e);return await r.A.delete(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(n){throw n}})(e),onSuccess:i});return{isPending:o,error:n,handleApiCall:e=>a(e)}};function ea(e){let{isOpen:i,setIsOpen:n,selectedIdForAction:r,refetchBranches:o,setSelectedIdForAction:t}=e;const{isPending:d,handleApiCall:s}=Xn({onSuccess:()=>{o(),t(null),n(!1)}}),l=()=>{n(!1)};return(0,xe.jsx)(a.Fragment,{children:(0,xe.jsxs)(hn.A,{open:i,onClose:l,children:[(0,xe.jsx)(yn.A,{children:"Delete Branch"}),(0,xe.jsx)(fn.A,{children:(0,xe.jsx)(bn.A,{children:"Are you sure you want to delete this Branch ?"})}),(0,xe.jsxs)(xn.A,{children:[(0,xe.jsx)(Di.A,{onClick:l,children:"Cancel"}),(0,xe.jsx)(ni.A,{onClick:()=>s(r),loading:d,children:"Delete"})]})]})})}function ia(){const[e,i]=(0,a.useState)(!1),[n,r]=(0,a.useState)(!1),[o,t]=(0,a.useState)(null),[d,s]=(0,a.useState)([]),l=(0,ue.getCookie)("userInfo")||"{}",[c,g]=(0,a.useState)(JSON.parse(l)),{response:m,refetch:p,isLoading:u}=Un({onSuccess:()=>{},restaurant_id:c.restaurant_id}),h=()=>{p().then((e=>{let{data:{data:i}}=e;return s(i)}))};return(0,a.useEffect)((()=>{u||s(null===m||void 0===m?void 0:m.data)}),[u]),(0,xe.jsx)(xe.Fragment,{children:e?(0,xe.jsx)(Zn,{setShowAddComponent:i,refetchBranches:h,userInformation:c,selectedIdForAction:o,setSelectedIdForAction:t}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(ea,{selectedIdForAction:o,isOpen:n,setIsOpen:r,refetchBranches:h,setSelectedIdForAction:t}),(0,xe.jsx)(Rn,{onClick:()=>i(!0),children:"Add Branch"}),(0,xe.jsx)(Cn,{children:(0,xe.jsxs)(zn,{children:[(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Mn,{children:"Name"}),(0,xe.jsx)(Mn,{children:"Locations"}),(0,xe.jsx)(Mn,{children:"PhoneNumber"}),(0,xe.jsx)(Mn,{children:"Maps Link"}),(0,xe.jsx)(Mn,{children:"Actions"})]})}),(0,xe.jsx)("tbody",{children:null===d||void 0===d?void 0:d.map((e=>(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(En,{children:e.name}),(0,xe.jsx)(En,{children:e.location}),(0,xe.jsx)(En,{children:e.phone_number}),(0,xe.jsx)(En,{children:(0,xe.jsx)("a",{href:"#",children:e.mapLink})}),(0,xe.jsx)(En,{children:(0,xe.jsxs)(Bn,{children:[(0,xe.jsx)(Tn,{onClick:()=>(async e=>{t(e.id),i(!0)})(e)}),(0,xe.jsx)(Dn,{onClick:()=>{t(e.id),r(!0)}})]})})]},e.id)))})]})})]})})}const na=t.Jn.mainColor,aa=o.Ay.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: #ffffff;
  border-radius: 14px;
  margin-top: 16px;
  min-height: 60vh;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;
`,ra=o.Ay.span`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 4px;
`,oa=o.Ay.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin-top: 20px;
`,ta=o.Ay.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 420px;
`,da=o.Ay.th`
  border-bottom: 2px solid #e2e8f0;
  padding: 10px 12px;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  background: #f8fafc;
  white-space: nowrap;
`,sa=o.Ay.td`
  border-bottom: 1px solid #f1f5f9;
  padding: 10px 12px;
  font-size: 14px;
  color: #334155;
`,la=o.Ay.div`
  display: flex;
  gap: 10px;
  align-items: center;
`,ca=(0,o.Ay)(Y.b6i)`
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: #ef4444; }
`,ga=(0,o.Ay)(Y.$Sw)`
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: ${na}; }
`,ma=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${na};
  margin-top: 20px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.15s, transform 0.15s;
  box-shadow: 0 3px 10px ${na}40;

  &:hover  { filter: brightness(1.1); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
    font-size: 13px;
  }
`,pa=o.Ay.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
  padding: 16px;
`,ua=o.Ay.div`
  background: white;
  padding: 24px;
  border-radius: 16px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);

  @media (max-width: ${t.L8.sm}px) {
    padding: 18px 16px;
    border-radius: 14px;
  }
`,ha=o.Ay.h3`
  margin: 0 0 18px 0;
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
`,xa=o.Ay.div`
  margin-bottom: 14px;
`,fa=o.Ay.label`
  display: block;
  font-size: 13px;
  margin-bottom: 6px;
  font-weight: 600;
  color: #475569;
`,ba=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 4px;
`,ya=o.Ay.input`
  width: 130px;
  padding: 8px 10px;
  font-size: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: ${na};
    box-shadow: 0 0 0 3px ${na}20;
  }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
  }
`,_a=o.Ay.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;

  @media (max-width: ${t.L8.sm}px) {
    flex-direction: column;
  }
`,va=o.Ay.button`
  flex: 1;
  padding: 10px 16px;
  background: ${na};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: filter 0.15s;

  &:hover { filter: brightness(1.1); }
`,ja=o.Ay.button`
  flex: 1;
  padding: 10px 16px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #475569;
  transition: background 0.15s;

  &:hover { background: #e2e8f0; }
`,wa=e=>{let{restaurant_id:i,enabled:n=!0}=e;const{data:a,refetch:o,isLoading:t}=(0,ai.I)({queryKey:["working-hours",i],queryFn:()=>(async e=>await r.A.get((0,Je.Bc)(e),{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}))(i),enabled:!!i&&n});return{response:Array.isArray(null===a||void 0===a?void 0:a.data)?a.data:[],refetch:o,isLoading:t}},Aa=async e=>await r.A.post(Je.Gt,e,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}),ka=e=>{let{restaurant_id:i,onSuccess:n}=e;const a=(0,si.jE)(),{mutate:r}=(0,We.n)({mutationFn:Aa,onSuccess:()=>{a.invalidateQueries({queryKey:["working-hours",i]}),null===n||void 0===n||n()}});return{mutate:r}},$a=async e=>{let{id:i,...n}=e;return await r.A.put((0,Je.ib)(i),n,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})},Sa=e=>{let{restaurant_id:i,onSuccess:n}=e;const a=(0,si.jE)(),{mutate:r}=(0,We.n)({mutationFn:$a,onSuccess:()=>{a.invalidateQueries({queryKey:["working-hours",i]}),null===n||void 0===n||n()}});return{mutate:r}},Ca=async e=>await r.A.delete((0,Je.Wi)(e),{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}),za=e=>{let{restaurant_id:i,onSuccess:n}=e;const a=(0,si.jE)(),{mutate:r}=(0,We.n)({mutationFn:Ca,onSuccess:()=>{a.invalidateQueries({queryKey:["working-hours",i]}),null===n||void 0===n||n()}});return{mutate:r}},Ma=[{key:"monday",label:"Mon"},{key:"tuesday",label:"Tue"},{key:"wednesday",label:"Wed"},{key:"thursday",label:"Thu"},{key:"friday",label:"Fri"},{key:"saturday",label:"Sat"},{key:"sunday",label:"Sun"}];function Ea(e){if(!e)return"\u2014";return e.split(",").map((e=>e.trim().toLowerCase())).map((e=>{var i;return(null===(i=Ma.find((i=>i.key===e)))||void 0===i?void 0:i.label)||e})).join(", ")}function Ba(e){if(!e)return"\u2014";const i=String(e);return i.length<=5?i:i.slice(0,5)}function Da(){const e=(0,ue.getCookie)("userInfo")||"{}",i=JSON.parse(e),n=null===i||void 0===i?void 0:i.restaurant_id,{response:r=[],refetch:o,isLoading:t}=wa({restaurant_id:n}),{mutate:d}=ka({restaurant_id:n,onSuccess:()=>o()}),{mutate:s}=Sa({restaurant_id:n,onSuccess:()=>o()}),{mutate:l}=za({restaurant_id:n,onSuccess:()=>o()}),[c,g]=(0,a.useState)(!1),[m,p]=(0,a.useState)(null),[u,h]=(0,a.useState)([]),[x,f]=(0,a.useState)("09:00"),[b,y]=(0,a.useState)("18:00"),_=Array.isArray(r)?r:[];return(0,xe.jsxs)(aa,{children:[(0,xe.jsx)(ra,{children:"Working Hours"}),(0,xe.jsx)("p",{style:{marginTop:8,color:"#64748b",fontSize:13,lineHeight:1.5},children:"Add schedules with multiple weekdays sharing the same hours (e.g. Mon\u2013Fri 9AM\u20136PM)."}),(0,xe.jsx)(ma,{onClick:()=>{p(null),h([]),f("09:00"),y("18:00"),g(!0)},children:"Add schedule"}),t?(0,xe.jsx)("p",{style:{marginTop:16,color:"#64748b",fontSize:14},children:"Loading\u2026"}):(0,xe.jsx)(oa,{children:(0,xe.jsxs)(ta,{children:[(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(da,{children:"Days"}),(0,xe.jsx)(da,{children:"Start"}),(0,xe.jsx)(da,{children:"End"}),(0,xe.jsx)(da,{children:"Actions"})]})}),(0,xe.jsx)("tbody",{children:0===_.length?(0,xe.jsx)("tr",{children:(0,xe.jsx)(sa,{colSpan:4,style:{color:"#94a3b8"},children:"No working hours set. Add a schedule above."})}):_.map((e=>(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(sa,{children:Ea(e.days)}),(0,xe.jsx)(sa,{children:Ba(e.start_time)}),(0,xe.jsx)(sa,{children:Ba(e.end_time)}),(0,xe.jsx)(sa,{children:(0,xe.jsxs)(la,{children:[(0,xe.jsx)(ga,{onClick:()=>(e=>{p(e.id),h(e.days?e.days.split(",").map((e=>e.trim().toLowerCase())):[]),f(Ba(e.start_time)||"09:00"),y(Ba(e.end_time)||"18:00"),g(!0)})(e)}),(0,xe.jsx)(ca,{onClick:()=>{return i=e.id,void(window.confirm("Delete this schedule?")&&l(i));var i}})]})})]},e.id)))})]})}),c&&(0,xe.jsx)(pa,{onClick:()=>g(!1),children:(0,xe.jsxs)(ua,{onClick:e=>e.stopPropagation(),children:[(0,xe.jsx)(ha,{children:m?"Edit schedule":"Add schedule"}),(0,xe.jsxs)("form",{onSubmit:e=>{e.preventDefault();const i=u.join(",");i&&(m?s({id:m,days:i,start_time:x,end_time:b}):d({restaurant_id:n,days:i,start_time:x,end_time:b}),g(!1))},children:[(0,xe.jsxs)(xa,{children:[(0,xe.jsx)(fa,{children:"Weekdays (multiple select)"}),(0,xe.jsx)(ba,{children:Ma.map((e=>{let{key:i,label:n}=e;return(0,xe.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:4},children:[(0,xe.jsx)("input",{type:"checkbox",checked:u.includes(i),onChange:()=>(e=>{h((i=>i.includes(e)?i.filter((i=>i!==e)):[...i,e]))})(i)}),n]},i)}))})]}),(0,xe.jsxs)(xa,{children:[(0,xe.jsx)(fa,{children:"Start time"}),(0,xe.jsx)(ya,{type:"time",value:x,onChange:e=>f(e.target.value),required:!0})]}),(0,xe.jsxs)(xa,{children:[(0,xe.jsx)(fa,{children:"End time"}),(0,xe.jsx)(ya,{type:"time",value:b,onChange:e=>y(e.target.value),required:!0})]}),(0,xe.jsxs)(_a,{children:[(0,xe.jsx)(va,{type:"submit",children:"Save"}),(0,xe.jsx)(ja,{type:"button",onClick:()=>g(!1),children:"Cancel"})]})]})]})})]})}const Ta=t.Jn.mainColor,Ra=(o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 14px;
  margin-top: 16px;
  min-height: 60vh;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;
`,o.Ay.span`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 4px;
`,o.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 24px;
  position: relative;
  padding-top: 40px;

  @media (max-width: ${t.L8.sm}px) {
    flex-direction: column;
    align-items: stretch;
    padding-top: 32px;
  }
`),La=o.Ay.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin-top: 20px;
`,Ha=o.Ay.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 400px;
`,qa=o.Ay.th`
  border-bottom: 2px solid #e2e8f0;
  padding: 10px 12px;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  background: #f8fafc;
  white-space: nowrap;
`,Ia=o.Ay.td`
  border-bottom: 1px solid #f1f5f9;
  padding: 10px 12px;
  font-size: 14px;
  color: #334155;
`,Fa=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`,Na=(0,o.Ay)(Y.b6i)`
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: #ef4444; }
`,Ka=(0,o.Ay)(Y.$Sw)`
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: ${Ta}; }
`,Pa=(0,o.Ay)(Y._Dy)`
  position: absolute;
  left: 0;
  top: 0;
  font-size: 22px;
  cursor: pointer;
  color: #64748b;
  transition: color 0.15s;
  &:hover { color: ${Ta}; }
`,Oa=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  outline: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${Ta};
  margin-top: 16px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.15s, transform 0.15s;
  box-shadow: 0 3px 10px ${Ta}40;

  &:hover  { filter: brightness(1.1); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
    font-size: 13px;
    margin-top: 10px;
  }
`,Qa=o.Ay.span`
  font-size: 12px;
  margin-top: 20px;
  font-weight: 600;
  color: #475569;
  line-height: 1.5;
  width: 100%;
  max-width: 480px;

  @media (max-width: ${t.L8.sm}px) {
    max-width: 100%;
    font-size: 11px;
  }
`,Ja=async e=>{try{const i=Je.pw;return await r.A.post(i,e,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(i){throw i}},Wa=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:r}=(0,We.n)({mutationFn:Ja,onSuccess:i});return{isPending:r,error:n,handleApiCall:e=>a(e)}},Ga=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:o}=(0,We.n)({mutationFn:e=>(async(e,i)=>{try{const n=(0,Je.gR)(e);return await r.A.put(n,i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(n){throw n}})(e[0],e[1]),onSuccess:i});return{isPending:o,error:n,handleApiCall:(e,i)=>a([e,i])}};function Va(e){var i,n,r,o,t;let{setShowAddComponent:d,selectedMedia:s,setSelectedMedia:l,refetchMedia:c,userInformation:g,media:m}=e;const{register:p,handleSubmit:u,setValue:h,formState:x}=(0,Qe.mN)(),{handleApiCall:f,isPending:b}=Wa({onSuccess:()=>{l(null),c(),d(!1)}}),{handleApiCall:y,isPending:_}=Ga({onSuccess:()=>{l(null),c(),d(!1)}});(0,a.useEffect)((()=>{if(s){const{platform:e,link:i}=s;h("platform",e),h("link",i)}}),[]);const v=e=>(0,Ze.isEmpty)(s)&&m.some((i=>{let{platform:n}=i;return n===e}));return(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(Ra,{children:[(0,xe.jsx)(Pa,{onClick:()=>(l(null),void d(!1))}),(0,xe.jsx)(qe.A,{sx:{minWidth:120},children:(0,xe.jsxs)(Ie.A,{fullWidth:!0,children:[(0,xe.jsx)(R.A,{children:"Media"}),(0,xe.jsxs)(T.A,{readOnly:s,...p("platform",{required:"Required"}),label:"platform",defaultValue:null===s||void 0===s?void 0:s.platform,error:!(0,Ze.isEmpty)(null===x||void 0===x||null===(i=x.errors)||void 0===i?void 0:i.platform),children:[!v("Instagram")&&(0,xe.jsx)(Fe.A,{value:"Instagram",children:"Instagram"}),!v("Facebook")&&(0,xe.jsx)(Fe.A,{value:"Facebook",children:"Facebook"}),!v("Tiktok")&&(0,xe.jsx)(Fe.A,{value:"Tiktok",children:"Tiktok"}),(0,xe.jsx)(Fe.A,{value:"Whatsapp",children:"Whatsapp"})]}),!(0,Ze.isEmpty)(null===x||void 0===x||null===(n=x.errors)||void 0===n?void 0:n.platform)&&(0,xe.jsx)(Ne.A,{style:{color:"#d64241"},children:"Required field"})]})}),(0,xe.jsx)(He.A,{label:"Link",name:"link",variant:"outlined",...p("link",{required:"Required"}),error:!(0,Ze.isEmpty)(null===x||void 0===x||null===(r=x.errors)||void 0===r?void 0:r.link),helperText:!(0,Ze.isEmpty)(x.errors.link)&&(null===x||void 0===x||null===(o=x.errors)||void 0===o||null===(t=o.link)||void 0===t?void 0:t.message)}),(0,xe.jsx)(ni.A,{onClick:()=>{u((e=>{const i={...e,restaurant_id:g.restaurant_id};s?y(s.id,i):f(i)}))()},loading:b,style:{backgroundColor:"turquoise",color:"white",width:"150px",height:"40px"},children:s?"Edit Media":"Add Media"})]}),(0,xe.jsx)(Qa,{children:"Note: Media links should follow the format: www.instagram.com/..."})]})}const Ya=e=>{let{onSuccess:i,restaurant_id:n}=e;const{error:a,isLoading:o,status:t,data:d,refetch:s}=(0,ai.I)({queryFn:()=>(async e=>{try{const i=(0,Je.u$)(e);return await r.A.get(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(n),retry:!1,queryKey:[`media-${n}`],onSuccess:i});return{error:a,isLoading:o,status:t,response:d,refetch:s}},Za=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:o}=(0,We.n)({mutationFn:e=>(async e=>{try{const i=(0,Je.l1)(e);return await r.A.delete(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(n){throw n}})(e),onSuccess:i});return{isPending:o,error:n,handleApiCall:e=>a(e)}};function Ua(e){let{isOpen:i,setIsOpen:n,selectedIdForAction:r,refetchMedia:o,setSelectedIdFroAction:t}=e;const{isPending:d,handleApiCall:s}=Za({onSuccess:()=>{o(),n(!1),t(null)}}),l=()=>{n(!1)};return(0,xe.jsx)(a.Fragment,{children:(0,xe.jsxs)(hn.A,{open:i,onClose:l,children:[(0,xe.jsx)(yn.A,{children:"Delete Media"}),(0,xe.jsx)(fn.A,{children:(0,xe.jsx)(bn.A,{children:"Are you sure you want to delete this Media ?"})}),(0,xe.jsxs)(xn.A,{children:[(0,xe.jsx)(Di.A,{onClick:l,children:"Cancel"}),(0,xe.jsx)(ni.A,{onClick:()=>s(r),loading:d,children:"Delete"})]})]})})}function Xa(){const[e,i]=(0,a.useState)(!1),[n,r]=(0,a.useState)(!1),[o,t]=(0,a.useState)(!1),[d,s]=(0,a.useState)(null),[l,c]=(0,a.useState)([]),g=(0,ue.getCookie)("userInfo")||"{}",[m,p]=(0,a.useState)(JSON.parse(g)),{refetch:u,response:h,isLoading:x}=Ya({onSuccess:()=>{},restaurant_id:m.restaurant_id}),f=()=>{u().then((e=>{let{data:{data:i}}=e;return c(i)}))};return(0,a.useEffect)((()=>{x||c(null===h||void 0===h?void 0:h.data)}),[x]),(0,xe.jsx)(xe.Fragment,{children:e?(0,xe.jsx)(Va,{setShowAddComponent:i,selectedMedia:d,setSelectedMedia:s,refetchMedia:f,userInformation:m,media:l}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(Ua,{isOpen:n,setIsOpen:r,refetchMedia:f,selectedIdForAction:o,setSelectedIdFroAction:t}),(0,xe.jsx)(Oa,{onClick:()=>i(!0),children:"Add Media"}),(0,xe.jsx)(La,{children:(0,xe.jsxs)(Ha,{children:[(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(qa,{children:"Name"}),(0,xe.jsx)(qa,{children:"Link"}),(0,xe.jsx)(qa,{children:"Actions"})]})}),(0,xe.jsx)("tbody",{children:null===l||void 0===l?void 0:l.map((e=>(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Ia,{children:e.platform}),(0,xe.jsx)(Ia,{children:(0,xe.jsx)("a",{href:"#",children:e.link})}),(0,xe.jsx)(Ia,{children:(0,xe.jsxs)(Fa,{children:[(0,xe.jsx)(Ka,{onClick:()=>(e=>{s(e),i(!0)})(e)}),(0,xe.jsx)(Na,{onClick:()=>{t(e.id),r(!0)}})]})})]},e.id)))})]})})]})})}const er=t.Jn.mainColor,ir=o.Ay.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 560px;
  background-color: #ffffff;
  border-radius: 16px;
  margin-top: 16px;
  padding: 24px 24px 28px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
  border: 1px solid ${"rgba(148, 163, 184, 0.22)"};
  box-sizing: border-box;
  gap: 20px;

  @media (max-width: ${t.L8.sm}px) {
    padding: 18px 16px 22px;
    max-width: 100%;
  }
`,nr=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,ar=o.Ay.h2`
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.02em;
`,rr=o.Ay.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #64748b;
  max-width: 32rem;
`,or=o.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  padding: 24px 20px;
  border-radius: 14px;
  border: 2px dashed rgba(148, 163, 184, 0.45);
  background: linear-gradient(
    180deg,
    rgba(94, 171, 177, 0.06) 0%,
    rgba(248, 250, 252, 0.9) 100%
  );
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: rgba(94, 171, 177, 0.45);
  }
`,tr=o.Ay.img`
  max-width: 100%;
  max-height: 120px;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.12);
`,dr=o.Ay.div`
  text-align: center;
  color: #94a3b8;
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.5;
  max-width: 260px;
`,sr=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`,lr=o.Ay.input`
  display: none;
`,cr=o.Ay.div`
  margin: 0;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(94, 171, 177, 0.08);
  border: 1px solid rgba(94, 171, 177, 0.2);
  font-size: 0.8125rem;
  line-height: 1.55;
  color: #475569;
`,gr=o.Ay.strong`
  display: block;
  margin-bottom: 6px;
  color: #334155;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`,mr=o.Ay.span`
  font-size: 0.8125rem;
  color: #dc2626;
  font-weight: 500;
`,pr=o.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.875rem;
  color: #fff;
  background: linear-gradient(135deg, ${er} 0%, #4a9499 100%);
  box-shadow: 0 4px 14px rgba(94, 171, 177, 0.35);
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(94, 171, 177, 0.42);
  }

  &:active {
    transform: translateY(0);
  }
`,ur=e=>{let{onSuccess:i,basePath:n}=e;const{error:a,mutate:o,isPending:t}=(0,We.n)({mutationFn:e=>async function(e,i){const n=`https://api.menugic.com${arguments.length>2&&void 0!==arguments[2]?arguments[2]:"/restaurants"}/logo/${e}`,a=new FormData;return a.append("file",i.file),await r.A.put(n,a,{headers:{"Content-Type":"multipart/form-data",Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}(e[0],e[1],n),onSuccess:i});return{isPending:t,error:a,handleApiCall:(e,i)=>o([e,i])}},hr=e=>{let{onSuccess:i,name:n}=e;const{isLoading:a,data:o}=(0,ai.I)({queryFn:()=>(async e=>{try{const i=(0,Je.tC)(e);return await r.A.get(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(i){throw i}})(n),onSuccess:i,queryKey:[n]});return{isLoading:a,response:o}},xr="https://storage.googleapis.com/menugic-images/";function fr(e){let{setSection:i}=e;const n=(0,a.useRef)(null),[r,o]=(0,a.useState)(null),[t,d]=(0,a.useState)(null),[l,c]=(0,a.useState)(null),g=(0,ue.getCookie)("userInfo")||"{}",[m]=(0,a.useState)(JSON.parse(g)),{handleApiCall:p,isPending:u}=ur({onSuccess:()=>{o(null),c(null),i("Products")}}),{isLoading:h,response:x}=hr({onSuccess:()=>{},name:null===m||void 0===m?void 0:m.restaurant_name});(0,a.useEffect)((()=>{if(h||null===x||void 0===x||!x.data)return;const e=x.data.logoURL;c(e?`${xr}${e}`:null)}),[h,null===x||void 0===x?void 0:x.data]);const f=Boolean(l);return(0,xe.jsxs)(ir,{children:[(0,xe.jsxs)(nr,{children:[(0,xe.jsx)(ar,{children:"Restaurant logo"}),(0,xe.jsx)(rr,{children:"This appears in your menu header and share previews. Use a clear, horizontal mark for best results on all devices."})]}),(0,xe.jsx)(or,{children:f?(0,xe.jsx)(tr,{src:l,alt:"Restaurant logo preview"}):(0,xe.jsx)(dr,{children:"No logo yet. Choose a PNG, JPG, or SVG up to 20\xa0MB."})}),(0,xe.jsx)(lr,{type:"file",accept:"image/png,image/jpeg,image/jpg,image/svg+xml,image/webp",ref:n,onChange:async e=>{let{target:i}=e;const n=i.files[0];i.value=null,n&&((0,Mi.zE)(n)?d(Mi.l3):(d(null),c(URL.createObjectURL(n)),o(await(0,Mi.DD)(n,{maxSizeMB:1,maxWidthOrHeight:1024}))))}}),(0,xe.jsxs)(sr,{children:[(0,xe.jsxs)(pr,{type:"button",onClick:()=>{var e;null===(e=n.current)||void 0===e||e.click()},children:[(0,xe.jsx)(s.LEk,{size:20}),f&&!r?"Replace logo":"Choose image"]}),r&&(0,xe.jsx)(ni.A,{variant:"contained",loading:u,onClick:()=>p(m.restaurant_id,{file:r}),sx:{textTransform:"none",fontWeight:600,borderRadius:"10px",px:2.5,boxShadow:"0 4px 14px rgba(94, 171, 177, 0.35)",background:"linear-gradient(135deg, #5eabb1 0%, #4a9499 100%)","&:hover":{background:"linear-gradient(135deg, #4f9ea4 0%, #3d858a 100%)"}},children:"Save logo"}),r&&(0,xe.jsx)(Di.A,{variant:"outlined",color:"inherit",onClick:()=>{var e;o(null),d(null);const i=null===x||void 0===x||null===(e=x.data)||void 0===e?void 0:e.logoURL;c(i?`${xr}${i}`:null)},sx:{textTransform:"none",fontWeight:600,borderRadius:"10px",borderColor:"rgba(148, 163, 184, 0.55)",color:"#64748b"},children:"Discard upload"})]}),t&&(0,xe.jsx)(mr,{children:t}),(0,xe.jsxs)(cr,{children:[(0,xe.jsx)(gr,{children:"Recommended"}),"Horizontal layout works best. Prefer SVG or PNG with roughly 80\xd750px logical size for crisp menus; avoid very tall logos so the header stays balanced."]})]})}var br=n(56621);const yr=t.Jn.mainColor,_r=o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 14px;
  margin-top: 16px;
  min-height: 60vh;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;
`;(0,o.Ay)(Y._Dy)`
  font-size: 22px;
  cursor: pointer;
  color: #64748b;
  margin-bottom: 12px;
  transition: color 0.15s;
  &:hover { color: ${yr}; }
`,o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  outline: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${yr};
  margin-top: 20px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.15s, transform 0.15s;
  box-shadow: 0 3px 10px ${yr}40;

  &:hover  { filter: brightness(1.1); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
    font-size: 13px;
  }
`;function vr(e){let{userInformation:i}=e;return(0,xe.jsx)(_r,{children:(0,xe.jsx)("div",{style:{width:"100%"},children:(0,xe.jsx)(br.Ay,{slug:null===i||void 0===i?void 0:i.restaurant_name,kinds:["menu","loyalty"]})})})}const jr=t.Jn.mainColor,wr=o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 14px;
  margin-top: 16px;
  min-height: 60vh;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;
`,Ar=o.Ay.span`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 4px;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 16px;
  }
`,kr=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  outline: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${jr};
  margin-top: 20px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.2s, transform 0.15s;
  box-shadow: 0 3px 10px ${jr}40;

  &:hover:not(:disabled) {
    filter: brightness(1.1);
    transform: translateY(-1px);
  }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
    font-size: 13px;
  }
`,$r=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 24px;
  width: 100%;

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
`,Sr=o.Ay.div`
  position: relative;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.07);
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
  }
`,Cr=o.Ay.img`
  width: 100%;
  height: 190px;
  object-fit: cover;
  display: block;

  @media (max-width: ${t.L8.sm}px) {
    height: 130px;
  }
`,zr=o.Ay.input`
  width: calc(100% - 20px);
  padding: 8px;
  margin: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: ${jr};
    box-shadow: 0 0 0 3px ${jr}20;
  }
`,Mr=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 10px;
  border-top: 1px solid #f1f5f9;
`,Er=(0,o.Ay)(Y.$Sw)`
  cursor: pointer;
  font-size: 22px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: ${jr}; }
`,Br=(0,o.Ay)(Y.b6i)`
  cursor: pointer;
  font-size: 22px;
  color: #94a3b8;
  transition: color 0.15s;
  &:hover { color: #ef4444; }
`,Dr=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 20px;
  height: 40px;
  outline: none;
  border: 1.5px solid ${jr};
  color: ${jr};
  cursor: pointer;
  border-radius: 8px;
  background-color: white;
  margin-top: 20px;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${jr};
    color: white;
  }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
  }
`,Tr=o.Ay.input`
  display: none;
`,Rr=o.Ay.img`
  max-width: 100%;
  max-height: 360px;
  margin-top: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`,Lr=o.Ay.span`
  color: #ef4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`,Hr=o.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,qr=o.Ay.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: ${jr};
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 20px;
  transition: opacity 0.15s;

  &:hover { opacity: 0.75; }
`,Ir=o.Ay.h2`
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #0f172a;
`,Fr=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 24px;
  height: 42px;
  outline: none;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 8px;
  background-color: ${jr};
  margin-top: 16px;
  font-weight: 600;
  font-size: 14px;
  transition: filter 0.15s, transform 0.15s;
  box-shadow: 0 3px 10px ${jr}40;

  &:hover  { filter: brightness(1.1); transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    justify-content: center;
  }
`,Nr=o.Ay.span`
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
  margin-top: 24px;
  display: block;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 15px;
  }
`,Kr=o.Ay.div`
  width: 100%;
  margin-bottom: 28px;
  padding-bottom: 28px;
  border-bottom: 1px solid #e2e8f0;
`,Pr=e=>{let{onSuccess:i,restaurant_id:n}=e;const{error:a,isLoading:o,status:t,data:d,refetch:s}=(0,ai.I)({queryFn:()=>(async e=>{try{const i=(0,Je.i7)(e);return await r.A.get(i)}catch(a){throw a}})(n),retry:!1,queryKey:[`slider-images-${n}`],onSuccess:i,enabled:!!n});return{error:a,isLoading:o,status:t,response:d,refetch:s}},Or=async e=>{try{const i=Je.aG,n=new FormData;n.append("restaurant_id",e.restaurant_id),n.append("priority",void 0!==e.priority?e.priority:0),n.append("type",void 0!==e.type&&null!==e.type?e.type:1),e.file&&n.append("file",e.file);return await r.A.post(i,n,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`,"Content-Type":"multipart/form-data"}})}catch(i){throw i}},Qr=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:r}=(0,We.n)({mutationFn:Or,onSuccess:i});return{isPending:r,error:n,handleApiCall:e=>a(e)}},Jr=async e=>{let{id:i,...n}=e;try{const e=(0,Je.lJ)(i),a=new FormData;void 0!==n.priority&&a.append("priority",n.priority),n.file&&a.append("file",n.file);return await r.A.put(e,a,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`,"Content-Type":"multipart/form-data"}})}catch(a){throw a}},Wr=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:r}=(0,We.n)({mutationFn:Jr,onSuccess:i});return{isPending:r,error:n,handleApiCall:e=>a(e)}},Gr=async e=>{try{const i=(0,Je.sy)(e);return await r.A.delete(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(i){throw i}},Vr=e=>{let{onSuccess:i}=e;const{error:n,mutate:a,isPending:r}=(0,We.n)({mutationFn:Gr,onSuccess:i});return{isPending:r,error:n,handleApiCall:e=>a(e)}};function Yr(){const[e,i]=(0,a.useState)([]),[n,r]=(0,a.useState)(null),[o,t]=(0,a.useState)(!1),[d,s]=(0,a.useState)(1),[l,c]=(0,a.useState)(null),[g,m]=(0,a.useState)(null),[p,u]=(0,a.useState)(null),[h,x]=(0,a.useState)(0),[f,b]=(0,a.useState)("Please upload image"),y=(0,a.useRef)(null),_=(0,ue.getCookie)("userInfo")||"{}",[v]=(0,a.useState)(JSON.parse(_)),{response:j,refetch:w,isLoading:A}=Pr({onSuccess:()=>{},restaurant_id:v.restaurant_id}),{handleApiCall:k,isPending:$}=Qr({onSuccess:()=>{di.oR.success("Image added successfully"),B(),E()},onError:e=>{var i,n;const a=(null===e||void 0===e||null===(i=e.response)||void 0===i||null===(n=i.data)||void 0===n?void 0:n.message)||"Failed to add image";di.oR.error(a)}}),{handleApiCall:S,isPending:C}=Wr({onSuccess:()=>{di.oR.success("Image updated successfully"),B(),E()},onError:()=>{di.oR.error("Failed to update image")}}),{handleApiCall:z,isPending:M}=Vr({onSuccess:()=>{di.oR.success("Image deleted successfully"),E()},onError:()=>{di.oR.error("Failed to delete image")}}),E=()=>{w().then((e=>{let{data:n}=e;const a=(null===n||void 0===n?void 0:n.data)||[];i(a.filter((e=>1===e.type||!e.type))),r(a.find((e=>2===e.type)))}))};(0,a.useEffect)((()=>{if(!A&&null!==j&&void 0!==j&&j.data){const e=j.data;i(e.filter((e=>1===e.type||!e.type))),r(e.find((e=>2===e.type)))}}),[A,j]);const B=()=>{t(!1),c(null),m(null),u(null),x(0),s(1),b("Please upload image")},D=e=>{c(e.id),x(e.priority||0),s(e.type||1),u(`https://storage.googleapis.com/menugic-images/${e.url}`),t(!0)},T=e=>{window.confirm("Are you sure you want to delete this image?")&&z(e)};return(0,xe.jsx)(wr,{children:o?(0,xe.jsxs)(Hr,{children:[(0,xe.jsx)(qr,{onClick:B,children:"\u2190 Back"}),(0,xe.jsxs)(Ir,{children:[l?"Edit":"Add"," ",2===d?"Homepage Cover":"Slider"," Image"]}),(0,xe.jsx)(Tr,{type:"file",accept:"image/*",ref:y,onChange:e=>{let{target:i}=e;if(i.files[0]){const e=i.files[0];if((0,Mi.zE)(e))return b(Mi.l3),void(i.value=null);b("Please upload image"),m(i.files[0]);const n=URL.createObjectURL(i.files[0]);u(n)}i.value=null}}),p?(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(Rr,{src:p,alt:"Preview"}),(0,xe.jsx)(Fr,{variant:"contained",color:"error",onClick:()=>{u(null),m(null)},children:"Remove Image"})]}):(0,xe.jsx)(Dr,{onClick:()=>{y.current.click()},children:"Upload Image"}),!p&&!g&&(0,xe.jsx)(Lr,{children:f}),1===d&&(0,xe.jsx)(He.A,{label:"Priority",type:"number",value:h,onChange:e=>x(e.target.value),style:{width:"100%",maxWidth:"300px",marginTop:"20px"},helperText:"Higher priority images appear first"}),(0,xe.jsxs)(ni.A,{variant:"contained",onClick:()=>{if(!l&&!g)return void di.oR.error("Please upload an image");const e={restaurant_id:v.restaurant_id,priority:parseInt(h)||0,type:d||1};g&&(e.file=g),l?S({id:l,...e}):k(e)},loading:$||C,style:{marginTop:"20px",width:"100%",maxWidth:"300px"},children:[l?"Update":"Add"," ",2===d?"Homepage Cover":"Slider"," Image"]})]}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(Kr,{children:[(0,xe.jsx)(Nr,{children:"Homepage Cover Image"}),n?(0,xe.jsxs)(Sr,{children:[(0,xe.jsx)(Cr,{src:`https://storage.googleapis.com/menugic-images/${n.url}`,alt:"Homepage Cover"}),(0,xe.jsxs)(Mr,{children:[(0,xe.jsx)(Er,{onClick:()=>{n&&D(n)}}),(0,xe.jsx)(Br,{onClick:()=>T(n.id)})]})]}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(kr,{onClick:()=>{n?di.oR.warning("Homepage cover image already exists. Please edit or delete it first."):(s(2),t(!0))},children:"Add Homepage Cover Image"}),(0,xe.jsx)("p",{style:{marginTop:"10px",color:"#666",fontSize:"14px"},children:"Upload one image to display at the top of your homepage"})]})]}),(0,xe.jsxs)("div",{style:{marginTop:"40px"},children:[(0,xe.jsx)(Ar,{children:"Slider Images (Maximum 8 images)"}),(0,xe.jsxs)(kr,{onClick:()=>{e.length>=8?di.oR.warning("Maximum 8 slider images allowed"):(s(1),t(!0))},disabled:e.length>=8,children:["Add Slider Image (",e.length,"/8)"]}),(0,xe.jsx)($r,{children:e.map((e=>(0,xe.jsxs)(Sr,{children:[(0,xe.jsx)(Cr,{src:`https://storage.googleapis.com/menugic-images/${e.url}`,alt:`Slider ${e.id}`}),(0,xe.jsx)(zr,{type:"number",value:e.priority||0,onChange:i=>{const n=parseInt(i.target.value)||0;S({id:e.id,priority:n})},placeholder:"Priority"}),(0,xe.jsxs)(Mr,{children:[(0,xe.jsx)(Er,{onClick:()=>D(e)}),(0,xe.jsx)(Br,{onClick:()=>T(e.id)})]})]},e.id)))}),0===e.length&&(0,xe.jsx)("p",{style:{marginTop:"20px",color:"#666"},children:"No slider images added yet. Add up to 8 images for your homepage slider."})]})]})})}var Zr=n(86127);const Ur=/[\u0600-\u06ff]/,Xr=()=>({key:Math.random().toString(36).slice(2),en_name:"",ar_name:"",fee:""});let eo=null;const io=()=>{if(!eo){const e=new Set;eo=[],On.forEach((i=>i.Districts.forEach((i=>(i.Cities||[]).forEach((i=>{const{en:n,ar:a}=(e=>{const[i,...n]=String(e).split(" - ");return{en:i.trim(),ar:n.join(" - ").trim()}})(i.region_name);n&&!e.has(i.region_name)&&(e.add(i.region_name),eo.push({en:n,ar:a,label:i.region_name}))}))))))}return eo},no=e=>{const i=[],n=[];return String(e||"").split(/\r?\n/).forEach((e=>{const a=e.trim();if(!a)return;const r=[...a.matchAll(/\d[\d,]*(?:\.\d+)?/g)];if(!r.length)return n.push(a);const o=Number(r[r.length-1][0].replace(/,/g,"")),t=a.slice(0,r[0].index).replace(/[|,;:$\t]+/g," ").replace(/\s+-\s*$/,"").replace(/\s+/g," ").trim();if(!t||!Number.isFinite(o))return n.push(a);const d=t.split(/\s+-\s+/);let s=d[0],l=d.slice(1).join(" - ");!l&&Ur.test(s)&&(l=s,s="");const c=io().find((e=>e.en.toLowerCase()===(s||"").toLowerCase()));i.push({...Xr(),en_name:s||l,ar_name:l||(c?c.ar:""),fee:String(o)})})),{rows:i,skipped:n}};function ao(e){let{userInformation:i}=e;const n=i&&i.restaurant_id,{response:r,isLoading:o}=Un({restaurant_id:n,onSuccess:()=>{}}),t=(0,a.useMemo)((()=>r&&r.data||[]),[r]),[d,s]=(0,a.useState)(null),[l,c]=(0,a.useState)([]),[g,m]=(0,a.useState)("[]"),[p,u]=(0,a.useState)("dollar"),[h,x]=(0,a.useState)(!1),[f,b]=(0,a.useState)(!1),[y,_]=(0,a.useState)(""),[v,j]=(0,a.useState)(""),[w,A]=(0,a.useState)(!1),[k,$]=(0,a.useState)(""),[S,C]=(0,a.useState)("");(0,a.useEffect)((()=>{!d&&t.length&&s(t[0].id)}),[t,d]),(0,a.useEffect)((()=>{if(!d)return;let e=!0;return x(!0),_(""),j(""),(0,Zr.Cw)(`/branches/${d}/delivery-zones`).then((i=>{if(!e)return;const n=(i.zones||[]).map((e=>ro(e,i.currency)));c(n),m(JSON.stringify(n.map(oo))),u(i.currency||"dollar")})).catch((i=>e&&_(i.message))).finally((()=>e&&x(!1))),()=>{e=!1}}),[d]);const z=Zr.UM[p]||Zr.UM.dollar,M=JSON.stringify(l.map(oo))!==g,E=(e,i)=>{j(""),c((n=>n.map((n=>n.key===e?{...n,...i}:n))))},B=(e,i)=>c((n=>{const a=n.slice(),r=e+i;return r<0||r>=a.length?n:([a[e],a[r]]=[a[r],a[e]],a)})),D=e=>{const{rows:i,skipped:n}=no(k);i.length?(c((n=>{if("replace"===e)return i;const a=new Set(n.map((e=>e.en_name.trim().toLowerCase())));return n.map((e=>{const n=i.find((i=>i.en_name.trim().toLowerCase()===e.en_name.trim().toLowerCase()));return n?{...e,fee:n.fee,ar_name:e.ar_name||n.ar_name}:e})).concat(i.filter((e=>!a.has(e.en_name.trim().toLowerCase()))))})),$(""),A(!1),C(n.length?`${i.length} areas added. Skipped ${n.length} line(s) without a price: ${n.slice(0,3).join(" \xb7 ")}`:`${i.length} areas added. Check them, then save.`),j("")):C('No lines with an area and a price were found. Use one area per line, price last, e.g. "Kleiat 1.70".')};return o?(0,xe.jsx)(to,{children:(0,xe.jsx)(Zr.y$,{})}):(0,xe.jsxs)(to,{children:[(0,xe.jsx)("datalist",{id:"lb-areas",children:io().map((e=>(0,xe.jsx)("option",{value:e.label},e.label)))}),(0,xe.jsxs)(so,{children:[(0,xe.jsx)(lo,{"aria-hidden":!0,children:(0,xe.jsx)(Ci.ZkT,{})}),(0,xe.jsxs)("div",{children:[(0,xe.jsx)(co,{children:"Delivery areas"}),(0,xe.jsxs)(Zr.QX,{children:["Customers ordering delivery pick their area, and its fee is added to the order total, the WhatsApp message and the receipt. Prices are in your menu currency (",z.symbol,")."]})]})]}),t.length?(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsxs)(go,{children:[t.length>1?(0,xe.jsxs)(po,{children:[(0,xe.jsx)("span",{children:"Branch"}),(0,xe.jsx)(Zr.l6,{value:d||"",onChange:e=>s(Number(e.target.value)),"aria-label":"Branch",children:t.map((e=>(0,xe.jsx)("option",{value:e.id,children:e.name||`Branch #${e.id}`},e.id)))})]}):(0,xe.jsxs)(Zr.QX,{children:[t[0].name||"Your branch"," \xb7 ",l.length," area",1===l.length?"":"s"]}),(0,xe.jsx)(mo,{}),(0,xe.jsxs)(Zr.$n,{$variant:"ghost",type:"button",onClick:()=>{A((e=>!e)),C("")},children:[(0,xe.jsx)(Ci.Lgm,{})," Paste a price list"]}),(0,xe.jsxs)(Zr.$n,{$variant:"ghost",type:"button",onClick:()=>c((e=>e.concat(Xr()))),children:[(0,xe.jsx)(Ci.OiG,{})," Add area"]})]}),w&&(0,xe.jsxs)(ho,{children:[(0,xe.jsxs)(Zr.QX,{$small:!0,children:["One area per line with its price last, for example ",(0,xe.jsx)("code",{children:"Kleiat 1.70"})," or ",(0,xe.jsx)("code",{children:"Faraya - \u0641\u0627\u0631\u064a\u0627, 7.80"}),". If a line has more than one price (L.L. and $), the last one is used."]}),(0,xe.jsx)(Zr.fs,{rows:7,value:k,onChange:e=>$(e.target.value),placeholder:"Kleiat 1.70\nRayfoun 1.70\nAachkout 2.80","aria-label":"Price list"}),(0,xe.jsxs)(uo,{children:[(0,xe.jsx)(Zr.$n,{type:"button",onClick:()=>D("add"),disabled:!k.trim(),children:"Add to the list"}),l.length>0&&(0,xe.jsx)(Zr.$n,{$variant:"ghost",type:"button",onClick:()=>D("replace"),disabled:!k.trim(),children:"Replace the list"}),(0,xe.jsx)(Zr.$n,{$variant:"link",type:"button",onClick:()=>A(!1),children:"Cancel"})]})]}),S&&(0,xe.jsx)(Zr.$T,{children:S}),h?(0,xe.jsx)(Zr.y$,{}):0===l.length?(0,xe.jsxs)(xo,{children:[(0,xe.jsx)("strong",{children:"No delivery areas yet"}),(0,xe.jsx)(Zr.QX,{children:"Delivery works as before, with no fee. Add the areas you deliver to, or paste your price list."})]}):(0,xe.jsx)(fo,{children:(0,xe.jsxs)(bo,{children:[(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)("th",{"aria-label":"Order"}),(0,xe.jsx)("th",{children:"Area (English)"}),(0,xe.jsx)("th",{children:"Area (Arabic)"}),(0,xe.jsx)("th",{className:"fee",children:"Delivery fee"}),(0,xe.jsx)("th",{"aria-label":"Remove"})]})}),(0,xe.jsx)("tbody",{children:l.map(((e,i)=>(0,xe.jsxs)("tr",{children:[(0,xe.jsxs)("td",{className:"order",children:[(0,xe.jsx)(vo,{type:"button",onClick:()=>B(i,-1),disabled:0===i,"aria-label":"Move up",children:(0,xe.jsx)(Ci.uCC,{})}),(0,xe.jsx)(vo,{type:"button",onClick:()=>B(i,1),disabled:i===l.length-1,"aria-label":"Move down",children:(0,xe.jsx)(Ci.$TP,{})})]}),(0,xe.jsx)("td",{children:(0,xe.jsx)(yo,{list:"lb-areas",value:e.en_name,onChange:i=>((e,i)=>{const n=io().find((e=>e.label===i));E(e,n?{en_name:n.en,ar_name:n.ar}:{en_name:i})})(e.key,i.target.value),placeholder:"e.g. Kleiat","aria-label":"Area in English"})}),(0,xe.jsx)("td",{children:(0,xe.jsx)(yo,{dir:"rtl",value:e.ar_name,onChange:i=>E(e.key,{ar_name:i.target.value}),placeholder:"\u0645\u062b\u0644\u0627\u064b \u0643\u0644\u064a\u0639\u0627\u062a","aria-label":"Area in Arabic"})}),(0,xe.jsx)("td",{className:"fee",children:(0,xe.jsxs)(_o,{$before:z.before,children:[(0,xe.jsx)("span",{children:z.symbol}),(0,xe.jsx)(yo,{inputMode:"decimal",value:e.fee,onChange:i=>E(e.key,{fee:i.target.value.replace(/[^\d.,]/g,"")}),placeholder:"0","aria-label":"Delivery fee"})]})}),(0,xe.jsx)("td",{children:(0,xe.jsx)(vo,{type:"button",$danger:!0,onClick:()=>c((i=>i.filter((i=>i.key!==e.key)))),"aria-label":`Remove ${e.en_name||"area"}`,children:(0,xe.jsx)(Ci.qbC,{})})})]},e.key)))})]})}),y&&(0,xe.jsx)(Zr.$T,{$tone:"bad",children:y}),v&&(0,xe.jsx)(Zr.$T,{$tone:"ok",children:v}),(0,xe.jsxs)(jo,{children:[(0,xe.jsx)(Zr.QX,{$small:!0,children:M?"You have unsaved changes.":"The list customers see is up to date."}),(0,xe.jsx)(Zr.$n,{type:"button",onClick:async()=>{_(""),j("");const e=l.filter((e=>e.en_name.trim()||e.ar_name.trim()||String(e.fee).trim())).map((e=>({en_name:e.en_name.trim(),ar_name:e.ar_name.trim(),fee:String(e.fee).replace(/,/g,"").trim()}))),i=e.find((e=>!(e.en_name||e.ar_name)||""===e.fee||!(Number(e.fee)>=0)));if(i)_(`Every area needs a name and a price${i.en_name?` (check "${i.en_name}")`:""}.`);else{b(!0);try{const i=await(0,Zr.Wn)("put",`/branches/${d}/delivery-zones`,{zones:e}),n=(i.zones||[]).map((e=>ro(e,i.currency)));c(n),m(JSON.stringify(n.map(oo))),j(n.length?`Saved. Customers ordering delivery from this branch now choose from ${n.length} area${1===n.length?"":"s"}.`:"Saved. This branch has no delivery areas, so no fee is added.")}catch(n){_(n.message)}finally{b(!1)}}},disabled:!M||f||h,children:f?"Saving\u2026":"Save areas"})]})]}):(0,xe.jsx)(Zr.$T,{$tone:"warn",children:"Add a branch first (Settings \u2192 Branches), then set the areas it delivers to."})]})}const ro=(e,i)=>{const n=Zr.UM[i]||Zr.UM.dollar,a=Number(e.fee)||0;return{key:String(e.id),en_name:e.en_name,ar_name:e.ar_name||"",fee:n.decimals&&a%1?a.toFixed(n.decimals):String(a)}},oo=e=>({en_name:e.en_name.trim(),ar_name:(e.ar_name||"").trim(),fee:String(e.fee).trim()}),to=o.Ay.div`
  --brand: #4f46e5;
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  --accent: #4f46e5;
  color: var(--ink);
  font-family: system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 980px;
  padding: 8px 0 40px;
  code { background: var(--soft); border-radius: 6px; padding: 1px 6px; font-size: 12.5px; }
`,so=o.Ay.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
`,lo=o.Ay.span`
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #eef0ff;
  color: var(--brand);
  svg { width: 20px; height: 20px; }
`,co=o.Ay.h2`
  margin: 2px 0 4px;
  font-size: 20px;
  font-weight: 800;
`,go=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`,mo=o.Ay.div`flex: 1;`,po=o.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 14px;
  select { min-height: 42px; min-width: 200px; }
`,uo=o.Ay.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
`,ho=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: 14px;
  background: var(--soft);
  textarea { font-size: 15px; }
`,xo=o.Ay.div`
  border: 1.5px dashed var(--line);
  border-radius: 14px;
  padding: 28px 18px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,fo=o.Ay.div`
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 14px;
`,bo=o.Ay.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 620px;
  th {
    text-align: start;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .04em;
    text-transform: uppercase;
    color: var(--muted);
    background: #fafbfc;
    padding: 10px 8px;
    border-bottom: 1px solid var(--line);
  }
  td { padding: 6px 8px; border-bottom: 1px solid var(--line); vertical-align: middle; }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover td { background: #fcfcfe; }
  .order { width: 64px; white-space: nowrap; }
  .fee { width: 170px; }
`,yo=o.Ay.input`
  width: 100%;
  box-sizing: border-box;
  min-height: 40px;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 0 10px;
  font-size: 15px;
  background: transparent;
  color: var(--ink);
  &:hover { border-color: var(--line); }
  &:focus { outline: none; border-color: var(--brand); background: #fff; box-shadow: 0 0 0 3px rgba(79, 70, 229, .12); }
`,_o=o.Ay.div`
  display: flex;
  align-items: center;
  flex-direction: ${e=>e.$before?"row":"row-reverse"};
  gap: 4px;
  span { color: var(--muted); font-weight: 700; font-size: 14px; white-space: nowrap; }
  input { font-variant-numeric: tabular-nums; text-align: end; }
`,vo=o.Ay.button`
  border: 0;
  background: transparent;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  color: ${e=>e.$danger?"var(--bad)":"var(--muted)"};
  svg { width: 13px; height: 13px; }
  &:hover:not(:disabled) { background: ${e=>e.$danger?"#fdecea":"var(--soft)"}; }
  &:disabled { opacity: .3; cursor: default; }
  &:focus-visible { outline: 2px solid var(--brand); }
`,jo=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 4px;
`;var wo=n(47203);const Ao={en:{tab:"Password",title:"Change your password",subtitle:"Enter your current password, then choose a new one. Other phones and computers signed in to this account are signed out; this one stays signed in.",current:"Current password",next:"New password",confirm:"Repeat the new password",hint:e=>`At least ${e} characters.`,save:"Save new password",saving:"Saving\u2026",done:"Your password was changed. Other devices were signed out.",tooShort:e=>`Choose a new password of at least ${e} characters.`,mismatch:"The two new passwords do not match.",sameAsCurrent:"The new password must be different from the current one.",wrongCurrent:"The current password is not right.",usedBefore:"Choose a password you have not used here before.",tooMany:"Too many attempts. Please wait a few minutes and try again.",signedOut:"Your session has ended. Sign in again.",ownerOnly:"Only the restaurant owner can change this password, from their own sign-in.",failed:"The password could not be changed. Please try again.",language:"\u0627\u0644\u0639\u0631\u0628\u064a\u0629"},ar:{tab:"\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",title:"\u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",subtitle:"\u0623\u062f\u062e\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629\u060c \u062b\u0645 \u0627\u062e\u062a\u0631 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062c\u062f\u064a\u062f\u0629. \u0633\u064a\u062a\u0645 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062e\u0631\u0648\u062c \u0645\u0646 \u0627\u0644\u0647\u0648\u0627\u062a\u0641 \u0648\u0627\u0644\u0623\u062c\u0647\u0632\u0629 \u0627\u0644\u0623\u062e\u0631\u0649 \u0627\u0644\u0645\u062a\u0635\u0644\u0629 \u0628\u0647\u0630\u0627 \u0627\u0644\u062d\u0633\u0627\u0628\u060c \u0648\u064a\u0628\u0642\u0649 \u0647\u0630\u0627 \u0627\u0644\u062c\u0647\u0627\u0632 \u0645\u062a\u0635\u0644\u0627\u064b.",current:"\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629",next:"\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",confirm:"\u0623\u0639\u062f \u0643\u062a\u0627\u0628\u0629 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",hint:e=>`${e} \u0623\u062d\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.`,save:"\u062d\u0641\u0638 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629",saving:"\u062c\u0627\u0631\u064d \u0627\u0644\u062d\u0641\u0638\u2026",done:"\u062a\u0645 \u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631. \u062a\u0645 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062e\u0631\u0648\u062c \u0645\u0646 \u0627\u0644\u0623\u062c\u0647\u0632\u0629 \u0627\u0644\u0623\u062e\u0631\u0649.",tooShort:e=>`\u0627\u062e\u062a\u0631 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u062c\u062f\u064a\u062f\u0629 \u0645\u0646 ${e} \u0623\u062d\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.`,mismatch:"\u0643\u0644\u0645\u062a\u0627 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u062a\u0627\u0646 \u063a\u064a\u0631 \u0645\u062a\u0637\u0627\u0628\u0642\u062a\u064a\u0646.",sameAsCurrent:"\u064a\u062c\u0628 \u0623\u0646 \u062a\u062e\u062a\u0644\u0641 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0639\u0646 \u0627\u0644\u062d\u0627\u0644\u064a\u0629.",wrongCurrent:"\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062d\u0627\u0644\u064a\u0629 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d\u0629.",usedBefore:"\u0627\u062e\u062a\u0631 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0644\u0645 \u062a\u0633\u062a\u062e\u062f\u0645\u0647\u0627 \u0647\u0646\u0627 \u0645\u0646 \u0642\u0628\u0644.",tooMany:"\u0645\u062d\u0627\u0648\u0644\u0627\u062a \u0643\u062b\u064a\u0631\u0629 \u062c\u062f\u0627\u064b. \u064a\u0631\u062c\u0649 \u0627\u0644\u0627\u0646\u062a\u0638\u0627\u0631 \u0628\u0636\u0639 \u062f\u0642\u0627\u0626\u0642 \u062b\u0645 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.",signedOut:"\u0627\u0646\u062a\u0647\u062a \u062c\u0644\u0633\u062a\u0643. \u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.",ownerOnly:"\u0644\u0627 \u064a\u0645\u0643\u0646 \u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0647\u0630\u0647 \u0625\u0644\u0627 \u0645\u0646 \u0642\u0650\u0628\u0644 \u0635\u0627\u062d\u0628 \u0627\u0644\u0645\u0637\u0639\u0645 \u0628\u0639\u062f \u062a\u0633\u062c\u064a\u0644 \u062f\u062e\u0648\u0644\u0647.",failed:"\u062a\u0639\u0630\u0651\u0631 \u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631. \u064a\u0631\u062c\u0649 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.",language:"English"}},ko=8,$o=e=>"ar"===String(e&&e.Lang||"en").toLowerCase()?"ar":"en",So=(e,i)=>{var n,a,r;const o=null===e||void 0===e||null===(n=e.response)||void 0===n?void 0:n.status,t=null===e||void 0===e||null===(a=e.response)||void 0===a||null===(r=a.data)||void 0===r?void 0:r.code;return 429===o?i.tooMany:401===o?i.signedOut:403===o?i.ownerOnly:"wrong_current_password"===t?i.wrongCurrent:"same_password"===t?i.usedBefore:"weak_password"===t?i.tooShort(ko):i.failed},Co=(e,i)=>{let{current:n,next:a,confirm:r}=e;return a.length<ko?i.tooShort(ko):a!==r?i.mismatch:a===n?i.sameAsCurrent:null},zo=t.Jn.mainColor,Mo=o.Ay.form`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 560px;
  background-color: #ffffff;
  border-radius: 16px;
  margin-top: 16px;
  padding: 24px 24px 28px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.07);
  border: 1px solid ${"rgba(148, 163, 184, 0.22)"};
  box-sizing: border-box;
  gap: 18px;
  text-align: start;

  @media (max-width: ${t.L8.sm}px) {
    padding: 18px 16px 22px;
    max-width: 100%;
  }
`,Eo=o.Ay.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`,Bo=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Do=o.Ay.h2`
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: ${e=>"rtl"===e.dir?"0":"-0.02em"};
`,To=o.Ay.p`
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #64748b;
  max-width: 32rem;
`,Ro=o.Ay.button`
  flex-shrink: 0;
  border: 1.5px solid rgba(148, 163, 184, 0.45);
  background: #ffffff;
  color: #334155;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  &:hover { border-color: ${zo}; color: ${zo}; }
`,Lo=o.Ay.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
`,Ho=o.Ay.input`
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1.5px solid ${e=>e.$error?"#dc2626":"rgba(148, 163, 184, 0.55)"};
  font-size: 15px;
  font-weight: 400;
  color: #0f172a;
  background: #ffffff;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  &:focus {
    border-color: ${zo};
    box-shadow: 0 0 0 3px ${zo}26;
  }
`,qo=o.Ay.span`
  font-size: 0.78rem;
  font-weight: 400;
  color: #64748b;
`,Io=o.Ay.p`
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: ${e=>e.$ok?"#166534":"#b42318"};
  background: ${e=>e.$ok?"rgba(22, 163, 74, 0.08)":"rgba(220, 38, 38, 0.07)"};
`,Fo=o.Ay.div`
  display: flex;
  justify-content: flex-start;
`,No={current:"",next:"",confirm:""},Ko=()=>{try{return JSON.parse((0,ue.getCookie)("userInfo")||"{}")}catch(e){return{}}},Po=e=>{e&&((0,ue.TV)("accessToken",e),(0,ue.TV)("userInfo",JSON.stringify((0,wo.s)(e))))};function Oo(){const[e,i]=(0,a.useState)((()=>$o(Ko()))),[n,o]=(0,a.useState)(No),[t,d]=(0,a.useState)(null),[s,l]=(0,a.useState)(!1),[c,g]=(0,a.useState)(!1),m=Ao[e],p="ar"===e?"rtl":"ltr",u=(0,ue.ai)(),h=Ko().username||"",x=e=>i=>{o({...n,[e]:i.target.value}),d(null),l(!1)};return(0,xe.jsxs)(Mo,{dir:p,lang:e,onSubmit:async e=>{e.preventDefault();const i=Co(n,m);if(i)return d(i);g(!0);try{const e=(0,ue.getCookie)("accessToken"),{data:i}=await r.A.post(Je.vr,{current_password:n.current,new_password:n.next},{headers:e?{Authorization:`Bearer ${e}`}:{}});Po(i&&i.accessToken),o(No),l(!0)}catch(a){d(So(a,m))}finally{g(!1)}},noValidate:!0,children:[(0,xe.jsxs)(Eo,{children:[(0,xe.jsxs)(Bo,{children:[(0,xe.jsx)(Do,{dir:p,children:m.title}),(0,xe.jsx)(To,{children:u?m.ownerOnly:m.subtitle})]}),(0,xe.jsx)(Ro,{type:"button",onClick:()=>{i("ar"===e?"en":"ar"),d(null)},lang:"ar"===e?"en":"ar",children:m.language})]}),!u&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("input",{type:"text",name:"username",autoComplete:"username",value:h,readOnly:!0,hidden:!0}),(0,xe.jsxs)(Lo,{children:[m.current,(0,xe.jsx)(Ho,{type:"password",name:"current-password",autoComplete:"current-password",dir:p,value:n.current,onChange:x("current"),$error:Boolean(t)&&!n.current,required:!0})]}),(0,xe.jsxs)(Lo,{children:[m.next,(0,xe.jsx)(Ho,{type:"password",name:"new-password",autoComplete:"new-password",dir:p,value:n.next,onChange:x("next"),minLength:ko,required:!0}),(0,xe.jsx)(qo,{children:m.hint(ko)})]}),(0,xe.jsxs)(Lo,{children:[m.confirm,(0,xe.jsx)(Ho,{type:"password",name:"confirm-password",autoComplete:"new-password",dir:p,value:n.confirm,onChange:x("confirm"),required:!0})]}),t&&(0,xe.jsx)(Io,{role:"alert",children:t}),s&&(0,xe.jsx)(Io,{role:"status",$ok:!0,children:m.done}),(0,xe.jsx)(Fo,{children:(0,xe.jsx)(ni.A,{type:"submit",variant:"contained",loading:c,disabled:!n.current||!n.next||!n.confirm,sx:{textTransform:"none",fontWeight:600,fontSize:"14px",letterSpacing:0,borderRadius:"10px",px:2.5,boxShadow:"0 4px 14px rgba(94, 171, 177, 0.35)",background:"linear-gradient(135deg, #5eabb1 0%, #4a9499 100%)","&:hover":{background:"linear-gradient(135deg, #4f9ea4 0%, #3d858a 100%)"}},children:c?m.saving:m.save})})]})]})}function Qo(e){let{setSection:i,userInformation:n}=e;const[r,o]=(0,a.useState)("Branches");return(0,xe.jsxs)(An,{children:[(0,xe.jsxs)(kn,{children:[(0,xe.jsx)($n,{tab:"Branches",activetab:r,onClick:()=>o("Branches"),children:"Branches"}),(0,xe.jsx)($n,{tab:"DeliveryAreas",activetab:r,onClick:()=>o("DeliveryAreas"),children:"Delivery Areas"}),(0,xe.jsx)($n,{tab:"WorkingHours",activetab:r,onClick:()=>o("WorkingHours"),children:"Working Hours"}),(0,xe.jsx)($n,{tab:"SocialMedia",activetab:r,onClick:()=>o("SocialMedia"),children:"SocialMedia"}),(0,xe.jsx)($n,{tab:"Logo",activetab:r,onClick:()=>o("Logo"),children:"Logo"}),(0,xe.jsx)($n,{tab:"QrCode",activetab:r,onClick:()=>o("QrCode"),children:"QrCode"}),(0,xe.jsx)($n,{tab:"SliderImages",activetab:r,onClick:()=>o("SliderImages"),children:"Slider Images"}),(0,xe.jsx)($n,{tab:"Password",activetab:r,onClick:()=>o("Password"),children:"Password / \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"})]}),"Branches"==r&&(0,xe.jsx)(ia,{}),"DeliveryAreas"==r&&(0,xe.jsx)(ao,{userInformation:n}),"WorkingHours"==r&&(0,xe.jsx)(Da,{}),"SocialMedia"==r&&(0,xe.jsx)(Xa,{}),"Logo"==r&&(0,xe.jsx)(fr,{setSection:i}),"QrCode"==r&&(0,xe.jsx)(vr,{userInformation:n,setSection:i}),"SliderImages"==r&&(0,xe.jsx)(Yr,{}),"Password"==r&&(0,xe.jsx)(Oo,{})]})}const Jo=t.Jn.mainColor,Wo="rgba(148, 163, 184, 0.22)",Go="#64748b",Vo=o.Ay.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  flex-direction: column;
  background-color: transparent;
  margin-top: 12px;
  min-height: 60vh;
  box-sizing: border-box;
`,Yo=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 4px;
  width: 100%;
`,Zo=o.Ay.h2`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.02em;
`,Uo=o.Ay.p`
  margin: 0;
  font-size: 0.875rem;
  color: ${Go};
  line-height: 1.45;
  max-width: 42rem;
`,Xo=o.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: center;
  align-items: center;
`,et=o.Ay.div`
  padding: 10px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.875rem;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  background-color: ${e=>e.activeTab===e.tab?Jo:"rgba(148, 163, 184, 0.12)"};
  color: ${e=>e.activeTab===e.tab?"#fff":"#334155"};
  box-shadow: ${e=>e.activeTab===e.tab?"0 4px 14px rgba(94, 171, 177, 0.35)":"none"};
`,it=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 8px;
  gap: 12px;
  width: 100%;
  align-items: stretch;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 6px;
    gap: 10px;
  }
`,nt=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
  min-height: 56px;
  padding: 12px 14px;
  background: #ffffff;
  border: 1px solid ${Wo};
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.05);
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: rgba(94, 171, 177, 0.35);
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  }
`,at=o.Ay.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  flex-shrink: 0;
  background: linear-gradient(
    135deg,
    rgba(94, 171, 177, 0.12) 0%,
    rgba(148, 163, 184, 0.15) 100%
  );
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(148, 163, 184, 0.2);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,rt=o.Ay.span`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${Jo};
  opacity: 0.85;
  text-transform: uppercase;
`,ot=o.Ay.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`,tt=o.Ay.span`
  font-weight: 600;
  font-size: 0.95rem;
  color: #0f172a;
  text-transform: capitalize;
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,dt=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
`,st=o.Ay.span`
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #475569;
  background: rgba(148, 163, 184, 0.16);
  padding: 3px 8px;
  border-radius: 6px;
`,lt=o.Ay.span`
  font-size: 0.7rem;
  font-weight: 700;
  color: #b45309;
  background: rgba(245, 158, 11, 0.18);
  padding: 3px 8px;
  border-radius: 6px;
`,ct=o.Ay.span`
  font-size: 0.7rem;
  font-weight: 700;
  color: #1d4ed8;
  background: rgba(59, 130, 246, 0.14);
  padding: 3px 8px;
  border-radius: 6px;
`,gt=o.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  outline: none;
  border: 0;
  color: white;
  cursor: pointer;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    ${Jo} 0%,
    #4a9499 100%
  );
  margin-top: 16px;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 4px 16px rgba(94, 171, 177, 0.35);
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 22px rgba(94, 171, 177, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    margin-top: 12px;
  }
`,mt=(0,o.Ay)(Y.b6i)`
  cursor: pointer;
  font-size: 1.95rem;
  color: #64748b;
  padding: 0;
  min-width: 48px;
  min-height: 48px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  transition: color 0.15s, background 0.15s, transform 0.15s;
  flex-shrink: 0;

  &:hover {
    color: #dc2626;
    background: rgba(220, 38, 38, 0.1);
    transform: scale(1.04);
  }

  &:active {
    transform: scale(0.98);
  }
`,pt=(0,o.Ay)(Y.$Sw)`
  cursor: pointer;
  font-size: 1.95rem;
  color: #64748b;
  padding: 0;
  min-width: 48px;
  min-height: 48px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  transition: color 0.15s, background 0.15s, transform 0.15s;
  flex-shrink: 0;

  &:hover {
    color: ${Jo};
    background: rgba(94, 171, 177, 0.16);
    transform: scale(1.04);
  }

  &:active {
    transform: scale(0.98);
  }
`,ut=(0,o.Ay)(Y._Dy)`
  position: absolute;
  left: 0;
  top: 0;
  font-size: 22px;
  cursor: pointer;
  color: #475569;
  padding: 4px;
  border-radius: 8px;
  transition: background 0.15s, color 0.15s;

  &:hover {
    color: ${Jo};
    background: rgba(94, 171, 177, 0.1);
  }
`,ht=o.Ay.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: flex-end;
  gap: 4px;
  flex-shrink: 0;
`,xt={width:"100%",maxWidth:560,mb:2,alignSelf:"stretch"},ft=o.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: 8px;
  margin-top: 30px;
  margin-left: 20px;
  position: relative;
  padding: 44px 20px 20px;
  width: ${e=>"formbuilder"===e.activeTab?"100%":"60%"};
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid ${Wo};
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    width: calc(100% - 24px);
    margin-left: 12px;
    padding-left: 16px;
    padding-right: 16px;
  }
`,bt=o.Ay.div`
  grid-column: 1 / -1;
  margin-top: 12px;
  padding: 28px 20px;
  text-align: center;
  color: ${Go};
  font-size: 0.95rem;
  background: rgba(148, 163, 184, 0.08);
  border-radius: 14px;
  border: 1px dashed ${Wo};
  width: 100%;
  box-sizing: border-box;
`,yt=Ue.Ik().shape({en_category:Ue.Yj().required("Required field"),priority:Ue.ai().required("Required field")}),_t=Ue.Ik().shape({ar_category:Ue.Yj().required("Required field"),priority:Ue.ai().required("Required field")}),vt=Ue.Ik().shape({en_category:Ue.Yj().required("Required field"),ar_category:Ue.Yj().required("Required field"),priority:Ue.ai().required("Required field")}),jt=async e=>{try{const i=Je.RV,n=new FormData,{EN:a,ENAR:o,AR:t}=pe,{Lang:d}=JSON.parse((0,ue.getCookie)("userInfo"));switch(d){case a:n.append("en_category",e.en_category);break;case t:n.append("ar_category",e.ar_category);break;case o:n.append("en_category",e.en_category),n.append("ar_category",e.ar_category)}n.append("image",e.image),n.append("priority",e.priority),n.append("discount",e.discount),n.append("form_json",e.form_json),"coming_soon"in e&&n.append("coming_soon",Boolean(e.coming_soon));return await r.A.post(i,n,{headers:{"Content-Type":"multipart/form-data",Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(i){throw i}},wt=e=>{let{onSuccess:i,onError:n=(()=>{})}=e;const{error:a,mutate:r,isPending:o}=(0,We.n)({mutationFn:jt,onSuccess:i,onError:n});return{isPending:o,error:a,handleApiCall:e=>r(e)}},At=e=>{let{onSuccess:i,onError:n=(()=>{})}=e;const{error:a,mutate:o,isPending:t}=(0,We.n)({mutationFn:e=>(async(e,i)=>{try{const n=(0,Je.M$)(e),a=new FormData,{EN:o,ENAR:t,AR:d}=pe,{Lang:s}=JSON.parse((0,ue.getCookie)("userInfo"));switch(s){case o:a.append("en_category",i.en_category);break;case d:a.append("ar_category",i.ar_category);break;case t:a.append("en_category",i.en_category),a.append("ar_category",i.ar_category)}return a.append("image",i.image),a.append("priority",i.priority),a.append("discount",i.discount),a.append("form_json",i.form_json),"coming_soon"in i&&a.append("coming_soon",Boolean(i.coming_soon)),await r.A.put(n,a,{headers:{"Content-Type":"multipart/form-data",Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(e[0],e[1]),onSuccess:i,onError:n});return{isPending:t,error:a,handleApiCall:(e,i)=>o([e,i])}},kt=e=>{let{onSuccess:i,onError:n=(()=>{})}=e;const{error:a,mutate:o,isPending:t}=(0,We.n)({mutationFn:e=>(async e=>{try{const i=(0,Je.rb)(e);return await r.A.delete(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(e),onSuccess:i,onError:n});return{isPending:t,error:a,handleApiCall:e=>o(e)}};function $t(e){let{isOpen:i,setIsOpen:n,selectedIdForAction:r,refetchCategories:o,setSelectedIdForAction:t,refetchProductsHandler:d}=e;const{isPending:s,handleApiCall:l}=kt({onSuccess:()=>{o(),d(),n(!1),t(null)},onError:()=>{di.oR.error("Failed to delete category !!")}}),c=()=>{n(!1)};return(0,xe.jsx)(a.Fragment,{children:(0,xe.jsxs)(hn.A,{open:i,onClose:c,children:[(0,xe.jsx)(yn.A,{children:"Delete Category"}),(0,xe.jsx)(fn.A,{children:(0,xe.jsx)(bn.A,{children:"Are you sure you want to delete this category with all corresponding products?"})}),(0,xe.jsxs)(xn.A,{children:[(0,xe.jsx)(Di.A,{onClick:c,children:"Cancel"}),(0,xe.jsx)(ni.A,{onClick:()=>l(r),loading:s,children:"Delete"})]})]})})}const St=e=>{let{onSuccess:i,restaurantId:n}=e;const{error:a,isLoading:o,status:t,data:d,refetch:s}=(0,ai.I)({queryFn:()=>(async e=>{try{const i=(0,Je.JS)(e);return await r.A.get(i,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})}catch(a){throw a}})(n),retry:!1,queryKey:[`products-${n}`],enabled:Boolean(n),onSuccess:i,refetchOnWindowFocus:!1});return{error:a,isLoading:o,status:t,response:d,refetch:s}};function Ct(e){var i,n,r,o,t,d,s,c;let{setProducts:g}=e;const[m,p]=(0,a.useState)(!1),[u,h]=(0,a.useState)(!1),{AR:x,ENAR:f,EN:b}=pe,y=(0,ue.getCookie)("userInfo")||"{}",[_,v]=(0,a.useState)(JSON.parse(y)),[j,w]=(0,a.useState)([]),[A,k]=(0,a.useState)(null),[$,S]=(0,a.useState)(null),[C,z]=(0,a.useState)("Please upload image"),[M,E]=(0,a.useState)("categoryinfo"),[B,D]=(0,a.useState)((()=>(0,Ti.yu)())),[T,R]=(0,a.useState)(null),[L,H]=(0,a.useState)(!1),q=(0,a.useRef)(null),{refetch:I}=St({onSuccess:()=>{},restaurantId:_.restaurant_id}),F=_.Lang===x?_t:_.Lang===b?yt:vt,N=_.Lang===b||_.Lang===f,K=_.Lang===x||_.Lang===f,{handleSubmit:P,register:O,formState:Q,setValue:J,reset:W,getValues:G}=(0,Qe.mN)({resolver:(0,Ye.t)(F)}),{isPending:V,handleApiCall:Y}=wt({onSuccess:()=>{ne(),ae(),W(),p(!1),S(null),R(null)},onError:()=>{di.oR.error("Failed to add category !!")}}),{isPending:Z,handleApiCall:U}=At({onSuccess:()=>{p(!1),ne(),ae(),W(),S(null),R(null),k(null)},onError:()=>{di.oR.error("Failed to add product !!")}}),{isLoading:X,response:ee,refetch:ie}=ri({onSuccess:()=>{},restaurantId:_.restaurant_id}),ne=()=>{ie().then((e=>{let{data:{data:i}}=e;return w(i)})).catch((e=>console.log(e)))};function ae(){I().then((e=>{let{data:{data:i}}=e;return g(i)})).catch((e=>console.log(e)))}(0,a.useEffect)((()=>{X||w(null===ee||void 0===ee?void 0:ee.data)}),[X]),(0,a.useEffect)((()=>{m&&null==A&&(D((0,Ti.yu)()),H(!1))}),[m,A]);return(0,xe.jsxs)(Vo,{children:[(0,xe.jsx)($t,{isOpen:u,setIsOpen:h,selectedIdForAction:A,refetchCategories:ne,setSelectedIdForAction:k,refetchProductsHandler:ae}),m?(0,xe.jsxs)(ft,{activeTab:M,children:[(0,xe.jsx)(ut,{onClick:()=>{W(),p(!1),R(null),S(null),k(null)}}),(0,xe.jsxs)(Xo,{children:[(0,xe.jsx)(et,{activeTab:M,tab:"categoryinfo",onClick:()=>{E("categoryinfo")},children:"Category Details"}),(0,xe.jsx)(et,{activeTab:M,tab:"formbuilder",onClick:()=>{E("formbuilder")},children:"Category options"})]}),"categoryinfo"===M?(0,xe.jsxs)(xe.Fragment,{children:[N&&(0,xe.jsx)(He.A,{label:"English category",name:"en_category",variant:"outlined",...O("en_category"),fullWidth:!0,sx:xt,error:!(0,Ze.isEmpty)(null===Q||void 0===Q||null===(i=Q.errors)||void 0===i?void 0:i.en_category),helperText:!(0,Ze.isEmpty)(null===Q||void 0===Q||null===(n=Q.errors)||void 0===n?void 0:n.en_category)&&(null===(r=Q.errors)||void 0===r?void 0:r.en_category.message)}),K&&(0,xe.jsx)(He.A,{label:"Arabic category",name:"ar_category",variant:"outlined",...O("ar_category"),fullWidth:!0,sx:xt,error:!(0,Ze.isEmpty)(null===Q||void 0===Q||null===(o=Q.errors)||void 0===o?void 0:o.ar_category),helperText:!(0,Ze.isEmpty)(null===Q||void 0===Q||null===(t=Q.errors)||void 0===t?void 0:t.ar_category)&&(null===(d=Q.errors)||void 0===d?void 0:d.ar_category.message)}),(0,xe.jsx)(He.A,{label:"Priority",name:"priority",variant:"outlined",...O("priority"),fullWidth:!0,sx:xt,error:!(0,Ze.isEmpty)(null===Q||void 0===Q||null===(s=Q.errors)||void 0===s?void 0:s.priority),helperText:!(0,Ze.isEmpty)(null===Q||void 0===Q||null===(c=Q.errors)||void 0===c?void 0:c.priority)&&"Required Field",type:"number",defaultValue:1,inputProps:{min:1}}),(0,xe.jsx)(He.A,{label:"Discount",name:"discount",variant:"outlined",...O("discount"),fullWidth:!0,sx:xt,type:"number"}),(0,xe.jsx)(Pe.A,{control:(0,xe.jsx)(Oe.A,{checked:L,onChange:()=>H(!L)}),label:"Coming soon (shown on the menu, but its items can't be ordered)"}),(0,xe.jsx)(we,{type:"file",ref:q,onChange:async e=>{let{target:i}=e;const n=i.files[0];if(i.value=null,n){if((0,Mi.zE)(n))return z(Mi.l3),void di.oR.error(Mi.l3);z("Please upload image"),R(URL.createObjectURL(n)),S(await(0,Mi.DD)(n,{maxSizeMB:1,maxWidthOrHeight:1920}))}}}),T?(0,xe.jsx)(Di.A,{variant:"contained",color:"error",style:{width:"150px",height:"40px"},onClick:()=>(R(null),S(null),void J("image",null)),children:"Delete"}):(0,xe.jsx)(ze,{onClick:()=>{q.current.click()},children:"Upload Image"}),!T&&!G().image&&(0,xe.jsx)(De,{children:C}),T&&(0,xe.jsx)(Ce,{src:T,alt:"Uploaded"}),(0,xe.jsx)(ni.A,{loading:V||Z,variant:"contained",style:{backgroundColor:"turquoise",height:"55px"},onClick:()=>{P((e=>{let i={...e,restaurant_id:_.restaurant_id,image:$,form_json:(0,Ti.nD)(B),coming_soon:L};A?U(A,i):Y(i)}))()},children:(0,Ze.isNull)(A)?"Add Category":"Edit Category"})]}):(0,xe.jsx)(ln,{value:B,onChange:D,languageHint:_.Lang===x?"ar":"en"})]}):(0,xe.jsx)(xe.Fragment,{children:!X&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(Yo,{children:[(0,xe.jsx)(Zo,{children:"Categories"}),(0,xe.jsx)(Uo,{children:"Organize your menu into sections. Set priority, discounts, and optional images\u2014customers see categories on your public menu."})]}),(0,xe.jsxs)(gt,{onClick:()=>p(!0),children:[(0,xe.jsx)(l.t50,{size:20}),"Add Category"]}),(0,xe.jsx)(it,{children:null!==j&&void 0!==j&&j.length?j.map((e=>{var i;const n=(e=>{switch(_.Lang){case b:return e.en_category;case x:return e.ar_category;case f:return`${e.en_category}-${e.ar_category}`;default:return(null===e||void 0===e?void 0:e.en_category)||(null===e||void 0===e?void 0:e.ar_category)||""}})(e)||"\u2014",a=(n||"?").trim().charAt(0),r=Boolean(null===e||void 0===e?void 0:e.image_url),o=Number(null===e||void 0===e?void 0:e.discount);return(0,xe.jsxs)(nt,{children:[(0,xe.jsx)(at,{children:r?(0,xe.jsx)("img",{src:(0,he.V)(e.image_url),alt:""}):(0,xe.jsx)(rt,{children:a})}),(0,xe.jsxs)(ot,{children:[(0,xe.jsx)(tt,{title:n,children:n}),(0,xe.jsxs)(dt,{children:[(0,xe.jsxs)(st,{children:["Priority ",null!==(i=null===e||void 0===e?void 0:e.priority)&&void 0!==i?i:"\u2014"]}),o>0&&(0,xe.jsxs)(lt,{children:[o,"% off"]}),Boolean(null===e||void 0===e?void 0:e.coming_soon)&&(0,xe.jsx)(ct,{children:"Coming soon"})]})]}),(0,xe.jsxs)(ht,{children:[(0,xe.jsx)(pt,{"aria-label":"Edit category",onClick:()=>(e=>{switch(J("priority",null===e||void 0===e?void 0:e.priority),J("discount",null===e||void 0===e?void 0:e.discount),H(Boolean(null===e||void 0===e?void 0:e.coming_soon)),_.Lang){case b:J("en_category",e.en_category);break;case x:J("ar_category",e.ar_category);break;case f:J("en_category",e.en_category),J("ar_category",e.ar_category)}const i=sn(null===e||void 0===e?void 0:e.form_json);J("form_json",(0,Ti.nD)(i)),D(i),k(e.id),p(!0),R((0,he.V)(null===e||void 0===e?void 0:e.image_url))})(e)}),(0,xe.jsx)(mt,{"aria-label":"Delete category",onClick:()=>{k(e.id),h(!0)}})]})]},e.id)})):(0,xe.jsx)(bt,{children:"No categories yet. Add your first category to start building your menu."})})]})})]})}var zt=n(23373),Mt=n(99980);const Et=o.i7`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`,Bt=o.i7`
  to { transform: rotate(360deg); }
`,Dt=(o.i7`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`,o.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 20px;
  padding-bottom: 60px;
  animation: ${Et} 0.35s ease both;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    gap: 14px;
    margin-top: 14px;
  }
`),Tt=o.Ay.div`
  border-radius: 20px;
  padding: 32px 32px 28px;
  background:
    radial-gradient(ellipse at 80% 50%, rgba(94,171,177,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 15% 80%, rgba(139,92,246,0.14) 0%, transparent 50%),
    linear-gradient(135deg, #0c0f1d 0%, #1a2238 55%, #0c1630 100%);
  color: #f8fafc;
  box-shadow: 0 16px 40px rgba(10, 15, 40, 0.28);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 22px 18px 20px;
    border-radius: 14px;
  }
`,Rt=o.Ay.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(120deg, #ffffff, #5eabb1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
`,Lt=o.Ay.p`
  margin: 6px 0 0;
  font-size: 13px;
  opacity: 0.55;
  position: relative;
  max-width: 480px;
`,Ht=o.Ay.div`
  background: #ffffff;
  border: 1px solid rgba(148,163,184,0.18);
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 4px 20px rgba(15,23,42,0.07);
  animation: ${Et} 0.4s ease both;
  animation-delay: ${e=>e.$delay||"0s"};

  @media (max-width: ${t.L8.sm}px) {
    padding: 20px 16px;
    border-radius: 12px;
  }
`,qt=o.Ay.div`
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 16px;
`,It=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
`,Ft=o.Ay.button`
  padding: 9px 20px;
  border-radius: 10px;
  border: 1.5px solid ${e=>e.$active?"#5eabb1":"#e2e8f0"};
  background: ${e=>e.$active?"rgba(94,171,177,0.1)":"#ffffff"};
  color: ${e=>e.$active?"#5eabb1":"#64748b"};
  font-size: 13px;
  font-weight: ${e=>e.$active?"700":"500"};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #5eabb1;
    color: #5eabb1;
  }
`,Nt=o.Ay.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 4px;
`,Kt=o.Ay.input`
  padding: 10px 14px;
  border-radius: 10px;
  border: 1.5px solid #e2e8f0;
  font-size: 13px;
  color: #334155;
  background: #f8fafc;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  min-width: 150px;

  &:focus {
    border-color: #5eabb1;
    box-shadow: 0 0 0 3px rgba(94,171,177,0.15);
  }
`,Pt=o.Ay.span`
  font-size: 13px;
  color: #94a3b8;
  font-weight: 500;
`,Ot=o.Ay.button`
  margin-top: 6px;
  padding: 14px 32px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #5eabb1 0%, #4d9aa0 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 16px rgba(94,171,177,0.3);
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transition: left 0.5s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(94,171,177,0.4);
    &::after { left: 120%; }
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`,Qt=o.Ay.span`
  width: 16px;
  height: 16px;
  border: 2.5px solid rgba(255,255,255,0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: ${Bt} 0.6s linear infinite;
  display: inline-block;
`,Jt=o.Ay.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px 22px;
  margin-top: 8px;
`,Wt=o.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: #475569;
  margin-bottom: 14px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
`,Gt=o.Ay.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 20px;

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: 1fr;
  }
`,Vt=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: #475569;
  padding: 6px 0;
`,Yt=o.Ay.span`
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: rgba(16,185,129,0.1);
  color: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
`,Zt="https://api.menugic.com",Ut=[{label:"This Week",days:7},{label:"Last 30 Days",days:30},{label:"Last 90 Days",days:90},{label:"Last 6 Months",days:180},{label:"Last Year",days:365},{label:"Custom",days:null}],Xt=e=>e.toISOString().split("T")[0],ed=["Executive Summary (KPIs)","Daily Visits Trend (Chart)","Traffic by Day of Week (Chart)","Traffic Sources Breakdown","Device Breakdown (Mobile/Desktop)","Conversion Funnel (Visual)","Top Visited Products (Cards + Table)","Top Products in Orders Started + Conversion","Top Visited Categories (Cards + Table)","Least Visited Products","Orders Started & Their Value","Automated Insights & Recommendations"];function id(e){let{userInformation:i}=e;const[n,o]=(0,a.useState)(1),[t,d]=(0,a.useState)(Xt(new Date(Date.now()-2592e6))),[s,l]=(0,a.useState)(Xt(new Date)),[c,g]=(0,a.useState)(!1);return(0,xe.jsxs)(Dt,{children:[(0,xe.jsxs)(Tt,{children:[(0,xe.jsx)(Rt,{children:"Generate Performance Report"}),(0,xe.jsx)(Lt,{children:"Create a comprehensive PDF report with charts, analytics, and actionable insights for your business."})]}),(0,xe.jsxs)(Ht,{$delay:"0.05s",children:[(0,xe.jsx)(qt,{children:"Select Period"}),(0,xe.jsx)(It,{children:Ut.map(((e,i)=>(0,xe.jsx)(Ft,{$active:n===i,onClick:()=>(e=>{o(e);const i=Ut[e];null!==i.days&&(d(Xt(new Date(Date.now()-864e5*i.days))),l(Xt(new Date)))})(i),children:e.label},e.label)))}),(0,xe.jsxs)(Nt,{children:[(0,xe.jsx)(Kt,{type:"date",value:t,onChange:e=>{d(e.target.value),o(5)}}),(0,xe.jsx)(Pt,{children:"to"}),(0,xe.jsx)(Kt,{type:"date",value:s,onChange:e=>{l(e.target.value),o(5)}})]})]}),(0,xe.jsxs)(Ht,{$delay:"0.1s",children:[(0,xe.jsx)(qt,{children:"Report Contents"}),(0,xe.jsxs)(Jt,{children:[(0,xe.jsx)(Wt,{children:"Your report will include:"}),(0,xe.jsx)(Gt,{children:ed.map((e=>(0,xe.jsxs)(Vt,{children:[(0,xe.jsx)(Yt,{children:"\u2713"}),e]},e)))})]})]}),(0,xe.jsx)(Ht,{$delay:"0.15s",children:(0,xe.jsx)(Ot,{onClick:async()=>{if(!t||!s)return void alert("Please select both start and end dates.");const e=`${Zt}/restaurants/report/generate-report?restaurant_id=${null===i||void 0===i?void 0:i.restaurant_id}&startDate=${t}&toDate=${s}`;try{g(!0);const i=(0,ue.getCookie)("accessToken"),n=await r.A.get(e,{headers:i?{Authorization:`Bearer ${i}`}:{},responseType:"blob"}),a=new Blob([n.data],{type:"application/pdf"}),o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=`report_${t}_to_${s}.pdf`,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(o.href)}catch(o){var n,a;console.error("Download failed:",o),alert("Could not download the report.\n\n"+((null===(n=o.response)||void 0===n||null===(a=n.data)||void 0===a?void 0:a.message)||o.message))}finally{g(!1)}},disabled:c,children:c?(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(Qt,{})," Generating Report..."]}):(0,xe.jsx)(xe.Fragment,{children:"\ud83d\udcc4 Download Report (PDF)"})})})]})}var nd=n(36168),ad=n(40710),rd=n(56285),od=n(47518),td=n(61997),dd=n(5854),sd=n(57256);const ld="#ffffff",cd="rgba(148,163,184,0.18)",gd="#0f172a",md="#64748b",pd="#94a3b8",ud="#5eabb1",hd="rgba(94,171,177,0.12)",xd="#10b981",fd="rgba(16,185,129,0.12)",bd="#f59e0b",yd="rgba(245,158,11,0.12)",_d="#f43f5e",vd="rgba(244,63,94,0.12)",jd="#3b82f6",wd="rgba(59,130,246,0.12)",Ad="0 4px 20px rgba(15,23,42,0.07)",kd="0 8px 28px rgba(15,23,42,0.10)",$d=o.i7`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`,Sd=o.i7`
  0%   { background-position: -600px 0; }
  100% { background-position: 600px 0; }
`,Cd=(o.i7`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`,o.i7`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`,o.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
  padding-bottom: 48px;
  box-sizing: border-box;
  animation: ${$d} 0.35s ease both;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    gap: 16px;
    margin-top: 14px;
  }
`),zd=o.Ay.div`
  background:
    radial-gradient(ellipse at 80% 50%, rgba(94,171,177,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 15% 80%, rgba(139,92,246,0.14) 0%, transparent 50%),
    linear-gradient(135deg, #0c0f1d 0%, #1a2238 55%, #0c1630 100%);
  border-radius: 20px;
  padding: 28px 28px 24px;
  color: #f8fafc;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(10, 15, 40, 0.28);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 20px 18px 18px;
    border-radius: 14px;
  }
`,Md=o.Ay.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`,Ed=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Bd=o.Ay.h1`
  margin: 0;
  font-size: 1.7rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: #f8fafc;
  line-height: 1.2;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 1.35rem;
  }
`,Dd=o.Ay.p`
  margin: 0;
  font-size: 0.9rem;
  color: rgba(248, 250, 252, 0.6);
  line-height: 1.5;
  max-width: 520px;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 0.8rem;
  }
`,Td=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
  align-items: center;
`,Rd=o.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(248, 250, 252, 0.75);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  padding: 4px 10px;
`,Ld=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`,Hd=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  font-size: 0.82rem;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  ${e=>e.$primary?o.AH`
          border: none;
          background: ${ud};
          color: #fff;
          box-shadow: 0 4px 14px rgba(94, 171, 177, 0.4);
          &:hover { background: #4f9ea4; transform: translateY(-1px); }
        `:o.AH`
          border: 1px solid rgba(255,255,255,0.18);
          background: rgba(255,255,255,0.08);
          color: rgba(248,250,252,0.85);
          &:hover { background: rgba(255,255,255,0.14); }
        `}
`,qd=o.Ay.div`
  background: ${ld};
  border-radius: 16px;
  border: 1px solid ${cd};
  padding: 16px 20px;
  box-shadow: ${Ad};
  box-sizing: border-box;
`,Id=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
`,Fd=o.Ay.div`
  flex: 1;
  min-width: 200px;
  position: relative;
  display: flex;
  align-items: center;
`,Nd=o.Ay.span`
  position: absolute;
  left: 12px;
  color: ${pd};
  font-size: 1rem;
  pointer-events: none;
  display: flex;
`,Kd=o.Ay.input`
  width: 100%;
  height: 40px;
  padding: 0 12px 0 38px;
  border: 1.5px solid rgba(148, 163, 184, 0.3);
  border-radius: 10px;
  font-size: 0.875rem;
  color: ${gd};
  background: rgba(248, 250, 252, 0.9);
  outline: none;
  transition: border-color 0.15s;
  box-sizing: border-box;

  &::placeholder {
    color: ${pd};
  }

  &:focus {
    border-color: ${ud};
    background: #fff;
  }
`,Pd=o.Ay.select`
  height: 40px;
  padding: 0 32px 0 12px;
  border: 1.5px solid rgba(148, 163, 184, 0.3);
  border-radius: 10px;
  font-size: 0.82rem;
  font-weight: 500;
  color: ${md};
  background: rgba(248, 250, 252, 0.9) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 10px center;
  -webkit-appearance: none;
  appearance: none;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;

  &:focus {
    border-color: ${ud};
  }
`,Od=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`,Qd=o.Ay.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${pd};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
`,Jd=o.Ay.button`
  padding: 6px 12px;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  border: 1.5px solid
    ${e=>e.$active?ud:"rgba(148,163,184,0.3)"};
  background: ${e=>e.$active?hd:"transparent"};
  color: ${e=>e.$active?ud:md};

  &:hover {
    border-color: ${ud};
    color: ${ud};
    background: ${hd};
  }
`,Wd=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`,Gd=o.Ay.div`
  background: ${ld};
  border-radius: 16px;
  padding: 18px 16px 16px;
  border: 1px solid ${cd};
  box-shadow: ${Ad};
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  overflow: hidden;
  transition: box-shadow 0.2s, transform 0.2s;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${e=>e.$accent||ud};
    border-radius: 16px 16px 0 0;
  }

  &:hover {
    box-shadow: ${kd};
    transform: translateY(-2px);
  }
`,Vd=o.Ay.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  background: ${e=>e.$bg||hd};
  color: ${e=>e.$color||ud};
  margin-bottom: 4px;
  flex-shrink: 0;
`,Yd=o.Ay.span`
  font-size: 1.6rem;
  font-weight: 800;
  color: ${gd};
  line-height: 1;
  letter-spacing: -0.03em;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 1.3rem;
  }
`,Zd=o.Ay.span`
  font-size: 0.72rem;
  font-weight: 600;
  color: ${md};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  line-height: 1.3;
`,Ud=o.Ay.span`
  font-size: 0.72rem;
  color: ${e=>e.$positive?xd:e.$negative?_d:pd};
  font-weight: ${e=>e.$positive||e.$negative?"600":"400"};
  display: flex;
  align-items: center;
  gap: 3px;
  margin-top: auto;
`,Xd=o.Ay.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: 1fr;
  }
`,es=o.Ay.div`
  background: ${ld};
  border-radius: 16px;
  border: 1px solid ${cd};
  padding: 22px 20px;
  box-shadow: ${Ad};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,is=o.Ay.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`,ns=o.Ay.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${gd};
  letter-spacing: -0.02em;
`,as=o.Ay.p`
  margin: 4px 0 0 0;
  font-size: 0.8rem;
  color: ${md};
  line-height: 1.4;
`,rs=o.Ay.div`
  width: 100%;
  height: 12px;
  border-radius: 999px;
  overflow: hidden;
  display: flex;
  background: rgba(148,163,184,0.12);
`,os=o.Ay.div`
  height: 100%;
  background: ${e=>e.$color};
  transition: width 0.5s ease;
  min-width: ${e=>e.$value>0?"4px":"0"};
`,ts=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,ds=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,ss=o.Ay.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${e=>e.$color};
  flex-shrink: 0;
`,ls=o.Ay.span`
  font-size: 0.85rem;
  font-weight: 600;
  color: ${gd};
  min-width: 64px;
`,cs=o.Ay.div`
  flex: 1;
  height: 8px;
  background: rgba(148,163,184,0.12);
  border-radius: 999px;
  overflow: hidden;
`,gs=o.Ay.div`
  height: 100%;
  border-radius: 999px;
  background: ${e=>e.$color};
  transition: width 0.5s ease;
`,ms=o.Ay.span`
  font-size: 0.8rem;
  font-weight: 700;
  color: ${md};
  min-width: 40px;
  text-align: right;
`,ps=o.Ay.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${pd};
  min-width: 40px;
  text-align: right;
`,us=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,hs=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,xs=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 3px;
  min-width: 50px;
  font-size: 0.78rem;
  font-weight: 600;
  color: ${md};
`,fs=o.Ay.span`
  color: ${e=>e.$n>=4?"#f59e0b":3===e.$n?"#f97316":"#ef4444"};
  font-size: 0.85rem;
`,bs=o.Ay.div`
  flex: 1;
  height: 10px;
  background: rgba(148,163,184,0.12);
  border-radius: 999px;
  overflow: hidden;
`,ys=o.Ay.div`
  height: 100%;
  border-radius: 999px;
  background: ${e=>5===e.$n?"#10b981":4===e.$n?"#22c55e":3===e.$n?"#f59e0b":2===e.$n?"#f97316":"#ef4444"};
  transition: width 0.5s ease;
  min-width: ${e=>e.$count>0?"6px":"0"};
`,_s=o.Ay.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: ${gd};
  min-width: 22px;
  text-align: right;
`,vs=o.Ay.span`
  font-size: 0.72rem;
  color: ${pd};
  min-width: 36px;
  text-align: right;
`,js=o.Ay.div`
  background: ${ld};
  border-radius: 16px;
  border: 1px solid ${cd};
  padding: 22px 20px 16px;
  box-shadow: ${Ad};
  box-sizing: border-box;
`,ws=o.Ay.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;

  @media (max-width: ${t.L8.sm}px) {
    flex-direction: column;
    gap: 8px;
  }
`,As=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: 1fr;
  }
`,ks=o.Ay.div`
  background: ${ld};
  border-radius: 14px;
  border: 1px solid ${e=>e.$borderColor||cd};
  padding: 16px;
  box-shadow: ${Ad};
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: ${kd};
  }
`,$s=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,Ss=o.Ay.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  background: ${e=>e.$bg||wd};
  color: ${e=>e.$color||jd};
  flex-shrink: 0;
`,Cs=o.Ay.span`
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 999px;
  background: ${e=>e.$bg||wd};
  color: ${e=>e.$color||jd};
`,zs=o.Ay.p`
  margin: 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${gd};
  line-height: 1.4;
`,Ms=o.Ay.span`
  font-size: 0.75rem;
  color: ${md};
  line-height: 1.4;
`,Es=o.Ay.div`
  background: ${ld};
  border-radius: 16px;
  border: 1px solid ${cd};
  box-shadow: ${Ad};
  overflow: hidden;
`,Bs=o.Ay.div`
  padding: 18px 20px 14px;
  border-bottom: 1px solid rgba(148,163,184,0.12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`,Ds=o.Ay.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${gd};
  display: flex;
  align-items: center;
  gap: 8px;
`,Ts=o.Ay.span`
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: ${hd};
  color: ${ud};
`,Rs=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`,Ls=o.Ay.div`
  padding: 18px 20px;
  border-bottom: 1px solid rgba(148,163,184,0.1);
  display: flex;
  gap: 16px;
  cursor: pointer;
  transition: background 0.15s;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: rgba(248, 250, 252, 0.9);
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 14px 16px;
    flex-direction: column;
    gap: 10px;
  }
`,Hs=o.Ay.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: ${e=>"positive"===e.$mood?fd:"negative"===e.$mood?vd:yd};
  color: ${e=>"positive"===e.$mood?xd:"negative"===e.$mood?_d:bd};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  font-weight: 700;
  flex-shrink: 0;
`,qs=o.Ay.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,Is=o.Ay.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`,Fs=o.Ay.span`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${gd};
`,Ns=o.Ay.span`
  font-size: 0.75rem;
  color: ${pd};
  margin-left: auto;

  @media (max-width: ${t.L8.sm}px) {
    margin-left: 0;
  }
`,Ks=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 0.95rem;
`,Ps=o.Ay.span`
  color: #f59e0b;
  line-height: 1;
`,Os=o.Ay.span`
  color: rgba(148, 163, 184, 0.5);
  line-height: 1;
`,Qs=o.Ay.p`
  margin: 0;
  font-size: 0.875rem;
  color: ${md};
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,Js=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
`,Ws=o.Ay.span`
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 9px;
  border-radius: 999px;
  background: ${e=>"positive"===e.$mood?fd:"negative"===e.$mood?vd:yd};
  color: ${e=>"positive"===e.$mood?xd:"negative"===e.$mood?_d:bd};
`,Gs=o.Ay.span`
  font-size: 0.68rem;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(148,163,184,0.1);
  color: ${md};
`,Vs=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  @media (max-width: ${t.L8.sm}px) {
    align-self: flex-end;
  }
`,Ys=o.Ay.button`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid rgba(148,163,184,0.25);
  background: transparent;
  color: ${md};
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    background: ${hd};
    border-color: ${ud};
    color: ${ud};
  }
`,Zs=o.Ay.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  animation: ${o.i7`from{opacity:0}to{opacity:1}`} 0.18s ease;
`,Us=o.Ay.div`
  background: #fff;
  border-radius: 20px;
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.2);
  animation: ${o.i7`
    from{opacity:0;transform:scale(0.96) translateY(10px)}
    to{opacity:1;transform:scale(1) translateY(0)}
  `} 0.22s ease;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.3); border-radius: 4px; }
`,Xs=o.Ay.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid rgba(148,163,184,0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 1;
  border-radius: 20px 20px 0 0;
`,el=o.Ay.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${gd};
`,il=o.Ay.button`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid rgba(148,163,184,0.25);
  background: transparent;
  color: ${md};
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.15s;

  &:hover {
    background: ${vd};
    border-color: ${_d};
    color: ${_d};
  }
`,nl=o.Ay.div`
  padding: 20px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,al=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,rl=o.Ay.span`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${pd};
`,ol=o.Ay.span`
  font-size: 0.9rem;
  color: ${gd};
  line-height: 1.55;
`,tl=o.Ay.div`
  padding: 14px 16px;
  background: rgba(248, 250, 252, 0.9);
  border: 1px solid rgba(148,163,184,0.2);
  border-radius: 12px;
  font-size: 0.9rem;
  color: ${gd};
  line-height: 1.6;
  min-height: 60px;
`,dl=o.Ay.hr`
  border: none;
  border-top: 1px solid rgba(148,163,184,0.15);
  margin: 0;
`,sl=o.Ay.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`,ll=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  font-size: 0.82rem;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s;

  ${e=>e.$primary?o.AH`
          border: none;
          background: ${ud};
          color: #fff;
          box-shadow: 0 4px 14px rgba(94,171,177,0.35);
          &:hover { background: #4f9ea4; }
        `:o.AH`
          border: 1.5px solid rgba(148,163,184,0.3);
          background: transparent;
          color: ${md};
          &:hover { border-color: ${ud}; color: ${ud}; background: ${hd}; }
        `}
`,cl=o.Ay.div`
  padding: 52px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`,gl=o.Ay.div`
  font-size: 2.8rem;
  color: ${pd};
  line-height: 1;
`,ml=o.Ay.p`
  margin: 0;
  font-size: 0.975rem;
  font-weight: 700;
  color: ${gd};
`,pl=o.Ay.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${md};
  max-width: 300px;
  line-height: 1.5;
`,ul=o.AH`
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 600px 100%;
  animation: ${Sd} 1.4s infinite linear;
`,hl=o.Ay.div`
  height: ${e=>e.$h||"80px"};
  border-radius: 14px;
  ${ul}
`,xl=o.Ay.div`
  height: ${e=>e.$h||"14px"};
  width: ${e=>e.$w||"100%"};
  border-radius: 6px;
  ${ul}
  margin-bottom: ${e=>e.$mb||"0"}px;
`,fl=o.Ay.div`
  padding: 14px 18px;
  background: ${vd};
  border: 1px solid rgba(244, 63, 94, 0.25);
  border-radius: 12px;
  color: ${_d};
  font-size: 0.875rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
`,bl=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`,yl=o.Ay.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${gd};
  letter-spacing: -0.02em;
`,_l=o.Ay.p`
  margin: 0;
  font-size: 0.8rem;
  color: ${md};
`,vl=async e=>await r.A.get((0,Je.Ue)(e),{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}),jl=e=>{const i=Number(e);return isNaN(i)||i<1||i>5?null:i},wl=e=>{if(null===e||void 0===e)return"neutral";const i=Number(e);return i>=4?"positive":i>=3?"neutral":"negative"},Al=e=>{if(!e)return"\u2014";const i=new Date(e);return isNaN(i)?"\u2014":i.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})},kl=e=>{if(!e)return"\u2014";const i=new Date(e);return isNaN(i)?"\u2014":i.toLocaleDateString("en-GB",{day:"2-digit",month:"short"})},$l=e=>{if(!e)return"\u2014";const i=new Date(e);if(isNaN(i))return"\u2014";const n=Date.now()-i.getTime(),a=Math.floor(n/6e4);if(a<1)return"Just now";if(a<60)return`${a}m ago`;const r=Math.floor(a/60);if(r<24)return`${r}h ago`;const o=Math.floor(r/24);return o<30?`${o}d ago`:Al(e)},Sl=e=>{let{rating:i,size:n="0.95rem"}=e;const a=jl(i)||0;return(0,xe.jsx)(Ks,{children:[1,2,3,4,5].map((e=>e<=a?(0,xe.jsx)(Ps,{style:{fontSize:n},children:"\u2605"},e):(0,xe.jsx)(Os,{style:{fontSize:n},children:"\u2605"},e)))})},Cl=e=>{let{name:i,mood:n}=e;const a=(i||"?").trim().charAt(0).toUpperCase();return(0,xe.jsx)(Hs,{$mood:n,children:a})};function zl(){const[e,i]=(0,a.useState)([]),[n,r]=(0,a.useState)(!1),[o,t]=(0,a.useState)(""),[d,s]=(0,a.useState)(""),[l,c]=(0,a.useState)("all"),[g,m]=(0,a.useState)("all"),[p,u]=(0,a.useState)("newest"),[h,x]=(0,a.useState)(null),f=(0,a.useMemo)((()=>{const e=(0,ue.getCookie)("userInfo")||"{}";try{return JSON.parse(e)}catch{return{}}}),[]),b=null===f||void 0===f?void 0:f.restaurant_id,y=(0,a.useCallback)((()=>{b&&(r(!0),t(""),vl(b).then((e=>{var n;const a=(null===e||void 0===e||null===(n=e.data)||void 0===n?void 0:n.data)||(null===e||void 0===e?void 0:e.data)||[];i(Array.isArray(a)?a:[])})).catch((()=>{t("Failed to load feedback data. Please try again."),i([])})).finally((()=>r(!1))))}),[b]);(0,a.useEffect)((()=>{y()}),[y]);const _=(0,a.useMemo)((()=>e.map(((e,i)=>{var n;return{id:null!==(n=e.id)&&void 0!==n?n:i,rating:jl(e.rating),comment:e.comments||e.comment||e.feedback_text||"",createdAt:e.created_at||e.createdAt||null,customerName:e.customer_name||e.user_name||e.name||null,branch:e.branch_name||e.branch||null,orderType:e.order_type||e.orderType||null,mood:wl(jl(e.rating))}}))),[e]),v=(0,a.useMemo)((()=>{const e=_.length,i=_.filter((e=>null!==e.rating)),n=i.reduce(((e,i)=>e+i.rating),0),a=i.length?(n/i.length).toFixed(1):null,r=Date.now(),o=2592e6,t=_.filter((e=>e.createdAt&&r-new Date(e.createdAt)<=o)).length,d=_.filter((e=>{if(!e.createdAt)return!1;const i=r-new Date(e.createdAt);return i>o&&i<=5184e6})).length,s=_.filter((e=>e.createdAt&&r-new Date(e.createdAt)<=6048e5)).length,l=_.filter((e=>"positive"===e.mood)).length;return{total:e,avgRating:a,thisMonth:t,lastMonth:d,last7:s,positiveCount:l,negativeCount:_.filter((e=>"negative"===e.mood)).length,positiveRate:e?Math.round(l/e*100):0}}),[_]),j=(0,a.useMemo)((()=>{const e=_.length||1,i=_.filter((e=>"positive"===e.mood)).length,n=_.filter((e=>"neutral"===e.mood)).length,a=_.filter((e=>"negative"===e.mood)).length;return[{label:"Positive",count:i,pct:Math.round(i/e*100),color:"#10b981"},{label:"Neutral",count:n,pct:Math.round(n/e*100),color:"#f59e0b"},{label:"Negative",count:a,pct:Math.round(a/e*100),color:"#f43f5e"}]}),[_]),w=(0,a.useMemo)((()=>{const e=_.filter((e=>null!==e.rating)).length||1;return[5,4,3,2,1].map((i=>{const n=_.filter((e=>e.rating===i)).length;return{n:i,count:n,pct:Math.round(n/e*100)}}))}),[_]),A=(0,a.useMemo)((()=>{const e={},i=new Date;for(let n=13;n>=0;n--){const a=new Date(i);a.setDate(a.getDate()-n);const r=kl(a.toISOString());e[r]={date:r,count:0,totalRating:0,rated:0}}return _.forEach((i=>{if(!i.createdAt)return;if(Date.now()-new Date(i.createdAt)>12096e5)return;const n=kl(i.createdAt);e[n]&&(e[n].count+=1,null!==i.rating&&(e[n].totalRating+=i.rating,e[n].rated+=1))})),Object.values(e).map((e=>({date:e.date,Feedbacks:e.count,"Avg Rating":e.rated?+(e.totalRating/e.rated).toFixed(1):0})))}),[_]),k=(0,a.useMemo)((()=>{const e=[];if(0===_.length)return e.push({icon:(0,xe.jsx)(Y.fm3,{}),bg:"rgba(59,130,246,0.1)",color:"#3b82f6",chip:"Tip",chipBg:"rgba(59,130,246,0.1)",chipColor:"#3b82f6",borderColor:"rgba(59,130,246,0.2)",text:"No feedback yet.",action:"Share your menu link with customers and encourage them to rate their experience."}),e;v.positiveRate>=75&&e.push({icon:(0,xe.jsx)(Y.lFw,{}),bg:"rgba(16,185,129,0.1)",color:"#10b981",chip:"Great",chipBg:"rgba(16,185,129,0.1)",chipColor:"#10b981",borderColor:"rgba(16,185,129,0.2)",text:`${v.positiveRate}% of feedback is positive \u2014 customers love you!`,action:"Keep up the great work and consider promoting positive reviews."}),v.negativeCount>0&&e.push({icon:(0,xe.jsx)(Y.Wux,{}),bg:"rgba(244,63,94,0.1)",color:"#f43f5e",chip:"Attention",chipBg:"rgba(244,63,94,0.1)",chipColor:"#f43f5e",borderColor:"rgba(244,63,94,0.2)",text:`${v.negativeCount} negative review${v.negativeCount>1?"s":""} need${1===v.negativeCount?"s":""} attention.`,action:"Review low-rated feedback and address any recurring issues to improve customer satisfaction."}),0===v.last7&&_.length>0&&e.push({icon:(0,xe.jsx)(Y.Z0e,{}),bg:"rgba(245,158,11,0.1)",color:"#f59e0b",chip:"Notice",chipBg:"rgba(245,158,11,0.1)",chipColor:"#f59e0b",borderColor:"rgba(245,158,11,0.2)",text:"No feedback received in the last 7 days.",action:"Try prompting customers via QR code at checkout to leave feedback."}),v.avgRating&&Number(v.avgRating)>=4.5&&e.push({icon:(0,xe.jsx)(Y.imn,{}),bg:"rgba(139,92,246,0.1)",color:"#8b5cf6",chip:"Insight",chipBg:"rgba(139,92,246,0.1)",chipColor:"#8b5cf6",borderColor:"rgba(139,92,246,0.2)",text:`Excellent average rating of ${v.avgRating}/5.`,action:"Highlight your top rating on marketing materials."});const i=_.filter((e=>!e.comment)).length;return i>0&&i>=.5*_.length&&e.push({icon:(0,xe.jsx)(Y.MJW,{}),bg:"rgba(59,130,246,0.1)",color:"#3b82f6",chip:"Tip",chipBg:"rgba(59,130,246,0.1)",chipColor:"#3b82f6",borderColor:"rgba(59,130,246,0.2)",text:"Many customers left ratings but no comments.",action:"Add a short prompt asking customers to describe their experience."}),v.thisMonth>v.lastMonth&&v.lastMonth>0&&e.push({icon:(0,xe.jsx)(Y.imn,{}),bg:"rgba(16,185,129,0.1)",color:"#10b981",chip:"Growing",chipBg:"rgba(16,185,129,0.1)",chipColor:"#10b981",borderColor:"rgba(16,185,129,0.2)",text:`Feedback volume up ${v.thisMonth-v.lastMonth} vs last month.`,action:"Keep engaging customers\u2014feedback is increasing which helps improve your service."}),e.length<2&&e.push({icon:(0,xe.jsx)(Y.fm3,{}),bg:"rgba(59,130,246,0.1)",color:"#3b82f6",chip:"Tip",chipBg:"rgba(59,130,246,0.1)",chipColor:"#3b82f6",borderColor:"rgba(59,130,246,0.2)",text:"Encourage more customers to share their experience.",action:"Display a feedback QR code on tables, receipts, and packaging."}),e}),[_,v]),$=(0,a.useMemo)((()=>{let e=[..._];if(d.trim()){const i=d.toLowerCase();e=e.filter((e=>e.comment&&e.comment.toLowerCase().includes(i)||e.customerName&&e.customerName.toLowerCase().includes(i)))}if("all"!==l){const i=Number(l);e=e.filter((e=>e.rating===i))}return"all"!==g&&(e=e.filter((e=>e.mood===g))),e.sort(((e,i)=>{const n=e.createdAt?new Date(e.createdAt):new Date(0),a=i.createdAt?new Date(i.createdAt):new Date(0);if("newest"===p)return a-n;if("oldest"===p)return n-a;if("highest"===p)return(i.rating||0)-(e.rating||0);if("lowest"===p)return(e.rating||0)-(i.rating||0);if("negative"===p){const n={negative:0,neutral:1,positive:2};return n[e.mood]-n[i.mood]}return a-n})),e}),[_,d,l,g,p]),S=(0,a.useMemo)((()=>{if(0===v.lastMonth)return v.thisMonth>0?"New this month":null;const e=v.thisMonth-v.lastMonth,i=Math.round(Math.abs(e/v.lastMonth*100));return e>=0?`+${i}% vs last month`:`-${i}% vs last month`}),[v]);return(0,xe.jsxs)(Cd,{children:[(0,xe.jsx)(zd,{children:(0,xe.jsxs)(Md,{children:[(0,xe.jsxs)(Ed,{children:[(0,xe.jsx)(Bd,{children:"Customer Feedback"}),(0,xe.jsx)(Dd,{children:"Track satisfaction, comments, and customer mood across your menu."}),(0,xe.jsxs)(Td,{children:[(0,xe.jsxs)(Rd,{children:[(0,xe.jsx)(Y.wje,{}),n?"Loading\u2026":`${v.total} total feedback`]}),v.avgRating&&(0,xe.jsxs)(Rd,{children:[(0,xe.jsx)(Y.wgd,{}),v.avgRating," / 5 avg rating"]}),v.thisMonth>0&&(0,xe.jsxs)(Rd,{children:[(0,xe.jsx)(Y.dDC,{}),v.thisMonth," this month"]})]})]}),(0,xe.jsx)(Ld,{children:(0,xe.jsxs)(Hd,{type:"button",onClick:y,title:"Refresh",children:[(0,xe.jsx)(Y.joZ,{size:16}),"Refresh"]})})]})}),o&&(0,xe.jsxs)(fl,{children:[(0,xe.jsx)(Y.Wux,{size:18}),o]}),(0,xe.jsxs)(Wd,{children:[(0,xe.jsxs)(Gd,{$accent:"#5eabb1",children:[(0,xe.jsx)(Vd,{$bg:"rgba(94,171,177,0.12)",$color:"#5eabb1",children:(0,xe.jsx)(Y.wje,{})}),(0,xe.jsx)(Yd,{children:n?"\u2014":v.total}),(0,xe.jsx)(Zd,{children:"Total Feedbacks"}),(0,xe.jsx)(Ud,{children:"All time"})]}),(0,xe.jsxs)(Gd,{$accent:"#f59e0b",children:[(0,xe.jsx)(Vd,{$bg:"rgba(245,158,11,0.12)",$color:"#f59e0b",children:(0,xe.jsx)(Y.wgd,{})}),(0,xe.jsx)(Yd,{children:n?"\u2014":v.avgRating?`${v.avgRating}`:"\u2014"}),(0,xe.jsx)(Zd,{children:"Average Rating"}),(0,xe.jsx)(Ud,{children:"out of 5"})]}),(0,xe.jsxs)(Gd,{$accent:"#3b82f6",children:[(0,xe.jsx)(Vd,{$bg:"rgba(59,130,246,0.12)",$color:"#3b82f6",children:(0,xe.jsx)(Y.dDC,{})}),(0,xe.jsx)(Yd,{children:n?"\u2014":v.thisMonth}),(0,xe.jsx)(Zd,{children:"This Month"}),(0,xe.jsx)(Ud,{$positive:v.lastMonth>0&&v.thisMonth>v.lastMonth,$negative:v.lastMonth>0&&v.thisMonth<v.lastMonth,children:n?"":(0,xe.jsxs)(xe.Fragment,{children:[v.lastMonth>0&&v.thisMonth>v.lastMonth&&(0,xe.jsx)(Y.Awo,{size:11}),v.lastMonth>0&&v.thisMonth<v.lastMonth&&(0,xe.jsx)(Y.TYx,{size:11}),S||"Recent activity"]})})]}),(0,xe.jsxs)(Gd,{$accent:"#10b981",children:[(0,xe.jsx)(Vd,{$bg:"rgba(16,185,129,0.12)",$color:"#10b981",children:(0,xe.jsx)(Y.tC7,{})}),(0,xe.jsx)(Yd,{children:n?"\u2014":`${v.positiveRate}%`}),(0,xe.jsx)(Zd,{children:"Positive Rate"}),(0,xe.jsxs)(Ud,{$positive:v.positiveRate>=70,children:[v.positiveCount," positive reviews"]})]}),(0,xe.jsxs)(Gd,{$accent:"#f43f5e",children:[(0,xe.jsx)(Vd,{$bg:"rgba(244,63,94,0.12)",$color:"#f43f5e",children:(0,xe.jsx)(Y.ucT,{})}),(0,xe.jsx)(Yd,{children:n?"\u2014":v.negativeCount}),(0,xe.jsx)(Zd,{children:"Negative Count"}),(0,xe.jsx)(Ud,{$negative:v.negativeCount>0,children:v.negativeCount>0?"Needs review":"None \u2014 great!"})]}),(0,xe.jsxs)(Gd,{$accent:"#8b5cf6",children:[(0,xe.jsx)(Vd,{$bg:"rgba(139,92,246,0.12)",$color:"#8b5cf6",children:(0,xe.jsx)(Y.FFH,{})}),(0,xe.jsx)(Yd,{children:n?"\u2014":v.last7}),(0,xe.jsx)(Zd,{children:"Last 7 Days"}),(0,xe.jsx)(Ud,{children:0===v.last7?"No recent feedback":"Recent activity"})]})]}),!n&&(0,xe.jsxs)(Xd,{children:[(0,xe.jsxs)(es,{children:[(0,xe.jsx)(is,{children:(0,xe.jsxs)(bl,{children:[(0,xe.jsx)(ns,{children:"Sentiment Overview"}),(0,xe.jsx)(as,{children:"Customer mood based on star ratings"})]})}),0===_.length?(0,xe.jsxs)(cl,{style:{padding:"24px 0"},children:[(0,xe.jsx)(gl,{children:"\ud83d\ude36"}),(0,xe.jsx)(ml,{children:"No data yet"})]}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(rs,{children:j.map((e=>(0,xe.jsx)(os,{$color:e.color,style:{width:`${e.pct}%`},title:`${e.label}: ${e.pct}%`},e.label)))}),(0,xe.jsx)(ts,{children:j.map((e=>(0,xe.jsxs)(ds,{children:[(0,xe.jsx)(ss,{$color:e.color}),(0,xe.jsx)(ls,{children:e.label}),(0,xe.jsx)(cs,{children:(0,xe.jsx)(gs,{$color:e.color,style:{width:`${e.pct}%`}})}),(0,xe.jsx)(ms,{children:e.count}),(0,xe.jsxs)(ps,{children:[e.pct,"%"]})]},e.label)))})]})]}),(0,xe.jsxs)(es,{children:[(0,xe.jsx)(is,{children:(0,xe.jsxs)(bl,{children:[(0,xe.jsx)(ns,{children:"Rating Distribution"}),(0,xe.jsx)(as,{children:"Breakdown by star rating"})]})}),(0,xe.jsx)(us,{children:w.map((e=>{let{n:i,count:n,pct:a}=e;return(0,xe.jsxs)(hs,{children:[(0,xe.jsxs)(xs,{children:[(0,xe.jsx)(fs,{$n:i,children:"\u2605"}),i," star"]}),(0,xe.jsx)(bs,{children:(0,xe.jsx)(ys,{$n:i,$count:n,style:{width:`${a}%`}})}),(0,xe.jsx)(_s,{children:n}),(0,xe.jsxs)(vs,{children:[a,"%"]})]},i)}))})]})]}),n&&(0,xe.jsxs)(Xd,{children:[(0,xe.jsx)(hl,{$h:"220px"}),(0,xe.jsx)(hl,{$h:"220px"})]}),!n&&(0,xe.jsxs)(js,{children:[(0,xe.jsx)(ws,{children:(0,xe.jsxs)(bl,{children:[(0,xe.jsx)(yl,{children:"Feedback Trend"}),(0,xe.jsx)(_l,{children:"Daily feedback volume and average rating \u2014 last 14 days"})]})}),A.every((e=>0===e.Feedbacks))?(0,xe.jsxs)(cl,{children:[(0,xe.jsx)(gl,{children:"\ud83d\udcc8"}),(0,xe.jsx)(ml,{children:"No recent trend data"}),(0,xe.jsx)(pl,{children:"Once customers start leaving feedback, your trend will appear here."})]}):(0,xe.jsx)(nd.u,{width:"100%",height:260,children:(0,xe.jsxs)(ad.E,{data:A,margin:{top:4,right:8,left:-24,bottom:0},children:[(0,xe.jsx)(rd.d,{strokeDasharray:"3 3",stroke:"rgba(148,163,184,0.15)"}),(0,xe.jsx)(od.W,{dataKey:"date",tick:{fontSize:11,fill:"#94a3b8"},axisLine:!1,tickLine:!1,interval:1}),(0,xe.jsx)(td.h,{tick:{fontSize:11,fill:"#94a3b8"},axisLine:!1,tickLine:!1}),(0,xe.jsx)(dd.m,{contentStyle:{borderRadius:"10px",border:"1px solid rgba(148,163,184,0.2)",boxShadow:"0 8px 24px rgba(15,23,42,0.1)",fontSize:"12px"}}),(0,xe.jsx)(sd.yP,{dataKey:"Feedbacks",fill:"#5eabb1",radius:[4,4,0,0],maxBarSize:32})]})})]}),n&&(0,xe.jsx)(hl,{$h:"280px"}),!n&&k.length>0&&(0,xe.jsxs)("div",{children:[(0,xe.jsx)(yl,{style:{marginBottom:"12px"},children:"Smart Insights"}),(0,xe.jsx)(As,{children:k.map(((e,i)=>(0,xe.jsxs)(ks,{$borderColor:e.borderColor,children:[(0,xe.jsxs)($s,{children:[(0,xe.jsx)(Ss,{$bg:e.bg,$color:e.color,children:e.icon}),(0,xe.jsx)(Cs,{$bg:e.chipBg,$color:e.chipColor,children:e.chip})]}),(0,xe.jsx)(zs,{children:e.text}),(0,xe.jsx)(Ms,{children:e.action})]},i)))})]}),(0,xe.jsxs)(qd,{children:[(0,xe.jsxs)(Id,{children:[(0,xe.jsxs)(Fd,{children:[(0,xe.jsx)(Nd,{children:(0,xe.jsx)(Y.gZ7,{})}),(0,xe.jsx)(Kd,{type:"text",placeholder:"Search comments or customer name\u2026",value:d,onChange:e=>s(e.target.value)})]}),(0,xe.jsxs)(Pd,{value:l,onChange:e=>c(e.target.value),"aria-label":"Filter by rating",children:[(0,xe.jsx)("option",{value:"all",children:"All ratings"}),(0,xe.jsx)("option",{value:"5",children:"\u2605\u2605\u2605\u2605\u2605 5 Stars"}),(0,xe.jsx)("option",{value:"4",children:"\u2605\u2605\u2605\u2605\u2606 4 Stars"}),(0,xe.jsx)("option",{value:"3",children:"\u2605\u2605\u2605\u2606\u2606 3 Stars"}),(0,xe.jsx)("option",{value:"2",children:"\u2605\u2605\u2606\u2606\u2606 2 Stars"}),(0,xe.jsx)("option",{value:"1",children:"\u2605\u2606\u2606\u2606\u2606 1 Star"})]}),(0,xe.jsxs)(Pd,{value:g,onChange:e=>m(e.target.value),"aria-label":"Filter by mood",children:[(0,xe.jsx)("option",{value:"all",children:"All moods"}),(0,xe.jsx)("option",{value:"positive",children:"\ud83d\ude0a Positive"}),(0,xe.jsx)("option",{value:"neutral",children:"\ud83d\ude10 Neutral"}),(0,xe.jsx)("option",{value:"negative",children:"\ud83d\ude1e Negative"})]})]}),(0,xe.jsxs)(Od,{style:{marginTop:"12px"},children:[(0,xe.jsx)(Qd,{children:"Sort:"}),[{key:"newest",label:"Newest"},{key:"oldest",label:"Oldest"},{key:"highest",label:"Highest rating"},{key:"lowest",label:"Lowest rating"},{key:"negative",label:"Needs attention"}].map((e=>(0,xe.jsx)(Jd,{$active:p===e.key,onClick:()=>u(e.key),children:e.label},e.key)))]})]}),(0,xe.jsxs)(Es,{children:[(0,xe.jsx)(Bs,{children:(0,xe.jsxs)(Ds,{children:["All Feedback",(0,xe.jsx)(Ts,{children:$.length})]})}),(0,xe.jsx)(Rs,{children:n?(0,xe.jsx)("div",{style:{padding:"16px 20px",display:"flex",flexDirection:"column",gap:"12px"},children:[1,2,3].map((e=>(0,xe.jsxs)("div",{style:{display:"flex",gap:"14px",alignItems:"center"},children:[(0,xe.jsx)(hl,{$h:"44px",style:{width:"44px",flexShrink:0,borderRadius:"12px"}}),(0,xe.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:"8px"},children:[(0,xe.jsx)(xl,{$h:"14px",$w:"40%"}),(0,xe.jsx)(xl,{$h:"12px",$w:"80%"}),(0,xe.jsx)(xl,{$h:"10px",$w:"30%"})]})]},e)))}):0===$.length?(0,xe.jsxs)(cl,{children:[(0,xe.jsx)(gl,{children:"\ud83d\udd0d"}),(0,xe.jsx)(ml,{children:0===_.length?"No feedback yet":"No results match your filters"}),(0,xe.jsx)(pl,{children:0===_.length?"Share your menu link with customers and encourage them to rate their experience.":"Try adjusting your search or filters to find what you're looking for."})]}):$.map((e=>(0,xe.jsxs)(Ls,{onClick:()=>x(e),children:[(0,xe.jsx)(Cl,{name:e.customerName||"Anonymous",mood:e.mood}),(0,xe.jsxs)(qs,{children:[(0,xe.jsxs)(Is,{children:[(0,xe.jsx)(Fs,{children:e.customerName||"Anonymous customer"}),null!==e.rating&&(0,xe.jsx)(Sl,{rating:e.rating}),(0,xe.jsx)(Ns,{children:$l(e.createdAt)})]}),e.comment?(0,xe.jsx)(Qs,{children:e.comment}):(0,xe.jsx)(Qs,{style:{fontStyle:"italic",opacity:.55},children:"No comment left"}),(0,xe.jsxs)(Js,{children:[(0,xe.jsx)(Ws,{$mood:e.mood,children:"positive"===e.mood?"\ud83d\ude0a Positive":"negative"===e.mood?"\ud83d\ude1e Negative":"\ud83d\ude10 Neutral"}),e.branch&&(0,xe.jsxs)(Gs,{children:["\ud83d\udccd ",e.branch]}),e.orderType&&(0,xe.jsxs)(Gs,{children:["\ud83d\udef5 ",e.orderType]}),null!==e.rating&&(0,xe.jsxs)(Gs,{children:["\u2b50 ",e.rating,"/5"]})]})]}),(0,xe.jsx)(Vs,{onClick:e=>e.stopPropagation(),children:e.comment&&(0,xe.jsx)(Ys,{type:"button",title:"Copy comment",onClick:i=>((e,i)=>{e.stopPropagation(),i&&navigator.clipboard&&navigator.clipboard.writeText(i).catch((()=>{}))})(i,e.comment),children:(0,xe.jsx)(Y.kn0,{size:15})})})]},e.id)))})]}),h&&(0,xe.jsx)(Zs,{onClick:()=>x(null),children:(0,xe.jsxs)(Us,{onClick:e=>e.stopPropagation(),children:[(0,xe.jsxs)(Xs,{children:[(0,xe.jsx)(el,{children:"Feedback Detail"}),(0,xe.jsx)(il,{type:"button",onClick:()=>x(null),"aria-label":"Close",children:(0,xe.jsx)(Y.m6K,{})})]}),(0,xe.jsxs)(nl,{children:[(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Customer"}),(0,xe.jsx)(ol,{children:h.customerName||"Anonymous customer"})]}),(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Rating"}),(0,xe.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[(0,xe.jsx)(Sl,{rating:h.rating,size:"1.2rem"}),(0,xe.jsx)(ol,{children:null!==h.rating?`${h.rating} / 5`:"Not rated"})]})]}),(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Mood"}),(0,xe.jsx)(Ws,{$mood:h.mood,children:"positive"===h.mood?"\ud83d\ude0a Positive":"negative"===h.mood?"\ud83d\ude1e Negative":"\ud83d\ude10 Neutral"})]}),(0,xe.jsx)(dl,{}),(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Comment"}),(0,xe.jsx)(tl,{children:h.comment||(0,xe.jsx)("span",{style:{color:"#94a3b8",fontStyle:"italic"},children:"No comment provided"})})]}),(0,xe.jsx)(dl,{}),(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Date"}),(0,xe.jsx)(ol,{children:Al(h.createdAt)})]}),h.branch&&(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Branch"}),(0,xe.jsx)(ol,{children:h.branch})]}),h.orderType&&(0,xe.jsxs)(al,{children:[(0,xe.jsx)(rl,{children:"Order Type"}),(0,xe.jsx)(ol,{children:h.orderType})]}),(0,xe.jsx)(dl,{}),(0,xe.jsxs)(sl,{children:[h.comment&&(0,xe.jsxs)(ll,{type:"button",onClick:()=>{navigator.clipboard&&navigator.clipboard.writeText(h.comment).catch((()=>{}))},children:[(0,xe.jsx)(Y.kn0,{size:15}),"Copy comment"]}),(0,xe.jsx)(ll,{type:"button",$primary:!0,onClick:()=>x(null),children:"Done"})]})]})]})})]})}var Ml=n(90414);const El="#ffffff",Bl="rgba(148,163,184,0.18)",Dl="#0f172a",Tl="#64748b",Rl="#94a3b8",Ll="#5eabb1",Hl="rgba(94,171,177,0.12)",ql="#6366f1",Il="rgba(99,102,241,0.12)",Fl="#10b981",Nl="rgba(16,185,129,0.12)",Kl="#f43f5e",Pl="rgba(244,63,94,0.12)",Ol="#0ea5e9",Ql="rgba(14,165,233,0.12)",Jl="0 4px 20px rgba(15,23,42,0.07)",Wl="0 8px 28px rgba(15,23,42,0.10)",Gl=o.i7`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`,Vl=o.i7`
  0%   { background-position: -600px 0; }
  100% { background-position:  600px 0; }
`,Yl=o.AH`
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 600px 100%;
  animation: ${Vl} 1.4s infinite linear;
`,Zl=o.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 20px;
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  box-sizing: border-box;
  animation: ${Gl} 0.35s ease both;
  padding-bottom: 40px;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    gap: 14px;
    margin-top: 14px;
  }
`,Ul=o.Ay.div`
  background:
    radial-gradient(ellipse at 80% 50%, rgba(94,171,177,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 15% 80%, rgba(139,92,246,0.14) 0%, transparent 50%),
    linear-gradient(135deg, #0c0f1d 0%, #1a2238 55%, #0c1630 100%);
  border-radius: 20px;
  padding: 28px 28px 24px;
  color: #f8fafc;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(10, 15, 40, 0.28);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 20px 18px 18px;
    border-radius: 16px;
  }
`,Xl=o.Ay.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
`,ec=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,ic=(o.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`,o.Ay.h1`
  margin: 0;
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: #f8fafc;
  line-height: 1.2;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 1.3rem;
  }
`),nc=o.Ay.p`
  margin: 0;
  font-size: 0.88rem;
  color: rgba(248, 250, 252, 0.6);
  line-height: 1.5;
  max-width: 520px;
`,ac=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-top: 2px;
`,rc=o.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  color: rgba(248, 250, 252, 0.75);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  padding: 4px 10px;
`,oc=(o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  ${e=>e.$primary?o.AH`
          border: none;
          background: ${Ll};
          color: #fff;
          box-shadow: 0 4px 14px rgba(94, 171, 177, 0.4);
          &:hover { background: #4f9ea4; transform: translateY(-1px); }
        `:o.AH`
          border: 1px solid rgba(255,255,255,0.18);
          background: rgba(255,255,255,0.08);
          color: rgba(248,250,252,0.85);
          &:hover { background: rgba(255,255,255,0.14); }
        `}
`,o.Ay.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`),tc=o.Ay.div`
  background: ${El};
  border-radius: 16px;
  padding: 18px 16px 16px;
  border: 1px solid ${Bl};
  box-shadow: ${Jl};
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
  overflow: hidden;
  transition: box-shadow 0.2s, transform 0.2s;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${e=>e.$accent||Ll};
    border-radius: 16px 16px 0 0;
  }

  &:hover {
    box-shadow: ${Wl};
    transform: translateY(-2px);
  }
`,dc=o.Ay.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  background: ${e=>e.$bg||Hl};
  color: ${e=>e.$color||Ll};
  margin-bottom: 2px;
  flex-shrink: 0;
`,sc=o.Ay.span`
  font-size: 1.55rem;
  font-weight: 800;
  color: ${Dl};
  line-height: 1;
  letter-spacing: -0.03em;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 1.25rem;
  }
`,lc=o.Ay.span`
  font-size: 0.7rem;
  font-weight: 700;
  color: ${Tl};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  line-height: 1.3;
`,cc=o.Ay.span`
  font-size: 0.71rem;
  color: ${Rl};
  font-weight: 400;
  margin-top: auto;
`,gc=o.Ay.div`
  display: grid;
  grid-template-columns: 42% 1fr;
  gap: 14px;
  align-items: start;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: 1fr;
  }
`,mc=o.Ay.div`
  background: ${El};
  border-radius: 16px;
  border: 1px solid ${Bl};
  box-shadow: ${Jl};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`,pc=(0,o.Ay)(mc)``,uc=o.Ay.div`
  padding: 16px 18px 12px;
  border-bottom: 1px solid rgba(148,163,184,0.12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`,hc=o.Ay.h3`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: ${Dl};
`,xc=o.Ay.span`
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  background: ${Hl};
  color: ${Ll};
`,fc=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid rgba(148,163,184,0.1);
`,bc=(o.Ay.div`
  flex: 1;
  min-width: 140px;
  position: relative;
  display: flex;
  align-items: center;
`,o.Ay.span`
  position: absolute;
  left: 9px;
  color: ${Rl};
  font-size: 0.95rem;
  pointer-events: none;
  display: flex;
`,o.Ay.input`
  width: 100%;
  height: 36px;
  padding: 0 10px 0 32px;
  border: 1.5px solid rgba(148,163,184,0.25);
  border-radius: 10px;
  font-size: 0.82rem;
  color: ${Dl};
  background: rgba(248,250,252,0.9);
  outline: none;
  transition: border-color 0.15s;
  box-sizing: border-box;

  &::placeholder { color: ${Rl}; }
  &:focus { border-color: ${Ll}; background: #fff; }
`),yc=o.Ay.select`
  height: 36px;
  padding: 0 28px 0 10px;
  border: 1.5px solid rgba(148,163,184,0.25);
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 500;
  color: ${Tl};
  background: rgba(248,250,252,0.9) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 8px center;
  -webkit-appearance: none;
  appearance: none;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;

  &:focus { border-color: ${Ll}; }
`,_c=o.Ay.div`
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: 540px;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.25); border-radius: 4px; }
`,vc=o.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(148,163,184,0.1);
  cursor: pointer;
  transition: background 0.15s, border-left-color 0.15s;
  border-left: 3px solid
    ${e=>e.selected?Ll:"transparent"};
  background: ${e=>e.selected?"rgba(94,171,177,0.06)":"transparent"};
  position: relative;

  &:last-child { border-bottom: none; }

  &:hover {
    background: ${e=>e.selected?"rgba(94,171,177,0.08)":"rgba(248,250,252,0.9)"};
  }
`,jc=o.Ay.div`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 700;
  background: ${e=>"suggestion"===e.$type?Ql:"question"===e.$type?Il:Hl};
  color: ${e=>"suggestion"===e.$type?Ol:"question"===e.$type?ql:Ll};
`,wc=o.Ay.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
`,Ac=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`,kc=o.Ay.span`
  font-size: 0.875rem;
  font-weight: 700;
  color: ${Dl};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`,$c=o.Ay.span`
  font-size: 0.68rem;
  color: ${Rl};
  white-space: nowrap;
  flex-shrink: 0;
`,Sc=o.Ay.span`
  font-size: 0.78rem;
  color: ${Tl};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
`,Cc=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
  align-items: center;
`,zc=o.Ay.span`
  font-size: 0.68rem;
  color: ${Tl};
`,Mc=o.AH`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid transparent;
`,Ec=o.Ay.span`
  ${Mc}
  ${e=>{let{variant:i}=e;const n=String(i||"").toLowerCase();return n.includes("status-new")?"background: rgba(59,130,246,0.12); color: #1d4ed8; border-color: rgba(59,130,246,0.25);":n.includes("status-in_progress")?"background: rgba(245,158,11,0.12); color: #b45309; border-color: rgba(245,158,11,0.25);":n.includes("status-resolved")?"background: rgba(16,185,129,0.12); color: #047857; border-color: rgba(16,185,129,0.25);":n.includes("status-closed")?"background: rgba(148,163,184,0.18); color: #475569; border-color: rgba(148,163,184,0.3);":n.includes("type-question")?"background: rgba(99,102,241,0.12); color: #4338ca; border-color: rgba(99,102,241,0.25);":n.includes("type-suggestion")?"background: rgba(14,165,233,0.12); color: #0369a1; border-color: rgba(14,165,233,0.25);":n.includes("channel")?"background: rgba(168,85,247,0.12); color: #7e22ce; border-color: rgba(168,85,247,0.25);":"background: rgba(99,102,241,0.12); color: #4338ca; border-color: rgba(99,102,241,0.25);"}}
`,Bc=(o.Ay.div`
  padding: 36px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: ${Rl};
  font-size: 0.875rem;
`,o.Ay.button`
  margin: 12px auto;
  display: block;
  padding: 9px 20px;
  border-radius: 10px;
  border: 1.5px solid rgba(148,163,184,0.3);
  background: transparent;
  font-size: 0.82rem;
  font-weight: 600;
  color: ${Tl};
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: ${Ll};
    color: ${Ll};
    background: ${Hl};
  }

  &:disabled { opacity: 0.55; cursor: not-allowed; }
`),Dc=(0,o.Ay)(mc)`
  gap: 0;
`,Tc=o.Ay.div`
  padding: 18px 20px 14px;
  border-bottom: 1px solid rgba(148,163,184,0.12);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  align-items: flex-start;
`,Rc=o.Ay.h3`
  margin: 0 0 6px 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${Dl};
  line-height: 1.35;
`,Lc=o.Ay.span`
  font-size: 0.8rem;
  color: ${Tl};
  display: block;
  margin-bottom: 4px;
`,Hc=o.Ay.div`
  margin-top: 8px;
  font-size: 0.8rem;
  color: ${Tl};
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`,qc=o.Ay.span`
  font-weight: 700;
  color: ${Dl};
`,Ic=o.Ay.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  color: ${Fl};
  background: ${Nl};
  border: 1px solid rgba(16,185,129,0.25);
  text-decoration: none;
  transition: background 0.15s, border-color 0.15s;

  &:hover {
    background: rgba(16,185,129,0.2);
    border-color: ${Fl};
  }
`,Fc=o.Ay.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  flex-shrink: 0;
`,Nc=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 18px;
  background: rgba(248,250,252,0.7);
  border-bottom: 1px solid rgba(148,163,184,0.1);
`,Kc=o.Ay.span`
  font-size: 0.8rem;
  font-weight: 700;
  color: ${Tl};
  white-space: nowrap;
`,Pc=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 16px;
  background: rgba(248,250,252,0.6);
  min-height: 200px;
  max-height: 400px;
  overflow-y: auto;
  flex: 1;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.25); border-radius: 4px; }
`,Oc=o.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: ${e=>{const i=e.isOwner,n="ar"===e.$activeLanguage;return i?n?"flex-start":"flex-end":n?"flex-end":"flex-start"}};
`,Qc=o.Ay.span`
  font-size: 0.68rem;
  font-weight: 700;
  color: ${Rl};
  margin-bottom: 4px;
  padding: 0 4px;
`,Jc=o.Ay.div`
  max-width: 80%;
  padding: 10px 14px;
  border-radius: ${e=>e.isOwner?"16px 4px 16px 16px":"4px 16px 16px 16px"};
  font-size: 0.875rem;
  line-height: 1.55;
  color: ${e=>e.isOwner?"#fff":Dl};
  background: ${e=>e.isOwner?"linear-gradient(135deg, #5eabb1 0%, #4a9499 100%)":El};
  border: 1px solid ${e=>e.isOwner?"transparent":"rgba(148,163,184,0.2)"};
  box-shadow: ${e=>e.isOwner?"0 4px 14px rgba(94,171,177,0.3)":Jl};
  word-break: break-word;
`,Wc=o.Ay.div`
  font-size: 0.65rem;
  color: ${e=>e.isOwner?"rgba(255,255,255,0.65)":Rl};
  margin-top: 6px;
  text-align: ${e=>e.isOwner?"right":"left"};
`,Gc=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px 16px;
  border-top: 1px solid rgba(148,163,184,0.12);
  background: ${El};
`,Vc=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`,Yc=o.Ay.button`
  padding: 5px 10px;
  font-size: 0.72rem;
  font-weight: 600;
  border-radius: 999px;
  border: 1.5px solid rgba(148,163,184,0.25);
  background: rgba(248,250,252,0.9);
  color: ${Tl};
  cursor: pointer;
  text-align: left;
  line-height: 1.35;
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: all 0.15s;

  &:hover {
    border-color: ${Ll};
    color: ${Ll};
    background: ${Hl};
  }
`,Zc=o.Ay.span`
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${Rl};
  display: flex;
  align-items: center;
  gap: 4px;
`,Uc=(o.Ay.div`
  position: relative;
`,o.Ay.textarea`
  width: 100%;
  border-radius: 12px;
  border: 1.5px solid rgba(148,163,184,0.25);
  padding: 12px 14px;
  font-size: 0.875rem;
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
  outline: none;
  color: ${Dl};
  background: rgba(248,250,252,0.8);
  line-height: 1.5;
  box-sizing: border-box;
  transition: border-color 0.15s, background 0.15s;

  &::placeholder { color: ${Rl}; }
  &:focus { border-color: ${Ll}; background: #fff; }
`),Xc=o.Ay.span`
  font-size: 0.68rem;
  color: ${Rl};
  text-align: right;
  display: block;
`,eg=o.Ay.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
`,ig=o.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, ${Ll} 0%, #4a9499 100%);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(94,171,177,0.35);
  transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(94,171,177,0.42);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`,ng=o.Ay.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 10px;
  border: 1.5px solid rgba(16,185,129,0.4);
  background: rgba(16,185,129,0.1);
  color: #065f46;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  opacity: ${e=>e.$disabled?.5:1};
  pointer-events: ${e=>e.$disabled?"none":"auto"};
  transition: background 0.15s, border-color 0.15s;

  &:hover {
    background: rgba(16,185,129,0.18);
    border-color: ${Fl};
  }
`,ag=o.Ay.div`
  padding: 52px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  flex: 1;
`,rg=o.Ay.div`
  font-size: 2.8rem;
  line-height: 1;
  color: ${Rl};
`,og=o.Ay.p`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: ${Dl};
`,tg=o.Ay.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${Tl};
  max-width: 280px;
  line-height: 1.5;
`,dg=o.Ay.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
  box-sizing: border-box;
`,sg=o.Ay.div`
  width: 100%;
  max-width: 540px;
  background: #fff;
  border-radius: 20px;
  padding: 24px 24px 20px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.2);
  display: flex;
  flex-direction: column;
  gap: 14px;
`,lg=o.Ay.h4`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${Dl};
`,cg=o.Ay.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${Tl};
`,gg=o.Ay.pre`
  margin: 0;
  padding: 14px 16px;
  background: rgba(248,250,252,0.9);
  border-radius: 12px;
  border: 1px solid rgba(148,163,184,0.2);
  font-size: 0.82rem;
  color: ${Dl};
  white-space: pre-wrap;
  max-height: 260px;
  overflow-y: auto;
  font-family: inherit;
  line-height: 1.6;
`,mg=o.Ay.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid rgba(148,163,184,0.15);
`,pg=o.Ay.button`
  padding: 9px 16px;
  border-radius: 10px;
  border: 1.5px solid rgba(148,163,184,0.3);
  background: #fff;
  font-size: 0.875rem;
  font-weight: 600;
  color: ${Tl};
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: ${Ll};
    color: ${Ll};
    background: ${Hl};
  }
`,ug=o.Ay.button`
  padding: 9px 18px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, ${Ll} 0%, #4a9499 100%);
  font-size: 0.875rem;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(94,171,177,0.35);
  transition: transform 0.15s, box-shadow 0.15s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(94,171,177,0.42);
  }
`,hg=o.Ay.div`
  margin-top: 4px;
  padding: 12px 14px;
  border-radius: 12px;
  background: ${Nl};
  border: 1px solid rgba(16,185,129,0.2);
`,xg=o.Ay.div`
  font-size: 0.78rem;
  font-weight: 700;
  color: #065f46;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 5px;
`,fg=o.Ay.pre`
  margin: 0;
  font-size: 0.8rem;
  color: ${Dl};
  white-space: pre-wrap;
  font-family: inherit;
  line-height: 1.55;
`,bg=(o.Ay.div`
  display: none;
`,o.Ay.h2`
  display: none;
`,o.Ay.p`
  display: none;
`,o.Ay.div`
  background: ${El};
  border-radius: 16px;
  border: 1px solid ${Bl};
  padding: 18px 20px;
  box-shadow: ${Jl};
`,o.Ay.div`
  color: ${Kl};
  font-size: 0.8rem;
  margin-bottom: 8px;
  padding: 10px 14px;
  background: ${Pl};
  border: 1px solid rgba(244,63,94,0.2);
  border-radius: 10px;
`),yg=(o.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: ${Pl};
  border: 1px solid rgba(244,63,94,0.2);
  border-radius: 12px;
  color: ${Kl};
  font-size: 0.82rem;
  font-weight: 500;
`,o.Ay.div`
  height: 14px;
  border-radius: 6px;
  ${Yl}
  margin-bottom: 10px;
`),_g=o.Ay.div`
  height: ${e=>e.$h||"60px"};
  border-radius: 12px;
  ${Yl}
  margin-bottom: 8px;
`,vg=async()=>await r.A.get(Je.Sg,{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}),jg=async e=>{let{status:i,type:n,q:a,page:o,pageSize:t}=e;return await r.A.get(Je.Af,{params:{status:i||void 0,type:n||void 0,q:a||void 0,page:o,pageSize:t},headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})},wg=async e=>await r.A.get((0,Je.fk)(e),{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}),Ag=async(e,i)=>{let{message:n}=i;return await r.A.post((0,Je.w5)(e),{message:n},{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})},kg=async(e,i)=>{let{status:n}=i;return await r.A.patch((0,Je.e3)(e),{status:n},{headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}})},$g=[{value:"",labelKey:"allStatuses"},{value:"new",labelKey:"statusNew"},{value:"in_progress",labelKey:"statusInProgress"},{value:"resolved",labelKey:"statusResolved"},{value:"closed",labelKey:"statusClosed"}],Sg=[{value:"",labelKey:"allTypes"},{value:"question",labelKey:"typeQuestion"},{value:"suggestion",labelKey:"typeSuggestion"}],Cg=["Thank you for your suggestion, we will review it carefully.","Thank you for contacting us, we will get back to you shortly.","This item is currently unavailable, but we are working on updating the menu.","Please contact us on WhatsApp for more details."],zg=["\u0634\u0643\u0631\u0627\u064b \u0639\u0644\u0649 \u0627\u0642\u062a\u0631\u0627\u062d\u0643\u060c \u0633\u0646\u0631\u0627\u062c\u0639\u0647 \u0628\u0639\u0646\u0627\u064a\u0629.","\u0634\u0643\u0631\u0627\u064b \u0644\u062a\u0648\u0627\u0635\u0644\u0643 \u0645\u0639\u0646\u0627\u060c \u0633\u0646\u0631\u062f \u0639\u0644\u064a\u0643 \u0641\u064a \u0623\u0642\u0631\u0628 \u0648\u0642\u062a.","\u0647\u0630\u0627 \u0627\u0644\u0635\u0646\u0641 \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b\u060c \u0648\u0646\u0639\u0645\u0644 \u0639\u0644\u0649 \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0642\u0627\u0626\u0645\u0629.","\u064a\u0631\u062c\u0649 \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628 \u0644\u0645\u0632\u064a\u062f \u0645\u0646 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644."],Mg=e=>(null===e||void 0===e?void 0:e.message)||(null===e||void 0===e?void 0:e.text)||(null===e||void 0===e?void 0:e.body)||"",Eg=e=>(null===e||void 0===e?void 0:e.created_at)||(null===e||void 0===e?void 0:e.createdAt)||(null===e||void 0===e?void 0:e.timestamp),Bg=e=>/[\u0600-\u06FF]/.test(e||""),Dg=e=>{if(!e)return"";try{const i=Date.now()-new Date(e).getTime(),n=Math.floor(i/6e4);if(n<1)return"just now";if(n<60)return`${n}m`;const a=Math.floor(n/60);if(a<24)return`${a}h`;const r=Math.floor(a/24);return r<30?`${r}d`:new Date(e).toLocaleDateString(void 0,{month:"short",day:"numeric"})}catch{return""}},Tg=e=>{if(!e)return"";try{return new Date(e).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}},Rg=e=>{const i=(null===e||void 0===e?void 0:e.customer_name)||(null===e||void 0===e?void 0:e.subject)||"?";return String(i).trim().charAt(0).toUpperCase()||"?"},Lg=e=>{let{thread:i,replyMessage:n,customerMessage:a,restaurantName:r,language:o}=e;const t=(null===i||void 0===i?void 0:i.customer_name)||"N/A",d=r||"MENUGIC",s=(null===n||void 0===n?void 0:n.trim())||"-",l=(null===a||void 0===a?void 0:a.trim())||"N/A",c="suggestion"===(null===i||void 0===i?void 0:i.type)?"ar"===o?"\u0627\u0642\u062a\u0631\u0627\u062d\u0643":"Your suggestion":"ar"===o?"\u0633\u0624\u0627\u0644\u0643":"Your question";return"ar"===o?`\u0623\u0647\u0644\u0627\u064b ${t} \ud83d\udc4b\n\n\u0634\u0643\u0631\u0627\u064b \u0643\u062a\u064a\u0631 \u0644\u062a\u0648\u0627\u0635\u0644\u0643 \u0645\u0639\u0646\u0627 \u0648\u0644\u0645\u0634\u0627\u0631\u0643\u062a\u0646\u0627 ${"suggestion"===(null===i||void 0===i?void 0:i.type)?"\u0627\u0642\u062a\u0631\u0627\u062d\u0643":"\u0633\u0624\u0627\u0644\u0643"}.\n\n\ud83d\udccc ${c}:\n${l}\n\n\u2705 \u0631\u062f\u0651\u0646\u0627:\n${s}\n\n\u0631\u0623\u064a\u0643 \u0628\u064a\u0641\u0631\u0642 \u0645\u0639\u0646\u0627 \u0648\u0628\u064a\u0633\u0627\u0639\u062f\u0646\u0627 \u0646\u062a\u062d\u0633\u0651\u0646 \u062f\u0627\u064a\u0645\u0627\u064b. \u0648\u0625\u0630\u0627 \u0639\u0646\u062f\u0643 \u0623\u064a \u0623\u0641\u0643\u0627\u0631 \u0623\u0648 \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u0625\u0636\u0627\u0641\u064a\u0629\u060c \u064a\u0633\u0639\u062f\u0646\u0627 \u0646\u0633\u0645\u0639\u0647\u0627 \u0628\u0623\u064a \u0648\u0642\u062a.\n\n\u0645\u0639 \u062a\u062d\u064a\u0627\u062a\u0646\u0627\u060c\n\u0641\u0631\u064a\u0642 ${d}`:`Hello ${t} \ud83d\udc4b\n\nThank you for your message and for taking the time to share your ${"suggestion"===(null===i||void 0===i?void 0:i.type)?"suggestion":"question"} with us.\n\n\ud83d\udccc ${c}:\n${l}\n\n\u2705 Our response:\n${s}\n\nYour feedback helps us grow and serve you better. If you have any other ideas or requests, feel free to share them with us anytime.\n\nBest regards,\n${d} Team`},Hg=(e,i)=>{if(!e)return null;const n=String(e).replace(/[^\d]/g,"");if(!n)return null;if(i){return`https://wa.me/${n}?text=${encodeURIComponent(i)}`}return`https://wa.me/${n}`},qg=e=>{if(null!==e&&void 0!==e&&e.is_owner||null!==e&&void 0!==e&&e.isOwner)return!0;const i=(null===e||void 0===e?void 0:e.sender_type)||(null===e||void 0===e?void 0:e.senderType)||(null===e||void 0===e?void 0:e.sender)||(null===e||void 0===e?void 0:e.from)||"",n=String(i).toLowerCase();return["owner","restaurant","admin"].includes(n)},Ig=[{icon:(0,xe.jsx)(Y.Ojy,{size:18}),bg:"rgba(94,171,177,0.12)",color:"#5eabb1",accent:"#5eabb1"},{icon:(0,xe.jsx)(Y.cAP,{size:18}),bg:"rgba(16,185,129,0.12)",color:"#10b981",accent:"#10b981"},{icon:(0,xe.jsx)(Y.WCq,{size:18}),bg:"rgba(245,158,11,0.12)",color:"#f59e0b",accent:"#f59e0b"},{icon:(0,xe.jsx)(Y._gS,{size:18}),bg:"rgba(99,102,241,0.12)",color:"#6366f1",accent:"#6366f1"}];function Fg(){const[e,i]=(0,a.useState)({openThreads:null,resolvedThisMonth:null,avgReplyTimeHours:null,topTopic:null}),[n,r]=(0,a.useState)({q:"",status:"",type:""}),[o,t]=(0,a.useState)(""),[d,s]=(0,a.useState)({page:1,pageSize:10,total:null,hasMore:!0}),[l,c]=(0,a.useState)([]),[g,m]=(0,a.useState)(null),[p,u]=(0,a.useState)(null),[h,x]=(0,a.useState)(""),[f,b]=(0,a.useState)(!1),[y,_]=(0,a.useState)(!1),[v,j]=(0,a.useState)(!1),[w,A]=(0,a.useState)(!1),[k,$]=(0,a.useState)(""),[S,C]=(0,a.useState)(""),[z,M]=(0,a.useState)(!1),[E,B]=(0,a.useState)(""),[D,T]=(0,a.useState)(!1),R=(()=>{const e=(0,ue.getCookie)("userInfo")||"{}";try{return JSON.parse(e)}catch{return{}}})(),L=(null===R||void 0===R?void 0:R.restaurant_name)||(null===R||void 0===R?void 0:R.restaurantName)||(null===R||void 0===R?void 0:R.name)||"default",H=(0,Ml.d4)((e=>{var i,n;return null===(i=e.restaurant)||void 0===i||null===(n=i[L])||void 0===n?void 0:n.activeLanguage}))||localStorage.getItem("activeLanguage")||"en",q=(0,a.useMemo)((()=>"ar"===H?{title:"\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a",subtitle:"\u062a\u0627\u0628\u0639 \u0627\u0633\u062a\u0641\u0633\u0627\u0631\u0627\u062a \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0648\u0637\u0648\u0651\u0631 \u0627\u0644\u0623\u0641\u0643\u0627\u0631.",openThreads:"\u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0627\u062a \u0627\u0644\u0645\u0641\u062a\u0648\u062d\u0629",resolved:"\u0627\u0644\u0645\u063a\u0644\u0642\u0629 \u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",avgReply:"\u0645\u062a\u0648\u0633\u0637 \u0648\u0642\u062a \u0627\u0644\u0631\u062f",topTopic:"\u0623\u0643\u062b\u0631 \u0645\u0648\u0636\u0648\u0639 \u0634\u0627\u0626\u0639",statsMetaOpen:"\u0628\u062d\u0627\u062c\u0629 \u0644\u0644\u0631\u062f",statsMetaResolved:"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",statsMetaReply:"\u0622\u062e\u0631 7 \u0623\u064a\u0627\u0645",statsMetaTopic:"\u0627\u0644\u0623\u0643\u062b\u0631 \u0633\u0624\u0627\u0644\u0627\u064b",filterSearch:"\u0627\u0628\u062d\u062b \u0639\u0646 \u0645\u062d\u0627\u062f\u062b\u0629",allStatuses:"\u0643\u0644 \u0627\u0644\u062d\u0627\u0644\u0627\u062a",statusNew:"\u062c\u062f\u064a\u062f",statusInProgress:"\u0642\u064a\u062f \u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629",statusResolved:"\u062a\u0645 \u0627\u0644\u062d\u0644",statusClosed:"\u0645\u063a\u0644\u0642",allTypes:"\u0643\u0644 \u0627\u0644\u0623\u0646\u0648\u0627\u0639",typeQuestion:"\u0633\u0624\u0627\u0644",typeSuggestion:"\u0627\u0642\u062a\u0631\u0627\u062d",threadListTitle:"\u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0627\u062a",detailsTitle:"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0629",noSubject:"\u0628\u062f\u0648\u0646 \u0639\u0646\u0648\u0627\u0646",noThreads:"\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u0633\u0626\u0644\u0629 \u0628\u0639\u062f",selectThread:"\u0627\u062e\u062a\u0631 \u0645\u062d\u0627\u062f\u062b\u0629 \u0644\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644",selectThreadDesc:"\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0623\u064a \u0645\u062d\u0627\u062f\u062b\u0629 \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u0639\u0631\u0636 \u062a\u0641\u0627\u0635\u064a\u0644\u0647\u0627 \u0648\u0627\u0644\u0631\u062f \u0639\u0644\u064a\u0647\u0627.",failedToLoad:"\u0641\u0634\u0644 \u0627\u0644\u062a\u062d\u0645\u064a\u0644",replyPlaceholder:"\u0627\u0643\u062a\u0628 \u0627\u0644\u0631\u062f \u0647\u0646\u0627...",send:"\u0625\u0631\u0633\u0627\u0644",updating:"\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644...",statusLabel:"\u0627\u0644\u062d\u0627\u0644\u0629",loadMore:"\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064a\u062f",customerLabel:"\u0627\u0644\u0639\u0645\u064a\u0644",channelLabel:"\u0627\u0644\u0642\u0646\u0627\u0629",typeLabel:"\u0627\u0644\u0646\u0648\u0639",messagesLabel:"\u0631\u0633\u0627\u0626\u0644",noMessages:"\u0644\u0627 \u062a\u0648\u062c\u062f \u0631\u0633\u0627\u0626\u0644 \u0628\u0639\u062f",phoneLabel:"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641",whatsappLabel:"\u0648\u0627\u062a\u0633\u0627\u0628",whatsappSend:"\u0625\u0631\u0633\u0627\u0644 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628",whatsappHint:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628",previewTitle:"\u0645\u0639\u0627\u064a\u0646\u0629 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0639\u0645\u064a\u0644",previewSubtitle:"\u0633\u064a\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629 \u0644\u0644\u0639\u0645\u064a\u0644.",previewConfirm:"\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0625\u0631\u0633\u0627\u0644",previewCancel:"\u0625\u0644\u063a\u0627\u0621",sentMessageTitle:"\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629",whatsappPreviewTitle:"\u0645\u0639\u0627\u064a\u0646\u0629 \u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062a\u0633\u0627\u0628",whatsappPreviewSubtitle:"\u0633\u064a\u062a\u0645 \u0641\u062a\u062d \u0648\u0627\u062a\u0633\u0627\u0628 \u0648\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629.",whatsappOpenConfirm:"\u0641\u062a\u062d \u0648\u0627\u062a\u0633\u0627\u0628",whatsappConfirm:"\u0647\u0644 \u062a\u0631\u064a\u062f \u0641\u062a\u062d \u0648\u0627\u062a\u0633\u0627\u0628 \u0644\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0647 \u0627\u0644\u0631\u0633\u0627\u0644\u0629\u061f",quickReplies:"\u0631\u062f\u0648\u062f \u0633\u0631\u064a\u0639\u0629",youLabel:"\u0623\u0646\u062a",customerMsgLabel:"\u0627\u0644\u0639\u0645\u064a\u0644"}:{title:"Questions & Suggestions",subtitle:"Manage customer conversations, answer questions, and track improvement ideas.",openThreads:"Open Threads",resolved:"Resolved",avgReply:"Avg. Reply Time",topTopic:"Top Topic",statsMetaOpen:"Need reply",statsMetaResolved:"This month",statsMetaReply:"Last 7 days",statsMetaTopic:"Most asked",filterSearch:"Search threads",allStatuses:"All statuses",statusNew:"New",statusInProgress:"In Progress",statusResolved:"Resolved",statusClosed:"Closed",allTypes:"All types",typeQuestion:"Question",typeSuggestion:"Suggestion",threadListTitle:"Conversations",detailsTitle:"Thread Details",noSubject:"No subject",noThreads:"No conversations yet",selectThread:"Select a conversation",selectThreadDesc:"Click any thread to view the full conversation and reply.",failedToLoad:"Failed to load",replyPlaceholder:"Write your reply here...",send:"Send",updating:"Sending...",statusLabel:"Status",loadMore:"Load more",customerLabel:"Customer",channelLabel:"Channel",typeLabel:"Type",messagesLabel:"messages",noMessages:"No messages yet",phoneLabel:"Phone",whatsappLabel:"WhatsApp",whatsappSend:"Send via WhatsApp",whatsappHint:"Send message via WhatsApp",previewTitle:"Message preview",previewSubtitle:"This message will be sent to the customer.",previewConfirm:"Confirm & Send",previewCancel:"Cancel",sentMessageTitle:"Message sent",whatsappPreviewTitle:"WhatsApp preview",whatsappPreviewSubtitle:"WhatsApp will open with this message pre-filled.",whatsappOpenConfirm:"Open WhatsApp",whatsappConfirm:"Open WhatsApp to send this message?",quickReplies:"Quick replies",youLabel:"You",customerMsgLabel:"Customer"}),[H]),I="ar"===H?zg:Cg,F=(0,a.useMemo)((()=>({new:q.statusNew,in_progress:q.statusInProgress,resolved:q.statusResolved,closed:q.statusClosed})),[q]),N=(0,a.useMemo)((()=>({question:q.typeQuestion,suggestion:q.typeSuggestion})),[q]),K=(0,a.useMemo)((()=>{var i,n;return[{label:q.openThreads,value:null!==(i=e.openThreads)&&void 0!==i?i:"--",meta:q.statsMetaOpen},{label:q.resolved,value:null!==(n=e.resolvedThisMonth)&&void 0!==n?n:"--",meta:q.statsMetaResolved},{label:q.avgReply,value:null!==e.avgReplyTimeHours&&void 0!==e.avgReplyTimeHours?`${e.avgReplyTimeHours}h`:"--",meta:q.statsMetaReply},{label:q.topTopic,value:e.topTopic||"--",meta:q.statsMetaTopic}]}),[q,e]);(0,a.useEffect)((()=>{b(!0),vg().then((e=>{var n,a,r,o,t,d,s,l,c,g,m,p;const u=(null===e||void 0===e?void 0:e.data)||e;i({openThreads:null!==(n=null!==(a=null===u||void 0===u?void 0:u.openThreads)&&void 0!==a?a:null===u||void 0===u||null===(r=u.stats)||void 0===r?void 0:r.openThreads)&&void 0!==n?n:null,resolvedThisMonth:null!==(o=null!==(t=null===u||void 0===u?void 0:u.resolvedThisMonth)&&void 0!==t?t:null===u||void 0===u||null===(d=u.stats)||void 0===d?void 0:d.resolvedThisMonth)&&void 0!==o?o:null,avgReplyTimeHours:null!==(s=null!==(l=null===u||void 0===u?void 0:u.avgReplyTimeHours)&&void 0!==l?l:null===u||void 0===u||null===(c=u.stats)||void 0===c?void 0:c.avgReplyTimeHours)&&void 0!==s?s:null,topTopic:null!==(g=null!==(m=null===u||void 0===u?void 0:u.topTopic)&&void 0!==m?m:null===u||void 0===u||null===(p=u.stats)||void 0===p?void 0:p.topTopic)&&void 0!==g?g:null})})).catch((()=>{i({openThreads:null,resolvedThisMonth:null,avgReplyTimeHours:null,topTopic:null})})).finally((()=>b(!1)))}),[]),(0,a.useEffect)((()=>{const e=setTimeout((()=>{r((e=>({...e,q:o.trim()})))}),300);return()=>clearTimeout(e)}),[o]);const P=async function(){let{page:e=1,append:i=!1}=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};_(!0),$("");try{var a;const o=await jg({status:n.status,type:n.type,q:n.q,page:e,pageSize:d.pageSize}),t=(null===o||void 0===o?void 0:o.data)||o,l=(null===t||void 0===t?void 0:t.threads)||(null===t||void 0===t?void 0:t.data)||t||[],p=null!==(a=null===t||void 0===t?void 0:t.total)&&void 0!==a?a:null,h=null!==p?e*d.pageSize<p:l.length>0;if(c((e=>i?[...e,...l]:l)),s((i=>({...i,page:e,total:p,hasMore:h}))),!i)if(0===l.length)m(null),u(null);else if(!l.find((e=>e.id===g))){var r;m((null===(r=l[0])||void 0===r?void 0:r.id)||null)}}catch{$(q.failedToLoad),i||(c([]),m(null),u(null))}finally{_(!1)}};(0,a.useEffect)((()=>{s((e=>({...e,page:1,total:null}))),P({page:1,append:!1})}),[n.status,n.type,n.q]),(0,a.useEffect)((()=>{g&&(j(!0),C(""),wg(g).then((e=>{var i,n;const a=(null===e||void 0===e?void 0:e.data)||e,r=(null===a||void 0===a?void 0:a.thread)||(null===a||void 0===a||null===(i=a.data)||void 0===i?void 0:i.thread)||null,o=(null===a||void 0===a?void 0:a.messages)||(null===a||void 0===a||null===(n=a.data)||void 0===n?void 0:n.messages)||[];u({thread:r,messages:o})})).catch((()=>{C(q.failedToLoad),u(null)})).finally((()=>j(!1))))}),[q.failedToLoad,g]);const O=async()=>{if(g&&h.trim()){A(!0);try{await Ag(g,{message:h.trim()}),Q&&B(Z),x(""),await P({page:1,append:!1}),await wg(g).then((e=>{var i,n;const a=(null===e||void 0===e?void 0:e.data)||e,r=(null===a||void 0===a?void 0:a.thread)||(null===a||void 0===a||null===(i=a.data)||void 0===i?void 0:i.thread)||null,o=(null===a||void 0===a?void 0:a.messages)||(null===a||void 0===a||null===(n=a.data)||void 0===n?void 0:n.messages)||[];u({thread:r,messages:o})}))}catch{C(q.failedToLoad)}finally{A(!1)}}},Q=null===p||void 0===p?void 0:p.thread,J=(null===p||void 0===p?void 0:p.messages)||[],W=J.find((e=>!qg(e))),G=Mg(W),V=G?Bg(G)?"ar":"en":H,Z=Q?Lg({thread:Q,replyMessage:h,customerMessage:G,restaurantName:null===R||void 0===R?void 0:R.restaurant_name,language:V}):"",U=l.filter((e=>"question"===e.type)).length,X=l.filter((e=>"suggestion"===e.type)).length,ee=l.filter((e=>"new"===e.status)).length;return(0,xe.jsxs)(Zl,{dir:"ar"===H?"rtl":"ltr",$activeLanguage:H,children:[(0,xe.jsx)(Ul,{children:(0,xe.jsx)(Xl,{children:(0,xe.jsxs)(ec,{children:[(0,xe.jsx)(ic,{children:q.title}),(0,xe.jsx)(nc,{children:q.subtitle}),(0,xe.jsxs)(ac,{children:[!f&&null!==e.openThreads&&(0,xe.jsxs)(rc,{children:[(0,xe.jsx)(Y.Ojy,{size:12}),e.openThreads," open"]}),!f&&ee>0&&(0,xe.jsxs)(rc,{children:[(0,xe.jsx)(Y.aIL,{size:12}),ee," new"]}),U>0&&(0,xe.jsxs)(rc,{children:[(0,xe.jsx)(Y.cJV,{size:12}),U," ",q.typeQuestion.toLowerCase()]}),X>0&&(0,xe.jsxs)(rc,{children:[(0,xe.jsx)(Y.Lh5,{size:12}),X," ",q.typeSuggestion.toLowerCase()]})]})]})})}),(0,xe.jsx)(oc,{children:K.map(((e,i)=>{var n,a,r,o;return(0,xe.jsxs)(tc,{$accent:null===(n=Ig[i])||void 0===n?void 0:n.accent,children:[(0,xe.jsx)(dc,{$bg:null===(a=Ig[i])||void 0===a?void 0:a.bg,$color:null===(r=Ig[i])||void 0===r?void 0:r.color,children:null===(o=Ig[i])||void 0===o?void 0:o.icon}),(0,xe.jsx)(sc,{children:f?"--":e.value}),(0,xe.jsx)(lc,{children:e.label}),(0,xe.jsx)(cc,{children:e.meta})]},e.label)}))}),(0,xe.jsxs)(gc,{children:[(0,xe.jsxs)(pc,{children:[(0,xe.jsxs)(uc,{children:[(0,xe.jsx)(hc,{children:q.threadListTitle}),l.length>0&&(0,xe.jsx)(xc,{children:l.length})]}),(0,xe.jsxs)(fc,{children:[(0,xe.jsxs)("div",{style:{position:"relative",flex:1,minWidth:140,display:"flex",alignItems:"center"},children:[(0,xe.jsx)(Y.gZ7,{size:15,style:{position:"absolute",left:9,color:"#94a3b8",pointerEvents:"none"}}),(0,xe.jsx)(bc,{type:"text",value:o,onChange:e=>t(e.target.value),placeholder:q.filterSearch})]}),(0,xe.jsx)(yc,{value:n.status,onChange:e=>r((i=>({...i,status:e.target.value}))),children:$g.map((e=>(0,xe.jsx)("option",{value:e.value,children:q[e.labelKey]},e.value)))}),(0,xe.jsx)(yc,{value:n.type,onChange:e=>r((i=>({...i,type:e.target.value}))),children:Sg.map((e=>(0,xe.jsx)("option",{value:e.value,children:q[e.labelKey]},e.value)))})]}),k&&(0,xe.jsx)(bg,{style:{margin:"8px 14px"},children:k}),y&&(0,xe.jsxs)("div",{style:{padding:"12px 14px"},children:[(0,xe.jsx)(_g,{$h:"62px"}),(0,xe.jsx)(_g,{$h:"62px"}),(0,xe.jsx)(_g,{$h:"62px"})]}),!y&&0===l.length&&!k&&(0,xe.jsxs)(ag,{children:[(0,xe.jsx)(rg,{children:(0,xe.jsx)(Y.IJD,{size:36})}),(0,xe.jsx)(og,{children:q.noThreads}),(0,xe.jsx)(tg,{children:"ar"===H?"\u0639\u0646\u062f\u0645\u0627 \u064a\u0631\u0633\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0623\u0633\u0626\u0644\u0629 \u0623\u0648 \u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a\u060c \u0633\u062a\u0638\u0647\u0631 \u0647\u0646\u0627.":"When customers send questions or suggestions, they will appear here."})]}),(0,xe.jsx)(_c,{children:l.map((e=>(0,xe.jsxs)(vc,{selected:e.id===g,onClick:()=>m(e.id),children:[(0,xe.jsx)(jc,{$type:e.type,children:Rg(e)}),(0,xe.jsxs)(wc,{children:[(0,xe.jsxs)(Ac,{children:[(0,xe.jsx)(kc,{children:e.subject||q.noSubject}),(0,xe.jsx)($c,{children:Dg(e.last_message_at||e.lastMessageAt||e.updated_at||e.updatedAt||e.created_at||e.createdAt)})]}),(0,xe.jsx)(Sc,{children:e.lastMessageSnippet||e.preview||""}),(0,xe.jsxs)(Cc,{children:[e.customer_name&&(0,xe.jsx)(zc,{children:e.customer_name}),e.customer_phone&&(0,xe.jsx)(zc,{style:{color:"#94a3b8"},children:"\xb7"}),e.customer_phone&&(0,xe.jsx)(zc,{children:e.customer_phone}),(e.messageCount||0)>0&&(0,xe.jsxs)(zc,{style:{color:"#94a3b8"},children:["\xb7 ",e.messageCount," ",q.messagesLabel]}),(0,xe.jsx)(Ec,{variant:`type-${e.type}`,children:N[e.type]||e.type||"\u2014"}),(0,xe.jsx)(Ec,{variant:`status-${e.status}`,children:F[e.status]||e.status||"\u2014"})]})]})]},e.id)))}),d.hasMore&&l.length>0&&(0,xe.jsx)(Bc,{onClick:()=>{!y&&d.hasMore&&P({page:d.page+1,append:!0})},disabled:y,children:q.loadMore})]}),(0,xe.jsxs)(Dc,{children:[S&&(0,xe.jsx)(bg,{style:{margin:"16px"},children:S}),v&&(0,xe.jsxs)("div",{style:{padding:"16px"},children:[(0,xe.jsx)(yg,{}),(0,xe.jsx)(yg,{style:{width:"70%"}}),(0,xe.jsx)(_g,{$h:"80px"}),(0,xe.jsx)(_g,{$h:"200px"})]}),!v&&!Q&&!S&&(0,xe.jsxs)(ag,{children:[(0,xe.jsx)(rg,{children:(0,xe.jsx)(Y.cJV,{size:40})}),(0,xe.jsx)(og,{children:q.selectThread}),(0,xe.jsx)(tg,{children:q.selectThreadDesc})]}),Q&&!v&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(Tc,{children:[(0,xe.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,xe.jsx)(Rc,{children:Q.subject||q.noSubject}),(0,xe.jsxs)(Lc,{children:[q.customerLabel,": ",Q.customer_name||"\u2014"]}),Q.customer_phone&&(0,xe.jsxs)(Hc,{children:[(0,xe.jsxs)("span",{children:[q.phoneLabel,":"]}),(0,xe.jsx)(qc,{children:Q.customer_phone}),Hg(Q.customer_phone)&&(0,xe.jsxs)(Ic,{href:Hg(Q.customer_phone),target:"_blank",rel:"noopener noreferrer",children:[(0,xe.jsx)(Y.imD,{size:13}),q.whatsappLabel]})]})]}),(0,xe.jsxs)(Fc,{children:[(0,xe.jsx)(Ec,{variant:`type-${Q.type}`,children:N[Q.type]||Q.type||q.typeLabel}),(0,xe.jsx)(Ec,{variant:`status-${Q.status}`,children:F[Q.status]||Q.status||q.statusLabel}),Q.channel&&(0,xe.jsx)(Ec,{variant:`channel-${Q.channel}`,children:Q.channel})]})]}),(0,xe.jsxs)(Nc,{children:[(0,xe.jsxs)(Kc,{children:[q.statusLabel,":"]}),(0,xe.jsx)(yc,{value:Q.status||"",onChange:async e=>{const i=e.target.value;if(g)try{await kg(g,{status:i}),await P({page:1,append:!1}),await wg(g).then((e=>{var i,n;const a=(null===e||void 0===e?void 0:e.data)||e,r=(null===a||void 0===a?void 0:a.thread)||(null===a||void 0===a||null===(i=a.data)||void 0===i?void 0:i.thread)||null,o=(null===a||void 0===a?void 0:a.messages)||(null===a||void 0===a||null===(n=a.data)||void 0===n?void 0:n.messages)||[];u({thread:r,messages:o})}))}catch{C(q.failedToLoad)}},style:{minWidth:130},children:$g.filter((e=>e.value)).map((e=>(0,xe.jsx)("option",{value:e.value,children:q[e.labelKey]},e.value)))})]}),(0,xe.jsxs)(Pc,{children:[0===J.length&&(0,xe.jsxs)(ag,{style:{padding:"24px 16px"},children:[(0,xe.jsx)(rg,{children:(0,xe.jsx)(Y.IJD,{size:28})}),(0,xe.jsx)(og,{style:{fontSize:"0.875rem"},children:q.noMessages})]}),J.map(((e,i)=>{const n=qg(e),a=Eg(e);return(0,xe.jsxs)(Oc,{isOwner:n,$activeLanguage:H,children:[(0,xe.jsx)(Qc,{children:n?q.youLabel:q.customerMsgLabel}),(0,xe.jsxs)(Jc,{isOwner:n,children:[Mg(e),a&&(0,xe.jsx)(Wc,{isOwner:n,children:Tg(a)})]})]},`${e.id||i}`)}))]}),E&&(0,xe.jsx)("div",{style:{padding:"0 16px"},children:(0,xe.jsxs)(hg,{children:[(0,xe.jsxs)(xg,{children:[(0,xe.jsx)(Y.cAP,{size:13}),q.sentMessageTitle]}),(0,xe.jsx)(fg,{children:E})]})}),(0,xe.jsxs)(Gc,{children:[(0,xe.jsxs)("div",{children:[(0,xe.jsxs)(Zc,{style:{marginBottom:7},children:[(0,xe.jsx)(Y.aIL,{size:13}),q.quickReplies]}),(0,xe.jsx)(Vc,{children:I.map((e=>(0,xe.jsx)(Yc,{type:"button",onClick:()=>x(e),title:e,children:e},e)))})]}),(0,xe.jsxs)("div",{children:[(0,xe.jsx)(Uc,{rows:3,value:h,onChange:e=>x(e.target.value),placeholder:q.replyPlaceholder}),(0,xe.jsxs)(Xc,{children:[h.length," chars"]})]}),(0,xe.jsxs)(eg,{children:[Q.customer_phone&&(0,xe.jsxs)(ng,{href:Hg(Q.customer_phone,Z),target:"_blank",rel:"noopener noreferrer",title:q.whatsappHint,onClick:e=>{e.preventDefault(),h.trim()&&Z&&T(!0)},$disabled:!h.trim(),children:[(0,xe.jsx)(Y.imD,{size:16}),q.whatsappSend]}),(0,xe.jsxs)(ig,{type:"button",onClick:()=>{h.trim()&&M(!0)},disabled:w||!h.trim(),children:[(0,xe.jsx)(Y.EJd,{size:15}),w?q.updating:q.send]})]})]})]})]})]}),z&&Q&&(0,xe.jsx)(dg,{onClick:()=>M(!1),children:(0,xe.jsxs)(sg,{onClick:e=>e.stopPropagation(),children:[(0,xe.jsx)(lg,{children:q.previewTitle}),(0,xe.jsx)(cg,{children:q.previewSubtitle}),(0,xe.jsx)(gg,{children:Z}),(0,xe.jsxs)(mg,{children:[(0,xe.jsx)(pg,{type:"button",onClick:()=>M(!1),children:q.previewCancel}),(0,xe.jsx)(ug,{type:"button",onClick:async()=>{M(!1),await O()},children:q.previewConfirm})]})]})}),D&&Q&&(0,xe.jsx)(dg,{onClick:()=>T(!1),children:(0,xe.jsxs)(sg,{onClick:e=>e.stopPropagation(),children:[(0,xe.jsx)(lg,{children:(0,xe.jsxs)("span",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[(0,xe.jsx)(Y.imD,{size:18,style:{color:"#22c55e"}}),q.whatsappPreviewTitle]})}),(0,xe.jsx)(cg,{children:q.whatsappPreviewSubtitle}),(0,xe.jsx)(gg,{children:Z}),(0,xe.jsxs)(mg,{children:[(0,xe.jsx)(pg,{type:"button",onClick:()=>T(!1),children:q.previewCancel}),(0,xe.jsxs)(ug,{type:"button",onClick:async()=>{T(!1);if(!window.confirm(q.whatsappConfirm))return;const e=Z;await O();const i=Hg(null===Q||void 0===Q?void 0:Q.customer_phone,e);i&&window.open(i,"_blank","noopener,noreferrer")},style:{background:"linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",boxShadow:"0 4px 14px rgba(34,197,94,0.35)"},children:[(0,xe.jsx)(Y.imD,{size:15}),q.whatsappOpenConfirm]})]})]})})]})}var Ng=n(1554);const Kg=e=>String(null==e?"":e).replace(/[&<>"]/g,(e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[e]))),Pg=e=>`\n  @page { size: ${"a4"===e?"A4":"80mm auto"}; margin: ${"a4"===e?"16mm":"4mm"}; }\n  * { box-sizing: border-box; }\n  body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", sans-serif; color: #000; font-size: ${"a4"===e?"12pt":"10pt"}; }\n  .wrap { width: ${"a4"===e?"100%":"72mm"}; }\n  h1 { font-size: ${"a4"===e?"18pt":"13pt"}; margin: 0 0 2mm; text-align: center; }\n  .muted { color: #333; font-size: 0.9em; }\n  .center { text-align: center; }\n  .row { display: flex; justify-content: space-between; gap: 3mm; }\n  hr { border: 0; border-top: 1px dashed #000; margin: 2.5mm 0; }\n  .item { margin: 1.5mm 0; }\n  .opt { padding-inline-start: 4mm; font-size: 0.88em; }\n  .total { font-weight: 800; font-size: 1.15em; }\n  [dir=rtl] { text-align: right; }\n`;function Og(e,i){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"80mm";const a=document.createElement("iframe");a.setAttribute("aria-hidden","true"),Object.assign(a.style,{position:"fixed",right:"0",bottom:"0",width:"0",height:"0",border:"0"}),document.body.appendChild(a);const r=a.contentWindow.document;r.open(),r.write(function(e,i){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"80mm";const a=e.currency,r=e.items.map((e=>`<div class="item"><div class="row"><span>${e.quantity} \xd7 ${Kg(e.name)}</span><span>${(0,Zr.TG)(e.line_total,a)}</span></div>\n      ${e.name_ar?`<div class="opt" dir="rtl">${Kg(e.name_ar)}</div>`:""}\n      ${(e.options||[]).map((e=>`<div class="opt">${Kg(e)}</div>`)).join("")}</div>`)).join("");return`<!doctype html><html><head><meta charset="utf-8"><title>${Kg(e.number)}</title><style>${Pg(n)}</style></head><body><div class="wrap">\n    <h1>${Kg(i||"")}</h1>\n    <div class="center muted">${Kg(e.number)} \xb7 ${Kg((0,Zr.KQ)(e.date))}</div>\n    <div class="center"><strong>${Kg(e.type_label||e.type||"")}</strong>${e.table_number?` \xb7 Table ${Kg(e.table_number)}`:""}${e.branch?` \xb7 ${Kg(e.branch)}`:""}</div>\n    <hr>\n    ${e.customer_name?`<div>${Kg(e.customer_name)}</div>`:""}\n    ${e.customer_phone?`<div dir="ltr">${Kg(e.customer_phone)}</div>`:""}\n    ${e.customer_address?`<div class="muted">${Kg(e.customer_address)}</div>`:""}\n    ${e.customer_name||e.customer_phone||e.customer_address?"<hr>":""}\n    ${r}\n    <hr>\n    ${e.subtotal&&Number(e.subtotal)!==Number(e.total)?`<div class="row"><span>Subtotal</span><span>${(0,Zr.TG)(e.subtotal,a)}</span></div>`:""}\n    <div class="row total"><span>Total</span><span>${(0,Zr.TG)(e.total,a)}</span></div>\n    ${e.payment_method?`<div class="muted">Payment: ${Kg(e.payment_method)} (${Kg(e.payment_status||"")})</div>`:""}\n    ${e.note?`<hr><div>Note: ${Kg(e.note)}</div>`:""}\n    <hr><div class="center muted">Thank you!</div>\n  </div></body></html>`}(e,i,n)),r.close(),setTimeout((()=>{a.contentWindow.focus(),a.contentWindow.print(),setTimeout((()=>a.remove()),1500)}),250)}var Qg=n(84094);const Jg={pending:"preparing",confirmed:"preparing",preparing:"ready",ready:"completed"},Wg=15e3,Gg=e=>{const i=Jg[e.status];return"preparing"===i?"Start preparing":"ready"===i?"Delivery"===e.type?"On the way":"Ready":"completed"===i?"Delivery"===e.type?"Delivered":"Completed":null},Vg=()=>{try{const e=new(window.AudioContext||window.webkitAudioContext);[880,1320].forEach(((i,n)=>{const a=e.createOscillator(),r=e.createGain();a.frequency.value=i,r.gain.setValueAtTime(1e-4,e.currentTime+.18*n),r.gain.exponentialRampToValueAtTime(.25,e.currentTime+.18*n+.02),r.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.18*n+.3),a.connect(r).connect(e.destination),a.start(e.currentTime+.18*n),a.stop(e.currentTime+.18*n+.32)}))}catch(e){}},Yg=()=>{try{const e=JSON.parse((0,ue.getCookie)("userInfo")||"{}");return String(e.restaurant_name||"").split("-").map((e=>e?e[0].toUpperCase()+e.slice(1):e)).join(" ")}catch(e){return""}};function Zg(e){let{id:i,onClose:n,onChanged:r}=e;const[o,t]=(0,a.useState)(null),[d,s]=(0,a.useState)(null),[l,c]=(0,a.useState)(!1),[g,m]=(0,a.useState)(null),[p,u]=(0,a.useState)(!1),h=(0,a.useCallback)((()=>(0,Zr.Cw)(`/orders/admin/${i}`).then((e=>t(e.order))).catch((e=>s(e.message)))),[i]);(0,a.useEffect)((()=>{h()}),[h]);const x=async e=>{c(!0),u(!1);try{const n=await(0,Zr.Wn)("patch",`/orders/${i}/status`,{status:e});m(n.order||null),await h(),r()}catch(n){s(n.message)}finally{c(!1)}};if(!o)return(0,xe.jsx)(Zr.wv,{onClose:n,label:"Order started",children:d?(0,xe.jsx)(Zr.$T,{$tone:"bad",children:d}):(0,xe.jsx)(Zr.y$,{})});const f=o.status_url,b=o.customer_phone?`https://wa.me/${o.customer_phone.replace(/\D/g,"")}`:null;return(0,xe.jsxs)(Zr.wv,{onClose:n,label:`Order started ${o.number}`,children:[(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)(Zr.H1,{children:o.number}),(0,xe.jsxs)(Zr.QX,{children:[(0,Zr.KQ)(o.date)," \xb7 ",o.type_label,o.table_number?` \xb7 table ${o.table_number}`:"",o.branch?` \xb7 ${o.branch}`:""]})]}),(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:n,"aria-label":"Close",children:"\u2715"})]}),(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsxs)(Zr.fI,{$between:!0,$wrap:!0,children:[(0,xe.jsx)(Zr.qs,{status:o.status,delivery:"Delivery"===o.type}),null!=o.prep_minutes&&(0,xe.jsxs)(Zr.QX,{$small:!0,children:["Ready in ",o.prep_minutes," min"]})]}),Jg[o.status]&&(0,xe.jsxs)(Zr.fI,{$wrap:!0,children:[(0,xe.jsx)(Zr.$n,{$big:!0,disabled:l,onClick:()=>x(Jg[o.status]),children:Gg(o)}),p?(0,xe.jsx)(Zr.$n,{$variant:"danger",disabled:l,onClick:()=>x("cancelled"),children:"Confirm cancel"}):(0,xe.jsx)(Zr.$n,{$variant:"ghost",disabled:l,onClick:()=>u(!0),children:"Cancel order"})]}),g&&g.whatsapp_link&&!g.queued&&(0,xe.jsx)(Zr.$n,{$variant:"whatsapp",onClick:()=>window.open(g.whatsapp_link,"_blank","noopener"),children:"Tell the customer on WhatsApp"}),g&&g.auto_stamp&&(0,xe.jsx)(Zr.$T,{$tone:g.auto_stamp.ok?"ok":"warn",children:g.auto_stamp.ok?`Loyalty stamp added (${g.auto_stamp.stamps}/${g.auto_stamp.needed}).`:`No loyalty stamp: ${g.auto_stamp.message}.`}),(0,xe.jsxs)(Zr.fI,{$wrap:!0,$gap:"6px",children:[(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:()=>Og(o,o.branch||Yg(),"80mm"),children:"Print receipt"}),(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:()=>Og(o,o.branch||Yg(),"a4"),children:"Print A4"}),b&&(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:()=>window.open(b,"_blank","noopener"),children:"WhatsApp customer"}),f&&(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:()=>window.open(f,"_blank","noopener"),children:"Status page"})]})]}),(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsx)(Zr.H2,{children:"Items"}),o.items.map(((e,i)=>(0,xe.jsxs)("div",{style:{borderBottom:"1px solid var(--line)",paddingBottom:8},children:[(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsxs)("strong",{children:[e.quantity," \xd7 ",e.name]}),(0,xe.jsx)("span",{style:{fontVariantNumeric:"tabular-nums"},children:(0,Zr.TG)(e.line_total,o.currency)})]}),e.options.map((e=>(0,xe.jsx)(Zr.QX,{$small:!0,children:e},e)))]},i))),Number(o.subtotal)>0&&Number(o.subtotal)!==Number(o.total)&&(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)(Zr.QX,{children:"Subtotal"}),(0,xe.jsx)("span",{children:(0,Zr.TG)(o.subtotal,o.currency)})]}),o.delivery_zone&&(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsxs)(Zr.QX,{children:["Delivery \xb7 ",o.delivery_zone]}),(0,xe.jsx)("span",{children:(0,Zr.TG)(o.delivery_fee,o.currency)})]}),(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)("strong",{children:"Total"}),(0,xe.jsx)("strong",{children:(0,Zr.TG)(o.total,o.currency)})]}),(0,xe.jsxs)(Zr.QX,{$small:!0,children:["Payment: ",o.payment_method||"\u2014"," \xb7 ",o.payment_status||"\u2014",o.paid_at?` \xb7 paid ${(0,Zr.KQ)(o.paid_at)}`:""]}),o.note&&(0,xe.jsxs)(Zr.$T,{children:["Note: ",o.note]})]}),(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsx)(Zr.H2,{children:"Customer"}),(0,xe.jsx)("strong",{children:o.customer_name||"\u2014"}),o.customer_phone&&(0,xe.jsx)(Zr.QX,{dir:"ltr",children:o.customer_phone}),o.delivery_zone&&(0,xe.jsxs)(Zr.QX,{children:["Area: ",o.delivery_zone]}),o.customer_address&&(0,xe.jsx)(Zr.QX,{children:o.customer_address}),o.map_url&&(0,xe.jsx)(Zr.$n,{$variant:"link",onClick:()=>window.open(o.map_url,"_blank","noopener"),children:"Open location on the map"}),o.customer&&(0,xe.jsxs)(Zr.QX,{$small:!0,children:[(0,Qg.xG)(o.customer.orders)," in total \xb7 worth ",(0,Zr.Hc)(o.customer.spent,"revenue")," \xb7 customer since ",(0,Zr.KQ)(o.customer.first_order)]})]}),(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsx)(Zr.H2,{children:"Timeline"}),o.timeline.map(((e,i)=>(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsxs)("span",{children:["received"===e.status?"Order started (WhatsApp opened)":(Zr.XQ[e.status]||{label:e.status}).label,e.by?(0,xe.jsxs)(Zr.QX,{as:"span",$small:!0,children:[" \xb7 ",e.by]}):null]}),(0,xe.jsx)(Zr.QX,{$small:!0,children:(0,Zr.KQ)(e.at)})]},i)))]}),d&&(0,xe.jsx)(Zr.$T,{$tone:"bad",children:d})]})}const Ug=["","pending","confirmed","preparing","ready","completed","cancelled"];function Xg(){const[e,i]=(0,a.useState)((0,Zr.be)("30d")),[n,r]=(0,a.useState)(""),[o,t]=(0,a.useState)(""),[d,s]=(0,a.useState)(""),[l,c]=(0,a.useState)(""),[g,m]=(0,a.useState)(""),p=(0,Zr.lW)(g,300),[u,h]=(0,a.useState)({sort:"date",dir:"desc"}),[x,f]=(0,a.useState)(1),[b,y]=(0,a.useState)(25),[_,v]=(0,a.useState)(null),[j,w]=(0,a.useState)(null),[A,k]=(0,a.useState)(!1),[$,S]=(0,a.useState)(null),[C,z]=(0,a.useState)(new Set),M=(0,a.useRef)(null),E=(0,a.useMemo)((()=>({from:e.from,to:e.to,status:n||void 0,type:o||void 0,branch_id:d||void 0,payment:l||void 0,q:p||void 0,sort:u.sort,dir:u.dir,page:x,page_size:b})),[e,n,o,d,l,p,u,x,b]);(0,a.useEffect)((()=>f(1)),[e,n,o,d,l,p,u,b]);const B=(0,a.useCallback)((async()=>{k(!0);try{v(await(0,Zr.Cw)("/orders/admin/list",E)),w(null)}catch(e){w(e.message)}finally{k(!1)}}),[E]);(0,a.useEffect)((()=>{B()}),[B]),(0,a.useEffect)((()=>{const e=async()=>{if("visible"===document.visibilityState)try{const e=(0,Zr.be)("today"),i=(await(0,Zr.Cw)("/orders/admin/list",{from:e.from,to:e.to,sort:"date",dir:"desc",page:1,page_size:25})).orders.map((e=>e.id)),n=Math.max(0,...i);if(null!=M.current&&n>M.current){const e=i.filter((e=>e>M.current));z((i=>new Set([...i,...e]))),document.title=`(${e.length}) New order started \xb7 Menugic`,Vg(),B()}M.current=Math.max(M.current||0,n)}catch(e){}};e();const i=setInterval(e,Wg),n=()=>{document.title="Menugic"};return window.addEventListener("focus",n),()=>{clearInterval(i),window.removeEventListener("focus",n)}}),[B]);const D=_&&_.summary,T=_&&_.status_counts||{},R=Object.values(T).reduce(((e,i)=>e+i),0),L={...E,page:void 0,page_size:void 0,sort:void 0,dir:void 0},H=[{key:"number",label:"Order",sort:"number",render:e=>(0,xe.jsx)("strong",{children:e.number})},{key:"date",label:"Time",sort:"date",render:e=>(0,Zr.KQ)(e.date)},{key:"customer",label:"Customer",sort:"customer",render:e=>(0,xe.jsxs)(Zr.fI,{$gap:"10px",children:[(0,xe.jsx)(Zr.eu,{name:e.customer_name||e.customer_phone||"?",size:30}),(0,xe.jsxs)("div",{style:{minWidth:0},children:[(0,xe.jsx)("div",{children:e.customer_name||"\u2014"}),(0,xe.jsx)(Zr.QX,{$small:!0,dir:"ltr",children:e.customer_phone||""})]})]})},{key:"type",label:"Type",sort:"type",render:e=>(0,xe.jsxs)("div",{children:[(0,xe.jsx)("div",{children:e.type_label}),e.branch&&(0,xe.jsx)(Zr.QX,{$small:!0,children:e.branch})]})},{key:"items",label:"Items",align:"end",render:e=>e.items_count},{key:"total",label:"Total",sort:"total",align:"end",render:e=>(0,xe.jsx)("strong",{children:(0,Zr.TG)(e.total,e.currency)})},{key:"payment",label:"Payment",render:e=>(0,xe.jsx)(Zr.QX,{$small:!0,children:e.payment_method})},{key:"status",label:"Status",sort:"status",render:e=>(0,xe.jsx)(Zr.qs,{status:e.status,delivery:"Delivery"===e.type})}];return(0,xe.jsxs)(Zr.wn,{onClick:()=>C.size&&(document.title="Menugic"),children:[(0,xe.jsxs)(Zr.fI,{$between:!0,$wrap:!0,children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)(Zr.H1,{children:Qg.su}),(0,xe.jsxs)(Zr.QX,{children:[e.from===e.to?e.from:`${e.from} \u2192 ${e.to}`," \xb7 Beirut time"]}),(0,xe.jsx)(Zr.QX,{$small:!0,children:Qg.g3})]}),(0,xe.jsx)(Zr.kv,{path:"/orders/admin/export",params:L,name:"orders"})]}),(0,xe.jsxs)(Zr.Zp,{$tight:!0,children:[(0,xe.jsxs)(Zr.fI,{$wrap:!0,$gap:"10px",children:[(0,xe.jsx)(Zr.ad,{value:e,onChange:i}),(0,xe.jsx)(Zr.pd,{placeholder:"Search order #, name, phone or item",value:g,onChange:e=>m(e.target.value),style:{flex:1,minWidth:220,minHeight:40},"aria-label":"Search orders started"})]}),(0,xe.jsxs)(Zr.fI,{$wrap:!0,$gap:"8px",children:[(0,xe.jsxs)(Zr.l6,{value:o,onChange:e=>t(e.target.value),style:{width:"auto",minHeight:40},"aria-label":"Type",children:[(0,xe.jsx)("option",{value:"",children:"All types"}),(0,xe.jsx)("option",{value:"Delivery",children:"Delivery"}),(0,xe.jsx)("option",{value:"TakeAway",children:"Takeaway"}),(0,xe.jsx)("option",{value:"DineIn",children:"Dine-in"})]}),_&&_.branches.length>1&&(0,xe.jsxs)(Zr.l6,{value:d,onChange:e=>s(e.target.value),style:{width:"auto",minHeight:40},"aria-label":"Branch",children:[(0,xe.jsx)("option",{value:"",children:"All branches"}),_.branches.map((e=>(0,xe.jsx)("option",{value:e.id,children:e.name},e.id)))]}),(0,xe.jsxs)(Zr.l6,{value:l,onChange:e=>c(e.target.value),style:{width:"auto",minHeight:40},"aria-label":"Payment",children:[(0,xe.jsx)("option",{value:"",children:"All payments"}),["whatsapp","cod","pay_at_store","card","omt","whish","visa"].map((e=>(0,xe.jsx)("option",{value:e,children:e.replace(/_/g," ")},e)))]}),(0,xe.jsx)(Zr.l6,{value:b,onChange:e=>y(Number(e.target.value)),style:{width:"auto",minHeight:40},"aria-label":"Rows per page",children:[25,50,100].map((e=>(0,xe.jsxs)("option",{value:e,children:[e," per page"]},e)))})]})]}),(0,xe.jsxs)(Zr.F_,{children:[(0,xe.jsx)(Zr.hm,{icon:Ng.y52,color:"#5b5bf0",label:Qg.su,value:D?D.orders.toLocaleString():"\u2026",hint:D&&D.cancelled?`+ ${D.cancelled} cancelled (${(0,Zr.Oe)(D.cancelled_rate)})`:"excl. cancelled"}),(0,xe.jsx)(Zr.hm,{icon:Ng.z8N,color:"#14b8a6",label:Qg.Oe,value:D?(0,Zr.Hc)(D.byCurrency,"revenue"):"\u2026",hint:"excl. cancelled"}),(0,xe.jsx)(Zr.hm,{icon:Ng.ARf,color:"#8b5cf6",label:Qg.UI,value:D?(0,Zr.Hc)(D.byCurrency,"aov"):"\u2026"}),(0,xe.jsx)(Zr.hm,{icon:Ng.Ohp,color:"#f59e0b",label:"Waiting",value:(T.pending||0)+(T.confirmed||0)+(T.preparing||0),hint:`${T.ready||0} ready`})]}),(0,xe.jsx)(Zr.tU,{children:Ug.map((e=>(0,xe.jsxs)(Zr.Ez,{$active:n===e,onClick:()=>r(e),children:[e?Zr.XQ[e].label:"All"," ",(0,xe.jsx)("span",{style:{opacity:.7},children:e?T[e]||0:R})]},e||"all")))}),(0,xe.jsx)(Zr.bQ,{columns:H,rows:_&&_.orders||[],loading:A,error:j,empty:p?`No orders started match "${p}".`:"No orders started in this period.",sort:u.sort,dir:u.dir,onSort:(e,i)=>h({sort:e,dir:i}),page:x,pageSize:b,total:_&&_.total||0,onPage:f,onRowClick:e=>{S(e.id),z((i=>{const n=new Set(i);return n.delete(e.id),n}))},rowClass:e=>C.has(e.id)?"fresh":void 0}),C.size>0&&(0,xe.jsxs)(Zr.$T,{$tone:"warn",children:["\ud83d\udd14 ",C.size," new ",1===C.size?"order":"orders"," started (highlighted). Last check ",(0,Zr.Uk)(new Date),"."]}),$&&(0,xe.jsx)(Zg,{id:$,onClose:()=>S(null),onChanged:B})]})}const em=o.i7`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`,im="#ffffff",nm="rgba(148,163,184,0.18)",am="#0f172a",rm="#64748b",om="#94a3b8",tm="#5eabb1",dm="0 4px 20px rgba(15,23,42,0.07)",sm="0 12px 32px rgba(15,23,42,0.13)",lm=o.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 20px;
  padding-bottom: 40px;
  animation: ${em} 0.35s ease both;
  @media (max-width: ${t.L8.sm}px) { width: 100%; gap: 12px; margin-top: 14px; }
`,cm=o.Ay.div`
  border-radius: 20px;
  padding: 28px 28px 24px;
  background:
    radial-gradient(ellipse at 80% 50%, rgba(94,171,177,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 15% 80%, rgba(139,92,246,0.14) 0%, transparent 50%),
    linear-gradient(135deg, #0c0f1d 0%, #1a2238 55%, #0c1630 100%);
  color: #f8fafc;
  box-shadow: 0 16px 40px rgba(10,15,40,0.28);
  position: relative; overflow: hidden;
  &::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 40px 40px; pointer-events: none; }
  @media (max-width: ${t.L8.sm}px) { padding: 20px 16px 18px; border-radius: 14px; }
`,gm=o.Ay.h2`
  margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;
  background: linear-gradient(120deg, #ffffff, ${tm}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; position: relative;
`,mm=o.Ay.p`
  margin: 6px 0 0; font-size: 13px; opacity: 0.55; position: relative;
`,pm=o.Ay.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;
  @media (max-width: ${t.L8.md}px) { grid-template-columns: repeat(2, 1fr); }
`,um=o.Ay.div`
  background: ${im}; border: 1px solid ${nm}; border-radius: 14px; padding: 18px 16px;
  box-shadow: ${dm}; position: relative; overflow: hidden;
  animation: ${em} 0.4s ease both; animation-delay: ${e=>e.$delay||"0s"};
  transition: transform 0.2s, box-shadow 0.2s;
  &::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: ${e=>e.$accent||tm}; border-radius: 14px 14px 0 0; }
  &:hover { transform: translateY(-3px); box-shadow: ${sm}; }
`,hm=o.Ay.div` font-size: 10px; font-weight: 700; color: ${om}; text-transform: uppercase; letter-spacing: 0.4px; `,xm=o.Ay.div` font-size: 26px; font-weight: 800; color: ${am}; margin: 4px 0 2px; letter-spacing: -0.5px; `,fm=o.Ay.div` font-size: 10px; color: ${om}; `,bm=o.Ay.div`
  background: ${im}; border: 1px solid ${nm}; border-radius: 16px; padding: 20px 22px;
  box-shadow: ${dm}; animation: ${em} 0.4s ease both; animation-delay: 0.1s;
`,ym=o.Ay.div`
  display: flex; gap: 10px; align-items: center;
  @media (max-width: ${t.L8.sm}px) { flex-direction: column; align-items: stretch; }
`,_m=o.Ay.input`
  flex: 1; height: 42px; padding: 0 16px; border-radius: 10px;
  border: 1.5px solid ${nm}; background: #f8fafc; color: ${am};
  font-size: 14px; outline: none; transition: border-color 0.2s, box-shadow 0.2s;
  &::placeholder { color: ${om}; }
  &:focus { border-color: ${tm}; box-shadow: 0 0 0 3px rgba(94,171,177,0.15); }
`,vm=o.Ay.button`
  height: 42px; padding: 0 24px; border-radius: 10px; border: none;
  background: ${tm}; color: #fff; font-size: 13px; font-weight: 700;
  cursor: pointer; transition: all 0.2s; box-shadow: 0 2px 8px rgba(94,171,177,0.3);
  &:hover { background: #4d9aa0; transform: translateY(-1px); }
`,jm=o.Ay.button`
  height: 42px; padding: 0 20px; border-radius: 10px;
  border: 1.5px solid ${tm}; background: transparent; color: ${tm};
  font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s;
  display: inline-flex; align-items: center; gap: 6px;
  &:hover { background: ${tm}; color: #fff; transform: translateY(-1px); }
  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`,wm=o.Ay.div`
  background: ${im}; border: 1px solid ${nm}; border-radius: 16px;
  box-shadow: ${dm}; overflow: hidden; animation: ${em} 0.4s ease both; animation-delay: 0.15s;
`,Am=o.Ay.div`
  padding: 14px 20px; font-size: 12px; color: ${rm}; border-bottom: 1px solid #f1f5f9; font-weight: 500;
  strong { color: ${am}; }
`,km=o.Ay.div` overflow-x: auto; -webkit-overflow-scrolling: touch; `,$m=o.Ay.div`
  display: grid; grid-template-columns: 1.2fr 1.5fr 1fr 80px 130px 100px;
  gap: 8px; padding: 12px 20px; background: ${am}; min-width: 700px;
  @media (max-width: ${t.L8.md}px) { display: none; }
`,Sm=o.Ay.div`
  font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.7); text-transform: uppercase; letter-spacing: 0.4px;
`,Cm=o.Ay.div`
  display: grid; grid-template-columns: 1.2fr 1.5fr 1fr 80px 130px 100px;
  gap: 8px; padding: 14px 20px; border-bottom: 1px solid #f1f5f9; align-items: center;
  transition: background 0.15s; cursor: pointer; min-width: 700px;
  &:hover { background: #f8fafc; }
  &:last-child { border-bottom: none; }
  @media (max-width: ${t.L8.md}px) {
    display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 16px; min-width: 0;
    border: 1px solid #e2e8f0; border-radius: 10px; margin: 8px 12px;
  }
`,zm=o.Ay.div`
  font-size: 13px; color: ${am}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
`,Mm=o.Ay.div`
  width: 34px; height: 34px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 700; color: #fff; background: ${e=>e.$bg||tm}; flex-shrink: 0; margin-right: 10px;
`,Em=o.Ay.div`
  display: flex; align-items: center; gap: 0; font-weight: 600; font-size: 13px; color: ${am};
`,Bm=o.Ay.span`
  display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 999px;
  font-size: 11px; font-weight: 700; background: rgba(94,171,177,0.1); color: ${tm};
`,Dm=o.Ay.button`
  padding: 6px 14px; background: transparent; color: ${tm}; border: 1.5px solid ${tm};
  border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s;
  &:hover { background: ${tm}; color: #fff; }
`,Tm=o.Ay.div`
  text-align: center; padding: 60px 20px; color: ${rm}; font-size: 15px;
  background: ${im}; border-radius: 16px; box-shadow: ${dm}; border: 1px solid ${nm};
`,Rm=o.Ay.div` text-align: center; padding: 60px 20px; color: ${rm}; font-size: 15px; `,Lm=o.Ay.div`
  padding: 14px 18px; background: #fef2f2; color: #dc2626; border-radius: 10px; font-size: 13px; border: 1px solid #fecaca;
`,Hm=o.Ay.div` position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; `,qm=o.Ay.div` position: absolute; inset: 0; background: rgba(15,23,42,0.5); backdrop-filter: blur(6px); `,Im=o.Ay.div`
  position: relative; background: #fff; border-radius: 20px; max-width: 720px; width: 100%; max-height: 90vh; overflow-y: auto;
  box-shadow: 0 24px 64px rgba(0,0,0,0.2); z-index: 1001; animation: ${em} 0.25s ease both;
`,Fm=o.Ay.div`
  display: flex; justify-content: space-between; align-items: center; padding: 20px 24px;
  background: linear-gradient(135deg, #0c0f1d, #1a2238); border-radius: 20px 20px 0 0; color: #f8fafc;
`,Nm=o.Ay.h3` margin: 0; font-size: 17px; font-weight: 700; color: #fff; `,Km=o.Ay.button`
  background: rgba(255,255,255,0.1); border: none; color: #f8fafc; font-size: 18px; cursor: pointer;
  width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
  transition: background 0.2s; &:hover { background: rgba(255,255,255,0.2); }
`,Pm=o.Ay.div` padding: 24px; `,Om=o.Ay.div`
  display: flex; gap: 24px; flex-wrap: wrap; padding: 16px 18px; background: #f8fafc; border-radius: 12px; margin-bottom: 20px; border: 1px solid #f1f5f9;
`,Qm=o.Ay.div` display: flex; flex-direction: column; gap: 2px; `,Jm=o.Ay.div` font-size: 10px; font-weight: 700; color: ${om}; text-transform: uppercase; letter-spacing: 0.3px; `,Wm=o.Ay.div` font-size: 14px; font-weight: 600; color: ${am}; `,Gm=o.Ay.div` display: flex; flex-direction: column; gap: 8px; `,Vm=o.Ay.div`
  display: flex; justify-content: space-between; align-items: center; padding: 12px 16px;
  background: #fff; border: 1px solid #f1f5f9; border-radius: 10px; transition: background 0.15s;
  &:hover { background: #f8fafc; }
`,Ym=o.Ay.div` font-weight: 700; color: ${tm}; font-size: 13px; `,Zm=o.Ay.div` font-size: 12px; color: ${rm}; `,Um=o.Ay.span`
  display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 999px;
  font-size: 10px; font-weight: 700; text-transform: capitalize;
  background: ${e=>e.$color}15; color: ${e=>e.$color}; border: 1px solid ${e=>e.$color}30;
  &::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: ${e=>e.$color}; }
`,Xm=o.Ay.div` font-size: 14px; font-weight: 800; color: ${am}; `,ep=["#5eabb1","#8b5cf6","#f59e0b","#ef4444","#3b82f6","#10b981","#ec4899","#06b6d4"],ip=e=>({pending:"#f59e0b",confirmed:"#3b82f6",preparing:"#8b5cf6",ready:"#10b981",completed:"#10b981",cancelled:"#ef4444"}[e]||"#64748b");function np(){var e;const[i,n]=(0,a.useState)([]),[o,t]=(0,a.useState)(!1),[d,s]=(0,a.useState)(""),[l,c]=(0,a.useState)(""),[g,m]=(0,a.useState)(null),[p,u]=(0,a.useState)(!1),[h,x]=(0,a.useState)([]),[f,b]=(0,a.useState)(!1),y=(()=>{try{return JSON.parse((0,ue.getCookie)("userInfo")||"{}")}catch{return{}}})(),_=null===y||void 0===y?void 0:y.restaurant_id,v=async()=>{if(_){t(!0),s("");try{const e=(0,ue.getCookie)("accessToken"),i=new URLSearchParams;l.trim()&&i.append("q",l.trim());const a=`${Je.BO}${i.toString()?`?${i.toString()}`:""}`,{data:o}=await r.A.get(a,{headers:{Authorization:`Bearer ${e}`}});n(o.data||[])}catch(a){var e,i;s((null===(e=a.response)||void 0===e||null===(i=e.data)||void 0===i?void 0:i.message)||"Failed to load customers"),n([])}finally{t(!1)}}};(0,a.useEffect)((()=>{v()}),[_]);const j=async e=>{m(e),u(!0),x([]);try{const i=(0,ue.getCookie)("accessToken"),{data:n}=await r.A.get((0,Je.n_)(e.id),{headers:{Authorization:`Bearer ${i}`}});x(n.orders||[])}catch{x([])}finally{u(!1)}},w=(0,a.useMemo)((()=>{const e=i.length,n=i.reduce(((e,i)=>e+(i.order_count||0)),0),a=i.filter((e=>(e.order_count||0)>0)).length,r=new Date;return{total:e,totalOrders:n,withOrders:a,thisMonth:i.filter((e=>{if(!e.created_at)return!1;const i=new Date(e.created_at);return i.getMonth()===r.getMonth()&&i.getFullYear()===r.getFullYear()})).length}}),[i]),A=e=>e?new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"";return o&&0===i.length?(0,xe.jsx)(lm,{children:(0,xe.jsx)(Rm,{children:"Loading customers..."})}):(0,xe.jsxs)(lm,{children:[(0,xe.jsxs)(cm,{children:[(0,xe.jsx)(gm,{children:"Registered Customers"}),(0,xe.jsx)(mm,{children:"View and manage customers who created accounts on your menu"})]}),(0,xe.jsxs)(pm,{children:[(0,xe.jsxs)(um,{$accent:"#5eabb1",$delay:"0s",children:[(0,xe.jsx)(hm,{children:"Total Customers"}),(0,xe.jsx)(xm,{children:w.total}),(0,xe.jsx)(fm,{children:"Registered accounts"})]}),(0,xe.jsxs)(um,{$accent:"#3b82f6",$delay:"0.05s",children:[(0,xe.jsx)(hm,{children:"Orders started"}),(0,xe.jsx)(xm,{children:w.totalOrders}),(0,xe.jsx)(fm,{children:"From registered customers"})]}),(0,xe.jsxs)(um,{$accent:"#10b981",$delay:"0.1s",children:[(0,xe.jsx)(hm,{children:"Active Customers"}),(0,xe.jsx)(xm,{children:w.withOrders}),(0,xe.jsx)(fm,{children:"Started at least 1 order"})]}),(0,xe.jsxs)(um,{$accent:"#8b5cf6",$delay:"0.15s",children:[(0,xe.jsx)(hm,{children:"New This Month"}),(0,xe.jsx)(xm,{children:w.thisMonth}),(0,xe.jsx)(fm,{children:"Registered recently"})]})]}),(0,xe.jsx)(bm,{children:(0,xe.jsxs)(ym,{children:[(0,xe.jsx)(_m,{type:"search",placeholder:"Search by email, phone, or name...",value:l,onChange:e=>c(e.target.value),onKeyDown:e=>"Enter"===e.key&&v()}),(0,xe.jsx)(vm,{onClick:v,children:"Search"}),(0,xe.jsx)(jm,{onClick:async()=>{try{b(!0);const e=(0,ue.getCookie)("accessToken"),i="https://api.menugic.com",n=await r.A.get(`${i}/customers/registered/export`,{headers:{Authorization:`Bearer ${e}`},responseType:"blob"}),a=new Blob([n.data],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),o=document.createElement("a");o.href=URL.createObjectURL(a),o.download="registered_customers.xlsx",document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(o.href)}catch(n){var e,i;alert("Export failed: "+((null===(e=n.response)||void 0===e||null===(i=e.data)||void 0===i?void 0:i.message)||n.message))}finally{b(!1)}},disabled:f||0===i.length,children:f?"Exporting...":"Export Excel"})]})}),d&&(0,xe.jsx)(Lm,{children:d}),0!==i.length||o?(0,xe.jsxs)(wm,{children:[(0,xe.jsxs)(Am,{children:[(0,xe.jsx)("strong",{children:i.length})," registered customer",1!==i.length?"s":""]}),(0,xe.jsxs)(km,{children:[(0,xe.jsxs)($m,{children:[(0,xe.jsx)(Sm,{children:"Customer"}),(0,xe.jsx)(Sm,{children:"Email"}),(0,xe.jsx)(Sm,{children:"Phone"}),(0,xe.jsx)(Sm,{children:"Orders started"}),(0,xe.jsx)(Sm,{children:"Registered"}),(0,xe.jsx)(Sm,{})]}),i.map(((e,i)=>{var n,a;return(0,xe.jsxs)(Cm,{onClick:()=>j(e),children:[(0,xe.jsx)(zm,{children:(0,xe.jsxs)(Em,{children:[(0,xe.jsx)(Mm,{$bg:ep[i%ep.length],children:(a=e.full_name,a?a.split(" ").map((e=>e[0])).join("").toUpperCase().slice(0,2):"?")}),e.full_name||"\u2014"]})}),(0,xe.jsx)(zm,{style:{fontSize:12,color:"#64748b"},children:e.email||"\u2014"}),(0,xe.jsx)(zm,{style:{fontSize:12},children:e.phone_number||"\u2014"}),(0,xe.jsx)(zm,{children:(0,xe.jsxs)(Bm,{children:[null!==(n=e.order_count)&&void 0!==n?n:0," orders"]})}),(0,xe.jsx)(zm,{style:{fontSize:12,color:"#64748b"},children:A(e.created_at)}),(0,xe.jsx)(zm,{children:(0,xe.jsx)(Dm,{onClick:i=>{i.stopPropagation(),j(e)},children:"View"})})]},e.id)}))]})]}):(0,xe.jsx)(Tm,{children:"No registered customers found"}),g&&(0,xe.jsxs)(Hm,{children:[(0,xe.jsx)(qm,{onClick:()=>m(null)}),(0,xe.jsxs)(Im,{children:[(0,xe.jsxs)(Fm,{children:[(0,xe.jsx)(Nm,{children:g.full_name||g.email}),(0,xe.jsx)(Km,{onClick:()=>m(null),children:"\u2715"})]}),(0,xe.jsxs)(Pm,{children:[(0,xe.jsxs)(Om,{children:[(0,xe.jsxs)(Qm,{children:[(0,xe.jsx)(Jm,{children:"Email"}),(0,xe.jsx)(Wm,{children:g.email||"\u2014"})]}),(0,xe.jsxs)(Qm,{children:[(0,xe.jsx)(Jm,{children:"Phone"}),(0,xe.jsx)(Wm,{children:g.phone_number||"\u2014"})]}),(0,xe.jsxs)(Qm,{children:[(0,xe.jsx)(Jm,{children:"Registered"}),(0,xe.jsx)(Wm,{children:A(g.created_at)})]}),(0,xe.jsxs)(Qm,{children:[(0,xe.jsx)(Jm,{children:"Orders started"}),(0,xe.jsx)(Wm,{children:null!==(e=g.order_count)&&void 0!==e?e:0})]})]}),p?(0,xe.jsx)(Rm,{children:"Loading orders started..."}):0===h.length?(0,xe.jsx)(Tm,{style:{padding:30,fontSize:13},children:"No orders started linked to this account yet"}):(0,xe.jsx)(Gm,{children:h.map((e=>{return(0,xe.jsxs)(Vm,{children:[(0,xe.jsxs)("div",{children:[(0,xe.jsxs)(Ym,{children:["#",e.id]}),(0,xe.jsx)(Zm,{children:(i=e.order_date,i?new Date(i).toLocaleDateString("en-US",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"")})]}),(0,xe.jsx)(Um,{$color:ip(e.status),children:e.status}),(0,xe.jsxs)(Xm,{children:[parseFloat(e.total||0).toFixed(2)," ",e.currency||""]})]},e.id);var i}))})]})]})]})]})}const ap={order:"\ud83e\uddfe",feedback:"\u2b50",message:"\ud83d\udcac",loyalty:"\ud83c\udf9f\ufe0f",whatsapp:"\ud83d\udcf2"},rp={new:"new",regulars:"regulars",lapsed_30:"lapsed_30",lapsed_60:"lapsed_60",lapsed_90:"lapsed_90",offers:"all",loyalty:"all",all:"all"},op={Delivery:"Delivery",TakeAway:"Takeaway",DineIn:"Dine-in"};function tp(e){let{phone:i,onClose:n,onCampaign:r}=e;const[o,t]=(0,a.useState)(null),[d,s]=(0,a.useState)(null);if((0,a.useEffect)((()=>{(0,Zr.Cw)(`/customers/hub/profile/${encodeURIComponent(i)}`).then(t).catch((e=>s(e.message)))}),[i]),!o)return(0,xe.jsx)(Zr.wv,{onClose:n,label:"Customer",children:d?(0,xe.jsx)(Zr.$T,{$tone:"bad",children:d}):(0,xe.jsx)(Zr.y$,{})});const l=o.customer,c=o.stats;return(0,xe.jsxs)(Zr.wv,{onClose:n,label:l.name||i,children:[(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)(Zr.H1,{children:l.name||"Customer"}),(0,xe.jsxs)(Zr.QX,{dir:"ltr",children:[l.phone,l.email?` \xb7 ${l.email}`:""]})]}),(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:n,"aria-label":"Close",children:"\u2715"})]}),(0,xe.jsxs)(Zr.fI,{$wrap:!0,$gap:"6px",children:[l.registered&&(0,xe.jsx)(Zr.ab,{children:"Account"}),l.loyalty&&(0,xe.jsxs)(Zr.ab,{$tone:"ok",children:["Loyalty \xb7 ",l.stamps," stamps"]}),!0===l.offers_opt_in&&(0,xe.jsx)(Zr.ab,{$tone:"ok",children:"Offers: yes"}),!1===l.offers_opt_in&&(0,xe.jsx)(Zr.ab,{children:"Offers: no"}),l.avg_rating&&(0,xe.jsxs)(Zr.ab,{$tone:"warn",children:["\u2605 ",l.avg_rating]})]}),(0,xe.jsxs)(Zr.fI,{$wrap:!0,$gap:"6px",children:[(0,xe.jsx)(Zr.$n,{$variant:"whatsapp",onClick:()=>window.open(`https://wa.me/${l.phone.replace(/\D/g,"")}`,"_blank","noopener"),children:"WhatsApp"}),(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:()=>window.open(`tel:${l.phone}`,"_self"),children:"Call"})]}),(0,xe.jsxs)(Zr.F_,{children:[(0,xe.jsx)(Zr.hm,{icon:Ng.y52,color:"#5b5bf0",label:Qg.su,value:c.orders,hint:l.cancelled?`+ ${l.cancelled} cancelled`:null}),(0,xe.jsx)(Zr.hm,{icon:Ng.z8N,color:"#14b8a6",label:"Value of orders started",value:(0,Zr.Hc)(c.spent)}),(0,xe.jsx)(Zr.hm,{icon:Ng.ARf,color:"#8b5cf6",label:Qg.UI,value:(0,Zr.Hc)(c.aov,"aov")})]}),(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)(Zr.QX,{children:"Customer since"}),(0,xe.jsx)("strong",{children:(0,Zr.V$)(c.first_order||l.last_seen)})]}),(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)(Zr.QX,{children:"Last order started"}),(0,xe.jsx)("strong",{children:(0,Zr.V$)(c.last_order)})]}),null!=c.days_between_orders&&(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)(Zr.QX,{children:"Starts an order every"}),(0,xe.jsxs)("strong",{children:["~",c.days_between_orders," days"]})]}),c.usual_type&&(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)(Zr.QX,{children:"Usually"}),(0,xe.jsx)("strong",{children:op[c.usual_type]||c.usual_type})]})]}),c.favourite_items.length>0&&(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsx)(Zr.H2,{children:"Favourite items"}),c.favourite_items.map((e=>(0,xe.jsxs)(Zr.fI,{$between:!0,children:[(0,xe.jsx)("span",{children:e.name}),(0,xe.jsxs)(Zr.QX,{children:["\xd7",e.quantity]})]},e.name)))]}),(0,xe.jsxs)(Zr.Zp,{children:[(0,xe.jsx)(Zr.H2,{children:"Timeline"}),0===o.timeline.length&&(0,xe.jsx)(Zr.QX,{children:"Nothing yet."}),o.timeline.map(((e,i)=>(0,xe.jsxs)(Zr.fI,{$between:!0,style:{alignItems:"flex-start"},children:[(0,xe.jsxs)("div",{style:{minWidth:0},children:[(0,xe.jsxs)("span",{"aria-hidden":!0,children:[ap[e.kind]," "]}),(0,xe.jsx)("strong",{children:e.title}),e.detail&&(0,xe.jsxs)(Zr.QX,{$small:!0,children:[e.detail,e.status?` \xb7 ${e.status}`:""]})]}),(0,xe.jsxs)("div",{style:{textAlign:"end",flex:"none"},children:[null!=e.amount&&(0,xe.jsx)("div",{children:(0,Zr.TG)(e.amount,e.currency)}),(0,xe.jsx)(Zr.QX,{$small:!0,children:(0,Zr.KQ)(e.at)})]})]},i)))]}),r&&l.offers_opt_in&&(0,xe.jsx)(Zr.QX,{$small:!0,children:"This customer said yes to offers and can receive campaigns."})]})}function dp(e){let{onCampaign:i}=e;const[n,r]=(0,a.useState)("all"),[o,t]=(0,a.useState)(""),d=(0,Zr.lW)(o,300),[s,l]=(0,a.useState)({sort:"last_seen",dir:"desc"}),[c,g]=(0,a.useState)(1),[m,p]=(0,a.useState)(null),[u,h]=(0,a.useState)(null),[x,f]=(0,a.useState)(!1),[b,y]=(0,a.useState)(null),_=(0,a.useMemo)((()=>({segment:n,q:d||void 0,sort:s.sort,dir:s.dir,page:c,page_size:25})),[n,d,s,c]);(0,a.useEffect)((()=>g(1)),[n,d,s]);const v=(0,a.useCallback)((async()=>{f(!0);try{p(await(0,Zr.Cw)("/customers/hub",_)),h(null)}catch(e){h(e.message)}finally{f(!1)}}),[_]);(0,a.useEffect)((()=>{v()}),[v]);const j=[{key:"name",label:"Customer",sort:"name",render:e=>(0,xe.jsxs)(Zr.fI,{$gap:"10px",children:[(0,xe.jsx)(Zr.eu,{name:e.name||e.phone}),(0,xe.jsxs)("div",{style:{minWidth:0},children:[(0,xe.jsx)("strong",{children:e.name||"\u2014"}),(0,xe.jsx)(Zr.QX,{$small:!0,dir:"ltr",children:e.phone})]})]})},{key:"orders",label:Qg.su,sort:"orders",align:"end",render:e=>e.orders},{key:"spent",label:"Value started",sort:"spent",align:"end",render:e=>(0,xe.jsx)("strong",{children:(0,Zr.Hc)(e.spent)})},{key:"last",label:"Last seen",sort:"last_seen",render:e=>(0,Zr.V$)(e.last_seen)},{key:"first",label:"Since",sort:"first_order",render:e=>(0,Zr.V$)(e.first_order)},{key:"tags",label:"",render:e=>(0,xe.jsxs)(Zr.fI,{$gap:"4px",$wrap:!0,children:[e.registered&&(0,xe.jsx)(Zr.ab,{children:"Account"}),e.loyalty&&(0,xe.jsx)(Zr.ab,{$tone:"ok",children:"Card"}),e.feedback>0&&(0,xe.jsxs)(Zr.ab,{$tone:"warn",children:["\u2605 ",e.avg_rating||""]}),e.threads>0&&(0,xe.jsxs)(Zr.ab,{children:["\ud83d\udcac ",e.threads]})]})}],w=m&&m.totals,A={segment:n,q:d||void 0,sort:s.sort,dir:s.dir};return(0,xe.jsxs)(Zr.wn,{children:[(0,xe.jsxs)(Zr.fI,{$between:!0,$wrap:!0,children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)(Zr.H1,{children:"Customers"}),(0,xe.jsx)(Zr.QX,{children:"Everyone who started an order, signed up, joined the card, left feedback or wrote to you, one row per phone."}),(0,xe.jsxs)(Zr.QX,{$small:!0,children:[Qg.su," = ",Qg.g3]})]}),(0,xe.jsx)(Zr.kv,{path:"/customers/hub/export",params:A,name:"customers"})]}),(0,xe.jsxs)(Zr.F_,{children:[(0,xe.jsx)(Zr.hm,{icon:Ng.cfS,color:"#5b5bf0",label:"Customers",value:w?w.customers.toLocaleString():"\u2026"}),(0,xe.jsx)(Zr.hm,{icon:Ng.y52,color:"#14b8a6",label:"Started an order",value:w?w.with_orders.toLocaleString():"\u2026"}),(0,xe.jsx)(Zr.hm,{icon:Ng.p45,color:"#8b5cf6",label:"Accounts",value:w?w.registered.toLocaleString():"\u2026"}),(0,xe.jsx)(Zr.hm,{icon:Ng.YyZ,color:"#ec4899",label:"On the card",value:w?w.loyalty.toLocaleString():"\u2026"})]}),(0,xe.jsxs)(Zr.Zp,{$tight:!0,children:[(0,xe.jsx)(Zr.pd,{placeholder:"Search name, phone or email",value:o,onChange:e=>t(e.target.value),"aria-label":"Search customers",style:{minHeight:40}}),(0,xe.jsx)(Zr.tU,{children:m&&Object.entries(m.segments).map((e=>{let[i,a]=e;return(0,xe.jsxs)(Zr.Ez,{$active:n===i,onClick:()=>{r(i),"top"===i&&l({sort:"spent",dir:"desc"})},title:a,children:[a.split(" (")[0]," ",(0,xe.jsx)("span",{style:{opacity:.7},children:m.counts[i]})]},i)}))}),i&&rp[n]&&m&&m.counts[n]>0&&(0,xe.jsxs)(Zr.fI,{$wrap:!0,children:[(0,xe.jsx)(Zr.QX,{$small:!0,children:"Only customers who said yes to offers receive campaigns."}),(0,xe.jsx)(Zr.$n,{$variant:"ghost",onClick:()=>i(rp[n]),children:"Send a campaign to this group"})]})]}),(0,xe.jsx)(Zr.bQ,{columns:j,rows:m&&m.customers||[],loading:x,error:u,empty:d?`No customer matches "${d}".`:"No customers in this group.",sort:s.sort,dir:s.dir,onSort:(e,i)=>l({sort:e,dir:i}),page:c,pageSize:25,total:m&&m.total||0,onPage:g,onRowClick:e=>y(e.phone)}),b&&(0,xe.jsx)(tp,{phone:b,onClose:()=>y(null),onCampaign:i}),!m&&!u&&(0,xe.jsx)(Zr.y$,{}),u&&!m&&(0,xe.jsx)(Zr.$T,{$tone:"bad",children:u})]})}const sp=o.Ay.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
  padding-bottom: 40px;
  box-sizing: border-box;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    gap: 14px;
    margin-top: 14px;
  }
`,lp=o.Ay.div`
  background: linear-gradient(135deg, #0c0f1d 0%, #1a2238 55%, #0c1630 100%);
  border-radius: 14px;
  padding: 24px 28px;
  box-shadow: 0 8px 24px rgba(10, 15, 40, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(94,171,177,0.18) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 18px 14px;
    border-radius: 10px;
  }
`,cp=o.Ay.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(120deg, #ffffff, #5eabb1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 20px;
  }
`,gp=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;

  @media (max-width: ${t.L8.sm}px) {
    gap: 8px;
    margin-top: 12px;
  }
`,mp=o.Ay.button`
  background: #5eabb1;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(94, 171, 177, 0.3);
  position: relative;

  &:hover {
    background: #4d9aa0;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(94, 171, 177, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: rgba(255,255,255,0.15);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`,pp=o.Ay.div`
  background: white;
  border-radius: 12px;
  padding: 20px 24px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);

  @media (max-width: ${t.L8.sm}px) {
    padding: 14px 12px;
    border-radius: 10px;
  }
`,up=o.Ay.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: flex-end;

  @media (max-width: ${t.L8.md}px) {
    flex-direction: column;
    align-items: stretch;
  }
`,hp=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 150px;
  flex: 1;

  @media (max-width: ${t.L8.md}px) {
    min-width: 100%;
  }
`,xp=o.Ay.label`
  font-size: 13px;
  font-weight: 500;
  color: #475569;
`,fp=o.Ay.select`
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`,bp=o.Ay.input`
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`,yp=o.Ay.input`
  margin-right: 8px;
  cursor: pointer;
`,_p=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`,vp=o.Ay.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
  border: 1px solid rgba(148, 163, 184, 0.12);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
  border-top: 3px solid #5eabb1;

  &:nth-child(2) { border-top-color: #3b82f6; }
  &:nth-child(3) { border-top-color: #10b981; }
  &:nth-child(4) { border-top-color: #8b5cf6; }
  &:nth-child(5) { border-top-color: #f59e0b; }
  &:nth-child(6) { border-top-color: #ec4899; }
  &:nth-child(7) { border-top-color: #ef4444; }
  &:nth-child(8) { border-top-color: #06b6d4; }
  &:nth-child(9) { border-top-color: #84cc16; }
  &:nth-child(10) { border-top-color: #f97316; }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.1);
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 14px 12px;
    border-radius: 10px;
    gap: 4px;
  }
`,jp=o.Ay.div`
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,wp=o.Ay.div`
  font-size: 28px;
  font-weight: 700;
  color: #0f172a;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 22px;
  }
`,Ap=o.Ay.div`
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.$color||"#666"};
`,kp=o.Ay.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);

  @media (max-width: ${t.L8.sm}px) {
    padding: 16px 12px;
    border-radius: 10px;
  }
`,$p=o.Ay.h3`
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
`,Sp=o.Ay.div`
  min-height: 300px;
`,Cp=o.Ay.div`
  padding: 40px;
  text-align: center;
  color: #64748b;
  font-size: 14px;
`,zp=o.Ay.div`
  background: white;
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  color: #64748b;
  font-size: 14px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
`,Mp=o.Ay.div`
  background: white;
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  color: #ef4444;
  font-size: 14px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
`,Ep=o.Ay.div`
  background: white;
  border-radius: 12px;
  padding: 6px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
  border: 1px solid rgba(148, 163, 184, 0.12);
  margin-bottom: 4px;
`,Bp=o.Ay.div`
  display: flex;
  gap: 4px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Dp=o.Ay.button`
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: ${e=>e.$active?"600":"500"};
  color: ${e=>e.$active?"#0f172a":"#64748b"};
  background: ${e=>e.$active?"rgba(94,171,177,0.15)":"transparent"};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  position: relative;

  ${e=>e.$active&&'\n    &::after {\n      content: "";\n      position: absolute;\n      bottom: 2px;\n      left: 50%;\n      transform: translateX(-50%);\n      width: 20px;\n      height: 2.5px;\n      background: #5eabb1;\n      border-radius: 2px;\n    }\n  '}

  &:hover {
    color: #0f172a;
    background: ${e=>e.$active?"rgba(94,171,177,0.15)":"rgba(15,23,42,0.04)"};
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 10px 14px;
    font-size: 12px;
  }
`,Tp=o.Ay.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: 8px;
`,Rp=o.Ay.table`
  width: 100%;
  min-width: 540px;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
`,Lp=o.Ay.thead`
  background: #f8fafc;
`,Hp=o.Ay.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,qp=o.Ay.tr`
  border-bottom: 1px solid #e2e8f0;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f8fafc;
  }
`,Ip=o.Ay.td`
  padding: 12px 16px;
  font-size: 14px;
  color: #334155;
`,Fp=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Np=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;

  @media (max-width: ${t.L8.sm}px) {
    gap: 10px;
    padding: 12px 10px;
  }
`,Kp=o.Ay.div`
  min-width: 110px;
  max-width: 150px;
  font-weight: 600;
  color: #0f172a;
  font-size: 13px;

  @media (max-width: ${t.L8.sm}px) {
    min-width: 80px;
    font-size: 12px;
  }
`,Pp=o.Ay.div`
  flex: 1;
  height: 40px;
  background: #e2e8f0;
  border-radius: 6px;
  position: relative;
  overflow: hidden;
`,Op=o.Ay.div`
  height: 100%;
  background: ${e=>e.$color||"#3b82f6"};
  width: ${e=>e.$percentage||0}%;
  transition: width 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 12px;
  color: white;
  font-weight: 600;
  font-size: 12px;
`,Qp=o.Ay.div`
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid
    ${e=>"warning"===e.$type?"#ef4444":"info"===e.$type?"#3b82f6":"#10b981"};
  background: ${e=>"warning"===e.$type?"#fef2f2":"info"===e.$type?"#eff6ff":"#f0fdf4"};
  margin-bottom: 12px;
`,Jp=o.Ay.div`
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 8px;
  font-size: 14px;
`,Wp=o.Ay.div`
  color: #475569;
  font-size: 13px;
  margin-bottom: 8px;
`,Gp=o.Ay.div`
  color: #64748b;
  font-size: 12px;
  font-style: italic;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
`,Vp=o.Ay.h3`
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
`,Yp=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
  margin-top: 20px;
`,Zp=o.Ay.div`
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.1);
  }
`;var Up=n(76913),Xp=n(55313),eu=n(61183),iu=n(25517);const nu=e=>{var i,n;let{data:a,type:r="line",title:o,metric:t="visits"}=e;if(!a||!Array.isArray(a)||0===a.length)return(0,xe.jsxs)(Sp,{children:[(0,xe.jsx)(Vp,{children:o}),(0,xe.jsx)("div",{style:{padding:"40px",textAlign:"center",color:"#999"},children:"No data available"})]});const d=a.map((e=>({period:e.period||e.date||e.label,current:e[t]||e.value||e.count||0,previous:e.previous||null})));return(0,xe.jsxs)(Sp,{children:[(0,xe.jsx)(Vp,{children:o}),(0,xe.jsx)(nd.u,{width:"100%",height:300,children:"bar"===r?(0,xe.jsxs)(ad.E,{data:d,children:[(0,xe.jsx)(rd.d,{strokeDasharray:"3 3"}),(0,xe.jsx)(od.W,{dataKey:"period"}),(0,xe.jsx)(td.h,{}),(0,xe.jsx)(dd.m,{}),(0,xe.jsx)(Xp.s,{}),(0,xe.jsx)(sd.yP,{dataKey:"current",fill:"#3b82f6",name:"Current Period"}),null!==(null===(i=d[0])||void 0===i?void 0:i.previous)&&(0,xe.jsx)(sd.yP,{dataKey:"previous",fill:"#94a3b8",name:"Previous Period"})]}):(0,xe.jsxs)(eu.b,{data:d,children:[(0,xe.jsx)(rd.d,{strokeDasharray:"3 3"}),(0,xe.jsx)(od.W,{dataKey:"period"}),(0,xe.jsx)(td.h,{}),(0,xe.jsx)(dd.m,{}),(0,xe.jsx)(Xp.s,{}),(0,xe.jsx)(iu.N1,{type:"monotone",dataKey:"current",stroke:"#3b82f6",strokeWidth:2,name:"Current Period",dot:{r:4}}),null!==(null===(n=d[0])||void 0===n?void 0:n.previous)&&(0,xe.jsx)(iu.N1,{type:"monotone",dataKey:"previous",stroke:"#94a3b8",strokeWidth:2,name:"Previous Period",strokeDasharray:"5 5"})]})})]})};var au=n(14872),ru=n(78384),ou=n(37328);const tu=["#3b82f6","#8b5cf6","#ec4899","#f59e0b","#10b981","#06b6d4","#f97316"],du=e=>{let{products:i,metric:n="views",limit:a=10}=e;if(!i||!Array.isArray(i)||0===i.length)return(0,xe.jsxs)(Sp,{children:[(0,xe.jsxs)(Vp,{children:["Top Products by ",n.charAt(0).toUpperCase()+n.slice(1)]}),(0,xe.jsx)("div",{style:{padding:"40px",textAlign:"center",color:"#999"},children:"No product data available"})]});const r=i.slice(0,a).map((e=>({name:e.product_name||e.product_name_en||e.product_name_ar||`Product ${e.product_id}`,product_id:e.product_id,value:e[n]||e.views||e.orders||e.revenue||0,views:e.views||0,orders:e.orders||0,revenue:e.revenue||0}))).sort(((e,i)=>i.value-e.value));return(0,xe.jsxs)(Sp,{children:[(0,xe.jsxs)(Vp,{children:["Top ",a," Products by ",n.charAt(0).toUpperCase()+n.slice(1)]}),(0,xe.jsx)(nd.u,{width:"100%",height:400,children:(0,xe.jsxs)(ad.E,{data:r,layout:"vertical",children:[(0,xe.jsx)(rd.d,{strokeDasharray:"3 3"}),(0,xe.jsx)(od.W,{type:"number"}),(0,xe.jsx)(td.h,{dataKey:"name",type:"category",width:100}),(0,xe.jsx)(dd.m,{formatter:(e,i)=>"value"===i?[e,n]:[e,i]}),(0,xe.jsx)(sd.yP,{dataKey:"value",fill:"#3b82f6"})]})})]})},su=e=>{let{categories:i,metric:n="views",limit:a=10}=e;if(!i||!Array.isArray(i)||0===i.length)return(0,xe.jsxs)(Sp,{children:[(0,xe.jsxs)(Vp,{children:["Top Categories by ",n.charAt(0).toUpperCase()+n.slice(1)]}),(0,xe.jsx)("div",{style:{padding:"40px",textAlign:"center",color:"#999"},children:"No category data available"})]});const r=i.slice(0,a).map((e=>({name:e.category_name||e.category_name_en||e.category_name_ar||`Category ${e.category_id}`,category_id:e.category_id,value:e[n]||e.views||e.orders||e.revenue||0,views:e.views||0,orders:e.orders||0,revenue:e.revenue||0}))).sort(((e,i)=>i.value-e.value));return(0,xe.jsxs)(Sp,{children:[(0,xe.jsxs)(Vp,{children:["Top ",a," Categories by ",n.charAt(0).toUpperCase()+n.slice(1)]}),(0,xe.jsx)(nd.u,{width:"100%",height:400,children:(0,xe.jsxs)(au.r,{children:[(0,xe.jsx)(ru.Fq,{data:r,cx:"50%",cy:"50%",labelLine:!1,label:e=>{let{name:i,percent:n}=e;return`${i}: ${(100*n).toFixed(0)}%`},outerRadius:120,fill:"#8884d8",dataKey:"value",children:r.map(((e,i)=>(0,xe.jsx)(ou.f,{fill:tu[i%tu.length]},`cell-${i}`)))}),(0,xe.jsx)(dd.m,{}),(0,xe.jsx)(Xp.s,{})]})})]})},lu=e=>{let{products:i,title:n="Top Products",limit:a=10,currencySymbol:r="$"}=e;if(!i||!Array.isArray(i)||0===i.length)return null;const o=i.slice(0,a);return(0,xe.jsxs)(Sp,{children:[(0,xe.jsx)(Vp,{children:n}),(0,xe.jsx)(Yp,{children:o.map(((e,i)=>(0,xe.jsxs)(Zp,{children:[(0,xe.jsx)("div",{style:{fontWeight:600,marginBottom:"8px"},children:e.product_name||e.product_name_en||e.product_name_ar||`Product #${e.product_id}`}),e.product_id&&(0,xe.jsxs)("div",{style:{fontSize:"11px",color:"#94a3b8",marginBottom:"4px"},children:["ID: ",e.product_id]}),(0,xe.jsxs)("div",{style:{fontSize:"12px",color:"#64748b"},children:[(0,xe.jsxs)("div",{children:["Views: ",e.views||0]}),(0,xe.jsxs)("div",{children:["Add to Cart: ",e.addToCart||0]}),(0,xe.jsxs)("div",{children:["Orders started: ",e.orders||0]}),(0,xe.jsxs)("div",{children:["Value: ",r,(e.revenue||0).toFixed(2)]}),void 0!==e.viewToCartRate&&(0,xe.jsxs)("div",{children:["View\u2192Cart: ",(e.viewToCartRate||0).toFixed(1),"%"]}),void 0!==e.cartToOrderRate&&(0,xe.jsxs)("div",{children:["Cart\u2192Order: ",(e.cartToOrderRate||0).toFixed(1),"%"]})]})]},e.product_id||i)))})]})},cu=e=>{let{categories:i,title:n="Top Categories",limit:a=10,currencySymbol:r="$"}=e;if(!i||!Array.isArray(i)||0===i.length)return null;const o=i.slice(0,a);return(0,xe.jsxs)(Sp,{children:[(0,xe.jsx)(Vp,{children:n}),(0,xe.jsx)(Yp,{children:o.map(((e,i)=>(0,xe.jsxs)(Zp,{children:[(0,xe.jsx)("div",{style:{fontWeight:600,marginBottom:"8px"},children:e.category_name||e.category_name_en||e.category_name_ar||`Category #${e.category_id}`}),e.category_id&&(0,xe.jsxs)("div",{style:{fontSize:"11px",color:"#94a3b8",marginBottom:"4px"},children:["ID: ",e.category_id]}),(0,xe.jsxs)("div",{style:{fontSize:"12px",color:"#64748b"},children:[(0,xe.jsxs)("div",{children:["Views: ",e.views||0]}),(0,xe.jsxs)("div",{children:["Add to Cart: ",e.addToCart||0]}),(0,xe.jsxs)("div",{children:["Orders started: ",e.orders||0]}),(0,xe.jsxs)("div",{children:["Value: ",r,(e.revenue||0).toFixed(2)]}),void 0!==e.viewToCartRate&&(0,xe.jsxs)("div",{children:["View\u2192Cart: ",(e.viewToCartRate||0).toFixed(1),"%"]}),void 0!==e.cartToOrderRate&&(0,xe.jsxs)("div",{children:["Cart\u2192Order: ",(e.cartToOrderRate||0).toFixed(1),"%"]})]})]},e.category_id||i)))})]})};var gu=n(28624);const mu={en:{title:"Analytics Report",period:"Period",comparedToPrevious:"(Compared to previous period)",overviewKPIs:"Overview KPIs",metric:"Metric",value:"Value",change:"Change",totalVisits:"Total Visits",uniqueVisitors:"Unique Visitors",orders:"Orders started",revenue:"Value of orders started",ordersStartedNote:"Checkouts sent to WhatsApp. We can't see whether the customer pressed Send.",conversionRate:"Conversion Rate",avgOrderValue:"Average order started",cartAbandonment:"Cart Abandonment",conversionFunnel:"Conversion Funnel",step:"Step",count:"Count",dropOff:"Drop-off %",visits:"Visits",itemViews:"Item Views",addToCart:"Add to Cart",checkoutStarted:"Checkout Started",topProductsByRevenue:"Top Products by Value of Orders Started",product:"Product",views:"Views",topCategoriesByRevenue:"Top Categories by Value of Orders Started",category:"Category",sourceAnalytics:"Source Analytics",source:"Source",convRate:"Conv. Rate",keyInsights:"Key Insights",insight:"Insight",generatedOn:"Generated on",page:"Page",of:"of",exporting:"Exporting...",exportToPDF:"Export to PDF",exportFailed:"Failed to export PDF. Please try again."},ar:{title:"\u062a\u0642\u0631\u064a\u0631 \u0627\u0644\u062a\u062d\u0644\u064a\u0644\u0627\u062a",period:"\u0627\u0644\u0641\u062a\u0631\u0629",comparedToPrevious:"(\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0641\u062a\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629)",overviewKPIs:"\u0645\u0624\u0634\u0631\u0627\u062a \u0627\u0644\u0623\u062f\u0627\u0621 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",metric:"\u0627\u0644\u0645\u0642\u064a\u0627\u0633",value:"\u0627\u0644\u0642\u064a\u0645\u0629",change:"\u0627\u0644\u062a\u063a\u064a\u064a\u0631",totalVisits:"\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u0632\u064a\u0627\u0631\u0627\u062a",uniqueVisitors:"\u0627\u0644\u0632\u0648\u0627\u0631 \u0627\u0644\u0641\u0631\u064a\u062f\u0648\u0646",orders:"\u0637\u0644\u0628\u0627\u062a \u0628\u062f\u0623\u062a",revenue:"\u0642\u064a\u0645\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0627\u0644\u062a\u064a \u0628\u062f\u0623\u062a",ordersStartedNote:"\u0637\u0644\u0628\u0627\u062a \u0623\u064f\u0631\u0633\u0644\u062a \u0625\u0644\u0649 \u0648\u0627\u062a\u0633\u0627\u0628. \u0644\u0627 \u064a\u0645\u0643\u0646\u0646\u0627 \u0645\u0639\u0631\u0641\u0629 \u0645\u0627 \u0625\u0630\u0627 \u0636\u063a\u0637 \u0627\u0644\u0632\u0628\u0648\u0646 \u0639\u0644\u0649 \xab\u0625\u0631\u0633\u0627\u0644\xbb.",conversionRate:"\u0645\u0639\u062f\u0644 \u0627\u0644\u062a\u062d\u0648\u064a\u0644",avgOrderValue:"\u0645\u062a\u0648\u0633\u0637 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0630\u064a \u0628\u062f\u0623",cartAbandonment:"\u0645\u0639\u062f\u0644 \u0627\u0644\u062a\u062e\u0644\u064a \u0639\u0646 \u0627\u0644\u0633\u0644\u0629",conversionFunnel:"\u0642\u0645\u0639 \u0627\u0644\u062a\u062d\u0648\u064a\u0644",step:"\u0627\u0644\u062e\u0637\u0648\u0629",count:"\u0627\u0644\u0639\u062f\u062f",dropOff:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0627\u0646\u062e\u0641\u0627\u0636 %",visits:"\u0627\u0644\u0632\u064a\u0627\u0631\u0627\u062a",itemViews:"\u0639\u0631\u0636 \u0627\u0644\u0639\u0646\u0627\u0635\u0631",addToCart:"\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",checkoutStarted:"\u0628\u062f\u0621 \u0627\u0644\u062f\u0641\u0639",topProductsByRevenue:"\u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u062d\u0633\u0628 \u0642\u064a\u0645\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0627\u0644\u062a\u064a \u0628\u062f\u0623\u062a",product:"\u0627\u0644\u0645\u0646\u062a\u062c",views:"\u0627\u0644\u0645\u0634\u0627\u0647\u062f\u0627\u062a",topCategoriesByRevenue:"\u0623\u0641\u0636\u0644 \u0627\u0644\u0641\u0626\u0627\u062a \u062d\u0633\u0628 \u0642\u064a\u0645\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062a \u0627\u0644\u062a\u064a \u0628\u062f\u0623\u062a",category:"\u0627\u0644\u0641\u0626\u0629",sourceAnalytics:"\u062a\u062d\u0644\u064a\u0644\u0627\u062a \u0627\u0644\u0645\u0635\u062f\u0631",source:"\u0627\u0644\u0645\u0635\u062f\u0631",convRate:"\u0645\u0639\u062f\u0644 \u0627\u0644\u062a\u062d\u0648\u064a\u0644",keyInsights:"\u0631\u0624\u0649 \u0631\u0626\u064a\u0633\u064a\u0629",insight:"\u0631\u0624\u064a\u0629",generatedOn:"\u062a\u0645 \u0627\u0644\u0625\u0646\u0634\u0627\u0621 \u0641\u064a",page:"\u0635\u0641\u062d\u0629",of:"\u0645\u0646",exporting:"\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u0635\u062f\u064a\u0631...",exportToPDF:"\u062a\u0635\u062f\u064a\u0631 \u0625\u0644\u0649 PDF",exportFailed:"\u0641\u0634\u0644 \u062a\u0635\u062f\u064a\u0631 PDF. \u064a\u0631\u062c\u0649 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649."}},pu=function(){return mu["ar"===(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"en")?"ar":"en"]||mu.en},uu="https://api.menugic.com",hu=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));const a=`${uu}/analytics/overview?${n.toString()}`;return(await r.A.get(a,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching overview KPIs:",i),i}},xu=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));const a=`${uu}/analytics/trends?${n.toString()}`;return(await r.A.get(a,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching trends:",i),i}},fu=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));return(await r.A.get(`${uu}/analytics/funnel?${n.toString()}`,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching funnel:",i),i}},bu=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));return(await r.A.get(`${uu}/analytics/sources?${n.toString()}`,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching source analytics:",i),i}},yu=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));return(await r.A.get(`${uu}/analytics/menu?${n.toString()}`,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching menu analytics:",i),i}},_u=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));return(await r.A.get(`${uu}/analytics/branches?${n.toString()}`,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching branch analytics:",i),i}},vu=async e=>{try{const i=(0,ue.getCookie)("accessToken"),n=new URLSearchParams;Object.keys(e).forEach((i=>{null!==e[i]&&void 0!==e[i]&&""!==e[i]&&n.append(i,e[i])}));return(await r.A.get(`${uu}/analytics/insights?${n.toString()}`,{headers:{Authorization:`Bearer ${i}`}})).data}catch(i){throw console.error("Error fetching insights:",i),i}};function ju(){var e,i,n,o,t,d,s,l,c,g,m,p,u,h,x,f,b,y,_,v,j,w,A,k,$,S,C,z,M,E,B,D;const[T,R]=(0,a.useState)(!0),[L,H]=(0,a.useState)(null),[q,I]=(0,a.useState)(null),[F,N]=(0,a.useState)(null),[K,P]=(0,a.useState)(null),[O,Q]=(0,a.useState)(null),[J,W]=(0,a.useState)(null),[G,V]=(0,a.useState)(null),[Y,Z]=(0,a.useState)(null),[U,X]=(0,a.useState)("overview"),[ee,ie]=(0,a.useState)("30d"),[ne,ae]=(0,a.useState)(""),[re,oe]=(0,a.useState)(""),[te,de]=(0,a.useState)(""),[se,le]=(0,a.useState)(""),[ce,ge]=(0,a.useState)(""),[me,pe]=(0,a.useState)(!1),[he,fe]=(0,a.useState)("day"),be=JSON.parse((0,ue.getCookie)("userInfo")||"{}"),ye=null===be||void 0===be?void 0:be.restaurant_id,_e=null===be||void 0===be?void 0:be.restaurant_name,ve=(null===be||void 0===be?void 0:be.Lang)||"en",je=(0,Up.Q)((null===be||void 0===be?void 0:be.currency)||"dollar"),we=pu(ve),Ae=pu("en"),[ke,$e]=(0,a.useState)(null),[Se,Ce]=(0,a.useState)(!1),[ze,Me]=(0,a.useState)([]),[Ee,Be]=(0,a.useState)(null),[De,Te]=(0,a.useState)([]),[Re,Le]=(0,a.useState)(!1),[He,qe]=(0,a.useState)(null),[Ie,Fe]=(0,a.useState)(null);(0,a.useEffect)((()=>{ye&&(Qe(),Ne(),Ke())}),[ye,ee,ne,re,te,se,ce,me,he]);const Ne=async()=>{try{var e;if(!_e)return;const i=(0,ue.getCookie)("accessToken"),n=await r.A.get(`${uu}/restaurants/${_e}?onlyLogo=true`,{headers:{Authorization:`Bearer ${i}`}});null!==(e=n.data)&&void 0!==e&&e.logoURL&&$e(`https://storage.googleapis.com/menugic-images/${n.data.logoURL}`)}catch(L){console.error("Error fetching restaurant logo:",L)}},Ke=async()=>{try{const e=(0,ue.getCookie)("accessToken"),i=await r.A.get(`${uu}/branches?restaurantId=${ye}`,{headers:{Authorization:`Bearer ${e}`}});i.data&&Array.isArray(i.data)&&Me(i.data)}catch(L){console.error("Error fetching branches:",L)}},Pe=async()=>{try{var e;const i=(0,ue.getCookie)("accessToken"),n=await r.A.get(`${uu}/analytics/live-feed?limit=100`,{headers:{Authorization:`Bearer ${i}`}});null!==(e=n.data)&&void 0!==e&&e.data&&Te(n.data.data)}catch(L){console.error("Error fetching live feed:",L)}};(0,a.useEffect)((()=>{if(!Re||"live"!==U)return;const e=setInterval(Pe,1e4);return()=>clearInterval(e)}),[Re,U]);const Oe=()=>{const e=new Date;let i=new Date;switch(ee){case"today":i=new Date(e),i.setHours(0,0,0,0);break;case"7d":i=new Date(e.getTime()-6048e5);break;case"30d":default:i=new Date(e.getTime()-2592e6);break;case"90d":i=new Date(e.getTime()-7776e6);break;case"ytd":i=new Date(e.getFullYear(),0,1);break;case"1y":i=new Date(e.getTime()-31536e6);break;case"all":i=new Date("2020-01-01");break;case"custom":ne&&re&&(i=new Date(ne),e=new Date(re))}return{start_date:i.toISOString().split("T")[0],end_date:e.toISOString().split("T")[0]}},Qe=async()=>{try{R(!0),H(null);const e={...Oe(),branch_id:te||null,order_type:se||null,source:ce||null,compare:me,group_by:he},[i,n,a,r,o,t,d]=await Promise.all([hu(e),xu(e),fu(e),bu(e),yu(e),_u(e),vu(e)]);I(i.data),N(n.data),P(a.data),Q(r.data),W(o.data),V(t.data),Z(d.data),Be(new Date)}catch(e){H("Failed to load analytics data. Please try again."),console.error(e)}finally{R(!1)}},Je=e=>{if(null===e||void 0===e||isNaN(e))return`${je}0.00`;const i="number"===typeof e?e:parseFloat(e);return isNaN(i)?`${je}0.00`:`${je}${i.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}`},We=e=>{if(null===e||void 0===e||isNaN(e))return"0";const i="number"===typeof e?e:parseFloat(e);return isNaN(i)?"0":new Intl.NumberFormat("en-US").format(i)},Ge=e=>{if(null===e||void 0===e||isNaN(e))return"0.00%";const i="number"===typeof e?e:parseFloat(e);return isNaN(i)?"0.00%":`${i.toFixed(2)}%`},Ve=e=>e?e>0?"#10b981":e<0?"#ef4444":"#666":"#666",Ye=e=>e?e>0?"\u2191":e<0?"\u2193":"\u2192":"",Ze=e=>{if(null===e||void 0===e)return"-";const i="number"===typeof e?e:parseFloat(e);if(isNaN(i))return"-";return`${i>0?"+":""}${i.toFixed(2)}%`};return T?(0,xe.jsx)(sp,{children:(0,xe.jsx)(zp,{children:"Loading analytics..."})}):L?(0,xe.jsx)(sp,{children:(0,xe.jsx)(Mp,{children:L})}):(0,xe.jsxs)(sp,{children:[(0,xe.jsxs)(lp,{children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)(cp,{children:"Analytics Dashboard"}),Ee&&(0,xe.jsxs)("span",{style:{fontSize:12,color:"#94a3b8",fontWeight:400},children:["Last updated: ",Ee.toLocaleTimeString()]})]}),(0,xe.jsx)(gp,{children:(0,xe.jsx)(mp,{onClick:async()=>{try{var e,i;Ce(!0),console.log("Starting PDF export...");const f=new gu.Ay("p","mm","a4"),b=f.internal.pageSize.getWidth(),y=f.internal.pageSize.getHeight();let _=20;const v=20,j="ar"===ve?b-v:v;if(console.log("PDF initialized, pageWidth:",b,"currentLang:",ve),ke)try{console.log("Loading logo from:",ke);const e=await(x=ke,new Promise(((e,i)=>{const n=new Image;n.crossOrigin="anonymous";const a=setTimeout((()=>{i(new Error("Image load timeout"))}),1e4);n.onload=()=>{clearTimeout(a),e(n)},n.onerror=e=>{clearTimeout(a),console.error("Error loading image:",e),i(new Error("Failed to load image"))},n.src=x})));if(e){const i=20,n=e.width/e.height*i,a="ar"===ve?v:b-v-n;f.addImage(e,"PNG",a,_,n,i),console.log("Logo added successfully")}}catch(L){console.warn("Error loading logo, continuing without logo:",L)}else console.log("No logo URL available");console.log("Adding title:",we.title),f.setFontSize(20),f.setFont("helvetica","bold");try{"ar"===ve?f.text(we.title,j,_+10,{align:"right"}):f.text(we.title,j,_+10)}catch(L){console.error("Error adding title:",L),f.text(we.title,j,_+10)}const w=Oe();console.log("Date range:",w),f.setFontSize(10),f.setFont("helvetica","normal"),f.setTextColor(100,100,100),_+=20;const A=`${we.period}: ${w.start_date} ${"ar"===ve?"\u0625\u0644\u0649":"to"} ${w.end_date}`;try{"ar"===ve?f.text(A,j,_,{align:"right"}):f.text(A,j,_)}catch(L){console.error("Error adding period text:",L),f.text(A,j,_)}if(me){_+=5;try{"ar"===ve?f.text(we.comparedToPrevious,j,_,{align:"right"}):f.text(we.comparedToPrevious,j,_)}catch(L){f.text(we.comparedToPrevious,j,_)}}if(_+=10,console.log("Adding KPIs, kpis data:",q),q){var n,a,r,o,t,d,s,l,c,g,m,p,u,h;f.setFontSize(16),f.setFont("helvetica","bold"),f.setTextColor(0,0,0),_+=10;try{"ar"===ve?f.text(we.overviewKPIs,j,_,{align:"right"}):f.text(we.overviewKPIs,j,_)}catch(L){f.text(we.overviewKPIs,j,_)}_+=8,f.setFontSize(10),f.setFont("helvetica","normal");[[we.metric,we.value,we.change],[we.totalVisits,We((null===(n=q.visits)||void 0===n?void 0:n.value)||0),Ze(null===(a=q.visits)||void 0===a?void 0:a.change)],[we.uniqueVisitors,We((null===(r=q.uniqueVisitors)||void 0===r?void 0:r.value)||0),Ze(null===(o=q.uniqueVisitors)||void 0===o?void 0:o.change)],[we.orders,We((null===(t=q.orders)||void 0===t?void 0:t.value)||0),Ze(null===(d=q.orders)||void 0===d?void 0:d.change)],[we.revenue,Je((null===(s=q.revenue)||void 0===s?void 0:s.value)||0),Ze(null===(l=q.revenue)||void 0===l?void 0:l.change)],[we.conversionRate,Ge((null===(c=q.conversionRate)||void 0===c?void 0:c.value)||0),Ze(null===(g=q.conversionRate)||void 0===g?void 0:g.change)],[we.avgOrderValue,Je((null===(m=q.avgOrderValue)||void 0===m?void 0:m.value)||0),Ze(null===(p=q.avgOrderValue)||void 0===p?void 0:p.change)],[we.cartAbandonment,Ge((null===(u=q.cartAbandonmentRate)||void 0===u?void 0:u.value)||0),Ze(null===(h=q.cartAbandonmentRate)||void 0===h?void 0:h.change)]].forEach(((e,i)=>{_>y-30&&(f.addPage(),_=20),f.setFont("helvetica",0===i?"bold":"normal");try{"ar"===ve?(f.text(String(e[2]||""),b-v,_,{align:"right"}),f.text(String(e[1]||""),b-v-50,_,{align:"right"}),f.text(String(e[0]||""),b-v-100,_,{align:"right"})):(f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+80,_),f.text(String(e[2]||""),v+130,_))}catch(L){console.error(`Error adding KPI row ${i}:`,L),f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+80,_),f.text(String(e[2]||""),v+130,_)}_+=7})),_+=5,f.setFontSize(8),f.setFont("helvetica","italic"),f.text(`${we.orders}: ${we.ordersStartedNote}`,"ar"===ve?b-v:v,_,"ar"===ve?{align:"right"}:void 0),_+=6}if(K){_>y-50&&(f.addPage(),_=20),f.setFontSize(16),f.setFont("helvetica","bold"),f.setTextColor(0,0,0),_+=10;try{"ar"===ve?f.text(we.conversionFunnel,j,_,{align:"right"}):f.text(we.conversionFunnel,j,_)}catch(L){f.text(we.conversionFunnel,j,_)}_+=8,f.setFontSize(10),f.setFont("helvetica","normal");[[we.step,we.count,we.dropOff],[we.visits,We(K.visits||0),"-"],[we.itemViews,We(K.itemViews||0),Ge(K.visitsToItemViewDropOff||0)],[we.addToCart,We(K.addToCart||0),Ge(K.itemViewToCartDropOff||0)],[we.checkoutStarted,We(K.checkoutStarted||0),Ge(K.cartToCheckoutDropOff||0)],[we.orders,We(K.orders||0),Ge(K.checkoutToOrderDropOff||0)]].forEach(((e,i)=>{_>y-30&&(f.addPage(),_=20),f.setFont("helvetica",0===i?"bold":"normal");try{"ar"===ve?(f.text(String(e[2]||""),b-v,_,{align:"right"}),f.text(String(e[1]||""),b-v-50,_,{align:"right"}),f.text(String(e[0]||""),b-v-100,_,{align:"right"})):(f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+80,_),f.text(String(e[2]||""),v+130,_))}catch(L){f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+80,_),f.text(String(e[2]||""),v+130,_)}_+=7})),_+=5}if(null!==J&&void 0!==J&&null!==(e=J.topProducts)&&void 0!==e&&e.byRevenue&&J.topProducts.byRevenue.length>0){_>y-50&&(f.addPage(),_=20),f.setFontSize(16),f.setFont("helvetica","bold"),f.setTextColor(0,0,0),_+=10;try{"ar"===ve?f.text(we.topProductsByRevenue,j,_,{align:"right"}):f.text(we.topProductsByRevenue,j,_)}catch(L){f.text(we.topProductsByRevenue,j,_)}_+=8,f.setFontSize(9),f.setFont("helvetica","normal");const e=[[we.product,we.views,we.orders,we.revenue]];J.topProducts.byRevenue.slice(0,10).forEach((i=>{e.push([(i.product_name||`Product #${i.product_id}`).substring(0,30),We(i.views||0),We(i.orders||0),Je(i.revenue||0)])})),e.forEach(((e,i)=>{_>y-30&&(f.addPage(),_=20),f.setFont("helvetica",0===i?"bold":"normal");try{"ar"===ve?(f.text(String(e[3]||""),b-v,_,{align:"right"}),f.text(String(e[2]||""),b-v-40,_,{align:"right"}),f.text(String(e[1]||""),b-v-70,_,{align:"right"}),f.text(String(e[0]||""),b-v-100,_,{align:"right"})):(f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+60,_),f.text(String(e[2]||""),v+90,_),f.text(String(e[3]||""),v+120,_))}catch(L){f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+60,_),f.text(String(e[2]||""),v+90,_),f.text(String(e[3]||""),v+120,_)}_+=6})),_+=5}if(null!==J&&void 0!==J&&null!==(i=J.topCategories)&&void 0!==i&&i.byRevenue&&J.topCategories.byRevenue.length>0){_>y-50&&(f.addPage(),_=20),f.setFontSize(16),f.setFont("helvetica","bold"),f.setTextColor(0,0,0),_+=10;try{"ar"===ve?f.text(we.topCategoriesByRevenue,j,_,{align:"right"}):f.text(we.topCategoriesByRevenue,j,_)}catch(L){f.text(we.topCategoriesByRevenue,j,_)}_+=8,f.setFontSize(9),f.setFont("helvetica","normal");const e=[[we.category,we.views,we.orders,we.revenue]];J.topCategories.byRevenue.slice(0,10).forEach((i=>{e.push([(i.category_name||`Category #${i.category_id}`).substring(0,30),We(i.views||0),We(i.orders||0),Je(i.revenue||0)])})),e.forEach(((e,i)=>{_>y-30&&(f.addPage(),_=20),f.setFont("helvetica",0===i?"bold":"normal");try{"ar"===ve?(f.text(String(e[3]||""),b-v,_,{align:"right"}),f.text(String(e[2]||""),b-v-40,_,{align:"right"}),f.text(String(e[1]||""),b-v-70,_,{align:"right"}),f.text(String(e[0]||""),b-v-100,_,{align:"right"})):(f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+60,_),f.text(String(e[2]||""),v+90,_),f.text(String(e[3]||""),v+120,_))}catch(L){f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+60,_),f.text(String(e[2]||""),v+90,_),f.text(String(e[3]||""),v+120,_)}_+=6})),_+=5}if(O&&O.length>0){_>y-50&&(f.addPage(),_=20),f.setFontSize(16),f.setFont("helvetica","bold"),f.setTextColor(0,0,0),_+=10;try{"ar"===ve?f.text(we.sourceAnalytics,j,_,{align:"right"}):f.text(we.sourceAnalytics,j,_)}catch(L){f.text(we.sourceAnalytics,j,_)}_+=8,f.setFontSize(9),f.setFont("helvetica","normal");const e=[[we.source,we.visits,we.orders,we.revenue,we.convRate]];O.slice(0,10).forEach((i=>{e.push([i.source||"Unknown",We(i.visits||0),We(i.orders||0),Je(i.revenue||0),Ge(i.conversionRate||0)])})),e.forEach(((e,i)=>{_>y-30&&(f.addPage(),_=20),f.setFont("helvetica",0===i?"bold":"normal");try{"ar"===ve?(f.text(String(e[4]||""),b-v,_,{align:"right"}),f.text(String(e[3]||""),b-v-40,_,{align:"right"}),f.text(String(e[2]||""),b-v-70,_,{align:"right"}),f.text(String(e[1]||""),b-v-100,_,{align:"right"}),f.text(String(e[0]||""),b-v-130,_,{align:"right"})):(f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+50,_),f.text(String(e[2]||""),v+75,_),f.text(String(e[3]||""),v+100,_),f.text(String(e[4]||""),v+140,_))}catch(L){f.text(String(e[0]||""),v,_),f.text(String(e[1]||""),v+50,_),f.text(String(e[2]||""),v+75,_),f.text(String(e[3]||""),v+100,_),f.text(String(e[4]||""),v+140,_)}_+=6})),_+=5}if(Y&&Y.length>0){_>y-50&&(f.addPage(),_=20),f.setFontSize(16),f.setFont("helvetica","bold"),f.setTextColor(0,0,0),_+=10;try{"ar"===ve?f.text(we.keyInsights,j,_,{align:"right"}):f.text(we.keyInsights,j,_)}catch(L){f.text(we.keyInsights,j,_)}_+=8,f.setFontSize(10),f.setFont("helvetica","normal"),Y.slice(0,5).forEach((e=>{_>y-40&&(f.addPage(),_=20),f.setFont("helvetica","bold");try{const i=String(e.title||we.insight||"");"ar"===ve?f.text(i,j,_,{align:"right"}):f.text(i,j,_)}catch(L){f.text(String(e.title||we.insight||""),j,_)}_+=6,f.setFont("helvetica","normal");const i=String((e.message||"").substring(0,150));try{"ar"===ve?f.text(i,j,_,{align:"right"}):f.text(i,j,_)}catch(L){f.text(i,j,_)}_+=8}))}const k=f.internal.pages.length-1;for(let e=1;e<=k;e++){f.setPage(e),f.setFontSize(8),f.setTextColor(150,150,150);const i=`${we.generatedOn} ${(new Date).toLocaleString()} - ${we.page} ${e} ${we.of} ${k}`,n="ar"===ve?b-v:v;try{"ar"===ve?f.text(i,n,y-10,{align:"right"}):f.text(i,n,y-10)}catch(L){f.text(i,n,y-10)}}console.log("Saving PDF...");const $=`Analytics_Report_${_e||"Restaurant"}_${w.start_date}_to_${w.end_date}.pdf`;f.save($),console.log("PDF saved successfully:",$)}catch(L){console.error("Error exporting to PDF:",L),console.error("Error stack:",L.stack),console.error("Error details:",{message:L.message,name:L.name,currentLang:ve,hasKpis:!!q,hasFunnel:!!K,hasMenu:!!J,hasSources:!!O,hasInsights:!!Y}),alert(we.exportFailed+"\n\nError: "+(L.message||"Unknown error"))}finally{Ce(!1)}var x},disabled:Se||T,children:Se?we.exporting:`\ud83d\udcc4 ${we.exportToPDF}`})})]}),(0,xe.jsx)(pp,{children:(0,xe.jsxs)(up,{children:[(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"Date Range"}),(0,xe.jsxs)(fp,{value:ee,onChange:e=>{ie(e.target.value),"custom"!==e.target.value&&(ae(""),oe(""))},children:[(0,xe.jsx)("option",{value:"today",children:"Today"}),(0,xe.jsx)("option",{value:"7d",children:"Last 7 days"}),(0,xe.jsx)("option",{value:"30d",children:"Last 30 days"}),(0,xe.jsx)("option",{value:"90d",children:"Last 90 days"}),(0,xe.jsx)("option",{value:"ytd",children:"Year to Date"}),(0,xe.jsx)("option",{value:"1y",children:"Last 1 year"}),(0,xe.jsx)("option",{value:"all",children:"All Time"}),(0,xe.jsx)("option",{value:"custom",children:"Custom"})]})]}),"custom"===ee&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"Start Date"}),(0,xe.jsx)(bp,{type:"date",value:ne,onChange:e=>ae(e.target.value)})]}),(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"End Date"}),(0,xe.jsx)(bp,{type:"date",value:re,onChange:e=>oe(e.target.value)})]})]}),(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"Branch"}),(0,xe.jsxs)(fp,{value:te,onChange:e=>de(e.target.value),children:[(0,xe.jsx)("option",{value:"",children:"All Branches"}),ze.map((e=>(0,xe.jsx)("option",{value:e.id,children:e.en_name||e.ar_name||`Branch #${e.id}`},e.id)))]})]}),(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"Order Type"}),(0,xe.jsxs)(fp,{value:se,onChange:e=>le(e.target.value),children:[(0,xe.jsx)("option",{value:"",children:"All Types"}),(0,xe.jsx)("option",{value:"Delivery",children:"Delivery"}),(0,xe.jsx)("option",{value:"Takeaway",children:"Takeaway"}),(0,xe.jsx)("option",{value:"DineIn",children:"Dine In"})]})]}),(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"Source"}),(0,xe.jsxs)(fp,{value:ce,onChange:e=>ge(e.target.value),children:[(0,xe.jsx)("option",{value:"",children:"All Sources"}),(0,xe.jsx)("option",{value:"QR",children:"QR Code"}),(0,xe.jsx)("option",{value:"Instagram",children:"Instagram"}),(0,xe.jsx)("option",{value:"Google",children:"Google"}),(0,xe.jsx)("option",{value:"Direct",children:"Direct"}),(0,xe.jsx)("option",{value:"WhatsApp",children:"WhatsApp"}),(0,xe.jsx)("option",{value:"Facebook",children:"Facebook"}),(0,xe.jsx)("option",{value:"TikTok",children:"TikTok"}),(0,xe.jsx)("option",{value:"Other",children:"Other"})]})]}),(0,xe.jsxs)(hp,{children:[(0,xe.jsx)(xp,{children:"Group By"}),(0,xe.jsxs)(fp,{value:he,onChange:e=>fe(e.target.value),children:[(0,xe.jsx)("option",{value:"day",children:"Day"}),(0,xe.jsx)("option",{value:"week",children:"Week"}),(0,xe.jsx)("option",{value:"month",children:"Month"})]})]}),(0,xe.jsx)(hp,{children:(0,xe.jsxs)(xp,{children:[(0,xe.jsx)(yp,{type:"checkbox",checked:me,onChange:e=>pe(e.target.checked)}),"Compare to Previous Period"]})})]})}),q&&(0,xe.jsxs)(_p,{children:[(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Total Visits"}),(0,xe.jsx)(wp,{children:We((null===(e=q.visits)||void 0===e?void 0:e.value)||0)}),null!==(null===(i=q.visits)||void 0===i?void 0:i.change)&&(0,xe.jsxs)(Ap,{$color:Ve(q.visits.change),children:[Ye(q.visits.change)," ",Ge(Math.abs(q.visits.change))]})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Unique Visitors"}),(0,xe.jsx)(wp,{children:We((null===(n=q.uniqueVisitors)||void 0===n?void 0:n.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{title:Ae.ordersStartedNote,children:Ae.orders}),(0,xe.jsx)(wp,{children:We((null===(o=q.orders)||void 0===o?void 0:o.value)||0)}),null!==(null===(t=q.orders)||void 0===t?void 0:t.change)&&(0,xe.jsxs)(Ap,{$color:Ve(q.orders.change),children:[Ye(q.orders.change)," ",Ge(Math.abs(q.orders.change))]})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:Ae.revenue}),(0,xe.jsx)(wp,{children:Je((null===(d=q.revenue)||void 0===d?void 0:d.value)||0)}),null!==(null===(s=q.revenue)||void 0===s?void 0:s.change)&&(0,xe.jsxs)(Ap,{$color:Ve(q.revenue.change),children:[Ye(q.revenue.change)," ",Ge(Math.abs(q.revenue.change))]})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Conversion Rate"}),(0,xe.jsx)(wp,{children:Ge((null===(l=q.conversionRate)||void 0===l?void 0:l.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:Ae.avgOrderValue}),(0,xe.jsx)(wp,{children:Je((null===(c=q.avgOrderValue)||void 0===c?void 0:c.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Cart Abandonment"}),(0,xe.jsx)(wp,{children:Ge((null===(g=q.cartAbandonmentRate)||void 0===g?void 0:g.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Return Visitors"}),(0,xe.jsx)(wp,{children:Ge((null===(m=q.returnVisitorRate)||void 0===m?void 0:m.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Item Views"}),(0,xe.jsx)(wp,{children:We((null===(p=q.itemViews)||void 0===p?void 0:p.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Add to Cart"}),(0,xe.jsx)(wp,{children:We((null===(u=q.addToCart)||void 0===u?void 0:u.value)||0)})]}),(0,xe.jsxs)(vp,{children:[(0,xe.jsx)(jp,{children:"Checkout Starts"}),(0,xe.jsx)(wp,{children:We((null===(h=q.checkoutStarts)||void 0===h?void 0:h.value)||0)})]})]}),(0,xe.jsx)(Ep,{children:(0,xe.jsxs)(Bp,{children:[(0,xe.jsx)(Dp,{$active:"overview"===U,onClick:()=>X("overview"),children:"Overview"}),(0,xe.jsx)(Dp,{$active:"trends"===U,onClick:()=>X("trends"),children:"Trends"}),(0,xe.jsx)(Dp,{$active:"funnel"===U,onClick:()=>X("funnel"),children:"Funnel"}),(0,xe.jsx)(Dp,{$active:"sources"===U,onClick:()=>X("sources"),children:"Sources"}),(0,xe.jsx)(Dp,{$active:"menu"===U,onClick:()=>X("menu"),children:"Menu"}),(0,xe.jsx)(Dp,{$active:"branches"===U,onClick:()=>X("branches"),children:"Branches"}),(0,xe.jsx)(Dp,{$active:"insights"===U,onClick:()=>X("insights"),children:"Insights"}),(0,xe.jsx)(Dp,{$active:"segments"===U,onClick:()=>{X("segments"),(async()=>{try{var e;const i=(0,ue.getCookie)("accessToken"),n=Oe(),a=await r.A.get(`${uu}/analytics/segments?start_date=${n.start_date}&end_date=${n.end_date}`,{headers:{Authorization:`Bearer ${i}`}});null!==(e=a.data)&&void 0!==e&&e.data&&qe(a.data.data)}catch(L){console.error("Error fetching segments:",L)}})()},children:"Segments"}),(0,xe.jsx)(Dp,{$active:"search"===U,onClick:()=>{X("search"),(async()=>{try{var e;const i=(0,ue.getCookie)("accessToken"),n=Oe(),a=await r.A.get(`${uu}/analytics/search-analytics?start_date=${n.start_date}&end_date=${n.end_date}`,{headers:{Authorization:`Bearer ${i}`}});null!==(e=a.data)&&void 0!==e&&e.data&&Fe(a.data.data)}catch(L){console.error("Error fetching search analytics:",L)}})()},children:"Search"}),(0,xe.jsx)(Dp,{$active:"live"===U,onClick:()=>{X("live"),Pe()},children:"Live"})]})}),"overview"===U&&K&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Conversion Funnel"}),(0,xe.jsxs)("div",{style:{background:"white",borderRadius:"12px"},children:[(0,xe.jsx)(Fp,{children:null===(x=K.funnel)||void 0===x?void 0:x.map(((e,i)=>{var n;const a=(null===(n=K.funnel[0])||void 0===n?void 0:n.count)||1,r=e.count/a*100,o=["#3b82f6","#8b5cf6","#ec4899","#f59e0b","#10b981"];return(0,xe.jsxs)(Np,{children:[(0,xe.jsx)(Kp,{children:e.step}),(0,xe.jsx)(Pp,{children:(0,xe.jsx)(Op,{$percentage:r,$color:o[i%o.length],children:e.count})}),(0,xe.jsxs)("div",{style:{minWidth:"100px",textAlign:"right"},children:[Ge(e.dropOff)," drop-off"]})]},i)}))}),(0,xe.jsxs)("div",{style:{marginTop:"20px",padding:"16px",background:"#f8fafc",borderRadius:"8px"},children:[(0,xe.jsx)("div",{style:{fontWeight:600,marginBottom:"8px"},children:"Overall Conversion"}),(0,xe.jsx)("div",{style:{fontSize:"24px",fontWeight:700,color:"#10b981"},children:Ge(K.overallConversion||0)})]})]})]}),"trends"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Trends"}),F?(0,xe.jsxs)(xe.Fragment,{children:[F.visits&&F.visits.length>0&&(0,xe.jsx)(nu,{data:F.visits,type:"line",title:"Visits Trend",metric:"visits"}),F.orders&&F.orders.length>0&&(0,xe.jsx)(nu,{data:F.orders,type:"line",title:"Orders Started & Value Trend",metric:"orders"})]}):(0,xe.jsx)(Cp,{children:"No trends data available"})]}),"funnel"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Funnel & Abandonment"}),K?(0,xe.jsxs)("div",{style:{background:"white",borderRadius:"12px",padding:"24px"},children:[(0,xe.jsx)(Fp,{children:null===(f=K.funnel)||void 0===f?void 0:f.map(((e,i)=>{var n;const a=(null===(n=K.funnel[0])||void 0===n?void 0:n.count)||1,r=e.count/a*100,o=["#3b82f6","#8b5cf6","#ec4899","#f59e0b","#10b981"];return(0,xe.jsxs)(Np,{children:[(0,xe.jsx)(Kp,{children:e.step}),(0,xe.jsx)(Pp,{children:(0,xe.jsx)(Op,{$percentage:r,$color:o[i%o.length],children:e.count})}),(0,xe.jsxs)("div",{style:{minWidth:"100px",textAlign:"right"},children:[Ge(e.dropOff)," drop-off"]})]},i)}))}),(0,xe.jsxs)("div",{style:{marginTop:"20px",padding:"16px",background:"#f8fafc",borderRadius:"8px"},children:[(0,xe.jsx)("div",{style:{fontWeight:600,marginBottom:"8px"},children:"Overall Conversion"}),(0,xe.jsx)("div",{style:{fontSize:"24px",fontWeight:700,color:"#10b981"},children:Ge(K.overallConversion||0)}),(0,xe.jsxs)("div",{style:{marginTop:"12px",fontSize:"13px",color:"#64748b"},children:["Top Drop-off Step: ",(0,xe.jsx)("strong",{children:K.topDropOffStep})," (",Ge(K.topDropOffRate||0),")"]})]})]}):(0,xe.jsx)(Cp,{children:"No funnel data available"})]}),"sources"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Source / Channel Analytics"}),O&&O.length>0?(0,xe.jsx)(Tp,{children:(0,xe.jsxs)(Rp,{children:[(0,xe.jsx)(Lp,{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Hp,{children:"Source"}),(0,xe.jsx)(Hp,{children:"Visits"}),(0,xe.jsx)(Hp,{children:"Unique Visitors"}),(0,xe.jsx)(Hp,{children:Ae.orders}),(0,xe.jsx)(Hp,{children:Ae.revenue}),(0,xe.jsx)(Hp,{children:"Conversion Rate"}),(0,xe.jsx)(Hp,{children:Ae.avgOrderValue})]})}),(0,xe.jsx)("tbody",{children:O.map(((e,i)=>(0,xe.jsxs)(qp,{children:[(0,xe.jsx)(Ip,{style:{fontWeight:600},children:e.source}),(0,xe.jsx)(Ip,{children:We(e.visits)}),(0,xe.jsx)(Ip,{children:We(e.uniqueVisitors)}),(0,xe.jsx)(Ip,{children:We(e.orders)}),(0,xe.jsx)(Ip,{children:Je(e.revenue)}),(0,xe.jsx)(Ip,{children:Ge(e.conversionRate)}),(0,xe.jsx)(Ip,{children:Je(e.avgOrderValue)})]},i)))})]})}):(0,xe.jsx)(Cp,{children:"No source data available"})]}),"menu"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Menu Analytics"}),J?(0,xe.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:[(null===(b=J.topProducts)||void 0===b?void 0:b.byViews)&&J.topProducts.byViews.length>0&&(0,xe.jsx)(du,{products:J.topProducts.byViews,metric:"views",limit:10}),(null===(y=J.topProducts)||void 0===y?void 0:y.byOrders)&&J.topProducts.byOrders.length>0&&(0,xe.jsx)(du,{products:J.topProducts.byOrders,metric:"orders",limit:10}),(null===(_=J.topProducts)||void 0===_?void 0:_.byRevenue)&&J.topProducts.byRevenue.length>0&&(0,xe.jsx)(du,{products:J.topProducts.byRevenue,metric:"revenue",limit:10}),(null===(v=J.topCategories)||void 0===v?void 0:v.byViews)&&J.topCategories.byViews.length>0&&(0,xe.jsx)(su,{categories:J.topCategories.byViews,metric:"views",limit:10}),(null===(j=J.topCategories)||void 0===j?void 0:j.byOrders)&&J.topCategories.byOrders.length>0&&(0,xe.jsx)(su,{categories:J.topCategories.byOrders,metric:"orders",limit:10}),(null===(w=J.topCategories)||void 0===w?void 0:w.byRevenue)&&J.topCategories.byRevenue.length>0&&(0,xe.jsx)(su,{categories:J.topCategories.byRevenue,metric:"revenue",limit:10}),(null===(A=J.topProducts)||void 0===A?void 0:A.byRevenue)&&J.topProducts.byRevenue.length>0&&(0,xe.jsx)(lu,{products:J.topProducts.byRevenue,title:"Top Products by Value of Orders Started (Detailed)",limit:20,currencySymbol:je}),(null===(k=J.topCategories)||void 0===k?void 0:k.byRevenue)&&J.topCategories.byRevenue.length>0&&(0,xe.jsx)(cu,{categories:J.topCategories.byRevenue,title:"Top Categories by Value of Orders Started (Detailed)",limit:20,currencySymbol:je}),(null===($=J.opportunities)||void 0===$||null===(S=$.highViewsLowCart)||void 0===S?void 0:S.length)>0&&(0,xe.jsxs)("div",{style:{background:"#fef3c7",borderRadius:"12px",padding:"24px"},children:[(0,xe.jsx)("h4",{style:{margin:"0 0 16px 0",fontSize:"16px",fontWeight:600},children:"Opportunities: High Views, Low Add-to-Cart Rate"}),(0,xe.jsx)(Tp,{children:(0,xe.jsxs)(Rp,{children:[(0,xe.jsx)(Lp,{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Hp,{children:"Product Name"}),(0,xe.jsx)(Hp,{children:"Views"}),(0,xe.jsx)(Hp,{children:"Add to Cart"}),(0,xe.jsx)(Hp,{children:"View\u2192Cart Rate"})]})}),(0,xe.jsx)("tbody",{children:J.opportunities.highViewsLowCart.slice(0,10).map(((e,i)=>(0,xe.jsxs)(qp,{children:[(0,xe.jsxs)(Ip,{style:{fontWeight:600},children:[e.product_name||e.product_name_en||e.product_name_ar||`Product #${e.product_id}`,e.product_id&&(0,xe.jsxs)("div",{style:{fontSize:"11px",color:"#94a3b8",fontWeight:"normal"},children:["ID: ",e.product_id]})]}),(0,xe.jsx)(Ip,{children:We(e.views)}),(0,xe.jsx)(Ip,{children:We(e.addToCart)}),(0,xe.jsx)(Ip,{children:Ge(e.viewToCartRate)})]},i)))})]})})]}),(null===(C=J.opportunities)||void 0===C||null===(z=C.highCartLowOrder)||void 0===z?void 0:z.length)>0&&(0,xe.jsxs)("div",{style:{background:"#fef3c7",borderRadius:"12px",padding:"24px"},children:[(0,xe.jsx)("h4",{style:{margin:"0 0 16px 0",fontSize:"16px",fontWeight:600},children:"Opportunities: High Add-to-Cart, Low Order Rate"}),(0,xe.jsx)(Tp,{children:(0,xe.jsxs)(Rp,{children:[(0,xe.jsx)(Lp,{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Hp,{children:"Product Name"}),(0,xe.jsx)(Hp,{children:"Add to Cart"}),(0,xe.jsx)(Hp,{children:Ae.orders}),(0,xe.jsx)(Hp,{children:"Cart\u2192Order Rate"})]})}),(0,xe.jsx)("tbody",{children:J.opportunities.highCartLowOrder.slice(0,10).map(((e,i)=>(0,xe.jsxs)(qp,{children:[(0,xe.jsxs)(Ip,{style:{fontWeight:600},children:[e.product_name||e.product_name_en||e.product_name_ar||`Product #${e.product_id}`,e.product_id&&(0,xe.jsxs)("div",{style:{fontSize:"11px",color:"#94a3b8",fontWeight:"normal"},children:["ID: ",e.product_id]})]}),(0,xe.jsx)(Ip,{children:We(e.addToCart)}),(0,xe.jsx)(Ip,{children:We(e.orders)}),(0,xe.jsx)(Ip,{children:Ge(e.cartToOrderRate)})]},i)))})]})})]})]}):(0,xe.jsx)(Cp,{children:"No menu data available"})]}),"branches"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Branch Analytics"}),G&&G.length>0?(0,xe.jsx)(Tp,{children:(0,xe.jsxs)(Rp,{children:[(0,xe.jsx)(Lp,{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Hp,{children:"Branch ID"}),(0,xe.jsx)(Hp,{children:"Visits"}),(0,xe.jsx)(Hp,{children:Ae.orders}),(0,xe.jsx)(Hp,{children:Ae.revenue}),(0,xe.jsx)(Hp,{children:Ae.avgOrderValue}),(0,xe.jsx)(Hp,{children:"Conversion Rate"})]})}),(0,xe.jsx)("tbody",{children:G.map(((e,i)=>(0,xe.jsxs)(qp,{children:[(0,xe.jsx)(Ip,{style:{fontWeight:600},children:e.branch_name||`Branch #${e.branch_id}`||"N/A"}),(0,xe.jsx)(Ip,{children:We(e.visits)}),(0,xe.jsx)(Ip,{children:We(e.orders)}),(0,xe.jsx)(Ip,{children:Je(e.revenue)}),(0,xe.jsx)(Ip,{children:Je(e.avgOrderValue)}),(0,xe.jsx)(Ip,{children:Ge(e.conversionRate)})]},i)))})]})}):(0,xe.jsx)(Cp,{children:"No branch data available"})]}),"insights"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Insights & Recommendations"}),Y&&Y.length>0?(0,xe.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:Y.map(((e,i)=>(0,xe.jsxs)(Qp,{$type:e.type,children:[(0,xe.jsx)(Jp,{children:e.title}),(0,xe.jsx)(Wp,{children:e.message}),(0,xe.jsxs)(Gp,{children:[(0,xe.jsx)("strong",{children:"Suggested Action:"})," ",e.suggestion]})]},i)))}):(0,xe.jsx)(Cp,{children:"No insights available. All metrics are performing well!"})]}),"search"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Search Analytics"}),Ie?(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20},children:[(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0",textAlign:"center"},children:[(0,xe.jsx)("div",{style:{fontSize:24,fontWeight:700,color:"#5eabb1"},children:Ie.totalSearches}),(0,xe.jsx)("div",{style:{fontSize:12,color:"#64748b",marginTop:4},children:"Total Searches"})]}),(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0",textAlign:"center"},children:[(0,xe.jsx)("div",{style:{fontSize:24,fontWeight:700,color:"#8b5cf6"},children:Ie.uniqueQueries}),(0,xe.jsx)("div",{style:{fontSize:12,color:"#64748b",marginTop:4},children:"Unique Queries"})]})]}),(0,xe.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0"},children:[(0,xe.jsx)("div",{style:{fontSize:14,fontWeight:600,color:"#0f172a",marginBottom:12},children:"Top Search Queries"}),(null===(M=Ie.topQueries)||void 0===M?void 0:M.length)>0?Ie.topQueries.map(((e,i)=>(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #f8fafc",fontSize:13},children:[(0,xe.jsx)("span",{style:{color:"#334155"},children:e.query}),(0,xe.jsxs)("span",{style:{color:"#64748b",fontWeight:600},children:[e.count,"x (",e.avgResults," results)"]})]},e.query))):(0,xe.jsx)(Cp,{children:"No search data yet. Search tracking is active and will collect data as customers use the search feature."})]}),(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0"},children:[(0,xe.jsx)("div",{style:{fontSize:14,fontWeight:600,color:"#ef4444",marginBottom:12},children:"Zero-Result Queries"}),(0,xe.jsx)("div",{style:{fontSize:12,color:"#64748b",marginBottom:12},children:"Customers searched for these but found nothing \u2014 consider adding these items to your menu."}),(null===(E=Ie.zeroResultQueries)||void 0===E?void 0:E.length)>0?Ie.zeroResultQueries.map((e=>(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #f8fafc",fontSize:13},children:[(0,xe.jsx)("span",{style:{color:"#334155"},children:e.query}),(0,xe.jsxs)("span",{style:{color:"#ef4444",fontWeight:600},children:[e.count,"x"]})]},e.query))):(0,xe.jsx)("div",{style:{fontSize:13,color:"#10b981",textAlign:"center",padding:20},children:"No zero-result queries \u2014 great coverage!"})]})]})]}):(0,xe.jsx)(Cp,{children:"Loading search analytics..."})]}),"segments"===U&&He&&(0,xe.jsxs)(kp,{children:[(0,xe.jsx)($p,{children:"Customer Segmentation"}),(0,xe.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:20},children:[(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0",textAlign:"center"},children:[(0,xe.jsx)("div",{style:{fontSize:24,fontWeight:700,color:"#3b82f6"},children:He.newVisitors}),(0,xe.jsxs)("div",{style:{fontSize:12,color:"#64748b",marginTop:4},children:["New Visitors (",He.newRate,"%)"]})]}),(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0",textAlign:"center"},children:[(0,xe.jsx)("div",{style:{fontSize:24,fontWeight:700,color:"#10b981"},children:He.returningVisitors}),(0,xe.jsxs)("div",{style:{fontSize:12,color:"#64748b",marginTop:4},children:["Returning (",He.returningRate,"%)"]})]}),(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0",textAlign:"center"},children:[(0,xe.jsx)("div",{style:{fontSize:24,fontWeight:700,color:"#0f172a"},children:He.totalVisitors}),(0,xe.jsx)("div",{style:{fontSize:12,color:"#64748b",marginTop:4},children:"Total Visitors"})]})]}),(0,xe.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0"},children:[(0,xe.jsx)("div",{style:{fontSize:14,fontWeight:600,color:"#0f172a",marginBottom:12},children:"Visit Frequency"}),null===(B=He.frequencyDistribution)||void 0===B?void 0:B.map((e=>(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid #f8fafc"},children:[(0,xe.jsx)("span",{style:{fontSize:13,color:"#334155"},children:e.label}),(0,xe.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8},children:[(0,xe.jsx)("div",{style:{width:80,height:6,background:"#f1f5f9",borderRadius:3,overflow:"hidden"},children:(0,xe.jsx)("div",{style:{width:(He.totalVisitors>0?e.count/He.totalVisitors*100:0)+"%",height:"100%",background:"#5eabb1",borderRadius:3}})}),(0,xe.jsx)("span",{style:{fontSize:12,fontWeight:600,color:"#64748b",minWidth:30,textAlign:"right"},children:e.count})]})]},e.label)))]}),(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0"},children:[(0,xe.jsx)("div",{style:{fontSize:14,fontWeight:600,color:"#0f172a",marginBottom:12},children:"Top Customers (by Spend)"}),(null===(D=He.highValueCustomers)||void 0===D?void 0:D.length)>0?He.highValueCustomers.slice(0,10).map(((e,i)=>(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #f8fafc",fontSize:13},children:[(0,xe.jsxs)("span",{style:{color:"#334155"},children:["#",i+1," ",(e.visitor_id||"").slice(0,12),"..."]}),(0,xe.jsxs)("span",{style:{color:"#10b981",fontWeight:600},children:[e.orders," orders \u2014 ",je,e.totalSpent.toFixed(2)]})]},e.visitor_id))):(0,xe.jsx)("div",{style:{fontSize:13,color:"#94a3b8",textAlign:"center",padding:20},children:"No order data for this period"})]})]})]}),"live"===U&&(0,xe.jsxs)(kp,{children:[(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[(0,xe.jsx)($p,{style:{margin:0},children:"Live Activity Feed"}),(0,xe.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"#64748b",cursor:"pointer"},children:[(0,xe.jsx)("input",{type:"checkbox",checked:Re,onChange:e=>Le(e.target.checked)}),"Auto-refresh (10s)"]})]}),(0,xe.jsx)(Tp,{children:(0,xe.jsxs)(Rp,{children:[(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)(Hp,{children:"Time"}),(0,xe.jsx)(Hp,{children:"Type"}),(0,xe.jsx)(Hp,{children:"Visitor"}),(0,xe.jsx)(Hp,{children:"Details"}),(0,xe.jsx)(Hp,{children:"Source"})]})}),(0,xe.jsxs)("tbody",{children:[De.map(((e,i)=>{var n;return(0,xe.jsxs)(qp,{children:[(0,xe.jsx)(Ip,{style:{fontSize:12,whiteSpace:"nowrap"},children:new Date(e.timestamp).toLocaleString("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",day:"2-digit",month:"short"})}),(0,xe.jsx)(Ip,{children:(0,xe.jsx)("span",{style:{padding:"2px 8px",borderRadius:12,fontSize:11,fontWeight:600,color:"white",background:"visit"===e.type?"#3b82f6":"order_placed"===e.event_type?"#10b981":"add_to_cart"===e.event_type?"#f59e0b":"#8b5cf6"},children:"visit"===e.type?"Visit":null===(n=e.event_type)||void 0===n?void 0:n.replace("_"," ")})}),(0,xe.jsxs)(Ip,{style:{fontSize:11,color:"#64748b"},children:[(e.visitor_id||"").slice(0,16),"..."]}),(0,xe.jsx)(Ip,{style:{fontSize:12},children:"visit"===e.type?`${e.device_type||"?"} - ${e.landing_page||"/"}`:`${e.product_name||""}${e.revenue?` - ${je}${e.revenue}`:""}${e.order_id?` (Order #${e.order_id})`:""}`}),(0,xe.jsx)(Ip,{style:{fontSize:12},children:e.source||"-"})]},`${e.type}-${e.id}`)})),0===De.length&&(0,xe.jsx)(qp,{children:(0,xe.jsx)(Ip,{colSpan:5,style:{textAlign:"center",color:"#94a3b8"},children:"No activity yet"})})]})]})})]})]})}var wu=n(32514),Au=n(60373);const ku="#ffffff",$u="rgba(148,163,184,0.18)",Su="#0f172a",Cu="#64748b",zu="#94a3b8",Mu="#5eabb1",Eu="0 4px 20px rgba(15,23,42,0.07)",Bu="0 12px 32px rgba(15,23,42,0.13)",Du=o.i7`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0);    }
`,Tu=o.i7`
  from { opacity: 0; }
  to   { opacity: 1; }
`,Ru=o.i7`
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0);     }
`,Lu=(o.i7`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`,o.i7`
  0%, 100% { box-shadow: 0 0 0 0 rgba(94,171,177,0); }
  50%       { box-shadow: 0 0 0 6px rgba(94,171,177,0.12); }
`,o.i7`
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-4px); }
`),Hu=o.Ay.div`
  width: 90%;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  animation: ${Du} 0.35s ease both;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    max-width: 100%;
    gap: 14px;
    margin-top: 14px;
    box-sizing: border-box;
  }
`,qu=o.Ay.div`
  border-radius: 20px;
  padding: 28px 28px 24px;

  @media (max-width: ${t.L8.sm}px) {
    padding: 20px 18px 18px;
    border-radius: 16px;
  }

  background:
    radial-gradient(ellipse at 80% 50%, rgba(94,171,177,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 15% 80%, rgba(139,92,246,0.14) 0%, transparent 50%),
    linear-gradient(135deg, #0c0f1d 0%, #1a2238 55%, #0c1630 100%);
  color: #f8fafc;
  box-shadow: 0 16px 40px rgba(10, 15, 40, 0.28);
  position: relative;
  overflow: hidden;

  /* subtle grid lines */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  /* floating accent orb */
  &::after {
    content: "";
    position: absolute;
    top: -30px;
    right: -30px;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(94,171,177,0.2) 0%, transparent 70%);
    animation: ${Lu} 6s ease-in-out infinite;
    pointer-events: none;
  }
`,Iu=o.Ay.h2`
  margin: 0;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.6px;
  position: relative;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 19px;
    letter-spacing: -0.3px;
  }
`,Fu=o.Ay.p`
  margin: 8px 0 0 0;
  opacity: 0.65;
  font-size: 13.5px;
  line-height: 1.6;
  max-width: 560px;
  position: relative;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 12px;
    margin-top: 6px;
  }
`,Nu=o.Ay.div`
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  position: relative;
`,Ku=o.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  letter-spacing: 0.2px;
  backdrop-filter: blur(4px);
  transition: all 0.25s ease;
  animation: ${Tu} 0.5s ease both;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(94, 171, 177, 0.4);
    transform: translateY(-1px);
  }
`,Pu=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (min-width: 1200px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`,Ou=o.Ay.div`
  background: ${ku};
  border: 1px solid ${$u};
  border-radius: 18px;
  padding: 18px 16px 16px;
  box-shadow: ${Eu};
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  animation: ${Du} 0.45s ease both;
  animation-delay: ${e=>e.$delay||"0s"};

  @media (max-width: ${t.L8.sm}px) {
    padding: 14px 12px 12px;
    border-radius: 14px;
  }

  /* top accent stripe */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3.5px;
    background: linear-gradient(90deg, ${e=>e.$accent||Mu}, ${e=>e.$accentEnd||"rgba(94,171,177,0.4)"});
    border-radius: 18px 18px 0 0;
  }

  /* shimmer on hover */
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
    transition: left 0.5s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${Bu};

    &::after {
      left: 100%;
    }
  }
`,Qu=o.Ay.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  background: ${e=>e.$bg||"rgba(94,171,177,0.12)"};
  color: ${e=>e.$color||Mu};
  margin-bottom: 12px;
  flex-shrink: 0;
  transition: transform 0.3s ease;

  ${Ou}:hover & {
    transform: scale(1.1);
  }
`,Ju=o.Ay.div`
  font-size: 11.5px;
  font-weight: 600;
  color: ${Cu};
  letter-spacing: 0.4px;
  text-transform: uppercase;
`,Wu=o.Ay.div`
  margin-top: 6px;
  font-size: 30px;
  line-height: 1;
  font-weight: 800;
  color: ${Su};
  letter-spacing: -1px;

  @media (max-width: ${t.L8.sm}px) {
    font-size: 24px;
  }
`,Gu=o.Ay.div`
  margin-top: 8px;
  font-size: 11px;
  color: ${zu};
  line-height: 1.35;
`,Vu=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: ${t.L8.sm}px) {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
`,Yu=o.Ay.button`
  border: none;
  background: linear-gradient(
    135deg,
    ${e=>e.$from||"#0c0f1d"} 0%,
    ${e=>e.$to||"#1e293b"} 100%
  );
  color: #f8fafc;
  border-radius: 14px;
  padding: 18px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: center;
  line-height: 1.35;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.15px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.16);
  position: relative;
  overflow: hidden;
  animation: ${Du} 0.5s ease both;

  /* shine sweep on hover */
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transition: left 0.5s ease;
    pointer-events: none;
  }

  @media (max-width: ${t.L8.sm}px) {
    padding: 14px 10px;
    font-size: 12px;
    border-radius: 12px;
    gap: 6px;
  }

  &:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 14px 36px rgba(15, 23, 42, 0.25);
    filter: brightness(1.08);

    &::after {
      left: 120%;
    }
  }
  &:active {
    transform: scale(0.97);
  }
`,Zu=o.Ay.span`
  font-size: 22px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`,Uu=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: ${t.L8.lg}px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: 1fr;
  }
`,Xu=(o.Ay.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 14px;

  @media (max-width: ${t.L8.md}px) {
    grid-template-columns: 1fr;
  }
`,o.Ay.div`
  background: ${ku};
  border: 1px solid ${$u};
  border-radius: 18px;
  padding: 22px;
  box-shadow: ${Eu};
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  overflow: hidden;
  animation: ${Du} 0.5s ease both;
  animation-delay: ${e=>e.$delay||"0s"};

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${Bu};
  }
`),eh=o.Ay.h3`
  margin: 0 0 4px 0;
  font-size: 15px;
  font-weight: 700;
  color: ${Su};
  letter-spacing: -0.2px;
`,ih=o.Ay.p`
  margin: 0 0 14px 0;
  font-size: 12px;
  color: ${zu};
  line-height: 1.45;
`,nh=o.Ay.div`
  width: 100%;
  height: ${e=>e.$tall?"min(300px, 52vw)":"min(250px, 48vw)"};
  min-height: 200px;

  @media (max-width: ${t.L8.sm}px) {
    height: 220px;
    min-height: 180px;
  }
`,ah=(o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,o.Ay.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 2fr 36px;
  gap: 10px;
  align-items: center;

  @media (min-width: 520px) {
    grid-template-columns: 110px 1fr 36px;
  }
`,o.Ay.div`
  font-size: 12px;
  font-weight: 500;
  color: ${Cu};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,o.Ay.div`
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
`,o.Ay.div`
  height: 100%;
  border-radius: 999px;
  width: ${e=>`${e.$width||0}%`};
  background: linear-gradient(90deg, ${Mu} 0%, #38bdf8 100%);
  transition: width 0.6s cubic-bezier(0.16,1,0.3,1);
`,o.Ay.div`
  font-size: 12px;
  font-weight: 700;
  color: ${Su};
  text-align: right;
`,o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
`,o.Ay.div`
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: ${e=>`conic-gradient(#10b981 0 ${e.$availableDeg}deg, #f43f5e ${e.$availableDeg}deg 360deg)`};
  position: relative;
  flex-shrink: 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  &::after {
    content: "";
    position: absolute;
    inset: 22px;
    border-radius: 50%;
    background: #ffffff;
  }
`,o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  min-width: 120px;
`,o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: ${Cu};
  font-weight: 500;

  span:last-child {
    font-weight: 700;
    color: ${Su};
  }
`,o.Ay.span`
  width: 22px;
  height: 3px;
  border-radius: 2px;
  margin-right: 8px;
  display: inline-block;
  flex-shrink: 0;
  /* three dashes via repeating gradient */
  background: repeating-linear-gradient(
    90deg,
    ${e=>e.$color||zu} 0px,
    ${e=>e.$color||zu} 6px,
    transparent 6px,
    transparent 8px
  );
`,o.Ay.span`
  display: inline-flex;
  align-items: center;
`,o.Ay.div`
  font-size: 11.5px;
  font-weight: 700;
  color: ${zu};
  letter-spacing: 0.8px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 10px;
  animation: ${Ru} 0.4s ease both;
  margin-top: 4px;

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, ${$u}, transparent);
    border-radius: 1px;
  }
`),rh=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px 16px;
  padding: 14px 16px;
  background: ${ku};
  border: 1px solid ${$u};
  border-radius: 16px;
  box-shadow: ${Eu};

  @media (max-width: ${t.L8.sm}px) {
    flex-direction: column;
    align-items: stretch;
  }
`,oh=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 140px;

  @media (max-width: ${t.L8.sm}px) {
    min-width: 0;
    width: 100%;
  }
`,th=o.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: flex-end;

  @media (max-width: ${t.L8.sm}px) {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
`,dh=o.Ay.span`
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${zu};
`,sh=o.Ay.select`
  height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid ${$u};
  background: #f8fafc;
  color: ${Su};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    border-color: rgba(94, 171, 177, 0.45);
  }

  &:focus {
    border-color: ${Mu};
    box-shadow: 0 0 0 3px rgba(94, 171, 177, 0.2);
  }
`,lh=o.Ay.input`
  height: 38px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid ${$u};
  background: #f8fafc;
  color: ${Su};
  font-size: 13px;
  outline: none;
  min-width: 132px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus {
    border-color: ${Mu};
    box-shadow: 0 0 0 3px rgba(94, 171, 177, 0.2);
  }
`,ch=o.Ay.p`
  margin: 0;
  width: 100%;
  flex-basis: 100%;
  font-size: 12px;
  color: ${Cu};
  line-height: 1.45;
`,gh={borderRadius:10,border:"1px solid #e2e8f0",fontSize:12,boxShadow:"0 4px 16px rgba(15,23,42,0.1)"},mh={headers:{"Cache-Control":"no-cache",Pragma:"no-cache"}};function ph(e){const i=null===e||void 0===e?void 0:e.data;return Array.isArray(i)?i:null!=i&&Array.isArray(i.data)?i.data:[]}const uh=[{key:"categories",label:"Categories count",hint:"Menu sections in your catalog",accent:"#5eabb1",iconBg:"rgba(94,171,177,0.12)",iconColor:"#5eabb1",Icon:Y.M1j},{key:"products",label:"Products count",hint:"All items in catalog",accent:"#3b82f6",iconBg:"rgba(59,130,246,0.12)",iconColor:"#3b82f6",Icon:Y.K8N},{key:"visits",label:"Total visits",hint:"Menu page visits (all time)",accent:"#8b5cf6",iconBg:"rgba(139,92,246,0.12)",iconColor:"#8b5cf6",Icon:Y.eO2},{key:"orders",label:"Orders started",hint:"All time. Checkouts sent to WhatsApp. We can't see whether the customer pressed Send.",accent:"#f59e0b",iconBg:"rgba(245,158,11,0.12)",iconColor:"#f59e0b",Icon:Y.c},{key:"interactions",label:"User interactions",hint:"Feedback entries + questions & suggestions",accent:"#06b6d4",iconBg:"rgba(6,182,212,0.12)",iconColor:"#06b6d4",Icon:Y.PrD},{key:"registered",label:"Registered customers",hint:"Customers signed up on your menu",accent:"#10b981",iconBg:"rgba(16,185,129,0.12)",iconColor:"#10b981",Icon:Y.v4f}],hh="2000-01-01",xh="2099-12-31";function fh(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function bh(){const e=new Date,i=e.getDay(),n=0===i?-6:1-i,a=new Date(e.getFullYear(),e.getMonth(),e.getDate()+n);a.setHours(0,0,0,0);const r=new Date(e.getFullYear(),e.getMonth(),e.getDate(),23,59,59);return{start:fh(a),end:fh(r)}}function yh(e){try{const[i,n,a]=e.split("-").map(Number);return new Date(i,n-1,a).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}catch{return e}}const _h=[{value:"this_week",label:"This week"},{value:"last_7",label:"Last 7 days"},{value:"last_30",label:"Last 30 days"},{value:"custom",label:"Custom range"}],vh=[{value:5,label:"Top 5"},{value:8,label:"Top 8"},{value:12,label:"Top 12"},{value:16,label:"Top 16"},{value:20,label:"Top 20"}];function jh(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:20;return e?e.length>i?`${e.slice(0,i-1)}\u2026`:e:"\u2014"}function wh(e,i){let{isLoading:n,isError:a}=i;return n?"\u2026":a?"\u2014":null===e||void 0===e||Number.isNaN(e)?(0,xe.jsx)(Ah,{end:0}):(0,xe.jsx)(Ah,{end:Number(e)||0})}function Ah(e){let{end:i,duration:n=1200}=e;const[r,o]=(0,a.useState)(0),t=(0,a.useRef)(0);return(0,a.useEffect)((()=>{if(i===t.current)return;const e=t.current;t.current=i;const a=performance.now(),r=t=>{const d=t-a,s=Math.min(d/n,1),l=1-Math.pow(1-s,3),c=Math.round(e+(i-e)*l);o(c),s<1&&requestAnimationFrame(r)};requestAnimationFrame(r)}),[i,n]),(0,xe.jsx)(xe.Fragment,{children:r.toLocaleString()})}const kh=[{label:"Categories",section:"Categories",Icon:d.RdN,from:"#0ea5e9",to:"#0284c7"},{label:"Products",section:"Products",Icon:Y.K8N,from:"#8b5cf6",to:"#6d28d9"},{label:"Settings",section:"Settings",Icon:d.yRe,from:"#5eabb1",to:"#0d7c82"},{label:"Reports",section:"Report",Icon:d.JP9,from:"#f59e0b",to:"#d97706"}];function $h(e){let{userInformation:i,setSection:n}=e;const o=null===i||void 0===i?void 0:i.restaurant_id,t=(0,a.useMemo)((()=>bh()),[]),[d,s]=(0,a.useState)("this_week"),[l,c]=(0,a.useState)(t.start),[g,m]=(0,a.useState)(t.end),[p,u]=(0,a.useState)(12),{response:h,isLoading:x}=ri({onSuccess:()=>{},restaurantId:o}),{response:f,isLoading:b}=St({onSuccess:()=>{},restaurantId:o}),y=ph(h),_=ph(f),v=()=>({headers:{Authorization:`Bearer ${(0,ue.getCookie)("accessToken")}`}}),j=(0,ai.I)({queryKey:["dashboard","visits",o],queryFn:async()=>{var e;const{data:i}=await r.A.get((0,Je.V9)(o,hh,xh),{headers:{...mh.headers,...v().headers}});return Number(null!==(e=null===i||void 0===i?void 0:i.totalVisits)&&void 0!==e?e:0)},enabled:Boolean(o),staleTime:6e4,retry:1}),w=(0,ai.I)({queryKey:["dashboard","orders-count",o],queryFn:async()=>{var e,i,n;const{data:a}=await r.A.get((0,Je.Z6)(o),v());return Number(null!==(e=null!==(i=null===a||void 0===a?void 0:a.count)&&void 0!==i?i:null===a||void 0===a||null===(n=a.orders)||void 0===n?void 0:n.length)&&void 0!==e?e:0)},enabled:Boolean(o),staleTime:6e4,retry:1}),A=(0,ai.I)({queryKey:["dashboard","feedbacks-count",o],queryFn:async()=>{const{data:e}=await r.A.get((0,Je.Ue)(o),v()),i=null===e||void 0===e?void 0:e.data;return Array.isArray(i)?i.length:0},enabled:Boolean(o),staleTime:6e4,retry:1}),k=(0,ai.I)({queryKey:["dashboard","threads-total",o],queryFn:async()=>{var e;const{data:i}=await r.A.get((0,Je.Nh)(1,1),v());return Number(null!==(e=null===i||void 0===i?void 0:i.total)&&void 0!==e?e:0)},enabled:Boolean(o),staleTime:6e4,retry:1}),$=(0,ai.I)({queryKey:["dashboard","registered-customers-count",o],queryFn:async()=>{const{data:e}=await r.A.get(Je.BO,v());return"number"===typeof(null===e||void 0===e?void 0:e.total)?e.total:Array.isArray(null===e||void 0===e?void 0:e.data)?e.data.length:0},enabled:Boolean(o),staleTime:6e4,retry:1}),S=(0,a.useMemo)((()=>function(e,i,n){const a=new Date,r=fh(a);if("this_week"===e)return bh();if("last_7"===e){const e=new Date(a);return e.setDate(a.getDate()-6),{start:fh(e),end:r}}if("last_30"===e){const e=new Date(a);return e.setDate(a.getDate()-29),{start:fh(e),end:r}}if("custom"===e){if(i&&n)return i<=n?{start:i,end:n}:{start:n,end:i};if(i)return{start:i,end:i};if(n)return{start:n,end:n}}return bh()}(d,l,g)),[d,l,g]),C=(null===i||void 0===i?void 0:i.Lang)||"EN",z=(0,ai.I)({queryKey:["dashboard","visit-daily",o,S.start,S.end],queryFn:async()=>{const{data:e}=await r.A.get((0,Je.BW)(o,S.start,S.end),{headers:{...mh.headers,...v().headers}});return Array.isArray(null===e||void 0===e?void 0:e.data)?e.data:[]},enabled:Boolean(o),staleTime:6e4,retry:1}),M=(0,ai.I)({queryKey:["dashboard","top-product-visits",o,S.start,S.end,p],queryFn:async()=>{const{data:e}=await r.A.get((0,Je.an)(o,S.start,S.end,p),v());return Array.isArray(null===e||void 0===e?void 0:e.data)?e.data:[]},enabled:Boolean(o),staleTime:6e4,retry:1}),E=(0,ai.I)({queryKey:["dashboard","top-category-visits",o,S.start,S.end,p],queryFn:async()=>{const{data:e}=await r.A.get((0,Je.fY)(o,S.start,S.end,p),{headers:{...mh.headers,...v().headers}});return Array.isArray(null===e||void 0===e?void 0:e.data)?e.data:[]},enabled:Boolean(o),staleTime:6e4,retry:1}),B="https://api.menugic.com",D=(0,ai.I)({queryKey:["dashboard","goals",o],queryFn:async()=>{const{data:e}=await r.A.get(`${B}/analytics/goals`,v());return(null===e||void 0===e?void 0:e.data)||{}},enabled:Boolean(o),staleTime:6e4,retry:1}),[T,R]=(0,a.useState)(!1),[L,H]=(0,a.useState)(""),[q,I]=(0,a.useState)(""),F=y.length>0?(_.length/y.length).toFixed(1):"0",N=e=>{switch(e){case"categories":return wh(y.length,{isLoading:x});case"products":return wh(_.length,{isLoading:b});case"visits":return wh(j.data,{isLoading:j.isLoading,isError:j.isError});case"orders":return wh(w.data,{isLoading:w.isLoading,isError:w.isError});case"interactions":var i,n;return wh((A.isError?0:Number(null!==(i=A.data)&&void 0!==i?i:0))+(k.isError?0:Number(null!==(n=k.data)&&void 0!==n?n:0)),{isLoading:A.isLoading||k.isLoading,isError:A.isError&&k.isError});case"registered":return wh($.data,{isLoading:$.isLoading,isError:$.isError});default:return"0"}},K=(0,a.useMemo)((()=>(M.data||[]).map((e=>{const i=function(e,i){return"AR"===i?e.ar_name||e.en_name||e.name||"\u2014":e.en_name||e.ar_name||e.name||"\u2014"}(e,C);return{name:jh(i,18),fullName:i,visits:Number(e.total)||0}}))),[M.data,C]),P=(0,a.useMemo)((()=>(E.data||[]).map((e=>{const i=function(e,i){return"AR"===i?e.ar_category||e.en_category||e.categoryName||"\u2014":e.en_category||e.ar_category||e.categoryName||"\u2014"}(e,C);return{name:jh(i,18),fullName:i,visits:Number(e.totalVisits)||0}}))),[E.data,C]),O=(0,a.useMemo)((()=>(z.data||[]).map((e=>({...e,visits:Number(e.visits)||0,label:yh(e.date)})))),[z.data]),Q=(0,a.useMemo)((()=>O.reduce(((e,i)=>e+i.visits),0)),[O]),J=O.length>14;return(0,xe.jsxs)(Hu,{children:[(0,xe.jsxs)(qu,{children:[(0,xe.jsxs)(Iu,{children:["Welcome back, ",(null===i||void 0===i?void 0:i.username)||"Restaurant Admin"," \ud83d\udc4b"]}),(0,xe.jsx)(Fu,{children:"Real-time overview of your menu catalog and how guests browse your menu over time."}),(0,xe.jsxs)(Nu,{children:[(0,xe.jsxs)(Ku,{children:["\ud83c\udfea ID: ",o||"\u2014"]}),(0,xe.jsxs)(Ku,{children:["\ud83c\udfa8 Theme ",(null===i||void 0===i?void 0:i.template_id)||"\u2014"]}),(0,xe.jsxs)(Ku,{children:["\ud83c\udf10 ",(null===i||void 0===i?void 0:i.Lang)||"\u2014"]}),(0,xe.jsxs)(Ku,{children:["\ud83d\udcca Avg ",F," products / category"]})]})]}),(0,xe.jsx)(Pu,{children:uh.map(((e,i)=>{let{key:n,label:a,hint:r,accent:o,iconBg:t,iconColor:d,Icon:s}=e;return(0,xe.jsxs)(Ou,{$accent:o,$delay:.07*i+"s",children:[(0,xe.jsx)(Qu,{$bg:t,$color:d,children:(0,xe.jsx)(s,{})}),(0,xe.jsx)(Ju,{children:a}),(0,xe.jsx)(Wu,{children:N(n)}),(0,xe.jsx)(Gu,{children:r})]},n)}))}),D.data&&(D.data.revenueGoal>0||D.data.ordersGoal>0||T)&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)(ah,{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:["Monthly Goals \u2014 ",D.data.monthLabel,(0,xe.jsx)("button",{onClick:()=>{R(!T),H(D.data.revenueGoal||""),I(D.data.ordersGoal||"")},style:{fontSize:12,color:"#5eabb1",background:"none",border:"none",cursor:"pointer",fontWeight:600},children:T?"Cancel":"Edit Goals"})]}),T?(0,xe.jsxs)("div",{style:{display:"flex",gap:12,marginBottom:16,alignItems:"flex-end"},children:[(0,xe.jsxs)("div",{children:[(0,xe.jsx)("label",{style:{fontSize:12,color:"#64748b",display:"block",marginBottom:4},children:"Value of orders started goal"}),(0,xe.jsx)("input",{type:"number",value:L,onChange:e=>H(e.target.value),style:{padding:"6px 10px",borderRadius:8,border:"1px solid #e2e8f0",fontSize:14,width:120}})]}),(0,xe.jsxs)("div",{children:[(0,xe.jsx)("label",{style:{fontSize:12,color:"#64748b",display:"block",marginBottom:4},children:"Orders started goal"}),(0,xe.jsx)("input",{type:"number",value:q,onChange:e=>I(e.target.value),style:{padding:"6px 10px",borderRadius:8,border:"1px solid #e2e8f0",fontSize:14,width:120}})]}),(0,xe.jsx)("button",{onClick:async()=>{try{await r.A.put(`${B}/analytics/goals`,{revenueGoal:parseFloat(L)||null,ordersGoal:parseInt(q)||null},v()),D.refetch(),R(!1)}catch(e){console.error("Error saving goals:",e)}},style:{padding:"6px 16px",borderRadius:8,background:"#5eabb1",color:"white",border:"none",cursor:"pointer",fontWeight:600,fontSize:13},children:"Save"})]}):(0,xe.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16},children:[D.data.revenueGoal>0&&(()=>{const e=Math.min(100,D.data.currentRevenue/D.data.revenueGoal*100);return(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0"},children:[(0,xe.jsx)("div",{style:{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:8},children:"Value of orders started"}),(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,color:"#64748b",marginBottom:4},children:[(0,xe.jsxs)("span",{children:[D.data.currentRevenue.toFixed(0)," / ",D.data.revenueGoal]}),(0,xe.jsxs)("span",{style:{fontWeight:700,color:e>=100?"#10b981":"#5eabb1"},children:[e.toFixed(0),"%"]})]}),(0,xe.jsx)("div",{style:{height:8,background:"#f1f5f9",borderRadius:4,overflow:"hidden"},children:(0,xe.jsx)("div",{style:{width:`${e}%`,height:"100%",background:e>=100?"#10b981":"#5eabb1",borderRadius:4,transition:"width 0.5s"}})})]})})(),D.data.ordersGoal>0&&(()=>{const e=Math.min(100,D.data.currentOrders/D.data.ordersGoal*100);return(0,xe.jsxs)("div",{style:{background:"white",borderRadius:12,padding:16,border:"1px solid #e2e8f0"},children:[(0,xe.jsx)("div",{style:{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:8},children:"Orders started"}),(0,xe.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,color:"#64748b",marginBottom:4},children:[(0,xe.jsxs)("span",{children:[D.data.currentOrders," / ",D.data.ordersGoal]}),(0,xe.jsxs)("span",{style:{fontWeight:700,color:e>=100?"#10b981":"#8b5cf6"},children:[e.toFixed(0),"%"]})]}),(0,xe.jsx)("div",{style:{height:8,background:"#f1f5f9",borderRadius:4,overflow:"hidden"},children:(0,xe.jsx)("div",{style:{width:`${e}%`,height:"100%",background:e>=100?"#10b981":"#8b5cf6",borderRadius:4,transition:"width 0.5s"}})})]})})(),(0,xe.jsx)("div",{style:{gridColumn:"1 / -1",fontSize:12,color:"#64748b"},children:"Orders started = checkouts sent to WhatsApp. We can't see whether the customer pressed Send."})]})]}),D.data&&!D.data.revenueGoal&&!D.data.ordersGoal&&!T&&(0,xe.jsx)("div",{style:{textAlign:"center",marginBottom:16},children:(0,xe.jsx)("button",{onClick:()=>{R(!0),H(""),I("")},style:{fontSize:13,color:"#5eabb1",background:"none",border:"1px dashed #5eabb1",borderRadius:8,padding:"8px 20px",cursor:"pointer"},children:"+ Set Monthly Goals"})}),(0,xe.jsx)(ah,{children:"Quick actions"}),(0,xe.jsx)(Vu,{children:kh.map((e=>{let{label:i,section:a,Icon:r,from:o,to:t}=e;return(0,xe.jsxs)(Yu,{type:"button",$from:o,$to:t,onClick:()=>n(a),children:[(0,xe.jsx)(Zu,{children:(0,xe.jsx)(r,{})}),i]},a)}))}),(0,xe.jsx)(ah,{children:"Visit analytics"}),(0,xe.jsxs)(rh,{children:[(0,xe.jsxs)(oh,{children:[(0,xe.jsx)(dh,{children:"Period"}),(0,xe.jsx)(sh,{value:d,onChange:e=>s(e.target.value),"aria-label":"Visit analytics period",children:_h.map((e=>(0,xe.jsx)("option",{value:e.value,children:e.label},e.value)))})]}),"custom"===d&&(0,xe.jsxs)(th,{children:[(0,xe.jsxs)(oh,{children:[(0,xe.jsx)(dh,{children:"From"}),(0,xe.jsx)(lh,{type:"date",value:l,onChange:e=>c(e.target.value),"aria-label":"Custom range start"})]}),(0,xe.jsxs)(oh,{children:[(0,xe.jsx)(dh,{children:"To"}),(0,xe.jsx)(lh,{type:"date",value:g,onChange:e=>m(e.target.value),"aria-label":"Custom range end"})]})]}),(0,xe.jsxs)(oh,{children:[(0,xe.jsx)(dh,{children:"Top products / categories"}),(0,xe.jsx)(sh,{value:p,onChange:e=>u(Number(e.target.value)),"aria-label":"Number of items in top lists",children:vh.map((e=>(0,xe.jsx)("option",{value:e.value,children:e.label},e.value)))})]}),(0,xe.jsxs)(ch,{children:["Showing ",(0,xe.jsx)("strong",{children:S.start})," \u2192 ",(0,xe.jsx)("strong",{children:S.end}),Q>0&&(0,xe.jsxs)(xe.Fragment,{children:[" ","\xb7 ",(0,xe.jsx)("strong",{children:Q})," menu visits in range"]})]})]}),(0,xe.jsxs)(Uu,{children:[(0,xe.jsxs)(Xu,{$delay:"0.1s",children:[(0,xe.jsx)(eh,{children:"Menu visits over time"}),(0,xe.jsx)(ih,{children:"Daily menu loads (restaurant page visits) for the selected period."}),(0,xe.jsx)(nh,{$tall:!0,children:z.isLoading?(0,xe.jsx)(ih,{children:"Loading\u2026"}):z.isError?(0,xe.jsx)(ih,{children:"Could not load visit data."}):0===O.length?(0,xe.jsx)(ih,{children:"No days in range."}):(0,xe.jsx)(nd.u,{width:"100%",height:"100%",children:(0,xe.jsxs)(wu.Q,{data:O,margin:{top:8,right:8,left:-10,bottom:J?8:4},children:[(0,xe.jsx)("defs",{children:(0,xe.jsxs)("linearGradient",{id:"visitAreaGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,xe.jsx)("stop",{offset:"0%",stopColor:"#8b5cf6",stopOpacity:.35}),(0,xe.jsx)("stop",{offset:"100%",stopColor:"#8b5cf6",stopOpacity:0})]})}),(0,xe.jsx)(rd.d,{strokeDasharray:"3 3",stroke:"#f1f5f9"}),(0,xe.jsx)(od.W,{dataKey:"label",tick:{fontSize:J?9:11,fill:"#64748b"},axisLine:!1,tickLine:!1,interval:"preserveStartEnd",angle:J?-40:0,textAnchor:J?"end":"middle",height:J?52:28}),(0,xe.jsx)(td.h,{allowDecimals:!1,tick:{fontSize:11,fill:"#64748b"},axisLine:!1,tickLine:!1}),(0,xe.jsx)(dd.m,{contentStyle:gh,formatter:e=>[e,"Visits"],labelFormatter:(e,i)=>{var n,a;const r=null===i||void 0===i||null===(n=i[0])||void 0===n||null===(a=n.payload)||void 0===a?void 0:a.date;return r?`${yh(r)} (${r})`:e},cursor:{stroke:"#8b5cf6",strokeWidth:1,strokeDasharray:"4 2"}}),(0,xe.jsx)(Au.Gk,{type:"monotone",dataKey:"visits",stroke:"#7c3aed",strokeWidth:2,fill:"url(#visitAreaGrad)",dot:{r:2,fill:"#7c3aed",strokeWidth:0},activeDot:{r:4}})]})})})]}),(0,xe.jsxs)(Xu,{$delay:"0.2s",children:[(0,xe.jsx)(eh,{children:"Top products by visits"}),(0,xe.jsx)(ih,{children:"Most opened product detail views in the selected period."}),(0,xe.jsx)(nh,{$tall:!0,children:M.isLoading?(0,xe.jsx)(ih,{children:"Loading\u2026"}):0===K.length?(0,xe.jsx)(ih,{children:"No product visits in this period yet."}):(0,xe.jsx)(nd.u,{width:"100%",height:"100%",children:(0,xe.jsxs)(ad.E,{data:K,margin:{top:4,right:6,left:-10,bottom:0},children:[(0,xe.jsx)("defs",{children:(0,xe.jsxs)("linearGradient",{id:"barGradProducts",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,xe.jsx)("stop",{offset:"0%",stopColor:"#6366f1"}),(0,xe.jsx)("stop",{offset:"100%",stopColor:"#38bdf8"})]})}),(0,xe.jsx)(rd.d,{strokeDasharray:"3 3",stroke:"#f1f5f9",vertical:!1}),(0,xe.jsx)(od.W,{dataKey:"name",tick:{fontSize:11,fill:"#64748b"},axisLine:!1,tickLine:!1}),(0,xe.jsx)(td.h,{allowDecimals:!1,tick:{fontSize:11,fill:"#64748b"},axisLine:!1,tickLine:!1}),(0,xe.jsx)(dd.m,{contentStyle:gh,formatter:e=>[e,"Visits"],labelFormatter:(e,i)=>{var n,a;return(null===i||void 0===i||null===(n=i[0])||void 0===n||null===(a=n.payload)||void 0===a?void 0:a.fullName)||e},cursor:{fill:"rgba(99,102,241,0.07)"}}),(0,xe.jsx)(sd.yP,{dataKey:"visits",fill:"url(#barGradProducts)",radius:[8,8,0,0]})]})})})]}),(0,xe.jsxs)(Xu,{$delay:"0.3s",children:[(0,xe.jsx)(eh,{children:"Top categories by visits"}),(0,xe.jsx)(ih,{children:"Most viewed category sections in the selected period."}),(0,xe.jsx)(nh,{$tall:!0,children:E.isLoading?(0,xe.jsx)(ih,{children:"Loading\u2026"}):0===P.length?(0,xe.jsx)(ih,{children:"No category visits in this period yet."}):(0,xe.jsx)(nd.u,{width:"100%",height:"100%",children:(0,xe.jsxs)(ad.E,{data:P,margin:{top:4,right:6,left:-10,bottom:0},children:[(0,xe.jsx)("defs",{children:(0,xe.jsxs)("linearGradient",{id:"barGradCategories",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,xe.jsx)("stop",{offset:"0%",stopColor:"#5eabb1"}),(0,xe.jsx)("stop",{offset:"100%",stopColor:"#22d3ee"})]})}),(0,xe.jsx)(rd.d,{strokeDasharray:"3 3",stroke:"#f1f5f9",vertical:!1}),(0,xe.jsx)(od.W,{dataKey:"name",tick:{fontSize:11,fill:"#64748b"},axisLine:!1,tickLine:!1}),(0,xe.jsx)(td.h,{allowDecimals:!1,tick:{fontSize:11,fill:"#64748b"},axisLine:!1,tickLine:!1}),(0,xe.jsx)(dd.m,{contentStyle:gh,formatter:e=>[e,"Visits"],labelFormatter:(e,i)=>{var n,a;return(null===i||void 0===i||null===(n=i[0])||void 0===n||null===(a=n.payload)||void 0===a?void 0:a.fullName)||e},cursor:{fill:"rgba(94,171,177,0.07)"}}),(0,xe.jsx)(sd.yP,{dataKey:"visits",fill:"url(#barGradCategories)",radius:[8,8,0,0]})]})})})]})]})]})}var Sh=n(66292);const Ch=e=>{let{label:i,path:n,name:a}=e;return(0,xe.jsx)("div",{style:{padding:"12px 16px 0","--line":"#e6e8ec","--ink":"#16181d","--muted":"#5d6470","--bad":"#b42318","--brand":"#1f2937"},children:(0,xe.jsxs)(Zr.fI,{$between:!0,$wrap:!0,children:[(0,xe.jsx)(Zr.QX,{$small:!0,children:i}),(0,xe.jsx)(Zr.kv,{path:n,name:a})]})})},zh=(0,a.lazy)((()=>n.e(2809).then(n.bind(n,12809)))),Mh=(0,a.lazy)((()=>Promise.all([n.e(3447),n.e(7266)]).then(n.bind(n,47266)))),Eh=(0,a.lazy)((()=>n.e(7864).then(n.bind(n,77864)))),Bh=(0,a.lazy)((()=>n.e(6670).then(n.bind(n,16670))));function Dh(e){let{embedded:i=!1}=e;const[n,o]=(0,a.useState)("Dashboard"),[t,d]=(0,a.useState)([]),[s,l]=(0,a.useState)(!1),[c,T]=(0,a.useState)({}),R=(0,zt.Zp)();(0,a.useEffect)((()=>{const e=(0,ue.getCookie)("userInfo")||"{}";T(JSON.parse(e))}),[]);const[L,H]=(0,a.useState)(null);(0,a.useEffect)((()=>{const e=null===c||void 0===c?void 0:c.restaurant_name;if(!e)return;const i=(0,ue.getCookie)("accessToken");i&&r.A.get(`https://api.menugic.com/restaurants/${e}`,{headers:{Authorization:`Bearer ${i}`}}).then((i=>{let{data:n}=i;try{const i=(null===n||void 0===n?void 0:n.data)||n;console.log("[VIP DEBUG] restaurant_name:",e,"is_vip:",null===i||void 0===i?void 0:i.is_vip,"full response keys:",Object.keys(i||{}));const a="string"===typeof(null===i||void 0===i?void 0:i.features)?JSON.parse(i.features):null===i||void 0===i?void 0:i.features;H(a||{}),I(!(null===i||void 0===i||!i.is_vip)),N((null===i||void 0===i?void 0:i.business_type)||"restaurant"),P((null===i||void 0===i?void 0:i.restaurant_id)||(null===i||void 0===i?void 0:i.id)||null)}catch(a){console.log("[VIP DEBUG] catch error:",a),H({})}})).catch((e=>{console.log("[VIP DEBUG] API error:",e),H({})}))}),[null===c||void 0===c?void 0:c.restaurant_name]);const[q,I]=(0,a.useState)(!1),[F,N]=(0,a.useState)("restaurant"),[K,P]=(0,a.useState)(null),O=q,Q="Feedbacks"===n||"QuestionsSuggestions"===n||"Orders"===n||"Customers"===n||"RegisteredCustomers"===n||("Analytics"===n||"Reports"===n),J=()=>{l(!s)},W=e=>{!["Feedbacks","QuestionsSuggestions","Orders","Customers","RegisteredCustomers","Analytics","Reports"].includes(e)||O?(o(e),l(!1)):l(!1)};(0,a.useEffect)((()=>{if(s){const e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}}}),[s]);const G={Dashboard:"Dashboard",Categories:"Categories",Products:"Products",Settings:"Settings",Report:"Report",Feedbacks:"Feedbacks",QuestionsSuggestions:"Questions & Suggestions",Orders:"Orders started",Customers:"Customers",RegisteredCustomers:"Registered customers",Analytics:"Analytics",Reports:"Reports",Clinic:"Clinic Management"},V="clinic"===F,Y=(0,Sh.S)(L||{});return Y.forEach((e=>{G[e.key]=e.label})),(0,xe.jsxs)(g,{children:[(0,xe.jsx)(z,{$open:s,onClick:()=>l(!1),"aria-hidden":"true"}),(0,xe.jsxs)(M,{$showMobileSidebar:s,role:"dialog","aria-modal":"true","aria-label":"Navigation menu",children:[(0,xe.jsxs)(p,{children:[(0,xe.jsx)(u,{children:"Menugic"}),(0,xe.jsx)(A,{onClick:J,"aria-label":"Close menu"})]}),(0,xe.jsxs)(h,{children:[(0,xe.jsxs)(x,{$active:"Dashboard"===n,onClick:()=>W("Dashboard"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Dashboard"})]}),(0,xe.jsxs)(x,{$active:"Categories"===n,onClick:()=>W("Categories"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Categories"})]}),(0,xe.jsxs)(x,{$active:"Products"===n,onClick:()=>W("Products"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Products"})]}),(0,xe.jsxs)(x,{$active:"Settings"===n,onClick:()=>W("Settings"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Settings"})]}),!O&&(0,xe.jsxs)(x,{$active:"Report"===n,onClick:()=>W("Report"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Report"})]}),(0,xe.jsxs)(x,{$active:"Feedbacks"===n,$disabled:!O,onClick:()=>W("Feedbacks"),children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Feedbacks",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"QuestionsSuggestions"===n,$disabled:!O,onClick:()=>W("QuestionsSuggestions"),children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Questions & Suggestions",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"Orders"===n,$disabled:!O,onClick:()=>W("Orders"),children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Orders started",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"Customers"===n,$disabled:!O,onClick:()=>W("Customers"),children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Customers",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"Reports"===n,$disabled:!O,onClick:()=>W("Reports"),children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Reports",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),V&&(0,xe.jsxs)(x,{$active:"Clinic"===n,onClick:()=>W("Clinic"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Clinic Management"})]}),Y.map((e=>(0,xe.jsxs)(x,{$active:n===e.key,onClick:()=>W(e.key),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:e.label})]},e.key)))]}),(0,xe.jsxs)(b,{children:[(0,xe.jsx)(w,{}),(0,xe.jsx)($,{children:(null===c||void 0===c?void 0:c.username)||"user"}),!i&&(0,xe.jsx)(C,{onClick:()=>{localStorage.removeItem("isLoggedIn"),(0,ue.Yj)("accessToken"),(0,ue.Yj)("userInfo"),R(Mt.Qy)},children:"Logout"})]})]}),(0,xe.jsxs)(m,{children:[(0,xe.jsx)(p,{children:(0,xe.jsx)(u,{children:"Menugic"})}),(0,xe.jsxs)(h,{children:[(0,xe.jsxs)(x,{$active:"Dashboard"===n,onClick:()=>o("Dashboard"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Dashboard"})]}),(0,xe.jsxs)(x,{$active:"Categories"===n,onClick:()=>o("Categories"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Categories"})]}),(0,xe.jsxs)(x,{$active:"Products"===n,onClick:()=>o("Products"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Products"})]}),(0,xe.jsxs)(x,{$active:"Settings"===n,onClick:()=>o("Settings"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Settings"})]}),!O&&(0,xe.jsxs)(x,{$active:"Report"===n,onClick:()=>o("Report"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Report"})]}),(0,xe.jsxs)(x,{$active:"Feedbacks"===n,$disabled:!O,onClick:()=>O?o("Feedbacks"):null,children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Feedbacks",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"QuestionsSuggestions"===n,$disabled:!O,onClick:()=>O?o("QuestionsSuggestions"):null,children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Questions & Suggestions",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"Orders"===n,$disabled:!O,onClick:()=>O?o("Orders"):null,children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Orders started",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"Customers"===n,$disabled:!O,onClick:()=>O?o("Customers"):null,children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Customers",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),(0,xe.jsxs)(x,{$active:"Reports"===n,$disabled:!O,onClick:()=>O?o("Reports"):null,children:[(0,xe.jsx)(j,{}),(0,xe.jsxs)(f,{children:["Reports",!O&&(0,xe.jsx)("span",{style:{fontSize:"12px",color:"#999",marginLeft:"8px"},children:"(VIP package)"})]})]}),V&&(0,xe.jsxs)(x,{$active:"Clinic"===n,onClick:()=>o("Clinic"),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:"Clinic Management"})]}),Y.map((e=>(0,xe.jsxs)(x,{$active:n===e.key,onClick:()=>o(e.key),children:[(0,xe.jsx)(j,{}),(0,xe.jsx)(f,{children:e.label})]},e.key)))]}),(0,xe.jsxs)(b,{children:[(0,xe.jsx)(w,{}),(0,xe.jsx)($,{children:(null===c||void 0===c?void 0:c.username)||"user"})]})]}),(0,xe.jsxs)(y,{children:[(0,xe.jsxs)(_,{children:[(0,xe.jsxs)(v,{children:["Admin / ",G[n]||n]}),!i&&(0,xe.jsx)(S,{onClick:()=>{localStorage.removeItem("isLoggedIn"),(0,ue.Yj)("accessToken"),(0,ue.Yj)("userInfo"),R(Mt.Qy)},children:"Logout"}),(0,xe.jsx)(k,{onClick:J,"aria-label":"Open menu","aria-expanded":s,children:(0,xe.jsx)("span",{})})]}),"Dashboard"==n&&null!==L&&(O?(0,xe.jsx)(a.Suspense,{fallback:null,children:(0,xe.jsx)(Bh,{setSection:o})}):(0,xe.jsx)($h,{userInformation:c,setSection:o})),"Products"==n&&(0,xe.jsx)(jn,{setProducts:d,products:t}),"Settings"==n&&(0,xe.jsx)(Qo,{userInformation:c,setSection:o}),"Categories"==n&&(0,xe.jsx)(Ct,{setProducts:d}),"Report"==n&&(0,xe.jsx)(id,{userInformation:c}),Q&&!O&&(0,xe.jsxs)(E,{children:[(0,xe.jsx)(B,{children:"Feature unavailable"}),(0,xe.jsxs)(D,{children:["This section is available only for Theme 3 or 4 restaurants (VIP package). Please upgrade your package to enable ","Feedbacks"===n&&"Feedbacks","QuestionsSuggestions"===n&&"Questions & Suggestions","Orders"===n&&"Orders started","Customers"===n&&"Customers","RegisteredCustomers"===n&&"Registered customers","Analytics"===n&&"Analytics","Reports"===n&&"Reports","."]})]}),"Feedbacks"==n&&O&&(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)(Ch,{label:"Export all feedback",path:`/feedback/${K}/export`,name:"feedback"}),(0,xe.jsx)(zl,{})]}),"QuestionsSuggestions"==n&&O&&(0,xe.jsx)(Ch,{label:"Export all messages",path:"/threads/admin/export",name:"messages"}),"QuestionsSuggestions"==n&&O&&(0,xe.jsx)(Fg,{}),"Orders"==n&&O&&(0,xe.jsx)(Xg,{}),"Customers"==n&&O&&(0,xe.jsx)(dp,{onCampaign:L&&!0===L.campaigns?e=>{try{sessionStorage.setItem("menugic_campaign_segment",e)}catch(i){}o("Campaigns")}:void 0}),"RegisteredCustomers"==n&&O&&(0,xe.jsx)(np,{}),"Analytics"==n&&O&&(0,xe.jsx)(ju,{}),"Reports"===n&&O&&(0,xe.jsx)(a.Suspense,{fallback:null,children:(0,xe.jsx)(Eh,{})}),Y.some((e=>e.key===n))&&(0,xe.jsx)(a.Suspense,{fallback:(0,xe.jsx)("div",{style:{padding:24,color:"#999"},children:"Loading\u2026"}),children:(0,xe.jsx)(Mh,{section:n,features:L||{}})}),"Clinic"===n&&V&&K&&(0,xe.jsx)(a.Suspense,{fallback:(0,xe.jsx)("div",{style:{padding:24,color:"#999"},children:"Loading clinic management..."}),children:(0,xe.jsx)(zh,{restaurantId:K})})]})]})}},86127:(e,i,n)=>{n.d(i,{eu:()=>B,$n:()=>d.$n,UM:()=>re,Zp:()=>G,dI:()=>Re,yU:()=>N,T9:()=>y,bQ:()=>Se,ad:()=>be,bW:()=>$,RJ:()=>F,kv:()=>Ce,H1:()=>d.H1,H2:()=>d.H2,lq:()=>K,p:()=>Q,Dr:()=>P,Eg:()=>O,pd:()=>d.pd,bq:()=>W,hm:()=>Ae,F_:()=>De,JU:()=>d.JU,SZ:()=>A,kI:()=>T,QX:()=>d.QX,$T:()=>d.$T,fG:()=>he,ab:()=>d.ab,IW:()=>z,Gp:()=>S,fI:()=>d.fI,XQ:()=>pe,OY:()=>d.OY,wn:()=>Be,l6:()=>d.l6,wv:()=>Ee,y$:()=>d.y$,B1:()=>Te,Cm:()=>w,qs:()=>ue,Ez:()=>Y,tU:()=>V,fs:()=>d.fs,zi:()=>E,kN:()=>ie,Cw:()=>X,Wn:()=>ee,V$:()=>se,KQ:()=>de,TG:()=>oe,Hc:()=>te,Oe:()=>me,be:()=>xe,Uk:()=>le,lW:()=>ne});var a=n(88094),r=n(32462),o=n(16750),t=n(81432),d=n(99568),s=n(36168),l=n(32514),c=n(60373),g=n(14872),m=n(78384),p=n(37328),u=n(5854),h=n(15678);const x=["#5b5bf0","#14b8a6","#f59e0b","#ec4899","#0ea5e9","#8b5cf6","#84cc16","#f97316"],f=()=>"undefined"!==typeof window&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,b=function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:700;const[n,r]=(0,a.useState)(f()?e:0),o=(0,a.useRef)(0);return(0,a.useEffect)((()=>{if(f()||"number"!==typeof e||!isFinite(e))return void r(e);const n=o.current,a=performance.now();let t;const d=s=>{const l=Math.min(1,(s-a)/i);r(n+(e-n)*(1-Math.pow(1-l,3))),l<1?t=requestAnimationFrame(d):o.current=e};return t=requestAnimationFrame(d),()=>cancelAnimationFrame(t)}),[e,i]),n};function y(e){let{value:i,format:n=(e=>Math.round(e).toLocaleString())}=e;const a=b(Number(i)||0);return(0,h.jsx)(h.Fragment,{children:n(a)})}const _=o.i7`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
`,v=o.i7`from { transform: scaleX(0); } to { transform: scaleX(1); }`,j=o.i7`
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, .55); }
  70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
`,w=o.Ay.div`
  display: contents;
  & > * { animation: ${_} .45s cubic-bezier(.2, .7, .2, 1) both; }
  ${[...Array(12)].map(((e,i)=>o.AH`& > *:nth-child(${i+1}) { animation-delay: ${45*i}ms; }`))}
  @media (prefers-reduced-motion: reduce) { & > * { animation: none; } }
`,A=o.Ay.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  display: inline-block;
  animation: ${j} 1.8s ease-out infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`,k=o.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  background: ${e=>"up"===e.$tone?"rgba(22,163,74,.12)":"down"===e.$tone?"rgba(220,38,38,.1)":"rgba(100,116,139,.12)"};
  color: ${e=>"up"===e.$tone?"#15803d":"down"===e.$tone?"#b91c1c":"#475569"};
  ${e=>e.$onDark&&o.AH`
    background: ${"up"===e.$tone?"rgba(74,222,128,.18)":"down"===e.$tone?"rgba(248,113,113,.2)":"rgba(255,255,255,.14)"};
    color: ${"up"===e.$tone?"#86efac":"down"===e.$tone?"#fca5a5":"#e2e8f0"};
  `}
`;function $(e){let{delta:i,invert:n,onDark:a,suffix:r}=e;if(null==i)return r?(0,h.jsx)(k,{$onDark:a,children:r}):null;if(0===i)return(0,h.jsx)(k,{$onDark:a,children:"\u2014 0%"});const o=n?i<0:i>0,t=100*Math.abs(i);return(0,h.jsxs)(k,{$tone:o?"up":"down",$onDark:a,children:[i>0?"\u25b2":"\u25bc"," ",t>=10?Math.round(t):t.toFixed(1),"%",r?` ${r}`:""]})}function S(e){let{rank:i,prev:n}=e;return n?n===i?(0,h.jsx)(k,{children:"\u2014"}):(0,h.jsxs)(k,{$tone:n>i?"up":"down",children:[n>i?"\u25b2":"\u25bc"," ",Math.abs(n-i)]}):(0,h.jsx)(k,{$tone:"up",children:"New"})}const C=o.Ay.span`
  width: ${e=>e.$size||26}px;
  height: ${e=>e.$size||26}px;
  border-radius: 50%;
  display: inline-grid;
  place-items: center;
  font-size: ${e=>Math.round(.46*(e.$size||26))}px;
  font-weight: 800;
  flex: none;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.$rank<=3?"#fff":"#475569"};
  background: ${e=>1===e.$rank?"linear-gradient(135deg,#fbbf24,#d97706)":2===e.$rank?"linear-gradient(135deg,#cbd5e1,#64748b)":3===e.$rank?"linear-gradient(135deg,#fdba74,#c2410c)":"#f1f5f9"};
  box-shadow: ${e=>e.$rank<=3?"0 2px 6px -2px rgba(0,0,0,.35)":"none"};
`,z=e=>{let{rank:i,size:n}=e;return(0,h.jsx)(C,{$rank:i,$size:n,children:i})},M=o.Ay.span`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  border-radius: ${e=>e.$round?"50%":`${Math.max(8,e.$size/5)}px`};
  flex: none;
  overflow: hidden;
  display: inline-grid;
  place-items: center;
  background: linear-gradient(135deg, #eef0ff, #e0f7f4);
  color: #5b5bf0;
  font-weight: 800;
  font-size: ${e=>Math.round(.38*e.$size)}px;
  img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;function E(e){let{src:i,name:n="",size:r=40,round:o}=e;const[t,d]=(0,a.useState)(!1);return(0,h.jsx)(M,{$size:r,$round:o,"aria-hidden":"true",children:i&&!t?(0,h.jsx)("img",{src:i,alt:"",loading:"lazy",onError:()=>d(!0)}):(n.trim()[0]||"\u2022").toUpperCase()})}function B(e){let{name:i,size:n=34}=e;const a=(i||"?").trim(),r=a.split(/\s+/).slice(0,2).map((e=>e[0])).join("").toUpperCase()||"?";let o=0;for(const d of a)o=31*o+d.charCodeAt(0)>>>0;const t=x[o%x.length];return(0,h.jsx)(M,{$size:n,$round:!0,style:{background:`color-mix(in srgb, ${t} 16%, #fff)`,color:t,fontSize:Math.round(.36*n)},"aria-hidden":"true",children:r})}const D=o.Ay.span`
  display: block;
  height: ${e=>e.$h||6}px;
  border-radius: 999px;
  background: #eef0f4;
  overflow: hidden;
  i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: ${e=>e.$color||"linear-gradient(90deg, #5b5bf0, #14b8a6)"};
    transform-origin: left center;
    animation: ${v} .7s cubic-bezier(.2, .7, .2, 1) both;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  }
  [dir="rtl"] & i { transform-origin: right center; }
`,T=e=>{let{value:i,max:n=1,color:a,h:r}=e;return(0,h.jsx)(D,{$color:a,$h:r,children:(0,h.jsx)("i",{style:{width:`${Math.max(2,Math.min(100,i/(n||1)*100))}%`}})})};let R=0;function L(e){let{data:i,color:n="#5b5bf0",height:r=42}=e;const o=(0,a.useRef)("sp"+ ++R).current;if(!i||i.length<2)return(0,h.jsx)("div",{style:{height:r}});const t=i.map(((e,i)=>({i:i,v:Number(e)||0})));return(0,h.jsx)("div",{style:{height:r,marginInline:-4},"aria-hidden":"true",children:(0,h.jsx)(s.u,{children:(0,h.jsxs)(l.Q,{data:t,margin:{top:4,right:0,bottom:0,left:0},children:[(0,h.jsx)("defs",{children:(0,h.jsxs)("linearGradient",{id:o,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,h.jsx)("stop",{offset:"0%",stopColor:n,stopOpacity:.35}),(0,h.jsx)("stop",{offset:"100%",stopColor:n,stopOpacity:0})]})}),(0,h.jsx)(c.Gk,{type:"monotone",dataKey:"v",stroke:n,strokeWidth:2,fill:`url(#${o})`,isAnimationActive:!f(),animationDuration:800,dot:!1})]})})})}const H=o.Ay.div`
  display: grid;
  grid-template-columns: ${e=>e.$size}px 1fr;
  align-items: center;
  gap: 18px;
  @media (max-width: 420px) { grid-template-columns: 1fr; justify-items: center; }
`,q=o.Ay.div`
  position: relative;
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  & > div:last-child {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    text-align: center;
    pointer-events: none;
    b { font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums; }
    span { font-size: 11.5px; color: var(--muted); }
  }
`,I=o.Ay.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
  min-width: 0;
  width: 100%;
  li { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto; gap: 8px; align-items: center; font-size: 13.5px; }
  li > i { width: 10px; height: 10px; border-radius: 3px; }
  li > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li > b { font-variant-numeric: tabular-nums; font-weight: 700; }
  li small { color: var(--muted); font-weight: 600; margin-inline-start: 6px; }
`;function F(e){let{rows:i,size:n=150,centerLabel:a,centerValue:r,fmt:o=(e=>e.toLocaleString())}=e;const t=i.reduce(((e,i)=>e+i.value),0);return t?(0,h.jsxs)(H,{$size:n,children:[(0,h.jsxs)(q,{$size:n,children:[(0,h.jsx)(s.u,{children:(0,h.jsxs)(g.r,{children:[(0,h.jsx)(m.Fq,{data:i,dataKey:"value",nameKey:"label",innerRadius:"66%",outerRadius:"100%",paddingAngle:i.length>1?2:0,stroke:"none",isAnimationActive:!f(),animationDuration:800,children:i.map(((e,i)=>(0,h.jsx)(p.f,{fill:e.color||x[i%x.length]},e.label)))}),(0,h.jsx)(u.m,{formatter:e=>o(e)})]})}),(0,h.jsxs)("div",{children:[(0,h.jsx)("b",{children:null!=r?r:t.toLocaleString()}),a&&(0,h.jsx)("span",{children:a})]})]}),(0,h.jsx)(I,{children:i.map(((e,i)=>(0,h.jsxs)("li",{children:[(0,h.jsx)("i",{style:{background:e.color||x[i%x.length]}}),(0,h.jsx)("span",{title:e.label,children:e.label}),(0,h.jsxs)("b",{children:[Math.round(e.value/t*100),"%",(0,h.jsx)("small",{children:null!=e.sub?e.sub:o(e.value)})]})]},e.label)))})]}):(0,h.jsx)("div",{style:{color:"var(--muted)"},children:"No data in this period."})}const N=o.Ay.div`
  background: #0f172a;
  color: #f8fafc;
  border-radius: 10px;
  padding: 8px 10px;
  font-size: 12.5px;
  box-shadow: 0 8px 24px -8px rgba(15, 23, 42, .5);
  display: grid;
  gap: 2px;
  b { font-size: 13px; }
  span { display: flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
  i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }
`,K=o.Ay.section`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  padding: 22px 24px;
  color: #f8fafc;
  background:
    radial-gradient(120% 140% at 100% 0%, rgba(20, 184, 166, .35) 0%, transparent 55%),
    radial-gradient(90% 120% at 0% 100%, rgba(91, 91, 240, .45) 0%, transparent 60%),
    linear-gradient(135deg, #0b1020 0%, #151a3a 100%);
  display: grid;
  gap: 16px;
  box-shadow: 0 18px 40px -24px rgba(15, 23, 42, .7);
  @media (max-width: 560px) { padding: 18px; border-radius: 16px; }
`,P=o.Ay.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: rgba(226, 232, 240, .72);
`,O=o.Ay.div`
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -.01em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`,Q=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
`,J=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, .07);
  border: 1px solid rgba(255, 255, 255, .09);
  backdrop-filter: blur(4px);
  & > svg { flex: none; width: 34px; height: 34px; padding: 8px; border-radius: 10px; background: rgba(255,255,255,.1); color: #a5b4fc; box-sizing: border-box; }
  div { min-width: 0; }
  small { display: block; font-size: 11.5px; color: rgba(226, 232, 240, .7); text-transform: uppercase; letter-spacing: .05em; font-weight: 600; }
  strong { display: block; font-size: 15px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  em { font-style: normal; font-size: 12.5px; color: rgba(226, 232, 240, .78); }
`,W=e=>{let{icon:i,image:n,label:a,title:r,sub:o}=e;return(0,h.jsxs)(J,{children:[void 0!==n?(0,h.jsx)(E,{src:n,name:r,size:38}):i&&(0,h.jsx)(i,{"aria-hidden":"true"}),(0,h.jsxs)("div",{children:[(0,h.jsx)("small",{children:a}),(0,h.jsx)("strong",{title:"string"===typeof r?r:void 0,children:r}),o&&(0,h.jsx)("em",{children:o})]})]})},G=(0,o.Ay)(d.Zp)`
  border-color: #e9ebf1;
  border-radius: 18px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, .04), 0 6px 18px -12px rgba(16, 24, 40, .12);
  transition: box-shadow .2s ease, transform .2s ease;
`,V=o.Ay.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: #e9ebf3;
  overflow-x: auto;
  scrollbar-width: none;
  align-self: flex-start;
  max-width: 100%;
  &::-webkit-scrollbar { display: none; }
`,Y=o.Ay.button`
  border: 0;
  background: ${e=>e.$active?"#fff":"transparent"};
  color: ${e=>e.$active?"#1e1b4b":"#5d6470"};
  box-shadow: ${e=>e.$active?"0 1px 2px rgba(16,24,40,.08), 0 4px 10px -6px rgba(16,24,40,.25)":"none"};
  border-radius: 10px;
  padding: 8px 14px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  transition: background-color .18s ease, color .18s ease, box-shadow .18s ease;
  svg { width: 15px; height: 15px; color: ${e=>e.$active?"var(--accent)":"currentColor"}; }
  &:hover { color: #1e1b4b; }
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
`,Z="https://api.menugic.com",U=()=>({Authorization:`Bearer ${(0,t.getCookie)("accessToken")}`}),X=async(e,i)=>{try{return(await r.A.get(`${Z}${e}`,{params:i,headers:U()})).data}catch(n){const e=n.response&&n.response.data,i=new Error(e&&e.message||"Couldn't load. Check the connection and try again.");throw i.status=n.response&&n.response.status,i}},ee=async(e,i,n)=>{try{return(await(0,r.A)({method:e,url:`${Z}${i}`,data:n,headers:U()})).data}catch(a){const e=a.response&&a.response.data;throw new Error(e&&e.message||"Couldn't save. Try again.")}},ie=async(e,i,n)=>{const a=await r.A.get(`${Z}${e}`,{params:i,headers:U(),responseType:"blob"}),o=a.headers["content-disposition"]||"",t=/filename="?([^"]+)"?/.exec(o),d=URL.createObjectURL(a.data),s=document.createElement("a");s.href=d,s.download=t&&t[1]||n,document.body.appendChild(s),s.click(),s.remove(),setTimeout((()=>URL.revokeObjectURL(d)),2e3)},ne=function(e){let i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:300;const[n,r]=(0,a.useState)(e);return(0,a.useEffect)((()=>{const n=setTimeout((()=>r(e)),i);return()=>clearTimeout(n)}),[e,i]),n},ae="Asia/Beirut",re={dollar:{symbol:"$",decimals:2,before:!0},lb:{symbol:"L.L.",decimals:0,before:!1}},oe=function(e){const i=re[arguments.length>1&&void 0!==arguments[1]?arguments[1]:"dollar"]||re.dollar,n=Number(e||0),a=n.toLocaleString("en-US",{minimumFractionDigits:n%1&&i.decimals?i.decimals:0,maximumFractionDigits:i.decimals});return i.before?`${i.symbol}${a}`:`${a} ${i.symbol}`},te=(e,i,n)=>{const a=Object.entries(e||{}).map((e=>{let[n,a]=e;return[n,i?a[i]:a]})).filter((e=>{let[,i]=e;return i}));return a.length?a.map((e=>{let[i,n]=e;return oe(n,i)})).join(" \xb7 "):oe(0,n)},de=e=>e?new Intl.DateTimeFormat("en-GB",{timeZone:ae,day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(e)):"\u2014",se=e=>e?new Intl.DateTimeFormat("en-GB",{timeZone:ae,day:"numeric",month:"short",year:"numeric"}).format(new Date(e)):"\u2014",le=e=>e?new Intl.DateTimeFormat("en-GB",{timeZone:ae,hour:"2-digit",minute:"2-digit"}).format(new Date(e)):"",ce=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date;return new Intl.DateTimeFormat("en-CA",{timeZone:ae}).format(e)},ge=(e,i)=>{const[n,a,r]=e.split("-").map(Number);return new Date(Date.UTC(n,a-1,r+i)).toISOString().slice(0,10)},me=e=>null==e?"\u2014":`${(100*e).toFixed(0!==e&&Math.abs(e)<.1?1:0)}%`,pe={pending:{label:"Pending",tone:"warn"},confirmed:{label:"Confirmed",tone:void 0},preparing:{label:"Preparing",tone:void 0},ready:{label:"Ready",tone:"ok"},completed:{label:"Completed",tone:"ok"},cancelled:{label:"Cancelled",tone:"bad"}},ue=e=>{let{status:i,delivery:n}=e;const a=pe[i]||{label:i};return(0,h.jsx)(d.ab,{$tone:a.tone,children:"ready"===i&&n?"On the way":a.label})},he=[["today","Today",()=>[ce(),ce()]],["yesterday","Yesterday",()=>[ge(ce(),-1),ge(ce(),-1)]],["7d","7 days",()=>[ge(ce(),-6),ce()]],["30d","30 days",()=>[ge(ce(),-29),ce()]],["month","This month",()=>[`${ce().slice(0,7)}-01`,ce()]],["lastmonth","Last month",()=>{const e=`${ce().slice(0,7)}-01`,i=ge(e,-1);return[`${i.slice(0,7)}-01`,i]}],["90d","90 days",()=>[ge(ce(),-89),ce()]],["year","This year",()=>[`${ce().slice(0,4)}-01-01`,ce()]]],xe=e=>{const i=he.find((i=>i[0]===e))||he[3],[n,a]=i[2]();return{preset:i[0],from:n,to:a}},fe=o.Ay.input`
  min-height: 40px;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0 10px;
  font-size: 14px;
  background: #fff;
`;function be(e){let{value:i,onChange:n}=e;return(0,h.jsxs)(d.fI,{$wrap:!0,$gap:"8px",children:[(0,h.jsxs)(d.l6,{value:i.preset||"custom",onChange:e=>"custom"===e.target.value?n({...i,preset:"custom"}):n(xe(e.target.value)),style:{width:"auto",minHeight:40},"aria-label":"Period",children:[he.map((e=>{let[i,n]=e;return(0,h.jsx)("option",{value:i,children:n},i)})),(0,h.jsx)("option",{value:"custom",children:"Custom\u2026"})]}),(0,h.jsx)(fe,{type:"date",value:i.from,max:i.to,onChange:e=>e.target.value&&n({preset:"custom",from:e.target.value,to:i.to}),"aria-label":"From"}),(0,h.jsx)(d.QX,{children:"to"}),(0,h.jsx)(fe,{type:"date",value:i.to,min:i.from,onChange:e=>e.target.value&&n({preset:"custom",from:i.from,to:e.target.value}),"aria-label":"To"})]})}const ye=(0,o.Ay)(G)`
  gap: 6px;
  min-width: 0;
  padding: 16px 16px 12px;
  overflow: hidden;
  &:hover { box-shadow: 0 1px 2px rgba(16, 24, 40, .05), 0 14px 28px -16px rgba(16, 24, 40, .22); transform: translateY(-1px); }
  @media (prefers-reduced-motion: reduce) { &:hover { transform: none; } }
`,_e=o.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  span { font-size: 12px; text-transform: uppercase; letter-spacing: .05em; font-weight: 700; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`,ve=o.Ay.i`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  flex: none;
  display: grid;
  place-items: center;
  color: ${e=>e.$c};
  background: color-mix(in srgb, ${e=>e.$c} 13%, #fff);
  svg { width: 16px; height: 16px; }
`,je=o.Ay.div`
  font-size: 26px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  letter-spacing: -.01em;
  overflow-wrap: anywhere;
`,we=o.Ay.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12.5px;
  color: var(--muted);
  min-height: 20px;
`;function Ae(e){let{label:i,value:n,num:a,format:r,hint:o,delta:t,invert:d,icon:s,color:l="#5b5bf0",spark:c}=e;return(0,h.jsxs)(ye,{$tight:!0,children:[(0,h.jsxs)(_e,{children:[s&&(0,h.jsx)(ve,{$c:l,"aria-hidden":"true",children:(0,h.jsx)(s,{})}),(0,h.jsx)("span",{title:i,children:i})]}),(0,h.jsx)(je,{children:null!=a?(0,h.jsx)(y,{value:a,format:r}):n}),(o||null!=t)&&(0,h.jsxs)(we,{children:[null!=t&&(0,h.jsx)($,{delta:t,invert:d}),o&&(0,h.jsx)("span",{children:o})]}),c&&(0,h.jsx)(L,{data:c,color:l})]})}const ke=o.Ay.div`
  overflow-x: auto;
  border: 1px solid #e9ebf1;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(16, 24, 40, .04), 0 6px 18px -12px rgba(16, 24, 40, .12);
`,$e=o.Ay.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th {
    position: sticky;
    top: 0;
    background: #f8f9fc;
    text-align: start;
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    font-weight: 600;
    padding: 10px 12px;
    white-space: nowrap;
    border-bottom: 1px solid var(--line);
  }
  th button { all: unset; cursor: pointer; }
  td {
    padding: 11px 12px;
    border-bottom: 1px solid var(--line);
    vertical-align: middle;
    font-variant-numeric: tabular-nums;
  }
  tbody tr { cursor: ${e=>e.$clickable?"pointer":"default"}; }
  tbody tr { transition: background-color .15s ease; }
  tbody tr:hover { background: ${e=>e.$clickable?"#f6f6ff":"transparent"}; }
  tbody tr.fresh { background: #fff8e6; }
  tbody tr:last-child td { border-bottom: 0; }
`;function Se(e){let{columns:i,rows:n,loading:a,error:r,empty:o="Nothing here.",sort:t,dir:s,onSort:l,page:c,pageSize:g,total:m,onPage:p,onRowClick:u,rowClass:x}=e;const f=m&&g?Math.max(1,Math.ceil(m/g)):1;return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(ke,{children:[(0,h.jsxs)($e,{$clickable:Boolean(u),children:[(0,h.jsx)("thead",{children:(0,h.jsx)("tr",{children:i.map((e=>(0,h.jsx)("th",{style:{textAlign:e.align||"start"},"aria-sort":t&&e.sort===t?"asc"===s?"ascending":"descending":void 0,children:e.sort&&l?(0,h.jsxs)("button",{type:"button",onClick:()=>l(e.sort,t===e.sort&&"desc"===s?"asc":"desc"),children:[e.label," ",t===e.sort?"asc"===s?"\u2191":"\u2193":""]}):e.label},e.key)))})}),(0,h.jsx)("tbody",{children:n.map(((e,n)=>(0,h.jsx)("tr",{className:x?x(e):void 0,onClick:u?()=>u(e):void 0,children:i.map((i=>(0,h.jsx)("td",{style:{textAlign:i.align||"start"},children:i.render?i.render(e):e[i.key]},i.key)))},e.id||n)))})]}),a&&0===n.length&&(0,h.jsx)(d.y$,{}),!a&&!r&&0===n.length&&(0,h.jsx)(d.QX,{style:{padding:18},children:o}),r&&(0,h.jsx)(d.QX,{style:{padding:18,color:"var(--bad)"},children:r})]}),p&&m>g&&(0,h.jsxs)(d.fI,{$between:!0,$wrap:!0,children:[(0,h.jsxs)(d.QX,{$small:!0,children:[((c-1)*g+1).toLocaleString(),"\u2013",Math.min(c*g,m).toLocaleString()," of ",m.toLocaleString()]}),(0,h.jsxs)(d.fI,{$gap:"6px",children:[(0,h.jsx)(d.$n,{$variant:"ghost",disabled:c<=1,onClick:()=>p(c-1),children:"\u2039 Previous"}),(0,h.jsxs)(d.QX,{$small:!0,children:["Page ",c," / ",f]}),(0,h.jsx)(d.$n,{$variant:"ghost",disabled:c>=f,onClick:()=>p(c+1),children:"Next \u203a"})]})]})]})}function Ce(e){let{path:i,params:n,name:r}=e;const[o,t]=(0,a.useState)(null),[s,l]=(0,a.useState)(null),c=async e=>{t(e),l(null);try{await ie(i,{...n,format:e},`${r}.${e}`)}catch(a){l("Export failed. Try again.")}finally{t(null)}};return(0,h.jsxs)(d.fI,{$gap:"6px",children:[(0,h.jsx)(d.$n,{$variant:"ghost",disabled:Boolean(o),onClick:()=>c("xlsx"),children:"xlsx"===o?"Preparing\u2026":"Excel"}),(0,h.jsx)(d.$n,{$variant:"ghost",disabled:Boolean(o),onClick:()=>c("csv"),children:"csv"===o?"Preparing\u2026":"CSV"}),s&&(0,h.jsx)(d.QX,{$small:!0,style:{color:"var(--bad)"},children:s})]})}const ze=o.Ay.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 18, 25, 0.35);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
`,Me=o.Ay.aside`
  --brand: #1e1b4b;
  --accent: #5b5bf0;
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  width: min(560px, 100vw);
  height: 100%;
  overflow-y: auto;
  background: var(--soft);
  color: var(--ink);
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: -12px 0 32px rgba(0, 0, 0, 0.12);
`;function Ee(e){let{onClose:i,children:n,label:r}=e;const o=(0,a.useRef)(null);return(0,a.useEffect)((()=>{const e=e=>"Escape"===e.key&&i();return document.addEventListener("keydown",e),o.current&&o.current.focus(),()=>document.removeEventListener("keydown",e)}),[i]),(0,h.jsx)(ze,{onClick:i,children:(0,h.jsx)(Me,{role:"dialog","aria-modal":"true","aria-label":r,tabIndex:-1,ref:o,onClick:e=>e.stopPropagation(),children:n})})}const Be=o.Ay.div`
  --brand: #1e1b4b;
  --accent: #5b5bf0;
  --accent-2: #14b8a6;
  --ink: #111827;
  --muted: #5d6470;
  --line: #e9ebf1;
  --soft: #f4f5fa;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  color: var(--ink);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 1240px;
  margin-inline: auto;
  box-sizing: border-box;
  min-width: 0;
`,De=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${e=>e.$min||200}px, 1fr));
  gap: 14px;
  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    & > * { padding: 12px; }
    & > * > div:nth-child(2) { font-size: 20px; }
  }
`,Te=o.Ay.div`
  display: grid;
  grid-template-columns: ${e=>e.$cols||"repeat(auto-fit, minmax(300px, 1fr))"};
  gap: 16px;
  align-items: stretch;
  min-width: 0;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`,Re=e=>{let{title:i,note:n,children:a}=e;return(0,h.jsxs)(d.fI,{$between:!0,$wrap:!0,style:{alignItems:"baseline"},children:[(0,h.jsxs)("div",{style:{minWidth:0},children:[(0,h.jsx)("h2",{style:{margin:0,fontSize:16,fontWeight:750},children:i}),n&&(0,h.jsx)(d.QX,{$small:!0,children:n})]}),a]})}},84094:(e,i,n)=>{n.d(i,{Oe:()=>o,UI:()=>t,g3:()=>d,su:()=>r,xG:()=>s});const a={started:"Orders started",value:"Value of orders started",average:"Average order started",help:"Checkouts sent to WhatsApp. We can't see whether the customer pressed Send."},r=a.started,o=a.value,t=a.average,d=a.help,s=e=>`${e} order${1===Number(e)?"":"s"} started`},53174:(e,i,n)=>{n.d(i,{Nw:()=>t,PC:()=>c,Rt:()=>d,VP:()=>g,Y7:()=>m,l9:()=>o,yO:()=>l});var a=n(51023);const r=1;function o(){return{version:r,items:[]}}function t(e){const i=((null===e||void 0===e?void 0:e.items)||[]).map((e=>{var i,n,r,o;return{...e,id:e.id||(0,a.A)(),labelEn:String(null!==(i=e.labelEn)&&void 0!==i?i:""),labelAr:String(null!==(n=e.labelAr)&&void 0!==n?n:""),value:String(null!==(r=e.value)&&void 0!==r?r:""),unit:String(null!==(o=e.unit)&&void 0!==o?o:""),showOnCard:Boolean(e.showOnCard)}}));let n=!1;for(const a of i)a.showOnCard&&(n?a.showOnCard=!1:n=!0);return{version:r,items:i}}function d(e){if(null==e||""===e)return o();let i=e;if("string"===typeof i){const e=i.trim();if(!e)return o();try{i=JSON.parse(e)}catch{return o()}}return i&&"object"===typeof i&&Array.isArray(i.items)?t(i):o()}function s(e){var i;if(!e)return!1;const n=Boolean((e.labelEn||"").trim()||(e.labelAr||"").trim()),a=Boolean(String(null!==(i=e.value)&&void 0!==i?i:"").trim());return n&&a}function l(e){return((null===e||void 0===e?void 0:e.items)||[]).filter(s)}function c(e,i){const n=((null===e||void 0===e?void 0:e.labelEn)||"").trim(),a=((null===e||void 0===e?void 0:e.labelAr)||"").trim();return"ar"===i?a||n:n||a}function g(e){var i;const n=String(null!==(i=null===e||void 0===e?void 0:e.value)&&void 0!==i?i:"").trim(),a=((null===e||void 0===e?void 0:e.unit)||"").trim();return n?a?`${n} ${a}`:n:""}function m(e){const i=t(e);return i.items=i.items.filter(s),0===i.items.length?null:JSON.stringify(i)}},33485:(e,i,n)=>{n.d(i,{GV:()=>h,Gl:()=>g,JX:()=>x,MX:()=>m,bT:()=>l,yM:()=>p});var a=n(50474),r=n(42496),o=n(11727),t=n(64852);const d=r.rQ;function s(e){const i=e.images||[],n=i.find((i=>i.id===e.new_cover_id))||i[0];return null!==n&&void 0!==n&&n.url?(0,a.V)(n.url):""}function l(e){var i;return"items"===(null===e||void 0===e||null===(i=e.builder)||void 0===i?void 0:i.priceBy)}function c(e){let i=null===e||void 0===e?void 0:e.form_json;if(!i)return null;if("string"===typeof i)try{i=JSON.parse(i)}catch{return null}return i&&"object"===typeof i?i:null}function g(e){const i=c(e);return i?(0,o.yX)(i.boxPrice):null}function m(e){var i;return!0===(null===(i=c(e))||void 0===i?void 0:i.boxOnly)}function p(e){const i=null===e||void 0===e?void 0:e.source;if(null===i||void 0===i||!i.categoryId)return[];const n=(Array.isArray(i.also)?i.also:[]).filter((e=>e&&e.categoryId));return[{categoryId:i.categoryId,shape:e.shape},...n.map((e=>({categoryId:e.categoryId,shape:e.shape})))]}function u(e,i){var n,a,r;let o=arguments.length>2&&void 0!==arguments[2]&&arguments[2],d=arguments.length>3?arguments[3]:void 0;const l=o?function(e){return(0,t.Y)(c(e))}(e):[];return{id:String(e.id),productId:e.id,labelEn:String(null!==(n=e.en_name)&&void 0!==n?n:""),labelAr:String(null!==(a=e.ar_name)&&void 0!==a?a:""),priceModifier:o&&null!==(r=g(e))&&void 0!==r?r:0,maxQty:Math.max(1,Number(i.count)||Number(i.max)||1),imageUrl:s(e),..."rect"===d?{shape:"rect"}:{},...l.length?{addons:l}:{}}}function h(e){var i;return Boolean(null===e||void 0===e||null===(i=e.groups)||void 0===i?void 0:i.some((e=>e.source&&e.source.categoryId)))}function x(e,i){if(!h(e))return e;const n=l(e);return{...e,groups:e.groups.map((e=>{var a;if(null===(a=e.source)||void 0===a||!a.categoryId)return e;const o=new Set,t=p(e).flatMap((a=>{let{categoryId:t,shape:s}=a;return function(e){if(!e)return[];const i=new Set(((arguments.length>1&&void 0!==arguments[1]?arguments[1]:[])||[]).map(String)),n=(0,r.rQ)(e.coming_soon);return(e.products||[]).filter((e=>e&&!d(e.is_deleted)&&!d(e.hide)&&!d(e.out_of_stock)&&!n&&!(0,r.rQ)(e.coming_soon)&&!i.has(String(e.id)))).sort(((e,i)=>(i.priority||0)-(e.priority||0)||(e.id||0)-(i.id||0)))}((0,r._f)(i,t),e.source.exclude).filter((e=>!o.has(String(e.id))&&o.add(String(e.id)))).map((i=>({...u(i,e,n,s),categoryId:t})))}));return{...e,items:t}}))}}},49574:(e,i,n)=>{n.d(i,{Oz:()=>o,VN:()=>t});var a=n(11727);function r(e){if(null==e||""===e)return null;const i=String(e).trim();if(i.startsWith("+")){const e=parseFloat(i.slice(1));return Number.isFinite(e)?{mode:"delta",value:e}:null}if(i.startsWith("-")){const e=parseFloat(i.slice(1));return Number.isFinite(e)?{mode:"delta",value:-e}:null}const n=parseFloat(i);return Number.isFinite(n)?{mode:"absolute",value:n}:null}function o(e){const i=(0,a.yu)();if(!e||!Array.isArray(e.components))return(0,a.s3)(i);const n=e.components.filter((e=>e&&"button"!==e.type&&"submit"!==e.key)),o=n.filter((e=>{var i,n;return"select"===e.type&&(null===(i=e.data)||void 0===i||null===(n=i.values)||void 0===n?void 0:n.length)})),t=n.filter((e=>{var i;return"selectboxes"===e.type&&(null===(i=e.values)||void 0===i?void 0:i.length)})),d=n.filter((e=>{var i;return"radio"===e.type&&(null===(i=e.values)||void 0===i?void 0:i.length)}));function s(e){const i=String(e.key||"").toLowerCase(),n=String(e.label||"").toLowerCase();return i.includes("remove")||i.includes("without")||n.includes("remove")||n.includes("without")||n.includes("no ")}let l=t.filter(s),c=t.filter((e=>!s(e)));const g=o[0]||d[0];if(g){("select"===g.type?g.data.values:g.values).forEach(((e,n)=>{const a=String(e.label||"").trim();if(!a)return;const o=r(e.value);let t=0;("delta"===(null===o||void 0===o?void 0:o.mode)||"absolute"===(null===o||void 0===o?void 0:o.mode))&&(t=o.value),i.sizes.push({id:`mig_size_${n}_${a.slice(0,12)}`,labelEn:a,labelAr:String(e.labelAr||e.label||"").trim()||a,priceModifier:t})}))}const m=g&&"radio"===g.type?d.slice(1):d,p=c[0];p?p.values.forEach(((e,n)=>{const a=String(e.label||"").trim();if(!a)return;const o=r(e.value),t="delta"===(null===o||void 0===o?void 0:o.mode)||"absolute"===(null===o||void 0===o?void 0:o.mode)?o.value:0;i.addons.push({id:`mig_addon_${n}_${a.slice(0,12)}`,labelEn:a,labelAr:String(e.labelAr||e.label||"").trim()||a,priceModifier:t})})):o[1]&&o[1].data.values.forEach(((e,n)=>{const a=String(e.label||"").trim();if(!a)return;const o=r(e.value);let t=0;("delta"===(null===o||void 0===o?void 0:o.mode)||"absolute"===(null===o||void 0===o?void 0:o.mode))&&(t=o.value),i.addons.push({id:`mig_addon_${n}_${a.slice(0,12)}`,labelEn:a,labelAr:String(e.labelAr||e.label||"").trim()||a,priceModifier:t})}));const u=l[0]||t.find(s);if(u&&u.values.forEach(((e,n)=>{const a=String(e.label||"").trim();a&&i.removals.push({id:`mig_rem_${n}_${a.slice(0,12)}`,labelEn:a,labelAr:String(e.labelAr||e.label||"").trim()||a})})),!i.sizes.length&&m.length){m[0].values.forEach(((e,n)=>{const a=String(e.label||"").trim();if(!a)return;const o=r(e.value),t="delta"===(null===o||void 0===o?void 0:o.mode)||"absolute"===(null===o||void 0===o?void 0:o.mode)?o.value:0;i.sizes.push({id:`mig_rsize_${n}`,labelEn:a,labelAr:String(e.labelAr||e.label||"").trim()||a,priceModifier:t})}))}const h=(0,a.s3)(i);return h.version=a.m5,h}function t(e){var i;return!(null===e||void 0===e||null===(i=e.components)||void 0===i||!i.length)&&e.components.some((e=>e&&("select"===e.type||"selectboxes"===e.type||"radio"===e.type)&&"button"!==e.type))}},76913:(e,i,n)=>{n.d(i,{Q:()=>r});const a={dollar:"$",lb:"L.L.",gram:"g",kilogram:"kg",killogram:"kg",IQD:"IQD",JOD:"JOD",SAR:"SAR",AED:"AED",QAR:"QAR",KWD:"KWD",EGP:"EGP"},r=e=>a[e]||e||""},50474:(e,i,n)=>{n.d(i,{V:()=>a});const a=e=>e?e.startsWith("http://")||e.startsWith("https://")?e:`https://storage.googleapis.com/menugic-images/${e}`:""}}]);
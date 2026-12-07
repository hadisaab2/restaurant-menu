/*! For license information please see 8487.25ab2bad.chunk.js.LICENSE.txt */
(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[8487],{89993:(e,t,o)=>{"use strict";o.d(t,{w:()=>l});var i=o(11222),n=o(81132),r=o(27303),a=o(26557);o(34304);const l=e=>{let{onSuccess:t,branch_id:o}=e;const{error:l,isLoading:s,status:d,data:c,refetch:p}=(0,r.I)({queryFn:()=>(async e=>{try{if(console.log(e),null!=e&&void 0!=e){const t=(0,n.yd)(e);return await i.A.get(t,{headers:{Authorization:`Bearer ${(0,a.getCookie)("accessToken")}`}})}}catch(l){throw l}})(o),queryKey:[`branch-${o}`],onSuccess:t,retry:!1,cacheTime:0,staleTime:0,refetchOnMount:!0,refetchOnWindowFocus:!0});return{error:l,isLoading:s,status:d,response:c,refetch:p}}},45170:(e,t,o)=>{"use strict";o.d(t,{E:()=>n});var i=o(11222);const n=e=>{let{onSuccess:t,onError:o}=e;return{handleApiCall:async e=>{try{const o=await(async e=>{try{return await i.A.post("https://api.menugic.com/feedback",e)}catch(t){throw t}})(e);return t&&t(o),o}catch(n){throw o&&o(n),n}}}}},88631:(e,t,o)=>{"use strict";o.d(t,{y:()=>a});var i=o(11222),n=o(81132),r=o(27303);const a=(e,t)=>(0,r.I)({queryKey:["bestsellers",e,t||"all"],queryFn:()=>(async(e,t)=>e&&(await i.A.get((0,n.dl)(e,t))).data||[])(e,t),enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},40499:(e,t,o)=>{"use strict";o.d(t,{O:()=>a});var i=o(11222),n=o(81132),r=o(27303);const a=(e,t)=>(0,r.I)({queryKey:["featured-products",e,t||"all"],queryFn:()=>(async(e,t)=>{if(!e)return[];const o=(0,n.b5)(e,t);return(await i.A.get(o)).data||[]})(e,t),enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},88282:(e,t,o)=>{"use strict";o.d(t,{Nb:()=>s,VL:()=>d,oo:()=>l});var i=o(11222),n=o(81132),r=o(27303),a=o(26557);const l=async e=>{try{const t=(0,n.lA)(e);return await i.A.get(t,{headers:{Authorization:`Bearer ${(0,a.getCookie)("accessToken")}`}})}catch(t){throw t}},s=e=>[`products-${e}`],d=e=>{let{onSuccess:t,productId:o}=e;const{error:i,isLoading:n,status:a,data:d,refetch:c}=(0,r.I)({queryFn:()=>l(o),queryKey:s(o),retry:!1,staleTime:3e5,onSuccess:t,refetchOnWindowFocus:!1});return{error:i,isLoading:n,status:a,response:null===d||void 0===d?void 0:d.data,refetch:c}}},16104:(e,t,o)=>{"use strict";o.d(t,{$:()=>l});var i=o(11222),n=o(81132),r=o(27303),a=o(26557);const l=e=>{let{onSuccess:t,productId:o}=e;const{error:l,isLoading:s,status:d,data:c,refetch:p}=(0,r.I)({queryFn:()=>(async e=>{try{const t=(0,n.ry)(e);return await i.A.put(t,{headers:{Authorization:`Bearer ${(0,a.getCookie)("accessToken")}`}})}catch(l){throw l}})(o),retry:!1,queryKey:[`logproducts-${o}`],onSuccess:t,refetchOnWindowFocus:!1});return{error:l,isLoading:s,status:d,response:null===c||void 0===c?void 0:c.data,refetch:p}}},58321:(e,t,o)=>{"use strict";o.d(t,{o:()=>r});var i=o(11222),n=o(81132);const r=async e=>await i.A.post(n.aU,e)},82436:(e,t,o)=>{"use strict";o.d(t,{A:()=>p});o(82483);var i=o(41190),n=o(58821),r=o(56723);const a=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${e=>e.$accent+"14"};
  cursor: pointer;
  transition: background 0.2s ease;
  &:hover {
    background: ${e=>e.$accent+"22"};
  }
  [dir="rtl"] & {
    flex-direction: row-reverse;
  }
`,l=i.Ay.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  border: none;
`,s=i.Ay.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${e=>e.$accent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
`,d=i.Ay.span`
  font-size: 13px;
  font-weight: 500;
  color: ${e=>e.$accent};
  @media (max-width: 374px) {
    font-size: 12px;
  }
`,c=i.Ay.svg`
  width: 14px;
  height: 14px;
  color: ${e=>e.$accent};
  [dir="rtl"] & {
    transform: scaleX(-1);
  }
`;function p(e){let{parent:t,activeLanguage:o,accentColor:i}=e;if(null===t||void 0===t||!t.name)return null;const p="ar"===o,u=i||"#8b6f4e";return(0,r.jsxs)(a,{$accent:u,onClick:()=>{const e=window.location.hostname;e.includes("localhost")||e.includes("127.0.0.1")?window.location.href=`/${t.name}`:window.location.href=`https://${t.name}.menugic.com`},children:[(0,r.jsx)(c,{$accent:u,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,r.jsx)("path",{d:"M19 12H5M12 19l-7-7 7-7"})}),t.logoURL?(0,r.jsx)(l,{src:(0,n.V)(t.logoURL),alt:t.name,$accent:u}):(0,r.jsx)(s,{$accent:u,children:t.name.charAt(0).toUpperCase()}),(0,r.jsx)(d,{$accent:u,children:p?`\u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u0649 ${t.name}`:`Back to ${t.name}`})]})}},16106:(e,t,o)=>{"use strict";o.d(t,{A:()=>d});var i=o(82483),n=o(35238),r=o(71481),a=o(56723);const l={width:"100%",height:"180px",borderRadius:10},s={lat:33.8938,lng:35.5018};function d(e){let{apiKey:t,onLocationConfirm:o,selectedLocation:d,hasError:c,theme:p,activeLanguage:u="en"}=e;const x=(e,t)=>"ar"===u?t:e,{isLoaded:h,loadError:g}=(0,n.KD)({googleMapsApiKey:t}),[m,f]=(0,i.useState)(!1),[v,b]=(0,i.useState)(d?{lat:d.latitude,lng:d.longitude}:null),[y,w]=(0,i.useState)(d?{lat:d.latitude,lng:d.longitude}:s),[$,j]=(0,i.useState)((null===d||void 0===d?void 0:d.address)||""),[C,k]=(0,i.useState)(!1),[A,L]=(0,i.useState)(""),z=(0,i.useRef)(null),S=(null===p||void 0===p?void 0:p.mainColor)||(null===p||void 0===p?void 0:p.maincolor)||"#007bff",_=(0,i.useCallback)(((e,t)=>{var o,i;if(null===(o=window.google)||void 0===o||null===(i=o.maps)||void 0===i||!i.Geocoder)return;(new window.google.maps.Geocoder).geocode({location:{lat:e,lng:t}},((o,i)=>{"OK"===i&&o[0]?j(o[0].formatted_address):j(`${e.toFixed(6)}, ${t.toFixed(6)}`)}))}),[]),T=(0,i.useCallback)((e=>{const t=e.latLng.lat(),o=e.latLng.lng();b({lat:t,lng:o}),_(t,o)}),[_]),E=(0,i.useCallback)((e=>{const t=e.latLng.lat(),o=e.latLng.lng();b({lat:t,lng:o}),_(t,o)}),[_]),P=(0,i.useCallback)((()=>{navigator.geolocation?(k(!0),L(""),navigator.geolocation.getCurrentPosition((e=>{var t,i;const{latitude:n,longitude:r}=e.coords,a={lat:n,lng:r};if(b(a),w(a),k(!1),null!==(t=window.google)&&void 0!==t&&null!==(i=t.maps)&&void 0!==i&&i.Geocoder){(new window.google.maps.Geocoder).geocode({location:a},((e,t)=>{const i="OK"===t&&e[0]?e[0].formatted_address:`${n.toFixed(6)}, ${r.toFixed(6)}`;j(i),o({latitude:n,longitude:r,address:i})}))}else{const e=`${n.toFixed(6)}, ${r.toFixed(6)}`;j(e),o({latitude:n,longitude:r,address:e})}}),(()=>{L(x("Unable to retrieve your location","\u062a\u0639\u0630\u0631 \u062a\u062d\u062f\u064a\u062f \u0645\u0648\u0642\u0639\u0643")),k(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):L(x("Geolocation is not supported by your browser","\u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0644\u0627 \u064a\u062f\u0639\u0645 \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639"))}),[_,x,o]),I=(0,i.useCallback)((()=>{f(!0)}),[]),F=(0,i.useCallback)((()=>{v&&(o({latitude:v.lat,longitude:v.lng,address:$}),f(!1))}),[v,$,o]),N=(0,i.useCallback)((()=>{f(!1),d||(b(null),j(""))}),[d]),B=(0,i.useCallback)((e=>{z.current=e}),[]);return(0,i.useEffect)((()=>{if(null!==d&&void 0!==d&&d.latitude&&null!==d&&void 0!==d&&d.longitude){const e={lat:d.latitude,lng:d.longitude};b(e),w(e),d.address&&j(d.address)}}),[d]),g?(0,a.jsx)("div",{style:{color:"#ff4444",fontSize:13,padding:"8px 0"},children:x("Failed to load Google Maps","\u0641\u0634\u0644 \u062a\u062d\u0645\u064a\u0644 \u062e\u0631\u0627\u0626\u0637 Google")}):(0,a.jsxs)("div",{style:{width:"100%",display:"flex",flexDirection:"column",gap:12},children:[(0,a.jsxs)("div",{style:{display:"flex",gap:10},children:[(0,a.jsxs)("button",{type:"button",onClick:P,disabled:C||!h,style:{flex:1,padding:"12px 14px",borderRadius:10,fontSize:13,fontWeight:600,cursor:C?"not-allowed":"pointer",border:`2px solid ${S}`,background:S,color:"#ffffff",display:"flex",alignItems:"center",justifyContent:"center",gap:8,opacity:C?.6:1,transition:"all 0.2s ease"},children:[(0,a.jsx)(r.hO$,{}),C?x("Locating...","\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u062f\u064a\u062f..."):x("My Location","\u0645\u0648\u0642\u0639\u064a")]}),(0,a.jsxs)("button",{type:"button",onClick:I,disabled:!h,style:{flex:1,padding:"12px 14px",borderRadius:10,fontSize:13,fontWeight:600,cursor:"pointer",border:`2px solid ${(null===p||void 0===p?void 0:p.borderColor)||"rgba(0, 0, 0, 0.1)"}`,background:(null===p||void 0===p?void 0:p.categoryUnActive)||"#ffffff",color:(null===p||void 0===p?void 0:p.popupTextColor)||"#00112b",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"all 0.2s ease"},children:[(0,a.jsx)(r.vq8,{}),x("Pick on Map","\u0627\u062e\u062a\u0631 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629")]})]}),d&&!m&&h&&(0,a.jsxs)("div",{style:{borderRadius:12,overflow:"hidden",border:`2px solid ${(null===p||void 0===p?void 0:p.borderColor)||"rgba(0,0,0,0.1)"}`,position:"relative"},children:[(0,a.jsx)(n.u6,{mapContainerStyle:l,center:{lat:d.latitude,lng:d.longitude},zoom:15,options:{draggable:!1,zoomControl:!1,scrollwheel:!1,disableDoubleClickZoom:!0,streetViewControl:!1,mapTypeControl:!1,fullscreenControl:!1},children:(0,a.jsx)(n.pH,{position:{lat:d.latitude,lng:d.longitude}})}),(0,a.jsxs)("div",{style:{padding:"10px 14px",background:(null===p||void 0===p?void 0:p.categoryUnActive)||"#f8f9fa",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[(0,a.jsxs)("div",{style:{flex:1},children:[(0,a.jsx)("div",{style:{fontSize:12,fontWeight:600,color:(null===p||void 0===p?void 0:p.popupTextColor)||"#00112b",marginBottom:2},children:x("Delivery Location","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644")}),(0,a.jsx)("div",{style:{fontSize:11,color:(null===p||void 0===p?void 0:p.popupTextColor)||"#666",lineHeight:1.4},children:d.address||`${d.latitude}, ${d.longitude}`})]}),(0,a.jsxs)("button",{type:"button",onClick:I,style:{padding:"6px 12px",borderRadius:8,border:`1.5px solid ${S}`,background:"transparent",color:S,fontSize:11,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:4,transition:"all 0.2s"},children:[(0,a.jsx)(r.uO9,{size:10}),x("Change","\u062a\u063a\u064a\u064a\u0631")]})]})]}),m&&h&&(0,a.jsxs)("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,zIndex:99999,background:"#fff",display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,a.jsxs)("div",{style:{padding:"12px 16px",background:"#fff",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid #eee",flexShrink:0},children:[(0,a.jsx)("h3",{style:{margin:0,fontSize:16,fontWeight:600},children:x("Select your location","\u062d\u062f\u062f \u0645\u0648\u0642\u0639\u0643")}),(0,a.jsx)("button",{type:"button",onClick:N,style:{background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#666",padding:4},children:(0,a.jsx)(r.QCr,{})})]}),(0,a.jsxs)("div",{style:{flex:1,position:"relative",minHeight:0},children:[(0,a.jsx)(n.u6,{mapContainerStyle:{width:"100%",height:"100%"},center:y,zoom:15,onClick:T,onLoad:B,options:{streetViewControl:!1,mapTypeControl:!1,fullscreenControl:!1,zoomControl:!0},children:v&&(0,a.jsx)(n.pH,{position:v,draggable:!0,onDragEnd:E})}),v&&(0,a.jsxs)("div",{style:{position:"absolute",bottom:80,left:"50%",transform:"translateX(-50%)",width:"90%",maxWidth:360,background:"#fff",borderRadius:14,boxShadow:"0 8px 32px rgba(0,0,0,0.2)",padding:14,display:"flex",flexDirection:"column",gap:10,zIndex:10},children:[$&&(0,a.jsxs)("div",{style:{fontSize:12,color:"#333",padding:"8px 10px",background:"#f5f5f5",borderRadius:8,display:"flex",alignItems:"flex-start",gap:8,lineHeight:1.4},children:[(0,a.jsx)(r.vq8,{style:{color:S,marginTop:2,flexShrink:0}}),(0,a.jsx)("span",{children:$})]}),(0,a.jsxs)("button",{type:"button",onClick:F,style:{width:"100%",padding:"14px",borderRadius:10,fontSize:15,fontWeight:700,cursor:"pointer",border:"none",background:S,color:"#ffffff",display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:`0 4px 16px ${S}50`},children:[(0,a.jsx)(r.CMH,{}),x("Confirm Location","\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639")]})]}),!v&&(0,a.jsx)("div",{style:{position:"absolute",bottom:30,left:"50%",transform:"translateX(-50%)",background:"#fff",borderRadius:10,boxShadow:"0 4px 16px rgba(0,0,0,0.15)",padding:"12px 20px",fontSize:13,color:"#666",whiteSpace:"nowrap"},children:x("Tap on the map to place a pin","\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629 \u0644\u0648\u0636\u0639 \u062f\u0628\u0648\u0633")})]})]}),A&&(0,a.jsx)("div",{style:{color:"#ff4444",fontSize:13},children:A}),c&&!d&&(0,a.jsx)("div",{style:{color:"#ff4444",fontSize:13},children:x("Please select a location","\u064a\u0631\u062c\u0649 \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639")})]})}},94707:(e,t,o)=>{"use strict";o.d(t,{A:()=>n,o:()=>r});var i=o(71481);const n=[{value:"star",label:"Star",Icon:i.gt3},{value:"truck",label:"Truck",Icon:i.dv1},{value:"check",label:"Check",Icon:i.CMH},{value:"heart",label:"Heart",Icon:i.Mbv},{value:"gift",label:"Gift",Icon:i.Wp},{value:"leaf",label:"Leaf",Icon:i.sHz},{value:"fire",label:"Fire",Icon:i.Itl},{value:"shield",label:"Shield",Icon:i.SMR},{value:"bolt",label:"Bolt",Icon:i.lHQ},{value:"award",label:"Award",Icon:i.Z0L},{value:"thumbsup",label:"Thumbs Up",Icon:i.gb0},{value:"rocket",label:"Rocket",Icon:i.uoG}];function r(e){const t=n.find((t=>t.value===(e||"").toLowerCase()));return t?t.Icon:i.gt3}},72454:(e,t,o)=>{"use strict";o.r(t),o.d(t,{default:()=>su});var i=o(82483),n=o(83279),r=o(41190),a=o(42751),l=o(22829);const s=r.Ay.div`
min-height: 100vh;
min-height: 100dvh;
width: 100%;
position: relative;
background-color: ${e=>e.theme.backgroundColor};
font-family: ${e=>`${e.theme.font||"system-ui"}, "Noto Kufi Arabic" !important`};
overflow: visible;
`,d=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
height: 100%;
position: relative;
padding-bottom: 70px; /* Space for bottom tab bar */
`,c=r.Ay.div`
    position: fixed;
    z-index: 4;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    backdrop-filter:${e=>e.showPopup?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
transition: all 1s ease-in-out;

    pointer-events: ${e=>e.showPopup?"auto":"none"}; /* while a popup is open, a tap outside it lands here and closes it */
`;r.Ay.div`
position: fixed;
bottom: 24px;
right: 20px;
width: 56px;
height: 56px;
background: ${e=>e.theme.mainColor||"#007bff"};
border-radius: 50%;
display: flex;
align-items: center;
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1);
justify-content: center;
color: white;
font-size: 22px;
cursor: pointer;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
z-index: 50;

&:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.15);
}

&:active {
  transform: scale(1.05);
  transition: all 0.15s ease;
}

@media (min-width: 768px) {
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  font-size: 24px;
}
`,r.Ay.div`
position: fixed;
bottom: 90px;
right: 20px;
width: 56px;
height: 56px;
background: ${e=>e.theme.mainColor||"#007bff"};
border-radius: 50%;
display: flex;
align-items: center;
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1);
justify-content: center;
color: white;
font-size: 22px;
cursor: pointer;
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
z-index: 50;

&:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.15);
}

&:active {
  transform: scale(1.05);
  transition: all 0.15s ease;
}

@media (min-width: 768px) {
  bottom: 100px;
  right: 30px;
  width: 60px;
  height: 60px;
  font-size: 24px;
}
`,r.Ay.div`
position: absolute;
left: -6px;
top: -6px;
min-width: 22px;
height: 22px;
border-radius: 12px;
font-size: 11px;
font-weight: 700;
display: flex;
align-items: center;
justify-content: center;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
color: ${e=>e.theme.textColor||"#ffffff"};
background: ${e=>e.theme.backgroundColor||"#ff4444"};
padding: 0 6px;
border: 2px solid ${e=>e.theme.mainColor||"#007bff"};
`,(0,r.Ay)(a.meu)`
transform: rotate(270deg);
width: 20px;
height: 20px;
`,(0,r.Ay)(l.vlb)`
width: 20px;
height: 20px;
`,r.Ay.div`
position: fixed;
height: 100vh;
width: 100%;
display: flex;
align-items: center;
justify-content: center;
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};
`,r.Ay.div`
  position: fixed;
  top: 20px;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  z-index: 10000;
  
  @media (min-width: 768px) {
    top: 30px;
    ${e=>"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
  }
`,r.Ay.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: none;
  box-shadow: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${e=>e.theme.mainColor||"#333333"};
  font-size: 18px;
  
  &:hover {
    transform: scale(1.1);
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
  
  &:active {
    transform: scale(1);
  }
  
  @media (min-width: 768px) {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
`;var p=o(27320);const u=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
background-color: ${e=>e.theme.backgroundColor};
`,x=(r.Ay.div`
width: 90%;
display: flex;
align-items: ${e=>"en"==e.activeLanuguage?"flex-start":"flex-end"};
flex-direction: column;
margin-top: 30px;
margin-bottom: 30px;
font-weight: 600;
color:${e=>e.theme.textColor}
`,r.Ay.div`
font-size: 27px;


`,r.Ay.div`
width: 90%;
max-width: 600px;
display: flex;
align-items: center;
margin: 25px auto 0;
color:${e=>e.theme.searchTextColor};
height: 48px;
border-radius: 12px;
overflow: visible;
position: relative;
flex-direction: row;
gap: 10px;

@media (min-width: 768px) {
  height: 52px;
  gap: 12px;
}
`),h=r.Ay.div`
flex: 1;
display: flex;
align-items: center;
color:${e=>e.theme.searchTextColor};
height: 100%;
border-radius: 12px;
overflow: hidden;
position: relative;
background: ${e=>e.theme.searchbackground||"#ffffff"};
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
transition: all 0.3s ease;

&:focus-within {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transform: translateY(-1px);
}
`,g=r.Ay.input`
width: 100%;
height: 100%;
background-color: ${e=>e.theme.searchbackground||"#ffffff"};
border: 1px solid rgba(0, 0, 0, 0.08);
outline: none;
padding-left: ${e=>"en"==e.activeLanguage?"48px":"0px"};
padding-right: ${e=>"en"==e.activeLanguage?"0px":"48px"};
color:${e=>e.theme.searchTextColor||"#333333"};
font-size: 15px;
transition: all 0.3s ease;

&::placeholder{
    color:${e=>e.theme.searchTextColor||"#999999"};
    opacity: 0.6;
}

&:focus {
  border-color: ${e=>e.theme.mainColor||"#007bff"}40;
}

@media (min-width: 768px) {
  font-size: 16px;
}
`,m=(0,r.Ay)(p.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"16px":null};
right: ${e=>"en"==e.activeLanguage?null:"16px"};
font-size: 20px;
color: ${e=>e.theme.searchTextColor||"#999999"};
z-index: 1;
`,f=(r.Ay.div`
width: 90%;
display: flex;
align-items: center;
justify-content: flex-start;
margin-top: 10px;
margin-left: 10px;

font-weight: 600;
color:${e=>e.theme.searchTextColor};
height: 40px;
font-size: 13px;

`,r.Ay.div`
height: 100%;
min-width: 56px;
font-size: 14px;
padding: 0 16px;
border-radius: 12px;
font-weight: 500;
gap: 6px;
flex-direction: row;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.theme.searchbackground||"#ffffff"};
color:${e=>e.theme.searchTextColor||"#333333"};
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
cursor: pointer;
transition: all 0.3s ease;
border: 1px solid rgba(0, 0, 0, 0.08);
margin-bottom: 20px;
&:hover {
  background-color: ${e=>e.theme.mainColor||"#007bff"}15;
  color: ${e=>e.theme.mainColor||"#007bff"};
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

&:active {
  transform: translateY(0);
  transition: all 0.15s ease;
}

@media (min-width: 768px) {
  min-width: 64px;
  padding: 0 18px;
  font-size: 15px;
}
`);(0,r.Ay)(l.LZ_)`
color: inherit;
font-size: 18px;
transition: transform 0.3s ease;

${f}:hover & {
  transform: scale(1.1);
}

@media (min-width: 768px) {
  font-size: 20px;
}
`;var v=o(35979),b=o(27470),y=o(1901);r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;

`,r.Ay.div`
  overflow: scroll;
  width: 90%;
  display: flex;
  align-items: center;
  position:relative;
  justify-content: center;
  flex-direction: column;
  gap: 4px;
  height: 100px;
  /* Hide scrollbar in WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar in Firefox */
  scrollbar-width: none;
  -ms-overflow-style: none; /* Hide scrollbar in IE and Edge */
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;
  /* transform: ${e=>`translateX(-${100*e.carouselPosition/4}%)`}; */
`,r.Ay.div`
  min-width: calc(100% / 4);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition:all 0.2s ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?e.theme.categoryactive:e.theme.categoryunactive};
  line-height: ${e=>"ar"==e.activeLanuguage?"1.5":"null"};
  font-size: 14px;
`,r.Ay.div`
  width:75%;
  height:100%;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.isAllItems?e.theme.mainColor:e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.isAllItems?e.theme.popupbuttonText:e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;

`,r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
background-color: black;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.isAllItems?e.theme.popupbuttonText:e.categoryId==e.activeCategory?e.theme.categoryActiveIcon:e.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;

`,r.Ay.img`
width:20px;
height:20px;

`,r.Ay.div`
 display: flex;
justify-content: center; 
flex:0.8;
width: 100%;
`,r.Ay.span`
    width: 92%;
    /* overflow: hidden;
    text-overflow: ellipsis; */
    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 12px;
    color: ${e=>e.isAllItems?e.theme.popupbuttonText:"inherit"};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,(0,r.Ay)(y.NaI)`
position: absolute;
font-size: 22px;
right: 0px;
color:${e=>e.theme.textColor};
@media (min-width: 1024px) {
        right: 20px;
    }
`,(0,r.Ay)(y.NaI)`
position: absolute;
font-size: 22px;
left: 0px;
color:${e=>e.theme.textColor};
rotate: calc(180deg);
@media (min-width: 1024px) {
        left: 20px;
    }
`;o(22139);var w=o(56723);r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,r.Ay.div`
  overflow: scroll;
  width: 90%;
  display: flex;
  align-items: center;
  position:relative;
  justify-content: center;
  flex-direction: column;
  gap: 4px;
  height: 40px;
  /* Hide scrollbar in WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar in Firefox */
  scrollbar-width: none;
  -ms-overflow-style: none; /* Hide scrollbar in IE and Edge */
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;

`,r.Ay.div`
  display: inline-flex;
  box-sizing: border-box;
  min-width: calc(100% / 4);
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition:all 0.2s ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?e.theme.categoryactive:e.theme.categoryunactive};
  line-height: ${e=>"ar"==e.activeLanuguage?"1.5":"null"};
  font-size: 14px;
  white-space: nowrap; /* Prevent wrapping of text */
  flex-shrink: 0; /* Prevent shrinking of the item */
  height: 100%;
  margin-left: ${e=>0!=e.index&&"8px"};

`,r.Ay.div`
  height:100%;
  width: 100%;

  border-radius: 50px;
  padding-left: 10px; /* Add padding to left and right */
  padding-right: 10px; /* Add padding to left and right */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.isAllItems?e.theme.mainColor:e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.isAllItems?e.theme.popupbuttonText:e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;

`,r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
background-color: black;
display: flex;
align-items: center;
justify-content: center;
background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveIcon:e.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;

`,r.Ay.img`
width:20px;
height:20px;

`,r.Ay.div`
 display: flex;
justify-content: center; 

width: auto;

`,r.Ay.span`

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 12px;
    color: ${e=>e.isAllItems?e.theme.popupbuttonText:"inherit"};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,(0,r.Ay)(y.NaI)`
position: absolute;
font-size: 22px;
right: 0px;
color:${e=>e.theme.textColor};
`;var $=o(93376),j=o(91965);function C(e){let{activeCategory:t,setactiveCategory:o,categories:i,setSearchText:n,searchText:r,setshowSidebar:a,showSidebar:l,carouselPosition:s,setcarouselPosition:d,popupHandler:c}=e;const{restaurantName:p}=(0,$.g)(),f=window.location.hostname.split(".")[0],v="menugic"!==f&&"localhost"!==f&&"www"!==f&&"api"!==f&&"staging-api"!==f?f:p,b=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[v].activeLanguage}));return(0,w.jsx)(u,{children:(0,w.jsx)(x,{children:(0,w.jsxs)(h,{children:[(0,w.jsx)(m,{activeLanguage:b}),(0,w.jsx)(g,{type:"text",activeLanguage:b,dir:"en"==b?"ltr":"rtl",placeholder:"en"==b?"Search Category":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{n(e.target.value)},value:r})]})})})}var k=o(99891),A=o(17123),L=o(11222);const z=r.Ay.div`
 width: 100%;
 padding-bottom: 20px;
 display: flex;
 justify-content: center;
 background-color: ${e=>e.theme.backgroundColor||"#f8f9fa"};
`,S=r.Ay.div`
 flex-wrap: wrap;
  display: flex;
  align-content: flex-start;
  width: 95%;
  min-height: 0vh;
  opacity: 1;
  transition:all 0.7s ease-in-out;
`,_=r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`,T=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
`,E=r.Ay.h3`
  margin: 0 auto;
  width: 95%;
  max-width: 600px;
  font-size: 19px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor};
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  letter-spacing: 0.3px;
  padding: 10px 14px;
  border-radius: 12px;
  background: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||e.theme.categoryUnActive};
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
`,P=(r.Ay.button`
  position: fixed;
  bottom: 25px;
  left: 20px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 0;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.18);
  z-index: 60;
  animation: gotoPulse 1.6s ease-in-out infinite;

  @keyframes gotoPulse {
    0% { opacity: 0.7; transform: scale(0.98); }
    50% { opacity: 1; transform: scale(1.05); }
    100% { opacity: 0.7; transform: scale(0.98); }
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`),I=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0 20px;
`,F=r.Ay.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.theme.mainColor};
  animation: pulse 0.8s ease-in-out infinite;

  @keyframes pulse {
    0% { opacity: 0.3; transform: scale(0.9); }
    50% { opacity: 1; transform: scale(1.1); }
    100% { opacity: 0.3; transform: scale(0.9); }
  }
`,N=(r.Ay.p`
  margin: 6px 0 0 0;
  font-size: 12px;
  color: ${e=>e.theme.textColor};
  opacity: 0.7;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`),B=r.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  background-color: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||"#fff"};
  border-radius: 12px;
  padding: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  align-items: center;
  min-height: 100px;
`,R=r.Ay.div`
  width: 80px;
  min-width: 80px;
  height: 80px;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.theme.categoryUnactive||"#f0f0f0"};
  
  img {
    width: 100%;
    height: 100%;
    object-fit: ${e=>e.$isLogoFallback?"none":"cover"};
  }
`,D=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,O=r.Ay.h4`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor||"#333"};
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`,M=r.Ay.div`
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  gap: 8px;
  flex-direction: ${e=>"ar"===e.activeLanguage?"row-reverse":"row"};
`,U=r.Ay.span`
  font-size: 14px;
  color: ${e=>e.theme.BoxPriceColor||e.theme.textColor||"#666"};
  text-decoration: line-through;
  opacity: 0.6;
`,q=r.Ay.button`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: ${e=>e.disabled?.5:1};
  pointer-events: ${e=>e.disabled?"none":"auto"};
  z-index: 1;
  transition: transform 0.2s ease, opacity 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`,W=r.Ay.div`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanguage?"auto":"8px"};
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${e=>e.theme.backgroundColor};
  color: ${e=>e.theme.mainColor};
  border: 0;
`,Y=r.Ay.div`
  position: relative;
  width: 100%;
`,H=r.Ay.div`
    width: ${e=>e.$isFeatured?"100%":"50%"};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
    @media (min-width: 768px) and (max-width: 1023px) {
        width: ${e=>e.$isFeatured?"100%":"33.333%"};
    }
    @media (min-width: 1024px) {
        width: ${e=>e.$isFeatured?"100%":"20%"};
    }
`,X=r.Ay.div`
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: ${e=>e.theme.BoxColor};
    border-radius: 20px;
    position: relative;

    //cjhange loadeeerr wrappperr and this oneee colorrrr

`,V=r.Ay.img`
  width: 90%;
  height: 100%;
  object-fit: ${e=>e.$isLogoFallback?"none":"cover"};
  border-radius: 10px;
  visibility: ${e=>e.imageLoaded?"visible":"hidden"};
`,K=r.Ay.div`
position: relative;
width:100%;
height: 20vh;
overflow: hidden;
margin-top: 10px;
display: flex;
justify-content: center;
border-radius: 10px;
@media (min-width: 1024px) {
  height: 30vh;
    }


`,Q=r.Ay.div`
width:90%;
display: flex;
justify-content: center;
flex-direction: column;
text-align: ${e=>"en"==e.activeLanuguage?"left":"right"};
position: relative;
align-items: ${e=>"en"==e.activeLanuguage?"flex-start":"flex-end"};
gap:5px;
height: 10vh;
margin-top: 5px;

`,J=r.Ay.span`
font-size: ${e=>e.fontSize};
font-weight: 500;
color:${e=>e.theme.BoxTextColor};

display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: 3em; /* Adjust based on line-height */
  line-height: 1.5em; /* Adjust based on your font size and design */



`,G=r.Ay.div`
  display: flex;
  flex-direction: ${e=>e.$isRtl?"row-reverse":"row"};
  gap: 5px;
  justify-content: ${e=>e.$isRtl?"flex-end":"flex-start"};
  text-align: ${e=>e.$isRtl?"right":"left"};
`,Z=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;
text-decoration:${e=>e.discounted?"line-through":"none"};


`,ee=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;

`,te=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,oe=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: #333; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${te} 1s linear infinite; /* Apply animation */
`,ie=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:91%;
height: 20vh;
border-radius: 10px;
overflow: hidden;
top: 10px;
  z-index: 3;
  background-color: ${e=>e.theme.categoryUnactive};

`,ne=r.Ay.div`
  position: absolute;
  top: 8px;
  right: 8px;
  left: auto;
  bottom: auto;
  z-index: 4;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  border-radius: 4px;
  line-height: 1.2;
`,re=r.Ay.div`
  position: absolute;
  top: 8px;
  left: 8px;
  right: auto;
  font-size: 11px;
  padding: 4px 8px;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #fff;
  border-radius: 4px;
  font-weight: 600;
  z-index: 2;
`,ae=r.Ay.button`
  position: absolute;
  bottom: 8px;
  left: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  right: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: rgba(255, 255, 255, 0.95);
  color: ${e=>e.$filled?"#e11d48":e.theme.BoxTextColor};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  transition: transform 0.2s ease, color 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);

  &:hover {
    transform: scale(1.08);
    color: ${e=>e.$filled?"#be123c":"#e11d48"};
  }

  &:active {
    transform: scale(0.95);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(225, 29, 72, 0.35);
  }

  svg {
    fill: none;
    stroke: currentColor;
  }
`,le=r.Ay.button`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: ${e=>e.disabled?.5:1};
  pointer-events: auto;
  z-index: 1;
  transition: transform 0.2s ease, opacity 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px ${e=>e.theme.mainColor}40;
  }
`,se=r.Ay.div`
  position: absolute;
  bottom: 8px;
  right: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  left: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${e=>e.theme.backgroundColor};
  color: ${e=>e.theme.mainColor};
  border: 0;
`;var de=o(42186),ce=o(88282),pe=o(18907),ue=o(58821),xe=o(86001),he=o(81132),ge=o(70268),me=o(71481),fe=o(73422),ve=o(81926),be=o(2200);const ye=o(34304),we=l.phF,$e=i.forwardRef(((e,t)=>{var o,n,r,a,l;let{plate:s,setactivePlate:d,activePlate:c,index:p,showPopup:u,setSearchParams:x,searchParams:h,activeCategoryId:g,categories:m,disableDetails:f,$isFeatured:b,onAddToCart:y,wishlistIds:C,onWishlistChange:k}=e;const{restaurantName:A}=(0,$.g)(),z=window.location.hostname.split(".")[0],S="menugic"!==z&&"localhost"!==z&&"www"!==z&&"api"!==z&&"staging-api"!==z?z:A,_=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[S]})),[T,E]=((0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[S].activeLanguage})),(0,i.useState)(!1)),P=(0,i.useRef)(null),I=(0,de.jE)(),F=(0,i.useCallback)((()=>{!f&&null!==s&&void 0!==s&&s.id&&I.prefetchQuery({queryKey:(0,ce.Nb)(s.id),queryFn:()=>(0,ce.oo)(s.id),staleTime:3e5})}),[f,null===s||void 0===s?void 0:s.id,I]),N=()=>{if(!new URLSearchParams(window.location.search).get("productId")&&null===c&&T&&!u){f||d(p);const o=new URLSearchParams(h);if(o.set("productId",null===s||void 0===s?void 0:s.id),"all-items"===g?o.set("categoryId","all-items"):g&&"all-items"!==g&&o.set("categoryId",g),x(o),window.history.pushState({},"",`?${o.toString()}`),null!==_&&void 0!==_&&_.id&&null!==s&&void 0!==s&&s.id){var e,t;const o="all-items"===g?s.category_id:g,i=(null===_||void 0===_||null===(e=_.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,ve.trackItemView)(_.id,s.id,o,i)}document.body.style.overflow="hidden"}},B=(0,j.wA)(),R=(0,ge.wU)(S),D=C&&"function"===typeof C.has&&C.has(s.id),O=(0,be.Q)(null===_||void 0===_?void 0:_.currency),M="all-items"===g?s.category_id:g,U=m.find((e=>e.id==M));let q;q=U&&0!==parseFloat(U.discount||0)?parseFloat(U.discount||0):parseFloat(s.discount||0);let W={};try{W="string"===typeof(null===_||void 0===_?void 0:_.features)?JSON.parse(_.features||"{}"):(null===_||void 0===_?void 0:_.features)||{}}catch(ye){W={}}const Y=Boolean(null===s||void 0===s?void 0:s.out_of_stock)||1===Number(null===s||void 0===s?void 0:s.out_of_stock),te=(0,v.Ah)(s,m||(null===_||void 0===_?void 0:_.categories)),$e=null!==(o=null===(n=s.images)||void 0===n?void 0:n.findIndex((e=>e.id===s.new_cover_id)))&&void 0!==o?o:-1,je=$e>=0&&(null===(r=s.images)||void 0===r||null===(a=r[$e])||void 0===a?void 0:a.url),Ce=null!==_&&void 0!==_&&_.logoURL?(0,ue.V)(_.logoURL):null,ke=je?(0,ue.V)(s.images[$e].url):Ce||"",Ae=!ye.isEmpty(null===s||void 0===s?void 0:s.form_json)&&!ye.isEmpty(JSON.parse((null===s||void 0===s?void 0:s.form_json)||"{}")),Le=!ye.isEmpty(null===U||void 0===U?void 0:U.form_json)&&!ye.isEmpty(JSON.parse((null===U||void 0===U?void 0:U.form_json)||"{}")),ze=Ae||Le,Se=(0,i.useCallback)((e=>{const t=document.getElementById("cart-tab-icon");if(!t)return;const o=(null===e||void 0===e?void 0:e.currentTarget)||(null===e||void 0===e?void 0:e.target),i=o?o.getBoundingClientRect():null,n=t.getBoundingClientRect();if(!i)return;const r=(null===_||void 0===_?void 0:_.mainColor)||(null===_||void 0===_?void 0:_.maincolor)||"#a6ce39",a=i.left+i.width/2,l=i.top+i.height/2,s=n.left+n.width/2,d=n.top+n.height/2,c=document.createElement("div");c.style.cssText=`\n        position: fixed;\n        left: ${a-14}px;\n        top: ${l-14}px;\n        width: 28px; height: 28px;\n        border-radius: 50%;\n        background: ${r};\n        box-shadow: 0 4px 15px ${r}88, 0 2px 6px rgba(0,0,0,0.3);\n        z-index: 99999;\n        pointer-events: none;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n      `,c.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>',document.body.appendChild(c);const p=document.createElement("div");p.style.cssText=`\n        position: fixed;\n        left: ${a-10}px;\n        top: ${l-10}px;\n        width: 20px; height: 20px;\n        border-radius: 50%;\n        background: ${r}55;\n        z-index: 99998;\n        pointer-events: none;\n      `,document.body.appendChild(p);const u=(a+s)/2+(a>s?60:-60),x=Math.min(l,d)-120,h=c.animate([{left:a-14+"px",top:l-14+"px",width:"28px",height:"28px",opacity:1,transform:"scale(1)"},{left:u-12+"px",top:x-12+"px",width:"24px",height:"24px",opacity:1,transform:"scale(1.1)",offset:.35},{left:s-8+"px",top:d-8+"px",width:"16px",height:"16px",opacity:.6,transform:"scale(0.6)"}],{duration:650,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"});p.animate([{left:a-10+"px",top:l-10+"px",width:"20px",height:"20px",opacity:.5},{left:u-8+"px",top:x-8+"px",width:"16px",height:"16px",opacity:.3,offset:.4},{left:s-4+"px",top:d-4+"px",width:"8px",height:"8px",opacity:0}],{duration:700,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"}),h.onfinish=()=>{c.remove(),p.remove();(t.closest("[data-tab]")||t.parentElement||t).animate([{transform:"scale(1)"},{transform:"scale(1.35)",offset:.25},{transform:"scale(0.85)",offset:.5},{transform:"scale(1.15)",offset:.75},{transform:"scale(1)"}],{duration:500,easing:"ease-out"})}}),[_]),_e=e=>{var t,o;e&&(e.preventDefault(),e.stopPropagation(),null!==(o=e.nativeEvent)&&void 0!==o&&o.stopImmediatePropagation&&e.nativeEvent.stopImmediatePropagation());if(W&&!1===W.cart)return;if(Y||te)return;if(!0===(null===(t=W)||void 0===t?void 0:t.quick_add_requires_options)&&ze)return void N();const i=parseFloat((null===s||void 0===s?void 0:s.en_price)||"0")*(1-parseFloat(q)/100);if(B((0,xe.bE)(S,s,1,{},i,"")),null!==_&&void 0!==_&&_.id&&null!==s&&void 0!==s&&s.id){var n,r;const e="all-items"===g?s.category_id:g,t=(null===_||void 0===_||null===(n=_.branches)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.id)||null;(0,ve.trackAddToCart)(_.id,s.id,e,1,t)}Se(e)};return(0,w.jsx)(H,{ref:P,"data-product-container":!0,index:p,activePlate:c,className:"lazy-load",$isFeatured:b,children:(0,w.jsxs)(X,{children:[(s.is_best_seller||s.isBestSeller)&&(0,w.jsx)(re,{activeLanuguage:null===_||void 0===_?void 0:_.activeLanguage,children:"en"===(null===_||void 0===_?void 0:_.activeLanguage)?"Bestseller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b"}),!T&&(0,w.jsx)(ie,{children:(0,w.jsx)(oe,{})}),(0,w.jsxs)(K,{onClick:N,onMouseEnter:F,onTouchStart:F,children:[s.new&&(0,w.jsx)(ne,{children:"en"===(null===_||void 0===_?void 0:_.activeLanguage)?"NEW !":"! \u062c\u062f\u064a\u062f"}),(0,w.jsx)(V,{ref:t,onLoad:()=>{E(!0)},src:ke,imageLoaded:T,$isLogoFallback:!je}),R&&(0,w.jsx)(ae,{type:"button",activeLanuguage:null===_||void 0===_?void 0:_.activeLanguage,$filled:D,title:"en"===(null===_||void 0===_?void 0:_.activeLanguage)?D?"Remove from wishlist":"Add to wishlist":D?"\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629":"\u0623\u0636\u0641 \u0644\u0644\u0645\u0641\u0636\u0644\u0629",onClick:e=>{var t;e&&(e.preventDefault(),e.stopPropagation(),null!==(t=e.nativeEvent)&&void 0!==t&&t.stopImmediatePropagation&&e.nativeEvent.stopImmediatePropagation());R&&null!==s&&void 0!==s&&s.id&&(async()=>{try{D?await L.A.delete((0,he.Vr)(s.id),{headers:{Authorization:`Bearer ${R}`}}):await L.A.post(he.Vb,{product_id:s.id},{headers:{Authorization:`Bearer ${R}`}}),null===k||void 0===k||k(),fe.oR.success("en"===(null===_||void 0===_?void 0:_.activeLanguage)?D?"Removed from wishlist":"Saved to wishlist":D?"\u0623\u064f\u0632\u064a\u0644\u062a \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629":"\u0623\u064f\u0636\u064a\u0641\u062a \u0625\u0644\u0649 \u0627\u0644\u0645\u0641\u0636\u0644\u0629")}catch{fe.oR.error("en"===(null===_||void 0===_?void 0:_.activeLanguage)?"Could not update wishlist":"\u062a\u0639\u0630\u0631 \u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0645\u0641\u0636\u0644\u0629")}})()},onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchStart:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:(0,w.jsx)(we,{size:18})})]}),(!1!==(null===(l=W)||void 0===l?void 0:l.cart)||te)&&(Y||te?(0,w.jsx)(se,{activeLanuguage:null===_||void 0===_?void 0:_.activeLanguage,children:te?(0,v.YO)(null===_||void 0===_?void 0:_.activeLanguage):"en"===(null===_||void 0===_?void 0:_.activeLanguage)?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,w.jsx)(le,{type:"button",onClick:_e,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),_e(e)},onTouchStart:e=>{e.stopPropagation()},onPointerDown:e=>{e.stopPropagation()},activeLanuguage:null===_||void 0===_?void 0:_.activeLanguage,title:"en"===(null===_||void 0===_?void 0:_.activeLanguage)?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,w.jsx)(me._xK,{size:12})})),(0,w.jsxs)(Q,{activeLanuguage:null===_||void 0===_?void 0:_.activeLanguage,children:[(0,w.jsx)(J,{fontSize:null===_||void 0===_?void 0:_.font_size,children:"en"===(null===_||void 0===_?void 0:_.activeLanguage)?s.en_name:s.ar_name}),!ye.isEmpty(s.en_price)&&(0,w.jsxs)(G,{$isRtl:"ar"===(null===_||void 0===_?void 0:_.activeLanguage),children:[(0,w.jsx)(Z,{discounted:0!=q,children:(0,pe.T)(parseFloat(s.en_price),O)}),(0,w.jsx)(ee,{children:0!=q&&(0,pe.T)(parseFloat(s.en_price)*(1-parseFloat(q)/100),O)})]})]})]})})})),je=$e;var Ce=o(10448),ke=o(34304),Ae=o.n(ke);const Le=r.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,ze=r.i7`
  0% {
    width: 0%;
    height: 2px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  35% {
    width: 92%;
    height: 2px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
  }
  65% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.98);
    border-radius: 20px;
    opacity: 1;
  }
  85% {
    transform: translate(-50%, -50%) scale(1.01);
  }
  100% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
`,Se=r.i7`
  0% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
  20% {
    transform: translate(-50%, -50%) scale(0.98);
    opacity: 0.95;
  }
  50% {
    width: 92%;
    height: 2px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
    opacity: 0.6;
  }
  80% {
    opacity: 0.3;
  }
  100% {
    width: 0%;
    height: 2px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 0px;
    opacity: 0;
  }
`,_e=r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?Le:"none"} 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transition: opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  /* Always capture clicks while mounted so closing doesn't let taps pass through to product grid (avoids reopen on 2nd close) */
  pointer-events: auto;
`,Te=r.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  max-height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  align-items: center;
  justify-content: flex-start;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
  padding-bottom: 0;
  overflow-y: ${e=>e.CloseAnimation?"auto":"hidden"};
  overflow-x: hidden;
  z-index: 300;
  border-radius: 24px;
  box-shadow: ${e=>e.CloseAnimation?"0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  display: flex;
  flex-direction: column;
  
  animation: ${e=>e.CloseAnimation?ze:Se} 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: forwards;
  
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  
  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||"#007bff"}40;
    border-radius: 10px;
    &:hover {
      background: ${e=>e.theme.mainColor||"#007bff"}60;
    }
  }
  
  @media (min-width: 768px) {
    width: 88%;
    max-width: 900px;
    height: calc(100vh - 60px);
    max-height: calc(100vh - 60px);
    border-radius: 28px;
    box-shadow: ${e=>e.CloseAnimation?"0 24px 80px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  }
  
  @media (min-width: 1024px) {
    width: 85%;
    max-width: 1000px;
    border-radius: 32px;
    box-shadow: ${e=>e.CloseAnimation?"0 32px 100px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  }
`,Ee=r.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,Pe=(r.i7`
 0% { 
    height:30vh;
    top:0px;
}

 100% { 
    height:70vh;
    top:80px;

    }
`,r.Ay.div`
  width: 100%;
  height: ${e=>e.squareDimension?"55vh":"70vh"};
  margin-top: 65px;
  padding: 10px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-x: hidden;
  overflow-y: visible;
  position: relative;
`),Ie=r.Ay.div`
  width: 85%;
  height: 100%;
  .swiper {
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: none !important;
  }
  .swiper-pagination {
    bottom: 8px;
  }
  .swiper-pagination-fraction {
    color: ${e=>e.theme.textColor||"#333"};
    font-size: 14px;
  }
`,Fe=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position: relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
`,Ne=r.Ay.div`
  height: 100%;
  width: 100%;
  min-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: top;
  flex-shrink: 0;
`,Be=r.Ay.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`,Re=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,De=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Re} 1s linear infinite; /* Apply animation */
`,Oe=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Me=r.Ay.img`
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  margin: 0 auto;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,Ue=(r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,(0,r.Ay)(Ce.m6W)`
  font-size: 14px;
  color: ${e=>e.theme.backgroundColor||"#ffffff"};
`),qe=(0,r.Ay)(Ce.m6W)`
  font-size: 26px;
  color: ${e=>e.theme.backgroundColor||"#fff"};
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  border-radius: 50%;
  padding: 8px;
  position:absolute;
  left:4%;
  top:45%;
  z-index:20;
  cursor: pointer;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    left:27%;
  }
`,We=(0,r.Ay)(Ce.OQo)`
  font-size: 26px;
  color: ${e=>e.theme.backgroundColor||"#fff"};
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  border-radius: 50%;
  padding: 8px;
  position:absolute;
  right:4%;
  top:45%;
  z-index:20;
  cursor: pointer;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    right:27%;
  }
`,Ye=r.Ay.div`
  position: sticky;
  top: 0;
  width: 100%;
  flex-shrink: 0;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  z-index: 301;
  background-color: ${e=>e.theme.backgroundColor||"#fff"};
  transition: opacity 0.4s ease-in-out;
  
  @media (min-width: 1024px) {
    padding: 20px 40px;
  }
`,He=r.Ay.h2`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0;
  text-align: center;
  flex: 1;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 20px;
  
  @media (min-width: 768px) {
    font-size: 22px;
    font-weight: 700;
  }
`,Xe=r.Ay.button`
  position: relative;
  z-index: 302;
  outline: none;
  border: 0;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  width: 27px;
  height: 27px;
  border-radius: 50%;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    opacity: 0.9;
  }
  
  &:active {
    transform: scale(0.95);
  }
`,Ve=(r.Ay.div`
  width: 100%;
  height: 90px;
  position: relative;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,r.i7`
 0% { 
    margin-top: -50px;
    opacity: 0;
}
50%{
  margin-top: -50px;
    opacity: 0;
}
 100% { 
    margin-top: 0px;
    opacity: 1;

}
`),Ke=(r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${Ve} 1s ease-in-out;
`,r.Ay.div`
  width:90%;
  /* height: ${e=>e.CloseAnimation?"45vh":"25vh"}; */
  height: ${e=>e.squareDimension?"45vh":"60vh"};

  border-radius:40px;
  margin-top: 80px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${Ee} 0.4s;
  @media (min-width: 1024px) {
    height: 70vh;
    }
  /* background-color: red; */
`,r.i7`
 0% { 
  margin-left: -70px;
  opacity: 0;
}
50%{
  margin-left: -70px;
  opacity: 0;
}
100% { 
  margin-left: 0;
  opacity: 1;
}
`),Qe=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Je=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${Ke} 0.8s ease-in-out;

`,Ge=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};; 
  flex-direction: column;
  /* align-items: center; */
  position: relative;
  margin-top: 20px;
  padding-bottom: 100px;
  color: ${e=>e.theme.textColor};
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
        width: 50%;
    }
    /* background-color: red; */
`,Ze=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-bottom: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid ${e=>e.theme.mainColor?`${e.theme.mainColor}18`:"rgba(0,0,0,0.06)"};
  flex-wrap: wrap;
  direction: ${e=>"en"===e.activeLanguage?"ltr":"rtl"};
`,et=r.Ay.span`
  font-size: clamp(1.3rem, 3.8vw, 1.55rem);
  font-weight: 700;
  letter-spacing: ${e=>"en"===e.activeLanguage?"0.02em":"0"};
  line-height: 1.35;
  text-align: ${e=>"en"===e.activeLanguage?"left":"right"};
  color: ${e=>e.theme.textColor};
  flex: 1;
  min-width: 0;
  margin: 0;
`,tt=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,ot=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.popupbackgroundColor};
  background: ${e=>e.theme.mainColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,it=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 12px;
  background: ${e=>e.theme.mainColor?`${e.theme.mainColor}14`:"rgba(0,0,0,0.06)"};
  border: 1px solid ${e=>e.theme.mainColor?`${e.theme.mainColor}28`:"rgba(0,0,0,0.08)"};
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
`,nt=r.Ay.span`
  font-size: clamp(0.9rem, 2.2vw, 1rem);
  font-weight: ${e=>e.discounted?"500":"600"};
  color: ${e=>e.discounted?e.theme.textColor?`${e.theme.textColor}88`:"rgba(0,0,0,0.45)":e.theme.mainColor||"inherit"};
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  letter-spacing: 0.02em;
`,rt=r.Ay.span`
  font-size: clamp(1.15rem, 3vw, 1.4rem);
  font-weight: 700;
  color: ${e=>e.theme.mainColor||"inherit"};
  letter-spacing: 0.03em;
`,at=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,lt=r.Ay.div`
  width: 100%;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${at} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};
  display: flex;
  padding-bottom: max(10px, env(safe-area-inset-bottom));
  padding-top: 16px;
  margin-top: 8px;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
    width: 50%;
  }
`,st=r.Ay.button`
  outline: none;
  border: 0;
  cursor: pointer;
  position: relative;
    width: 90%;
    border-radius: 10px;
    height: 40px;
  color: ${e=>e.theme.popupbuttonText};
  font-weight: 400;
  background-color: ${e=>e.theme.mainColor};
  font-size: 12px;
`,dt=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,ct=r.Ay.div`
  display: flex;
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};

`,pt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,ut=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,xt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,ht=(r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 27px;
  width: 27px;
  border-radius: 50%;
  position: relative;
  z-index: 302;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};
  flex-shrink: 0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (min-width: 1024px) {
    height: 30px;
    width: 30px;
    font-size: 16px;
  }
`),gt=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`,mt=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,ft=r.Ay.input`
background-color: transparent;
border: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.8)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.8)`)):o}};
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
&:focus{
  outline: none;
}
&::placeholder{
  color:${e=>e.theme.formColor};
  opacity: 0.5;
}
font-size: 13px;
color:${e=>e.theme.formColor};
width: 100%;
padding: 10px;
border-radius: 10px;

`,vt=r.Ay.button`
  position: absolute;
  bottom: 14px;
  right: 25px;
  z-index: 25;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  transition: transform 0.2s ease;
  &:active {
    transform: scale(0.9);
  }
`,bt=r.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0,0,0,0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
`,yt=r.Ay.button`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10000;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.15);
  color: #fff;
  font-size: 22px;
  cursor: pointer;
  backdrop-filter: blur(4px);
`,wt=r.Ay.img`
  max-width: none;
  max-height: none;
  transform-origin: center center;
  transform: ${e=>`scale(${e.$scale}) translate(${e.$translateX}px, ${e.$translateY}px)`};
  transition: ${e=>e.$dragging?"none":"transform 0.2s ease"};
  user-select: none;
  -webkit-user-drag: none;
  width: 100vw;
  height: auto;
  object-fit: contain;
`;var $t=o(88620),jt=o(57526);o(44014),o(70045),o(5084);const Ct=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  flex-direction: column;
`,kt=r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
`,At=r.Ay.div`
  width: 15px;
  height: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 0;
  top: 0;
  transition: transform 0.4s ease-in-out;
  transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,Lt=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,zt=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,St=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,_t=r.Ay.div`
  margin-top: 20px;
  font-size: 12px;
  color: ${e=>e.theme.mainColor};
  position: relative;
  width: 60px;
  display: flex;
  align-items: center;
`,Tt=r.Ay.span`
position: absolute;
left: 0;

`,Et=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Pt=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${Et}  linear infinite ;
    position: absolute;
`;function It(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,w.jsxs)(Ct,{CloseAnimation:i,children:[(0,w.jsxs)(kt,{children:[(0,w.jsx)(At,{carouselIndex:t,children:(0,w.jsx)(Lt,{})}),o.map((e=>(0,w.jsx)(zt,{children:(0,w.jsx)(St,{})})))]}),!n&&(0,w.jsxs)(_t,{children:[(0,w.jsx)(Tt,{children:"Swipe"}),(0,w.jsx)(Pt,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const Ft=r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,Nt=(r.Ay.label`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  input[type="checkbox"] {
    margin-right: 8px;
    accent-color: ${e=>e.theme.mainColor}; /* Change this color to your desired checkbox color */
  }
`,r.Ay.select`
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  color: ${e=>e.theme.backgroundColor};
  background-color: ${e=>e.theme.mainColor};
  &:active{
    outline: none;
    border: 0px;

  }
  `,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,r.Ay.label`
  display: flex;
  align-items: center;
  input[type="radio"] {
    margin-right: 8px;
    accent-color:${e=>e.theme.mainColor}; /* Change this color to your desired radio button color */
  }
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ae().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),Bt=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,Rt=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Dt=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(Ae().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.1)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.1)`)):t}};
  font-size:10px;

`,Ot=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Mt=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 8px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);var Ut=o(41235);function qt(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,w.jsxs)(Nt,{index:r,children:[(0,w.jsx)(Ft,{children:t.label}),t.values.map((e=>(0,w.jsxs)(Rt,{children:[s.some((t=>t===e.label))?(0,w.jsx)(Ot,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,w.jsx)(Ut.RXm,{size:"15px"})}):(0,w.jsx)(Dt,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,w.jsx)(me.OiG,{})}),(0,w.jsx)(Bt,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(Mt,{children:"This field is required"}):null)]});var c}const Wt=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 10px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ae().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Yt=r.Ay.div`
  padding: 7px;
  background: #f0f0f0;
  border: 1px solid #ccc;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 4px;
  background-color:transparent;
  color:${e=>e.theme.formColor};
  width: 70%;
  border: 1px solid ${e=>e.theme.formColor};

font-size: 13px;
`,Ht=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Xt=r.Ay.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  border-radius: 4px;
  overflow-y: auto;
  z-index: 1000;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: ${e=>e.isOpen?"200px":"0px"};
  transition: 0.2s all ease-in-out;
  background-color:${e=>e.theme.mainColor};
  color:${e=>e.theme.popupbuttonText};
  width: 70%;

`,Vt=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Kt=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Qt=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Jt=r.Ay.div`
  display: flex;
  justify-content: center;
  width: 90%;
  align-items: center;
  border-radius:30px;
  border: 1px solid ${e=>e.theme.mainColor};
  background-color: ${e=>e.selected?e.theme.mainColor:"transparent"};
  font-size: 12px;
  color: ${e=>e.selected?e.theme.popupbackgroundColor:e.theme.formColor};
  height: 40px;
  text-align: center;
  padding: 3px;
  margin-top: 10px;
`,Gt=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.formColor};
  margin-bottom: 5px;
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 12px;
  font-size: 10px;

`);function Zt(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;console.log(s),console.log(d);const[c,p]=(0,i.useState)(!1),[u,x]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),h=(0,i.useRef)(null),g=e=>{x(e.label),p(!1),r(o.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,w.jsxs)(Wt,{ref:h,index:l,children:[(0,w.jsx)(Ft,{children:o.label}),o.data.values.length>8?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(Yt,{onClick:()=>p((e=>!e)),children:[u||a,(0,w.jsx)(Ht,{className:c?"up":"",children:"\u25bc"})]}),(0,w.jsx)(Xt,{isOpen:c,children:o.data.values.map(((e,t)=>(0,w.jsx)(Vt,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Kt,{children:o.data.values.map(((e,t)=>(0,w.jsx)(Qt,{children:(0,w.jsx)(Jt,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,w.jsx)(Gt,{children:"This field is required"}):null)]});var f}const eo=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ae().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,to=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,oo=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,io=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,no=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,ro=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function ao(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,w.jsxs)(eo,{index:r,children:[(0,w.jsx)(Ft,{children:t.label}),t.values.map((e=>(0,w.jsxs)(oo,{children:[(0,w.jsx)(io,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,w.jsx)(no,{selected:s.label==e.label})}),(0,w.jsx)(to,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(ro,{children:"This field is required"}):null)]});var c}function lo(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,finalDiscount:l,formErrors:s}=e;(0,i.useEffect)((()=>{c(r)}),[r]);const d=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,w.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return console.log(e.key),(0,w.jsx)(qt,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"select":return console.log(e.key),(0,w.jsx)(Zt,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"radio":return(0,w.jsx)(ao,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});default:return null}})(e,t)))})}var so=o(59162),co=o(5633),po=o(73556),uo=(o(20965),o(16104));const xo=o(34304);function ho(e){var t,o,n,r,a,s,d,c,p,u,x,h,g,m,f,b;let{activePlate:C,setactivePlate:k,menu:A,plates:L,productPositions:z,categories:S,activeCategoryId:_,setSearchParams:T,searchParams:E}=e;const{restaurantName:P}=(0,$.g)(),I=window.location.hostname.split(".")[0],F="menugic"!==I&&"localhost"!==I&&"www"!==I&&"api"!==I&&"staging-api"!==I?I:P,N=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[F]})),B=S.find((e=>e.id==_)),{response:R}=(0,uo.$)({productId:null===(t=L[C])||void 0===t?void 0:t.id});(0,i.useEffect)((()=>{var e;let t=null;var o,i;xo.isEmpty(null===(e=L[C])||void 0===e?void 0:e.form_json)||(t=xo.isEmpty(JSON.parse(null===(o=L[C])||void 0===o?void 0:o.form_json))?null===B||void 0===B?void 0:B.form_json:null===(i=L[C])||void 0===i?void 0:i.form_json);if(xo.isEmpty(t))O({});else{var n;const e=JSON.parse(t);if(O(e),2===(null===e||void 0===e?void 0:e.version)&&(null===e||void 0===e||null===(n=e.sizes)||void 0===n?void 0:n.length)>0){var r;const t=parseFloat(null===(r=L[C])||void 0===r?void 0:r.en_price)||0,o=e.sizes.find((e=>"absolute"===e.priceMode&&Number(e.priceModifier)===t));ee((()=>({...(0,po.KE)(),sizeId:o?o.id:e.sizes[0].id})))}}}),[N.activeLanguage]),(0,i.useEffect)((()=>{var e;if(null!==(e=L[C])&&void 0!==e&&e.id&&null!==N&&void 0!==N&&N.id){var t,o;const e=(null===N||void 0===N||null===(t=N.branches)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.id)||null;(0,ve.trackItemView)(N.id,L[C].id,L[C].category_id,e)}}),[C,L,null===N||void 0===N?void 0:N.id]);const[D,O]=(0,i.useState)({}),[M,U]=(0,i.useState)(!1),[q,W]=(0,i.useState)(1),[Y,H]=(0,i.useState)({x:0,y:0}),[X,V]=(0,i.useState)(!1),K=(0,i.useRef)(null),Q=(0,i.useRef)(null),J=e=>{e.stopPropagation(),W(1),H({x:0,y:0}),U(!0)},G=()=>{U(!1)},[Z,ee]=(0,i.useState)({}),[te,oe]=(0,i.useState)({}),ie=(0,j.wA)(),[ne,re]=(0,i.useState)(1),[ae,le]=(0,i.useState)(!1);let se;se=0===parseFloat(B.discount)?parseFloat(L[C].discount):parseFloat(B.discount);const de=(null===(o=L[C])||void 0===o?void 0:o.en_price)||"0",ce=de.includes(".")?parseFloat(de).toFixed(2):parseFloat(de).toFixed(0),[he,ge]=(0,i.useState)(ce),[ye,we]=(0,i.useState)(""),$e=e=>{ge(e)},[je,Ce]=(0,i.useState)(!0),[ke,Ae]=(0,i.useState)(0),Le=450,ze=(0,i.useRef)(!1);(0,i.useEffect)((()=>(document.body.style.overflow=je?"hidden":"auto",()=>{document.body.style.overflow="auto"})),[je]);const Se=e=>{if(e&&(e.preventDefault(),e.stopPropagation()),ze.current)return;ze.current=!0,k(null),Ce(!1);const t=new URLSearchParams(E);t.delete("productId"),_&&!t.get("categoryId")&&t.set("categoryId",_),window.history.replaceState({},"",`?${t.toString()}`),T(t),setTimeout((()=>{document.body.style.overflow="auto",ze.current=!1}),Le)},[Ee,Re]=(0,i.useState)(!1),Ve=()=>{le(!0),Ae(ke+1)},Ke=()=>{le(!0),Ae(ke-1)},at=(0,i.useRef)(null),Ct=(0,i.useRef)(null),[kt,At]=(0,i.useState)(null);(0,i.useEffect)((()=>{const e=()=>{k(null);const e=new URLSearchParams(E);e.delete("productId"),_&&!e.get("categoryId")&&e.set("categoryId",_),T(e),Ce(!1),setTimeout((()=>{document.body.style.overflow="auto"}),Le)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[_,E,T,k,Le]);const Lt=2===(null===D||void 0===D?void 0:D.version)&&Array.isArray(null===D||void 0===D?void 0:D.sizes);const zt=null!==N&&void 0!==N&&N.logoURL?(0,ue.V)(N.logoURL):null;let St=[...null!==(n=null===(r=L[C])||void 0===r?void 0:r.images)&&void 0!==n?n:[]];0===St.length&&zt&&(St=[{id:"fallback-logo",url:N.logoURL,isFallback:!0}]);const _t=St.findIndex((e=>{var t;return e.id===(null===(t=L[C])||void 0===t?void 0:t.new_cover_id)}));if(_t>0){const[e]=St.splice(_t,1);St.unshift(e)}const[Tt,Et]=(0,i.useState)({}),Pt=e=>{Et((t=>({...t,[e]:!0})))},Ft="en"===(null===N||void 0===N?void 0:N.activeLanguage)?null===(a=L[C])||void 0===a?void 0:a.en_description:null===(s=L[C])||void 0===s?void 0:s.ar_description,Nt=Ft?Ft.replace(/<br\s*\/?>/gi,""):"",Bt=(0,be.Q)(null===N||void 0===N?void 0:N.currency);let Rt=JSON.parse(N.features);const Dt=Boolean(null===(d=L[C])||void 0===d?void 0:d.out_of_stock)||1===Number(null===(c=L[C])||void 0===c?void 0:c.out_of_stock),Ot=(0,v.Ah)(L[C],S||(null===N||void 0===N?void 0:N.categories)),Mt=B?"en"===(null===N||void 0===N?void 0:N.activeLanguage)?B.en_category:B.ar_category:"",qt=(null===N||void 0===N?void 0:N.product_details_carousel_style)||"normal";return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(_e,{CloseAnimation:je,onClick:Se}),(0,w.jsxs)(Te,{CloseAnimation:je,children:[(0,w.jsxs)(Ye,{CloseAnimation:je,children:[(0,w.jsx)(Xe,{onClick:Se,CloseAnimation:je,children:(0,w.jsx)(Ue,{})}),(0,w.jsx)(He,{activeLanguage:null===N||void 0===N?void 0:N.activeLanguage,children:Mt}),(0,w.jsx)(ht,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),Re(!0),setTimeout((()=>{Re(!1)}),4e3)},CloseAnimation:je,children:Ee?(0,w.jsx)(Ut.RXm,{}):(0,w.jsx)(me.zU_,{})})]}),(0,w.jsx)(Pe,{squareDimension:null===(p=L[C])||void 0===p?void 0:p.square_dimension,CloseAnimation:je,children:1===St.length?(0,w.jsx)(Fe,{ref:at,carouselIndex:0,children:(0,w.jsx)(Ne,{children:(0,w.jsxs)(Be,{children:[!Tt[0]&&(0,w.jsx)(Oe,{children:(0,w.jsx)(De,{})}),(0,w.jsx)(Me,{src:null!==(u=St[0])&&void 0!==u&&u.url?(0,ue.V)(St[0].url):zt||"",onLoad:()=>Pt(0),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Tt[0],alt:"Image 0"}),(0,w.jsx)(vt,{onClick:J,children:(0,w.jsx)(y.gff,{})})]})})}):"normal"===qt?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(qe,{CloseAnimation:je,onClick:()=>{le(!0),0!==ke&&Ke()}}),(0,w.jsx)(We,{CloseAnimation:je,onClick:()=>{le(!0),St.length>ke+1&&Ve()}}),(0,w.jsx)(Fe,{carouselIndex:ke,ref:at,onTouchStart:e=>{At(e.touches[0].clientX)},onTouchMove:e=>{if(kt){const n=e.touches[0].clientX-kt;if(n>5)0!==ke&&Ke();else if(n<-5){var t,o,i;(null!==(t=null===(o=L[C])||void 0===o||null===(i=o.images)||void 0===i?void 0:i.length)&&void 0!==t?t:0)>ke+1&&Ve()}At(null)}},children:St.map(((e,t)=>(0,w.jsx)(Ne,{children:(0,w.jsxs)(Be,{children:[!Tt[t]&&(0,w.jsx)(Oe,{children:(0,w.jsx)(De,{})}),(0,w.jsx)(Me,{src:Tt[t]||t===ke?e.url?(0,ue.V)(e.url):zt||"":"",onLoad:()=>Pt(t),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Tt[t],alt:`Image ${t}`}),t===ke&&(0,w.jsx)(vt,{onClick:J,children:(0,w.jsx)(y.gff,{})})]})},e.id||t)))})]}):"effect-cards"===qt?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(qe,{CloseAnimation:je,onClick:()=>{var e;le(!0),null===(e=Ct.current)||void 0===e||e.slidePrev()}}),(0,w.jsx)(Ie,{$closeAnimation:je,children:(0,w.jsx)($t.RC,{onSwiper:e=>{Ct.current=e},onSlideChange:e=>{Ae(e.realIndex),le(!0)},modules:[jt.ZD],effect:"cards",grabCursor:!0,className:"product-details-swiper",initialSlide:0,children:St.map(((e,t)=>(0,w.jsx)($t.qr,{children:(0,w.jsxs)(Be,{children:[!Tt[t]&&(0,w.jsx)(Oe,{children:(0,w.jsx)(De,{})}),(0,w.jsx)(Me,{$cardSlide:!0,src:Tt[t]||t===ke?e.url?(0,ue.V)(e.url):zt||"":"",onLoad:()=>Pt(t),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Tt[t],alt:`Image ${t}`}),t===ke&&(0,w.jsx)(vt,{onClick:J,children:(0,w.jsx)(y.gff,{})})]})},e.id||t)))},null===(x=L[C])||void 0===x?void 0:x.id)}),(0,w.jsx)(We,{CloseAnimation:je,onClick:()=>{var e;le(!0),null===(e=Ct.current)||void 0===e||e.slideNext()}})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ie,{$closeAnimation:je,$paginationFraction:!0,children:(0,w.jsx)($t.RC,{onSwiper:e=>{Ct.current=e},onSlideChange:e=>{Ae(e.realIndex),le(!0)},modules:[jt.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:St.map(((e,t)=>(0,w.jsx)($t.qr,{children:(0,w.jsxs)(Be,{children:[!Tt[t]&&(0,w.jsx)(Oe,{children:(0,w.jsx)(De,{})}),(0,w.jsx)(Me,{$cardSlide:!0,src:Tt[t]||t===ke?e.url?(0,ue.V)(e.url):zt||"":"",onLoad:()=>Pt(t),onError:e=>{zt&&e.target.src!==zt&&(e.target.src=zt)},CloseAnimation:je,Loaded:Tt[t],alt:`Image ${t}`}),t===ke&&(0,w.jsx)(vt,{onClick:J,children:(0,w.jsx)(y.gff,{})})]})},e.id||t)))},null===(h=L[C])||void 0===h?void 0:h.id)})})}),1!==St.length&&(0,w.jsx)(It,{images:St,carouselIndex:ke,CloseAnimation:je,carouselSwiped:ae}),(0,w.jsx)(Qe,{children:(0,w.jsx)(Je,{children:(0,w.jsxs)(Ge,{CloseAnimation:je,activeLanguage:N.activeLanguage,children:[(0,w.jsxs)(Ze,{activeLanguage:N.activeLanguage,children:[(0,w.jsx)(et,{activeLanguage:N.activeLanguage,children:"en"==N.activeLanguage?null===(g=L[C])||void 0===g?void 0:g.en_name:null===(m=L[C])||void 0===m?void 0:m.ar_name}),!xo.isEmpty(null===(f=L[C])||void 0===f?void 0:f.en_price)&&(0,w.jsxs)(it,{children:[(0,w.jsx)(nt,{activeLanguage:N.activeLanguage,discounted:0!=se,children:(0,pe.T)(he,Bt)}),0!=se&&(0,w.jsx)(rt,{activeLanguage:N.activeLanguage,children:(0,pe.T)(he*(1-parseFloat(se)/100),Bt)})]})]}),!xo.isEmpty(Nt)&&(0,w.jsx)(tt,{activeLanguage:N.activeLanguage,dangerouslySetInnerHTML:{__html:Nt}}),(Dt||Ot)&&(0,w.jsx)(ot,{children:Ot?(0,v.YO)(N.activeLanguage):"en"===N.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,w.jsx)(co.A,{macros:null===(b=L[C])||void 0===b?void 0:b.macros,activeLanguage:null===N||void 0===N?void 0:N.activeLanguage}),Lt&&(0,w.jsx)(so.A,{options:D,formData:Z,setFormData:ee,formErrors:te,activeLanguage:N.activeLanguage,basePrice:ce,onPriceChange:$e}),!Lt&&(null===D||void 0===D?void 0:D.components)&&(0,w.jsx)(lo,{formSchema:D,onPriceChange:$e,formData:Z,setFormData:ee,basePrice:ce,formErrors:te}),(0,w.jsxs)(gt,{activeLanguage:N.activeLanguage,children:[(0,w.jsx)(mt,{children:"en"==N.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,w.jsx)(ft,{activeLanguage:N.activeLanguage,onChange:e=>we(e.target.value),placeholder:"en"==N.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),(null===Rt||void 0===Rt?void 0:Rt.cart)&&!Dt&&!Ot&&(0,w.jsxs)(lt,{CloseAnimation:je,children:[(0,w.jsxs)(ct,{CloseAnimation:je,children:[(0,w.jsx)(pt,{onClick:()=>{re(ne+1)},children:"+"}),(0,w.jsx)(xt,{children:ne}),(0,w.jsx)(ut,{onClick:()=>{ne>1&&re(ne-1)},children:"-"})]}),(0,w.jsxs)(st,{onClick:()=>{var e;if(Ot)return;if(Lt){var t;const e={};if((null===(t=D.sizes)||void 0===t?void 0:t.length)>0&&(null===Z||void 0===Z||!Z.sizeId)&&(e.size="Please select a size."),Object.keys(e).length>0)return void oe(e)}else if("{}"!==JSON.stringify(D)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(D,Z);if(Object.keys(e).length>0)return void oe(e)}let o=he*(1-parseFloat(se)/100);if(ze.current||(ze.current=!0,Ce(!1),k(null),setTimeout((()=>{document.body.style.overflow="auto",ze.current=!1}),Le)),ie((0,xe.bE)(F,L[C],ne,Z,o,ye)),null!==N&&void 0!==N&&N.id&&null!==(e=L[C])&&void 0!==e&&e.id){var i,n;const e=(null===N||void 0===N||null===(i=N.branches)||void 0===i||null===(n=i[0])||void 0===n?void 0:n.id)||null;(0,ve.trackAddToCart)(N.id,L[C].id,L[C].category_id,ne,e)}fe.oR.success("en"===(null===N||void 0===N?void 0:N.activeLanguage)?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629"),re(1),oe({})},children:["en"==N.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,w.jsx)(dt,{children:(0,pe.T)(ne*(he*(1-parseFloat(se)/100)),Bt)})]})]}),(null===Rt||void 0===Rt?void 0:Rt.cart)&&Ot&&(0,w.jsx)(lt,{CloseAnimation:je,children:(0,w.jsx)(st,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,v.YO)(N.activeLanguage)})})]}),M&&(0,w.jsxs)(bt,{onClick:G,onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;Q.current=Math.hypot(t,o)}else 1===e.touches.length&&(V(!0),K.current={x:e.touches[0].clientX,y:e.touches[0].clientY})},onTouchMove:e=>{if(2===e.touches.length&&Q.current){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o),n=i/Q.current;W((e=>Math.min(Math.max(e*n,1),5))),Q.current=i}else if(1===e.touches.length&&X&&q>1){const t=e.touches[0],o=t.clientX-K.current.x,i=t.clientY-K.current.y;H((e=>({x:e.x+o/q,y:e.y+i/q}))),K.current={x:t.clientX,y:t.clientY}}},onTouchEnd:()=>{V(!1),Q.current=null,K.current=null},children:[(0,w.jsx)(yt,{onClick:G,children:(0,w.jsx)(l.$8F,{})}),(0,w.jsx)(wt,{src:(()=>{const e=St[ke];return e&&e.url?(0,ue.V)(e.url):zt||""})(),alt:"Zoomed",$scale:q,$translateX:Y.x,$translateY:Y.y,$dragging:X,onClick:e=>e.stopPropagation(),onDoubleClick:()=>{q>1?(W(1),H({x:0,y:0})):W(2.5)}})]})]})}var go=o(9328),mo=o(32415);const fo=o(34304);function vo(e){var t,n,r;let{menu:a,activeCategory:l,showPopup:s,searchText:d,carouselPosition:c,setcarouselPosition:p,setactiveCategory:u,categories:x,onAddToCart:h}=e;const[g,m]=(0,i.useState)(null),[f,y]=(0,k.ok)(),{restaurantName:C}=(0,$.g)(),A=window.location.hostname.split(".")[0],H="menugic"!==A&&"localhost"!==A&&"www"!==A&&"api"!==A&&"staging-api"!==A?A:C,X=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[H].activeLanguage})),V=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[H]})),K=(0,j.wA)(),[Q,J]=(0,i.useState)((()=>new Set)),G=(0,i.useCallback)((async()=>{const e=(0,ge.wU)(H);if(e)try{const{data:t}=await L.A.get(he.Vb,{headers:{Authorization:`Bearer ${e}`}}),o=(Array.isArray(t)?t:[]).map((e=>e.id));J(new Set(o))}catch{J(new Set)}else J(new Set)}),[H]);(0,i.useEffect)((()=>{G()}),[G]),(0,i.useEffect)((()=>{const e=e=>{var t;null!==e&&void 0!==e&&null!==(t=e.detail)&&void 0!==t&&t.restaurantName&&e.detail.restaurantName!==H||G()};return window.addEventListener("menugic-customer-auth",e),()=>window.removeEventListener("menugic-customer-auth",e)}),[H,G]);const[Z,ee]=(0,i.useState)([]),[te,oe]=(0,i.useState)([]),ie=(0,i.useRef)(),ne=(0,i.useRef)(),re=(0,de.jE)(),ae=(0,i.useCallback)((e=>{e&&re.prefetchQuery({queryKey:(0,ce.Nb)(e),queryFn:()=>(0,ce.oo)(e),staleTime:3e5})}),[re]),le="all-items"===l,se=l&&!le?String(l):null,ve=(null===V||void 0===V?void 0:V.all_items_style)||"grid",{data:ye,fetchNextPage:we,hasNextPage:$e,isFetchingNextPage:Ce}=(0,go.w)(se),{data:ke,fetchNextPage:Ae,hasNextPage:Le,isFetchingNextPage:ze}=(0,mo.u)(le?null===V||void 0===V?void 0:V.id:null),Se=(null===ke||void 0===ke||null===(t=ke.pages)||void 0===t?void 0:t.flat())||[],_e=()=>{const e=null===te||void 0===te?void 0:te.map((e=>{if(e.current){var t;const o=null===(t=e.current)||void 0===t?void 0:t.getBoundingClientRect();return{x:o.left,y:o.top,width:o.width}}return null}));ee(e)};(0,i.useEffect)((()=>{_e()}),[te]),(0,i.useEffect)((()=>{var e;if(a&&null!==l&&(null===ye||void 0===ye||null===(e=ye.pages)||void 0===e?void 0:e.flat().length)>0){var t,o;const e=null===ye||void 0===ye||null===(t=ye.pages)||void 0===t||null===(o=t.flat())||void 0===o?void 0:o.filter((e=>e["en"===X?"en_name":"ar_name"].toLowerCase().includes(d.toLowerCase()))).map((()=>i.createRef()));oe(e)}}),[a,l,d,ye]),(0,i.useEffect)((()=>{const e=()=>{_e()};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[te]),(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e[0].isIntersecting&&$e&&!Ce&&we()}),{threshold:.1});return ie.current&&e.observe(ie.current),()=>{ie.current&&e.unobserve(ie.current)}}),[$e,Ce,we]),(0,i.useEffect)((()=>{if(!le)return;let e,t;return t=setTimeout((()=>{e=new IntersectionObserver((e=>{e[0].isIntersecting&&Le&&!ze&&Ae()}),{threshold:.2}),ne.current&&e.observe(ne.current)}),100),()=>{clearTimeout(t),e&&ne.current&&e.unobserve(ne.current)}}),[Ae,Le,le,ze,Se]);const Te=(null===ye||void 0===ye||null===(n=ye.pages)||void 0===n||null===(r=n.flat())||void 0===r?void 0:r.filter((e=>!(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))&&e["en"===X?"en_name":"ar_name"].toLowerCase().includes(d.toLowerCase()))))||[],Ee=i.useMemo((()=>{if(!le)return[];return(x||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((e=>{const t=Se.filter((t=>{if(Boolean(null===t||void 0===t?void 0:t.hide)||1===Number(null===t||void 0===t?void 0:t.hide))return!1;if(t.category_id!=e.id)return!1;const o=t["en"===X?"en_name":"ar_name"]||"";return!d||function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").toLowerCase().includes(d.toLowerCase())}(o)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:e,items:t}})).filter((e=>e.items.length>0))}),[X,Se,x,le,d]);console.log(Te);const[Pe,Ie]=(0,i.useState)(c),[Fe,Ne]=(0,i.useState)(!1),[Be,Re]=(0,i.useState)(x.length<4?3:4);(0,i.useRef)(0),(0,i.useRef)(0);return(0,i.useEffect)((()=>{Ie(x.findIndex((e=>e.id==l)))}),[l]),(0,i.useEffect)((()=>{le&&m(null)}),[le]),(0,i.useEffect)((()=>{f.get("productId")||m(null)}),[f]),(0,w.jsx)(z,{activeCategory:l,children:le?(0,w.jsxs)(_,{children:[Ee.map((e=>(0,w.jsxs)(T,{children:[(0,w.jsxs)(E,{activeLanguage:X,children:["en"===X?e.category.en_category:e.category.ar_category,(0,v.$1)(e.category)&&(0,w.jsx)(b.MV,{lang:X,style:{marginInlineStart:8}})]}),"list"===ve?(0,w.jsx)(N,{children:e.items.map(((e,t)=>{var i,n,r,a;const s=x.find((t=>t.id==e.category_id));let d;d=s&&0!==parseFloat(s.discount||0)?parseFloat(s.discount||0):parseFloat(e.discount||0);const c=0!==d?parseFloat(e.en_price)*(1-parseFloat(d)/100):parseFloat(e.en_price),p=(0,be.Q)(null===V||void 0===V?void 0:V.currency),u=null!==(i=null===(n=e.images)||void 0===n?void 0:n.findIndex((t=>t.id==e.new_cover_id)))&&void 0!==i?i:0,g=null===(r=e.images)||void 0===r||null===(a=r[u])||void 0===a?void 0:a.url,m=null!==V&&void 0!==V&&V.logoURL?(0,ue.V)(V.logoURL):null,b=JSON.parse((null===V||void 0===V?void 0:V.features)||"{}"),$=Boolean(null===e||void 0===e?void 0:e.out_of_stock)||1===Number(null===e||void 0===e?void 0:e.out_of_stock),j=(0,v.Ah)(e,x),C=!fo.isEmpty(null===e||void 0===e?void 0:e.form_json)&&!fo.isEmpty(JSON.parse((null===e||void 0===e?void 0:e.form_json)||"{}")),k=!fo.isEmpty(null===s||void 0===s?void 0:s.form_json)&&!fo.isEmpty(JSON.parse((null===s||void 0===s?void 0:s.form_json)||"{}")),A=C||k,L=t=>{if(t.preventDefault(),t.stopPropagation(),null===b||void 0===b||!b.cart||$||j)return;if(A){const t=new URLSearchParams(f);return t.set("productId",e.id),t.set("categoryId","all-items"),y(t),window.history.pushState({},"",`?${t.toString()}`),void(document.body.style.overflow="hidden")}const i=parseFloat((null===e||void 0===e?void 0:e.en_price)||"0")*(1-parseFloat(d)/100);if(K((0,xe.bE)(H,e,1,{},i,"")),null!==V&&void 0!==V&&V.id&&null!==e&&void 0!==e&&e.id){var n,r;const{trackAddToCart:t}=o(81926),i="all-items"===l?e.category_id:l,a=(null===V||void 0===V||null===(n=V.branches)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.id)||null;t(V.id,e.id,i,1,a)}h&&t.currentTarget&&h(t.currentTarget),fe.oR.success("en"===X?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")};return(0,w.jsxs)(Y,{children:[(0,w.jsxs)(B,{onClick:()=>{const t=new URLSearchParams(f);t.set("productId",e.id),t.set("categoryId","all-items"),y(t),window.history.pushState({},"",`?${t.toString()}`),document.body.style.overflow="hidden"},onMouseEnter:()=>ae(e.id),onTouchStart:()=>ae(e.id),style:{cursor:"pointer"},children:[(0,w.jsx)(R,{$isLogoFallback:!g,children:g?(0,w.jsx)("img",{src:(0,ue.V)(g),alt:"en"===X?e.en_name:e.ar_name,onError:e=>{m&&e.target.src!==m&&(e.target.src=m)}}):m?(0,w.jsx)("img",{src:m,alt:"en"===X?e.en_name:e.ar_name}):null}),(0,w.jsxs)(D,{activeLanguage:X,children:[(0,w.jsx)(O,{children:"en"===X?e.en_name:e.ar_name}),e.en_price&&(0,w.jsxs)(M,{activeLanguage:X,children:[0!==d&&(0,w.jsx)(U,{children:(0,pe.T)(parseFloat(e.en_price),p)}),(0,w.jsx)("span",{children:(0,pe.T)(c,p)})]})]})]}),((null===b||void 0===b?void 0:b.cart)||j)&&($||j?(0,w.jsx)(W,{activeLanguage:X,children:j?(0,v.YO)(X):"en"===X?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,w.jsx)(q,{type:"button",onClick:L,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),L(e)},activeLanguage:X,title:"en"===X?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,w.jsx)(me._xK,{size:12})}))]},e.id)}))}):(0,w.jsx)(S,{children:e.items.map(((e,t)=>(0,w.jsx)(je,{index:t,plate:e,activePlate:null,setactivePlate:m,showPopup:s,setSearchParams:y,searchParams:f,activeCategoryId:l,categories:x,disableDetails:!1,onAddToCart:h,wishlistIds:Q,onWishlistChange:G},e.id)))})]},e.category.id))),Le&&(0,w.jsx)("div",{ref:ne,style:{height:"40px"}}),ze&&(0,w.jsx)(I,{children:(0,w.jsxs)(P,{children:[(0,w.jsx)(F,{}),"en"===X?"Loading more...":"\u062c\u0627\u0631\u064a \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f..."]})})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(S,{activePlate:g,children:[null===a||void 0===a?void 0:a.map(((e,t)=>{if(l==e.id)return(0,w.jsxs)(w.Fragment,{children:[Te.map(((e,t)=>(0,w.jsx)(je,{index:t,plate:e,activePlate:g,setactivePlate:m,ref:te[t],showPopup:s,setSearchParams:y,searchParams:f,activeCategoryId:l,categories:x,onAddToCart:h,wishlistIds:Q,onWishlistChange:G}))),(0,v.$1)(e)&&ye&&!d&&0===(Te||[]).length&&(0,w.jsx)(b.nE,{lang:X})]})})),(0,w.jsx)("div",{ref:ie,style:{height:"20px"}})]}),null!==g&&!f.get("productId")&&g<Te.length&&(0,w.jsx)(ho,{menu:null===a||void 0===a?void 0:a.find((e=>e.id===l)),activePlate:g,setactivePlate:m,plates:Te,productPositions:Z,activeCategoryId:l,categories:x,setSearchParams:y,searchParams:f})]})})}var bo=o(76143);const yo=r.Ay.div`
position: fixed;
bottom: ${e=>"location"==e.showPopup?"0%":"-100%"};
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: all 0.8s ease-in-out;
border-top-right-radius: 50px;
border-top-left-radius: 50px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 5;
padding-bottom: 12vh;
`,wo=(r.Ay.span`
font-size: 26px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,r.Ay.span`
font-size: 26px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),$o=r.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: 8vh;
`,jo=r.Ay.div`
  margin-top: 24px;
width: 90%;
  display: flex;
  flex-direction: column;
`,Co=(r.Ay.div`
display: flex;
  flex-direction: row;
  gap:10px;
  align-items: center;
  

`,r.Ay.a`
font-size:14px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor}

`,r.Ay.a`
font-size:14px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor};
 text-decoration: none;


`,(0,r.Ay)(a.meu)`
font-size: 22px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,r.Ay)(Ce.IW4)`
font-size: 22px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(y.gwi)`
font-size: 22px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(Ce.WQq)`
font-size: 18px;
position: absolute;
top: 22px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),ko=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 13px;
font-weight: bold;

`,Ao=r.Ay.div`
width: 90%;
margin-top: 10px;

`,Lo=r.Ay.div`
margin-top: 8px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:8px;
`,zo=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;
`,So=(r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;

`,r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;
`),_o=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;
`,To=(0,r.Ay)(me.ok6)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};
`,Eo=((0,r.Ay)(Ce._8j)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};


`,(0,r.Ay)(me.ao$)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};;

`),Po=(0,r.Ay)(bo.mk3)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};;

`,Io=r.Ay.pre`
  font-size: 12px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,Fo=r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,No=(0,r.Ay)(y.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 13px;
margin-left: 5px;
margin-right: 5px;

`,Bo=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 44px;
gap:18px;
margin-top: 22px;
`,Ro=r.Ay.button`
display: flex;
justify-content: center;
flex-direction: row;
align-items: center;
background-color:${e=>e.theme.mainColor} ;
width:${e=>"Call"==e.activeButton?"80%":"50%"};
height: 100%;
border:0;
color: ${e=>e.theme.popupbackgroundColor};
border-radius: 10px;
font-size: 16px;
gap:10px;
position: relative;
&:focus{
  outline: none;
}
/* overflow: hidden; */
transition: all 0.2s ease-in-out;
`,Do=r.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,Oo=r.Ay.div`
position: absolute;
width:9%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,Mo=r.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${Do} 0.5s ease-in-out infinite; /* Infinite animation */

 `,Uo=r.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,qo=r.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${Uo} 0.5s ease-in-out;
 z-index: 4;

 `,Wo=r.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,Yo=(0,r.Ay)(Ce.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 13px;
position: absolute;
right: 5%;
animation: ${Wo} 0.7s ease-in-out;

`,Ho=r.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Xo=r.Ay.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  border-radius: 4px;
  /* overflow-y: auto; */
  z-index: 1000;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 260px;
  background-color:${e=>e.theme.mainColor} ;
  color:${e=>e.theme.popupbackgroundColor};
  width: 100%;
  animation: ${Ho} 1s ease-in-out;
  overflow: hidden;

`,Vo=r.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 15px;

`,Ko=r.Ay.button`
display: flex;
justify-content: center;
flex-direction: row;
gap:15px;
align-items: center;
flex-direction: row;
background-color:transparent ;
width:${e=>"Message"==e.activeButton?"80%":"50%"};
height: 100%;
border:1px solid ${e=>e.theme.mainColor} ;
color: ${e=>e.theme.popupTextColor};
border-radius: 10px;
font-size: 16px;
&:focus{
  outline: none;
};
position: relative;
`,Qo=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 16px;
font-weight: bold;

`,Jo=r.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,Go=r.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 44px;
`,Zo=r.Ay.div`
  display: flex;
  flex-direction: row;
  width: 13px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,ei=(r.Ay.div`
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background-color: ${e=>e.theme.mainColor};
`,r.Ay.div`
  width: 4px;
  height: 4px;
  position: absolute;
  border-radius: 50%;
  background-color: ${e=>e.theme.popupbackgroundColor};
`,r.Ay.a`
 font-size:13px;
 font-weight: 300;
 flex: 1;
 color: ${e=>e.theme.popupTextColor};
 display: flex;
 align-items: center;
 margin-left: 20px;
 height: 100%;

 `),ti=r.Ay.div`
 width: 13px;
 height: 40px;
 top: 22px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,oi=r.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var ii=o(72599),ni=o(67059);function ri(e){var t,o,n,r;let{restaurant:l,showPopup:s,popupHandler:d}=e;const{restaurantName:c}=(0,$.g)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:c,x=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u].activeLanguage})),[h,g]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{d(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,w.jsxs)(yo,{showPopup:s,children:[(0,w.jsx)(Co,{onClick:()=>{d(null)}}),(0,w.jsx)($o,{children:(0,w.jsx)(wo,{children:(m=null===l||void 0===l?void 0:l.name,m.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,w.jsxs)(Bo,{children:[(0,w.jsx)(Ro,{activeButton:h,onClick:()=>{g("Call"==h?"":"Call")},children:"Call"!==h?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ii._Xz,{size:"25px"}),"en"==x?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Xo,{activeButton:h,children:null===l||void 0===l||null===(t=l.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,w.jsx)(Vo,{children:(0,w.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,w.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,w.jsx)(Oo,{activeButton:h,children:(0,w.jsx)(Mo,{activeButton:h})}),(0,w.jsx)(qo,{activeButton:h,children:"en"==x?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,w.jsx)(Yo,{activeButton:h})]})}),(0,w.jsx)(Ko,{activeButton:h,onClick:()=>{g("Message"==h?"":"Message")},children:"Message"!==h?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(me.EcP,{size:"25px"}),"en"==x?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Xo,{activeButton:h,children:null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.map((e=>(0,w.jsx)(Vo,{children:(0,w.jsxs)("a",{href:`https://wa.me/${(0,ni.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===l||void 0===l?void 0:l.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,w.jsx)(Oo,{activeButton:h,children:(0,w.jsx)(Mo,{activeButton:h})}),(0,w.jsx)(qo,{activeButton:h,children:"en"==x?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,w.jsx)(Yo,{activeButton:h})]})})]}),(0,w.jsxs)(jo,{children:[(null===l||void 0===l||null===(n=l.branches)||void 0===n?void 0:n.name)&&(0,w.jsx)(Qo,{children:"Branches"}),(0,w.jsx)(Jo,{children:null===l||void 0===l||null===(r=l.branches)||void 0===r?void 0:r.map(((e,t)=>{var o;return e.name&&(0,w.jsx)(w.Fragment,{children:(0,w.jsxs)(Go,{children:[t!==(null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.length)-1&&(0,w.jsx)(ti,{index:t,children:(0,w.jsx)(oi,{})}),(0,w.jsx)(Zo,{children:(0,w.jsx)(a.sIY,{})}),(0,w.jsx)(ei,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,w.jsx)(Ao,{children:(0,w.jsx)(ko,{children:"en"==x?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,w.jsxs)(Lo,{children:[l.socialMedia.find((e=>"Instagram"==e.platform))&&(0,w.jsx)(zo,{href:`https://${l.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,w.jsx)(Eo,{})}),l.socialMedia.find((e=>"Facebook"==e.platform))&&(0,w.jsx)(_o,{href:`https://${l.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,w.jsx)(To,{})}),l.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,w.jsx)(So,{href:`https://${l.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,w.jsx)(Po,{})})]}),(0,w.jsxs)(Io,{children:["Copyright",(0,w.jsx)(No,{})," ",(new Date).getFullYear()," "," ",(0,w.jsx)(Fo,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var m}const ai=r.Ay.div`
position: fixed;
bottom: 0;
left: 0;
right: 0;
min-height: 45vh;
max-height: 95vh;
overflow-y: auto;
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: transform 0.8s ease-in-out;
transform: translateY(${e=>"cart"==e.showPopup?"0%":"100%"});
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 1500;
padding-bottom: 20px;
`,li=((0,r.Ay)(Ce.WQq)`
font-size: 20px;
position: fixed;
top: 24px;
right: 24px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}
z-index: 20000;
pointer-events: auto;
background: transparent;
border: none;
padding: 4px;
line-height: 1;
width: 36px;
height: 36px;
display: flex;
align-items: center;
justify-content: center;
border-radius: 18px;

&:hover {
  background: rgba(0, 0, 0, 0.05);
}

`,r.Ay.div`
width: 90%;
display: flex;
flex-direction: column;
`,r.Ay.div`
font-size: 25px;
font-weight:600;
margin-top:40px;
color: ${e=>e.theme.popupTextColor};

`,r.Ay.div`
height: 0.25px;
width: 100%;
background-color: ${e=>e.theme.popupTextColor};
opacity: 0.1;
margin-top:10px;

`,r.Ay.div`
max-height: 35vh;
width: 100%;
overflow: scroll;
margin-top: 20px;

`,r.Ay.div`
height: 35vh;
width: 100%;
display: flex;
justify-content: center;
align-items: center;
color:${e=>e.theme.popupTextColor};
font-size: 18px;
`);r.Ay.div`
width: 100%;
display: flex;
flex-direction: row;
height: 11vh;
margin-top: 1vh;
position: relative;

`,r.Ay.div`
flex: 1;
display: flex;
justify-content: center;
`,r.Ay.img`
width: 70%;
height: 100%;
object-fit: cover;
border-radius: 3px;
`,r.Ay.div`
flex: 1;
display: flex;
flex-direction: column;
gap:2px;
`,r.Ay.div`
flex: 1;
display: flex;
align-items: flex-end;
justify-content: flex-end;


`,r.Ay.div`
width: 50%;
display: flex;
flex-direction: row;
height: 20px;
background-color:${e=>e.theme.mainColor};
color:${e=>e.theme.popupbackgroundColor};
border-radius: 20px;
margin-right: 20px;
margin-bottom: 10px;

`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,r.Ay.span`
font-size: 13px;
font-weight: 500;
color:${e=>e.theme.popupTextColor};

`,r.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;


`,r.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;
margin-top: 30px;


`,r.Ay.button`
outline: none;
border: 0;
cursor: pointer;
color: ${e=>e.theme.backgroundColor};
width: 100%;
margin-top: 10px;
background-color: ${e=>e.theme.mainColor};
border-radius: 20px;
padding-top: 8px;
padding-bottom: 8px;

`,(0,r.Ay)(y.pS_)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`;var si=o(29334),di=o(3454),ci=o(7966);const pi=r.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,ui=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,xi=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 380px;
  overflow-y: auto;
  padding-bottom: 12px;
  flex: 1;
  min-height: 0;
  padding-right: 4px;
  scrollbar-gutter: stable;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
    border-radius: 4px;
  }
`,hi=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  background: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  border-radius: 14px;
  position: relative;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  animation: ${pi} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,gi=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,mi=r.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,fi=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,vi=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,bi=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,yi=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,wi=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,$i=r.Ay.button`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  color: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  line-height: 1;
  flex-shrink: 0;

  &:hover {
    transform: scale(1.15);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  &:active {
    transform: scale(0.9);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,ji=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,Ci=r.Ay.button`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.45;
  transition: opacity 0.2s ease, color 0.2s ease, transform 0.2s ease;

  svg { font-size: 11px; }

  &:hover {
    opacity: 1;
    color: #e53935;
    transform: scale(1.15);
  }
  &:active {
    transform: scale(0.9);
  }
`,ki=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,Ai="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",Li=r.Ay.span`
  ${Ai}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,zi=r.Ay.span`
  ${Ai}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,Si=r.Ay.span`
  ${Ai}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,_i=r.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Ti=r.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,Ei=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,Pi=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,Ii=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,Fi=r.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,Ni=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var Bi=o(50074);const Ri=["Size:","\u0627\u0644\u062d\u062c\u0645:"],Di=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],Oi=["Remove:","\u0628\u062f\u0648\u0646:"];function Mi(e){let{restaurant:t,activeLanguage:o}=e;const i=(0,j.wA)(),{restaurantName:r}=(0,$.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,j.d4)((e=>e.cart[l]||[])),d=s.reduce(((e,t)=>e+t.price*t.quantity),0),c="ar"===o?"ar":"en",p=e=>{const t=(0,Bi.qh)(e,c);if(!t.length)return null;const{sizeLabel:o,addonLabels:i,removalLabels:n,legacyLines:r}=function(e){const t={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let o=null;for(const i of e)"heading"===i.type?o=Ri.includes(i.text)?"size":Di.includes(i.text)?"addons":Oi.includes(i.text)?"removals":"legacy":"size"===o?t.sizeLabel=i.text:"addons"===o?t.addonLabels.push(i.text):"removals"===o?t.removalLabels.push(i.text):t.legacyLines.push(i.text);return t}(t),a=o||i.length||n.length;return(0,w.jsxs)(w.Fragment,{children:[a&&(0,w.jsxs)(ki,{children:[o&&(0,w.jsx)(Li,{children:"ar"===c?`\u0627\u0644\u062d\u062c\u0645: ${o}`:`Size: ${o}`}),i.map((e=>(0,w.jsxs)(zi,{children:["+ ",e]},e))),n.map((e=>(0,w.jsx)(Si,{children:e},e)))]}),r.map(((e,t)=>(0,w.jsx)(Ti,{children:e},t)))]})},u=(0,be.Q)(null===t||void 0===t?void 0:t.currency);if(0===s.length)return(0,w.jsx)(ui,{children:(0,w.jsx)(Ni,{children:"ar"===c?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const x=e=>{var t;const o=null===(t=e.images)||void 0===t?void 0:t[0];return o&&o.url?(0,ue.V)(o.url):""};return(0,w.jsx)(ui,{children:(0,w.jsxs)(xi,{children:[s.map((e=>{const t="ar"===c?e.ar_name:e.en_name,o=(0,pe.T)(e.price*e.quantity,u);return(0,w.jsx)(hi,{children:(0,w.jsxs)(gi,{children:[(0,w.jsx)(mi,{src:x(e),alt:t}),(0,w.jsxs)(fi,{children:[(0,w.jsx)(vi,{title:t,children:t}),p(e),e.instruction&&(0,w.jsxs)(_i,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,w.jsxs)(bi,{children:[(0,w.jsx)(yi,{children:o}),(0,w.jsxs)(wi,{children:[(0,w.jsx)($i,{onClick:()=>{return t=e.uniqueId,void((o=e.quantity)>1&&i((0,xe.v)(l,t,o-1)));var t,o},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,w.jsx)(ji,{children:e.quantity}),(0,w.jsx)($i,{onClick:()=>{return t=e.uniqueId,o=e.quantity,i((0,xe.v)(l,t,o+1));var t,o},"aria-label":"increase quantity",children:"+"})]}),(0,w.jsx)(Ci,{onClick:()=>{return t=e.uniqueId,i((0,xe.dt)(l,t));var t},"aria-label":"remove item",children:(0,w.jsx)(me.qbC,{})})]})]})},e.uniqueId)})),(0,w.jsx)(n.o,{restaurant:t,activeLanguage:o}),(0,w.jsx)(Ei,{children:(0,w.jsxs)(Pi,{children:[(0,w.jsx)(Ii,{children:"ar"===c?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,w.jsx)(Fi,{children:(0,pe.T)(d,u)})]})})]})})}var Ui=o(13491);const qi=r.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`;r.Ay.div`
  padding: 14px 16px;
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border: 2px solid ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  font-size: 16px;
  transition: all 0.2s ease;

`,r.Ay.ul`
  position: absolute;
  top: 135%;
  left: 0;
  width: 100%;
  max-height: ${e=>e.isOpen?"200px":"0px"};
  overflow-y: auto;
  border-radius: 10px;
  border: none;
  margin: 0;
  padding: 0;
  list-style: none;
  transition: all  0.2s ease-in-out ;
  z-index: 16;
  box-shadow: 0px 4px 9px rgba(0, 0, 0, 0.2);
  background-color:${e=>e.theme.categoryUnActive||"#ffffff"}; 

`,r.Ay.li`
  height: 50px;
  cursor: pointer;
  padding-left: 7px;
  padding-right: 7px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color 0.2s;
  background-color: ${e=>e.branchName==e.selectedBranch?e.theme.categoryUnActive||"#ffffff":e.disable?"rgba(0, 0, 0, 0.08)":"transparent"};
  color: ${e=>e.branchName==e.selectedBranch?e.theme.popupTextColor||"#00112b":e.disable?"#999":e.theme.popupTextColor||"#00112b"};

`,r.Ay.span`

`,r.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`;function Wi(e){let{deliveryType:t,branches:o,selectedBranch:i,setSelectedBranch:n,setErrors:a,errors:l}=e;const s=(0,r.DP)(),d=(o||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===t}))),c={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:t.isDisabled?"#999":s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent",cursor:t.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,w.jsx)(qi,{children:(0,w.jsx)(Ui.Ay,{value:d.find((e=>{var t;return(null===(t=e.branch)||void 0===t?void 0:t.id)===(null===i||void 0===i?void 0:i.id)})),onChange:e=>{e&&!e.isDisabled&&(n(e.branch),a({...l,branch:""}))},options:d,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:c,formatOptionLabel:e=>(0,w.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,w.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===t&&(0,w.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}const Yi=r.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,Hi=(r.Ay.div`
  padding: 14px 16px;
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border: 2px solid ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  font-size: 16px;
  transition: all 0.2s ease;

`,r.Ay.ul`
  position: absolute;
  top: 130%;
  left: 0;
  width: 100%;
  max-height: ${e=>e.isOpen?"220px":"0px"};
  overflow-y: auto;
  border-radius: 10px;
  border: none;
  margin: 0;
  padding: 0;
  list-style: none;
  transition: all  0.2s ease-in-out ;
  z-index: 10;
  box-shadow: 0px 4px 9px rgba(0, 0, 0, 0.2);
  background-color:${e=>e.theme.categoryUnActive||"#ffffff"}; 

`,r.Ay.li`
  height: 50px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
  background-color: ${e=>e.regionName==e.selectedRegion?e.theme.categoryUnActive||"#ffffff":"transparent"};
  color: ${e=>(e.regionName,e.selectedRegion,e.theme.popupTextColor||"#00112b")};
  &:hover {
    background-color: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  }
`,r.Ay.span`
width: 90%;
`,r.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`,r.Ay.div`
height: 70px;
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgb(0,0,0,0.2);
`),Xi=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,Vi=r.Ay.input`
width: 100%;
  padding-left: 10px;
  border-radius: 5px;
  height: 60%;
  background-color:${e=>e.theme.popupbackgroundColor}; ;
  color: ${e=>e.theme.mainColor};
  border: 0;
  
  &:focus{
    outline: none;
  }
  &::placeholder{
    color: ${e=>e.theme.mainColor};
    font-size: 13px;

  }
`,Ki=(0,r.Ay)(p.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,Qi=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;r.Ay.div`
height: 100px;
display: flex;
align-items: center;
justify-content: center;
`,r.Ay.div`
  border: 3px solid ${e=>e.theme.popupbackgroundColor};
  border-left-color:${e=>e.theme.popupTextColor};; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Qi} 1s linear infinite; /* Apply animation */
`;var Ji=o(89993);function Gi(e){var t;let{selectedBranch:o,selectedRegion:n,onRegionChange:a,setErrors:l,errors:s,onRegionsChange:d}=e;const c=(0,r.DP)(),[p,u]=(0,i.useState)(!1),[x,h]=(0,i.useState)(""),{response:g,isLoading:m}=(0,Ji.w)({branch_id:o.id,onSuccess:()=>{}});(0,i.useEffect)((()=>{var e;m||d((null===g||void 0===g||null===(e=g.data)||void 0===e?void 0:e.regions)||[])}),[m,g,d]),(0,i.useEffect)((()=>{a("")}),[o,a]);const f=((null===g||void 0===g||null===(t=g.data)||void 0===t?void 0:t.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=f.filter((e=>e.label.toLowerCase().includes(x.toLowerCase()))),b={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==s&&void 0!==s&&s.region?"rgba(255, 68, 68, 0.1)":c.mainColor?`${c.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:c.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:c.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:c.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:c.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:c.categoryUnActive||"#ffffff",border:`1px solid ${c.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:c.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?c.categoryUnActive||"#ffffff":t.isFocused?c.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!m&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Yi,{children:(0,w.jsx)(Ui.Ay,{value:f.find((e=>e.value===n)),onMenuOpen:()=>u(!0),onMenuClose:()=>u(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),h(""),l({...s,region:""})},options:v,placeholder:"Select Region",styles:b,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),p&&(0,w.jsx)(Hi,{children:(0,w.jsxs)(Xi,{children:[(0,w.jsx)(Vi,{placeholder:"Search",value:x,onChange:e=>{h(e.target.value)}}),(0,w.jsx)(Ki,{})]})})]})}const Zi=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,en=r.Ay.div`
  width: 100%;
  
  /* Override SelectWrapper width for BranchSelect and RegionSelect */
  > div[class*="SelectWrapper"],
  div[class*="SelectWrapper"] {
    width: 100% !important;
    max-width: 100% !important;
  }
  
  /* Enhance SelectWrapper styling */
  [class*="SelectWrapper"] {
    height: 44px !important;
    margin-top: 0 !important;
  }
  
  /* Enhance SelectedValue styling */
  [class*="SelectedValue"] {
    padding: 12px 14px !important;
    border-radius: 10px !important;
    border: 2px solid ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"} !important;
    background-color: ${e=>e.theme.categoryUnActive||"#ffffff"} !important;
    color: ${e=>e.theme.popupTextColor||"#00112b"} !important;
    font-size: 14px !important;
    transition: all 0.2s ease !important;
    
    &:hover {
      border-color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"} !important;
      box-shadow: 0 0 0 3px ${e=>e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"} !important;
    }
  }
  
  /* Enhance OptionsList styling */
  [class*="OptionsList"] {
    border-radius: 10px !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15) !important;
    border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"} !important;
  }
`,tn=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,on=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,nn=(r.Ay.select`
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  border: 2px solid
    ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 12px;
  padding-right: 36px;

  &:focus {
    box-shadow: 0 0 0 3px
      ${e=>e.hasError?"rgba(255, 68, 68, 0.1)":e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"};
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
  }

  &:hover {
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
  }

  option {
    padding: 10px;
    background: ${e=>e.theme.categoryUnActive||"#ffffff"};
    color: ${e=>e.theme.popupTextColor||"#00112b"};
    font-size: 14px;
  }
`,r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`),rn=e=>e.theme.mainColor||e.theme.maincolor||"#007bff",an=e=>e.theme.popupTextColor||"#00112b",ln=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$n||1}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${an} 5%, transparent);
  border: 1px solid ${e=>e.$error?"#ff4444":`color-mix(in srgb, ${an(e)} 8%, transparent)`};
`,sn=r.Ay.button`
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 9px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${an} 72%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  svg { transition: color 0.2s; }

  &:hover { color: ${an}; }

  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${e=>e.theme.categoryUnActive||"#ffffff"});
    color: ${an};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1.5px ${rn};
  }
  &[aria-checked="true"] svg { color: ${rn}; }

  /* Bootstrap gives every focused button a ring, even after a tap; show it for keyboards only. */
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${rn}; outline-offset: 2px; }
`,dn=e=>(0,w.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),cn={Delivery:dn((0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("circle",{cx:"6",cy:"16.5",r:"3"}),(0,w.jsx)("circle",{cx:"18",cy:"16.5",r:"3"}),(0,w.jsx)("path",{d:"M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5"})]})),TakeAway:dn((0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("path",{d:"M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"}),(0,w.jsx)("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]})),DineIn:dn((0,w.jsx)("path",{d:"M7 4v8h10M7 12v8M17 12v8M5 12h14"}))};function pn(e){var t,o;let{formData:i,updateFormData:n,restaurant:r,errors:a,setErrors:l,activeLanguage:s="en"}=e;const d="ar"===s;let c={};try{c=JSON.parse((null===r||void 0===r?void 0:r.features)||"{}")}catch(u){c={}}const p=[c.delivery_order&&{value:"Delivery",label:d?"\u062a\u0648\u0635\u064a\u0644":"Delivery"},c.takeaway_order&&{value:"TakeAway",label:d?"\u0627\u0633\u062a\u0644\u0627\u0645":"Take Away"},c.dinein_order&&{value:"DineIn",label:d?"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645":"Dine In"}].filter(Boolean);return(0,w.jsxs)(Zi,{children:[(0,w.jsx)(tn,{children:d?"\u0643\u064a\u0641 \u062a\u0631\u064a\u062f \u0637\u0644\u0628\u0643\u061f":"How do you want it?"}),(0,w.jsx)(on,{children:d?"\u0627\u062e\u062a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643":"Choose how you would like to receive your order"}),(0,w.jsxs)(en,{children:[(0,w.jsx)(ln,{role:"radiogroup","aria-label":d?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0637\u0644\u0628":"Order type",$n:p.length,$error:!!a.deliveryType,children:p.map((e=>(0,w.jsxs)(sn,{type:"button",role:"radio","aria-checked":i.deliveryType===e.value,onClick:()=>(e=>{var t;e!==i.deliveryType&&(n({deliveryType:e||"",selectedBranch:(null===r||void 0===r||null===(t=r.branches)||void 0===t?void 0:t[0])||null,selectedRegion:""}),l({}))})(e.value),children:[cn[e.value],(0,w.jsx)("span",{children:e.label})]},e.value)))}),a.deliveryType&&(0,w.jsx)(nn,{children:a.deliveryType})]}),(null===r||void 0===r||null===(t=r.branches)||void 0===t?void 0:t.length)>1&&!(()=>{var e;return null===r||void 0===r||null===(e=r.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,w.jsxs)(en,{children:[(0,w.jsx)(Wi,{deliveryType:i.deliveryType,branches:null===r||void 0===r?void 0:r.branches,selectedBranch:i.selectedBranch,setSelectedBranch:e=>n({selectedBranch:e,selectedRegion:""}),setErrors:l,errors:a}),a.branch&&(0,w.jsx)(nn,{children:a.branch})]}),i.selectedBranch&&"Delivery"===i.deliveryType&&Array.isArray(i.regions)&&i.regions.length>0&&(0,w.jsxs)(en,{children:[(0,w.jsx)(Gi,{selectedRegion:i.selectedRegion,onRegionChange:e=>n({selectedRegion:e}),selectedBranch:1===(null===r||void 0===r||null===(o=r.branches)||void 0===o?void 0:o.length)?null===r||void 0===r?void 0:r.branches[0]:i.selectedBranch,setErrors:l,errors:a,onRegionsChange:e=>n({regions:e})}),a.region&&(0,w.jsx)(nn,{children:a.region})]})]})}var un=o(16106);const xn=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,hn=r.Ay.button`
  width: 100%;
  padding: 14px 16px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid
    ${e=>"current"===e.variant?e.theme.mainColor||e.theme.maincolor||"#007bff":e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  background: ${e=>"current"===e.variant?e.theme.mainColor||e.theme.maincolor||"#007bff":e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>"current"===e.variant?"#ffffff":e.theme.popupTextColor||"#00112b"};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  outline: none;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px
      ${e=>"current"===e.variant?"rgba(0, 123, 255, 0.3)":"rgba(0, 0, 0, 0.1)"};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  svg {
    font-size: 18px;
  }
`,gn=r.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,mn=r.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,fn=r.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,vn=r.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,bn=r.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function yn(e){let{onLocationSelect:t,selectedLocation:o,hasError:i,googleMapsApiKey:n,activeLanguage:a="en"}=e;const l=(0,r.DP)();return n?(0,w.jsx)(un.A,{apiKey:n,onLocationConfirm:t,selectedLocation:o,hasError:i,theme:l,activeLanguage:a}):(0,w.jsx)(wn,{onLocationSelect:t,selectedLocation:o,hasError:i})}function wn(e){let{onLocationSelect:t,selectedLocation:o,hasError:n}=e;const[r,a]=(0,i.useState)(!1),[l,s]=(0,i.useState)("");return(0,w.jsxs)(xn,{children:[(0,w.jsxs)(hn,{type:"button",onClick:()=>{navigator.geolocation?(a(!0),s(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:o,longitude:i}=e.coords,n={latitude:o,longitude:i,address:`${o.toFixed(6)}, ${i.toFixed(6)}`};t(n),a(!1)}),(()=>{s("Unable to retrieve your location. Please try again."),a(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):s("Geolocation is not supported by your browser")},disabled:r,variant:"current",children:[(0,w.jsx)(me.hO$,{}),r?"Getting Location...":"Use Current Location"]}),(0,w.jsxs)(hn,{type:"button",onClick:()=>{if(o){const e=`https://www.google.com/maps?q=${o.latitude},${o.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,w.jsx)(me.vq8,{}),o?"View on Map":"Select on Map"]}),o&&(0,w.jsxs)(gn,{children:[(0,w.jsx)(mn,{children:"Selected Location:"}),(0,w.jsx)(fn,{children:o.address||`${o.latitude}, ${o.longitude}`}),o.latitude&&o.longitude&&(0,w.jsx)(vn,{href:`https://www.google.com/maps?q=${o.latitude},${o.longitude}`,target:"_blank",rel:"noopener noreferrer",children:"Open in Google Maps"})]}),l&&(0,w.jsx)(bn,{children:l}),n&&!o&&(0,w.jsx)(bn,{children:"Please select a location"})]})}var $n=o(58661);const jn=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,Cn=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,kn=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,An=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,Ln=r.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,zn=r.Ay.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  border: 2px solid
    ${e=>e.hasError?"#ff4444":e.theme.mainColor||"rgba(0, 0, 0, 0.1)"};
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  transition: all 0.2s ease;
  outline: none;

  &:focus {
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
    box-shadow: 0 0 0 3px
      ${e=>e.hasError?"rgba(255, 68, 68, 0.1)":e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"};
  }

  &::placeholder {
    color: ${e=>e.theme.popupTextColor||"#999"};
    opacity: 0.6;
  }
`,Sn=r.Ay.textarea`
  width: 100%;
  min-width: 100%;
  min-height: 80px;
  height: ${e=>18*(e.rows||3)+24+4+"px"};
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.5;
  border: 2px solid
    ${e=>e.hasError?"#ff4444":e.theme.mainColor||"rgba(0, 0, 0, 0.1)"};
  background-color: ${e=>e.theme.categoryUnActive||"#ffffff"};
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  transition: all 0.2s ease;
  outline: none;
  resize: vertical;
  font-family: inherit;
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  overflow: auto;

  &:focus {
    border-color: ${e=>e.hasError?"#ff4444":e.theme.mainColor||e.theme.maincolor||"#007bff"};
    box-shadow: 0 0 0 3px
      ${e=>e.hasError?"rgba(255, 68, 68, 0.1)":e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.1)"};
  }

  &::placeholder {
    color: ${e=>e.theme.popupTextColor||"#999"};
    opacity: 0.6;
  }

  /* Ensure visibility on Android/Samsung devices */
  @media screen and (-webkit-min-device-pixel-ratio: 0) {
    -webkit-appearance: textarea;
    display: block !important;
  }
`,_n=r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,Tn=r.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function En(e){let{formData:t,updateFormData:o,errors:n,restaurantName:a,restaurant:l,activeLanguage:s="en"}=e;const d=(0,r.DP)(),[c,p]=(0,i.useState)([]),[u,x]=(0,i.useState)(!1),h=(0,i.useRef)(!1),g=(e,t)=>"ar"===s?t:e,m=(0,i.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,f=(0,i.useMemo)((()=>(0,ci.u0)(l)),[l]),v=(0,i.useMemo)((()=>({control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[d]),b=(0,i.useMemo)((()=>[{value:"__manual__",label:0===c.length?g("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):g("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...c.map((e=>({value:String(e.id),label:`${e.label||g("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${g("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[c,s]),y=(0,i.useMemo)((()=>{if(null==t.selectedAddressId)return b[0]||null;const e=String(t.selectedAddressId);return b.find((t=>t.value===e))||b[0]||null}),[b,t.selectedAddressId]);(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType||!a)return void p([]);const e=(0,ge.wU)(a);if(!e)return void p([]);let o=!1;return x(!0),L.A.get(he.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:t}=e;o||p(t.addresses||[])})).catch((()=>{o||p([])})).finally((()=>{o||x(!1)})),()=>{o=!0}}),[t.deliveryType,a]),(0,i.useEffect)((()=>{"Delivery"!==t.deliveryType&&(h.current=!1)}),[t.deliveryType]),(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType)return;if(!c.length||h.current)return;const e=c.find((e=>e.is_default));e&&!String(t.fullAddress||"").trim()&&(h.current=!0,o({selectedAddressId:e.id,fullAddress:e.full_address}))}),[c,t.deliveryType,t.fullAddress,o]);const $=e=>{const{name:t,value:i}=e.target;o("fullAddress"!==t?{[t]:i}:{[t]:i,selectedAddressId:null})};return(0,w.jsxs)(jn,{children:[(0,w.jsx)(Cn,{children:g("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,w.jsx)(kn,{children:g("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{children:g("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,w.jsx)(zn,{type:"text",name:"fullName",value:t.fullName,onChange:$,placeholder:g("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!n.fullName}),n.fullName&&(0,w.jsx)(_n,{children:n.fullName})]}),(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{children:g("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,w.jsx)(zn,{type:"tel",name:"phoneNumber",value:t.phoneNumber,onChange:$,placeholder:g("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!n.phoneNumber}),n.phoneNumber&&(0,w.jsx)(_n,{children:n.phoneNumber})]}),"Delivery"===t.deliveryType&&(0,w.jsxs)(w.Fragment,{children:[(0,ge.wU)(a)&&(0,w.jsxs)(An,{children:[(0,w.jsxs)(Ln,{children:[g("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),u?` (${g("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,w.jsx)(en,{children:(0,w.jsx)(Ui.Ay,{value:y,onChange:e=>{if(!e||"__manual__"===e.value)return void o({selectedAddressId:null});const t=parseInt(e.value,10),i=c.find((e=>e.id===t));i&&o({selectedAddressId:t,fullAddress:i.full_address})},options:b,isSearchable:!1,isDisabled:u,styles:v,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===s})}),(0,w.jsx)(Tn,{children:g("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),m&&(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{children:g("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,w.jsx)(yn,{onLocationSelect:e=>{o({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:t.selectedLocation,hasError:!!n.fullAddress&&!t.selectedLocation,googleMapsApiKey:m,activeLanguage:s})]}),(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{children:g("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,w.jsx)(Sn,{name:"fullAddress",value:t.fullAddress,onChange:$,placeholder:g("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!n.fullAddress,rows:"3"}),n.fullAddress&&(0,w.jsx)(_n,{children:n.fullAddress})]})]}),"DineIn"===t.deliveryType&&(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{children:g("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,w.jsx)(zn,{type:"number",name:"tableNumber",value:t.tableNumber,onChange:$,placeholder:g("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!n.tableNumber}),n.tableNumber&&(0,w.jsx)(_n,{children:n.tableNumber})]}),f.length>0&&(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{as:"span",id:"checkout-payment-label",children:g("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,w.jsx)($n.A,{methods:f,value:t.paymentMethod,onChange:e=>o({paymentMethod:e}),activeLanguage:s,deliveryType:t.deliveryType,hasError:!!n.paymentMethod,ariaLabel:g("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),n.paymentMethod&&(0,w.jsx)(_n,{children:n.paymentMethod})]}),(0,w.jsxs)(An,{children:[(0,w.jsx)(Ln,{children:g("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,w.jsx)(Sn,{name:"note",value:t.note,onChange:$,placeholder:g("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const Pn=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: 440px;
  overflow-y: auto;
  padding-right: 5px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${e=>e.theme.categoryUnActive||"#f5f5f5"};
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
    border-radius: 3px;
  }
`,In=r.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,Fn=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,Nn=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,Bn=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,Rn=r.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: right;
  flex: 1;
  word-break: break-word;
`,Dn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,On=r.Ay.div`
  padding: 8px 0;
`,Mn=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,Un=r.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,qn=r.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,Wn=r.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: right;
`;function Yn(e){let{formData:t,restaurant:o,activeLanguage:i}=e;const{restaurantName:n}=(0,$.g)(),r=window.location.hostname.split(".")[0],a="menugic"!==r&&"localhost"!==r&&"www"!==r&&"api"!==r&&"staging-api"!==r?r:n,l=(0,j.d4)((e=>e.cart[a]||[])),s=l.reduce(((e,t)=>e+t.price*t.quantity),0),d=(0,be.Q)(null===o||void 0===o?void 0:o.currency);return(0,w.jsxs)(Pn,{children:[(0,w.jsx)(Fn,{children:"Review Your Order"}),(0,w.jsxs)(In,{children:[(0,w.jsx)(Fn,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Items"}),(0,w.jsx)(Dn,{children:l.map((e=>{var t,o;return(0,w.jsx)(On,{children:(0,w.jsxs)(Mn,{children:[(0,w.jsx)(Un,{src:(0,ue.V)(null===(t=e.images)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.url),alt:"en"===i?e.en_name:e.ar_name}),(0,w.jsxs)(Rn,{style:{flex:2},children:[e.quantity,"x"," ",(0,w.jsx)("strong",{children:"en"===i?e.en_name:e.ar_name})]}),(0,w.jsx)(Rn,{children:(0,pe.T)(e.price*e.quantity,d)})]})},e.uniqueId)}))}),(0,w.jsx)(qn,{}),(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Total:"}),(0,w.jsx)(Wn,{children:(0,pe.T)(s,d)})]})]}),(0,w.jsxs)(In,{children:[(0,w.jsx)(Fn,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Details"}),(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Order Type:"}),(0,w.jsx)(Rn,{children:t.deliveryType})]}),t.selectedBranch&&(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Branch:"}),(0,w.jsx)(Rn,{children:t.selectedBranch.name})]}),t.selectedRegion&&(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Region:"}),(0,w.jsx)(Rn,{children:t.selectedRegion})]}),t.paymentMethod&&(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Payment:"}),(0,w.jsx)(Rn,{children:(0,ci._M)(t.paymentMethod,i,t.deliveryType)})]})]}),(0,w.jsxs)(In,{children:[(0,w.jsx)(Fn,{style:{fontSize:"18px",marginBottom:"15px"},children:"Contact Information"}),(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Name:"}),(0,w.jsx)(Rn,{children:t.fullName})]}),(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Phone:"}),(0,w.jsx)(Rn,{children:t.phoneNumber})]}),"Delivery"===t.deliveryType&&t.fullAddress&&(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Address:"}),(0,w.jsx)(Rn,{children:t.fullAddress})]}),"DineIn"===t.deliveryType&&t.tableNumber&&(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Table Number:"}),(0,w.jsx)(Rn,{children:t.tableNumber})]}),t.note&&(0,w.jsxs)(Nn,{children:[(0,w.jsx)(Bn,{children:"Notes:"}),(0,w.jsx)(Rn,{children:t.note})]})]})]})}const Hn=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  min-height: 60vh;
  max-height: 85vh;
  overflow-y: auto;
  position: relative;
      margin-bottom: 50px;
`,Xn=r.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,Vn=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,Kn=(0,r.Ay)(Xn)`
  margin-bottom: 0;
  flex: 1;
`,Qn=r.Ay.button`
  border: none;
  background: transparent;
  color: ${e=>e.theme.mainColor||"#00112b"};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 3px 6px;
  line-height: 1;
  border-radius: 8px;

  &:hover {
    background: rgba(0, 0, 0, 0.06);
  }
`,Jn=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  position: relative;
  
  &::before {
    content: "";
    position: absolute;
    top: 15px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${e=>e.theme.mainColor||"rgba(0, 0, 0, 0.1)"};
    z-index: 0;
  }
  
  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
`,Gn=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
  z-index: 1;
  
  span {
    font-size: 11px;
    color: ${e=>e.active?e.theme.mainColor||e.theme.maincolor||"#007bff":"#999"};
    margin-top: 6px;
    font-weight: ${e=>e.active?"600":"400"};
    text-align: center;
    
    @media (max-width: 768px) {
      font-size: 9px;
    }
  }
`,Zn=r.Ay.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  background: ${e=>e.completed||e.active?e.theme.mainColor||e.theme.maincolor||"#007bff":e.theme.categoryUnActive||"#e0e0e0"};
  color: ${e=>e.completed||e.active?"#ffffff":"#999"};
  border: 2px solid
    ${e=>e.active||e.completed?e.theme.mainColor||e.theme.maincolor||"#007bff":"transparent"};
  transition: all 0.3s ease;
  box-shadow: ${e=>e.active||e.completed?"0 4px 12px rgba(0, 123, 255, 0.3)":"none"};
  
  @media (max-width: 768px) {
    width: 28px;
    height: 28px;
    font-size: 12px;
  }
`,er=r.Ay.div`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  min-height: 260px;
  overflow-y: auto;
  max-height: calc(85vh - 230px);
  
  @media (max-width: 768px) {
    padding: 12px 0;
    min-height: 220px;
    max-height: calc(85vh - 200px);
  }
`,tr=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 16px;
  position: sticky;
  bottom: 0;
  background: ${e=>e.theme.popupbackgroundColor||"#ffffff"};
  z-index: 10;
  
  @media (max-width: 768px) {
    padding-top: 12px;
  }
`,or=r.Ay.button`
  flex: ${e=>"primary"===e.variant?"1.5":"1"};
  padding: 12px 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  
  ${e=>"primary"===e.variant?`\n    background: ${e.theme.mainColor||e.theme.maincolor||"#007bff"};\n    color: white;\n    box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);\n    \n    &:hover:not(:disabled) {\n      transform: translateY(-2px);\n      box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);\n    }\n    \n    &:active:not(:disabled) {\n      transform: translateY(0);\n    }\n    \n    &:disabled {\n      opacity: 0.6;\n      cursor: not-allowed;\n    }\n  `:`\n    background: ${e.theme.categoryUnActive||"#f5f5f5"};\n    color: ${e.theme.textColor||"#333"};\n    border: 1px solid ${e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};\n    \n    &:hover {\n      background: ${e.theme.categoryUnActive||"#e0e0e0"};\n      transform: translateY(-1px);\n    }\n    \n    &:active {\n      background: ${e.theme.categoryUnActive||"#f5f5f5"};\n      color: ${e.theme.textColor||"#333"};\n      transform: translateY(0);\n    }\n  `}
  
  @media (max-width: 768px) {
    padding: 10px 18px;
    font-size: 13px;
  }
`,ir=[{id:"cart",label:"Cart",number:1},{id:"orderType",label:"Order Type",number:2},{id:"details",label:"Details",number:3},{id:"review",label:"Review",number:4}];function nr(e){var t;let{popupHandler:o,restaurant:n}=e;const{restaurantName:r}=(0,$.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,j.d4)((e=>e.cart[l]||[])),d=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=(0,j.wA)(),[p,u]=(0,i.useState)(0),[x,h]=(0,i.useState)({deliveryType:"",selectedBranch:(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[g,m]=(0,i.useState)({}),f=(0,i.useMemo)((()=>(0,ci.u0)(n)),[n]);(0,i.useEffect)((()=>{1===f.length&&h((e=>e.paymentMethod?e:{...e,paymentMethod:f[0].id}))}),[f]);const{handleApiCallAsync:v,isPending:b}=(0,si.h)({onSuccess:()=>{}});(0,i.useEffect)((()=>{(async()=>{const e=(0,ge.wU)(l);if(e)try{const{data:t}=await L.A.get(he.EY,{headers:{Authorization:`Bearer ${e}`}});h((e=>({...e,fullName:t.full_name||e.fullName,phoneNumber:t.phone_number||e.phoneNumber})))}catch{}})()}),[l]),(0,i.useEffect)((()=>{if(null!==n&&void 0!==n&&n.features){const e=JSON.parse(n.features),t=Object.entries(e).filter((e=>{let[t,o]=e;return!0===o})).map((e=>{let[t]=e;return"delivery_order"===t?"Delivery":"takeaway_order"===t?"TakeAway":"dinein_order"===t?"DineIn":null})).filter(Boolean);1===t.length&&h((e=>({...e,deliveryType:t[0]})))}}),[n]);const y=e=>{h((t=>({...t,...e})));const t=Object.keys(e);m((e=>{const o={...e};return t.forEach((e=>{o[e]&&delete o[e]})),o}))},C=e=>{const t={};if(1===e){var o;if(x.deliveryType||(t.deliveryType="Order Type is required."),!x.selectedBranch&&(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)>1){var i;(null===n||void 0===n||null===(i=n.branches)||void 0===i?void 0:i.some((e=>e.is_online)))||(t.branch="Branch is required.")}"Delivery"===x.deliveryType&&x.selectedBranch&&Array.isArray(x.regions)&&x.regions.length>0&&!x.selectedRegion&&(t.region="Region is required.")}else 2===e&&(x.fullName||(t.fullName="Full Name is required."),x.phoneNumber||(t.phoneNumber="Phone Number is required."),"Delivery"!==x.deliveryType||x.fullAddress||(t.fullAddress="Full Address is required for delivery."),"DineIn"!==x.deliveryType||x.tableNumber||(t.tableNumber="Table Number is required."),f.length>0&&!x.paymentMethod&&(t.paymentMethod="ar"===d?"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639.":"Please choose a payment method."));return m(t),0===Object.keys(t).length};return(0,w.jsxs)(Hn,{children:[(0,w.jsxs)(Vn,{children:[(0,w.jsx)(Kn,{children:ir[p].label}),(0,w.jsx)(Qn,{onClick:()=>o(null),"aria-label":"Close cart",children:"\u2715"})]}),(0,w.jsx)(Jn,{children:ir.map(((e,t)=>(0,w.jsxs)(Gn,{active:t<=p,children:[(0,w.jsx)(Zn,{active:t<=p,completed:t<p,children:t<p?"\u2713":e.number}),(0,w.jsx)("span",{children:e.label})]},e.id)))}),(0,w.jsx)(er,{children:(()=>{switch(p){case 0:return(0,w.jsx)(Mi,{formData:x,updateFormData:y,restaurant:n,activeLanguage:d});case 1:return(0,w.jsx)(pn,{formData:x,updateFormData:y,restaurant:n,errors:g,setErrors:m,activeLanguage:d});case 2:return(0,w.jsx)(En,{formData:x,updateFormData:y,restaurant:n,errors:g,restaurantName:l,activeLanguage:d});case 3:return(0,w.jsx)(Yn,{formData:x,restaurant:n,activeLanguage:d});default:return null}})()}),(0,w.jsxs)(tr,{children:[p>0&&(0,w.jsx)(or,{onClick:()=>{p>0&&u(p-1)},variant:"secondary",children:"Back"}),p<ir.length-1?(0,w.jsx)(or,{onClick:()=>{if(C(p)){if(0===p&&null!==n&&void 0!==n&&n.id){var e;const t=(null===(e=x.selectedBranch)||void 0===e?void 0:e.id)||null;(0,ve.trackCheckoutStart)(n.id,t,x.deliveryType||null)}p<ir.length-1&&u(p+1)}},variant:"primary",children:"Next"}):(0,w.jsx)(or,{onClick:async()=>{var e,t,i,r;if(!C(2))return;const a=(0,be.Q)(null===n||void 0===n?void 0:n.currency),p=(()=>{try{return JSON.parse(n.features||"{}")}catch{return{}}})(),u=(0,di.fy)(null===n||void 0===n?void 0:n.whatsapp_template_id,{restaurantName:(null===n||void 0===n?void 0:n.en_slogan)||l,orderType:x.deliveryType,cart:s,currencySymbol:a,activeLanguage:d,customerName:x.fullName,customerPhone:x.phoneNumber,fullAddress:"Delivery"===x.deliveryType?x.fullAddress:null,selectedLocation:x.selectedLocation,tableNumber:"DineIn"===x.deliveryType?x.tableNumber:null,note:x.note,selectedRegion:x.selectedRegion,customWhatsappTemplate:p.custom_whatsapp_template||"",itemFormat:p.whatsapp_item_format||"default",...(0,ci.QT)(x.paymentMethod,x.deliveryType)});let h=0;s.forEach((e=>{h+=e.price*e.quantity}));const g=null!==(e=x.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,ni.JW)(x.selectedBranch.whatsapp_number,null===n||void 0===n?void 0:n.country_code):n.phone_number,m=[...s.map((e=>{var t;return{id:e.id,quantity:e.quantity,branch_id:null===(t=x.selectedBranch)||void 0===t?void 0:t.id,restaurant_id:n.id}}))],f=[...s.map((e=>({product_id:e.id,product_name:"en"===d?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];v({products:m,restaurant_id:n.id,branch_id:null===(t=x.selectedBranch)||void 0===t?void 0:t.id,delivery_type:x.deliveryType,customer_name:x.fullName,customer_phone:x.phoneNumber,customer_address:"Delivery"===x.deliveryType?x.fullAddress:null,customer_latitude:(null===(i=x.selectedLocation)||void 0===i?void 0:i.latitude)||null,customer_longitude:(null===(r=x.selectedLocation)||void 0===r?void 0:r.longitude)||null,table_number:"DineIn"===x.deliveryType?x.tableNumber:null,note:x.note,items:f,subtotal:h,total:h,currency:n.currency,...x.paymentMethod?{payment_method:x.paymentMethod}:{}},l).then((e=>{if(null!==n&&void 0!==n&&n.id){var t,o,i;const r=(null===(t=x.selectedBranch)||void 0===t?void 0:t.id)||null;(0,ve.trackOrderPlaced)(n.id,(null===e||void 0===e||null===(o=e.data)||void 0===o||null===(i=o.order)||void 0===i?void 0:i.id)||null,x.deliveryType,h,r,{items:f,customerName:x.fullName})}})).catch((e=>console.error("Order creation failed:",e))),(0,ni.JT)(g,u),c((0,xe.sX)(l)),o(null)},variant:"primary",disabled:b,children:b?"Submitting...":"Submit Order"})]})]})}function rr(e){let{restaurant:t,showPopup:o,popupHandler:n=(()=>{})}=e;const{restaurantName:r}=(0,$.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,j.d4)((e=>e.cart[l]||[])),d=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=0===s.length;(0,i.useEffect)((()=>{const e=()=>{n(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,w.jsx)(ai,{showPopup:o,children:c?(0,w.jsx)(li,{children:"en"===d?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,w.jsx)(nr,{popupHandler:n,restaurant:t})})}const ar=r.Ay.div`
  position: ${e=>e.isPage?"relative":"fixed"};
  bottom: ${e=>e.isPage?"auto":"feedback"===e.showPopup?"0%":"-100%"};
  left: ${e=>e.isPage?"auto":"0"};
  right: ${e=>e.isPage?"auto":"0"};
  min-height: ${e=>e.isPage?"100vh":"70vh"};
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupbackgroundColor)||"#ffffff"}};
  width: 100%;
  transition: ${e=>e.isPage?"none":"all 0.8s ease-in-out"};
  border-top-right-radius: ${e=>e.isPage?"0":"60px"};
  border-top-left-radius: ${e=>e.isPage?"0":"60px"};
  box-shadow: ${e=>e.isPage?"none":"0 -4px 10px rgba(0, 0, 0, 0.2)"};
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1500;
  padding: ${e=>e.isPage?"24px 16px":"16px"};
  padding-bottom: 20px;
  overflow-y: auto;
  
  @media (max-width: 768px) {
    padding: ${e=>e.isPage?"20px 14px":"14px"};
    padding-bottom: 20px;
  }
`,lr=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 20px;margin-top: 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,sr=(0,r.Ay)(Ce.WQq)`
  font-size: 20px;
  cursor: pointer;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  flex-shrink: 0;
  background: transparent;
  border: none;
  padding: 4px;
  line-height: 1;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }
`,dr=r.Ay.h2`
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  text-align: center;
  flex: 1;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,cr=r.Ay.form`
  width: 90%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom:60px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,pr=r.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  
  @media (max-width: 280px) {
    flex-direction: column;
    gap: 8px;
  }
`,ur=r.Ay.label`
  font-size: 14px;
  font-weight: 500;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  margin-top: 2px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,xr=r.Ay.div`
  display: flex;
  gap: 8px;
  justify-content: ${e=>"ar"===e.activeLanguage?"flex-end":"flex-start"};
  margin-bottom: 6px;
`,hr=r.Ay.div`
  font-size: 32px;
  color: ${e=>{var t;return e.active?(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#ffc107":"#e0e0e0"}};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: scale(1.1);
  }

  svg {
    filter: ${e=>e.active?"drop-shadow(0 0 3px rgba(255, 193, 7, 0.5))":"none"};
  }
`,gr=r.Ay.input`
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  border: 1px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    box-shadow: 0 0 0 3px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
  }

  &::placeholder {
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}}50;
  }
  
  @media (max-width: 320px) {
    width: 100%;
  }
`,mr=r.Ay.textarea`
  width: 100%;
  padding: 10px 14px;
  border: 1px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  outline: none;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    box-shadow: 0 0 0 3px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
  }

  &::placeholder {
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}}50;
  }
`,fr=r.Ay.button`
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}dd;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}40;
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,vr=r.Ay.div`
  color: #dc3545;
  font-size: 14px;
  padding: 10px;
  background-color: #f8d7da;
  border-radius: 6px;
  text-align: center;
`,br=r.Ay.div`
  color: #28a745;
  font-size: 14px;
  padding: 10px;
  background-color: #d4edda;
  border-radius: 6px;
  text-align: center;
`;var yr=o(45170);function wr(e){let{showPopup:t,popupHandler:o,restaurant:n,isPage:r=!1,onClose:a}=e;const{restaurantName:l}=(0,$.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[d])||void 0===o?void 0:o.activeLanguage)||"en"})),[p,u]=(0,i.useState)(0),[x,h]=(0,i.useState)(0),[g,m]=(0,i.useState)(""),[f,v]=(0,i.useState)(""),[b,y]=(0,i.useState)(""),[C,k]=(0,i.useState)(""),[A,L]=(0,i.useState)(""),[z,S]=(0,i.useState)(!1),[_,T]=(0,i.useState)(!1),{handleApiCall:E}=(0,yr.E)({onSuccess:()=>{S(!0),T(!1),setTimeout((()=>{r||o(null),u(0),m(""),v(""),y(""),k(""),L(""),S(!1)}),2e3)},onError:e=>{var t,o;L((null===e||void 0===e||null===(t=e.response)||void 0===t||null===(o=t.data)||void 0===o?void 0:o.message)||("en"===c?"Failed to submit feedback":"\u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u062a\u0639\u0644\u064a\u0642")),T(!1)}});(0,i.useEffect)((()=>{if(r)return;const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[r,o]);return(0,w.jsxs)(ar,{showPopup:t,isPage:r,children:[(0,w.jsxs)(lr,{activeLanguage:c,children:[(0,w.jsx)(dr,{activeLanguage:c,children:"en"===c?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"}),(0,w.jsx)(sr,{activeLanguage:c,onClick:()=>{a?a():o(null)}})]}),(0,w.jsxs)(cr,{onSubmit:async e=>{e.preventDefault(),L(""),0!==p?(T(!0),await E({restaurant_id:null===n||void 0===n?void 0:n.id,rating:p,name:g||null,phone_number:f||null,email:b||null,comments:C||null})):L("en"===c?"Please select a rating":"\u0627\u0644\u0631\u062c\u0627\u0621 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062a\u0642\u064a\u064a\u0645")},activeLanguage:c,children:[(0,w.jsx)(ur,{activeLanguage:c,children:"en"===c?"Rating *":"\u0627\u0644\u062a\u0642\u064a\u064a\u0645 *"}),(0,w.jsx)(xr,{activeLanguage:c,children:[1,2,3,4,5].map((e=>(0,w.jsx)(hr,{active:e<=(x||p),onClick:()=>u(e),onMouseEnter:()=>h(e),onMouseLeave:()=>h(0),children:(0,w.jsx)(me.gt3,{})},e)))}),(0,w.jsxs)(pr,{activeLanguage:c,children:[(0,w.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:"2px",minWidth:0},children:[(0,w.jsx)(ur,{activeLanguage:c,children:"en"===c?"Name":"\u0627\u0644\u0627\u0633\u0645"}),(0,w.jsx)(gr,{type:"text",activeLanguage:c,dir:"en"===c?"ltr":"rtl",placeholder:"en"===c?"Your name (optional)":"\u0627\u0633\u0645\u0643 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:g,onChange:e=>m(e.target.value)})]}),(0,w.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:"2px",minWidth:0},children:[(0,w.jsx)(ur,{activeLanguage:c,children:"en"===c?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641"}),(0,w.jsx)(gr,{type:"tel",activeLanguage:c,dir:"en"===c?"ltr":"rtl",placeholder:"en"===c?"Phone number (optional)":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:f,onChange:e=>v(e.target.value)})]})]}),(0,w.jsx)(ur,{activeLanguage:c,children:"en"===c?"Email":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a"}),(0,w.jsx)(gr,{type:"email",activeLanguage:c,dir:"en"===c?"ltr":"rtl",placeholder:"en"===c?"Email (optional)":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:b,onChange:e=>y(e.target.value),style:{width:"100%"}}),(0,w.jsx)(ur,{activeLanguage:c,children:"en"===c?"Comments":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"}),(0,w.jsx)(mr,{activeLanguage:c,dir:"en"===c?"ltr":"rtl",placeholder:"en"===c?"Your comments (optional)":"\u062a\u0639\u0644\u064a\u0642\u0627\u062a\u0643 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:C,onChange:e=>k(e.target.value),rows:4}),A&&(0,w.jsx)(vr,{children:A}),z&&(0,w.jsx)(br,{children:"en"===c?"Thank you for your feedback!":"\u0634\u0643\u0631\u0627\u064b \u0644\u062a\u0639\u0644\u064a\u0642\u0643!"}),(0,w.jsx)(fr,{type:"submit",disabled:_||0===p,activeLanguage:c,children:_?"en"===c?"Submitting...":"\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0631\u0633\u0627\u0644...":"en"===c?"Submit Feedback":"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u062a\u0639\u0644\u064a\u0642"})]})]})}const $r=r.Ay.div`
  position: fixed;
  bottom: ${e=>"contact"===e.showPopup?"0px":"-100%"};
  min-height: 60vh;
  max-height: 90vh;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupbackgroundColor)||"#ffffff"}};
  width: 100%;
  transition: all 0.8s ease-in-out;
  border-top-right-radius: 60px;
  border-top-left-radius: 60px;
  box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  padding-top: 40px;
  padding-bottom: 40px;
  overflow-y: auto;
`,jr=(0,r.Ay)(Ce.WQq)`
  font-size: 24px;
  position: absolute;
  top: 30px;
  right: 20px;
  cursor: pointer;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  z-index: 10;

  &:hover {
    opacity: 0.7;
  }
`,Cr=r.Ay.h2`
  font-size: 28px;
  font-weight: 600;
  margin-top: 40px;
  margin-bottom: 30px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,kr=r.Ay.div`
  width: 90%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,Ar=r.Ay.div`
  width: 100%;
`,Lr=r.Ay.h3`
  font-size: 20px;
  font-weight: 600;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  margin-bottom: 20px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,zr=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Sr=r.Ay.div`
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.categoryUnActive)||"#ffffff"}};
  border-radius: 16px;
  padding: 12px 24px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    ${e=>"ar"===e.activeLanguage?"right: 0;":"left: 0;"}
    width: 4px;
    height: 100%;
    background: linear-gradient(180deg, ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}} 0%, ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#0056b3"}} 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    border-color: rgba(0, 123, 255, 0.2);
    
    &::before {
      opacity: 1;
    }
  }
  
  @media (min-width: 768px) {
    padding: 24px 28px;
  }
`,_r=r.Ay.h3`
  font-size: 18px;
  font-weight: 500;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0;
  text-align: left;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.02em;
  line-height: 1.3;
  flex: 1;
  
  @media (min-width: 768px) {
    font-size: 22px;
  }
`,Tr=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  flex-wrap: nowrap;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  flex-shrink: 0;
  
  @media (min-width: 768px) {
    gap: 16px;
  }
`,Er=r.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  text-decoration: none;
  
  background: ${e=>{var t;return e.whatsapp?"rgba(37, 211, 102, 0.12)":e.location||e.map?"rgba(0, 123, 255, 0.12)":null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}12`:"rgba(0, 123, 255, 0.12)"}};
  
  color: ${e=>{var t,o;return e.whatsapp?"#25D366":e.location||e.map?(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff":(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#007bff"}};
  
  &:hover {
    transform: translateY(-2px) scale(1.05);
    background: ${e=>{var t,o;return e.whatsapp?"rgba(37, 211, 102, 0.2)":e.location||e.map?null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.2)":null!==(o=e.theme)&&void 0!==o&&o.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.2)"}};
    box-shadow: 0 4px 12px ${e=>{var t;return e.whatsapp?"rgba(37, 211, 102, 0.3)":null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"}};
  }
  
  &:active {
    transform: translateY(0) scale(0.98);
  }
  
  @media (min-width: 768px) {
    width: 52px;
    height: 52px;
    font-size: 22px;
  }
`,Pr=(r.Ay.div`
  width: 100%;
`,r.Ay.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
  max-width: 100%;
  margin: 0 auto;
  
  @media (min-width: 768px) {
    gap: 20px;
  }
`),Ir=r.Ay.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px 16px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.categoryUnActive)||"#ffffff"}};
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.04);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.categoryUnActive)||"#ffffff"}};
  }
`,Fr=r.Ay.div`
  font-size: 32px;
  color: ${e=>{var t,o,i,n,r,a;return null!==(t=e.platform)&&void 0!==t&&t.toLowerCase().includes("facebook")?"#1877F2":null!==(o=e.platform)&&void 0!==o&&o.toLowerCase().includes("instagram")?"#E4405F":null!==(i=e.platform)&&void 0!==i&&i.toLowerCase().includes("twitter")?"#1DA1F2":null!==(n=e.platform)&&void 0!==n&&n.toLowerCase().includes("whatsapp")?"#25D366":null!==(r=e.platform)&&void 0!==r&&r.toLowerCase().includes("tiktok")?"#000000":(null===(a=e.theme)||void 0===a?void 0:a.mainColor)||"#007bff"}};
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (min-width: 768px) {
    font-size: 40px;
  }
`,Nr=e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,w.jsx)(me.iYk,{}):t.includes("instagram")?(0,w.jsx)(me.ao$,{}):t.includes("tiktok")?(0,w.jsx)(me.kkU,{}):t.includes("twitter")?(0,w.jsx)(me.feZ,{}):t.includes("linkedin")?(0,w.jsx)(me.QEs,{}):t.includes("youtube")?(0,w.jsx)(me.Vk6,{}):t.includes("whatsapp")?(0,w.jsx)(me.EcP,{}):(0,w.jsx)(me.f35,{})};function Br(e){let{showPopup:t,popupHandler:o,restaurant:n}=e;const{restaurantName:r}=(0,$.g)(),a=window.location.hostname.split(".")[0],s="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,d=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[s])||void 0===o?void 0:o.activeLanguage)||"en"})),c=(null===n||void 0===n?void 0:n.branches)||[];let p={},u=!1;if(null!==n&&void 0!==n&&n.social_media)try{p="string"===typeof n.social_media?JSON.parse(n.social_media):n.social_media,u=Object.keys(p).length>0}catch(x){p={}}return!u&&null!==n&&void 0!==n&&n.socialMedia&&Array.isArray(n.socialMedia)&&(n.socialMedia.forEach((e=>{if(e.platform&&e.link){const t=e.platform.toLowerCase();p[t]=e.link.startsWith("http")?e.link:`https://${e.link}`}})),u=Object.keys(p).length>0),(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,w.jsxs)($r,{showPopup:t,children:[(0,w.jsx)(jr,{onClick:()=>{o(null)}}),(0,w.jsx)(Cr,{activeLanguage:d,children:"en"===d?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"}),(0,w.jsxs)(kr,{activeLanguage:d,children:[c.length>0&&(0,w.jsxs)(Ar,{children:[(0,w.jsx)(Lr,{activeLanguage:d,children:"en"===d?"Our Locations":"\u0645\u0648\u0627\u0642\u0639\u0646\u0627"}),(0,w.jsx)(zr,{children:c.map(((e,t)=>(0,w.jsxs)(Sr,{activeLanguage:d,children:[(0,w.jsx)(_r,{activeLanguage:d,children:e.name}),(0,w.jsxs)(Tr,{activeLanguage:d,children:[e.phone_number&&(0,w.jsx)(Er,{as:"a",href:`tel:${e.phone_number.replace(/\s/g,"")}`,phone:!0,activeLanguage:d,children:(0,w.jsx)(me.Cab,{})}),e.whatsapp_number&&(0,w.jsx)(Er,{as:"a",href:`https://wa.me/${(0,ni.JW)(e.whatsapp_number,null===n||void 0===n?void 0:n.country_code)}`,target:"_blank",rel:"noopener noreferrer",whatsapp:!0,activeLanguage:d,children:(0,w.jsx)(me.EcP,{})}),(e.location||e.mapLink||e.map_link)&&(0,w.jsx)(Er,{as:"a",href:e.mapLink||e.map_link?`https://${e.mapLink||e.map_link}`:void 0,target:e.mapLink||e.map_link?"_blank":void 0,rel:e.mapLink||e.map_link?"noopener noreferrer":void 0,location:!0,activeLanguage:d,children:(0,w.jsx)(l.o9J,{})})]})]},t)))})]}),u&&(0,w.jsxs)(Ar,{children:[(0,w.jsx)(Lr,{activeLanguage:d,children:"en"===d?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"}),(0,w.jsx)(Pr,{children:Object.entries(p).map((e=>{let[t,o]=e;return o?(0,w.jsx)(Ir,{href:o.startsWith("http")?o:`https://${o}`,target:"_blank",rel:"noopener noreferrer",platform:t,children:(0,w.jsx)(Fr,{platform:t,children:Nr(t)})},t):null}))})]})]})]})}const Rr=r.Ay.div`
  position: ${e=>e.isPage?"relative":"fixed"};
  bottom: ${e=>e.isPage?"auto":"contactForm"===e.showPopup?"0%":"-100%"};
  left: ${e=>e.isPage?"auto":"0"};
  right: ${e=>e.isPage?"auto":"0"};
  min-height: ${e=>e.isPage?"100vh":"70vh"};
  max-height: ${e=>e.isPage?"none":"90vh"};
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupbackgroundColor)||"#ffffff"}};
  width: 100%;
  transition: ${e=>e.isPage?"none":"all 0.8s cubic-bezier(0.4, 0, 0.2, 1)"};
  border-top-right-radius: ${e=>e.isPage?"0":"60px"};
  border-top-left-radius: ${e=>e.isPage?"0":"60px"};
  box-shadow: ${e=>e.isPage?"none":"0 -4px 10px rgba(0, 0, 0, 0.2)"};
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1000;
      margin-bottom: 40px;
  padding: 20px;
  padding-top: ${e=>e.isPage?"32px":"40px"};
  padding-bottom: 40px;
  overflow-y: auto;
  will-change: transform;
`,Dr=(0,r.Ay)(Ce.WQq)`
  font-size: 24px;
  position: fixed;
  top: 24px;
  ${e=>"ar"===e.activeLanguage?"left: 24px;":"right: 24px;"}
  cursor: pointer;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  z-index: 20000;
  pointer-events: auto;
  background: transparent;
  border: none;
  padding: 4px;
  line-height: 1;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  flex-shrink: 0;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
    opacity: 0.7;
  }
`,Or=(r.Ay.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  margin-top: 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,r.Ay.img`
  max-width: 200px;
  max-height: 100px;
  object-fit: contain;
  
  @media (min-width: 768px) {
    max-width: 250px;
    max-height: 120px;
  }
`,r.Ay.h2`
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  margin-bottom: 10px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`),Mr=r.Ay.h3`
  font-size: 14px;
  font-weight: 400;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}};
  margin-bottom: 5px;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 20px;
  }
`,Ur=(r.Ay.p`
  font-size: 13px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}};
  margin-bottom: 5px;
  text-align: center;
  line-height: 1.6;
  max-width: 600px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 15px;
    margin-bottom: 40px;
  }
`,r.Ay.div`
  width: 90%;
  max-width: 500px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`),qr=r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Wr=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: ${e=>e.$fullWidth?"1 1 100%":"1 1 calc(50% - 6px)"};
  min-width: 0;

  @media (max-width: 280px) {
    flex: 1 1 100%;
  }
`,Yr=r.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  
  @media (max-width: 280px) {
    flex-direction: column;
    gap: 12px;
  }
`,Hr=r.Ay.label`
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 0px !important;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  margin-top: 2px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,Xr=r.Ay.input`
  width: 100%;
  padding: 10px 14px;
  border: 1px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    box-shadow: 0 0 0 3px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
  }

  &::placeholder {
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}}50;
  }
`,Vr=r.Ay.select`
  width: 100%;
  padding: 10px 14px;
  border: 1px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    box-shadow: 0 0 0 3px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
  }
`,Kr=r.Ay.textarea`
  width: 100%;
  padding: 10px 14px;
  border: 1px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}30;
  border-radius: 8px;
  font-size: 14px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    box-shadow: 0 0 0 3px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
  }

  &::placeholder {
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}}50;
  }
`,Qr=r.Ay.button`
  width: 100%;
  padding: 12px;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 6px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};

  &:hover:not(:disabled) {
    background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}dd;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}40;
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,Jr=r.Ay.div`
  color: #dc3545;
  font-size: 13px;
  margin-top: -8px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,Gr=r.Ay.div`
  color: #28a745;
  font-size: 14px;
  text-align: center;
  padding: 12px;
  background: #d4edda;
  border-radius: 8px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`;var Zr=o(58321);function ea(e){let{showPopup:t,popupHandler:o,restaurant:n,isPage:r=!1,onClose:a}=e;const{restaurantName:l}=(0,$.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[d])||void 0===o?void 0:o.activeLanguage)||"en"})),[p,u]=(0,i.useState)({name:"",email:"",phone:"",type:"question",subject:"",message:""}),[x,h]=(0,i.useState)({}),[g,m]=(0,i.useState)(!1),[f,v]=(0,i.useState)(!1);(0,i.useEffect)((()=>{if(r)return;const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[r,o]);const b=e=>{const{name:t,value:o}=e.target;u((e=>({...e,[t]:o}))),x[t]&&h((e=>({...e,[t]:""})))};return(0,w.jsxs)(Rr,{showPopup:t,isPage:r,children:[(0,w.jsx)(Dr,{onClick:()=>{a?a():o(null)},activeLanguage:c}),(0,w.jsx)(Or,{activeLanguage:c,children:"en"===c?"Contact Us":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627"}),(0,w.jsx)(Mr,{activeLanguage:c,children:"en"===c?"DO YOU HAVE ANY QUESTION OR SUGGESTION?":"\u0647\u0644 \u0644\u062f\u064a\u0643 \u0623\u064a \u0633\u0624\u0627\u0644 \u0623\u0648 \u0627\u0642\u062a\u0631\u0627\u062d\u061f"}),(0,w.jsx)(Ur,{activeLanguage:c,children:(0,w.jsxs)(qr,{onSubmit:async e=>{if(e.preventDefault(),(()=>{const e={};return p.message&&p.message.trim()||(e.message="en"===c?"Message is required":"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0645\u0637\u0644\u0648\u0628\u0629"),p.email&&p.email.trim()&&(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)||(e.email="en"===c?"Please enter a valid email":"\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u0631\u064a\u062f \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a \u0635\u062d\u064a\u062d")),h(e),0===Object.keys(e).length})()){m(!0),v(!1);try{await(0,Zr.o)({restaurant_id:null===n||void 0===n?void 0:n.id,type:p.type||"question",subject:p.subject||null,message:p.message,customer_name:p.name||null,customer_email:p.email||null,customer_phone:p.phone||null,channel:"contact_form"}),v(!0),u({name:"",email:"",phone:"",type:"question",subject:"",message:""}),r?setTimeout((()=>{v(!1)}),2e3):setTimeout((()=>{o(null),v(!1)}),2e3)}catch(a){var t,i;h({submit:(null===a||void 0===a||null===(t=a.response)||void 0===t||null===(i=t.data)||void 0===i?void 0:i.message)||("en"===c?"Failed to send message. Please try again.":"\u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629. \u064a\u0631\u062c\u0649 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.")})}finally{m(!1)}}},children:[(0,w.jsxs)(Yr,{children:[(0,w.jsxs)(Wr,{children:[(0,w.jsx)(Hr,{activeLanguage:c,children:"en"===c?"Type":"\u0627\u0644\u0646\u0648\u0639"}),(0,w.jsxs)(Vr,{name:"type",value:p.type,onChange:b,activeLanguage:c,children:[(0,w.jsx)("option",{value:"question",children:"en"===c?"Question":"\u0633\u0624\u0627\u0644"}),(0,w.jsx)("option",{value:"suggestion",children:"en"===c?"Suggestion":"\u0627\u0642\u062a\u0631\u0627\u062d"})]})]}),(0,w.jsxs)(Wr,{children:[(0,w.jsx)(Hr,{activeLanguage:c,children:"en"===c?"Name":"\u0627\u0644\u0627\u0633\u0645"}),(0,w.jsx)(Xr,{type:"text",name:"name",value:p.name,onChange:b,placeholder:"en"===c?"Name":"\u0627\u0644\u0627\u0633\u0645",activeLanguage:c})]})]}),(0,w.jsxs)(Yr,{children:[(0,w.jsxs)(Wr,{children:[(0,w.jsx)(Hr,{activeLanguage:c,children:"en"===c?"E-mail":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a"}),(0,w.jsx)(Xr,{type:"email",name:"email",value:p.email,onChange:b,placeholder:"en"===c?"E-mail":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",activeLanguage:c}),x.email&&(0,w.jsx)(Jr,{children:x.email})]}),(0,w.jsxs)(Wr,{children:[(0,w.jsx)(Hr,{activeLanguage:c,children:"en"===c?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641"}),(0,w.jsx)(Xr,{type:"tel",name:"phone",value:p.phone,onChange:b,placeholder:"en"===c?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641",activeLanguage:c})]})]}),(0,w.jsx)(Yr,{children:(0,w.jsxs)(Wr,{$fullWidth:!0,children:[(0,w.jsx)(Hr,{activeLanguage:c,children:"en"===c?"Subject":"\u0627\u0644\u0645\u0648\u0636\u0648\u0639"}),(0,w.jsx)(Xr,{type:"text",name:"subject",value:p.subject,onChange:b,placeholder:"en"===c?"Subject":"\u0627\u0644\u0645\u0648\u0636\u0648\u0639",activeLanguage:c})]})}),(0,w.jsxs)(Wr,{$fullWidth:!0,children:[(0,w.jsxs)(Hr,{activeLanguage:c,children:["en"===c?"Message":"\u0627\u0644\u0631\u0633\u0627\u0644\u0629"," *"]}),(0,w.jsx)(Kr,{name:"message",value:p.message,onChange:b,placeholder:"en"===c?"Message":"\u0627\u0644\u0631\u0633\u0627\u0644\u0629",activeLanguage:c,rows:2}),x.message&&(0,w.jsx)(Jr,{children:x.message})]}),x.submit&&(0,w.jsx)(Jr,{children:x.submit}),f&&(0,w.jsx)(Gr,{children:"en"===c?"Message sent successfully!":"\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0628\u0646\u062c\u0627\u062d!"}),(0,w.jsx)(Qr,{type:"submit",disabled:g,activeLanguage:c,children:g?"en"===c?"Sending...":"\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0631\u0633\u0627\u0644...":"en"===c?"Send Message":"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629"})]})})]})}var ta=o(38495),oa=o(11671);const ia=r.Ay.div`
height: 100vh;
position: fixed;
width: 100%;
left: ${e=>e.showSidebar?"0":"-100%"};
top:0;
  transition:all  0.5s ease-in-out;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
z-index: 100;
`,na=r.Ay.div`
width: 100%;
height: 100%;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
`,ra=r.Ay.div`
height: 100vh;
background-color: ${e=>e.theme.sidebarbackground};
width: 80%;
position: absolute;
left: 0;
top:0;
box-shadow: 10px 0 15px -5px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  padding-top: 80px;
  padding-left: 0;
  padding-right: 0;
  overflow-y: auto;
  align-items: stretch;
  @media (min-width: 1024px) {
        width: 25%;
    }
`,aa=(r.Ay.div`
width: 100%;
  height: 60%; /* 60% of the sidebar height */
  overflow-y: auto;
  margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,r.Ay.div`
width: 100%;
height: 50px;
display: flex;
flex-direction: row;
align-items: center;
justify-content:flex-start;
`,r.Ay.span`
    /* overflow: hidden;
    text-overflow: ellipsis; */
    margin-left:${e=>e.categoryType?"10%":"0%"};

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 13px;
    color: ${e=>e.theme.sidebartext};

`),la=r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin-left: 10%;

`,sa=r.Ay.img`
width:20px;
height:20px;
`,da=(r.Ay.div`
height: 20vh;
display: flex;
align-items: center;
justify-content: center;
margin-top: 5vh;
`,r.Ay.img`
max-width: 200px;
max-height: 200px;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,r.Ay.div`
display: flex;
align-items: center;
font-weight: 600;
height: 35px;
overflow: hidden;
position: relative;
width: 80%;
margin-bottom: 20px;
margin-top: 10px;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,r.Ay.input`
width: 100%;
height:100%;
background-color:${e=>e.theme.sidebarsearch};
border: 0;
outline: none;
font-size: 12px;
padding-left: ${e=>"en"==e.activeLanguage?"30px":"0px"};
padding-right: ${e=>"en"==e.activeLanguage?"0px":"30px"};
color:${e=>e.theme.sidebarsearchText};
&::placeholder{
    color:${e=>e.theme.sidebarsearchText};
    opacity: 0.5;
}

`,(0,r.Ay)(p.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};
color:${e=>e.theme.sidebarsearchText};

`,(0,r.Ay)(oa.IMk)`
position: absolute;
left: 20px;
top: 20px;
color: ${e=>e.theme.sidebarsearch};
font-size: 27px;

`),ca=(r.Ay.button`
  position: absolute;
  left: 20px;
  top: 60px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.3s ease;
  color: ${e=>e.theme.sidebarsearch||e.theme.sidebartext||"#333333"};
  font-size: 14px;
  font-weight: 500;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  &:hover {
    background: ${e=>e.theme.sidebarsearch||"rgba(0, 0, 0, 0.05)"};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-2px":"2px"});
  }
  
  &:active {
    transform: translateX(0);
  }
  
  @media (min-width: 768px) {
    font-size: 15px;
    padding: 10px 14px;
  }
`,r.Ay.span`
  font-size: 14px;
  font-weight: 500;
  
  @media (min-width: 768px) {
    font-size: 15px;
  }
`,r.Ay.div`
  width: 100%;
  margin-bottom: 0;
  padding: 0 10px;
  border: none;
  border-bottom: none;
`),pa=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: all 0.3s ease;
  border-radius: 10px;
  margin: 0;
  opacity: ${e=>e.disabled?.6:1};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.sidebarsearch)||"transparent"}};

  &:hover {
    ${e=>{var t;return e.disabled?"":`\n      background: ${(null===(t=e.theme)||void 0===t?void 0:t.sidebarsearch)||"rgba(0, 0, 0, 0.08)"};\n      transform: translateX(${"ar"===e.activeLanguage?"-2px":"2px"});\n    `}}
  }

  &:active {
    ${e=>e.disabled?"":"\n      transform: translateX(0);\n    "}
  }
`,ua=r.Ay.div`
  font-size: 20px;
  color: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.maincolor)||(null===(i=e.theme)||void 0===i?void 0:i.sidebartext)||"#333333"}};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  flex-shrink: 0;
`,xa=r.Ay.span`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.sidebartext)||"#333333"}};
  flex: 1;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,ha=r.Ay.div`
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.sidebartext)||"#666666"}};
  margin-${e=>"ar"===e.activeLanguage?"right":"left"}: auto;
  transition: transform 0.3s ease;
  flex-shrink: 0;
`,ga=r.Ay.div`
  width: 100%;
  padding: 8px 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  margin-top: 4px;
`,ma=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 10px;
`,fa=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${e=>{var t,o;return e.active?((null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.maincolor)||"#007bff")+"20":"transparent"}};
  margin: 0 10px;
  
  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.sidebarsearch)||"rgba(0, 0, 0, 0.06)"}};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-2px":"2px"});
  }

  &:active {
    transform: translateX(0);
  }
`;function va(e){let{activeCategory:t,setactiveCategory:o,categories:n,showSidebar:r,setshowSidebar:a,setcarouselPosition:l,onHomeClick:s,onCategoryClick:d,onFeedbackClick:c,onContactClick:p,onBranchesClick:u,branches:x}=e;const{restaurantName:h}=(0,$.g)(),[g,m]=(0,k.ok)(),f=window.location.hostname.split(".")[0],y="menugic"!==f&&"localhost"!==f&&"www"!==f&&"api"!==f&&"staging-api"!==f?f:h,C=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[y]})),[A,L]=(0,i.useState)(!0);return(0,w.jsxs)(ia,{showSidebar:r,children:[(0,w.jsx)(na,{onClick:()=>{a(!1)},showSidebar:r}),(0,w.jsxs)(ra,{children:[(0,w.jsx)(da,{}),s&&(0,w.jsx)(ca,{children:(0,w.jsxs)(pa,{onClick:s,children:[(0,w.jsx)(ua,{children:(0,w.jsx)(me.rQ8,{})}),(0,w.jsx)(xa,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Homepage":"\u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"})]})}),(0,w.jsxs)(ca,{children:[(0,w.jsxs)(pa,{onClick:()=>L(!A),children:[(0,w.jsx)(ua,{children:(0,w.jsx)(me.svy,{})}),(0,w.jsx)(xa,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"}),(0,w.jsx)(ha,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:A?(0,w.jsx)(me.Ucs,{}):(0,w.jsx)(me.Vr3,{})})]}),A&&(0,w.jsx)(ga,{children:(0,w.jsx)(ma,{children:null===n||void 0===n?void 0:n.sort(((e,t)=>t.priority-e.priority)).map(((e,i)=>(0,w.jsxs)(fa,{onClick:()=>((e,t)=>{d?d(e):(o(e),l(t)),a(!1)})(e.id,i),active:t===e.id,children:["horizantal-withoutIcon"!=C.category_type&&(0,w.jsx)(la,{activeCategory:t,categoryId:e.id,children:(0,w.jsx)(sa,{src:(0,ue.V)(e.image_url)})}),(0,w.jsxs)(aa,{categoryType:"horizantal-withoutIcon"==C.category_type,activeCategory:t,categoryId:e.id,children:["en"==(null===C||void 0===C?void 0:C.activeLanguage)?e.en_category:e.ar_category,(0,v.$1)(e)&&(0,w.jsx)(b.MV,{lang:null===C||void 0===C?void 0:C.activeLanguage,style:{marginInlineStart:6}})]})]},i)))})})]}),(0,w.jsx)(ca,{children:(0,w.jsxs)(pa,{disabled:!0,children:[(0,w.jsx)(ua,{children:(0,w.jsx)(me.IoZ,{})}),(0,w.jsx)(xa,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Orders (Coming Soon)":"\u0627\u0644\u0637\u0644\u0628\u0627\u062a (\u0642\u0631\u064a\u0628\u0627\u064b)"})]})}),(0,w.jsx)(ca,{children:(0,w.jsxs)(pa,{onClick:()=>{c&&c(),a(!1)},children:[(0,w.jsx)(ua,{children:(0,w.jsx)(me.g5D,{})}),(0,w.jsx)(xa,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"})]})}),x&&x.length>0&&(0,w.jsx)(ca,{children:(0,w.jsxs)(pa,{onClick:()=>{u&&u(),a(!1)},children:[(0,w.jsx)(ua,{children:(0,w.jsx)(me.vq8,{})}),(0,w.jsx)(xa,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"})]})}),(0,w.jsx)(ca,{children:(0,w.jsxs)(pa,{onClick:()=>{p&&p(),a(!1)},children:[(0,w.jsx)(ua,{children:(0,w.jsx)(me.toK,{})}),(0,w.jsx)(xa,{activeLanguage:null===C||void 0===C?void 0:C.activeLanguage,children:"en"===(null===C||void 0===C?void 0:C.activeLanguage)?"Contact Us":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627"})]})})]})]})}const ba=r.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,ya=r.i7`
  0% {
    width: 0%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    border-radius: 0px;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  40% {
    width: 92%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
  }
  100% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }

  @media (min-width: 768px) {
    40% {
      width: 88%;
      border-radius: 28px;
    }
    100% {
      width: 88%;
      border-radius: 28px;
    }
  }

  @media (min-width: 1024px) {
    40% {
      width: 85%;
      border-radius: 32px;
    }
    100% {
      width: 85%;
      border-radius: 32px;
    }
  }
`,wa=r.i7`
  0% {
    width: 92%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
  60% {
    width: 92%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 0.5;
  }
  90% {
    opacity: 0.3;
  }
  100% {
    width: 0%;
    height: 3px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    border-radius: 0px;
    opacity: 0;
  }

  @media (min-width: 768px) {
    0% {
      width: 88%;
      border-radius: 28px;
    }
    60% {
      width: 88%;
      border-radius: 28px;
    }
  }

  @media (min-width: 1024px) {
    0% {
      width: 85%;
      border-radius: 32px;
    }
    60% {
      width: 85%;
      border-radius: 32px;
    }
  }
`,$a=r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?ba:"none"} 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  /* Always capture clicks while mounted so closing doesn't let taps pass through to product grid (avoids reopen on 2nd close) */
  pointer-events: auto;
`,ja=r.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  max-height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
  padding-bottom: 0;
  overflow-y: ${e=>e.CloseAnimation?"auto":"hidden"};
  overflow-x: hidden;
  z-index: 300;
  border-radius: 24px;
  box-shadow: ${e=>e.CloseAnimation?"0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.05)":"none"};
  
  /* Animation based on CloseAnimation state - smoother easing */
  animation: ${e=>e.CloseAnimation?ya:wa} 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: forwards;
  
  /* Smooth scrolling */
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  
  ::-webkit-scrollbar {
    width: 6px;
  }
  
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  
  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.mainColor||"#007bff"}40;
    border-radius: 3px;
  }
  
  @media (min-width: 768px) {
    width: 88%;
    border-radius: 28px;
  }
  
  @media (min-width: 1024px) {
    width: 85%;
    border-radius: 32px;
  }
`,Ca=r.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,ka=(r.i7`
 0% { 
    height:30vh;
    top:0px;
}

 100% { 
    height:70vh;
    top:80px;

    }
`,r.Ay.div`
  width: 100%;
  height: ${e=>e.squareDimension?"55vh":"70vh"};
  margin-top: 5px;
  padding: 10px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  position: relative;
`),Aa=r.Ay.div`
  width: 85%;
  height: 100%;
  .swiper {
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .swiper-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: none !important;
  }
  .swiper-pagination {
    bottom: 8px;
  }
  .swiper-pagination-fraction {
    color: ${e=>e.theme.textColor||"#333"};
    font-size: 14px;
  }
`,La=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,za=r.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;
`,Sa=r.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;
`,_a=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,Ta=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${_a} 1s linear infinite; /* Apply animation */
`,Ea=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Pa=r.i7`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`,Ia=r.Ay.div`
  width: ${e=>e.width||"100%"};
  height: ${e=>e.height||"24px"};
  border-radius: ${e=>e.radius||"8px"};
  background: linear-gradient(
    90deg,
    ${e=>e.theme.textColor?`${e.theme.textColor}0c`:"rgba(0,0,0,0.06)"} 25%,
    ${e=>e.theme.textColor?`${e.theme.textColor}18`:"rgba(0,0,0,0.1)"} 50%,
    ${e=>e.theme.textColor?`${e.theme.textColor}0c`:"rgba(0,0,0,0.06)"} 75%
  );
  background-size: 200% 100%;
  animation: ${Pa} 1.2s ease-in-out infinite;
`,Fa=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 5%;
  margin-top: 12px;
`,Na=r.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,Ba=(r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,(0,r.Ay)(Ce.m6W)`
  font-size: 14px;
  color: ${e=>e.theme.backgroundColor||"#ffffff"};
`),Ra=(0,r.Ay)(Ce.m6W)`
  font-size: 26px;
  color: ${e=>e.theme.backgroundColor||"#fff"};
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  border-radius: 50%;
  padding: 8px;
  position:absolute;
  left:4%;
  top:45%;
  z-index:20;
  cursor: pointer;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    left:27%;
  }
`,Da=(0,r.Ay)(Ce.OQo)`
  font-size: 26px;
  color: ${e=>e.theme.backgroundColor||"#fff"};
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  border-radius: 50%;
  padding: 8px;
  position:absolute;
  right:4%;
  top:45%;
  z-index:20;
  cursor: pointer;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    right:27%;
  }
`,Oa=r.Ay.div`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: center;
  justify-content: space-between;
  padding: 20px 30px;
  z-index: 301;
  background-color: ${e=>e.theme.backgroundColor||"transparent"};
  transition: opacity 0.4s ease-in-out;
  
  @media (min-width: 1024px) {
    padding: 25px 40px;
  }
`,Ma=r.Ay.h2`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0;
  text-align: center;
  flex: 1;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 20px;
  
  @media (min-width: 768px) {
    font-size: 22px;
    font-weight: 700;
  }
`,Ua=r.Ay.button`
  position: relative;
  z-index: 302;
  outline: none;
  border: 0;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  width: 27px;
  height: 27px;
  border-radius: 50%;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    opacity: 0.9;
  }
  
  &:active {
    transform: scale(0.95);
  }
`,qa=(r.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,r.i7`
 0% { 
    margin-top: -50px;
    opacity: 0;
}
50%{
  margin-top: -50px;
    opacity: 0;
}
 100% { 
    margin-top: 0px;
    opacity: 1;

}
`),Wa=(r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${qa} 1.8s ease-in-out;
`,r.Ay.div`
  width:90%;
  height: 45vh;
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${Ca} 0.8s;
  @media (min-width: 1024px) {
    height: ${e=>e.CloseAnimation?"70vh":"30vh"};
    }
`,r.i7`
 0% { 
  margin-top: -20px;
  opacity: 0;
}
100% { 
  margin-top: 10px;
  opacity: 1;
}
`),Ya=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Ha=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${Wa} 1.8s ease-in-out;

`,Xa=r.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;
  flex-direction: column;
  position: relative;
  margin-top: 20px;
  padding-bottom: 100px;
  color: ${e=>e.theme.textColor};
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
    width: 50%;
  }
`,Va=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  margin-bottom: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid ${e=>e.theme.mainColor?`${e.theme.mainColor}18`:"rgba(0,0,0,0.06)"};
  flex-wrap: wrap;
  direction: ${e=>"en"===e.activeLanguage?"ltr":"rtl"};
`,Ka=r.Ay.span`
  font-size: clamp(1.3rem, 3.8vw, 1.55rem);
  font-weight: 700;
  letter-spacing: ${e=>"en"===e.activeLanguage?"0.02em":"0"};
  line-height: 1.35;
  text-align: ${e=>"en"===e.activeLanguage?"left":"right"};
  color: ${e=>e.theme.textColor};
  flex: 1;
  min-width: 0;
  margin: 0;
`,Qa=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,Ja=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 12px;
  background: ${e=>e.theme.mainColor?`${e.theme.mainColor}14`:"rgba(0,0,0,0.06)"};
  border: 1px solid ${e=>e.theme.mainColor?`${e.theme.mainColor}28`:"rgba(0,0,0,0.08)"};
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
`,Ga=r.Ay.span`
  font-size: clamp(0.9rem, 2.2vw, 1rem);
  font-weight: ${e=>e.discounted?"500":"600"};
  color: ${e=>e.discounted?e.theme.textColor?`${e.theme.textColor}88`:"rgba(0,0,0,0.45)":e.theme.mainColor||"inherit"};
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  letter-spacing: 0.02em;
`,Za=r.Ay.span`
  font-size: clamp(1.15rem, 3vw, 1.4rem);
  font-weight: 700;
  color: ${e=>e.theme.mainColor||"inherit"};
  letter-spacing: 0.03em;
`,el=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,tl=r.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${el} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};
  z-index: 301;
  display: flex;
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1);
  padding-bottom: 10px;
  padding-top: 10px;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
    width: 50%;
  }
`,ol=r.Ay.button`
  outline: none;
  border: 0;
  position: relative;
  cursor: pointer;
    width: 90%;
    border-radius: 10px;
    height: 40px;
  color: ${e=>e.theme.popupbuttonText};
  font-weight: 400;
  background-color: ${e=>e.theme.mainColor};
  font-size: 12px;
`,il=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,nl=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,rl=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,al=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,ll=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,sl=(r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 27px;
  width: 27px;
  border-radius: 50%;
  position: relative;
  z-index: 302;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};
  flex-shrink: 0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (min-width: 1024px) {
    height: 30px;
    width: 30px;
    font-size: 16px;
  }
`),dl=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`,cl=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,pl=r.Ay.input`
background-color: transparent;
border: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.8)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.8)`)):o}};
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
&:focus{
  outline: none;
}
&::placeholder{
  color:${e=>e.theme.formColor};
  opacity: 0.5;
}
font-size: 13px;
color:${e=>e.theme.formColor};
width: 100%;
padding: 10px;
border-radius: 10px;

`,ul=r.Ay.button`
  position: absolute;
  bottom: 14px;
  right: 14px;
  z-index: 25;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  font-size: 18px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  transition: transform 0.2s ease;
  &:active {
    transform: scale(0.9);
  }
`,xl=r.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0,0,0,0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
`,hl=r.Ay.button`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10000;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.15);
  color: #fff;
  font-size: 22px;
  cursor: pointer;
  backdrop-filter: blur(4px);
`,gl=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
`,ml=r.Ay.img`
  max-width: none;
  max-height: none;
  transform-origin: center center;
  transform: ${e=>`scale(${e.$scale}) translate(${e.$translateX}px, ${e.$translateY}px)`};
  transition: ${e=>e.$dragging?"none":"transform 0.2s ease"};
  user-select: none;
  -webkit-user-drag: none;
  width: 100vw;
  height: auto;
  object-fit: contain;
`,fl=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  flex-direction: column;
`,vl=r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
`,bl=r.Ay.div`
  width: 15px;
  height: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  left: 0;
  top: 0;
  transition: transform 0.4s ease-in-out;
  transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,yl=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,wl=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,$l=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,jl=r.Ay.div`
  margin-top: 20px;
  font-size: 12px;
  color: ${e=>e.theme.mainColor};
  position: relative;
  width: 60px;
  display: flex;
  align-items: center;
`,Cl=r.Ay.span`
position: absolute;
left: 0;

`,kl=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Al=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${kl}  linear infinite ;
    position: absolute;
`;function Ll(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,w.jsxs)(fl,{CloseAnimation:i,children:[(0,w.jsxs)(vl,{children:[(0,w.jsx)(bl,{carouselIndex:t,children:(0,w.jsx)(yl,{})}),o.map((e=>(0,w.jsx)(wl,{children:(0,w.jsx)($l,{})})))]}),!n&&(0,w.jsxs)(jl,{children:[(0,w.jsx)(Cl,{children:"Swipe"}),(0,w.jsx)(Al,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const zl=r.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,Sl=(r.Ay.label`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  input[type="checkbox"] {
    margin-right: 8px;
    accent-color: ${e=>e.theme.mainColor}; /* Change this color to your desired checkbox color */
  }
`,r.Ay.select`
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  color: ${e=>e.theme.backgroundColor};
  background-color: ${e=>e.theme.mainColor};
  &:active{
    outline: none;
    border: 0px;

  }
  `,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,r.Ay.label`
  display: flex;
  align-items: center;
  input[type="radio"] {
    margin-right: 8px;
    accent-color:${e=>e.theme.mainColor}; /* Change this color to your desired radio button color */
  }
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ae().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),_l=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,Tl=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,El=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(Ae().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,Pl=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Il=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Fl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,w.jsxs)(Sl,{index:r,children:[(0,w.jsx)(zl,{children:t.label}),t.values.map((e=>(0,w.jsxs)(Tl,{children:[s.some((t=>t===e.label))?(0,w.jsx)(Pl,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,w.jsx)(Ut.RXm,{size:"15px"})}):(0,w.jsx)(El,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,w.jsx)(me.OiG,{})}),(0,w.jsx)(_l,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(Il,{children:"This field is required"}):null)]});var c}const Nl=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ae().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Bl=r.Ay.div`
  padding: 7px;
  background: #f0f0f0;
  border: 1px solid #ccc;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 4px;
  background-color:transparent;
  color:${e=>e.theme.formColor};
  width: 70%;
  border: 1px solid ${e=>e.theme.formColor};

font-size: 13px;
`,Rl=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Dl=r.Ay.ul`
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  border-radius: 4px;
  overflow-y: auto;
  z-index: 1000;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: ${e=>e.isOpen?"200px":"0px"};
  transition: 0.2s all ease-in-out;
  background-color:${e=>e.theme.mainColor};
  color:${e=>e.theme.popupbuttonText};
  width: 70%;

`,Ol=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Ml=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Ul=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,ql=r.Ay.div`
  display: flex;
  justify-content: center;
  width: 90%;
  align-items: center;
  border-radius:30px;
  border: 1px solid ${e=>e.theme.mainColor};
  background-color: ${e=>e.selected?e.theme.mainColor:"transparent"};
  font-size: 12px;
  color: ${e=>e.selected?e.theme.popupbackgroundColor:e.theme.formColor};
  height: 40px;
  text-align: center;
  padding: 3px;
  margin-top: 10px;
`,Wl=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  margin-top: 20px;
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Yl(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;const[c,p]=(0,i.useState)(!1),[u,x]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),h=(0,i.useRef)(null),g=e=>{x(e.label),p(!1),r(o.key,e)},m=e=>{h.current&&!h.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,w.jsxs)(Nl,{ref:h,index:l,children:[(0,w.jsx)(zl,{children:o.label}),o.data.values.length>8?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(Bl,{onClick:()=>p((e=>!e)),children:[u||a,(0,w.jsx)(Rl,{className:c?"up":"",children:"\u25bc"})]}),(0,w.jsx)(Dl,{isOpen:c,children:o.data.values.map(((e,t)=>(0,w.jsx)(Ol,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ml,{children:o.data.values.map(((e,t)=>(0,w.jsx)(Ul,{children:(0,w.jsx)(ql,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,w.jsx)(Wl,{children:"This field is required"}):null)]});var f}const Hl=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(Ae().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Xl=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,Vl=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Kl=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Ql=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Jl=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Gl(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,w.jsxs)(Hl,{index:r,children:[(0,w.jsx)(zl,{children:t.label}),t.values.map((e=>(0,w.jsxs)(Vl,{children:[(0,w.jsx)(Kl,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,w.jsx)(Ql,{selected:s.label==e.label})}),(0,w.jsx)(Xl,{children:e.label})]}))),(c=a,c in l?(0,w.jsx)(Jl,{children:"This field is required"}):null)]});var c}function Zl(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,formErrors:l}=e;(0,i.useEffect)((()=>{d(r)}),[r]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},d=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,w.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,w.jsx)(Fl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,w.jsx)(Yl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,w.jsx)(Gl,{component:e,formData:r,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}function es(e){var t,o,n,r;let{productId:s,setSearchParams:d,searchParams:c}=e;const{restaurantName:p}=(0,$.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:p,h=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let g=null;const{response:m,isLoading:f}=(0,ce.VL)({productId:s,onSuccess:()=>{}}),{response:b}=(0,uo.$)({productId:s});var C;((0,i.useEffect)((()=>{var e,t;null!==m&&void 0!==m&&m.en_price&&!f&&(J(parseFloat(m.en_price)),Z(parseFloat(null===m||void 0===m?void 0:m.en_price)),0===parseFloat(null===m||void 0===m||null===(e=m.category)||void 0===e?void 0:e.discount)?ie(parseFloat(null===m||void 0===m?void 0:m.discount)||0):ie(parseFloat(null===m||void 0===m||null===(t=m.category)||void 0===t?void 0:t.discount)||0))}),[f]),Ae().isEmpty(null===m||void 0===m?void 0:m.form_json))||(g=Ae().isEmpty(JSON.parse(null===m||void 0===m?void 0:m.form_json))?null===m||void 0===m||null===(C=m.category)||void 0===C?void 0:C.form_json:null===m||void 0===m?void 0:m.form_json);const[k,A]=(0,i.useState)({});(0,i.useEffect)((()=>{if(!Ae().isEmpty(g)){var e;const t=JSON.parse(g);if(A(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===m||void 0===m?void 0:m.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));z((()=>({...(0,po.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[g]);const[L,z]=(0,i.useState)({}),[S,_]=(0,i.useState)({}),T=Boolean(null===m||void 0===m?void 0:m.out_of_stock)||1===Number(null===m||void 0===m?void 0:m.out_of_stock),E=(0,v.Ah)(m,null===h||void 0===h?void 0:h.categories),[P,I]=(0,i.useState)(!1),[F,N]=(0,i.useState)(1),[B,R]=(0,i.useState)({x:0,y:0}),[D,O]=(0,i.useState)(!1),M=(0,i.useRef)(null),U=(0,i.useRef)(null),q=e=>{e.stopPropagation(),N(1),R({x:0,y:0}),I(!0)},W=()=>{I(!1)},Y=(0,j.wA)(),[H,X]=(0,i.useState)(1),[V,K]=(0,i.useState)(!1),[Q,J]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[G,Z]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[ee,te]=(0,i.useState)(""),[oe,ie]=(0,i.useState)(0),ne=e=>{Z(parseFloat(e)||0)},[re,ae]=(0,i.useState)(!0),[le,se]=(0,i.useState)(0),de=(0,i.useRef)(!1);(0,i.useEffect)((()=>(document.body.style.overflow=re?"hidden":"auto",()=>{document.body.style.overflow="auto"})),[re]);const he=e=>{if(e&&(e.preventDefault(),e.stopPropagation()),de.current)return;de.current=!0,document.body.style.overflow="auto";const t=new URLSearchParams(c);t.delete("productId"),window.history.replaceState({},"",`${window.location.pathname}${t.toString()?`?${t.toString()}`:""}`),d(t),ae(!1),se(0)},[ge,me]=(0,i.useState)(!1),fe=()=>{K(!0),se(le+1)},ve=()=>{K(!0),se(le-1)},ye=(0,i.useRef)(null),we=(0,i.useRef)(null),[$e,je]=(0,i.useState)(null);(0,i.useEffect)((()=>{const e=()=>{he()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const Ce=2===(null===k||void 0===k?void 0:k.version)&&Array.isArray(null===k||void 0===k?void 0:k.sizes);const ke=null!==h&&void 0!==h&&h.logoURL?`https://storage.googleapis.com/menugic-images/${h.logoURL}`:null;let Le=[...null!==(t=null===m||void 0===m?void 0:m.images)&&void 0!==t?t:[]];0===Le.length&&ke&&(Le=[{id:"fallback-logo",url:h.logoURL,isFallback:!0}]);const ze=Le.findIndex((e=>e.id===(null===m||void 0===m?void 0:m.new_cover_id)));if(ze>0){const[e]=Le.splice(ze,1);Le.unshift(e)}const[Se,_e]=(0,i.useState)({}),Te=e=>{_e((t=>({...t,[e]:!0})))},Ee="en"===(null===h||void 0===h?void 0:h.activeLanguage)?null===m||void 0===m?void 0:m.en_description:null===m||void 0===m?void 0:m.ar_description,Pe=(0,be.Q)(null===h||void 0===h?void 0:h.currency),Ie=(null===h||void 0===h?void 0:h.product_details_carousel_style)||"normal";return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)($a,{CloseAnimation:re,onClick:he}),(0,w.jsxs)(ja,{CloseAnimation:re,children:[(0,w.jsxs)(Oa,{CloseAnimation:re,children:[(0,w.jsx)(Ua,{onClick:he,CloseAnimation:re,children:(0,w.jsx)(Ba,{})}),(0,w.jsx)(Ma,{activeLanguage:null===h||void 0===h?void 0:h.activeLanguage,children:f?"\u2014":"en"===(null===h||void 0===h?void 0:h.activeLanguage)?null===m||void 0===m||null===(o=m.category)||void 0===o?void 0:o.en_category:null===m||void 0===m||null===(n=m.category)||void 0===n?void 0:n.ar_category}),(0,w.jsx)(sl,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),me(!0),setTimeout((()=>{me(!1)}),4e3)},CloseAnimation:re,style:{visibility:f?"hidden":"visible"},children:ge?(0,w.jsx)(Ut.RXm,{}):(0,w.jsx)(a.zU_,{})})]}),f?(0,w.jsxs)(Fa,{children:[(0,w.jsx)(Ia,{width:"100%",height:"40vh",radius:"16px",style:{maxWidth:"400px",marginBottom:"20px"}}),(0,w.jsx)(Ia,{width:"85%",height:"28px",style:{marginBottom:"12px"}}),(0,w.jsx)(Ia,{width:"45%",height:"22px",style:{marginBottom:"8px"}}),(0,w.jsx)(Ia,{width:"70%",height:"14px",style:{marginBottom:"6px"}}),(0,w.jsx)(Ia,{width:"60%",height:"14px"})]}):(0,w.jsxs)(i.Fragment,{children:[(0,w.jsx)(ka,{squareDimension:null===m||void 0===m?void 0:m.square_dimension,CloseAnimation:re,children:1===Le.length?(0,w.jsx)(La,{ref:ye,carouselIndex:0,children:(0,w.jsx)(za,{children:(0,w.jsxs)(Sa,{children:[!Se[0]&&(0,w.jsx)(Ea,{children:(0,w.jsx)(Ta,{})}),(0,w.jsx)(Na,{src:null!==(r=Le[0])&&void 0!==r&&r.url?(0,ue.V)(Le[0].url):ke||"",onLoad:()=>Te(0),onError:e=>{ke&&e.target.src!==ke&&(e.target.src=ke)},CloseAnimation:re,Loaded:Se[0],alt:"Image 0"}),(0,w.jsx)(ul,{onClick:q,children:(0,w.jsx)(y.gff,{})})]})})}):"normal"===Ie?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ra,{CloseAnimation:re,onClick:()=>{K(!0),0!==le&&ve()}}),(0,w.jsx)(Da,{CloseAnimation:re,onClick:()=>{K(!0),Le.length>le+1&&fe()}}),(0,w.jsx)(La,{carouselIndex:le,ref:ye,onTouchStart:e=>{je(e.touches[0].clientX)},onTouchMove:e=>{if($e){const i=e.touches[0].clientX-$e;if(i>5)0!==le&&ve();else if(i<-5){var t,o;(null!==(t=null===m||void 0===m||null===(o=m.images)||void 0===o?void 0:o.length)&&void 0!==t?t:0)>le+1&&fe()}je(null)}},children:Le.map(((e,t)=>(0,w.jsx)(za,{children:(0,w.jsxs)(Sa,{children:[!Se[t]&&(0,w.jsx)(Ea,{children:(0,w.jsx)(Ta,{})}),(0,w.jsx)(Na,{src:Se[t]||t===le?null!==e&&void 0!==e&&e.url?(0,ue.V)(e.url):ke||"":"",onLoad:()=>Te(t),onError:e=>{ke&&e.target.src!==ke&&(e.target.src=ke)},CloseAnimation:re,Loaded:Se[t],alt:`Image ${t}`}),t===le&&(0,w.jsx)(ul,{onClick:q,children:(0,w.jsx)(y.gff,{})})]})},e.id||t)))})]}):"effect-cards"===Ie?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ra,{CloseAnimation:re,onClick:()=>{var e;K(!0),null===(e=we.current)||void 0===e||e.slidePrev()}}),(0,w.jsx)(Aa,{$closeAnimation:re,children:(0,w.jsx)($t.RC,{onSwiper:e=>{we.current=e},onSlideChange:e=>{se(e.realIndex),K(!0)},modules:[jt.ZD],effect:"cards",grabCursor:!0,className:"product-details-swiper",initialSlide:0,children:Le.map(((e,t)=>(0,w.jsx)($t.qr,{children:(0,w.jsxs)(Sa,{children:[!Se[t]&&(0,w.jsx)(Ea,{children:(0,w.jsx)(Ta,{})}),(0,w.jsx)(Na,{$cardSlide:!0,src:Se[t]||t===le?null!==e&&void 0!==e&&e.url?(0,ue.V)(e.url):ke||"":"",onLoad:()=>Te(t),onError:e=>{ke&&e.target.src!==ke&&(e.target.src=ke)},CloseAnimation:re,Loaded:Se[t],alt:`Image ${t}`}),t===le&&(0,w.jsx)(ul,{onClick:q,children:(0,w.jsx)(y.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)}),(0,w.jsx)(Da,{CloseAnimation:re,onClick:()=>{var e;K(!0),null===(e=we.current)||void 0===e||e.slideNext()}})]}):(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Aa,{$closeAnimation:re,$paginationFraction:!0,children:(0,w.jsx)($t.RC,{onSwiper:e=>{we.current=e},onSlideChange:e=>{se(e.realIndex),K(!0)},modules:[jt.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:Le.map(((e,t)=>(0,w.jsx)($t.qr,{children:(0,w.jsxs)(Sa,{children:[!Se[t]&&(0,w.jsx)(Ea,{children:(0,w.jsx)(Ta,{})}),(0,w.jsx)(Na,{$cardSlide:!0,src:Se[t]||t===le?null!==e&&void 0!==e&&e.url?(0,ue.V)(e.url):ke||"":"",onLoad:()=>Te(t),onError:e=>{ke&&e.target.src!==ke&&(e.target.src=ke)},CloseAnimation:re,Loaded:Se[t],alt:`Image ${t}`}),t===le&&(0,w.jsx)(ul,{onClick:q,children:(0,w.jsx)(y.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)})})}),1!==Le.length&&(0,w.jsx)(Ll,{images:Le,carouselIndex:le,CloseAnimation:re,carouselSwiped:V}),(0,w.jsx)(Ya,{children:(0,w.jsx)(Ha,{children:(0,w.jsxs)(Xa,{CloseAnimation:re,activeLanguage:h.activeLanguage,children:[(0,w.jsxs)(Va,{activeLanguage:h.activeLanguage,children:[(0,w.jsx)(Ka,{activeLanguage:h.activeLanguage,children:"en"==h.activeLanguage?null===m||void 0===m?void 0:m.en_name:null===m||void 0===m?void 0:m.ar_name}),!Ae().isEmpty(null===m||void 0===m?void 0:m.en_price)&&(0,w.jsxs)(Ja,{children:[(0,w.jsx)(Ga,{activeLanguage:h.activeLanguage,discounted:0!=oe,children:(0,pe.T)(G,Pe)}),0!=oe&&(0,w.jsx)(Za,{activeLanguage:h.activeLanguage,children:(0,pe.T)(G*(1-parseFloat(oe)/100),Pe)})]})]}),(0,w.jsx)(Qa,{activeLanguage:h.activeLanguage,dangerouslySetInnerHTML:{__html:Ee}}),(T||E)&&(0,w.jsx)(gl,{children:E?(0,v.YO)(h.activeLanguage):"en"===h.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,w.jsx)(co.A,{macros:null===m||void 0===m?void 0:m.macros,activeLanguage:null===h||void 0===h?void 0:h.activeLanguage}),Ce&&(0,w.jsx)(so.A,{options:k,formData:L,setFormData:z,formErrors:S,activeLanguage:h.activeLanguage,basePrice:null===m||void 0===m?void 0:m.en_price,onPriceChange:ne}),!Ce&&(null===k||void 0===k?void 0:k.components)&&(0,w.jsx)(Zl,{formSchema:k,onPriceChange:ne,formData:L,setFormData:z,basePrice:null===m||void 0===m?void 0:m.en_price,formErrors:S}),(0,w.jsxs)(dl,{activeLanguage:h.activeLanguage,children:[(0,w.jsx)(cl,{children:"en"==h.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,w.jsx)(pl,{activeLanguage:h.activeLanguage,onChange:e=>te(e.target.value),placeholder:"en"==h.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),!T&&!E&&(0,w.jsxs)(tl,{CloseAnimation:re,children:[(0,w.jsxs)(nl,{CloseAnimation:re,children:[(0,w.jsx)(rl,{onClick:()=>{X(H+1)},children:"+"}),(0,w.jsx)(ll,{children:H}),(0,w.jsx)(al,{onClick:()=>{H>1&&X(H-1)},children:"-"})]}),(0,w.jsxs)(ol,{onClick:()=>{if(E)return;if(Ce){var e;const t={};if((null===(e=k.sizes)||void 0===e?void 0:e.length)>0&&(null===L||void 0===L||!L.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void _(t)}else if("{}"!==JSON.stringify(k)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(k,L);if(Object.keys(e).length>0)return void _(e)}let t=G*(1-parseFloat(oe)/100);setTimeout((()=>{c.delete("productId"),d(c),document.body.style.overflow="auto"}),800),Y((0,xe.bE)(x,m,H,L,t,ee)),ae(!1),X(1)},children:["en"==h.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",(0,w.jsx)(il,{children:(0,pe.T)(H*(G*(1-parseFloat(oe)/100)),Pe)})]})]}),E&&(0,w.jsx)(tl,{CloseAnimation:re,children:(0,w.jsx)(ol,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed",justifyContent:"center"},children:(0,v.YO)(h.activeLanguage)})})]})]}),P&&(0,w.jsxs)(xl,{onClick:W,onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;U.current=Math.hypot(t,o)}else 1===e.touches.length&&(O(!0),M.current={x:e.touches[0].clientX,y:e.touches[0].clientY})},onTouchMove:e=>{if(2===e.touches.length&&U.current){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o),n=i/U.current;N((e=>Math.min(Math.max(e*n,1),5))),U.current=i}else if(1===e.touches.length&&D&&F>1){const t=e.touches[0],o=t.clientX-M.current.x,i=t.clientY-M.current.y;R((e=>({x:e.x+o/F,y:e.y+i/F}))),M.current={x:t.clientX,y:t.clientY}}},onTouchEnd:()=>{O(!1),U.current=null,M.current=null},children:[(0,w.jsx)(hl,{onClick:W,children:(0,w.jsx)(l.$8F,{})}),(0,w.jsx)(ml,{src:(()=>{const e=Le[le];return e&&null!==e&&void 0!==e&&e.url?(0,ue.V)(e.url):ke||""})(),alt:"Zoomed",$scale:F,$translateX:B.x,$translateY:B.y,$dragging:D,onClick:e=>e.stopPropagation(),onDoubleClick:()=>{F>1?(N(1),R({x:0,y:0})):N(2.5)}})]})]})}const ts=r.Ay.div`
position: fixed;
bottom: ${e=>"share"==e.showPopup?"0%":"-100%"};
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: all 0.8s ease-in-out;
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 5;
padding-bottom: 10vh;
`,os=r.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,is=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,ns=(r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,r.Ay)(y.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),rs=(0,r.Ay)(Ce.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,as=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,ls=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,ss=r.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,ds=r.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,cs=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,ps=(0,r.Ay)(a.EcP)`
font-size: 24px;
color:#51C288;
`,us=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background: linear-gradient(45deg, 
    rgba(254, 218, 117, 0.2),  /* Light Yellow */
    rgba(250, 126, 30, 0.2),   /* Orange */
    rgba(214, 41, 118, 0.2),   /* Pink */
    rgba(150, 47, 191, 0.2),   /* Purple */
    rgba(79, 91, 213, 0.2)     /* Blue */
  );

background-size: 300% 300%; /* Creates a smooth animated effect */`,xs=(0,r.Ay)(a.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,hs=r.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,gs=r.Ay.div`
width: 100%;
margin-top: 20px;
background-color: ${e=>e.theme.mainColor};
display: flex;
align-items: center;
position: relative;
padding-top: 10px;
padding-bottom: 10px;
padding-left: 5px;
border-radius: 5px;

`,ms=r.Ay.div`
width: 85%;
overflow: hidden;

`,fs=r.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,vs=(0,r.Ay)(a.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,bs=(0,r.Ay)(Ut.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function ys(e){let{showPopup:t,popupHandler:o,activeCategory:n}=e;const{restaurantName:r}=(0,$.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r;(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[l].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[s,d]=(0,i.useState)(!1);return(0,w.jsxs)(ts,{showPopup:t,children:[(0,w.jsx)(rs,{onClick:()=>{o(null)}}),(0,w.jsxs)(os,{children:[(0,w.jsx)(as,{children:"Share Category"}),(0,w.jsxs)(ss,{children:[(0,w.jsxs)(ds,{children:[(0,w.jsx)(cs,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(n),children:(0,w.jsx)(ps,{})}),(0,w.jsx)(hs,{children:"Whatsapp"})]}),(0,w.jsxs)(ds,{children:[(0,w.jsx)(us,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,w.jsx)(xs,{})}),(0,w.jsx)(hs,{children:"Instagram"})]})]}),(0,w.jsx)(ls,{children:"Get Link"}),(0,w.jsxs)(gs,{children:[(0,w.jsx)(ms,{children:(0,w.jsx)(fs,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(n)})}),s?(0,w.jsx)(bs,{}):(0,w.jsx)(vs,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),d(!0),setTimeout((()=>{d(!1)}),4e3)})(n)})]})]}),(0,w.jsxs)(is,{children:["Copyright",(0,w.jsx)(ns,{}),"2024 ",(0,w.jsx)(k.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}const ws=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,$s=r.Ay.div`
  position: fixed;
  top: ${e=>e.showInstallPopup?"20px":"-100%"};
  left: 50%;
  transform: translateX(-50%);
  background: ${e=>e.theme.popupbackgroundColor};
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 2000;
  animation: ${ws} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,js=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,Cs=r.Ay.div`
  display: flex;
  gap: 10px;
`,ks=r.Ay.button`
  background:${e=>e.theme.mainColor};;
  color: ${e=>e.theme.popupbackgroundColor};
  padding: 10px 15px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 5px;
  &:focus{
    outline: none;
  }
`,As=r.Ay.button`
  background:${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbackgroundColor};
  padding: 10px 15px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 5px;
  &:focus{
    outline: none;
  }

`,Ls=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:n}=e;return(0,w.jsxs)($s,{showInstallPopup:n,children:[(0,w.jsxs)(js,{children:["Access ",(0,w.jsx)("b",{children:i})," anytime with one tap ",(0,w.jsx)("b",{children:"Install The App!"})]}),(0,w.jsxs)(Cs,{children:[(0,w.jsx)(ks,{onClick:t,children:"Install"}),(0,w.jsx)(As,{onClick:o,children:"Dismiss"})]})]})},zs=r.Ay.div`
  width: 100%;
  padding: 12px 4%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  background-color: ${e=>e.theme.backgroundColor};

  @media (min-width: 768px) {
    padding: 16px 5%;
  }
`,Ss=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  width: 100%;
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
`,_s=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  border-radius: 16px;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.BoxColor)||(null===(o=e.theme)||void 0===o?void 0:o.categoryUnActive)||"#ffffff"}};
  border: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}15`:"rgba(0, 123, 255, 0.08)"}};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  &:hover {
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
    border-color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.25)"}};
    transform: translateY(-4px);
  }
`,Ts=r.Ay.div`
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}0a`:"rgba(0, 123, 255, 0.04)"}};
`,Es=r.Ay.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  ${_s}:hover & {
    transform: scale(1.06);
  }
`,Ps=r.Ay.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  opacity: 0.4;
`,Is=r.Ay.div`
  display: block;
  width: 100%;
  padding: 12px 10px;
  font-size: 13px;
  font-weight: 600;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 14px 12px;
    font-size: 15px;
  }
`,Fs=e=>{let{category:t,logoURL:o,activeLanguage:n,onCategoryClick:r}=e;const[a,l]=(0,i.useState)(!1),s="en"===n?t.en_category:t.ar_category,d=t.image_url?(0,ue.V)(t.image_url):null,c=d&&!a;return(0,w.jsxs)(_s,{onClick:()=>r(t.id),children:[(0,w.jsx)(Ts,{children:c?(0,w.jsx)(Es,{src:d,alt:s,onError:()=>l(!0)}):o&&!a?(0,w.jsx)(Es,{src:o,alt:s,onError:()=>l(!0)}):(0,w.jsx)(Ps,{children:(0,w.jsx)(me.x7F,{size:32})})}),(0,w.jsxs)(Is,{activeLanguage:n,children:[s,(0,v.$1)(t)&&(0,w.jsx)(b.MV,{lang:n,style:{marginInlineStart:6}})]})]})};function Ns(e){let{categories:t,onCategoryClick:o}=e;const{restaurantName:i}=(0,$.g)(),n=window.location.hostname.split(".")[0],r="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,a=(0,j.d4)((e=>{var t,o;return null===(t=e.restaurant)||void 0===t||null===(o=t[r])||void 0===o?void 0:o.activeLanguage})),l=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[r]})),s=null!==l&&void 0!==l&&l.logoURL?`https://storage.googleapis.com/menugic-images/${l.logoURL}`:null;return(0,w.jsx)(zs,{children:(0,w.jsx)(Ss,{children:null===t||void 0===t?void 0:t.sort(((e,t)=>(t.priority||0)-(e.priority||0))).map((e=>(0,w.jsx)(Fs,{category:e,logoURL:s,activeLanguage:a,onCategoryClick:o},e.id)))})})}const Bs=r.Ay.div`
  width: 100%;
  background-color: ${e=>e.theme.backgroundColor||e.theme.backgroundcolor||"#F6F5F5"};
  position: relative;
  z-index: 100;
  margin-bottom: 0;
`,Rs=(r.Ay.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  position: relative;
  padding: 12px 5%;
  min-height: 50px;
  
  @media (min-width: 768px) {
    padding: 14px 5%;
    min-height: 60px;
  }
`,r.Ay.div`
  position: absolute;
  left: 5%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  
  @media (min-width: 768px) {
    left: 5%;
  }
`,r.Ay.img`
  max-width: 200px;
  max-height: 60px;
  object-fit: contain;
  
  @media (min-width: 768px) {
    max-width: 250px;
    max-height: 70px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1;
  flex-shrink: 0;
  
  @media (min-width: 768px) {
    gap: 16px;
  }
`),Ds=(r.Ay.div`
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  font-size: 27px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`,r.Ay.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: none;
  box-shadow: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: ${e=>e.theme.mainColor||"#333333"};
  font-size: 18px;
  
  &:hover {
    transform: scale(1.1);
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
  
  &:active {
    transform: scale(1);
  }
  
  @media (min-width: 768px) {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 0;
  min-height: 44px;
  
  @media (min-width: 768px) {
    padding: 14px 0;
  }
`),Os=r.Ay.div`
  width: 100%;
  padding: 0 5% 14px 5%;
  
  @media (min-width: 768px) {
    padding: 0 5% 16px 5%;
  }
`,Ms=r.Ay.div`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  height: 48px;
  display: flex;
  align-items: center;
  gap: 10px;
  
  @media (min-width: 768px) {
    height: 52px;
    gap: 12px;
  }
`,Us=r.Ay.div`
  flex: 1;
  display: flex;
  align-items: center;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  background: ${e=>e.theme.searchbackground||e.theme.backgroundColor||"#ffffff"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  &:focus-within {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    transform: translateY(-1px);
  }
`,qs=r.Ay.div`
  position: absolute;
  left: ${e=>"en"===e.activeLanguage?"16px":"auto"};
  right: ${e=>"en"===e.activeLanguage?"auto":"16px"};
  font-size: 20px;
  color: ${e=>e.theme.searchTextColor||"#999999"};
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`,Ws=r.Ay.input`
  width: 100%;
  height: 100%;
  background-color: ${e=>e.theme.searchbackground||e.theme.backgroundColor||"#ffffff"};
  border: 1px solid rgba(0, 0, 0, 0.08);
  outline: none;
  padding-left: ${e=>"en"===e.activeLanguage?"48px":"16px"};
  padding-right: ${e=>"en"===e.activeLanguage?"16px":"48px"};
  color: ${e=>e.theme.searchTextColor||e.theme.textColor||"#333333"};
  font-size: 15px;
  transition: all 0.3s ease;

  &::placeholder {
    color: ${e=>e.theme.searchTextColor||"#999999"};
    opacity: 0.6;
  }

  &:focus {
    border-color: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}40`};
  }

  @media (min-width: 768px) {
    font-size: 16px;
  }
`,Ys=r.Ay.button`
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}20`};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  border-radius: 10px;
  cursor: pointer;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  min-width: 44px;
  min-height: 44px;
  flex-shrink: 0;
  
  &:hover {
    background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
    border-color: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}50`};
    transform: translateX(-1px);
    box-shadow: 0 2px 6px ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}25`};
  }
  
  &:active {
    transform: translateX(0) scale(0.98);
    transition: all 0.1s ease;
  }
  
  @media (min-width: 768px) {
    padding: 11px;
    border-radius: 11px;
  }
`,Hs=r.Ay.div`
  font-size: 20px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  
  @media (min-width: 768px) {
    font-size: 22px;
  }
`,Xs=r.Ay.h2`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||e.theme.textcolor||"#1a1a1a"};
  margin: 0;
  flex: 1;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.2px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 4px;
  
  @media (min-width: 768px) {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.3px;
    padding: 0 6px;
  }
`,Vs=r.Ay.button`
  height: 100%;
  min-width: 64px;
  font-size: 14px;
  padding: 0 16px;
  border-radius: 12px;
  font-weight: 500;
  gap: 6px;
  flex-direction: row;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${e=>e.theme.searchbackground||e.theme.backgroundColor||"#ffffff"};
  color: ${e=>e.theme.searchTextColor||e.theme.textColor||"#333333"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.08);
  outline: none;
  -webkit-tap-highlight-color: transparent;
  flex-shrink: 0;
  
  &:hover {
    background-color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"}15;
    color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  &:active {
    transform: translateY(0);
    transition: all 0.15s ease;
  }

  @media (min-width: 768px) {
    min-width: 72px;
    padding: 0 18px;
    font-size: 15px;
  }
`,Ks=r.Ay.div`
  color: inherit;
  font-size: 18px;
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${Vs}:hover & {
    transform: scale(1.1);
  }

  @media (min-width: 768px) {
    font-size: 20px;
  }
`;function Qs(e){let{categoryId:t,categories:o,onBack:i,searchText:n,setSearchText:r,setshowSidebar:a,showSidebar:s,popupHandler:d}=e;const{restaurantName:c}=(0,$.g)(),u=((0,j.wA)(),window.location.hostname.split(".")[0]),x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:c,h=((0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]})),(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[x])||void 0===o?void 0:o.activeLanguage)||"en"}))),g=null===o||void 0===o?void 0:o.find((e=>e.id==t||e.id===t)),m=g?"en"===h?g.en_category:g.ar_category:"Category";return(0,w.jsxs)(Bs,{children:[(0,w.jsxs)(Ds,{children:[(0,w.jsx)(Ys,{onClick:i,"aria-label":"Back to categories",children:(0,w.jsx)(Hs,{as:l.NEn})}),(0,w.jsxs)(Xs,{activeLanguage:h,children:[m,(0,v.$1)(g)&&(0,w.jsx)(b.MV,{lang:h,style:{marginInlineStart:6}})]}),(0,w.jsx)(Rs,{})]}),(0,w.jsx)(Os,{children:(0,w.jsxs)(Ms,{children:[(0,w.jsxs)(Us,{children:[(0,w.jsx)(qs,{activeLanguage:h,children:(0,w.jsx)(p.Xj1,{})}),(0,w.jsx)(Ws,{type:"text",activeLanguage:h,dir:"en"===h?"ltr":"rtl",placeholder:"en"===h?"Search Products":"\u0627\u0644\u0628\u062d\u062b \u0639\u0646 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a",onChange:e=>{r(e.target.value)},value:n||""})]}),(0,w.jsxs)(Vs,{onClick:()=>{window.history.pushState({},""),d("share")},activeLanguage:h,children:["en"===h&&(0,w.jsx)(Ks,{children:(0,w.jsx)(l.LZ_,{})}),"en"===h?"Share":"\u0646\u0634\u0631","en"!==h&&(0,w.jsx)(Ks,{children:(0,w.jsx)(l.LZ_,{})})]})]})})]})}const Js=r.i7`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Gs=r.Ay.div`
  width: 100%;
  min-height: 100vh;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  animation: ${Js} 0.5s ease-in;
  position: relative;
  display: flex;
  flex-direction: column;
`,Zs=(r.Ay.section`
  width: 100%;
  padding: 32px 48px 0px 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: ${e=>e.theme.heroSectionBackgroundColor||e.theme.homepageBackgroundColor||e.theme.backgroundColor||"#f8f9fa"};
  
  @media (min-width: 768px) {
    padding: 44px 5%;
  }
`,r.Ay.img`
  max-width: 430px;
  max-height: 320px;
  object-fit: contain;
  margin-bottom: 24px;
  
  @media (min-width: 768px) {
    max-width: 520px;
    max-height: 390px;
    margin-bottom: 32px;
  }
`,r.Ay.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 16px 0px;
  margin-bottom: 24px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  position: relative;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.homepageCategoriesBackgroundColor)||"transparent"}};
  
  /* Hide scrollbar */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
  
  /* Scrollable indicator gradient - right side for LTR, left side for RTL */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    ${e=>"ar"===e.activeLanguage?"left: 0;":"right: 0;"}
    width: 60px;
    
    pointer-events: none;
    z-index: 1;
    opacity: ${e=>e.showScrollIndicator?.6:0};
    transition: opacity 0.3s ease;
  }
  
  /* Show indicator when content is scrollable and hovering */
  &:hover::after {
    opacity: ${e=>e.showScrollIndicator?.9:0};
  }
  
  @media (min-width: 768px) {
    padding: 24px 0px;
    margin-bottom: 32px;
    
    &::after {
      width: 70px;
    }
  }
`,r.Ay.div`
  position: absolute;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  top: 95%;
  transform: translateY(-50%);
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666"}};
  opacity: 0.7;
  white-space: nowrap;
  pointer-events: none;
  z-index: 2;
  animation: fadeInOut 2s ease-in-out infinite;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @keyframes fadeInOut {
    0%, 100% {
      opacity: 0.7;
    }
    50% {
      opacity: 0.4;
    }
  }
  
  @media (min-width: 768px) {
    ${e=>"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
    font-size: 13px;
  }
`,r.Ay.div`
  display: flex;
  gap: 0px;
  padding: 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  align-items: flex-start;
  width: max-content;
  
  @media (min-width: 768px) {
    gap: 15px;
  }
`,r.Ay.button`
  position: relative;
  width: 100%;
  max-width: 320px;
  height: 56px;
  font-size: 16px;
  font-weight: 600;
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 14px;
  padding: 0;
  cursor: ${e=>e.swipeProgress>=.6?"pointer":"default"};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 4px 16px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}40`:"rgba(0, 123, 255, 0.4)"}};
  margin: 32px auto;
  overflow: hidden;
  user-select: none;
  display: block;
  
  &:hover {
    ${e=>e.swipeProgress>=.6?`\n      background: ${e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#0056b3"};\n      transform: translateY(-2px);\n      box-shadow: 0 6px 20px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}50`:"rgba(0, 123, 255, 0.5)"}};\n    `:""}
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    max-width: 380px;
    height: 64px;
    font-size: 18px;
    margin: 32px auto;
  }
`,r.Ay.span`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: ${e=>"ar"===e.activeLanguage?"translate(calc(-50% - 30px), -50%)":"translate(-50%, -50%)"};
  transition: opacity 0.3s ease;
  opacity: ${e=>1-e.swipeProgress};
  white-space: nowrap;
  z-index: 2;
  margin: 0px 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  
  @media (min-width: 768px) {
    transform: ${e=>"ar"===e.activeLanguage?"translate(calc(-50% - 35px), -50%)":"translate(-50%, -50%)"};
  }
`,r.Ay.div`
  position: absolute;
  ${e=>{const t=16+240*e.swipeProgress;return"ar"===e.activeLanguage?`right: ${t}px;`:`left: ${t}px;`}}
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #ffffff;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 3;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  
  &:hover {
    background: rgba(255, 255, 255, 0.35);
    transform: translateY(-50%) scale(1.1);
  }
  
  @media (min-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 22px;
    ${e=>{const t=20+324*e.swipeProgress;return"ar"===e.activeLanguage?`right: ${t}px;`:`left: ${t}px;`}}
  }
`,r.Ay.div`
  position: fixed;
  top: 20px;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  z-index: 1000;
  
  @media (min-width: 768px) {
    top: 30px;
    ${e=>"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
  }
`,r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
  border-radius: 10px;
  width: 60px;
  height: 25px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`,r.Ay.div`
  width: 100%;
  background-color: ${e=>e.theme.languagebackground||"#f0f0f0"};
  opacity: 0.6;
  position: absolute;
  height: 100%;
  z-index: 1;
  border-radius: 10px;
`,r.Ay.div`
  position: absolute;
  background-color: ${e=>e.theme.languagebackground||"#f0f0f0"};
  left: ${e=>"en"===e.activeLanguage?"0px":"32px"};
  transition: all ease-in-out 0.2s;
  height: 100%;
  width: 50%;
  z-index: 2;
  border-radius: 10px;
`,r.Ay.div`
  z-index: 3;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  color: ${e=>e.activeLanguage===e.language?e.theme.mainColor||"#007bff":e.theme.languageTextColor||"#333333"};
  transition: color 0.2s ease;
  user-select: none;
  
  &:hover {
    color: ${e=>e.theme.mainColor||"#007bff"};
  }
`,r.Ay.section`
  width: 100%;
  position: relative;
  margin-bottom: 40px;
  
  @media (min-width: 768px) {
    margin-bottom: 60px;
  }
`,r.Ay.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  background: ${e=>e.theme.mainColor||"#007bff"};
`,r.Ay.div`
  display: flex;
  width: 100%;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
`,r.Ay.div`
  min-width: 100%;
  width: 100%;
  flex-shrink: 0;
  opacity: ${e=>e.active?1:0};
  transition: opacity 0.5s ease;
  display: ${e=>e.active?"block":"none"};
`,r.Ay.img`
  width: 100%;
  height: 50vh;
  object-fit: cover;
  display: block;
  
  @media (min-width: 768px) {
    height: 60vh;
  }
  
  @media (min-width: 1024px) {
    height: 70vh;
  }
`,r.Ay.button`
  position: absolute;
  top: 50%;
  ${e=>"prev"===e.direction?"ar"===e.activeLanguage?"right: 20px;":"left: 20px;":"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 24px;
  color: ${e=>e.theme.mainColor||"#007bff"};
  transition: all 0.3s ease;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  
  &:hover {
    background: #ffffff;
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  
  &:active {
    transform: translateY(-50%) scale(0.95);
  }
  
  @media (min-width: 768px) {
    width: 56px;
    height: 56px;
    font-size: 28px;
    ${e=>"prev"===e.direction?"ar"===e.activeLanguage?"right: 30px;":"left: 30px;":"ar"===e.activeLanguage?"left: 30px;":"right: 30px;"}
  }
`,r.Ay.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
  
  @media (min-width: 768px) {
    bottom: 30px;
    gap: 12px;
  }
`,r.Ay.button`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.active?"#ffffff":"rgba(255, 255, 255, 0.5)"};
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  
  &:hover {
    background: ${e=>e.active?"#ffffff":"rgba(255, 255, 255, 0.8)"};
    transform: scale(1.2);
  }
  
  @media (min-width: 768px) {
    width: 12px;
    height: 12px;
  }
`,r.Ay.h2`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0 0 24px 0;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 16px;
    margin-bottom: 32px;
  }
`,r.Ay.section`
  width: 100%;
  padding: 20px 0px;
  max-width: 1200px;
  margin: 0 auto;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    padding: 60px 5%;
  }
`,r.Ay.div`
  min-width: 120px;
  width: 120px;
  flex-shrink: 0;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: flex-start;
  gap: 10px;
  
  &:hover {
    transform: translateY(-4px) scale(1.05);
  }
  
  @media (min-width: 768px) {
    min-width: 160px;
    width: 160px;
    gap: 14px;
  }
`),ed=(r.Ay.div`
  display: flex;
  align-items: center;
  gap: 16px;
  background: ${e=>e.theme.BoxColor||"#ffffff"};
  border-radius: 20px;
  padding: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
  flex-direction: ${e=>(e.isEven,"ar"===e.activeLanguage?"row-reverse":"row")};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  width: 100%;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    ${e=>e.isEven?"ar"===e.activeLanguage?"right: 0;":"left: 0;":"ar"===e.activeLanguage?"left: 0;":"right: 0;"}
    width: 4px;
    height: 100%;
    background: linear-gradient(180deg, ${e=>e.theme.mainColor||"#007bff"} 0%, ${e=>e.theme.mainColor||"#0056b3"} 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    
    &::before {
      opacity: 1;
    }
  }
  
  @media (min-width: 768px) {
    padding: 22px 26px;
    gap: 26px;
  }
`,r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  z-index: 2;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,r.Ay.h3`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0;
  line-height: 1.3;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  max-width: 90px;
  text-align: center;
  word-wrap: break-word;
  word-break: break-word;
  white-space: normal;
  
  @media (min-width: 768px) {
    font-size: 14px;
    max-width: 120px;
  }
`,r.Ay.p`
  font-size: 13px;
  font-weight: 400;
  color: ${e=>e.theme.textColor||"#666"};
  margin: 6px 0 0 0;
  line-height: 1.5;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    font-size: 14px;
    margin-top: 8px;
  }
`,r.Ay.img`
  width: 84px;
  height: 84px;
  border-radius: 16px;    
  padding: 8px;
  object-fit: contain;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 2px solid ${e=>e.theme.mainColor||"#007bff"}20;
  transition: all 0.3s ease;
  z-index: 2;
  position: relative;
  
  ${Zs}:hover & {
    transform: scale(1.05) rotate(${e=>e.isEven?"-5deg":"5deg"});
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    border-color: ${e=>e.theme.mainColor||"#007bff"}40;
  }
  
  @media (min-width: 768px) {
    width: 120px;
    height: 120px;
    border-radius: 22px;
  }
`,r.Ay.button`
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background: ${e=>e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 16px ${e=>e.theme.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"};
  display: block;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${e=>e.theme.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.4)"};
    background: ${e=>e.theme.mainColor||"#0056b3"};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    padding: 16px 36px;
    font-size: 16px;
    max-width: 440px;
  }
`,r.Ay.section`
  width: 100%;
  padding: 40px 16px;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.valueCardsSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.homepageBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#ffffff"}};
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 56px 16px;
  }
`),td=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,od=r.Ay.div`
  text-align: center;
  margin-bottom: 32px;
`,id=r.Ay.p`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  margin: 0 0 12px 0;
`,nd=(r.Ay.h2`
  font-size: 1.875rem;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0;
  @media (min-width: 768px) {
    font-size: 2.25rem;
  }
`,r.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
`),rd=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 16px;
  text-align: left;
  padding: 18px 16px;
  border-radius: 12px;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.valueCardBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.backgroundColor)||"#f8f9fa"}};
  border-left: 4px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  &:hover {
    background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.04)"}};
    border-left-width: 6px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  }
  @media (min-width: 768px) {
    padding: 20px 20px;
    gap: 18px;
  }
`,ad=rd,ld=r.Ay.div`
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: 50%;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  ${rd}:hover & {
    transform: scale(1.08);
    box-shadow: 0 4px 12px ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.25)"}};
  }
`,sd=r.Ay.div`
  flex: 1;
  min-width: 0;
`,dd=r.Ay.h3`
  font-size: 1.0625rem;
  font-weight: 600;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0 0 6px 0;
`,cd=r.Ay.p`
  font-size: 13px;
  line-height: 1.5;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#666"}};
  margin: 0;
`,pd=r.Ay.section`
  width: 100%;
  padding: 40px 16px;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.featuredProductsSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.homepageBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#f8f9fa"}};
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 56px 16px;
  }
`,ud=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,xd=r.Ay.div`
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.valueCardBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.backgroundColor)||"#ffffff"}};
  border-radius: 24px;
  border: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}18`:"rgba(0, 123, 255, 0.1)"}};
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  padding: 32px 24px;
  @media (min-width: 768px) {
    padding: 48px;
  }
`,hd=r.Ay.div`
  text-align: center;
`,gd=r.Ay.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0 0 6px 0;
  @media (min-width: 768px) {
    font-size: 1.5rem;
  }
`,md=r.Ay.p`
  font-size: 14px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#666"}};
  margin: 0 0 24px 0;
`,fd=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 24px;
  @media (min-width: 768px) {
    gap: 16px;
    margin-top: 32px;
  }
`,vd=r.Ay.div`
  padding: 16px;
  border-radius: 12px;
  background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.04)"}};
`,bd=r.Ay.p`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  margin: 0;
  @media (min-width: 768px) {
    font-size: 2rem;
  }
`,yd=r.Ay.p`
  font-size: 11px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#666"}};
  margin: 4px 0 0 0;
`,wd=r.Ay.section`
  width: 100%;
  padding: 40px 16px;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.categoriesSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.homepageBackgroundColor)||(null!==(i=e.theme)&&void 0!==i&&i.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.04)")}};
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 56px 16px;
  }
`,$d=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,jd=r.Ay.div`
  text-align: center;
  margin-bottom: 28px;
`,Cd=r.Ay.p`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  margin: 0 0 12px 0;
`,kd=(r.Ay.h2`
  font-size: 1.875rem;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0;
  @media (min-width: 768px) {
    font-size: 2.25rem;
  }
`,r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
`),Ad=r.Ay.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  border-radius: 16px;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.BoxColor)||(null===(o=e.theme)||void 0===o?void 0:o.categoryUnActive)||"#ffffff"}};
  border: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}15`:"rgba(0, 123, 255, 0.08)"}};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
  overflow: hidden;
  &:hover {
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
    border-color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.25)"}};
    transform: translateY(-4px);
  }
`,Ld=r.Ay.div`
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}0a`:"rgba(0, 123, 255, 0.04)"}};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  ${Ad}:hover & img {
    transform: scale(1.06);
  }
`,zd=r.Ay.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  opacity: 0.4;
`,Sd=r.Ay.span`
  display: block;
  width: 100%;
  padding: 12px 10px;
  font-size: 13px;
  font-weight: 600;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  text-align: center;
  @media (min-width: 768px) {
    padding: 14px 12px;
    font-size: 15px;
  }
`,_d=(r.Ay.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  margin-inline-start: 8px;
  font-size: 11px;
  font-weight: 600;
  color: #16a34a;
  background: #dcfce7;
  border-radius: 9999px;
  line-height: 1.4;
`,r.Ay.section`
  width: 100%;
  padding: 0px 20px 0px 20px;
  max-width: 1200px;
  margin: 0 auto;
  background: ${e=>e.theme.locationsSectionBackgroundColor||e.theme.homepageBackgroundColor||e.theme.backgroundColor||"#f8f9fa"};
  
  @media (min-width: 768px) {
    padding: 24px 5%;
  }
`,r.Ay.div`
  background: ${e=>e.theme.hplocationBackgroundColor||e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 8px 16px;
  margin-bottom: 10px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    ${e=>"ar"===e.activeLanguage?"right: 0;":"left: 0;"}
    width: 4px;
    height: 100%;
    background: linear-gradient(180deg, ${e=>e.theme.mainColor||"#007bff"} 0%, ${e=>e.theme.mainColor||"#0056b3"} 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    border-color: rgba(0, 123, 255, 0.2);
    
    &::before {
      opacity: 1;
    }
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  @media (min-width: 768px) {
    padding: 14px 20px;
    margin-bottom: 12px;
  }
`,r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`),Td=r.Ay.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
`,Ed=r.Ay.div`
  position: relative;
  background: #ffffff;
  border-radius: 20px;
  padding: 32px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  z-index: 1001;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  animation: ${Js} 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  @media (min-width: 768px) {
    padding: 40px;
    max-width: 450px;
  }
`,Pd=r.Ay.button`
  position: absolute;
  top: 16px;
  ${e=>"ar"===e.activeLanguage?"left: 16px;":"right: 16px;"}
  background: transparent;
  border: none;
  font-size: 32px;
  color: #999;
  cursor: pointer;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f0f0f0;
    color: #333;
    transform: rotate(90deg);
  }
`,Id=r.Ay.h3`
  font-size: 24px;
  font-weight: 700;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0 0 24px 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  text-align: center;
  
  @media (min-width: 768px) {
    font-size: 26px;
    margin-bottom: 28px;
  }
`,Fd=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  align-items: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,Nd=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  align-items: center;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,Bd=r.Ay.p`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#666"};
  margin: 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  text-align: center;
  
  ${e=>e.location&&`\n    font-weight: 400;\n    line-height: 1.6;\n    color: ${e.theme.textColor||"#555"};\n    margin-top: 4px;\n  `}
  
  @media (min-width: 768px) {
    font-size: 15px;
  }
`,Rd=r.Ay.a`
  font-size: 18px;
  font-weight: 600;
  color: ${e=>e.whatsapp?"#25D366":e.theme.mainColor||"#007bff"};
  text-decoration: none;
  display: block;
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  text-align: center;
  
  &:hover {
    color: ${e=>e.whatsapp?"#128C7E":e.theme.mainColor||"#0056b3"};
    text-decoration: underline;
  }
  
  @media (min-width: 768px) {
    font-size: 20px;
  }
`,Dd=r.Ay.a`
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  background: ${e=>e.theme.mainColor||"#007bff"};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 32px;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 2px 8px ${e=>e.theme.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"};
  margin-top: 8px;
  width: 70%;
  max-width: 280px;
  
  &:hover {
    background: ${e=>e.theme.mainColor||"#0056b3"};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${e=>e.theme.mainColor?`${e.theme.mainColor}40`:"rgba(0, 123, 255, 0.4)"};
    text-decoration: none;
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    font-size: 17px;
    padding: 16px 36px;
  }
`,Od=(r.Ay.h3`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>e.theme.hplocationTextColor||e.theme.textColor||"#1a1a1a"};
  margin: 0;
  text-align: left;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.02em;
  line-height: 1.3;
  flex: 1;
  
  @media (min-width: 768px) {
    font-size: 18px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  flex-wrap: nowrap;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  flex-shrink: 0;
  
  @media (min-width: 768px) {
    gap: 12px;
  }
`,r.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  
  background: ${e=>e.whatsapp?"rgba(37, 211, 102, 0.12)":e.location||e.map?"rgba(0, 123, 255, 0.12)":e.theme.mainColor?`${e.theme.mainColor}12`:"rgba(0, 123, 255, 0.12)"};
  
  color: ${e=>e.whatsapp?"#25D366":(e.location||e.map,e.theme.mainColor||"#007bff")};
  
  &:hover {
    transform: translateY(-2px) scale(1.05);
    background: ${e=>e.whatsapp?"rgba(37, 211, 102, 0.2)":(e.location||e.map,e.theme.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.2)")};
    box-shadow: 0 4px 12px ${e=>e.whatsapp?"rgba(37, 211, 102, 0.3)":e.theme.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"};
  }
  
  &:active {
    transform: translateY(0) scale(0.98);
  }
  
  @media (min-width: 768px) {
    width: 52px;
    height: 52px;
    font-size: 22px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  padding: 10px 14px;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  border-radius: 10px;
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  gap: 10px;
  
  &:hover {
    background: ${e=>e.theme.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.08)"};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-2px":"2px"});
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  @media (min-width: 768px) {
    padding: 11px 16px;
    margin-bottom: 12px;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  font-size: 16px;
  flex-shrink: 0;
  background: ${e=>e.whatsapp?"rgba(37, 211, 102, 0.12)":e.theme.mainColor?`${e.theme.mainColor}12`:"rgba(0, 123, 255, 0.12)"};
  color: ${e=>e.whatsapp?"#25D366":e.theme.mainColor||"#007bff"};
  
  @media (min-width: 768px) {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
`,r.Ay.a`
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.whatsapp?"#25D366":e.theme.mainColor||"#007bff"};
  text-decoration: none;
  transition: all 0.2s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  flex: 1;
  letter-spacing: 0.01em;
  
  &:hover {
    color: ${e=>e.whatsapp?"#128C7E":e.theme.mainColor||"#0056b3"};
    text-decoration: none;
  }
  
  @media (min-width: 768px) {
    font-size: 16px;
  }
`,r.Ay.section`
  width: 100%;
  padding: 48px 16px 56px;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.howItWorksSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.homepageBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#f8f9fa"}};
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 72px 16px 80px;
  }
`),Md=r.Ay.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 0 16px;
`,Ud=r.Ay.div`
  text-align: center;
  margin-bottom: 40px;
`,qd=r.Ay.p`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  margin: 0 0 8px 0;
`,Wd=r.Ay.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0;
  @media (min-width: 768px) {
    font-size: 2rem;
  }
`,Yd=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px 16px;
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
`,Hd=r.Ay.div`
  text-align: center;
`,Xd=r.Ay.div`
  position: relative;
  width: 56px;
  height: 56px;
  margin: 0 auto 12px;
  border-radius: 16px;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.howItWorksStepIconBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.backgroundColor)||"#fff"}};
  border: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.12)"}};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,Vd=r.Ay.span`
  position: absolute;
  top: -6px;
  right: -6px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#fff"}};
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`,Kd=r.Ay.h3`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0 0 4px 0;
  @media (min-width: 768px) {
    font-size: 15px;
  }
`,Qd=r.Ay.p`
  font-size: 12px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#666"}};
  margin: 0;
`,Jd=r.Ay.footer`
  width: 100%;
  padding: 40px 16px 20px;
  margin-top: auto;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.footerSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.homepageBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.textColor)||"#1a1a1a"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.footerTextColor)||"#fff"}};
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 48px 24px 24px;
  }
`,Gd=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,Zd=r.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  margin-bottom: 48px;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
    gap: 40px;
  }
`,ec=r.Ay.div`
  text-align: start;
`,tc=r.Ay.span`
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: inherit;
  display: inline-block;
`,oc=r.Ay.img`
  max-width: 140px;
  max-height: 56px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
`,ic=r.Ay.span`
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,nc=r.Ay.p`
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.7;
  margin: 12px 0 0 0;
  text-align: start;
`,rc=r.Ay.div`
  display: flex;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
`,ac=r.Ay.a`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background 0.2s ease;
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`,lc=r.Ay.div`
  text-align: start;
`,sc=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 24px;
`,dc=r.Ay.div`
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  &:last-child {
    border-bottom: none;
  }
`,cc=r.Ay.div`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: inherit;
`,pc=r.Ay.h4`
  font-size: 18px;
  font-weight: 600;
  color: inherit;
  margin: 0 0 16px 0;
  text-align: start;
`,uc=r.Ay.a`
  display: block;
  font-size: 14px;
  opacity: 0.7;
  text-decoration: none;
  margin-bottom: 10px;
  transition: opacity 0.2s ease, color 0.2s ease;
  cursor: pointer;
  border: none;
  background: none;
  font: inherit;
  text-align: start;
  color: inherit;
  padding: 0;
  &:hover {
    opacity: 1;
  }
  &:last-child {
    margin-bottom: 0;
  }
`,xc=r.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  opacity: 0.7;
  margin-bottom: 10px;
  line-height: 1.5;
  a {
    color: inherit;
    text-decoration: none;
  }
  &:last-child {
    margin-bottom: 0;
  }
`,hc=r.Ay.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
`,gc=r.Ay.p`
  font-size: 14px;
  opacity: 0.7;
  margin: 0 0 8px 0;
  line-height: 1.5;
  text-align: start;
  &:last-child {
    margin-bottom: 0;
  }
`,mc=r.Ay.div`
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
`,fc=r.Ay.p`
  font-size: 12px;
  opacity: 0.5;
  margin: 0;
`,vc=(r.Ay.section`
  width: 100%;
  padding: 12px;
  max-width: 1200px;
  margin: 6px auto;
  background: ${e=>e.theme.socialSectionBackgroundColor||e.theme.homepageBackgroundColor||e.theme.backgroundColor||"#f8f9fa"};
  
  @media (min-width: 768px) {
    padding: 20px 5%;
  }
`,r.Ay.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  max-width: 100%;
  margin: 0 auto;
  
  @media (min-width: 768px) {
    gap: 16px;
  }
`,r.Ay.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 12px;
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.04);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  }
  
  span {
    font-size: 12px;
    font-weight: 500;
    color: ${e=>e.theme.textColor||"#1a1a1a"};
    
    @media (min-width: 768px) {
      font-size: 13px;
    }
  }
`,r.Ay.div`
  font-size: 24px;
  color: ${e=>{var t,o,i,n;return null!==(t=e.platform)&&void 0!==t&&t.toLowerCase().includes("facebook")?"#1877F2":null!==(o=e.platform)&&void 0!==o&&o.toLowerCase().includes("instagram")?"#E4405F":null!==(i=e.platform)&&void 0!==i&&i.toLowerCase().includes("twitter")?"#1DA1F2":null!==(n=e.platform)&&void 0!==n&&n.toLowerCase().includes("whatsapp")?"#25D366":e.theme.mainColor||"#007bff"}};
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (min-width: 768px) {
    font-size: 28px;
  }
`,r.Ay.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 20px 0px 20px;
  background: ${e=>e.theme.welcomeSectionBackgroundColor||e.theme.homepageBackgroundColor||e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  min-height: 340px;
  
  @media (min-width: 768px) {
    padding: 56px 20px 48px 20px;
    min-height: 420px;
  }
`),bc=r.Ay.h1`
  font-size: 30px;
  font-weight: 700;
  color: ${e=>e.theme.textColor||"#1a1a1a"};
  margin: 0 0 32px 0;
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.02em;
  
  @media (min-width: 768px) {
    font-size: 40px;
    margin-bottom: 40px;
  }
`,yc=r.Ay.img`
  max-width: 240px;
  max-height: 240px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1));
  
  @media (min-width: 768px) {
    max-width: 320px;
    max-height: 320px;
  }
`,wc=r.Ay.section`
  width: 100%;
  padding: 40px 16px;
  background: ${e=>e.theme.featuredProductsSectionBackgroundColor||e.theme.homepageBackgroundColor||e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  
  @media (min-width: 768px) {
    padding: 40px 5%;
  }
`,$c=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 0;
  margin-bottom:50px;
  
  @media (min-width: 768px) {
    gap: 24px;
    margin-top: 0;
  }

  @media (min-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`,jc=(r.Ay.button`
  width: 50%;
  max-width: 280px;
  height: 48px;
  margin: 24px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 4px 16px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}40`:"rgba(0, 123, 255, 0.4)"}};
  
  &:hover {
    background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#0056b3"};
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}50`:"rgba(0, 123, 255, 0.5)"}};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    max-width: 320px;
    height: 52px;
    font-size: 16px;
  }
`,r.Ay.p`
  width: 100%;
  padding: 24px 20px;
  text-align: center;
  font-size: 18px;
  font-weight: 500;
  color: ${e=>e.theme.textColor||"#333333"};
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  margin: 0;
  line-height: 1.6;
  
  @media (min-width: 768px) {
    padding: 32px 5%;
    font-size: 20px;
  }
`,r.Ay.button`
  width: 55%;
  max-width: 280px;
  height: 48px;
  margin: 18px auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  color: ${e=>e.theme.slidingButtonTextColor||"#ffffff"};
  background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff"};
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  box-shadow: 0 4px 16px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}40`:"rgba(0, 123, 255, 0.4)"}};
  
  &:hover {
    background: ${e=>e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#0056b3"};
    transform: translateY(-2px);
    box-shadow: 0 6px 20px ${e=>{const t=e.theme.slidingButtonBackgroundColor||e.theme.mainColor||"#007bff";return t?`${t}50`:"rgba(0, 123, 255, 0.5)"}};
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (min-width: 768px) {
    max-width: 320px;
    height: 52px;
    font-size: 16px;
    margin: 24px auto 0;
  }
`);var Cc=o(94707);const kc=r.Ay.section`
  position: relative;
  min-height: 85vh;
  overflow: hidden;
  background: #111;

  @media (min-width: 768px) {
    min-height: 90vh;
  }
`,Ac=r.Ay.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  cursor: ${e=>e.$clickable?"pointer":"default"};
`,Lc=r.Ay.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: ${e=>e.$active?1:0};
  transition: opacity 1.2s ease-in-out;
  pointer-events: none;

  & img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 1;
  }
`,zc=r.Ay.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  cursor: pointer;
`,Sc=r.Ay.div`
  position: relative;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: default;
  & img {
    max-width: 100%;
    max-height: calc(100vh - 96px);
    width: auto;
    height: auto;
    object-fit: contain;
  }
`,_c=r.Ay.button`
  position: absolute;
  top: -44px;
  right: 0;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  &:hover {
    background: rgba(255, 255, 255, 0.25);
  }
`,Tc=r.Ay.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.4) 50%,
    rgba(0, 0, 0, 0.2) 100%
  );
  pointer-events: none;
`,Ec=r.Ay.div`
  position: relative;
  height: 100%;
  min-height: 85vh;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-bottom: 64px;
  max-width: 1280px;
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  pointer-events: none;
  & > * {
    pointer-events: auto;
  }

  @media (min-width: 768px) {
    min-height: 90vh;
    padding: 0 24px;
    padding-bottom: 96px;
  }
`,Pc=r.Ay.div`
  max-width: 672px;
`,Ic=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`,Fc=r.Ay.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
  font-weight: 500;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(4px);
`,Nc=r.Ay.h1`
  font-size: 2.25rem;
  line-height: 1.05;
  font-weight: 700;
  color: #fff;
  margin: 0 0 20px 0;

  @media (min-width: 640px) {
    font-size: 3rem;
  }
  @media (min-width: 768px) {
    font-size: 3.75rem;
  }
  @media (min-width: 1024px) {
    font-size: 4.5rem;
  }
  @media (min-width: 1280px) {
    font-size: 4.5rem;
  }
`,Bc=r.Ay.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 32px 0;
  max-width: 28rem;
  line-height: 1.6;

  @media (min-width: 768px) {
    font-size: 1.125rem;
  }
`,Rc=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`,Dc=r.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font-weight: 500;
  font-size: 1rem;
  height: 48px;
  min-height: 48px;
  border-radius: 9999px;
  padding: 0 32px;
  width: 100%;
  gap: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  &:hover {
    filter: brightness(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  &:focus-visible {
    outline: 2px solid ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    outline-offset: 2px;
  }

  @media (min-width: 640px) {
    width: auto;
  }
`,Oc="https://storage.googleapis.com/menugic-images",Mc=5e3;function Uc(e){let{images:t=[],activeLanguage:o="en",onShopNow:n,headline:r,subtext:a,badges:l=[],ctaPrimaryText:s}=e;const d=(t||[]).filter((e=>null===e||void 0===e?void 0:e.url)),[c,p]=(0,i.useState)(0),[u,x]=(0,i.useState)(!1),h=d.length>1;(0,i.useEffect)((()=>{if(!h)return;const e=setInterval((()=>{p((e=>(e+1)%d.length))}),Mc);return()=>clearInterval(e)}),[h,d.length]);const g=null!==r&&void 0!==r?r:"en"===o?"Welcome":"\u0645\u0631\u062d\u0628\u0627\u064b",m=null!==a&&void 0!==a?a:"",f=null!==s&&void 0!==s?s:"en"===o?"Shop Now":"\u062a\u0633\u0648\u0642 \u0627\u0644\u0622\u0646",v=e=>{e&&e.stopPropagation(),x(!1)};return(0,w.jsxs)(kc,{children:[(0,w.jsx)(Ac,{$clickable:d.length>0,onClick:()=>{d.length>0&&x(!0)},role:d.length>0?"button":void 0,"aria-label":d.length>0?"en"===o?"View hero image":"\u0639\u0631\u0636 \u0627\u0644\u0635\u0648\u0631\u0629":void 0,children:d.length>0?d.map(((e,t)=>{var o;return(0,w.jsx)(Lc,{$active:t===c,"aria-hidden":t!==c,children:(0,w.jsx)("img",{src:`${Oc}/${e.url}`,alt:""})},null!==(o=e.id)&&void 0!==o?o:t)})):(0,w.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"}})}),(0,w.jsx)(Tc,{}),u&&d.length>0&&(0,w.jsx)(zc,{onClick:v,children:(0,w.jsxs)(Sc,{onClick:e=>e.stopPropagation(),children:[(0,w.jsx)(_c,{type:"button",onClick:v,"aria-label":"en"===o?"Close":"\u0625\u063a\u0644\u0627\u0642",children:(0,w.jsx)(Ce.WQq,{size:28})}),(0,w.jsx)("img",{src:`${Oc}/${d[c].url}`,alt:""})]})}),(0,w.jsx)(Ec,{$activeLanguage:o,children:(0,w.jsxs)(Pc,{children:[Array.isArray(l)&&l.length>0&&(0,w.jsx)(Ic,{children:l.map((e=>{const t=(0,Cc.o)(e.icon_type),i="ar"===o?e.ar_text||e.en_text:e.en_text||e.ar_text;return i?(0,w.jsxs)(Fc,{children:[(0,w.jsx)(t,{size:12,style:{flexShrink:0}}),i]},e.id):null}))}),(0,w.jsx)(Nc,{children:g}),m?(0,w.jsx)(Bc,{children:m}):null,(0,w.jsx)(Rc,{children:(0,w.jsxs)(Dc,{type:"button",onClick:n,children:[f,"ar"===o?(0,w.jsx)(me._Jj,{size:16}):(0,w.jsx)(me.X6T,{size:16})]})})]})})]})}var qc=o(40499),Wc=o(88631);const Yc=e=>{let{category:t,activeLanguage:o,onExploreClick:n,logoURL:r}=e;const[a,l]=(0,i.useState)(!1),s="en"===o?t.en_category:t.ar_category,d=t.image_url?(0,ue.V)(t.image_url):null,c=d&&!a;return(0,w.jsxs)(Ad,{type:"button",onClick:()=>n(t.id),$activeLanguage:o,children:[(0,w.jsx)(Ld,{children:c?(0,w.jsx)("img",{src:d,alt:s,onError:()=>l(!0)}):r&&!a?(0,w.jsx)("img",{src:r,alt:s,onError:()=>l(!0)}):(0,w.jsx)(zd,{children:(0,w.jsx)(me.x7F,{size:32})})}),(0,w.jsxs)(Sd,{children:[s,(0,v.$1)(t)&&(0,w.jsx)(b.MV,{lang:o,style:{marginInlineStart:6}})]})]})};function Hc(e){if(null==e||""===e)return null;const t=String(e).trim();if(!/^\d+$/.test(t))return null;const o=Number(t);return Number.isFinite(o)?o:null}function Xc(e){return null!==Hc(e)}const Vc=1400,Kc=e=>e>=1?1:1-Math.pow(2,-10*e);function Qc(e){let{statItems:t,statsSection:o,activeLanguage:n,StatsSectionWrap:r,StatsSectionContainer:a,StatsSectionCard:l,StatsSectionInner:s,StatsSectionTitle:d,StatsSectionSubtitle:c,StatsSectionGrid:p,StatsStatBox:u,StatsStatValue:x,StatsStatLabel:h}=e;const g=(0,i.useRef)(null),[m,f]=(0,i.useState)(!1),[v,b]=(0,i.useState)((()=>(t||[]).map((e=>{var t;return Xc(e.value)?0:null!==(t=e.value)&&void 0!==t?t:"\u2014"}))));return(0,i.useEffect)((()=>{null!==t&&void 0!==t&&t.length&&b((e=>e.length===t.length?e:t.map((e=>{var t;return Xc(e.value)?0:null!==(t=e.value)&&void 0!==t?t:"\u2014"}))))}),[t]),(0,i.useEffect)((()=>{const e=g.current;if(!e||null===t||void 0===t||!t.length)return;const o=new IntersectionObserver((e=>{const[t]=e;null!==t&&void 0!==t&&t.isIntersecting&&!m&&f(!0)}),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return o.observe(e),()=>o.disconnect()}),[null===t||void 0===t?void 0:t.length,m]),(0,i.useEffect)((()=>{if(!m||null===t||void 0===t||!t.length)return;const e=t.map((e=>Hc(e.value))),o=performance.now();let i;const n=r=>{const a=r-o,l=Math.min(a/Vc,1),s=Kc(l);b(t.map(((t,o)=>{var i;const n=e[o];if(null==n)return null!==(i=t.value)&&void 0!==i?i:"\u2014";return Math.round(n*s)}))),l<1&&(i=requestAnimationFrame(n))};return i=requestAnimationFrame(n),()=>cancelAnimationFrame(i)}),[m,t]),(0,w.jsx)(r,{ref:g,$activeLanguage:n,children:(0,w.jsx)(a,{children:(0,w.jsx)(l,{children:(0,w.jsxs)(s,{children:[((null===o||void 0===o?void 0:o.en_title)||(null===o||void 0===o?void 0:o.ar_title))&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{children:"en"===n?(null===o||void 0===o?void 0:o.en_title)||(null===o||void 0===o?void 0:o.ar_title)||"Trusted by owners":(null===o||void 0===o?void 0:o.ar_title)||(null===o||void 0===o?void 0:o.en_title)||"\u0645\u0648\u062b\u0648\u0642 \u0645\u0646 \u0627\u0644\u0639\u0645\u0644\u0627\u0621"}),((null===o||void 0===o?void 0:o.en_subtitle)||(null===o||void 0===o?void 0:o.ar_subtitle))&&(0,w.jsx)(c,{children:"en"===n?(null===o||void 0===o?void 0:o.en_subtitle)||(null===o||void 0===o?void 0:o.ar_subtitle):(null===o||void 0===o?void 0:o.ar_subtitle)||(null===o||void 0===o?void 0:o.en_subtitle)})]}),(0,w.jsx)(p,{children:(t||[]).map(((e,t)=>{var o,i;const r=null!==(o=null!==(i=v[t])&&void 0!==i?i:e.value)&&void 0!==o?o:"\u2014",a="products_count"===e.value_type&&"number"===typeof r?function(e){if(null==e||!Number.isFinite(e))return"\u2014";const t=Number(e);return`${t>=100?100*Math.round(t/100):t>=10?10*Math.round(t/10):Math.round(t)}+`}(r):r;return(0,w.jsxs)(u,{children:[(0,w.jsx)(x,{children:a}),(0,w.jsx)(h,{children:"ar"===n?e.ar_label||e.en_label:e.en_label||e.ar_label||"\u2014"})]},e.id||t)}))})]})})})})}function Jc(e){var t,o,n,r,a,l;let{onExploreClick:s,categories:d,setSearchParams:c,searchParams:p}=e;const{restaurantName:u}=(0,$.g)(),x=window.location.hostname.split(".")[0],h="menugic"!==x&&"localhost"!==x&&"www"!==x&&"api"!==x&&"staging-api"!==x?x:u,g=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[h]})),m=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[h])||void 0===o?void 0:o.activeLanguage)||"en"})),[f,v]=(0,i.useState)((()=>new Set)),b=(0,i.useCallback)((async()=>{const e=(0,ge.wU)(h);if(e)try{const{data:t}=await L.A.get(he.Vb,{headers:{Authorization:`Bearer ${e}`}}),o=(Array.isArray(t)?t:[]).map((e=>e.id));v(new Set(o))}catch{v(new Set)}else v(new Set)}),[h]);(0,i.useEffect)((()=>{b()}),[b]),(0,i.useEffect)((()=>{const e=e=>{var t;null!==e&&void 0!==e&&null!==(t=e.detail)&&void 0!==t&&t.restaurantName&&e.detail.restaurantName!==h||b()};return window.addEventListener("menugic-customer-auth",e),()=>window.removeEventListener("menugic-customer-auth",e)}),[h,b]);const y=(null===g||void 0===g?void 0:g.branches)||[],C=(null===g||void 0===g?void 0:g.socialMedia)||[],k=(null===g||void 0===g?void 0:g.sliderImages)||[],A=(null===g||void 0===g?void 0:g.has_slider)||(null===g||void 0===g?void 0:g.show_slider_image)||!1,z=null!==(t=null===g||void 0===g?void 0:g.id)&&void 0!==t?t:null===g||void 0===g?void 0:g.restaurant_id,{data:S=[],isLoading:_}=(0,qc.O)(z),{data:T}=(0,Wc.y)(z),E=Array.isArray(T)?T:[],P=new Set((S||[]).map((e=>e.id))),I=[...S||[],...E.filter((e=>!P.has(e.id)))],[F,N]=(0,i.useState)(!1),[B,R]=(0,i.useState)(!1),D=(0,i.useRef)(null);(0,i.useEffect)((()=>{console.log("Theme3 HomePage - Slider Debug:",{hasSlider:A,sliderImagesCount:k.length,sliderImages:k,restaurant:g?{has_slider:g.has_slider,sliderImages:g.sliderImages}:null})}),[A,k,g]),(0,i.useEffect)((()=>{R(!1)}),[d]),(0,i.useEffect)((()=>{const e=()=>{if(D.current){const e=D.current,t=e.scrollWidth>e.clientWidth;N(t&&!B)}},t=()=>{D.current&&!B&&(R(!0),N(!1))};e();const o=D.current;return o&&(o.addEventListener("scroll",t),window.addEventListener("resize",e)),()=>{o&&o.removeEventListener("scroll",t),window.removeEventListener("resize",e)}}),[d,B]);const[O,M]=(0,i.useState)(null),[U,q]=(0,i.useState)(null),W=(null===g||void 0===g||g.name,e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,w.jsx)(me.iYk,{}):t.includes("instagram")?(0,w.jsx)(me.ao$,{}):t.includes("tiktok")?(0,w.jsx)(me.kkU,{}):t.includes("whatsapp")?(0,w.jsx)(me.EcP,{}):(0,w.jsx)(me.f35,{})}),Y=e=>e?e.replace(/\s/g,""):"",H="en"===m?"View on Map":"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629",X=(null===g||void 0===g||g.business_type,"en"===m?(new Date).getFullYear():(new Date).getFullYear(),()=>{M(null),q(null)});return(0,w.jsxs)(Gs,{children:[A&&k.length>0&&(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Uc,{images:k,activeLanguage:m,onShopNow:()=>s(),headline:"en"===m?g.en_slogan||g.ar_slogan||"":g.ar_slogan||g.en_slogan||"",subtext:"en"===m?g.en_slogan_subtext||g.ar_slogan_subtext||"":g.ar_slogan_subtext||g.en_slogan_subtext||"",badges:g.badges||[]})}),(!A||0===k.length)&&(0,w.jsxs)(vc,{activeLanguage:m,children:[(0,w.jsx)(bc,{activeLanguage:m,children:"en"===m?"Welcome to":"\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0643\u0645 \u0641\u064a"}),(null===g||void 0===g?void 0:g.logoURL)&&(0,w.jsx)(yc,{src:`https://storage.googleapis.com/menugic-images/${g.logoURL}`,alt:(null===g||void 0===g?void 0:g.name)||h,activeLanguage:m})]}),(null===g||void 0===g||null===(o=g.valueCards)||void 0===o?void 0:o.length)>0&&(0,w.jsx)(ed,{$activeLanguage:m,children:(0,w.jsxs)(td,{children:[(0,w.jsx)(od,{children:(0,w.jsx)(id,{children:"en"===m?(null===(n=g.valueCardSection)||void 0===n?void 0:n.en_section_label)||"Why Us":(null===(r=g.valueCardSection)||void 0===r?void 0:r.ar_section_label)||"\u0644\u0645\u0627\u0630\u0627 \u0646\u062d\u0646"})}),(0,w.jsx)(nd,{children:g.valueCards.map((e=>{const t=(0,Cc.o)(e.icon_type),o="ar"===m?e.ar_title||e.en_title:e.en_title||e.ar_title,i="ar"===m?e.ar_description||e.en_description:e.en_description||e.ar_description;return(0,w.jsxs)(ad,{$activeLanguage:m,children:[(0,w.jsx)(ld,{children:(0,w.jsx)(t,{size:24})}),(0,w.jsxs)(sd,{children:[(0,w.jsx)(dd,{children:o||""}),(0,w.jsx)(cd,{children:i||""})]})]},e.id)}))})]})}),d&&d.filter((e=>!e.isAllItems)).length>0&&(0,w.jsx)(wd,{$activeLanguage:m,children:(0,w.jsxs)($d,{children:[(0,w.jsx)(jd,{children:(0,w.jsx)(Cd,{children:"en"===m?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"})}),(0,w.jsx)(kd,{children:d.filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0))).map((e=>(0,w.jsx)(Yc,{category:e,activeLanguage:m,onExploreClick:s,logoURL:null!==g&&void 0!==g&&g.logoURL?`https://storage.googleapis.com/menugic-images/${g.logoURL}`:null},e.id)))})]})}),I.length>0&&(0,w.jsxs)(wc,{activeLanguage:m,children:[(0,w.jsx)(jd,{children:(0,w.jsx)(Cd,{children:"en"===m?"Top Products":"\u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a"})}),(0,w.jsx)($c,{children:I.map(((e,t)=>(0,w.jsx)(je,{plate:e,index:t,activePlate:null,setactivePlate:()=>{},showPopup:null,setSearchParams:c,searchParams:p,activeCategoryId:e.category_id,categories:d,disableDetails:!1,$isFeatured:!0,wishlistIds:f,onWishlistChange:b},e.id)))}),(0,w.jsxs)(jc,{onClick:()=>s(),activeLanguage:m,theme:null!==g&&void 0!==g&&g.theme?"string"===typeof g.theme?JSON.parse(g.theme):g.theme:{},children:["en"===m?"View All Products":"\u0639\u0631\u0636 \u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a","ar"===m?(0,w.jsx)(me._Jj,{}):(0,w.jsx)(me.X6T,{})]})]}),(null===g||void 0===g||null===(a=g.statItems)||void 0===a?void 0:a.length)>0&&(0,w.jsx)(Qc,{statItems:g.statItems,statsSection:null===g||void 0===g?void 0:g.statsSection,activeLanguage:m,StatsSectionWrap:pd,StatsSectionContainer:ud,StatsSectionCard:xd,StatsSectionInner:hd,StatsSectionTitle:gd,StatsSectionSubtitle:md,StatsSectionGrid:fd,StatsStatBox:vd,StatsStatValue:bd,StatsStatLabel:yd}),O&&U&&(0,w.jsxs)(_d,{children:[(0,w.jsx)(Td,{onClick:X}),(0,w.jsxs)(Ed,{activeLanguage:m,children:[(0,w.jsx)(Pd,{onClick:X,activeLanguage:m,children:"\xd7"}),(0,w.jsx)(Id,{activeLanguage:m,children:O.name}),(0,w.jsxs)(Fd,{activeLanguage:m,children:["phone"===U&&O.phone_number&&(0,w.jsxs)(Nd,{activeLanguage:m,children:[(0,w.jsx)(Bd,{activeLanguage:m,children:"en"===m?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641"}),(0,w.jsx)(Rd,{href:`tel:${Y(O.phone_number)}`,activeLanguage:m,children:O.phone_number})]}),"whatsapp"===U&&O.whatsapp_number&&(0,w.jsxs)(Nd,{activeLanguage:m,children:[(0,w.jsx)(Bd,{activeLanguage:m,children:"en"===m?"WhatsApp Number":"\u0631\u0642\u0645 \u0648\u0627\u062a\u0633\u0627\u0628"}),(0,w.jsx)(Rd,{href:`https://wa.me/${Y(O.whatsapp_number)}`,target:"_blank",rel:"noopener noreferrer",activeLanguage:m,whatsapp:!0,children:O.whatsapp_number})]}),"location"===U&&(0,w.jsxs)(w.Fragment,{children:[O.location&&(0,w.jsxs)(Nd,{activeLanguage:m,children:[(0,w.jsx)(Bd,{activeLanguage:m,children:"en"===m?"Location":"\u0627\u0644\u0645\u0648\u0642\u0639"}),(0,w.jsx)(Bd,{activeLanguage:m,location:!0,children:O.location})]}),O.mapLink&&(0,w.jsx)(Dd,{href:`https://${O.mapLink}`,target:"_blank",rel:"noopener noreferrer",activeLanguage:m,children:H})]})]})]})]}),(0,w.jsx)(Od,{$activeLanguage:m,children:(0,w.jsxs)(Md,{children:[(0,w.jsxs)(Ud,{children:[(0,w.jsx)(qd,{children:"en"===m?"How It Works":"\u0643\u064a\u0641 \u064a\u0639\u0645\u0644"}),(0,w.jsx)(Wd,{children:"en"===m?"4 simple steps":"\u0664 \u062e\u0637\u0648\u0627\u062a \u0628\u0633\u064a\u0637\u0629"})]}),(0,w.jsxs)(Yd,{children:[(0,w.jsxs)(Hd,{children:[(0,w.jsxs)(Xd,{children:[(0,w.jsx)(me.KSO,{size:22}),(0,w.jsx)(Vd,{children:"01"})]}),(0,w.jsx)(Kd,{children:"en"===m?"Browse":"\u062a\u0635\u0641\u062d"}),(0,w.jsx)(Qd,{children:"en"===m?"Explore our menu":"\u0627\u0633\u062a\u0643\u0634\u0641 \u0642\u0627\u0626\u0645\u062a\u0646\u0627"})]}),(0,w.jsxs)(Hd,{children:[(0,w.jsxs)(Xd,{children:[(0,w.jsx)(me.AsH,{size:22}),(0,w.jsx)(Vd,{children:"02"})]}),(0,w.jsx)(Kd,{children:"en"===m?"Order":"\u0627\u0637\u0644\u0628"}),(0,w.jsx)(Qd,{children:"en"===m?"Add items to your cart":"\u0623\u0636\u0641 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629"})]}),(0,w.jsxs)(Hd,{children:[(0,w.jsxs)(Xd,{children:[(0,w.jsx)(me.dv1,{size:22}),(0,w.jsx)(Vd,{children:"03"})]}),(0,w.jsx)(Kd,{children:"en"===m?"Deliver":"\u062a\u0648\u0635\u064a\u0644"}),(0,w.jsx)(Qd,{children:"en"===m?"We deliver to you":"\u0646\u0648\u0635\u0644 \u0637\u0644\u0628\u0643 \u0625\u0644\u064a\u0643"})]}),(0,w.jsxs)(Hd,{children:[(0,w.jsxs)(Xd,{children:[(0,w.jsx)(me.gb0,{size:22}),(0,w.jsx)(Vd,{children:"04"})]}),(0,w.jsx)(Kd,{children:"en"===m?"Enjoy":"\u0627\u0633\u062a\u0645\u062a\u0639"}),(0,w.jsx)(Qd,{children:"en"===m?"Enjoy your order":"\u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0637\u0644\u0628\u0643"})]})]})]})}),(0,w.jsx)(Jd,{$activeLanguage:m,children:(0,w.jsxs)(Gd,{children:[(0,w.jsxs)(Zd,{children:[(0,w.jsxs)(ec,{children:[null!==g&&void 0!==g&&g.logoURL?(0,w.jsx)(oc,{src:`https://storage.googleapis.com/menugic-images/${g.logoURL}`,alt:(null===g||void 0===g?void 0:g.name)||h}):(0,w.jsx)(tc,{children:((null===g||void 0===g?void 0:g.name)||h).length>0?(0,w.jsxs)(w.Fragment,{children:[((null===g||void 0===g?void 0:g.name)||h).slice(0,1),(0,w.jsx)(ic,{children:((null===g||void 0===g?void 0:g.name)||h).slice(1)})]}):(0,w.jsx)(ic,{children:h})}),(0,w.jsx)(nc,{children:"en"===m?(null===g||void 0===g?void 0:g.en_slogan)||(null===g||void 0===g?void 0:g.ar_slogan)||"Quality food, delivered.":(null===g||void 0===g?void 0:g.ar_slogan)||(null===g||void 0===g?void 0:g.en_slogan)||"\u0637\u0639\u0627\u0645 \u0630\u0648 \u062c\u0648\u062f\u0629\u060c \u0646\u0648\u0635\u0644\u0647 \u0625\u0644\u064a\u0643."})]}),(0,w.jsxs)(lc,{children:[(0,w.jsx)(pc,{children:"en"===m?"Shop":"\u062a\u0633\u0648\u0642"}),(0,w.jsx)(uc,{as:"button",type:"button",onClick:()=>s(),children:"en"===m?"All Products":"\u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a"}),(0,w.jsx)(uc,{as:"button",type:"button",onClick:()=>s(),children:"en"===m?"Browse Categories":"\u062a\u0635\u0641\u062d \u0627\u0644\u0641\u0626\u0627\u062a"})]}),(0,w.jsxs)(lc,{children:[(0,w.jsx)(pc,{children:"en"===m?y.length>1?"Branches":"Contact":y.length>1?"\u0627\u0644\u0641\u0631\u0648\u0639":"\u062a\u0648\u0627\u0635\u0644"}),y.length>0?(0,w.jsx)(sc,{children:y.map((e=>(0,w.jsxs)(dc,{children:[y.length>1&&(0,w.jsx)(cc,{children:e.name||("en"===m?"Branch":"\u0641\u0631\u0639")}),e.phone_number&&(0,w.jsxs)(xc,{children:[(0,w.jsx)(hc,{children:(0,w.jsx)(me.Cab,{size:14})}),(0,w.jsx)("a",{href:`tel:${Y(e.phone_number)}`,children:e.phone_number})]}),e.whatsapp_number&&(0,w.jsxs)(xc,{children:[(0,w.jsx)(hc,{children:(0,w.jsx)(me.EcP,{size:14})}),(0,w.jsx)("a",{href:`https://wa.me/${Y(e.whatsapp_number)}`,target:"_blank",rel:"noopener noreferrer",children:e.whatsapp_number})]}),(e.location||e.address)&&(0,w.jsxs)(xc,{children:[(0,w.jsx)(hc,{children:(0,w.jsx)(me.vq8,{size:14})}),(0,w.jsx)("span",{children:e.location||e.address})]}),(e.mapLink||e.map_link)&&(0,w.jsxs)(xc,{children:[(0,w.jsx)(hc,{children:(0,w.jsx)(me.vq8,{size:14})}),(0,w.jsx)("a",{href:(e.mapLink||e.map_link||"").startsWith("http")?e.mapLink||e.map_link:`https://${e.mapLink||e.map_link}`,target:"_blank",rel:"noopener noreferrer",children:"en"===m?"View on map":"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629"})]})]},e.id||e.name)))}):(0,w.jsxs)(xc,{children:[(0,w.jsx)(hc,{children:(0,w.jsx)(me.Cab,{size:14})}),(0,w.jsx)("span",{children:"en"===m?"Contact us":"\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627"})]})]}),(0,w.jsxs)(lc,{children:[(0,w.jsx)(pc,{children:"en"===m?"Working Hours":"\u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0639\u0645\u0644"}),(null===g||void 0===g||null===(l=g.workingHours)||void 0===l?void 0:l.length)>0?g.workingHours.map(((e,t)=>{const o={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},i=e.days?e.days.split(",").map((e=>o[e.trim().toLowerCase()]||e.trim())).join(", "):"",n=String(e.start_time||"").slice(0,5),r=String(e.end_time||"").slice(0,5);return(0,w.jsxs)(gc,{children:[i,": ",n," \u2013 ",r]},t)})):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(gc,{children:"en"===m?"Mon \u2013 Fri: 9AM \u2013 8PM":"\u0627\u0644\u0625\u062b\u0646\u064a\u0646 \u2013 \u0627\u0644\u062c\u0645\u0639\u0629: 9 \u0635 \u2013 8 \u0645"}),(0,w.jsx)(gc,{children:"en"===m?"Saturday: 9AM \u2013 6PM":"\u0627\u0644\u0633\u0628\u062a: 9 \u0635 \u2013 6 \u0645"}),(0,w.jsx)(gc,{children:"en"===m?"Sunday: 10AM \u2013 4PM":"\u0627\u0644\u0623\u062d\u062f: 10 \u0635 \u2013 4 \u0645"})]})]}),(0,w.jsxs)(lc,{children:[(0,w.jsx)(pc,{children:"en"===m?"Follow us":"\u062a\u0627\u0628\u0639\u0646\u0627"}),C.length>0?(0,w.jsx)(rc,{children:C.slice(0,6).map(((e,t)=>{const o=e.link||e.url||"",i=o.startsWith("http")?o:`https://${o}`;return(0,w.jsx)(ac,{href:i,target:"_blank",rel:"noopener noreferrer",children:W(e.platform||e.name)},t)}))}):(0,w.jsx)(gc,{style:{opacity:.7},children:"en"===m?"No social links":"\u0644\u0627 \u062a\u0648\u062c\u062f \u0631\u0648\u0627\u0628\u0637"})]})]}),(0,w.jsx)(mc,{children:(0,w.jsxs)(fc,{children:["\xa9 ",(new Date).getFullYear()," Menugic. ","en"===m?"All rights reserved.":"\u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629."]})})]})})]})}const Gc=r.Ay.main`
  width: 100%;
  min-height: 100vh;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.categoriesSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.homepageBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#f8f9fa"}};
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  padding-bottom: 24px;
`,Zc=r.Ay.section`
  padding: 48px 16px 24px;
  @media (min-width: 768px) {
    padding: 56px 16px 32px;
  }
`,ep=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
  text-align: center;
`,tp=r.Ay.p`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  margin: 0 0 8px 0;
`,op=r.Ay.h1`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  margin: 0 0 8px 0;
  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`,ip=r.Ay.p`
  font-size: 14px;
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#666"}};
  margin: 0 auto;
  max-width: 28rem;
`,np=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 32px;
`,rp=r.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid ${e=>{var t;return e.$active?"transparent":null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0,0,0,0.08)"}};
  background: ${e=>{var t,o;return e.$active?(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff":(null===(o=e.theme)||void 0===o?void 0:o.backgroundColor)||"#fff"}};
  color: ${e=>{var t,o;return e.$active?(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#fff":null!==(o=e.theme)&&void 0!==o&&o.textColor?`${e.theme.textColor}99`:"#666"}};
  box-shadow: ${e=>{var t;return e.$active&&null!==(t=e.theme)&&void 0!==t&&t.mainColor?`0 2px 8px ${e.theme.mainColor}30`:"0 1px 3px rgba(0,0,0,0.06)"}};
  transition: all 0.2s ease;
  cursor: pointer;
  &:hover {
    border-color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}40`:"rgba(0,123,255,0.2)"}};
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  }
`,ap=r.Ay.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
`,lp=r.Ay.section`
  position: sticky;
  top: 56px;
  z-index: 30;
  background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.backgroundColor?`${e.theme.backgroundColor}cc`:"rgba(255,255,255,0.9)"}};
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}18`:"rgba(0,0,0,0.06)"}};
  padding: 12px 16px;
  @media (min-width: 768px) {
    top: 64px;
  }
`,sp=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }
`,dp=r.Ay.div`
  position: relative;
  flex: 1;
  min-width: 0;
`,cp=r.Ay.span`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: ${e=>"ar"===e.$activeLanguage?"auto":"12px"};
  right: ${e=>"ar"===e.$activeLanguage?"12px":"auto"};
  color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#999"}};
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
`,pp=r.Ay.input`
  width: 100%;
  height: 36px;
  padding: 0 12px 0 36px;
  border-radius: 9999px;
  border: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0,0,0,0.08)"}};
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#fff"}};
  font-size: 14px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1a1a1a"}};
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  direction: ${e=>"ar"===e.$activeLanguage?"rtl":"ltr"};
  ${e=>"ar"===e.$activeLanguage&&"padding: 0 36px 0 12px;"}
  &:focus {
    border-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    box-shadow: 0 0 0 2px ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0,123,255,0.2)"}};
  }
  &::placeholder {
    color: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.textColor?`${e.theme.textColor}99`:"#999"}};
  }
`,up=r.Ay.section`
  padding: 16px;
  @media (min-width: 768px) {
    padding: 24px 16px;
  }
`,xp=r.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
`;function hp(e){let{categories:t,activeCategory:o,setactiveCategory:i,searchText:n,setSearchText:r,searchParams:a,setSearchParams:l,menu:s,showPopup:d,setcarouselPosition:c,carouselPosition:u,onAddToCart:x}=e;const{restaurantName:h}=(0,$.g)(),g=window.location.hostname.split(".")[0],m="menugic"!==g&&"localhost"!==g&&"www"!==g&&"api"!==g&&"staging-api"!==g?g:h,f=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[m]})),y=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[m])||void 0===o?void 0:o.activeLanguage)||"en"})),C=null!==f&&void 0!==f&&f.theme?"string"===typeof f.theme?JSON.parse(f.theme):f.theme:{},k=(null===C||void 0===C?void 0:C.shopPageTitle)||(null===f||void 0===f?void 0:f.name)||("en"===y?"Shop":"\u062a\u0633\u0648\u0642"),A=(null===C||void 0===C?void 0:C.shopPageSubtitle)||("en"===y?"Browse our menu and place your order.":"\u062a\u0635\u0641\u062d \u0642\u0627\u0626\u0645\u062a\u0646\u0627 \u0648\u0627\u0637\u0644\u0628 \u0645\u0627 \u062a\u0634\u0627\u0621.");return(0,w.jsxs)(Gc,{$activeLanguage:y,theme:C,children:[(0,w.jsx)(Zc,{children:(0,w.jsxs)(ep,{children:[(0,w.jsx)(tp,{theme:C,children:"en"===y?"Shop":"\u062a\u0633\u0648\u0642"}),(0,w.jsx)(op,{theme:C,children:k}),(0,w.jsx)(ip,{theme:C,children:A}),(0,w.jsx)(np,{children:t.map((e=>{const t="all-items"===e.id||e.isAllItems,n=String(o)===String(e.id),r="en"===y?e.en_category||e.ar_category:e.ar_category||e.en_category,s=e.image_url?(0,ue.V)(e.image_url):null;return(0,w.jsxs)(rp,{type:"button",$active:n,theme:C,onClick:()=>{i(e.id);const t=new URLSearchParams(a);t.set("categoryId",String(e.id)),l(t)},children:[(0,w.jsx)(ap,{children:t?(0,w.jsx)(me.IoZ,{size:14}):s?(0,w.jsx)("img",{src:s,alt:"",style:{width:14,height:14,objectFit:"cover",borderRadius:4}}):(0,w.jsx)(me.x7F,{size:14})}),r,(0,v.$1)(e)&&(0,w.jsx)(b.MV,{lang:y,style:{marginInlineStart:6}})]},e.id)}))})]})}),(0,w.jsx)(lp,{theme:C,children:(0,w.jsx)(sp,{children:(0,w.jsxs)(dp,{children:[(0,w.jsx)(cp,{$activeLanguage:y,theme:C,children:(0,w.jsx)(p.Xj1,{size:18})}),(0,w.jsx)(pp,{type:"text",placeholder:"en"===y?"Search...":"\u0628\u062d\u062b...",value:n,onChange:e=>r(e.target.value),$activeLanguage:y,theme:C})]})})}),(0,w.jsx)(up,{children:(0,w.jsx)(xp,{children:(0,w.jsx)(vo,{menu:s,activeCategory:o,showPopup:d,searchText:n,carouselPosition:u,setcarouselPosition:c,setactiveCategory:i,categories:t,onAddToCart:x})})})]})}const gp=r.Ay.nav`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.navigationBarBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.backgroundColor)||"#ffffff"}};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  z-index: 1000;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: opacity 0.4s ease, transform 0.4s ease;
  opacity: ${e=>e.$isProductDetailsOpen?0:1};
  transform: ${e=>e.$isProductDetailsOpen?"translateY(-20px)":"translateY(0)"};
  pointer-events: ${e=>e.$isProductDetailsOpen?"none":"auto"};
`,mp=r.Ay.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100px;
  gap: 24px;
  position: relative;

  @media (min-width: 969px) {
    justify-content: flex-start;
  }

  @media (max-width: 768px) {
    padding: 0 16px;
    height: 70px;
    gap: 16px;
  }
`,fp=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 0;
  flex-shrink: 0;
  margin-inline-start: auto;
  /* dir=rtl on NavContent mirrors layout; row-reverse here fights RTL and leaves icons LTR */

  @media (max-width: 968px) {
    margin-inline-start: 0;
    order: 1;
  }

  @media (min-width: 969px) {
    order: unset;
  }
`,vp=r.Ay.div`
  position: relative;
  left: auto;
  top: auto;
  transform: none;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.2s ease;
  z-index: 1;

  &:hover {
    transform: scale(1.05);
  }

  @media (min-width: 969px) {
    order: 2;
  }

  @media (max-width: 968px) {
    order: unset;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);

    &:hover {
      transform: translate(-50%, -50%) scale(1.05);
    }
  }
`,bp=r.Ay.img`
  height: 60px;
  width: auto;
  max-width: 250px;
  object-fit: contain;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    height: 60px;
    max-width: 200px;
  }
`,yp=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  justify-content: flex-start;

  @media (max-width: 968px) {
    display: none;
  }
`,wp=r.Ay.button`
  padding: 10px 20px;
  background: transparent;
  border: none;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  font-size: 15px;
  font-weight: 500;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  white-space: nowrap;
  font-family: ${e=>{var t;return`${(null===(t=e.theme)||void 0===t?void 0:t.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  opacity: ${e=>e.disabled?.6:1};

  &:hover {
    ${e=>{var t,o;return e.disabled?"":`\n      background: ${(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}15;\n      color: ${(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#007bff"};\n      transform: translateY(-2px);\n    `}}
  }

  &:active {
    transform: translateY(0);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 2px;
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    transition: width 0.3s ease;
  }

  &:hover::after {
    ${e=>e.disabled?"":"width: 60%;"}
  }
`,$p=r.Ay.span`
  display: inline-block;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,jp=(r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
  border-radius: 10px;
  width: 50px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,r.Ay.div`
  width: 100%;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||"#f0f0f0"}};
  opacity: 0.6;
  position: absolute;
  height: 100%;
  z-index: 1;
  border-radius: 10px;
`,r.Ay.div`
  position: absolute;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||"#f0f0f0"}};
  left: ${e=>"en"===e.activeLanguage?"0px":"25px"};
  transition: all ease-in-out 0.2s;
  height: 100%;
  width: 50%;
  z-index: 2;
  border-radius: 10px;
`,r.Ay.div`
  z-index: 3;
  flex: 1;
  height: 100%;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.languageTextColor)||"#333333"}};
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  cursor: pointer;
  user-select: none;
`,r.Ay.button`
  display: flex;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.maincolor)||"#007bff"}};
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 22px;
  flex-shrink: 0;
  z-index: 2;

  &:hover {
    transform: scale(1.05);
    opacity: 0.8;
  }

  @media (min-width: 969px) {
    display: none;
    order: unset;
  }

  @media (max-width: 968px) {
    order: 0;
  }

  @media (max-width: 768px) {
    width: 34px;
    height: 34px;
    font-size: 22px;
  }
`),Cp=(r.Ay.div`
  font-size: 24px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`),kp=r.Ay.div`
  position: fixed;
  top: 0;
  left: ${e=>"ar"===e.activeLanguage?"auto":"0"};
  right: ${e=>"ar"===e.activeLanguage?"0":"auto"};
  width: 280px;
  max-width: 85vw;
  height: 100%;

  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"#ffffff"}};
  box-shadow: ${e=>"ar"===e.activeLanguage?"-2px 0 20px rgba(0, 0, 0, 0.15)":"2px 0 20px rgba(0, 0, 0, 0.15)"};
  z-index: 5000;
  padding: 0;
  padding-top: 50px;
  display: flex;
  flex-direction: column;
  gap: 0;
  transform: ${e=>e.isOpen?"translateX(0)":"ar"===e.activeLanguage?"translateX(100%)":"translateX(-100%)"};
  transition: transform 0.3s ease;
  overflow-y: auto;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  border-top-right-radius: ${e=>"ar"===e.activeLanguage?"0":"20px"};
  border-bottom-right-radius: ${e=>"ar"===e.activeLanguage?"0":"20px"};
  border-top-left-radius: ${e=>"ar"===e.activeLanguage?"20px":"0"};
  border-bottom-left-radius: ${e=>"ar"===e.activeLanguage?"20px":"0"};
`,Ap=(r.Ay.button`
  padding: 16px 20px;
  background: transparent;
  border: none;
  border-radius: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  font-family: ${e=>{var t;return`${(null===(t=e.theme)||void 0===t?void 0:t.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  width: 100%;
  display: flex;
  align-items: center;
  ${e=>"ar"===e.activeLanguage?"justify-content: flex-end;":"justify-content: flex-start;"}

  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-4px":"4px"});
  }

  &:active {
    transform: translateX(0);
  }
`,r.Ay.div`
  width: 100%;
  margin-bottom: 4px;
  animation: slideInFromLeft 0.4s ease-out;
  animation-fill-mode: both;
  
  @keyframes slideInFromLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  &:nth-child(1) { animation-delay: 0.05s; }
  &:nth-child(2) { animation-delay: 0.1s; }
  &:nth-child(3) { animation-delay: 0.15s; }
  &:nth-child(4) { animation-delay: 0.2s; }
  &:nth-child(5) { animation-delay: 0.25s; }
`),Lp=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  cursor: ${e=>e.disabled?"not-allowed":"pointer"};
  transition: all 0.3s ease;
  border-bottom: none;
  opacity: ${e=>e.disabled?.6:1};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: transparent;

  &:hover {
    ${e=>{var t;return e.disabled?"":`\n      background: ${(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}10;\n    `}}
  }
`,zp=r.Ay.div`
  font-size: 20px;
  color: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.maincolor)||(null===(i=e.theme)||void 0===i?void 0:i.textColor)||"#333333"}};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  flex-shrink: 0;
`,Sp=r.Ay.span`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  flex: 1;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,_p=r.Ay.div`
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}};
  margin-${e=>"ar"===e.activeLanguage?"right":"left"}: auto;
  transition: transform 0.3s ease;
  flex-shrink: 0;
`,Tp=r.Ay.div`
  width: 100%;
  padding: 8px 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.backgroundColor)||"rgba(0, 0, 0, 0.02)"}};
`,Ep=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0;
`,Pp=r.Ay.button`
  width: 100%;
  padding: 12px 24px;
  padding-left: ${e=>"ar"===e.activeLanguage?"24px":"48px"};
  padding-right: ${e=>"ar"===e.activeLanguage?"48px":"24px"};
  border: none;
  background: ${e=>{var t,o;return e.active?((null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.maincolor)||"#007bff")+"20":"transparent"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  font-size: 15px;
  font-weight: 400;
  cursor: pointer;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  transition: all 0.3s ease;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  border-bottom: none;
  display: flex;
  align-items: center;
  gap: 12px;
  
  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
    color: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.maincolor)||"#007bff"}};
  }
`,Ip=r.Ay.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  flex-shrink: 0;
  border-radius: 4px;
`,Fp=r.Ay.span`
  flex: 1;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,Np=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0px 24px;
  margin-bottom: 5px;
  animation: slideInFromLeft 0.3s ease-out;
  
  @keyframes slideInFromLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`,Bp=r.Ay.img`
  height: 60px;
  width: auto;
  max-width: 200px;
  object-fit: contain;
`,Rp=r.Ay.button`
  position: absolute;
  top: 20px;
  ${e=>"ar"===e.activeLanguage?"left: 20px;":"right: 20px;"}
  background: transparent;
  border: none;
  font-size: 24px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#333333"}};
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  z-index: 10;
  
  &:hover {
    background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}}15;
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
    transform: rotate(90deg);
  }
`,Dp=(r.Ay.div`
  width: 100%;
  height: 1px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.borderColor)||"rgba(0, 0, 0, 0.1)"}};
  margin: 4px 0;
`,r.Ay.div`
  width: 100%;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  margin-top: 10px;
`),Op=r.Ay.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,Mp=r.Ay.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.boxColor)||"#f8f9fa"}};
  color: ${e=>{var t,o,i,n,r,a;return null!==(t=e.platform)&&void 0!==t&&t.toLowerCase().includes("facebook")?"#1877F2":null!==(o=e.platform)&&void 0!==o&&o.toLowerCase().includes("instagram")?"#E4405F":null!==(i=e.platform)&&void 0!==i&&i.toLowerCase().includes("twitter")?"#1DA1F2":null!==(n=e.platform)&&void 0!==n&&n.toLowerCase().includes("whatsapp")?"#25D366":null!==(r=e.platform)&&void 0!==r&&r.toLowerCase().includes("tiktok")?"#000000":(null===(a=e.theme)||void 0===a?void 0:a.mainColor)||"#007bff"}};
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px) scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`,Up=r.Ay.div`
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`,qp=r.Ay.div`
  width: 100%;
  padding: 20px 24px;
  text-align: center;
  font-size: 12px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#666666"}};
  margin-top: auto;
  margin-bottom: 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  line-height: 1.6;
  
  @media (min-width: 768px) {
    font-size: 13px;
  }
`,Wp=r.Ay.div`
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
`,Yp=r.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: transparent;
  color: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#1e293b"}};
  transition: color 0.2s ease, transform 0.15s ease;

  &:hover {
    color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#0f172a"}};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#3b82f6"}}55;
  }

  svg {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  }
`,Hp=r.Ay.div`
  position: absolute;
  top: calc(100% + 8px);
  ${e=>e.$rtl?"left: 0;":"right: 0;"}
  min-width: 168px;
  padding: 6px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 12px 40px -12px rgba(15, 23, 42, 0.25);
  z-index: 10060;
`,Xp=r.Ay.button`
  display: block;
  width: 100%;
  text-align: ${e=>e.$rtl?"right":"left"};
  padding: 10px 14px;
  margin: 0;
  border: none;
  border-radius: 8px;
  background: ${e=>{var t;return e.$active?`${(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#3b82f6"}22`:"transparent"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#0f172a"}};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: ${e=>{var t;return`${(null===(t=e.theme)||void 0===t?void 0:t.font)||"system-ui"}, "Noto Kufi Arabic"`}};

  &:hover {
    background: rgba(15, 23, 42, 0.06);
  }
`;var Vp=o(90997);const Kp=l.phF;function Qp(e){let{onProductsClick:t,onSocialMediaClick:o,onBranchesClick:n,onFeedbackClick:r,onOrderClick:s,onHomeClick:d,onCategoryClick:c,onContactClick:p,onContactFormClick:u,onAboutClick:x,categories:h,activeCategory:g,setshowSidebar:m,showSidebar:f,restaurant:y,popupHandler:C,isProductDetailsOpen:k=!1}=e;const{restaurantName:L}=(0,$.g)(),z=window.location.hostname.split(".")[0],S="menugic"!==z&&"localhost"!==z&&"www"!==z&&"api"!==z&&"staging-api"!==z?z:L,_=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[S]})),T=y||_,E=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[S])||void 0===o?void 0:o.activeLanguage)||"en"})),P=(0,j.wA)(),[I,F]=(0,i.useState)(!1),[N,B]=(0,i.useState)(!1),[R,D]=(0,i.useState)(!1),O=(0,i.useRef)(null),M=(0,i.useRef)(null),U=e=>{P((0,A.y)({name:S,activeLanguage:e}))};(0,i.useEffect)((()=>{if(!R)return;const e=e=>{M.current&&!M.current.contains(e.target)&&D(!1)};return document.addEventListener("mousedown",e),document.addEventListener("touchstart",e),()=>{document.removeEventListener("mousedown",e),document.removeEventListener("touchstart",e)}}),[R]);const q=()=>{F(!1)},W=e=>{e&&e(),q()};null===T||void 0===T||T.branches;let Y={},H=!1;if(null!==T&&void 0!==T&&T.social_media)try{Y="string"===typeof T.social_media?JSON.parse(T.social_media):T.social_media,H=Object.keys(Y).length>0}catch(X){Y={}}return!H&&null!==T&&void 0!==T&&T.socialMedia&&Array.isArray(T.socialMedia)&&(T.socialMedia.forEach((e=>{if(e.platform&&e.link){const t=e.platform.toLowerCase();Y[t]=e.link.startsWith("http")?e.link:`https://${e.link}`}})),H=Object.keys(Y).length>0),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(gp,{activeLanguage:E,$isProductDetailsOpen:k,children:(0,w.jsxs)(mp,{dir:"ar"===E?"rtl":"ltr",children:[(0,w.jsx)(jp,{onClick:()=>{C&&C(null),F(!I)},activeLanguage:E,$lang:E,children:I?(0,w.jsx)(me.QCr,{}):(0,w.jsx)(oa.IMk,{})}),(0,w.jsx)(vp,{onClick:()=>{d&&d()},style:{cursor:d?"pointer":"default"},children:(null===T||void 0===T?void 0:T.logoURL)&&(0,w.jsx)(bp,{src:`https://storage.googleapis.com/menugic-images/${T.logoURL}`,alt:(null===T||void 0===T?void 0:T.name)||"Restaurant Logo"})}),(0,w.jsxs)(yp,{activeLanguage:E,children:[d&&(0,w.jsx)(wp,{onClick:()=>W(d),activeLanguage:E,children:(0,w.jsx)($p,{activeLanguage:E,children:"en"===E?"Homepage":"\u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"})}),(0,w.jsx)(wp,{onClick:()=>W(t),activeLanguage:E,children:(0,w.jsx)($p,{activeLanguage:E,children:"en"===E?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"})}),(0,w.jsx)(wp,{onClick:()=>W(r),activeLanguage:E,children:(0,w.jsx)($p,{activeLanguage:E,children:"en"===E?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"})}),x&&(0,w.jsx)(wp,{onClick:()=>W(x),activeLanguage:E,children:(0,w.jsx)($p,{activeLanguage:E,children:"en"===E?"About us":"\u0645\u0646 \u0646\u062d\u0646"})}),(0,w.jsx)(wp,{onClick:()=>W(n),activeLanguage:E,children:(0,w.jsx)($p,{activeLanguage:E,children:"en"===E?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"})}),(0,w.jsx)(wp,{onClick:()=>W(u),activeLanguage:E,children:(0,w.jsx)($p,{activeLanguage:E,children:"en"===E?"Questions & Suggestions":"\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a"})})]}),(0,w.jsxs)(fp,{children:[(0,w.jsx)(Vp.A,{ref:O,restaurant:T,restaurantName:S,activeLanguage:E,popupHandler:C}),"en&ar"===(null===T||void 0===T?void 0:T.languages)&&(0,w.jsxs)(Wp,{ref:M,children:[(0,w.jsx)(Yp,{type:"button","aria-label":"en"===E?"Language":"\u0627\u0644\u0644\u063a\u0629","aria-expanded":R,onClick:()=>D((e=>!e)),children:(0,w.jsx)(l.S6y,{"aria-hidden":!0})}),R&&(0,w.jsxs)(Hp,{$rtl:"ar"===E,dir:"ar"===E?"rtl":"ltr",children:[(0,w.jsx)(Xp,{type:"button",$active:"en"===E,$rtl:"ar"===E,onClick:()=>{U("en"),D(!1)},children:"English"}),(0,w.jsx)(Xp,{type:"button",$active:"ar"===E,$rtl:"ar"===E,onClick:()=>{U("ar"),D(!1)},children:"\u0627\u0644\u0639\u0631\u0628\u064a\u0629"})]})]})]})]})}),I&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Cp,{onClick:q}),(0,w.jsxs)(kp,{activeLanguage:E,isOpen:I,children:[(0,w.jsx)(Rp,{onClick:q,activeLanguage:E,children:(0,w.jsx)(me.QCr,{})}),(null===T||void 0===T?void 0:T.logoURL)&&(0,w.jsx)(Np,{onClick:()=>{d&&(d(),q())},style:{cursor:d?"pointer":"default"},children:(0,w.jsx)(Bp,{src:`https://storage.googleapis.com/menugic-images/${T.logoURL}`,alt:(null===T||void 0===T?void 0:T.name)||"Restaurant Logo"})}),d&&(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>W(d),children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.rQ8,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Homepage":"\u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"})]})})}),(0,w.jsx)(w.Fragment,{children:(0,w.jsxs)(Ap,{children:[(0,w.jsxs)(Lp,{onClick:()=>B(!N),children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.svy,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"}),(0,w.jsx)(_p,{activeLanguage:E,children:N?(0,w.jsx)(me.Ucs,{}):(0,w.jsx)(me.Vr3,{})})]}),N&&(0,w.jsx)(Tp,{children:(0,w.jsx)(Ep,{children:null===h||void 0===h?void 0:h.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,w.jsxs)(Pp,{onClick:()=>{return t=e.id,c&&c(t),void q();var t},active:g===e.id,activeLanguage:E,children:["horizantal-withoutIcon"!==(null===T||void 0===T?void 0:T.category_type)&&e.image_url&&(0,w.jsx)(Ip,{src:(0,ue.V)(e.image_url),alt:"en"===E?e.en_category:e.ar_category}),(0,w.jsxs)(Fp,{children:["en"===E?e.en_category:e.ar_category,(0,v.$1)(e)&&(0,w.jsx)(b.MV,{lang:E,style:{marginInlineStart:6}})]})]},t)))})})]})}),(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>{r&&r(),q()},children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.g5D,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"})]})})}),(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>{var e,t;C&&C(null),null===(e=O.current)||void 0===e||null===(t=e.openOrders)||void 0===t||t.call(e),q()},children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.kkc,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Orders":"\u0627\u0644\u0637\u0644\u0628\u0627\u062a"})]})}),(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>{var e,t;C&&C(null),null===(e=O.current)||void 0===e||null===(t=e.openWishlist)||void 0===t||t.call(e),q()},children:[(0,w.jsx)(zp,{children:(0,w.jsx)(Kp,{style:{fill:"none",stroke:"currentColor"}})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Wishlist":"\u0627\u0644\u0645\u0641\u0636\u0644\u0629"})]})}),x&&(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>{x&&x(),q()},children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.__w,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"About us":"\u0645\u0646 \u0646\u062d\u0646"})]})}),(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>{n&&n(),q()},children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.toK,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"})]})})}),(0,w.jsx)(w.Fragment,{children:(0,w.jsx)(Ap,{children:(0,w.jsxs)(Lp,{onClick:()=>{u&&u(),q()},children:[(0,w.jsx)(zp,{children:(0,w.jsx)(me.gZZ,{})}),(0,w.jsx)(Sp,{activeLanguage:E,children:"en"===E?"Questions & Suggestions":"\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a"})]})})}),H&&(0,w.jsx)(Dp,{activeLanguage:E,children:(0,w.jsx)(Op,{children:Object.entries(Y).map((e=>{let[t,o]=e;if(!o)return null;return(0,w.jsx)(Mp,{href:o.startsWith("http")?o:`https://${o}`,target:"_blank",rel:"noopener noreferrer",platform:t,children:(0,w.jsx)(Up,{platform:t,children:(e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,w.jsx)(me.iYk,{}):t.includes("instagram")?(0,w.jsx)(me.ao$,{}):t.includes("tiktok")?(0,w.jsx)(me.kkU,{}):t.includes("twitter")?(0,w.jsx)(me.feZ,{}):t.includes("linkedin")?(0,w.jsx)(me.QEs,{}):t.includes("youtube")?(0,w.jsx)(me.Vk6,{}):t.includes("whatsapp")?(0,w.jsx)(a.EcP,{}):(0,w.jsx)(me.f35,{})})(t)})},t)}))})}),(0,w.jsxs)(qp,{activeLanguage:E,children:["MENUGIC \xa9 Copyright ",(new Date).getFullYear(),' - All rights reserved. Created by "MENUGIC".']})]})]})]})}const Jp=r.Ay.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 70px;
  background: ${e=>{var t,o,i;return(null===(t=e.theme)||void 0===t?void 0:t.bottomTabBarBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.navigationBarBackgroundColor)||(null===(i=e.theme)||void 0===i?void 0:i.backgroundColor)||"#ffffff"}};
  border-top: 1px solid ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0, 0, 0, 0.1)"}};
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 8px 0 calc(8px + env(safe-area-inset-bottom));
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08);
  z-index: 1600;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: ${e=>e.$isProductDetailsOpen?"opacity 0.4s ease, transform 0.4s ease":"none"};
  opacity: ${e=>e.$isProductDetailsOpen?0:1};
  transform: ${e=>e.$isProductDetailsOpen?"translateY(20px)":"translateY(0)"};
  pointer-events: ${e=>e.$isProductDetailsOpen?"none":"auto"};
  
  /* Safe area for devices with notches */
  padding-bottom: max(8px, env(safe-area-inset-bottom));
`,Gp=r.Ay.button`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 4px;
  transition: all 0.2s ease;
  position: relative;
  border-radius: 12px;
  color: ${e=>{var t,o;return e.$active?(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff":(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#666666"}};
  outline: none;
  -webkit-tap-highlight-color: transparent;
  
  &:active {
    transform: scale(0.95);
    opacity: 0.8;
    outline: none;
    border: none;
  }
  
  &:focus {
    outline: none;
    border: none;
  }
  
  &:hover {
    opacity: 0.8;
    background: ${e=>{var t;return null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}08`:"rgba(0, 123, 255, 0.08)"}};
  }
`,Zp=r.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${e=>e.$isLanguage&&"ar"===e.$activeLanguage?"20px":"22px"};
  transition: transform 0.2s ease, font-size 0.2s ease;
  
  ${Gp}:active & {
    transform: scale(0.9);
  }
`,eu=r.Ay.span`
  font-size: 11px;
  font-weight: 500;
  text-align: center;
  white-space: nowrap;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  line-height: 1.2;
`,tu=r.Ay.span`
  position: absolute;
  top: -6px;
  right: -8px;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupbuttonText)||"#ffffff"}};
  border-radius: 10px;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  padding: 0 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  border: 2px solid ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.popupbackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.backgroundColor)||"#ffffff"}};
`;r.Ay.div`
  display: flex;
  flex-direction: row;
  position: relative;
  border-radius: 8px;
  width: 50px;
  height: 24px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||(null===(o=e.theme)||void 0===o?void 0:o.categoryUnactive)||"rgba(0, 0, 0, 0.05)"}};
  opacity: 0.8;
`,r.Ay.div`
  width: 100%;
  background-color: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.languagebackground)||(null===(o=e.theme)||void 0===o?void 0:o.categoryUnactive)||"rgba(0, 0, 0, 0.05)"}};
  opacity: 0.6;
  position: absolute;
  height: 100%;
  z-index: 1;
  border-radius: 8px;
`,r.Ay.div`
  position: absolute;
  background-color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  left: ${e=>"en"===e.$activeLanguage?"0px":"25px"};
  transition: all ease-in-out 0.2s;
  height: 100%;
  width: 50%;
  z-index: 2;
  border-radius: 8px;
`,r.Ay.div`
  z-index: 3;
  flex: 1;
  height: 100%;
  color: ${e=>{var t,o;return e.$activeLanguage===e.$language?(null===(t=e.theme)||void 0===t?void 0:t.popupbuttonText)||"#ffffff":(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#666666"}};
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
  user-select: none;
`,r.Ay.div`
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 4px;
  transition: all 0.2s ease;
  position: relative;
`;function ou(e){let{activeView:t,showPopup:o=null,onHomeClick:i,onCategoriesClick:n,onCartClick:r,onContactClick:a,onFeedbackClick:l,onBranchesClick:s,restaurantName:d,branches:c,isProductDetailsOpen:p=!1}=e;(0,j.wA)();const u=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[d])||void 0===o?void 0:o.activeLanguage)||"en"})),x=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d]})),h=(0,j.d4)((e=>{var t;return(null===(t=e.cart)||void 0===t?void 0:t[d])||[]})).reduce(((e,t)=>e+t.quantity),0),g=[{id:"home",icon:me.rQ8,label:"en"===u?"Home":"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",onClick:i,active:!o&&"home"===t},{id:"categories",icon:me.QJV,label:"en"===u?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a",onClick:n,active:!o&&("categories"===t||"products"===t)},{id:"cart",icon:me.AsH,label:"en"===u?"Cart":"\u0627\u0644\u0633\u0644\u0629",onClick:r,active:"cart"===o,badge:h>0?h:null},{id:"branches",icon:me.vq8,label:"en"===u?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639",onClick:s,active:"location"===o},{id:"feedback",icon:me.g5D,label:"en"===u?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a",onClick:l,active:"feedback"===o}].filter((e=>"branches"!==e.id||c&&c.length>0));null===x||void 0===x||x.languages;return(0,w.jsx)(Jp,{"data-tab-bar":!0,$isProductDetailsOpen:p,children:g.map((e=>(0,w.jsxs)(Gp,{onClick:e.onClick,$active:e.active,activeLanguage:u,children:[(0,w.jsxs)(Zp,{id:"cart"===e.id?"cart-tab-icon":void 0,$isLanguage:!1,$activeLanguage:u,children:[(0,w.jsx)(e.icon,{"data-icon":e.id}),e.badge&&(0,w.jsx)(tu,{children:e.badge})]}),(0,w.jsx)(eu,{activeLanguage:u,children:e.label})]},e.id)))})}var iu=o(99998);const nu=r.i7`
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  50% {
    transform: translate(
      calc((var(--end-x) - var(--start-x)) * 0.5), 
      calc((var(--end-y) - var(--start-y)) * 0.5 - 30px)
    ) scale(0.7);
    opacity: 0.8;
  }
  100% {
    transform: translate(
      calc(var(--end-x) - var(--start-x)), 
      calc(var(--end-y) - var(--start-y))
    ) scale(0.2);
    opacity: 0;
  }
`,ru=r.Ay.div`
  position: fixed;
  left: var(--start-x);
  top: var(--start-y);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 10000;
  pointer-events: none;
  animation: ${nu} 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  
  &::before {
    content: "🛒";
    font-size: 20px;
  }
`;function au(e){let{trigger:t,sourceElement:o,onComplete:n}=e;const[r,a]=(0,i.useState)(!1),[l,s]=(0,i.useState)(null);return(0,i.useEffect)((()=>{if(!t||!o)return;const e=o.getBoundingClientRect(),i=e.left+e.width/2,r=e.top+e.height/2,l=document.getElementById("cart-tab-icon");if(!l){const e=document.querySelector("[data-tab-bar]");if(e){e.querySelectorAll("button").forEach((e=>{if(e.querySelector('[data-icon="cart"]')){const t=e.getBoundingClientRect(),o=t.left+t.width/2,n=t.top+t.height/2;return s({startX:i,startY:r,endX:o,endY:n}),void a(!0)}}))}return}const d=l.getBoundingClientRect(),c=d.left+d.width/2,p=d.top+d.height/2;s({startX:i,startY:r,endX:c,endY:p}),a(!0);const u=setTimeout((()=>{a(!1),s(null),n&&n()}),600);return()=>clearTimeout(u)}),[t,o,n]),r&&l?(0,iu.createPortal)((0,w.jsx)(ru,{style:{"--start-x":`${l.startX}px`,"--start-y":`${l.startY}px`,"--end-x":`${l.endX}px`,"--end-y":`${l.endY}px`}}),document.body):null}var lu=o(82436);function su(){const[e,t]=(0,k.ok)(),o=e.get("productId"),r=e.get("categoryId"),a=e.get("page"),[l,p]=(0,i.useState)(!1),{restaurantName:u}=(0,$.g)(),x=window.location.hostname.split(".")[0],h="menugic"!==x&&"localhost"!==x&&"www"!==x&&"api"!==x&&"staging-api"!==x?x:u,g=(0,j.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[h]})),m=(0,j.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[h])||void 0===o?void 0:o.activeLanguage)||"en"}));(0,j.wA)();(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===m?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[m]);const f=4===Number(null===g||void 0===g?void 0:g.template_id)&&(!0===(null===g||void 0===g?void 0:g.show_all_items_category)||1===(null===g||void 0===g?void 0:g.show_all_items_category)||"1"===(null===g||void 0===g?void 0:g.show_all_items_category)),v={id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999},b=[...(null===g||void 0===g?void 0:g.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),y=f?[v,...b]:b,A=(null!==g&&void 0!==g&&g.theme?"string"===typeof g.theme?JSON.parse(g.theme):g.theme:{}).categoryDisplayMode||"classic",L=4===Number(null===g||void 0===g?void 0:g.template_id)&&"shop"===A,z=L?[v,...b]:y,S=()=>{window.history.pushState({},""),ae("feedback")},_=()=>{window.history.pushState({},""),ae("contactForm")},[T,E]=(0,i.useState)(null),[P,I]=(0,i.useState)(""),[F,N]=(0,i.useState)(null),[B,R]=(0,i.useState)(null),[D,O]=(0,i.useState)(!0),M=(()=>{if(!r)return 0;const e=y.findIndex((e=>e.id==r));return e>=0?e:0})(),[U,q]=(0,i.useState)(M),[W,Y]=(0,i.useState)(r?"products":"home"),H=(0,i.useRef)(W),X=(0,i.useRef)(T),V=(0,i.useRef)(F),[K,Q]=(0,i.useState)(0),[J,G]=(0,i.useState)(null),Z=e=>{Q((e=>e+1)),G(e)},[ee,te]=((0,j.d4)((e=>(e.cart[h]||[]).reduce(((e,t)=>e+t.quantity),0))),(0,i.useState)(r||null)),oe=function(){let o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;if(o)ie(o);else if(L){Y("products"),te("all-items"),I("");const o=new URLSearchParams(e);o.set("categoryId","all-items"),t(o),window.scrollTo({top:0,behavior:"smooth"})}else Y("categories"),window.scrollTo({top:0,behavior:"smooth"})},ie=o=>{te(o),Y("products"),I("");const i=new URLSearchParams(e);i.set("categoryId",o),t(i)},ne=()=>{if(L)return void re();Y("categories"),te(null),I("");const o=new URLSearchParams(e);o.delete("categoryId"),t(o),window.scrollTo({top:0,behavior:"smooth"})},re=()=>{Y("home"),te(null),I(""),t({})},ae=e=>{document.body.style.overflow=null==e?"auto":"hidden",E(e)};(0,i.useEffect)((()=>{console.log("\ud83d\udd0d PWA Debug Info:"),console.log("- Protocol:",window.location.protocol),console.log("- Host:",window.location.hostname),console.log("- Navigator:",navigator.userAgent);const e=e=>{e.preventDefault(),console.log("\u2705 Install prompt event captured!"),R(e),O(!0)};return window.addEventListener("beforeinstallprompt",e),window.addEventListener("appinstalled",(e=>{console.log("\ud83c\udf89 Application installed successfully!")})),()=>{window.removeEventListener("beforeinstallprompt",e)}}),[]),(0,i.useEffect)((()=>{if(null!==g&&void 0!==g&&g.id){var e,t;const o=(null===g||void 0===g||null===(e=g.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,ve.trackVisit)(g.id,o),(0,ve.trackPageView)(g.id,o)}}),[null===g||void 0===g?void 0:g.id]),(0,i.useEffect)((()=>{const o=e.get("popup");if("feedback"===o||"contactForm"===o){ae(o);const i=new URLSearchParams(e);i.delete("popup"),t(i,{replace:!0})}}),[]);let le=JSON.parse((null===g||void 0===g?void 0:g.features)||"{}");(0,i.useEffect)((()=>{r&&(te(r),Y("products"))}),[r]),(0,i.useEffect)((()=>{if(L&&"categories"===W){Y("products"),te("all-items"),I("");const o=new URLSearchParams(e);o.set("categoryId","all-items"),t(o)}}),[L,W]),(0,i.useEffect)((()=>{!o&&!r||!T||"feedback"!==T&&"contactForm"!==T||ae(null)}),[o,r]),(0,i.useEffect)((()=>{"categories"===W&&window.scrollTo({top:0,behavior:"smooth"})}),[W]),(0,i.useEffect)((()=>{H.current!==W&&("categories"!==W||r||o||a||window.history.pushState({viewMode:"categories"},"",window.location.href),H.current=W)}),[W,r,o,a]),(0,i.useEffect)((()=>{X.current!==T&&(T&&window.history.pushState({popup:T},"",window.location.href),X.current=T)}),[T]),(0,i.useEffect)((()=>{V.current!==F&&(F&&(ae(null),window.history.pushState({sidebar:!0},"",window.location.href)),V.current=F)}),[F]),(0,i.useEffect)((()=>{const e=()=>{const e=null!==new URLSearchParams(window.location.search).get("productId");p(e)};e();const t=window.history.pushState,o=window.history.replaceState;return window.history.pushState=function(){for(var o=arguments.length,i=new Array(o),n=0;n<o;n++)i[n]=arguments[n];t.apply(window.history,i),setTimeout(e,0)},window.history.replaceState=function(){for(var t=arguments.length,i=new Array(t),n=0;n<t;n++)i[n]=arguments[n];o.apply(window.history,i),setTimeout(e,0)},window.addEventListener("popstate",e),()=>{window.history.pushState=t,window.history.replaceState=o,window.removeEventListener("popstate",e)}}),[e]),(0,i.useEffect)((()=>{const e=e=>{var t;const o=new URLSearchParams(window.location.search),i=o.get("productId"),n=o.get("categoryId"),r=o.get("page");if(F)return void N(!1);if(T)return void ae(null);if(i||r||n)return;const a="categories"===(null===e||void 0===e||null===(t=e.state)||void 0===t?void 0:t.viewMode)?"categories":"home";Y(a),te(null),I("")};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[T]);let se="#8b6f4e";try{const e="string"===typeof(null===g||void 0===g?void 0:g.theme)?JSON.parse(g.theme):null===g||void 0===g?void 0:g.theme;(null!==e&&void 0!==e&&e.mainColor||null!==e&&void 0!==e&&e.maincolor)&&(se=e.mainColor||e.maincolor)}catch(ye){}return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(n.Z,{restaurant:g,activeLanguage:m}),(0,w.jsx)(lu.A,{parent:null===g||void 0===g?void 0:g.parent,activeLanguage:m,accentColor:se}),(0,w.jsxs)(s,{id:"wrapper",children:[(0,w.jsx)(Qp,{onProductsClick:()=>{"home"===W?oe():"products"===W?ne():Y("categories")},onSocialMediaClick:()=>{if("home"!==W)re(),setTimeout((()=>{const e=document.getElementById("social-media-section");e&&e.scrollIntoView({behavior:"smooth"})}),100);else{const e=document.getElementById("social-media-section");e&&e.scrollIntoView({behavior:"smooth"})}},onBranchesClick:()=>{window.history.pushState({},""),ae("location")},onContactFormClick:_,onFeedbackClick:S,onOrderClick:()=>{null!==le&&void 0!==le&&le.cart&&ae("cart")},onHomeClick:re,onCategoryClick:ie,onContactClick:_,categories:y,activeCategory:ee,setshowSidebar:N,showSidebar:F,popupHandler:ae,isProductDetailsOpen:l||"about"===T,onAboutClick:!1!==(null===g||void 0===g?void 0:g.show_about_us)?()=>{window.history.pushState({},""),ae("about")}:void 0}),(0,w.jsxs)(d,{onClick:()=>{null!=T&&ae(null)},children:[(0,w.jsx)(c,{showPopup:T}),"home"===W&&(0,w.jsx)(Jc,{onExploreClick:oe,setSearchParams:t,searchParams:e,categories:y}),"categories"===W&&!L&&(0,w.jsx)(C,{categories:y,activeCategory:ee,setactiveCategory:te,setSearchText:I,searchText:P,setshowSidebar:N,showSidebar:F,carouselPosition:U,setcarouselPosition:q,popupHandler:ae}),"products"===W&&ee&&!o&&!L&&(0,w.jsx)(Qs,{categoryId:ee,categories:y,onBack:ne,searchText:P,setSearchText:I,popupHandler:ae,setshowSidebar:N,showSidebar:F}),"categories"===W&&!L&&(0,w.jsx)(Ns,{categories:P?y.filter((e=>"en"===m?e.en_category.toLowerCase().includes(P.toLowerCase()):e.ar_category.toLowerCase().includes(P.toLowerCase()))):y,onCategoryClick:ie}),"products"===W&&L&&(0,w.jsx)(hp,{categories:z,activeCategory:ee||"all-items",setactiveCategory:te,searchText:P,setSearchText:I,searchParams:e,setSearchParams:t,menu:(null===g||void 0===g?void 0:g.categories)||[],showPopup:T,setcarouselPosition:q,carouselPosition:U,onAddToCart:Z}),"products"===W&&ee&&!L&&(0,w.jsx)(vo,{menu:(null===g||void 0===g?void 0:g.categories)||[],activeCategory:ee,showPopup:T,searchText:P,setactiveCategory:te,setcarouselPosition:q,carouselPosition:U,categories:y,onAddToCart:Z})]}),(0,w.jsx)(ri,{restaurant:g,showPopup:T,popupHandler:ae}),(null===le||void 0===le?void 0:le.cart)&&(0,w.jsx)(rr,{restaurant:g,showPopup:T,popupHandler:ae}),(0,w.jsx)(ys,{showPopup:T,popupHandler:ae,activeCategory:ee}),(0,w.jsx)(Br,{restaurant:g,showPopup:T,popupHandler:ae}),(0,w.jsx)(wr,{restaurant:g,showPopup:T,popupHandler:ae,isPage:!1}),(0,w.jsx)(ea,{restaurant:g,showPopup:T,popupHandler:ae,isPage:!1}),(0,w.jsx)(ta.A,{showPopup:T,popupHandler:ae}),(0,w.jsx)(va,{categories:y,activeCategory:ee,setactiveCategory:te,setshowSidebar:N,showSidebar:F,setcarouselPosition:q,onHomeClick:re,onCategoryClick:ie,onFeedbackClick:S,onContactClick:_,onBranchesClick:()=>{window.history.pushState({},""),ae("location")},branches:(null===g||void 0===g?void 0:g.branches)||[]}),o&&(0,w.jsx)(es,{productId:o,searchParams:e,setSearchParams:t}),(null===le||void 0===le?void 0:le.install_app)&&(0,w.jsx)(Ls,{showInstallPopup:D,onInstall:async()=>{if(!B)return;B.prompt();"accepted"===(await B.userChoice).outcome?console.log("User accepted the install"):console.log("User dismissed the install"),R(null),O(!1)},restaurantName:h,onDismiss:()=>O(!1)}),(0,w.jsx)(ou,{isProductDetailsOpen:l||"about"===T,activeView:W,showPopup:T,onHomeClick:re,onCategoriesClick:()=>{if("products"===W)ne();else{Y("categories"),te(null);const o=new URLSearchParams(e);o.delete("categoryId"),t(o),window.scrollTo({top:0,behavior:"smooth"})}},onCartClick:()=>{null!==le&&void 0!==le&&le.cart&&ae("cart")},onBranchesClick:()=>{window.history.pushState({},""),ae("location")},onContactClick:_,onFeedbackClick:S,restaurantName:h,branches:(null===g||void 0===g?void 0:g.branches)||[]}),(0,w.jsx)(au,{trigger:K,sourceElement:J,onComplete:()=>{G(null)}})]})]})}},2200:(e,t,o)=>{"use strict";o.d(t,{Q:()=>n});const i={dollar:"$",lb:"L.L.",gram:"g",kilogram:"kg",killogram:"kg",IQD:"IQD",JOD:"JOD",SAR:"SAR",AED:"AED",QAR:"QAR",KWD:"KWD",EGP:"EGP"},n=e=>i[e]||e||""},20965:(e,t,o)=>{"use strict";o(42564).default},34848:e=>{"use strict";function t(e,t){if("function"!==typeof e)throw new TypeError("argument fn must be a function");return e}function o(e,t,o){if(!e||"object"!==typeof e&&"function"!==typeof e)throw new TypeError("argument obj must be object");var i=Object.getOwnPropertyDescriptor(e,t);if(!i)throw new TypeError("must call property on owner object");if(!i.configurable)throw new TypeError("property must be configurable")}e.exports=function(e){if(!e)throw new TypeError("argument namespace is required");function i(e){}return i._file=void 0,i._ignored=!0,i._namespace=e,i._traced=!1,i._warned=Object.create(null),i.function=t,i.property=o,i}},26340:(e,t,o)=>{"use strict";var i,n=o(34848)("http-errors"),r=o(40203),a=o(53910),l=o(61033),s=o(51798);function d(e){return Number(String(e).charAt(0)+"00")}function c(e,t){var o=Object.getOwnPropertyDescriptor(e,"name");o&&o.configurable&&(o.value=t,Object.defineProperty(e,"name",o))}function p(e){return"Error"!==e.substr(-5)?e+"Error":e}e.exports=function e(){for(var t,o,i=500,r={},l=0;l<arguments.length;l++){var s=arguments[l],c=typeof s;if("object"===c&&s instanceof Error)i=(t=s).status||t.statusCode||i;else if("number"===c&&0===l)i=s;else if("string"===c)o=s;else{if("object"!==c)throw new TypeError("argument #"+(l+1)+" unsupported type "+c);r=s}}"number"===typeof i&&(i<400||i>=600)&&n("non-error status code; use only 4xx or 5xx status codes");("number"!==typeof i||!a.message[i]&&(i<400||i>=600))&&(i=500);var p=e[i]||e[d(i)];t||(t=p?new p(o):new Error(o||a.message[i]),Error.captureStackTrace(t,e));p&&t instanceof p&&t.status===i||(t.expose=i<500,t.status=t.statusCode=i);for(var u in r)"status"!==u&&"statusCode"!==u&&(t[u]=r[u]);return t},e.exports.HttpError=function(){function e(){throw new TypeError("cannot construct abstract class")}return l(e,Error),e}(),e.exports.isHttpError=(i=e.exports.HttpError,function(e){return!(!e||"object"!==typeof e)&&(e instanceof i||e instanceof Error&&"boolean"===typeof e.expose&&"number"===typeof e.statusCode&&e.status===e.statusCode)}),function(e,t,o){t.forEach((function(t){var i,n=s(a.message[t]);switch(d(t)){case 400:i=function(e,t,o){var i=p(t);function n(e){var t=null!=e?e:a.message[o],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:i,writable:!0}),l}return l(n,e),c(n,i),n.prototype.status=o,n.prototype.statusCode=o,n.prototype.expose=!0,n}(o,n,t);break;case 500:i=function(e,t,o){var i=p(t);function n(e){var t=null!=e?e:a.message[o],l=new Error(t);return Error.captureStackTrace(l,n),r(l,n.prototype),Object.defineProperty(l,"message",{enumerable:!0,configurable:!0,value:t,writable:!0}),Object.defineProperty(l,"name",{enumerable:!1,configurable:!0,value:i,writable:!0}),l}return l(n,e),c(n,i),n.prototype.status=o,n.prototype.statusCode=o,n.prototype.expose=!1,n}(o,n,t)}i&&(e[t]=i,e[n]=i)}))}(e.exports,a.codes,e.exports.HttpError)},61033:e=>{"function"===typeof Object.create?e.exports=function(e,t){t&&(e.super_=t,e.prototype=Object.create(t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}))}:e.exports=function(e,t){if(t){e.super_=t;var o=function(){};o.prototype=t.prototype,e.prototype=new o,e.prototype.constructor=e}}},29477:(e,t,o)=>{"use strict";var i=function(){if("undefined"!==typeof self)return self;if("undefined"!==typeof window)return window;if("undefined"!==typeof o.g)return o.g;throw new Error("unable to locate global object")}();e.exports=t=i.fetch,i.fetch&&(t.default=i.fetch.bind(i)),t.Headers=i.Headers,t.Request=i.Request,t.Response=i.Response},40203:e=>{"use strict";e.exports=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){return e.__proto__=t,e}:function(e,t){for(var o in t)Object.prototype.hasOwnProperty.call(e,o)||(e[o]=t[o]);return e})},53910:(e,t,o)=>{"use strict";var i=o(17662);function n(e){if(!Object.prototype.hasOwnProperty.call(r.message,e))throw new Error("invalid status code: "+e);return r.message[e]}function r(e){if("number"===typeof e)return n(e);if("string"!==typeof e)throw new TypeError("code must be a number or string");var t=parseInt(e,10);return isNaN(t)?function(e){var t=e.toLowerCase();if(!Object.prototype.hasOwnProperty.call(r.code,t))throw new Error('invalid status message: "'+e+'"');return r.code[t]}(e):n(t)}e.exports=r,r.message=i,r.code=function(e){var t={};return Object.keys(e).forEach((function(o){var i=e[o],n=Number(o);t[i.toLowerCase()]=n})),t}(i),r.codes=function(e){return Object.keys(e).map((function(e){return Number(e)}))}(i),r.redirect={300:!0,301:!0,302:!0,303:!0,305:!0,307:!0,308:!0},r.empty={204:!0,205:!0,304:!0},r.retry={502:!0,503:!0,504:!0}},51798:e=>{"use strict";e.exports=function(e){return e.split(" ").map((function(e){return e.slice(0,1).toUpperCase()+e.slice(1)})).join("").replace(/[^ _0-9a-z]/gi,"")}},42564:(e,t,o)=>{"use strict";o(29477),o(26340)},17662:e=>{"use strict";e.exports=JSON.parse('{"100":"Continue","101":"Switching Protocols","102":"Processing","103":"Early Hints","200":"OK","201":"Created","202":"Accepted","203":"Non-Authoritative Information","204":"No Content","205":"Reset Content","206":"Partial Content","207":"Multi-Status","208":"Already Reported","226":"IM Used","300":"Multiple Choices","301":"Moved Permanently","302":"Found","303":"See Other","304":"Not Modified","305":"Use Proxy","307":"Temporary Redirect","308":"Permanent Redirect","400":"Bad Request","401":"Unauthorized","402":"Payment Required","403":"Forbidden","404":"Not Found","405":"Method Not Allowed","406":"Not Acceptable","407":"Proxy Authentication Required","408":"Request Timeout","409":"Conflict","410":"Gone","411":"Length Required","412":"Precondition Failed","413":"Payload Too Large","414":"URI Too Long","415":"Unsupported Media Type","416":"Range Not Satisfiable","417":"Expectation Failed","418":"I\'m a Teapot","421":"Misdirected Request","422":"Unprocessable Entity","423":"Locked","424":"Failed Dependency","425":"Too Early","426":"Upgrade Required","428":"Precondition Required","429":"Too Many Requests","431":"Request Header Fields Too Large","451":"Unavailable For Legal Reasons","500":"Internal Server Error","501":"Not Implemented","502":"Bad Gateway","503":"Service Unavailable","504":"Gateway Timeout","505":"HTTP Version Not Supported","506":"Variant Also Negotiates","507":"Insufficient Storage","508":"Loop Detected","509":"Bandwidth Limit Exceeded","510":"Not Extended","511":"Network Authentication Required"}')}}]);
//# sourceMappingURL=8487.25ab2bad.chunk.js.map
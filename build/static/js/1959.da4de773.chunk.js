"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[1959],{89993:(e,o,t)=>{t.d(o,{w:()=>a});var r=t(11222),n=t(81132),i=t(27303),l=t(26557);t(34304);const a=e=>{let{onSuccess:o,branch_id:t}=e;const{error:a,isLoading:s,status:d,data:c,refetch:u}=(0,i.I)({queryFn:()=>(async e=>{try{if(console.log(e),null!=e&&void 0!=e){const o=(0,n.yd)(e);return await r.A.get(o,{headers:{Authorization:`Bearer ${(0,l.getCookie)("accessToken")}`}})}}catch(a){throw a}})(t),queryKey:[`branch-${t}`],onSuccess:o,retry:!1,cacheTime:0,staleTime:0,refetchOnMount:!0,refetchOnWindowFocus:!0});return{error:a,isLoading:s,status:d,response:c,refetch:u}}},16106:(e,o,t)=>{t.d(o,{A:()=>d});var r=t(82483),n=t(35238),i=t(71481),l=t(56723);const a={width:"100%",height:"180px",borderRadius:10},s={lat:33.8938,lng:35.5018};function d(e){let{apiKey:o,onLocationConfirm:t,selectedLocation:d,hasError:c,theme:u,activeLanguage:p="en"}=e;const g=(e,o)=>"ar"===p?o:e,{isLoaded:f,loadError:x}=(0,n.KD)({googleMapsApiKey:o}),[b,h]=(0,r.useState)(!1),[m,y]=(0,r.useState)(d?{lat:d.latitude,lng:d.longitude}:null),[v,w]=(0,r.useState)(d?{lat:d.latitude,lng:d.longitude}:s),[k,C]=(0,r.useState)((null===d||void 0===d?void 0:d.address)||""),[$,j]=(0,r.useState)(!1),[S,A]=(0,r.useState)(""),T=(0,r.useRef)(null),D=(null===u||void 0===u?void 0:u.mainColor)||(null===u||void 0===u?void 0:u.maincolor)||"#007bff",z=(0,r.useCallback)(((e,o)=>{var t,r;if(null===(t=window.google)||void 0===t||null===(r=t.maps)||void 0===r||!r.Geocoder)return;(new window.google.maps.Geocoder).geocode({location:{lat:e,lng:o}},((t,r)=>{"OK"===r&&t[0]?C(t[0].formatted_address):C(`${e.toFixed(6)}, ${o.toFixed(6)}`)}))}),[]),L=(0,r.useCallback)((e=>{const o=e.latLng.lat(),t=e.latLng.lng();y({lat:o,lng:t}),z(o,t)}),[z]),O=(0,r.useCallback)((e=>{const o=e.latLng.lat(),t=e.latLng.lng();y({lat:o,lng:t}),z(o,t)}),[z]),I=(0,r.useCallback)((()=>{navigator.geolocation?(j(!0),A(""),navigator.geolocation.getCurrentPosition((e=>{var o,r;const{latitude:n,longitude:i}=e.coords,l={lat:n,lng:i};if(y(l),w(l),j(!1),null!==(o=window.google)&&void 0!==o&&null!==(r=o.maps)&&void 0!==r&&r.Geocoder){(new window.google.maps.Geocoder).geocode({location:l},((e,o)=>{const r="OK"===o&&e[0]?e[0].formatted_address:`${n.toFixed(6)}, ${i.toFixed(6)}`;C(r),t({latitude:n,longitude:i,address:r})}))}else{const e=`${n.toFixed(6)}, ${i.toFixed(6)}`;C(e),t({latitude:n,longitude:i,address:e})}}),(()=>{A(g("Unable to retrieve your location","\u062a\u0639\u0630\u0631 \u062a\u062d\u062f\u064a\u062f \u0645\u0648\u0642\u0639\u0643")),j(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):A(g("Geolocation is not supported by your browser","\u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0644\u0627 \u064a\u062f\u0639\u0645 \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639"))}),[z,g,t]),R=(0,r.useCallback)((()=>{h(!0)}),[]),M=(0,r.useCallback)((()=>{m&&(t({latitude:m.lat,longitude:m.lng,address:k}),h(!1))}),[m,k,t]),N=(0,r.useCallback)((()=>{h(!1),d||(y(null),C(""))}),[d]),F=(0,r.useCallback)((e=>{T.current=e}),[]);return(0,r.useEffect)((()=>{if(null!==d&&void 0!==d&&d.latitude&&null!==d&&void 0!==d&&d.longitude){const e={lat:d.latitude,lng:d.longitude};y(e),w(e),d.address&&C(d.address)}}),[d]),x?(0,l.jsx)("div",{style:{color:"#ff4444",fontSize:13,padding:"8px 0"},children:g("Failed to load Google Maps","\u0641\u0634\u0644 \u062a\u062d\u0645\u064a\u0644 \u062e\u0631\u0627\u0626\u0637 Google")}):(0,l.jsxs)("div",{style:{width:"100%",display:"flex",flexDirection:"column",gap:12},children:[(0,l.jsxs)("div",{style:{display:"flex",gap:10},children:[(0,l.jsxs)("button",{type:"button",onClick:I,disabled:$||!f,style:{flex:1,padding:"12px 14px",borderRadius:10,fontSize:13,fontWeight:600,cursor:$?"not-allowed":"pointer",border:`2px solid ${D}`,background:D,color:"#ffffff",display:"flex",alignItems:"center",justifyContent:"center",gap:8,opacity:$?.6:1,transition:"all 0.2s ease"},children:[(0,l.jsx)(i.hO$,{}),$?g("Locating...","\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u062f\u064a\u062f..."):g("My Location","\u0645\u0648\u0642\u0639\u064a")]}),(0,l.jsxs)("button",{type:"button",onClick:R,disabled:!f,style:{flex:1,padding:"12px 14px",borderRadius:10,fontSize:13,fontWeight:600,cursor:"pointer",border:`2px solid ${(null===u||void 0===u?void 0:u.borderColor)||"rgba(0, 0, 0, 0.1)"}`,background:(null===u||void 0===u?void 0:u.categoryUnActive)||"#ffffff",color:(null===u||void 0===u?void 0:u.popupTextColor)||"#00112b",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"all 0.2s ease"},children:[(0,l.jsx)(i.vq8,{}),g("Pick on Map","\u0627\u062e\u062a\u0631 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629")]})]}),d&&!b&&f&&(0,l.jsxs)("div",{style:{borderRadius:12,overflow:"hidden",border:`2px solid ${(null===u||void 0===u?void 0:u.borderColor)||"rgba(0,0,0,0.1)"}`,position:"relative"},children:[(0,l.jsx)(n.u6,{mapContainerStyle:a,center:{lat:d.latitude,lng:d.longitude},zoom:15,options:{draggable:!1,zoomControl:!1,scrollwheel:!1,disableDoubleClickZoom:!0,streetViewControl:!1,mapTypeControl:!1,fullscreenControl:!1},children:(0,l.jsx)(n.pH,{position:{lat:d.latitude,lng:d.longitude}})}),(0,l.jsxs)("div",{style:{padding:"10px 14px",background:(null===u||void 0===u?void 0:u.categoryUnActive)||"#f8f9fa",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[(0,l.jsxs)("div",{style:{flex:1},children:[(0,l.jsx)("div",{style:{fontSize:12,fontWeight:600,color:(null===u||void 0===u?void 0:u.popupTextColor)||"#00112b",marginBottom:2},children:g("Delivery Location","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644")}),(0,l.jsx)("div",{style:{fontSize:11,color:(null===u||void 0===u?void 0:u.popupTextColor)||"#666",lineHeight:1.4},children:d.address||`${d.latitude}, ${d.longitude}`})]}),(0,l.jsxs)("button",{type:"button",onClick:R,style:{padding:"6px 12px",borderRadius:8,border:`1.5px solid ${D}`,background:"transparent",color:D,fontSize:11,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:4,transition:"all 0.2s"},children:[(0,l.jsx)(i.uO9,{size:10}),g("Change","\u062a\u063a\u064a\u064a\u0631")]})]})]}),b&&f&&(0,l.jsxs)("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,zIndex:99999,background:"#fff",display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,l.jsxs)("div",{style:{padding:"12px 16px",background:"#fff",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid #eee",flexShrink:0},children:[(0,l.jsx)("h3",{style:{margin:0,fontSize:16,fontWeight:600},children:g("Select your location","\u062d\u062f\u062f \u0645\u0648\u0642\u0639\u0643")}),(0,l.jsx)("button",{type:"button",onClick:N,style:{background:"none",border:"none",cursor:"pointer",fontSize:18,color:"#666",padding:4},children:(0,l.jsx)(i.QCr,{})})]}),(0,l.jsxs)("div",{style:{flex:1,position:"relative",minHeight:0},children:[(0,l.jsx)(n.u6,{mapContainerStyle:{width:"100%",height:"100%"},center:v,zoom:15,onClick:L,onLoad:F,options:{streetViewControl:!1,mapTypeControl:!1,fullscreenControl:!1,zoomControl:!0},children:m&&(0,l.jsx)(n.pH,{position:m,draggable:!0,onDragEnd:O})}),m&&(0,l.jsxs)("div",{style:{position:"absolute",bottom:80,left:"50%",transform:"translateX(-50%)",width:"90%",maxWidth:360,background:"#fff",borderRadius:14,boxShadow:"0 8px 32px rgba(0,0,0,0.2)",padding:14,display:"flex",flexDirection:"column",gap:10,zIndex:10},children:[k&&(0,l.jsxs)("div",{style:{fontSize:12,color:"#333",padding:"8px 10px",background:"#f5f5f5",borderRadius:8,display:"flex",alignItems:"flex-start",gap:8,lineHeight:1.4},children:[(0,l.jsx)(i.vq8,{style:{color:D,marginTop:2,flexShrink:0}}),(0,l.jsx)("span",{children:k})]}),(0,l.jsxs)("button",{type:"button",onClick:M,style:{width:"100%",padding:"14px",borderRadius:10,fontSize:15,fontWeight:700,cursor:"pointer",border:"none",background:D,color:"#ffffff",display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:`0 4px 16px ${D}50`},children:[(0,l.jsx)(i.CMH,{}),g("Confirm Location","\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639")]})]}),!m&&(0,l.jsx)("div",{style:{position:"absolute",bottom:30,left:"50%",transform:"translateX(-50%)",background:"#fff",borderRadius:10,boxShadow:"0 4px 16px rgba(0,0,0,0.15)",padding:"12px 20px",fontSize:13,color:"#666",whiteSpace:"nowrap"},children:g("Tap on the map to place a pin","\u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629 \u0644\u0648\u0636\u0639 \u062f\u0628\u0648\u0633")})]})]}),S&&(0,l.jsx)("div",{style:{color:"#ff4444",fontSize:13},children:S}),c&&!d&&(0,l.jsx)("div",{style:{color:"#ff4444",fontSize:13},children:g("Please select a location","\u064a\u0631\u062c\u0649 \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639")})]})}},56529:(e,o,t)=>{t.d(o,{A:()=>l});t(82483);var r=t(41190),n=t(24491),i=t(56723);function l(e){let{steps:o,current:t,onSelect:r,lang:l}=e;const a=(0,n.J)(l),s=Math.max(o.length-1,1);return(0,i.jsxs)(d,{"aria-label":a.progress,children:[(0,i.jsx)(c,{"aria-hidden":"true",$n:o.length,children:(0,i.jsx)(u,{style:{transform:`scaleX(${Math.min(t,s)/s})`}})}),o.map(((e,n)=>{const l=n<t?"done":n===t?"current":"next";return(0,i.jsx)(p,{children:(0,i.jsxs)(g,{type:"button",$state:l,"aria-current":"current"===l?"step":void 0,"aria-label":a.stepOf(n+1,o.length,e.label),onClick:()=>n!==t&&r(n),children:[(0,i.jsx)("span",{className:"circle","aria-hidden":"true",children:"done"===l?(0,i.jsx)("svg",{viewBox:"0 0 16 16",width:"13",height:"13",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:(0,i.jsx)("path",{d:"M3.5 8.5 6.5 11.5 12.5 5"})}):n+1}),(0,i.jsx)("span",{className:"label",children:e.label})]})},e.id)}))]})}const a=e=>e.theme.mainColor||e.theme.maincolor||"#007bff",s=e=>e.theme.popupTextColor||e.theme.textColor||"#1f2328",d=r.Ay.nav`
  position: relative;
  display: flex;
  width: 100%;
  max-width: 600px;
  margin: 0 auto 22px;
  padding: 0;
  direction: inherit;
`,c=r.Ay.div`
  position: absolute;
  top: ${20}px;
  inset-inline: calc(100% / ${e=>e.$n} / 2);
  height: 2px;
  border-radius: 2px;
  background: color-mix(in srgb, ${s} 12%, transparent);
  overflow: hidden;
  transform: translateY(-50%);
`,u=r.Ay.span`
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background: ${a};
  transform-origin: left center;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  [dir="rtl"] & { transform-origin: right center; }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`,p=r.Ay.div`
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  justify-content: center;
`,g=r.Ay.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 44px;
  max-width: 100%;
  margin: 0;
  padding: 6px 2px 2px;
  border: 0;
  border-radius: 12px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: ${e=>"current"===e.$state?"default":"pointer"};
  -webkit-tap-highlight-color: transparent;

  &:focus { outline: none; }
  &:focus-visible .circle { outline: 2px solid ${a}; outline-offset: 3px; }

  .circle {
    display: grid;
    place-items: center;
    width: ${28}px;
    height: ${28}px;
    border-radius: 50%;
    font-size: 12px;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    transition: background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
  }

  .label {
    max-width: 100%;
    font-size: 11px;
    line-height: 1.2;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.25s ease;
  }

  ${e=>"done"===e.$state&&r.AH`
      .circle { background: ${a(e)}; color: #fff; }
      .label { color: color-mix(in srgb, ${s(e)} 70%, transparent); font-weight: 500; }
      &:hover .circle { transform: scale(1.08); }
    `}

  ${e=>"current"===e.$state&&r.AH`
      .circle {
        background: ${a(e)};
        color: #fff;
        box-shadow: 0 0 0 4px color-mix(in srgb, ${a(e)} 18%, transparent);
      }
      .label { color: ${a(e)}; font-weight: 700; }
    `}

  ${e=>"next"===e.$state&&r.AH`
      .circle {
        background: ${e.theme.popupbackgroundColor||e.theme.backgroundColor||"#fff"};
        color: color-mix(in srgb, ${s(e)} 50%, transparent);
        box-shadow: inset 0 0 0 1.5px color-mix(in srgb, ${s(e)} 22%, transparent);
      }
      .label { color: color-mix(in srgb, ${s(e)} 50%, transparent); font-weight: 500; }
      &:hover .circle { box-shadow: inset 0 0 0 1.5px ${a(e)}; color: ${a(e)}; }
    `}

  @media (prefers-reduced-motion: reduce) {
    .circle, .label { transition: none; }
    &:hover .circle { transform: none; }
  }
`},24491:(e,o,t)=>{t.d(o,{J:()=>n,MQ:()=>l,bd:()=>i});const r={en:{steps:{cart:"Cart",orderType:"Order Type",details:"Details",payment:"Payment",review:"Review"},progress:"Checkout steps",stepOf:(e,o,t)=>`Step ${e} of ${o}: ${t}`,next:"Next",back:"Back",submit:"Submit Order",submitting:"Submitting...",close:"Close cart",orderTypes:{Delivery:"Delivery",TakeAway:"Take Away",DineIn:"Dine In"},errors:{deliveryType:"Order Type is required.",branch:"Branch is required.",region:"Region is required.",fullName:"Full Name is required.",phoneNumber:"Phone Number is required.",fullAddress:"Full Address is required for delivery.",tableNumber:"Table Number is required.",paymentMethod:"Please choose a payment method.",deliveryArea:"Please choose your delivery area."},review:{title:"Review Your Order",items:"Order Items",total:"Total:",subtotal:"Subtotal:",deliveryFee:"Delivery",free:"Free",details:"Order Details",orderType:"Order Type:",branch:"Branch:",region:"Region:",payment:"Payment:",contact:"Contact Information",name:"Name:",phone:"Phone:",address:"Address:",table:"Table Number:",notes:"Notes:"},location:{unsupported:"Geolocation is not supported by your browser",locating:"Getting Location...",useCurrent:"Use Current Location",view:"View on Map",select:"Select on Map",required:"Please select a location",failed:"Unable to retrieve your location. Please try again.",selected:"Selected Location:",openMaps:"Open in Google Maps"}},ar:{steps:{cart:"\u0627\u0644\u0633\u0644\u0629",orderType:"\u0646\u0648\u0639 \u0627\u0644\u0637\u0644\u0628",details:"\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644",payment:"\u0627\u0644\u062f\u0641\u0639",review:"\u0627\u0644\u0645\u0631\u0627\u062c\u0639\u0629"},progress:"\u062e\u0637\u0648\u0627\u062a \u0627\u0644\u0637\u0644\u0628",stepOf:(e,o,t)=>`\u0627\u0644\u062e\u0637\u0648\u0629 ${e} \u0645\u0646 ${o}: ${t}`,next:"\u0627\u0644\u062a\u0627\u0644\u064a",back:"\u0631\u062c\u0648\u0639",submit:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628",submitting:"\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644...",close:"\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0633\u0644\u0629",orderTypes:{Delivery:"\u062a\u0648\u0635\u064a\u0644",TakeAway:"\u0627\u0633\u062a\u0644\u0627\u0645",DineIn:"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645"},errors:{deliveryType:"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0646\u0648\u0639 \u0627\u0644\u0637\u0644\u0628.",branch:"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u0641\u0631\u0639.",region:"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u0645\u0646\u0637\u0642\u0629.",fullName:"\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644.",phoneNumber:"\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641.",fullAddress:"\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 \u0644\u0644\u062a\u0648\u0635\u064a\u0644.",tableNumber:"\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629.",paymentMethod:"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639.",deliveryArea:"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062a\u0648\u0635\u064a\u0644."},review:{title:"\u0631\u0627\u062c\u0639 \u0637\u0644\u0628\u0643",items:"\u0627\u0644\u0623\u0635\u0646\u0627\u0641",total:"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a:",subtotal:"\u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064a:",deliveryFee:"\u0627\u0644\u062a\u0648\u0635\u064a\u0644",free:"\u0645\u062c\u0627\u0646\u0627\u064b",details:"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0637\u0644\u0628",orderType:"\u0646\u0648\u0639 \u0627\u0644\u0637\u0644\u0628:",branch:"\u0627\u0644\u0641\u0631\u0639:",region:"\u0627\u0644\u0645\u0646\u0637\u0642\u0629:",payment:"\u0627\u0644\u062f\u0641\u0639:",contact:"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644",name:"\u0627\u0644\u0627\u0633\u0645:",phone:"\u0627\u0644\u0647\u0627\u062a\u0641:",address:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646:",table:"\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629:",notes:"\u0645\u0644\u0627\u062d\u0638\u0627\u062a:"},location:{unsupported:"\u0645\u062a\u0635\u0641\u062d\u0643 \u0644\u0627 \u064a\u062f\u0639\u0645 \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639",locating:"\u062c\u0627\u0631\u064d \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639...",useCurrent:"\u0627\u0633\u062a\u062e\u062f\u0645 \u0645\u0648\u0642\u0639\u064a \u0627\u0644\u062d\u0627\u0644\u064a",view:"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629",select:"\u0627\u062e\u062a\u0631 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629",required:"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u0645\u0648\u0642\u0639",failed:"\u062a\u0639\u0630\u0651\u0631 \u062a\u062d\u062f\u064a\u062f \u0645\u0648\u0642\u0639\u0643. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.",selected:"\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u062d\u062f\u062f:",openMaps:"\u0627\u0641\u062a\u062d \u0641\u064a \u062e\u0631\u0627\u0626\u0637 Google"}}};function n(e){return"ar"===e?r.ar:r.en}function i(e,o){const t=n(o);return e.map(((e,o)=>({id:e,label:t.steps[e]||e,number:o+1})))}function l(e){let o={};try{o="string"===typeof e?JSON.parse(e||"{}"):e||{}}catch{o={}}const t=[!0===o.delivery_order&&"Delivery",!0===o.takeaway_order&&"TakeAway",!0===o.dinein_order&&"DineIn"].filter(Boolean);return t.includes("Delivery")?"Delivery":1===t.length?t[0]:""}},2200:(e,o,t)=>{t.d(o,{Q:()=>n});const r={dollar:"$",lb:"L.L.",gram:"g",kilogram:"kg",killogram:"kg",IQD:"IQD",JOD:"JOD",SAR:"SAR",AED:"AED",QAR:"QAR",KWD:"KWD",EGP:"EGP"},n=e=>r[e]||e||""}}]);
//# sourceMappingURL=1959.da4de773.chunk.js.map
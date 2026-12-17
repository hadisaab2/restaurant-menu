"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[8608],{8608:(e,o,r)=>{r.d(o,{A:()=>vo});var t=r(82483),n=r(41190),i=r(10448),a=r(1901);const l=n.Ay.div`
position: fixed;
bottom: var(--browser-bottom, 0px);
left: 0;
right: 0;
min-height: calc(var(--app-vh, 1vh) * 45);
max-height: calc(var(--app-vh, 1vh) * 95);
overflow-y: auto;
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transform: translateY(${e=>"cart"==e.showPopup?"0%":"100%"});
/* hidden once slid away, so its shadow doesn't show as a band along the bottom of the screen */
visibility: ${e=>"cart"===e.showPopup?"visible":"hidden"};
transition: transform 0.8s ease-in-out, visibility 0s linear ${e=>"cart"===e.showPopup?"0s":"0.8s"};
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 1500;
padding-bottom: ${e=>e.$compact?"env(safe-area-inset-bottom, 0px)":"20px"};
${e=>e.$compact?"min-height: 0;":""}
`,d=n.Ay.div`
position: fixed;
top: 0; right: 0; bottom: 0; left: 0;
z-index: 1499;
background: rgba(0, 0, 0, 0.35);
opacity: ${e=>e.$open?1:0};
pointer-events: ${e=>e.$open?"auto":"none"};
transition: opacity 0.4s ease;
`,s=((0,n.Ay)(i.WQq)`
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

`,n.Ay.div`
width: 90%;
display: flex;
flex-direction: column;
`,n.Ay.div`
font-size: 25px;
font-weight:600;
margin-top:40px;
color: ${e=>e.theme.popupTextColor};

`,n.Ay.div`
height: 0.25px;
width: 100%;
background-color: ${e=>e.theme.popupTextColor};
opacity: 0.1;
margin-top:10px;

`,n.Ay.div`
max-height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
overflow: scroll;
margin-top: 20px;

`,n.Ay.div`
height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
display: flex;
justify-content: center;
align-items: center;
color:${e=>e.theme.popupTextColor};
font-size: 18px;
`);n.Ay.div`
width: 100%;
display: flex;
flex-direction: row;
height: calc(var(--app-vh, 1vh) * 11);
margin-top: calc(var(--app-vh, 1vh) * 1);
position: relative;

`,n.Ay.div`
flex: 1;
display: flex;
justify-content: center;
`,n.Ay.img`
width: 70%;
height: 100%;
object-fit: cover;
border-radius: 3px;
`,n.Ay.div`
flex: 1;
display: flex;
flex-direction: column;
gap:2px;
`,n.Ay.div`
flex: 1;
display: flex;
align-items: flex-end;
justify-content: flex-end;


`,n.Ay.div`
width: 50%;
display: flex;
flex-direction: row;
height: 20px;
background-color:${e=>e.theme.mainColor};
color:${e=>e.theme.popupbackgroundColor};
border-radius: 20px;
margin-right: 20px;
margin-bottom: 10px;

`,n.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,n.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,n.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,n.Ay.span`
font-size: 13px;
font-weight: 500;
color:${e=>e.theme.popupTextColor};

`,n.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;


`,n.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;
margin-top: 30px;


`,n.Ay.button`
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

`,(0,n.Ay)(a.pS_)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`;var p=r(91965),c=r(93376),h=r(11222),u=r(86001),x=r(29334),m=r(81132),f=r(70268),g=r(67059),b=r(81926),y=r(3454),v=r(7966),w=r(58821),j=r(18907);const $=n.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,C=n.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,A=n.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 380px;
  overflow-y: auto;
  padding-bottom: 12px;
  flex: 1;
  min-height: 0;
  padding-inline-end: 4px;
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
`,k=n.Ay.div`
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
  animation: ${$} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,T=n.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,z=n.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,_=n.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,S=n.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,N=n.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,L=n.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,E=n.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,D=n.Ay.button`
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
`,M=n.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,B=n.Ay.button`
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
`,I=n.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,U="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",q=n.Ay.span`
  ${U}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,R=n.Ay.span`
  ${U}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,P=n.Ay.span`
  ${U}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,F=n.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=n.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,Y=n.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,H=n.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,V=n.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,W=n.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,J=n.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var Q=r(71481),K=r(50074),X=r(2200),Z=r(83279),G=r(56723);const ee=["Size:","\u0627\u0644\u062d\u062c\u0645:"],oe=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],re=["Remove:","\u0628\u062f\u0648\u0646:"];function te(e){let{restaurant:o,activeLanguage:r}=e;const t=(0,p.wA)(),{restaurantName:n}=(0,c.g)(),i=window.location.hostname.split(".")[0],a="menugic"!==i&&"localhost"!==i&&"www"!==i&&"api"!==i&&"staging-api"!==i?i:n,l=(0,p.d4)((e=>e.cart[a]||[])),d=l.reduce(((e,o)=>e+o.price*o.quantity),0),s="ar"===r?"ar":"en",h=e=>{const o=(0,K.qh)(e,s);if(!o.length)return null;const{sizeLabel:r,addonLabels:t,removalLabels:n,legacyLines:i}=function(e){const o={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let r=null;for(const t of e)"heading"===t.type?r=ee.includes(t.text)?"size":oe.includes(t.text)?"addons":re.includes(t.text)?"removals":"legacy":"size"===r?o.sizeLabel=t.text:"addons"===r?o.addonLabels.push(t.text):"removals"===r?o.removalLabels.push(t.text):o.legacyLines.push(t.text);return o}(o),a=Boolean(r||t.length||n.length);return(0,G.jsxs)(G.Fragment,{children:[a&&(0,G.jsxs)(I,{children:[r&&(0,G.jsx)(q,{children:"ar"===s?`\u0627\u0644\u062d\u062c\u0645: ${r}`:`Size: ${r}`}),t.map((e=>(0,G.jsxs)(R,{children:["+ ",e]},e))),n.map((e=>(0,G.jsx)(P,{children:e},e)))]}),i.map(((e,o)=>(0,G.jsx)(O,{children:e},o)))]})},x=(0,X.Q)(null===o||void 0===o?void 0:o.currency);if(0===l.length)return(0,G.jsx)(C,{children:(0,G.jsx)(J,{children:"ar"===s?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const m=e=>{var o;const r=null===(o=e.images)||void 0===o?void 0:o[0];return r&&r.url?(0,w.V)(r.url):""};return(0,G.jsx)(C,{children:(0,G.jsxs)(A,{children:[l.map((e=>{const o="ar"===s?e.ar_name:e.en_name,r=(0,j.T)(e.price*e.quantity,x);return(0,G.jsx)(k,{children:(0,G.jsxs)(T,{children:[(0,G.jsx)(z,{src:m(e),alt:o}),(0,G.jsxs)(_,{children:[(0,G.jsx)(S,{title:o,children:o}),h(e),e.instruction&&(0,G.jsxs)(F,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,G.jsxs)(N,{children:[(0,G.jsx)(L,{children:r}),(0,G.jsxs)(E,{children:[(0,G.jsx)(D,{onClick:()=>{return o=e.uniqueId,void((r=e.quantity)>1&&t((0,u.v)(a,o,r-1)));var o,r},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,G.jsx)(M,{children:e.quantity}),(0,G.jsx)(D,{onClick:()=>{return o=e.uniqueId,r=e.quantity,t((0,u.v)(a,o,r+1));var o,r},"aria-label":"increase quantity",children:"+"})]}),(0,G.jsx)(B,{onClick:()=>{return o=e.uniqueId,t((0,u.dt)(a,o));var o},"aria-label":"remove item",children:(0,G.jsx)(Q.qbC,{})})]})]})},e.uniqueId)})),(0,G.jsx)(Z.o,{restaurant:o,activeLanguage:r}),(0,G.jsx)(Y,{children:(0,G.jsxs)(H,{children:[(0,G.jsx)(V,{children:"ar"===s?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,G.jsx)(W,{children:(0,j.T)(d,x)})]})})]})})}var ne=r(13491);r(34304);const ie=n.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`;n.Ay.div`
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

`,n.Ay.ul`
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

`,n.Ay.li`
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

`,n.Ay.span`

`,n.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`;function ae(e){let{deliveryType:o,branches:r,selectedBranch:t,setSelectedBranch:i,setErrors:a,errors:l}=e;const d=(0,n.DP)(),s=(r||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===o}))),p={control:(e,o)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":d.mainColor||d.maincolor||"#007bff",boxShadow:o.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,o)=>({...e,color:o.isDisabled?"#999":d.popupTextColor||"#00112b",fontSize:14,backgroundColor:o.isSelected?d.categoryUnActive||"#ffffff":o.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent",cursor:o.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,G.jsx)(ie,{children:(0,G.jsx)(ne.Ay,{value:s.find((e=>{var o;return(null===(o=e.branch)||void 0===o?void 0:o.id)===(null===t||void 0===t?void 0:t.id)})),onChange:e=>{e&&!e.isDisabled&&(i(e.branch),a({...l,branch:""}))},options:s,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:p,formatOptionLabel:e=>(0,G.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,G.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===o&&(0,G.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}var le=r(27320);const de=n.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,se=(n.Ay.div`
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

`,n.Ay.ul`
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

`,n.Ay.li`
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
`,n.Ay.span`
width: 90%;
`,n.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`,n.Ay.div`
height: 70px;
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgb(0,0,0,0.2);
`),pe=n.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,ce=n.Ay.input`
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
`,he=(0,n.Ay)(le.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,ue=n.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;n.Ay.div`
height: 100px;
display: flex;
align-items: center;
justify-content: center;
`,n.Ay.div`
  border: 3px solid ${e=>e.theme.popupbackgroundColor};
  border-left-color:${e=>e.theme.popupTextColor};; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${ue} 1s linear infinite; /* Apply animation */
`;var xe=r(89993);function me(e){var o;let{selectedBranch:r,selectedRegion:i,onRegionChange:a,setErrors:l,errors:d,onRegionsChange:s}=e;const p=(0,n.DP)(),[c,h]=(0,t.useState)(!1),[u,x]=(0,t.useState)(""),{response:m,isLoading:f}=(0,xe.w)({branch_id:r.id,onSuccess:()=>{}});(0,t.useEffect)((()=>{var e;f||s((null===m||void 0===m||null===(e=m.data)||void 0===e?void 0:e.regions)||[])}),[f,m,s]),(0,t.useEffect)((()=>{a("")}),[r,a]);const g=((null===m||void 0===m||null===(o=m.data)||void 0===o?void 0:o.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),b=g.filter((e=>e.label.toLowerCase().includes(u.toLowerCase()))),y={control:(e,o)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==d&&void 0!==d&&d.region?"#ff4444":p.mainColor||p.maincolor||"#007bff",boxShadow:o.isFocused?"0 0 0 3px "+(null!==d&&void 0!==d&&d.region?"rgba(255, 68, 68, 0.1)":p.mainColor?`${p.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:p.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==d&&void 0!==d&&d.region?"#ff4444":p.mainColor||p.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:p.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:p.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:p.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:p.categoryUnActive||"#ffffff",border:`1px solid ${p.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,o)=>({...e,color:p.popupTextColor||"#00112b",fontSize:14,backgroundColor:o.isSelected?p.categoryUnActive||"#ffffff":o.isFocused?p.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!f&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(de,{children:(0,G.jsx)(ne.Ay,{value:g.find((e=>e.value===i)),onMenuOpen:()=>h(!0),onMenuClose:()=>h(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),x(""),l({...d,region:""})},options:b,placeholder:"Select Region",styles:y,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),c&&(0,G.jsx)(se,{children:(0,G.jsxs)(pe,{children:[(0,G.jsx)(ce,{placeholder:"Search",value:u,onChange:e=>{x(e.target.value)}}),(0,G.jsx)(he,{})]})})]})}const fe=n.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ge=n.Ay.div`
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
`,be=n.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,ye=n.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,ve=(n.Ay.select`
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

  [dir="rtl"] & {
    background-position: left 16px center;
    padding-right: 14px;
    padding-left: 36px;
  }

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
`,n.Ay.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`),we=e=>e.theme.mainColor||e.theme.maincolor||"#007bff",je=e=>e.theme.popupTextColor||"#00112b",$e=n.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$n||1}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${je} 5%, transparent);
  border: 1px solid ${e=>e.$error?"#ff4444":`color-mix(in srgb, ${je(e)} 8%, transparent)`};
`,Ce=n.Ay.button`
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 9px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${je} 72%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  svg { transition: color 0.2s; }

  &:hover { color: ${je}; }

  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${e=>e.theme.categoryUnActive||"#ffffff"});
    color: ${je};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1.5px ${we};
  }
  &[aria-checked="true"] svg { color: ${we}; }

  /* Bootstrap gives every focused button a ring, even after a tap; show it for keyboards only. */
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${we}; outline-offset: 2px; }
`,Ae=e=>(0,G.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),ke={Delivery:Ae((0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("circle",{cx:"6",cy:"16.5",r:"3"}),(0,G.jsx)("circle",{cx:"18",cy:"16.5",r:"3"}),(0,G.jsx)("path",{d:"M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5"})]})),TakeAway:Ae((0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("path",{d:"M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"}),(0,G.jsx)("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]})),DineIn:Ae((0,G.jsx)("path",{d:"M7 4v8h10M7 12v8M17 12v8M5 12h14"}))};function Te(e){var o,r;let{formData:t,updateFormData:n,restaurant:i,errors:a,setErrors:l,activeLanguage:d="en"}=e;const s="ar"===d;let p={};try{p=JSON.parse((null===i||void 0===i?void 0:i.features)||"{}")}catch(h){p={}}const c=[p.delivery_order&&{value:"Delivery",label:s?"\u062a\u0648\u0635\u064a\u0644":"Delivery"},p.takeaway_order&&{value:"TakeAway",label:s?"\u0627\u0633\u062a\u0644\u0627\u0645":"Take Away"},p.dinein_order&&{value:"DineIn",label:s?"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645":"Dine In"}].filter(Boolean);return(0,G.jsxs)(fe,{children:[(0,G.jsx)(be,{children:s?"\u0643\u064a\u0641 \u062a\u0631\u064a\u062f \u0637\u0644\u0628\u0643\u061f":"How do you want it?"}),(0,G.jsx)(ye,{children:s?"\u0627\u062e\u062a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643":"Choose how you would like to receive your order"}),(0,G.jsxs)(ge,{children:[(0,G.jsx)($e,{role:"radiogroup","aria-label":s?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0637\u0644\u0628":"Order type",$n:c.length,$error:!!a.deliveryType,children:c.map((e=>(0,G.jsxs)(Ce,{type:"button",role:"radio","aria-checked":t.deliveryType===e.value,onClick:()=>(e=>{var o;e!==t.deliveryType&&(n({deliveryType:e||"",selectedBranch:(null===i||void 0===i||null===(o=i.branches)||void 0===o?void 0:o[0])||null,selectedRegion:""}),l({}))})(e.value),children:[ke[e.value],(0,G.jsx)("span",{children:e.label})]},e.value)))}),a.deliveryType&&(0,G.jsx)(ve,{children:a.deliveryType})]}),(null===i||void 0===i||null===(o=i.branches)||void 0===o?void 0:o.length)>1&&!(()=>{var e;return null===i||void 0===i||null===(e=i.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,G.jsxs)(ge,{children:[(0,G.jsx)(ae,{deliveryType:t.deliveryType,branches:null===i||void 0===i?void 0:i.branches,selectedBranch:t.selectedBranch,setSelectedBranch:e=>n({selectedBranch:e,selectedRegion:""}),setErrors:l,errors:a}),a.branch&&(0,G.jsx)(ve,{children:a.branch})]}),t.selectedBranch&&"Delivery"===t.deliveryType&&Array.isArray(t.regions)&&t.regions.length>0&&(0,G.jsxs)(ge,{children:[(0,G.jsx)(me,{selectedRegion:t.selectedRegion,onRegionChange:e=>n({selectedRegion:e}),selectedBranch:1===(null===i||void 0===i||null===(r=i.branches)||void 0===r?void 0:r.length)?null===i||void 0===i?void 0:i.branches[0]:t.selectedBranch,setErrors:l,errors:a,onRegionsChange:e=>n({regions:e})}),a.region&&(0,G.jsx)(ve,{children:a.region})]})]})}var ze=r(16106),_e=r(24491);const Se=n.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Ne=n.Ay.button`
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
`,Le=n.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ee=n.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,De=n.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,Me=n.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,Be=n.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function Ie(e){let{onLocationSelect:o,selectedLocation:r,hasError:t,googleMapsApiKey:i,activeLanguage:a="en"}=e;const l=(0,n.DP)();return i?(0,G.jsx)(ze.A,{apiKey:i,onLocationConfirm:o,selectedLocation:r,hasError:t,theme:l,activeLanguage:a}):(0,G.jsx)(Ue,{onLocationSelect:o,selectedLocation:r,hasError:t,activeLanguage:a})}function Ue(e){let{onLocationSelect:o,selectedLocation:r,hasError:n,activeLanguage:i}=e;const a=(0,_e.J)(i).location,[l,d]=(0,t.useState)(!1),[s,p]=(0,t.useState)("");return(0,G.jsxs)(Se,{children:[(0,G.jsxs)(Ne,{type:"button",onClick:()=>{navigator.geolocation?(d(!0),p(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:r,longitude:t}=e.coords,n={latitude:r,longitude:t,address:`${r.toFixed(6)}, ${t.toFixed(6)}`};o(n),d(!1)}),(()=>{p(a.failed),d(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):p(a.unsupported)},disabled:l,variant:"current",children:[(0,G.jsx)(Q.hO$,{}),l?a.locating:a.useCurrent]}),(0,G.jsxs)(Ne,{type:"button",onClick:()=>{if(r){const e=`https://www.google.com/maps?q=${r.latitude},${r.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,G.jsx)(Q.vq8,{}),r?a.view:a.select]}),r&&(0,G.jsxs)(Le,{children:[(0,G.jsx)(Ee,{children:a.selected}),(0,G.jsx)(De,{children:r.address||`${r.latitude}, ${r.longitude}`}),r.latitude&&r.longitude&&(0,G.jsx)(Me,{href:`https://www.google.com/maps?q=${r.latitude},${r.longitude}`,target:"_blank",rel:"noopener noreferrer",children:a.openMaps})]}),s&&(0,G.jsx)(Be,{children:s}),n&&!r&&(0,G.jsx)(Be,{children:a.required})]})}var qe=r(58661);const Re=n.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,Pe=n.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,Fe=n.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,Oe=n.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,Ye=n.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,He=n.Ay.input`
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
`,Ve=n.Ay.textarea`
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
`,We=n.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,Je=n.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function Qe(e){let{formData:o,updateFormData:r,errors:i,restaurantName:a,restaurant:l,activeLanguage:d="en"}=e;const s=(0,n.DP)(),[p,c]=(0,t.useState)([]),[u,x]=(0,t.useState)(!1),g=(0,t.useRef)(!1),b=(e,o)=>"ar"===d?o:e,y=(0,t.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,w=(0,t.useMemo)((()=>(0,v.u0)(l)),[l]),j=(0,t.useMemo)((()=>({control:(e,o)=>({...e,minHeight:44,borderRadius:10,borderColor:s.mainColor||s.maincolor||"#007bff",boxShadow:o.isFocused?"0 0 0 3px "+(s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,o)=>({...e,color:s.popupTextColor||"#00112b",fontSize:14,backgroundColor:o.isSelected?s.categoryUnActive||"#ffffff":o.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[s]),$=(0,t.useMemo)((()=>[{value:"__manual__",label:0===p.length?b("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):b("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...p.map((e=>({value:String(e.id),label:`${e.label||b("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${b("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[p,d]),C=(0,t.useMemo)((()=>{if(null==o.selectedAddressId)return $[0]||null;const e=String(o.selectedAddressId);return $.find((o=>o.value===e))||$[0]||null}),[$,o.selectedAddressId]);(0,t.useEffect)((()=>{if("Delivery"!==o.deliveryType||!a)return void c([]);const e=(0,f.wU)(a);if(!e)return void c([]);let r=!1;return x(!0),h.A.get(m.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:o}=e;r||c(o.addresses||[])})).catch((()=>{r||c([])})).finally((()=>{r||x(!1)})),()=>{r=!0}}),[o.deliveryType,a]),(0,t.useEffect)((()=>{"Delivery"!==o.deliveryType&&(g.current=!1)}),[o.deliveryType]),(0,t.useEffect)((()=>{if("Delivery"!==o.deliveryType)return;if(!p.length||g.current)return;const e=p.find((e=>e.is_default));e&&!String(o.fullAddress||"").trim()&&(g.current=!0,r({selectedAddressId:e.id,fullAddress:e.full_address}))}),[p,o.deliveryType,o.fullAddress,r]);const A=e=>{const{name:o,value:t}=e.target;r("fullAddress"!==o?{[o]:t}:{[o]:t,selectedAddressId:null})};return(0,G.jsxs)(Re,{children:[(0,G.jsx)(Pe,{children:b("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,G.jsx)(Fe,{children:b("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{children:b("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,G.jsx)(He,{type:"text",name:"fullName",value:o.fullName,onChange:A,placeholder:b("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!i.fullName}),i.fullName&&(0,G.jsx)(We,{children:i.fullName})]}),(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{children:b("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,G.jsx)(He,{type:"tel",name:"phoneNumber",value:o.phoneNumber,onChange:A,placeholder:b("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!i.phoneNumber}),i.phoneNumber&&(0,G.jsx)(We,{children:i.phoneNumber})]}),"Delivery"===o.deliveryType&&(0,G.jsxs)(G.Fragment,{children:[(0,f.wU)(a)&&(0,G.jsxs)(Oe,{children:[(0,G.jsxs)(Ye,{children:[b("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),u?` (${b("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,G.jsx)(ge,{children:(0,G.jsx)(ne.Ay,{value:C,onChange:e=>{if(!e||"__manual__"===e.value)return void r({selectedAddressId:null});const o=parseInt(e.value,10),t=p.find((e=>e.id===o));t&&r({selectedAddressId:o,fullAddress:t.full_address})},options:$,isSearchable:!1,isDisabled:u,styles:j,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===d})}),(0,G.jsx)(Je,{children:b("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),y&&(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{children:b("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,G.jsx)(Ie,{onLocationSelect:e=>{r({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:o.selectedLocation,hasError:!!i.fullAddress&&!o.selectedLocation,googleMapsApiKey:y,activeLanguage:d})]}),(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{children:b("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,G.jsx)(Ve,{name:"fullAddress",value:o.fullAddress,onChange:A,placeholder:b("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!i.fullAddress,rows:"3"}),i.fullAddress&&(0,G.jsx)(We,{children:i.fullAddress})]})]}),"DineIn"===o.deliveryType&&(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{children:b("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,G.jsx)(He,{type:"number",name:"tableNumber",value:o.tableNumber,onChange:A,placeholder:b("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!i.tableNumber}),i.tableNumber&&(0,G.jsx)(We,{children:i.tableNumber})]}),w.length>0&&(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{as:"span",id:"checkout-payment-label",children:b("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,G.jsx)(qe.A,{methods:w,value:o.paymentMethod,onChange:e=>r({paymentMethod:e}),activeLanguage:d,deliveryType:o.deliveryType,hasError:!!i.paymentMethod,ariaLabel:b("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),i.paymentMethod&&(0,G.jsx)(We,{children:i.paymentMethod})]}),(0,G.jsxs)(Oe,{children:[(0,G.jsx)(Ye,{children:b("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,G.jsx)(Ve,{name:"note",value:o.note,onChange:A,placeholder:b("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const Ke=n.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: 440px;
  overflow-y: auto;
  padding-inline-end: 5px;
  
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
`,Xe=n.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,Ze=n.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,Ge=n.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,eo=n.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,oo=n.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: end;
  flex: 1;
  word-break: break-word;
`,ro=n.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,to=n.Ay.div`
  padding: 8px 0;
`,no=n.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,io=n.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,ao=n.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,lo=n.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: end;
`;function so(e){let{formData:o,restaurant:r,activeLanguage:t}=e;const{restaurantName:n}=(0,c.g)(),i=window.location.hostname.split(".")[0],a="menugic"!==i&&"localhost"!==i&&"www"!==i&&"api"!==i&&"staging-api"!==i?i:n,l=(0,p.d4)((e=>e.cart[a]||[])),d=l.reduce(((e,o)=>e+o.price*o.quantity),0),s=(0,X.Q)(null===r||void 0===r?void 0:r.currency),h=(0,_e.J)(t),u=h.review;return(0,G.jsxs)(Ke,{children:[(0,G.jsx)(Ze,{children:u.title}),(0,G.jsxs)(Xe,{children:[(0,G.jsx)(Ze,{style:{fontSize:"18px",marginBottom:"15px"},children:u.items}),(0,G.jsx)(ro,{children:l.map((e=>{var o,r;return(0,G.jsx)(to,{children:(0,G.jsxs)(no,{children:[(0,G.jsx)(io,{src:(0,w.V)(null===(o=e.images)||void 0===o||null===(r=o[0])||void 0===r?void 0:r.url),alt:"en"===t?e.en_name:e.ar_name}),(0,G.jsxs)(oo,{style:{flex:2},children:[e.quantity,"x"," ",(0,G.jsx)("strong",{children:"en"===t?e.en_name:e.ar_name})]}),(0,G.jsx)(oo,{children:(0,j.T)(e.price*e.quantity,s)})]})},e.uniqueId)}))}),(0,G.jsx)(ao,{}),(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.total}),(0,G.jsx)(lo,{children:(0,j.T)(d,s)})]})]}),(0,G.jsxs)(Xe,{children:[(0,G.jsx)(Ze,{style:{fontSize:"18px",marginBottom:"15px"},children:u.details}),(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.orderType}),(0,G.jsx)(oo,{children:h.orderTypes[o.deliveryType]||o.deliveryType})]}),o.selectedBranch&&(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.branch}),(0,G.jsx)(oo,{children:o.selectedBranch.name})]}),o.selectedRegion&&(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.region}),(0,G.jsx)(oo,{children:o.selectedRegion})]}),o.paymentMethod&&(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.payment}),(0,G.jsx)(oo,{children:(0,v._M)(o.paymentMethod,t,o.deliveryType)})]})]}),(0,G.jsxs)(Xe,{children:[(0,G.jsx)(Ze,{style:{fontSize:"18px",marginBottom:"15px"},children:u.contact}),(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.name}),(0,G.jsx)(oo,{children:o.fullName})]}),(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.phone}),(0,G.jsx)(oo,{children:o.phoneNumber})]}),"Delivery"===o.deliveryType&&o.fullAddress&&(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.address}),(0,G.jsx)(oo,{children:o.fullAddress})]}),"DineIn"===o.deliveryType&&o.tableNumber&&(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.table}),(0,G.jsx)(oo,{children:o.tableNumber})]}),o.note&&(0,G.jsxs)(Ge,{children:[(0,G.jsx)(eo,{children:u.notes}),(0,G.jsx)(oo,{children:o.note})]})]})]})}var po=r(56529);const co=n.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  min-height: calc(var(--app-vh, 1vh) * 60);
  max-height: calc(var(--app-vh, 1vh) * 85);
  overflow-y: auto;
  position: relative;
      margin-bottom: 50px;
  ${e=>e.$compact&&"\n    min-height: 0;\n    margin-bottom: 0;\n    padding-bottom: 12px;\n  "}
`,ho=n.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,uo=n.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,xo=(0,n.Ay)(ho)`
  margin-bottom: 0;
  flex: 1;
`,mo=n.Ay.button`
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
`,fo=(n.Ay.div`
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
`,n.Ay.div`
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
`,n.Ay.div`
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
`,n.Ay.div`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  min-height: 260px;
  overflow-y: auto;
  max-height: calc(calc(var(--app-vh, 1vh) * 85) - 230px);
  
  @media (max-width: 768px) {
    padding: 12px 0;
    min-height: 220px;
    max-height: calc(calc(var(--app-vh, 1vh) * 85) - 200px);
  }
`),go=n.Ay.div`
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
`,bo=n.Ay.button`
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
`;function yo(e){var o;let{popupHandler:r,restaurant:n,compact:i=!1,orderTitle:a,brandName:l}=e;const{restaurantName:d}=(0,c.g)(),s=window.location.hostname.split(".")[0],w="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:d,j=(0,p.d4)((e=>e.cart[w]||[])),$=(0,p.d4)((e=>{var o,r;return(null===(o=e.restaurant)||void 0===o||null===(r=o[w])||void 0===r?void 0:r.activeLanguage)||"en"})),C=(0,p.wA)(),A=(0,_e.J)($),k=(0,_e.bd)(["cart","orderType","details","review"],$),[T,z]=(0,t.useState)(0),[_,S]=(0,t.useState)(0);(0,t.useEffect)((()=>S((e=>Math.max(e,T)))),[T]);const[N,L]=(0,t.useState)({deliveryType:"",selectedBranch:(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[E,D]=(0,t.useState)({}),M=(0,t.useMemo)((()=>(0,v.u0)(n)),[n]);(0,t.useEffect)((()=>{1===M.length&&L((e=>e.paymentMethod?e:{...e,paymentMethod:M[0].id}))}),[M]);const{handleApiCallAsync:B,isPending:I}=(0,x.h)({onSuccess:()=>{}});(0,t.useEffect)((()=>{(async()=>{const e=(0,f.wU)(w);if(e)try{const{data:o}=await h.A.get(m.EY,{headers:{Authorization:`Bearer ${e}`}});L((e=>({...e,fullName:o.full_name||e.fullName,phoneNumber:o.phone_number||e.phoneNumber})))}catch{}})()}),[w]),(0,t.useEffect)((()=>{const e=(0,_e.MQ)(null===n||void 0===n?void 0:n.features);e&&L((o=>o.deliveryType?o:{...o,deliveryType:e}))}),[n]);const U=e=>{L((o=>({...o,...e})));const o=Object.keys(e);D((e=>{const r={...e};return o.forEach((e=>{r[e]&&delete r[e]})),r}))},q=e=>{const o={};if(1===e){var r;if(N.deliveryType||(o.deliveryType=A.errors.deliveryType),!N.selectedBranch&&(null===n||void 0===n||null===(r=n.branches)||void 0===r?void 0:r.length)>1){var t;(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t.some((e=>e.is_online)))||(o.branch=A.errors.branch)}"Delivery"===N.deliveryType&&N.selectedBranch&&Array.isArray(N.regions)&&N.regions.length>0&&!N.selectedRegion&&(o.region=A.errors.region)}else 2===e&&(N.fullName||(o.fullName=A.errors.fullName),N.phoneNumber||(o.phoneNumber=A.errors.phoneNumber),"Delivery"!==N.deliveryType||N.fullAddress||(o.fullAddress=A.errors.fullAddress),"DineIn"!==N.deliveryType||N.tableNumber||(o.tableNumber=A.errors.tableNumber),M.length>0&&!N.paymentMethod&&(o.paymentMethod=A.errors.paymentMethod));return D(o),0===Object.keys(o).length};return(0,G.jsxs)(co,{$compact:i,children:[(0,G.jsxs)(uo,{children:[(0,G.jsx)(xo,{children:k[T].label}),(0,G.jsx)(mo,{onClick:()=>r(null),"aria-label":A.close,children:"\u2715"})]}),(0,G.jsx)(po.A,{steps:k,current:T,onSelect:e=>{const o=Math.min(e,_+1,k.length-1);if(o!==T){if(o<T)return D({}),void z(o);for(let e=T;e<o;e++)if(!q(e))return void z(e);var r;if(0===T&&null!==n&&void 0!==n&&n.id)(0,b.trackCheckoutStart)(n.id,(null===(r=N.selectedBranch)||void 0===r?void 0:r.id)||null,N.deliveryType||null);z(o)}},lang:$}),(0,G.jsx)(fo,{children:(()=>{switch(T){case 0:return(0,G.jsx)(te,{formData:N,updateFormData:U,restaurant:n,activeLanguage:$});case 1:return(0,G.jsx)(Te,{formData:N,updateFormData:U,restaurant:n,errors:E,setErrors:D,activeLanguage:$});case 2:return(0,G.jsx)(Qe,{formData:N,updateFormData:U,restaurant:n,errors:E,restaurantName:w,activeLanguage:$});case 3:return(0,G.jsx)(so,{formData:N,restaurant:n,activeLanguage:$});default:return null}})()}),(0,G.jsxs)(go,{children:[T>0&&(0,G.jsx)(bo,{onClick:()=>{T>0&&z(T-1)},variant:"secondary",children:A.back}),T<k.length-1?(0,G.jsx)(bo,{onClick:()=>{if(q(T)){if(0===T&&null!==n&&void 0!==n&&n.id){var e;const o=(null===(e=N.selectedBranch)||void 0===e?void 0:e.id)||null;(0,b.trackCheckoutStart)(n.id,o,N.deliveryType||null)}T<k.length-1&&z(T+1)}},variant:"primary",children:A.next}):(0,G.jsx)(bo,{onClick:async()=>{var e,o,t,i;if(!q(2))return;const d=(0,X.Q)(null===n||void 0===n?void 0:n.currency),s=(()=>{try{return JSON.parse(n.features||"{}")}catch{return{}}})(),p=(0,y.fy)(null===n||void 0===n?void 0:n.whatsapp_template_id,{restaurantName:l||(null===n||void 0===n?void 0:n.en_slogan)||w,orderTitle:a,orderType:N.deliveryType,cart:j,currencySymbol:d,activeLanguage:$,customerName:N.fullName,customerPhone:N.phoneNumber,fullAddress:"Delivery"===N.deliveryType?N.fullAddress:null,selectedLocation:N.selectedLocation,tableNumber:"DineIn"===N.deliveryType?N.tableNumber:null,note:N.note,selectedRegion:N.selectedRegion,customWhatsappTemplate:s.custom_whatsapp_template||"",itemFormat:s.whatsapp_item_format||"default",...(0,v.QT)(N.paymentMethod,N.deliveryType)});let c=0;j.forEach((e=>{c+=e.price*e.quantity}));const h=null!==(e=N.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,g.JW)(N.selectedBranch.whatsapp_number,null===n||void 0===n?void 0:n.country_code):n.phone_number,x=[...j.map((e=>{var o;return{id:e.id,quantity:e.quantity,branch_id:null===(o=N.selectedBranch)||void 0===o?void 0:o.id,restaurant_id:n.id}}))],m=[...j.map((e=>({product_id:e.id,product_name:"en"===$?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];B({products:x,restaurant_id:n.id,branch_id:null===(o=N.selectedBranch)||void 0===o?void 0:o.id,delivery_type:N.deliveryType,customer_name:N.fullName,customer_phone:N.phoneNumber,customer_address:"Delivery"===N.deliveryType?N.fullAddress:null,customer_latitude:(null===(t=N.selectedLocation)||void 0===t?void 0:t.latitude)||null,customer_longitude:(null===(i=N.selectedLocation)||void 0===i?void 0:i.longitude)||null,table_number:"DineIn"===N.deliveryType?N.tableNumber:null,note:N.note,items:m,subtotal:c,total:c,currency:n.currency,...N.paymentMethod?{payment_method:N.paymentMethod}:{}},w).then((e=>{if(null!==n&&void 0!==n&&n.id){var o,r,t;const i=(null===(o=N.selectedBranch)||void 0===o?void 0:o.id)||null;(0,b.trackOrderPlaced)(n.id,(null===e||void 0===e||null===(r=e.data)||void 0===r||null===(t=r.order)||void 0===t?void 0:t.id)||null,N.deliveryType,c,i,{items:m,customerName:N.fullName})}})).catch((e=>console.error("Order creation failed:",e))),(0,g.JT)(h,p),C((0,u.sX)(w)),r(null)},variant:"primary",disabled:I,children:I?A.submitting:A.submit})]})]})}function vo(e){let{restaurant:o,showPopup:r,popupHandler:n=(()=>{}),compact:i=!1,orderTitle:a,brandName:h}=e;const{restaurantName:u}=(0,c.g)(),x=window.location.hostname.split(".")[0],m="menugic"!==x&&"localhost"!==x&&"www"!==x&&"api"!==x&&"staging-api"!==x?x:u,f=(0,p.d4)((e=>e.cart[m]||[])),g=(0,p.d4)((e=>{var o,r;return(null===(o=e.restaurant)||void 0===o||null===(r=o[m])||void 0===r?void 0:r.activeLanguage)||"en"})),b=0===f.length;(0,t.useEffect)((()=>{const e=()=>{n(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(d,{$open:"cart"===r,onClick:()=>{"function"===typeof n&&n(null)},"aria-hidden":"true"}),(0,G.jsx)(l,{showPopup:r,$compact:i,children:b?(0,G.jsx)(s,{children:"en"===g?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,G.jsx)(yo,{popupHandler:n,restaurant:o,compact:i,orderTitle:a,brandName:h})})]})}}}]);
//# sourceMappingURL=8608.67af5082.chunk.js.map
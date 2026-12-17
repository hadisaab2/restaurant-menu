"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[8831],{15831:(e,o,t)=>{t.d(o,{A:()=>s});var r=t(82483),i=t(99998),n=t(41190);const a=n.i7`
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
`,l=n.Ay.div`
  position: fixed;
  left: var(--start-x);
  top: var(--start-y);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#007bff"}};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 10000;
  pointer-events: none;
  animation: ${a} 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  
  &::before {
    content: "🛒";
    font-size: 20px;
  }
`;var d=t(56723);function s(e){let{trigger:o,sourceElement:t,onComplete:n}=e;const[a,s]=(0,r.useState)(!1),[p,c]=(0,r.useState)(null);return(0,r.useEffect)((()=>{if(!o||!t)return;const e=t.getBoundingClientRect(),r=e.left+e.width/2,i=e.top+e.height/2,a=document.getElementById("cart-tab-icon");if(!a){const e=document.querySelector("[data-tab-bar]");if(e){e.querySelectorAll("button").forEach((e=>{if(e.querySelector('[data-icon="cart"]')){const o=e.getBoundingClientRect(),t=o.left+o.width/2,n=o.top+o.height/2;return c({startX:r,startY:i,endX:t,endY:n}),void s(!0)}}))}return}const l=a.getBoundingClientRect(),d=l.left+l.width/2,p=l.top+l.height/2;c({startX:r,startY:i,endX:d,endY:p}),s(!0);const h=setTimeout((()=>{s(!1),c(null),n&&n()}),600);return()=>clearTimeout(h)}),[o,t,n]),a&&p?(0,i.createPortal)((0,d.jsx)(l,{style:{"--start-x":`${p.startX}px`,"--start-y":`${p.startY}px`,"--end-x":`${p.endX}px`,"--end-y":`${p.endY}px`}}),document.body):null}},79111:(e,o,t)=>{t.d(o,{A:()=>_});var r=t(82483),i=t(27320),n=t(11671),a=t(41190);const l=a.Ay.div`
height: 100vh;
position: fixed;
width: 100%;
left: ${e=>e.showSidebar?"0":"-100%"};
top:0;
  transition:all  0.5s ease-in-out;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
z-index: 100;
`,d=a.Ay.div`
width: 100%;
height: 100%;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
`,s=a.Ay.div`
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
`,p=(a.Ay.div`
width: 100%;
  height: 60%; /* 60% of the sidebar height */
  overflow-y: auto;
  margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,a.Ay.div`
width: 100%;
height: 50px;
display: flex;
flex-direction: row;
align-items: center;
justify-content:flex-start;
`,a.Ay.span`
    /* overflow: hidden;
    text-overflow: ellipsis; */
    margin-left:${e=>e.categoryType?"10%":"0%"};

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 13px;
    color: ${e=>e.theme.sidebartext};

`),c=a.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin-left: 10%;

`,h=a.Ay.img`
width:20px;
height:20px;
`,x=(a.Ay.div`
height: 20vh;
display: flex;
align-items: center;
justify-content: center;
margin-top: 5vh;
`,a.Ay.img`
max-width: 200px;
max-height: 200px;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,a.Ay.div`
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

`,a.Ay.input`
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

`,(0,a.Ay)(i.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};
color:${e=>e.theme.sidebarsearchText};

`,(0,a.Ay)(n.IMk)`
position: absolute;
left: 20px;
top: 20px;
color: ${e=>e.theme.sidebarsearch};
font-size: 27px;

`),u=(a.Ay.button`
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
`,a.Ay.span`
  font-size: 14px;
  font-weight: 500;
  
  @media (min-width: 768px) {
    font-size: 15px;
  }
`,a.Ay.div`
  width: 100%;
  margin-bottom: 0;
  padding: 0 10px;
  border: none;
  border-bottom: none;
`),g=a.Ay.div`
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
  background: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.sidebarsearch)||"transparent"}};

  &:hover {
    ${e=>{var o;return e.disabled?"":`\n      background: ${(null===(o=e.theme)||void 0===o?void 0:o.sidebarsearch)||"rgba(0, 0, 0, 0.08)"};\n      transform: translateX(${"ar"===e.activeLanguage?"-2px":"2px"});\n    `}}
  }

  &:active {
    ${e=>e.disabled?"":"\n      transform: translateX(0);\n    "}
  }
`,m=a.Ay.div`
  font-size: 20px;
  color: ${e=>{var o,t,r;return(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||(null===(t=e.theme)||void 0===t?void 0:t.maincolor)||(null===(r=e.theme)||void 0===r?void 0:r.sidebartext)||"#333333"}};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  flex-shrink: 0;
`,f=a.Ay.span`
  font-size: 16px;
  font-weight: 500;
  color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.sidebartext)||"#333333"}};
  flex: 1;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,v=a.Ay.div`
  font-size: 12px;
  color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.sidebartext)||"#666666"}};
  margin-${e=>"ar"===e.activeLanguage?"right":"left"}: auto;
  transition: transform 0.3s ease;
  flex-shrink: 0;
`,b=a.Ay.div`
  width: 100%;
  padding: 8px 0;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  margin-top: 4px;
`,y=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 10px;
`,w=a.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${e=>{var o,t;return e.active?((null===(o=e.theme)||void 0===o?void 0:o.mainColor)||(null===(t=e.theme)||void 0===t?void 0:t.maincolor)||"#007bff")+"20":"transparent"}};
  margin: 0 10px;
  
  &:hover {
    background: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.sidebarsearch)||"rgba(0, 0, 0, 0.06)"}};
    transform: translateX(${e=>"ar"===e.activeLanguage?"-2px":"2px"});
  }

  &:active {
    transform: translateX(0);
  }
`;var j=t(71481),$=t(93376),C=t(99891),A=t(91965),k=t(58821),z=t(35979),T=t(27470),L=t(56723);function _(e){let{activeCategory:o,setactiveCategory:t,categories:i,showSidebar:n,setshowSidebar:a,setcarouselPosition:_,onHomeClick:S,onCategoryClick:N,onFeedbackClick:E,onContactClick:B,onBranchesClick:M,branches:D}=e;const{restaurantName:I}=(0,$.g)(),[P,U]=(0,C.ok)(),q=window.location.hostname.split(".")[0],F="menugic"!==q&&"localhost"!==q&&"www"!==q&&"api"!==q&&"staging-api"!==q?q:I,R=(0,A.d4)((e=>{var o;return null===(o=e.restaurant)||void 0===o?void 0:o[F]})),[Y,O]=(0,r.useState)(!0);return(0,L.jsxs)(l,{showSidebar:n,children:[(0,L.jsx)(d,{onClick:()=>{a(!1)},showSidebar:n}),(0,L.jsxs)(s,{children:[(0,L.jsx)(x,{}),S&&(0,L.jsx)(u,{children:(0,L.jsxs)(g,{onClick:S,children:[(0,L.jsx)(m,{children:(0,L.jsx)(j.rQ8,{})}),(0,L.jsx)(f,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:"en"===(null===R||void 0===R?void 0:R.activeLanguage)?"Homepage":"\u0627\u0644\u0635\u0641\u062d\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"})]})}),(0,L.jsxs)(u,{children:[(0,L.jsxs)(g,{onClick:()=>O(!Y),children:[(0,L.jsx)(m,{children:(0,L.jsx)(j.svy,{})}),(0,L.jsx)(f,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:"en"===(null===R||void 0===R?void 0:R.activeLanguage)?"Categories":"\u0627\u0644\u0641\u0626\u0627\u062a"}),(0,L.jsx)(v,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:Y?(0,L.jsx)(j.Ucs,{}):(0,L.jsx)(j.Vr3,{})})]}),Y&&(0,L.jsx)(b,{children:(0,L.jsx)(y,{children:null===i||void 0===i?void 0:i.sort(((e,o)=>o.priority-e.priority)).map(((e,r)=>(0,L.jsxs)(w,{onClick:()=>((e,o)=>{N?N(e):(t(e),_(o)),a(!1)})(e.id,r),active:o===e.id,children:["horizantal-withoutIcon"!=R.category_type&&(0,L.jsx)(c,{activeCategory:o,categoryId:e.id,children:(0,L.jsx)(h,{src:(0,k.V)(e.image_url)})}),(0,L.jsxs)(p,{categoryType:"horizantal-withoutIcon"==R.category_type,activeCategory:o,categoryId:e.id,children:["en"==(null===R||void 0===R?void 0:R.activeLanguage)?e.en_category:e.ar_category,(0,z.$1)(e)&&(0,L.jsx)(T.MV,{lang:null===R||void 0===R?void 0:R.activeLanguage,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})]},r)))})})]}),(0,L.jsx)(u,{children:(0,L.jsxs)(g,{disabled:!0,children:[(0,L.jsx)(m,{children:(0,L.jsx)(j.IoZ,{})}),(0,L.jsx)(f,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:"en"===(null===R||void 0===R?void 0:R.activeLanguage)?"Orders (Coming Soon)":"\u0627\u0644\u0637\u0644\u0628\u0627\u062a (\u0642\u0631\u064a\u0628\u0627\u064b)"})]})}),(0,L.jsx)(u,{children:(0,L.jsxs)(g,{onClick:()=>{E&&E(),a(!1)},children:[(0,L.jsx)(m,{children:(0,L.jsx)(j.g5D,{})}),(0,L.jsx)(f,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:"en"===(null===R||void 0===R?void 0:R.activeLanguage)?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"})]})}),D&&D.length>0&&(0,L.jsx)(u,{children:(0,L.jsxs)(g,{onClick:()=>{M&&M(),a(!1)},children:[(0,L.jsx)(m,{children:(0,L.jsx)(j.vq8,{})}),(0,L.jsx)(f,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:"en"===(null===R||void 0===R?void 0:R.activeLanguage)?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"})]})}),(0,L.jsx)(u,{children:(0,L.jsxs)(g,{onClick:()=>{B&&B(),a(!1)},children:[(0,L.jsx)(m,{children:(0,L.jsx)(j.toK,{})}),(0,L.jsx)(f,{activeLanguage:null===R||void 0===R?void 0:R.activeLanguage,children:"en"===(null===R||void 0===R?void 0:R.activeLanguage)?"Contact Us":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627"})]})})]})]})}},50795:(e,o,t)=>{t.d(o,{A:()=>bo});var r=t(82483),i=t(41190),n=t(10448),a=t(1901);const l=i.Ay.div`
position: fixed;
bottom: var(--browser-bottom, 0px);
left: 0;
right: 0;
min-height: calc(var(--app-vh, 1vh) * 45);
max-height: calc(var(--app-vh, 1vh) * 95);
overflow-y: auto;
background-color: ${e=>e.theme.popupbackgroundColor};
width: 100%;
transition: transform 0.8s ease-in-out, visibility 0.8s ease-in-out;
transform: translateY(${e=>"cart"==e.showPopup?"0%":"100%"});
visibility: ${e=>"cart"==e.showPopup?"visible":"hidden"};
border-top-right-radius: 60px;
border-top-left-radius: 60px;
box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.2);
display: flex;
flex-direction: column;
align-items: center;
z-index: 1500;
padding-bottom: 20px;
`,d=((0,i.Ay)(n.WQq)`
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

`,i.Ay.div`
width: 90%;
display: flex;
flex-direction: column;
`,i.Ay.div`
font-size: 25px;
font-weight:600;
margin-top:40px;
color: ${e=>e.theme.popupTextColor};

`,i.Ay.div`
height: 0.25px;
width: 100%;
background-color: ${e=>e.theme.popupTextColor};
opacity: 0.1;
margin-top:10px;

`,i.Ay.div`
max-height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
overflow: scroll;
margin-top: 20px;

`,i.Ay.div`
height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
display: flex;
justify-content: center;
align-items: center;
color:${e=>e.theme.popupTextColor};
font-size: 18px;
`);i.Ay.div`
width: 100%;
display: flex;
flex-direction: row;
height: calc(var(--app-vh, 1vh) * 11);
margin-top: calc(var(--app-vh, 1vh) * 1);
position: relative;

`,i.Ay.div`
flex: 1;
display: flex;
justify-content: center;
`,i.Ay.img`
width: 70%;
height: 100%;
object-fit: cover;
border-radius: 3px;
`,i.Ay.div`
flex: 1;
display: flex;
flex-direction: column;
gap:2px;
`,i.Ay.div`
flex: 1;
display: flex;
align-items: flex-end;
justify-content: flex-end;


`,i.Ay.div`
width: 50%;
display: flex;
flex-direction: row;
height: 20px;
background-color:${e=>e.theme.mainColor};
color:${e=>e.theme.popupbackgroundColor};
border-radius: 20px;
margin-right: 20px;
margin-bottom: 10px;

`,i.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,i.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,i.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,i.Ay.span`
font-size: 13px;
font-weight: 500;
color:${e=>e.theme.popupTextColor};

`,i.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;


`,i.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;
margin-top: 30px;


`,i.Ay.button`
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

`,(0,i.Ay)(a.pS_)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`;var s=t(91965),p=t(93376),c=t(11222),h=t(86001),x=t(29334),u=t(81132),g=t(70268),m=t(67059),f=t(81926),v=t(3454),b=t(7966),y=t(58821),w=t(18907);const j=i.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,$=i.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,C=i.Ay.div`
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
`,A=i.Ay.div`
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
  animation: ${j} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,k=i.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,z=i.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,T=i.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,L=i.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,_=i.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,S=i.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,N=i.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,E=i.Ay.button`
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
`,B=i.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,M=i.Ay.button`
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
`,D=i.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,I="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",P=i.Ay.span`
  ${I}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,U=i.Ay.span`
  ${I}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,q=i.Ay.span`
  ${I}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,F=i.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,R=i.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,Y=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,O=i.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,W=i.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,X=i.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,H=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var V=t(71481),J=t(50074),Q=t(2200),K=t(83279),Z=t(56723);const G=["Size:","\u0627\u0644\u062d\u062c\u0645:"],ee=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],oe=["Remove:","\u0628\u062f\u0648\u0646:"];function te(e){let{restaurant:o,activeLanguage:t}=e;const r=(0,s.wA)(),{restaurantName:i}=(0,p.g)(),n=window.location.hostname.split(".")[0],a="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,l=(0,s.d4)((e=>e.cart[a]||[])),d=l.reduce(((e,o)=>e+o.price*o.quantity),0),c="ar"===t?"ar":"en",x=e=>{const o=(0,J.qh)(e,c);if(!o.length)return null;const{sizeLabel:t,addonLabels:r,removalLabels:i,legacyLines:n}=function(e){const o={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let t=null;for(const r of e)"heading"===r.type?t=G.includes(r.text)?"size":ee.includes(r.text)?"addons":oe.includes(r.text)?"removals":"legacy":"size"===t?o.sizeLabel=r.text:"addons"===t?o.addonLabels.push(r.text):"removals"===t?o.removalLabels.push(r.text):o.legacyLines.push(r.text);return o}(o),a=t||r.length||i.length;return(0,Z.jsxs)(Z.Fragment,{children:[a&&(0,Z.jsxs)(D,{children:[t&&(0,Z.jsx)(P,{children:"ar"===c?`\u0627\u0644\u062d\u062c\u0645: ${t}`:`Size: ${t}`}),r.map((e=>(0,Z.jsxs)(U,{children:["+ ",e]},e))),i.map((e=>(0,Z.jsx)(q,{children:e},e)))]}),n.map(((e,o)=>(0,Z.jsx)(R,{children:e},o)))]})},u=(0,Q.Q)(null===o||void 0===o?void 0:o.currency);if(0===l.length)return(0,Z.jsx)($,{children:(0,Z.jsx)(H,{children:"ar"===c?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const g=e=>{var o;const t=null===(o=e.images)||void 0===o?void 0:o[0];return t&&t.url?(0,y.V)(t.url):""};return(0,Z.jsx)($,{children:(0,Z.jsxs)(C,{children:[l.map((e=>{const o="ar"===c?e.ar_name:e.en_name,t=(0,w.T)(e.price*e.quantity,u);return(0,Z.jsx)(A,{children:(0,Z.jsxs)(k,{children:[(0,Z.jsx)(z,{src:g(e),alt:o}),(0,Z.jsxs)(T,{children:[(0,Z.jsx)(L,{title:o,children:o}),x(e),e.instruction&&(0,Z.jsxs)(F,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,Z.jsxs)(_,{children:[(0,Z.jsx)(S,{children:t}),(0,Z.jsxs)(N,{children:[(0,Z.jsx)(E,{onClick:()=>{return o=e.uniqueId,void((t=e.quantity)>1&&r((0,h.v)(a,o,t-1)));var o,t},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,Z.jsx)(B,{children:e.quantity}),(0,Z.jsx)(E,{onClick:()=>{return o=e.uniqueId,t=e.quantity,r((0,h.v)(a,o,t+1));var o,t},"aria-label":"increase quantity",children:"+"})]}),(0,Z.jsx)(M,{onClick:()=>{return o=e.uniqueId,r((0,h.dt)(a,o));var o},"aria-label":"remove item",children:(0,Z.jsx)(V.qbC,{})})]})]})},e.uniqueId)})),(0,Z.jsx)(K.o,{restaurant:o,activeLanguage:t}),(0,Z.jsx)(Y,{children:(0,Z.jsxs)(O,{children:[(0,Z.jsx)(W,{children:"ar"===c?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,Z.jsx)(X,{children:(0,w.T)(d,u)})]})})]})})}var re=t(13491);t(34304);const ie=i.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`;i.Ay.div`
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

`,i.Ay.ul`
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

`,i.Ay.li`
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

`,i.Ay.span`

`,i.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`;function ne(e){let{deliveryType:o,branches:t,selectedBranch:r,setSelectedBranch:n,setErrors:a,errors:l}=e;const d=(0,i.DP)(),s=(t||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===o}))),p={control:(e,o)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":d.mainColor||d.maincolor||"#007bff",boxShadow:o.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,o)=>({...e,color:o.isDisabled?"#999":d.popupTextColor||"#00112b",fontSize:14,backgroundColor:o.isSelected?d.categoryUnActive||"#ffffff":o.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent",cursor:o.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,Z.jsx)(ie,{children:(0,Z.jsx)(re.Ay,{value:s.find((e=>{var o;return(null===(o=e.branch)||void 0===o?void 0:o.id)===(null===r||void 0===r?void 0:r.id)})),onChange:e=>{e&&!e.isDisabled&&(n(e.branch),a({...l,branch:""}))},options:s,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:p,formatOptionLabel:e=>(0,Z.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,Z.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===o&&(0,Z.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}var ae=t(27320);const le=i.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,de=(i.Ay.div`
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

`,i.Ay.ul`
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

`,i.Ay.li`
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
`,i.Ay.span`
width: 90%;
`,i.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`,i.Ay.div`
height: 70px;
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgb(0,0,0,0.2);
`),se=i.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,pe=i.Ay.input`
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
`,ce=(0,i.Ay)(ae.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,he=i.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;i.Ay.div`
height: 100px;
display: flex;
align-items: center;
justify-content: center;
`,i.Ay.div`
  border: 3px solid ${e=>e.theme.popupbackgroundColor};
  border-left-color:${e=>e.theme.popupTextColor};; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${he} 1s linear infinite; /* Apply animation */
`;var xe=t(89993);function ue(e){var o;let{selectedBranch:t,selectedRegion:n,onRegionChange:a,setErrors:l,errors:d,onRegionsChange:s}=e;const p=(0,i.DP)(),[c,h]=(0,r.useState)(!1),[x,u]=(0,r.useState)(""),{response:g,isLoading:m}=(0,xe.w)({branch_id:t.id,onSuccess:()=>{}});(0,r.useEffect)((()=>{var e;m||s((null===g||void 0===g||null===(e=g.data)||void 0===e?void 0:e.regions)||[])}),[m,g,s]),(0,r.useEffect)((()=>{a("")}),[t,a]);const f=((null===g||void 0===g||null===(o=g.data)||void 0===o?void 0:o.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=f.filter((e=>e.label.toLowerCase().includes(x.toLowerCase()))),b={control:(e,o)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==d&&void 0!==d&&d.region?"#ff4444":p.mainColor||p.maincolor||"#007bff",boxShadow:o.isFocused?"0 0 0 3px "+(null!==d&&void 0!==d&&d.region?"rgba(255, 68, 68, 0.1)":p.mainColor?`${p.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:p.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==d&&void 0!==d&&d.region?"#ff4444":p.mainColor||p.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:p.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:p.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:p.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:p.categoryUnActive||"#ffffff",border:`1px solid ${p.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,o)=>({...e,color:p.popupTextColor||"#00112b",fontSize:14,backgroundColor:o.isSelected?p.categoryUnActive||"#ffffff":o.isFocused?p.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!m&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(le,{children:(0,Z.jsx)(re.Ay,{value:f.find((e=>e.value===n)),onMenuOpen:()=>h(!0),onMenuClose:()=>h(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),u(""),l({...d,region:""})},options:v,placeholder:"Select Region",styles:b,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),c&&(0,Z.jsx)(de,{children:(0,Z.jsxs)(se,{children:[(0,Z.jsx)(pe,{placeholder:"Search",value:x,onChange:e=>{u(e.target.value)}}),(0,Z.jsx)(ce,{})]})})]})}const ge=i.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,me=i.Ay.div`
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
`,fe=i.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,ve=i.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,be=(i.Ay.select`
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
`,i.Ay.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`),ye=e=>e.theme.mainColor||e.theme.maincolor||"#007bff",we=e=>e.theme.popupTextColor||"#00112b",je=i.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$n||1}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${we} 5%, transparent);
  border: 1px solid ${e=>e.$error?"#ff4444":`color-mix(in srgb, ${we(e)} 8%, transparent)`};
`,$e=i.Ay.button`
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 9px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${we} 72%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  svg { transition: color 0.2s; }

  &:hover { color: ${we}; }

  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${e=>e.theme.categoryUnActive||"#ffffff"});
    color: ${we};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1.5px ${ye};
  }
  &[aria-checked="true"] svg { color: ${ye}; }

  /* Bootstrap gives every focused button a ring, even after a tap; show it for keyboards only. */
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${ye}; outline-offset: 2px; }
`,Ce=e=>(0,Z.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),Ae={Delivery:Ce((0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("circle",{cx:"6",cy:"16.5",r:"3"}),(0,Z.jsx)("circle",{cx:"18",cy:"16.5",r:"3"}),(0,Z.jsx)("path",{d:"M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5"})]})),TakeAway:Ce((0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("path",{d:"M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"}),(0,Z.jsx)("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]})),DineIn:Ce((0,Z.jsx)("path",{d:"M7 4v8h10M7 12v8M17 12v8M5 12h14"}))};function ke(e){var o,t;let{formData:r,updateFormData:i,restaurant:n,errors:a,setErrors:l,activeLanguage:d="en"}=e;const s="ar"===d;let p={};try{p=JSON.parse((null===n||void 0===n?void 0:n.features)||"{}")}catch(h){p={}}const c=[p.delivery_order&&{value:"Delivery",label:s?"\u062a\u0648\u0635\u064a\u0644":"Delivery"},p.takeaway_order&&{value:"TakeAway",label:s?"\u0627\u0633\u062a\u0644\u0627\u0645":"Take Away"},p.dinein_order&&{value:"DineIn",label:s?"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645":"Dine In"}].filter(Boolean);return(0,Z.jsxs)(ge,{children:[(0,Z.jsx)(fe,{children:s?"\u0643\u064a\u0641 \u062a\u0631\u064a\u062f \u0637\u0644\u0628\u0643\u061f":"How do you want it?"}),(0,Z.jsx)(ve,{children:s?"\u0627\u062e\u062a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643":"Choose how you would like to receive your order"}),(0,Z.jsxs)(me,{children:[(0,Z.jsx)(je,{role:"radiogroup","aria-label":s?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0637\u0644\u0628":"Order type",$n:c.length,$error:!!a.deliveryType,children:c.map((e=>(0,Z.jsxs)($e,{type:"button",role:"radio","aria-checked":r.deliveryType===e.value,onClick:()=>(e=>{var o;e!==r.deliveryType&&(i({deliveryType:e||"",selectedBranch:(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o[0])||null,selectedRegion:""}),l({}))})(e.value),children:[Ae[e.value],(0,Z.jsx)("span",{children:e.label})]},e.value)))}),a.deliveryType&&(0,Z.jsx)(be,{children:a.deliveryType})]}),(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)>1&&!(()=>{var e;return null===n||void 0===n||null===(e=n.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,Z.jsxs)(me,{children:[(0,Z.jsx)(ne,{deliveryType:r.deliveryType,branches:null===n||void 0===n?void 0:n.branches,selectedBranch:r.selectedBranch,setSelectedBranch:e=>i({selectedBranch:e,selectedRegion:""}),setErrors:l,errors:a}),a.branch&&(0,Z.jsx)(be,{children:a.branch})]}),r.selectedBranch&&"Delivery"===r.deliveryType&&Array.isArray(r.regions)&&r.regions.length>0&&(0,Z.jsxs)(me,{children:[(0,Z.jsx)(ue,{selectedRegion:r.selectedRegion,onRegionChange:e=>i({selectedRegion:e}),selectedBranch:1===(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t.length)?null===n||void 0===n?void 0:n.branches[0]:r.selectedBranch,setErrors:l,errors:a,onRegionsChange:e=>i({regions:e})}),a.region&&(0,Z.jsx)(be,{children:a.region})]})]})}var ze=t(16106),Te=t(24491);const Le=i.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,_e=i.Ay.button`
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
`,Se=i.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ne=i.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,Ee=i.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,Be=i.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,Me=i.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function De(e){let{onLocationSelect:o,selectedLocation:t,hasError:r,googleMapsApiKey:n,activeLanguage:a="en"}=e;const l=(0,i.DP)();return n?(0,Z.jsx)(ze.A,{apiKey:n,onLocationConfirm:o,selectedLocation:t,hasError:r,theme:l,activeLanguage:a}):(0,Z.jsx)(Ie,{onLocationSelect:o,selectedLocation:t,hasError:r,activeLanguage:a})}function Ie(e){let{onLocationSelect:o,selectedLocation:t,hasError:i,activeLanguage:n}=e;const a=(0,Te.J)(n).location,[l,d]=(0,r.useState)(!1),[s,p]=(0,r.useState)("");return(0,Z.jsxs)(Le,{children:[(0,Z.jsxs)(_e,{type:"button",onClick:()=>{navigator.geolocation?(d(!0),p(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:t,longitude:r}=e.coords,i={latitude:t,longitude:r,address:`${t.toFixed(6)}, ${r.toFixed(6)}`};o(i),d(!1)}),(()=>{p(a.failed),d(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):p(a.unsupported)},disabled:l,variant:"current",children:[(0,Z.jsx)(V.hO$,{}),l?a.locating:a.useCurrent]}),(0,Z.jsxs)(_e,{type:"button",onClick:()=>{if(t){const e=`https://www.google.com/maps?q=${t.latitude},${t.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,Z.jsx)(V.vq8,{}),t?a.view:a.select]}),t&&(0,Z.jsxs)(Se,{children:[(0,Z.jsx)(Ne,{children:a.selected}),(0,Z.jsx)(Ee,{children:t.address||`${t.latitude}, ${t.longitude}`}),t.latitude&&t.longitude&&(0,Z.jsx)(Be,{href:`https://www.google.com/maps?q=${t.latitude},${t.longitude}`,target:"_blank",rel:"noopener noreferrer",children:a.openMaps})]}),s&&(0,Z.jsx)(Me,{children:s}),i&&!t&&(0,Z.jsx)(Me,{children:a.required})]})}var Pe=t(58661);const Ue=i.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,qe=i.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,Fe=i.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,Re=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,Ye=i.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,Oe=i.Ay.input`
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
`,We=i.Ay.textarea`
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
`,Xe=i.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,He=i.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function Ve(e){let{formData:o,updateFormData:t,errors:n,restaurantName:a,restaurant:l,activeLanguage:d="en"}=e;const s=(0,i.DP)(),[p,h]=(0,r.useState)([]),[x,m]=(0,r.useState)(!1),f=(0,r.useRef)(!1),v=(e,o)=>"ar"===d?o:e,y=(0,r.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,w=(0,r.useMemo)((()=>(0,b.u0)(l)),[l]),j=(0,r.useMemo)((()=>({control:(e,o)=>({...e,minHeight:44,borderRadius:10,borderColor:s.mainColor||s.maincolor||"#007bff",boxShadow:o.isFocused?"0 0 0 3px "+(s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,o)=>({...e,color:s.popupTextColor||"#00112b",fontSize:14,backgroundColor:o.isSelected?s.categoryUnActive||"#ffffff":o.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[s]),$=(0,r.useMemo)((()=>[{value:"__manual__",label:0===p.length?v("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):v("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...p.map((e=>({value:String(e.id),label:`${e.label||v("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${v("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[p,d]),C=(0,r.useMemo)((()=>{if(null==o.selectedAddressId)return $[0]||null;const e=String(o.selectedAddressId);return $.find((o=>o.value===e))||$[0]||null}),[$,o.selectedAddressId]);(0,r.useEffect)((()=>{if("Delivery"!==o.deliveryType||!a)return void h([]);const e=(0,g.wU)(a);if(!e)return void h([]);let t=!1;return m(!0),c.A.get(u.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:o}=e;t||h(o.addresses||[])})).catch((()=>{t||h([])})).finally((()=>{t||m(!1)})),()=>{t=!0}}),[o.deliveryType,a]),(0,r.useEffect)((()=>{"Delivery"!==o.deliveryType&&(f.current=!1)}),[o.deliveryType]),(0,r.useEffect)((()=>{if("Delivery"!==o.deliveryType)return;if(!p.length||f.current)return;const e=p.find((e=>e.is_default));e&&!String(o.fullAddress||"").trim()&&(f.current=!0,t({selectedAddressId:e.id,fullAddress:e.full_address}))}),[p,o.deliveryType,o.fullAddress,t]);const A=e=>{const{name:o,value:r}=e.target;t("fullAddress"!==o?{[o]:r}:{[o]:r,selectedAddressId:null})};return(0,Z.jsxs)(Ue,{children:[(0,Z.jsx)(qe,{children:v("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,Z.jsx)(Fe,{children:v("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{children:v("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,Z.jsx)(Oe,{type:"text",name:"fullName",value:o.fullName,onChange:A,placeholder:v("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!n.fullName}),n.fullName&&(0,Z.jsx)(Xe,{children:n.fullName})]}),(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{children:v("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,Z.jsx)(Oe,{type:"tel",name:"phoneNumber",value:o.phoneNumber,onChange:A,placeholder:v("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!n.phoneNumber}),n.phoneNumber&&(0,Z.jsx)(Xe,{children:n.phoneNumber})]}),"Delivery"===o.deliveryType&&(0,Z.jsxs)(Z.Fragment,{children:[(0,g.wU)(a)&&(0,Z.jsxs)(Re,{children:[(0,Z.jsxs)(Ye,{children:[v("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),x?` (${v("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,Z.jsx)(me,{children:(0,Z.jsx)(re.Ay,{value:C,onChange:e=>{if(!e||"__manual__"===e.value)return void t({selectedAddressId:null});const o=parseInt(e.value,10),r=p.find((e=>e.id===o));r&&t({selectedAddressId:o,fullAddress:r.full_address})},options:$,isSearchable:!1,isDisabled:x,styles:j,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===d})}),(0,Z.jsx)(He,{children:v("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),y&&(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{children:v("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,Z.jsx)(De,{onLocationSelect:e=>{t({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:o.selectedLocation,hasError:!!n.fullAddress&&!o.selectedLocation,googleMapsApiKey:y,activeLanguage:d})]}),(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{children:v("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,Z.jsx)(We,{name:"fullAddress",value:o.fullAddress,onChange:A,placeholder:v("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!n.fullAddress,rows:"3"}),n.fullAddress&&(0,Z.jsx)(Xe,{children:n.fullAddress})]})]}),"DineIn"===o.deliveryType&&(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{children:v("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,Z.jsx)(Oe,{type:"number",name:"tableNumber",value:o.tableNumber,onChange:A,placeholder:v("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!n.tableNumber}),n.tableNumber&&(0,Z.jsx)(Xe,{children:n.tableNumber})]}),w.length>0&&(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{as:"span",id:"checkout-payment-label",children:v("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,Z.jsx)(Pe.A,{methods:w,value:o.paymentMethod,onChange:e=>t({paymentMethod:e}),activeLanguage:d,deliveryType:o.deliveryType,hasError:!!n.paymentMethod,ariaLabel:v("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),n.paymentMethod&&(0,Z.jsx)(Xe,{children:n.paymentMethod})]}),(0,Z.jsxs)(Re,{children:[(0,Z.jsx)(Ye,{children:v("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,Z.jsx)(We,{name:"note",value:o.note,onChange:A,placeholder:v("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const Je=i.Ay.div`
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
`,Qe=i.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,Ke=i.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,Ze=i.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,Ge=i.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,eo=i.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: end;
  flex: 1;
  word-break: break-word;
`,oo=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,to=i.Ay.div`
  padding: 8px 0;
`,ro=i.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,io=i.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,no=i.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,ao=i.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: end;
`;function lo(e){let{formData:o,restaurant:t,activeLanguage:r}=e;const{restaurantName:i}=(0,p.g)(),n=window.location.hostname.split(".")[0],a="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,l=(0,s.d4)((e=>e.cart[a]||[])),d=l.reduce(((e,o)=>e+o.price*o.quantity),0),c=(0,Q.Q)(null===t||void 0===t?void 0:t.currency),h=(0,Te.J)(r),x=h.review;return(0,Z.jsxs)(Je,{children:[(0,Z.jsx)(Ke,{children:x.title}),(0,Z.jsxs)(Qe,{children:[(0,Z.jsx)(Ke,{style:{fontSize:"18px",marginBottom:"15px"},children:x.items}),(0,Z.jsx)(oo,{children:l.map((e=>{var o,t;return(0,Z.jsx)(to,{children:(0,Z.jsxs)(ro,{children:[(0,Z.jsx)(io,{src:(0,y.V)(null===(o=e.images)||void 0===o||null===(t=o[0])||void 0===t?void 0:t.url),alt:"en"===r?e.en_name:e.ar_name}),(0,Z.jsxs)(eo,{style:{flex:2},children:[e.quantity,"x"," ",(0,Z.jsx)("strong",{children:"en"===r?e.en_name:e.ar_name})]}),(0,Z.jsx)(eo,{children:(0,w.T)(e.price*e.quantity,c)})]})},e.uniqueId)}))}),(0,Z.jsx)(no,{}),(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.total}),(0,Z.jsx)(ao,{children:(0,w.T)(d,c)})]})]}),(0,Z.jsxs)(Qe,{children:[(0,Z.jsx)(Ke,{style:{fontSize:"18px",marginBottom:"15px"},children:x.details}),(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.orderType}),(0,Z.jsx)(eo,{children:h.orderTypes[o.deliveryType]||o.deliveryType})]}),o.selectedBranch&&(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.branch}),(0,Z.jsx)(eo,{children:o.selectedBranch.name})]}),o.selectedRegion&&(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.region}),(0,Z.jsx)(eo,{children:o.selectedRegion})]}),o.paymentMethod&&(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.payment}),(0,Z.jsx)(eo,{children:(0,b._M)(o.paymentMethod,r,o.deliveryType)})]})]}),(0,Z.jsxs)(Qe,{children:[(0,Z.jsx)(Ke,{style:{fontSize:"18px",marginBottom:"15px"},children:x.contact}),(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.name}),(0,Z.jsx)(eo,{children:o.fullName})]}),(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.phone}),(0,Z.jsx)(eo,{children:o.phoneNumber})]}),"Delivery"===o.deliveryType&&o.fullAddress&&(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.address}),(0,Z.jsx)(eo,{children:o.fullAddress})]}),"DineIn"===o.deliveryType&&o.tableNumber&&(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.table}),(0,Z.jsx)(eo,{children:o.tableNumber})]}),o.note&&(0,Z.jsxs)(Ze,{children:[(0,Z.jsx)(Ge,{children:x.notes}),(0,Z.jsx)(eo,{children:o.note})]})]})]})}var so=t(56529);const po=i.Ay.div`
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
`,co=i.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,ho=i.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,xo=(0,i.Ay)(co)`
  margin-bottom: 0;
  flex: 1;
`,uo=i.Ay.button`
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
`,go=(i.Ay.div`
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
`,i.Ay.div`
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
`,i.Ay.div`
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
`,i.Ay.div`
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
`),mo=i.Ay.div`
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
`,fo=i.Ay.button`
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
`;function vo(e){var o;let{popupHandler:t,restaurant:i}=e;const{restaurantName:n}=(0,p.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:n,d=(0,s.d4)((e=>e.cart[l]||[])),y=(0,s.d4)((e=>{var o,t;return(null===(o=e.restaurant)||void 0===o||null===(t=o[l])||void 0===t?void 0:t.activeLanguage)||"en"})),w=(0,s.wA)(),j=(0,Te.J)(y),$=(0,Te.bd)(["cart","orderType","details","review"],y),[C,A]=(0,r.useState)(0),[k,z]=(0,r.useState)(0);(0,r.useEffect)((()=>z((e=>Math.max(e,C)))),[C]);const[T,L]=(0,r.useState)({deliveryType:"",selectedBranch:(null===i||void 0===i||null===(o=i.branches)||void 0===o?void 0:o[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[_,S]=(0,r.useState)({}),N=(0,r.useMemo)((()=>(0,b.u0)(i)),[i]);(0,r.useEffect)((()=>{1===N.length&&L((e=>e.paymentMethod?e:{...e,paymentMethod:N[0].id}))}),[N]);const{handleApiCallAsync:E,isPending:B}=(0,x.h)({onSuccess:()=>{}});(0,r.useEffect)((()=>{(async()=>{const e=(0,g.wU)(l);if(e)try{const{data:o}=await c.A.get(u.EY,{headers:{Authorization:`Bearer ${e}`}});L((e=>({...e,fullName:o.full_name||e.fullName,phoneNumber:o.phone_number||e.phoneNumber})))}catch{}})()}),[l]),(0,r.useEffect)((()=>{const e=(0,Te.MQ)(null===i||void 0===i?void 0:i.features);e&&L((o=>o.deliveryType?o:{...o,deliveryType:e}))}),[i]);const M=e=>{L((o=>({...o,...e})));const o=Object.keys(e);S((e=>{const t={...e};return o.forEach((e=>{t[e]&&delete t[e]})),t}))},D=e=>{const o={};if(1===e){var t;if(T.deliveryType||(o.deliveryType=j.errors.deliveryType),!T.selectedBranch&&(null===i||void 0===i||null===(t=i.branches)||void 0===t?void 0:t.length)>1){var r;(null===i||void 0===i||null===(r=i.branches)||void 0===r?void 0:r.some((e=>e.is_online)))||(o.branch=j.errors.branch)}"Delivery"===T.deliveryType&&T.selectedBranch&&Array.isArray(T.regions)&&T.regions.length>0&&!T.selectedRegion&&(o.region=j.errors.region)}else 2===e&&(T.fullName||(o.fullName=j.errors.fullName),T.phoneNumber||(o.phoneNumber=j.errors.phoneNumber),"Delivery"!==T.deliveryType||T.fullAddress||(o.fullAddress=j.errors.fullAddress),"DineIn"!==T.deliveryType||T.tableNumber||(o.tableNumber=j.errors.tableNumber),N.length>0&&!T.paymentMethod&&(o.paymentMethod=j.errors.paymentMethod));return S(o),0===Object.keys(o).length};return(0,Z.jsxs)(po,{children:[(0,Z.jsxs)(ho,{children:[(0,Z.jsx)(xo,{children:$[C].label}),(0,Z.jsx)(uo,{onClick:()=>t(null),"aria-label":j.close,children:"\u2715"})]}),(0,Z.jsx)(so.A,{steps:$,current:C,onSelect:e=>{const o=Math.min(e,k+1,$.length-1);if(o!==C){if(o<C)return S({}),void A(o);for(let e=C;e<o;e++)if(!D(e))return void A(e);var t;if(0===C&&null!==i&&void 0!==i&&i.id)(0,f.trackCheckoutStart)(i.id,(null===(t=T.selectedBranch)||void 0===t?void 0:t.id)||null,T.deliveryType||null);A(o)}},lang:y}),(0,Z.jsx)(go,{children:(()=>{switch(C){case 0:return(0,Z.jsx)(te,{formData:T,updateFormData:M,restaurant:i,activeLanguage:y});case 1:return(0,Z.jsx)(ke,{formData:T,updateFormData:M,restaurant:i,errors:_,setErrors:S,activeLanguage:y});case 2:return(0,Z.jsx)(Ve,{formData:T,updateFormData:M,restaurant:i,errors:_,restaurantName:l,activeLanguage:y});case 3:return(0,Z.jsx)(lo,{formData:T,restaurant:i,activeLanguage:y});default:return null}})()}),(0,Z.jsxs)(mo,{children:[C>0&&(0,Z.jsx)(fo,{onClick:()=>{C>0&&A(C-1)},variant:"secondary",children:j.back}),C<$.length-1?(0,Z.jsx)(fo,{onClick:()=>{if(D(C)){if(0===C&&null!==i&&void 0!==i&&i.id){var e;const o=(null===(e=T.selectedBranch)||void 0===e?void 0:e.id)||null;(0,f.trackCheckoutStart)(i.id,o,T.deliveryType||null)}C<$.length-1&&A(C+1)}},variant:"primary",children:j.next}):(0,Z.jsx)(fo,{onClick:async()=>{var e,o,r,n;if(!D(2))return;const a=(0,Q.Q)(null===i||void 0===i?void 0:i.currency),s=(()=>{try{return JSON.parse(i.features||"{}")}catch{return{}}})(),p=(0,v.fy)(null===i||void 0===i?void 0:i.whatsapp_template_id,{restaurantName:(null===i||void 0===i?void 0:i.en_slogan)||l,orderType:T.deliveryType,cart:d,currencySymbol:a,activeLanguage:y,customerName:T.fullName,customerPhone:T.phoneNumber,fullAddress:"Delivery"===T.deliveryType?T.fullAddress:null,selectedLocation:T.selectedLocation,tableNumber:"DineIn"===T.deliveryType?T.tableNumber:null,note:T.note,selectedRegion:T.selectedRegion,customWhatsappTemplate:s.custom_whatsapp_template||"",itemFormat:s.whatsapp_item_format||"default",...(0,b.QT)(T.paymentMethod,T.deliveryType)});let c=0;d.forEach((e=>{c+=e.price*e.quantity}));const x=null!==(e=T.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,m.JW)(T.selectedBranch.whatsapp_number,null===i||void 0===i?void 0:i.country_code):i.phone_number,u=[...d.map((e=>{var o;return{id:e.id,quantity:e.quantity,branch_id:null===(o=T.selectedBranch)||void 0===o?void 0:o.id,restaurant_id:i.id}}))],g=[...d.map((e=>({product_id:e.id,product_name:"en"===y?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];E({products:u,restaurant_id:i.id,branch_id:null===(o=T.selectedBranch)||void 0===o?void 0:o.id,delivery_type:T.deliveryType,customer_name:T.fullName,customer_phone:T.phoneNumber,customer_address:"Delivery"===T.deliveryType?T.fullAddress:null,customer_latitude:(null===(r=T.selectedLocation)||void 0===r?void 0:r.latitude)||null,customer_longitude:(null===(n=T.selectedLocation)||void 0===n?void 0:n.longitude)||null,table_number:"DineIn"===T.deliveryType?T.tableNumber:null,note:T.note,items:g,subtotal:c,total:c,currency:i.currency,...T.paymentMethod?{payment_method:T.paymentMethod}:{}},l).then((e=>{if(null!==i&&void 0!==i&&i.id){var o,t,r;const n=(null===(o=T.selectedBranch)||void 0===o?void 0:o.id)||null;(0,f.trackOrderPlaced)(i.id,(null===e||void 0===e||null===(t=e.data)||void 0===t||null===(r=t.order)||void 0===r?void 0:r.id)||null,T.deliveryType,c,n,{items:g,customerName:T.fullName})}})).catch((e=>console.error("Order creation failed:",e))),(0,m.JT)(x,p),w((0,h.sX)(l)),t(null)},variant:"primary",disabled:B,children:B?j.submitting:j.submit})]})]})}function bo(e){let{restaurant:o,showPopup:t,popupHandler:i=(()=>{})}=e;const{restaurantName:n}=(0,p.g)(),a=window.location.hostname.split(".")[0],c="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:n,h=(0,s.d4)((e=>e.cart[c]||[])),x=(0,s.d4)((e=>{var o,t;return(null===(o=e.restaurant)||void 0===o||null===(t=o[c])||void 0===t?void 0:t.activeLanguage)||"en"})),u=0===h.length;(0,r.useEffect)((()=>{const e=()=>{i(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,Z.jsx)(l,{showPopup:t,children:u?(0,Z.jsx)(d,{children:"en"===x?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,Z.jsx)(vo,{popupHandler:i,restaurant:o})})}},85327:(e,o,t)=>{t.d(o,{A:()=>z});var r=t(82483),i=t(41190),n=t(10448);const a=i.Ay.div`
  position: fixed;
  bottom: ${e=>"contact"===e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
  visibility: ${e=>"contact"===e.showPopup?"visible":"hidden"};
  min-height: calc(var(--app-vh, 1vh) * 60);
  max-height: calc(var(--app-vh, 1vh) * 90);
  background-color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.popupbackgroundColor)||"#ffffff"}};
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
`,l=(0,i.Ay)(n.WQq)`
  font-size: 24px;
  position: absolute;
  top: 30px;
  right: 20px;
  cursor: pointer;
  color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.popupTextColor)||"#333333"}};
  z-index: 10;

  &:hover {
    opacity: 0.7;
  }
`,d=i.Ay.h2`
  font-size: 28px;
  font-weight: 600;
  margin-top: 40px;
  margin-bottom: 30px;
  color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.popupTextColor)||"#333333"}};
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,s=i.Ay.div`
  width: 90%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,p=i.Ay.div`
  width: 100%;
`,c=i.Ay.h3`
  font-size: 20px;
  font-weight: 600;
  color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.popupTextColor)||"#333333"}};
  margin-bottom: 20px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,h=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,x=i.Ay.div`
  background: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.categoryUnActive)||"#ffffff"}};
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
    background: linear-gradient(180deg, ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#007bff"}} 0%, ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#0056b3"}} 100%);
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
`,u=i.Ay.h3`
  font-size: 18px;
  font-weight: 500;
  color: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#1a1a1a"}};
  margin: 0;
  text-align: left;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
  letter-spacing: -0.02em;
  line-height: 1.3;
  flex: 1;
  
  @media (min-width: 768px) {
    font-size: 22px;
  }
`,g=i.Ay.div`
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
`,m=i.Ay.button`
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
  
  background: ${e=>{var o;return e.whatsapp?"rgba(37, 211, 102, 0.12)":e.location||e.map?"rgba(0, 123, 255, 0.12)":null!==(o=e.theme)&&void 0!==o&&o.mainColor?`${e.theme.mainColor}12`:"rgba(0, 123, 255, 0.12)"}};
  
  color: ${e=>{var o,t;return e.whatsapp?"#25D366":e.location||e.map?(null===(o=e.theme)||void 0===o?void 0:o.mainColor)||"#007bff":(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
  
  &:hover {
    transform: translateY(-2px) scale(1.05);
    background: ${e=>{var o,t;return e.whatsapp?"rgba(37, 211, 102, 0.2)":e.location||e.map?null!==(o=e.theme)&&void 0!==o&&o.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.2)":null!==(t=e.theme)&&void 0!==t&&t.mainColor?`${e.theme.mainColor}20`:"rgba(0, 123, 255, 0.2)"}};
    box-shadow: 0 4px 12px ${e=>{var o;return e.whatsapp?"rgba(37, 211, 102, 0.3)":null!==(o=e.theme)&&void 0!==o&&o.mainColor?`${e.theme.mainColor}30`:"rgba(0, 123, 255, 0.3)"}};
  }
  
  &:active {
    transform: translateY(0) scale(0.98);
  }
  
  @media (min-width: 768px) {
    width: 52px;
    height: 52px;
    font-size: 22px;
  }
`,f=(i.Ay.div`
  width: 100%;
`,i.Ay.div`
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
`),v=i.Ay.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 24px 16px;
  background: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.categoryUnActive)||"#ffffff"}};
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.04);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
    background: ${e=>{var o;return(null===(o=e.theme)||void 0===o?void 0:o.categoryUnActive)||"#ffffff"}};
  }
`,b=i.Ay.div`
  font-size: 32px;
  color: ${e=>{var o,t,r,i,n,a;return null!==(o=e.platform)&&void 0!==o&&o.toLowerCase().includes("facebook")?"#1877F2":null!==(t=e.platform)&&void 0!==t&&t.toLowerCase().includes("instagram")?"#E4405F":null!==(r=e.platform)&&void 0!==r&&r.toLowerCase().includes("twitter")?"#1DA1F2":null!==(i=e.platform)&&void 0!==i&&i.toLowerCase().includes("whatsapp")?"#25D366":null!==(n=e.platform)&&void 0!==n&&n.toLowerCase().includes("tiktok")?"#000000":(null===(a=e.theme)||void 0===a?void 0:a.mainColor)||"#007bff"}};
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (min-width: 768px) {
    font-size: 40px;
  }
`;var y=t(22829),w=t(71481),j=t(93376),$=t(91965),C=t(67059),A=t(56723);const k=e=>{const o=(null===e||void 0===e?void 0:e.toLowerCase())||"";return o.includes("facebook")?(0,A.jsx)(w.iYk,{}):o.includes("instagram")?(0,A.jsx)(w.ao$,{}):o.includes("tiktok")?(0,A.jsx)(w.kkU,{}):o.includes("twitter")?(0,A.jsx)(w.feZ,{}):o.includes("linkedin")?(0,A.jsx)(w.QEs,{}):o.includes("youtube")?(0,A.jsx)(w.Vk6,{}):o.includes("whatsapp")?(0,A.jsx)(w.EcP,{}):(0,A.jsx)(w.f35,{})};function z(e){let{showPopup:o,popupHandler:t,restaurant:i}=e;const{restaurantName:n}=(0,j.g)(),z=window.location.hostname.split(".")[0],T="menugic"!==z&&"localhost"!==z&&"www"!==z&&"api"!==z&&"staging-api"!==z?z:n,L=(0,$.d4)((e=>{var o,t;return(null===(o=e.restaurant)||void 0===o||null===(t=o[T])||void 0===t?void 0:t.activeLanguage)||"en"})),_=(null===i||void 0===i?void 0:i.branches)||[];let S={},N=!1;if(null!==i&&void 0!==i&&i.social_media)try{S="string"===typeof i.social_media?JSON.parse(i.social_media):i.social_media,N=Object.keys(S).length>0}catch(E){S={}}return!N&&null!==i&&void 0!==i&&i.socialMedia&&Array.isArray(i.socialMedia)&&(i.socialMedia.forEach((e=>{if(e.platform&&e.link){const o=e.platform.toLowerCase();S[o]=e.link.startsWith("http")?e.link:`https://${e.link}`}})),N=Object.keys(S).length>0),(0,r.useEffect)((()=>{const e=()=>{t(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,A.jsxs)(a,{showPopup:o,children:[(0,A.jsx)(l,{onClick:()=>{t(null)}}),(0,A.jsx)(d,{activeLanguage:L,children:"en"===L?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639"}),(0,A.jsxs)(s,{activeLanguage:L,children:[_.length>0&&(0,A.jsxs)(p,{children:[(0,A.jsx)(c,{activeLanguage:L,children:"en"===L?"Our Locations":"\u0645\u0648\u0627\u0642\u0639\u0646\u0627"}),(0,A.jsx)(h,{children:_.map(((e,o)=>(0,A.jsxs)(x,{activeLanguage:L,children:[(0,A.jsx)(u,{activeLanguage:L,children:e.name}),(0,A.jsxs)(g,{activeLanguage:L,children:[e.phone_number&&(0,A.jsx)(m,{as:"a",href:`tel:${e.phone_number.replace(/\s/g,"")}`,phone:!0,activeLanguage:L,children:(0,A.jsx)(w.Cab,{})}),e.whatsapp_number&&(0,A.jsx)(m,{as:"a",href:`https://wa.me/${(0,C.JW)(e.whatsapp_number,null===i||void 0===i?void 0:i.country_code)}`,target:"_blank",rel:"noopener noreferrer",whatsapp:!0,activeLanguage:L,children:(0,A.jsx)(w.EcP,{})}),(e.location||e.mapLink||e.map_link)&&(0,A.jsx)(m,{as:"a",href:e.mapLink||e.map_link?`https://${e.mapLink||e.map_link}`:void 0,target:e.mapLink||e.map_link?"_blank":void 0,rel:e.mapLink||e.map_link?"noopener noreferrer":void 0,location:!0,activeLanguage:L,children:(0,A.jsx)(y.o9J,{})})]})]},o)))})]}),N&&(0,A.jsxs)(p,{children:[(0,A.jsx)(c,{activeLanguage:L,children:"en"===L?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"}),(0,A.jsx)(f,{children:Object.entries(S).map((e=>{let[o,t]=e;return t?(0,A.jsx)(v,{href:t.startsWith("http")?t:`https://${t}`,target:"_blank",rel:"noopener noreferrer",platform:o,children:(0,A.jsx)(b,{platform:o,children:k(o)})},o):null}))})]})]})]})}},24192:(e,o,t)=>{t.d(o,{A:()=>Z});var r=t(82483),i=t(41190),n=t(1901),a=t(10448),l=t(71481),d=t(76143),s=t(42751);const p=i.Ay.div`
position: fixed;
bottom: ${e=>"location"==e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
visibility: ${e=>"location"==e.showPopup?"visible":"hidden"};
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
padding-bottom: calc(var(--app-vh, 1vh) * 12);
`,c=(i.Ay.span`
font-size: 26px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,i.Ay.span`
font-size: 26px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),h=i.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: calc(var(--app-vh, 1vh) * 8);
`,x=i.Ay.div`
  margin-top: 24px;
width: 90%;
  display: flex;
  flex-direction: column;
`,u=(i.Ay.div`
display: flex;
  flex-direction: row;
  gap:10px;
  align-items: center;
  

`,i.Ay.a`
font-size:14px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor}

`,i.Ay.a`
font-size:14px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor};
 text-decoration: none;


`,(0,i.Ay)(s.meu)`
font-size: 22px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,i.Ay)(a.IW4)`
font-size: 22px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,i.Ay)(n.gwi)`
font-size: 22px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,i.Ay)(a.WQq)`
font-size: 18px;
position: absolute;
top: 22px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),g=i.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 13px;
font-weight: bold;

`,m=i.Ay.div`
width: 90%;
margin-top: 10px;

`,f=i.Ay.div`
margin-top: 8px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:8px;
`,v=i.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;
`,b=(i.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;

`,i.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;
`),y=i.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 26px;
height: 26px;
border-radius: 50%;
cursor: pointer;
`,w=(0,i.Ay)(l.ok6)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};
`,j=((0,i.Ay)(a._8j)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};


`,(0,i.Ay)(l.ao$)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};;

`),$=(0,i.Ay)(d.mk3)`
font-size: 16px;
color: ${e=>e.theme.popupTextColor};;

`,C=i.Ay.pre`
  font-size: 12px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,A=i.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,k=(0,i.Ay)(n.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 13px;
margin-left: 5px;
margin-right: 5px;

`,z=i.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 44px;
gap:18px;
margin-top: 22px;
`,T=i.Ay.button`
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
`,L=i.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,_=i.Ay.div`
position: absolute;
width:9%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,S=i.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${L} 0.5s ease-in-out infinite; /* Infinite animation */

 `,N=i.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,E=i.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${N} 0.5s ease-in-out;
 z-index: 4;

 `,B=i.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,M=(0,i.Ay)(a.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 13px;
position: absolute;
right: 5%;
animation: ${B} 0.7s ease-in-out;

`,D=i.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,I=i.Ay.ul`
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
  animation: ${D} 1s ease-in-out;
  overflow: hidden;

`,P=i.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 15px;

`,U=i.Ay.button`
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
`,q=i.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 16px;
font-weight: bold;

`,F=i.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,R=i.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 44px;
`,Y=i.Ay.div`
  display: flex;
  flex-direction: row;
  width: 13px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,O=(i.Ay.div`
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background-color: ${e=>e.theme.mainColor};
`,i.Ay.div`
  width: 4px;
  height: 4px;
  position: absolute;
  border-radius: 50%;
  background-color: ${e=>e.theme.popupbackgroundColor};
`,i.Ay.a`
 font-size:13px;
 font-weight: 300;
 flex: 1;
 color: ${e=>e.theme.popupTextColor};
 display: flex;
 align-items: center;
 margin-left: 20px;
 height: 100%;

 `),W=i.Ay.div`
 width: 13px;
 height: 40px;
 top: 22px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,X=i.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var H=t(72599),V=t(93376),J=t(91965),Q=t(67059),K=t(56723);function Z(e){var o,t,i,n;let{restaurant:a,showPopup:d,popupHandler:L}=e;const{restaurantName:N}=(0,V.g)(),B=window.location.hostname.split(".")[0],D="menugic"!==B&&"localhost"!==B&&"www"!==B&&"api"!==B&&"staging-api"!==B?B:N,Z=(0,J.d4)((e=>{var o;return null===(o=e.restaurant)||void 0===o?void 0:o[D].activeLanguage})),[G,ee]=(0,r.useState)("");return(0,r.useEffect)((()=>{const e=()=>{L(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,K.jsxs)(p,{showPopup:d,children:[(0,K.jsx)(u,{onClick:()=>{L(null)}}),(0,K.jsx)(h,{children:(0,K.jsx)(c,{children:(oe=null===a||void 0===a?void 0:a.name,oe.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,K.jsxs)(z,{children:[(0,K.jsx)(T,{activeButton:G,onClick:()=>{ee("Call"==G?"":"Call")},children:"Call"!==G?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(H._Xz,{size:"25px"}),"en"==Z?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(I,{activeButton:G,children:null===a||void 0===a||null===(o=a.branches)||void 0===o?void 0:o.flatMap((e=>e.phone_number.split(" ").map(((o,t)=>(0,K.jsx)(P,{children:(0,K.jsxs)("a",{href:`tel:${o}`,style:{textDecoration:"none",color:"inherit"},children:[o,"  ",e.location&&(0,K.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,K.jsx)(_,{activeButton:G,children:(0,K.jsx)(S,{activeButton:G})}),(0,K.jsx)(E,{activeButton:G,children:"en"==Z?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,K.jsx)(M,{activeButton:G})]})}),(0,K.jsx)(U,{activeButton:G,onClick:()=>{ee("Message"==G?"":"Message")},children:"Message"!==G?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(l.EcP,{size:"25px"}),"en"==Z?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(I,{activeButton:G,children:null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t.map((e=>(0,K.jsx)(P,{children:(0,K.jsxs)("a",{href:`https://wa.me/${(0,Q.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===a||void 0===a?void 0:a.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,K.jsx)(_,{activeButton:G,children:(0,K.jsx)(S,{activeButton:G})}),(0,K.jsx)(E,{activeButton:G,children:"en"==Z?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,K.jsx)(M,{activeButton:G})]})})]}),(0,K.jsxs)(x,{children:[(null===a||void 0===a||null===(i=a.branches)||void 0===i?void 0:i.name)&&(0,K.jsx)(q,{children:"Branches"}),(0,K.jsx)(F,{children:null===a||void 0===a||null===(n=a.branches)||void 0===n?void 0:n.map(((e,o)=>{var t;return e.name&&(0,K.jsx)(K.Fragment,{children:(0,K.jsxs)(R,{children:[o!==(null===a||void 0===a||null===(t=a.branches)||void 0===t?void 0:t.length)-1&&(0,K.jsx)(W,{index:o,children:(0,K.jsx)(X,{})}),(0,K.jsx)(Y,{children:(0,K.jsx)(s.sIY,{})}),(0,K.jsx)(O,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,K.jsx)(m,{children:(0,K.jsx)(g,{children:"en"==Z?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,K.jsxs)(f,{children:[a.socialMedia.find((e=>"Instagram"==e.platform))&&(0,K.jsx)(v,{href:`https://${a.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,K.jsx)(j,{})}),a.socialMedia.find((e=>"Facebook"==e.platform))&&(0,K.jsx)(y,{href:`https://${a.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,K.jsx)(w,{})}),a.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,K.jsx)(b,{href:`https://${a.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,K.jsx)($,{})})]}),(0,K.jsxs)(C,{children:["Copyright",(0,K.jsx)(k,{})," ",(new Date).getFullYear()," "," ",(0,K.jsx)(A,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var oe}},88564:(e,o,t)=>{t.d(o,{A:()=>N});var r=t(82483),i=t(42751),n=t(10448),a=t(1901),l=t(41235),d=t(41190);const s=d.Ay.div`
position: fixed;
bottom: ${e=>"share"==e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
visibility: ${e=>"share"==e.showPopup?"visible":"hidden"};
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
padding-bottom: calc(var(--app-vh, 1vh) * 10);
`,p=d.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,c=d.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,h=(d.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,d.Ay)(a.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),x=(0,d.Ay)(n.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,u=d.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,g=d.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,m=d.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,f=d.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,v=d.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,b=(0,d.Ay)(i.EcP)`
font-size: 24px;
color:#51C288;
`,y=d.Ay.div`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,w=(0,d.Ay)(i.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,j=d.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,$=d.Ay.div`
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

`,C=d.Ay.div`
width: 85%;
overflow: hidden;

`,A=d.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,k=(0,d.Ay)(i.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,z=(0,d.Ay)(l.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;var T=t(93376),L=t(99891),_=t(91965),S=t(56723);function N(e){let{showPopup:o,popupHandler:t,activeCategory:i}=e;const{restaurantName:n}=(0,T.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:n;(0,_.d4)((e=>{var o;return null===(o=e.restaurant)||void 0===o?void 0:o[l].activeLanguage}));(0,r.useEffect)((()=>{const e=()=>{t(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[d,N]=(0,r.useState)(!1);return(0,S.jsxs)(s,{showPopup:o,children:[(0,S.jsx)(x,{onClick:()=>{t(null)}}),(0,S.jsxs)(p,{children:[(0,S.jsx)(u,{children:"Share Category"}),(0,S.jsxs)(m,{children:[(0,S.jsxs)(f,{children:[(0,S.jsx)(v,{onClick:()=>(e=>{const o=window.location.origin+window.location.pathname,t=`https://api.whatsapp.com/send?text=${encodeURIComponent(o+"?categoryId="+e)}`;window.open(t,"_blank")})(i),children:(0,S.jsx)(b,{})}),(0,S.jsx)(j,{children:"Whatsapp"})]}),(0,S.jsxs)(f,{children:[(0,S.jsx)(y,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,S.jsx)(w,{})}),(0,S.jsx)(j,{children:"Instagram"})]})]}),(0,S.jsx)(g,{children:"Get Link"}),(0,S.jsxs)($,{children:[(0,S.jsx)(C,{children:(0,S.jsx)(A,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(i)})}),d?(0,S.jsx)(z,{}):(0,S.jsx)(k,{onClick:()=>(e=>{const o=window.location.origin+window.location.pathname;navigator.clipboard.writeText(o+"?categoryId="+e),N(!0),setTimeout((()=>{N(!1)}),4e3)})(i)})]})]}),(0,S.jsxs)(c,{children:["Copyright",(0,S.jsx)(h,{}),"2024 ",(0,S.jsx)(L.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}}}]);
//# sourceMappingURL=8831.9df240a9.chunk.js.map
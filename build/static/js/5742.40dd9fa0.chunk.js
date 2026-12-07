"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[5742],{18457:(e,t,o)=>{o.r(t),o.d(t,{default:()=>Ee});var i=o(82483),n=o(83279),r=o(41190),a=o(42751),l=o(22829);const d=r.Ay.div`
min-height: 100vh;
width: 100%;
position: relative;
background-color: ${e=>e.theme.backgroundColor};
font-family: ${e=>`${e.theme.font}, "Noto Kufi Arabic" !important`};
/* @media (min-width: 1024px) {
        width: 30%;
    } */
`,s=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
height: 100%;
position: relative;
padding-bottom: 70px;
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
bottom:20px;
right:20px;
width:40px;
height:40px;
background-color:${e=>e.theme.mainColor};
border-radius:50%;
display: flex;
align-items: center;
box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
justify-content: center;
color:white;
font-size: 25px;
cursor: pointer;
`,r.Ay.div`
position: fixed;
bottom:70px;
right:20px;
width:40px;
height:40px;
background-color:${e=>e.theme.mainColor};
border-radius:50%;
display: flex;
align-items: center;
box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
justify-content: center;
color:white;
font-size: 25px;
cursor: pointer;
`,r.Ay.div`
position: absolute;
left: -5px;
top:-5px;
width:20px;
height:20px;
border-radius: 50%;
font-size: 10px;
display: flex;
align-items: center;
justify-content: center;
box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.5);
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};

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
`;var p=o(99891),u=o(93376),h=o(91965),x=o(24192),g=o(50795),f=o(31088),m=o(85327),v=o(5677),w=o(38495),y=o(79111),b=o(65445),k=o(88564);const $=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,C=r.Ay.div`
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
  animation: ${$} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,j=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,A=r.Ay.div`
  display: flex;
  gap: 10px;
`,S=r.Ay.button`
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
`,_=r.Ay.button`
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

`;var P=o(56723);const z=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:n}=e;return(0,P.jsxs)(C,{showInstallPopup:n,children:[(0,P.jsxs)(j,{children:["Access ",(0,P.jsx)("b",{children:i})," anytime with one tap ",(0,P.jsx)("b",{children:"Install The App!"})]}),(0,P.jsxs)(A,{children:[(0,P.jsx)(S,{onClick:t,children:"Install"}),(0,P.jsx)(_,{onClick:o,children:"Dismiss"})]})]})};var I=o(34500),E=o(42978),T=o(15831),L=o(71481);const R=r.i7`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`,N=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin-top: 6px;
`,B=r.Ay.div`
  width: 94%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  background-color: ${e=>e.theme.BoxColor};
  border-radius: 14px;
  position: relative;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
`,F=r.Ay.div`
  border: 2px solid rgba(0, 0, 0, 0.08);
  border-left-color: ${e=>e.theme.mainColor||"#333"};
  border-radius: 50%;
  width: 18px;
  height: 18px;
  animation: ${R} 0.9s linear infinite;
`,U=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width: 91%;
  height: 15vh;
  min-height: 90px;
  max-height: 140px;
  border-radius: 10px;
  overflow: hidden;
  top: 8px;
  z-index: 2;
  background-color: ${e=>e.theme.categoryUnactive||e.theme.categoryUnActive};
`,O=r.Ay.div`
  position: relative;
  width: 100%;
  height: 15vh;
  min-height: 90px;
  max-height: 140px;
  overflow: hidden;
  margin-top: 8px;
  display: flex;
  justify-content: center;
  border-radius: 10px;
  cursor: pointer;
`,H=r.Ay.img`
  width: 90%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
  visibility: ${e=>e.$loaded?"visible":"hidden"};
`,V=r.Ay.div`
  width: 90%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  text-align: ${e=>e.$en?"left":"right"};
  position: relative;
  align-items: ${e=>e.$en?"flex-start":"flex-end"};
  gap: 4px;
  min-height: 52px;
  margin-top: 4px;
  margin-bottom: 4px;
  padding-bottom: 2px;
`,D=r.Ay.div`
  position: absolute;
  top: 6px;
  right: 6px;
  left: auto;
  bottom: auto;
  z-index: 4;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText};
  border-radius: 4px;
  line-height: 1.2;
`,q=r.Ay.span`
  font-size: ${e=>e.$fs||"12px"};
  font-weight: 500;
  color: ${e=>e.theme.BoxTextColor};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.35em;
  max-height: 2.7em;
  width: 100%;
  cursor: pointer;
`,M=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: ${e=>e.$en?"row":"row-reverse"};
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-top: 4px;
  padding-bottom: 6px;
`,K=r.Ay.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  justify-content: ${e=>e.$en?"flex-start":"flex-end"};
`,J=r.Ay.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 4px;
  align-items: baseline;
`,Q=r.Ay.span`
  color: ${e=>e.theme.BoxPriceColor};
  font-size: 12px;
  font-weight: ${e=>e.$discounted?400:600};
  word-spacing: 0;
  text-decoration: ${e=>e.$discounted?"line-through":"none"};
  opacity: ${e=>e.$discounted?.75:1};
`,W=r.Ay.span`
  color: ${e=>e.theme.BoxPriceColor};
  font-size: 11px;
  font-weight: 600;
  word-spacing: 0;
`,X=r.Ay.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`,Y=r.Ay.button`
  min-width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  z-index: 1;
`,Z=r.Ay.div`
  display: flex;
  align-items: center;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${e=>e.theme.mainColor};
`,G=r.Ay.button`
  width: 26px;
  height: 26px;
  border: none;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
`,ee=r.Ay.span`
  min-width: 22px;
  text-align: center;
  font-weight: 700;
  font-size: 11px;
  background: ${e=>e.theme.BoxColor};
  color: ${e=>e.theme.BoxTextColor};
  padding: 0 3px;
`,te=r.Ay.span`
  font-size: 9px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
`,oe=r.Ay.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  min-height: calc(100vh - 120px);
  max-width: 100%;
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  ${e=>e.$isRtl?"\n    flex-direction: row-reverse;\n  ":""}
`,ie=r.Ay.aside`
  width: 76px;
  min-width: 76px;
  flex-shrink: 0;
  border-right: none;
  border-left: ${e=>e.$isRtl?`1px solid ${e.theme.categoryUnActive||"#e5e7eb"}`:"none"};
  background: ${e=>e.theme.backgroundColor||"#f8f9fa"};
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 140px);
  position: sticky;
  top: 72px;
  align-self: flex-start;
  box-shadow: 1px 0 6px rgba(0, 0, 0, 0.04);
`,ne=r.Ay.div`
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  padding: 6px 4px 12px;
  -webkit-overflow-scrolling: touch;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,re=r.Ay.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 100%;
  padding: 8px 3px;
  margin-bottom: 3px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  background: ${e=>e.$active?`${e.theme.mainColor||"#2563eb"}18`:"transparent"};
  border-left: ${e=>e.$active?`3px solid ${e.theme.mainColor||"#2563eb"}`:"3px solid transparent"};
  color: ${e=>e.$active?e.theme.mainColor||e.theme.categoryActiveText||"#2563eb":e.theme.categoryUnactiveText||e.theme.BoxTextColor||e.theme.textColor||"#334155"};
  transition: background 0.2s, border-color 0.2s, transform 0.15s;

  &:active {
    transform: scale(0.97);
  }
`,ae=r.Ay.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  overflow: hidden;
  background: ${e=>e.$active?"rgba(255,255,255,0.25)":e.theme.categoryUnActive||"#f1f5f9"};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 80%;
    height: 80%;
    object-fit: fill;
  }
`,le=r.Ay.span`
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.2px;
  text-align: center;
  line-height: 1.2;
  max-width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
`,de=r.Ay.main`
  flex: 1;
  min-width: 0;
  padding: 8px 10px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,se=r.Ay.input`
  width: 100%;
  padding: 9px 12px;
  border-radius: 12px;
  border: 1px solid ${e=>e.theme.categoryUnActive||"#e5e7eb"};
  background: ${e=>e.theme.BoxColor||"#fff"};
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor||"#111"};
  font-size: 13px;
  outline: none;
  &::placeholder {
    opacity: 0.5;
  }
  &:focus {
    border-color: ${e=>e.theme.mainColor||"#2563eb"};
  }
`,ce=r.Ay.h2`
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor};
  text-align: ${e=>e.$isRtl?"right":"left"};
`,pe=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`,ue=(r.Ay.article`
  background: ${e=>e.theme.BoxColor||"#fff"};
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  position: relative;
  min-height: 0;
`,r.Ay.div`
  position: relative;
  width: 100%;
  height: 16vh;
  min-height: 110px;
  max-height: 180px;
  background: ${e=>e.theme.categoryUnActive||"#f1f5f9"};
  cursor: pointer;
  border-radius: 10px;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,r.Ay.div`
  position: absolute;
  top: 8px;
  ${e=>e.$isRtl?"left":"right"}: 8px;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 4px;
  max-width: 70%;
  justify-content: ${e=>e.$isRtl?"flex-start":"flex-end"};
  z-index: 2;
`,r.Ay.span`
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 8px;
  background: ${e=>"sale"===e.$variant?"#ef4444":e.theme.mainColor};
  color: #fff;
`,r.Ay.div`
  padding: 8px 8px 10px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: ${e=>e.$isRtl?"right":"left"};
`,r.Ay.h3`
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: ${e=>e.theme.BoxTextColor||e.theme.textColor};
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  cursor: pointer;
`,r.Ay.p`
  margin: 0;
  font-size: 11px;
  color: ${e=>e.theme.textColor};
  opacity: 0.75;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  flex-wrap: wrap;
  flex-direction: ${e=>e.$isRtl?"row-reverse":"row"};
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,r.Ay.span`
  font-size: 12px;
  text-decoration: line-through;
  opacity: 0.55;
`,r.Ay.span`
  font-size: 15px;
  font-weight: 800;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor};
`,r.Ay.button`
  min-width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  z-index: 1;
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 0;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid ${e=>e.theme.mainColor};
  z-index: 1;
`,r.Ay.button`
  width: 32px;
  height: 32px;
  border: none;
  background: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`,r.Ay.span`
  min-width: 28px;
  text-align: center;
  font-weight: 700;
  font-size: 14px;
  background: ${e=>e.theme.BoxColor||"#fff"};
  color: ${e=>e.theme.BoxTextColor||"#111"};
  padding: 0 4px;
`,r.Ay.div`
  font-size: 11px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  padding: 6px 0;
`,r.Ay.div`
  display: flex;
  justify-content: center;
  padding: 24px;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`),he=r.Ay.section`
  margin-bottom: 20px;
`;var xe=o(73422),ge=o(34304),fe=o.n(ge),me=o(18907),ve=o(86001),we=o(88282),ye=o(42186),be=o(81926),ke=o(64825),$e=o(58821),Ce=o(2200),je=o(35979);const Ae=function(e){var t,o,n,r;let{plate:a,activeCategoryId:l,categories:d,restaurantName:s,restaurant:c,features:u}=e;const x=(0,h.wA)(),[g,f]=(0,p.ok)(),m=(0,ye.jE)(),[v,w]=(0,i.useState)(!1),y=(0,h.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[s])||void 0===o?void 0:o.activeLanguage)||"en"})),b="en"===y,k=(0,h.d4)((e=>{var t;return(null===(t=e.cart)||void 0===t?void 0:t[s])||[]})),$="all-items"===l?a.category_id:l,C=d.find((e=>String(e.id)===String($)));let j=0;j=C&&0===parseFloat(C.discount||0)?parseFloat(a.discount||0):C?parseFloat(C.discount||0):parseFloat(a.discount||0);const A=(0,Ce.Q)(null===c||void 0===c?void 0:c.currency),S=(0,je.Ah)(a,d),_=S||Boolean(null===a||void 0===a?void 0:a.out_of_stock)||1===Number(null===a||void 0===a?void 0:a.out_of_stock),z=null!==(t=null===(o=a.images)||void 0===o?void 0:o.findIndex((e=>e.id===a.new_cover_id)))&&void 0!==t?t:-1,I=z>=0&&(null===(n=a.images)||void 0===n||null===(r=n[z])||void 0===r?void 0:r.url),E=null!==c&&void 0!==c&&c.logoURL?(0,$e.V)(c.logoURL):"",T=I?(0,$e.V)(a.images[z].url):E,R=(0,ke.L$)(null===a||void 0===a?void 0:a.form_json,null===C||void 0===C?void 0:C.form_json),oe=parseFloat((null===a||void 0===a?void 0:a.en_price)||"0"),ie=oe*(1-j/100),ne=k.find((e=>String(e.id)===String(a.id)&&(!e.formData||0===Object.keys(e.formData).length))),re=(null===ne||void 0===ne?void 0:ne.quantity)||0,ae=!1!==(null===u||void 0===u?void 0:u.cart);(0,i.useEffect)((()=>{T||w(!0)}),[T]);const le=(0,i.useCallback)((()=>{if(T&&!v)return;const e=new URLSearchParams(g);if(e.set("productId",a.id),"all-items"===l?e.set("categoryId","all-items"):l&&e.set("categoryId",String(l)),f(e),window.history.pushState({},"",`?${e.toString()}`),document.body.style.overflow="hidden",null!==c&&void 0!==c&&c.id&&null!==a&&void 0!==a&&a.id){var t,o;const e="all-items"===l?a.category_id:l;(0,be.trackItemView)(c.id,a.id,e,(null===c||void 0===c||null===(t=c.branches)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.id)||null)}}),[a,l,g,f,c,v,T]),de=(0,i.useCallback)((()=>{null!==a&&void 0!==a&&a.id&&m.prefetchQuery({queryKey:(0,we.Nb)(a.id),queryFn:()=>(0,we.oo)(a.id),staleTime:3e5})}),[null===a||void 0===a?void 0:a.id,m]),se="en"===y?a.en_name:a.ar_name,ce=null!==c&&void 0!==c&&c.font_size&&String(c.font_size).trim()?c.font_size:"12px",pe=!fe().isEmpty(a.en_price),ue=0!==j;return(0,P.jsx)(N,{children:(0,P.jsxs)(B,{children:[!v&&T&&(0,P.jsx)(U,{children:(0,P.jsx)(F,{})}),(0,P.jsxs)(O,{onClick:le,onMouseEnter:de,onTouchStart:de,children:[a.new&&(0,P.jsx)(D,{children:"en"===y?"NEW !":"! \u062c\u062f\u064a\u062f"}),T&&(0,P.jsx)(H,{src:T,alt:se,loading:"lazy",$loaded:v,onLoad:()=>w(!0),onError:()=>w(!0)})]}),(0,P.jsxs)(V,{$en:b,children:[(0,P.jsx)(q,{$fs:ce,onClick:()=>v&&le(),children:se}),(pe||ae||S)&&(0,P.jsxs)(M,{$en:b,children:[(0,P.jsx)(K,{$en:b,children:pe&&(0,P.jsxs)(J,{children:[(0,P.jsx)(Q,{$discounted:ue,children:(0,me.T)(oe,A)}),ue&&(0,P.jsx)(W,{children:(0,me.T)(ie,A)})]})}),(ae||S)&&(0,P.jsx)(X,{children:_?(0,P.jsx)(te,{children:S?(0,je.YO)(y):"en"===y?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631"}):re>0?(0,P.jsxs)(Z,{children:[(0,P.jsx)(G,{type:"button",onClick:e=>{null===e||void 0===e||e.stopPropagation(),ne&&(ne.quantity<=1?x((0,ve.dt)(s,ne.uniqueId)):x((0,ve.v)(s,ne.uniqueId,ne.quantity-1)))},children:"\u2212"}),(0,P.jsx)(ee,{children:re}),(0,P.jsx)(G,{type:"button",onClick:e=>{null===e||void 0===e||e.stopPropagation(),ne&&x((0,ve.v)(s,ne.uniqueId,ne.quantity+1))},children:"+"})]}):(0,P.jsx)(Y,{type:"button",onClick:e=>{if(null===e||void 0===e||e.stopPropagation(),null===e||void 0===e||e.preventDefault(),ae&&!_)if(R)le();else{if(x((0,ve.bE)(s,a,1,{},ie,"")),null!==c&&void 0!==c&&c.id&&null!==a&&void 0!==a&&a.id){var t,o;const e="all-items"===l?a.category_id:l;(0,be.trackAddToCart)(c.id,a.id,e,1,(null===c||void 0===c||null===(t=c.branches)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.id)||null)}xe.oR.success("en"===y?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")}},onMouseDown:e=>e.stopPropagation(),title:"en"===y?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,P.jsx)(L._xK,{size:11})})})]})]})]})})};var Se=o(9328),_e=o(32415),Pe=o(27470);function ze(e){var t;let{categories:o,activeCategory:n,onCategoryChange:r,searchText:a,setSearchText:l,menu:d,showPopup:s}=e;const{restaurantName:c}=(0,u.g)(),p=window.location.hostname.split(".")[0],x="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:c,g=(0,h.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]})),f=(0,h.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[x])||void 0===o?void 0:o.activeLanguage)||"en"})),m="ar"===f;let v={};try{v="string"===typeof(null===g||void 0===g?void 0:g.features)?JSON.parse(g.features||"{}"):(null===g||void 0===g?void 0:g.features)||{}}catch(U){v={}}const w="all-items"===n,y=n&&!w?String(n):null,{data:b,fetchNextPage:k,hasNextPage:$,isFetchingNextPage:C}=(0,Se.w)(y),{data:j,fetchNextPage:A,hasNextPage:S,isFetchingNextPage:_}=(0,_e.u)(w?null===g||void 0===g?void 0:g.id:null),z=(null===j||void 0===j||null===(t=j.pages)||void 0===t?void 0:t.flat())||[],I=(0,i.useMemo)((()=>{var e,t;if(w)return[];const o=(a||"").toLowerCase();return(null===b||void 0===b||null===(e=b.pages)||void 0===e||null===(t=e.flat())||void 0===t?void 0:t.filter((e=>{if(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))return!1;return(e["en"===f?"en_name":"ar_name"]||"").toLowerCase().includes(o)})))||[]}),[b,a,f,w]),E=(0,i.useMemo)((()=>{if(!w)return[];const e=(a||"").toLowerCase();return(o||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((t=>{const o=z.filter((o=>{if(Boolean(null===o||void 0===o?void 0:o.hide)||1===Number(null===o||void 0===o?void 0:o.hide))return!1;if(String(o.category_id)!==String(t.id))return!1;const i=o["en"===f?"en_name":"ar_name"]||"";return!e||i.toLowerCase().includes(e)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:t,items:o}})).filter((e=>e.items.length>0))}),[w,z,o,a,f]),T=(0,i.useRef)(),R=(0,i.useRef)();(0,i.useEffect)((()=>{if(w)return;const e=new IntersectionObserver((e=>{var t;null!==(t=e[0])&&void 0!==t&&t.isIntersecting&&$&&!C&&k()}),{threshold:.1});return T.current&&e.observe(T.current),()=>{T.current&&e.unobserve(T.current)}}),[$,C,k,w]),(0,i.useEffect)((()=>{if(!w)return;const e=new IntersectionObserver((e=>{var t;null!==(t=e[0])&&void 0!==t&&t.isIntersecting&&S&&!_&&A()}),{threshold:.15});return R.current&&e.observe(R.current),()=>{R.current&&e.unobserve(R.current)}}),[w,S,_,A]);const N=o.find((e=>String(e.id)===String(n))),B=N&&("en"===f?N.en_category:N.ar_category),F="en"===f?"Search menu\u2026":"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u2026";return(0,P.jsxs)(oe,{$isRtl:m,children:[(0,P.jsx)(ie,{$isRtl:m,children:(0,P.jsx)(ne,{children:(o||[]).map((e=>{const t="en"===f?e.en_category:e.ar_category,o=String(e.id)===String(n),i=e.image_url?(0,$e.V)(e.image_url):null;return(0,P.jsxs)(re,{type:"button",$active:o,onClick:()=>r(e.id),children:[(0,P.jsx)(ae,{$active:o,children:i?(0,P.jsx)("img",{src:i,alt:""}):(0,P.jsx)(L.svy,{size:18,style:{opacity:.6}})}),(0,P.jsxs)(le,{children:[t,(0,je.$1)(e)&&(0,P.jsx)(Pe.MV,{lang:f,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})]},e.id)}))})}),(0,P.jsxs)(de,{children:[(0,P.jsx)(se,{type:"search",placeholder:F,value:a,onChange:e=>l(e.target.value),dir:m?"rtl":"ltr"}),!w&&(0,P.jsxs)(P.Fragment,{children:[B&&(0,P.jsx)(ce,{$isRtl:m,children:B}),(0,P.jsxs)(pe,{children:[I.map((e=>(0,P.jsx)(Ae,{plate:e,activeCategoryId:n,categories:o,restaurantName:x,restaurant:g,features:v},e.id))),b&&!a&&0===I.length&&(0,je.$1)(N)&&(0,P.jsx)(Pe.nE,{lang:f})]}),(0,P.jsx)("div",{ref:T,style:{height:24}}),C&&(0,P.jsx)(ue,{children:"en"===f?"Loading\u2026":"\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026"})]}),w&&E.map((e=>(0,P.jsxs)(he,{children:[(0,P.jsx)(ce,{$isRtl:m,children:"en"===f?e.category.en_category:e.category.ar_category}),(0,P.jsx)(pe,{children:e.items.map((e=>(0,P.jsx)(Ae,{plate:e,activeCategoryId:"all-items",categories:o,restaurantName:x,restaurant:g,features:v},e.id)))})]},e.category.id))),w&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("div",{ref:R,style:{height:32}}),_&&(0,P.jsx)(ue,{children:"en"===f?"Loading\u2026":"\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026"})]})]})]})}var Ie=o(92733);function Ee(){var e,t;const[o,r]=(0,p.ok)(),a=o.get("productId"),l=o.get("categoryId"),$=o.get("page"),[C,j]=(0,i.useState)(!1),{restaurantName:A}=(0,u.g)(),S=window.location.hostname.split(".")[0],_="menugic"!==S&&"localhost"!==S&&"www"!==S&&"api"!==S&&"staging-api"!==S?S:A,L=(0,h.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[_]})),R=(0,h.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[_])||void 0===o?void 0:o.activeLanguage)||"en"}));let N={};try{N=JSON.parse((null===L||void 0===L?void 0:L.features)||"{}")}catch(ge){N={}}(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===R?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[R]);const B=1===Number(null===L||void 0===L?void 0:L.template_id)&&(!0===(null===L||void 0===L?void 0:L.show_all_items_category)||1===(null===L||void 0===L?void 0:L.show_all_items_category)||"1"===(null===L||void 0===L?void 0:L.show_all_items_category)),F={id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999,image_url:(null===L||void 0===L?void 0:L.logoURL)||(null===L||void 0===L?void 0:L.cover_url)||null},U=[...(null===L||void 0===L?void 0:L.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),O=B?[F,...U]:U,H=function(){var e;let t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;const i=null===(e=O[0])||void 0===e?void 0:e.id,n=null!==t&&void 0!==t?t:i;if(!n)return;pe(n),ne("menu"),Q("");const a=new URLSearchParams(o);a.set("categoryId",String(n)),r(a),window.scrollTo({top:0,behavior:"smooth"})},V=()=>{var e;ne("menu");const t=null===O||void 0===O||null===(e=O[0])||void 0===e?void 0:e.id;if(t){pe(t),Q("");const e=new URLSearchParams(o);e.set("categoryId",String(t)),r(e),window.scrollTo({top:0,behavior:"smooth"})}},D=()=>{window.history.pushState({},""),ue("feedback")},q=()=>{window.history.pushState({},""),ue("contactForm")},[M,K]=(0,i.useState)(null),[J,Q]=(0,i.useState)("");(0,i.useEffect)((()=>{if(!J||J.length<2||null===L||void 0===L||!L.id)return;const e=setTimeout((()=>{(0,be.trackSearch)(L.id,J)}),1500);return()=>clearTimeout(e)}),[J,null===L||void 0===L?void 0:L.id]);const[W,X]=(0,i.useState)(null),[Y,Z]=(0,i.useState)(null),[G,ee]=(0,i.useState)(!0),[te,oe]=(0,i.useState)(0),[ie,ne]=(0,i.useState)("menu"),re=(0,i.useRef)(ie),ae=(0,i.useRef)(M),le=(0,i.useRef)(W),[de]=(0,i.useState)(0),[se]=(0,i.useState)(null),[ce,pe]=(0,i.useState)(l||null),ue=e=>{document.body.style.overflow=null==e?"auto":"hidden",K(e)};(0,i.useEffect)((()=>{const e=e=>{e.preventDefault(),Z(e),ee(!0)};return window.addEventListener("beforeinstallprompt",e),()=>window.removeEventListener("beforeinstallprompt",e)}),[]),(0,i.useEffect)((()=>{if(null!==L&&void 0!==L&&L.id){var e,t;const o=(null===L||void 0===L||null===(e=L.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,be.trackVisit)(L.id,o),(0,be.trackPageView)(L.id,o)}}),[null===L||void 0===L?void 0:L.id]),(0,i.useEffect)((()=>{const e=o.get("popup");if("feedback"===e||"contactForm"===e){ue(e);const t=new URLSearchParams(o);t.delete("popup"),r(t,{replace:!0})}}),[]);if((0,i.useEffect)((()=>{l&&(pe(l),ne("menu"))}),[l]),(0,i.useEffect)((()=>{var e;if(null===L||void 0===L||!L.id)return;if(l)return;if(ce)return;const t=null===O||void 0===O||null===(e=O[0])||void 0===e?void 0:e.id;if(!t)return;pe(t),Q("");const i=new URLSearchParams(o);i.set("categoryId",String(t)),r(i),window.scrollTo({top:0,behavior:"smooth"})}),[null===L||void 0===L?void 0:L.id,l,ce,O,o,r]),(0,i.useEffect)((()=>{!a&&!l||!M||"feedback"!==M&&"contactForm"!==M||ue(null)}),[a,l]),(0,i.useEffect)((()=>{re.current!==ie&&("menu"!==ie||l||a||$||window.history.pushState({viewMode:"menu"},"",window.location.href),re.current=ie)}),[ie,l,a,$]),(0,i.useEffect)((()=>{ae.current!==M&&(M&&window.history.pushState({popup:M},"",window.location.href),ae.current=M)}),[M]),(0,i.useEffect)((()=>{le.current!==W&&(W&&(ue(null),window.history.pushState({sidebar:!0},"",window.location.href)),le.current=W)}),[W]),(0,i.useEffect)((()=>{const e=()=>{const e=new URLSearchParams(window.location.search);j(null!==e.get("productId"))};e();const t=window.history.pushState,o=window.history.replaceState;return window.history.pushState=function(){for(var o=arguments.length,i=new Array(o),n=0;n<o;n++)i[n]=arguments[n];t.apply(window.history,i),setTimeout(e,0)},window.history.replaceState=function(){for(var t=arguments.length,i=new Array(t),n=0;n<t;n++)i[n]=arguments[n];o.apply(window.history,i),setTimeout(e,0)},window.addEventListener("popstate",e),()=>{window.history.pushState=t,window.history.replaceState=o,window.removeEventListener("popstate",e)}}),[o]),(0,i.useEffect)((()=>{const e=e=>{const t=new URLSearchParams(window.location.search),o=t.get("productId"),i=t.get("categoryId"),n=t.get("page");W?X(!1):M?ue(null):o||n||i||(ne("menu"),pe(null),Q(""))};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[M,W]),!L)return null;const he=(null===L||void 0===L?void 0:L.sliderImages)||[],xe=(!0===(null===L||void 0===L?void 0:L.show_slider_image)||1===(null===L||void 0===L?void 0:L.show_slider_image)||"1"===(null===L||void 0===L?void 0:L.show_slider_image))&&he.length>0;return(0,P.jsxs)(d,{id:"wrapper",children:[(0,P.jsx)(n.Z,{restaurant:L,activeLanguage:R}),(0,P.jsx)(I.A,{onProductsClick:()=>{V()},onSocialMediaClick:()=>{V()},onBranchesClick:()=>{window.history.pushState({},""),ue("location")},onContactFormClick:q,onFeedbackClick:D,onAboutClick:!1!==(null===L||void 0===L?void 0:L.show_about_us)?()=>{window.history.pushState({},""),ue("about")}:void 0,onOrderClick:()=>{var e;null!==(e=N)&&void 0!==e&&e.cart&&ue("cart")},onHomeClick:void 0,onCategoryClick:e=>{H(e)},onContactClick:q,categories:O,activeCategory:ce,setshowSidebar:X,showSidebar:W,popupHandler:ue,isProductDetailsOpen:C||"about"===M}),xe&&(0,P.jsx)(Ie.A,{images:he,activeLanguage:R,variant:"theme1"}),(0,P.jsxs)(s,{onClick:()=>{null!=M&&ue(null)},children:[(0,P.jsx)(c,{showPopup:M}),ce&&O.length>0&&(0,P.jsx)(ze,{categories:O,activeCategory:ce,onCategoryChange:e=>{pe(e);const t=new URLSearchParams(o);t.set("categoryId",String(e)),r(t)},searchText:J,setSearchText:Q,menu:(null===L||void 0===L?void 0:L.categories)||[],showPopup:M})]}),(0,P.jsx)(x.A,{restaurant:L,showPopup:M,popupHandler:ue}),(null===(e=N)||void 0===e?void 0:e.cart)&&(0,P.jsx)(g.A,{restaurant:L,showPopup:M,popupHandler:ue}),(0,P.jsx)(k.A,{showPopup:M,popupHandler:ue,activeCategory:ce}),(0,P.jsx)(m.A,{restaurant:L,showPopup:M,popupHandler:ue}),(0,P.jsx)(f.A,{restaurant:L,showPopup:M,popupHandler:ue,isPage:!1}),(0,P.jsx)(v.A,{restaurant:L,showPopup:M,popupHandler:ue,isPage:!1}),(0,P.jsx)(w.A,{showPopup:M,popupHandler:ue}),(0,P.jsx)(y.A,{categories:O,activeCategory:ce,setactiveCategory:pe,setshowSidebar:X,showSidebar:W,setcarouselPosition:oe,onHomeClick:V,onCategoryClick:e=>{H(e)},onFeedbackClick:D,onContactClick:q,onBranchesClick:()=>{window.history.pushState({},""),ue("location")},branches:(null===L||void 0===L?void 0:L.branches)||[]}),a&&(0,P.jsx)(b.A,{productId:a,searchParams:o,setSearchParams:r}),(null===(t=N)||void 0===t?void 0:t.install_app)&&(0,P.jsx)(z,{showInstallPopup:G,onInstall:async()=>{Y&&(Y.prompt(),await Y.userChoice,Z(null),ee(!1))},restaurantName:_,onDismiss:()=>ee(!1)}),(0,P.jsx)(E.A,{isProductDetailsOpen:C||"about"===M,activeView:"products",showPopup:M,onHomeClick:V,hideHome:!0,onCategoriesClick:()=>{V()},onCartClick:()=>{var e;null!==(e=N)&&void 0!==e&&e.cart&&ue("cart")},onBranchesClick:()=>{window.history.pushState({},""),ue("location")},onContactClick:q,onFeedbackClick:D,restaurantName:_,branches:(null===L||void 0===L?void 0:L.branches)||[]}),(0,P.jsx)(T.A,{trigger:de,sourceElement:se,onComplete:()=>{}})]})}},64825:(e,t,o)=>{o.d(t,{L$:()=>l,T3:()=>a});var i=o(73556),n=o(28471);function r(e,t){const o=(0,i.xC)(e);if("v2"===o.kind&&(0,i.nS)(o.data))return{source:"product",parsed:o};if("legacy"===o.kind&&(0,n.VN)(o.data)){const e=(0,n.Oz)(o.data);return(0,i.nS)(e)?{source:"product",parsed:{kind:"v2",data:e}}:{source:"product",parsed:o}}"v2"===o.kind&&(0,i.nS)(o.data);const r=(0,i.xC)(t);if("v2"===r.kind&&(0,i.nS)(r.data))return{source:"category",parsed:r};if("legacy"===r.kind&&(0,n.VN)(r.data)){const e=(0,n.Oz)(r.data);return(0,i.nS)(e)?{source:"category",parsed:{kind:"v2",data:e}}:{source:"category",parsed:r}}return"v2"===o.kind||"legacy"===o.kind?{source:"product",parsed:o}:"v2"===r.kind||"legacy"===r.kind?{source:"category",parsed:r}:{source:"none",parsed:{kind:"v2",data:(0,i.yu)()}}}function a(e,t){const{parsed:o}=r(e,t);if("v2"===o.kind)return{mode:"v2",options:o.data};if("legacy"===o.kind){const e=(0,n.Oz)(o.data);if((0,i.nS)(e))return{mode:"v2",options:e};if((0,n.VN)(o.data))return{mode:"legacy",legacyForm:o.data}}return{mode:"v2",options:(0,i.yu)()}}function l(e,t){const{parsed:o}=r(e,t);if("v2"===o.kind)return(0,i.nS)(o.data);if("legacy"===o.kind){const e=(0,n.Oz)(o.data);return!!(0,i.nS)(e)||(0,n.VN)(o.data)}return!1}}}]);
//# sourceMappingURL=5742.40dd9fa0.chunk.js.map
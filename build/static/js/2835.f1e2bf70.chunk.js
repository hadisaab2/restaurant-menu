"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[2835],{50588:(e,t,o)=>{o.r(t),o.d(t,{default:()=>Ha});var i=o(88094),n=o(69536),r=o(16750),a=o(19366),l=o(38924);const s=r.Ay.div`
min-height: 100vh;
width: 100%;
background-color: ${e=>e.theme.backgroundColor};
font-family: ${e=>`${e.theme.font}, "Noto Kufi Arabic" !important`};
/* @media (min-width: 1024px) {
        width: 30%;
    } */
`,d=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
height: 100%;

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
`;var p=o(92667);const u=r.Ay.div`
width: 100%;
display: flex;
flex-direction: column;
align-items: center;
`,h=(r.Ay.div`
width: 90%;
display: flex;
align-items: flex-start;
flex-direction: column;
margin-top: 8px;
margin-bottom: 8px;
font-weight: 600;
color:${e=>e.theme.textColor}
`,r.Ay.div`
font-size: 27px;


`,r.Ay.div`
width: 90%;
display: flex;
align-items: center;
margin-top: 16px;
color:${e=>e.theme.searchTextColor};
height: 40px;
border-radius: 10px;
overflow: hidden;
position: relative;
flex-direction: row;
gap:5px

`),x=r.Ay.div`
width: 90%;
display: flex;
align-items: center;
color:${e=>e.theme.searchTextColor};
height: 40px;
border-radius: 10px;
overflow: hidden;
position: relative;

`,g=r.Ay.input`
width: 100%;
height:100%;
background-color: ${e=>e.theme.searchbackground};
border: 0;
outline: none;
padding-left: ${e=>"en"==e.activeLanguage?"30px":"0px"};
padding-right: ${e=>"en"==e.activeLanguage?"0px":"30px"};
color:${e=>e.theme.searchTextColor};
&::placeholder{
    color:${e=>e.theme.searchTextColor};
    opacity: 0.5;
}

`,m=(0,r.Ay)(p.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};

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
font-size: 14px;
padding-left: 10px;
padding-right: 10px;
border-radius: 10px;
font-weight: 300;
gap:5px;
flex-direction: row;
display: flex;
align-items:center;
justify-content: center;
background-color:${e=>e.theme.searchbackground};
color:${e=>e.theme.searchTextColor};
`),v=(0,r.Ay)(l.LZ_)`
color:${e=>e.theme.searchTextColor};
font-size: 14px;


`;var y=o(90414),b=o(23373),w=o(31894);const j=12,C=10,$=4.2;function A(e,t){return function(e){return String(e||"").trim().split(/\s+/).filter(Boolean)}(e).reduce(((e,o)=>Math.max(e,t(o)||0)),0)}function k(e){const t=Array.from(String(e||"").trim()).find((e=>/[\p{L}\p{N}]/u.test(e)));return t?t.toLocaleUpperCase():""}let z;const S=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,_=r.Ay.div`
  overflow-x: scroll;
  overflow-y: hidden;
  width: 90%;
  display: flex;
  align-items: center;
  position:relative;
  justify-content: center;
  flex-direction: column;
  /* Room for the pill shadow and the focus ring, which the scroll box would clip. */
  padding: 4px 0 6px;
  /* Hide scrollbar in WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar in Firefox */
  scrollbar-width: none;
  -ms-overflow-style: none; /* Hide scrollbar in IE and Edge */
`,T=r.Ay.div`
  display: flex;
  flex-direction: row;
  height: ${104}px;
  width: 100%;
`,L=r.Ay.div`
  /* About 4 cards across the row; the peek of the next one shows that the row scrolls. */
  min-width: calc(100% / ${$});
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  transition:all 0.2s ease-in-out;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  color:${e=>e.categoryId==e.activeCategory?e.theme.categoryactive:e.theme.categoryunactive};
  font-size: 14px;
  &:focus-visible > div {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`,I=r.Ay.div`
  /* Same width for every card, with an even 6px gap between cards. */
  width: calc(100% - 6px);
  /* Wide screens: a card, not a banner. */
  max-width: 200px;
  height: ${104}px;
  box-sizing: border-box;
  padding: 10px 3px;
  border-radius: ${16}px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  gap: 6px;
  background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
  transition: 0.2s all ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?"white":"black"};
`,P=r.Ay.div`
flex: none;
width:${42}px;
height:${42}px;
border-radius: ${12}px;
display: flex;
align-items: center;
justify-content: center;
overflow: hidden;
background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveIcon:e.theme.categoryUnactiveIcon};
transition: 0.2s all ease-in-out;
`,E=r.Ay.img`
width:20px;
height:20px;
object-fit: contain;
`,N=r.Ay.span`
  font-size: 18px;
  font-weight: 600;
  line-height: 1;
  user-select: none;
  color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActive||e.theme.categoryActiveText||e.theme.categoryactivetext||"#fff":e.theme.categoryUnActive||e.theme.categoryUnactiveText||e.theme.categoryunactivetext||"#333"};
`,F=r.Ay.div`
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: ${36}px;
  overflow: hidden;
`,D=r.Ay.span`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  width: 100%;
  text-align: center;
  white-space: normal;
  /* Never split a word: it stays whole or moves whole to the next line. */
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
  font-size: ${j}px;
  line-height: ${e=>"ar"===e.$lang?1.45:1.25};
  color: ${e=>e.categoryId==e.activeCategory?e.theme.categoryActiveText||e.theme.categoryactivetext:e.theme.categoryUnactiveText||e.theme.categoryunactivetext||e.theme.textColor||"#333"};
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,B=(0,r.Ay)(w.NaI)`
position: absolute;
font-size: 22px;
inset-inline-end: 0px;
cursor: pointer;
[dir="rtl"] & { transform: scaleX(-1); }
color:${e=>e.theme.textColor};
@media (min-width: 1024px) {
        inset-inline-end: 20px;
    }
`,M=(0,r.Ay)(w.NaI)`
position: absolute;
font-size: 22px;
inset-inline-start: 0px;
cursor: pointer;
color:${e=>e.theme.textColor};
transform: scaleX(-1);
[dir="rtl"] & { transform: none; }
@media (min-width: 1024px) {
        inset-inline-start: 20px;
    }
`;var R=o(1202),U=o(42496),O=o(81565),W=o(50474),q=o(15678);function H(e){let{name:t,activeLanguage:o,activeCategory:n,categoryId:r,children:a}=e;const l=(0,i.useRef)(null),[s,d]=(0,i.useState)(j);return(0,i.useLayoutEffect)((()=>{const e=l.current;if(!e)return;let o=0,i=!0;const n=()=>{if(!i)return;const o=e.clientWidth;if(!o)return;const n=window.getComputedStyle(e),r=`${n.fontStyle} ${n.fontWeight} ${j}px ${n.fontFamily}`;d(function(e,t){let o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:j,i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:C;if(!(e>0)||!(t>0)||e<=t)return o;const n=Math.floor(o*t/e*4)/4;return Math.max(i,Math.min(o,n))}(A(t,(e=>function(e,t){if(!e)return 0;try{return void 0===z&&(z="undefined"!==typeof document&&document.createElement("canvas").getContext("2d")||null),z?(z.font=t,z.measureText(e).width):0}catch(o){return 0}}(e,r))),o-1))},r=()=>{cancelAnimationFrame(o),o=requestAnimationFrame(n)};return n(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(r).catch((()=>{})),window.addEventListener("resize",r),()=>{i=!1,cancelAnimationFrame(o),window.removeEventListener("resize",r)}}),[t,o]),(0,q.jsxs)(D,{ref:l,activeCategory:n,categoryId:r,$lang:o,style:s!==j?{fontSize:`${s}px`}:void 0,children:[t,a]})}function V(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,b.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d]})),u=(null===t||void 0===t?void 0:t.length)>Math.floor($),h=Math.max(0,((null===t||void 0===t?void 0:t.length)||0)-Math.floor($)),x=(e,t)=>{(0,R.c)(e),n(e),a(t)},g=(0,i.useRef)([]);(0,i.useEffect)((()=>{g.current=g.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{g.current[r]&&g.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]);return(0,q.jsxs)(S,{children:[u&&r>=1&&(0,q.jsx)(M,{onClick:()=>{r>0&&a(r-1)}}),(0,q.jsx)(_,{children:(0,q.jsx)(T,{carouselPosition:r,children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>{const i="en"==c?e.en_category||e.ar_category:e.ar_category||e.en_category,n=(e=>e.image_url?(0,W.V)(e.image_url):e.isAllItems&&null!==p&&void 0!==p&&p.logoURL?`https://storage.googleapis.com/menugic-images/${p.logoURL}`:e.isAllItems&&null!==p&&void 0!==p&&p.cover_url?`https://storage.googleapis.com/menugic-images/${p.cover_url}`:"")(e),r=e.id==o;return(0,q.jsx)(L,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>x(e.id,t),onKeyDown:o=>((e,t,o)=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),x(t,o))})(o,e.id,t),role:"button",tabIndex:0,"aria-pressed":r,"aria-label":i,title:i,"data-category-pill":"",ref:e=>g.current[t]=e,children:(0,q.jsxs)(I,{activeCategory:o,categoryId:e.id,children:[(0,q.jsx)(P,{activeCategory:o,categoryId:e.id,children:n?(0,q.jsx)(E,{src:n,alt:""}):(0,q.jsx)(N,{"aria-hidden":"true",activeCategory:o,categoryId:e.id,children:k(i)})}),(0,q.jsx)(F,{children:(0,q.jsx)(H,{name:i,activeLanguage:c,activeCategory:o,categoryId:e.id,children:(0,U.$1)(e)&&(0,q.jsx)(O.MV,{lang:c,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})})})]})},e.id)}))})}),u&&(0,q.jsx)(B,{onClick:()=>{r<h&&a(r+1)}})]})}const Y=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
width: 100%;
margin-top: 20px;
position: relative;
`,J=r.Ay.div`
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
`,X=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  height: 100%;
  transition: transform 0.3s ease-in-out;
  width: 100%;

`,K=r.Ay.div`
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
  margin-inline-start: ${e=>0!=e.index&&"8px"};

`,Q=r.Ay.div`
  height:100%;
  width: 100%;

  border-radius: 50px;
  padding-left: 10px; /* Add padding to left and right */
  padding-right: 10px; /* Add padding to left and right */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color:${e=>e.categoryId==e.activeCategory?e.theme.categoryActive:e.theme.categoryUnActive};
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1);
  transition: 0.2s all ease-in-out;
  color:${e=>e.categoryId==e.activeCategory?"white":"black"};//edit thiss
`,Z=(r.Ay.div`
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

`),G=r.Ay.span`

    text-align: center;
    /* One line, and never split a word: the chip grows to fit its name. */
    white-space: nowrap;
    overflow-wrap: normal;
    word-break: normal;
    font-size: 12px;
  user-select: none !important;
  -webkit-user-select: none !important;  /* For Safari (iOS) */
  -moz-user-select: none !important;     /* For Firefox */
  -ms-user-select: none !important;      /* For Internet Explorer */
`,ee=(0,r.Ay)(w.NaI)`
position: absolute;
font-size: 22px;
inset-inline-end: 0px;
[dir="rtl"] & { transform: scaleX(-1); }
color:${e=>e.theme.textColor};
`;function te(e){let{categories:t,activeCategory:o,setactiveCategory:n,carouselPosition:r,setcarouselPosition:a}=e;const{restaurantName:l}=(0,b.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:l,c=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage})),p=(0,i.useRef)([]);return(0,i.useEffect)((()=>{p.current=p.current.slice(0,t.length)}),[t.length]),(0,i.useEffect)((()=>{p.current[r]&&p.current[r].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})}),[r]),(0,q.jsxs)(Y,{children:[(0,q.jsx)(J,{children:(0,q.jsx)(X,{children:null===t||void 0===t?void 0:t.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,q.jsx)(K,{activeLanuguage:c,activeCategory:o,categoryId:e.id,onClick:()=>((e,t)=>{(0,R.c)(e),n(e),a(t)})(e.id,t),index:t,ref:e=>p.current[t]=e,children:(0,q.jsx)(Q,{activeCategory:o,categoryId:e.id,children:(0,q.jsx)(Z,{children:(0,q.jsxs)(G,{activeCategory:o,categoryId:e.id,children:["en"===c?e.en_category||e.ar_category:e.ar_category||e.en_category,(0,U.$1)(e)&&(0,q.jsx)(O.MV,{lang:c,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})})})},e.id)))})}),(null===t||void 0===t?void 0:t.length)>4&&(0,q.jsx)(ee,{onClick:()=>{r<t.length-4&&a(r+1)}})]})}function oe(e){let{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}=e;const{restaurantName:a}=(0,b.g)(),l=window.location.hostname.split(".")[0],s="menugic"!==l&&"localhost"!==l&&"www"!==l&&"api"!==l&&"staging-api"!==l?l:a,d=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[s]}));return(0,q.jsxs)(q.Fragment,{children:["vertical-category"==d.category_type&&(0,q.jsx)(V,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r}),"horizantal-withoutIcon"==d.category_type&&(0,q.jsx)(te,{categories:t,activeCategory:o,setactiveCategory:i,carouselPosition:n,setcarouselPosition:r})]})}var ie=o(82204);const ne=r.Ay.div`
display: flex;
align-items: center;
justify-content: center;
position: relative;
height: 10vh;
width: 100%;
`,re=r.Ay.div`
display: flex;
align-items: center;
position: relative;
height: 10vh;
justify-content: space-between;
width: 90%;
position: relative;

`,ae=r.Ay.img`
max-width: min(250px, 50vw);
max-height: 100px;
object-fit: contain;
position: absolute;
margin-right: 7px;

`,le=r.Ay.div`
display: flex;
flex-direction: row;
align-items: center;
justify-content: center;

`,se=r.Ay.div`
display: flex;
flex-direction: row;
position: relative;
border-radius: 10px;
width:60px;
height: 25px;
display: flex;
align-items: center;
justify-content: center;

overflow: hidden;
`,de=r.Ay.div`
width: 100%;
background-color: ${e=>e.theme.languagebackground};
opacity: 0.6;
position: absolute;
height: 100%;
z-index: 1;
border-radius: 10px;


`,ce=r.Ay.div`
position: absolute;
background-color: ${e=>e.theme.languagebackground};
left:${e=>"en"==e.activeLanguage?"0px":"32px"} ;
transition:all ease-in-out 0.2s;
height: 100%;
width: 50%;
z-index: 2;

`,pe=r.Ay.div`
z-index: 3;
flex:1;
height: 100%;
color:${e=>e.theme.languageTextColor};
text-align: center;
display: flex;
align-items: center;
justify-content: center;
font-size: 14px;

/* opacity: ${e=>e.activeLanguage==e.language?"1":"0.7"} ;
/* transition:all ease-in-out 0.2s; */
`,ue=(0,r.Ay)(ie.IMk)`
color: ${e=>e.theme.mainColor};
font-size: 27px;

`;var he=o(37816),xe=o(61306);function ge(e){var t;let{setshowSidebar:o,showSidebar:i}=e;const{restaurantName:n}=(0,b.g)(),r=window.location.hostname.split(".")[0],a="menugic"!==r&&"localhost"!==r&&"www"!==r&&"api"!==r&&"staging-api"!==r?r:n,l=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[a]})),s=(0,y.wA)(),d=(null===l||void 0===l?void 0:l.activeLanguage)||"en",c=e=>{s((0,he.y)({name:a,activeLanguage:e}))};let p={};try{p=JSON.parse((null===l||void 0===l?void 0:l.features)||"{}")}catch(lt){}return(0,q.jsxs)(ne,{children:[(0,q.jsx)(ae,{src:(null===l||void 0===l?void 0:l.logoURL)&&`https://storage.googleapis.com/menugic-images/${l.logoURL}`}),(0,q.jsxs)(re,{children:[(0,q.jsx)(le,{children:(0,q.jsx)(ue,{onClick:()=>{o(!i)}})}),(0,q.jsxs)(le,{style:{gap:8},children:[!1!==(null===(t=p)||void 0===t?void 0:t.user_registration)&&(0,q.jsx)(xe.A,{restaurant:l,restaurantName:a,activeLanguage:d}),"en&ar"===(null===l||void 0===l?void 0:l.languages)&&(0,q.jsxs)(se,{children:[(0,q.jsx)(de,{}),(0,q.jsx)(ce,{activeLanguage:d}),(0,q.jsx)(pe,{activeLanguage:d,language:"en",onClick:()=>c("en"),children:"En"}),(0,q.jsx)(pe,{activeLanguage:d,language:"ar",onClick:()=>c("ar"),children:"Ar"})]})]})]})]})}var me=o(9762);function fe(e){let{activeCategory:t,setactiveCategory:o,categories:i,setSearchText:n,searchText:r,setshowSidebar:a,showSidebar:l,carouselPosition:s,setcarouselPosition:d,popupHandler:c,showMenuSlider:p,sliderImages:w,hideHeaderTop:j=!1}=e;const{restaurantName:C}=(0,b.g)(),$=window.location.hostname.split(".")[0],A="menugic"!==$&&"localhost"!==$&&"www"!==$&&"api"!==$&&"staging-api"!==$?$:C,k=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[A].activeLanguage}));return(0,q.jsxs)(u,{children:[!j&&(0,q.jsx)(ge,{setshowSidebar:a,showSidebar:l}),p&&(0,q.jsx)(me.A,{images:w,activeLanguage:k||"en",variant:"theme2"}),(0,q.jsx)(oe,{categories:i,activeCategory:t,setactiveCategory:o,carouselPosition:s,setcarouselPosition:d}),(0,q.jsxs)(h,{children:[(0,q.jsxs)(x,{children:[(0,q.jsx)(m,{activeLanguage:k}),(0,q.jsx)(g,{type:"text",activeLanguage:k,dir:"en"==k?"ltr":"rtl",placeholder:"en"==k?"Search Category":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{n(e.target.value)},value:r})]}),(0,q.jsxs)(f,{onClick:()=>{window.history.pushState({},""),c("share")},children:["en"==k&&(0,q.jsx)(v,{}),"en"==k?"Share":"\u0646\u0634\u0631","en"!==k&&(0,q.jsx)(v,{})]})]})]})}var ve=o(43930),ye=o(32462);const be=r.Ay.div`
 width: 100%;
 margin-top: 10px;
 padding-bottom: 90px;
 display: flex;
 justify-content: center;
`,we=r.Ay.div`
 flex-wrap: wrap;
  display: flex;
  align-content: flex-start;
  width: 95%;
  min-height: ${e=>e.$noMinHeight?"0":"70vh"};
  opacity: 1;
  transition:all 0.7s ease-in-out;
`,je=(r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 14px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
`,r.Ay.h3`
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
`,r.Ay.button`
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
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0 20px;
`,r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`,r.Ay.div`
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
`,r.Ay.div`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`),Ce=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
`,$e=r.Ay.h3`
  margin: 0 auto;
  width: 95%;
  max-width: 600px;
  font-size: 19px;
  font-weight: 700;
  color: ${e=>e.theme.BoxTextColor};
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  letter-spacing: 0.3px;
  padding: 10px 14px;
  border-radius: 12px;
  background: ${e=>e.theme.BoxColor||e.theme.popupbackgroundColor||e.theme.categoryUnActive};
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
`,Ae=(r.Ay.button`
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
    0% {
      opacity: 0.7;
      transform: scale(0.98);
    }
    50% {
      opacity: 1;
      transform: scale(1.05);
    }
    100% {
      opacity: 0.7;
      transform: scale(0.98);
    }
  }
`,r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 10px 0 20px;
`),ke=r.Ay.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px auto 0;
  color: ${e=>e.theme.mainColor};
  font-size: 13px;
`,ze=r.Ay.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.theme.mainColor};
  animation: pulse 0.8s ease-in-out infinite;

  @keyframes pulse {
    0% {
      opacity: 0.3;
      transform: scale(0.9);
    }
    50% {
      opacity: 1;
      transform: scale(1.1);
    }
    100% {
      opacity: 0.3;
      transform: scale(0.9);
    }
  }
`,Se=r.Ay.button`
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
`,_e=r.Ay.div`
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
`,Te=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`,Le=r.Ay.div`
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
`,Ie=r.Ay.div`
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
    object-fit: cover;
  }
`,Pe=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,Ee=r.Ay.h4`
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
`,Ne=r.Ay.div`
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#007bff"};
  display: flex;
  align-items: center;
  gap: 8px;
  flex-direction: ${e=>"ar"===e.activeLanguage?"row-reverse":"row"};
`,Fe=r.Ay.span`
  font-size: 14px;
  color: ${e=>e.theme.BoxPriceColor||e.theme.textColor||"#666"};
  text-decoration: line-through;
  opacity: 0.6;
`,De=r.Ay.div`
  position: relative;
  width: 100%;
`,Be=r.Ay.div`
    width:50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 10px;
    @media (min-width: 1024px) {
        width: 20%;
    }
`,Me=r.Ay.div`
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: ${e=>e.theme.BoxColor};
    border-radius: 20px;
    position: relative;

    //cjhange loadeeerr wrappperr and this oneee colorrrr

`,Re=r.Ay.img`
width:90%;
height:100%;
object-fit: cover;
border-radius: 10px;
visibility: ${e=>e.imageLoaded?"visible":"hidden"};
/* display:${e=>e.imageLoaded?"block":"none"} */
`,Ue=r.Ay.div`
position: relative;
width:100%;
height: 18vh;
overflow: hidden;
margin-top: 5px;
display: flex;
justify-content: center;
border-radius: 10px;
@media (min-width: 1024px) {
  height: 24vh;
    }


`,Oe=r.Ay.div`
width:90%;
display: flex;
justify-content: center;
flex-direction: column;
text-align: ${e=>"en"==e.activeLanuguage?"left":"right"};
position: relative;
align-items: flex-start;
gap:3px;
height: 8vh;
margin-top: 3px;

`,We=r.Ay.span`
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



`,qe=r.Ay.div`
display: flex;
flex-direction: row;
gap:5px;
`,He=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;
text-decoration:${e=>e.discounted?"line-through":"none"};


`,Ve=r.Ay.span`
color:${e=>e.theme.BoxPriceColor};
font-size: 14px;
word-spacing: 0px;

`,Ye=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,Je=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: #333; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Ye} 1s linear infinite; /* Apply animation */
`,Xe=r.Ay.div`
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

`,Ke=r.Ay.div`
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
`,Qe=r.Ay.button`
  position: absolute;
  bottom: 8px;
  ${e=>"ar"===e.activeLanuguage?"left: 15px;":"right: 15px;"}
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.popupbuttonText||"#fff"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  transition: transform 0.15s ease;
  z-index: 5;
  &:active {
    transform: scale(0.9);
  }
`,Ze=r.Ay.div`
  position: absolute;
  bottom: 8px;
  ${e=>"ar"===e.activeLanuguage?"left: 8px;":"right: 8px;"}
  font-size: 9px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 10px;
  background: rgba(220, 38, 38, 0.85);
  color: #fff;
  z-index: 5;
`,Ge=r.Ay.button`
  position: absolute;
  bottom: 8px;
  left: ${e=>"en"===e.activeLanuguage?"8px":"auto"};
  right: ${e=>"en"===e.activeLanuguage?"auto":"8px"};
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background-color: rgba(255, 255, 255, 0.95);
  color: ${e=>e.$filled?"#e11d48":e.theme.BoxTextColor||"#333"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
  transition: transform 0.2s ease, color 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);
  &:hover { transform: scale(1.08); }
  &:active { transform: scale(0.95); }
`;var et=o(29212),tt=o(86770),ot=o(90385),it=o(22269),nt=o(64247),rt=o(6602),at=o(76913);const lt=o(78037),st=i.forwardRef(((e,t)=>{var o,n,r,a,s;let{plate:d,setactivePlate:c,activePlate:p,index:u,showPopup:h,setSearchParams:x,searchParams:g,activeCategoryId:m,categories:f,disableDetails:v,wishlistIds:w,onWishlistChange:j}=e;const{restaurantName:C}=(0,b.g)(),$=window.location.hostname.split(".")[0],A="menugic"!==$&&"localhost"!==$&&"www"!==$&&"api"!==$&&"staging-api"!==$?$:C,k=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[A]})),z=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[A].activeLanguage})),S=(0,y.wA)(),[_,T]=(0,i.useState)(!1);let L={};try{L=JSON.parse((null===k||void 0===k?void 0:k.features)||"{}")}catch(lt){}const I=(0,U.Ah)(d,(null===k||void 0===k?void 0:k.categories)||f),P=I||Boolean(null===d||void 0===d?void 0:d.out_of_stock)||1===Number(null===d||void 0===d?void 0:d.out_of_stock),E=null===f||void 0===f?void 0:f.find((e=>e.id==m)),N=(()=>{try{var e,t,o,i;const n=null!==d&&void 0!==d&&d.form_json?JSON.parse(d.form_json):null;return n&&((null===(e=n.components)||void 0===e?void 0:e.length)>0||2===n.version&&((null===(t=n.sizes)||void 0===t?void 0:t.length)>0||(null===(o=n.addons)||void 0===o?void 0:o.length)>0||(null===(i=n.removals)||void 0===i?void 0:i.length)>0))}catch{return!1}})(),F=(0,i.useCallback)((e=>{const t=document.getElementById("cart-tab-icon");if(!t)return;const o=(null===e||void 0===e?void 0:e.currentTarget)||(null===e||void 0===e?void 0:e.target),i=o?o.getBoundingClientRect():null,n=t.getBoundingClientRect();if(!i)return;const r=(null===k||void 0===k?void 0:k.mainColor)||(null===k||void 0===k?void 0:k.maincolor)||"#a6ce39",a=i.left+i.width/2,l=i.top+i.height/2,s=n.left+n.width/2,d=n.top+n.height/2,c=document.createElement("div");c.style.cssText=`\n        position: fixed;\n        left: ${a-14}px;\n        top: ${l-14}px;\n        width: 28px; height: 28px;\n        border-radius: 50%;\n        background: ${r};\n        box-shadow: 0 4px 15px ${r}88, 0 2px 6px rgba(0,0,0,0.3);\n        z-index: 99999;\n        pointer-events: none;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n      `,c.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>',document.body.appendChild(c);const p=document.createElement("div");p.style.cssText=`\n        position: fixed;\n        left: ${a-10}px;\n        top: ${l-10}px;\n        width: 20px; height: 20px;\n        border-radius: 50%;\n        background: ${r}55;\n        z-index: 99998;\n        pointer-events: none;\n      `,document.body.appendChild(p);const u=(a+s)/2+(a>s?60:-60),h=Math.min(l,d)-120,x=c.animate([{left:a-14+"px",top:l-14+"px",width:"28px",height:"28px",opacity:1,transform:"scale(1)"},{left:u-12+"px",top:h-12+"px",width:"24px",height:"24px",opacity:1,transform:"scale(1.1)",offset:.35},{left:s-8+"px",top:d-8+"px",width:"16px",height:"16px",opacity:.6,transform:"scale(0.6)"}],{duration:650,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"});p.animate([{left:a-10+"px",top:l-10+"px",width:"20px",height:"20px",opacity:.5},{left:u-8+"px",top:h-8+"px",width:"16px",height:"16px",opacity:.3,offset:.4},{left:s-4+"px",top:d-4+"px",width:"8px",height:"8px",opacity:0}],{duration:700,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"forwards"}),x.onfinish=()=>{c.remove(),p.remove();(t.closest("[data-tab]")||t.parentElement||t).animate([{transform:"scale(1)"},{transform:"scale(1.35)",offset:.25},{transform:"scale(0.85)",offset:.5},{transform:"scale(1.15)",offset:.75},{transform:"scale(1)"}],{duration:500,easing:"ease-out"})}}),[k]),D=(0,at.Q)(null===k||void 0===k?void 0:k.currency),B=(0,it.wU)(A),M=w&&"function"===typeof w.has&&w.has(d.id);let R;R=0===parseFloat(null===E||void 0===E?void 0:E.discount)?parseFloat(d.discount):parseFloat(E.discount);const O=null!==(o=null===(n=d.images)||void 0===n?void 0:n.findIndex((e=>e.id===d.new_cover_id)))&&void 0!==o?o:-1,H=O>=0&&(null===(r=d.images)||void 0===r||null===(a=r[O])||void 0===a?void 0:a.url),V=null!==k&&void 0!==k&&k.logoURL?(0,W.V)(k.logoURL):null,Y=H?(0,W.V)(d.images[O].url):V||"";return(0,q.jsx)(Be,{index:u,activePlate:p,className:"lazy-load",children:(0,q.jsxs)(Me,{children:[!_&&(0,q.jsx)(Xe,{children:(0,q.jsx)(Je,{})}),(0,q.jsxs)(Ue,{onClick:()=>{if(null==p&&_&&!h){v||c(u);const e=new URLSearchParams(g);e.set("productId",null===d||void 0===d?void 0:d.id),m&&e.set("categoryId",m),x(e),window.history.pushState({},"",`?${e.toString()}`),document.body.style.overflow="hidden"}},children:[d.new&&(0,q.jsx)(Ke,{children:"en"===(null===k||void 0===k?void 0:k.activeLanguage)?"NEW !":"! \u062c\u062f\u064a\u062f"}),(0,q.jsx)(Re,{ref:t,onLoad:()=>{T(!0)},src:Y,imageLoaded:_}),B&&(0,q.jsx)(Ge,{type:"button",activeLanuguage:null===k||void 0===k?void 0:k.activeLanguage,$filled:M,onClick:e=>{e&&(e.preventDefault(),e.stopPropagation()),B&&null!==d&&void 0!==d&&d.id&&(async()=>{try{M?await ye.A.delete((0,ot.Vr)(d.id),{headers:{Authorization:`Bearer ${B}`}}):await ye.A.post(ot.Vb,{product_id:d.id},{headers:{Authorization:`Bearer ${B}`}}),null===j||void 0===j||j()}catch(e){console.error("Wishlist error:",e)}})()},onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchStart:e=>e.stopPropagation(),children:(0,q.jsx)(l.phF,{size:16})}),(!1!==(null===(s=L)||void 0===s?void 0:s.cart)||I)&&(P?(0,q.jsx)(Ze,{activeLanuguage:z,children:I?(0,U.YO)(z):"en"===z?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631"}):(0,q.jsx)(Qe,{onClick:e=>{var t,o;if(e&&(e.preventDefault(),e.stopPropagation()),!1===(null===(t=L)||void 0===t?void 0:t.cart)||P)return;if(!0===(null===(o=L)||void 0===o?void 0:o.quick_add_requires_options)&&N){if(null==p&&!h){v||c(u);const e=new URLSearchParams(g);e.set("productId",null===d||void 0===d?void 0:d.id),m&&e.set("categoryId",m),x(e),window.history.pushState({},"",`?${e.toString()}`),document.body.style.overflow="hidden"}return}const i=(parseFloat((null===d||void 0===d?void 0:d.en_price)||"0")||0)*(1-(0===parseFloat(null===E||void 0===E?void 0:E.discount)?parseFloat((null===d||void 0===d?void 0:d.discount)||0):parseFloat((null===E||void 0===E?void 0:E.discount)||0))/100);var n,r;(S((0,tt.bE)(A,d,1,{},i,"")),null!==k&&void 0!==k&&k.id&&null!==d&&void 0!==d&&d.id)&&(0,nt.trackAddToCart)(k.id,d.id,m,1,(null===k||void 0===k||null===(n=k.branches)||void 0===n||null===(r=n[0])||void 0===r?void 0:r.id)||null);F(e)},onMouseDown:e=>e.stopPropagation(),activeLanuguage:z,children:(0,q.jsx)(rt._xK,{size:12})}))]}),(0,q.jsxs)(Oe,{activeLanuguage:null===k||void 0===k?void 0:k.activeLanguage,children:[(0,q.jsx)(We,{fontSize:null===k||void 0===k?void 0:k.font_size,children:"en"===(null===k||void 0===k?void 0:k.activeLanguage)?d.en_name||d.ar_name:d.ar_name||d.en_name}),!lt.isEmpty(d.en_price)&&(0,q.jsxs)(qe,{children:[(0,q.jsx)(He,{discounted:0!=R,children:(0,et.T)(parseFloat(d.en_price),D)}),(0,q.jsx)(Ve,{children:0!=R&&(0,et.T)(parseFloat(d.en_price)*(1-parseFloat(R)/100),D)})]})]})]})})}));var dt=o(83775),ct=o(40271),pt=o(78037),ut=o.n(pt);const ht=r.Ay.div`
  
position: fixed;
height: calc(var(--app-vh, 1vh) * 100);
width: 100%;
align-items: center;
justify-content: center;
top:0;
right: ${e=>e.CloseAnimation?0:"-100%"};
color:${e=>e.theme.textColor};
background-color:${e=>e.theme.backgroundColor};
padding-bottom:150px;

  overflow-x: hidden;
  overflow-y: auto;
  transition: all 0.7s;
  animation: ${(e,t,o)=>r.i7`
 0% { 
    right: -100%;
    
}
 100% { 
    right: 0;

}
`} 0.5s;
  z-index: 2000;
  ::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 1024px) {
    /* animation: ${e=>{let{x:t,y:o,width:i}=e;return((e,t,o)=>r.i7`
 0% { 
    left: ${e}px;
    top:${t}px;
    width:${o}px;
    height:calc(var(--app-vh, 1vh) * 30);
    border-radius: 10px;
    
}
 100% { 
    left: 0;
    top:0;
    width:100%;
    height: calc(var(--app-vh, 1vh) * 100);
    border-radius: 0px;

}
`)(t,o,i)}} 0.8s;
    height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 100)":"calc(var(--app-vh, 1vh) * 30)"}; */

    }

`,xt=r.i7`
 0% {
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% {
    height:calc(var(--app-vh, 1vh) * 45);
    top:10px;

    }
`,gt=(r.i7`
 0% {
    height:calc(var(--app-vh, 1vh) * 30);
    top:0px;
}

 100% {
    height:calc(var(--app-vh, 1vh) * 70);
    top:10px;

    }
`,r.Ay.div`
  width: 100%;
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"calc(var(--app-vh, 1vh) * 55)":"calc(var(--app-vh, 1vh) * 70)"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)":"unset"};
  margin-top: 10px !important;
  padding: ${e=>e.isNormalCarousel?"0 5%":"10px 0"};
  transition: all 0.8s;
  display: flex;
  flex-direction: ${e=>e.isNormalCarousel?"column":"row"};
  justify-content: center;
  align-items: center;
  overflow: visible;
  position: relative;
  @media (min-width: 1024px) {
    min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 50)":"calc(var(--app-vh, 1vh) * 65)":"unset"};
    margin-top: 0;
  }
`),mt=r.Ay.div`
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
`,ft=r.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position: relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
`,vt=r.Ay.div`
  height: 100%;
  width: 100%;
  min-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: top;
  flex-shrink: 0;
`,yt=r.Ay.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`,bt=r.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,wt=r.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${bt} 1s linear infinite; /* Apply animation */
`,jt=r.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Ct=r.Ay.img`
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
`,$t=r.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,At=(0,r.Ay)(ct.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
`,kt=(0,r.Ay)(ct.m6W)`
  font-size: 26px;
  padding: 8px;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  left: 4%;
  top: 45%;
  z-index: 20;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    left: 27%;
  }
`,zt=(0,r.Ay)(ct.OQo)`
  font-size: 26px;
  padding: 8px;
  background-color: ${e=>e.theme.mainColor||"#007bff"};
  color: ${e=>e.theme.backgroundColor||"#fff"};
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  right: 4%;
  top: 45%;
  z-index: 20;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  @media (min-width: 1024px) {
    right: 27%;
  }
`,St=r.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${$t} 0.4s ease-in-out;
`,_t=r.Ay.div`
  width: 100%;
  height: auto;
  padding: 10px 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
  margin-top: 10px !important;
`,Tt=r.i7`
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
`,Lt=r.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${Tt} 1s ease-in-out;
`,It=(r.Ay.div`
  width:90%;
  /* height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 25)"}; */
  height: ${e=>e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)"};

  border-radius:40px;
  margin-top: 0px;
  display:flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${xt} 0.4s;
  @media (min-width: 1024px) {
    height: calc(var(--app-vh, 1vh) * 70);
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
`),Pt=r.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Et=r.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${It} 0.8s ease-in-out;

`,Nt=r.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: flex-start;
  flex-direction: column;
  /* align-items: center; */
  position: relative;
  margin-top: 20px;
  padding-bottom: calc(var(--app-vh, 1vh) * 10);
  color: ${e=>e.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
    /* background-color: red; */
`,Ft=r.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:${e=>"en"==e.activeLanguage?"left":"right"} ;
  opacity: 1;
  margin-top: 5px;
`,Dt=r.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,Bt=r.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,Mt=r.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,Rt=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,Ut=r.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Ot=r.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Wt=r.Ay.div`
  width: 100%;
  position: fixed;
  bottom: 0;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Ot} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};

  display: ${e=>e.CloseAnimation?"flex":"none"};
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1); /* Slight shadow on the top */
  padding-bottom: 10px;
  margin-top: 30px;
  @media (min-width: 1024px) {
        width: 50%;
    }
`,qt=r.Ay.button`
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
`,Ht=r.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Vt=r.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,Yt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Jt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,Xt=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,Kt=r.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,Qt=r.Ay.div`
  display: flex;
 align-items: center;
 justify-content: center;
 height: 27px;
 width: 27px;
 border-radius: 50%;
 position: fixed;
  z-index: 8;
  top: 30px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};
  right: 30px;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${Kt} 0.4s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,Zt=r.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`,Gt=r.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,eo=r.Ay.input`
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

`,to=r.Ay.button`
  position: absolute;
  bottom: 12px;
  right: 12px;
  z-index: 25;
  background: rgba(0, 0, 0, 0.45);
  border: none;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #fff;
  font-size: 20px;
  backdrop-filter: blur(4px);
  transition: background 0.2s;
  &:active {
    background: rgba(0, 0, 0, 0.65);
  }
`,oo=r.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
`,io=r.Ay.button`
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 10000;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 26px;
  cursor: pointer;
  backdrop-filter: blur(4px);
`,no=r.Ay.img`
  max-width: 95vw;
  max-height: calc(var(--app-vh, 1vh) * 90);
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`,ro=r.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display: flex;
`,ao=r.Ay.div`
display: flex;
flex-direction: row;
`,lo=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,so=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,co=r.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,po=r.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,uo=r.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,ho=r.Ay.span`
position: absolute;
left: 0;

`,xo=r.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,go=(0,r.Ay)(a.Z0P)`
    animation:1.2s ${xo}  linear infinite ;
    position: absolute;
`;function mo(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:n}=e;return(0,q.jsxs)(ro,{CloseAnimation:i,children:[(0,q.jsxs)(ao,{children:[(0,q.jsx)(lo,{carouselIndex:t,children:(0,q.jsx)(so,{})}),o.map((e=>(0,q.jsx)(co,{children:(0,q.jsx)(po,{})})))]}),!n&&(0,q.jsxs)(uo,{children:[(0,q.jsx)(ho,{children:"Swipe"}),(0,q.jsx)(go,{})]})]})}r.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,r.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const fo=r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,vo=(r.Ay.label`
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
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(ut().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),yo=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,bo=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,wo=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(ut().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.1)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.1)`)):t}};
  font-size:10px;

`,jo=r.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Co=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 8px;
  color:${e=>e.theme.formColor};

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);var $o=o(11616);function Ao(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||[]);return(0,q.jsxs)(vo,{index:r,children:[(0,q.jsx)(fo,{children:t.label}),t.values.map((e=>(0,q.jsxs)(bo,{children:[s.some((t=>t===e.label))?(0,q.jsx)(jo,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),n(t.key,o)})(e)},children:(0,q.jsx)($o.RXm,{size:"15px"})}):(0,q.jsx)(wo,{onClick:()=>{(e=>{d([...s,e.label]),n(t.key,[...s,e.label])})(e)},children:(0,q.jsx)(rt.OiG,{})}),(0,q.jsx)(yo,{children:e.label})]}))),(c=a,c in l?(0,q.jsx)(Co,{children:"This field is required"}):null)]});var c}const ko=r.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 10px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(ut().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,zo=r.Ay.div`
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
`,So=r.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,_o=r.Ay.ul`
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

`,To=r.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Lo=r.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Io=r.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Po=r.Ay.div`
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
`,Eo=(r.Ay.label`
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

`);function No(e){var t;let{component:o,formData:n,handleChange:r,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;console.log(s),console.log(d);const[c,p]=(0,i.useState)(!1),[u,h]=(0,i.useState)((null===(t=n[o.key])||void 0===t?void 0:t.value)||""),x=(0,i.useRef)(null),g=e=>{h(e.label),p(!1),r(o.key,e)},m=e=>{x.current&&!x.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m))),[]),(0,q.jsxs)(ko,{ref:x,index:l,children:[(0,q.jsx)(fo,{children:o.label}),o.data.values.length>8?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(zo,{onClick:()=>p((e=>!e)),children:[u||a,(0,q.jsx)(So,{className:c?"up":"",children:"\u25bc"})]}),(0,q.jsx)(_o,{isOpen:c,children:o.data.values.map(((e,t)=>(0,q.jsx)(To,{className:u===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,q.jsx)(q.Fragment,{children:(0,q.jsx)(Lo,{children:o.data.values.map(((e,t)=>(0,q.jsx)(Io,{children:(0,q.jsx)(Po,{selected:u===e.label,onClick:()=>g(e),children:e.label})})))})}),(f=s,f in d?(0,q.jsx)(Eo,{children:"This field is required"}):null)]});var f}const Fo=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 10px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(ut().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Do=r.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,Bo=r.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Mo=r.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Ro=r.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Uo=(r.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,r.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Oo(e){let{component:t,formData:o,handleChange:n,index:r,componentKey:a,formErrors:l}=e;const[s,d]=(0,i.useState)(o[t.key]||"");return(0,q.jsxs)(Fo,{index:r,children:[(0,q.jsx)(fo,{children:t.label}),t.values.map((e=>(0,q.jsxs)(Bo,{children:[(0,q.jsx)(Mo,{onClick:()=>{(e=>{d(e),n(t.key,e)})(e)},children:(0,q.jsx)(Ro,{selected:s.label==e.label})}),(0,q.jsx)(Do,{children:e.label})]}))),(c=a,c in l?(0,q.jsx)(Uo,{children:"This field is required"}):null)]});var c}function Wo(e){let{formSchema:t,onPriceChange:o,basePrice:n,formData:r,setFormData:a,finalDiscount:l,formErrors:s}=e;(0,i.useEffect)((()=>{c(r)}),[r]);const d=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(n)||0,r=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(r-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),n=!isNaN(Number(o.value));o&&n&&(o.value.startsWith("+")?r+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?r-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+r,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,q.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return console.log(e.key),(0,q.jsx)(Ao,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"select":return console.log(e.key),(0,q.jsx)(No,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});case"radio":return(0,q.jsx)(Oo,{component:e,formData:r,handleChange:d,index:t,componentKey:e.key,formErrors:s});default:return null}})(e,t)))})}var qo=o(28479),Ho=o(37844),Vo=o(11727),Yo=(o(91928),o(61971)),Jo=o(33578),Xo=o(95305),Ko=(o(99425),o(31978),o(49071),o(91312));const Qo=o(78037);function Zo(e){var t,o,n,r,a,s,d,c,p,u,h,x,g,m,f,v;let{activePlate:j,setactivePlate:C,menu:$,plates:A,productPositions:k,categories:z,activeCategoryId:S,setSearchParams:_,searchParams:T}=e;const{restaurantName:L}=(0,b.g)(),I=window.location.hostname.split(".")[0],P="menugic"!==I&&"localhost"!==I&&"www"!==I&&"api"!==I&&"staging-api"!==I?I:L,E=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[P]})),N=z.find((e=>e.id==S)),{response:F}=(0,Yo.$)({productId:null===(t=A[j])||void 0===t?void 0:t.id});(0,i.useEffect)((()=>{var e;let t=null;var o,i;Qo.isEmpty(null===(e=A[j])||void 0===e?void 0:e.form_json)||(t=Qo.isEmpty(JSON.parse(null===(o=A[j])||void 0===o?void 0:o.form_json))?null===N||void 0===N?void 0:N.form_json:null===(i=A[j])||void 0===i?void 0:i.form_json);if(Qo.isEmpty(t))B({});else{var n;const e=JSON.parse(t);if(B(e),2===(null===e||void 0===e?void 0:e.version)&&(null===e||void 0===e||null===(n=e.sizes)||void 0===n?void 0:n.length)>0){var r;const t=parseFloat(null===(r=A[j])||void 0===r?void 0:r.en_price)||0,o=e.sizes.find((e=>"absolute"===e.priceMode&&Number(e.priceModifier)===t));R((()=>({...(0,Vo.KE)(),sizeId:o?o.id:e.sizes[0].id})))}}}),[E.activeLanguage]);const[D,B]=(0,i.useState)({}),[M,R]=(0,i.useState)({}),[O,H]=(0,i.useState)({}),V=(0,y.wA)(),[Y,J]=(0,i.useState)(1),[X,K]=(0,i.useState)(!1),Q=(0,i.useRef)(null),[Z,G]=(0,i.useState)(!1),[ee,te]=(0,i.useState)(1),[oe,ie]=(0,i.useState)({x:0,y:0}),[ne,re]=(0,i.useState)(!1),ae=(0,i.useRef)(null),le=(0,i.useRef)(null),se=(0,i.useRef)(0),de=parseFloat(null===N||void 0===N?void 0:N.discount)||0,ce=parseFloat(null===(o=A[j])||void 0===o?void 0:o.discount)||0,pe=0===de?ce:de,ue=(null===(n=A[j])||void 0===n?void 0:n.en_price)||"0",he=parseFloat(ue)||0,xe=he%1!==0?he.toFixed(2):he.toFixed(0),[ge,me]=(0,i.useState)(he),[fe,ve]=(0,i.useState)(""),ye=e=>{me(parseFloat(e)||0)},[be,we]=(0,i.useState)(!0),[je,Ce]=(0,i.useState)(0),$e=()=>{setTimeout((()=>{C(null),document.body.style.overflow="auto"}),700),we(!1),T.delete("productId"),_(T)},[Ae,ke]=(0,i.useState)(!1),ze=()=>{K(!0),Ce(je+1)},Se=()=>{K(!0),Ce(je-1)},_e=(0,i.useRef)(null),[Te,Le]=(0,i.useState)(null),Ie=()=>{te(1),ie({x:0,y:0}),G(!0)};(0,i.useEffect)((()=>{const e=()=>{$e()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const Pe=2===(null===D||void 0===D?void 0:D.version)&&Array.isArray(null===D||void 0===D?void 0:D.sizes);const Ee=null!==E&&void 0!==E&&E.logoURL?(0,W.V)(E.logoURL):null;let Ne=[...null!==(r=null===(a=A[j])||void 0===a?void 0:a.images)&&void 0!==r?r:[]];0===Ne.length&&Ee&&(Ne=[{id:"fallback-logo",url:E.logoURL,isFallback:!0}]);const Fe=Ne.findIndex((e=>{var t;return e.id===(null===(t=A[j])||void 0===t?void 0:t.new_cover_id)}));if(Fe>0){const[e]=Ne.splice(Fe,1);Ne.unshift(e)}const[De,Be]=(0,i.useState)({}),Me=e=>{Be((t=>({...t,[e]:!0})))},Re="en"===(null===E||void 0===E?void 0:E.activeLanguage)?null===(s=A[j])||void 0===s?void 0:s.en_description:null===(d=A[j])||void 0===d?void 0:d.ar_description,Ue=(0,at.Q)(null===E||void 0===E?void 0:E.currency);let Oe=JSON.parse(E.features);const We=Boolean(null===(c=A[j])||void 0===c?void 0:c.out_of_stock)||1===Number(null===(p=A[j])||void 0===p?void 0:p.out_of_stock),qe=(0,U.Ah)(A[j],z),He=(null===E||void 0===E?void 0:E.product_details_carousel_style)||"normal";return(0,dt.createPortal)((0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(ht,{CloseAnimation:be,children:[(0,q.jsx)(_t,{CloseAnimation:be,children:(0,q.jsx)(Lt,{children:"en"==E.activeLanguage?null===$||void 0===$?void 0:$.en_category:null===$||void 0===$?void 0:$.ar_category})}),(0,q.jsx)(gt,{squareDimension:null===(u=A[j])||void 0===u?void 0:u.square_dimension,CloseAnimation:be,isNormalCarousel:"normal"===He,children:1===Ne.length?(0,q.jsx)(ft,{carouselIndex:0,children:(0,q.jsx)(vt,{children:(0,q.jsxs)(yt,{children:[!De[0]&&(0,q.jsx)(jt,{children:(0,q.jsx)(wt,{})}),(0,q.jsx)(Ct,{src:Ne[0].url?(0,W.V)(Ne[0].url):Ee||"",onLoad:()=>Me(0),onError:e=>{Ee&&e.target.src!==Ee&&(e.target.src=Ee)},CloseAnimation:be,Loaded:De[0],alt:"Image 0"}),(0,q.jsx)(to,{onClick:Ie,children:(0,q.jsx)(w.gff,{})})]})})}):"normal"===He?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(kt,{CloseAnimation:be,onClick:()=>{K(!0),0!==je&&Se()}}),(0,q.jsx)(zt,{CloseAnimation:be,onClick:()=>{K(!0),Ne.length>je+1&&ze()}}),(0,q.jsx)(ft,{carouselIndex:je,ref:_e,onTouchStart:e=>{Le(e.touches[0].clientX)},onTouchMove:e=>{if(Te){const t=e.touches[0].clientX-Te;t>5?0!==je&&Se():t<-5&&Ne.length>je+1&&ze(),Le(null)}},children:Ne.map(((e,t)=>(0,q.jsx)(vt,{children:(0,q.jsxs)(yt,{children:[!De[t]&&(0,q.jsx)(jt,{children:(0,q.jsx)(wt,{})}),(0,q.jsx)(Ct,{src:De[t]||t===je?e.url?(0,W.V)(e.url):Ee||"":"",onLoad:()=>Me(t),onError:e=>{Ee&&e.target.src!==Ee&&(e.target.src=Ee)},CloseAnimation:be,Loaded:De[t],alt:`Image ${t}`}),je===t&&(0,q.jsx)(to,{onClick:Ie,children:(0,q.jsx)(w.gff,{})})]})},e.id||t)))})]}):"effect-cards"===He?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(kt,{CloseAnimation:be,onClick:()=>Q.current&&Q.current.slidePrev()}),(0,q.jsx)(mt,{children:(0,q.jsx)(Jo.RC,{modules:[Xo.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{Q.current=e},onSlideChange:e=>{Ce(e.realIndex),K(!0)},children:Ne.map(((e,t)=>(0,q.jsx)(Jo.qr,{children:(0,q.jsxs)(yt,{children:[!De[t]&&(0,q.jsx)(jt,{children:(0,q.jsx)(wt,{})}),(0,q.jsx)(Ct,{src:De[t]||t===je?e.url?(0,W.V)(e.url):Ee||"":"",onLoad:()=>Me(t),onError:e=>{Ee&&e.target.src!==Ee&&(e.target.src=Ee)},CloseAnimation:be,Loaded:De[t],$cardSlide:!0,alt:`Image ${t}`}),je===t&&(0,q.jsx)(to,{onClick:Ie,children:(0,q.jsx)(w.gff,{})})]})},e.id||t)))},null===(h=A[j])||void 0===h?void 0:h.id)}),(0,q.jsx)(zt,{CloseAnimation:be,onClick:()=>Q.current&&Q.current.slideNext()})]}):(0,q.jsx)(q.Fragment,{children:(0,q.jsx)(mt,{children:(0,q.jsx)(Jo.RC,{onSwiper:e=>{Q.current=e},onSlideChange:e=>{Ce(e.realIndex),K(!0)},modules:[Xo.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:Ne.map(((e,t)=>(0,q.jsx)(Jo.qr,{children:(0,q.jsxs)(yt,{children:[!De[t]&&(0,q.jsx)(jt,{children:(0,q.jsx)(wt,{})}),(0,q.jsx)(Ct,{src:De[t]||t===je?e.url?(0,W.V)(e.url):Ee||"":"",onLoad:()=>Me(t),onError:e=>{Ee&&e.target.src!==Ee&&(e.target.src=Ee)},CloseAnimation:be,Loaded:De[t],$cardSlide:!0,alt:`Image ${t}`}),je===t&&(0,q.jsx)(to,{onClick:Ie,children:(0,q.jsx)(w.gff,{})})]})},e.id||t)))},null===(x=A[j])||void 0===x?void 0:x.id)})})}),1!==Ne.length&&(0,q.jsx)(mo,{images:Ne,carouselIndex:je,CloseAnimation:be,carouselSwiped:X}),(0,q.jsx)(Pt,{children:(0,q.jsx)(Et,{children:(0,q.jsxs)(Nt,{CloseAnimation:be,activeLanguage:E.activeLanguage,children:[(0,q.jsx)(Ft,{activeLanguage:E.activeLanguage,children:"en"==E.activeLanguage?null===(g=A[j])||void 0===g?void 0:g.en_name:null===(m=A[j])||void 0===m?void 0:m.ar_name}),!Qo.isEmpty(null===(f=A[j])||void 0===f?void 0:f.en_price)&&(0,q.jsxs)(Mt,{children:[(0,q.jsx)(Rt,{activeLanguage:E.activeLanguage,discounted:0!=pe,children:(0,et.T)(ge,Ue)}),0!=pe&&(0,q.jsx)(Ut,{activeLanguage:E.activeLanguage,children:(0,et.T)(ge*(1-parseFloat(pe)/100),Ue)})]}),!Qo.isEmpty(Re)&&(0,q.jsx)(Dt,{activeLanguage:E.activeLanguage,dangerouslySetInnerHTML:(0,Ko.b5)(Re)}),(qe?!(null!==Oe&&void 0!==Oe&&Oe.cart):We)&&(0,q.jsx)(Bt,{children:qe?(0,U.YO)(null===E||void 0===E?void 0:E.activeLanguage):"en"===E.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,q.jsx)(Ho.A,{macros:null===(v=A[j])||void 0===v?void 0:v.macros,activeLanguage:null===E||void 0===E?void 0:E.activeLanguage}),Pe&&(0,q.jsx)(qo.A,{options:D,formData:M,setFormData:R,formErrors:O,activeLanguage:E.activeLanguage,basePrice:xe,onPriceChange:ye}),!Pe&&(null===D||void 0===D?void 0:D.components)&&(0,q.jsx)(Wo,{formSchema:D,onPriceChange:ye,formData:M,setFormData:R,basePrice:xe,formErrors:O}),(0,q.jsxs)(Zt,{activeLanguage:E.activeLanguage,children:[(0,q.jsx)(Gt,{children:"en"==E.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,q.jsx)(eo,{activeLanguage:E.activeLanguage,onChange:e=>ve(e.target.value),placeholder:"en"==E.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),(null===Oe||void 0===Oe?void 0:Oe.cart)&&qe&&(0,q.jsx)(Wt,{CloseAnimation:be,children:(0,q.jsx)(qt,{type:"button",disabled:!0,"aria-disabled":"true",style:{opacity:.6,cursor:"not-allowed"},children:(0,U.YO)(null===E||void 0===E?void 0:E.activeLanguage)})}),(null===Oe||void 0===Oe?void 0:Oe.cart)&&!We&&!qe&&(0,q.jsxs)(Wt,{CloseAnimation:be,children:[(0,q.jsxs)(Vt,{CloseAnimation:be,children:[(0,q.jsx)(Yt,{onClick:()=>{J(Y+1)},children:"+"}),(0,q.jsx)(Xt,{children:Y}),(0,q.jsx)(Jt,{onClick:()=>{Y>1&&J(Y-1)},children:"-"})]}),(0,q.jsxs)(qt,{onClick:()=>{if(Pe){var e;const t={};if((null===(e=D.sizes)||void 0===e?void 0:e.length)>0&&(null===M||void 0===M||!M.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void H(t)}else if("{}"!==JSON.stringify(D)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(D,M);if(Object.keys(e).length>0)return void H(e)}let t=ge*(1-parseFloat(pe)/100);setTimeout((()=>{C(null),document.body.style.overflow="auto"}),800),V((0,tt.bE)(P,A[j],Y,M,t,fe)),we(!1),J(1),H({})},children:["en"==E.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",ge>0&&(0,q.jsx)(Ht,{children:(0,et.T)(Y*(ge*(1-pe/100)),Ue)})]})]})]}),(0,q.jsx)(St,{onClick:$e,CloseAnimation:be,children:(0,q.jsx)(At,{})}),(0,q.jsx)(Qt,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),ke(!0),setTimeout((()=>{ke(!1)}),4e3)},CloseAnimation:be,children:Ae?(0,q.jsx)($o.RXm,{}):(0,q.jsx)(rt.zU_,{})}),Z&&(0,q.jsxs)(oo,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;le.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-se.current<300&&(te((e=>e>1?1:2.5)),ie({x:0,y:0})),se.current=t,ae.current={x:e.touches[0].clientX,y:e.touches[0].clientY},re(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(le.current){const e=i/le.current;te((t=>Math.min(Math.max(t*e,1),5)))}le.current=i}else if(1===e.touches.length&&ne&&ee>1){const t=e.touches[0].clientX-ae.current.x,o=e.touches[0].clientY-ae.current.y;ie((e=>({x:e.x+t,y:e.y+o}))),ae.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{le.current=null,re(!1)},children:[(0,q.jsx)(io,{onClick:()=>G(!1),children:(0,q.jsx)(l.$8F,{})}),(0,q.jsx)(no,{src:(()=>{const e=Ne[je];return e?e.url?(0,W.V)(e.url):Ee||"":""})(),style:{transform:`scale(${ee}) translate(${oe.x/ee}px, ${oe.y/ee}px)`},alt:"Zoom"})]})]}),document.body)}var Go=o(88233),ei=o(59534),ti=o(49301);const oi=o(78037);function ii(e){var t,o,n;let{menu:r,activeCategory:a,showPopup:l,searchText:s,carouselPosition:d,setcarouselPosition:c,setactiveCategory:p,categories:u}=e;const[h,x]=(0,i.useState)(null),[g,m]=(0,ve.ok)(),{restaurantName:f}=(0,b.g)(),v=window.location.hostname.split(".")[0],w="menugic"!==v&&"localhost"!==v&&"www"!==v&&"api"!==v&&"staging-api"!==v?v:f,j=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[w].activeLanguage})),C=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[w]})),$=(0,y.wA)(),[A,k]=(0,i.useState)((()=>new Set)),z=(0,i.useCallback)((async()=>{const e=(0,it.wU)(w);if(e)try{const{data:t}=await ye.A.get(ot.Vb,{headers:{Authorization:`Bearer ${e}`}}),o=(Array.isArray(t)?t:[]).map((e=>e.id));k(new Set(o))}catch{k(new Set)}else k(new Set)}),[w]);(0,i.useEffect)((()=>{z()}),[z]);const[S,_]=(0,i.useState)([]),[T,L]=(0,i.useState)([]),I=(0,i.useRef)(),P=(0,i.useRef)(),E="all-items"===a,N=(null===C||void 0===C?void 0:C.all_items_style)||"grid",F=a&&!E?String(a):null,{data:D,fetchNextPage:B,hasNextPage:M,isFetchingNextPage:R}=(0,Go.w)(F),{data:H,fetchNextPage:V,hasNextPage:Y,isFetchingNextPage:J}=(0,ei.u)(E?null===C||void 0===C?void 0:C.id:null),X=(null===H||void 0===H||null===(t=H.pages)||void 0===t?void 0:t.flat())||[],K=()=>{const e=null===T||void 0===T?void 0:T.map((e=>{if(e.current){var t;const o=null===(t=e.current)||void 0===t?void 0:t.getBoundingClientRect();return{x:o.left,y:o.top,width:o.width}}return null}));_(e)};(0,i.useEffect)((()=>{g.get("productId")&&x(null)}),[g]),(0,i.useEffect)((()=>{K()}),[T]),(0,i.useEffect)((()=>{var e;if(r&&null!==a&&(null===D||void 0===D||null===(e=D.pages)||void 0===e?void 0:e.flat().length)>0){var t,o;const e=null===D||void 0===D||null===(t=D.pages)||void 0===t||null===(o=t.flat())||void 0===o?void 0:o.filter((e=>(e["en"===j?"en_name":"ar_name"]||e.en_name||e.ar_name||"").toLowerCase().includes(s.toLowerCase()))).map((()=>i.createRef()));L(e)}}),[r,a,s,D]),(0,i.useEffect)((()=>{const e=()=>{K()};return window.addEventListener("scroll",e),()=>{window.removeEventListener("scroll",e)}}),[T]),(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e[0].isIntersecting&&M&&!R&&B()}),{threshold:.1});return I.current&&e.observe(I.current),()=>{I.current&&e.unobserve(I.current)}}),[M,R,B]),(0,i.useEffect)((()=>{if(!E)return;const e=new IntersectionObserver((e=>{e[0].isIntersecting&&Y&&!J&&V()}),{threshold:.2});return P.current&&e.observe(P.current),()=>{P.current&&e.unobserve(P.current)}}),[V,Y,E,J]);const Q=(null===D||void 0===D||null===(o=D.pages)||void 0===o||null===(n=o.flat())||void 0===n?void 0:n.filter((e=>!(Boolean(null===e||void 0===e?void 0:e.hide)||1===Number(null===e||void 0===e?void 0:e.hide))&&(e["en"===j?"en_name":"ar_name"]||e.en_name||e.ar_name||"").toLowerCase().includes(s.toLowerCase()))))||[],Z=i.useMemo((()=>{if(!E)return[];return(u||[]).filter((e=>!e.isAllItems)).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))).map((e=>{const t=X.filter((t=>{if(Boolean(null===t||void 0===t?void 0:t.hide)||1===Number(null===t||void 0===t?void 0:t.hide))return!1;if(t.category_id!=e.id)return!1;const o=t["en"===j?"en_name":"ar_name"]||"";return!s||function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").toLowerCase().includes(s.toLowerCase())}(o)})).sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));return{category:e,items:t}})).filter((e=>e.items.length>0))}),[j,X,u,E,s]);console.log(Q);const[G,ee]=(0,i.useState)(d),[te,oe]=(0,i.useState)(!1),[ie,ne]=(0,i.useState)(u.length<4?3:4);(0,i.useRef)(0),(0,i.useRef)(0);return(0,i.useEffect)((()=>{ee(u.findIndex((e=>e.id==a)))}),[a]),(0,i.useEffect)((()=>{E&&x(null)}),[E]),(0,q.jsx)(be,{activeCategory:a,children:E?(0,q.jsxs)(je,{children:[Z.map((e=>(0,q.jsxs)(Ce,{children:[(0,q.jsx)($e,{activeLanguage:j,children:"en"===j?e.category.en_category:e.category.ar_category}),"list"===N?(0,q.jsx)(Te,{children:e.items.map(((e,t)=>{var o,i,n,r;const a=u.find((t=>t.id==e.category_id));let l;l=a&&0!==parseFloat(a.discount||0)?parseFloat(a.discount||0):parseFloat(e.discount||0);const s=0!==l?parseFloat(e.en_price)*(1-parseFloat(l)/100):parseFloat(e.en_price),d=(0,at.Q)(null===C||void 0===C?void 0:C.currency),c=null!==(o=null===(i=e.images)||void 0===i?void 0:i.findIndex((t=>t.id==e.new_cover_id)))&&void 0!==o?o:0,p=null===(n=e.images)||void 0===n||null===(r=n[c])||void 0===r?void 0:r.url,h=JSON.parse((null===C||void 0===C?void 0:C.features)||"{}"),x=(0,U.Ah)(e,u),f=x||Boolean(null===e||void 0===e?void 0:e.out_of_stock)||1===Number(null===e||void 0===e?void 0:e.out_of_stock),v=!oi.isEmpty(null===e||void 0===e?void 0:e.form_json)&&!oi.isEmpty(JSON.parse((null===e||void 0===e?void 0:e.form_json)||"{}")),y=!oi.isEmpty(null===a||void 0===a?void 0:a.form_json)&&!oi.isEmpty(JSON.parse((null===a||void 0===a?void 0:a.form_json)||"{}")),b=v||y,A=t=>{if(t.preventDefault(),t.stopPropagation(),null===h||void 0===h||!h.cart||f)return;if(b){const t=new URLSearchParams(g);return t.set("productId",e.id),t.set("categoryId","all-items"),m(t),window.history.pushState({},"",`?${t.toString()}`),void(document.body.style.overflow="hidden")}const o=parseFloat((null===e||void 0===e?void 0:e.en_price)||"0")*(1-parseFloat(l)/100);$((0,tt.bE)(w,e,1,{},o,"")),ti.oR.success("en"===j?"Added to cart":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629")};return(0,q.jsxs)(De,{children:[(0,q.jsxs)(Le,{onClick:()=>{const t=new URLSearchParams(g);t.set("productId",e.id),t.set("categoryId","all-items"),m(t),window.history.pushState({},"",`?${t.toString()}`),document.body.style.overflow="hidden"},style:{cursor:"pointer"},children:[(0,q.jsx)(Ie,{children:p&&(0,q.jsx)("img",{src:(0,W.V)(p),alt:"en"===j?e.en_name:e.ar_name})}),(0,q.jsxs)(Pe,{activeLanguage:j,children:[(0,q.jsx)(Ee,{children:"en"===j?e.en_name:e.ar_name}),e.en_price&&(0,q.jsxs)(Ne,{activeLanguage:j,children:[0!==l&&(0,q.jsx)(Fe,{children:(0,et.T)(parseFloat(e.en_price),d)}),(0,q.jsx)("span",{children:(0,et.T)(s,d)})]})]})]}),((null===h||void 0===h?void 0:h.cart)||x)&&(f?(0,q.jsx)(_e,{activeLanguage:j,children:x?(0,U.YO)(j):"en"===j?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}):(0,q.jsx)(Se,{type:"button",onClick:A,onMouseDown:e=>{e.stopPropagation(),e.preventDefault()},onTouchEnd:e=>{e.preventDefault(),e.stopPropagation(),A(e)},activeLanguage:j,title:"en"===j?"Add to cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",children:(0,q.jsx)(rt._xK,{size:12})}))]},e.id)}))}):(0,q.jsx)(we,{$noMinHeight:!0,children:e.items.map(((t,o)=>(0,q.jsx)(st,{index:o,plate:t,activePlate:null,setactivePlate:x,showPopup:l,setSearchParams:m,searchParams:g,activeCategoryId:e.category.id,categories:u,disableDetails:!1,wishlistIds:A,onWishlistChange:z},t.id)))})]},e.category.id))),Y&&(0,q.jsx)("div",{ref:P,style:{height:"40px"}}),J&&(0,q.jsx)(Ae,{children:(0,q.jsxs)(ke,{children:[(0,q.jsx)(ze,{}),"en"===j?"Loading more...":"\u062c\u0627\u0631\u064a \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0632\u064a\u062f..."]})})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(we,{activePlate:h,children:[null===r||void 0===r?void 0:r.map(((e,t)=>{if(a==e.id)return(0,q.jsxs)(q.Fragment,{children:[Q.map(((e,t)=>(0,q.jsx)(st,{index:t,plate:e,activePlate:h,setactivePlate:x,ref:T[t],showPopup:l,setSearchParams:m,searchParams:g,activeCategoryId:a,categories:u,wishlistIds:A,onWishlistChange:z}))),D&&!s&&0===(null===Q||void 0===Q?void 0:Q.length)&&(0,U.$1)(e)&&(0,q.jsx)(O.nE,{lang:j})]})})),(0,q.jsx)("div",{ref:I,style:{height:"20px"}})]}),null!==h&&!g.get("productId")&&(0,q.jsx)(Zo,{menu:null===r||void 0===r?void 0:r.find((e=>e.id===a)),activePlate:h,setactivePlate:x,plates:Q,productPositions:S,activeCategoryId:a,categories:u,setSearchParams:m,searchParams:g})]})})}var ni=o(53552);const ri=r.Ay.div`
position: fixed;
bottom: ${e=>"location"==e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
visibility: ${e=>"location"==e.showPopup?"visible":"hidden"};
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
`,ai=(r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,r.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),li=r.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: calc(var(--app-vh, 1vh) * 10);
`,si=r.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,di=(r.Ay.div`
display: flex;
  flex-direction: row;
  gap:10px;
  align-items: center;
  

`,r.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor}

`,r.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor};
 text-decoration: none;


`,(0,r.Ay)(a.meu)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,r.Ay)(ct.IW4)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(w.gwi)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,r.Ay)(ct.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),ci=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,pi=r.Ay.div`
width: 90%;
margin-top: 10px;

`,ui=r.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,hi=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,xi=(r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;

`,r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`),gi=r.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,mi=(0,r.Ay)(rt.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,fi=((0,r.Ay)(ct._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,r.Ay)(rt.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),vi=(0,r.Ay)(ni.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,yi=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,bi=r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,wi=(0,r.Ay)(w.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`,ji=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 50px;
gap:25px;
margin-top: 30px;
`,Ci=r.Ay.button`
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
font-size: 18px;
gap:15px;
position: relative;
&:focus{
  outline: none;
}
/* overflow: hidden; */
transition: all 0.2s ease-in-out;
`,$i=r.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,Ai=r.Ay.div`
position: absolute;
width:10%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,ki=r.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${$i} 0.5s ease-in-out infinite; /* Infinite animation */

 `,zi=r.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,Si=r.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${zi} 0.5s ease-in-out;
 z-index: 4;

 `,_i=r.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,Ti=(0,r.Ay)(ct.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${_i} 0.7s ease-in-out;

`,Li=r.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Ii=r.Ay.ul`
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
  max-height: 300px;
  background-color:${e=>e.theme.mainColor} ;
  color:${e=>e.theme.popupbackgroundColor};
  width: 100%;
  animation: ${Li} 1s ease-in-out;
  overflow: hidden;

`,Pi=r.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: 17px;

`,Ei=r.Ay.button`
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
font-size: 18px;
&:focus{
  outline: none;
};
position: relative;
`,Ni=r.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Fi=r.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,Di=r.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 50px;
`,Bi=r.Ay.div`
  display: flex;
  flex-direction: row;
  width: 15px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,Mi=(r.Ay.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${e=>e.theme.mainColor};
`,r.Ay.div`
  width: 5px;
  height: 5px;
  position: absolute;
  border-radius: 50%;
  background-color: ${e=>e.theme.popupbackgroundColor};
`,r.Ay.a`
 font-size:15px;
 font-weight: 300;
 flex: 1;
 color: ${e=>e.theme.popupTextColor};
 display: flex;
 align-items: center;
 margin-left: 20px;
 height: 100%;

 `),Ri=r.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Ui=r.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Oi=o(37444),Wi=o(37740);function qi(e){var t,o,n,r;let{restaurant:l,showPopup:s,popupHandler:d}=e;const{restaurantName:c}=(0,b.g)(),p=window.location.hostname.split(".")[0],u="menugic"!==p&&"localhost"!==p&&"www"!==p&&"api"!==p&&"staging-api"!==p?p:c,h=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[u].activeLanguage})),[x,g]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{d(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,q.jsxs)(ri,{showPopup:s,children:[(0,q.jsx)(di,{onClick:()=>{d(null)}}),(0,q.jsx)(li,{children:(0,q.jsx)(ai,{children:(m=null===l||void 0===l?void 0:l.name,m.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,q.jsxs)(ji,{children:[(0,q.jsx)(Ci,{activeButton:x,onClick:()=>{g("Call"==x?"":"Call")},children:"Call"!==x?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Oi._Xz,{size:"25px"}),"en"==h?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Ii,{activeButton:x,children:null===l||void 0===l||null===(t=l.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,q.jsx)(Pi,{children:(0,q.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,q.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,q.jsx)(Ai,{activeButton:x,children:(0,q.jsx)(ki,{activeButton:x})}),(0,q.jsx)(Si,{activeButton:x,children:"en"==h?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,q.jsx)(Ti,{activeButton:x})]})}),(0,q.jsx)(Ei,{activeButton:x,onClick:()=>{g("Message"==x?"":"Message")},children:"Message"!==x?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(rt.EcP,{size:"25px"}),"en"==h?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Ii,{activeButton:x,children:null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.map((e=>(0,q.jsx)(Pi,{children:(0,q.jsxs)("a",{href:`https://wa.me/${(0,Wi.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===l||void 0===l?void 0:l.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,q.jsx)(Ai,{activeButton:x,children:(0,q.jsx)(ki,{activeButton:x})}),(0,q.jsx)(Si,{activeButton:x,children:"en"==h?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,q.jsx)(Ti,{activeButton:x})]})})]}),(0,q.jsxs)(si,{children:[(null===l||void 0===l||null===(n=l.branches)||void 0===n?void 0:n.name)&&(0,q.jsx)(Ni,{children:"Branches"}),(0,q.jsx)(Fi,{children:null===l||void 0===l||null===(r=l.branches)||void 0===r?void 0:r.map(((e,t)=>{var o;return e.name&&(0,q.jsx)(q.Fragment,{children:(0,q.jsxs)(Di,{children:[t!==(null===l||void 0===l||null===(o=l.branches)||void 0===o?void 0:o.length)-1&&(0,q.jsx)(Ri,{index:t,children:(0,q.jsx)(Ui,{})}),(0,q.jsx)(Bi,{children:(0,q.jsx)(a.sIY,{})}),(0,q.jsx)(Mi,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,q.jsx)(pi,{children:(0,q.jsx)(ci,{children:"en"==h?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,q.jsxs)(ui,{children:[l.socialMedia.find((e=>"Instagram"==e.platform))&&(0,q.jsx)(hi,{href:`https://${l.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,q.jsx)(fi,{})}),l.socialMedia.find((e=>"Facebook"==e.platform))&&(0,q.jsx)(gi,{href:`https://${l.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,q.jsx)(mi,{})}),l.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,q.jsx)(xi,{href:`https://${l.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,q.jsx)(vi,{})})]}),(0,q.jsxs)(yi,{children:["Copyright",(0,q.jsx)(wi,{})," ",(new Date).getFullYear()," "," ",(0,q.jsx)(bi,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var m}const Hi=r.Ay.div`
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
`,Vi=((0,r.Ay)(ct.WQq)`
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
max-height: calc(var(--app-vh, 1vh) * 35);
width: 100%;
overflow: scroll;
margin-top: 20px;

`,r.Ay.div`
height: calc(var(--app-vh, 1vh) * 35);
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
height: calc(var(--app-vh, 1vh) * 11);
margin-top: calc(var(--app-vh, 1vh) * 1);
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

`,(0,r.Ay)(w.pS_)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`;var Yi=o(84063),Ji=o(479),Xi=o(69677);const Ki=r.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,Qi=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Zi=r.Ay.div`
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
`,Gi=r.Ay.div`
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
  animation: ${Ki} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,en=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,tn=r.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,on=r.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,nn=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,rn=r.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,an=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,ln=r.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,sn=r.Ay.button`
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
`,dn=r.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,cn=r.Ay.button`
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
`,pn=r.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,un="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",hn=r.Ay.span`
  ${un}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,xn=r.Ay.span`
  ${un}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,gn=r.Ay.span`
  ${un}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,mn=r.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,fn=r.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,vn=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,yn=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,bn=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,wn=r.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,jn=r.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var Cn=o(39585);const $n=["Size:","\u0627\u0644\u062d\u062c\u0645:"],An=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],kn=["Remove:","\u0628\u062f\u0648\u0646:"];function zn(e){let{restaurant:t,activeLanguage:o}=e;const i=(0,y.wA)(),{restaurantName:r}=(0,b.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,y.d4)((e=>e.cart[l]||[])),d=s.reduce(((e,t)=>e+t.price*t.quantity),0),c="ar"===o?"ar":"en",p=e=>{const t=(0,Cn.qh)(e,c);if(!t.length)return null;const{sizeLabel:o,addonLabels:i,removalLabels:n,legacyLines:r}=function(e){const t={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let o=null;for(const i of e)"heading"===i.type?o=$n.includes(i.text)?"size":An.includes(i.text)?"addons":kn.includes(i.text)?"removals":"legacy":"size"===o?t.sizeLabel=i.text:"addons"===o?t.addonLabels.push(i.text):"removals"===o?t.removalLabels.push(i.text):t.legacyLines.push(i.text);return t}(t),a=Boolean(o||i.length||n.length);return(0,q.jsxs)(q.Fragment,{children:[a&&(0,q.jsxs)(pn,{children:[o&&(0,q.jsx)(hn,{children:"ar"===c?`\u0627\u0644\u062d\u062c\u0645: ${o}`:`Size: ${o}`}),i.map((e=>(0,q.jsxs)(xn,{children:["+ ",e]},e))),n.map((e=>(0,q.jsx)(gn,{children:e},e)))]}),r.map(((e,t)=>(0,q.jsx)(fn,{children:e},t)))]})},u=(0,at.Q)(null===t||void 0===t?void 0:t.currency);if(0===s.length)return(0,q.jsx)(Qi,{children:(0,q.jsx)(jn,{children:"ar"===c?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const h=e=>{var t;const o=null===(t=e.images)||void 0===t?void 0:t[0];return o&&o.url?(0,W.V)(o.url):""};return(0,q.jsx)(Qi,{children:(0,q.jsxs)(Zi,{children:[s.map((e=>{const t="ar"===c?e.ar_name:e.en_name,o=(0,et.T)(e.price*e.quantity,u);return(0,q.jsx)(Gi,{children:(0,q.jsxs)(en,{children:[(0,q.jsx)(tn,{src:h(e),alt:t}),(0,q.jsxs)(on,{children:[(0,q.jsx)(nn,{title:t,children:t}),p(e),e.instruction&&(0,q.jsxs)(mn,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,q.jsxs)(rn,{children:[(0,q.jsx)(an,{children:o}),(0,q.jsxs)(ln,{children:[(0,q.jsx)(sn,{onClick:()=>{return t=e.uniqueId,void((o=e.quantity)>1&&i((0,tt.v)(l,t,o-1)));var t,o},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,q.jsx)(dn,{children:e.quantity}),(0,q.jsx)(sn,{onClick:()=>{return t=e.uniqueId,o=e.quantity,i((0,tt.v)(l,t,o+1));var t,o},"aria-label":"increase quantity",children:"+"})]}),(0,q.jsx)(cn,{onClick:()=>{return t=e.uniqueId,i((0,tt.dt)(l,t));var t},"aria-label":"remove item",children:(0,q.jsx)(rt.qbC,{})})]})]})},e.uniqueId)})),(0,q.jsx)(n.o,{restaurant:t,activeLanguage:o}),(0,q.jsx)(vn,{children:(0,q.jsxs)(yn,{children:[(0,q.jsx)(bn,{children:"ar"===c?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,q.jsx)(wn,{children:(0,et.T)(d,u)})]})})]})})}var Sn=o(55738);const _n=r.Ay.div`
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

`;function Tn(e){let{deliveryType:t,branches:o,selectedBranch:i,setSelectedBranch:n,setErrors:a,errors:l}=e;const s=(0,r.DP)(),d=(o||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===t}))),c={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.branch?"rgba(255, 68, 68, 0.1)":s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.branch?"#ff4444":s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:t.isDisabled?"#999":s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent",cursor:t.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,q.jsx)(_n,{children:(0,q.jsx)(Sn.Ay,{value:d.find((e=>{var t;return(null===(t=e.branch)||void 0===t?void 0:t.id)===(null===i||void 0===i?void 0:i.id)})),onChange:e=>{e&&!e.isDisabled&&(n(e.branch),a({...l,branch:""}))},options:d,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:c,formatOptionLabel:e=>(0,q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,q.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===t&&(0,q.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}const Ln=r.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,In=(r.Ay.div`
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
`),Pn=r.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,En=r.Ay.input`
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
`,Nn=(0,r.Ay)(p.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,Fn=r.i7`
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
  animation: ${Fn} 1s linear infinite; /* Apply animation */
`;var Dn=o(78536);function Bn(e){var t;let{selectedBranch:o,selectedRegion:n,onRegionChange:a,setErrors:l,errors:s,onRegionsChange:d}=e;const c=(0,r.DP)(),[p,u]=(0,i.useState)(!1),[h,x]=(0,i.useState)(""),{response:g,isLoading:m}=(0,Dn.w)({branch_id:o.id,onSuccess:()=>{}});(0,i.useEffect)((()=>{var e;m||d((null===g||void 0===g||null===(e=g.data)||void 0===e?void 0:e.regions)||[])}),[m,g,d]),(0,i.useEffect)((()=>{a("")}),[o,a]);const f=((null===g||void 0===g||null===(t=g.data)||void 0===t?void 0:t.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=f.filter((e=>e.label.toLowerCase().includes(h.toLowerCase()))),y={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==s&&void 0!==s&&s.region?"rgba(255, 68, 68, 0.1)":c.mainColor?`${c.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:c.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==s&&void 0!==s&&s.region?"#ff4444":c.mainColor||c.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:c.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:c.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:c.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:c.categoryUnActive||"#ffffff",border:`1px solid ${c.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:c.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?c.categoryUnActive||"#ffffff":t.isFocused?c.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!m&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Ln,{children:(0,q.jsx)(Sn.Ay,{value:f.find((e=>e.value===n)),onMenuOpen:()=>u(!0),onMenuClose:()=>u(!1),onChange:e=>{a((null===e||void 0===e?void 0:e.value)||""),x(""),l({...s,region:""})},options:v,placeholder:"Select Region",styles:y,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),p&&(0,q.jsx)(In,{children:(0,q.jsxs)(Pn,{children:[(0,q.jsx)(En,{placeholder:"Search",value:h,onChange:e=>{x(e.target.value)}}),(0,q.jsx)(Nn,{})]})})]})}const Mn=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Rn=r.Ay.div`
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
`,Un=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,On=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,Wn=(r.Ay.select`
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
`,r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`),qn=e=>e.theme.mainColor||e.theme.maincolor||"#007bff",Hn=e=>e.theme.popupTextColor||"#00112b",Vn=r.Ay.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$n||1}, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: color-mix(in srgb, ${Hn} 5%, transparent);
  border: 1px solid ${e=>e.$error?"#ff4444":`color-mix(in srgb, ${Hn(e)} 8%, transparent)`};
`,Yn=r.Ay.button`
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 9px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, ${Hn} 72%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;

  svg { transition: color 0.2s; }

  &:hover { color: ${Hn}; }

  &[aria-checked="true"] {
    background: color-mix(in srgb, #ffffff 65%, ${e=>e.theme.categoryUnActive||"#ffffff"});
    color: ${Hn};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1.5px ${qn};
  }
  &[aria-checked="true"] svg { color: ${qn}; }

  /* Bootstrap gives every focused button a ring, even after a tap; show it for keyboards only. */
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid ${qn}; outline-offset: 2px; }
`,Jn=e=>(0,q.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),Xn={Delivery:Jn((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("circle",{cx:"6",cy:"16.5",r:"3"}),(0,q.jsx)("circle",{cx:"18",cy:"16.5",r:"3"}),(0,q.jsx)("path",{d:"M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5"})]})),TakeAway:Jn((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("path",{d:"M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"}),(0,q.jsx)("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]})),DineIn:Jn((0,q.jsx)("path",{d:"M7 4v8h10M7 12v8M17 12v8M5 12h14"}))};function Kn(e){var t,o;let{formData:i,updateFormData:n,restaurant:r,errors:a,setErrors:l,activeLanguage:s="en"}=e;const d="ar"===s;let c={};try{c=JSON.parse((null===r||void 0===r?void 0:r.features)||"{}")}catch(u){c={}}const p=[c.delivery_order&&{value:"Delivery",label:d?"\u062a\u0648\u0635\u064a\u0644":"Delivery"},c.takeaway_order&&{value:"TakeAway",label:d?"\u0627\u0633\u062a\u0644\u0627\u0645":"Take Away"},c.dinein_order&&{value:"DineIn",label:d?"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645":"Dine In"}].filter(Boolean);return(0,q.jsxs)(Mn,{children:[(0,q.jsx)(Un,{children:d?"\u0643\u064a\u0641 \u062a\u0631\u064a\u062f \u0637\u0644\u0628\u0643\u061f":"How do you want it?"}),(0,q.jsx)(On,{children:d?"\u0627\u062e\u062a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643":"Choose how you would like to receive your order"}),(0,q.jsxs)(Rn,{children:[(0,q.jsx)(Vn,{role:"radiogroup","aria-label":d?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0637\u0644\u0628":"Order type",$n:p.length,$error:!!a.deliveryType,children:p.map((e=>(0,q.jsxs)(Yn,{type:"button",role:"radio","aria-checked":i.deliveryType===e.value,onClick:()=>(e=>{var t;e!==i.deliveryType&&(n({deliveryType:e||"",selectedBranch:(null===r||void 0===r||null===(t=r.branches)||void 0===t?void 0:t[0])||null,selectedRegion:""}),l({}))})(e.value),children:[Xn[e.value],(0,q.jsx)("span",{children:e.label})]},e.value)))}),a.deliveryType&&(0,q.jsx)(Wn,{children:a.deliveryType})]}),(null===r||void 0===r||null===(t=r.branches)||void 0===t?void 0:t.length)>1&&!(()=>{var e;return null===r||void 0===r||null===(e=r.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,q.jsxs)(Rn,{children:[(0,q.jsx)(Tn,{deliveryType:i.deliveryType,branches:null===r||void 0===r?void 0:r.branches,selectedBranch:i.selectedBranch,setSelectedBranch:e=>n({selectedBranch:e,selectedRegion:""}),setErrors:l,errors:a}),a.branch&&(0,q.jsx)(Wn,{children:a.branch})]}),i.selectedBranch&&"Delivery"===i.deliveryType&&Array.isArray(i.regions)&&i.regions.length>0&&(0,q.jsxs)(Rn,{children:[(0,q.jsx)(Bn,{selectedRegion:i.selectedRegion,onRegionChange:e=>n({selectedRegion:e}),selectedBranch:1===(null===r||void 0===r||null===(o=r.branches)||void 0===o?void 0:o.length)?null===r||void 0===r?void 0:r.branches[0]:i.selectedBranch,setErrors:l,errors:a,onRegionsChange:e=>n({regions:e})}),a.region&&(0,q.jsx)(Wn,{children:a.region})]})]})}var Qn=o(39019),Zn=o(29380);const Gn=r.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,er=r.Ay.button`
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
`,tr=r.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,or=r.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,ir=r.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,nr=r.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,rr=r.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function ar(e){let{onLocationSelect:t,selectedLocation:o,hasError:i,googleMapsApiKey:n,activeLanguage:a="en"}=e;const l=(0,r.DP)();return n?(0,q.jsx)(Qn.A,{apiKey:n,onLocationConfirm:t,selectedLocation:o,hasError:i,theme:l,activeLanguage:a}):(0,q.jsx)(lr,{onLocationSelect:t,selectedLocation:o,hasError:i,activeLanguage:a})}function lr(e){let{onLocationSelect:t,selectedLocation:o,hasError:n,activeLanguage:r}=e;const a=(0,Zn.J)(r).location,[l,s]=(0,i.useState)(!1),[d,c]=(0,i.useState)("");return(0,q.jsxs)(Gn,{children:[(0,q.jsxs)(er,{type:"button",onClick:()=>{navigator.geolocation?(s(!0),c(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:o,longitude:i}=e.coords,n={latitude:o,longitude:i,address:`${o.toFixed(6)}, ${i.toFixed(6)}`};t(n),s(!1)}),(()=>{c(a.failed),s(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):c(a.unsupported)},disabled:l,variant:"current",children:[(0,q.jsx)(rt.hO$,{}),l?a.locating:a.useCurrent]}),(0,q.jsxs)(er,{type:"button",onClick:()=>{if(o){const e=`https://www.google.com/maps?q=${o.latitude},${o.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,q.jsx)(rt.vq8,{}),o?a.view:a.select]}),o&&(0,q.jsxs)(tr,{children:[(0,q.jsx)(or,{children:a.selected}),(0,q.jsx)(ir,{children:o.address||`${o.latitude}, ${o.longitude}`}),o.latitude&&o.longitude&&(0,q.jsx)(nr,{href:`https://www.google.com/maps?q=${o.latitude},${o.longitude}`,target:"_blank",rel:"noopener noreferrer",children:a.openMaps})]}),d&&(0,q.jsx)(rr,{children:d}),n&&!o&&(0,q.jsx)(rr,{children:a.required})]})}var sr=o(63262);const dr=r.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,cr=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,pr=r.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,ur=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,hr=r.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,xr=r.Ay.input`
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
`,gr=r.Ay.textarea`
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
`,mr=r.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,fr=r.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function vr(e){let{formData:t,updateFormData:o,errors:n,restaurantName:a,restaurant:l,activeLanguage:s="en"}=e;const d=(0,r.DP)(),[c,p]=(0,i.useState)([]),[u,h]=(0,i.useState)(!1),x=(0,i.useRef)(!1),g=(e,t)=>"ar"===s?t:e,m=(0,i.useMemo)((()=>{try{return null!==l&&void 0!==l&&l.features?JSON.parse(l.features):{}}catch{return{}}}),[null===l||void 0===l?void 0:l.features]).google_maps_integrated&&(null===l||void 0===l?void 0:l.google_maps_api_key)||null,f=(0,i.useMemo)((()=>(0,Xi.u0)(l)),[l]),v=(0,i.useMemo)((()=>({control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:d.mainColor||d.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(d.mainColor?`${d.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:d.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:d.mainColor||d.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:d.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:d.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:d.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:d.categoryUnActive||"#ffffff",border:`1px solid ${d.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:d.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?d.categoryUnActive||"#ffffff":t.isFocused?d.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[d]),y=(0,i.useMemo)((()=>[{value:"__manual__",label:0===c.length?g("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):g("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...c.map((e=>({value:String(e.id),label:`${e.label||g("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${g("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[c,s]),b=(0,i.useMemo)((()=>{if(null==t.selectedAddressId)return y[0]||null;const e=String(t.selectedAddressId);return y.find((t=>t.value===e))||y[0]||null}),[y,t.selectedAddressId]);(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType||!a)return void p([]);const e=(0,it.wU)(a);if(!e)return void p([]);let o=!1;return h(!0),ye.A.get(ot.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:t}=e;o||p(t.addresses||[])})).catch((()=>{o||p([])})).finally((()=>{o||h(!1)})),()=>{o=!0}}),[t.deliveryType,a]),(0,i.useEffect)((()=>{"Delivery"!==t.deliveryType&&(x.current=!1)}),[t.deliveryType]),(0,i.useEffect)((()=>{if("Delivery"!==t.deliveryType)return;if(!c.length||x.current)return;const e=c.find((e=>e.is_default));e&&!String(t.fullAddress||"").trim()&&(x.current=!0,o({selectedAddressId:e.id,fullAddress:e.full_address}))}),[c,t.deliveryType,t.fullAddress,o]);const w=e=>{const{name:t,value:i}=e.target;o("fullAddress"!==t?{[t]:i}:{[t]:i,selectedAddressId:null})};return(0,q.jsxs)(dr,{children:[(0,q.jsx)(cr,{children:g("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,q.jsx)(pr,{children:g("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{children:g("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,q.jsx)(xr,{type:"text",name:"fullName",value:t.fullName,onChange:w,placeholder:g("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!n.fullName}),n.fullName&&(0,q.jsx)(mr,{children:n.fullName})]}),(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{children:g("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,q.jsx)(xr,{type:"tel",name:"phoneNumber",value:t.phoneNumber,onChange:w,placeholder:g("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!n.phoneNumber}),n.phoneNumber&&(0,q.jsx)(mr,{children:n.phoneNumber})]}),"Delivery"===t.deliveryType&&(0,q.jsxs)(q.Fragment,{children:[(0,it.wU)(a)&&(0,q.jsxs)(ur,{children:[(0,q.jsxs)(hr,{children:[g("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),u?` (${g("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,q.jsx)(Rn,{children:(0,q.jsx)(Sn.Ay,{value:b,onChange:e=>{if(!e||"__manual__"===e.value)return void o({selectedAddressId:null});const t=parseInt(e.value,10),i=c.find((e=>e.id===t));i&&o({selectedAddressId:t,fullAddress:i.full_address})},options:y,isSearchable:!1,isDisabled:u,styles:v,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===s})}),(0,q.jsx)(fr,{children:g("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),m&&(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{children:g("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,q.jsx)(ar,{onLocationSelect:e=>{o({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:t.selectedLocation,hasError:!!n.fullAddress&&!t.selectedLocation,googleMapsApiKey:m,activeLanguage:s})]}),(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{children:g("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,q.jsx)(gr,{name:"fullAddress",value:t.fullAddress,onChange:w,placeholder:g("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!n.fullAddress,rows:"3"}),n.fullAddress&&(0,q.jsx)(mr,{children:n.fullAddress})]})]}),"DineIn"===t.deliveryType&&(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{children:g("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,q.jsx)(xr,{type:"number",name:"tableNumber",value:t.tableNumber,onChange:w,placeholder:g("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!n.tableNumber}),n.tableNumber&&(0,q.jsx)(mr,{children:n.tableNumber})]}),f.length>0&&(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{as:"span",id:"checkout-payment-label",children:g("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,q.jsx)(sr.A,{methods:f,value:t.paymentMethod,onChange:e=>o({paymentMethod:e}),activeLanguage:s,deliveryType:t.deliveryType,hasError:!!n.paymentMethod,ariaLabel:g("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),n.paymentMethod&&(0,q.jsx)(mr,{children:n.paymentMethod})]}),(0,q.jsxs)(ur,{children:[(0,q.jsx)(hr,{children:g("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,q.jsx)(gr,{name:"note",value:t.note,onChange:w,placeholder:g("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const yr=r.Ay.div`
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
`,br=r.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,wr=r.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,jr=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,Cr=r.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,$r=r.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: end;
  flex: 1;
  word-break: break-word;
`,Ar=r.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,kr=r.Ay.div`
  padding: 8px 0;
`,zr=r.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,Sr=r.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,_r=r.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,Tr=r.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: end;
`;function Lr(e){let{formData:t,restaurant:o,activeLanguage:i}=e;const{restaurantName:n}=(0,b.g)(),r=window.location.hostname.split(".")[0],a="menugic"!==r&&"localhost"!==r&&"www"!==r&&"api"!==r&&"staging-api"!==r?r:n,l=(0,y.d4)((e=>e.cart[a]||[])),s=l.reduce(((e,t)=>e+t.price*t.quantity),0),d=(0,at.Q)(null===o||void 0===o?void 0:o.currency),c=(0,Zn.J)(i),p=c.review;return(0,q.jsxs)(yr,{children:[(0,q.jsx)(wr,{children:p.title}),(0,q.jsxs)(br,{children:[(0,q.jsx)(wr,{style:{fontSize:"18px",marginBottom:"15px"},children:p.items}),(0,q.jsx)(Ar,{children:l.map((e=>{var t,o;return(0,q.jsx)(kr,{children:(0,q.jsxs)(zr,{children:[(0,q.jsx)(Sr,{src:(0,W.V)(null===(t=e.images)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.url),alt:"en"===i?e.en_name:e.ar_name}),(0,q.jsxs)($r,{style:{flex:2},children:[e.quantity,"x"," ",(0,q.jsx)("strong",{children:"en"===i?e.en_name:e.ar_name})]}),(0,q.jsx)($r,{children:(0,et.T)(e.price*e.quantity,d)})]})},e.uniqueId)}))}),(0,q.jsx)(_r,{}),(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.total}),(0,q.jsx)(Tr,{children:(0,et.T)(s,d)})]})]}),(0,q.jsxs)(br,{children:[(0,q.jsx)(wr,{style:{fontSize:"18px",marginBottom:"15px"},children:p.details}),(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.orderType}),(0,q.jsx)($r,{children:c.orderTypes[t.deliveryType]||t.deliveryType})]}),t.selectedBranch&&(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.branch}),(0,q.jsx)($r,{children:t.selectedBranch.name})]}),t.selectedRegion&&(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.region}),(0,q.jsx)($r,{children:t.selectedRegion})]}),t.paymentMethod&&(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.payment}),(0,q.jsx)($r,{children:(0,Xi._M)(t.paymentMethod,i,t.deliveryType)})]})]}),(0,q.jsxs)(br,{children:[(0,q.jsx)(wr,{style:{fontSize:"18px",marginBottom:"15px"},children:p.contact}),(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.name}),(0,q.jsx)($r,{children:t.fullName})]}),(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.phone}),(0,q.jsx)($r,{children:t.phoneNumber})]}),"Delivery"===t.deliveryType&&t.fullAddress&&(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.address}),(0,q.jsx)($r,{children:t.fullAddress})]}),"DineIn"===t.deliveryType&&t.tableNumber&&(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.table}),(0,q.jsx)($r,{children:t.tableNumber})]}),t.note&&(0,q.jsxs)(jr,{children:[(0,q.jsx)(Cr,{children:p.notes}),(0,q.jsx)($r,{children:t.note})]})]})]})}var Ir=o(21344);const Pr={card:{icon:rt.x1c,en:"Credit/Debit Card",ar:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062a\u0645\u0627\u0646",desc_en:"Pay securely online",desc_ar:"\u0627\u062f\u0641\u0639 \u0628\u0623\u0645\u0627\u0646 \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a",color:"#3b82f6"},whatsapp:{icon:rt.EcP,en:"WhatsApp",ar:"\u0648\u0627\u062a\u0633\u0627\u0628",desc_en:"Order via WhatsApp",desc_ar:"\u0627\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628",color:"#25d366"},cod:{icon:rt.MxO,en:"Cash on Delivery",ar:"\u0627\u0644\u062f\u0641\u0639 \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644",desc_en:"Pay when delivered",desc_ar:"\u0627\u062f\u0641\u0639 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645",color:"#f59e0b"},pay_at_store:{icon:rt.Tvt,en:"Pay at Store",ar:"\u0627\u0644\u062f\u0641\u0639 \u0641\u064a \u0627\u0644\u0645\u062a\u062c\u0631",desc_en:"Pay when you pick up",desc_ar:"\u0627\u062f\u0641\u0639 \u0639\u0646\u062f \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0645\u062a\u062c\u0631",color:"#8b5cf6"}};function Er(e){let{restaurant:t,activeLanguage:o,selectedMethod:i,onMethodChange:n,totalPrice:r,currencySymbol:a}=e,l={};try{l="string"===typeof(null===t||void 0===t?void 0:t.features)?JSON.parse(t.features):(null===t||void 0===t?void 0:t.features)||{}}catch{l={}}const s=!0===l.online_payment&&l.payment_methods||["whatsapp"],d="ar"===o;return(0,q.jsxs)("div",{style:{direction:d?"rtl":"ltr"},children:[(0,q.jsx)("div",{style:{fontSize:14,fontWeight:700,color:"#0f172a",marginBottom:12},children:d?"\u0627\u062e\u062a\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639":"Choose Payment Method"}),(0,q.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:10},children:s.map((e=>{const o=Pr[e];if(!o)return null;const r=o.icon,a=i===e,l=null!==t&&void 0!==t&&t.theme&&JSON.parse("string"===typeof t.theme?t.theme:"{}").mainColor||"#5eabb1";return(0,q.jsxs)("div",{onClick:()=>n(e),style:{padding:"16px 12px",borderRadius:14,cursor:"pointer",border:a?`2px solid ${l}`:"2px solid rgba(148,163,184,0.2)",background:a?`${l}08`:"#fff",display:"flex",flexDirection:"column",alignItems:"center",gap:8,transition:"all 0.2s"},children:[(0,q.jsx)(r,{size:24,color:a?l:o.color}),(0,q.jsx)("div",{style:{fontSize:13,fontWeight:600,color:"#0f172a",textAlign:"center"},children:d?o.ar:o.en}),(0,q.jsx)("div",{style:{fontSize:11,color:"#64748b",textAlign:"center"},children:d?o.desc_ar:o.desc_en})]},e)}))}),r>0&&(0,q.jsxs)("div",{style:{marginTop:14,padding:"10px 14px",borderRadius:10,background:"#f8fafc",fontSize:13,fontWeight:600,color:"#0f172a",textAlign:"center"},children:[d?"\u0627\u0644\u0645\u062c\u0645\u0648\u0639":"Total",": ",r," ",a]})]})}var Nr=o(25192),Fr=o(15533);const Dr={style:{base:{fontSize:"16px",color:"#0f172a",fontFamily:"-apple-system, BlinkMacSystemFont, sans-serif","::placeholder":{color:"#94a3b8"}},invalid:{color:"#dc2626"}}};function Br(e){let{clientSecret:t,onSuccess:o,onError:n,totalPrice:r,currencySymbol:a,activeLanguage:l}=e;const s=(0,Fr.t2)(),d=(0,Fr.HH)(),[c,p]=(0,i.useState)(!1),[u,h]=(0,i.useState)(null),x="ar"===l;return(0,q.jsxs)("form",{onSubmit:async e=>{if(e.preventDefault(),!s||!d||!t)return;p(!0),h(null);const{error:i,paymentIntent:r}=await s.confirmCardPayment(t,{payment_method:{card:d.getElement(Fr.hA)}});i?(h(i.message),null===n||void 0===n||n(i.message),p(!1)):"succeeded"===(null===r||void 0===r?void 0:r.status)&&(null===o||void 0===o||o(),p(!1))},children:[(0,q.jsx)("div",{style:{padding:"14px 16px",borderRadius:12,border:"1px solid rgba(148,163,184,0.3)",background:"#fff",marginBottom:12},children:(0,q.jsx)(Fr.hA,{options:Dr})}),u&&(0,q.jsx)("div",{style:{padding:"8px 12px",borderRadius:8,background:"#fef2f2",color:"#dc2626",fontSize:12,marginBottom:10},children:u}),(0,q.jsx)("button",{type:"submit",disabled:!s||c,style:{width:"100%",padding:"14px 0",borderRadius:12,border:"none",background:c?"#94a3b8":"#5eabb1",color:"#fff",fontSize:15,fontWeight:700,cursor:c?"default":"pointer",transition:"background 0.2s"},children:c?x?"\u062c\u0627\u0631\u064d \u0627\u0644\u062f\u0641\u0639...":"Processing...":x?`\u0627\u062f\u0641\u0639 ${r} ${a}`:`Pay ${r} ${a}`})]})}let Mr={};function Rr(e){let{publishableKey:t,clientSecret:o,onSuccess:i,onError:n,totalPrice:r,currencySymbol:a,activeLanguage:l}=e;return t&&o?(Mr[t]||(Mr[t]=(0,Nr.c)(t)),(0,q.jsx)(Fr.S8,{stripe:Mr[t],options:{clientSecret:o},children:(0,q.jsx)(Br,{clientSecret:o,onSuccess:i,onError:n,totalPrice:r,currencySymbol:a,activeLanguage:l})})):(0,q.jsx)("div",{style:{padding:20,textAlign:"center",color:"#94a3b8",fontSize:13},children:"Loading payment form..."})}const Ur=r.Ay.div`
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
`,Or=r.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,Wr=r.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,qr=(0,r.Ay)(Or)`
  margin-bottom: 0;
  flex: 1;
`,Hr=r.Ay.button`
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
`,Vr=(r.Ay.div`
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
`,r.Ay.div`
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
`,r.Ay.div`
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
`,r.Ay.div`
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
`),Yr=r.Ay.div`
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
`,Jr=r.Ay.button`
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
`;function Xr(e){var t;let{popupHandler:o,restaurant:n}=e;const{restaurantName:r}=(0,b.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,y.d4)((e=>e.cart[l]||[])),d=(0,y.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=(0,y.wA)(),[p,u]=(0,i.useState)(0),[h,x]=(0,i.useState)(0);(0,i.useEffect)((()=>x((e=>Math.max(e,p)))),[p]);const[g,m]=(0,i.useState)({deliveryType:"",selectedBranch:(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[f,v]=(0,i.useState)({}),w=(0,i.useMemo)((()=>(0,Xi.u0)(n)),[n]);(0,i.useEffect)((()=>{1===w.length&&m((e=>e.paymentMethod?e:{...e,paymentMethod:w[0].id}))}),[w]);const[j,C]=(0,i.useState)("whatsapp"),[$,A]=(0,i.useState)(null),[k,z]=(0,i.useState)(!1);let S={};try{S=JSON.parse((null===n||void 0===n?void 0:n.features)||"{}")}catch{S={}}const _=!0===S.online_payment,T=(0,Zn.J)(d),L=(0,Zn.bd)(_?["cart","orderType","details","payment","review"]:["cart","orderType","details","review"],d),{handleApiCallAsync:I,isPending:P}=(0,Yi.h)({onSuccess:()=>{}});(0,i.useEffect)((()=>{(async()=>{const e=(0,it.wU)(l);if(e)try{const{data:t}=await ye.A.get(ot.EY,{headers:{Authorization:`Bearer ${e}`}});m((e=>({...e,fullName:t.full_name||e.fullName,phoneNumber:t.phone_number||e.phoneNumber})))}catch{}})()}),[l]),(0,i.useEffect)((()=>{const e=(0,Zn.MQ)(null===n||void 0===n?void 0:n.features);e&&m((t=>t.deliveryType?t:{...t,deliveryType:e}))}),[n]);const E=e=>{m((t=>({...t,...e})));const t=Object.keys(e);v((e=>{const o={...e};return t.forEach((e=>{o[e]&&delete o[e]})),o}))},N=e=>{const t={};if(1===e){var o;if(g.deliveryType||(t.deliveryType=T.errors.deliveryType),!g.selectedBranch&&(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)>1){var i;(null===n||void 0===n||null===(i=n.branches)||void 0===i?void 0:i.some((e=>e.is_online)))||(t.branch=T.errors.branch)}"Delivery"===g.deliveryType&&g.selectedBranch&&Array.isArray(g.regions)&&g.regions.length>0&&!g.selectedRegion&&(t.region=T.errors.region)}else 2===e&&(g.fullName||(t.fullName=T.errors.fullName),g.phoneNumber||(t.phoneNumber=T.errors.phoneNumber),"Delivery"!==g.deliveryType||g.fullAddress||(t.fullAddress=T.errors.fullAddress),"DineIn"!==g.deliveryType||g.tableNumber||(t.tableNumber=T.errors.tableNumber),w.length>0&&!g.paymentMethod&&(t.paymentMethod=T.errors.paymentMethod));return v(t),0===Object.keys(t).length},F=(0,at.Q)(null===n||void 0===n?void 0:n.currency),D=s.reduce(((e,t)=>e+t.price*t.quantity),0);return(0,q.jsxs)(Ur,{children:[(0,q.jsxs)(Wr,{children:[(0,q.jsx)(qr,{children:L[p].label}),(0,q.jsx)(Hr,{onClick:()=>o(null),"aria-label":T.close,children:"\u2715"})]}),(0,q.jsx)(Ir.A,{steps:L,current:p,onSelect:e=>{const t=Math.min(e,h+1,L.length-1);if(t!==p){if(t<p)return v({}),void u(t);for(let e=p;e<t;e++)if(!N(e))return void u(e);var o;if(0===p&&null!==n&&void 0!==n&&n.id)(0,nt.trackCheckoutStart)(n.id,(null===(o=g.selectedBranch)||void 0===o?void 0:o.id)||null,g.deliveryType||null);u(t)}},lang:d}),(0,q.jsx)(Vr,{children:(()=>{var e;switch(null===(e=L[p])||void 0===e?void 0:e.id){case"cart":return(0,q.jsx)(zn,{formData:g,updateFormData:E,restaurant:n,activeLanguage:d});case"orderType":return(0,q.jsx)(Kn,{formData:g,updateFormData:E,restaurant:n,errors:f,setErrors:v,activeLanguage:d});case"details":return(0,q.jsx)(vr,{formData:g,updateFormData:E,restaurant:n,errors:f,restaurantName:l,activeLanguage:d});case"payment":return(0,q.jsx)(Er,{restaurant:n,activeLanguage:d,selectedMethod:j,onMethodChange:C,totalPrice:D,currencySymbol:F});case"review":return"card"===j&&$?(0,q.jsx)(Rr,{clientSecret:$,restaurant:n,onSuccess:()=>{z(!0),c((0,tt.sX)(l)),o(null)},onError:e=>console.error("Payment failed:",e)}):(0,q.jsx)(Lr,{formData:g,restaurant:n,activeLanguage:d});default:return null}})()}),(0,q.jsxs)(Yr,{children:[p>0&&(0,q.jsx)(Jr,{onClick:()=>{p>0&&u(p-1)},variant:"secondary",children:T.back}),p<L.length-1?(0,q.jsx)(Jr,{onClick:()=>{if(N(p)){if(0===p&&null!==n&&void 0!==n&&n.id){var e;const t=(null===(e=g.selectedBranch)||void 0===e?void 0:e.id)||null;(0,nt.trackCheckoutStart)(n.id,t,g.deliveryType||null)}p<L.length-1&&u(p+1)}},variant:"primary",children:T.next}):(0,q.jsx)(Jr,{onClick:async()=>{var e,t,i,r;if(!N(2))return;const a=s.map((e=>({product_id:e.id,product_name:"en"===d?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}}))),p={products:s.map((e=>{var t;return{id:e.id,quantity:e.quantity,branch_id:null===(t=g.selectedBranch)||void 0===t?void 0:t.id,restaurant_id:n.id}})),restaurant_id:n.id,branch_id:null===(e=g.selectedBranch)||void 0===e?void 0:e.id,delivery_type:g.deliveryType,customer_name:g.fullName,customer_phone:g.phoneNumber,customer_address:"Delivery"===g.deliveryType?g.fullAddress:null,customer_latitude:(null===(t=g.selectedLocation)||void 0===t?void 0:t.latitude)||null,customer_longitude:(null===(i=g.selectedLocation)||void 0===i?void 0:i.longitude)||null,table_number:"DineIn"===g.deliveryType?g.tableNumber:null,note:g.note,items:a,subtotal:D,total:D,currency:n.currency};if("cod"===j||"pay_at_store"===j)return I({...p,payment_method:j},l).then((e=>{var t,o,i;null!==n&&void 0!==n&&n.id&&(0,nt.trackOrderPlaced)(n.id,null===e||void 0===e||null===(t=e.data)||void 0===t||null===(o=t.order)||void 0===o?void 0:o.id,g.deliveryType,D,null===(i=g.selectedBranch)||void 0===i?void 0:i.id,{items:a})})).catch(console.error),c((0,tt.sX)(l)),void o(null);if("card"===j){try{var u,h;const e=await I({...p,payment_method:"card"},l),t=null===e||void 0===e||null===(u=e.data)||void 0===u||null===(h=u.order)||void 0===h?void 0:h.id;if(t){const{data:e}=await ye.A.post("https://api.menugic.com/payments/create-intent",{order_id:t});var x;if(A(e.data.client_secret),null!==n&&void 0!==n&&n.id)(0,nt.trackOrderPlaced)(n.id,t,g.deliveryType,D,null===(x=g.selectedBranch)||void 0===x?void 0:x.id,{items:a})}}catch(y){console.error("Payment intent failed:",y)}return}const m=(()=>{try{return JSON.parse(n.features||"{}")}catch{return{}}})(),f=(0,Ji.fy)(null===n||void 0===n?void 0:n.whatsapp_template_id,{restaurantName:(null===n||void 0===n?void 0:n.en_slogan)||l,orderType:g.deliveryType,cart:s,currencySymbol:F,activeLanguage:d,customerName:g.fullName,customerPhone:g.phoneNumber,fullAddress:"Delivery"===g.deliveryType?g.fullAddress:null,selectedLocation:g.selectedLocation,tableNumber:"DineIn"===g.deliveryType?g.tableNumber:null,note:g.note,selectedRegion:g.selectedRegion,customWhatsappTemplate:m.custom_whatsapp_template||"",itemFormat:m.whatsapp_item_format||"default",...(0,Xi.QT)(g.paymentMethod,g.deliveryType)}),v=null!==(r=g.selectedBranch)&&void 0!==r&&r.whatsapp_number?(0,Wi.JW)(g.selectedBranch.whatsapp_number,null===n||void 0===n?void 0:n.country_code):n.phone_number;I({...p,payment_method:g.paymentMethod||"whatsapp"},l).then((e=>{var t,o,i;null!==n&&void 0!==n&&n.id&&(0,nt.trackOrderPlaced)(n.id,(null===e||void 0===e||null===(t=e.data)||void 0===t||null===(o=t.order)||void 0===o?void 0:o.id)||null,g.deliveryType,D,(null===(i=g.selectedBranch)||void 0===i?void 0:i.id)||null,{items:a})})).catch((e=>console.error("Order creation failed:",e))),(0,Wi.JT)(v,f),c((0,tt.sX)(l)),o(null)},variant:"primary",disabled:P,children:P?T.submitting:T.submit})]})]})}function Kr(e){let{restaurant:t,showPopup:o,popupHandler:n=(()=>{})}=e;const{restaurantName:r}=(0,b.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r,s=(0,y.d4)((e=>e.cart[l]||[])),d=(0,y.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[l])||void 0===o?void 0:o.activeLanguage)||"en"})),c=0===s.length;(0,i.useEffect)((()=>{const e=()=>{n(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,q.jsx)(Hi,{showPopup:o,children:c?(0,q.jsx)(Vi,{children:"en"===d?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,q.jsx)(Xr,{popupHandler:n,restaurant:t})})}const Qr=r.Ay.div`
height: 100vh;
position: fixed;
width: 100%;
left: ${e=>e.showSidebar?"0":"-100%"};
top:0;
  transition:all  0.5s ease-in-out;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
z-index: 100;
`,Zr=r.Ay.div`
width: 100%;
height: 100%;
  backdrop-filter:${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
-webkit-backdrop-filter: ${e=>e.showSidebar?"blur(5px)":"blur(0px)"};
`,Gr=r.Ay.div`
height: 100%;
background-color: ${e=>e.theme.sidebarbackground};
width: 80%;
position: absolute;
left: 0;
top:0;
box-shadow: 10px 0 15px -5px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  @media (min-width: 1024px) {
        width: 25%;
    }
`,ea=r.Ay.div`
width: 100%;
  height: 60%; /* 60% of the sidebar height */
  overflow-y: auto;
  margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,ta=r.Ay.div`
width: 100%;
height: 50px;
display: flex;
flex-direction: row;
align-items: center;
justify-content:flex-start;
`,oa=r.Ay.span`
    /* overflow: hidden;
    text-overflow: ellipsis; */
    margin-left:${e=>e.categoryType?"10%":"0%"};

    text-align: center;
    white-space: normal;
    word-wrap: break-word;
    font-size: 13px;
    color: ${e=>e.theme.sidebartext};

`,ia=r.Ay.div`
width:42px;
height:42px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin-left: 10%;

`,na=r.Ay.img`
width:20px;
height:20px;
`,ra=r.Ay.div`
height: 20vh;
display: flex;
align-items: center;
justify-content: center;
margin-top: 5vh;
`,aa=r.Ay.img`
max-width: min(200px, 60vw);
max-height: 120px;
object-fit: contain;
margin-right: ${e=>e.showSidebar?"0px":"150px"};
transition: all 0.8s ease-in-out;
opacity: ${e=>e.showSidebar?"1":"0"};

`,la=r.Ay.div`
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

`,sa=r.Ay.input`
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

`,da=(0,r.Ay)(p.Xj1)`
position: absolute;
left: ${e=>"en"==e.activeLanguage?"10px":null};
right: ${e=>"en"==e.activeLanguage?null:"10px"};
color:${e=>e.theme.sidebarsearchText};

`,ca=(0,r.Ay)(ie.IMk)`
position: absolute;
left: 20px;
top: 20px;
color: ${e=>e.theme.sidebarsearch};
font-size: 27px;

`;function pa(e){var t;let{activeCategory:o,setactiveCategory:n,categories:r,showSidebar:a,setshowSidebar:l,setcarouselPosition:s,onFeedbackClick:d,onContactClick:c,onBranchesClick:p,onAboutClick:u,onShareClick:h,branches:x}=e;const{restaurantName:g}=(0,b.g)(),[m,f]=(0,ve.ok)(),v=window.location.hostname.split(".")[0],w="menugic"!==v&&"localhost"!==v&&"www"!==v&&"api"!==v&&"staging-api"!==v?v:g,j=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[w]})),[C,$]=(0,i.useState)(""),A=(null===j||void 0===j?void 0:j.activeLanguage)||"en",k=null===r||void 0===r?void 0:r.filter((e=>"en"===A?(e.en_category||"").toLowerCase().includes(C.toLowerCase()):(e.ar_category||"").toLowerCase().includes(C.toLowerCase()))),z=e=>{l(!1),e&&e()},S=[d&&{icon:rt.g5D,label:"en"===A?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a",onClick:()=>z(d)},(null===x||void 0===x?void 0:x.length)>0&&p&&{icon:rt.vq8,label:"en"===A?"Branches":"\u0627\u0644\u0641\u0631\u0648\u0639",onClick:()=>z(p)},c&&{icon:rt.toK,label:"en"===A?"Contact Us":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627",onClick:()=>z(c)},u&&{icon:rt.__w,label:"en"===A?"About Us":"\u0645\u0646 \u0646\u062d\u0646",onClick:()=>z(u)},h&&{icon:rt.eb3,label:"en"===A?"Share":"\u0645\u0634\u0627\u0631\u0643\u0629",onClick:()=>z(h)}].filter(Boolean);return(0,q.jsxs)(Qr,{showSidebar:a,children:[(0,q.jsx)(Zr,{onClick:()=>{l(!1)},showSidebar:a}),(0,q.jsxs)(Gr,{children:[(0,q.jsx)(ca,{}),(0,q.jsx)(ra,{children:(0,q.jsx)(aa,{showSidebar:a,src:(null===j||void 0===j?void 0:j.logoURL)&&`https://storage.googleapis.com/menugic-images/${j.logoURL}`})}),(0,q.jsxs)(la,{showSidebar:a,children:[(0,q.jsx)(da,{activeLanguage:A}),(0,q.jsx)(sa,{type:"text",activeLanguage:A,dir:"en"===A?"ltr":"rtl",placeholder:"en"===A?"Search Categories":"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0628\u062d\u062b",onChange:e=>{$(e.target.value)},value:C})]}),(0,q.jsx)(ea,{showSidebar:a,children:null===k||void 0===k?void 0:k.sort(((e,t)=>t.priority-e.priority)).map(((e,t)=>(0,q.jsxs)(ta,{onClick:()=>((e,t)=>{n(e),s(t),l(!1)})(e.id,t),children:["horizantal-withoutIcon"!==(null===j||void 0===j?void 0:j.category_type)&&(0,q.jsx)(ia,{activeCategory:o,categoryId:e.id,children:(0,q.jsx)(na,{src:e.image_url?(0,W.V)(e.image_url):e.isAllItems&&null!==j&&void 0!==j&&j.logoURL?`https://storage.googleapis.com/menugic-images/${j.logoURL}`:""})}),(0,q.jsxs)(oa,{categoryType:"horizantal-withoutIcon"===(null===j||void 0===j?void 0:j.category_type),activeCategory:o,categoryId:e.id,children:["en"===A?e.en_category||e.ar_category:e.ar_category||e.en_category,(0,U.$1)(e)&&(0,q.jsx)(O.MV,{lang:A,style:{marginInlineStart:4,fontSize:9,padding:"1px 6px"}})]})]},t)))}),S.length>0&&(0,q.jsx)("div",{style:{borderTop:`1px solid ${null!==j&&void 0!==j&&j.theme&&(null===(t=JSON.parse(j.theme))||void 0===t?void 0:t.borderColor)||"#eee"}`,marginTop:10,paddingTop:10},children:S.map(((e,t)=>{var o,i;return(0,q.jsxs)(ta,{onClick:e.onClick,style:{cursor:"pointer"},children:[(0,q.jsx)(ia,{style:{background:"transparent",border:"none",width:28,height:28},children:(0,q.jsx)(e.icon,{style:{fontSize:14,color:null!==j&&void 0!==j&&j.theme&&(null===(o=JSON.parse(j.theme))||void 0===o?void 0:o.sidebartext)||"#333"}})}),(0,q.jsx)(oa,{categoryType:!0,style:{fontWeight:500,color:null!==j&&void 0!==j&&j.theme&&(null===(i=JSON.parse(j.theme))||void 0===i?void 0:i.sidebartext)||"#333"},children:e.label})]},t)}))})]})]})}var ua=o(82065);const ha=r.Ay.div`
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
`,xa=r.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,ga=r.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,ma=(r.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,r.Ay)(w.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),fa=(0,r.Ay)(ct.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,va=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,ya=r.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,ba=r.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,wa=r.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,ja=r.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,Ca=(0,r.Ay)(a.EcP)`
font-size: 24px;
color:#51C288;
`,$a=r.Ay.div`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,Aa=(0,r.Ay)(a.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,ka=r.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,za=r.Ay.div`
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

`,Sa=r.Ay.div`
width: 85%;
overflow: hidden;

`,_a=r.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,Ta=(0,r.Ay)(a.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,La=(0,r.Ay)($o.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function Ia(e){let{showPopup:t,popupHandler:o,activeCategory:n}=e;const{restaurantName:r}=(0,b.g)(),a=window.location.hostname.split(".")[0],l="menugic"!==a&&"localhost"!==a&&"www"!==a&&"api"!==a&&"staging-api"!==a?a:r;(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[l].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[s,d]=(0,i.useState)(!1);return(0,q.jsxs)(ha,{showPopup:t,children:[(0,q.jsx)(fa,{onClick:()=>{o(null)}}),(0,q.jsxs)(xa,{children:[(0,q.jsx)(va,{children:"Share Category"}),(0,q.jsxs)(ba,{children:[(0,q.jsxs)(wa,{children:[(0,q.jsx)(ja,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(n),children:(0,q.jsx)(Ca,{})}),(0,q.jsx)(ka,{children:"Whatsapp"})]}),(0,q.jsxs)(wa,{children:[(0,q.jsx)($a,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,q.jsx)(Aa,{})}),(0,q.jsx)(ka,{children:"Instagram"})]})]}),(0,q.jsx)(ya,{children:"Get Link"}),(0,q.jsxs)(za,{children:[(0,q.jsx)(Sa,{children:(0,q.jsx)(_a,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(n)})}),s?(0,q.jsx)(La,{}):(0,q.jsx)(Ta,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),d(!0),setTimeout((()=>{d(!1)}),4e3)})(n)})]})]}),(0,q.jsxs)(ga,{children:["Copyright",(0,q.jsx)(ma,{}),"2024 ",(0,q.jsx)(ve.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var Pa=o(36215),Ea=o(59928),Na=o(76102);const Fa=r.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,Da=r.Ay.div`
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
  animation: ${Fa} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,Ba=r.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,Ma=r.Ay.div`
  display: flex;
  gap: 10px;
`,Ra=r.Ay.button`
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
`,Ua=r.Ay.button`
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

`,Oa=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:n}=e;return(0,q.jsxs)(Da,{showInstallPopup:n,children:[(0,q.jsxs)(Ba,{children:["Access ",(0,q.jsx)("b",{children:i})," anytime with one tap ",(0,q.jsx)("b",{children:"Install The App!"})]}),(0,q.jsxs)(Ma,{children:[(0,q.jsx)(Ra,{onClick:t,children:"Install"}),(0,q.jsx)(Ua,{onClick:o,children:"Dismiss"})]})]})};var Wa=o(11782),qa=o(88118);function Ha(){var e,t,o;const[r,a]=(0,ve.ok)(),l=r.get("productId"),p=r.get("categoryId"),{restaurantName:u}=(0,b.g)(),h=window.location.hostname.split(".")[0],x="menugic"!==h&&"localhost"!==h&&"www"!==h&&"api"!==h&&"staging-api"!==h?h:u,g=(0,y.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]})),m=(0,y.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[x])||void 0===o?void 0:o.activeLanguage)||"en"}));(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===m?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[m]);const[f,v]=(0,i.useState)(null),[w,j]=(0,i.useState)(""),[C,$]=(0,i.useState)(null),[A,k]=(0,i.useState)(null),[z,S]=(0,i.useState)(!0);(0,i.useEffect)((()=>{if(!w||w.length<2||null===g||void 0===g||!g.id)return;const e=setTimeout((()=>{(0,nt.trackSearch)(g.id,w)}),1500);return()=>clearTimeout(e)}),[w,null===g||void 0===g?void 0:g.id]);const _=2===Number(null===g||void 0===g?void 0:g.template_id)&&(!0===(null===g||void 0===g?void 0:g.show_all_items_category)||1===(null===g||void 0===g?void 0:g.show_all_items_category)||"1"===(null===g||void 0===g?void 0:g.show_all_items_category)),T={id:"all-items",en_category:"All Items",ar_category:"\u0643\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641",isAllItems:!0,priority:999999,image_url:(null===g||void 0===g?void 0:g.logoURL)||(null===g||void 0===g?void 0:g.cover_url)||null},L=[...(null===g||void 0===g?void 0:g.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0))),I=_?[T,...L]:L,[P,E]=(0,i.useState)(p?I.findIndex((e=>e.id==p)):0),[N,F]=((0,y.d4)((e=>(e.cart[x]||[]).reduce(((e,t)=>e+t.quantity),0))),(0,i.useState)(p||(null===I||void 0===I||null===(e=I[0])||void 0===e?void 0:e.id))),D=(0,i.useCallback)((e=>{F(e);const t=new URLSearchParams(r);"all-items"===e?t.delete("categoryId"):t.set("categoryId",e),a(t)}),[r,a]),B=e=>{document.body.style.overflow=null==e?"auto":"hidden",v(e)};(0,i.useEffect)((()=>{if(null!==g&&void 0!==g&&g.id){var e,t;const o=(null===g||void 0===g||null===(e=g.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,nt.trackVisit)(g.id,o),(0,nt.trackPageView)(g.id,o)}}),[null===g||void 0===g?void 0:g.id]),(0,i.useEffect)((()=>{const e=r.get("popup");if("feedback"===e||"contactForm"===e){B(e);const t=new URLSearchParams(r);t.delete("popup"),a(t,{replace:!0})}}),[]),(0,i.useEffect)((()=>{console.log("\ud83d\udd0d PWA Debug Info:"),console.log("- Protocol:",window.location.protocol),console.log("- Host:",window.location.hostname),console.log("- Navigator:",navigator.userAgent);const e=e=>{e.preventDefault(),console.log("\u2705 Install prompt event captured!"),k(e),S(!0)};return window.addEventListener("beforeinstallprompt",e),window.addEventListener("appinstalled",(e=>{console.log("\ud83c\udf89 Application installed successfully!")})),()=>{window.removeEventListener("beforeinstallprompt",e)}}),[]);let M={};try{M=JSON.parse((null===g||void 0===g?void 0:g.features)||"{}")}catch(lt){M={}}const R=(null===g||void 0===g?void 0:g.sliderImages)||[],U=(!0===(null===g||void 0===g?void 0:g.show_slider_image)||1===(null===g||void 0===g?void 0:g.show_slider_image)||"1"===(null===g||void 0===g?void 0:g.show_slider_image))&&R.length>0;return(0,q.jsxs)(s,{id:"wrapper",children:[(0,q.jsx)(n.Z,{restaurant:g,activeLanguage:m}),(0,q.jsx)(qa.A,{onProductsClick:()=>window.scrollTo({top:0,behavior:"smooth"}),onBranchesClick:()=>{window.history.pushState({},""),B("location")},onContactFormClick:()=>{window.history.pushState({},""),B("contactForm")},onFeedbackClick:()=>{window.history.pushState({},""),B("feedback")},onAboutClick:()=>{window.history.pushState({},""),B("about")},onOrderClick:()=>{var e;null!==(e=M)&&void 0!==e&&e.cart&&(window.history.pushState({},""),B("cart"))},onHomeClick:void 0,onCategoryClick:e=>{D(e);const t=I.findIndex((t=>t.id===e));t>=0&&E(t)},onContactClick:()=>{window.history.pushState({},""),B("contactForm")},categories:I,activeCategory:N,setshowSidebar:$,showSidebar:C,popupHandler:B,isProductDetailsOpen:!!l}),(0,q.jsxs)(d,{onClick:()=>{null!=f&&B(null)},children:[(0,q.jsx)(c,{showPopup:f}),(0,q.jsx)(fe,{categories:I,activeCategory:N,setactiveCategory:D,setSearchText:j,searchText:w,setshowSidebar:$,showSidebar:C,carouselPosition:P,setcarouselPosition:E,popupHandler:B,showMenuSlider:U,sliderImages:R,hideHeaderTop:!0}),(0,q.jsx)(ii,{menu:g.categories,activeCategory:N,showPopup:f,searchText:w,setactiveCategory:D,setcarouselPosition:E,carouselPosition:P,categories:I})]}),(0,q.jsx)(qi,{restaurant:g,showPopup:f,popupHandler:B}),(null===(t=M)||void 0===t?void 0:t.cart)&&(0,q.jsx)(Kr,{restaurant:g,showPopup:f,popupHandler:B}),(0,q.jsx)(Ia,{showPopup:f,popupHandler:B,activeCategory:N}),(0,q.jsx)(Pa.A,{restaurant:g,showPopup:f,popupHandler:B}),(0,q.jsx)(Ea.A,{restaurant:g,showPopup:f,popupHandler:B}),(0,q.jsx)(Na.A,{restaurant:g,showPopup:f,popupHandler:B}),(0,q.jsx)(pa,{categories:I,activeCategory:N,setactiveCategory:D,setshowSidebar:$,showSidebar:C,setcarouselPosition:E,onFeedbackClick:()=>{window.history.pushState({},""),B("feedback")},onContactClick:()=>{window.history.pushState({},""),B("contactForm")},onBranchesClick:()=>{window.history.pushState({},""),B("location")},onAboutClick:()=>{window.history.pushState({},""),B("about")},onShareClick:()=>{window.history.pushState({},""),B("share")},branches:null===g||void 0===g?void 0:g.branches}),l&&(0,q.jsx)(ua.A,{productId:l,searchParams:r,setSearchParams:a}),(null===(o=M)||void 0===o?void 0:o.install_app)&&(0,q.jsx)(Oa,{showInstallPopup:z,onInstall:async()=>{if(!A)return;A.prompt();"accepted"===(await A.userChoice).outcome?console.log("User accepted the install"):console.log("User dismissed the install"),k(null),S(!1)},restaurantName:x,onDismiss:()=>S(!1)}),(0,q.jsx)(Wa.A,{hideHome:!0,activeView:"products",showPopup:f,onCategoriesClick:()=>window.scrollTo({top:0,behavior:"smooth"}),onCartClick:()=>{var e;null!==(e=M)&&void 0!==e&&e.cart&&(window.history.pushState({},""),B("cart"))},onFeedbackClick:()=>{window.history.pushState({},""),B("feedback")},onBranchesClick:()=>{window.history.pushState({},""),B("location")},restaurantName:x,branches:null===g||void 0===g?void 0:g.branches})]})}},91928:(e,t,o)=>{o(38319).default}}]);
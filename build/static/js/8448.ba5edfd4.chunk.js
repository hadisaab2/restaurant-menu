"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[8448],{45170:(e,t,i)=>{i.d(t,{E:()=>a});var o=i(11222);const a=e=>{let{onSuccess:t,onError:i}=e;return{handleApiCall:async e=>{try{const i=await(async e=>{try{return await o.A.post("https://api.menugic.com/feedback",e)}catch(t){throw t}})(e);return t&&t(i),i}catch(a){throw i&&i(a),a}}}}},88282:(e,t,i)=>{i.d(t,{Nb:()=>d,VL:()=>s,oo:()=>l});var o=i(11222),a=i(81132),n=i(27303),r=i(26557);const l=async e=>{try{const t=(0,a.lA)(e);return await o.A.get(t,{headers:{Authorization:`Bearer ${(0,r.getCookie)("accessToken")}`}})}catch(t){throw t}},d=e=>[`products-${e}`],s=e=>{let{onSuccess:t,productId:i}=e;const{error:o,isLoading:a,status:r,data:s,refetch:p}=(0,n.I)({queryFn:()=>l(i),queryKey:d(i),retry:!1,staleTime:3e5,onSuccess:t,refetchOnWindowFocus:!1});return{error:o,isLoading:a,status:r,response:null===s||void 0===s?void 0:s.data,refetch:p}}},16104:(e,t,i)=>{i.d(t,{$:()=>l});var o=i(11222),a=i(81132),n=i(27303),r=i(26557);const l=e=>{let{onSuccess:t,productId:i}=e;const{error:l,isLoading:d,status:s,data:p,refetch:c}=(0,n.I)({queryFn:()=>(async e=>{try{const t=(0,a.ry)(e);return await o.A.put(t,{headers:{Authorization:`Bearer ${(0,r.getCookie)("accessToken")}`}})}catch(l){throw l}})(i),retry:!1,queryKey:[`logproducts-${i}`],onSuccess:t,refetchOnWindowFocus:!1});return{error:l,isLoading:d,status:s,response:null===p||void 0===p?void 0:p.data,refetch:c}}},58321:(e,t,i)=>{i.d(t,{o:()=>n});var o=i(11222),a=i(81132);const n=async e=>await o.A.post(a.aU,e)},58169:(e,t,i)=>{i.d(t,{$D:()=>T,$y:()=>O,A7:()=>x,AL:()=>u,FL:()=>_,FN:()=>h,FW:()=>U,GH:()=>W,Hs:()=>K,I:()=>c,IP:()=>Z,LO:()=>X,N0:()=>L,Pz:()=>N,Q1:()=>G,T0:()=>ie,Tn:()=>j,Uy:()=>V,Z3:()=>C,Zh:()=>s,_V:()=>$,aH:()=>f,bQ:()=>B,eM:()=>M,eo:()=>k,fk:()=>y,gR:()=>q,i8:()=>R,iF:()=>F,k8:()=>z,kA:()=>J,mK:()=>A,nk:()=>H,pj:()=>D,qm:()=>E,rL:()=>v,tK:()=>I,uF:()=>ee,uL:()=>w,wh:()=>te,xW:()=>g,zr:()=>Q,zs:()=>d});var o=i(41190),a=i(10448);const n=o.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,r=o.i7`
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
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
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
`,l=o.i7`
  0% {
    width: 92%;
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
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
`,d=o.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?n:"none"} 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  /* Always capture clicks while mounted so closing doesn't let taps pass through to product grid (avoids reopen on 2nd close) */
  pointer-events: auto;
`,s=o.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
  max-height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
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
  animation: ${e=>e.CloseAnimation?r:l} 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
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
`,p=o.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`,c=(o.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 30);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 70);
    top:80px;

    }
`,o.Ay.div`
  width: 100%;
  height: ${e=>e.squareDimension?"calc(var(--app-vh, 1vh) * 55)":"calc(var(--app-vh, 1vh) * 70)"};
  margin-top: 5px;
  padding: 10px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  position: relative;
`),u=o.Ay.div`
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
`,h=o.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,x=o.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;
`,g=o.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;
`,m=o.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,f=o.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${m} 1s linear infinite; /* Apply animation */
`,v=o.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,b=o.i7`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`,y=o.Ay.div`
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
  animation: ${b} 1.2s ease-in-out infinite;
`,w=o.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 5%;
  margin-top: 12px;
`,$=o.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,C=(o.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,(0,o.Ay)(a.m6W)`
  font-size: 14px;
  color: ${e=>e.theme.backgroundColor||"#ffffff"};
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
`),A=(0,o.Ay)(a.m6W)`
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
`,k=(0,o.Ay)(a.OQo)`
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
`,j=o.Ay.div`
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
`,L=o.Ay.h2`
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
`,z=o.Ay.button`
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
`,P=(o.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,o.i7`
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
`),S=(o.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${P} 1.8s ease-in-out;
`,o.Ay.div`
  width:90%;
  height: calc(var(--app-vh, 1vh) * 45);
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${p} 0.8s;
  @media (min-width: 1024px) {
    height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 70)":"calc(var(--app-vh, 1vh) * 30)"};
    }
`,o.i7`
 0% { 
  margin-top: -20px;
  opacity: 0;
}
100% { 
  margin-top: 10px;
  opacity: 1;
}
`),T=o.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,E=o.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${S} 1.8s ease-in-out;

`,F=o.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: flex-start;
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
`,W=o.Ay.div`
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
`,N=o.Ay.span`
  font-size: clamp(1.3rem, 3.8vw, 1.55rem);
  font-weight: 700;
  letter-spacing: ${e=>"en"===e.activeLanguage?"0.02em":"0"};
  line-height: 1.35;
  text-align: ${e=>"en"===e.activeLanguage?"left":"right"};
  color: ${e=>e.theme.textColor};
  flex: 1;
  min-width: 0;
  margin: 0;
`,q=o.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,I=o.Ay.div`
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
`,O=o.Ay.span`
  font-size: clamp(0.9rem, 2.2vw, 1rem);
  font-weight: ${e=>e.discounted?"500":"600"};
  color: ${e=>e.discounted?e.theme.textColor?`${e.theme.textColor}88`:"rgba(0,0,0,0.45)":e.theme.mainColor||"inherit"};
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  letter-spacing: 0.02em;
`,_=o.Ay.span`
  font-size: clamp(1.15rem, 3vw, 1.4rem);
  font-weight: 700;
  color: ${e=>e.theme.mainColor||"inherit"};
  letter-spacing: 0.03em;
`,Y=o.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,M=o.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Y} 0.7s ease-in-out;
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
`,D=o.Ay.button`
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
`,Q=o.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,H=o.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,U=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,K=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,G=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,R=(o.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,o.Ay.div`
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
`),V=o.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`,X=o.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,B=o.Ay.input`
background-color: transparent;
border: 1px solid ${e=>{var t;let i=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(i.startsWith("#")){return`rgba(${parseInt(i.slice(1,3),16)}, ${parseInt(i.slice(3,5),16)}, ${parseInt(i.slice(5,7),16)}, 0.8)`}return i.startsWith("rgb")?i.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.8)`)):i}};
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

`,Z=o.Ay.button`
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
`,J=o.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 9999;
  background: rgba(0,0,0,0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
`,ee=o.Ay.button`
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
`,te=o.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
`,ie=o.Ay.img`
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
`},5677:(e,t,i)=>{i.d(t,{A:()=>k});var o=i(82483),a=i(41190),n=i(10448);const r=a.Ay.div`
  position: ${e=>e.isPage?"relative":"fixed"};
  bottom: ${e=>e.isPage?"auto":"contactForm"===e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
  visibility: ${e=>e.isPage||"contactForm"===e.showPopup?"visible":"hidden"};
  left: ${e=>e.isPage?"auto":"0"};
  right: ${e=>e.isPage?"auto":"0"};
  min-height: ${e=>e.isPage?"calc(var(--app-vh, 1vh) * 100)":"calc(var(--app-vh, 1vh) * 70)"};
  max-height: ${e=>e.isPage?"none":"calc(var(--app-vh, 1vh) * 90)"};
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
`,l=(0,a.Ay)(n.WQq)`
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
`,d=(a.Ay.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  margin-top: 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,a.Ay.img`
  max-width: 200px;
  max-height: 100px;
  object-fit: contain;
  
  @media (min-width: 768px) {
    max-width: 250px;
    max-height: 120px;
  }
`,a.Ay.h2`
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  margin-bottom: 10px;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  text-align: center;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`),s=a.Ay.h3`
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
`,p=(a.Ay.p`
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
`,a.Ay.div`
  width: 90%;
  max-width: 500px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`),c=a.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,u=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: ${e=>e.$fullWidth?"1 1 100%":"1 1 calc(50% - 6px)"};
  min-width: 0;

  @media (max-width: 280px) {
    flex: 1 1 100%;
  }
`,h=a.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  
  @media (max-width: 280px) {
    flex-direction: column;
    gap: 12px;
  }
`,x=a.Ay.label`
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 0px !important;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  margin-top: 2px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,g=a.Ay.input`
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
`,m=a.Ay.select`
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
`,f=a.Ay.textarea`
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
`,v=a.Ay.button`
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
`,b=a.Ay.div`
  color: #dc3545;
  font-size: 13px;
  margin-top: -8px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,y=a.Ay.div`
  color: #28a745;
  font-size: 14px;
  text-align: center;
  padding: 12px;
  background: #d4edda;
  border-radius: 8px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`;var w=i(93376),$=i(91965),C=i(58321),A=i(56723);function k(e){let{showPopup:t,popupHandler:i,restaurant:a,isPage:n=!1,onClose:k}=e;const{restaurantName:j}=(0,w.g)(),L=window.location.hostname.split(".")[0],z="menugic"!==L&&"localhost"!==L&&"www"!==L&&"api"!==L&&"staging-api"!==L?L:j,P=(0,$.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[z])||void 0===i?void 0:i.activeLanguage)||"en"})),[S,T]=(0,o.useState)({name:"",email:"",phone:"",type:"question",subject:"",message:""}),[E,F]=(0,o.useState)({}),[W,N]=(0,o.useState)(!1),[q,I]=(0,o.useState)(!1);(0,o.useEffect)((()=>{if(n)return;const e=()=>{i(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[n,i]);const O=e=>{const{name:t,value:i}=e.target;T((e=>({...e,[t]:i}))),E[t]&&F((e=>({...e,[t]:""})))};return(0,A.jsxs)(r,{showPopup:t,isPage:n,children:[(0,A.jsx)(l,{onClick:()=>{k?k():i(null)},activeLanguage:P}),(0,A.jsx)(d,{activeLanguage:P,children:"en"===P?"Contact Us":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627"}),(0,A.jsx)(s,{activeLanguage:P,children:"en"===P?"DO YOU HAVE ANY QUESTION OR SUGGESTION?":"\u0647\u0644 \u0644\u062f\u064a\u0643 \u0623\u064a \u0633\u0624\u0627\u0644 \u0623\u0648 \u0627\u0642\u062a\u0631\u0627\u062d\u061f"}),(0,A.jsx)(p,{activeLanguage:P,children:(0,A.jsxs)(c,{onSubmit:async e=>{if(e.preventDefault(),(()=>{const e={};return S.message&&S.message.trim()||(e.message="en"===P?"Message is required":"\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0645\u0637\u0644\u0648\u0628\u0629"),S.email&&S.email.trim()&&(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.email)||(e.email="en"===P?"Please enter a valid email":"\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u0631\u064a\u062f \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a \u0635\u062d\u064a\u062d")),F(e),0===Object.keys(e).length})()){N(!0),I(!1);try{await(0,C.o)({restaurant_id:null===a||void 0===a?void 0:a.id,type:S.type||"question",subject:S.subject||null,message:S.message,customer_name:S.name||null,customer_email:S.email||null,customer_phone:S.phone||null,channel:"contact_form"}),I(!0),T({name:"",email:"",phone:"",type:"question",subject:"",message:""}),n?setTimeout((()=>{I(!1)}),2e3):setTimeout((()=>{i(null),I(!1)}),2e3)}catch(r){var t,o;F({submit:(null===r||void 0===r||null===(t=r.response)||void 0===t||null===(o=t.data)||void 0===o?void 0:o.message)||("en"===P?"Failed to send message. Please try again.":"\u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629. \u064a\u0631\u062c\u0649 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.")})}finally{N(!1)}}},children:[(0,A.jsxs)(h,{children:[(0,A.jsxs)(u,{children:[(0,A.jsx)(x,{activeLanguage:P,children:"en"===P?"Type":"\u0627\u0644\u0646\u0648\u0639"}),(0,A.jsxs)(m,{name:"type",value:S.type,onChange:O,activeLanguage:P,children:[(0,A.jsx)("option",{value:"question",children:"en"===P?"Question":"\u0633\u0624\u0627\u0644"}),(0,A.jsx)("option",{value:"suggestion",children:"en"===P?"Suggestion":"\u0627\u0642\u062a\u0631\u0627\u062d"})]})]}),(0,A.jsxs)(u,{children:[(0,A.jsx)(x,{activeLanguage:P,children:"en"===P?"Name":"\u0627\u0644\u0627\u0633\u0645"}),(0,A.jsx)(g,{type:"text",name:"name",value:S.name,onChange:O,placeholder:"en"===P?"Name":"\u0627\u0644\u0627\u0633\u0645",activeLanguage:P})]})]}),(0,A.jsxs)(h,{children:[(0,A.jsxs)(u,{children:[(0,A.jsx)(x,{activeLanguage:P,children:"en"===P?"E-mail":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a"}),(0,A.jsx)(g,{type:"email",name:"email",value:S.email,onChange:O,placeholder:"en"===P?"E-mail":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",activeLanguage:P}),E.email&&(0,A.jsx)(b,{children:E.email})]}),(0,A.jsxs)(u,{children:[(0,A.jsx)(x,{activeLanguage:P,children:"en"===P?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641"}),(0,A.jsx)(g,{type:"tel",name:"phone",value:S.phone,onChange:O,placeholder:"en"===P?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641",activeLanguage:P})]})]}),(0,A.jsx)(h,{children:(0,A.jsxs)(u,{$fullWidth:!0,children:[(0,A.jsx)(x,{activeLanguage:P,children:"en"===P?"Subject":"\u0627\u0644\u0645\u0648\u0636\u0648\u0639"}),(0,A.jsx)(g,{type:"text",name:"subject",value:S.subject,onChange:O,placeholder:"en"===P?"Subject":"\u0627\u0644\u0645\u0648\u0636\u0648\u0639",activeLanguage:P})]})}),(0,A.jsxs)(u,{$fullWidth:!0,children:[(0,A.jsxs)(x,{activeLanguage:P,children:["en"===P?"Message":"\u0627\u0644\u0631\u0633\u0627\u0644\u0629"," *"]}),(0,A.jsx)(f,{name:"message",value:S.message,onChange:O,placeholder:"en"===P?"Message":"\u0627\u0644\u0631\u0633\u0627\u0644\u0629",activeLanguage:P,rows:2}),E.message&&(0,A.jsx)(b,{children:E.message})]}),E.submit&&(0,A.jsx)(b,{children:E.submit}),q&&(0,A.jsx)(y,{children:"en"===P?"Message sent successfully!":"\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0628\u0646\u062c\u0627\u062d!"}),(0,A.jsx)(v,{type:"submit",disabled:W,activeLanguage:P,children:W?"en"===P?"Sending...":"\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0631\u0633\u0627\u0644...":"en"===P?"Send Message":"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629"})]})})]})}},31088:(e,t,i)=>{i.d(t,{A:()=>k});var o=i(82483),a=i(41190),n=i(10448);const r=a.Ay.div`
  position: ${e=>e.isPage?"relative":"fixed"};
  bottom: ${e=>e.isPage?"auto":"feedback"===e.showPopup?"var(--browser-bottom, 0px)":"-100%"};
  visibility: ${e=>e.isPage||"feedback"===e.showPopup?"visible":"hidden"};
  left: ${e=>e.isPage?"auto":"0"};
  right: ${e=>e.isPage?"auto":"0"};
  min-height: ${e=>e.isPage?"calc(var(--app-vh, 1vh) * 100)":"calc(var(--app-vh, 1vh) * 70)"};
  max-height: ${e=>e.isPage?"none":"calc(var(--app-vh, 1vh) * 90)"};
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
`,l=a.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 20px;margin-top: 20px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,d=(0,a.Ay)(n.WQq)`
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
`,s=a.Ay.h2`
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  text-align: center;
  flex: 1;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,p=a.Ay.form`
  width: 90%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom:60px;
  direction: ${e=>"ar"===e.activeLanguage?"rtl":"ltr"};
`,c=a.Ay.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  width: 100%;
  
  @media (max-width: 280px) {
    flex-direction: column;
    gap: 8px;
  }
`,u=a.Ay.label`
  font-size: 14px;
  font-weight: 500;
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.popupTextColor)||"#333333"}};
  margin-top: 2px;
  text-align: ${e=>"ar"===e.activeLanguage?"right":"left"};
`,h=a.Ay.div`
  display: flex;
  gap: 8px;
  justify-content: ${e=>"ar"===e.activeLanguage?"flex-end":"flex-start"};
  margin-bottom: 6px;
`,x=a.Ay.div`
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
`,g=a.Ay.input`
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
`,m=a.Ay.textarea`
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
`,f=a.Ay.button`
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
`,v=a.Ay.div`
  color: #dc3545;
  font-size: 14px;
  padding: 10px;
  background-color: #f8d7da;
  border-radius: 6px;
  text-align: center;
`,b=a.Ay.div`
  color: #28a745;
  font-size: 14px;
  padding: 10px;
  background-color: #d4edda;
  border-radius: 6px;
  text-align: center;
`;var y=i(71481),w=i(93376),$=i(91965),C=i(45170),A=i(56723);function k(e){let{showPopup:t,popupHandler:i,restaurant:a,isPage:n=!1,onClose:k}=e;const{restaurantName:j}=(0,w.g)(),L=window.location.hostname.split(".")[0],z="menugic"!==L&&"localhost"!==L&&"www"!==L&&"api"!==L&&"staging-api"!==L?L:j,P=(0,$.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[z])||void 0===i?void 0:i.activeLanguage)||"en"})),[S,T]=(0,o.useState)(0),[E,F]=(0,o.useState)(0),[W,N]=(0,o.useState)(""),[q,I]=(0,o.useState)(""),[O,_]=(0,o.useState)(""),[Y,M]=(0,o.useState)(""),[D,Q]=(0,o.useState)(""),[H,U]=(0,o.useState)(!1),[K,G]=(0,o.useState)(!1),{handleApiCall:R}=(0,C.E)({onSuccess:()=>{U(!0),G(!1),setTimeout((()=>{n||i(null),T(0),N(""),I(""),_(""),M(""),Q(""),U(!1)}),2e3)},onError:e=>{var t,i;Q((null===e||void 0===e||null===(t=e.response)||void 0===t||null===(i=t.data)||void 0===i?void 0:i.message)||("en"===P?"Failed to submit feedback":"\u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u062a\u0639\u0644\u064a\u0642")),G(!1)}});(0,o.useEffect)((()=>{if(n)return;const e=()=>{i(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[n,i]);return(0,A.jsxs)(r,{showPopup:t,isPage:n,children:[(0,A.jsxs)(l,{activeLanguage:P,children:[(0,A.jsx)(s,{activeLanguage:P,children:"en"===P?"Feedback":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"}),(0,A.jsx)(d,{activeLanguage:P,onClick:()=>{k?k():i(null)}})]}),(0,A.jsxs)(p,{onSubmit:async e=>{e.preventDefault(),Q(""),0!==S?(G(!0),await R({restaurant_id:null===a||void 0===a?void 0:a.id,rating:S,name:W||null,phone_number:q||null,email:O||null,comments:Y||null})):Q("en"===P?"Please select a rating":"\u0627\u0644\u0631\u062c\u0627\u0621 \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u062a\u0642\u064a\u064a\u0645")},activeLanguage:P,children:[(0,A.jsx)(u,{activeLanguage:P,children:"en"===P?"Rating *":"\u0627\u0644\u062a\u0642\u064a\u064a\u0645 *"}),(0,A.jsx)(h,{activeLanguage:P,children:[1,2,3,4,5].map((e=>(0,A.jsx)(x,{active:e<=(E||S),onClick:()=>T(e),onMouseEnter:()=>F(e),onMouseLeave:()=>F(0),children:(0,A.jsx)(y.gt3,{})},e)))}),(0,A.jsxs)(c,{activeLanguage:P,children:[(0,A.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:"2px",minWidth:0},children:[(0,A.jsx)(u,{activeLanguage:P,children:"en"===P?"Name":"\u0627\u0644\u0627\u0633\u0645"}),(0,A.jsx)(g,{type:"text",activeLanguage:P,dir:"en"===P?"ltr":"rtl",placeholder:"en"===P?"Your name (optional)":"\u0627\u0633\u0645\u0643 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:W,onChange:e=>N(e.target.value)})]}),(0,A.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:"2px",minWidth:0},children:[(0,A.jsx)(u,{activeLanguage:P,children:"en"===P?"Phone Number":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641"}),(0,A.jsx)(g,{type:"tel",activeLanguage:P,dir:"en"===P?"ltr":"rtl",placeholder:"en"===P?"Phone number (optional)":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:q,onChange:e=>I(e.target.value)})]})]}),(0,A.jsx)(u,{activeLanguage:P,children:"en"===P?"Email":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a"}),(0,A.jsx)(g,{type:"email",activeLanguage:P,dir:"en"===P?"ltr":"rtl",placeholder:"en"===P?"Email (optional)":"\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:O,onChange:e=>_(e.target.value),style:{width:"100%"}}),(0,A.jsx)(u,{activeLanguage:P,children:"en"===P?"Comments":"\u0627\u0644\u062a\u0639\u0644\u064a\u0642\u0627\u062a"}),(0,A.jsx)(m,{activeLanguage:P,dir:"en"===P?"ltr":"rtl",placeholder:"en"===P?"Your comments (optional)":"\u062a\u0639\u0644\u064a\u0642\u0627\u062a\u0643 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)",value:Y,onChange:e=>M(e.target.value),rows:4}),D&&(0,A.jsx)(v,{children:D}),H&&(0,A.jsx)(b,{children:"en"===P?"Thank you for your feedback!":"\u0634\u0643\u0631\u0627\u064b \u0644\u062a\u0639\u0644\u064a\u0642\u0643!"}),(0,A.jsx)(f,{type:"submit",disabled:K||0===S,activeLanguage:P,children:K?"en"===P?"Submitting...":"\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0631\u0633\u0627\u0644...":"en"===P?"Submit Feedback":"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u062a\u0639\u0644\u064a\u0642"})]})]})}}}]);
//# sourceMappingURL=8448.ba5edfd4.chunk.js.map
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[8189],{44951:(e,r,t)=>{t.d(r,{E:()=>i});var o=t(32462);const i=e=>{let{onSuccess:r,onError:t}=e;return{handleApiCall:async e=>{try{const t=await(async e=>{try{return await o.A.post("https://api.menugic.com/feedback",e)}catch(r){throw r}})(e);return r&&r(t),t}catch(i){throw t&&t(i),i}}}}},95573:(e,r,t)=>{t.d(r,{Nb:()=>d,VL:()=>l,oo:()=>s});var o=t(32462),i=t(90385),n=t(79192),a=t(81432);const s=async e=>{try{const r=(0,i.lA)(e);return await o.A.get(r,{headers:{Authorization:`Bearer ${(0,a.getCookie)("accessToken")}`}})}catch(r){throw r}},d=e=>[`products-${e}`],l=e=>{let{onSuccess:r,productId:t}=e;const{error:o,isLoading:i,status:a,data:l,refetch:c}=(0,n.I)({queryFn:()=>s(t),queryKey:d(t),retry:!1,staleTime:3e5,onSuccess:r,refetchOnWindowFocus:!1});return{error:o,isLoading:i,status:a,response:null===l||void 0===l?void 0:l.data,refetch:c}}},61971:(e,r,t)=>{t.d(r,{$:()=>s});var o=t(32462),i=t(90385),n=t(79192),a=t(81432);const s=e=>{let{onSuccess:r,productId:t}=e;const{error:s,isLoading:d,status:l,data:c,refetch:u}=(0,n.I)({queryFn:()=>(async e=>{try{const r=(0,i.ry)(e);return await o.A.put(r,{headers:{Authorization:`Bearer ${(0,a.getCookie)("accessToken")}`}})}catch(s){throw s}})(t),retry:!1,queryKey:[`logproducts-${t}`],onSuccess:r,refetchOnWindowFocus:!1});return{error:s,isLoading:d,status:l,response:null===c||void 0===c?void 0:c.data,refetch:u}}},18672:(e,r,t)=>{t.d(r,{o:()=>n});var o=t(32462),i=t(90385);const n=async e=>await o.A.post(i.aU,e)},61306:(e,r,t)=>{t.d(r,{A:()=>Oe});var o=t(88094),i=t(83775),n=t(32462),a=t(90414),s=t(38924),d=t(6602),l=t(90385),c=t(86770),u=t(11727),p=t(33485),f=t(63696),x=t(88943),h=t(64852);function g(e){const r=(0,u.xC)(null===e||void 0===e?void 0:e.form_json);return"v2"===r.kind&&(0,p.GV)(r.data)?[...new Set(r.data.groups.flatMap((e=>(0,p.yM)(e).map((e=>Number(e.categoryId))))))]:[]}function v(e,r){let t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:()=>{};const o=parseFloat(null===e||void 0===e?void 0:e.en_price)||0,i=(e=>{var r;const t=parseFloat(null===e||void 0===e||null===(r=e.category)||void 0===r?void 0:r.discount)||0;return t>0?t:parseFloat(null===e||void 0===e?void 0:e.discount)||0})(e),n=(0,u.xC)(null===e||void 0===e?void 0:e.form_json),a=r&&"object"===typeof r?r:{};if("v2"!==n.kind||!(0,p.GV)(n.data)){let r=o*(1-i/100);return(0,u.jB)(a)&&"v2"===n.kind&&(r=parseFloat((0,f.$)(r,n.data,a))),{ok:!0,item:e,formData:a,price:r}}if(!(0,u.jB)(a)||!a.groups)return{ok:!1,reason:"box contents missing"};const s=g(e).map((e=>({id:e,products:t(e)})));if(s.some((e=>!Array.isArray(e.products))))return{ok:!1,reason:"box choices could not be loaded"};const d=(0,p.JX)(n.data,s);for(const[u,p]of Object.entries(a.groups||{})){const e=(d.groups||[]).find((e=>e.id===u));if(!e)return{ok:!1,reason:"box changed"};for(const[r,t]of Object.entries(p||{})){var l,c,v;if(!(Number(t)>0))continue;const o=(e.items||[]).find((e=>e.id===String(r)));if(!o)return{ok:!1,reason:"item no longer offered"};const i=(null===(l=a.extra)||void 0===l||null===(c=l.itemAddons)||void 0===c||null===(v=c[u])||void 0===v?void 0:v[r])||[],n=new Set((o.addons||[]).map((e=>e.id)));if(i.length>Number(t)||i.some((e=>(e||[]).some((e=>!n.has(String(e)))))))return{ok:!1,reason:"add-on no longer offered"}}}for(const[u,p]of Object.entries((0,h.wj)(null===(b=a.extra)||void 0===b?void 0:b.itemAddons)||{})){var b;for(const e of Object.keys(p)){var m,y;if(!(Number(null===(m=a.groups)||void 0===m||null===(y=m[u])||void 0===y?void 0:y[e])>0))return{ok:!1,reason:"box changed"}}}if(Object.keys((0,x.f)(d,a)).length)return{ok:!1,reason:"box incomplete"};const w=Number((0,f.$)(o,d,a))||0,j=i>0?Math.round(w*(100-i))/100:w;return{ok:!0,item:{...e,form_json:(0,u.nD)(d)},formData:(0,u.G9)(a),price:j}}var b=t(22269),m=t(16750);const y=m.i7`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,w=m.i7`
  from { opacity: 0; }
  to { opacity: 1; }
`,j=m.i7`
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,k=m.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
`,A=m.Ay.div`
  display: flex;
  align-items: center;
  gap: 0;
  flex-shrink: 0;
`,C=m.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  background: transparent;
  color: ${e=>{var r,t;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||(null===(t=e.theme)||void 0===t?void 0:t.textColor)||"#1e293b"}};
  box-shadow: none;
  transition: color 0.2s ease, opacity 0.2s ease, transform 0.15s ease;
  font-family: ${e=>{var r;return`${(null===(r=e.theme)||void 0===r?void 0:r.font)||"system-ui"}, "Noto Kufi Arabic"`}};

  &:hover {
    color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}};
    opacity: 0.8;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#3b82f6"}}55;
  }

  &:active {
    transform: scale(0.96);
  }

  svg {
    width: 24px;
    height: 24px;
    opacity: 0.95;
  }
`,$=(0,m.Ay)(C)`
  svg {
    fill: none;
    stroke: currentColor;
  }
`,_=m.Ay.div`
  position: absolute;
  top: calc(100% + 10px);
  ${e=>e.$rtl?"left: 0;":"right: 0;"}
  min-width: 228px;
  max-width: min(280px, calc(100vw - 32px));
  background: #ffffff;
  color: #0f172a;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 20px 40px -12px rgba(15, 23, 42, 0.18);
  z-index: 10050;
  overflow: hidden;
  animation: ${y} 0.2s ease-out;
`,S=m.Ay.div`
  padding: 14px 16px 12px;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
`,z=m.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,I=m.Ay.div`
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,F=m.Ay.div`
  padding: 6px;
`,L=m.Ay.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  text-align: left;
  padding: 11px 12px;
  border: none;
  border-radius: 10px;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  color: #334155;
  transition: background 0.15s ease, color 0.15s ease;
  font-family: inherit;

  svg {
    width: 16px;
    height: 16px;
    color: #64748b;
    flex-shrink: 0;
  }

  &[data-outline-wishlist-heart="true"] svg {
    fill: none;
    stroke: currentColor;
  }

  &:hover {
    background: #f1f5f9;
    color: #0f172a;
    svg {
      color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}};
    }
  }

  ${e=>e.$danger&&"\n    &:hover {\n      background: #fef2f2;\n      color: #b91c1c;\n      svg { color: #b91c1c; }\n    }\n  "}

  ${e=>e.$rtl&&"\n    text-align: right;\n    flex-direction: row-reverse;\n    direction: rtl;\n  "}
`,q=m.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  width: 100vw;
  max-width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  box-sizing: border-box;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 10000;
  display: grid;
  place-items: center;
  place-content: center;
  padding: max(10px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right))
    max(10px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
  overflow: hidden;
  overscroll-behavior: contain;
  touch-action: none;
  animation: ${w} 0.2s ease-out;
`,E=m.Ay.div`
  position: relative;
  background: #ffffff;
  color: #0f172a;
  border-radius: 20px;
  width: min(400px, calc(100vw - 40px));
  max-width: 100%;
  max-height: min(calc(var(--app-vh, 1vh) * 90), 640px);
  margin: auto;
  overflow: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.08) inset;
  animation: ${j} 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: ${e=>{var r;return`${(null===(r=e.theme)||void 0===r?void 0:r.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  justify-self: center;
  align-self: center;
`,N=m.Ay.div`
  height: 4px;
  width: 100%;
  background: linear-gradient(
    90deg,
    ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}},
    ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}}cc
  );
  flex-shrink: 0;
`,B=m.Ay.button`
  position: absolute;
  top: 10px;
  ${e=>e.$rtl?"left: 10px;":"right: 10px;"}
  z-index: 2;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.04);
  color: #64748b;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: rgba(15, 23, 42, 0.08);
    color: #0f172a;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,O=m.Ay.div`
  padding: 16px 24px 6px;
  padding-right: ${e=>e.$rtl?"24px":"48px"};
  padding-left: ${e=>e.$rtl?"48px":"24px"};
  text-align: ${e=>e.$rtl?"right":"left"};
`,R=m.Ay.h2`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
  line-height: 1.3;
`,D=m.Ay.p`
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: #64748b;
`,M=m.Ay.div`
  display: flex;
  margin: 10px 20px 0;
  padding: 4px;
  background: #f1f5f9;
  border-radius: 12px;
  gap: 4px;
`,P=m.Ay.button`
  flex: 1;
  padding: 10px 12px;
  border: none;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  font-family: inherit;
  color: #64748b;
  background: transparent;

  ${e=>e.$active&&"\n    background: #ffffff;\n    color: #0f172a;\n    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);\n  "}
`,Q=m.Ay.form`
  padding: 12px 24px 6px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,T=m.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,V=m.Ay.label`
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  letter-spacing: 0.02em;
`,W=m.Ay.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  font-size: 15px;
  color: #0f172a;
  background: #fafafa;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
  font-family: inherit;

  &::placeholder {
    color: #94a3b8;
  }

  &:hover {
    border-color: #cbd5e1;
    background: #fff;
  }

  &:focus {
    outline: none;
    border-color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#3b82f6"}};
    background: #fff;
    box-shadow: 0 0 0 3px ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#3b82f6"}}22;
  }
`,U=m.Ay.div`
  padding: 10px 12px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 13px;
  line-height: 1.4;
`,Y=m.Ay.button`
  width: 100%;
  margin-top: 4px;
  padding: 14px 18px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  color: #ffffff;
  background: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}};
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
  transition: filter 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease;

  &:hover {
    filter: brightness(1.06);
    box-shadow: 0 4px 14px ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}}44;
  }

  &:active {
    transform: scale(0.99);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
`,K=m.Ay.div`
  padding: 8px 24px 16px;
`,G=m.Ay.button`
  width: 100%;
  padding: 12px;
  border: none;
  background: none;
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  font-family: inherit;
  border-radius: 10px;
  transition: color 0.15s ease, background 0.15s ease;

  &:hover {
    color: #0f172a;
    background: #f8fafc;
  }
`,X=m.Ay.div`
  position: fixed;
  top: max(12px, env(safe-area-inset-top));
  bottom: max(12px, env(safe-area-inset-bottom));
  width: min(400px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  background: #ffffff;
  color: #0f172a;
  z-index: 10001;
  display: flex;
  flex-direction: column;
  padding: 0;
  font-family: ${e=>{var r;return`${(null===(r=e.theme)||void 0===r?void 0:r.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  border-radius: 18px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  overflow: hidden;
  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.16);
  ${e=>e.$rtl?"\n    left: max(12px, env(safe-area-inset-left));\n    right: auto;\n  ":"\n    right: max(12px, env(safe-area-inset-right));\n    left: auto;\n  "}
  animation: ${j} 0.3s cubic-bezier(0.16, 1, 0.3, 1);
`,H=m.Ay.div`
  padding: 22px 22px 18px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
`,J=m.Ay.div`
  min-width: 0;
`,Z=m.Ay.div`
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
`,ee=m.Ay.div`
  font-size: 13px;
  color: #64748b;
  margin-top: 4px;
`,re=m.Ay.button`
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.05);
  color: #64748b;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: rgba(15, 23, 42, 0.09);
    color: #0f172a;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,te=m.Ay.div`
  flex: 1;
  overflow: auto;
  padding: 16px 20px 28px;
  min-height: 0;
`,oe=m.Ay.div`
  padding: 14px 16px;
  margin-bottom: 12px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.06);
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    border-color: rgba(15, 23, 42, 0.12);
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
  }
`,ie=m.Ay.ul`
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
  padding-top: 10px;
`,ne=m.Ay.li`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  line-height: 1.45;
  color: #475569;
  margin-bottom: 6px;

  &:last-child {
    margin-bottom: 0;
  }
`,ae=m.Ay.span`
  flex: 1;
  min-width: 0;
  color: #334155;
  font-weight: 500;
`,se=m.Ay.span`
  flex-shrink: 0;
  color: #64748b;
  font-variant-numeric: tabular-nums;
`,de=m.Ay.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
  flex-wrap: wrap;
`,le=m.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}}33;
  background: #ffffff;
  color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;

  &:hover:not(:disabled) {
    background: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}}0d;
    border-color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}}55;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,ce=m.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 8px;
`,ue=m.Ay.span`
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.01em;
`,pe=m.Ay.span`
  font-size: 12px;
  color: #64748b;
  text-align: right;
`,fe=m.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`,xe=m.Ay.span`
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
`,he=m.Ay.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  letter-spacing: 0.02em;
  background: ${e=>e.$bg||"#f1f5f9"};
  color: ${e=>e.$fg||"#475569"};
`,ge=m.Ay.div`
  text-align: center;
  padding: 48px 24px;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`,ve=m.Ay.div`
  text-align: center;
  padding: 40px 24px;
  font-size: 14px;
  color: #64748b;
`,be=m.Ay.div`
  padding: 4px 20px 14px;
  flex-shrink: 0;
`,me=m.Ay.div`
  font-size: 12px;
  color: #64748b;
  margin: 0 0 10px;
  line-height: 1.45;
`,ye=m.Ay.span`
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #475569;
  margin-bottom: 4px;
`,we=m.Ay.div`
  padding: 14px 16px;
  margin-bottom: 12px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #fff;
`,je=m.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 6px;
`,ke=m.Ay.div`
  font-size: 13px;
  color: #475569;
  line-height: 1.45;
  margin-bottom: 10px;
  white-space: pre-wrap;
`,Ae=m.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
`,Ce=m.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: #fff;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: #f8fafc;
    border-color: rgba(15, 23, 42, 0.2);
  }

  svg {
    width: 12px;
    height: 12px;
  }
`,$e=(0,m.Ay)(Ce)`
  color: #b91c1c;
  border-color: rgba(185, 28, 28, 0.25);
  &:hover {
    background: #fef2f2;
    border-color: rgba(185, 28, 28, 0.4);
  }
`,_e=m.Ay.button`
  width: 100%;
  margin-top: 4px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px dashed rgba(15, 23, 42, 0.2);
  background: #fafafa;
  font-size: 14px;
  font-weight: 600;
  color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}};
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: #f1f5f9;
    border-color: rgba(15, 23, 42, 0.3);
  }
`,Se=m.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 8px;
`,ze=m.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: #334155;

  input[type="checkbox"] {
    margin-top: 3px;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
`,Ie=m.Ay.label`
  cursor: pointer;
  line-height: 1.4;
`,Fe=m.Ay.textarea`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  font-size: 15px;
  color: #0f172a;
  background: #fafafa;
  font-family: inherit;
  resize: vertical;
  min-height: 96px;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    border-color: #cbd5e1;
    background: #fff;
  }

  &:focus {
    outline: none;
    border-color: ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#3b82f6"}};
    background: #fff;
    box-shadow: 0 0 0 3px ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#3b82f6"}}22;
  }

  &::placeholder {
    color: #94a3b8;
  }
`;var Le=t(15678);function qe(e){var r;if(!e)return 0;const t=parseFloat(e.en_price)||0,o=parseFloat(null===e||void 0===e||null===(r=e.category)||void 0===r?void 0:r.discount)||0,i=parseFloat(null===e||void 0===e?void 0:e.discount)||0;return t*(1-(0===o?i:o)/100)}function Ee(e,r){var t,o;const i=e.product_name||(null===(t=e.product_details)||void 0===t?void 0:t.en_name)||(null===(o=e.product_details)||void 0===o?void 0:o.ar_name);return i||("ar"===r?`\u0645\u0646\u062a\u062c #${e.product_id}`:`Item #${e.product_id}`)}function Ne(e,r){if(!e)return"";return("ar"===r?e.ar_name||e.en_name:e.en_name||e.ar_name)||`#${e.id}`}function Be(e){const r=String(e||"").toLowerCase();return"completed"===r?{$bg:"#dcfce7",$fg:"#166534"}:"cancelled"===r||"canceled"===r?{$bg:"#fee2e2",$fg:"#b91c1c"}:"confirmed"===r||"preparing"===r||"ready"===r?{$bg:"#dbeafe",$fg:"#1d4ed8"}:"pending"===r?{$bg:"#ffedd5",$fg:"#c2410c"}:{$bg:"#f1f5f9",$fg:"#475569"}}const Oe=(0,o.forwardRef)((function(e,r){let{restaurant:t,restaurantName:u,activeLanguage:p="en",popupHandler:f}=e;const[x,h]=(0,o.useState)(null),[m,y]=(0,o.useState)(!1),[w,j]=(0,o.useState)(!1),[Oe,Re]=(0,o.useState)(!1),[De,Me]=(0,o.useState)("signin"),[Pe,Qe]=(0,o.useState)([]),[Te,Ve]=(0,o.useState)(!1),[We,Ue]=(0,o.useState)(""),[Ye,Ke]=(0,o.useState)(!1),[Ge,Xe]=(0,o.useState)(""),[He,Je]=(0,o.useState)(""),[Ze,er]=(0,o.useState)(""),[rr,tr]=(0,o.useState)(""),[or,ir]=(0,o.useState)(""),[nr,ar]=(0,o.useState)(""),[sr,dr]=(0,o.useState)(""),[lr,cr]=(0,o.useState)(""),[ur,pr]=(0,o.useState)(null),[fr,xr]=(0,o.useState)("orders"),[hr,gr]=(0,o.useState)("list"),[vr,br]=(0,o.useState)([]),[mr,yr]=(0,o.useState)(!1),[wr,jr]=(0,o.useState)(""),[kr,Ar]=(0,o.useState)(!1),[Cr,$r]=(0,o.useState)({label:"",full_address:"",is_default:!1}),[_r,Sr]=(0,o.useState)(null),[zr,Ir]=(0,o.useState)(!1),[Fr,Lr]=(0,o.useState)([]),[qr,Er]=(0,o.useState)(!1),[Nr,Br]=(0,o.useState)(""),[Or,Rr]=(0,o.useState)(null),Dr=(0,a.wA)(),Mr=(0,o.useRef)(null),Pr=(e,r)=>"ar"===p?r:e,Qr=(0,b.wU)(u),Tr=null===t||void 0===t?void 0:t.id,Vr="ar"===p,Wr=(0,o.useCallback)((()=>{f&&f(null)}),[f]),Ur=(0,o.useCallback)((async()=>{if(Qr&&Tr){y(!0);try{const{data:e}=await n.A.get(l.EY,{headers:{Authorization:`Bearer ${Qr}`}});h(e)}catch{h(null),(0,b.zV)(u)}finally{y(!1)}}else h(null)}),[Qr,Tr,u]);(0,o.useEffect)((()=>{Ur()}),[Ur]),(0,o.useEffect)((()=>{if(!w&&!Oe&&!zr)return;const e=document.body.style.overflow,r=document.body.style.touchAction;return document.body.style.overflow="hidden",document.body.style.touchAction="none",()=>{document.body.style.overflow=e,document.body.style.touchAction=r}}),[w,Oe,zr]),(0,o.useEffect)((()=>{const e=e=>{Ye&&Mr.current&&!Mr.current.contains(e.target)&&Ke(!1)};return document.addEventListener("mousedown",e),document.addEventListener("touchstart",e),()=>{document.removeEventListener("mousedown",e),document.removeEventListener("touchstart",e)}}),[Ye]);const Yr=(0,o.useCallback)((async()=>{if(Qr){Ve(!0);try{const{data:e}=await n.A.get(l.TZ,{headers:{Authorization:`Bearer ${Qr}`}});Qe(e.orders||[])}catch{Qe([])}finally{Ve(!1)}}}),[Qr]),Kr=(0,o.useCallback)((async()=>{if(Qr){yr(!0);try{const{data:e}=await n.A.get(l.Qf,{headers:{Authorization:`Bearer ${Qr}`}});br(e.addresses||[])}catch{br([])}finally{yr(!1)}}}),[Qr]),Gr=(0,o.useCallback)((async()=>{if(Qr){Er(!0);try{const{data:e}=await n.A.get(l.Vb,{headers:{Authorization:`Bearer ${Qr}`}});Lr(Array.isArray(e)?e:[])}catch{Lr([]),Br("ar"===p?"\u062a\u0639\u0630\u0631 \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629.":"Could not load wishlist.")}finally{Er(!1)}}}),[Qr,p]),Xr=(0,o.useCallback)((()=>{Wr(),Br(""),Ir(!0),Gr()}),[Wr,Gr]),Hr=(0,o.useCallback)((()=>{Wr(),cr(""),xr("orders"),Re(!0),Yr()}),[Wr,Yr]),Jr=(0,o.useCallback)((()=>{Wr(),jr(""),gr("list"),Sr(null),$r({label:"",full_address:"",is_default:!1}),xr("addresses"),Re(!0),Kr()}),[Wr,Kr]),Zr=(0,o.useCallback)((()=>{Wr(),m||(Ke(!1),x?Hr():(Me("signin"),Ue(""),j(!0)))}),[Wr,m,x,Hr]),et=(0,o.useCallback)((()=>{Wr(),m||(Ke(!1),x?Xr():(Me("signin"),Ue(""),j(!0)))}),[Wr,m,x,Xr]);(0,o.useImperativeHandle)(r,(()=>({openOrders:()=>Zr(),openWishlist:()=>et()})),[Zr,et]);const rt=async e=>{cr("");const r=(t=e.items)?(Array.isArray(t)?t:[]).map((e=>{var r,t,o,i,n;return{product_id:null!==(r=null!==(t=e.product_id)&&void 0!==t?t:e.productId)&&void 0!==r?r:e.id,quantity:Math.max(1,Number(e.quantity)||1),form_data:null!==(o=null!==(i=e.form_data)&&void 0!==i?i:e.formData)&&void 0!==o?o:{},instruction:null!==(n=e.instruction)&&void 0!==n?n:""}})).filter((e=>null!=e.product_id)):[];var t;if(0!==r.length){pr(e.id);try{const e={},t=[];for(const o of r){const{data:r}=await n.A.get((0,l.lA)(o.product_id));for(const t of g(r))if(void 0===e[t])try{const{data:r}=await n.A.get((0,l.R5)(t));e[t]=Array.isArray(r)?r:null}catch{e[t]=null}const i=v(r,o.form_data||{},(r=>e[r]||void 0));i.ok?Dr((0,c.bE)(u,i.item,o.quantity,i.formData,i.price,o.instruction||"")):t.push(("ar"===p?r.ar_name||r.en_name:r.en_name||r.ar_name)||`#${o.product_id}`)}if(t.length)return void cr(Pr(`Could not re-add ${t.join(", ")}: what was inside has changed on the menu. Please build it again.`,`\u062a\u0639\u0630\u0651\u0631\u062a \u0625\u0639\u0627\u062f\u0629 \u0625\u0636\u0627\u0641\u0629 ${t.join("\u060c ")}: \u062a\u063a\u064a\u0651\u0631 \u0645\u062d\u062a\u0648\u0627\u0647\u0627 \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u064a\u0631\u062c\u0649 \u062a\u062d\u0636\u064a\u0631\u0647\u0627 \u0645\u0646 \u062c\u062f\u064a\u062f.`));Re(!1),f&&f("cart")}catch{cr(Pr("Could not add items. A product may have been removed from the menu.","\u062a\u0639\u0630\u0631 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0623\u0635\u0646\u0627\u0641. \u0642\u062f \u064a\u0643\u0648\u0646 \u0623\u062d\u062f \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631."))}finally{pr(null)}}else cr(Pr("This order has no saved line items. Only newer orders can be reordered.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u0635\u0646\u0627\u0641 \u0645\u062d\u0641\u0648\u0638\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628."))},tt=e=>{if(!e)return"";try{return new Date(e).toLocaleString("ar"===p?"ar-LB":"en-US",{dateStyle:"medium",timeStyle:"short"})}catch{return String(e)}},ot=(null===x||void 0===x?void 0:x.full_name)||(null===x||void 0===x?void 0:x.email),it=null!==x&&void 0!==x&&x.email&&null!==x&&void 0!==x&&x.full_name?x.email:null,nt="undefined"!==typeof document?document.body:null;return(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsxs)(A,{dir:Vr?"rtl":"ltr",children:[(0,Le.jsxs)(k,{ref:Mr,children:[(0,Le.jsx)(C,{type:"button",onClick:()=>{m||(Wr(),x?Ke((e=>!e)):(Ke(!1),Me("signin"),Ue(""),j(!0)))},"aria-label":Pr("Account","\u0627\u0644\u062d\u0633\u0627\u0628"),"aria-expanded":Ye,children:(0,Le.jsx)(s.SNd,{})}),Ye&&x&&(0,Le.jsxs)(_,{$rtl:Vr,dir:Vr?"rtl":"ltr",children:[(0,Le.jsxs)(S,{children:[(0,Le.jsx)(z,{children:ot}),it&&(0,Le.jsx)(I,{children:it})]}),(0,Le.jsxs)(F,{children:[(0,Le.jsxs)(L,{type:"button",$rtl:Vr,onClick:()=>{Ke(!1),Hr()},children:[(0,Le.jsx)(d.kkc,{"aria-hidden":!0}),Pr("My orders","\u0637\u0644\u0628\u0627\u062a\u064a")]}),(0,Le.jsxs)(L,{type:"button",$rtl:Vr,"data-outline-wishlist-heart":"true",onClick:()=>{Ke(!1),Xr()},children:[(0,Le.jsx)(s.phF,{"aria-hidden":!0}),Pr("Wishlist","\u0627\u0644\u0645\u0641\u0636\u0644\u0629")]}),(0,Le.jsxs)(L,{type:"button",$rtl:Vr,onClick:()=>{Ke(!1),Jr()},children:[(0,Le.jsx)(d.vq8,{"aria-hidden":!0}),Pr("Addresses","\u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646")]}),(0,Le.jsxs)(L,{type:"button",$rtl:Vr,$danger:!0,onClick:()=>{(0,b.zV)(u),h(null),Qe([]),Lr([]),Ir(!1),Ke(!1)},children:[(0,Le.jsx)(d.axc,{"aria-hidden":!0}),Pr("Log out","\u062e\u0631\u0648\u062c")]})]})]})]}),x&&(0,Le.jsx)($,{type:"button",onClick:()=>{m||(Ke(!1),Xr())},"aria-label":Pr("Wishlist","\u0627\u0644\u0645\u0641\u0636\u0644\u0629"),children:(0,Le.jsx)(s.phF,{})})]}),w&&nt&&(0,i.createPortal)((0,Le.jsx)(q,{onClick:()=>j(!1),role:"presentation",children:(0,Le.jsxs)(E,{onClick:e=>e.stopPropagation(),dir:Vr?"rtl":"ltr",children:[(0,Le.jsx)(N,{}),(0,Le.jsx)(B,{type:"button",$rtl:Vr,onClick:()=>j(!1),"aria-label":Pr("Close","\u0625\u063a\u0644\u0627\u0642"),children:(0,Le.jsx)(d.QCr,{})}),(0,Le.jsxs)(O,{$rtl:Vr,children:[(0,Le.jsx)(R,{children:"signin"===De?Pr("Welcome back","\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0639\u0648\u062f\u062a\u0643"):Pr("Create your account","\u0623\u0646\u0634\u0626 \u062d\u0633\u0627\u0628\u0643")}),(0,Le.jsx)(D,{children:"signin"===De?Pr("Sign in to view order history and speed up checkout.","\u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u0639\u0631\u0636 \u0637\u0644\u0628\u0627\u062a\u0643 \u0648\u062a\u0633\u0631\u064a\u0639 \u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628."):Pr("Register with email and phone to track your orders.","\u0633\u062c\u0651\u0644 \u0628\u0631\u064a\u062f\u0643 \u0648\u0647\u0627\u062a\u0641\u0643 \u0644\u062a\u062a\u0628\u0639 \u0637\u0644\u0628\u0627\u062a\u0643.")})]}),(0,Le.jsxs)(M,{children:[(0,Le.jsx)(P,{type:"button",$active:"signin"===De,onClick:()=>{Me("signin"),Ue(""),ir("")},children:Pr("Sign in","\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644")}),(0,Le.jsx)(P,{type:"button",$active:"register"===De,onClick:()=>{Me("register"),Ue(""),ir("")},children:Pr("Register","\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628")})]}),"signin"===De?(0,Le.jsxs)(Q,{onSubmit:async e=>{if(e.preventDefault(),Ue(""),Tr)try{const{data:e}=await n.A.post(l.w4,{restaurant_id:Tr,email:Ge.trim(),password:He});(0,b.gO)(u,e.accessToken),j(!1),Je(""),await Ur()}catch(o){var r,t;Ue((null===(r=o.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Pr("Sign in failed. Check your email and password.","\u0641\u0634\u0644 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644."))}},children:[(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Email","\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a")}),(0,Le.jsx)(W,{type:"email",autoComplete:"email",value:Ge,onChange:e=>Xe(e.target.value),required:!0})]}),(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Password","\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631")}),(0,Le.jsx)(W,{type:"password",autoComplete:"current-password",value:He,onChange:e=>Je(e.target.value),required:!0})]}),We&&(0,Le.jsx)(U,{children:We}),(0,Le.jsx)(Y,{type:"submit",children:Pr("Sign in","\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644")})]}):(0,Le.jsxs)(Q,{onSubmit:async e=>{if(e.preventDefault(),Ue(""),Tr)if(rr===or)try{let e;await n.A.post(l.pO,{restaurant_id:Tr,email:Ze.trim(),password:rr,phone_number:nr.trim(),full_name:sr.trim()});try{({data:e}=await n.A.post(l.w4,{restaurant_id:Tr,email:Ze.trim(),password:rr}))}catch(o){return void Ue(Pr("If you already have an account with this email or phone, sign in with your password.","\u0625\u0630\u0627 \u0643\u0627\u0646 \u0644\u062f\u064a\u0643 \u062d\u0633\u0627\u0628 \u0628\u0647\u0630\u0627 \u0627\u0644\u0628\u0631\u064a\u062f \u0623\u0648 \u0627\u0644\u0647\u0627\u062a\u0641\u060c \u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631."))}(0,b.gO)(u,e.accessToken),j(!1),tr(""),ir(""),await Ur()}catch(i){var r,t;Ue((null===(r=i.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Pr("Registration failed. Try a different email or phone.","\u0641\u0634\u0644 \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062d\u0633\u0627\u0628."))}else Ue(Pr("Passwords do not match.","\u0643\u0644\u0645\u062a\u0627 \u0627\u0644\u0645\u0631\u0648\u0631 \u063a\u064a\u0631 \u0645\u062a\u0637\u0627\u0628\u0642\u062a\u064a\u0646."))},children:[(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Full name","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644")}),(0,Le.jsx)(W,{value:sr,onChange:e=>dr(e.target.value),required:!0})]}),(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Phone","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641")}),(0,Le.jsx)(W,{type:"tel",value:nr,onChange:e=>ar(e.target.value),required:!0})]}),(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Email","\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a")}),(0,Le.jsx)(W,{type:"email",autoComplete:"email",value:Ze,onChange:e=>er(e.target.value),required:!0})]}),(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Password (8+ characters)","\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 (\u0668 \u0623\u062d\u0631\u0641 \u0623\u0648 \u0623\u0643\u062b\u0631)")}),(0,Le.jsx)(W,{type:"password",autoComplete:"new-password",value:rr,onChange:e=>tr(e.target.value),minLength:8,required:!0})]}),(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Confirm password","\u062a\u0623\u0643\u064a\u062f \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631")}),(0,Le.jsx)(W,{type:"password",autoComplete:"new-password",value:or,onChange:e=>ir(e.target.value),minLength:8,required:!0})]}),We&&(0,Le.jsx)(U,{children:We}),(0,Le.jsx)(Y,{type:"submit",children:Pr("Create account","\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062d\u0633\u0627\u0628")})]}),(0,Le.jsx)(K,{children:(0,Le.jsx)(G,{type:"button",onClick:()=>j(!1),children:Pr("Cancel","\u0625\u0644\u063a\u0627\u0621")})})]})}),nt),Oe&&nt&&(0,i.createPortal)((0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(q,{onClick:()=>{cr(""),Re(!1)}}),(0,Le.jsxs)(X,{$rtl:Vr,dir:Vr?"rtl":"ltr",children:[(0,Le.jsxs)(H,{children:[(0,Le.jsxs)(J,{children:[(0,Le.jsx)(Z,{children:"orders"===fr?Pr("My orders","\u0637\u0644\u0628\u0627\u062a\u064a"):"edit"===hr?_r?Pr("Edit address","\u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646"):Pr("New address","\u0639\u0646\u0648\u0627\u0646 \u062c\u062f\u064a\u062f"):Pr("Delivery addresses","\u0639\u0646\u0627\u0648\u064a\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644")}),(0,Le.jsx)(ee,{children:"orders"===fr?Pr("Signed-in orders for this restaurant. Reorder adds items to your cart.","\u0637\u0644\u0628\u0627\u062a\u0643 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0645\u0637\u0639\u0645. \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0637\u0644\u0628 \u062a\u0636\u064a\u0641 \u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629."):"edit"===hr?Pr("Save a label and full address. One can be default for checkout.","\u0627\u062d\u0641\u0638 \u0627\u0633\u0645\u0627\u064b \u0644\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0646\u0635 \u0627\u0644\u0643\u0627\u0645\u0644. \u064a\u0645\u0643\u0646 \u062c\u0639\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0641\u062a\u0631\u0627\u0636\u064a\u0627\u064b \u0639\u0646\u062f \u0627\u0644\u0637\u0644\u0628."):Pr("Manage multiple delivery addresses for checkout.","\u0623\u062f\u0650\u0631 \u0639\u062f\u0629 \u0639\u0646\u0627\u0648\u064a\u0646 \u0644\u0644\u062a\u0648\u0635\u064a\u0644 \u0639\u0646\u062f \u0627\u0644\u0637\u0644\u0628.")})]}),(0,Le.jsx)(re,{type:"button",onClick:()=>{cr(""),jr(""),Re(!1)},"aria-label":"Close",children:(0,Le.jsx)(d.QCr,{})})]}),"addresses"===fr&&"edit"===hr&&(0,Le.jsx)("div",{style:{padding:"0 20px 8px"},children:(0,Le.jsxs)(G,{type:"button",style:{textAlign:Vr?"right":"left",width:"auto",padding:"8px 0"},onClick:()=>{jr(""),gr("list"),Sr(null)},children:[(0,Le.jsx)(d.QVr,{style:{marginRight:Vr?0:8,marginLeft:Vr?8:0,transform:Vr?"rotate(180deg)":"none"}}),Pr("Back to list","\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629")]})}),(0,Le.jsx)(be,{children:(0,Le.jsxs)(M,{style:{margin:0},children:[(0,Le.jsx)(P,{type:"button",$active:"orders"===fr,onClick:()=>{xr("orders"),Yr()},children:Pr("Orders","\u0627\u0644\u0637\u0644\u0628\u0627\u062a")}),(0,Le.jsx)(P,{type:"button",$active:"addresses"===fr,onClick:()=>{xr("addresses"),gr("list"),Kr()},children:Pr("Addresses","\u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646")})]})}),"orders"===fr&&lr&&(0,Le.jsx)("div",{style:{padding:"0 20px 12px"},children:(0,Le.jsx)(U,{children:lr})}),"addresses"===fr&&wr&&(0,Le.jsx)("div",{style:{padding:"0 20px 12px"},children:(0,Le.jsx)(U,{children:wr})}),"orders"===fr&&(0,Le.jsx)(te,{children:Te?(0,Le.jsx)(ve,{children:Pr("Loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")}):0===Pe.length?(0,Le.jsx)(ge,{children:Pr("You have no orders yet. Complete a checkout while signed in to see them here.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0637\u0644\u0628\u0627\u062a \u0628\u0639\u062f. \u0623\u0646\u0647\u0650 \u0637\u0644\u0628\u0627\u064b \u0648\u0623\u0646\u062a \u0645\u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u062a\u0638\u0647\u0631 \u0647\u0646\u0627.")}):Pe.map((e=>{const r=Array.isArray(e.items)?e.items:[];return(0,Le.jsxs)(oe,{children:[(0,Le.jsxs)(ce,{children:[(0,Le.jsxs)(ue,{children:["#",e.id]}),(0,Le.jsx)(pe,{children:tt(e.order_date)})]}),(e.delivery_type||e.customer_address)&&(0,Le.jsxs)(me,{children:[e.delivery_type&&(0,Le.jsx)(ye,{children:e.delivery_type}),e.customer_address&&(0,Le.jsx)("div",{children:e.customer_address})]}),r.length>0&&(0,Le.jsx)(ie,{children:r.map(((r,t)=>{var o,i,n;return(0,Le.jsxs)(ne,{children:[(0,Le.jsx)(ae,{children:Ee({...r,product_id:null!==(o=null!==(i=r.product_id)&&void 0!==i?i:r.productId)&&void 0!==o?o:r.id},p)}),(0,Le.jsxs)(se,{children:["\xd7",null!==(n=r.quantity)&&void 0!==n?n:1]})]},`${e.id}-line-${t}`)}))}),(0,Le.jsxs)(fe,{children:[(0,Le.jsx)(he,{...Be(e.status),children:e.status}),(0,Le.jsxs)(xe,{children:[parseFloat(e.total||0).toFixed(2)," ",e.currency||""]})]}),(0,Le.jsx)(de,{children:(0,Le.jsxs)(le,{type:"button",disabled:null!=ur,onClick:()=>rt(e),children:[(0,Le.jsx)(d.Swo,{"aria-hidden":!0}),ur===e.id?Pr("Adding\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026"):Pr("Reorder","\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0637\u0644\u0628")]})})]},e.id)}))}),"addresses"===fr&&"list"===hr&&(0,Le.jsxs)(te,{children:[mr?(0,Le.jsx)(ve,{children:Pr("Loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")}):0===vr.length?(0,Le.jsx)(ge,{children:Pr("No saved addresses yet. Add one for faster delivery checkout.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u0628\u0639\u062f. \u0623\u0636\u0641 \u0639\u0646\u0648\u0627\u0646\u0627\u064b \u0644\u062a\u0633\u0631\u064a\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644.")}):vr.map((e=>(0,Le.jsxs)(we,{children:[(0,Le.jsx)(je,{children:(0,Le.jsxs)("span",{children:[e.label||Pr("Address","\u0639\u0646\u0648\u0627\u0646"),e.is_default?(0,Le.jsxs)("span",{style:{marginLeft:8,fontSize:11,color:"#64748b"},children:["(",Pr("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a"),")"]}):null]})}),(0,Le.jsx)(ke,{children:e.full_address}),(0,Le.jsxs)(Ae,{children:[!e.is_default&&(0,Le.jsxs)(Ce,{type:"button",onClick:()=>(async e=>{if(Qr&&e){jr("");try{await n.A.put((0,l.SI)(e),{is_default:!0},{headers:{Authorization:`Bearer ${Qr}`}}),await Kr()}catch(o){var r,t;jr((null===(r=o.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Pr("Could not update default.","\u062a\u0639\u0630\u0631 \u062a\u0639\u064a\u064a\u0646 \u0627\u0644\u0627\u0641\u062a\u0631\u0627\u0636\u064a."))}}})(e.id),children:[(0,Le.jsx)(d.gt3,{"aria-hidden":!0}),Pr("Set default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")]}),(0,Le.jsxs)(Ce,{type:"button",onClick:()=>{return r=e,jr(""),Sr(r.id),$r({label:r.label||"",full_address:r.full_address||"",is_default:!!r.is_default}),void gr("edit");var r},children:[(0,Le.jsx)(d.F7,{"aria-hidden":!0}),Pr("Edit","\u062a\u0639\u062f\u064a\u0644")]}),(0,Le.jsxs)($e,{type:"button",onClick:()=>(async e=>{if(Qr&&e&&("undefined"===typeof window||window.confirm(Pr("Delete this address?","\u062d\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0648\u0627\u0646\u061f")))){jr("");try{await n.A.delete((0,l.SI)(e),{headers:{Authorization:`Bearer ${Qr}`}}),await Kr()}catch(o){var r,t;jr((null===(r=o.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Pr("Could not delete address.","\u062a\u0639\u0630\u0631 \u062d\u0630\u0641 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."))}}})(e.id),children:[(0,Le.jsx)(d.qbC,{"aria-hidden":!0}),Pr("Delete","\u062d\u0630\u0641")]})]})]},e.id))),(0,Le.jsx)(_e,{type:"button",onClick:()=>{jr(""),Sr(null),$r({label:"",full_address:"",is_default:!1}),gr("edit")},children:Pr("+ Add address","+ \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646")})]}),"addresses"===fr&&"edit"===hr&&(0,Le.jsx)(te,{children:(0,Le.jsxs)(Se,{onSubmit:async e=>{var r;if(null===e||void 0===e||null===(r=e.preventDefault)||void 0===r||r.call(e),!Qr)return;const t=String(Cr.full_address||"").trim();if(t){Ar(!0),jr("");try{_r?await n.A.put((0,l.SI)(_r),{label:String(Cr.label||"").trim()||null,full_address:t,is_default:!!Cr.is_default},{headers:{Authorization:`Bearer ${Qr}`}}):await n.A.post(l.Qf,{label:String(Cr.label||"").trim()||null,full_address:t,is_default:!!Cr.is_default},{headers:{Authorization:`Bearer ${Qr}`}}),await Kr(),gr("list"),Sr(null)}catch(a){var o,i;jr((null===(o=a.response)||void 0===o||null===(i=o.data)||void 0===i?void 0:i.message)||Pr("Could not save address.","\u062a\u0639\u0630\u0631 \u062d\u0641\u0638 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."))}finally{Ar(!1)}}else jr(Pr("Address is required.","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0645\u0637\u0644\u0648\u0628."))},children:[(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Label (optional)","\u0627\u0633\u0645 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,Le.jsx)(W,{value:Cr.label,onChange:e=>$r((r=>({...r,label:e.target.value}))),placeholder:Pr("Home, Work, \u2026","\u0627\u0644\u0645\u0646\u0632\u0644\u060c \u0627\u0644\u0639\u0645\u0644\u060c \u2026")})]}),(0,Le.jsxs)(T,{children:[(0,Le.jsx)(V,{children:Pr("Full address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,Le.jsx)(Fe,{rows:4,value:Cr.full_address,onChange:e=>$r((r=>({...r,full_address:e.target.value}))),placeholder:Pr("Street, building, floor, \u2026","\u0627\u0644\u0634\u0627\u0631\u0639\u060c \u0627\u0644\u0645\u0628\u0646\u0649\u060c \u0627\u0644\u0637\u0627\u0628\u0642\u060c \u2026")})]}),(0,Le.jsxs)(ze,{children:[(0,Le.jsx)("input",{type:"checkbox",id:"addr-default",checked:!!Cr.is_default,onChange:e=>$r((r=>({...r,is_default:e.target.checked})))}),(0,Le.jsx)(Ie,{htmlFor:"addr-default",children:Pr("Use as default delivery address","\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0643\u0639\u0646\u0648\u0627\u0646 \u062a\u0648\u0635\u064a\u0644 \u0627\u0641\u062a\u0631\u0627\u0636\u064a")})]}),(0,Le.jsx)(Y,{type:"submit",disabled:kr,children:kr?Pr("Saving\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062d\u0641\u0638\u2026"):Pr("Save address","\u062d\u0641\u0638 \u0627\u0644\u0639\u0646\u0648\u0627\u0646")})]})})]})]}),nt),zr&&nt&&(0,i.createPortal)((0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(q,{onClick:()=>{Br(""),Ir(!1)}}),(0,Le.jsxs)(X,{$rtl:Vr,dir:Vr?"rtl":"ltr",children:[(0,Le.jsxs)(H,{children:[(0,Le.jsxs)(J,{children:[(0,Le.jsx)(Z,{children:Pr("Wishlist","\u0627\u0644\u0645\u0641\u0636\u0644\u0629")}),(0,Le.jsx)(ee,{children:Pr("Items you saved for this restaurant.","\u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0627\u0644\u062a\u064a \u062d\u0641\u0638\u062a\u0647\u0627 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u0637\u0639\u0645.")})]}),(0,Le.jsx)(re,{type:"button",onClick:()=>{Br(""),Ir(!1)},"aria-label":Pr("Close","\u0625\u063a\u0644\u0627\u0642"),children:(0,Le.jsx)(d.QCr,{})})]}),Nr&&(0,Le.jsx)("div",{style:{padding:"0 20px 12px"},children:(0,Le.jsx)(U,{children:Nr})}),(0,Le.jsx)(te,{children:qr?(0,Le.jsx)(ve,{children:Pr("Loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")}):0===Fr.length?(0,Le.jsx)(ge,{children:Pr("No saved items yet. Use the heart on products to add them here.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u0635\u0646\u0627\u0641 \u0645\u062d\u0641\u0648\u0638\u0629 \u0628\u0639\u062f. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0642\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0644\u0625\u0636\u0627\u0641\u062a\u0647\u0627.")}):Fr.map((e=>{const r=qe(e);return(0,Le.jsxs)(oe,{children:[(0,Le.jsxs)(ce,{style:{alignItems:"center",gap:12},children:[e.logoURL?(0,Le.jsx)("img",{src:`https://storage.googleapis.com/menugic-images/${e.logoURL}`,alt:"",style:{width:52,height:52,objectFit:"cover",borderRadius:10,flexShrink:0}}):null,(0,Le.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Le.jsx)(ae,{style:{fontSize:15},children:Ne(e,p)}),(0,Le.jsx)(pe,{style:{marginTop:4},children:r.toFixed(2)})]})]}),(0,Le.jsxs)(de,{children:[(0,Le.jsx)(le,{type:"button",disabled:null!=Or,onClick:()=>(async e=>{if(null!==e&&void 0!==e&&e.id){Br(""),Rr(e.id);try{const{data:r}=await n.A.get((0,l.lA)(e.id)),t=qe(r);Dr((0,c.bE)(u,r,1,{},t,"")),f&&f("cart")}catch{Br(Pr("Could not add item. It may no longer be available.","\u062a\u0639\u0630\u0631 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0635\u0646\u0641. \u0642\u062f \u0644\u0627 \u064a\u0643\u0648\u0646 \u0645\u062a\u0648\u0641\u0631\u0627\u064b."))}finally{Rr(null)}}})(e),children:Or===e.id?Pr("Adding\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026"):Pr("Add to cart","\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629")}),(0,Le.jsxs)($e,{type:"button",onClick:()=>(async e=>{if(Qr&&e){Br("");try{await n.A.delete((0,l.Vr)(e),{headers:{Authorization:`Bearer ${Qr}`}}),await Gr()}catch{Br(Pr("Could not remove from wishlist.","\u062a\u0639\u0630\u0631 \u0627\u0644\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629."))}}})(e.id),children:[(0,Le.jsx)(d.qbC,{"aria-hidden":!0}),Pr("Remove","\u0625\u0632\u0627\u0644\u0629")]})]})]},e.id)}))})]})]}),nt)]})}))},33485:(e,r,t)=>{t.d(r,{GV:()=>h,Gl:()=>u,JX:()=>g,MX:()=>p,bT:()=>l,yM:()=>f});var o=t(50474),i=t(42496),n=t(11727),a=t(64852);const s=i.rQ;function d(e){const r=e.images||[],t=r.find((r=>r.id===e.new_cover_id))||r[0];return null!==t&&void 0!==t&&t.url?(0,o.V)(t.url):""}function l(e){var r;return"items"===(null===e||void 0===e||null===(r=e.builder)||void 0===r?void 0:r.priceBy)}function c(e){let r=null===e||void 0===e?void 0:e.form_json;if(!r)return null;if("string"===typeof r)try{r=JSON.parse(r)}catch{return null}return r&&"object"===typeof r?r:null}function u(e){const r=c(e);return r?(0,n.yX)(r.boxPrice):null}function p(e){var r;return!0===(null===(r=c(e))||void 0===r?void 0:r.boxOnly)}function f(e){const r=null===e||void 0===e?void 0:e.source;if(null===r||void 0===r||!r.categoryId)return[];const t=(Array.isArray(r.also)?r.also:[]).filter((e=>e&&e.categoryId));return[{categoryId:r.categoryId,shape:e.shape},...t.map((e=>({categoryId:e.categoryId,shape:e.shape})))]}function x(e,r){var t,o,i;let n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],s=arguments.length>3?arguments[3]:void 0;const l=n?function(e){return(0,a.Y)(c(e))}(e):[];return{id:String(e.id),productId:e.id,labelEn:String(null!==(t=e.en_name)&&void 0!==t?t:""),labelAr:String(null!==(o=e.ar_name)&&void 0!==o?o:""),priceModifier:n&&null!==(i=u(e))&&void 0!==i?i:0,maxQty:Math.max(1,Number(r.count)||Number(r.max)||1),imageUrl:d(e),..."rect"===s?{shape:"rect"}:{},...l.length?{addons:l}:{}}}function h(e){var r;return Boolean(null===e||void 0===e||null===(r=e.groups)||void 0===r?void 0:r.some((e=>e.source&&e.source.categoryId)))}function g(e,r){if(!h(e))return e;const t=l(e);return{...e,groups:e.groups.map((e=>{var o;if(null===(o=e.source)||void 0===o||!o.categoryId)return e;const n=new Set,a=f(e).flatMap((o=>{let{categoryId:a,shape:d}=o;return function(e){if(!e)return[];const r=new Set(((arguments.length>1&&void 0!==arguments[1]?arguments[1]:[])||[]).map(String)),t=(0,i.rQ)(e.coming_soon);return(e.products||[]).filter((e=>e&&!s(e.is_deleted)&&!s(e.hide)&&!s(e.out_of_stock)&&!t&&!(0,i.rQ)(e.coming_soon)&&!r.has(String(e.id)))).sort(((e,r)=>(r.priority||0)-(e.priority||0)||(e.id||0)-(r.id||0)))}((0,i._f)(r,a),e.source.exclude).filter((e=>!n.has(String(e.id))&&n.add(String(e.id)))).map((r=>({...x(r,e,t,d),categoryId:a})))}));return{...e,items:a}}))}}},88943:(e,r,t)=>{t.d(r,{f:()=>i});var o=t(11727);function i(e,r){var t;const i={},n=r||(0,o.KE)();return(null===e||void 0===e||null===(t=e.sizes)||void 0===t?void 0:t.length)>0&&(n.sizeId?e.sizes.some((e=>e.id===n.sizeId))||(i.size="invalid"):i.size="required"),((null===e||void 0===e?void 0:e.groups)||[]).forEach((e=>{var r;const t=(null===(r=n.groups)||void 0===r?void 0:r[e.id])||{},a=Object.keys(t).filter((e=>Number(t[e])>0));if(e.required&&0===a.length)i[`group_${e.id}`]="required";else if(e.max&&a.length>e.max)i[`group_${e.id}`]="too_many";else if(e.count){const r=(0,o.cC)(n,e.id);r<e.count?i[`group_${e.id}`]="not_enough":r>e.count&&(i[`group_${e.id}`]="too_many")}})),i}}}]);
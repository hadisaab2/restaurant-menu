"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[4259],{1202:(e,r,t)=>{t.d(r,{c:()=>o});var i=t(32462),n=t(90385);function o(e){if(null==e||""===e)return;if("all-items"===e)return;const r="string"===typeof e?e.trim():String(e);r&&"all-items"!==r&&i.A.put((0,n.O8)(r)).catch((()=>{}))}},88233:(e,r,t)=>{t.d(r,{w:()=>c});var i=t(32462),n=t(81432),o=t(90385),a=t(85757),d=t(1202);const s=new Set;const l=async function(e){let r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,t=arguments.length>2?arguments[2]:void 0;try{0===r&&function(e){if(!e||"all-items"===e)return;const r=String(e);s.has(r)||(s.add(r),(0,d.c)(e))}(e);const a=(0,o.cI)(e,r,t),l=(0,n.getCookie)("accessToken");return(await i.A.get(a,l?{headers:{Authorization:`Bearer ${l}`}}:void 0)).data}catch(a){throw a}},c=(e,r)=>{const t=null!=e?String(e):null;return(0,a.q)({queryKey:["products",t,r||"all"],queryFn:e=>{let{pageParam:i=0}=e;return l(t,i,r)},getNextPageParam:(e,r)=>{if(!(e.length<10))return r.length},keepPreviousData:!0,retry:!1,refetchOnWindowFocus:!1,staleTime:0,enabled:!!t})}},59534:(e,r,t)=>{t.d(r,{u:()=>d});var i=t(32462),n=t(81432),o=t(90385),a=t(85757);const d=(e,r)=>(0,a.q)({queryKey:["products-by-restaurant",e,r||"all"],queryFn:t=>{let{pageParam:a=0}=t;return async function(e){let r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,t=arguments.length>2?arguments[2]:void 0;if(!e)return[];const a=(0,o.qw)(e,r,t),d=(0,n.getCookie)("accessToken");return(await i.A.get(a,d?{headers:{Authorization:`Bearer ${d}`}}:void 0)).data||[]}(e,a,r)},getNextPageParam:(e,r)=>{if(!(e.length<10))return r.length},enabled:!!e,refetchOnWindowFocus:!1,retry:!1})},61306:(e,r,t)=>{t.d(r,{A:()=>Ee});var i=t(88094),n=t(83775),o=t(32462),a=t(90414),d=t(38924),s=t(6602),l=t(90385),c=t(86770),u=t(11727),p=t(33485),f=t(63696),x=t(88943),h=t(64852);function g(e){const r=(0,u.xC)(null===e||void 0===e?void 0:e.form_json);return"v2"===r.kind&&(0,p.GV)(r.data)?[...new Set(r.data.groups.flatMap((e=>(0,p.yM)(e).map((e=>Number(e.categoryId))))))]:[]}function v(e,r){let t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:()=>{};const i=parseFloat(null===e||void 0===e?void 0:e.en_price)||0,n=(e=>{var r;const t=parseFloat(null===e||void 0===e||null===(r=e.category)||void 0===r?void 0:r.discount)||0;return t>0?t:parseFloat(null===e||void 0===e?void 0:e.discount)||0})(e),o=(0,u.xC)(null===e||void 0===e?void 0:e.form_json),a=r&&"object"===typeof r?r:{};if("v2"!==o.kind||!(0,p.GV)(o.data)){let r=i*(1-n/100);return(0,u.jB)(a)&&"v2"===o.kind&&(r=parseFloat((0,f.$)(r,o.data,a))),{ok:!0,item:e,formData:a,price:r}}if(!(0,u.jB)(a)||!a.groups)return{ok:!1,reason:"box contents missing"};const d=g(e).map((e=>({id:e,products:t(e)})));if(d.some((e=>!Array.isArray(e.products))))return{ok:!1,reason:"box choices could not be loaded"};const s=(0,p.JX)(o.data,d);for(const[u,p]of Object.entries(a.groups||{})){const e=(s.groups||[]).find((e=>e.id===u));if(!e)return{ok:!1,reason:"box changed"};for(const[r,t]of Object.entries(p||{})){var l,c,v;if(!(Number(t)>0))continue;const i=(e.items||[]).find((e=>e.id===String(r)));if(!i)return{ok:!1,reason:"item no longer offered"};const n=(null===(l=a.extra)||void 0===l||null===(c=l.itemAddons)||void 0===c||null===(v=c[u])||void 0===v?void 0:v[r])||[],o=new Set((i.addons||[]).map((e=>e.id)));if(n.length>Number(t)||n.some((e=>(e||[]).some((e=>!o.has(String(e)))))))return{ok:!1,reason:"add-on no longer offered"}}}for(const[u,p]of Object.entries((0,h.wj)(null===(m=a.extra)||void 0===m?void 0:m.itemAddons)||{})){var m;for(const e of Object.keys(p)){var b,y;if(!(Number(null===(b=a.groups)||void 0===b||null===(y=b[u])||void 0===y?void 0:y[e])>0))return{ok:!1,reason:"box changed"}}}if(Object.keys((0,x.f)(s,a)).length)return{ok:!1,reason:"box incomplete"};const j=Number((0,f.$)(i,s,a))||0,w=n>0?Math.round(j*(100-n))/100:j;return{ok:!0,item:{...e,form_json:(0,u.nD)(s)},formData:(0,u.G9)(a),price:w}}var m=t(22269),b=t(16750);const y=b.i7`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,j=b.i7`
  from { opacity: 0; }
  to { opacity: 1; }
`,w=b.i7`
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,k=b.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
`,A=b.Ay.div`
  display: flex;
  align-items: center;
  gap: 0;
  flex-shrink: 0;
`,C=b.Ay.button`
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
`,$=(0,b.Ay)(C)`
  svg {
    fill: none;
    stroke: currentColor;
  }
`,_=b.Ay.div`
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
`,S=b.Ay.div`
  padding: 14px 16px 12px;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
`,z=b.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,I=b.Ay.div`
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,q=b.Ay.div`
  padding: 6px;
`,F=b.Ay.button`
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
`,N=b.Ay.div`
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
  animation: ${j} 0.2s ease-out;
`,L=b.Ay.div`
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
  animation: ${w} 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: ${e=>{var r;return`${(null===(r=e.theme)||void 0===r?void 0:r.font)||"system-ui"}, "Noto Kufi Arabic"`}};
  justify-self: center;
  align-self: center;
`,O=b.Ay.div`
  height: 4px;
  width: 100%;
  background: linear-gradient(
    90deg,
    ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}},
    ${e=>{var r;return(null===(r=e.theme)||void 0===r?void 0:r.mainColor)||"#0f172a"}}cc
  );
  flex-shrink: 0;
`,B=b.Ay.button`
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
`,E=b.Ay.div`
  padding: 16px 24px 6px;
  padding-right: ${e=>e.$rtl?"24px":"48px"};
  padding-left: ${e=>e.$rtl?"48px":"24px"};
  text-align: ${e=>e.$rtl?"right":"left"};
`,P=b.Ay.h2`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
  line-height: 1.3;
`,D=b.Ay.p`
  margin: 6px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: #64748b;
`,R=b.Ay.div`
  display: flex;
  margin: 10px 20px 0;
  padding: 4px;
  background: #f1f5f9;
  border-radius: 12px;
  gap: 4px;
`,M=b.Ay.button`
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
`,Q=b.Ay.form`
  padding: 12px 24px 6px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,T=b.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,V=b.Ay.label`
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  letter-spacing: 0.02em;
`,W=b.Ay.input`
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
`,U=b.Ay.div`
  padding: 10px 12px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 13px;
  line-height: 1.4;
`,Y=b.Ay.button`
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
`,K=b.Ay.div`
  padding: 8px 24px 16px;
`,G=b.Ay.button`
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
`,X=b.Ay.div`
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
  animation: ${w} 0.3s cubic-bezier(0.16, 1, 0.3, 1);
`,H=b.Ay.div`
  padding: 22px 22px 18px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
`,J=b.Ay.div`
  min-width: 0;
`,Z=b.Ay.div`
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
`,ee=b.Ay.div`
  font-size: 13px;
  color: #64748b;
  margin-top: 4px;
`,re=b.Ay.button`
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
`,te=b.Ay.div`
  flex: 1;
  overflow: auto;
  padding: 16px 20px 28px;
  min-height: 0;
`,ie=b.Ay.div`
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
`,ne=b.Ay.ul`
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
  border-top: 1px solid rgba(15, 23, 42, 0.06);
  padding-top: 10px;
`,oe=b.Ay.li`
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
`,ae=b.Ay.span`
  flex: 1;
  min-width: 0;
  color: #334155;
  font-weight: 500;
`,de=b.Ay.span`
  flex-shrink: 0;
  color: #64748b;
  font-variant-numeric: tabular-nums;
`,se=b.Ay.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
  flex-wrap: wrap;
`,le=b.Ay.button`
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
`,ce=b.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 8px;
`,ue=b.Ay.span`
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.01em;
`,pe=b.Ay.span`
  font-size: 12px;
  color: #64748b;
  text-align: right;
`,fe=b.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`,xe=b.Ay.span`
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
`,he=b.Ay.span`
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
`,ge=b.Ay.div`
  text-align: center;
  padding: 48px 24px;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`,ve=b.Ay.div`
  text-align: center;
  padding: 40px 24px;
  font-size: 14px;
  color: #64748b;
`,me=b.Ay.div`
  padding: 4px 20px 14px;
  flex-shrink: 0;
`,be=b.Ay.div`
  font-size: 12px;
  color: #64748b;
  margin: 0 0 10px;
  line-height: 1.45;
`,ye=b.Ay.span`
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #475569;
  margin-bottom: 4px;
`,je=b.Ay.div`
  padding: 14px 16px;
  margin-bottom: 12px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #fff;
`,we=b.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 6px;
`,ke=b.Ay.div`
  font-size: 13px;
  color: #475569;
  line-height: 1.45;
  margin-bottom: 10px;
  white-space: pre-wrap;
`,Ae=b.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
`,Ce=b.Ay.button`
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
`,$e=(0,b.Ay)(Ce)`
  color: #b91c1c;
  border-color: rgba(185, 28, 28, 0.25);
  &:hover {
    background: #fef2f2;
    border-color: rgba(185, 28, 28, 0.4);
  }
`,_e=b.Ay.button`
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
`,Se=b.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 8px;
`,ze=b.Ay.div`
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
`,Ie=b.Ay.label`
  cursor: pointer;
  line-height: 1.4;
`,qe=b.Ay.textarea`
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
`;var Fe=t(15678);function Ne(e){var r;if(!e)return 0;const t=parseFloat(e.en_price)||0,i=parseFloat(null===e||void 0===e||null===(r=e.category)||void 0===r?void 0:r.discount)||0,n=parseFloat(null===e||void 0===e?void 0:e.discount)||0;return t*(1-(0===i?n:i)/100)}function Le(e,r){var t,i;const n=e.product_name||(null===(t=e.product_details)||void 0===t?void 0:t.en_name)||(null===(i=e.product_details)||void 0===i?void 0:i.ar_name);return n||("ar"===r?`\u0645\u0646\u062a\u062c #${e.product_id}`:`Item #${e.product_id}`)}function Oe(e,r){if(!e)return"";return("ar"===r?e.ar_name||e.en_name:e.en_name||e.ar_name)||`#${e.id}`}function Be(e){const r=String(e||"").toLowerCase();return"completed"===r?{$bg:"#dcfce7",$fg:"#166534"}:"cancelled"===r||"canceled"===r?{$bg:"#fee2e2",$fg:"#b91c1c"}:"confirmed"===r||"preparing"===r||"ready"===r?{$bg:"#dbeafe",$fg:"#1d4ed8"}:"pending"===r?{$bg:"#ffedd5",$fg:"#c2410c"}:{$bg:"#f1f5f9",$fg:"#475569"}}const Ee=(0,i.forwardRef)((function(e,r){let{restaurant:t,restaurantName:u,activeLanguage:p="en",popupHandler:f}=e;const[x,h]=(0,i.useState)(null),[b,y]=(0,i.useState)(!1),[j,w]=(0,i.useState)(!1),[Ee,Pe]=(0,i.useState)(!1),[De,Re]=(0,i.useState)("signin"),[Me,Qe]=(0,i.useState)([]),[Te,Ve]=(0,i.useState)(!1),[We,Ue]=(0,i.useState)(""),[Ye,Ke]=(0,i.useState)(!1),[Ge,Xe]=(0,i.useState)(""),[He,Je]=(0,i.useState)(""),[Ze,er]=(0,i.useState)(""),[rr,tr]=(0,i.useState)(""),[ir,nr]=(0,i.useState)(""),[or,ar]=(0,i.useState)(""),[dr,sr]=(0,i.useState)(""),[lr,cr]=(0,i.useState)(""),[ur,pr]=(0,i.useState)(null),[fr,xr]=(0,i.useState)("orders"),[hr,gr]=(0,i.useState)("list"),[vr,mr]=(0,i.useState)([]),[br,yr]=(0,i.useState)(!1),[jr,wr]=(0,i.useState)(""),[kr,Ar]=(0,i.useState)(!1),[Cr,$r]=(0,i.useState)({label:"",full_address:"",is_default:!1}),[_r,Sr]=(0,i.useState)(null),[zr,Ir]=(0,i.useState)(!1),[qr,Fr]=(0,i.useState)([]),[Nr,Lr]=(0,i.useState)(!1),[Or,Br]=(0,i.useState)(""),[Er,Pr]=(0,i.useState)(null),Dr=(0,a.wA)(),Rr=(0,i.useRef)(null),Mr=(e,r)=>"ar"===p?r:e,Qr=(0,m.wU)(u),Tr=null===t||void 0===t?void 0:t.id,Vr="ar"===p,Wr=(0,i.useCallback)((()=>{f&&f(null)}),[f]),Ur=(0,i.useCallback)((async()=>{if(Qr&&Tr){y(!0);try{const{data:e}=await o.A.get(l.EY,{headers:{Authorization:`Bearer ${Qr}`}});h(e)}catch{h(null),(0,m.zV)(u)}finally{y(!1)}}else h(null)}),[Qr,Tr,u]);(0,i.useEffect)((()=>{Ur()}),[Ur]),(0,i.useEffect)((()=>{if(!j&&!Ee&&!zr)return;const e=document.body.style.overflow,r=document.body.style.touchAction;return document.body.style.overflow="hidden",document.body.style.touchAction="none",()=>{document.body.style.overflow=e,document.body.style.touchAction=r}}),[j,Ee,zr]),(0,i.useEffect)((()=>{const e=e=>{Ye&&Rr.current&&!Rr.current.contains(e.target)&&Ke(!1)};return document.addEventListener("mousedown",e),document.addEventListener("touchstart",e),()=>{document.removeEventListener("mousedown",e),document.removeEventListener("touchstart",e)}}),[Ye]);const Yr=(0,i.useCallback)((async()=>{if(Qr){Ve(!0);try{const{data:e}=await o.A.get(l.TZ,{headers:{Authorization:`Bearer ${Qr}`}});Qe(e.orders||[])}catch{Qe([])}finally{Ve(!1)}}}),[Qr]),Kr=(0,i.useCallback)((async()=>{if(Qr){yr(!0);try{const{data:e}=await o.A.get(l.Qf,{headers:{Authorization:`Bearer ${Qr}`}});mr(e.addresses||[])}catch{mr([])}finally{yr(!1)}}}),[Qr]),Gr=(0,i.useCallback)((async()=>{if(Qr){Lr(!0);try{const{data:e}=await o.A.get(l.Vb,{headers:{Authorization:`Bearer ${Qr}`}});Fr(Array.isArray(e)?e:[])}catch{Fr([]),Br("ar"===p?"\u062a\u0639\u0630\u0631 \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0645\u0641\u0636\u0644\u0629.":"Could not load wishlist.")}finally{Lr(!1)}}}),[Qr,p]),Xr=(0,i.useCallback)((()=>{Wr(),Br(""),Ir(!0),Gr()}),[Wr,Gr]),Hr=(0,i.useCallback)((()=>{Wr(),cr(""),xr("orders"),Pe(!0),Yr()}),[Wr,Yr]),Jr=(0,i.useCallback)((()=>{Wr(),wr(""),gr("list"),Sr(null),$r({label:"",full_address:"",is_default:!1}),xr("addresses"),Pe(!0),Kr()}),[Wr,Kr]),Zr=(0,i.useCallback)((()=>{Wr(),b||(Ke(!1),x?Hr():(Re("signin"),Ue(""),w(!0)))}),[Wr,b,x,Hr]),et=(0,i.useCallback)((()=>{Wr(),b||(Ke(!1),x?Xr():(Re("signin"),Ue(""),w(!0)))}),[Wr,b,x,Xr]);(0,i.useImperativeHandle)(r,(()=>({openOrders:()=>Zr(),openWishlist:()=>et()})),[Zr,et]);const rt=async e=>{cr("");const r=(t=e.items)?(Array.isArray(t)?t:[]).map((e=>{var r,t,i,n,o;return{product_id:null!==(r=null!==(t=e.product_id)&&void 0!==t?t:e.productId)&&void 0!==r?r:e.id,quantity:Math.max(1,Number(e.quantity)||1),form_data:null!==(i=null!==(n=e.form_data)&&void 0!==n?n:e.formData)&&void 0!==i?i:{},instruction:null!==(o=e.instruction)&&void 0!==o?o:""}})).filter((e=>null!=e.product_id)):[];var t;if(0!==r.length){pr(e.id);try{const e={},t=[];for(const i of r){const{data:r}=await o.A.get((0,l.lA)(i.product_id));for(const t of g(r))if(void 0===e[t])try{const{data:r}=await o.A.get((0,l.R5)(t));e[t]=Array.isArray(r)?r:null}catch{e[t]=null}const n=v(r,i.form_data||{},(r=>e[r]||void 0));n.ok?Dr((0,c.bE)(u,n.item,i.quantity,n.formData,n.price,i.instruction||"")):t.push(("ar"===p?r.ar_name||r.en_name:r.en_name||r.ar_name)||`#${i.product_id}`)}if(t.length)return void cr(Mr(`Could not re-add ${t.join(", ")}: what was inside has changed on the menu. Please build it again.`,`\u062a\u0639\u0630\u0651\u0631\u062a \u0625\u0639\u0627\u062f\u0629 \u0625\u0636\u0627\u0641\u0629 ${t.join("\u060c ")}: \u062a\u063a\u064a\u0651\u0631 \u0645\u062d\u062a\u0648\u0627\u0647\u0627 \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u064a\u0631\u062c\u0649 \u062a\u062d\u0636\u064a\u0631\u0647\u0627 \u0645\u0646 \u062c\u062f\u064a\u062f.`));Pe(!1),f&&f("cart")}catch{cr(Mr("Could not add items. A product may have been removed from the menu.","\u062a\u0639\u0630\u0631 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0623\u0635\u0646\u0627\u0641. \u0642\u062f \u064a\u0643\u0648\u0646 \u0623\u062d\u062f \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631."))}finally{pr(null)}}else cr(Mr("This order has no saved line items. Only newer orders can be reordered.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u0635\u0646\u0627\u0641 \u0645\u062d\u0641\u0648\u0638\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628."))},tt=e=>{if(!e)return"";try{return new Date(e).toLocaleString("ar"===p?"ar-LB":"en-US",{dateStyle:"medium",timeStyle:"short"})}catch{return String(e)}},it=(null===x||void 0===x?void 0:x.full_name)||(null===x||void 0===x?void 0:x.email),nt=null!==x&&void 0!==x&&x.email&&null!==x&&void 0!==x&&x.full_name?x.email:null,ot="undefined"!==typeof document?document.body:null;return(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsxs)(A,{dir:Vr?"rtl":"ltr",children:[(0,Fe.jsxs)(k,{ref:Rr,children:[(0,Fe.jsx)(C,{type:"button",onClick:()=>{b||(Wr(),x?Ke((e=>!e)):(Ke(!1),Re("signin"),Ue(""),w(!0)))},"aria-label":Mr("Account","\u0627\u0644\u062d\u0633\u0627\u0628"),"aria-expanded":Ye,children:(0,Fe.jsx)(d.SNd,{})}),Ye&&x&&(0,Fe.jsxs)(_,{$rtl:Vr,dir:Vr?"rtl":"ltr",children:[(0,Fe.jsxs)(S,{children:[(0,Fe.jsx)(z,{children:it}),nt&&(0,Fe.jsx)(I,{children:nt})]}),(0,Fe.jsxs)(q,{children:[(0,Fe.jsxs)(F,{type:"button",$rtl:Vr,onClick:()=>{Ke(!1),Hr()},children:[(0,Fe.jsx)(s.kkc,{"aria-hidden":!0}),Mr("My orders","\u0637\u0644\u0628\u0627\u062a\u064a")]}),(0,Fe.jsxs)(F,{type:"button",$rtl:Vr,"data-outline-wishlist-heart":"true",onClick:()=>{Ke(!1),Xr()},children:[(0,Fe.jsx)(d.phF,{"aria-hidden":!0}),Mr("Wishlist","\u0627\u0644\u0645\u0641\u0636\u0644\u0629")]}),(0,Fe.jsxs)(F,{type:"button",$rtl:Vr,onClick:()=>{Ke(!1),Jr()},children:[(0,Fe.jsx)(s.vq8,{"aria-hidden":!0}),Mr("Addresses","\u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646")]}),(0,Fe.jsxs)(F,{type:"button",$rtl:Vr,$danger:!0,onClick:()=>{(0,m.zV)(u),h(null),Qe([]),Fr([]),Ir(!1),Ke(!1)},children:[(0,Fe.jsx)(s.axc,{"aria-hidden":!0}),Mr("Log out","\u062e\u0631\u0648\u062c")]})]})]})]}),x&&(0,Fe.jsx)($,{type:"button",onClick:()=>{b||(Ke(!1),Xr())},"aria-label":Mr("Wishlist","\u0627\u0644\u0645\u0641\u0636\u0644\u0629"),children:(0,Fe.jsx)(d.phF,{})})]}),j&&ot&&(0,n.createPortal)((0,Fe.jsx)(N,{onClick:()=>w(!1),role:"presentation",children:(0,Fe.jsxs)(L,{onClick:e=>e.stopPropagation(),dir:Vr?"rtl":"ltr",children:[(0,Fe.jsx)(O,{}),(0,Fe.jsx)(B,{type:"button",$rtl:Vr,onClick:()=>w(!1),"aria-label":Mr("Close","\u0625\u063a\u0644\u0627\u0642"),children:(0,Fe.jsx)(s.QCr,{})}),(0,Fe.jsxs)(E,{$rtl:Vr,children:[(0,Fe.jsx)(P,{children:"signin"===De?Mr("Welcome back","\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0639\u0648\u062f\u062a\u0643"):Mr("Create your account","\u0623\u0646\u0634\u0626 \u062d\u0633\u0627\u0628\u0643")}),(0,Fe.jsx)(D,{children:"signin"===De?Mr("Sign in to view order history and speed up checkout.","\u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u0639\u0631\u0636 \u0637\u0644\u0628\u0627\u062a\u0643 \u0648\u062a\u0633\u0631\u064a\u0639 \u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628."):Mr("Register with email and phone to track your orders.","\u0633\u062c\u0651\u0644 \u0628\u0631\u064a\u062f\u0643 \u0648\u0647\u0627\u062a\u0641\u0643 \u0644\u062a\u062a\u0628\u0639 \u0637\u0644\u0628\u0627\u062a\u0643.")})]}),(0,Fe.jsxs)(R,{children:[(0,Fe.jsx)(M,{type:"button",$active:"signin"===De,onClick:()=>{Re("signin"),Ue(""),nr("")},children:Mr("Sign in","\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644")}),(0,Fe.jsx)(M,{type:"button",$active:"register"===De,onClick:()=>{Re("register"),Ue(""),nr("")},children:Mr("Register","\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628")})]}),"signin"===De?(0,Fe.jsxs)(Q,{onSubmit:async e=>{if(e.preventDefault(),Ue(""),Tr)try{const{data:e}=await o.A.post(l.w4,{restaurant_id:Tr,email:Ge.trim(),password:He});(0,m.gO)(u,e.accessToken),w(!1),Je(""),await Ur()}catch(i){var r,t;Ue((null===(r=i.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Mr("Sign in failed. Check your email and password.","\u0641\u0634\u0644 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644."))}},children:[(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Email","\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a")}),(0,Fe.jsx)(W,{type:"email",autoComplete:"email",value:Ge,onChange:e=>Xe(e.target.value),required:!0})]}),(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Password","\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631")}),(0,Fe.jsx)(W,{type:"password",autoComplete:"current-password",value:He,onChange:e=>Je(e.target.value),required:!0})]}),We&&(0,Fe.jsx)(U,{children:We}),(0,Fe.jsx)(Y,{type:"submit",children:Mr("Sign in","\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644")})]}):(0,Fe.jsxs)(Q,{onSubmit:async e=>{if(e.preventDefault(),Ue(""),Tr)if(rr===ir)try{let e;await o.A.post(l.pO,{restaurant_id:Tr,email:Ze.trim(),password:rr,phone_number:or.trim(),full_name:dr.trim()});try{({data:e}=await o.A.post(l.w4,{restaurant_id:Tr,email:Ze.trim(),password:rr}))}catch(i){return void Ue(Mr("If you already have an account with this email or phone, sign in with your password.","\u0625\u0630\u0627 \u0643\u0627\u0646 \u0644\u062f\u064a\u0643 \u062d\u0633\u0627\u0628 \u0628\u0647\u0630\u0627 \u0627\u0644\u0628\u0631\u064a\u062f \u0623\u0648 \u0627\u0644\u0647\u0627\u062a\u0641\u060c \u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631."))}(0,m.gO)(u,e.accessToken),w(!1),tr(""),nr(""),await Ur()}catch(n){var r,t;Ue((null===(r=n.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Mr("Registration failed. Try a different email or phone.","\u0641\u0634\u0644 \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062d\u0633\u0627\u0628."))}else Ue(Mr("Passwords do not match.","\u0643\u0644\u0645\u062a\u0627 \u0627\u0644\u0645\u0631\u0648\u0631 \u063a\u064a\u0631 \u0645\u062a\u0637\u0627\u0628\u0642\u062a\u064a\u0646."))},children:[(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Full name","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644")}),(0,Fe.jsx)(W,{value:dr,onChange:e=>sr(e.target.value),required:!0})]}),(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Phone","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641")}),(0,Fe.jsx)(W,{type:"tel",value:or,onChange:e=>ar(e.target.value),required:!0})]}),(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Email","\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a")}),(0,Fe.jsx)(W,{type:"email",autoComplete:"email",value:Ze,onChange:e=>er(e.target.value),required:!0})]}),(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Password (8+ characters)","\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 (\u0668 \u0623\u062d\u0631\u0641 \u0623\u0648 \u0623\u0643\u062b\u0631)")}),(0,Fe.jsx)(W,{type:"password",autoComplete:"new-password",value:rr,onChange:e=>tr(e.target.value),minLength:8,required:!0})]}),(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Confirm password","\u062a\u0623\u0643\u064a\u062f \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631")}),(0,Fe.jsx)(W,{type:"password",autoComplete:"new-password",value:ir,onChange:e=>nr(e.target.value),minLength:8,required:!0})]}),We&&(0,Fe.jsx)(U,{children:We}),(0,Fe.jsx)(Y,{type:"submit",children:Mr("Create account","\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062d\u0633\u0627\u0628")})]}),(0,Fe.jsx)(K,{children:(0,Fe.jsx)(G,{type:"button",onClick:()=>w(!1),children:Mr("Cancel","\u0625\u0644\u063a\u0627\u0621")})})]})}),ot),Ee&&ot&&(0,n.createPortal)((0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)(N,{onClick:()=>{cr(""),Pe(!1)}}),(0,Fe.jsxs)(X,{$rtl:Vr,dir:Vr?"rtl":"ltr",children:[(0,Fe.jsxs)(H,{children:[(0,Fe.jsxs)(J,{children:[(0,Fe.jsx)(Z,{children:"orders"===fr?Mr("My orders","\u0637\u0644\u0628\u0627\u062a\u064a"):"edit"===hr?_r?Mr("Edit address","\u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646"):Mr("New address","\u0639\u0646\u0648\u0627\u0646 \u062c\u062f\u064a\u062f"):Mr("Delivery addresses","\u0639\u0646\u0627\u0648\u064a\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644")}),(0,Fe.jsx)(ee,{children:"orders"===fr?Mr("Signed-in orders for this restaurant. Reorder adds items to your cart.","\u0637\u0644\u0628\u0627\u062a\u0643 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0645\u0637\u0639\u0645. \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0637\u0644\u0628 \u062a\u0636\u064a\u0641 \u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629."):"edit"===hr?Mr("Save a label and full address. One can be default for checkout.","\u0627\u062d\u0641\u0638 \u0627\u0633\u0645\u0627\u064b \u0644\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0646\u0635 \u0627\u0644\u0643\u0627\u0645\u0644. \u064a\u0645\u0643\u0646 \u062c\u0639\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0641\u062a\u0631\u0627\u0636\u064a\u0627\u064b \u0639\u0646\u062f \u0627\u0644\u0637\u0644\u0628."):Mr("Manage multiple delivery addresses for checkout.","\u0623\u062f\u0650\u0631 \u0639\u062f\u0629 \u0639\u0646\u0627\u0648\u064a\u0646 \u0644\u0644\u062a\u0648\u0635\u064a\u0644 \u0639\u0646\u062f \u0627\u0644\u0637\u0644\u0628.")})]}),(0,Fe.jsx)(re,{type:"button",onClick:()=>{cr(""),wr(""),Pe(!1)},"aria-label":"Close",children:(0,Fe.jsx)(s.QCr,{})})]}),"addresses"===fr&&"edit"===hr&&(0,Fe.jsx)("div",{style:{padding:"0 20px 8px"},children:(0,Fe.jsxs)(G,{type:"button",style:{textAlign:Vr?"right":"left",width:"auto",padding:"8px 0"},onClick:()=>{wr(""),gr("list"),Sr(null)},children:[(0,Fe.jsx)(s.QVr,{style:{marginRight:Vr?0:8,marginLeft:Vr?8:0,transform:Vr?"rotate(180deg)":"none"}}),Mr("Back to list","\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629")]})}),(0,Fe.jsx)(me,{children:(0,Fe.jsxs)(R,{style:{margin:0},children:[(0,Fe.jsx)(M,{type:"button",$active:"orders"===fr,onClick:()=>{xr("orders"),Yr()},children:Mr("Orders","\u0627\u0644\u0637\u0644\u0628\u0627\u062a")}),(0,Fe.jsx)(M,{type:"button",$active:"addresses"===fr,onClick:()=>{xr("addresses"),gr("list"),Kr()},children:Mr("Addresses","\u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646")})]})}),"orders"===fr&&lr&&(0,Fe.jsx)("div",{style:{padding:"0 20px 12px"},children:(0,Fe.jsx)(U,{children:lr})}),"addresses"===fr&&jr&&(0,Fe.jsx)("div",{style:{padding:"0 20px 12px"},children:(0,Fe.jsx)(U,{children:jr})}),"orders"===fr&&(0,Fe.jsx)(te,{children:Te?(0,Fe.jsx)(ve,{children:Mr("Loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")}):0===Me.length?(0,Fe.jsx)(ge,{children:Mr("You have no orders yet. Complete a checkout while signed in to see them here.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0637\u0644\u0628\u0627\u062a \u0628\u0639\u062f. \u0623\u0646\u0647\u0650 \u0637\u0644\u0628\u0627\u064b \u0648\u0623\u0646\u062a \u0645\u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u062a\u0638\u0647\u0631 \u0647\u0646\u0627.")}):Me.map((e=>{const r=Array.isArray(e.items)?e.items:[];return(0,Fe.jsxs)(ie,{children:[(0,Fe.jsxs)(ce,{children:[(0,Fe.jsxs)(ue,{children:["#",e.id]}),(0,Fe.jsx)(pe,{children:tt(e.order_date)})]}),(e.delivery_type||e.customer_address)&&(0,Fe.jsxs)(be,{children:[e.delivery_type&&(0,Fe.jsx)(ye,{children:e.delivery_type}),e.customer_address&&(0,Fe.jsx)("div",{children:e.customer_address})]}),r.length>0&&(0,Fe.jsx)(ne,{children:r.map(((r,t)=>{var i,n,o;return(0,Fe.jsxs)(oe,{children:[(0,Fe.jsx)(ae,{children:Le({...r,product_id:null!==(i=null!==(n=r.product_id)&&void 0!==n?n:r.productId)&&void 0!==i?i:r.id},p)}),(0,Fe.jsxs)(de,{children:["\xd7",null!==(o=r.quantity)&&void 0!==o?o:1]})]},`${e.id}-line-${t}`)}))}),(0,Fe.jsxs)(fe,{children:[(0,Fe.jsx)(he,{...Be(e.status),children:e.status}),(0,Fe.jsxs)(xe,{children:[parseFloat(e.total||0).toFixed(2)," ",e.currency||""]})]}),(0,Fe.jsx)(se,{children:(0,Fe.jsxs)(le,{type:"button",disabled:null!=ur,onClick:()=>rt(e),children:[(0,Fe.jsx)(s.Swo,{"aria-hidden":!0}),ur===e.id?Mr("Adding\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026"):Mr("Reorder","\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0637\u0644\u0628")]})})]},e.id)}))}),"addresses"===fr&&"list"===hr&&(0,Fe.jsxs)(te,{children:[br?(0,Fe.jsx)(ve,{children:Mr("Loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")}):0===vr.length?(0,Fe.jsx)(ge,{children:Mr("No saved addresses yet. Add one for faster delivery checkout.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u0628\u0639\u062f. \u0623\u0636\u0641 \u0639\u0646\u0648\u0627\u0646\u0627\u064b \u0644\u062a\u0633\u0631\u064a\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644.")}):vr.map((e=>(0,Fe.jsxs)(je,{children:[(0,Fe.jsx)(we,{children:(0,Fe.jsxs)("span",{children:[e.label||Mr("Address","\u0639\u0646\u0648\u0627\u0646"),e.is_default?(0,Fe.jsxs)("span",{style:{marginLeft:8,fontSize:11,color:"#64748b"},children:["(",Mr("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a"),")"]}):null]})}),(0,Fe.jsx)(ke,{children:e.full_address}),(0,Fe.jsxs)(Ae,{children:[!e.is_default&&(0,Fe.jsxs)(Ce,{type:"button",onClick:()=>(async e=>{if(Qr&&e){wr("");try{await o.A.put((0,l.SI)(e),{is_default:!0},{headers:{Authorization:`Bearer ${Qr}`}}),await Kr()}catch(i){var r,t;wr((null===(r=i.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Mr("Could not update default.","\u062a\u0639\u0630\u0631 \u062a\u0639\u064a\u064a\u0646 \u0627\u0644\u0627\u0641\u062a\u0631\u0627\u0636\u064a."))}}})(e.id),children:[(0,Fe.jsx)(s.gt3,{"aria-hidden":!0}),Mr("Set default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")]}),(0,Fe.jsxs)(Ce,{type:"button",onClick:()=>{return r=e,wr(""),Sr(r.id),$r({label:r.label||"",full_address:r.full_address||"",is_default:!!r.is_default}),void gr("edit");var r},children:[(0,Fe.jsx)(s.F7,{"aria-hidden":!0}),Mr("Edit","\u062a\u0639\u062f\u064a\u0644")]}),(0,Fe.jsxs)($e,{type:"button",onClick:()=>(async e=>{if(Qr&&e&&("undefined"===typeof window||window.confirm(Mr("Delete this address?","\u062d\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0648\u0627\u0646\u061f")))){wr("");try{await o.A.delete((0,l.SI)(e),{headers:{Authorization:`Bearer ${Qr}`}}),await Kr()}catch(i){var r,t;wr((null===(r=i.response)||void 0===r||null===(t=r.data)||void 0===t?void 0:t.message)||Mr("Could not delete address.","\u062a\u0639\u0630\u0631 \u062d\u0630\u0641 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."))}}})(e.id),children:[(0,Fe.jsx)(s.qbC,{"aria-hidden":!0}),Mr("Delete","\u062d\u0630\u0641")]})]})]},e.id))),(0,Fe.jsx)(_e,{type:"button",onClick:()=>{wr(""),Sr(null),$r({label:"",full_address:"",is_default:!1}),gr("edit")},children:Mr("+ Add address","+ \u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0648\u0627\u0646")})]}),"addresses"===fr&&"edit"===hr&&(0,Fe.jsx)(te,{children:(0,Fe.jsxs)(Se,{onSubmit:async e=>{var r;if(null===e||void 0===e||null===(r=e.preventDefault)||void 0===r||r.call(e),!Qr)return;const t=String(Cr.full_address||"").trim();if(t){Ar(!0),wr("");try{_r?await o.A.put((0,l.SI)(_r),{label:String(Cr.label||"").trim()||null,full_address:t,is_default:!!Cr.is_default},{headers:{Authorization:`Bearer ${Qr}`}}):await o.A.post(l.Qf,{label:String(Cr.label||"").trim()||null,full_address:t,is_default:!!Cr.is_default},{headers:{Authorization:`Bearer ${Qr}`}}),await Kr(),gr("list"),Sr(null)}catch(a){var i,n;wr((null===(i=a.response)||void 0===i||null===(n=i.data)||void 0===n?void 0:n.message)||Mr("Could not save address.","\u062a\u0639\u0630\u0631 \u062d\u0641\u0638 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."))}finally{Ar(!1)}}else wr(Mr("Address is required.","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0645\u0637\u0644\u0648\u0628."))},children:[(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Label (optional)","\u0627\u0633\u0645 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,Fe.jsx)(W,{value:Cr.label,onChange:e=>$r((r=>({...r,label:e.target.value}))),placeholder:Mr("Home, Work, \u2026","\u0627\u0644\u0645\u0646\u0632\u0644\u060c \u0627\u0644\u0639\u0645\u0644\u060c \u2026")})]}),(0,Fe.jsxs)(T,{children:[(0,Fe.jsx)(V,{children:Mr("Full address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,Fe.jsx)(qe,{rows:4,value:Cr.full_address,onChange:e=>$r((r=>({...r,full_address:e.target.value}))),placeholder:Mr("Street, building, floor, \u2026","\u0627\u0644\u0634\u0627\u0631\u0639\u060c \u0627\u0644\u0645\u0628\u0646\u0649\u060c \u0627\u0644\u0637\u0627\u0628\u0642\u060c \u2026")})]}),(0,Fe.jsxs)(ze,{children:[(0,Fe.jsx)("input",{type:"checkbox",id:"addr-default",checked:!!Cr.is_default,onChange:e=>$r((r=>({...r,is_default:e.target.checked})))}),(0,Fe.jsx)(Ie,{htmlFor:"addr-default",children:Mr("Use as default delivery address","\u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0643\u0639\u0646\u0648\u0627\u0646 \u062a\u0648\u0635\u064a\u0644 \u0627\u0641\u062a\u0631\u0627\u0636\u064a")})]}),(0,Fe.jsx)(Y,{type:"submit",disabled:kr,children:kr?Mr("Saving\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062d\u0641\u0638\u2026"):Mr("Save address","\u062d\u0641\u0638 \u0627\u0644\u0639\u0646\u0648\u0627\u0646")})]})})]})]}),ot),zr&&ot&&(0,n.createPortal)((0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)(N,{onClick:()=>{Br(""),Ir(!1)}}),(0,Fe.jsxs)(X,{$rtl:Vr,dir:Vr?"rtl":"ltr",children:[(0,Fe.jsxs)(H,{children:[(0,Fe.jsxs)(J,{children:[(0,Fe.jsx)(Z,{children:Mr("Wishlist","\u0627\u0644\u0645\u0641\u0636\u0644\u0629")}),(0,Fe.jsx)(ee,{children:Mr("Items you saved for this restaurant.","\u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0627\u0644\u062a\u064a \u062d\u0641\u0638\u062a\u0647\u0627 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u0637\u0639\u0645.")})]}),(0,Fe.jsx)(re,{type:"button",onClick:()=>{Br(""),Ir(!1)},"aria-label":Mr("Close","\u0625\u063a\u0644\u0627\u0642"),children:(0,Fe.jsx)(s.QCr,{})})]}),Or&&(0,Fe.jsx)("div",{style:{padding:"0 20px 12px"},children:(0,Fe.jsx)(U,{children:Or})}),(0,Fe.jsx)(te,{children:Nr?(0,Fe.jsx)(ve,{children:Mr("Loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")}):0===qr.length?(0,Fe.jsx)(ge,{children:Mr("No saved items yet. Use the heart on products to add them here.","\u0644\u0627 \u062a\u0648\u062c\u062f \u0623\u0635\u0646\u0627\u0641 \u0645\u062d\u0641\u0648\u0638\u0629 \u0628\u0639\u062f. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0642\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a \u0644\u0625\u0636\u0627\u0641\u062a\u0647\u0627.")}):qr.map((e=>{const r=Ne(e);return(0,Fe.jsxs)(ie,{children:[(0,Fe.jsxs)(ce,{style:{alignItems:"center",gap:12},children:[e.logoURL?(0,Fe.jsx)("img",{src:`https://storage.googleapis.com/menugic-images/${e.logoURL}`,alt:"",style:{width:52,height:52,objectFit:"cover",borderRadius:10,flexShrink:0}}):null,(0,Fe.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,Fe.jsx)(ae,{style:{fontSize:15},children:Oe(e,p)}),(0,Fe.jsx)(pe,{style:{marginTop:4},children:r.toFixed(2)})]})]}),(0,Fe.jsxs)(se,{children:[(0,Fe.jsx)(le,{type:"button",disabled:null!=Er,onClick:()=>(async e=>{if(null!==e&&void 0!==e&&e.id){Br(""),Pr(e.id);try{const{data:r}=await o.A.get((0,l.lA)(e.id)),t=Ne(r);Dr((0,c.bE)(u,r,1,{},t,"")),f&&f("cart")}catch{Br(Mr("Could not add item. It may no longer be available.","\u062a\u0639\u0630\u0631 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0635\u0646\u0641. \u0642\u062f \u0644\u0627 \u064a\u0643\u0648\u0646 \u0645\u062a\u0648\u0641\u0631\u0627\u064b."))}finally{Pr(null)}}})(e),children:Er===e.id?Mr("Adding\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0636\u0627\u0641\u0629\u2026"):Mr("Add to cart","\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629")}),(0,Fe.jsxs)($e,{type:"button",onClick:()=>(async e=>{if(Qr&&e){Br("");try{await o.A.delete((0,l.Vr)(e),{headers:{Authorization:`Bearer ${Qr}`}}),await Gr()}catch{Br(Mr("Could not remove from wishlist.","\u062a\u0639\u0630\u0631 \u0627\u0644\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629."))}}})(e.id),children:[(0,Fe.jsx)(s.qbC,{"aria-hidden":!0}),Mr("Remove","\u0625\u0632\u0627\u0644\u0629")]})]})]},e.id)}))})]})]}),ot)]})}))},33485:(e,r,t)=>{t.d(r,{GV:()=>h,Gl:()=>u,JX:()=>g,MX:()=>p,bT:()=>l,yM:()=>f});var i=t(50474),n=t(42496),o=t(11727),a=t(64852);const d=n.rQ;function s(e){const r=e.images||[],t=r.find((r=>r.id===e.new_cover_id))||r[0];return null!==t&&void 0!==t&&t.url?(0,i.V)(t.url):""}function l(e){var r;return"items"===(null===e||void 0===e||null===(r=e.builder)||void 0===r?void 0:r.priceBy)}function c(e){let r=null===e||void 0===e?void 0:e.form_json;if(!r)return null;if("string"===typeof r)try{r=JSON.parse(r)}catch{return null}return r&&"object"===typeof r?r:null}function u(e){const r=c(e);return r?(0,o.yX)(r.boxPrice):null}function p(e){var r;return!0===(null===(r=c(e))||void 0===r?void 0:r.boxOnly)}function f(e){const r=null===e||void 0===e?void 0:e.source;if(null===r||void 0===r||!r.categoryId)return[];const t=(Array.isArray(r.also)?r.also:[]).filter((e=>e&&e.categoryId));return[{categoryId:r.categoryId,shape:e.shape},...t.map((e=>({categoryId:e.categoryId,shape:e.shape})))]}function x(e,r){var t,i,n;let o=arguments.length>2&&void 0!==arguments[2]&&arguments[2],d=arguments.length>3?arguments[3]:void 0;const l=o?function(e){return(0,a.Y)(c(e))}(e):[];return{id:String(e.id),productId:e.id,labelEn:String(null!==(t=e.en_name)&&void 0!==t?t:""),labelAr:String(null!==(i=e.ar_name)&&void 0!==i?i:""),priceModifier:o&&null!==(n=u(e))&&void 0!==n?n:0,maxQty:Math.max(1,Number(r.count)||Number(r.max)||1),imageUrl:s(e),..."rect"===d?{shape:"rect"}:{},...l.length?{addons:l}:{}}}function h(e){var r;return Boolean(null===e||void 0===e||null===(r=e.groups)||void 0===r?void 0:r.some((e=>e.source&&e.source.categoryId)))}function g(e,r){if(!h(e))return e;const t=l(e);return{...e,groups:e.groups.map((e=>{var i;if(null===(i=e.source)||void 0===i||!i.categoryId)return e;const o=new Set,a=f(e).flatMap((i=>{let{categoryId:a,shape:s}=i;return function(e){if(!e)return[];const r=new Set(((arguments.length>1&&void 0!==arguments[1]?arguments[1]:[])||[]).map(String)),t=(0,n.rQ)(e.coming_soon);return(e.products||[]).filter((e=>e&&!d(e.is_deleted)&&!d(e.hide)&&!d(e.out_of_stock)&&!t&&!(0,n.rQ)(e.coming_soon)&&!r.has(String(e.id)))).sort(((e,r)=>(r.priority||0)-(e.priority||0)||(e.id||0)-(r.id||0)))}((0,n._f)(r,a),e.source.exclude).filter((e=>!o.has(String(e.id))&&o.add(String(e.id)))).map((r=>({...x(r,e,t,s),categoryId:a})))}));return{...e,items:a}}))}}},88943:(e,r,t)=>{t.d(r,{f:()=>n});var i=t(11727);function n(e,r){var t;const n={},o=r||(0,i.KE)();return(null===e||void 0===e||null===(t=e.sizes)||void 0===t?void 0:t.length)>0&&(o.sizeId?e.sizes.some((e=>e.id===o.sizeId))||(n.size="invalid"):n.size="required"),((null===e||void 0===e?void 0:e.groups)||[]).forEach((e=>{var r;const t=(null===(r=o.groups)||void 0===r?void 0:r[e.id])||{},a=Object.keys(t).filter((e=>Number(t[e])>0));if(e.required&&0===a.length)n[`group_${e.id}`]="required";else if(e.max&&a.length>e.max)n[`group_${e.id}`]="too_many";else if(e.count){const r=(0,i.cC)(o,e.id);r<e.count?n[`group_${e.id}`]="not_enough":r>e.count&&(n[`group_${e.id}`]="too_many")}})),n}}}]);
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[962],{9785:(e,t,o)=>{o.r(t),o.d(t,{default:()=>_n});var i=o(88094),r=o(69536),n=o(43930),a=o(23373),l=o(90414),s=o(49301),c=o(16750),d=o(19366),p=o(38924);const h=c.DU`
  @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Literata:opsz,wght@7..72,400;7..72,600;7..72,700&display=swap');

  :root {
    --c-primary: ${e=>e.$mainColor||"#1A1816"};
    --c-primary-hover: ${e=>e.$mainColorHover||"#2E2C29"};
    --c-accent: #9E7C0C;
    --c-accent-hover: #7A6009;
    --c-accent-light: #F7F1DC;
    --c-accent-lighter: #FBF8EE;
    --c-bg: ${e=>e.$bgColor||"#FAFAF8"};
    --c-surface: #FFFFFF;
    --c-surface-alt: #F4F2ED;
    --c-surface-raised: #FFFFFF;
    --c-text: ${e=>e.$textColor||"#1A1816"};
    --c-text-2: #5C5752;
    --c-text-3: #918C86;
    --c-text-inv: #FFFFFF;
    --c-border: #E5E2DB;
    --c-border-light: #F0EDE7;
    --c-success: #1B7A3A;
    --c-success-light: #E8F5EC;
    --c-warning: #C67F17;
    --c-warning-light: #FEF3D6;
    --c-error: #B5342A;
    --c-error-light: #FDE8E6;
    --c-sale: #B5342A;
    --c-overlay: rgba(0, 0, 0, 0.45);
    --font-display: 'Literata', Georgia, 'Times New Roman', serif;
    --font-body: 'DM Sans', system-ui, -apple-system, sans-serif;
    --font-ar: 'Almarai', 'Segoe UI', Tahoma, sans-serif;
    --text-xs: 0.6875rem;
    --text-sm: 0.75rem;
    --text-base: 0.875rem;
    --text-md: 1rem;
    --text-lg: 1.125rem;
    --text-xl: 1.375rem;
    --text-2xl: 1.625rem;
    --text-3xl: 2rem;
    --sp-1: 4px; --sp-2: 8px; --sp-3: 12px; --sp-4: 16px;
    --sp-5: 20px; --sp-6: 24px; --sp-8: 32px; --sp-10: 40px;
    --sp-12: 48px; --sp-16: 64px;
    --r-sm: 6px; --r-md: 10px; --r-lg: 14px; --r-xl: 20px; --r-full: 999px;
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.07);
    --shadow-lg: 0 8px 30px rgba(0,0,0,0.1);
    --shadow-xl: 0 20px 50px rgba(0,0,0,0.15);
    --header-h: 56px;
    --cat-nav-h: 44px;
    --bnav-h: 56px;
    --cart-bar-h: 52px;
    --container-max: 1200px;
    --sidebar-w: 200px;
    --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
    --dur-fast: 150ms;
    --dur-normal: 250ms;
    --dur-slow: 400ms;
    --safe-bottom: env(safe-area-inset-bottom, 0px);
  }

  body.no-scroll { overflow: hidden; }
`,u=c.i7`
  from { opacity: 0; }
  to { opacity: 1; }
`,x=(c.i7`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,c.i7`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`,c.Ay.div`
  min-height: 100vh;
  width: 100%;
  background: var(--c-bg);
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.5;
  color: var(--c-text);
  -webkit-font-smoothing: antialiased;
  [dir="rtl"] & { font-family: var(--font-ar); }
`),g=(c.Ay.div`
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,c.Ay.div`
  display: flex;
  gap: var(--sp-6);
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`),v=c.Ay.div`
  flex: 1;
  min-width: 0;
  padding-block: var(--sp-4);
`,m=(c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,c.Ay.div`
  position: absolute;
  top: 0; right: 0; bottom: 0; left: 0;
  background: var(--c-overlay);
  animation: ${u} var(--dur-normal) var(--ease-out);
`),f=c.Ay.h2`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--c-text);
  margin-bottom: var(--sp-4);
  [dir="rtl"] & { font-family: var(--font-ar); }
`;c.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
`,c.Ay.div`
  position: fixed;
  z-index: 4;
  top: 0; left: 0;
  width: 100%; height: 100%;
  backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
  -webkit-backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
  transition: all 1s ease-in-out;
  pointer-events: none;
`,c.Ay.div`
  position: fixed; bottom: 20px; right: 20px;
  width: 40px; height: 40px;
  background-color: ${e=>e.theme.mainColor};
  border-radius: 50%;
  display: flex; align-items: center;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  justify-content: center;
  color: white; font-size: 25px; cursor: pointer;
`,c.Ay.div`
  position: fixed; bottom: 70px; right: 20px;
  width: 40px; height: 40px;
  background-color: ${e=>e.theme.mainColor};
  border-radius: 50%;
  display: flex; align-items: center;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  justify-content: center;
  color: white; font-size: 25px; cursor: pointer;
`,c.Ay.div`
  position: absolute; left: -5px; top: -5px;
  width: 20px; height: 20px; border-radius: 50%;
  font-size: 10px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 6px rgba(0,0,0,0.5);
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
`,(0,c.Ay)(p.vlb)`width: 20px; height: 20px;`,(0,c.Ay)(d.meu)`transform: rotate(270deg); width: 20px; height: 20px;`,c.Ay.div`
  position: fixed; height: 100vh; width: 100%;
  display: flex; align-items: center; justify-content: center;
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
`;var y=o(50474),b=o(61306);const w=c.Ay.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  height: var(--header-h);
  transition: box-shadow var(--dur-normal) var(--ease-in-out);
  &.scrolled { box-shadow: var(--shadow-sm); }
`,j=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  height: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,k=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-width: 0;
  flex-shrink: 0;
`,A=c.Ay.a`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  text-decoration: none;
  min-width: 0;
  cursor: pointer;
`,C=c.Ay.div`
  width: 32px;
  height: 32px;
  border-radius: var(--r-sm);
  background: var(--c-accent-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-base);
  color: var(--c-accent);
  flex-shrink: 0;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`,$=c.Ay.span`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-md);
  color: var(--c-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  [dir="rtl"] & { font-family: var(--font-ar); }
`,_=c.Ay.div`
  flex: 1;
  max-width: 400px;
  position: relative;
  display: none;
  @media (min-width: 768px) { display: flex; align-items: center; }
`,z=c.Ay.div`
  position: absolute;
  inset-inline-start: var(--sp-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--c-text-3);
  pointer-events: none;
  display: flex;
`,L=c.Ay.input`
  width: 100%;
  height: 36px;
  padding: 0 var(--sp-8) 0 var(--sp-10);
  border: 1px solid var(--c-border);
  border-radius: var(--r-full);
  background: var(--c-bg);
  font-size: var(--text-sm);
  color: var(--c-text);
  font-family: inherit;
  transition: border-color var(--dur-fast), background var(--dur-fast);
  &::placeholder { color: var(--c-text-3); }
  &:focus { outline: none; border-color: var(--c-accent); background: var(--c-surface); }
`,S=c.Ay.button`
  position: absolute;
  inset-inline-end: var(--sp-2);
  top: 50%;
  transform: translateY(-50%);
  color: var(--c-text-3);
  padding: var(--sp-1);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
`,F=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  margin-inline-start: auto;
`,T=c.Ay.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-full);
  color: var(--c-text);
  transition: background var(--dur-fast);
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  font-size: var(--text-sm);
  font-weight: 700;
  &:hover { background: var(--c-surface-alt); }
`,E=(0,c.Ay)(T)`
  display: flex;
  @media (min-width: 768px) { display: none; }
`,M=(0,c.Ay)(T)``,I=c.Ay.span`
  position: absolute;
  top: 2px;
  inset-inline-end: 2px;
  min-width: 16px;
  height: 16px;
  border-radius: var(--r-full);
  background: var(--c-accent);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  line-height: 1;
`;var P=o(15678);function B(e){let{restaurant:t,restaurantName:o,activeLanguage:r,cartCount:n,onCartClick:a,onLanguageToggle:l,onSearchChange:s,searchText:c,onMobileSearchOpen:d,onLogoClick:p,showAccount:h=!1,popupHandler:u}=e;const x=(null===t||void 0===t?void 0:t.name)||o||"",[g,v]=(0,i.useState)(!1);return(0,i.useEffect)((()=>{const e=()=>v(window.scrollY>10);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)}),[]),(0,P.jsx)(w,{className:g?"scrolled":"",children:(0,P.jsxs)(j,{children:[(0,P.jsx)(k,{children:(0,P.jsxs)(A,{onClick:p,children:[(0,P.jsx)(C,{children:null!==t&&void 0!==t&&t.logoURL?(0,P.jsx)("img",{src:(0,y.V)(t.logoURL),alt:""}):x.charAt(0).toUpperCase()}),(0,P.jsx)($,{children:x})]})}),(0,P.jsxs)(_,{children:[(0,P.jsx)(z,{children:(0,P.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,P.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,P.jsx)("path",{d:"m21 21-4.3-4.3"})]})}),(0,P.jsx)(L,{type:"search",placeholder:"ar"===r?"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...":"Search menu...",value:c,onChange:e=>null===s||void 0===s?void 0:s(e.target.value)}),c&&(0,P.jsx)(S,{onClick:()=>null===s||void 0===s?void 0:s(""),children:(0,P.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,P.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),(0,P.jsxs)(F,{children:[(0,P.jsx)(E,{onClick:d,"aria-label":"Search",children:(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,P.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,P.jsx)("path",{d:"m21 21-4.3-4.3"})]})}),h&&(0,P.jsx)(b.A,{restaurant:t,restaurantName:o,activeLanguage:r,popupHandler:u}),(0,P.jsx)(T,{onClick:l,"aria-label":"Switch language",children:"ar"===r?"EN":"\u0639"}),(0,P.jsxs)(M,{onClick:a,"aria-label":"Cart",children:[(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,P.jsx)("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"}),(0,P.jsx)("path",{d:"M16 10a4 4 0 01-8 0"})]}),n>0&&(0,P.jsx)(I,{children:n})]})]})]})})}var N=o(42496),W=o(81565);const D=c.Ay.nav`
  position: sticky;
  top: var(--header-h);
  z-index: 40;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  @media (min-width: 768px) { display: none; }
`,R=c.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 0 var(--sp-4);
  &::-webkit-scrollbar { display: none; }
`,O=c.Ay.ul`
  display: flex;
  gap: var(--sp-1);
  padding: var(--sp-2) 0;
  width: max-content;
  list-style: none;
  margin: 0;
`,Y=c.Ay.button`
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--r-full);
  font-size: var(--text-sm);
  font-weight: ${e=>e.$active?600:500};
  color: ${e=>e.$active?"var(--c-text-inv)":"var(--c-text-2)"};
  background: ${e=>e.$active?"var(--c-primary)":"none"};
  white-space: nowrap;
  cursor: pointer;
  transition: all var(--dur-fast);
  border: none;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  &:hover {
    color: ${e=>e.$active?"var(--c-text-inv)":"var(--c-text)"};
    background: ${e=>e.$active?"var(--c-primary)":"var(--c-surface-alt)"};
  }
`;function U(e){let{categories:t,activeCategory:o,onCategoryClick:r,activeLanguage:n}=e;const a=(0,i.useRef)(null),l=(0,i.useRef)({});return(0,i.useEffect)((()=>{const e=l.current[o];e&&e.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}),[o]),(0,P.jsx)(D,{"aria-label":"Categories",children:(0,P.jsx)(R,{children:(0,P.jsx)(O,{ref:a,role:"tablist",children:null===t||void 0===t?void 0:t.map((e=>{const t="ar"===n?e.ar_category:e.en_category;return(0,P.jsx)("li",{ref:t=>{l.current[e.id]=t},children:(0,P.jsxs)(Y,{$active:o===e.id,onClick:()=>r(e.id),role:"tab","aria-selected":o===e.id,children:[t,(0,N.$1)(e)&&(0,P.jsx)(W.MV,{lang:n,style:{marginInlineStart:6,fontSize:9}})]})},e.id)}))})})})}const q=c.Ay.aside`
  display: none;
  @media (min-width: 768px) {
    display: block;
    position: sticky;
    top: calc(var(--header-h) + var(--sp-4));
    align-self: flex-start;
    width: var(--sidebar-w);
    flex-shrink: 0;
    padding-top: var(--sp-4);
    max-height: calc(100vh - var(--header-h) - var(--sp-8));
    overflow-y: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar { display: none; }
  }
`,H=c.Ay.ul`
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  list-style: none;
  margin: 0;
  padding: 0;
`,V=c.Ay.button`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--r-sm);
  font-size: var(--text-sm);
  color: ${e=>e.$active?"var(--c-text)":"var(--c-text-2)"};
  font-weight: ${e=>e.$active?600:400};
  cursor: pointer;
  transition: all var(--dur-fast);
  border: none;
  background: ${e=>e.$active?"var(--c-accent-lighter)":"none"};
  text-align: start;
  width: 100%;
  border-inline-start: 2px solid ${e=>e.$active?"var(--c-accent)":"transparent"};
  font-family: inherit;
  &:hover {
    color: var(--c-text);
    background: var(--c-surface-alt);
  }
`,K=c.Ay.span`
  margin-inline-start: auto;
  font-size: var(--text-xs);
  color: var(--c-text-3);
  font-weight: 400;
`;function X(e){let{categories:t,activeCategory:o,onCategoryClick:i,activeLanguage:r}=e;return(0,P.jsx)(q,{"aria-label":"Categories",children:(0,P.jsx)(H,{children:null===t||void 0===t?void 0:t.map((e=>{var t;const n="ar"===r?e.ar_category:e.en_category,a=(null===(t=e.products)||void 0===t?void 0:t.length)||0;return(0,P.jsx)("li",{children:(0,P.jsxs)(V,{$active:o===e.id,onClick:()=>i(e.id),children:[(0,P.jsxs)("span",{children:[n,(0,N.$1)(e)&&(0,P.jsx)(W.MV,{lang:r,style:{marginInlineStart:6,fontSize:9}})]}),a>0&&(0,P.jsx)(K,{children:a})]})},e.id)}))})})}const Q={en:{"search.placeholder":"Search menu...","search.cancel":"Cancel","search.no_results":"No results found","search.no_results_sub":"Try a different search term","nav.home":"Home","nav.menu":"Menu","nav.search":"Search","nav.cart":"Cart","nav.more":"More","promos.title":"Today's Specials","filter.all":"All","filter.best_seller":"Best Sellers","filter.new":"New","filter.offers":"Offers","filter.popular":"Popular","sort.label":"Sort","sort.recommended":"Recommended","sort.popular":"Most Popular","sort.price_low":"Price: Low to High","sort.price_high":"Price: High to Low","sort.newest":"Newest","product.from":"From","product.add":"Add","product.unavailable":"Unavailable","product.quick_add":"Added!","product.cal":"cal","product.best_seller":"Best Seller","product.new_badge":"New","product.offer_badge":"Offer","product.customize":"Customizable","pd.required":"Required","pd.optional":"Optional","pd.max":"Choose up to {n}","pd.add_to_cart":"Add to Cart","pd.update_cart":"Update Cart","pd.notes":"Special Instructions","pd.notes_placeholder":"Any allergies or preferences...","pd.select_required":"Please select all required options","pd.allergen":"Allergen Information","pd.allergen_note":"Please inform our staff of any allergies.","pd.related":"You Might Also Like","cart.title":"Your Cart","cart.empty_title":"Your cart is empty","cart.empty_text":"Browse our menu and discover something delicious.","cart.browse":"Browse Menu","cart.subtotal":"Subtotal","cart.total":"Total","cart.checkout":"Checkout","cart.view":"View Cart","checkout.title":"Checkout","checkout.contact":"Contact Details","checkout.name":"Full Name","checkout.phone":"Phone Number","checkout.delivery_info":"Delivery Address","checkout.address":"Street Address","checkout.building":"Building","checkout.floor":"Floor","checkout.notes":"Delivery Notes","checkout.pickup_info":"Pickup Details","checkout.branch":"Pickup Branch","checkout.table_info":"Dine-in Details","checkout.table":"Table Number","checkout.payment":"Payment Method","checkout.pay_cash":"Cash on Delivery","checkout.pay_card":"Card on Delivery","checkout.place_order":"Place Order","checkout.whatsapp":"Order via WhatsApp","checkout.success_title":"Order Placed!","checkout.success_text":"Your order has been received.","checkout.back_to_menu":"Back to Menu","more.info":"Restaurant Info","more.hours":"Working Hours","more.branches":"Branches","more.contact":"Contact Us","more.share":"Share","more.about":"About Us","more.feedback":"Feedback","info.title":"About","info.hours":"Working Hours","info.contact":"Contact","info.branches":"Our Branches","info.allergy_title":"Allergy Notice","info.allergy_text":"Our kitchen handles common allergens including nuts, dairy, gluten, sesame and eggs. Please inform staff of any allergies before ordering.","branch.title":"Select Branch","recently.title":"Recently Viewed","footer.contact":"Contact","footer.hours":"Hours",items:"items",item:"item"},ar:{"search.placeholder":"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...","search.cancel":"\u0625\u0644\u063a\u0627\u0621","search.no_results":"\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c","search.no_results_sub":"\u062c\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u0628\u062d\u062b \u0623\u062e\u0631\u0649","nav.home":"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629","nav.menu":"\u0627\u0644\u0642\u0627\u0626\u0645\u0629","nav.search":"\u0628\u062d\u062b","nav.cart":"\u0627\u0644\u0633\u0644\u0629","nav.more":"\u0627\u0644\u0645\u0632\u064a\u062f","promos.title":"\u0639\u0631\u0648\u0636 \u0627\u0644\u064a\u0648\u0645","filter.all":"\u0627\u0644\u0643\u0644","filter.best_seller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b","filter.new":"\u062c\u062f\u064a\u062f","filter.offers":"\u0639\u0631\u0648\u0636","filter.popular":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0637\u0644\u0628\u0627\u064b","sort.label":"\u062a\u0631\u062a\u064a\u0628","sort.recommended":"\u0645\u0648\u0635\u0649 \u0628\u0647","sort.popular":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0634\u0639\u0628\u064a\u0629","sort.price_low":"\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0642\u0644","sort.price_high":"\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649","sort.newest":"\u0627\u0644\u0623\u062d\u062f\u062b","product.from":"\u0645\u0646","product.add":"\u0623\u0636\u0641","product.unavailable":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631","product.quick_add":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629!","product.cal":"\u0633\u0639\u0631\u0629","product.best_seller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b","product.new_badge":"\u062c\u062f\u064a\u062f","product.offer_badge":"\u0639\u0631\u0636","product.customize":"\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062e\u0635\u064a\u0635","pd.required":"\u0645\u0637\u0644\u0648\u0628","pd.optional":"\u0627\u062e\u062a\u064a\u0627\u0631\u064a","pd.max":"\u0627\u062e\u062a\u0631 \u062d\u062a\u0649 {n}","pd.add_to_cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629","pd.update_cart":"\u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0633\u0644\u0629","pd.notes":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629","pd.notes_placeholder":"\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629 \u0623\u0648 \u062a\u0641\u0636\u064a\u0644\u0627\u062a...","pd.select_required":"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u062c\u0645\u064a\u0639 \u0627\u0644\u062e\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629","pd.allergen":"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u062d\u0633\u0627\u0633\u064a\u0629","pd.allergen_note":"\u064a\u0631\u062c\u0649 \u0625\u0628\u0644\u0627\u063a \u0627\u0644\u0637\u0627\u0642\u0645 \u0628\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629.","pd.related":"\u0642\u062f \u064a\u0639\u062c\u0628\u0643 \u0623\u064a\u0636\u0627\u064b","cart.title":"\u0633\u0644\u062a\u0643","cart.empty_title":"\u0633\u0644\u062a\u0643 \u0641\u0627\u0631\u063a\u0629","cart.empty_text":"\u062a\u0635\u0641\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0648\u0627\u0643\u062a\u0634\u0641 \u0634\u064a\u0626\u0627\u064b \u0644\u0630\u064a\u0630\u0627\u064b.","cart.browse":"\u062a\u0635\u0641\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629","cart.subtotal":"\u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064a","cart.total":"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a","cart.checkout":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","cart.view":"\u0639\u0631\u0636 \u0627\u0644\u0633\u0644\u0629","checkout.title":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","checkout.contact":"\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0627\u062a\u0635\u0627\u0644","checkout.name":"\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644","checkout.phone":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641","checkout.delivery_info":"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.address":"\u0627\u0644\u0639\u0646\u0648\u0627\u0646","checkout.building":"\u0627\u0644\u0645\u0628\u0646\u0649","checkout.floor":"\u0627\u0644\u0637\u0627\u0628\u0642","checkout.notes":"\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.pickup_info":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645","checkout.branch":"\u0641\u0631\u0639 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645","checkout.table_info":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0637\u0639\u0627\u0645 \u0628\u0627\u0644\u0645\u062d\u0644","checkout.table":"\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629","checkout.payment":"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639","checkout.pay_cash":"\u0646\u0642\u062f\u0627\u064b \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.pay_card":"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.place_order":"\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628","checkout.whatsapp":"\u0627\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628","checkout.success_title":"\u062a\u0645 \u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628!","checkout.success_text":"\u062a\u0645 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643.","checkout.back_to_menu":"\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629","more.info":"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u0645\u0637\u0639\u0645","more.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644","more.branches":"\u0627\u0644\u0641\u0631\u0648\u0639","more.contact":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627","more.share":"\u0645\u0634\u0627\u0631\u0643\u0629","more.about":"\u0645\u0646 \u0646\u062d\u0646","more.feedback":"\u062a\u0642\u064a\u064a\u0645","info.title":"\u0639\u0646 \u0627\u0644\u0645\u0637\u0639\u0645","info.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644","info.contact":"\u0627\u0644\u0627\u062a\u0635\u0627\u0644","info.branches":"\u0641\u0631\u0648\u0639\u0646\u0627","info.allergy_title":"\u062a\u0646\u0628\u064a\u0647 \u0627\u0644\u062d\u0633\u0627\u0633\u064a\u0629","info.allergy_text":"\u0645\u0637\u0628\u062e\u0646\u0627 \u064a\u062a\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0645\u0648\u0627\u062f \u0627\u0644\u0645\u0633\u0628\u0628\u0629 \u0644\u0644\u062d\u0633\u0627\u0633\u064a\u0629 \u0628\u0645\u0627 \u0641\u064a\u0647\u0627 \u0627\u0644\u0645\u0643\u0633\u0631\u0627\u062a \u0648\u0627\u0644\u0623\u0644\u0628\u0627\u0646 \u0648\u0627\u0644\u063a\u0644\u0648\u062a\u064a\u0646 \u0648\u0627\u0644\u0633\u0645\u0633\u0645 \u0648\u0627\u0644\u0628\u064a\u0636. \u064a\u0631\u062c\u0649 \u0625\u0628\u0644\u0627\u063a \u0627\u0644\u0637\u0627\u0642\u0645 \u0628\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.","branch.title":"\u0627\u062e\u062a\u0631 \u0627\u0644\u0641\u0631\u0639","recently.title":"\u0634\u0648\u0647\u062f \u0645\u0624\u062e\u0631\u0627\u064b","footer.contact":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627","footer.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644",items:"\u0639\u0646\u0627\u0635\u0631",item:"\u0639\u0646\u0635\u0631"}},J=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=Q[t]&&Q[t][e]||e;return o&&Object.entries(o).forEach((e=>{let[t,o]=e;i=i.replace(`{${t}}`,o)})),i},Z=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin-bottom: var(--sp-4);
  overflow: hidden;
`,G=c.Ay.div`
  display: flex;
  gap: var(--sp-2);
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
  &::-webkit-scrollbar { display: none; }
`,ee=c.Ay.button`
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  padding: var(--sp-1) var(--sp-3);
  border: 1px solid ${e=>e.$active?"var(--c-accent)":"var(--c-border)"};
  border-radius: var(--r-full);
  font-size: var(--text-xs);
  font-weight: 500;
  color: ${e=>e.$active?"var(--c-accent-hover)":"var(--c-text-2)"};
  background: ${e=>e.$active?"var(--c-accent-light)":"none"};
  white-space: nowrap;
  cursor: pointer;
  transition: all var(--dur-fast);
  font-family: inherit;
  &:hover { border-color: var(--c-text-3); color: var(--c-text); }
`,te=c.Ay.button`
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  padding: var(--sp-1) var(--sp-3);
  border: 1px solid var(--c-border);
  border-radius: var(--r-full);
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--c-text-2);
  white-space: nowrap;
  flex-shrink: 0;
  transition: all var(--dur-fast);
  background: none;
  cursor: pointer;
  font-family: inherit;
  &:hover { border-color: var(--c-text-3); color: var(--c-text); }
`,oe=c.Ay.div`
  position: absolute;
  z-index: 100;
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-md);
  min-width: 180px;
  padding: var(--sp-1);
  right: var(--sp-4);
  margin-top: var(--sp-1);
`,ie=c.Ay.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--r-sm);
  font-size: var(--text-sm);
  color: ${e=>e.$active?"var(--c-accent)":"var(--c-text-2)"};
  font-weight: ${e=>e.$active?600:400};
  cursor: pointer;
  transition: background var(--dur-fast);
  border: none;
  background: none;
  text-align: start;
  font-family: inherit;
  &:hover { background: var(--c-surface-alt); }
`,re=c.Ay.div`
  position: relative;
`,ne=[{key:"all",i18nKey:"filter.all"},{key:"best_seller",i18nKey:"filter.best_seller"},{key:"new",i18nKey:"filter.new"},{key:"offers",i18nKey:"filter.offers"},{key:"popular",i18nKey:"filter.popular"}],ae=[{key:"recommended",i18nKey:"sort.recommended"},{key:"popular",i18nKey:"sort.popular"},{key:"price_low",i18nKey:"sort.price_low"},{key:"price_high",i18nKey:"sort.price_high"},{key:"newest",i18nKey:"sort.newest"}];function le(e){let{activeFilter:t,onFilterChange:o,sortBy:r,onSortChange:n,activeLanguage:a}=e;const[l,s]=(0,i.useState)(!1),c=(0,i.useRef)(null);return(0,i.useEffect)((()=>{const e=e=>{c.current&&!c.current.contains(e.target)&&s(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)}),[]),(0,P.jsxs)(Z,{children:[(0,P.jsx)(G,{children:ne.map((e=>(0,P.jsx)(ee,{$active:t===e.key,onClick:()=>o(e.key),children:J(e.i18nKey,a)},e.key)))}),(0,P.jsxs)(re,{ref:c,children:[(0,P.jsxs)(te,{onClick:()=>s(!l),children:[(0,P.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,P.jsx)("path",{d:"M3 6h18M6 12h12M9 18h6"})}),(0,P.jsx)("span",{children:J("sort.label",a)})]}),l&&(0,P.jsx)(oe,{children:ae.map((e=>(0,P.jsxs)(ie,{$active:r===e.key,onClick:()=>{n(e.key),s(!1)},children:[(0,P.jsx)("span",{children:J(e.i18nKey,a)}),r===e.key&&(0,P.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,P.jsx)("polyline",{points:"20 6 9 17 4 12"})})]},e.key)))})]})]})}var se=o(76913),ce=o(29212);const de=c.Ay.div`
  display: flex;
  flex-direction: ${e=>e.$vertical?"column":"row"};
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--r-md);
  overflow: hidden;
  cursor: pointer;
  transition: border-color var(--dur-normal);
  position: relative;
  opacity: ${e=>e.$unavailable?.5:1};
  pointer-events: ${e=>e.$unavailable?"none":"auto"};
  &:hover { border-color: var(--c-border); }
  &:hover .accent-line { opacity: 1; }
`,pe=c.Ay.div`
  background: var(--c-surface-alt);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  ${e=>e.$vertical?"\n    width: 100%;\n    height: 0;\n    padding-bottom: 75%;\n  ":"\n    width: 110px;\n    min-height: 110px;\n  "}
`,he=c.Ay.div`
  ${e=>e.$vertical?"position: absolute; top: 0; right: 0; bottom: 0; left: 0;":"width: 100%; height: 100%;"}
  display: flex;
  align-items: center;
  justify-content: center;
  img { width: 100%; height: 100%; object-fit: cover; }
`,ue=c.Ay.div`
  position: absolute;
  top: var(--sp-2);
  inset-inline-start: var(--sp-2);
  display: flex;
  flex-direction: column;
  gap: 3px;
  z-index: 1;
`,xe=c.Ay.span`
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 6px;
  border-radius: 3px;
  line-height: 1.3;
  color: #fff;
  background: ${e=>"best_seller"===e.$type?"var(--c-accent)":"new"===e.$type?"var(--c-primary)":"offer"===e.$type?"var(--c-sale)":"var(--c-text-3)"};
`,ge=c.Ay.div`
  flex: 1;
  min-width: 0;
  padding: var(--sp-3);
  display: flex;
  flex-direction: column;
`,ve=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  line-height: 1.3;
  margin-bottom: var(--sp-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,me=c.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
  line-height: 1.4;
  margin-bottom: var(--sp-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`,fe=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  margin-top: auto;
`,ye=c.Ay.div`
  display: flex;
  align-items: baseline;
  gap: var(--sp-1);
  flex-wrap: wrap;
`,be=c.Ay.span`
  font-weight: 700;
  font-size: var(--text-sm);
  ${e=>e.$sale&&"color: var(--c-sale);"}
`,we=c.Ay.span`
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--c-text-3);
  text-decoration: line-through;
`,je=c.Ay.span`
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,ke=c.Ay.button`
  width: 30px;
  height: 30px;
  border-radius: var(--r-full);
  background: var(--c-primary);
  color: var(--c-text-inv);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background var(--dur-fast), transform var(--dur-fast);
  border: none;
  cursor: pointer;
  &:hover { background: var(--c-primary-hover); }
  &:active { transform: scale(0.9); }
`,Ae=c.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-error);
  font-weight: 500;
`,Ce=c.Ay.span`
  font-size: 9px;
  color: var(--c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,$e=c.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,_e=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
`,ze=c.Ay.div`
  position: absolute;
  bottom: 0;
  inset-inline: 0;
  height: 2px;
  background: var(--c-accent);
  opacity: 0;
  transition: opacity var(--dur-normal);
`;function Le(e){let{product:t,activeLanguage:o,currency:r,onProductClick:n,onQuickAdd:a,layout:l="horizontal"}=e;const s=o||"en",c="ar"===s&&t.ar_name||t.en_name,d="ar"===s&&t.ar_description||t.en_description,p=(0,se.Q)(r),h="vertical"===l,u=(0,i.useMemo)((()=>{if(!t.form_json)return!1;try{const e="string"===typeof t.form_json?JSON.parse(t.form_json):t.form_json;return e&&(Array.isArray(e)&&e.length>0||e.groups&&e.groups.length>0)}catch{return!1}}),[t.form_json]),x=(0,N.xp)(t),g=!x&&(t.out_of_stock||t.hide),v=t.discount&&t.discount>0,m=parseFloat(t.en_price)||0,f=v?m*(1-t.discount/100):m,b=(0,i.useMemo)((()=>{var e;return(null===(e=t.images)||void 0===e?void 0:e.length)>0?(0,y.V)(t.images[0].url):t.new_cover_id_url?(0,y.V)(t.new_cover_id_url):null}),[t]),w=(0,i.useMemo)((()=>{if(!t.macros)return null;try{const e="string"===typeof t.macros?JSON.parse(t.macros):t.macros;return(null===e||void 0===e?void 0:e.calories)||(null===e||void 0===e?void 0:e.cal)||null}catch{return null}}),[t.macros]),j=[];x&&j.push({type:"coming_soon",label:(0,N.YO)(s)}),t.is_best_seller&&j.push({type:"best_seller",label:J("product.best_seller",s)}),t.new&&j.push({type:"new",label:J("product.new_badge",s)}),v&&j.push({type:"offer",label:J("product.offer_badge",s)});return(0,P.jsxs)(de,{$vertical:h,$unavailable:g,onClick:()=>{g||null===n||void 0===n||n(t)},children:[(0,P.jsxs)(pe,{$vertical:h,children:[(0,P.jsx)(he,{$vertical:h,children:b?(0,P.jsx)("img",{src:b,alt:c,loading:"lazy"}):(0,P.jsx)("span",{children:"\ud83c\udf7d\ufe0f"})}),j.length>0&&(0,P.jsx)(ue,{children:j.map((e=>(0,P.jsx)(xe,{$type:e.type,children:e.label},e.type)))})]}),(0,P.jsxs)(ge,{children:[(0,P.jsx)(ve,{children:c}),(0,P.jsx)(me,{children:d}),(0,P.jsxs)(fe,{children:[(0,P.jsxs)("div",{children:[(0,P.jsxs)(ye,{children:[u&&(0,P.jsx)(je,{children:J("product.from",s)}),v&&(0,P.jsx)(we,{children:(0,ce.T)(m,p)}),(0,P.jsx)(be,{$sale:v,children:(0,ce.T)(v?f:m,p)})]}),(0,P.jsxs)(_e,{children:[u&&(0,P.jsx)(Ce,{children:J("product.customize",s)}),w&&(0,P.jsxs)($e,{children:[w," ",J("product.cal",s)]})]})]}),x?(0,P.jsx)(Ae,{children:(0,N.YO)(s)}):g?(0,P.jsx)(Ae,{children:J("product.unavailable",s)}):(0,P.jsx)(ke,{onClick:e=>{e.stopPropagation(),u?null===n||void 0===n||n(t):null===a||void 0===a||a(t,e)},"aria-label":J("product.add",s),children:(0,P.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,P.jsx)("path",{d:"M12 5v14M5 12h14"})})})]})]}),(0,P.jsx)(ze,{className:"accent-line"})]})}const Se=c.Ay.nav`
  position: fixed;
  bottom: var(--browser-bottom, 0px);
  left: 0;
  right: 0;
  z-index: 90;
  background: var(--c-surface);
  border-top: 1px solid var(--c-border);
  height: var(--bnav-h);
  padding-bottom: var(--safe-bottom);
  display: flex;
  @media (min-width: 768px) { display: none; }
`,Fe=c.Ay.button`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${e=>e.$active?"var(--c-accent)":"var(--c-text-3)"};
  position: relative;
  -webkit-tap-highlight-color: transparent;
  svg { stroke: currentColor; }
`,Te=c.Ay.span`
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
`,Ee=c.Ay.span`
  position: absolute;
  top: 4px;
  inset-inline-end: calc(50% - 18px);
  min-width: 14px;
  height: 14px;
  border-radius: var(--r-full);
  background: var(--c-accent);
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
`,Me={home:(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,P.jsx)("path",{d:"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),(0,P.jsx)("polyline",{points:"9 22 9 12 15 12 15 22"})]}),menu:(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,P.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),(0,P.jsx)("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),(0,P.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),(0,P.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"})]}),search:(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,P.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,P.jsx)("path",{d:"m21 21-4.3-4.3"})]}),cart:(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,P.jsx)("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"}),(0,P.jsx)("path",{d:"M16 10a4 4 0 01-8 0"})]}),more:(0,P.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,P.jsx)("circle",{cx:"12",cy:"12",r:"1"}),(0,P.jsx)("circle",{cx:"19",cy:"12",r:"1"}),(0,P.jsx)("circle",{cx:"5",cy:"12",r:"1"})]})},Ie=["home","menu","search","cart","more"];function Pe(e){let{activeTab:t,onTabChange:o,cartCount:i=0,activeLanguage:r="en"}=e;return(0,P.jsx)(Se,{"aria-label":"Navigation",children:Ie.map((e=>(0,P.jsxs)(Fe,{$active:t===e,onClick:()=>o(e),"aria-label":J(`nav.${e}`,r),children:[Me[e],(0,P.jsx)(Te,{children:J(`nav.${e}`,r)}),"cart"===e&&i>0&&(0,P.jsx)(Ee,{children:i})]},e)))})}const Be=c.Ay.div`
  position: fixed;
  bottom: var(--bnav-h);
  left: 0;
  right: 0;
  z-index: 85;
  height: var(--cart-bar-h);
  padding: 0 var(--sp-4);
  background: var(--c-primary);
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  display: ${e=>e.$show?"flex":"none"};
  align-items: center;
  @media (min-width: 768px) { display: none; }
`,Ne=c.Ay.button`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: none;
  border: none;
  color: var(--c-text-inv);
  cursor: pointer;
  font-family: inherit;
`,We=c.Ay.span`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
`,De=c.Ay.span`
  width: 24px;
  height: 24px;
  border-radius: var(--r-full);
  background: rgba(255,255,255,0.2);
  font-size: var(--text-xs);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`,Re=c.Ay.span`
  font-size: var(--text-base);
  font-weight: 700;
`,Oe=c.Ay.span`
  font-size: var(--text-base);
  font-weight: 700;
`;function Ye(e){let{cartCount:t,cartTotal:o,currency:i,onViewCart:r,activeLanguage:n}=e;const a=(0,se.Q)(i);return(0,P.jsx)(Be,{$show:t>0,children:(0,P.jsxs)(Ne,{onClick:r,children:[(0,P.jsxs)(We,{children:[(0,P.jsx)(De,{children:t}),(0,P.jsx)(Re,{children:J("cart.view",n)})]}),(0,P.jsxs)(Oe,{children:[a,null===o||void 0===o?void 0:o.toFixed(2)]})]})})}const Ue=c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 200;
  background: var(--c-surface);
  display: ${e=>e.$show?"flex":"none"};
  flex-direction: column;
`,qe=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--c-border);
`,He=c.Ay.div`
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  svg { position: absolute; inset-inline-start: var(--sp-3); color: var(--c-text-3); pointer-events: none; }
`,Ve=c.Ay.input`
  width: 100%;
  height: 40px;
  padding: 0 var(--sp-8) 0 var(--sp-10);
  border: 1px solid var(--c-border);
  border-radius: var(--r-full);
  background: var(--c-bg);
  font-size: var(--text-base);
  font-family: inherit;
  &:focus { outline: none; border-color: var(--c-accent); background: var(--c-surface); }
`,Ke=c.Ay.button`
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--c-accent);
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
`,Xe=c.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--sp-4);
`,Qe=c.Ay.div`
  display: flex;
  gap: var(--sp-3);
  align-items: center;
  padding: var(--sp-3) 0;
  border-bottom: 1px solid var(--c-border-light);
  cursor: pointer;
  &:last-child { border: none; }
`,Je=c.Ay.div`
  width: 48px;
  height: 48px;
  border-radius: var(--r-sm);
  background: var(--c-surface-alt);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`,Ze=c.Ay.div`
  flex: 1;
  min-width: 0;
`,Ge=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
`,et=c.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,tt=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  white-space: nowrap;
`,ot=c.Ay.div`
  text-align: center;
  padding: var(--sp-12) 0;
  color: var(--c-text-3);
`,it=c.Ay.div`
  font-size: 2rem;
  margin-bottom: var(--sp-3);
`;function rt(e){let{show:t,onClose:o,categories:r,activeLanguage:n,currency:a,onProductClick:l}=e;const[s,c]=(0,i.useState)(""),d=(0,i.useRef)(null),p=n||"en",h=(0,se.Q)(a);(0,i.useEffect)((()=>{t&&d.current&&setTimeout((()=>{var e;return null===(e=d.current)||void 0===e?void 0:e.focus()}),100),t||c("")}),[t]);const u=(r||[]).flatMap((e=>(e.products||[]).filter((e=>!e.hide)).map((t=>({...t,categoryName:"ar"===p?e.ar_category:e.en_category}))))),x=s.trim().length>0?u.filter((e=>{const t="ar"===p&&e.ar_name||e.en_name,o="ar"===p&&e.ar_description||e.en_description,i=s.toLowerCase();return(null===t||void 0===t?void 0:t.toLowerCase().includes(i))||(null===o||void 0===o?void 0:o.toLowerCase().includes(i))})):[];return(0,P.jsxs)(Ue,{$show:t,children:[(0,P.jsxs)(qe,{children:[(0,P.jsxs)(He,{children:[(0,P.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,P.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,P.jsx)("path",{d:"m21 21-4.3-4.3"})]}),(0,P.jsx)(Ve,{ref:d,type:"search",placeholder:J("search.placeholder",p),value:s,onChange:e=>c(e.target.value)})]}),(0,P.jsx)(Ke,{onClick:o,children:J("search.cancel",p)})]}),(0,P.jsx)(Xe,{children:0===s.trim().length?null:0===x.length?(0,P.jsxs)(ot,{children:[(0,P.jsx)(it,{children:"\ud83d\udd0d"}),(0,P.jsx)("div",{style:{fontWeight:600,marginBottom:4},children:J("search.no_results",p)}),(0,P.jsx)("div",{style:{fontSize:"var(--text-sm)"},children:J("search.no_results_sub",p)})]}):x.map((e=>{var t,i;const r="ar"===p&&e.ar_name||e.en_name,n=null!==(t=e.images)&&void 0!==t&&null!==(i=t[0])&&void 0!==i&&i.url?(0,y.V)(e.images[0].url):null,a=parseFloat(e.en_price)||0;return(0,P.jsxs)(Qe,{onClick:()=>{l(e),o()},children:[(0,P.jsx)(Je,{children:n?(0,P.jsx)("img",{src:n,alt:""}):(0,P.jsx)("span",{children:"\ud83c\udf7d\ufe0f"})}),(0,P.jsxs)(Ze,{children:[(0,P.jsx)(Ge,{children:r}),(0,P.jsx)(et,{children:e.categoryName})]}),(0,P.jsx)(tt,{children:(0,ce.T)(a,h)})]},e.id)}))})]})}const nt=c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,at=c.Ay.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 480px;
  background: var(--c-surface);
  border-radius: var(--r-xl) var(--r-xl) 0 0;
  padding-bottom: var(--safe-bottom);
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`,lt=c.Ay.div`
  display: flex;
  justify-content: center;
  padding: var(--sp-3) 0 var(--sp-1);
  span {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: var(--c-border);
  }
`,st=c.Ay.div`
  padding: var(--sp-2) var(--sp-4) var(--sp-6);
`,ct=c.Ay.button`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  padding: var(--sp-3) var(--sp-3);
  border-radius: var(--r-md);
  font-size: var(--text-base);
  font-weight: 500;
  color: var(--c-text);
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: background var(--dur-fast);
  text-align: start;
  &:hover { background: var(--c-surface-alt); }
  svg { width: 20px; height: 20px; color: var(--c-text-2); flex-shrink: 0; }
`,dt=[{key:"info",icon:(0,P.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,P.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,P.jsx)("path",{d:"M12 16v-4M12 8h.01"})]})},{key:"hours",icon:(0,P.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,P.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,P.jsx)("polyline",{points:"12 6 12 12 16 14"})]})},{key:"branches",icon:(0,P.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,P.jsx)("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"}),(0,P.jsx)("circle",{cx:"12",cy:"10",r:"3"})]})},{key:"contact",icon:(0,P.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,P.jsx)("path",{d:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"})})},{key:"about",icon:(0,P.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,P.jsx)("path",{d:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"}),(0,P.jsx)("circle",{cx:"9",cy:"7",r:"4"}),(0,P.jsx)("path",{d:"M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"})]})},{key:"share",icon:(0,P.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,P.jsx)("circle",{cx:"18",cy:"5",r:"3"}),(0,P.jsx)("circle",{cx:"6",cy:"12",r:"3"}),(0,P.jsx)("circle",{cx:"18",cy:"19",r:"3"}),(0,P.jsx)("line",{x1:"8.59",y1:"13.51",x2:"15.42",y2:"17.49"}),(0,P.jsx)("line",{x1:"15.41",y1:"6.51",x2:"8.59",y2:"10.49"})]})},{key:"feedback",icon:(0,P.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,P.jsx)("path",{d:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"})})}];function pt(e){let{show:t,onClose:o,onAction:i,activeLanguage:r}=e;const n=r||"en";return(0,P.jsxs)(nt,{$show:t,children:[(0,P.jsx)(m,{onClick:o}),(0,P.jsxs)(at,{children:[(0,P.jsx)(lt,{children:(0,P.jsx)("span",{})}),(0,P.jsx)(st,{children:dt.map((e=>(0,P.jsxs)(ct,{onClick:()=>{i(e.key),o()},children:[e.icon,(0,P.jsx)("span",{children:J(`more.${e.key}`,n)})]},e.key)))})]})]})}const ht=c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,ut=c.Ay.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 520px;
  max-height: 85vh;
  background: var(--c-surface);
  border-radius: var(--r-xl) var(--r-xl) 0 0;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`,xt=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--sp-4);
  border-bottom: 1px solid var(--c-border-light);
`,gt=c.Ay.h3`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 700;
  [dir="rtl"] & { font-family: var(--font-ar); }
`,vt=c.Ay.button`
  width: 32px;
  height: 32px;
  border-radius: var(--r-full);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--c-border);
  background: none;
  cursor: pointer;
  color: var(--c-text);
  &:hover { background: var(--c-surface-alt); }
`,mt=c.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--sp-4);
`,ft=c.Ay.div`
  margin-bottom: var(--sp-5);
  &:last-child { margin-bottom: 0; }
`,yt=c.Ay.h4`
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--c-text-3);
  margin-bottom: var(--sp-3);
`,bt=c.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: var(--sp-2);
  padding: var(--sp-2) 0;
  font-size: var(--text-sm);
  color: var(--c-text-2);
  svg { width: 16px; height: 16px; color: var(--c-text-3); flex-shrink: 0; margin-top: 2px; }
`,wt=c.Ay.div`
  padding: var(--sp-3);
  border: 1px solid var(--c-border-light);
  border-radius: var(--r-md);
  margin-bottom: var(--sp-2);
`,jt=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  margin-bottom: var(--sp-1);
`,kt=c.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,At=c.Ay.div`
  padding: var(--sp-3);
  background: var(--c-warning-light);
  border-radius: var(--r-md);
  font-size: var(--text-sm);
  color: var(--c-warning);
  line-height: 1.5;
`;function Ct(e){var t;let{show:o,onClose:i,restaurant:r,activeLanguage:n}=e;const a=n||"en";if(!r)return null;const l=r.branches||[],s=r.workingHours||[],c=(null===(t=l[0])||void 0===t?void 0:t.phone_number)||"";return(0,P.jsxs)(ht,{$show:o,children:[(0,P.jsx)(m,{onClick:i}),(0,P.jsxs)(ut,{children:[(0,P.jsxs)(xt,{children:[(0,P.jsx)(gt,{children:J("info.title",a)}),(0,P.jsx)(vt,{onClick:i,"aria-label":"Close",children:(0,P.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,P.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),(0,P.jsxs)(mt,{children:[s.length>0&&(0,P.jsxs)(ft,{children:[(0,P.jsx)(yt,{children:J("info.hours",a)}),s.map(((e,t)=>{return(0,P.jsxs)(bt,{children:[(0,P.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,P.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,P.jsx)("polyline",{points:"12 6 12 12 16 14"})]}),(0,P.jsxs)("div",{children:[(0,P.jsx)("div",{style:{fontWeight:500},children:(o=e.days,o?o.split(",").map((e=>e.trim().charAt(0).toUpperCase()+e.trim().slice(1))).join(", "):"")}),(0,P.jsxs)("div",{style:{color:"var(--c-text-3)"},children:[e.start_time," - ",e.end_time]})]})]},t);var o}))]}),c&&(0,P.jsxs)(ft,{children:[(0,P.jsx)(yt,{children:J("info.contact",a)}),(0,P.jsxs)(bt,{children:[(0,P.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,P.jsx)("path",{d:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"})}),(0,P.jsx)("a",{href:`tel:${c}`,style:{color:"var(--c-accent)"},children:c})]})]}),l.length>0&&(0,P.jsxs)(ft,{children:[(0,P.jsx)(yt,{children:J("info.branches",a)}),l.map((e=>(0,P.jsxs)(wt,{children:[(0,P.jsx)(jt,{children:"ar"===a?e.ar_name||e.en_name||e.name:e.en_name||e.name}),e.address&&(0,P.jsx)(kt,{children:e.address})]},e.id)))]}),(0,P.jsxs)(ft,{children:[(0,P.jsx)(yt,{children:J("info.allergy_title",a)}),(0,P.jsx)(At,{children:J("info.allergy_text",a)})]})]})]})]})}const $t=c.Ay.section`
  padding: var(--sp-5) 0;
`,_t=c.Ay.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,zt=c.Ay.h2`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--c-text);
  margin-bottom: var(--sp-3);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,Lt=c.Ay.div`
  display: flex;
  gap: var(--sp-3);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding-bottom: var(--sp-2);
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`,St=c.Ay.div`
  flex: 0 0 280px;
  scroll-snap-align: start;
  border-radius: var(--r-lg);
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform var(--dur-normal) var(--ease-out);
  &:hover { transform: translateY(-2px); }
`,Ft=c.Ay.div`
  height: 140px;
  position: relative;
  overflow: hidden;
  background: var(--c-surface-alt);
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  &::after {
    content: '';
    position: absolute;
    top: 0; right: 0; bottom: 0; left: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%);
  }
`,Tt=c.Ay.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--sp-4);
  color: #fff;
  z-index: 1;
`,Et=c.Ay.div`
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: 700;
  line-height: 1.2;
  text-shadow: 0 1px 3px rgba(0,0,0,0.3);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,Mt=c.Ay.div`
  font-size: var(--text-xs);
  opacity: 0.9;
  margin-top: 2px;
`;function It(e){let{sliderImages:t,activeLanguage:o}=e;const i=o||"en";return t&&0!==t.length?(0,P.jsx)($t,{"aria-label":"Promotions",children:(0,P.jsxs)(_t,{children:[(0,P.jsx)(zt,{children:J("promos.title",i)}),(0,P.jsx)(Lt,{children:t.map(((e,t)=>{const o=e.url||e.image_url,r="ar"===i?e.ar_title||e.en_title:e.en_title||"",n="ar"===i?e.ar_subtitle||e.en_subtitle:e.en_subtitle||"";return(0,P.jsxs)(St,{children:[(0,P.jsx)(Ft,{children:o&&(0,P.jsx)("img",{src:(0,y.V)(o),alt:r||"",loading:"lazy"})}),(r||n)&&(0,P.jsxs)(Tt,{children:[r&&(0,P.jsx)(Et,{children:r}),n&&(0,P.jsx)(Mt,{children:n})]})]},e.id||t)}))})]})}):null}var Pt=o(6602);const Bt=c.Ay.footer`
  width: 100%;
  padding: 40px 16px 20px;
  margin-top: auto;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.footerSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#1a1a1a"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.footerTextColor)||"#fff"}};
  direction: ${e=>e.$rtl?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 48px 24px 24px;
  }
`,Nt=c.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,Wt=c.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 40px;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
    gap: 40px;
  }
`,Dt=c.Ay.div`
  text-align: start;
`,Rt=c.Ay.span`
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: inherit;
  display: inline-block;
`,Ot=c.Ay.img`
  max-width: 140px;
  max-height: 56px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
`,Yt=c.Ay.span`
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,Ut=c.Ay.p`
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.7;
  margin: 12px 0 0 0;
  text-align: start;
`,qt=c.Ay.div`
  text-align: start;
`,Ht=c.Ay.h4`
  font-size: 18px;
  font-weight: 600;
  color: inherit;
  margin: 0 0 16px 0;
  text-align: start;
`,Vt=c.Ay.a`
  display: block;
  font-size: 14px;
  opacity: 0.7;
  text-decoration: none;
  margin-bottom: 10px;
  transition: opacity 0.2s ease;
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
`,Kt=c.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 24px;
`,Xt=c.Ay.div`
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  &:last-child {
    border-bottom: none;
  }
`,Qt=c.Ay.div`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: inherit;
`,Jt=c.Ay.div`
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
`,Zt=c.Ay.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
`,Gt=c.Ay.p`
  font-size: 14px;
  opacity: 0.7;
  margin: 0 0 8px 0;
  line-height: 1.5;
  text-align: start;
  &:last-child {
    margin-bottom: 0;
  }
`,eo=c.Ay.div`
  display: flex;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
`,to=c.Ay.a`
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
`,oo=c.Ay.div`
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
`,io=c.Ay.p`
  font-size: 12px;
  opacity: 0.5;
  margin: 0;
`,ro="https://storage.googleapis.com/menugic-images/",no=e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,P.jsx)(Pt.iYk,{}):t.includes("instagram")?(0,P.jsx)(Pt.ao$,{}):t.includes("tiktok")?(0,P.jsx)(Pt.kkU,{}):t.includes("whatsapp")?(0,P.jsx)(Pt.EcP,{}):(0,P.jsx)(Pt.f35,{})},ao=e=>e?e.replace(/\s/g,""):"";function lo(e){var t;let{restaurant:o,restaurantName:i,activeLanguage:r,onExploreClick:n}=e;const a=(null===o||void 0===o?void 0:o.branches)||[],l=(null===o||void 0===o?void 0:o.socialMedia)||[],s="ar"===r;return(0,P.jsx)(Bt,{$rtl:s,children:(0,P.jsxs)(Nt,{children:[(0,P.jsxs)(Wt,{children:[(0,P.jsxs)(Dt,{children:[null!==o&&void 0!==o&&o.logoURL?(0,P.jsx)(Ot,{src:`${ro}${o.logoURL}`,alt:(null===o||void 0===o?void 0:o.name)||i}):(0,P.jsx)(Rt,{children:((null===o||void 0===o?void 0:o.name)||i||"").length>0?(0,P.jsxs)(P.Fragment,{children:[((null===o||void 0===o?void 0:o.name)||i).slice(0,1),(0,P.jsx)(Yt,{children:((null===o||void 0===o?void 0:o.name)||i).slice(1)})]}):(0,P.jsx)(Yt,{children:i})}),(0,P.jsx)(Ut,{children:s?(null===o||void 0===o?void 0:o.ar_slogan)||(null===o||void 0===o?void 0:o.en_slogan)||"\u0637\u0639\u0627\u0645 \u0630\u0648 \u062c\u0648\u062f\u0629\u060c \u0646\u0648\u0635\u0644\u0647 \u0625\u0644\u064a\u0643.":(null===o||void 0===o?void 0:o.en_slogan)||(null===o||void 0===o?void 0:o.ar_slogan)||"Quality food, delivered."})]}),(0,P.jsxs)(qt,{children:[(0,P.jsx)(Ht,{children:s?"\u062a\u0633\u0648\u0642":"Shop"}),(0,P.jsx)(Vt,{as:"button",type:"button",onClick:()=>null===n||void 0===n?void 0:n(),children:s?"\u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a":"All Products"}),(0,P.jsx)(Vt,{as:"button",type:"button",onClick:()=>null===n||void 0===n?void 0:n(),children:s?"\u062a\u0635\u0641\u062d \u0627\u0644\u0641\u0626\u0627\u062a":"Browse Categories"})]}),(0,P.jsxs)(qt,{children:[(0,P.jsx)(Ht,{children:s?a.length>1?"\u0627\u0644\u0641\u0631\u0648\u0639":"\u062a\u0648\u0627\u0635\u0644":a.length>1?"Branches":"Contact"}),a.length>0?(0,P.jsx)(Kt,{children:a.map((e=>(0,P.jsxs)(Xt,{children:[a.length>1&&(0,P.jsx)(Qt,{children:e.name||(s?"\u0641\u0631\u0639":"Branch")}),e.phone_number&&(0,P.jsxs)(Jt,{children:[(0,P.jsx)(Zt,{children:(0,P.jsx)(Pt.Cab,{size:14})}),(0,P.jsx)("a",{href:`tel:${ao(e.phone_number)}`,children:e.phone_number})]}),e.whatsapp_number&&(0,P.jsxs)(Jt,{children:[(0,P.jsx)(Zt,{children:(0,P.jsx)(Pt.EcP,{size:14})}),(0,P.jsx)("a",{href:`https://wa.me/${ao(e.whatsapp_number)}`,target:"_blank",rel:"noopener noreferrer",children:e.whatsapp_number})]}),(e.location||e.address)&&(0,P.jsxs)(Jt,{children:[(0,P.jsx)(Zt,{children:(0,P.jsx)(Pt.vq8,{size:14})}),(0,P.jsx)("span",{children:e.location||e.address})]}),(e.mapLink||e.map_link)&&(0,P.jsxs)(Jt,{children:[(0,P.jsx)(Zt,{children:(0,P.jsx)(Pt.vq8,{size:14})}),(0,P.jsx)("a",{href:(e.mapLink||e.map_link||"").startsWith("http")?e.mapLink||e.map_link:`https://${e.mapLink||e.map_link}`,target:"_blank",rel:"noopener noreferrer",children:s?"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629":"View on map"})]})]},e.id||e.name)))}):(0,P.jsxs)(Jt,{children:[(0,P.jsx)(Zt,{children:(0,P.jsx)(Pt.Cab,{size:14})}),(0,P.jsx)("span",{children:s?"\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627":"Contact us"})]})]}),(0,P.jsxs)(qt,{children:[(0,P.jsx)(Ht,{children:s?"\u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0639\u0645\u0644":"Working Hours"}),(null===o||void 0===o||null===(t=o.workingHours)||void 0===t?void 0:t.length)>0?o.workingHours.map(((e,t)=>{const o={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},i=e.days?e.days.split(",").map((e=>o[e.trim().toLowerCase()]||e.trim())).join(", "):"",r=String(e.start_time||"").slice(0,5),n=String(e.end_time||"").slice(0,5);return(0,P.jsxs)(Gt,{children:[i,": ",r," \u2013 ",n]},t)})):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Gt,{children:s?"\u0627\u0644\u0625\u062b\u0646\u064a\u0646 \u2013 \u0627\u0644\u062c\u0645\u0639\u0629: 9 \u0635 \u2013 8 \u0645":"Mon \u2013 Fri: 9AM \u2013 8PM"}),(0,P.jsx)(Gt,{children:s?"\u0627\u0644\u0633\u0628\u062a: 9 \u0635 \u2013 6 \u0645":"Saturday: 9AM \u2013 6PM"}),(0,P.jsx)(Gt,{children:s?"\u0627\u0644\u0623\u062d\u062f: 10 \u0635 \u2013 4 \u0645":"Sunday: 10AM \u2013 4PM"})]})]}),(0,P.jsxs)(qt,{children:[(0,P.jsx)(Ht,{children:s?"\u062a\u0627\u0628\u0639\u0646\u0627":"Follow us"}),l.length>0?(0,P.jsx)(eo,{children:l.slice(0,6).map(((e,t)=>{const o=e.link||e.url||"",i=o.startsWith("http")?o:`https://${o}`;return(0,P.jsx)(to,{href:i,target:"_blank",rel:"noopener noreferrer",children:no(e.platform||e.name)},t)}))}):(0,P.jsx)(Gt,{style:{opacity:.7},children:s?"\u0644\u0627 \u062a\u0648\u062c\u062f \u0631\u0648\u0627\u0628\u0637":"No social links"})]})]}),(0,P.jsx)(oo,{children:(0,P.jsxs)(io,{children:["\xa9 ",(new Date).getFullYear()," Menugic. ",s?"\u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.":"All rights reserved."]})})]})})}var so=o(38352),co=o(31894),po=o(40271),ho=o(53552);const uo=c.Ay.div`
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
`,xo=(c.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,c.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),go=c.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: calc(var(--app-vh, 1vh) * 10);
`,vo=c.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,mo=(c.Ay.div`
display: flex;
  flex-direction: row;
  gap:10px;
  align-items: center;
  

`,c.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor}

`,c.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor};
 text-decoration: none;


`,(0,c.Ay)(d.meu)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,c.Ay)(po.IW4)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,c.Ay)(co.gwi)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,c.Ay)(po.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),fo=c.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,yo=c.Ay.div`
width: 90%;
margin-top: 10px;

`,bo=c.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,wo=c.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,jo=(c.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;

`,c.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`),ko=c.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,Ao=(0,c.Ay)(Pt.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,Co=((0,c.Ay)(po._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,c.Ay)(Pt.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),$o=(0,c.Ay)(ho.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,_o=c.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,zo=c.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,Lo=(0,c.Ay)(co.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`,So=c.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 50px;
gap:25px;
margin-top: 30px;
`,Fo=c.Ay.button`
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
`,To=c.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,Eo=c.Ay.div`
position: absolute;
width:10%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,Mo=c.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${To} 0.5s ease-in-out infinite; /* Infinite animation */

 `,Io=c.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,Po=c.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${Io} 0.5s ease-in-out;
 z-index: 4;

 `,Bo=c.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,No=(0,c.Ay)(po.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${Bo} 0.7s ease-in-out;

`,Wo=c.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Do=c.Ay.ul`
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
  animation: ${Wo} 1s ease-in-out;
  overflow: hidden;

`,Ro=c.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: 17px;

`,Oo=c.Ay.button`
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
`,Yo=c.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Uo=c.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,qo=c.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 50px;
`,Ho=c.Ay.div`
  display: flex;
  flex-direction: row;
  width: 15px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,Vo=(c.Ay.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${e=>e.theme.mainColor};
`,c.Ay.div`
  width: 5px;
  height: 5px;
  position: absolute;
  border-radius: 50%;
  background-color: ${e=>e.theme.popupbackgroundColor};
`,c.Ay.a`
 font-size:15px;
 font-weight: 300;
 flex: 1;
 color: ${e=>e.theme.popupTextColor};
 display: flex;
 align-items: center;
 margin-left: 20px;
 height: 100%;

 `),Ko=c.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Xo=c.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Qo=o(37444),Jo=o(37740);function Zo(e){var t,o,r,n;let{restaurant:s,showPopup:c,popupHandler:p}=e;const{restaurantName:h}=(0,a.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:h,g=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x].activeLanguage})),[v,m]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{p(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,P.jsxs)(uo,{showPopup:c,children:[(0,P.jsx)(mo,{onClick:()=>{p(null)}}),(0,P.jsx)(go,{children:(0,P.jsx)(xo,{children:(f=null===s||void 0===s?void 0:s.name,f.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,P.jsxs)(So,{children:[(0,P.jsx)(Fo,{activeButton:v,onClick:()=>{m("Call"==v?"":"Call")},children:"Call"!==v?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qo._Xz,{size:"25px"}),"en"==g?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Do,{activeButton:v,children:null===s||void 0===s||null===(t=s.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,P.jsx)(Ro,{children:(0,P.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,P.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,P.jsx)(Eo,{activeButton:v,children:(0,P.jsx)(Mo,{activeButton:v})}),(0,P.jsx)(Po,{activeButton:v,children:"en"==g?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,P.jsx)(No,{activeButton:v})]})}),(0,P.jsx)(Oo,{activeButton:v,onClick:()=>{m("Message"==v?"":"Message")},children:"Message"!==v?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Pt.EcP,{size:"25px"}),"en"==g?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Do,{activeButton:v,children:null===s||void 0===s||null===(o=s.branches)||void 0===o?void 0:o.map((e=>(0,P.jsx)(Ro,{children:(0,P.jsxs)("a",{href:`https://wa.me/${(0,Jo.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===s||void 0===s?void 0:s.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,P.jsx)(Eo,{activeButton:v,children:(0,P.jsx)(Mo,{activeButton:v})}),(0,P.jsx)(Po,{activeButton:v,children:"en"==g?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,P.jsx)(No,{activeButton:v})]})})]}),(0,P.jsxs)(vo,{children:[(null===s||void 0===s||null===(r=s.branches)||void 0===r?void 0:r.name)&&(0,P.jsx)(Yo,{children:"Branches"}),(0,P.jsx)(Uo,{children:null===s||void 0===s||null===(n=s.branches)||void 0===n?void 0:n.map(((e,t)=>{var o;return e.name&&(0,P.jsx)(P.Fragment,{children:(0,P.jsxs)(qo,{children:[t!==(null===s||void 0===s||null===(o=s.branches)||void 0===o?void 0:o.length)-1&&(0,P.jsx)(Ko,{index:t,children:(0,P.jsx)(Xo,{})}),(0,P.jsx)(Ho,{children:(0,P.jsx)(d.sIY,{})}),(0,P.jsx)(Vo,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,P.jsx)(yo,{children:(0,P.jsx)(fo,{children:"en"==g?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,P.jsxs)(bo,{children:[s.socialMedia.find((e=>"Instagram"==e.platform))&&(0,P.jsx)(wo,{href:`https://${s.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,P.jsx)(Co,{})}),s.socialMedia.find((e=>"Facebook"==e.platform))&&(0,P.jsx)(ko,{href:`https://${s.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,P.jsx)(Ao,{})}),s.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,P.jsx)(jo,{href:`https://${s.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,P.jsx)($o,{})})]}),(0,P.jsxs)(_o,{children:["Copyright",(0,P.jsx)(Lo,{})," ",(new Date).getFullYear()," "," ",(0,P.jsx)(zo,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var f}var Go=o(11616);const ei=c.Ay.div`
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
`,ti=c.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,oi=c.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,ii=(c.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,c.Ay)(co.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),ri=(0,c.Ay)(po.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,ni=c.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,ai=c.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,li=c.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,si=c.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,ci=c.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,di=(0,c.Ay)(d.EcP)`
font-size: 24px;
color:#51C288;
`,pi=c.Ay.div`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,hi=(0,c.Ay)(d.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,ui=c.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,xi=c.Ay.div`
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

`,gi=c.Ay.div`
width: 85%;
overflow: hidden;

`,vi=c.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,mi=(0,c.Ay)(d.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,fi=(0,c.Ay)(Go.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function yi(e){let{showPopup:t,popupHandler:o,activeCategory:r}=e;const{restaurantName:s}=(0,a.g)(),c=window.location.hostname.split(".")[0],d="menugic"!==c&&"localhost"!==c&&"www"!==c&&"api"!==c&&"staging-api"!==c?c:s;(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[p,h]=(0,i.useState)(!1);return(0,P.jsxs)(ei,{showPopup:t,children:[(0,P.jsx)(ri,{onClick:()=>{o(null)}}),(0,P.jsxs)(ti,{children:[(0,P.jsx)(ni,{children:"Share Category"}),(0,P.jsxs)(li,{children:[(0,P.jsxs)(si,{children:[(0,P.jsx)(ci,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(r),children:(0,P.jsx)(di,{})}),(0,P.jsx)(ui,{children:"Whatsapp"})]}),(0,P.jsxs)(si,{children:[(0,P.jsx)(pi,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,P.jsx)(hi,{})}),(0,P.jsx)(ui,{children:"Instagram"})]})]}),(0,P.jsx)(ai,{children:"Get Link"}),(0,P.jsxs)(xi,{children:[(0,P.jsx)(gi,{children:(0,P.jsx)(vi,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(r)})}),p?(0,P.jsx)(fi,{}):(0,P.jsx)(mi,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),h(!0),setTimeout((()=>{h(!1)}),4e3)})(r)})]})]}),(0,P.jsxs)(oi,{children:["Copyright",(0,P.jsx)(ii,{}),"2024 ",(0,P.jsx)(n.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var bi=o(36215),wi=o(59928),ji=o(76102),ki=o(46190),Ai=o(71450);c.Ay.div`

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
  transition: all 1s;
  animation: ${(e,t,o)=>c.i7`
 0% { 
    right: -100%;
    
}
 100% { 
    right: 0;

}
`} 1.1s;
  z-index: 6;
  ::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 1024px) {
    /* animation: ${e=>{let{x:t,y:o,width:i}=e;return((e,t,o)=>c.i7`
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

`;const Ci=c.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`,$i=(c.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 30);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 70);
    top:80px;

    }
`,c.Ay.div`
  width: 100%;
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"calc(var(--app-vh, 1vh) * 55)":"calc(var(--app-vh, 1vh) * 70)"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"calc(var(--app-vh, 1vh) * 45)":"calc(var(--app-vh, 1vh) * 60)":"unset"};
  margin-top: ${e=>e.isNormalCarousel?"80px":"65px"};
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
    margin-top: ${e=>e.isNormalCarousel?"90px":"65px"};
  }
`),_i=c.Ay.div`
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
`,zi=c.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,Li=c.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;

`,Si=c.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;

`,Fi=c.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,Ti=c.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Fi} 1s linear infinite; /* Apply animation */
`,Ei=c.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Mi=c.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,Ii=c.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,Pi=((0,c.Ay)(po.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
`,(0,c.Ay)(po.m6W)`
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
`),Bi=(0,c.Ay)(po.OQo)`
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
`,Ni=(c.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${Ii} 0.8s ease-in-out;
`,c.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,c.i7`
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
`),Wi=(c.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${Ni} 1.8s ease-in-out;
`,c.Ay.div`
  width:90%;
  height: calc(var(--app-vh, 1vh) * 45);
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${Ci} 0.8s;
  @media (min-width: 1024px) {
    height: ${e=>e.CloseAnimation?"calc(var(--app-vh, 1vh) * 70)":"calc(var(--app-vh, 1vh) * 30)"};
    }
`,c.i7`
 0% { 
  margin-top: -20px;
  opacity: 0;
}
100% { 
  margin-top: 10px;
  opacity: 1;
}
`),Di=c.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Ri=c.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${Wi} 1.8s ease-in-out;

`,Oi=c.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: flex-start;
  flex-direction: column;
  position: relative;
  margin-top: 20px;
  padding-bottom: 24px;
  color: ${e=>e.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
`,Yi=c.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:center;
  opacity: 1;
  margin-top: 5px;
`,Ui=c.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,qi=c.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,Hi=c.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,Vi=c.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,Ki=c.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Xi=c.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Qi=c.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Xi} 0.7s ease-in-out;
  background-color: ${e=>e.theme.backgroundColor};
  z-index: 301;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  box-shadow: 0px -3px 5px rgba(180, 180, 180, 0.1);
  padding-bottom: 10px;
  padding-top: 10px;
  opacity: ${e=>e.CloseAnimation?1:0};
  transition: opacity 0.3s ease;
  pointer-events: ${e=>e.CloseAnimation?"auto":"none"};
  @media (min-width: 1024px) {
    width: 50%;
  }
`,Ji=c.Ay.button`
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
`,Zi=c.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Gi=c.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,er=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,tr=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,or=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,ir=c.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,rr=(c.Ay.div`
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
  animation: ${ir} 0.8s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,c.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`),nr=c.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,ar=c.Ay.input`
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

`,lr=c.Ay.button`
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
`,sr=c.Ay.div`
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
`,cr=c.Ay.button`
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
`,dr=c.Ay.img`
  max-width: 95vw;
  max-height: calc(var(--app-vh, 1vh) * 90);
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var pr=o(95573),hr=o(78037),ur=o.n(hr),xr=o(86770),gr=o(64247);const vr=c.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display:flex;
`,mr=c.Ay.div`
display: flex;
flex-direction: row;
`,fr=c.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,yr=c.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,br=c.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,wr=c.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,jr=c.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,kr=c.Ay.span`
position: absolute;
left: 0;

`,Ar=c.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Cr=(0,c.Ay)(d.Z0P)`
    animation:1.2s ${Ar}  linear infinite ;
    position: absolute;
`;function $r(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:r}=e;return(0,P.jsxs)(vr,{CloseAnimation:i,children:[(0,P.jsxs)(mr,{children:[(0,P.jsx)(fr,{carouselIndex:t,children:(0,P.jsx)(yr,{})}),o.map((e=>(0,P.jsx)(br,{children:(0,P.jsx)(wr,{})})))]}),!r&&(0,P.jsxs)(jr,{children:[(0,P.jsx)(kr,{children:"Swipe"}),(0,P.jsx)(Cr,{})]})]})}c.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,c.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const _r=c.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,zr=(c.Ay.label`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  input[type="checkbox"] {
    margin-right: 8px;
    accent-color: ${e=>e.theme.mainColor}; /* Change this color to your desired checkbox color */
  }
`,c.Ay.select`
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  color: ${e=>e.theme.backgroundColor};
  background-color: ${e=>e.theme.mainColor};
  &:active{
    outline: none;
    border: 0px;

  }
  `,c.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,c.Ay.label`
  display: flex;
  align-items: center;
  input[type="radio"] {
    margin-right: 8px;
    accent-color:${e=>e.theme.mainColor}; /* Change this color to your desired radio button color */
  }
`,c.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(ur().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),Lr=c.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,Sr=c.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Fr=c.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(ur().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,Tr=c.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Er=(c.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,c.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Mr(e){let{component:t,formData:o,handleChange:r,index:n,componentKey:a,formErrors:l}=e;const[s,c]=(0,i.useState)(o[t.key]||[]);return(0,P.jsxs)(zr,{index:n,children:[(0,P.jsx)(_r,{children:t.label}),t.values.map((e=>(0,P.jsxs)(Sr,{children:[s.some((t=>t===e.label))?(0,P.jsx)(Tr,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));c(o),r(t.key,o)})(e)},children:(0,P.jsx)(Go.RXm,{size:"15px"})}):(0,P.jsx)(Fr,{onClick:()=>{(e=>{c([...s,e.label]),r(t.key,[...s,e.label])})(e)},children:(0,P.jsx)(Pt.OiG,{})}),(0,P.jsx)(Lr,{children:e.label})]}))),(d=a,d in l?(0,P.jsx)(Er,{children:"This field is required"}):null)]});var d}const Ir=c.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(ur().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Pr=c.Ay.div`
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
`,Br=c.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Nr=c.Ay.ul`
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

`,Wr=c.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Dr=c.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Rr=c.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Or=c.Ay.div`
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
`,Yr=(c.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  margin-top: 20px;
  font-size: 14px;

`,c.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Ur(e){var t;let{component:o,formData:r,handleChange:n,placeholder:a="Select an option",index:l,componentKey:s,formErrors:c}=e;const[d,p]=(0,i.useState)(!1),[h,u]=(0,i.useState)((null===(t=r[o.key])||void 0===t?void 0:t.value)||""),x=(0,i.useRef)(null),g=e=>{u(e.label),p(!1),n(o.key,e)},v=e=>{x.current&&!x.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",v),()=>document.removeEventListener("mousedown",v))),[]),(0,P.jsxs)(Ir,{ref:x,index:l,children:[(0,P.jsx)(_r,{children:o.label}),o.data.values.length>8?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(Pr,{onClick:()=>p((e=>!e)),children:[h||a,(0,P.jsx)(Br,{className:d?"up":"",children:"\u25bc"})]}),(0,P.jsx)(Nr,{isOpen:d,children:o.data.values.map(((e,t)=>(0,P.jsx)(Wr,{className:h===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,P.jsx)(P.Fragment,{children:(0,P.jsx)(Dr,{children:o.data.values.map(((e,t)=>(0,P.jsx)(Rr,{children:(0,P.jsx)(Or,{selected:h===e.label,onClick:()=>g(e),children:e.label})})))})}),(m=s,m in c?(0,P.jsx)(Yr,{children:"This field is required"}):null)]});var m}const qr=c.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(ur().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Hr=c.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,Vr=c.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Kr=c.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Xr=c.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Qr=(c.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,c.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Jr(e){let{component:t,formData:o,handleChange:r,index:n,componentKey:a,formErrors:l}=e;const[s,c]=(0,i.useState)(o[t.key]||"");return(0,P.jsxs)(qr,{index:n,children:[(0,P.jsx)(_r,{children:t.label}),t.values.map((e=>(0,P.jsxs)(Vr,{children:[(0,P.jsx)(Kr,{onClick:()=>{(e=>{c(e),r(t.key,e)})(e)},children:(0,P.jsx)(Xr,{selected:s.label==e.label})}),(0,P.jsx)(Hr,{children:e.label})]}))),(d=a,d in l?(0,P.jsx)(Qr,{children:"This field is required"}):null)]});var d}function Zr(e){let{formSchema:t,onPriceChange:o,basePrice:r,formData:n,setFormData:a,formErrors:l}=e;(0,i.useEffect)((()=>{c(n)}),[n]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(r)||0,n=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(n-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),r=!isNaN(Number(o.value));o&&r&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?n-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),r=!isNaN(Number(o.value));o&&r&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?n-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+n,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,P.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,P.jsx)(Mr,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,P.jsx)(Ur,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,P.jsx)(Jr,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}var Gr=o(28479),en=o(37844),tn=o(11727),on=o(61971),rn=o(33578),nn=o(95305),an=(o(99425),o(31978),o(49071),o(91312));function ln(e){var t,o,r;let{productId:n,setSearchParams:s,searchParams:c}=e;const{restaurantName:h}=(0,a.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:h,g=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let v=null;const{response:m,isLoading:f}=(0,pr.VL)({productId:n,onSuccess:()=>{}}),{response:b}=(0,on.$)({productId:n});var w;((0,i.useEffect)((()=>{if(!f&&m){var e;K(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),Q(parseFloat(null===m||void 0===m?void 0:m.en_price)||0);const i=parseFloat(null===m||void 0===m||null===(e=m.category)||void 0===e?void 0:e.discount)||0,r=parseFloat(null===m||void 0===m?void 0:m.discount)||0;if(ee(0===i?r:i),null!==g&&void 0!==g&&g.id&&null!==m&&void 0!==m&&m.id){var t,o;const e=(null===g||void 0===g||null===(t=g.branches)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.id)||null;(0,gr.trackItemView)(g.id,m.id,m.category_id,e,{name:m.en_name,price:parseFloat(m.en_price)||0})}}}),[f]),ur().isEmpty(null===m||void 0===m?void 0:m.form_json))||(v=ur().isEmpty(JSON.parse(null===m||void 0===m?void 0:m.form_json))?null===m||void 0===m||null===(w=m.category)||void 0===w?void 0:w.form_json:null===m||void 0===m?void 0:m.form_json);const[j,k]=(0,i.useState)({});(0,i.useEffect)((()=>{if(!ur().isEmpty(v)){var e;const t=JSON.parse(v);if(k(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===m||void 0===m?void 0:m.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));C((()=>({...(0,tn.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[v]);const[A,C]=(0,i.useState)({}),[$,_]=(0,i.useState)({}),z=(0,l.wA)(),[L,S]=(0,i.useState)(1),[F,T]=(0,i.useState)(!1),E=(0,i.useRef)(null),[M,I]=(0,i.useState)(!1),[B,W]=(0,i.useState)(1),[D,R]=(0,i.useState)({x:0,y:0}),[O,Y]=(0,i.useState)(!1),U=(0,i.useRef)(null),q=(0,i.useRef)(null),H=(0,i.useRef)(0),[V,K]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[X,Q]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[J,Z]=(0,i.useState)(""),[G,ee]=(0,i.useState)(0),te=(0,N.xp)(m),oe=!te&&(Boolean(null===m||void 0===m?void 0:m.out_of_stock)||1===Number(null===m||void 0===m?void 0:m.out_of_stock)),ie=e=>{Q(parseFloat(e)||0)},[re,ne]=(0,i.useState)(!0),[ae,le]=(0,i.useState)(0),de=()=>{ne(!1),le(0),setTimeout((()=>{const e=new URLSearchParams(c);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800)},[pe,he]=(0,i.useState)(!1),ue=()=>{T(!0),le(ae+1)},xe=()=>{T(!0),le(ae-1)},ge=(0,i.useRef)(null),[ve,me]=(0,i.useState)(null),fe=null!==g&&void 0!==g&&g.logoURL?`https://storage.googleapis.com/menugic-images/${g.logoURL}`:null,ye=()=>{W(1),R({x:0,y:0}),I(!0)};(0,i.useEffect)((()=>{const e=()=>{de()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const be=2===(null===j||void 0===j?void 0:j.version)&&Array.isArray(null===j||void 0===j?void 0:j.sizes);let we=[...null!==(t=null===m||void 0===m?void 0:m.images)&&void 0!==t?t:[]];const je=we.findIndex((e=>e.id===m.new_cover_id));if(je>0){const[e]=we.splice(je,1);we.unshift(e)}const[ke,Ae]=(0,i.useState)({}),Ce=e=>{Ae((t=>({...t,[e]:!0})))},$e="en"===(null===g||void 0===g?void 0:g.activeLanguage)?null===m||void 0===m?void 0:m.en_description:null===m||void 0===m?void 0:m.ar_description,_e=(0,se.Q)(null===g||void 0===g?void 0:g.currency),ze=(null===g||void 0===g?void 0:g.product_details_carousel_style)||"normal";return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ki.z,{CloseAnimation:re,onClick:de}),(0,P.jsx)(ki.Z,{CloseAnimation:re,$premiumMobile:!f,children:!f&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(Ai.Tn,{CloseAnimation:re,children:[(0,P.jsx)(Ai.k8,{onClick:de,CloseAnimation:re,type:"button",children:(0,P.jsx)(Ai.Z3,{})}),(0,P.jsx)(Ai.N0,{activeLanguage:null===g||void 0===g?void 0:g.activeLanguage,children:"en"==g.activeLanguage?null===m||void 0===m||null===(o=m.category)||void 0===o?void 0:o.en_category:null===m||void 0===m||null===(r=m.category)||void 0===r?void 0:r.ar_category}),(0,P.jsx)(Ai.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),he(!0),setTimeout((()=>{he(!1)}),4e3)},CloseAnimation:re,children:pe?(0,P.jsx)(Go.RXm,{}):(0,P.jsx)(d.zU_,{})})]}),(0,P.jsx)($i,{squareDimension:null===m||void 0===m?void 0:m.square_dimension,CloseAnimation:re,isNormalCarousel:"normal"===ze,children:1===we.length?(0,P.jsx)(zi,{carouselIndex:0,children:(0,P.jsx)(Li,{children:(0,P.jsxs)(Si,{children:[!ke[0]&&(0,P.jsx)(Ei,{children:(0,P.jsx)(Ti,{})}),(0,P.jsx)(Mi,{src:we[0].url?(0,y.V)(we[0].url):fe||"",onLoad:()=>Ce(0),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[0],alt:"Image 0"}),(0,P.jsx)(lr,{onClick:ye,children:(0,P.jsx)(co.gff,{})})]})})}):"normal"===ze?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Pi,{CloseAnimation:re,onClick:()=>{T(!0),0!==ae&&xe()}}),(0,P.jsx)(Bi,{CloseAnimation:re,onClick:()=>{T(!0),we.length>ae+1&&ue()}}),(0,P.jsx)(zi,{carouselIndex:ae,ref:ge,onTouchStart:e=>{me(e.touches[0].clientX)},onTouchMove:e=>{if(ve){const t=e.touches[0].clientX-ve;t>5?0!==ae&&xe():t<-5&&m.images.length>ae+1&&ue(),me(null)}},children:we.map(((e,t)=>(0,P.jsx)(Li,{children:(0,P.jsxs)(Si,{children:[!ke[t]&&(0,P.jsx)(Ei,{children:(0,P.jsx)(Ti,{})}),(0,P.jsx)(Mi,{src:ke[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):fe||"":"",onLoad:()=>Ce(t),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[t],alt:`Image ${t}`}),ae===t&&(0,P.jsx)(lr,{onClick:ye,children:(0,P.jsx)(co.gff,{})})]})},e.id||t)))})]}):"effect-cards"===ze?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Pi,{CloseAnimation:re,onClick:()=>E.current&&E.current.slidePrev()}),(0,P.jsx)(_i,{children:(0,P.jsx)(rn.RC,{modules:[nn.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{E.current=e},onSlideChange:e=>{le(e.realIndex),T(!0)},children:we.map(((e,t)=>(0,P.jsx)(rn.qr,{children:(0,P.jsxs)(Si,{children:[!ke[t]&&(0,P.jsx)(Ei,{children:(0,P.jsx)(Ti,{})}),(0,P.jsx)(Mi,{src:ke[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):fe||"":"",onLoad:()=>Ce(t),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,P.jsx)(lr,{onClick:ye,children:(0,P.jsx)(co.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)}),(0,P.jsx)(Bi,{CloseAnimation:re,onClick:()=>E.current&&E.current.slideNext()})]}):(0,P.jsx)(P.Fragment,{children:(0,P.jsx)(_i,{children:(0,P.jsx)(rn.RC,{onSwiper:e=>{E.current=e},onSlideChange:e=>{le(e.realIndex),T(!0)},modules:[nn.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:we.map(((e,t)=>(0,P.jsx)(rn.qr,{children:(0,P.jsxs)(Si,{children:[!ke[t]&&(0,P.jsx)(Ei,{children:(0,P.jsx)(Ti,{})}),(0,P.jsx)(Mi,{src:ke[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):fe||"":"",onLoad:()=>Ce(t),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,P.jsx)(lr,{onClick:ye,children:(0,P.jsx)(co.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)})})}),1!==we.length&&"normal"!==ze&&(0,P.jsx)($r,{images:we,carouselIndex:ae,CloseAnimation:re,carouselSwiped:F}),(0,P.jsx)(Di,{children:(0,P.jsx)(Ri,{children:(0,P.jsxs)(Oi,{CloseAnimation:re,activeLanguage:g.activeLanguage,children:[(0,P.jsx)(Yi,{activeLanguage:g.activeLanguage,children:"en"==g.activeLanguage?null===m||void 0===m?void 0:m.en_name:null===m||void 0===m?void 0:m.ar_name}),!ur().isEmpty(null===m||void 0===m?void 0:m.en_price)&&(0,P.jsxs)(Hi,{children:[(0,P.jsx)(Vi,{activeLanguage:g.activeLanguage,discounted:0!=G,children:(0,ce.T)(X,_e)}),0!=G&&(0,P.jsx)(Ki,{activeLanguage:g.activeLanguage,children:(0,ce.T)(X*(1-parseFloat(G)/100),_e)})]}),(0,P.jsx)(Ui,{activeLanguage:g.activeLanguage,dangerouslySetInnerHTML:(0,an.b5)($e)}),te&&(0,P.jsx)(qi,{children:(0,N.YO)(g.activeLanguage)}),oe&&(0,P.jsx)(qi,{children:"en"===g.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,P.jsx)(en.A,{macros:null===m||void 0===m?void 0:m.macros,activeLanguage:null===g||void 0===g?void 0:g.activeLanguage}),be&&(0,P.jsx)(Gr.A,{options:j,formData:A,setFormData:C,formErrors:$,activeLanguage:g.activeLanguage,basePrice:null===m||void 0===m?void 0:m.en_price,onPriceChange:ie}),!be&&(null===j||void 0===j?void 0:j.components)&&(0,P.jsx)(Zr,{formSchema:j,onPriceChange:ie,formData:A,setFormData:C,basePrice:null===m||void 0===m?void 0:m.en_price,formErrors:$}),(0,P.jsxs)(rr,{activeLanguage:g.activeLanguage,children:[(0,P.jsx)(nr,{children:"en"==g.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,P.jsx)(ar,{activeLanguage:g.activeLanguage,onChange:e=>Z(e.target.value),placeholder:"en"==g.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),te&&(0,P.jsx)(Qi,{CloseAnimation:re,children:(0,P.jsx)(Ji,{disabled:!0,"aria-disabled":"true",style:{opacity:.55,cursor:"not-allowed"},children:(0,N.YO)(g.activeLanguage)})}),!oe&&!te&&(0,P.jsxs)(Qi,{CloseAnimation:re,children:[(0,P.jsxs)(Gi,{CloseAnimation:re,children:[(0,P.jsx)(er,{onClick:()=>{S(L+1)},children:"+"}),(0,P.jsx)(or,{children:L}),(0,P.jsx)(tr,{onClick:()=>{L>1&&S(L-1)},children:"-"})]}),(0,P.jsxs)(Ji,{onClick:()=>{if(te)return;if(be){var e;const t={};if((null===(e=j.sizes)||void 0===e?void 0:e.length)>0&&(null===A||void 0===A||!A.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void _(t)}else if("{}"!==JSON.stringify(j)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(j,A);if(Object.keys(e).length>0)return void _(e)}let t=X*(1-parseFloat(G)/100);if(setTimeout((()=>{const e=new URLSearchParams(c);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800),null!==g&&void 0!==g&&g.id&&null!==m&&void 0!==m&&m.id){var o,i;const e=(null===g||void 0===g||null===(o=g.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,gr.trackAddToCart)(g.id,m.id,m.category_id,L,e,{name:m.en_name,price:t})}z((0,xr.bE)(x,m,L,A,t,J)),ne(!1),S(1)},children:["en"==g.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",X>0&&(0,P.jsx)(Zi,{children:(0,ce.T)(L*(X*(1-G/100)),_e)})]})]})]})}),M&&(0,P.jsxs)(sr,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;q.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-H.current<300&&(W((e=>e>1?1:2.5)),R({x:0,y:0})),H.current=t,U.current={x:e.touches[0].clientX,y:e.touches[0].clientY},Y(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(q.current){const e=i/q.current;W((t=>Math.min(Math.max(t*e,1),5)))}q.current=i}else if(1===e.touches.length&&O&&B>1){const t=e.touches[0].clientX-U.current.x,o=e.touches[0].clientY-U.current.y;R((e=>({x:e.x+t,y:e.y+o}))),U.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{q.current=null,Y(!1)},children:[(0,P.jsx)(cr,{onClick:()=>I(!1),children:(0,P.jsx)(p.$8F,{})}),(0,P.jsx)(dr,{src:(()=>{const e=we[ae];return e?e.url?(0,y.V)(e.url):fe||"":""})(),style:{transform:`scale(${B}) translate(${D.x/B}px, ${D.y/B}px)`},alt:"Zoom"})]})]})}const sn=c.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,cn=c.Ay.div`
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
  animation: ${sn} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,dn=c.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,pn=c.Ay.div`
  display: flex;
  gap: 10px;
`,hn=c.Ay.button`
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
`,un=c.Ay.button`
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

`,xn=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:r}=e;return(0,P.jsxs)(cn,{showInstallPopup:r,children:[(0,P.jsxs)(dn,{children:["Access ",(0,P.jsx)("b",{children:i})," anytime with one tap ",(0,P.jsx)("b",{children:"Install The App!"})]}),(0,P.jsxs)(pn,{children:[(0,P.jsx)(hn,{onClick:t,children:"Install"}),(0,P.jsx)(un,{onClick:o,children:"Dismiss"})]})]})};var gn=o(37816);const vn=c.Ay.section`
  padding: var(--sp-5) 0 var(--sp-4);
`,mn=c.Ay.div`
  display: flex;
  gap: var(--sp-4);
  align-items: flex-start;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,fn=c.Ay.div`
  width: 64px;
  height: 64px;
  border-radius: var(--r-md);
  background: var(--c-accent-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--c-accent);
  flex-shrink: 0;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`,yn=c.Ay.div`
  flex: 1;
  min-width: 0;
`,bn=c.Ay.h1`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--sp-1);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,wn=c.Ay.p`
  font-size: var(--text-sm);
  color: var(--c-text-2);
  margin-bottom: var(--sp-3);
`,jn=c.Ay.section`
  margin-bottom: var(--sp-8);
`,kn=c.Ay.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--sp-4);
`,An=c.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,Cn=c.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--sp-3);
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,$n=c.Ay.div`
  height: calc(var(--bnav-h) + var(--cart-bar-h) + var(--sp-4));
  @media (min-width: 768px) { height: var(--sp-8); }
`;function _n(){var e,t,o;const c=(0,l.wA)(),[d,p]=(0,n.ok)(),u=d.get("productId"),{restaurantName:m}=(0,a.g)(),b=window.location.hostname.split(".")[0],w="menugic"!==b&&"localhost"!==b&&"www"!==b&&"api"!==b&&"staging-api"!==b?b:m,j=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[w]})),k=(0,l.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[w])||void 0===o?void 0:o.activeLanguage)||"en"})),A=(0,l.d4)((e=>e.cart[w]||[])),C=A.reduce(((e,t)=>e+t.quantity),0),$=A.reduce(((e,t)=>e+t.price*t.quantity),0),[_,z]=(0,i.useState)(""),[L,S]=(0,i.useState)(!1),[F,T]=(0,i.useState)(null),[E,M]=(0,i.useState)(!1),[I,D]=(0,i.useState)(!1),[R,O]=(0,i.useState)(null),[Y,q]=(0,i.useState)("all"),[H,V]=(0,i.useState)("recommended"),[K,Q]=(0,i.useState)("home"),[Z,G]=(0,i.useState)(null),[ee,te]=(0,i.useState)(!0),oe=(0,i.useRef)({});(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===k?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[k]),(0,i.useEffect)((()=>{if(null!==j&&void 0!==j&&j.id){var e,t;const o=(null===j||void 0===j||null===(e=j.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,gr.trackVisit)(j.id,o),(0,gr.trackPageView)(j.id,o)}}),[null===j||void 0===j?void 0:j.id]),(0,i.useEffect)((()=>{const e=e=>{e.preventDefault(),G(e),te(!0)};return window.addEventListener("beforeinstallprompt",e),()=>window.removeEventListener("beforeinstallprompt",e)}),[]);let ie={};try{ie=JSON.parse((null===j||void 0===j?void 0:j.features)||"{}")}catch{ie={}}const re=(0,i.useMemo)((()=>[...(null===j||void 0===j?void 0:j.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)))),[null===j||void 0===j?void 0:j.categories]);(0,i.useEffect)((()=>{!R&&re.length>0&&O(re[0].id)}),[re,R]);(0,i.useMemo)((()=>re.flatMap((e=>(e.products||[]).filter((e=>!e.hide)).map((t=>({...t,_categoryId:e.id})))))),[re]);const ne=(0,i.useMemo)((()=>re.map((e=>{let t=(e.products||[]).filter((e=>!e.hide));if("best_seller"===Y?t=t.filter((e=>e.is_best_seller)):"new"===Y?t=t.filter((e=>e.new)):"offers"===Y?t=t.filter((e=>e.discount&&e.discount>0)):"popular"===Y&&(t=t.filter((e=>e.featured))),_.trim()){const e=_.toLowerCase();t=t.filter((t=>{const o="ar"===k&&t.ar_name||t.en_name;return null===o||void 0===o?void 0:o.toLowerCase().includes(e)}))}return"popular"===H?t=[...t].sort(((e,t)=>(t.is_best_seller?1:0)-(e.is_best_seller?1:0))):"price_low"===H?t=[...t].sort(((e,t)=>(parseFloat(e.en_price)||0)-(parseFloat(t.en_price)||0))):"price_high"===H?t=[...t].sort(((e,t)=>(parseFloat(t.en_price)||0)-(parseFloat(e.en_price)||0))):"newest"===H&&(t=[...t].sort(((e,t)=>(t.id||0)-(e.id||0)))),{...e,filteredProducts:t}})).filter((e=>e.filteredProducts.length>0||(0,N.$1)(e)&&!(e.products||[]).some((e=>!e.hide))&&"all"===Y&&!_.trim()))),[re,Y,H,_,k]);(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e.forEach((e=>{e.isIntersecting&&O(e.target.dataset.categoryId)}))}),{rootMargin:"-100px 0px -60% 0px",threshold:0});return Object.values(oe.current).forEach((t=>{t&&e.observe(t)})),()=>e.disconnect()}),[ne]);const ae=e=>{document.body.style.overflow=null==e?"auto":"hidden",T(e)};(0,i.useEffect)((()=>{const e=d.get("popup");if("feedback"===e||"contactForm"===e){ae(e);const t=new URLSearchParams(d);t.delete("popup"),p(t,{replace:!0})}}),[]);const se=e=>{O(e);const t=oe.current[e];if(t){const e=116,o=t.getBoundingClientRect().top+window.scrollY-e;window.scrollTo({top:o,behavior:"smooth"})}},ce=e=>{const t=new URLSearchParams(d);t.set("productId",e.id),p(t)},de=(e,t)=>{c((0,xr.bE)(w,e,1,{},parseFloat(e.en_price)||0,"","both")),(0,gr.trackAddToCart)(null===j||void 0===j?void 0:j.id,e.id,1),s.oR.success("ar"===k?"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629!":"Added to cart!",{position:"bottom-center",autoClose:1500})};let pe={};try{pe="string"===typeof(null===j||void 0===j?void 0:j.theme)?JSON.parse(j.theme):(null===j||void 0===j?void 0:j.theme)||{}}catch{pe={}}const he=(null===j||void 0===j?void 0:j.sliderImages)||[],ue=(!0===(null===j||void 0===j?void 0:j.show_slider_image)||1===(null===j||void 0===j?void 0:j.show_slider_image)||"1"===(null===j||void 0===j?void 0:j.show_slider_image))&&he.length>0,xe="ar"===k?(null===j||void 0===j?void 0:j.ar_slogan)||(null===j||void 0===j?void 0:j.en_slogan):(null===j||void 0===j?void 0:j.en_slogan)||"",ge="ar"===k?(null===j||void 0===j?void 0:j.ar_slogan_subtext)||(null===j||void 0===j?void 0:j.en_slogan_subtext):(null===j||void 0===j?void 0:j.en_slogan_subtext)||"";return(0,P.jsxs)(x,{children:[(0,P.jsx)(h,{$mainColor:pe.mainColor,$bgColor:pe.backgroundColor,$textColor:pe.textColor,$mainColorHover:pe.mainColor?pe.mainColor+"dd":void 0}),(0,P.jsx)(r.Z,{restaurant:j,activeLanguage:k}),(0,P.jsx)(B,{restaurant:j,restaurantName:w,activeLanguage:k,cartCount:C,onCartClick:()=>{var e;null!==(e=ie)&&void 0!==e&&e.cart&&(window.history.pushState({},""),ae("cart"))},onLanguageToggle:()=>{const e="ar"===k?"en":"ar";c((0,gn.y)({name:w,activeLanguage:e}))},onSearchChange:z,searchText:_,onMobileSearchOpen:()=>S(!0),onLogoClick:()=>window.scrollTo({top:0,behavior:"smooth"}),showAccount:!1!==(null===(e=ie)||void 0===e?void 0:e.user_registration),popupHandler:ae}),(0,P.jsx)(vn,{children:(0,P.jsxs)(mn,{children:[(0,P.jsx)(fn,{children:null!==j&&void 0!==j&&j.logoURL?(0,P.jsx)("img",{src:(0,y.V)(j.logoURL),alt:""}):((null===j||void 0===j?void 0:j.name)||"M").charAt(0).toUpperCase()}),(0,P.jsxs)(yn,{children:[(0,P.jsx)(bn,{children:(null===j||void 0===j?void 0:j.name)||w}),(xe||ge)&&(0,P.jsx)(wn,{children:xe||ge})]})]})}),ue&&(0,P.jsx)(It,{sliderImages:he,activeLanguage:k}),(0,P.jsx)(U,{categories:re,activeCategory:R,onCategoryClick:se,activeLanguage:k}),(0,P.jsxs)(g,{children:[(0,P.jsx)(X,{categories:re,activeCategory:R,onCategoryClick:se,activeLanguage:k}),(0,P.jsxs)(v,{children:[(0,P.jsx)(le,{activeFilter:Y,onFilterChange:q,sortBy:H,onSortChange:V,activeLanguage:k}),ne.map((e=>{const t="ar"===k?e.ar_category:e.en_category;return(0,P.jsxs)(jn,{ref:t=>{oe.current[e.id]=t},"data-category-id":e.id,children:[(0,P.jsxs)(kn,{children:[(0,P.jsxs)(f,{children:[t,(0,N.$1)(e)&&(0,P.jsx)(W.MV,{lang:k,style:{marginInlineStart:8}})]}),(0,P.jsxs)(An,{children:[e.filteredProducts.length," ",1===e.filteredProducts.length?J("item",k):J("items",k)]})]}),(0,N.$1)(e)&&0===e.filteredProducts.length&&(0,P.jsx)(W.nE,{lang:k}),(0,P.jsx)(Cn,{children:e.filteredProducts.map((e=>(0,P.jsx)(Le,{product:e,activeLanguage:k,currency:null===j||void 0===j?void 0:j.currency,onProductClick:ce,onQuickAdd:de,layout:"horizontal"},e.id)))})]},e.id)}))]})]}),(0,P.jsx)(lo,{restaurant:j,activeLanguage:k}),(0,P.jsx)($n,{}),(0,P.jsx)(Pe,{activeTab:K,onTabChange:e=>{if(Q(e),"home"===e)window.scrollTo({top:0,behavior:"smooth"});else if("menu"===e){const e=document.querySelector("[data-category-id]");if(e){const t=e.getBoundingClientRect().top+window.scrollY-120;window.scrollTo({top:t,behavior:"smooth"})}}else if("search"===e)S(!0);else if("cart"===e){var t;null!==(t=ie)&&void 0!==t&&t.cart&&(window.history.pushState({},""),ae("cart"))}else"more"===e&&M(!0)},cartCount:C,activeLanguage:k}),(0,P.jsx)(Ye,{cartCount:C,cartTotal:$,currency:null===j||void 0===j?void 0:j.currency,onViewCart:()=>{var e;null!==(e=ie)&&void 0!==e&&e.cart&&(window.history.pushState({},""),ae("cart"))},activeLanguage:k}),(0,P.jsx)(rt,{show:L,onClose:()=>S(!1),categories:re,activeLanguage:k,currency:null===j||void 0===j?void 0:j.currency,onProductClick:ce}),(0,P.jsx)(pt,{show:E,onClose:()=>M(!1),onAction:e=>{switch(e){case"info":case"hours":D(!0);break;case"branches":window.history.pushState({},""),ae("location");break;case"contact":window.history.pushState({},""),ae("contactForm");break;case"about":window.history.pushState({},""),ae("about");break;case"share":window.history.pushState({},""),ae("share");break;case"feedback":window.history.pushState({},""),ae("feedback")}},activeLanguage:k}),(0,P.jsx)(Ct,{show:I,onClose:()=>D(!1),restaurant:j,activeLanguage:k}),F&&"cart"!==F&&"about"!==F&&(0,P.jsx)("div",{style:{position:"fixed",inset:0,zIndex:4},onClick:()=>ae(null),"aria-hidden":"true"}),(0,P.jsx)(Zo,{restaurant:j,showPopup:F,popupHandler:ae}),(null===(t=ie)||void 0===t?void 0:t.cart)&&(0,P.jsx)(so.A,{restaurant:j,showPopup:F,popupHandler:ae}),(0,P.jsx)(yi,{showPopup:F,popupHandler:ae,activeCategory:R}),(0,P.jsx)(bi.A,{restaurant:j,showPopup:F,popupHandler:ae}),(0,P.jsx)(wi.A,{restaurant:j,showPopup:F,popupHandler:ae}),(0,P.jsx)(ji.A,{restaurant:j,showPopup:F,popupHandler:ae}),u&&(0,P.jsx)(ln,{productId:u,searchParams:d,setSearchParams:p}),(null===(o=ie)||void 0===o?void 0:o.install_app)&&(0,P.jsx)(xn,{showInstallPopup:ee,onInstall:async()=>{if(!Z)return;Z.prompt();await Z.userChoice;G(null),te(!1)},restaurantName:w,onDismiss:()=>te(!1)})]})}},46190:(e,t,o)=>{o.d(t,{Z:()=>s,z:()=>l});var i=o(16750);const r=i.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,n=i.i7`
  0% {
    width: 0%;
    height: 3px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
  }
  100% {
    width: 92%;
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
`,a=i.i7`
  0% {
    width: 92%;
    height: calc(calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px);
    top: calc(50% - var(--browser-bottom, 0px) / 2);
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
    border-radius: 24px;
    opacity: 1;
  }
  60% {
    width: 92%;
    height: 3px;
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
    top: calc(50% - var(--browser-bottom, 0px) / 2);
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
`,l=i.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?r:"none"}
    0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: auto;
`,s=i.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(
    calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  max-height: calc(
    calc(var(--app-vh, 1vh) * 100) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  top: calc(50% - var(--browser-bottom, 0px) / 2);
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

  animation: ${e=>e.CloseAnimation?n:a}
    0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: forwards;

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
`}}]);
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[2110],{41785:(e,t,o)=>{o.r(t),o.d(t,{default:()=>wl});var r=o(82483),i=o(83279),n=o(99891),a=o(93376),l=o(91965),s=o(73422),d=o(41190),c=o(42751),p=o(22829);const h=d.DU`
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
`,u=d.i7`
  from { opacity: 0; }
  to { opacity: 1; }
`,x=(d.i7`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`,d.i7`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`,d.Ay.div`
  min-height: 100vh;
  width: 100%;
  background: var(--c-bg);
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: 1.5;
  color: var(--c-text);
  -webkit-font-smoothing: antialiased;
  [dir="rtl"] & { font-family: var(--font-ar); }
`),m=(d.Ay.div`
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,d.Ay.div`
  display: flex;
  gap: var(--sp-6);
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`),f=d.Ay.div`
  flex: 1;
  min-width: 0;
  padding-block: var(--sp-4);
`,g=(d.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,d.Ay.div`
  position: absolute;
  inset: 0;
  background: var(--c-overlay);
  animation: ${u} var(--dur-normal) var(--ease-out);
`),v=d.Ay.h2`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--c-text);
  margin-bottom: var(--sp-4);
  [dir="rtl"] & { font-family: var(--font-ar); }
`;d.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
`,d.Ay.div`
  position: fixed;
  z-index: 4;
  top: 0; left: 0;
  width: 100%; height: 100%;
  backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
  -webkit-backdrop-filter: ${e=>e.showPopup?"blur(5px)":"blur(0px)"};
  transition: all 1s ease-in-out;
  pointer-events: none;
`,d.Ay.div`
  position: fixed; bottom: 20px; right: 20px;
  width: 40px; height: 40px;
  background-color: ${e=>e.theme.mainColor};
  border-radius: 50%;
  display: flex; align-items: center;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  justify-content: center;
  color: white; font-size: 25px; cursor: pointer;
`,d.Ay.div`
  position: fixed; bottom: 70px; right: 20px;
  width: 40px; height: 40px;
  background-color: ${e=>e.theme.mainColor};
  border-radius: 50%;
  display: flex; align-items: center;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  justify-content: center;
  color: white; font-size: 25px; cursor: pointer;
`,d.Ay.div`
  position: absolute; left: -5px; top: -5px;
  width: 20px; height: 20px; border-radius: 50%;
  font-size: 10px;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 6px rgba(0,0,0,0.5);
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
`,(0,d.Ay)(p.vlb)`width: 20px; height: 20px;`,(0,d.Ay)(c.meu)`transform: rotate(270deg); width: 20px; height: 20px;`,d.Ay.div`
  position: fixed; height: 100vh; width: 100%;
  display: flex; align-items: center; justify-content: center;
  color: ${e=>e.theme.textColor};
  background-color: ${e=>e.theme.backgroundColor};
`;var y=o(58821);const b=d.Ay.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  height: var(--header-h);
  transition: box-shadow var(--dur-normal) var(--ease-in-out);
  &.scrolled { box-shadow: var(--shadow-sm); }
`,w=d.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  height: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,j=d.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-width: 0;
  flex-shrink: 0;
`,C=d.Ay.a`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  text-decoration: none;
  min-width: 0;
  cursor: pointer;
`,k=d.Ay.div`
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
`,A=d.Ay.span`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-md);
  color: var(--c-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  [dir="rtl"] & { font-family: var(--font-ar); }
`,$=d.Ay.div`
  flex: 1;
  max-width: 400px;
  position: relative;
  display: none;
  @media (min-width: 768px) { display: flex; align-items: center; }
`,z=d.Ay.div`
  position: absolute;
  inset-inline-start: var(--sp-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--c-text-3);
  pointer-events: none;
  display: flex;
`,_=d.Ay.input`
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
`,T=d.Ay.button`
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
`,S=d.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  margin-inline-start: auto;
`,L=d.Ay.button`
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
`,E=(0,d.Ay)(L)`
  display: flex;
  @media (min-width: 768px) { display: none; }
`,N=(0,d.Ay)(L)``,F=d.Ay.span`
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
`;var I=o(56723);function M(e){let{restaurant:t,restaurantName:o,activeLanguage:i,cartCount:n,onCartClick:a,onLanguageToggle:l,onSearchChange:s,searchText:d,onMobileSearchOpen:c,onLogoClick:p}=e;const h=(null===t||void 0===t?void 0:t.name)||o||"",[u,x]=(0,r.useState)(!1);return(0,r.useEffect)((()=>{const e=()=>x(window.scrollY>10);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)}),[]),(0,I.jsx)(b,{className:u?"scrolled":"",children:(0,I.jsxs)(w,{children:[(0,I.jsx)(j,{children:(0,I.jsxs)(C,{onClick:p,children:[(0,I.jsx)(k,{children:null!==t&&void 0!==t&&t.logoURL?(0,I.jsx)("img",{src:(0,y.V)(t.logoURL),alt:""}):h.charAt(0).toUpperCase()}),(0,I.jsx)(A,{children:h})]})}),(0,I.jsxs)($,{children:[(0,I.jsx)(z,{children:(0,I.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]})}),(0,I.jsx)(_,{type:"search",placeholder:"ar"===i?"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...":"Search menu...",value:d,onChange:e=>null===s||void 0===s?void 0:s(e.target.value)}),d&&(0,I.jsx)(T,{onClick:()=>null===s||void 0===s?void 0:s(""),children:(0,I.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),(0,I.jsxs)(S,{children:[(0,I.jsx)(E,{onClick:c,"aria-label":"Search",children:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]})}),(0,I.jsx)(L,{onClick:l,"aria-label":"Switch language",children:"ar"===i?"EN":"\u0639"}),(0,I.jsxs)(N,{onClick:a,"aria-label":"Cart",children:[(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"}),(0,I.jsx)("path",{d:"M16 10a4 4 0 01-8 0"})]}),n>0&&(0,I.jsx)(F,{children:n})]})]})]})})}var P=o(35979),B=o(27470);const D=d.Ay.nav`
  position: sticky;
  top: var(--header-h);
  z-index: 40;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  @media (min-width: 768px) { display: none; }
`,R=d.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 0 var(--sp-4);
  &::-webkit-scrollbar { display: none; }
`,U=d.Ay.ul`
  display: flex;
  gap: var(--sp-1);
  padding: var(--sp-2) 0;
  width: max-content;
  list-style: none;
  margin: 0;
`,W=d.Ay.button`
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
`;function q(e){let{categories:t,activeCategory:o,onCategoryClick:i,activeLanguage:n}=e;const a=(0,r.useRef)(null),l=(0,r.useRef)({});return(0,r.useEffect)((()=>{const e=l.current[o];e&&e.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}),[o]),(0,I.jsx)(D,{"aria-label":"Categories",children:(0,I.jsx)(R,{children:(0,I.jsx)(U,{ref:a,role:"tablist",children:null===t||void 0===t?void 0:t.map((e=>{const t="ar"===n?e.ar_category:e.en_category;return(0,I.jsx)("li",{ref:t=>{l.current[e.id]=t},children:(0,I.jsxs)(W,{$active:o===e.id,onClick:()=>i(e.id),role:"tab","aria-selected":o===e.id,children:[t,(0,P.$1)(e)&&(0,I.jsx)(B.MV,{lang:n,style:{marginInlineStart:6,fontSize:9}})]})},e.id)}))})})})}const O=d.Ay.aside`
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
`,Y=d.Ay.ul`
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  list-style: none;
  margin: 0;
  padding: 0;
`,V=d.Ay.button`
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
`,H=d.Ay.span`
  margin-inline-start: auto;
  font-size: var(--text-xs);
  color: var(--c-text-3);
  font-weight: 400;
`;function K(e){let{categories:t,activeCategory:o,onCategoryClick:r,activeLanguage:i}=e;return(0,I.jsx)(O,{"aria-label":"Categories",children:(0,I.jsx)(Y,{children:null===t||void 0===t?void 0:t.map((e=>{var t;const n="ar"===i?e.ar_category:e.en_category,a=(null===(t=e.products)||void 0===t?void 0:t.length)||0;return(0,I.jsx)("li",{children:(0,I.jsxs)(V,{$active:o===e.id,onClick:()=>r(e.id),children:[(0,I.jsxs)("span",{children:[n,(0,P.$1)(e)&&(0,I.jsx)(B.MV,{lang:i,style:{marginInlineStart:6,fontSize:9}})]}),a>0&&(0,I.jsx)(H,{children:a})]})},e.id)}))})})}const X={en:{"search.placeholder":"Search menu...","search.cancel":"Cancel","search.no_results":"No results found","search.no_results_sub":"Try a different search term","nav.home":"Home","nav.menu":"Menu","nav.search":"Search","nav.cart":"Cart","nav.more":"More","promos.title":"Today's Specials","filter.all":"All","filter.best_seller":"Best Sellers","filter.new":"New","filter.offers":"Offers","filter.popular":"Popular","sort.label":"Sort","sort.recommended":"Recommended","sort.popular":"Most Popular","sort.price_low":"Price: Low to High","sort.price_high":"Price: High to Low","sort.newest":"Newest","product.from":"From","product.add":"Add","product.unavailable":"Unavailable","product.quick_add":"Added!","product.cal":"cal","product.best_seller":"Best Seller","product.new_badge":"New","product.offer_badge":"Offer","product.customize":"Customizable","pd.required":"Required","pd.optional":"Optional","pd.max":"Choose up to {n}","pd.add_to_cart":"Add to Cart","pd.update_cart":"Update Cart","pd.notes":"Special Instructions","pd.notes_placeholder":"Any allergies or preferences...","pd.select_required":"Please select all required options","pd.allergen":"Allergen Information","pd.allergen_note":"Please inform our staff of any allergies.","pd.related":"You Might Also Like","cart.title":"Your Cart","cart.empty_title":"Your cart is empty","cart.empty_text":"Browse our menu and discover something delicious.","cart.browse":"Browse Menu","cart.subtotal":"Subtotal","cart.total":"Total","cart.checkout":"Checkout","cart.view":"View Cart","checkout.title":"Checkout","checkout.contact":"Contact Details","checkout.name":"Full Name","checkout.phone":"Phone Number","checkout.delivery_info":"Delivery Address","checkout.address":"Street Address","checkout.building":"Building","checkout.floor":"Floor","checkout.notes":"Delivery Notes","checkout.pickup_info":"Pickup Details","checkout.branch":"Pickup Branch","checkout.table_info":"Dine-in Details","checkout.table":"Table Number","checkout.payment":"Payment Method","checkout.pay_cash":"Cash on Delivery","checkout.pay_card":"Card on Delivery","checkout.place_order":"Place Order","checkout.whatsapp":"Order via WhatsApp","checkout.success_title":"Order Placed!","checkout.success_text":"Your order has been received.","checkout.back_to_menu":"Back to Menu","more.info":"Restaurant Info","more.hours":"Working Hours","more.branches":"Branches","more.contact":"Contact Us","more.share":"Share","more.about":"About Us","more.feedback":"Feedback","info.title":"About","info.hours":"Working Hours","info.contact":"Contact","info.branches":"Our Branches","info.allergy_title":"Allergy Notice","info.allergy_text":"Our kitchen handles common allergens including nuts, dairy, gluten, sesame and eggs. Please inform staff of any allergies before ordering.","branch.title":"Select Branch","recently.title":"Recently Viewed","footer.contact":"Contact","footer.hours":"Hours",items:"items",item:"item"},ar:{"search.placeholder":"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...","search.cancel":"\u0625\u0644\u063a\u0627\u0621","search.no_results":"\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c","search.no_results_sub":"\u062c\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u0628\u062d\u062b \u0623\u062e\u0631\u0649","nav.home":"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629","nav.menu":"\u0627\u0644\u0642\u0627\u0626\u0645\u0629","nav.search":"\u0628\u062d\u062b","nav.cart":"\u0627\u0644\u0633\u0644\u0629","nav.more":"\u0627\u0644\u0645\u0632\u064a\u062f","promos.title":"\u0639\u0631\u0648\u0636 \u0627\u0644\u064a\u0648\u0645","filter.all":"\u0627\u0644\u0643\u0644","filter.best_seller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b","filter.new":"\u062c\u062f\u064a\u062f","filter.offers":"\u0639\u0631\u0648\u0636","filter.popular":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0637\u0644\u0628\u0627\u064b","sort.label":"\u062a\u0631\u062a\u064a\u0628","sort.recommended":"\u0645\u0648\u0635\u0649 \u0628\u0647","sort.popular":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0634\u0639\u0628\u064a\u0629","sort.price_low":"\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0642\u0644","sort.price_high":"\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649","sort.newest":"\u0627\u0644\u0623\u062d\u062f\u062b","product.from":"\u0645\u0646","product.add":"\u0623\u0636\u0641","product.unavailable":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631","product.quick_add":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629!","product.cal":"\u0633\u0639\u0631\u0629","product.best_seller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b","product.new_badge":"\u062c\u062f\u064a\u062f","product.offer_badge":"\u0639\u0631\u0636","product.customize":"\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062e\u0635\u064a\u0635","pd.required":"\u0645\u0637\u0644\u0648\u0628","pd.optional":"\u0627\u062e\u062a\u064a\u0627\u0631\u064a","pd.max":"\u0627\u062e\u062a\u0631 \u062d\u062a\u0649 {n}","pd.add_to_cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629","pd.update_cart":"\u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0633\u0644\u0629","pd.notes":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629","pd.notes_placeholder":"\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629 \u0623\u0648 \u062a\u0641\u0636\u064a\u0644\u0627\u062a...","pd.select_required":"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u062c\u0645\u064a\u0639 \u0627\u0644\u062e\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629","pd.allergen":"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u062d\u0633\u0627\u0633\u064a\u0629","pd.allergen_note":"\u064a\u0631\u062c\u0649 \u0625\u0628\u0644\u0627\u063a \u0627\u0644\u0637\u0627\u0642\u0645 \u0628\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629.","pd.related":"\u0642\u062f \u064a\u0639\u062c\u0628\u0643 \u0623\u064a\u0636\u0627\u064b","cart.title":"\u0633\u0644\u062a\u0643","cart.empty_title":"\u0633\u0644\u062a\u0643 \u0641\u0627\u0631\u063a\u0629","cart.empty_text":"\u062a\u0635\u0641\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0648\u0627\u0643\u062a\u0634\u0641 \u0634\u064a\u0626\u0627\u064b \u0644\u0630\u064a\u0630\u0627\u064b.","cart.browse":"\u062a\u0635\u0641\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629","cart.subtotal":"\u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064a","cart.total":"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a","cart.checkout":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","cart.view":"\u0639\u0631\u0636 \u0627\u0644\u0633\u0644\u0629","checkout.title":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","checkout.contact":"\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0627\u062a\u0635\u0627\u0644","checkout.name":"\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644","checkout.phone":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641","checkout.delivery_info":"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.address":"\u0627\u0644\u0639\u0646\u0648\u0627\u0646","checkout.building":"\u0627\u0644\u0645\u0628\u0646\u0649","checkout.floor":"\u0627\u0644\u0637\u0627\u0628\u0642","checkout.notes":"\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.pickup_info":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645","checkout.branch":"\u0641\u0631\u0639 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645","checkout.table_info":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0637\u0639\u0627\u0645 \u0628\u0627\u0644\u0645\u062d\u0644","checkout.table":"\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629","checkout.payment":"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639","checkout.pay_cash":"\u0646\u0642\u062f\u0627\u064b \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.pay_card":"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.place_order":"\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628","checkout.whatsapp":"\u0627\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628","checkout.success_title":"\u062a\u0645 \u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628!","checkout.success_text":"\u062a\u0645 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643.","checkout.back_to_menu":"\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629","more.info":"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u0645\u0637\u0639\u0645","more.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644","more.branches":"\u0627\u0644\u0641\u0631\u0648\u0639","more.contact":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627","more.share":"\u0645\u0634\u0627\u0631\u0643\u0629","more.about":"\u0645\u0646 \u0646\u062d\u0646","more.feedback":"\u062a\u0642\u064a\u064a\u0645","info.title":"\u0639\u0646 \u0627\u0644\u0645\u0637\u0639\u0645","info.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644","info.contact":"\u0627\u0644\u0627\u062a\u0635\u0627\u0644","info.branches":"\u0641\u0631\u0648\u0639\u0646\u0627","info.allergy_title":"\u062a\u0646\u0628\u064a\u0647 \u0627\u0644\u062d\u0633\u0627\u0633\u064a\u0629","info.allergy_text":"\u0645\u0637\u0628\u062e\u0646\u0627 \u064a\u062a\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0645\u0648\u0627\u062f \u0627\u0644\u0645\u0633\u0628\u0628\u0629 \u0644\u0644\u062d\u0633\u0627\u0633\u064a\u0629 \u0628\u0645\u0627 \u0641\u064a\u0647\u0627 \u0627\u0644\u0645\u0643\u0633\u0631\u0627\u062a \u0648\u0627\u0644\u0623\u0644\u0628\u0627\u0646 \u0648\u0627\u0644\u063a\u0644\u0648\u062a\u064a\u0646 \u0648\u0627\u0644\u0633\u0645\u0633\u0645 \u0648\u0627\u0644\u0628\u064a\u0636. \u064a\u0631\u062c\u0649 \u0625\u0628\u0644\u0627\u063a \u0627\u0644\u0637\u0627\u0642\u0645 \u0628\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.","branch.title":"\u0627\u062e\u062a\u0631 \u0627\u0644\u0641\u0631\u0639","recently.title":"\u0634\u0648\u0647\u062f \u0645\u0624\u062e\u0631\u0627\u064b","footer.contact":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627","footer.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644",items:"\u0639\u0646\u0627\u0635\u0631",item:"\u0639\u0646\u0635\u0631"}},Q=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=X[t]&&X[t][e]||e;return o&&Object.entries(o).forEach((e=>{let[t,o]=e;r=r.replace(`{${t}}`,o)})),r},J=d.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin-bottom: var(--sp-4);
  overflow: hidden;
`,Z=d.Ay.div`
  display: flex;
  gap: var(--sp-2);
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
  &::-webkit-scrollbar { display: none; }
`,G=d.Ay.button`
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
`,ee=d.Ay.button`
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
`,te=d.Ay.div`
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
`,oe=d.Ay.button`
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
`,re=d.Ay.div`
  position: relative;
`,ie=[{key:"all",i18nKey:"filter.all"},{key:"best_seller",i18nKey:"filter.best_seller"},{key:"new",i18nKey:"filter.new"},{key:"offers",i18nKey:"filter.offers"},{key:"popular",i18nKey:"filter.popular"}],ne=[{key:"recommended",i18nKey:"sort.recommended"},{key:"popular",i18nKey:"sort.popular"},{key:"price_low",i18nKey:"sort.price_low"},{key:"price_high",i18nKey:"sort.price_high"},{key:"newest",i18nKey:"sort.newest"}];function ae(e){let{activeFilter:t,onFilterChange:o,sortBy:i,onSortChange:n,activeLanguage:a}=e;const[l,s]=(0,r.useState)(!1),d=(0,r.useRef)(null);return(0,r.useEffect)((()=>{const e=e=>{d.current&&!d.current.contains(e.target)&&s(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)}),[]),(0,I.jsxs)(J,{children:[(0,I.jsx)(Z,{children:ie.map((e=>(0,I.jsx)(G,{$active:t===e.key,onClick:()=>o(e.key),children:Q(e.i18nKey,a)},e.key)))}),(0,I.jsxs)(re,{ref:d,children:[(0,I.jsxs)(ee,{onClick:()=>s(!l),children:[(0,I.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,I.jsx)("path",{d:"M3 6h18M6 12h12M9 18h6"})}),(0,I.jsx)("span",{children:Q("sort.label",a)})]}),l&&(0,I.jsx)(te,{children:ne.map((e=>(0,I.jsxs)(oe,{$active:i===e.key,onClick:()=>{n(e.key),s(!1)},children:[(0,I.jsx)("span",{children:Q(e.i18nKey,a)}),i===e.key&&(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("polyline",{points:"20 6 9 17 4 12"})})]},e.key)))})]})]})}var le=o(2200),se=o(18907);const de=d.Ay.div`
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
`,ce=d.Ay.div`
  background: var(--c-surface-alt);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  ${e=>e.$vertical?"\n    width: 100%;\n    height: 0;\n    padding-bottom: 75%;\n  ":"\n    width: 110px;\n    min-height: 110px;\n  "}
`,pe=d.Ay.div`
  ${e=>e.$vertical?"position: absolute; inset: 0;":"width: 100%; height: 100%;"}
  display: flex;
  align-items: center;
  justify-content: center;
  img { width: 100%; height: 100%; object-fit: cover; }
`,he=d.Ay.div`
  position: absolute;
  top: var(--sp-2);
  inset-inline-start: var(--sp-2);
  display: flex;
  flex-direction: column;
  gap: 3px;
  z-index: 1;
`,ue=d.Ay.span`
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 6px;
  border-radius: 3px;
  line-height: 1.3;
  color: #fff;
  background: ${e=>"best_seller"===e.$type?"var(--c-accent)":"new"===e.$type?"var(--c-primary)":"offer"===e.$type?"var(--c-sale)":"var(--c-text-3)"};
`,xe=d.Ay.div`
  flex: 1;
  min-width: 0;
  padding: var(--sp-3);
  display: flex;
  flex-direction: column;
`,me=d.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  line-height: 1.3;
  margin-bottom: var(--sp-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,fe=d.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
  line-height: 1.4;
  margin-bottom: var(--sp-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`,ge=d.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  margin-top: auto;
`,ve=d.Ay.div`
  display: flex;
  align-items: baseline;
  gap: var(--sp-1);
  flex-wrap: wrap;
`,ye=d.Ay.span`
  font-weight: 700;
  font-size: var(--text-sm);
  ${e=>e.$sale&&"color: var(--c-sale);"}
`,be=d.Ay.span`
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--c-text-3);
  text-decoration: line-through;
`,we=d.Ay.span`
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,je=d.Ay.button`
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
`,Ce=d.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-error);
  font-weight: 500;
`,ke=d.Ay.span`
  font-size: 9px;
  color: var(--c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Ae=d.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,$e=d.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
`,ze=d.Ay.div`
  position: absolute;
  bottom: 0;
  inset-inline: 0;
  height: 2px;
  background: var(--c-accent);
  opacity: 0;
  transition: opacity var(--dur-normal);
`;function _e(e){let{product:t,activeLanguage:o,currency:i,onProductClick:n,onQuickAdd:a,layout:l="horizontal"}=e;const s=o||"en",d="ar"===s&&t.ar_name||t.en_name,c="ar"===s&&t.ar_description||t.en_description,p=(0,le.Q)(i),h="vertical"===l,u=(0,r.useMemo)((()=>{if(!t.form_json)return!1;try{const e="string"===typeof t.form_json?JSON.parse(t.form_json):t.form_json;return e&&(Array.isArray(e)&&e.length>0||e.groups&&e.groups.length>0)}catch{return!1}}),[t.form_json]),x=(0,P.xp)(t),m=!x&&(t.out_of_stock||t.hide),f=t.discount&&t.discount>0,g=parseFloat(t.en_price)||0,v=f?g*(1-t.discount/100):g,b=(0,r.useMemo)((()=>{var e;return(null===(e=t.images)||void 0===e?void 0:e.length)>0?(0,y.V)(t.images[0].url):t.new_cover_id_url?(0,y.V)(t.new_cover_id_url):null}),[t]),w=(0,r.useMemo)((()=>{if(!t.macros)return null;try{const e="string"===typeof t.macros?JSON.parse(t.macros):t.macros;return(null===e||void 0===e?void 0:e.calories)||(null===e||void 0===e?void 0:e.cal)||null}catch{return null}}),[t.macros]),j=[];x&&j.push({type:"coming_soon",label:(0,P.YO)(s)}),t.is_best_seller&&j.push({type:"best_seller",label:Q("product.best_seller",s)}),t.new&&j.push({type:"new",label:Q("product.new_badge",s)}),f&&j.push({type:"offer",label:Q("product.offer_badge",s)});return(0,I.jsxs)(de,{$vertical:h,$unavailable:m,onClick:()=>{m||null===n||void 0===n||n(t)},children:[(0,I.jsxs)(ce,{$vertical:h,children:[(0,I.jsx)(pe,{$vertical:h,children:b?(0,I.jsx)("img",{src:b,alt:d,loading:"lazy"}):(0,I.jsx)("span",{children:"\ud83c\udf7d\ufe0f"})}),j.length>0&&(0,I.jsx)(he,{children:j.map((e=>(0,I.jsx)(ue,{$type:e.type,children:e.label},e.type)))})]}),(0,I.jsxs)(xe,{children:[(0,I.jsx)(me,{children:d}),(0,I.jsx)(fe,{children:c}),(0,I.jsxs)(ge,{children:[(0,I.jsxs)("div",{children:[(0,I.jsxs)(ve,{children:[u&&(0,I.jsx)(we,{children:Q("product.from",s)}),f&&(0,I.jsxs)(be,{children:[p,(0,se.T)(g)]}),(0,I.jsxs)(ye,{$sale:f,children:[p,(0,se.T)(f?v:g)]})]}),(0,I.jsxs)($e,{children:[u&&(0,I.jsx)(ke,{children:Q("product.customize",s)}),w&&(0,I.jsxs)(Ae,{children:[w," ",Q("product.cal",s)]})]})]}),x?(0,I.jsx)(Ce,{children:(0,P.YO)(s)}):m?(0,I.jsx)(Ce,{children:Q("product.unavailable",s)}):(0,I.jsx)(je,{onClick:e=>{e.stopPropagation(),u?null===n||void 0===n||n(t):null===a||void 0===a||a(t,e)},"aria-label":Q("product.add",s),children:(0,I.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("path",{d:"M12 5v14M5 12h14"})})})]})]}),(0,I.jsx)(ze,{className:"accent-line"})]})}const Te=d.Ay.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 90;
  background: var(--c-surface);
  border-top: 1px solid var(--c-border);
  height: var(--bnav-h);
  padding-bottom: var(--safe-bottom);
  display: flex;
  @media (min-width: 768px) { display: none; }
`,Se=d.Ay.button`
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
`,Le=d.Ay.span`
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
`,Ee=d.Ay.span`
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
`,Ne={home:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),(0,I.jsx)("polyline",{points:"9 22 9 12 15 12 15 22"})]}),menu:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),(0,I.jsx)("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),(0,I.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),(0,I.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"})]}),search:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]}),cart:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"}),(0,I.jsx)("path",{d:"M16 10a4 4 0 01-8 0"})]}),more:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"1"}),(0,I.jsx)("circle",{cx:"19",cy:"12",r:"1"}),(0,I.jsx)("circle",{cx:"5",cy:"12",r:"1"})]})},Fe=["home","menu","search","cart","more"];function Ie(e){let{activeTab:t,onTabChange:o,cartCount:r=0,activeLanguage:i="en"}=e;return(0,I.jsx)(Te,{"aria-label":"Navigation",children:Fe.map((e=>(0,I.jsxs)(Se,{$active:t===e,onClick:()=>o(e),"aria-label":Q(`nav.${e}`,i),children:[Ne[e],(0,I.jsx)(Le,{children:Q(`nav.${e}`,i)}),"cart"===e&&r>0&&(0,I.jsx)(Ee,{children:r})]},e)))})}const Me=d.Ay.div`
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
`,Pe=d.Ay.button`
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
`,Be=d.Ay.span`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
`,De=d.Ay.span`
  width: 24px;
  height: 24px;
  border-radius: var(--r-full);
  background: rgba(255,255,255,0.2);
  font-size: var(--text-xs);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`,Re=d.Ay.span`
  font-size: var(--text-base);
  font-weight: 700;
`,Ue=d.Ay.span`
  font-size: var(--text-base);
  font-weight: 700;
`;function We(e){let{cartCount:t,cartTotal:o,currency:r,onViewCart:i,activeLanguage:n}=e;const a=(0,le.Q)(r);return(0,I.jsx)(Me,{$show:t>0,children:(0,I.jsxs)(Pe,{onClick:i,children:[(0,I.jsxs)(Be,{children:[(0,I.jsx)(De,{children:t}),(0,I.jsx)(Re,{children:Q("cart.view",n)})]}),(0,I.jsxs)(Ue,{children:[a,null===o||void 0===o?void 0:o.toFixed(2)]})]})})}const qe=d.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  background: var(--c-surface);
  display: ${e=>e.$show?"flex":"none"};
  flex-direction: column;
`,Oe=d.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--c-border);
`,Ye=d.Ay.div`
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  svg { position: absolute; inset-inline-start: var(--sp-3); color: var(--c-text-3); pointer-events: none; }
`,Ve=d.Ay.input`
  width: 100%;
  height: 40px;
  padding: 0 var(--sp-8) 0 var(--sp-10);
  border: 1px solid var(--c-border);
  border-radius: var(--r-full);
  background: var(--c-bg);
  font-size: var(--text-base);
  font-family: inherit;
  &:focus { outline: none; border-color: var(--c-accent); background: var(--c-surface); }
`,He=d.Ay.button`
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--c-accent);
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
`,Ke=d.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--sp-4);
`,Xe=d.Ay.div`
  display: flex;
  gap: var(--sp-3);
  align-items: center;
  padding: var(--sp-3) 0;
  border-bottom: 1px solid var(--c-border-light);
  cursor: pointer;
  &:last-child { border: none; }
`,Qe=d.Ay.div`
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
`,Je=d.Ay.div`
  flex: 1;
  min-width: 0;
`,Ze=d.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
`,Ge=d.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,et=d.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  white-space: nowrap;
`,tt=d.Ay.div`
  text-align: center;
  padding: var(--sp-12) 0;
  color: var(--c-text-3);
`,ot=d.Ay.div`
  font-size: 2rem;
  margin-bottom: var(--sp-3);
`;function rt(e){let{show:t,onClose:o,categories:i,activeLanguage:n,currency:a,onProductClick:l}=e;const[s,d]=(0,r.useState)(""),c=(0,r.useRef)(null),p=n||"en",h=(0,le.Q)(a);(0,r.useEffect)((()=>{t&&c.current&&setTimeout((()=>{var e;return null===(e=c.current)||void 0===e?void 0:e.focus()}),100),t||d("")}),[t]);const u=(i||[]).flatMap((e=>(e.products||[]).filter((e=>!e.hide)).map((t=>({...t,categoryName:"ar"===p?e.ar_category:e.en_category}))))),x=s.trim().length>0?u.filter((e=>{const t="ar"===p&&e.ar_name||e.en_name,o="ar"===p&&e.ar_description||e.en_description,r=s.toLowerCase();return(null===t||void 0===t?void 0:t.toLowerCase().includes(r))||(null===o||void 0===o?void 0:o.toLowerCase().includes(r))})):[];return(0,I.jsxs)(qe,{$show:t,children:[(0,I.jsxs)(Oe,{children:[(0,I.jsxs)(Ye,{children:[(0,I.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]}),(0,I.jsx)(Ve,{ref:c,type:"search",placeholder:Q("search.placeholder",p),value:s,onChange:e=>d(e.target.value)})]}),(0,I.jsx)(He,{onClick:o,children:Q("search.cancel",p)})]}),(0,I.jsx)(Ke,{children:0===s.trim().length?null:0===x.length?(0,I.jsxs)(tt,{children:[(0,I.jsx)(ot,{children:"\ud83d\udd0d"}),(0,I.jsx)("div",{style:{fontWeight:600,marginBottom:4},children:Q("search.no_results",p)}),(0,I.jsx)("div",{style:{fontSize:"var(--text-sm)"},children:Q("search.no_results_sub",p)})]}):x.map((e=>{var t,r;const i="ar"===p&&e.ar_name||e.en_name,n=null!==(t=e.images)&&void 0!==t&&null!==(r=t[0])&&void 0!==r&&r.url?(0,y.V)(e.images[0].url):null,a=parseFloat(e.en_price)||0;return(0,I.jsxs)(Xe,{onClick:()=>{l(e),o()},children:[(0,I.jsx)(Qe,{children:n?(0,I.jsx)("img",{src:n,alt:""}):(0,I.jsx)("span",{children:"\ud83c\udf7d\ufe0f"})}),(0,I.jsxs)(Je,{children:[(0,I.jsx)(Ze,{children:i}),(0,I.jsx)(Ge,{children:e.categoryName})]}),(0,I.jsxs)(et,{children:[h,(0,se.T)(a)]})]},e.id)}))})]})}const it=d.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,nt=d.Ay.div`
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
`,at=d.Ay.div`
  display: flex;
  justify-content: center;
  padding: var(--sp-3) 0 var(--sp-1);
  span {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: var(--c-border);
  }
`,lt=d.Ay.div`
  padding: var(--sp-2) var(--sp-4) var(--sp-6);
`,st=d.Ay.button`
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
`,dt=[{key:"info",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,I.jsx)("path",{d:"M12 16v-4M12 8h.01"})]})},{key:"hours",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,I.jsx)("polyline",{points:"12 6 12 12 16 14"})]})},{key:"branches",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"}),(0,I.jsx)("circle",{cx:"12",cy:"10",r:"3"})]})},{key:"contact",icon:(0,I.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,I.jsx)("path",{d:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"})})},{key:"about",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"}),(0,I.jsx)("circle",{cx:"9",cy:"7",r:"4"}),(0,I.jsx)("path",{d:"M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"})]})},{key:"share",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"18",cy:"5",r:"3"}),(0,I.jsx)("circle",{cx:"6",cy:"12",r:"3"}),(0,I.jsx)("circle",{cx:"18",cy:"19",r:"3"}),(0,I.jsx)("line",{x1:"8.59",y1:"13.51",x2:"15.42",y2:"17.49"}),(0,I.jsx)("line",{x1:"15.41",y1:"6.51",x2:"8.59",y2:"10.49"})]})},{key:"feedback",icon:(0,I.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,I.jsx)("path",{d:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"})})}];function ct(e){let{show:t,onClose:o,onAction:r,activeLanguage:i}=e;const n=i||"en";return(0,I.jsxs)(it,{$show:t,children:[(0,I.jsx)(g,{onClick:o}),(0,I.jsxs)(nt,{children:[(0,I.jsx)(at,{children:(0,I.jsx)("span",{})}),(0,I.jsx)(lt,{children:dt.map((e=>(0,I.jsxs)(st,{onClick:()=>{r(e.key),o()},children:[e.icon,(0,I.jsx)("span",{children:Q(`more.${e.key}`,n)})]},e.key)))})]})]})}const pt=d.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,ht=d.Ay.div`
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
`,ut=d.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--sp-4);
  border-bottom: 1px solid var(--c-border-light);
`,xt=d.Ay.h3`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 700;
  [dir="rtl"] & { font-family: var(--font-ar); }
`,mt=d.Ay.button`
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
`,ft=d.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--sp-4);
`,gt=d.Ay.div`
  margin-bottom: var(--sp-5);
  &:last-child { margin-bottom: 0; }
`,vt=d.Ay.h4`
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--c-text-3);
  margin-bottom: var(--sp-3);
`,yt=d.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: var(--sp-2);
  padding: var(--sp-2) 0;
  font-size: var(--text-sm);
  color: var(--c-text-2);
  svg { width: 16px; height: 16px; color: var(--c-text-3); flex-shrink: 0; margin-top: 2px; }
`,bt=d.Ay.div`
  padding: var(--sp-3);
  border: 1px solid var(--c-border-light);
  border-radius: var(--r-md);
  margin-bottom: var(--sp-2);
`,wt=d.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  margin-bottom: var(--sp-1);
`,jt=d.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,Ct=d.Ay.div`
  padding: var(--sp-3);
  background: var(--c-warning-light);
  border-radius: var(--r-md);
  font-size: var(--text-sm);
  color: var(--c-warning);
  line-height: 1.5;
`;function kt(e){var t;let{show:o,onClose:r,restaurant:i,activeLanguage:n}=e;const a=n||"en";if(!i)return null;const l=i.branches||[],s=i.workingHours||[],d=(null===(t=l[0])||void 0===t?void 0:t.phone_number)||"";return(0,I.jsxs)(pt,{$show:o,children:[(0,I.jsx)(g,{onClick:r}),(0,I.jsxs)(ht,{children:[(0,I.jsxs)(ut,{children:[(0,I.jsx)(xt,{children:Q("info.title",a)}),(0,I.jsx)(mt,{onClick:r,"aria-label":"Close",children:(0,I.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),(0,I.jsxs)(ft,{children:[s.length>0&&(0,I.jsxs)(gt,{children:[(0,I.jsx)(vt,{children:Q("info.hours",a)}),s.map(((e,t)=>{return(0,I.jsxs)(yt,{children:[(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,I.jsx)("polyline",{points:"12 6 12 12 16 14"})]}),(0,I.jsxs)("div",{children:[(0,I.jsx)("div",{style:{fontWeight:500},children:(o=e.days,o?o.split(",").map((e=>e.trim().charAt(0).toUpperCase()+e.trim().slice(1))).join(", "):"")}),(0,I.jsxs)("div",{style:{color:"var(--c-text-3)"},children:[e.start_time," - ",e.end_time]})]})]},t);var o}))]}),d&&(0,I.jsxs)(gt,{children:[(0,I.jsx)(vt,{children:Q("info.contact",a)}),(0,I.jsxs)(yt,{children:[(0,I.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,I.jsx)("path",{d:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"})}),(0,I.jsx)("a",{href:`tel:${d}`,style:{color:"var(--c-accent)"},children:d})]})]}),l.length>0&&(0,I.jsxs)(gt,{children:[(0,I.jsx)(vt,{children:Q("info.branches",a)}),l.map((e=>(0,I.jsxs)(bt,{children:[(0,I.jsx)(wt,{children:"ar"===a?e.ar_name||e.en_name||e.name:e.en_name||e.name}),e.address&&(0,I.jsx)(jt,{children:e.address})]},e.id)))]}),(0,I.jsxs)(gt,{children:[(0,I.jsx)(vt,{children:Q("info.allergy_title",a)}),(0,I.jsx)(Ct,{children:Q("info.allergy_text",a)})]})]})]})]})}const At=d.Ay.section`
  padding: var(--sp-5) 0;
`,$t=d.Ay.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,zt=d.Ay.h2`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--c-text);
  margin-bottom: var(--sp-3);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,_t=d.Ay.div`
  display: flex;
  gap: var(--sp-3);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding-bottom: var(--sp-2);
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`,Tt=d.Ay.div`
  flex: 0 0 280px;
  scroll-snap-align: start;
  border-radius: var(--r-lg);
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform var(--dur-normal) var(--ease-out);
  &:hover { transform: translateY(-2px); }
`,St=d.Ay.div`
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
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%);
  }
`,Lt=d.Ay.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--sp-4);
  color: #fff;
  z-index: 1;
`,Et=d.Ay.div`
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: 700;
  line-height: 1.2;
  text-shadow: 0 1px 3px rgba(0,0,0,0.3);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,Nt=d.Ay.div`
  font-size: var(--text-xs);
  opacity: 0.9;
  margin-top: 2px;
`;function Ft(e){let{sliderImages:t,activeLanguage:o}=e;const r=o||"en";return t&&0!==t.length?(0,I.jsx)(At,{"aria-label":"Promotions",children:(0,I.jsxs)($t,{children:[(0,I.jsx)(zt,{children:Q("promos.title",r)}),(0,I.jsx)(_t,{children:t.map(((e,t)=>{const o=e.url||e.image_url,i="ar"===r?e.ar_title||e.en_title:e.en_title||"",n="ar"===r?e.ar_subtitle||e.en_subtitle:e.en_subtitle||"";return(0,I.jsxs)(Tt,{children:[(0,I.jsx)(St,{children:o&&(0,I.jsx)("img",{src:(0,y.V)(o),alt:i||"",loading:"lazy"})}),(i||n)&&(0,I.jsxs)(Lt,{children:[i&&(0,I.jsx)(Et,{children:i}),n&&(0,I.jsx)(Nt,{children:n})]})]},e.id||t)}))})]})}):null}var It=o(71481);const Mt=d.Ay.footer`
  width: 100%;
  padding: 40px 16px 20px;
  margin-top: auto;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.footerSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#1a1a1a"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.footerTextColor)||"#fff"}};
  direction: ${e=>e.$rtl?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 48px 24px 24px;
  }
`,Pt=d.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,Bt=d.Ay.div`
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
`,Dt=d.Ay.div`
  text-align: start;
`,Rt=d.Ay.span`
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: inherit;
  display: inline-block;
`,Ut=d.Ay.img`
  max-width: 140px;
  max-height: 56px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
`,Wt=d.Ay.span`
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,qt=d.Ay.p`
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.7;
  margin: 12px 0 0 0;
  text-align: start;
`,Ot=d.Ay.div`
  text-align: start;
`,Yt=d.Ay.h4`
  font-size: 18px;
  font-weight: 600;
  color: inherit;
  margin: 0 0 16px 0;
  text-align: start;
`,Vt=d.Ay.a`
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
`,Ht=d.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 24px;
`,Kt=d.Ay.div`
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  &:last-child {
    border-bottom: none;
  }
`,Xt=d.Ay.div`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: inherit;
`,Qt=d.Ay.div`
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
`,Jt=d.Ay.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
`,Zt=d.Ay.p`
  font-size: 14px;
  opacity: 0.7;
  margin: 0 0 8px 0;
  line-height: 1.5;
  text-align: start;
  &:last-child {
    margin-bottom: 0;
  }
`,Gt=d.Ay.div`
  display: flex;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
`,eo=d.Ay.a`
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
`,to=d.Ay.div`
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
`,oo=d.Ay.p`
  font-size: 12px;
  opacity: 0.5;
  margin: 0;
`,ro="https://storage.googleapis.com/menugic-images/",io=e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,I.jsx)(It.iYk,{}):t.includes("instagram")?(0,I.jsx)(It.ao$,{}):t.includes("tiktok")?(0,I.jsx)(It.kkU,{}):t.includes("whatsapp")?(0,I.jsx)(It.EcP,{}):(0,I.jsx)(It.f35,{})},no=e=>e?e.replace(/\s/g,""):"";function ao(e){var t;let{restaurant:o,restaurantName:r,activeLanguage:i,onExploreClick:n}=e;const a=(null===o||void 0===o?void 0:o.branches)||[],l=(null===o||void 0===o?void 0:o.socialMedia)||[],s="ar"===i;return(0,I.jsx)(Mt,{$rtl:s,children:(0,I.jsxs)(Pt,{children:[(0,I.jsxs)(Bt,{children:[(0,I.jsxs)(Dt,{children:[null!==o&&void 0!==o&&o.logoURL?(0,I.jsx)(Ut,{src:`${ro}${o.logoURL}`,alt:(null===o||void 0===o?void 0:o.name)||r}):(0,I.jsx)(Rt,{children:((null===o||void 0===o?void 0:o.name)||r||"").length>0?(0,I.jsxs)(I.Fragment,{children:[((null===o||void 0===o?void 0:o.name)||r).slice(0,1),(0,I.jsx)(Wt,{children:((null===o||void 0===o?void 0:o.name)||r).slice(1)})]}):(0,I.jsx)(Wt,{children:r})}),(0,I.jsx)(qt,{children:s?(null===o||void 0===o?void 0:o.ar_slogan)||(null===o||void 0===o?void 0:o.en_slogan)||"\u0637\u0639\u0627\u0645 \u0630\u0648 \u062c\u0648\u062f\u0629\u060c \u0646\u0648\u0635\u0644\u0647 \u0625\u0644\u064a\u0643.":(null===o||void 0===o?void 0:o.en_slogan)||(null===o||void 0===o?void 0:o.ar_slogan)||"Quality food, delivered."})]}),(0,I.jsxs)(Ot,{children:[(0,I.jsx)(Yt,{children:s?"\u062a\u0633\u0648\u0642":"Shop"}),(0,I.jsx)(Vt,{as:"button",type:"button",onClick:()=>null===n||void 0===n?void 0:n(),children:s?"\u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a":"All Products"}),(0,I.jsx)(Vt,{as:"button",type:"button",onClick:()=>null===n||void 0===n?void 0:n(),children:s?"\u062a\u0635\u0641\u062d \u0627\u0644\u0641\u0626\u0627\u062a":"Browse Categories"})]}),(0,I.jsxs)(Ot,{children:[(0,I.jsx)(Yt,{children:s?a.length>1?"\u0627\u0644\u0641\u0631\u0648\u0639":"\u062a\u0648\u0627\u0635\u0644":a.length>1?"Branches":"Contact"}),a.length>0?(0,I.jsx)(Ht,{children:a.map((e=>(0,I.jsxs)(Kt,{children:[a.length>1&&(0,I.jsx)(Xt,{children:e.name||(s?"\u0641\u0631\u0639":"Branch")}),e.phone_number&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.Cab,{size:14})}),(0,I.jsx)("a",{href:`tel:${no(e.phone_number)}`,children:e.phone_number})]}),e.whatsapp_number&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.EcP,{size:14})}),(0,I.jsx)("a",{href:`https://wa.me/${no(e.whatsapp_number)}`,target:"_blank",rel:"noopener noreferrer",children:e.whatsapp_number})]}),(e.location||e.address)&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.vq8,{size:14})}),(0,I.jsx)("span",{children:e.location||e.address})]}),(e.mapLink||e.map_link)&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.vq8,{size:14})}),(0,I.jsx)("a",{href:(e.mapLink||e.map_link||"").startsWith("http")?e.mapLink||e.map_link:`https://${e.mapLink||e.map_link}`,target:"_blank",rel:"noopener noreferrer",children:s?"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629":"View on map"})]})]},e.id||e.name)))}):(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.Cab,{size:14})}),(0,I.jsx)("span",{children:s?"\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627":"Contact us"})]})]}),(0,I.jsxs)(Ot,{children:[(0,I.jsx)(Yt,{children:s?"\u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0639\u0645\u0644":"Working Hours"}),(null===o||void 0===o||null===(t=o.workingHours)||void 0===t?void 0:t.length)>0?o.workingHours.map(((e,t)=>{const o={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},r=e.days?e.days.split(",").map((e=>o[e.trim().toLowerCase()]||e.trim())).join(", "):"",i=String(e.start_time||"").slice(0,5),n=String(e.end_time||"").slice(0,5);return(0,I.jsxs)(Zt,{children:[r,": ",i," \u2013 ",n]},t)})):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Zt,{children:s?"\u0627\u0644\u0625\u062b\u0646\u064a\u0646 \u2013 \u0627\u0644\u062c\u0645\u0639\u0629: 9 \u0635 \u2013 8 \u0645":"Mon \u2013 Fri: 9AM \u2013 8PM"}),(0,I.jsx)(Zt,{children:s?"\u0627\u0644\u0633\u0628\u062a: 9 \u0635 \u2013 6 \u0645":"Saturday: 9AM \u2013 6PM"}),(0,I.jsx)(Zt,{children:s?"\u0627\u0644\u0623\u062d\u062f: 10 \u0635 \u2013 4 \u0645":"Sunday: 10AM \u2013 4PM"})]})]}),(0,I.jsxs)(Ot,{children:[(0,I.jsx)(Yt,{children:s?"\u062a\u0627\u0628\u0639\u0646\u0627":"Follow us"}),l.length>0?(0,I.jsx)(Gt,{children:l.slice(0,6).map(((e,t)=>{const o=e.link||e.url||"",r=o.startsWith("http")?o:`https://${o}`;return(0,I.jsx)(eo,{href:r,target:"_blank",rel:"noopener noreferrer",children:io(e.platform||e.name)},t)}))}):(0,I.jsx)(Zt,{style:{opacity:.7},children:s?"\u0644\u0627 \u062a\u0648\u062c\u062f \u0631\u0648\u0627\u0628\u0637":"No social links"})]})]}),(0,I.jsx)(to,{children:(0,I.jsxs)(oo,{children:["\xa9 ",(new Date).getFullYear()," Menugic. ",s?"\u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.":"All rights reserved."]})})]})})}var lo=o(10448),so=o(1901);const co=d.Ay.div`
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
`,po=((0,d.Ay)(lo.WQq)`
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

`,d.Ay.div`
width: 90%;
display: flex;
flex-direction: column;
`,d.Ay.div`
font-size: 25px;
font-weight:600;
margin-top:40px;
color: ${e=>e.theme.popupTextColor};

`,d.Ay.div`
height: 0.25px;
width: 100%;
background-color: ${e=>e.theme.popupTextColor};
opacity: 0.1;
margin-top:10px;

`,d.Ay.div`
max-height: 35vh;
width: 100%;
overflow: scroll;
margin-top: 20px;

`,d.Ay.div`
height: 35vh;
width: 100%;
display: flex;
justify-content: center;
align-items: center;
color:${e=>e.theme.popupTextColor};
font-size: 18px;
`);d.Ay.div`
width: 100%;
display: flex;
flex-direction: row;
height: 11vh;
margin-top: 1vh;
position: relative;

`,d.Ay.div`
flex: 1;
display: flex;
justify-content: center;
`,d.Ay.img`
width: 70%;
height: 100%;
object-fit: cover;
border-radius: 3px;
`,d.Ay.div`
flex: 1;
display: flex;
flex-direction: column;
gap:2px;
`,d.Ay.div`
flex: 1;
display: flex;
align-items: flex-end;
justify-content: flex-end;


`,d.Ay.div`
width: 50%;
display: flex;
flex-direction: row;
height: 20px;
background-color:${e=>e.theme.mainColor};
color:${e=>e.theme.popupbackgroundColor};
border-radius: 20px;
margin-right: 20px;
margin-bottom: 10px;

`,d.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,d.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,d.Ay.div`
display: flex;
align-items: center;
justify-content: center;
flex:1;
font-size: 11px;

`,d.Ay.span`
font-size: 13px;
font-weight: 500;
color:${e=>e.theme.popupTextColor};

`,d.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;


`,d.Ay.span`
color:${e=>e.theme.popupTextColor};
font-size: 13px;
margin-top: 30px;


`,d.Ay.button`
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

`,(0,d.Ay)(so.pS_)`
font-size: 15px;
position: absolute;
top: 0px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`;var ho=o(11222),uo=o(86001),xo=o(29334),mo=o(81132),fo=o(70268),go=o(67059),vo=o(81926),yo=o(3454),bo=o(7966);const wo=d.i7`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
`,jo=d.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Co=d.Ay.div`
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
`,ko=d.Ay.div`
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
  animation: ${wo} 0.25s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`,Ao=d.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
`,$o=d.Ay.img`
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`,zo=d.Ay.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 2px;
`,_o=d.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,To=d.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
`,So=d.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  white-space: nowrap;
`,Lo=d.Ay.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}12`};
  padding: 3px 5px;
  border-radius: 20px;
`,Eo=d.Ay.button`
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
`,No=d.Ay.div`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  min-width: 20px;
  text-align: center;
`,Fo=d.Ay.button`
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
`,Io=d.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
`,Mo="\n  display: inline-flex;\n  align-items: center;\n  font-size: 10px;\n  font-weight: 600;\n  border-radius: 20px;\n  padding: 2px 8px;\n  line-height: 1.5;\n  white-space: nowrap;\n",Po=d.Ay.span`
  ${Mo}
  border: 1px solid ${e=>`${e.theme.popupTextColor||"#1a1a1a"}50`};
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  background: transparent;
`,Bo=d.Ay.span`
  ${Mo}
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}18`};
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}35`};
`,Do=d.Ay.span`
  ${Mo}
  background: transparent;
  color: ${e=>e.theme.popupTextColor||"#999"};
  border: 1px dashed ${e=>`${e.theme.popupTextColor||"#999"}40`};
  opacity: 0.65;
  text-decoration: line-through;
`,Ro=d.Ay.div`
  font-size: 10px;
  font-style: italic;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.7;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Uo=d.Ay.div`
  font-size: 10px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.75;
  line-height: 1.5;
`,Wo=d.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  background: ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}10`};
  border-radius: 12px;
  border: 1px solid ${e=>`${e.theme.mainColor||e.theme.maincolor||"#007bff"}30`};
  margin-top: 4px;
`,qo=d.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,Oo=d.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#1a1a1a"};
  opacity: 0.75;
`,Yo=d.Ay.div`
  font-size: 16px;
  font-weight: 800;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
`,Vo=d.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#999"};
  opacity: 0.6;
  text-align: center;
`;var Ho=o(50074);const Ko=["Size:","\u0627\u0644\u062d\u062c\u0645:"],Xo=["Add ons:","\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062a:"],Qo=["Remove:","\u0628\u062f\u0648\u0646:"];function Jo(e){let{restaurant:t,activeLanguage:o}=e;const r=(0,l.wA)(),{restaurantName:n}=(0,a.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:n,c=(0,l.d4)((e=>e.cart[d]||[])),p=c.reduce(((e,t)=>e+t.price*t.quantity),0),h="ar"===o?"ar":"en",u=e=>{const t=(0,Ho.qh)(e,h);if(!t.length)return null;const{sizeLabel:o,addonLabels:r,removalLabels:i,legacyLines:n}=function(e){const t={sizeLabel:null,addonLabels:[],removalLabels:[],legacyLines:[]};let o=null;for(const r of e)"heading"===r.type?o=Ko.includes(r.text)?"size":Xo.includes(r.text)?"addons":Qo.includes(r.text)?"removals":"legacy":"size"===o?t.sizeLabel=r.text:"addons"===o?t.addonLabels.push(r.text):"removals"===o?t.removalLabels.push(r.text):t.legacyLines.push(r.text);return t}(t),a=o||r.length||i.length;return(0,I.jsxs)(I.Fragment,{children:[a&&(0,I.jsxs)(Io,{children:[o&&(0,I.jsx)(Po,{children:"ar"===h?`\u0627\u0644\u062d\u062c\u0645: ${o}`:`Size: ${o}`}),r.map((e=>(0,I.jsxs)(Bo,{children:["+ ",e]},e))),i.map((e=>(0,I.jsx)(Do,{children:e},e)))]}),n.map(((e,t)=>(0,I.jsx)(Uo,{children:e},t)))]})},x=(0,le.Q)(null===t||void 0===t?void 0:t.currency);if(0===c.length)return(0,I.jsx)(jo,{children:(0,I.jsx)(Vo,{children:"ar"===h?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"})});const m=e=>{var t;const o=null===(t=e.images)||void 0===t?void 0:t[0];return o&&o.url?(0,y.V)(o.url):""};return(0,I.jsx)(jo,{children:(0,I.jsxs)(Co,{children:[c.map((e=>{const t="ar"===h?e.ar_name:e.en_name,o=(0,se.T)(e.price*e.quantity,x);return(0,I.jsx)(ko,{children:(0,I.jsxs)(Ao,{children:[(0,I.jsx)($o,{src:m(e),alt:t}),(0,I.jsxs)(zo,{children:[(0,I.jsx)(_o,{title:t,children:t}),u(e),e.instruction&&(0,I.jsxs)(Ro,{children:["\ud83d\udcdd ",e.instruction]})]}),(0,I.jsxs)(To,{children:[(0,I.jsx)(So,{children:o}),(0,I.jsxs)(Lo,{children:[(0,I.jsx)(Eo,{onClick:()=>{return t=e.uniqueId,void((o=e.quantity)>1&&r((0,uo.v)(d,t,o-1)));var t,o},disabled:e.quantity<=1,"aria-label":"decrease quantity",children:"\u2212"}),(0,I.jsx)(No,{children:e.quantity}),(0,I.jsx)(Eo,{onClick:()=>{return t=e.uniqueId,o=e.quantity,r((0,uo.v)(d,t,o+1));var t,o},"aria-label":"increase quantity",children:"+"})]}),(0,I.jsx)(Fo,{onClick:()=>{return t=e.uniqueId,r((0,uo.dt)(d,t));var t},"aria-label":"remove item",children:(0,I.jsx)(It.qbC,{})})]})]})},e.uniqueId)})),(0,I.jsx)(i.o,{restaurant:t,activeLanguage:o}),(0,I.jsx)(Wo,{children:(0,I.jsxs)(qo,{children:[(0,I.jsx)(Oo,{children:"ar"===h?"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a":"Total"}),(0,I.jsx)(Yo,{children:(0,se.T)(p,x)})]})})]})})}var Zo=o(13491),Go=o(34304),er=o.n(Go);const tr=d.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`;d.Ay.div`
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

`,d.Ay.ul`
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

`,d.Ay.li`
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

`,d.Ay.span`

`,d.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`;function or(e){let{deliveryType:t,branches:o,selectedBranch:r,setSelectedBranch:i,setErrors:n,errors:a}=e;const l=(0,d.DP)(),s=(o||[]).map((e=>({value:e.id,label:e.name,branch:e,isDisabled:!e.has_delivery&&"Delivery"===t}))),c={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==a&&void 0!==a&&a.branch?"#ff4444":l.mainColor||l.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==a&&void 0!==a&&a.branch?"rgba(255, 68, 68, 0.1)":l.mainColor?`${l.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:l.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==a&&void 0!==a&&a.branch?"#ff4444":l.mainColor||l.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:l.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:l.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:l.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:l.categoryUnActive||"#ffffff",border:`1px solid ${l.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:t.isDisabled?"#999":l.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?l.categoryUnActive||"#ffffff":t.isFocused?l.popupbackgroundColor||"#f5f5f5":"transparent",cursor:t.isDisabled?"not-allowed":"pointer",display:"flex",justifyContent:"space-between"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,I.jsx)(tr,{children:(0,I.jsx)(Zo.Ay,{value:s.find((e=>{var t;return(null===(t=e.branch)||void 0===t?void 0:t.id)===(null===r||void 0===r?void 0:r.id)})),onChange:e=>{e&&!e.isDisabled&&(i(e.branch),n({...a,branch:""}))},options:s,placeholder:"Select Branch",isOptionDisabled:e=>e.isDisabled,styles:c,formatOptionLabel:e=>(0,I.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",width:"100%"},children:[(0,I.jsx)("span",{children:e.label}),e.isDisabled&&"Delivery"===t&&(0,I.jsx)("span",{style:{fontSize:12,color:"#999"},children:"No Delivery"})]}),menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})})}var rr=o(27320);const ir=d.Ay.div`
  position: relative;
  width: 100%;
  height: 50px;
  margin-top: 0;

`,nr=(d.Ay.div`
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

`,d.Ay.ul`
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

`,d.Ay.li`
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
`,d.Ay.span`
width: 90%;
`,d.Ay.span`
  border: solid ${e=>e.theme.popupTextColor||"#00112b"};
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${e=>e.open?"rotate(-135deg)":"rotate(45deg)"};
  margin-left: 10px;
  transition: transform 0.3s;

`,d.Ay.div`
height: 70px;
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgb(0,0,0,0.2);
`),ar=d.Ay.div`
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 100%;
`,lr=d.Ay.input`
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
`,sr=(0,d.Ay)(rr.Xj1)`
  font-size: 17px;
  position: absolute;
  right: 20px;
  color: ${e=>e.theme.mainColor};

`,dr=d.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;d.Ay.div`
height: 100px;
display: flex;
align-items: center;
justify-content: center;
`,d.Ay.div`
  border: 3px solid ${e=>e.theme.popupbackgroundColor};
  border-left-color:${e=>e.theme.popupTextColor};; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${dr} 1s linear infinite; /* Apply animation */
`;var cr=o(89993);function pr(e){var t;let{selectedBranch:o,selectedRegion:i,onRegionChange:n,setErrors:a,errors:l,onRegionsChange:s}=e;const c=(0,d.DP)(),[p,h]=(0,r.useState)(!1),[u,x]=(0,r.useState)(""),{response:m,isLoading:f}=(0,cr.w)({branch_id:o.id,onSuccess:()=>{}});(0,r.useEffect)((()=>{var e;f||s((null===m||void 0===m||null===(e=m.data)||void 0===e?void 0:e.regions)||[])}),[f,m,s]),(0,r.useEffect)((()=>{n("")}),[o,n]);const g=((null===m||void 0===m||null===(t=m.data)||void 0===t?void 0:t.regions)||[]).map((e=>({value:e.region_name,label:e.region_name}))),v=g.filter((e=>e.label.toLowerCase().includes(u.toLowerCase()))),y={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:null!==l&&void 0!==l&&l.region?"#ff4444":c.mainColor||c.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(null!==l&&void 0!==l&&l.region?"rgba(255, 68, 68, 0.1)":c.mainColor?`${c.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:c.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:null!==l&&void 0!==l&&l.region?"#ff4444":c.mainColor||c.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:c.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:c.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:c.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:c.categoryUnActive||"#ffffff",border:`1px solid ${c.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:c.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?c.categoryUnActive||"#ffffff":t.isFocused?c.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return!f&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(ir,{children:(0,I.jsx)(Zo.Ay,{value:g.find((e=>e.value===i)),onMenuOpen:()=>h(!0),onMenuClose:()=>h(!1),onChange:e=>{n((null===e||void 0===e?void 0:e.value)||""),x(""),a({...l,region:""})},options:v,placeholder:"Select Region",styles:y,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"})}),p&&(0,I.jsx)(nr,{children:(0,I.jsxs)(ar,{children:[(0,I.jsx)(lr,{placeholder:"Search",value:u,onChange:e=>{x(e.target.value)}}),(0,I.jsx)(sr,{})]})})]})}const hr=d.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ur=d.Ay.div`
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
`,xr=d.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,mr=d.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,fr=(d.Ay.select`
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
`,d.Ay.span`
  color: #ff4444;
  font-size: 12px;
  margin-top: 5px;
  display: block;
`);function gr(e){var t,o;let{formData:r,updateFormData:i,restaurant:n,errors:a,setErrors:l}=e;const s=(0,d.DP)();let c={};try{c=JSON.parse((null===n||void 0===n?void 0:n.features)||"{}")}catch(u){c={}}const p=[c.delivery_order&&{value:"Delivery",label:"Delivery"},c.takeaway_order&&{value:"TakeAway",label:"Take Away"},c.dinein_order&&{value:"DineIn",label:"Dine In"}].filter(Boolean),h={control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:a.deliveryType?"#ff4444":s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(a.deliveryType?"rgba(255, 68, 68, 0.1)":s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:a.deliveryType?"#ff4444":s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})};return(0,I.jsxs)(hr,{children:[(0,I.jsx)(xr,{children:"Select Order Type"}),(0,I.jsx)(mr,{children:"Choose how you would like to receive your order"}),(0,I.jsxs)(ur,{children:[(0,I.jsx)(Zo.Ay,{value:p.find((e=>e.value===r.deliveryType)),onChange:e=>{var t;i({deliveryType:(null===e||void 0===e?void 0:e.value)||"",selectedBranch:(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t[0])||null,selectedRegion:""}),l({})},options:p,placeholder:"Select Order Type",isSearchable:!1,styles:h,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed"}),a.deliveryType&&(0,I.jsx)(fr,{children:a.deliveryType})]}),(null===n||void 0===n||null===(t=n.branches)||void 0===t?void 0:t.length)>1&&!(()=>{var e;return null===n||void 0===n||null===(e=n.branches)||void 0===e?void 0:e.some((e=>e.is_online))})()&&(0,I.jsxs)(ur,{children:[(0,I.jsx)(or,{deliveryType:r.deliveryType,branches:null===n||void 0===n?void 0:n.branches,selectedBranch:r.selectedBranch,setSelectedBranch:e=>i({selectedBranch:e,selectedRegion:""}),setErrors:l,errors:a}),a.branch&&(0,I.jsx)(fr,{children:a.branch})]}),r.selectedBranch&&"Delivery"===r.deliveryType&&Array.isArray(r.regions)&&r.regions.length>0&&(0,I.jsxs)(ur,{children:[(0,I.jsx)(pr,{selectedRegion:r.selectedRegion,onRegionChange:e=>i({selectedRegion:e}),selectedBranch:1===(null===n||void 0===n||null===(o=n.branches)||void 0===o?void 0:o.length)?null===n||void 0===n?void 0:n.branches[0]:r.selectedBranch,setErrors:l,errors:a,onRegionsChange:e=>i({regions:e})}),a.region&&(0,I.jsx)(fr,{children:a.region})]})]})}var vr=o(16106);const yr=d.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,br=d.Ay.button`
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
`,wr=d.Ay.div`
  padding: 16px;
  background: ${e=>e.theme.categoryUnActive||"#f8f9fa"};
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  display: flex;
  flex-direction: column;
  gap: 8px;
`,jr=d.Ay.div`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,Cr=d.Ay.div`
  font-size: 14px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  word-break: break-all;
`,kr=d.Ay.a`
  font-size: 14px;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-decoration: none;
  font-weight: 600;
  margin-top: 4px;
  display: inline-block;

  &:hover {
    text-decoration: underline;
  }
`,Ar=d.Ay.div`
  color: #ff4444;
  font-size: 13px;
  margin-top: -8px;
`;function $r(e){let{onLocationSelect:t,selectedLocation:o,hasError:r,googleMapsApiKey:i,activeLanguage:n="en"}=e;const a=(0,d.DP)();return i?(0,I.jsx)(vr.A,{apiKey:i,onLocationConfirm:t,selectedLocation:o,hasError:r,theme:a,activeLanguage:n}):(0,I.jsx)(zr,{onLocationSelect:t,selectedLocation:o,hasError:r})}function zr(e){let{onLocationSelect:t,selectedLocation:o,hasError:i}=e;const[n,a]=(0,r.useState)(!1),[l,s]=(0,r.useState)("");return(0,I.jsxs)(yr,{children:[(0,I.jsxs)(br,{type:"button",onClick:()=>{navigator.geolocation?(a(!0),s(""),navigator.geolocation.getCurrentPosition((e=>{const{latitude:o,longitude:r}=e.coords,i={latitude:o,longitude:r,address:`${o.toFixed(6)}, ${r.toFixed(6)}`};t(i),a(!1)}),(()=>{s("Unable to retrieve your location. Please try again."),a(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})):s("Geolocation is not supported by your browser")},disabled:n,variant:"current",children:[(0,I.jsx)(It.hO$,{}),n?"Getting Location...":"Use Current Location"]}),(0,I.jsxs)(br,{type:"button",onClick:()=>{if(o){const e=`https://www.google.com/maps?q=${o.latitude},${o.longitude}`;window.open(e,"_blank")}else{const e="https://www.google.com/maps/search/?api=1";window.open(e,"_blank")}},variant:"select",children:[(0,I.jsx)(It.vq8,{}),o?"View on Map":"Select on Map"]}),o&&(0,I.jsxs)(wr,{children:[(0,I.jsx)(jr,{children:"Selected Location:"}),(0,I.jsx)(Cr,{children:o.address||`${o.latitude}, ${o.longitude}`}),o.latitude&&o.longitude&&(0,I.jsx)(kr,{href:`https://www.google.com/maps?q=${o.latitude},${o.longitude}`,target:"_blank",rel:"noopener noreferrer",children:"Open in Google Maps"})]}),l&&(0,I.jsx)(Ar,{children:l}),i&&!o&&(0,I.jsx)(Ar,{children:"Please select a location"})]})}var _r=o(58661);const Tr=d.Ay.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 16px;
`,Sr=d.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 8px;
`,Lr=d.Ay.p`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.8;
  margin-bottom: 8px;
`,Er=d.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  position: relative;
`,Nr=d.Ay.label`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
`,Fr=d.Ay.input`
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
`,Ir=d.Ay.textarea`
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
`,Mr=d.Ay.span`
  color: #ff4444;
  font-size: 12px;
  display: block;
`,Pr=d.Ay.p`
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.4;
  color: ${e=>e.theme.popupTextColor||"#666"};
  opacity: 0.85;
`;function Br(e){let{formData:t,updateFormData:o,errors:i,restaurantName:n,restaurant:a,activeLanguage:l="en"}=e;const s=(0,d.DP)(),[c,p]=(0,r.useState)([]),[h,u]=(0,r.useState)(!1),x=(0,r.useRef)(!1),m=(e,t)=>"ar"===l?t:e,f=(0,r.useMemo)((()=>{try{return null!==a&&void 0!==a&&a.features?JSON.parse(a.features):{}}catch{return{}}}),[null===a||void 0===a?void 0:a.features]).google_maps_integrated&&(null===a||void 0===a?void 0:a.google_maps_api_key)||null,g=(0,r.useMemo)((()=>(0,bo.u0)(a)),[a]),v=(0,r.useMemo)((()=>({control:(e,t)=>({...e,minHeight:44,borderRadius:10,borderColor:s.mainColor||s.maincolor||"#007bff",boxShadow:t.isFocused?"0 0 0 3px "+(s.mainColor?`${s.mainColor}20`:"rgba(0, 123, 255, 0.1)"):"none",backgroundColor:s.categoryUnActive||"#ffffff",cursor:"pointer","&:hover":{borderColor:s.mainColor||s.maincolor||"#007bff"}}),valueContainer:e=>({...e,padding:"0 10px"}),input:e=>({...e,margin:0,padding:0}),singleValue:e=>({...e,color:s.popupTextColor||"#00112b",fontSize:14}),placeholder:e=>({...e,color:s.popupTextColor||"#666",fontSize:14}),indicatorSeparator:()=>({display:"none"}),dropdownIndicator:e=>({...e,color:s.popupTextColor||"#00112b",padding:6}),menu:e=>({...e,borderRadius:10,zIndex:2e3,backgroundColor:s.categoryUnActive||"#ffffff",border:`1px solid ${s.borderColor||"rgba(0, 0, 0, 0.1)"}`,boxShadow:"0 4px 16px rgba(0, 0, 0, 0.15)"}),option:(e,t)=>({...e,color:s.popupTextColor||"#00112b",fontSize:14,backgroundColor:t.isSelected?s.categoryUnActive||"#ffffff":t.isFocused?s.popupbackgroundColor||"#f5f5f5":"transparent"}),menuPortal:e=>({...e,zIndex:2e3})})),[s]),y=(0,r.useMemo)((()=>[{value:"__manual__",label:0===c.length?m("No saved addresses \u2014 type below","\u0644\u0627 \u062a\u0648\u062c\u062f \u0639\u0646\u0627\u0648\u064a\u0646 \u2014 \u0627\u0643\u062a\u0628 \u0623\u062f\u0646\u0627\u0647"):m("Type address manually","\u0625\u062f\u062e\u0627\u0644 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u064a\u062f\u0648\u064a\u0627\u064b")},...c.map((e=>({value:String(e.id),label:`${e.label||m("Address","\u0639\u0646\u0648\u0627\u0646")}${e.is_default?` (${m("default","\u0627\u0641\u062a\u0631\u0627\u0636\u064a")})`:""} \u2014 ${e.full_address.length>56?`${e.full_address.slice(0,56)}\u2026`:e.full_address}`})))]),[c,l]),b=(0,r.useMemo)((()=>{if(null==t.selectedAddressId)return y[0]||null;const e=String(t.selectedAddressId);return y.find((t=>t.value===e))||y[0]||null}),[y,t.selectedAddressId]);(0,r.useEffect)((()=>{if("Delivery"!==t.deliveryType||!n)return void p([]);const e=(0,fo.wU)(n);if(!e)return void p([]);let o=!1;return u(!0),ho.A.get(mo.Qf,{headers:{Authorization:`Bearer ${e}`}}).then((e=>{let{data:t}=e;o||p(t.addresses||[])})).catch((()=>{o||p([])})).finally((()=>{o||u(!1)})),()=>{o=!0}}),[t.deliveryType,n]),(0,r.useEffect)((()=>{"Delivery"!==t.deliveryType&&(x.current=!1)}),[t.deliveryType]),(0,r.useEffect)((()=>{if("Delivery"!==t.deliveryType)return;if(!c.length||x.current)return;const e=c.find((e=>e.is_default));e&&!String(t.fullAddress||"").trim()&&(x.current=!0,o({selectedAddressId:e.id,fullAddress:e.full_address}))}),[c,t.deliveryType,t.fullAddress,o]);const w=e=>{const{name:t,value:r}=e.target;o("fullAddress"!==t?{[t]:r}:{[t]:r,selectedAddressId:null})};return(0,I.jsxs)(Tr,{children:[(0,I.jsx)(Sr,{children:m("Your Information","\u0628\u064a\u0627\u0646\u0627\u062a\u0643")}),(0,I.jsx)(Lr,{children:m("Please provide your contact details to complete the order","\u064a\u0631\u062c\u0649 \u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628")}),(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{children:m("Full Name *","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,I.jsx)(Fr,{type:"text",name:"fullName",value:t.fullName,onChange:w,placeholder:m("Enter your full name","\u0623\u062f\u062e\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644"),hasError:!!i.fullName}),i.fullName&&(0,I.jsx)(Mr,{children:i.fullName})]}),(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{children:m("Phone Number *","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641 *")}),(0,I.jsx)(Fr,{type:"tel",name:"phoneNumber",value:t.phoneNumber,onChange:w,placeholder:m("Enter your phone number","\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u0647\u0627\u062a\u0641\u0643"),hasError:!!i.phoneNumber}),i.phoneNumber&&(0,I.jsx)(Mr,{children:i.phoneNumber})]}),"Delivery"===t.deliveryType&&(0,I.jsxs)(I.Fragment,{children:[(0,fo.wU)(n)&&(0,I.jsxs)(Er,{children:[(0,I.jsxs)(Nr,{children:[m("Saved address","\u0639\u0646\u0648\u0627\u0646 \u0645\u062d\u0641\u0648\u0638"),h?` (${m("loading\u2026","\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026")})`:""]}),(0,I.jsx)(ur,{children:(0,I.jsx)(Zo.Ay,{value:b,onChange:e=>{if(!e||"__manual__"===e.value)return void o({selectedAddressId:null});const t=parseInt(e.value,10),r=c.find((e=>e.id===t));r&&o({selectedAddressId:t,fullAddress:r.full_address})},options:y,isSearchable:!1,isDisabled:h,styles:v,menuPortalTarget:"undefined"!==typeof document?document.body:null,menuPosition:"fixed",isRtl:"ar"===l})}),(0,I.jsx)(Pr,{children:m("Add or edit addresses from the account menu (person icon) \u2192 Addresses.","\u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u0647\u0627: \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062d\u0633\u0627\u0628 (\u0623\u064a\u0642\u0648\u0646\u0629 \u0627\u0644\u0634\u062e\u0635) \u2190 \u0627\u0644\u0639\u0646\u0627\u0648\u064a\u0646.")})]}),f&&(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{children:m("Delivery Location *","\u0645\u0648\u0642\u0639 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 *")}),(0,I.jsx)($r,{onLocationSelect:e=>{o({selectedLocation:e,fullAddress:e.address||`${e.latitude}, ${e.longitude}`})},selectedLocation:t.selectedLocation,hasError:!!i.fullAddress&&!t.selectedLocation,googleMapsApiKey:f,activeLanguage:l})]}),(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{children:m("Full Address *","\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 *")}),(0,I.jsx)(Ir,{name:"fullAddress",value:t.fullAddress,onChange:w,placeholder:m("Enter your delivery address","\u0623\u062f\u062e\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"),hasError:!!i.fullAddress,rows:"3"}),i.fullAddress&&(0,I.jsx)(Mr,{children:i.fullAddress})]})]}),"DineIn"===t.deliveryType&&(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{children:m("Table Number *","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 *")}),(0,I.jsx)(Fr,{type:"number",name:"tableNumber",value:t.tableNumber,onChange:w,placeholder:m("Enter table number","\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629"),hasError:!!i.tableNumber}),i.tableNumber&&(0,I.jsx)(Mr,{children:i.tableNumber})]}),g.length>0&&(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{as:"span",id:"checkout-payment-label",children:m("Payment Method *","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 *")}),(0,I.jsx)(_r.A,{methods:g,value:t.paymentMethod,onChange:e=>o({paymentMethod:e}),activeLanguage:l,deliveryType:t.deliveryType,hasError:!!i.paymentMethod,ariaLabel:m("Payment Method","\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639")}),i.paymentMethod&&(0,I.jsx)(Mr,{children:i.paymentMethod})]}),(0,I.jsxs)(Er,{children:[(0,I.jsx)(Nr,{children:m("Special Notes (Optional)","\u0645\u0644\u0627\u062d\u0638\u0627\u062a (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)")}),(0,I.jsx)(Ir,{name:"note",value:t.note,onChange:w,placeholder:m("Any special instructions or notes\u2026","\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u2026"),rows:"3"})]})]})}const Dr=d.Ay.div`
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
`,Rr=d.Ay.div`
  background: ${e=>e.theme.categoryUnActive||"#ffffff"};
  border-radius: 12px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.05)"};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`,Ur=d.Ay.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 12px;
`,Wr=d.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 10px 0;
  gap: 12px;
`,qr=d.Ay.div`
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.popupTextColor||"#666"};
  flex: 1;
`,Or=d.Ay.div`
  font-size: 13px;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  text-align: right;
  flex: 1;
  word-break: break-word;
`,Yr=d.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
`,Vr=d.Ay.div`
  padding: 8px 0;
`,Hr=d.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`,Kr=d.Ay.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,Xr=d.Ay.div`
  height: 1px;
  background: ${e=>e.theme.borderColor||"rgba(0, 0, 0, 0.1)"};
  margin: 12px 0;
`,Qr=d.Ay.div`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||e.theme.maincolor||"#007bff"};
  text-align: right;
`;function Jr(e){let{formData:t,restaurant:o,activeLanguage:r}=e;const{restaurantName:i}=(0,a.g)(),n=window.location.hostname.split(".")[0],s="menugic"!==n&&"localhost"!==n&&"www"!==n&&"api"!==n&&"staging-api"!==n?n:i,d=(0,l.d4)((e=>e.cart[s]||[])),c=d.reduce(((e,t)=>e+t.price*t.quantity),0),p=(0,le.Q)(null===o||void 0===o?void 0:o.currency);return(0,I.jsxs)(Dr,{children:[(0,I.jsx)(Ur,{children:"Review Your Order"}),(0,I.jsxs)(Rr,{children:[(0,I.jsx)(Ur,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Items"}),(0,I.jsx)(Yr,{children:d.map((e=>{var t,o;return(0,I.jsx)(Vr,{children:(0,I.jsxs)(Hr,{children:[(0,I.jsx)(Kr,{src:(0,y.V)(null===(t=e.images)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.url),alt:"en"===r?e.en_name:e.ar_name}),(0,I.jsxs)(Or,{style:{flex:2},children:[e.quantity,"x"," ",(0,I.jsx)("strong",{children:"en"===r?e.en_name:e.ar_name})]}),(0,I.jsx)(Or,{children:(0,se.T)(e.price*e.quantity,p)})]})},e.uniqueId)}))}),(0,I.jsx)(Xr,{}),(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Total:"}),(0,I.jsx)(Qr,{children:(0,se.T)(c,p)})]})]}),(0,I.jsxs)(Rr,{children:[(0,I.jsx)(Ur,{style:{fontSize:"18px",marginBottom:"15px"},children:"Order Details"}),(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Order Type:"}),(0,I.jsx)(Or,{children:t.deliveryType})]}),t.selectedBranch&&(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Branch:"}),(0,I.jsx)(Or,{children:t.selectedBranch.name})]}),t.selectedRegion&&(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Region:"}),(0,I.jsx)(Or,{children:t.selectedRegion})]}),t.paymentMethod&&(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Payment:"}),(0,I.jsx)(Or,{children:(0,bo._M)(t.paymentMethod,r,t.deliveryType)})]})]}),(0,I.jsxs)(Rr,{children:[(0,I.jsx)(Ur,{style:{fontSize:"18px",marginBottom:"15px"},children:"Contact Information"}),(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Name:"}),(0,I.jsx)(Or,{children:t.fullName})]}),(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Phone:"}),(0,I.jsx)(Or,{children:t.phoneNumber})]}),"Delivery"===t.deliveryType&&t.fullAddress&&(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Address:"}),(0,I.jsx)(Or,{children:t.fullAddress})]}),"DineIn"===t.deliveryType&&t.tableNumber&&(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Table Number:"}),(0,I.jsx)(Or,{children:t.tableNumber})]}),t.note&&(0,I.jsxs)(Wr,{children:[(0,I.jsx)(qr,{children:"Notes:"}),(0,I.jsx)(Or,{children:t.note})]})]})]})}const Zr=d.Ay.div`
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
`,Gr=d.Ay.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#00112b"};
  margin-bottom: 24px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`,ei=d.Ay.div`
  width: 100%;
  max-width: 600px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
      margin-top: 24px;
`,ti=(0,d.Ay)(Gr)`
  margin-bottom: 0;
  flex: 1;
`,oi=d.Ay.button`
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
`,ri=d.Ay.div`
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
`,ii=d.Ay.div`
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
`,ni=d.Ay.div`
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
`,ai=d.Ay.div`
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
`,li=d.Ay.div`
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
`,si=d.Ay.button`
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
`,di=[{id:"cart",label:"Cart",number:1},{id:"orderType",label:"Order Type",number:2},{id:"details",label:"Details",number:3},{id:"review",label:"Review",number:4}];function ci(e){var t;let{popupHandler:o,restaurant:i}=e;const{restaurantName:n}=(0,a.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:n,c=(0,l.d4)((e=>e.cart[d]||[])),p=(0,l.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[d])||void 0===o?void 0:o.activeLanguage)||"en"})),h=(0,l.wA)(),[u,x]=(0,r.useState)(0),[m,f]=(0,r.useState)({deliveryType:"",selectedBranch:(null===i||void 0===i||null===(t=i.branches)||void 0===t?void 0:t[0])||null,selectedRegion:"",regions:[],fullName:"",phoneNumber:"",fullAddress:"",selectedAddressId:null,selectedLocation:null,tableNumber:"",note:"",paymentMethod:""}),[g,v]=(0,r.useState)({}),y=(0,r.useMemo)((()=>(0,bo.u0)(i)),[i]);(0,r.useEffect)((()=>{1===y.length&&f((e=>e.paymentMethod?e:{...e,paymentMethod:y[0].id}))}),[y]);const{handleApiCallAsync:b,isPending:w}=(0,xo.h)({onSuccess:()=>{}});(0,r.useEffect)((()=>{(async()=>{const e=(0,fo.wU)(d);if(e)try{const{data:t}=await ho.A.get(mo.EY,{headers:{Authorization:`Bearer ${e}`}});f((e=>({...e,fullName:t.full_name||e.fullName,phoneNumber:t.phone_number||e.phoneNumber})))}catch{}})()}),[d]),(0,r.useEffect)((()=>{if(null!==i&&void 0!==i&&i.features){const e=JSON.parse(i.features),t=Object.entries(e).filter((e=>{let[t,o]=e;return!0===o})).map((e=>{let[t]=e;return"delivery_order"===t?"Delivery":"takeaway_order"===t?"TakeAway":"dinein_order"===t?"DineIn":null})).filter(Boolean);1===t.length&&f((e=>({...e,deliveryType:t[0]})))}}),[i]);const j=e=>{f((t=>({...t,...e})));const t=Object.keys(e);v((e=>{const o={...e};return t.forEach((e=>{o[e]&&delete o[e]})),o}))},C=e=>{const t={};if(1===e){var o;if(m.deliveryType||(t.deliveryType="Order Type is required."),!m.selectedBranch&&(null===i||void 0===i||null===(o=i.branches)||void 0===o?void 0:o.length)>1){var r;(null===i||void 0===i||null===(r=i.branches)||void 0===r?void 0:r.some((e=>e.is_online)))||(t.branch="Branch is required.")}"Delivery"===m.deliveryType&&m.selectedBranch&&Array.isArray(m.regions)&&m.regions.length>0&&!m.selectedRegion&&(t.region="Region is required.")}else 2===e&&(m.fullName||(t.fullName="Full Name is required."),m.phoneNumber||(t.phoneNumber="Phone Number is required."),"Delivery"!==m.deliveryType||m.fullAddress||(t.fullAddress="Full Address is required for delivery."),"DineIn"!==m.deliveryType||m.tableNumber||(t.tableNumber="Table Number is required."),y.length>0&&!m.paymentMethod&&(t.paymentMethod="ar"===p?"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639.":"Please choose a payment method."));return v(t),0===Object.keys(t).length};return(0,I.jsxs)(Zr,{children:[(0,I.jsxs)(ei,{children:[(0,I.jsx)(ti,{children:di[u].label}),(0,I.jsx)(oi,{onClick:()=>o(null),"aria-label":"Close cart",children:"\u2715"})]}),(0,I.jsx)(ri,{children:di.map(((e,t)=>(0,I.jsxs)(ii,{active:t<=u,children:[(0,I.jsx)(ni,{active:t<=u,completed:t<u,children:t<u?"\u2713":e.number}),(0,I.jsx)("span",{children:e.label})]},e.id)))}),(0,I.jsx)(ai,{children:(()=>{switch(u){case 0:return(0,I.jsx)(Jo,{formData:m,updateFormData:j,restaurant:i,activeLanguage:p});case 1:return(0,I.jsx)(gr,{formData:m,updateFormData:j,restaurant:i,errors:g,setErrors:v});case 2:return(0,I.jsx)(Br,{formData:m,updateFormData:j,restaurant:i,errors:g,restaurantName:d,activeLanguage:p});case 3:return(0,I.jsx)(Jr,{formData:m,restaurant:i,activeLanguage:p});default:return null}})()}),(0,I.jsxs)(li,{children:[u>0&&(0,I.jsx)(si,{onClick:()=>{u>0&&x(u-1)},variant:"secondary",children:"Back"}),u<di.length-1?(0,I.jsx)(si,{onClick:()=>{if(C(u)){if(0===u&&null!==i&&void 0!==i&&i.id){var e;const t=(null===(e=m.selectedBranch)||void 0===e?void 0:e.id)||null;(0,vo.trackCheckoutStart)(i.id,t,m.deliveryType||null)}u<di.length-1&&x(u+1)}},variant:"primary",children:"Next"}):(0,I.jsx)(si,{onClick:async()=>{var e,t,r,n;if(!C(2))return;const a=(0,le.Q)(null===i||void 0===i?void 0:i.currency),l=(()=>{try{return JSON.parse(i.features||"{}")}catch{return{}}})(),s=(0,yo.fy)(null===i||void 0===i?void 0:i.whatsapp_template_id,{restaurantName:(null===i||void 0===i?void 0:i.en_slogan)||d,orderType:m.deliveryType,cart:c,currencySymbol:a,activeLanguage:p,customerName:m.fullName,customerPhone:m.phoneNumber,fullAddress:"Delivery"===m.deliveryType?m.fullAddress:null,selectedLocation:m.selectedLocation,tableNumber:"DineIn"===m.deliveryType?m.tableNumber:null,note:m.note,selectedRegion:m.selectedRegion,customWhatsappTemplate:l.custom_whatsapp_template||"",itemFormat:l.whatsapp_item_format||"default",...(0,bo.QT)(m.paymentMethod,m.deliveryType)});let u=0;c.forEach((e=>{u+=e.price*e.quantity}));const x=null!==(e=m.selectedBranch)&&void 0!==e&&e.whatsapp_number?(0,go.JW)(m.selectedBranch.whatsapp_number,null===i||void 0===i?void 0:i.country_code):i.phone_number,f=[...c.map((e=>{var t;return{id:e.id,quantity:e.quantity,branch_id:null===(t=m.selectedBranch)||void 0===t?void 0:t.id,restaurant_id:i.id}}))],g=[...c.map((e=>({product_id:e.id,product_name:"en"===p?e.en_name:e.ar_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];b({products:f,restaurant_id:i.id,branch_id:null===(t=m.selectedBranch)||void 0===t?void 0:t.id,delivery_type:m.deliveryType,customer_name:m.fullName,customer_phone:m.phoneNumber,customer_address:"Delivery"===m.deliveryType?m.fullAddress:null,customer_latitude:(null===(r=m.selectedLocation)||void 0===r?void 0:r.latitude)||null,customer_longitude:(null===(n=m.selectedLocation)||void 0===n?void 0:n.longitude)||null,table_number:"DineIn"===m.deliveryType?m.tableNumber:null,note:m.note,items:g,subtotal:u,total:u,currency:i.currency,...m.paymentMethod?{payment_method:m.paymentMethod}:{}},d).then((e=>{if(null!==i&&void 0!==i&&i.id){var t,o,r;const n=(null===(t=m.selectedBranch)||void 0===t?void 0:t.id)||null;(0,vo.trackOrderPlaced)(i.id,(null===e||void 0===e||null===(o=e.data)||void 0===o||null===(r=o.order)||void 0===r?void 0:r.id)||null,m.deliveryType,u,n,{items:g,customerName:m.fullName})}})).catch((e=>console.error("Order creation failed:",e))),(0,go.JT)(x,s),h((0,uo.sX)(d)),o(null)},variant:"primary",disabled:w,children:w?"Submitting...":"Submit Order"})]})]})}function pi(e){let{restaurant:t,showPopup:o,popupHandler:i=(()=>{})}=e;const{restaurantName:n}=(0,a.g)(),s=window.location.hostname.split(".")[0],d="menugic"!==s&&"localhost"!==s&&"www"!==s&&"api"!==s&&"staging-api"!==s?s:n,c=(0,l.d4)((e=>e.cart[d]||[])),p=(0,l.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[d])||void 0===o?void 0:o.activeLanguage)||"en"})),h=0===c.length;(0,r.useEffect)((()=>{const e=()=>{i(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);return(0,I.jsx)(co,{showPopup:o,children:h?(0,I.jsx)(po,{children:"en"===p?"Your cart is empty":"\u0633\u0644\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0641\u0627\u0631\u063a\u0629"}):(0,I.jsx)(ci,{popupHandler:i,restaurant:t})})}var hi=o(76143);const ui=d.Ay.div`
position: fixed;
bottom: ${e=>"location"==e.showPopup?"0%":"-100%"};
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
`,xi=(d.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,d.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),mi=d.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: 10vh;
`,fi=d.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,gi=(d.Ay.div`
display: flex;
  flex-direction: row;
  gap:10px;
  align-items: center;
  

`,d.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor}

`,d.Ay.a`
font-size:16px;
 font-weight: 620;
 color:${e=>e.theme.popupTextColor};
 text-decoration: none;


`,(0,d.Ay)(c.meu)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}
`,(0,d.Ay)(lo.IW4)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,d.Ay)(so.gwi)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,d.Ay)(lo.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),vi=d.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,yi=d.Ay.div`
width: 90%;
margin-top: 10px;

`,bi=d.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,wi=d.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,ji=(d.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;

`,d.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`),Ci=d.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,ki=(0,d.Ay)(It.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,Ai=((0,d.Ay)(lo._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,d.Ay)(It.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),$i=(0,d.Ay)(hi.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,zi=d.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,_i=d.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,Ti=(0,d.Ay)(so.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`,Si=d.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 50px;
gap:25px;
margin-top: 30px;
`,Li=d.Ay.button`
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
`,Ei=d.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,Ni=d.Ay.div`
position: absolute;
width:10%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,Fi=d.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${Ei} 0.5s ease-in-out infinite; /* Infinite animation */

 `,Ii=d.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,Mi=d.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${Ii} 0.5s ease-in-out;
 z-index: 4;

 `,Pi=d.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,Bi=(0,d.Ay)(lo.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${Pi} 0.7s ease-in-out;

`,Di=d.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Ri=d.Ay.ul`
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
  animation: ${Di} 1s ease-in-out;
  overflow: hidden;

`,Ui=d.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: 17px;

`,Wi=d.Ay.button`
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
`,qi=d.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Oi=d.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,Yi=d.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 50px;
`,Vi=d.Ay.div`
  display: flex;
  flex-direction: row;
  width: 15px;
  align-items: center;
  justify-content: center;
  position: relative;
  color: ${e=>e.theme.mainColor};
`,Hi=(d.Ay.div`
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${e=>e.theme.mainColor};
`,d.Ay.div`
  width: 5px;
  height: 5px;
  position: absolute;
  border-radius: 50%;
  background-color: ${e=>e.theme.popupbackgroundColor};
`,d.Ay.a`
 font-size:15px;
 font-weight: 300;
 flex: 1;
 color: ${e=>e.theme.popupTextColor};
 display: flex;
 align-items: center;
 margin-left: 20px;
 height: 100%;

 `),Ki=d.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Xi=d.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Qi=o(72599);function Ji(e){var t,o,i,n;let{restaurant:s,showPopup:d,popupHandler:p}=e;const{restaurantName:h}=(0,a.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:h,m=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x].activeLanguage})),[f,g]=(0,r.useState)("");return(0,r.useEffect)((()=>{const e=()=>{p(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,I.jsxs)(ui,{showPopup:d,children:[(0,I.jsx)(gi,{onClick:()=>{p(null)}}),(0,I.jsx)(mi,{children:(0,I.jsx)(xi,{children:(v=null===s||void 0===s?void 0:s.name,v.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,I.jsxs)(Si,{children:[(0,I.jsx)(Li,{activeButton:f,onClick:()=>{g("Call"==f?"":"Call")},children:"Call"!==f?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Qi._Xz,{size:"25px"}),"en"==m?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ri,{activeButton:f,children:null===s||void 0===s||null===(t=s.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,I.jsx)(Ui,{children:(0,I.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,I.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,I.jsx)(Ni,{activeButton:f,children:(0,I.jsx)(Fi,{activeButton:f})}),(0,I.jsx)(Mi,{activeButton:f,children:"en"==m?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,I.jsx)(Bi,{activeButton:f})]})}),(0,I.jsx)(Wi,{activeButton:f,onClick:()=>{g("Message"==f?"":"Message")},children:"Message"!==f?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(It.EcP,{size:"25px"}),"en"==m?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ri,{activeButton:f,children:null===s||void 0===s||null===(o=s.branches)||void 0===o?void 0:o.map((e=>(0,I.jsx)(Ui,{children:(0,I.jsxs)("a",{href:`https://wa.me/${(0,go.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===s||void 0===s?void 0:s.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,I.jsx)(Ni,{activeButton:f,children:(0,I.jsx)(Fi,{activeButton:f})}),(0,I.jsx)(Mi,{activeButton:f,children:"en"==m?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,I.jsx)(Bi,{activeButton:f})]})})]}),(0,I.jsxs)(fi,{children:[(null===s||void 0===s||null===(i=s.branches)||void 0===i?void 0:i.name)&&(0,I.jsx)(qi,{children:"Branches"}),(0,I.jsx)(Oi,{children:null===s||void 0===s||null===(n=s.branches)||void 0===n?void 0:n.map(((e,t)=>{var o;return e.name&&(0,I.jsx)(I.Fragment,{children:(0,I.jsxs)(Yi,{children:[t!==(null===s||void 0===s||null===(o=s.branches)||void 0===o?void 0:o.length)-1&&(0,I.jsx)(Ki,{index:t,children:(0,I.jsx)(Xi,{})}),(0,I.jsx)(Vi,{children:(0,I.jsx)(c.sIY,{})}),(0,I.jsx)(Hi,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,I.jsx)(yi,{children:(0,I.jsx)(vi,{children:"en"==m?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,I.jsxs)(bi,{children:[s.socialMedia.find((e=>"Instagram"==e.platform))&&(0,I.jsx)(wi,{href:`https://${s.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,I.jsx)(Ai,{})}),s.socialMedia.find((e=>"Facebook"==e.platform))&&(0,I.jsx)(Ci,{href:`https://${s.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,I.jsx)(ki,{})}),s.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,I.jsx)(ji,{href:`https://${s.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,I.jsx)($i,{})})]}),(0,I.jsxs)(zi,{children:["Copyright",(0,I.jsx)(Ti,{})," ",(new Date).getFullYear()," "," ",(0,I.jsx)(_i,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var v}var Zi=o(41235);const Gi=d.Ay.div`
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
`,en=d.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,tn=d.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,on=(d.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,d.Ay)(so.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),rn=(0,d.Ay)(lo.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,nn=d.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,an=d.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,ln=d.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,sn=d.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,dn=d.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,cn=(0,d.Ay)(c.EcP)`
font-size: 24px;
color:#51C288;
`,pn=d.Ay.div`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,hn=(0,d.Ay)(c.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,un=d.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,xn=d.Ay.div`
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

`,mn=d.Ay.div`
width: 85%;
overflow: hidden;

`,fn=d.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,gn=(0,d.Ay)(c.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,vn=(0,d.Ay)(Zi.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function yn(e){let{showPopup:t,popupHandler:o,activeCategory:i}=e;const{restaurantName:s}=(0,a.g)(),d=window.location.hostname.split(".")[0],c="menugic"!==d&&"localhost"!==d&&"www"!==d&&"api"!==d&&"staging-api"!==d?d:s;(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[c].activeLanguage}));(0,r.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[p,h]=(0,r.useState)(!1);return(0,I.jsxs)(Gi,{showPopup:t,children:[(0,I.jsx)(rn,{onClick:()=>{o(null)}}),(0,I.jsxs)(en,{children:[(0,I.jsx)(nn,{children:"Share Category"}),(0,I.jsxs)(ln,{children:[(0,I.jsxs)(sn,{children:[(0,I.jsx)(dn,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(i),children:(0,I.jsx)(cn,{})}),(0,I.jsx)(un,{children:"Whatsapp"})]}),(0,I.jsxs)(sn,{children:[(0,I.jsx)(pn,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,I.jsx)(hn,{})}),(0,I.jsx)(un,{children:"Instagram"})]})]}),(0,I.jsx)(an,{children:"Get Link"}),(0,I.jsxs)(xn,{children:[(0,I.jsx)(mn,{children:(0,I.jsx)(fn,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(i)})}),p?(0,I.jsx)(vn,{}):(0,I.jsx)(gn,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),h(!0),setTimeout((()=>{h(!1)}),4e3)})(i)})]})]}),(0,I.jsxs)(tn,{children:["Copyright",(0,I.jsx)(on,{}),"2024 ",(0,I.jsx)(n.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var bn=o(31088),wn=o(5677),jn=o(38495),Cn=o(72929),kn=o(58169);d.Ay.div`

position: fixed;
height: 100vh;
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
  animation: ${(e,t,o)=>d.i7`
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
    /* animation: ${e=>{let{x:t,y:o,width:r}=e;return((e,t,o)=>d.i7`
 0% { 
    left: ${e}px;
    top:${t}px;
    width:${o}px;
    height:30vh;
    border-radius: 10px;
    
}
 100% { 
    left: 0;
    top:0;
    width:100%;
    height: 100vh;
    border-radius: 0px;

}
`)(t,o,r)}} 0.8s;
    height: ${e=>e.CloseAnimation?"100vh":"30vh"}; */

    }

`;const An=d.i7`
 0% { 
    height:20vh;
    top:0px;
}

 100% { 
    height:45vh;
    top:80px;

    }
`,$n=(d.i7`
 0% { 
    height:30vh;
    top:0px;
}

 100% { 
    height:70vh;
    top:80px;

    }
`,d.Ay.div`
  width: 100%;
  height: ${e=>e.isNormalCarousel?"auto":e.squareDimension?"55vh":"70vh"};
  min-height: ${e=>e.isNormalCarousel?e.squareDimension?"45vh":"60vh":"unset"};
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
    min-height: ${e=>e.isNormalCarousel?e.squareDimension?"50vh":"65vh":"unset"};
    margin-top: ${e=>e.isNormalCarousel?"90px":"65px"};
  }
`),zn=d.Ay.div`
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
`,_n=d.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,Tn=d.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;

`,Sn=d.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;

`,Ln=d.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,En=d.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Ln} 1s linear infinite; /* Apply animation */
`,Nn=d.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Fn=d.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,In=d.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,Mn=((0,d.Ay)(lo.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
`,(0,d.Ay)(lo.m6W)`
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
`),Pn=(0,d.Ay)(lo.OQo)`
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
`,Bn=(d.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${In} 0.8s ease-in-out;
`,d.Ay.div`
  width: 100%;
  height: 90px;
  position: absolute;
  top: 0;
  color: black;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  justify-content: center;
  align-items: center;
`,d.i7`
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
`),Dn=(d.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${Bn} 1.8s ease-in-out;
`,d.Ay.div`
  width:90%;
  height: 45vh;
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${An} 0.8s;
  @media (min-width: 1024px) {
    height: ${e=>e.CloseAnimation?"70vh":"30vh"};
    }
`,d.i7`
 0% { 
  margin-top: -20px;
  opacity: 0;
}
100% { 
  margin-top: 10px;
  opacity: 1;
}
`),Rn=d.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Un=d.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${Dn} 1.8s ease-in-out;

`,Wn=d.Ay.div`
  width: 90%;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;
  flex-direction: column;
  position: relative;
  margin-top: 20px;
  padding-bottom: 24px;
  color: ${e=>e.theme.textColor};
  @media (min-width: 1024px) {
        width: 50%;
    }
`,qn=d.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:center;
  opacity: 1;
  margin-top: 5px;
`,On=d.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,Yn=d.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,Vn=d.Ay.div`
display: flex;
flex-direction: row;
gap:8px;
`,Hn=d.Ay.span`
  font-size: 16px;
  font-weight: 600;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  text-decoration: ${e=>e.discounted?"line-through":"none"};
  word-spacing: 0px;

`,Kn=d.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Xn=d.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Qn=d.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Xn} 0.7s ease-in-out;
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
`,Jn=d.Ay.button`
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
`,Zn=d.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Gn=d.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,ea=d.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,ta=d.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
`,oa=d.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 15px;
`,ra=d.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,ia=(d.Ay.div`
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
  animation: ${ra} 0.8s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,d.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: ${e=>"en"==e.activeLanguage?"flex-start":"flex-end"};;

`),na=d.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,aa=d.Ay.input`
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

`,la=d.Ay.button`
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
`,sa=d.Ay.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  user-select: none;
  -webkit-user-drag: none;
`,da=d.Ay.button`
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
`,ca=d.Ay.img`
  max-width: 95vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var pa=o(88282);const ha=d.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display:flex;
`,ua=d.Ay.div`
display: flex;
flex-direction: row;
`,xa=d.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,ma=d.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,fa=d.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,ga=d.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,va=d.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,ya=d.Ay.span`
position: absolute;
left: 0;

`,ba=d.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,wa=(0,d.Ay)(c.Z0P)`
    animation:1.2s ${ba}  linear infinite ;
    position: absolute;
`;function ja(e){let{carouselIndex:t,images:o,CloseAnimation:r,carouselSwiped:i}=e;return(0,I.jsxs)(ha,{CloseAnimation:r,children:[(0,I.jsxs)(ua,{children:[(0,I.jsx)(xa,{carouselIndex:t,children:(0,I.jsx)(ma,{})}),o.map((e=>(0,I.jsx)(fa,{children:(0,I.jsx)(ga,{})})))]}),!i&&(0,I.jsxs)(va,{children:[(0,I.jsx)(ya,{children:"Swipe"}),(0,I.jsx)(wa,{})]})]})}d.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,d.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const Ca=d.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,ka=(d.Ay.label`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  input[type="checkbox"] {
    margin-right: 8px;
    accent-color: ${e=>e.theme.mainColor}; /* Change this color to your desired checkbox color */
  }
`,d.Ay.select`
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  color: ${e=>e.theme.backgroundColor};
  background-color: ${e=>e.theme.mainColor};
  &:active{
    outline: none;
    border: 0px;

  }
  `,d.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,d.Ay.label`
  display: flex;
  align-items: center;
  input[type="radio"] {
    margin-right: 8px;
    accent-color:${e=>e.theme.mainColor}; /* Change this color to your desired radio button color */
  }
`,d.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(er().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),Aa=d.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,$a=d.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,za=d.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(er().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,_a=d.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Ta=(d.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,d.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Sa(e){let{component:t,formData:o,handleChange:i,index:n,componentKey:a,formErrors:l}=e;const[s,d]=(0,r.useState)(o[t.key]||[]);return(0,I.jsxs)(ka,{index:n,children:[(0,I.jsx)(Ca,{children:t.label}),t.values.map((e=>(0,I.jsxs)($a,{children:[s.some((t=>t===e.label))?(0,I.jsx)(_a,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));d(o),i(t.key,o)})(e)},children:(0,I.jsx)(Zi.RXm,{size:"15px"})}):(0,I.jsx)(za,{onClick:()=>{(e=>{d([...s,e.label]),i(t.key,[...s,e.label])})(e)},children:(0,I.jsx)(It.OiG,{})}),(0,I.jsx)(Aa,{children:e.label})]}))),(c=a,c in l?(0,I.jsx)(Ta,{children:"This field is required"}):null)]});var c}const La=d.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(er().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Ea=d.Ay.div`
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
`,Na=d.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Fa=d.Ay.ul`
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

`,Ia=d.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Ma=d.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Pa=d.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Ba=d.Ay.div`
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
`,Da=(d.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  margin-top: 20px;
  font-size: 14px;

`,d.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Ra(e){var t;let{component:o,formData:i,handleChange:n,placeholder:a="Select an option",index:l,componentKey:s,formErrors:d}=e;const[c,p]=(0,r.useState)(!1),[h,u]=(0,r.useState)((null===(t=i[o.key])||void 0===t?void 0:t.value)||""),x=(0,r.useRef)(null),m=e=>{u(e.label),p(!1),n(o.key,e)},f=e=>{x.current&&!x.current.contains(e.target)&&p(!1)};return(0,r.useEffect)((()=>(document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f))),[]),(0,I.jsxs)(La,{ref:x,index:l,children:[(0,I.jsx)(Ca,{children:o.label}),o.data.values.length>8?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Ea,{onClick:()=>p((e=>!e)),children:[h||a,(0,I.jsx)(Na,{className:c?"up":"",children:"\u25bc"})]}),(0,I.jsx)(Fa,{isOpen:c,children:o.data.values.map(((e,t)=>(0,I.jsx)(Ia,{className:h===e.label?"selected":"",onClick:()=>m(e),children:e.label},t)))})]}):(0,I.jsx)(I.Fragment,{children:(0,I.jsx)(Ma,{children:o.data.values.map(((e,t)=>(0,I.jsx)(Pa,{children:(0,I.jsx)(Ba,{selected:h===e.label,onClick:()=>m(e),children:e.label})})))})}),(g=s,g in d?(0,I.jsx)(Da,{children:"This field is required"}):null)]});var g}const Ua=d.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(er().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Wa=d.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,qa=d.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Oa=d.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Ya=d.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Va=(d.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,d.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Ha(e){let{component:t,formData:o,handleChange:i,index:n,componentKey:a,formErrors:l}=e;const[s,d]=(0,r.useState)(o[t.key]||"");return(0,I.jsxs)(Ua,{index:n,children:[(0,I.jsx)(Ca,{children:t.label}),t.values.map((e=>(0,I.jsxs)(qa,{children:[(0,I.jsx)(Oa,{onClick:()=>{(e=>{d(e),i(t.key,e)})(e)},children:(0,I.jsx)(Ya,{selected:s.label==e.label})}),(0,I.jsx)(Wa,{children:e.label})]}))),(c=a,c in l?(0,I.jsx)(Va,{children:"This field is required"}):null)]});var c}function Ka(e){let{formSchema:t,onPriceChange:o,basePrice:i,formData:n,setFormData:a,formErrors:l}=e;(0,r.useEffect)((()=>{d(n)}),[n]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},d=e=>{let r=parseFloat(i)||0,n=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),r=!isNaN(Number(o.value));o&&o.value&&r&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(n-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var r;return o.value===(null===(r=e[t.key])||void 0===r?void 0:r.value)})),i=!isNaN(Number(o.value));o&&i&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?n-=parseFloat(o.value.slice(1)):r=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var r;return o.value===(null===(r=e[t.key])||void 0===r?void 0:r.value)})),i=!isNaN(Number(o.value));o&&i&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?n-=parseFloat(o.value.slice(1)):r=parseFloat(o.value))}}));const a=r+n,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,I.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,I.jsx)(Sa,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,I.jsx)(Ra,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,I.jsx)(Ha,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}var Xa=o(59162),Qa=o(5633),Ja=o(73556),Za=o(16104),Ga=o(88620),el=o(57526);o(44014),o(70045),o(5084);function tl(e){var t,o,i;let{productId:n,setSearchParams:s,searchParams:d}=e;const{restaurantName:h}=(0,a.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:h,m=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let f=null;const{response:g,isLoading:v}=(0,pa.VL)({productId:n,onSuccess:()=>{}}),{response:b}=(0,Za.$)({productId:n});var w;((0,r.useEffect)((()=>{if(!v&&g){var e;K(parseFloat(null===g||void 0===g?void 0:g.en_price)||0),Q(parseFloat(null===g||void 0===g?void 0:g.en_price)||0);const r=parseFloat(null===g||void 0===g||null===(e=g.category)||void 0===e?void 0:e.discount)||0,i=parseFloat(null===g||void 0===g?void 0:g.discount)||0;if(ee(0===r?i:r),null!==m&&void 0!==m&&m.id&&null!==g&&void 0!==g&&g.id){var t,o;const e=(null===m||void 0===m||null===(t=m.branches)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.id)||null;(0,vo.trackItemView)(m.id,g.id,g.category_id,e,{name:g.en_name,price:parseFloat(g.en_price)||0})}}}),[v]),er().isEmpty(null===g||void 0===g?void 0:g.form_json))||(f=er().isEmpty(JSON.parse(null===g||void 0===g?void 0:g.form_json))?null===g||void 0===g||null===(w=g.category)||void 0===w?void 0:w.form_json:null===g||void 0===g?void 0:g.form_json);const[j,C]=(0,r.useState)({});(0,r.useEffect)((()=>{if(!er().isEmpty(f)){var e;const t=JSON.parse(f);if(C(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===g||void 0===g?void 0:g.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));A((()=>({...(0,Ja.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[f]);const[k,A]=(0,r.useState)({}),[$,z]=(0,r.useState)({}),_=(0,l.wA)(),[T,S]=(0,r.useState)(1),[L,E]=(0,r.useState)(!1),N=(0,r.useRef)(null),[F,M]=(0,r.useState)(!1),[B,D]=(0,r.useState)(1),[R,U]=(0,r.useState)({x:0,y:0}),[W,q]=(0,r.useState)(!1),O=(0,r.useRef)(null),Y=(0,r.useRef)(null),V=(0,r.useRef)(0),[H,K]=(0,r.useState)(parseFloat(null===g||void 0===g?void 0:g.en_price)||0),[X,Q]=(0,r.useState)(parseFloat(null===g||void 0===g?void 0:g.en_price)||0),[J,Z]=(0,r.useState)(""),[G,ee]=(0,r.useState)(0),te=(0,P.xp)(g),oe=!te&&(Boolean(null===g||void 0===g?void 0:g.out_of_stock)||1===Number(null===g||void 0===g?void 0:g.out_of_stock)),re=e=>{Q(parseFloat(e)||0)},[ie,ne]=(0,r.useState)(!0),[ae,de]=(0,r.useState)(0),ce=()=>{ne(!1),de(0),setTimeout((()=>{const e=new URLSearchParams(d);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800)},[pe,he]=(0,r.useState)(!1),ue=()=>{E(!0),de(ae+1)},xe=()=>{E(!0),de(ae-1)},me=(0,r.useRef)(null),[fe,ge]=(0,r.useState)(null),ve=null!==m&&void 0!==m&&m.logoURL?`https://storage.googleapis.com/menugic-images/${m.logoURL}`:null,ye=()=>{D(1),U({x:0,y:0}),M(!0)};(0,r.useEffect)((()=>{const e=()=>{ce()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const be=2===(null===j||void 0===j?void 0:j.version)&&Array.isArray(null===j||void 0===j?void 0:j.sizes);let we=[...null!==(t=null===g||void 0===g?void 0:g.images)&&void 0!==t?t:[]];const je=we.findIndex((e=>e.id===g.new_cover_id));if(je>0){const[e]=we.splice(je,1);we.unshift(e)}const[Ce,ke]=(0,r.useState)({}),Ae=e=>{ke((t=>({...t,[e]:!0})))},$e="en"===(null===m||void 0===m?void 0:m.activeLanguage)?null===g||void 0===g?void 0:g.en_description:null===g||void 0===g?void 0:g.ar_description,ze=(0,le.Q)(null===m||void 0===m?void 0:m.currency),_e=(null===m||void 0===m?void 0:m.product_details_carousel_style)||"normal";return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Cn.z,{CloseAnimation:ie,onClick:ce}),(0,I.jsx)(Cn.Z,{CloseAnimation:ie,$premiumMobile:!v,children:!v&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(kn.Tn,{CloseAnimation:ie,children:[(0,I.jsx)(kn.k8,{onClick:ce,CloseAnimation:ie,type:"button",children:(0,I.jsx)(kn.Z3,{})}),(0,I.jsx)(kn.N0,{activeLanguage:null===m||void 0===m?void 0:m.activeLanguage,children:"en"==m.activeLanguage?null===g||void 0===g||null===(o=g.category)||void 0===o?void 0:o.en_category:null===g||void 0===g||null===(i=g.category)||void 0===i?void 0:i.ar_category}),(0,I.jsx)(kn.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),he(!0),setTimeout((()=>{he(!1)}),4e3)},CloseAnimation:ie,children:pe?(0,I.jsx)(Zi.RXm,{}):(0,I.jsx)(c.zU_,{})})]}),(0,I.jsx)($n,{squareDimension:null===g||void 0===g?void 0:g.square_dimension,CloseAnimation:ie,isNormalCarousel:"normal"===_e,children:1===we.length?(0,I.jsx)(_n,{carouselIndex:0,children:(0,I.jsx)(Tn,{children:(0,I.jsxs)(Sn,{children:[!Ce[0]&&(0,I.jsx)(Nn,{children:(0,I.jsx)(En,{})}),(0,I.jsx)(Fn,{src:we[0].url?(0,y.V)(we[0].url):ve||"",onLoad:()=>Ae(0),onError:e=>{ve&&e.target.src!==ve&&(e.target.src=ve)},CloseAnimation:ie,Loaded:Ce[0],alt:"Image 0"}),(0,I.jsx)(la,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})})}):"normal"===_e?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Mn,{CloseAnimation:ie,onClick:()=>{E(!0),0!==ae&&xe()}}),(0,I.jsx)(Pn,{CloseAnimation:ie,onClick:()=>{E(!0),we.length>ae+1&&ue()}}),(0,I.jsx)(_n,{carouselIndex:ae,ref:me,onTouchStart:e=>{ge(e.touches[0].clientX)},onTouchMove:e=>{if(fe){const t=e.touches[0].clientX-fe;t>5?0!==ae&&xe():t<-5&&g.images.length>ae+1&&ue(),ge(null)}},children:we.map(((e,t)=>(0,I.jsx)(Tn,{children:(0,I.jsxs)(Sn,{children:[!Ce[t]&&(0,I.jsx)(Nn,{children:(0,I.jsx)(En,{})}),(0,I.jsx)(Fn,{src:Ce[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):ve||"":"",onLoad:()=>Ae(t),onError:e=>{ve&&e.target.src!==ve&&(e.target.src=ve)},CloseAnimation:ie,Loaded:Ce[t],alt:`Image ${t}`}),ae===t&&(0,I.jsx)(la,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})},e.id||t)))})]}):"effect-cards"===_e?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Mn,{CloseAnimation:ie,onClick:()=>N.current&&N.current.slidePrev()}),(0,I.jsx)(zn,{children:(0,I.jsx)(Ga.RC,{modules:[el.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{N.current=e},onSlideChange:e=>{de(e.realIndex),E(!0)},children:we.map(((e,t)=>(0,I.jsx)(Ga.qr,{children:(0,I.jsxs)(Sn,{children:[!Ce[t]&&(0,I.jsx)(Nn,{children:(0,I.jsx)(En,{})}),(0,I.jsx)(Fn,{src:Ce[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):ve||"":"",onLoad:()=>Ae(t),onError:e=>{ve&&e.target.src!==ve&&(e.target.src=ve)},CloseAnimation:ie,Loaded:Ce[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,I.jsx)(la,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})},e.id||t)))},null===g||void 0===g?void 0:g.id)}),(0,I.jsx)(Pn,{CloseAnimation:ie,onClick:()=>N.current&&N.current.slideNext()})]}):(0,I.jsx)(I.Fragment,{children:(0,I.jsx)(zn,{children:(0,I.jsx)(Ga.RC,{onSwiper:e=>{N.current=e},onSlideChange:e=>{de(e.realIndex),E(!0)},modules:[el.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:we.map(((e,t)=>(0,I.jsx)(Ga.qr,{children:(0,I.jsxs)(Sn,{children:[!Ce[t]&&(0,I.jsx)(Nn,{children:(0,I.jsx)(En,{})}),(0,I.jsx)(Fn,{src:Ce[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):ve||"":"",onLoad:()=>Ae(t),onError:e=>{ve&&e.target.src!==ve&&(e.target.src=ve)},CloseAnimation:ie,Loaded:Ce[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,I.jsx)(la,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})},e.id||t)))},null===g||void 0===g?void 0:g.id)})})}),1!==we.length&&"normal"!==_e&&(0,I.jsx)(ja,{images:we,carouselIndex:ae,CloseAnimation:ie,carouselSwiped:L}),(0,I.jsx)(Rn,{children:(0,I.jsx)(Un,{children:(0,I.jsxs)(Wn,{CloseAnimation:ie,activeLanguage:m.activeLanguage,children:[(0,I.jsx)(qn,{activeLanguage:m.activeLanguage,children:"en"==m.activeLanguage?null===g||void 0===g?void 0:g.en_name:null===g||void 0===g?void 0:g.ar_name}),!er().isEmpty(null===g||void 0===g?void 0:g.en_price)&&(0,I.jsxs)(Vn,{children:[(0,I.jsx)(Hn,{activeLanguage:m.activeLanguage,discounted:0!=G,children:(0,se.T)(X,ze)}),0!=G&&(0,I.jsx)(Kn,{activeLanguage:m.activeLanguage,children:(0,se.T)(X*(1-parseFloat(G)/100),ze)})]}),(0,I.jsx)(On,{activeLanguage:m.activeLanguage,dangerouslySetInnerHTML:{__html:$e}}),te&&(0,I.jsx)(Yn,{children:(0,P.YO)(m.activeLanguage)}),oe&&(0,I.jsx)(Yn,{children:"en"===m.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,I.jsx)(Qa.A,{macros:null===g||void 0===g?void 0:g.macros,activeLanguage:null===m||void 0===m?void 0:m.activeLanguage}),be&&(0,I.jsx)(Xa.A,{options:j,formData:k,setFormData:A,formErrors:$,activeLanguage:m.activeLanguage,basePrice:null===g||void 0===g?void 0:g.en_price,onPriceChange:re}),!be&&(null===j||void 0===j?void 0:j.components)&&(0,I.jsx)(Ka,{formSchema:j,onPriceChange:re,formData:k,setFormData:A,basePrice:null===g||void 0===g?void 0:g.en_price,formErrors:$}),(0,I.jsxs)(ia,{activeLanguage:m.activeLanguage,children:[(0,I.jsx)(na,{children:"en"==m.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,I.jsx)(aa,{activeLanguage:m.activeLanguage,onChange:e=>Z(e.target.value),placeholder:"en"==m.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),te&&(0,I.jsx)(Qn,{CloseAnimation:ie,children:(0,I.jsx)(Jn,{disabled:!0,"aria-disabled":"true",style:{opacity:.55,cursor:"not-allowed"},children:(0,P.YO)(m.activeLanguage)})}),!oe&&!te&&(0,I.jsxs)(Qn,{CloseAnimation:ie,children:[(0,I.jsxs)(Gn,{CloseAnimation:ie,children:[(0,I.jsx)(ea,{onClick:()=>{S(T+1)},children:"+"}),(0,I.jsx)(oa,{children:T}),(0,I.jsx)(ta,{onClick:()=>{T>1&&S(T-1)},children:"-"})]}),(0,I.jsxs)(Jn,{onClick:()=>{if(te)return;if(be){var e;const t={};if((null===(e=j.sizes)||void 0===e?void 0:e.length)>0&&(null===k||void 0===k||!k.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void z(t)}else if("{}"!==JSON.stringify(j)){const e=function(e,t){const o={},r=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return r.forEach((e=>{var r;e in t&&0!==(null===(r=t[e])||void 0===r?void 0:r.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(j,k);if(Object.keys(e).length>0)return void z(e)}let t=X*(1-parseFloat(G)/100);if(setTimeout((()=>{const e=new URLSearchParams(d);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800),null!==m&&void 0!==m&&m.id&&null!==g&&void 0!==g&&g.id){var o,r;const e=(null===m||void 0===m||null===(o=m.branches)||void 0===o||null===(r=o[0])||void 0===r?void 0:r.id)||null;(0,vo.trackAddToCart)(m.id,g.id,g.category_id,T,e,{name:g.en_name,price:t})}_((0,uo.bE)(x,g,T,k,t,J)),ne(!1),S(1)},children:["en"==m.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",X>0&&(0,I.jsx)(Zn,{children:(0,se.T)(T*(X*(1-G/100)),ze)})]})]})]})}),F&&(0,I.jsxs)(sa,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;Y.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-V.current<300&&(D((e=>e>1?1:2.5)),U({x:0,y:0})),V.current=t,O.current={x:e.touches[0].clientX,y:e.touches[0].clientY},q(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,r=Math.hypot(t,o);if(Y.current){const e=r/Y.current;D((t=>Math.min(Math.max(t*e,1),5)))}Y.current=r}else if(1===e.touches.length&&W&&B>1){const t=e.touches[0].clientX-O.current.x,o=e.touches[0].clientY-O.current.y;U((e=>({x:e.x+t,y:e.y+o}))),O.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{Y.current=null,q(!1)},children:[(0,I.jsx)(da,{onClick:()=>M(!1),children:(0,I.jsx)(p.$8F,{})}),(0,I.jsx)(ca,{src:(()=>{const e=we[ae];return e?e.url?(0,y.V)(e.url):ve||"":""})(),style:{transform:`scale(${B}) translate(${R.x/B}px, ${R.y/B}px)`},alt:"Zoom"})]})]})}const ol=d.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,rl=d.Ay.div`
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
  animation: ${ol} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,il=d.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,nl=d.Ay.div`
  display: flex;
  gap: 10px;
`,al=d.Ay.button`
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
`,ll=d.Ay.button`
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

`,sl=e=>{let{onInstall:t,onDismiss:o,restaurantName:r,showInstallPopup:i}=e;return(0,I.jsxs)(rl,{showInstallPopup:i,children:[(0,I.jsxs)(il,{children:["Access ",(0,I.jsx)("b",{children:r})," anytime with one tap ",(0,I.jsx)("b",{children:"Install The App!"})]}),(0,I.jsxs)(nl,{children:[(0,I.jsx)(al,{onClick:t,children:"Install"}),(0,I.jsx)(ll,{onClick:o,children:"Dismiss"})]})]})};var dl=o(17123);const cl=d.Ay.section`
  padding: var(--sp-5) 0 var(--sp-4);
`,pl=d.Ay.div`
  display: flex;
  gap: var(--sp-4);
  align-items: flex-start;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,hl=d.Ay.div`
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
`,ul=d.Ay.div`
  flex: 1;
  min-width: 0;
`,xl=d.Ay.h1`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--sp-1);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,ml=d.Ay.p`
  font-size: var(--text-sm);
  color: var(--c-text-2);
  margin-bottom: var(--sp-3);
`,fl=d.Ay.section`
  margin-bottom: var(--sp-8);
`,gl=d.Ay.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--sp-4);
`,vl=d.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,yl=d.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--sp-3);
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,bl=d.Ay.div`
  height: calc(var(--bnav-h) + var(--cart-bar-h) + var(--sp-4));
  @media (min-width: 768px) { height: var(--sp-8); }
`;function wl(){var e,t;const o=(0,l.wA)(),[d,c]=(0,n.ok)(),p=d.get("productId"),{restaurantName:u}=(0,a.g)(),g=window.location.hostname.split(".")[0],b="menugic"!==g&&"localhost"!==g&&"www"!==g&&"api"!==g&&"staging-api"!==g?g:u,w=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[b]})),j=(0,l.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[b])||void 0===o?void 0:o.activeLanguage)||"en"})),C=(0,l.d4)((e=>e.cart[b]||[])),k=C.reduce(((e,t)=>e+t.quantity),0),A=C.reduce(((e,t)=>e+t.price*t.quantity),0),[$,z]=(0,r.useState)(""),[_,T]=(0,r.useState)(!1),[S,L]=(0,r.useState)(null),[E,N]=(0,r.useState)(!1),[F,D]=(0,r.useState)(!1),[R,U]=(0,r.useState)(null),[W,O]=(0,r.useState)("all"),[Y,V]=(0,r.useState)("recommended"),[H,X]=(0,r.useState)("home"),[J,Z]=(0,r.useState)(null),[G,ee]=(0,r.useState)(!0),te=(0,r.useRef)({});(0,r.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===j?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[j]),(0,r.useEffect)((()=>{if(null!==w&&void 0!==w&&w.id){var e,t;const o=(null===w||void 0===w||null===(e=w.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,vo.trackVisit)(w.id,o),(0,vo.trackPageView)(w.id,o)}}),[null===w||void 0===w?void 0:w.id]),(0,r.useEffect)((()=>{const e=e=>{e.preventDefault(),Z(e),ee(!0)};return window.addEventListener("beforeinstallprompt",e),()=>window.removeEventListener("beforeinstallprompt",e)}),[]);let oe={};try{oe=JSON.parse((null===w||void 0===w?void 0:w.features)||"{}")}catch{oe={}}const re=(0,r.useMemo)((()=>[...(null===w||void 0===w?void 0:w.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)))),[null===w||void 0===w?void 0:w.categories]);(0,r.useEffect)((()=>{!R&&re.length>0&&U(re[0].id)}),[re,R]);(0,r.useMemo)((()=>re.flatMap((e=>(e.products||[]).filter((e=>!e.hide)).map((t=>({...t,_categoryId:e.id})))))),[re]);const ie=(0,r.useMemo)((()=>re.map((e=>{let t=(e.products||[]).filter((e=>!e.hide));if("best_seller"===W?t=t.filter((e=>e.is_best_seller)):"new"===W?t=t.filter((e=>e.new)):"offers"===W?t=t.filter((e=>e.discount&&e.discount>0)):"popular"===W&&(t=t.filter((e=>e.featured))),$.trim()){const e=$.toLowerCase();t=t.filter((t=>{const o="ar"===j&&t.ar_name||t.en_name;return null===o||void 0===o?void 0:o.toLowerCase().includes(e)}))}return"popular"===Y?t=[...t].sort(((e,t)=>(t.is_best_seller?1:0)-(e.is_best_seller?1:0))):"price_low"===Y?t=[...t].sort(((e,t)=>(parseFloat(e.en_price)||0)-(parseFloat(t.en_price)||0))):"price_high"===Y?t=[...t].sort(((e,t)=>(parseFloat(t.en_price)||0)-(parseFloat(e.en_price)||0))):"newest"===Y&&(t=[...t].sort(((e,t)=>(t.id||0)-(e.id||0)))),{...e,filteredProducts:t}})).filter((e=>e.filteredProducts.length>0||(0,P.$1)(e)&&!(e.products||[]).some((e=>!e.hide))&&"all"===W&&!$.trim()))),[re,W,Y,$,j]);(0,r.useEffect)((()=>{const e=new IntersectionObserver((e=>{e.forEach((e=>{e.isIntersecting&&U(e.target.dataset.categoryId)}))}),{rootMargin:"-100px 0px -60% 0px",threshold:0});return Object.values(te.current).forEach((t=>{t&&e.observe(t)})),()=>e.disconnect()}),[ie]);const ne=e=>{document.body.style.overflow=null==e?"auto":"hidden",L(e)};(0,r.useEffect)((()=>{const e=d.get("popup");if("feedback"===e||"contactForm"===e){ne(e);const t=new URLSearchParams(d);t.delete("popup"),c(t,{replace:!0})}}),[]);const le=e=>{U(e);const t=te.current[e];if(t){const e=116,o=t.getBoundingClientRect().top+window.scrollY-e;window.scrollTo({top:o,behavior:"smooth"})}},se=e=>{const t=new URLSearchParams(d);t.set("productId",e.id),c(t)},de=(e,t)=>{o((0,uo.bE)(b,e,1,{},parseFloat(e.en_price)||0,"","both")),(0,vo.trackAddToCart)(null===w||void 0===w?void 0:w.id,e.id,1),s.oR.success("ar"===j?"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629!":"Added to cart!",{position:"bottom-center",autoClose:1500})};let ce={};try{ce="string"===typeof(null===w||void 0===w?void 0:w.theme)?JSON.parse(w.theme):(null===w||void 0===w?void 0:w.theme)||{}}catch{ce={}}const pe=(null===w||void 0===w?void 0:w.sliderImages)||[],he=(!0===(null===w||void 0===w?void 0:w.show_slider_image)||1===(null===w||void 0===w?void 0:w.show_slider_image)||"1"===(null===w||void 0===w?void 0:w.show_slider_image))&&pe.length>0,ue="ar"===j?(null===w||void 0===w?void 0:w.ar_slogan)||(null===w||void 0===w?void 0:w.en_slogan):(null===w||void 0===w?void 0:w.en_slogan)||"",xe="ar"===j?(null===w||void 0===w?void 0:w.ar_slogan_subtext)||(null===w||void 0===w?void 0:w.en_slogan_subtext):(null===w||void 0===w?void 0:w.en_slogan_subtext)||"";return(0,I.jsxs)(x,{children:[(0,I.jsx)(h,{$mainColor:ce.mainColor,$bgColor:ce.backgroundColor,$textColor:ce.textColor,$mainColorHover:ce.mainColor?ce.mainColor+"dd":void 0}),(0,I.jsx)(i.Z,{restaurant:w,activeLanguage:j}),(0,I.jsx)(M,{restaurant:w,restaurantName:b,activeLanguage:j,cartCount:k,onCartClick:()=>{var e;null!==(e=oe)&&void 0!==e&&e.cart&&(window.history.pushState({},""),ne("cart"))},onLanguageToggle:()=>{const e="ar"===j?"en":"ar";o((0,dl.y)({name:b,activeLanguage:e}))},onSearchChange:z,searchText:$,onMobileSearchOpen:()=>T(!0),onLogoClick:()=>window.scrollTo({top:0,behavior:"smooth"})}),(0,I.jsx)(cl,{children:(0,I.jsxs)(pl,{children:[(0,I.jsx)(hl,{children:null!==w&&void 0!==w&&w.logoURL?(0,I.jsx)("img",{src:(0,y.V)(w.logoURL),alt:""}):((null===w||void 0===w?void 0:w.name)||"M").charAt(0).toUpperCase()}),(0,I.jsxs)(ul,{children:[(0,I.jsx)(xl,{children:(null===w||void 0===w?void 0:w.name)||b}),(ue||xe)&&(0,I.jsx)(ml,{children:ue||xe})]})]})}),he&&(0,I.jsx)(Ft,{sliderImages:pe,activeLanguage:j}),(0,I.jsx)(q,{categories:re,activeCategory:R,onCategoryClick:le,activeLanguage:j}),(0,I.jsxs)(m,{children:[(0,I.jsx)(K,{categories:re,activeCategory:R,onCategoryClick:le,activeLanguage:j}),(0,I.jsxs)(f,{children:[(0,I.jsx)(ae,{activeFilter:W,onFilterChange:O,sortBy:Y,onSortChange:V,activeLanguage:j}),ie.map((e=>{const t="ar"===j?e.ar_category:e.en_category;return(0,I.jsxs)(fl,{ref:t=>{te.current[e.id]=t},"data-category-id":e.id,children:[(0,I.jsxs)(gl,{children:[(0,I.jsxs)(v,{children:[t,(0,P.$1)(e)&&(0,I.jsx)(B.MV,{lang:j,style:{marginInlineStart:8}})]}),(0,I.jsxs)(vl,{children:[e.filteredProducts.length," ",1===e.filteredProducts.length?Q("item",j):Q("items",j)]})]}),(0,P.$1)(e)&&0===e.filteredProducts.length&&(0,I.jsx)(B.nE,{lang:j}),(0,I.jsx)(yl,{children:e.filteredProducts.map((e=>(0,I.jsx)(_e,{product:e,activeLanguage:j,currency:null===w||void 0===w?void 0:w.currency,onProductClick:se,onQuickAdd:de,layout:"horizontal"},e.id)))})]},e.id)}))]})]}),(0,I.jsx)(ao,{restaurant:w,activeLanguage:j}),(0,I.jsx)(bl,{}),(0,I.jsx)(Ie,{activeTab:H,onTabChange:e=>{if(X(e),"home"===e)window.scrollTo({top:0,behavior:"smooth"});else if("menu"===e){const e=document.querySelector("[data-category-id]");if(e){const t=e.getBoundingClientRect().top+window.scrollY-120;window.scrollTo({top:t,behavior:"smooth"})}}else if("search"===e)T(!0);else if("cart"===e){var t;null!==(t=oe)&&void 0!==t&&t.cart&&(window.history.pushState({},""),ne("cart"))}else"more"===e&&N(!0)},cartCount:k,activeLanguage:j}),(0,I.jsx)(We,{cartCount:k,cartTotal:A,currency:null===w||void 0===w?void 0:w.currency,onViewCart:()=>{var e;null!==(e=oe)&&void 0!==e&&e.cart&&(window.history.pushState({},""),ne("cart"))},activeLanguage:j}),(0,I.jsx)(rt,{show:_,onClose:()=>T(!1),categories:re,activeLanguage:j,currency:null===w||void 0===w?void 0:w.currency,onProductClick:se}),(0,I.jsx)(ct,{show:E,onClose:()=>N(!1),onAction:e=>{switch(e){case"info":case"hours":D(!0);break;case"branches":window.history.pushState({},""),ne("location");break;case"contact":window.history.pushState({},""),ne("contactForm");break;case"about":window.history.pushState({},""),ne("about");break;case"share":window.history.pushState({},""),ne("share");break;case"feedback":window.history.pushState({},""),ne("feedback")}},activeLanguage:j}),(0,I.jsx)(kt,{show:F,onClose:()=>D(!1),restaurant:w,activeLanguage:j}),(0,I.jsx)(Ji,{restaurant:w,showPopup:S,popupHandler:ne}),(null===(e=oe)||void 0===e?void 0:e.cart)&&(0,I.jsx)(pi,{restaurant:w,showPopup:S,popupHandler:ne}),(0,I.jsx)(yn,{showPopup:S,popupHandler:ne,activeCategory:R}),(0,I.jsx)(bn.A,{restaurant:w,showPopup:S,popupHandler:ne}),(0,I.jsx)(wn.A,{restaurant:w,showPopup:S,popupHandler:ne}),(0,I.jsx)(jn.A,{restaurant:w,showPopup:S,popupHandler:ne}),p&&(0,I.jsx)(tl,{productId:p,searchParams:d,setSearchParams:c}),(null===(t=oe)||void 0===t?void 0:t.install_app)&&(0,I.jsx)(sl,{showInstallPopup:G,onInstall:async()=>{if(!J)return;J.prompt();await J.userChoice;Z(null),ee(!1)},restaurantName:b,onDismiss:()=>ee(!1)})]})}},72929:(e,t,o)=>{o.d(t,{Z:()=>s,z:()=>l});var r=o(41190);const i=r.i7`
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(4px);
  }
`,n=r.i7`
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
`,a=r.i7`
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
`,l=r.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 299;
  opacity: ${e=>e.CloseAnimation?1:0};
  animation: ${e=>e.CloseAnimation?i:"none"}
    0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: auto;
`,s=r.Ay.div`
  position: fixed;
  width: 92%;
  height: calc(
    100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
  max-height: calc(
    100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 90px
  );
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
//# sourceMappingURL=2110.0e79954f.chunk.js.map
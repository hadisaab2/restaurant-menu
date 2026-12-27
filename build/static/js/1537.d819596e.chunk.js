"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[1537],{24108:(e,t,o)=>{o.r(t),o.d(t,{default:()=>$n});var i=o(82483),r=o(83279),n=o(99891),a=o(93376),l=o(91965),s=o(73422),c=o(41190),d=o(42751),p=o(22829);const h=c.DU`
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
`;var y=o(58821);const b=c.Ay.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  height: var(--header-h);
  transition: box-shadow var(--dur-normal) var(--ease-in-out);
  &.scrolled { box-shadow: var(--shadow-sm); }
`,w=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  height: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,j=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-width: 0;
  flex-shrink: 0;
`,k=c.Ay.a`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  text-decoration: none;
  min-width: 0;
  cursor: pointer;
`,A=c.Ay.div`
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
`,C=c.Ay.span`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-md);
  color: var(--c-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  [dir="rtl"] & { font-family: var(--font-ar); }
`,$=c.Ay.div`
  flex: 1;
  max-width: 400px;
  position: relative;
  display: none;
  @media (min-width: 768px) { display: flex; align-items: center; }
`,_=c.Ay.div`
  position: absolute;
  inset-inline-start: var(--sp-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--c-text-3);
  pointer-events: none;
  display: flex;
`,z=c.Ay.input`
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
`,L=c.Ay.button`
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
`,S=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  margin-inline-start: auto;
`,F=c.Ay.button`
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
`,T=(0,c.Ay)(F)`
  display: flex;
  @media (min-width: 768px) { display: none; }
`,E=(0,c.Ay)(F)``,M=c.Ay.span`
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
`;var I=o(56723);function P(e){let{restaurant:t,restaurantName:o,activeLanguage:r,cartCount:n,onCartClick:a,onLanguageToggle:l,onSearchChange:s,searchText:c,onMobileSearchOpen:d,onLogoClick:p}=e;const h=(null===t||void 0===t?void 0:t.name)||o||"",[u,x]=(0,i.useState)(!1);return(0,i.useEffect)((()=>{const e=()=>x(window.scrollY>10);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)}),[]),(0,I.jsx)(b,{className:u?"scrolled":"",children:(0,I.jsxs)(w,{children:[(0,I.jsx)(j,{children:(0,I.jsxs)(k,{onClick:p,children:[(0,I.jsx)(A,{children:null!==t&&void 0!==t&&t.logoURL?(0,I.jsx)("img",{src:(0,y.V)(t.logoURL),alt:""}):h.charAt(0).toUpperCase()}),(0,I.jsx)(C,{children:h})]})}),(0,I.jsxs)($,{children:[(0,I.jsx)(_,{children:(0,I.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]})}),(0,I.jsx)(z,{type:"search",placeholder:"ar"===r?"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...":"Search menu...",value:c,onChange:e=>null===s||void 0===s?void 0:s(e.target.value)}),c&&(0,I.jsx)(L,{onClick:()=>null===s||void 0===s?void 0:s(""),children:(0,I.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),(0,I.jsxs)(S,{children:[(0,I.jsx)(T,{onClick:d,"aria-label":"Search",children:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]})}),(0,I.jsx)(F,{onClick:l,"aria-label":"Switch language",children:"ar"===r?"EN":"\u0639"}),(0,I.jsxs)(E,{onClick:a,"aria-label":"Cart",children:[(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"}),(0,I.jsx)("path",{d:"M16 10a4 4 0 01-8 0"})]}),n>0&&(0,I.jsx)(M,{children:n})]})]})]})})}var B=o(35979),N=o(27470);const W=c.Ay.nav`
  position: sticky;
  top: var(--header-h);
  z-index: 40;
  background: var(--c-surface);
  border-bottom: 1px solid var(--c-border);
  @media (min-width: 768px) { display: none; }
`,D=c.Ay.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 0 var(--sp-4);
  &::-webkit-scrollbar { display: none; }
`,R=c.Ay.ul`
  display: flex;
  gap: var(--sp-1);
  padding: var(--sp-2) 0;
  width: max-content;
  list-style: none;
  margin: 0;
`,O=c.Ay.button`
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
`;function Y(e){let{categories:t,activeCategory:o,onCategoryClick:r,activeLanguage:n}=e;const a=(0,i.useRef)(null),l=(0,i.useRef)({});return(0,i.useEffect)((()=>{const e=l.current[o];e&&e.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})}),[o]),(0,I.jsx)(W,{"aria-label":"Categories",children:(0,I.jsx)(D,{children:(0,I.jsx)(R,{ref:a,role:"tablist",children:null===t||void 0===t?void 0:t.map((e=>{const t="ar"===n?e.ar_category:e.en_category;return(0,I.jsx)("li",{ref:t=>{l.current[e.id]=t},children:(0,I.jsxs)(O,{$active:o===e.id,onClick:()=>r(e.id),role:"tab","aria-selected":o===e.id,children:[t,(0,B.$1)(e)&&(0,I.jsx)(N.MV,{lang:n,style:{marginInlineStart:6,fontSize:9}})]})},e.id)}))})})})}const U=c.Ay.aside`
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
`,q=c.Ay.ul`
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
`,H=c.Ay.span`
  margin-inline-start: auto;
  font-size: var(--text-xs);
  color: var(--c-text-3);
  font-weight: 400;
`;function K(e){let{categories:t,activeCategory:o,onCategoryClick:i,activeLanguage:r}=e;return(0,I.jsx)(U,{"aria-label":"Categories",children:(0,I.jsx)(q,{children:null===t||void 0===t?void 0:t.map((e=>{var t;const n="ar"===r?e.ar_category:e.en_category,a=(null===(t=e.products)||void 0===t?void 0:t.length)||0;return(0,I.jsx)("li",{children:(0,I.jsxs)(V,{$active:o===e.id,onClick:()=>i(e.id),children:[(0,I.jsxs)("span",{children:[n,(0,B.$1)(e)&&(0,I.jsx)(N.MV,{lang:r,style:{marginInlineStart:6,fontSize:9}})]}),a>0&&(0,I.jsx)(H,{children:a})]})},e.id)}))})})}const X={en:{"search.placeholder":"Search menu...","search.cancel":"Cancel","search.no_results":"No results found","search.no_results_sub":"Try a different search term","nav.home":"Home","nav.menu":"Menu","nav.search":"Search","nav.cart":"Cart","nav.more":"More","promos.title":"Today's Specials","filter.all":"All","filter.best_seller":"Best Sellers","filter.new":"New","filter.offers":"Offers","filter.popular":"Popular","sort.label":"Sort","sort.recommended":"Recommended","sort.popular":"Most Popular","sort.price_low":"Price: Low to High","sort.price_high":"Price: High to Low","sort.newest":"Newest","product.from":"From","product.add":"Add","product.unavailable":"Unavailable","product.quick_add":"Added!","product.cal":"cal","product.best_seller":"Best Seller","product.new_badge":"New","product.offer_badge":"Offer","product.customize":"Customizable","pd.required":"Required","pd.optional":"Optional","pd.max":"Choose up to {n}","pd.add_to_cart":"Add to Cart","pd.update_cart":"Update Cart","pd.notes":"Special Instructions","pd.notes_placeholder":"Any allergies or preferences...","pd.select_required":"Please select all required options","pd.allergen":"Allergen Information","pd.allergen_note":"Please inform our staff of any allergies.","pd.related":"You Might Also Like","cart.title":"Your Cart","cart.empty_title":"Your cart is empty","cart.empty_text":"Browse our menu and discover something delicious.","cart.browse":"Browse Menu","cart.subtotal":"Subtotal","cart.total":"Total","cart.checkout":"Checkout","cart.view":"View Cart","checkout.title":"Checkout","checkout.contact":"Contact Details","checkout.name":"Full Name","checkout.phone":"Phone Number","checkout.delivery_info":"Delivery Address","checkout.address":"Street Address","checkout.building":"Building","checkout.floor":"Floor","checkout.notes":"Delivery Notes","checkout.pickup_info":"Pickup Details","checkout.branch":"Pickup Branch","checkout.table_info":"Dine-in Details","checkout.table":"Table Number","checkout.payment":"Payment Method","checkout.pay_cash":"Cash on Delivery","checkout.pay_card":"Card on Delivery","checkout.place_order":"Place Order","checkout.whatsapp":"Order via WhatsApp","checkout.success_title":"Order Placed!","checkout.success_text":"Your order has been received.","checkout.back_to_menu":"Back to Menu","more.info":"Restaurant Info","more.hours":"Working Hours","more.branches":"Branches","more.contact":"Contact Us","more.share":"Share","more.about":"About Us","more.feedback":"Feedback","info.title":"About","info.hours":"Working Hours","info.contact":"Contact","info.branches":"Our Branches","info.allergy_title":"Allergy Notice","info.allergy_text":"Our kitchen handles common allergens including nuts, dairy, gluten, sesame and eggs. Please inform staff of any allergies before ordering.","branch.title":"Select Branch","recently.title":"Recently Viewed","footer.contact":"Contact","footer.hours":"Hours",items:"items",item:"item"},ar:{"search.placeholder":"\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...","search.cancel":"\u0625\u0644\u063a\u0627\u0621","search.no_results":"\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c","search.no_results_sub":"\u062c\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u0628\u062d\u062b \u0623\u062e\u0631\u0649","nav.home":"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629","nav.menu":"\u0627\u0644\u0642\u0627\u0626\u0645\u0629","nav.search":"\u0628\u062d\u062b","nav.cart":"\u0627\u0644\u0633\u0644\u0629","nav.more":"\u0627\u0644\u0645\u0632\u064a\u062f","promos.title":"\u0639\u0631\u0648\u0636 \u0627\u0644\u064a\u0648\u0645","filter.all":"\u0627\u0644\u0643\u0644","filter.best_seller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b","filter.new":"\u062c\u062f\u064a\u062f","filter.offers":"\u0639\u0631\u0648\u0636","filter.popular":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0637\u0644\u0628\u0627\u064b","sort.label":"\u062a\u0631\u062a\u064a\u0628","sort.recommended":"\u0645\u0648\u0635\u0649 \u0628\u0647","sort.popular":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0634\u0639\u0628\u064a\u0629","sort.price_low":"\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0642\u0644","sort.price_high":"\u0627\u0644\u0633\u0639\u0631: \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649","sort.newest":"\u0627\u0644\u0623\u062d\u062f\u062b","product.from":"\u0645\u0646","product.add":"\u0623\u0636\u0641","product.unavailable":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631","product.quick_add":"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629!","product.cal":"\u0633\u0639\u0631\u0629","product.best_seller":"\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b","product.new_badge":"\u062c\u062f\u064a\u062f","product.offer_badge":"\u0639\u0631\u0636","product.customize":"\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062e\u0635\u064a\u0635","pd.required":"\u0645\u0637\u0644\u0648\u0628","pd.optional":"\u0627\u062e\u062a\u064a\u0627\u0631\u064a","pd.max":"\u0627\u062e\u062a\u0631 \u062d\u062a\u0649 {n}","pd.add_to_cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629","pd.update_cart":"\u062a\u062d\u062f\u064a\u062b \u0627\u0644\u0633\u0644\u0629","pd.notes":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629","pd.notes_placeholder":"\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629 \u0623\u0648 \u062a\u0641\u0636\u064a\u0644\u0627\u062a...","pd.select_required":"\u064a\u0631\u062c\u0649 \u0627\u062e\u062a\u064a\u0627\u0631 \u062c\u0645\u064a\u0639 \u0627\u0644\u062e\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629","pd.allergen":"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u062d\u0633\u0627\u0633\u064a\u0629","pd.allergen_note":"\u064a\u0631\u062c\u0649 \u0625\u0628\u0644\u0627\u063a \u0627\u0644\u0637\u0627\u0642\u0645 \u0628\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629.","pd.related":"\u0642\u062f \u064a\u0639\u062c\u0628\u0643 \u0623\u064a\u0636\u0627\u064b","cart.title":"\u0633\u0644\u062a\u0643","cart.empty_title":"\u0633\u0644\u062a\u0643 \u0641\u0627\u0631\u063a\u0629","cart.empty_text":"\u062a\u0635\u0641\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0648\u0627\u0643\u062a\u0634\u0641 \u0634\u064a\u0626\u0627\u064b \u0644\u0630\u064a\u0630\u0627\u064b.","cart.browse":"\u062a\u0635\u0641\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629","cart.subtotal":"\u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064a","cart.total":"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a","cart.checkout":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","cart.view":"\u0639\u0631\u0636 \u0627\u0644\u0633\u0644\u0629","checkout.title":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","checkout.contact":"\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0627\u062a\u0635\u0627\u0644","checkout.name":"\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644","checkout.phone":"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641","checkout.delivery_info":"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.address":"\u0627\u0644\u0639\u0646\u0648\u0627\u0646","checkout.building":"\u0627\u0644\u0645\u0628\u0646\u0649","checkout.floor":"\u0627\u0644\u0637\u0627\u0628\u0642","checkout.notes":"\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.pickup_info":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645","checkout.branch":"\u0641\u0631\u0639 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645","checkout.table_info":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0637\u0639\u0627\u0645 \u0628\u0627\u0644\u0645\u062d\u0644","checkout.table":"\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629","checkout.payment":"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639","checkout.pay_cash":"\u0646\u0642\u062f\u0627\u064b \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.pay_card":"\u0628\u0637\u0627\u0642\u0629 \u0639\u0646\u062f \u0627\u0644\u062a\u0648\u0635\u064a\u0644","checkout.place_order":"\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628","checkout.whatsapp":"\u0627\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628","checkout.success_title":"\u062a\u0645 \u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628!","checkout.success_text":"\u062a\u0645 \u0627\u0633\u062a\u0644\u0627\u0645 \u0637\u0644\u0628\u0643.","checkout.back_to_menu":"\u0627\u0644\u0639\u0648\u062f\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629","more.info":"\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u0645\u0637\u0639\u0645","more.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644","more.branches":"\u0627\u0644\u0641\u0631\u0648\u0639","more.contact":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627","more.share":"\u0645\u0634\u0627\u0631\u0643\u0629","more.about":"\u0645\u0646 \u0646\u062d\u0646","more.feedback":"\u062a\u0642\u064a\u064a\u0645","info.title":"\u0639\u0646 \u0627\u0644\u0645\u0637\u0639\u0645","info.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644","info.contact":"\u0627\u0644\u0627\u062a\u0635\u0627\u0644","info.branches":"\u0641\u0631\u0648\u0639\u0646\u0627","info.allergy_title":"\u062a\u0646\u0628\u064a\u0647 \u0627\u0644\u062d\u0633\u0627\u0633\u064a\u0629","info.allergy_text":"\u0645\u0637\u0628\u062e\u0646\u0627 \u064a\u062a\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0645\u0648\u0627\u062f \u0627\u0644\u0645\u0633\u0628\u0628\u0629 \u0644\u0644\u062d\u0633\u0627\u0633\u064a\u0629 \u0628\u0645\u0627 \u0641\u064a\u0647\u0627 \u0627\u0644\u0645\u0643\u0633\u0631\u0627\u062a \u0648\u0627\u0644\u0623\u0644\u0628\u0627\u0646 \u0648\u0627\u0644\u063a\u0644\u0648\u062a\u064a\u0646 \u0648\u0627\u0644\u0633\u0645\u0633\u0645 \u0648\u0627\u0644\u0628\u064a\u0636. \u064a\u0631\u062c\u0649 \u0625\u0628\u0644\u0627\u063a \u0627\u0644\u0637\u0627\u0642\u0645 \u0628\u0623\u064a \u062d\u0633\u0627\u0633\u064a\u0629 \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628.","branch.title":"\u0627\u062e\u062a\u0631 \u0627\u0644\u0641\u0631\u0639","recently.title":"\u0634\u0648\u0647\u062f \u0645\u0624\u062e\u0631\u0627\u064b","footer.contact":"\u0627\u062a\u0635\u0644 \u0628\u0646\u0627","footer.hours":"\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644",items:"\u0639\u0646\u0627\u0635\u0631",item:"\u0639\u0646\u0635\u0631"}},Q=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=X[t]&&X[t][e]||e;return o&&Object.entries(o).forEach((e=>{let[t,o]=e;i=i.replace(`{${t}}`,o)})),i},J=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin-bottom: var(--sp-4);
  overflow: hidden;
`,Z=c.Ay.div`
  display: flex;
  gap: var(--sp-2);
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
  &::-webkit-scrollbar { display: none; }
`,G=c.Ay.button`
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
`,ee=c.Ay.button`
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
`,te=c.Ay.div`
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
`,oe=c.Ay.button`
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
`,ie=c.Ay.div`
  position: relative;
`,re=[{key:"all",i18nKey:"filter.all"},{key:"best_seller",i18nKey:"filter.best_seller"},{key:"new",i18nKey:"filter.new"},{key:"offers",i18nKey:"filter.offers"},{key:"popular",i18nKey:"filter.popular"}],ne=[{key:"recommended",i18nKey:"sort.recommended"},{key:"popular",i18nKey:"sort.popular"},{key:"price_low",i18nKey:"sort.price_low"},{key:"price_high",i18nKey:"sort.price_high"},{key:"newest",i18nKey:"sort.newest"}];function ae(e){let{activeFilter:t,onFilterChange:o,sortBy:r,onSortChange:n,activeLanguage:a}=e;const[l,s]=(0,i.useState)(!1),c=(0,i.useRef)(null);return(0,i.useEffect)((()=>{const e=e=>{c.current&&!c.current.contains(e.target)&&s(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)}),[]),(0,I.jsxs)(J,{children:[(0,I.jsx)(Z,{children:re.map((e=>(0,I.jsx)(G,{$active:t===e.key,onClick:()=>o(e.key),children:Q(e.i18nKey,a)},e.key)))}),(0,I.jsxs)(ie,{ref:c,children:[(0,I.jsxs)(ee,{onClick:()=>s(!l),children:[(0,I.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,I.jsx)("path",{d:"M3 6h18M6 12h12M9 18h6"})}),(0,I.jsx)("span",{children:Q("sort.label",a)})]}),l&&(0,I.jsx)(te,{children:ne.map((e=>(0,I.jsxs)(oe,{$active:r===e.key,onClick:()=>{n(e.key),s(!1)},children:[(0,I.jsx)("span",{children:Q(e.i18nKey,a)}),r===e.key&&(0,I.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("polyline",{points:"20 6 9 17 4 12"})})]},e.key)))})]})]})}var le=o(2200),se=o(18907);const ce=c.Ay.div`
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
`,de=c.Ay.div`
  background: var(--c-surface-alt);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  ${e=>e.$vertical?"\n    width: 100%;\n    height: 0;\n    padding-bottom: 75%;\n  ":"\n    width: 110px;\n    min-height: 110px;\n  "}
`,pe=c.Ay.div`
  ${e=>e.$vertical?"position: absolute; top: 0; right: 0; bottom: 0; left: 0;":"width: 100%; height: 100%;"}
  display: flex;
  align-items: center;
  justify-content: center;
  img { width: 100%; height: 100%; object-fit: cover; }
`,he=c.Ay.div`
  position: absolute;
  top: var(--sp-2);
  inset-inline-start: var(--sp-2);
  display: flex;
  flex-direction: column;
  gap: 3px;
  z-index: 1;
`,ue=c.Ay.span`
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 2px 6px;
  border-radius: 3px;
  line-height: 1.3;
  color: #fff;
  background: ${e=>"best_seller"===e.$type?"var(--c-accent)":"new"===e.$type?"var(--c-primary)":"offer"===e.$type?"var(--c-sale)":"var(--c-text-3)"};
`,xe=c.Ay.div`
  flex: 1;
  min-width: 0;
  padding: var(--sp-3);
  display: flex;
  flex-direction: column;
`,ge=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  line-height: 1.3;
  margin-bottom: var(--sp-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,ve=c.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
  line-height: 1.4;
  margin-bottom: var(--sp-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`,me=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  margin-top: auto;
`,fe=c.Ay.div`
  display: flex;
  align-items: baseline;
  gap: var(--sp-1);
  flex-wrap: wrap;
`,ye=c.Ay.span`
  font-weight: 700;
  font-size: var(--text-sm);
  ${e=>e.$sale&&"color: var(--c-sale);"}
`,be=c.Ay.span`
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--c-text-3);
  text-decoration: line-through;
`,we=c.Ay.span`
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,je=c.Ay.button`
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
`,ke=c.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-error);
  font-weight: 500;
`,Ae=c.Ay.span`
  font-size: 9px;
  color: var(--c-text-3);
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Ce=c.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,$e=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
`,_e=c.Ay.div`
  position: absolute;
  bottom: 0;
  inset-inline: 0;
  height: 2px;
  background: var(--c-accent);
  opacity: 0;
  transition: opacity var(--dur-normal);
`;function ze(e){let{product:t,activeLanguage:o,currency:r,onProductClick:n,onQuickAdd:a,layout:l="horizontal"}=e;const s=o||"en",c="ar"===s&&t.ar_name||t.en_name,d="ar"===s&&t.ar_description||t.en_description,p=(0,le.Q)(r),h="vertical"===l,u=(0,i.useMemo)((()=>{if(!t.form_json)return!1;try{const e="string"===typeof t.form_json?JSON.parse(t.form_json):t.form_json;return e&&(Array.isArray(e)&&e.length>0||e.groups&&e.groups.length>0)}catch{return!1}}),[t.form_json]),x=(0,B.xp)(t),g=!x&&(t.out_of_stock||t.hide),v=t.discount&&t.discount>0,m=parseFloat(t.en_price)||0,f=v?m*(1-t.discount/100):m,b=(0,i.useMemo)((()=>{var e;return(null===(e=t.images)||void 0===e?void 0:e.length)>0?(0,y.V)(t.images[0].url):t.new_cover_id_url?(0,y.V)(t.new_cover_id_url):null}),[t]),w=(0,i.useMemo)((()=>{if(!t.macros)return null;try{const e="string"===typeof t.macros?JSON.parse(t.macros):t.macros;return(null===e||void 0===e?void 0:e.calories)||(null===e||void 0===e?void 0:e.cal)||null}catch{return null}}),[t.macros]),j=[];x&&j.push({type:"coming_soon",label:(0,B.YO)(s)}),t.is_best_seller&&j.push({type:"best_seller",label:Q("product.best_seller",s)}),t.new&&j.push({type:"new",label:Q("product.new_badge",s)}),v&&j.push({type:"offer",label:Q("product.offer_badge",s)});return(0,I.jsxs)(ce,{$vertical:h,$unavailable:g,onClick:()=>{g||null===n||void 0===n||n(t)},children:[(0,I.jsxs)(de,{$vertical:h,children:[(0,I.jsx)(pe,{$vertical:h,children:b?(0,I.jsx)("img",{src:b,alt:c,loading:"lazy"}):(0,I.jsx)("span",{children:"\ud83c\udf7d\ufe0f"})}),j.length>0&&(0,I.jsx)(he,{children:j.map((e=>(0,I.jsx)(ue,{$type:e.type,children:e.label},e.type)))})]}),(0,I.jsxs)(xe,{children:[(0,I.jsx)(ge,{children:c}),(0,I.jsx)(ve,{children:d}),(0,I.jsxs)(me,{children:[(0,I.jsxs)("div",{children:[(0,I.jsxs)(fe,{children:[u&&(0,I.jsx)(we,{children:Q("product.from",s)}),v&&(0,I.jsx)(be,{children:(0,se.T)(m,p)}),(0,I.jsx)(ye,{$sale:v,children:(0,se.T)(v?f:m,p)})]}),(0,I.jsxs)($e,{children:[u&&(0,I.jsx)(Ae,{children:Q("product.customize",s)}),w&&(0,I.jsxs)(Ce,{children:[w," ",Q("product.cal",s)]})]})]}),x?(0,I.jsx)(ke,{children:(0,B.YO)(s)}):g?(0,I.jsx)(ke,{children:Q("product.unavailable",s)}):(0,I.jsx)(je,{onClick:e=>{e.stopPropagation(),u?null===n||void 0===n||n(t):null===a||void 0===a||a(t,e)},"aria-label":Q("product.add",s),children:(0,I.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("path",{d:"M12 5v14M5 12h14"})})})]})]}),(0,I.jsx)(_e,{className:"accent-line"})]})}const Le=c.Ay.nav`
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
`,Se=c.Ay.button`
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
`,Fe=c.Ay.span`
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
`,Te=c.Ay.span`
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
`,Ee={home:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),(0,I.jsx)("polyline",{points:"9 22 9 12 15 12 15 22"})]}),menu:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),(0,I.jsx)("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),(0,I.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),(0,I.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"})]}),search:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]}),cart:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"}),(0,I.jsx)("path",{d:"M16 10a4 4 0 01-8 0"})]}),more:(0,I.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"1"}),(0,I.jsx)("circle",{cx:"19",cy:"12",r:"1"}),(0,I.jsx)("circle",{cx:"5",cy:"12",r:"1"})]})},Me=["home","menu","search","cart","more"];function Ie(e){let{activeTab:t,onTabChange:o,cartCount:i=0,activeLanguage:r="en"}=e;return(0,I.jsx)(Le,{"aria-label":"Navigation",children:Me.map((e=>(0,I.jsxs)(Se,{$active:t===e,onClick:()=>o(e),"aria-label":Q(`nav.${e}`,r),children:[Ee[e],(0,I.jsx)(Fe,{children:Q(`nav.${e}`,r)}),"cart"===e&&i>0&&(0,I.jsx)(Te,{children:i})]},e)))})}const Pe=c.Ay.div`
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
`,Be=c.Ay.button`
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
`,Ne=c.Ay.span`
  display: flex;
  align-items: center;
  gap: var(--sp-2);
`,We=c.Ay.span`
  width: 24px;
  height: 24px;
  border-radius: var(--r-full);
  background: rgba(255,255,255,0.2);
  font-size: var(--text-xs);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`,De=c.Ay.span`
  font-size: var(--text-base);
  font-weight: 700;
`,Re=c.Ay.span`
  font-size: var(--text-base);
  font-weight: 700;
`;function Oe(e){let{cartCount:t,cartTotal:o,currency:i,onViewCart:r,activeLanguage:n}=e;const a=(0,le.Q)(i);return(0,I.jsx)(Pe,{$show:t>0,children:(0,I.jsxs)(Be,{onClick:r,children:[(0,I.jsxs)(Ne,{children:[(0,I.jsx)(We,{children:t}),(0,I.jsx)(De,{children:Q("cart.view",n)})]}),(0,I.jsxs)(Re,{children:[a,null===o||void 0===o?void 0:o.toFixed(2)]})]})})}const Ye=c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 200;
  background: var(--c-surface);
  display: ${e=>e.$show?"flex":"none"};
  flex-direction: column;
`,Ue=c.Ay.div`
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--c-border);
`,qe=c.Ay.div`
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
`,He=c.Ay.button`
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--c-accent);
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
`,Ke=c.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--sp-4);
`,Xe=c.Ay.div`
  display: flex;
  gap: var(--sp-3);
  align-items: center;
  padding: var(--sp-3) 0;
  border-bottom: 1px solid var(--c-border-light);
  cursor: pointer;
  &:last-child { border: none; }
`,Qe=c.Ay.div`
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
`,Je=c.Ay.div`
  flex: 1;
  min-width: 0;
`,Ze=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
`,Ge=c.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,et=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  white-space: nowrap;
`,tt=c.Ay.div`
  text-align: center;
  padding: var(--sp-12) 0;
  color: var(--c-text-3);
`,ot=c.Ay.div`
  font-size: 2rem;
  margin-bottom: var(--sp-3);
`;function it(e){let{show:t,onClose:o,categories:r,activeLanguage:n,currency:a,onProductClick:l}=e;const[s,c]=(0,i.useState)(""),d=(0,i.useRef)(null),p=n||"en",h=(0,le.Q)(a);(0,i.useEffect)((()=>{t&&d.current&&setTimeout((()=>{var e;return null===(e=d.current)||void 0===e?void 0:e.focus()}),100),t||c("")}),[t]);const u=(r||[]).flatMap((e=>(e.products||[]).filter((e=>!e.hide)).map((t=>({...t,categoryName:"ar"===p?e.ar_category:e.en_category}))))),x=s.trim().length>0?u.filter((e=>{const t="ar"===p&&e.ar_name||e.en_name,o="ar"===p&&e.ar_description||e.en_description,i=s.toLowerCase();return(null===t||void 0===t?void 0:t.toLowerCase().includes(i))||(null===o||void 0===o?void 0:o.toLowerCase().includes(i))})):[];return(0,I.jsxs)(Ye,{$show:t,children:[(0,I.jsxs)(Ue,{children:[(0,I.jsxs)(qe,{children:[(0,I.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"11",cy:"11",r:"8"}),(0,I.jsx)("path",{d:"m21 21-4.3-4.3"})]}),(0,I.jsx)(Ve,{ref:d,type:"search",placeholder:Q("search.placeholder",p),value:s,onChange:e=>c(e.target.value)})]}),(0,I.jsx)(He,{onClick:o,children:Q("search.cancel",p)})]}),(0,I.jsx)(Ke,{children:0===s.trim().length?null:0===x.length?(0,I.jsxs)(tt,{children:[(0,I.jsx)(ot,{children:"\ud83d\udd0d"}),(0,I.jsx)("div",{style:{fontWeight:600,marginBottom:4},children:Q("search.no_results",p)}),(0,I.jsx)("div",{style:{fontSize:"var(--text-sm)"},children:Q("search.no_results_sub",p)})]}):x.map((e=>{var t,i;const r="ar"===p&&e.ar_name||e.en_name,n=null!==(t=e.images)&&void 0!==t&&null!==(i=t[0])&&void 0!==i&&i.url?(0,y.V)(e.images[0].url):null,a=parseFloat(e.en_price)||0;return(0,I.jsxs)(Xe,{onClick:()=>{l(e),o()},children:[(0,I.jsx)(Qe,{children:n?(0,I.jsx)("img",{src:n,alt:""}):(0,I.jsx)("span",{children:"\ud83c\udf7d\ufe0f"})}),(0,I.jsxs)(Je,{children:[(0,I.jsx)(Ze,{children:r}),(0,I.jsx)(Ge,{children:e.categoryName})]}),(0,I.jsx)(et,{children:(0,se.T)(a,h)})]},e.id)}))})]})}const rt=c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,nt=c.Ay.div`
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
`,at=c.Ay.div`
  display: flex;
  justify-content: center;
  padding: var(--sp-3) 0 var(--sp-1);
  span {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: var(--c-border);
  }
`,lt=c.Ay.div`
  padding: var(--sp-2) var(--sp-4) var(--sp-6);
`,st=c.Ay.button`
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
`,ct=[{key:"info",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,I.jsx)("path",{d:"M12 16v-4M12 8h.01"})]})},{key:"hours",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,I.jsx)("polyline",{points:"12 6 12 12 16 14"})]})},{key:"branches",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"}),(0,I.jsx)("circle",{cx:"12",cy:"10",r:"3"})]})},{key:"contact",icon:(0,I.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,I.jsx)("path",{d:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"})})},{key:"about",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("path",{d:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"}),(0,I.jsx)("circle",{cx:"9",cy:"7",r:"4"}),(0,I.jsx)("path",{d:"M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"})]})},{key:"share",icon:(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,I.jsx)("circle",{cx:"18",cy:"5",r:"3"}),(0,I.jsx)("circle",{cx:"6",cy:"12",r:"3"}),(0,I.jsx)("circle",{cx:"18",cy:"19",r:"3"}),(0,I.jsx)("line",{x1:"8.59",y1:"13.51",x2:"15.42",y2:"17.49"}),(0,I.jsx)("line",{x1:"15.41",y1:"6.51",x2:"8.59",y2:"10.49"})]})},{key:"feedback",icon:(0,I.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,I.jsx)("path",{d:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"})})}];function dt(e){let{show:t,onClose:o,onAction:i,activeLanguage:r}=e;const n=r||"en";return(0,I.jsxs)(rt,{$show:t,children:[(0,I.jsx)(m,{onClick:o}),(0,I.jsxs)(nt,{children:[(0,I.jsx)(at,{children:(0,I.jsx)("span",{})}),(0,I.jsx)(lt,{children:ct.map((e=>(0,I.jsxs)(st,{onClick:()=>{i(e.key),o()},children:[e.icon,(0,I.jsx)("span",{children:Q(`more.${e.key}`,n)})]},e.key)))})]})]})}const pt=c.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  z-index: 100;
  display: ${e=>e.$show?"flex":"none"};
  align-items: flex-end;
  justify-content: center;
`,ht=c.Ay.div`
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
`,ut=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--sp-4);
  border-bottom: 1px solid var(--c-border-light);
`,xt=c.Ay.h3`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 700;
  [dir="rtl"] & { font-family: var(--font-ar); }
`,gt=c.Ay.button`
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
`,vt=c.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: var(--sp-4);
`,mt=c.Ay.div`
  margin-bottom: var(--sp-5);
  &:last-child { margin-bottom: 0; }
`,ft=c.Ay.h4`
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--c-text-3);
  margin-bottom: var(--sp-3);
`,yt=c.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: var(--sp-2);
  padding: var(--sp-2) 0;
  font-size: var(--text-sm);
  color: var(--c-text-2);
  svg { width: 16px; height: 16px; color: var(--c-text-3); flex-shrink: 0; margin-top: 2px; }
`,bt=c.Ay.div`
  padding: var(--sp-3);
  border: 1px solid var(--c-border-light);
  border-radius: var(--r-md);
  margin-bottom: var(--sp-2);
`,wt=c.Ay.div`
  font-weight: 600;
  font-size: var(--text-sm);
  margin-bottom: var(--sp-1);
`,jt=c.Ay.div`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,kt=c.Ay.div`
  padding: var(--sp-3);
  background: var(--c-warning-light);
  border-radius: var(--r-md);
  font-size: var(--text-sm);
  color: var(--c-warning);
  line-height: 1.5;
`;function At(e){var t;let{show:o,onClose:i,restaurant:r,activeLanguage:n}=e;const a=n||"en";if(!r)return null;const l=r.branches||[],s=r.workingHours||[],c=(null===(t=l[0])||void 0===t?void 0:t.phone_number)||"";return(0,I.jsxs)(pt,{$show:o,children:[(0,I.jsx)(m,{onClick:i}),(0,I.jsxs)(ht,{children:[(0,I.jsxs)(ut,{children:[(0,I.jsx)(xt,{children:Q("info.title",a)}),(0,I.jsx)(gt,{onClick:i,"aria-label":"Close",children:(0,I.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,I.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),(0,I.jsxs)(vt,{children:[s.length>0&&(0,I.jsxs)(mt,{children:[(0,I.jsx)(ft,{children:Q("info.hours",a)}),s.map(((e,t)=>{return(0,I.jsxs)(yt,{children:[(0,I.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,I.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,I.jsx)("polyline",{points:"12 6 12 12 16 14"})]}),(0,I.jsxs)("div",{children:[(0,I.jsx)("div",{style:{fontWeight:500},children:(o=e.days,o?o.split(",").map((e=>e.trim().charAt(0).toUpperCase()+e.trim().slice(1))).join(", "):"")}),(0,I.jsxs)("div",{style:{color:"var(--c-text-3)"},children:[e.start_time," - ",e.end_time]})]})]},t);var o}))]}),c&&(0,I.jsxs)(mt,{children:[(0,I.jsx)(ft,{children:Q("info.contact",a)}),(0,I.jsxs)(yt,{children:[(0,I.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,I.jsx)("path",{d:"M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"})}),(0,I.jsx)("a",{href:`tel:${c}`,style:{color:"var(--c-accent)"},children:c})]})]}),l.length>0&&(0,I.jsxs)(mt,{children:[(0,I.jsx)(ft,{children:Q("info.branches",a)}),l.map((e=>(0,I.jsxs)(bt,{children:[(0,I.jsx)(wt,{children:"ar"===a?e.ar_name||e.en_name||e.name:e.en_name||e.name}),e.address&&(0,I.jsx)(jt,{children:e.address})]},e.id)))]}),(0,I.jsxs)(mt,{children:[(0,I.jsx)(ft,{children:Q("info.allergy_title",a)}),(0,I.jsx)(kt,{children:Q("info.allergy_text",a)})]})]})]})]})}const Ct=c.Ay.section`
  padding: var(--sp-5) 0;
`,$t=c.Ay.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,_t=c.Ay.h2`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--c-text);
  margin-bottom: var(--sp-3);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,zt=c.Ay.div`
  display: flex;
  gap: var(--sp-3);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding-bottom: var(--sp-2);
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`,Lt=c.Ay.div`
  flex: 0 0 280px;
  scroll-snap-align: start;
  border-radius: var(--r-lg);
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform var(--dur-normal) var(--ease-out);
  &:hover { transform: translateY(-2px); }
`,St=c.Ay.div`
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
`,Ft=c.Ay.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--sp-4);
  color: #fff;
  z-index: 1;
`,Tt=c.Ay.div`
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: 700;
  line-height: 1.2;
  text-shadow: 0 1px 3px rgba(0,0,0,0.3);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,Et=c.Ay.div`
  font-size: var(--text-xs);
  opacity: 0.9;
  margin-top: 2px;
`;function Mt(e){let{sliderImages:t,activeLanguage:o}=e;const i=o||"en";return t&&0!==t.length?(0,I.jsx)(Ct,{"aria-label":"Promotions",children:(0,I.jsxs)($t,{children:[(0,I.jsx)(_t,{children:Q("promos.title",i)}),(0,I.jsx)(zt,{children:t.map(((e,t)=>{const o=e.url||e.image_url,r="ar"===i?e.ar_title||e.en_title:e.en_title||"",n="ar"===i?e.ar_subtitle||e.en_subtitle:e.en_subtitle||"";return(0,I.jsxs)(Lt,{children:[(0,I.jsx)(St,{children:o&&(0,I.jsx)("img",{src:(0,y.V)(o),alt:r||"",loading:"lazy"})}),(r||n)&&(0,I.jsxs)(Ft,{children:[r&&(0,I.jsx)(Tt,{children:r}),n&&(0,I.jsx)(Et,{children:n})]})]},e.id||t)}))})]})}):null}var It=o(71481);const Pt=c.Ay.footer`
  width: 100%;
  padding: 40px 16px 20px;
  margin-top: auto;
  background: ${e=>{var t,o;return(null===(t=e.theme)||void 0===t?void 0:t.footerSectionBackgroundColor)||(null===(o=e.theme)||void 0===o?void 0:o.textColor)||"#1a1a1a"}};
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.footerTextColor)||"#fff"}};
  direction: ${e=>e.$rtl?"rtl":"ltr"};
  @media (min-width: 768px) {
    padding: 48px 24px 24px;
  }
`,Bt=c.Ay.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`,Nt=c.Ay.div`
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
`,Wt=c.Ay.div`
  text-align: start;
`,Dt=c.Ay.span`
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: inherit;
  display: inline-block;
`,Rt=c.Ay.img`
  max-width: 140px;
  max-height: 56px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
`,Ot=c.Ay.span`
  color: ${e=>{var t;return(null===(t=e.theme)||void 0===t?void 0:t.mainColor)||"#007bff"}};
`,Yt=c.Ay.p`
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.7;
  margin: 12px 0 0 0;
  text-align: start;
`,Ut=c.Ay.div`
  text-align: start;
`,qt=c.Ay.h4`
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
`,Ht=c.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 24px;
`,Kt=c.Ay.div`
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  &:last-child {
    border-bottom: none;
  }
`,Xt=c.Ay.div`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: inherit;
`,Qt=c.Ay.div`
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
`,Jt=c.Ay.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
`,Zt=c.Ay.p`
  font-size: 14px;
  opacity: 0.7;
  margin: 0 0 8px 0;
  line-height: 1.5;
  text-align: start;
  &:last-child {
    margin-bottom: 0;
  }
`,Gt=c.Ay.div`
  display: flex;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
`,eo=c.Ay.a`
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
`,to=c.Ay.div`
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
`,oo=c.Ay.p`
  font-size: 12px;
  opacity: 0.5;
  margin: 0;
`,io="https://storage.googleapis.com/menugic-images/",ro=e=>{const t=(null===e||void 0===e?void 0:e.toLowerCase())||"";return t.includes("facebook")?(0,I.jsx)(It.iYk,{}):t.includes("instagram")?(0,I.jsx)(It.ao$,{}):t.includes("tiktok")?(0,I.jsx)(It.kkU,{}):t.includes("whatsapp")?(0,I.jsx)(It.EcP,{}):(0,I.jsx)(It.f35,{})},no=e=>e?e.replace(/\s/g,""):"";function ao(e){var t;let{restaurant:o,restaurantName:i,activeLanguage:r,onExploreClick:n}=e;const a=(null===o||void 0===o?void 0:o.branches)||[],l=(null===o||void 0===o?void 0:o.socialMedia)||[],s="ar"===r;return(0,I.jsx)(Pt,{$rtl:s,children:(0,I.jsxs)(Bt,{children:[(0,I.jsxs)(Nt,{children:[(0,I.jsxs)(Wt,{children:[null!==o&&void 0!==o&&o.logoURL?(0,I.jsx)(Rt,{src:`${io}${o.logoURL}`,alt:(null===o||void 0===o?void 0:o.name)||i}):(0,I.jsx)(Dt,{children:((null===o||void 0===o?void 0:o.name)||i||"").length>0?(0,I.jsxs)(I.Fragment,{children:[((null===o||void 0===o?void 0:o.name)||i).slice(0,1),(0,I.jsx)(Ot,{children:((null===o||void 0===o?void 0:o.name)||i).slice(1)})]}):(0,I.jsx)(Ot,{children:i})}),(0,I.jsx)(Yt,{children:s?(null===o||void 0===o?void 0:o.ar_slogan)||(null===o||void 0===o?void 0:o.en_slogan)||"\u0637\u0639\u0627\u0645 \u0630\u0648 \u062c\u0648\u062f\u0629\u060c \u0646\u0648\u0635\u0644\u0647 \u0625\u0644\u064a\u0643.":(null===o||void 0===o?void 0:o.en_slogan)||(null===o||void 0===o?void 0:o.ar_slogan)||"Quality food, delivered."})]}),(0,I.jsxs)(Ut,{children:[(0,I.jsx)(qt,{children:s?"\u062a\u0633\u0648\u0642":"Shop"}),(0,I.jsx)(Vt,{as:"button",type:"button",onClick:()=>null===n||void 0===n?void 0:n(),children:s?"\u062c\u0645\u064a\u0639 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a":"All Products"}),(0,I.jsx)(Vt,{as:"button",type:"button",onClick:()=>null===n||void 0===n?void 0:n(),children:s?"\u062a\u0635\u0641\u062d \u0627\u0644\u0641\u0626\u0627\u062a":"Browse Categories"})]}),(0,I.jsxs)(Ut,{children:[(0,I.jsx)(qt,{children:s?a.length>1?"\u0627\u0644\u0641\u0631\u0648\u0639":"\u062a\u0648\u0627\u0635\u0644":a.length>1?"Branches":"Contact"}),a.length>0?(0,I.jsx)(Ht,{children:a.map((e=>(0,I.jsxs)(Kt,{children:[a.length>1&&(0,I.jsx)(Xt,{children:e.name||(s?"\u0641\u0631\u0639":"Branch")}),e.phone_number&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.Cab,{size:14})}),(0,I.jsx)("a",{href:`tel:${no(e.phone_number)}`,children:e.phone_number})]}),e.whatsapp_number&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.EcP,{size:14})}),(0,I.jsx)("a",{href:`https://wa.me/${no(e.whatsapp_number)}`,target:"_blank",rel:"noopener noreferrer",children:e.whatsapp_number})]}),(e.location||e.address)&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.vq8,{size:14})}),(0,I.jsx)("span",{children:e.location||e.address})]}),(e.mapLink||e.map_link)&&(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.vq8,{size:14})}),(0,I.jsx)("a",{href:(e.mapLink||e.map_link||"").startsWith("http")?e.mapLink||e.map_link:`https://${e.mapLink||e.map_link}`,target:"_blank",rel:"noopener noreferrer",children:s?"\u0639\u0631\u0636 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629":"View on map"})]})]},e.id||e.name)))}):(0,I.jsxs)(Qt,{children:[(0,I.jsx)(Jt,{children:(0,I.jsx)(It.Cab,{size:14})}),(0,I.jsx)("span",{children:s?"\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627":"Contact us"})]})]}),(0,I.jsxs)(Ut,{children:[(0,I.jsx)(qt,{children:s?"\u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0639\u0645\u0644":"Working Hours"}),(null===o||void 0===o||null===(t=o.workingHours)||void 0===t?void 0:t.length)>0?o.workingHours.map(((e,t)=>{const o={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},i=e.days?e.days.split(",").map((e=>o[e.trim().toLowerCase()]||e.trim())).join(", "):"",r=String(e.start_time||"").slice(0,5),n=String(e.end_time||"").slice(0,5);return(0,I.jsxs)(Zt,{children:[i,": ",r," \u2013 ",n]},t)})):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Zt,{children:s?"\u0627\u0644\u0625\u062b\u0646\u064a\u0646 \u2013 \u0627\u0644\u062c\u0645\u0639\u0629: 9 \u0635 \u2013 8 \u0645":"Mon \u2013 Fri: 9AM \u2013 8PM"}),(0,I.jsx)(Zt,{children:s?"\u0627\u0644\u0633\u0628\u062a: 9 \u0635 \u2013 6 \u0645":"Saturday: 9AM \u2013 6PM"}),(0,I.jsx)(Zt,{children:s?"\u0627\u0644\u0623\u062d\u062f: 10 \u0635 \u2013 4 \u0645":"Sunday: 10AM \u2013 4PM"})]})]}),(0,I.jsxs)(Ut,{children:[(0,I.jsx)(qt,{children:s?"\u062a\u0627\u0628\u0639\u0646\u0627":"Follow us"}),l.length>0?(0,I.jsx)(Gt,{children:l.slice(0,6).map(((e,t)=>{const o=e.link||e.url||"",i=o.startsWith("http")?o:`https://${o}`;return(0,I.jsx)(eo,{href:i,target:"_blank",rel:"noopener noreferrer",children:ro(e.platform||e.name)},t)}))}):(0,I.jsx)(Zt,{style:{opacity:.7},children:s?"\u0644\u0627 \u062a\u0648\u062c\u062f \u0631\u0648\u0627\u0628\u0637":"No social links"})]})]}),(0,I.jsx)(to,{children:(0,I.jsxs)(oo,{children:["\xa9 ",(new Date).getFullYear()," Menugic. ",s?"\u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.":"All rights reserved."]})})]})})}var lo=o(8608),so=o(1901),co=o(10448),po=o(76143);const ho=c.Ay.div`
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
`,uo=(c.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`,c.Ay.span`
font-size: 30px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.mainColor}

`),xo=c.Ay.span`
width: 90%;
display: flex;
flex-direction: column;
gap:5px;
justify-content: flex-end;
height: calc(var(--app-vh, 1vh) * 10);
`,go=c.Ay.div`
  margin-top: 30px;
width: 90%;
  display: flex;
  flex-direction: column;
`,vo=(c.Ay.div`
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
`,(0,c.Ay)(co.IW4)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,c.Ay)(so.gwi)`
font-size: 25px;
opacity: 0.8;
color:${e=>e.theme.popupTextColor}

`,(0,c.Ay)(co.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`),mo=c.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
font-weight: bold;

`,fo=c.Ay.div`
width: 90%;
margin-top: 10px;

`,yo=c.Ay.div`
margin-top: 10px;
display: flex;
flex-direction: row;
width: 90%;
align-items: center;
gap:10px;
`,bo=c.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,wo=(c.Ay.a`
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
`),jo=c.Ay.a`
display: flex;
justify-content: center;
align-items: center;
border: 1px solid ${e=>e.theme.popupTextColor};;
width: 30px;
height: 30px;
border-radius: 50%;
cursor: pointer;
`,ko=(0,c.Ay)(It.ok6)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};
`,Ao=((0,c.Ay)(co._8j)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};


`,(0,c.Ay)(It.ao$)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`),Co=(0,c.Ay)(po.mk3)`
font-size: 18px;
color: ${e=>e.theme.popupTextColor};;

`,$o=c.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,_o=c.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,zo=(0,c.Ay)(so.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`,Lo=c.Ay.div`
display: flex;
justify-content: center;
align-items: center;
flex-direction: row;
width: 90%;
height: 50px;
gap:25px;
margin-top: 30px;
`,So=c.Ay.button`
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
`,Fo=c.i7`
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`,To=c.Ay.div`
position: absolute;
width:10%;
height: 50%;
background-color:${e=>"Call"==e.activeButton?e.theme.mainColor:e.theme.popupbackgroundColor} ;
 left: 0;
 z-index: 5;

 `,Eo=c.Ay.div`
position: absolute;
width:1px;
height: 100%;
background-color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 right: 0;
 animation: ${Fo} 0.5s ease-in-out infinite; /* Infinite animation */

 `,Mo=c.i7`
  0% {
opacity: 0;
left: -10%;
  }
  100% {
opacity: 1;
left: 16%;

  }

`,Io=c.Ay.span`
position: absolute;
 left: 16%;
 color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
 animation: ${Mo} 0.5s ease-in-out;
 z-index: 4;

 `,Po=c.i7`
  0% {
    opacity: 0;
    rotate: calc(180deg);
  }
  1000% {
    opacity: 1;
    rotate: calc(0deg);

  }
 
`,Bo=(0,c.Ay)(co.pte)`
color:${e=>"Call"==e.activeButton?e.theme.popupbackgroundColor:e.theme.mainColor} ;
font-size: 15px;
position: absolute;
right: 5%;
animation: ${Po} 0.7s ease-in-out;

`,No=c.i7`
  0% {
    max-height: 0px;
  }
  1000% {
    max-height: 300px;


  }
 
`,Wo=c.Ay.ul`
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
  animation: ${No} 1s ease-in-out;
  overflow: hidden;

`,Do=c.Ay.li`
  cursor: pointer;
  transition: background 0.2s;
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: 17px;

`,Ro=c.Ay.button`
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
`,Oo=c.Ay.span`
color: ${e=>e.theme.popupTextColor};
font-size: 18px;
font-weight: bold;

`,Yo=c.Ay.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
`,Uo=c.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  position: relative;
  height: 50px;
`,qo=c.Ay.div`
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

 `),Ho=c.Ay.div`
 width: 15px;
 height: 45px;
 top: 25px;
 position: absolute;
 left: 0;
 display: flex;
 justify-content: center;
 `,Ko=c.Ay.div`
 width: 2px;
 height: 100%;
 background-color: ${e=>e.theme.popupTextColor};
 opacity: 0.5;
 `;var Xo=o(72599),Qo=o(67059);function Jo(e){var t,o,r,n;let{restaurant:s,showPopup:c,popupHandler:p}=e;const{restaurantName:h}=(0,a.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:h,g=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x].activeLanguage})),[v,m]=(0,i.useState)("");return(0,i.useEffect)((()=>{const e=()=>{p(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]),(0,I.jsxs)(ho,{showPopup:c,children:[(0,I.jsx)(vo,{onClick:()=>{p(null)}}),(0,I.jsx)(xo,{children:(0,I.jsx)(uo,{children:(f=null===s||void 0===s?void 0:s.name,f.replace(/\b\w/g,(function(e){return e.toUpperCase()})))})}),(0,I.jsxs)(Lo,{children:[(0,I.jsx)(So,{activeButton:v,onClick:()=>{m("Call"==v?"":"Call")},children:"Call"!==v?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Xo._Xz,{size:"25px"}),"en"==g?"Call Now":"\u0627\u062a\u0635\u0644 \u0627\u0644\u0627\u0646"]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Wo,{activeButton:v,children:null===s||void 0===s||null===(t=s.branches)||void 0===t?void 0:t.flatMap((e=>e.phone_number.split(" ").map(((t,o)=>(0,I.jsx)(Do,{children:(0,I.jsxs)("a",{href:`tel:${t}`,style:{textDecoration:"none",color:"inherit"},children:[t,"  ",e.location&&(0,I.jsxs)("span",{children:["- ",e.name," "]})]})})))))}),(0,I.jsx)(To,{activeButton:v,children:(0,I.jsx)(Eo,{activeButton:v})}),(0,I.jsx)(Io,{activeButton:v,children:"en"==g?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,I.jsx)(Bo,{activeButton:v})]})}),(0,I.jsx)(Ro,{activeButton:v,onClick:()=>{m("Message"==v?"":"Message")},children:"Message"!==v?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(It.EcP,{size:"25px"}),"en"==g?"Message":"\u0631\u0633\u0627\u0644\u0629","            "]}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Wo,{activeButton:v,children:null===s||void 0===s||null===(o=s.branches)||void 0===o?void 0:o.map((e=>(0,I.jsx)(Do,{children:(0,I.jsxs)("a",{href:`https://wa.me/${(0,Qo.JW)(null===e||void 0===e?void 0:e.whatsapp_number,null===s||void 0===s?void 0:s.country_code)}`,style:{textDecoration:"none",color:"inherit"},children:[null===e||void 0===e?void 0:e.whatsapp_number,"-",null===e||void 0===e?void 0:e.name]})})))}),(0,I.jsx)(To,{activeButton:v,children:(0,I.jsx)(Eo,{activeButton:v})}),(0,I.jsx)(Io,{activeButton:v,children:"en"==g?"Choose Number":"\u0627\u062e\u062a\u0631 \u0631\u0642\u0645"}),(0,I.jsx)(Bo,{activeButton:v})]})})]}),(0,I.jsxs)(go,{children:[(null===s||void 0===s||null===(r=s.branches)||void 0===r?void 0:r.name)&&(0,I.jsx)(Oo,{children:"Branches"}),(0,I.jsx)(Yo,{children:null===s||void 0===s||null===(n=s.branches)||void 0===n?void 0:n.map(((e,t)=>{var o;return e.name&&(0,I.jsx)(I.Fragment,{children:(0,I.jsxs)(Uo,{children:[t!==(null===s||void 0===s||null===(o=s.branches)||void 0===o?void 0:o.length)-1&&(0,I.jsx)(Ho,{index:t,children:(0,I.jsx)(Ko,{})}),(0,I.jsx)(qo,{children:(0,I.jsx)(d.sIY,{})}),(0,I.jsx)(Vo,{href:`https://${null===e||void 0===e?void 0:e.mapLink}`,children:e.location})]})})}))})]}),(0,I.jsx)(fo,{children:(0,I.jsx)(mo,{children:"en"==g?"Follow Us":"\u062a\u0627\u0628\u0639\u0646\u0627"})}),(0,I.jsxs)(yo,{children:[s.socialMedia.find((e=>"Instagram"==e.platform))&&(0,I.jsx)(bo,{href:`https://${s.socialMedia.find((e=>"Instagram"==e.platform)).link}`,children:(0,I.jsx)(Ao,{})}),s.socialMedia.find((e=>"Facebook"==e.platform))&&(0,I.jsx)(jo,{href:`https://${s.socialMedia.find((e=>"Facebook"==e.platform)).link}`,children:(0,I.jsx)(ko,{})}),s.socialMedia.find((e=>"Tiktok"==e.platform))&&(0,I.jsx)(wo,{href:`https://${s.socialMedia.find((e=>"Tiktok"==e.platform)).link}`,children:(0,I.jsx)(Co,{})})]}),(0,I.jsxs)($o,{children:["Copyright",(0,I.jsx)(zo,{})," ",(new Date).getFullYear()," "," ",(0,I.jsx)(_o,{href:"https://www.menugic.com",children:"menugic.com"})]})]});var f}var Zo=o(41235);const Go=c.Ay.div`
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
`,ei=c.Ay.div`
width: 80%;
display: flex;
flex-direction: column;
padding-top:40px;
`,ti=c.Ay.pre`
  font-size: 14px;
  text-align: center;
  color: ${e=>e.theme.popupTextColor};
  font-style: italic;
  position: absolute;
  bottom: 1px;
  width: 100%;
`,oi=(c.Ay.a`
  color: ${e=>e.theme.popupTextColor};
  text-decoration: none;
  outline: none;
  &:hover {
    color: lightgray;
  }
`,(0,c.Ay)(so.Pxy)`
color: ${e=>e.theme.popupTextColor};
font-size: 15px;
margin-left: 5px;
margin-right: 5px;

`),ii=(0,c.Ay)(co.WQq)`
font-size: 20px;
position: absolute;
top: 30px;
right:20px;
cursor: pointer;
color:${e=>e.theme.popupTextColor}

`,ri=c.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor}

`,ni=c.Ay.span`
font-size: 17px;
font-weight:bold;
text-align: left;
color:${e=>e.theme.popupTextColor};
margin-top: 20px;
`,ai=c.Ay.div`
display: flex;
flex-direction: row;
gap:15px;
margin-top: 20px;


`,li=c.Ay.div`
display: flex;
flex-direction: column;
gap:5px;
align-items: center;
justify-content: center;

`,si=c.Ay.div`
display: flex;
justify-content: center;
align-items: center;
width: 50px;
height: 50px;
border-radius: 50%;
background-color: #8bffb83d;
`,ci=(0,c.Ay)(d.EcP)`
font-size: 24px;
color:#51C288;
`,di=c.Ay.div`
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

background-size: 300% 300%; /* Creates a smooth animated effect */`,pi=(0,c.Ay)(d.ao$)`
font-size: 24px;
/* color:#51C288; */
color:#5c595b;



`,hi=c.Ay.span`
font-size: 10px;
color:${e=>e.theme.popupTextColor}

`,ui=c.Ay.div`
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

`,xi=c.Ay.div`
width: 85%;
overflow: hidden;

`,gi=c.Ay.span`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
white-space: nowrap;
`,vi=(0,c.Ay)(d.zU_)`
font-size: 15px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`,mi=(0,c.Ay)(Zo.RXm)`
font-size: 18px;
color:${e=>e.theme.popupbackgroundColor};
position: absolute;
right: 10px;
`;function fi(e){let{showPopup:t,popupHandler:o,activeCategory:r}=e;const{restaurantName:s}=(0,a.g)(),c=window.location.hostname.split(".")[0],d="menugic"!==c&&"localhost"!==c&&"www"!==c&&"api"!==c&&"staging-api"!==c?c:s;(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[d].activeLanguage}));(0,i.useEffect)((()=>{const e=()=>{o(null)};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const[p,h]=(0,i.useState)(!1);return(0,I.jsxs)(Go,{showPopup:t,children:[(0,I.jsx)(ii,{onClick:()=>{o(null)}}),(0,I.jsxs)(ei,{children:[(0,I.jsx)(ri,{children:"Share Category"}),(0,I.jsxs)(ai,{children:[(0,I.jsxs)(li,{children:[(0,I.jsx)(si,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname,o=`https://api.whatsapp.com/send?text=${encodeURIComponent(t+"?categoryId="+e)}`;window.open(o,"_blank")})(r),children:(0,I.jsx)(ci,{})}),(0,I.jsx)(hi,{children:"Whatsapp"})]}),(0,I.jsxs)(li,{children:[(0,I.jsx)(di,{onClick:()=>{window.open("https://www.instagram.com/direct/inbox/","_blank")},children:(0,I.jsx)(pi,{})}),(0,I.jsx)(hi,{children:"Instagram"})]})]}),(0,I.jsx)(ni,{children:"Get Link"}),(0,I.jsxs)(ui,{children:[(0,I.jsx)(xi,{children:(0,I.jsx)(gi,{children:(e=>{if(e){return window.location.origin+window.location.pathname+"?categoryId="+e}})(r)})}),p?(0,I.jsx)(mi,{}):(0,I.jsx)(vi,{onClick:()=>(e=>{const t=window.location.origin+window.location.pathname;navigator.clipboard.writeText(t+"?categoryId="+e),h(!0),setTimeout((()=>{h(!1)}),4e3)})(r)})]})]}),(0,I.jsxs)(ti,{children:["Copyright",(0,I.jsx)(oi,{}),"2024 ",(0,I.jsx)(n.N_,{href:"https://www.menugic.com",children:"menugic.com"})]})]})}var yi=o(31088),bi=o(5677),wi=o(38495),ji=o(72929),ki=o(58169);c.Ay.div`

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

`;const Ai=c.i7`
 0% { 
    height:calc(var(--app-vh, 1vh) * 20);
    top:0px;
}

 100% { 
    height:calc(var(--app-vh, 1vh) * 45);
    top:80px;

    }
`,Ci=(c.i7`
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
`),$i=c.Ay.div`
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
`,_i=c.Ay.div`
  width: 100%;
  height: 100%;
  white-space: nowrap;
  position:relative;
  transform: ${e=>`translateX(-${100*e.carouselIndex}%)`};
  transition: all 0.2s ease;
`,zi=c.Ay.div`
  height: 100%;
  width: 100%;
  display: inline-block;
  vertical-align: top;

`,Li=c.Ay.div`
  height: 100%;
  width: 100%;
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;

`,Si=c.i7`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,Fi=c.Ay.div`
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${e=>e.theme.mainColor}; /* Change color as needed */
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: ${Si} 1s linear infinite; /* Apply animation */
`,Ti=c.Ay.div`
  display: flex;
  position: absolute;
  justify-content: center;
  align-items: center;
  width:100%;
height: 100%;
`,Ei=c.Ay.img`
  height: 100%;
  object-fit: cover;
  border-radius: ${e=>e.$cardSlide?"0":e.CloseAnimation?"40px":"10px"};
  width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"90%":"100%"};
  display: ${e=>e.Loaded?"block":"none"};
  transition: all 0.8s;
  @media (min-width: 1024px) {
    width: ${e=>e.$cardSlide?"100%":e.CloseAnimation?"50%":"100%"};
  }
`,Mi=c.i7`
 0% { 
    left:-90px;
    opacity:0;
}

 100% { 
    left:30px;
    opacity:1
    }
`,Ii=((0,c.Ay)(co.m6W)`
  font-size: 22px;
  background-color: ${e=>e.theme.mainColor};
  color: ${e=>e.theme.backgroundColor};

  padding: 4px;
  border-radius: 50%;
  /* "back" points right in Arabic */
  [dir="rtl"] & { transform: scaleX(-1); }
`,(0,c.Ay)(co.m6W)`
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
`),Pi=(0,c.Ay)(co.OQo)`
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
`,Bi=(c.Ay.button`
  position: fixed;
  z-index: 8;
  top: 30px;
  left: 30px;
  outline: none;
  border: 0;
  background-color: transparent;
  display: ${e=>e.CloseAnimation?"flex":"none"};
  animation: ${Mi} 0.8s ease-in-out;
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
`),Ni=(c.Ay.span`
  font-size: 17px;
  font-weight: 600;
  margin-top: 0px;
  color: ${e=>e.theme.textColor};
  animation: ${Bi} 1.8s ease-in-out;
`,c.Ay.div`
  width:90%;
  height: calc(var(--app-vh, 1vh) * 45);
  margin-top: 80px;
  display: flex;
  overflow: hidden;
  transition: all 1s;
  animation: ${Ai} 0.8s;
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
`),Wi=c.Ay.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,Di=c.Ay.div`
  width: 95%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-left: 0;

  animation: ${Ni} 1.8s ease-in-out;

`,Ri=c.Ay.div`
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
`,Oi=c.Ay.span`
  font-size: 21px;
  font-weight: bold;
  margin-left:${e=>"en"==e.activeLanguage?"0px":null} ;
  margin-right:${e=>"en"==e.activeLanguage?null:"0px"} ;
  text-align:center;
  opacity: 1;
  margin-top: 5px;
`,Yi=c.Ay.span`
  font-size: 13px;
  font-weight: 300;
  width: 100%;
  margin-top: 5px;
  /* white-space: pre-line; */
  text-align:${e=>"en"==e.activeLanguage?"left":"right"};
  direction: ${e=>"en"==e.activeLanguage?"ltr":"rtl"} ;
  opacity: 0.8;
`,Ui=c.Ay.div`
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.mainColor};
  background: ${e=>e.theme.backgroundColor};
  border: 0;
  padding: 4px 10px;
  border-radius: 999px;
  align-self: flex-start;
`,qi=c.Ay.div`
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

`,Hi=c.Ay.span`
  font-size: 16px;
  font-weight: 600;
  word-spacing: 3px;
  transform: scale(1);
  color: ${e=>e.theme.mainColor};;
  border-radius: 10px;
  word-spacing: 0px;

`,Ki=c.i7`
 0% { 
   bottom: -100%;
}
100% { 
  bottom: 0;
}
`,Xi=c.Ay.div`
  width: 100%;
  bottom: 0;
  left: 0;
  right: 0;
  margin-top: auto;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  animation: ${Ki} 0.7s ease-in-out;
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
`,Qi=c.Ay.button`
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
`,Ji=c.Ay.span`
position: absolute;
right: 10%;
  font-size: 12px;
  color: ${e=>e.theme.popupbuttonText};
  word-spacing: 1px;

`,Zi=c.Ay.div`
  display: ${e=>e.CloseAnimation?"flex":"none"};
  flex-direction: row;
  height: 45px;
  color: ${e=>e.theme.mainColor};
  width: 60%;
  z-index: 2000;

`,Gi=c.Ay.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  font-size: 18px;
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
  font-size: 15px;
`,or=c.i7`
 0% { 
  right:-90px;
    opacity:0;
}

 100% { 
  right:30px;
    opacity:1
    }
`,ir=(c.Ay.div`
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
  animation: ${or} 0.8s ease-in-out;
  font-size: 14px;
  cursor: pointer;
`,c.Ay.span`
  width: 95%;
  display: flex;
  flex-direction: column;
  gap:10px;
  margin-top: 40px;
  align-items: flex-start;

`),rr=c.Ay.span`
 
  font-size: 13px;
  color:${e=>e.theme.formColor};

`,nr=c.Ay.input`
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

`,ar=c.Ay.button`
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
`,lr=c.Ay.div`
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
`,sr=c.Ay.button`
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
`,cr=c.Ay.img`
  max-width: 95vw;
  max-height: calc(var(--app-vh, 1vh) * 90);
  object-fit: contain;
  border-radius: 8px;
  pointer-events: none;
  transition: transform 0.15s ease;
`;var dr=o(88282),pr=o(34304),hr=o.n(pr),ur=o(86001),xr=o(81926);const gr=c.Ay.div`
width: 100%;
display: flex;
justify-content: center;
align-items: center;
margin-top: 20px;
flex-direction: column;
display:flex;
`,vr=c.Ay.div`
display: flex;
flex-direction: row;
`,mr=c.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
position: absolute;
transition: all 0.4s ease-in-out;
transform: ${e=>`translateX(${15*e.carouselIndex}px)`};
`,fr=c.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
background-color:${e=>e.theme.mainColor};
`,yr=c.Ay.div`
width: 15px;
height: 15px;
display: flex;
align-items: center;
justify-content: center;
`,br=c.Ay.div`
width: 7px;
height: 7px;
border-radius: 50%;
border:1px solid ${e=>e.theme.mainColor};
`,wr=c.Ay.div`
 margin-top: 20px;
 font-size: 12px;
 color:${e=>e.theme.mainColor};
 position: relative;
 width: 60px;
 background-color: red;
 display: flex;
 align-items: center;
`,jr=c.Ay.span`
position: absolute;
left: 0;

`,kr=c.i7`
  0% {
    right: 13px;

  }
  50%{
    right: 0px;

  }
  100% {
    
    right: 13px;

  }
`,Ar=(0,c.Ay)(d.Z0P)`
    animation:1.2s ${kr}  linear infinite ;
    position: absolute;
`;function Cr(e){let{carouselIndex:t,images:o,CloseAnimation:i,carouselSwiped:r}=e;return(0,I.jsxs)(gr,{CloseAnimation:i,children:[(0,I.jsxs)(vr,{children:[(0,I.jsx)(mr,{carouselIndex:t,children:(0,I.jsx)(fr,{})}),o.map((e=>(0,I.jsx)(yr,{children:(0,I.jsx)(br,{})})))]}),!r&&(0,I.jsxs)(wr,{children:[(0,I.jsx)(jr,{children:"Swipe"}),(0,I.jsx)(Ar,{})]})]})}c.Ay.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,c.Ay.div`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
`;const $r=c.Ay.label`
  font-weight: bold;
  margin-bottom: 10px;
  color:${e=>e.theme.mainColor};
  font-size: 14px;
`,_r=(c.Ay.label`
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
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(hr().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`),zr=c.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-size: 13px;
 /* font-weight: 200; */

`,Lr=c.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Sr=c.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
color :${e=>e.theme.formColor};
border: 1px solid ${e=>{let t=e.theme.formColor;if(hr().isEmpty(t)&&(t="rgb(0,0,0)"),t.startsWith("#")){return`rgba(${parseInt(t.slice(1,3),16)}, ${parseInt(t.slice(3,5),16)}, ${parseInt(t.slice(5,7),16)}, 0.3)`}return t.startsWith("rgb")?t.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.3)`)):t}};
  font-size:10px;

`,Fr=c.Ay.div`
width: 17px;
height: 17px;
display: flex;
align-items: center;
justify-content: center;
font-size:10px;
color: ${e=>e.theme.backgroundColor};
background-color: ${e=>e.theme.mainColor};
`,Tr=(c.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};

`,c.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Er(e){let{component:t,formData:o,handleChange:r,index:n,componentKey:a,formErrors:l}=e;const[s,c]=(0,i.useState)(o[t.key]||[]);return(0,I.jsxs)(_r,{index:n,children:[(0,I.jsx)($r,{children:t.label}),t.values.map((e=>(0,I.jsxs)(Lr,{children:[s.some((t=>t===e.label))?(0,I.jsx)(Fr,{onClick:()=>{(e=>{let o=s.filter((t=>t!==e.label));c(o),r(t.key,o)})(e)},children:(0,I.jsx)(Zo.RXm,{size:"15px"})}):(0,I.jsx)(Sr,{onClick:()=>{(e=>{c([...s,e.label]),r(t.key,[...s,e.label])})(e)},children:(0,I.jsx)(It.OiG,{})}),(0,I.jsx)(zr,{children:e.label})]}))),(d=a,d in l?(0,I.jsx)(Tr,{children:"This field is required"}):null)]});var d}const Mr=c.Ay.div`
  position: relative;
  width: 100%;
  padding-top: 20px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};

  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(hr().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,Ir=c.Ay.div`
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
`,Pr=c.Ay.span`
  font-size: 10px;
  transition: transform 0.2s;

  &.up {
    transform: rotate(180deg);
  }
`,Br=c.Ay.ul`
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

`,Nr=c.Ay.li`
  padding: 10px;
  cursor: pointer;
  transition: background 0.2s;


  &.selected {
    background: ${e=>e.theme.backgroundColor};
    color:${e=>e.theme.mainColor};
  }
`,Wr=c.Ay.div`
  display: flex; /* Add display flex */
  flex-wrap: wrap;
`,Dr=c.Ay.div`
  display: flex;
  justify-content: flex-start;
  width: 25%;
  align-items: center;
  border-radius:30px;
  background-color: transparent;

`,Rr=c.Ay.div`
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
`,Or=(c.Ay.label`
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

`);function Yr(e){var t;let{component:o,formData:r,handleChange:n,placeholder:a="Select an option",index:l,componentKey:s,formErrors:c}=e;const[d,p]=(0,i.useState)(!1),[h,u]=(0,i.useState)((null===(t=r[o.key])||void 0===t?void 0:t.value)||""),x=(0,i.useRef)(null),g=e=>{u(e.label),p(!1),n(o.key,e)},v=e=>{x.current&&!x.current.contains(e.target)&&p(!1)};return(0,i.useEffect)((()=>(document.addEventListener("mousedown",v),()=>document.removeEventListener("mousedown",v))),[]),(0,I.jsxs)(Mr,{ref:x,index:l,children:[(0,I.jsx)($r,{children:o.label}),o.data.values.length>8?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(Ir,{onClick:()=>p((e=>!e)),children:[h||a,(0,I.jsx)(Pr,{className:d?"up":"",children:"\u25bc"})]}),(0,I.jsx)(Br,{isOpen:d,children:o.data.values.map(((e,t)=>(0,I.jsx)(Nr,{className:h===e.label?"selected":"",onClick:()=>g(e),children:e.label},t)))})]}):(0,I.jsx)(I.Fragment,{children:(0,I.jsx)(Wr,{children:o.data.values.map(((e,t)=>(0,I.jsx)(Dr,{children:(0,I.jsx)(Rr,{selected:h===e.label,onClick:()=>g(e),children:e.label})})))})}),(m=s,m in c?(0,I.jsx)(Or,{children:"This field is required"}):null)]});var m}const Ur=c.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: ${e=>0!=e.index?"20px":"10px"};
  padding-top: 20px;
  border-top: 1px solid ${e=>{var t;let o=null===e||void 0===e||null===(t=e.theme)||void 0===t?void 0:t.formColor;if(hr().isEmpty(o)&&(o="rgb(0,0,0)"),o.startsWith("#")){return`rgba(${parseInt(o.slice(1,3),16)}, ${parseInt(o.slice(3,5),16)}, ${parseInt(o.slice(5,7),16)}, 0.08)`}return o.startsWith("rgb")?o.replace(/rgba?\(([^)]+)\)/,((e,t)=>`rgba(${t.split(",").slice(0,3).join(",")}, 0.08)`)):o}};
`,qr=c.Ay.span`
 /* opacity: 0.8; */
 color: ${e=>e.theme.formColor};
 font-weight: 200;

`,Vr=c.Ay.div`
   display: flex;
  flex-direction: row;
  gap:10px
`,Hr=c.Ay.div`
width: 20px;
height: 20px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};

`,Kr=c.Ay.div`
width: ${e=>e.selected?"5px":"17px"};
height: ${e=>e.selected?"5px":"17px"};
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size:12px;
background-color: ${e=>e.theme.formColor};
transition: all 0.2s ease-in-out ;
`,Xr=(c.Ay.label`
  font-weight: bold;
  margin-bottom: 5px;
  color:${e=>e.theme.formColor};
  font-size: 14px;

`,c.Ay.label`
  font-weight: bold;
  color:red;
  margin-top: 10px;
  font-size: 10px;

`);function Qr(e){let{component:t,formData:o,handleChange:r,index:n,componentKey:a,formErrors:l}=e;const[s,c]=(0,i.useState)(o[t.key]||"");return(0,I.jsxs)(Ur,{index:n,children:[(0,I.jsx)($r,{children:t.label}),t.values.map((e=>(0,I.jsxs)(Vr,{children:[(0,I.jsx)(Hr,{onClick:()=>{(e=>{c(e),r(t.key,e)})(e)},children:(0,I.jsx)(Kr,{selected:s.label==e.label})}),(0,I.jsx)(qr,{children:e.label})]}))),(d=a,d in l?(0,I.jsx)(Xr,{children:"This field is required"}):null)]});var d}function Jr(e){let{formSchema:t,onPriceChange:o,basePrice:r,formData:n,setFormData:a,formErrors:l}=e;(0,i.useEffect)((()=>{c(n)}),[n]);const s=(e,t)=>{a((o=>({...o,[e]:t})))},c=e=>{let i=parseFloat(r)||0,n=0;null===t||void 0===t||t.components.forEach((t=>{if(e[t.key])if("selectboxes"===t.type&&t.values)e[t.key].forEach((e=>{const o=t.values.find((t=>t.label===e)),i=!isNaN(Number(o.value));o&&o.value&&i&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")&&(n-=parseFloat(o.value.slice(1))))}));else if("select"===t.type&&t.data&&t.data.values){const o=t.data.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),r=!isNaN(Number(o.value));o&&r&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?n-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}else if("radio"===t.type&&t.values){const o=t.values.find((o=>{var i;return o.value===(null===(i=e[t.key])||void 0===i?void 0:i.value)})),r=!isNaN(Number(o.value));o&&r&&(o.value.startsWith("+")?n+=parseFloat(o.value.slice(1)):o.value.startsWith("-")?n-=parseFloat(o.value.slice(1)):i=parseFloat(o.value))}}));const a=i+n,l=a%1!==0?a.toFixed(2):a.toFixed(0);o(l)};return(0,I.jsx)("form",{style:{width:"100%"},children:null===t||void 0===t?void 0:t.components.map(((e,t)=>((e,t)=>{switch(e.type){case"selectboxes":return(0,I.jsx)(Er,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"select":return(0,I.jsx)(Yr,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});case"radio":return(0,I.jsx)(Qr,{component:e,formData:n,handleChange:s,index:t,componentKey:e.key,formErrors:l});default:return null}})(e,t)))})}var Zr=o(59162),Gr=o(5633),en=o(73556),tn=o(16104),on=o(88620),rn=o(57526),nn=(o(44014),o(70045),o(5084),o(97563));function an(e){var t,o,r;let{productId:n,setSearchParams:s,searchParams:c}=e;const{restaurantName:h}=(0,a.g)(),u=window.location.hostname.split(".")[0],x="menugic"!==u&&"localhost"!==u&&"www"!==u&&"api"!==u&&"staging-api"!==u?u:h,g=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[x]}));let v=null;const{response:m,isLoading:f}=(0,dr.VL)({productId:n,onSuccess:()=>{}}),{response:b}=(0,tn.$)({productId:n});var w;((0,i.useEffect)((()=>{if(!f&&m){var e;K(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),Q(parseFloat(null===m||void 0===m?void 0:m.en_price)||0);const i=parseFloat(null===m||void 0===m||null===(e=m.category)||void 0===e?void 0:e.discount)||0,r=parseFloat(null===m||void 0===m?void 0:m.discount)||0;if(ee(0===i?r:i),null!==g&&void 0!==g&&g.id&&null!==m&&void 0!==m&&m.id){var t,o;const e=(null===g||void 0===g||null===(t=g.branches)||void 0===t||null===(o=t[0])||void 0===o?void 0:o.id)||null;(0,xr.trackItemView)(g.id,m.id,m.category_id,e,{name:m.en_name,price:parseFloat(m.en_price)||0})}}}),[f]),hr().isEmpty(null===m||void 0===m?void 0:m.form_json))||(v=hr().isEmpty(JSON.parse(null===m||void 0===m?void 0:m.form_json))?null===m||void 0===m||null===(w=m.category)||void 0===w?void 0:w.form_json:null===m||void 0===m?void 0:m.form_json);const[j,k]=(0,i.useState)({});(0,i.useEffect)((()=>{if(!hr().isEmpty(v)){var e;const t=JSON.parse(v);if(k(t),2===(null===t||void 0===t?void 0:t.version)&&(null===t||void 0===t||null===(e=t.sizes)||void 0===e?void 0:e.length)>0){const e=parseFloat(null===m||void 0===m?void 0:m.en_price)||0,o=t.sizes.find((t=>"absolute"===t.priceMode&&Number(t.priceModifier)===e));C((()=>({...(0,en.KE)(),sizeId:o?o.id:t.sizes[0].id})))}}}),[v]);const[A,C]=(0,i.useState)({}),[$,_]=(0,i.useState)({}),z=(0,l.wA)(),[L,S]=(0,i.useState)(1),[F,T]=(0,i.useState)(!1),E=(0,i.useRef)(null),[M,P]=(0,i.useState)(!1),[N,W]=(0,i.useState)(1),[D,R]=(0,i.useState)({x:0,y:0}),[O,Y]=(0,i.useState)(!1),U=(0,i.useRef)(null),q=(0,i.useRef)(null),V=(0,i.useRef)(0),[H,K]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[X,Q]=(0,i.useState)(parseFloat(null===m||void 0===m?void 0:m.en_price)||0),[J,Z]=(0,i.useState)(""),[G,ee]=(0,i.useState)(0),te=(0,B.xp)(m),oe=!te&&(Boolean(null===m||void 0===m?void 0:m.out_of_stock)||1===Number(null===m||void 0===m?void 0:m.out_of_stock)),ie=e=>{Q(parseFloat(e)||0)},[re,ne]=(0,i.useState)(!0),[ae,ce]=(0,i.useState)(0),de=()=>{ne(!1),ce(0),setTimeout((()=>{const e=new URLSearchParams(c);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800)},[pe,he]=(0,i.useState)(!1),ue=()=>{T(!0),ce(ae+1)},xe=()=>{T(!0),ce(ae-1)},ge=(0,i.useRef)(null),[ve,me]=(0,i.useState)(null),fe=null!==g&&void 0!==g&&g.logoURL?`https://storage.googleapis.com/menugic-images/${g.logoURL}`:null,ye=()=>{W(1),R({x:0,y:0}),P(!0)};(0,i.useEffect)((()=>{const e=()=>{de()};return window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)}),[]);const be=2===(null===j||void 0===j?void 0:j.version)&&Array.isArray(null===j||void 0===j?void 0:j.sizes);let we=[...null!==(t=null===m||void 0===m?void 0:m.images)&&void 0!==t?t:[]];const je=we.findIndex((e=>e.id===m.new_cover_id));if(je>0){const[e]=we.splice(je,1);we.unshift(e)}const[ke,Ae]=(0,i.useState)({}),Ce=e=>{Ae((t=>({...t,[e]:!0})))},$e="en"===(null===g||void 0===g?void 0:g.activeLanguage)?null===m||void 0===m?void 0:m.en_description:null===m||void 0===m?void 0:m.ar_description,_e=(0,le.Q)(null===g||void 0===g?void 0:g.currency),ze=(null===g||void 0===g?void 0:g.product_details_carousel_style)||"normal";return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(ji.z,{CloseAnimation:re,onClick:de}),(0,I.jsx)(ji.Z,{CloseAnimation:re,$premiumMobile:!f,children:!f&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(ki.Tn,{CloseAnimation:re,children:[(0,I.jsx)(ki.k8,{onClick:de,CloseAnimation:re,type:"button",children:(0,I.jsx)(ki.Z3,{})}),(0,I.jsx)(ki.N0,{activeLanguage:null===g||void 0===g?void 0:g.activeLanguage,children:"en"==g.activeLanguage?null===m||void 0===m||null===(o=m.category)||void 0===o?void 0:o.en_category:null===m||void 0===m||null===(r=m.category)||void 0===r?void 0:r.ar_category}),(0,I.jsx)(ki.i8,{onClick:()=>{const e=window.location.href;navigator.clipboard.writeText(e),he(!0),setTimeout((()=>{he(!1)}),4e3)},CloseAnimation:re,children:pe?(0,I.jsx)(Zo.RXm,{}):(0,I.jsx)(d.zU_,{})})]}),(0,I.jsx)(Ci,{squareDimension:null===m||void 0===m?void 0:m.square_dimension,CloseAnimation:re,isNormalCarousel:"normal"===ze,children:1===we.length?(0,I.jsx)(_i,{carouselIndex:0,children:(0,I.jsx)(zi,{children:(0,I.jsxs)(Li,{children:[!ke[0]&&(0,I.jsx)(Ti,{children:(0,I.jsx)(Fi,{})}),(0,I.jsx)(Ei,{src:we[0].url?(0,y.V)(we[0].url):fe||"",onLoad:()=>Ce(0),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[0],alt:"Image 0"}),(0,I.jsx)(ar,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})})}):"normal"===ze?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ii,{CloseAnimation:re,onClick:()=>{T(!0),0!==ae&&xe()}}),(0,I.jsx)(Pi,{CloseAnimation:re,onClick:()=>{T(!0),we.length>ae+1&&ue()}}),(0,I.jsx)(_i,{carouselIndex:ae,ref:ge,onTouchStart:e=>{me(e.touches[0].clientX)},onTouchMove:e=>{if(ve){const t=e.touches[0].clientX-ve;t>5?0!==ae&&xe():t<-5&&m.images.length>ae+1&&ue(),me(null)}},children:we.map(((e,t)=>(0,I.jsx)(zi,{children:(0,I.jsxs)(Li,{children:[!ke[t]&&(0,I.jsx)(Ti,{children:(0,I.jsx)(Fi,{})}),(0,I.jsx)(Ei,{src:ke[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):fe||"":"",onLoad:()=>Ce(t),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[t],alt:`Image ${t}`}),ae===t&&(0,I.jsx)(ar,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})},e.id||t)))})]}):"effect-cards"===ze?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Ii,{CloseAnimation:re,onClick:()=>E.current&&E.current.slidePrev()}),(0,I.jsx)($i,{children:(0,I.jsx)(on.RC,{modules:[rn.ZD],effect:"cards",grabCursor:!0,onSwiper:e=>{E.current=e},onSlideChange:e=>{ce(e.realIndex),T(!0)},children:we.map(((e,t)=>(0,I.jsx)(on.qr,{children:(0,I.jsxs)(Li,{children:[!ke[t]&&(0,I.jsx)(Ti,{children:(0,I.jsx)(Fi,{})}),(0,I.jsx)(Ei,{src:ke[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):fe||"":"",onLoad:()=>Ce(t),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,I.jsx)(ar,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)}),(0,I.jsx)(Pi,{CloseAnimation:re,onClick:()=>E.current&&E.current.slideNext()})]}):(0,I.jsx)(I.Fragment,{children:(0,I.jsx)($i,{children:(0,I.jsx)(on.RC,{onSwiper:e=>{E.current=e},onSlideChange:e=>{ce(e.realIndex),T(!0)},modules:[rn.dK],pagination:{type:"fraction"},className:"product-details-swiper product-details-swiper-fraction",initialSlide:0,children:we.map(((e,t)=>(0,I.jsx)(on.qr,{children:(0,I.jsxs)(Li,{children:[!ke[t]&&(0,I.jsx)(Ti,{children:(0,I.jsx)(Fi,{})}),(0,I.jsx)(Ei,{src:ke[t]||t===ae?null!==e&&void 0!==e&&e.url?(0,y.V)(e.url):fe||"":"",onLoad:()=>Ce(t),onError:e=>{fe&&e.target.src!==fe&&(e.target.src=fe)},CloseAnimation:re,Loaded:ke[t],$cardSlide:!0,alt:`Image ${t}`}),ae===t&&(0,I.jsx)(ar,{onClick:ye,children:(0,I.jsx)(so.gff,{})})]})},e.id||t)))},null===m||void 0===m?void 0:m.id)})})}),1!==we.length&&"normal"!==ze&&(0,I.jsx)(Cr,{images:we,carouselIndex:ae,CloseAnimation:re,carouselSwiped:F}),(0,I.jsx)(Wi,{children:(0,I.jsx)(Di,{children:(0,I.jsxs)(Ri,{CloseAnimation:re,activeLanguage:g.activeLanguage,children:[(0,I.jsx)(Oi,{activeLanguage:g.activeLanguage,children:"en"==g.activeLanguage?null===m||void 0===m?void 0:m.en_name:null===m||void 0===m?void 0:m.ar_name}),!hr().isEmpty(null===m||void 0===m?void 0:m.en_price)&&(0,I.jsxs)(qi,{children:[(0,I.jsx)(Vi,{activeLanguage:g.activeLanguage,discounted:0!=G,children:(0,se.T)(X,_e)}),0!=G&&(0,I.jsx)(Hi,{activeLanguage:g.activeLanguage,children:(0,se.T)(X*(1-parseFloat(G)/100),_e)})]}),(0,I.jsx)(Yi,{activeLanguage:g.activeLanguage,dangerouslySetInnerHTML:(0,nn.b5)($e)}),te&&(0,I.jsx)(Ui,{children:(0,B.YO)(g.activeLanguage)}),oe&&(0,I.jsx)(Ui,{children:"en"===g.activeLanguage?"Out of stock":"\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b"}),(0,I.jsx)(Gr.A,{macros:null===m||void 0===m?void 0:m.macros,activeLanguage:null===g||void 0===g?void 0:g.activeLanguage}),be&&(0,I.jsx)(Zr.A,{options:j,formData:A,setFormData:C,formErrors:$,activeLanguage:g.activeLanguage,basePrice:null===m||void 0===m?void 0:m.en_price,onPriceChange:ie}),!be&&(null===j||void 0===j?void 0:j.components)&&(0,I.jsx)(Jr,{formSchema:j,onPriceChange:ie,formData:A,setFormData:C,basePrice:null===m||void 0===m?void 0:m.en_price,formErrors:$}),(0,I.jsxs)(ir,{activeLanguage:g.activeLanguage,children:[(0,I.jsx)(rr,{children:"en"==g.activeLanguage?"Any Special Instuction ?":"\u0623\u064a \u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629\u061f"}),(0,I.jsx)(nr,{activeLanguage:g.activeLanguage,onChange:e=>Z(e.target.value),placeholder:"en"==g.activeLanguage?"Special Instruction":"\u062a\u0639\u0644\u064a\u0645\u0627\u062a \u062e\u0627\u0635\u0629"})]})]})})}),te&&(0,I.jsx)(Xi,{CloseAnimation:re,children:(0,I.jsx)(Qi,{disabled:!0,"aria-disabled":"true",style:{opacity:.55,cursor:"not-allowed"},children:(0,B.YO)(g.activeLanguage)})}),!oe&&!te&&(0,I.jsxs)(Xi,{CloseAnimation:re,children:[(0,I.jsxs)(Zi,{CloseAnimation:re,children:[(0,I.jsx)(Gi,{onClick:()=>{S(L+1)},children:"+"}),(0,I.jsx)(tr,{children:L}),(0,I.jsx)(er,{onClick:()=>{L>1&&S(L-1)},children:"-"})]}),(0,I.jsxs)(Qi,{onClick:()=>{if(te)return;if(be){var e;const t={};if((null===(e=j.sizes)||void 0===e?void 0:e.length)>0&&(null===A||void 0===A||!A.sizeId)&&(t.size="Please select a size."),Object.keys(t).length>0)return void _(t)}else if("{}"!==JSON.stringify(j)){const e=function(e,t){const o={},i=function(e){return e.components.filter((e=>{var t;return null===(t=e.validate)||void 0===t?void 0:t.required})).map((e=>e.key))}(e);return i.forEach((e=>{var i;e in t&&0!==(null===(i=t[e])||void 0===i?void 0:i.length)&&"{}"!==JSON.stringify(t[e])||(o[e]="This field is required.")})),o}(j,A);if(Object.keys(e).length>0)return void _(e)}let t=X*(1-parseFloat(G)/100);if(setTimeout((()=>{const e=new URLSearchParams(c);e.delete("productId"),s(e),document.body.style.overflow="auto"}),800),null!==g&&void 0!==g&&g.id&&null!==m&&void 0!==m&&m.id){var o,i;const e=(null===g||void 0===g||null===(o=g.branches)||void 0===o||null===(i=o[0])||void 0===i?void 0:i.id)||null;(0,xr.trackAddToCart)(g.id,m.id,m.category_id,L,e,{name:m.en_name,price:t})}z((0,ur.bE)(x,m,L,A,t,J)),ne(!1),S(1)},children:["en"==g.activeLanguage?"Add To Cart":"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",X>0&&(0,I.jsx)(Ji,{children:(0,se.T)(L*(X*(1-G/100)),_e)})]})]})]})}),M&&(0,I.jsxs)(lr,{onTouchStart:e=>{if(2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY;q.current=Math.hypot(t,o)}else if(1===e.touches.length){const t=Date.now();t-V.current<300&&(W((e=>e>1?1:2.5)),R({x:0,y:0})),V.current=t,U.current={x:e.touches[0].clientX,y:e.touches[0].clientY},Y(!0)}},onTouchMove:e=>{if(e.preventDefault(),2===e.touches.length){const t=e.touches[0].clientX-e.touches[1].clientX,o=e.touches[0].clientY-e.touches[1].clientY,i=Math.hypot(t,o);if(q.current){const e=i/q.current;W((t=>Math.min(Math.max(t*e,1),5)))}q.current=i}else if(1===e.touches.length&&O&&N>1){const t=e.touches[0].clientX-U.current.x,o=e.touches[0].clientY-U.current.y;R((e=>({x:e.x+t,y:e.y+o}))),U.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}},onTouchEnd:()=>{q.current=null,Y(!1)},children:[(0,I.jsx)(sr,{onClick:()=>P(!1),children:(0,I.jsx)(p.$8F,{})}),(0,I.jsx)(cr,{src:(()=>{const e=we[ae];return e?e.url?(0,y.V)(e.url):fe||"":""})(),style:{transform:`scale(${N}) translate(${D.x/N}px, ${D.y/N}px)`},alt:"Zoom"})]})]})}const ln=c.i7`
  0% {
    top: -100%;
    opacity: 0;
  }
  100% {
    top: 20px;
    opacity: 1;
  }
`,sn=c.Ay.div`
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
  animation: ${ln} 0.5s ease-out; // Animate on mount
  transition: all 0.5s ease-in-out;

`,cn=c.Ay.p`
  margin: 0 0 10px;
  font-size: 16px;
  text-align: center;
  color:${e=>e.theme.popupTextColor};;

`,dn=c.Ay.div`
  display: flex;
  gap: 10px;
`,pn=c.Ay.button`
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
`,hn=c.Ay.button`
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

`,un=e=>{let{onInstall:t,onDismiss:o,restaurantName:i,showInstallPopup:r}=e;return(0,I.jsxs)(sn,{showInstallPopup:r,children:[(0,I.jsxs)(cn,{children:["Access ",(0,I.jsx)("b",{children:i})," anytime with one tap ",(0,I.jsx)("b",{children:"Install The App!"})]}),(0,I.jsxs)(dn,{children:[(0,I.jsx)(pn,{onClick:t,children:"Install"}),(0,I.jsx)(hn,{onClick:o,children:"Dismiss"})]})]})};var xn=o(17123);const gn=c.Ay.section`
  padding: var(--sp-5) 0 var(--sp-4);
`,vn=c.Ay.div`
  display: flex;
  gap: var(--sp-4);
  align-items: flex-start;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--sp-4);
`,mn=c.Ay.div`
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
`,fn=c.Ay.div`
  flex: 1;
  min-width: 0;
`,yn=c.Ay.h1`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--sp-1);
  [dir="rtl"] & { font-family: var(--font-ar); }
`,bn=c.Ay.p`
  font-size: var(--text-sm);
  color: var(--c-text-2);
  margin-bottom: var(--sp-3);
`,wn=c.Ay.section`
  margin-bottom: var(--sp-8);
`,jn=c.Ay.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--sp-4);
`,kn=c.Ay.span`
  font-size: var(--text-xs);
  color: var(--c-text-3);
`,An=c.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--sp-3);
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`,Cn=c.Ay.div`
  height: calc(var(--bnav-h) + var(--cart-bar-h) + var(--sp-4));
  @media (min-width: 768px) { height: var(--sp-8); }
`;function $n(){var e,t;const o=(0,l.wA)(),[c,d]=(0,n.ok)(),p=c.get("productId"),{restaurantName:u}=(0,a.g)(),m=window.location.hostname.split(".")[0],b="menugic"!==m&&"localhost"!==m&&"www"!==m&&"api"!==m&&"staging-api"!==m?m:u,w=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[b]})),j=(0,l.d4)((e=>{var t,o;return(null===(t=e.restaurant)||void 0===t||null===(o=t[b])||void 0===o?void 0:o.activeLanguage)||"en"})),k=(0,l.d4)((e=>e.cart[b]||[])),A=k.reduce(((e,t)=>e+t.quantity),0),C=k.reduce(((e,t)=>e+t.price*t.quantity),0),[$,_]=(0,i.useState)(""),[z,L]=(0,i.useState)(!1),[S,F]=(0,i.useState)(null),[T,E]=(0,i.useState)(!1),[M,W]=(0,i.useState)(!1),[D,R]=(0,i.useState)(null),[O,U]=(0,i.useState)("all"),[q,V]=(0,i.useState)("recommended"),[H,X]=(0,i.useState)("home"),[J,Z]=(0,i.useState)(null),[G,ee]=(0,i.useState)(!0),te=(0,i.useRef)({});(0,i.useEffect)((()=>(document.documentElement.setAttribute("dir","ar"===j?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[j]),(0,i.useEffect)((()=>{if(null!==w&&void 0!==w&&w.id){var e,t;const o=(null===w||void 0===w||null===(e=w.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,xr.trackVisit)(w.id,o),(0,xr.trackPageView)(w.id,o)}}),[null===w||void 0===w?void 0:w.id]),(0,i.useEffect)((()=>{const e=e=>{e.preventDefault(),Z(e),ee(!0)};return window.addEventListener("beforeinstallprompt",e),()=>window.removeEventListener("beforeinstallprompt",e)}),[]);let oe={};try{oe=JSON.parse((null===w||void 0===w?void 0:w.features)||"{}")}catch{oe={}}const ie=(0,i.useMemo)((()=>[...(null===w||void 0===w?void 0:w.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)))),[null===w||void 0===w?void 0:w.categories]);(0,i.useEffect)((()=>{!D&&ie.length>0&&R(ie[0].id)}),[ie,D]);(0,i.useMemo)((()=>ie.flatMap((e=>(e.products||[]).filter((e=>!e.hide)).map((t=>({...t,_categoryId:e.id})))))),[ie]);const re=(0,i.useMemo)((()=>ie.map((e=>{let t=(e.products||[]).filter((e=>!e.hide));if("best_seller"===O?t=t.filter((e=>e.is_best_seller)):"new"===O?t=t.filter((e=>e.new)):"offers"===O?t=t.filter((e=>e.discount&&e.discount>0)):"popular"===O&&(t=t.filter((e=>e.featured))),$.trim()){const e=$.toLowerCase();t=t.filter((t=>{const o="ar"===j&&t.ar_name||t.en_name;return null===o||void 0===o?void 0:o.toLowerCase().includes(e)}))}return"popular"===q?t=[...t].sort(((e,t)=>(t.is_best_seller?1:0)-(e.is_best_seller?1:0))):"price_low"===q?t=[...t].sort(((e,t)=>(parseFloat(e.en_price)||0)-(parseFloat(t.en_price)||0))):"price_high"===q?t=[...t].sort(((e,t)=>(parseFloat(t.en_price)||0)-(parseFloat(e.en_price)||0))):"newest"===q&&(t=[...t].sort(((e,t)=>(t.id||0)-(e.id||0)))),{...e,filteredProducts:t}})).filter((e=>e.filteredProducts.length>0||(0,B.$1)(e)&&!(e.products||[]).some((e=>!e.hide))&&"all"===O&&!$.trim()))),[ie,O,q,$,j]);(0,i.useEffect)((()=>{const e=new IntersectionObserver((e=>{e.forEach((e=>{e.isIntersecting&&R(e.target.dataset.categoryId)}))}),{rootMargin:"-100px 0px -60% 0px",threshold:0});return Object.values(te.current).forEach((t=>{t&&e.observe(t)})),()=>e.disconnect()}),[re]);const ne=e=>{document.body.style.overflow=null==e?"auto":"hidden",F(e)};(0,i.useEffect)((()=>{const e=c.get("popup");if("feedback"===e||"contactForm"===e){ne(e);const t=new URLSearchParams(c);t.delete("popup"),d(t,{replace:!0})}}),[]);const le=e=>{R(e);const t=te.current[e];if(t){const e=116,o=t.getBoundingClientRect().top+window.scrollY-e;window.scrollTo({top:o,behavior:"smooth"})}},se=e=>{const t=new URLSearchParams(c);t.set("productId",e.id),d(t)},ce=(e,t)=>{o((0,ur.bE)(b,e,1,{},parseFloat(e.en_price)||0,"","both")),(0,xr.trackAddToCart)(null===w||void 0===w?void 0:w.id,e.id,1),s.oR.success("ar"===j?"\u062a\u0645\u062a \u0627\u0644\u0625\u0636\u0627\u0641\u0629!":"Added to cart!",{position:"bottom-center",autoClose:1500})};let de={};try{de="string"===typeof(null===w||void 0===w?void 0:w.theme)?JSON.parse(w.theme):(null===w||void 0===w?void 0:w.theme)||{}}catch{de={}}const pe=(null===w||void 0===w?void 0:w.sliderImages)||[],he=(!0===(null===w||void 0===w?void 0:w.show_slider_image)||1===(null===w||void 0===w?void 0:w.show_slider_image)||"1"===(null===w||void 0===w?void 0:w.show_slider_image))&&pe.length>0,ue="ar"===j?(null===w||void 0===w?void 0:w.ar_slogan)||(null===w||void 0===w?void 0:w.en_slogan):(null===w||void 0===w?void 0:w.en_slogan)||"",xe="ar"===j?(null===w||void 0===w?void 0:w.ar_slogan_subtext)||(null===w||void 0===w?void 0:w.en_slogan_subtext):(null===w||void 0===w?void 0:w.en_slogan_subtext)||"";return(0,I.jsxs)(x,{children:[(0,I.jsx)(h,{$mainColor:de.mainColor,$bgColor:de.backgroundColor,$textColor:de.textColor,$mainColorHover:de.mainColor?de.mainColor+"dd":void 0}),(0,I.jsx)(r.Z,{restaurant:w,activeLanguage:j}),(0,I.jsx)(P,{restaurant:w,restaurantName:b,activeLanguage:j,cartCount:A,onCartClick:()=>{var e;null!==(e=oe)&&void 0!==e&&e.cart&&(window.history.pushState({},""),ne("cart"))},onLanguageToggle:()=>{const e="ar"===j?"en":"ar";o((0,xn.y)({name:b,activeLanguage:e}))},onSearchChange:_,searchText:$,onMobileSearchOpen:()=>L(!0),onLogoClick:()=>window.scrollTo({top:0,behavior:"smooth"})}),(0,I.jsx)(gn,{children:(0,I.jsxs)(vn,{children:[(0,I.jsx)(mn,{children:null!==w&&void 0!==w&&w.logoURL?(0,I.jsx)("img",{src:(0,y.V)(w.logoURL),alt:""}):((null===w||void 0===w?void 0:w.name)||"M").charAt(0).toUpperCase()}),(0,I.jsxs)(fn,{children:[(0,I.jsx)(yn,{children:(null===w||void 0===w?void 0:w.name)||b}),(ue||xe)&&(0,I.jsx)(bn,{children:ue||xe})]})]})}),he&&(0,I.jsx)(Mt,{sliderImages:pe,activeLanguage:j}),(0,I.jsx)(Y,{categories:ie,activeCategory:D,onCategoryClick:le,activeLanguage:j}),(0,I.jsxs)(g,{children:[(0,I.jsx)(K,{categories:ie,activeCategory:D,onCategoryClick:le,activeLanguage:j}),(0,I.jsxs)(v,{children:[(0,I.jsx)(ae,{activeFilter:O,onFilterChange:U,sortBy:q,onSortChange:V,activeLanguage:j}),re.map((e=>{const t="ar"===j?e.ar_category:e.en_category;return(0,I.jsxs)(wn,{ref:t=>{te.current[e.id]=t},"data-category-id":e.id,children:[(0,I.jsxs)(jn,{children:[(0,I.jsxs)(f,{children:[t,(0,B.$1)(e)&&(0,I.jsx)(N.MV,{lang:j,style:{marginInlineStart:8}})]}),(0,I.jsxs)(kn,{children:[e.filteredProducts.length," ",1===e.filteredProducts.length?Q("item",j):Q("items",j)]})]}),(0,B.$1)(e)&&0===e.filteredProducts.length&&(0,I.jsx)(N.nE,{lang:j}),(0,I.jsx)(An,{children:e.filteredProducts.map((e=>(0,I.jsx)(ze,{product:e,activeLanguage:j,currency:null===w||void 0===w?void 0:w.currency,onProductClick:se,onQuickAdd:ce,layout:"horizontal"},e.id)))})]},e.id)}))]})]}),(0,I.jsx)(ao,{restaurant:w,activeLanguage:j}),(0,I.jsx)(Cn,{}),(0,I.jsx)(Ie,{activeTab:H,onTabChange:e=>{if(X(e),"home"===e)window.scrollTo({top:0,behavior:"smooth"});else if("menu"===e){const e=document.querySelector("[data-category-id]");if(e){const t=e.getBoundingClientRect().top+window.scrollY-120;window.scrollTo({top:t,behavior:"smooth"})}}else if("search"===e)L(!0);else if("cart"===e){var t;null!==(t=oe)&&void 0!==t&&t.cart&&(window.history.pushState({},""),ne("cart"))}else"more"===e&&E(!0)},cartCount:A,activeLanguage:j}),(0,I.jsx)(Oe,{cartCount:A,cartTotal:C,currency:null===w||void 0===w?void 0:w.currency,onViewCart:()=>{var e;null!==(e=oe)&&void 0!==e&&e.cart&&(window.history.pushState({},""),ne("cart"))},activeLanguage:j}),(0,I.jsx)(it,{show:z,onClose:()=>L(!1),categories:ie,activeLanguage:j,currency:null===w||void 0===w?void 0:w.currency,onProductClick:se}),(0,I.jsx)(dt,{show:T,onClose:()=>E(!1),onAction:e=>{switch(e){case"info":case"hours":W(!0);break;case"branches":window.history.pushState({},""),ne("location");break;case"contact":window.history.pushState({},""),ne("contactForm");break;case"about":window.history.pushState({},""),ne("about");break;case"share":window.history.pushState({},""),ne("share");break;case"feedback":window.history.pushState({},""),ne("feedback")}},activeLanguage:j}),(0,I.jsx)(At,{show:M,onClose:()=>W(!1),restaurant:w,activeLanguage:j}),S&&"cart"!==S&&"about"!==S&&(0,I.jsx)("div",{style:{position:"fixed",inset:0,zIndex:4},onClick:()=>ne(null),"aria-hidden":"true"}),(0,I.jsx)(Jo,{restaurant:w,showPopup:S,popupHandler:ne}),(null===(e=oe)||void 0===e?void 0:e.cart)&&(0,I.jsx)(lo.A,{restaurant:w,showPopup:S,popupHandler:ne}),(0,I.jsx)(fi,{showPopup:S,popupHandler:ne,activeCategory:D}),(0,I.jsx)(yi.A,{restaurant:w,showPopup:S,popupHandler:ne}),(0,I.jsx)(bi.A,{restaurant:w,showPopup:S,popupHandler:ne}),(0,I.jsx)(wi.A,{restaurant:w,showPopup:S,popupHandler:ne}),p&&(0,I.jsx)(an,{productId:p,searchParams:c,setSearchParams:d}),(null===(t=oe)||void 0===t?void 0:t.install_app)&&(0,I.jsx)(un,{showInstallPopup:G,onInstall:async()=>{if(!J)return;J.prompt();await J.userChoice;Z(null),ee(!1)},restaurantName:b,onDismiss:()=>ee(!1)})]})}},72929:(e,t,o)=>{o.d(t,{Z:()=>s,z:()=>l});var i=o(41190);const r=i.i7`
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
//# sourceMappingURL=1537.d819596e.chunk.js.map
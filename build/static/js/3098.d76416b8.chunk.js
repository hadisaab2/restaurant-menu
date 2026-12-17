/*! For license information please see 3098.d76416b8.chunk.js.LICENSE.txt */
"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[3098],{32532:(e,t,i)=>{i.r(t),i.d(t,{default:()=>ir});var r=i(82483),o=i(83279),n=i(7966),a=i(99891),s=i(93376),l=i(91965),d=i(17123),c=i(86001),p=i(81926),h=i(18907),x=i(58821),u=i(59162),m=i(5633),g=i(45745),f=i(29334),b=i(50074),v=i(67059),y=i(3454),j=i(58661),w=i(41190);const C=w.i7`from{opacity:0}to{opacity:1}`,k=w.i7`from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}`,A=w.i7`from{transform:translateX(100%)}to{transform:translateX(0)}`,$=w.i7`from{transform:translateX(-100%)}to{transform:translateX(0)}`,E=(w.i7`from{background-position:200% 0}to{background-position:-200% 0}`,w.i7`from{transform:translateY(12px);opacity:0}to{transform:translateY(0);opacity:1}`),_=(w.i7`0%{transform:scale(1)}50%{transform:scale(1.15)}100%{transform:scale(1)}`,w.Ay.div`
  min-height: 100dvh;
  background: ${e=>e.theme.backgroundColor||"#FAFAF8"};
  color: ${e=>e.theme.textColor||"#1A1816"};
  font-family: ${e=>e.theme.font||"'DM Sans'"}, system-ui, -apple-system, sans-serif;
  font-size: 0.875rem;
  line-height: 1.5;
  direction: ${e=>e.$rtl?"rtl":"ltr"};
  padding-bottom: calc(56px + env(safe-area-inset-bottom, 0px));
  @media(min-width:1024px){ padding-bottom: 0; }
  *:focus-visible { outline: 2px solid ${e=>e.theme.mainColor||"#9E7C0C"}; outline-offset: 2px; }
`),z=w.Ay.div`
  position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 100;
  background: rgba(0,0,0,0.45);
  animation: ${C} 250ms ease;
`,F=w.Ay.header`
  position: sticky; top: 0; z-index: 50;
  height: 56px;
  background: ${e=>e.theme.BoxColor||"#fff"};
  border-bottom: 1px solid #E5E2DB;
  transition: box-shadow 250ms;
  ${e=>e.$scrolled&&w.AH`box-shadow: 0 4px 16px rgba(0,0,0,0.07);`}
  @media(min-width:1024px){ height: 64px; }
`,D=w.Ay.div`
  max-width: 1200px; margin: 0 auto; height: 100%;
  display: flex; align-items: center; gap: 12px;
  padding: 0 16px;
  @media(min-width:640px){ padding: 0 24px; }
  @media(min-width:1280px){ padding: 0 32px; }
`,S=w.Ay.div`
  width: 34px; height: 34px; border-radius: 8px; overflow: hidden; flex-shrink: 0;
  background: ${e=>e.theme.categoryActive||"#F7F1DC"};
  display: flex; align-items: center; justify-content: center;
  img { width: 100%; height: 100%; object-fit: cover; }
  span { font-family: 'Literata', Georgia, serif; font-weight: 700; font-size: 0.875rem; color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,B=w.Ay.span`
  font-family: 'Literata', Georgia, serif;
  font-weight: 700; font-size: 1rem; color: ${e=>e.theme.textColor||"#1A1816"}; white-space: nowrap;
  ${e=>e.$rtl&&w.AH`font-family: 'Almarai', 'Segoe UI', sans-serif;`}
  @media(min-width:1024px){ font-size: 1.125rem; }
`,T=w.Ay.div`
  display: none;
  @media(min-width:768px){
    display: flex; align-items: center; flex: 1; max-width: 480px;
    margin-inline-start: auto;
  }
  input {
    width: 100%; height: 36px; border-radius: 999px; border: 1px solid #E5E2DB;
    background: ${e=>e.theme.searchbackground||"#F4F2ED"}; padding: 0 16px; font-size: 0.75rem;
    color: ${e=>e.theme.searchTextColor||"#1A1816"}; outline: none; font-family: inherit;
    &::placeholder { color: #918C86; }
    &:focus { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
  }
`,L=w.Ay.div`
  display: flex; align-items: center; gap: 6px; margin-inline-start: auto;
  @media(min-width:768px){ margin-inline-start: 12px; }
`,N=w.Ay.button`
  position: relative; display: flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; border-radius: 999px; border: none; cursor: pointer;
  background: transparent; color: ${e=>e.theme.textColor||"#1A1816"};
  transition: background 150ms, color 150ms;
  &:hover { background: #F4F2ED; }
  svg { width: 18px; height: 18px; }
  @media(min-width:768px){
    &.mobile-only { display: none; }
  }
  @media(min-width:1024px){ width: 40px; height: 40px; }
`,M=w.Ay.button`
  height: 32px; padding: 0 10px; border-radius: 6px; border: 1px solid #E5E2DB;
  background: transparent; color: #5C5752; font-size: 0.75rem; font-weight: 700;
  letter-spacing: 0.02em; cursor: pointer; transition: all 150ms;
  &:hover { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; color: ${e=>e.theme.textColor||"#1A1816"}; }
`,R=w.Ay.span`
  position: absolute; top: 2px; inset-inline-end: 2px;
  min-width: 16px; height: 16px; border-radius: 999px; padding: 0 4px;
  background: ${e=>e.theme.mainColor||"#9E7C0C"}; color: #fff;
  font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center;
  line-height: 1;
`,O=w.Ay.section`
  padding: 20px 16px 16px;
  max-width: 1200px; margin: 0 auto;
  display: flex; gap: 16px; align-items: flex-start;
  @media(min-width:640px){ padding: 24px 24px 20px; }
`,I=w.Ay.div`
  flex: 1; min-width: 0;
`,P=w.Ay.div`
  width: 64px; height: 64px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  background: ${e=>e.theme.categoryActive||"#F7F1DC"};
  display: flex; align-items: center; justify-content: center;
  img { width: 100%; height: 100%; object-fit: cover; }
  span { font-family: 'Literata', Georgia, serif; font-weight: 700; font-size: 1.5rem;
    color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
  @media(min-width:1024px){ width: 72px; height: 72px; }
`,H=w.Ay.h1`
  font-family: ${e=>e.$rtl?"'Almarai', sans-serif":"'Literata', Georgia, serif"};
  font-weight: 700; font-size: 1.375rem; margin: 0 0 4px;
  color: ${e=>e.theme.textColor||"#1A1816"};
  @media(min-width:1024px){ font-size: 1.625rem; }
`,q=w.Ay.p`
  font-size: 0.75rem; color: #5C5752; margin: 0 0 12px;
`,G=w.Ay.div`
  display: flex; align-items: center; gap: 8px 16px; flex-wrap: wrap;
  font-size: 0.6875rem; color: #5C5752; margin-bottom: 12px;
  svg { width: 14px; height: 14px; }
`,Y=(w.Ay.span`
  width: 6px; height: 6px; border-radius: 50%;
  background: ${e=>e.$open?"#1B7A3A":"#B5342A"};
`,w.Ay.div`
  display: flex; gap: 8px; flex-wrap: wrap;
`),U=w.Ay.button`
  display: flex; align-items: center; gap: 6px;
  height: 36px; padding: 0 16px; border-radius: 999px;
  border: 1px solid #E5E2DB; background: ${e=>e.theme.BoxColor||"#fff"}; cursor: pointer;
  font-size: 0.6875rem; font-weight: 600; color: ${e=>e.theme.textColor||"#1A1816"};
  transition: border-color 150ms, background 150ms;
  svg { width: 14px; height: 14px; color: #918C86; }
  &:hover { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,V=w.Ay.nav`
  position: sticky; top: 56px; z-index: 40;
  background: ${e=>e.theme.BoxColor||"#fff"};
  border-bottom: 1px solid #E5E2DB;
  @media(min-width:1024px){ top: 64px; display: none; }
`,Q=w.Ay.div`
  overflow-x: auto; -webkit-overflow-scrolling: touch;
  scrollbar-width: none; &::-webkit-scrollbar { display: none; }
  padding: 0 16px;
  max-width: 1200px; margin: 0 auto;
`,X=w.Ay.div`
  display: flex; gap: 4px; padding: 8px 0;
  width: max-content;
`,W=w.Ay.button`
  flex-shrink: 0; scroll-snap-align: start;
  padding: 8px 12px; border-radius: 999px; border: none;
  font-size: 0.75rem; font-weight: 500; white-space: nowrap; cursor: pointer;
  transition: all 150ms; font-family: inherit;
  background: ${e=>e.$active?e.theme.textColor||"#1A1816":"transparent"};
  color: ${e=>e.$active?"#fff":e.theme.categoryUnactiveText||"#5C5752"};
  ${e=>e.$active&&"font-weight: 600;"}
  &:hover {
    background: ${e=>e.$active?void 0:"#F4F2ED"};
  }
`,J=w.Ay.div`
  max-width: 1200px; margin: 0 auto;
  display: flex; gap: 24px;
  padding: 16px 16px 0;
  @media(min-width:640px){ padding: 16px 24px 0; }
  @media(min-width:1280px){ padding: 16px 32px 0; }
`,K=w.Ay.aside`
  display: none;
  @media(min-width:1024px){
    display: block; flex-shrink: 0; width: 200px;
    position: sticky; top: calc(64px + 16px);
    max-height: calc(calc(var(--app-vh, 1vh) * 100) - 64px - 32px); overflow-y: auto;
    scrollbar-width: none; &::-webkit-scrollbar { display: none; }
  }
`,Z=w.Ay.button`
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; padding: 10px 12px; border: none; border-radius: 10px;
  cursor: pointer; text-align: start; font-size: 0.75rem; font-weight: 500;
  transition: all 150ms; background: transparent; font-family: inherit;
  color: ${e=>e.$active?e.theme.categoryActiveText||"#1A1816":e.theme.categoryUnactiveText||"#5C5752"};
  ${e=>e.$active&&w.AH`
    background: ${e.theme.categoryActive||"#F7F1DC"};
    font-weight: 600;
    border-inline-start: 3px solid ${e.theme.mainColor||"#9E7C0C"};
  `}
  &:hover { background: ${e=>e.$active?void 0:"#F4F2ED"}; }
`,ee=w.Ay.span`
  font-size: 0.625rem; color: #918C86;
  min-width: 20px; height: 20px; border-radius: 999px;
  background: #F4F2ED; display: flex; align-items: center; justify-content: center;
`,te=w.Ay.div`
  flex: 1; min-width: 0; padding-bottom: 24px;
`,ie=w.Ay.section`
  margin-bottom: 32px;
`,re=w.Ay.h2`
  font-family: ${e=>e.$rtl?"'Almarai', sans-serif":"'Literata', Georgia, serif"};
  font-weight: 600; font-size: 1.125rem; margin: 0 0 16px;
  color: ${e=>e.theme.textColor||"#1A1816"};
  @media(min-width:1024px){ font-size: 1.375rem; }
`,oe=w.Ay.div`
  display: grid; gap: 12px;
  grid-template-columns: 1fr;
  @media(min-width:480px){ grid-template-columns: repeat(2, 1fr); }
  @media(min-width:1024px){ grid-template-columns: repeat(3, 1fr); }
  @media(min-width:1280px){ gap: 16px; }
`,ne=w.Ay.div`
  position: relative; background: ${e=>e.theme.BoxColor||"#fff"};
  border: 1px solid #F0EDE7; border-radius: 10px; overflow: hidden;
  cursor: pointer; transition: border-color 250ms;
  display: flex; flex-direction: row;
  ${e=>e.$unavailable&&w.AH`opacity: 0.5; pointer-events: none;`}
  @media(min-width:480px){ flex-direction: column; }
  &:hover { border-color: #E5E2DB; }
  &::after {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 2px; background: ${e=>e.theme.mainColor||"#9E7C0C"};
    opacity: 0; transition: opacity 250ms;
  }
  &:hover::after { opacity: 1; }
`,ae=w.Ay.div`
  width: 110px; height: 110px; flex-shrink: 0; overflow: hidden;
  background: #F4F2ED; position: relative;
  @media(min-width:480px){ width: 100%; height: 0; padding-bottom: 75%; }
  img { width: 100%; height: 100%; object-fit: cover; display: block;
    @media(min-width:480px){ position: absolute; top: 0; right: 0; bottom: 0; left: 0; }
  }
`,se=w.Ay.span`
  position: absolute; top: 8px; inset-inline-start: 8px; z-index: 2;
  padding: 2px 8px; border-radius: 999px; font-size: 9px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.06em;
  background: ${e=>"new"===e.$type?"#E8F5EC":"sale"===e.$type?"#FDE8E6":"best"===e.$type?e.theme.mainColor||"#9E7C0C":"featured"===e.$type?"#1A1816":"#F7F1DC"};
  color: ${e=>"new"===e.$type?"#1B7A3A":"sale"===e.$type?"#B5342A":"best"===e.$type||"featured"===e.$type?"#fff":e.theme.mainColor||"#9E7C0C"};
`,le=w.Ay.div`
  flex: 1; min-width: 0; padding: 12px;
  display: flex; flex-direction: column;
`,de=w.Ay.h3`
  font-weight: 600; font-size: 0.75rem; margin: 0 0 4px;
  color: ${e=>e.theme.BoxTextColor||"#1A1816"};
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
`,ce=w.Ay.p`
  font-size: 0.6875rem; line-height: 1.4; color: #918C86; margin: 0 0 auto;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
`,pe=w.Ay.div`
  display: flex; align-items: center; justify-content: space-between; margin-top: 8px;
`,he=w.Ay.span`
  font-weight: 700; font-size: 0.75rem;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#9E7C0C"};
`,xe=w.Ay.span`
  font-size: 0.625rem; color: #918C86; text-decoration: line-through;
  margin-inline-start: 6px;
`,ue=w.Ay.button`
  width: 30px; height: 30px; border-radius: 999px; border: none; cursor: pointer;
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: #fff; display: flex; align-items: center; justify-content: center;
  transition: background 150ms; flex-shrink: 0;
  svg { width: 14px; height: 14px; }
  &:hover { opacity: 0.85; }
  &:active { transform: scale(0.9); }
`,me=w.Ay.span`
  font-size: 0.625rem; font-weight: 600; color: #B5342A;
`,ge=w.Ay.footer`
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: rgba(255,255,255,0.7); padding: 48px 16px 24px;
  margin-bottom: calc(56px + env(safe-area-inset-bottom, 0px));
  @media(min-width:640px){ padding: 48px 24px 24px; }
  @media(min-width:1024px){ margin-bottom: 0; }
`,fe=w.Ay.div`
  max-width: 1200px; margin: 0 auto;
`,be=w.Ay.div`
  display: grid; gap: 32px;
  grid-template-columns: 1fr;
  @media(min-width:640px){ grid-template-columns: 2fr 1fr 1fr; }
  @media(min-width:1024px){ grid-template-columns: 2fr 1fr 1fr 1fr; }
`,ve=w.Ay.h4`
  font-size: 0.6875rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.08em; color: rgba(255,255,255,0.5); margin: 0 0 16px;
`,ye=w.Ay.div`
  font-family: ${e=>e.$rtl?"'Almarai', sans-serif":"'Literata', Georgia, serif"};
  font-size: 1.375rem; font-weight: 700; color: #fff; margin-bottom: 12px;
`,je=w.Ay.p`
  font-size: 0.75rem; color: rgba(255,255,255,0.5); margin: 0 0 6px;
  line-height: 1.5;
`,we=w.Ay.a`
  display: block; font-size: 0.75rem; color: rgba(255,255,255,0.5);
  text-decoration: none; margin-bottom: 8px; transition: color 150ms;
  &:hover { color: rgba(255,255,255,0.9); }
`,Ce=w.Ay.div`
  display: flex; gap: 8px; margin-top: 16px;
  a {
    width: 36px; height: 36px; border-radius: 999px; display: flex;
    align-items: center; justify-content: center;
    border: 1px solid rgba(255,255,255,0.2); color: rgba(255,255,255,0.5);
    text-decoration: none; transition: all 150ms;
    svg { width: 16px; height: 16px; }
    &:hover { background: rgba(255,255,255,0.1); color: #fff; border-color: rgba(255,255,255,0.3); }
  }
`,ke=w.Ay.div`
  border-top: 1px solid rgba(255,255,255,0.1); margin-top: 32px; padding-top: 16px;
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;
  font-size: 0.6875rem; color: rgba(255,255,255,0.3);
  a { color: rgba(255,255,255,0.4); text-decoration: none; &:hover { color: rgba(255,255,255,0.7); } }
`,Ae=w.Ay.nav`
  position: fixed; bottom: var(--browser-bottom, 0px); left: 0; right: 0; z-index: 90;
  height: calc(56px + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  background: ${e=>e.theme.bottomTabBarBackgroundColor||"#fff"};
  border-top: 1px solid #F0EDE7;
  display: flex; align-items: center; justify-content: space-around;
  @media(min-width:1024px){ display: none; }
`,$e=w.Ay.button`
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  border: none; background: none; cursor: pointer; position: relative;
  padding: 6px 0; min-width: 48px; font-family: inherit;
  color: ${e=>e.$active?e.theme.textColor||"#1A1816":"#918C86"};
  font-size: 10px; font-weight: ${e=>e.$active?600:500};
  transition: color 150ms;
  svg { width: 20px; height: 20px; }
`,Ee=w.Ay.span`
  position: absolute; top: 0; inset-inline-end: 2px;
  min-width: 14px; height: 14px; border-radius: 999px; padding: 0 3px;
  background: ${e=>e.theme.mainColor||"#9E7C0C"}; color: #fff;
  font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center;
`,_e=w.Ay.div`
  position: fixed; z-index: 85;
  bottom: calc(56px + env(safe-area-inset-bottom, 0px) + 8px);
  left: 16px; right: 16px;
  @media(min-width:1024px){ display: none !important; }
`,ze=w.Ay.button`
  width: 100%; height: 52px; border: none; border-radius: 14px; cursor: pointer;
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: #fff; display: flex; align-items: center; justify-content: space-between;
  padding: 0 16px 0 12px; animation: ${k} 400ms cubic-bezier(0.16,1,0.3,1);
  font-family: inherit; box-shadow: 0 8px 30px rgba(0,0,0,0.1);
  &:hover { background: #2E2C29; }
`,Fe=w.Ay.span`
  display: flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: 999px; background: rgba(255,255,255,0.2);
  font-size: 0.6875rem; font-weight: 700; margin-inline-end: 10px;
`,De=w.Ay.span`
  font-size: 0.75rem; font-weight: 600;
`,Se=w.Ay.span`
  font-size: 1rem; font-weight: 700;
`,Be=w.Ay.div`
  position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 200;
  background: ${e=>e.theme.backgroundColor||"#FAFAF8"};
  animation: ${C} 200ms ease;
  display: flex; flex-direction: column;
  @media(min-width:768px){ display: none; }
`,Te=w.Ay.div`
  display: flex; align-items: center; gap: 12px;
  padding: 12px 16px; border-bottom: 1px solid #F0EDE7;
`,Le=w.Ay.input`
  flex: 1; height: 40px; border-radius: 10px; border: 1px solid #E5E2DB;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.searchTextColor||"#1A1816"};
  padding: 0 16px; font-size: 0.875rem; outline: none; font-family: inherit;
  &::placeholder { color: #918C86; }
  &:focus { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,Ne=w.Ay.button`
  border: none; background: none; cursor: pointer; font-family: inherit;
  font-size: 0.75rem; font-weight: 600; color: ${e=>e.theme.mainColor||"#9E7C0C"};
`,Me=w.Ay.div`
  flex: 1; overflow-y: auto; padding: 16px;
`,Re=w.Ay.div`
  display: flex; align-items: center; gap: 12px;
  padding: 10px 0; border-bottom: 1px solid #F0EDE7; cursor: pointer;
  &:last-child { border-bottom: none; }
`,Oe=w.Ay.div`
  width: 48px; height: 48px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  background: #F4F2ED;
  img { width: 100%; height: 100%; object-fit: cover; }
`,Ie=w.Ay.div`
  flex: 1; min-width: 0;
  h4 { font-size: 0.75rem; font-weight: 600; margin: 0 0 2px; color: ${e=>e.theme.textColor||"#1A1816"}; }
  p { font-size: 0.6875rem; color: #918C86; margin: 0; }
`,Pe=w.Ay.span`
  font-size: 0.75rem; font-weight: 700; flex-shrink: 0;
  color: ${e=>e.theme.mainColor||"#9E7C0C"};
`,He=w.Ay.div`
  text-align: center; padding: 48px 0; color: #918C86; font-size: 0.75rem;
`,qe=w.Ay.div`
  position: fixed; left: 0; right: 0; bottom: var(--browser-bottom, 0px); z-index: 110;
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
  border-radius: 20px 20px 0 0; max-height: calc(var(--app-vh, 1vh) * 70); overflow-y: auto;
  padding: 12px 0 calc(16px + env(safe-area-inset-bottom, 0px));
  animation: ${k} 400ms cubic-bezier(0.16,1,0.3,1);
  box-shadow: 0 -8px 30px rgba(0,0,0,0.1);
  @media(min-width:1024px){ max-width: 480px; margin: 0 auto; }
`,Ge=w.Ay.div`
  width: 36px; height: 4px; border-radius: 999px;
  background: #E5E2DB; margin: 0 auto 16px;
`,Ye=w.Ay.button`
  display: flex; align-items: center; gap: 14px; width: 100%;
  padding: 14px 24px; border: none; background: none; cursor: pointer;
  font-size: 0.875rem; font-weight: 500; text-align: start; font-family: inherit;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  transition: background 150ms;
  svg { width: 20px; height: 20px; color: #918C86; }
  &:hover { background: #F4F2ED; }
`,Ue=w.Ay.div`
  position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 110;
  display: flex; align-items: flex-end; justify-content: center;
  background: rgba(0,0,0,0.45); animation: ${C} 250ms;
  @media(min-width:1024px){ align-items: center; }
`,Ve=w.Ay.div`
  position: relative; width: 100%; max-height: calc(var(--app-vh, 1vh) * 92);
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
  border-radius: 20px 20px 0 0; overflow: hidden;
  display: flex; flex-direction: column;
  animation: ${k} 400ms cubic-bezier(0.16,1,0.3,1);
  @media(min-width:1024px){
    max-width: 560px; max-height: calc(var(--app-vh, 1vh) * 85);
    border-radius: 20px;
  }
`,Qe=w.Ay.button`
  position: absolute; top: 12px; inset-inline-end: 12px; z-index: 5;
  width: 32px; height: 32px; border-radius: 999px;
  background: #fff; border: none; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex; align-items: center; justify-content: center;
  color: #1A1816; transition: background 150ms;
  svg { width: 16px; height: 16px; }
  &:hover { background: #F4F2ED; }
`,Xe=w.Ay.div`
  flex: 1; overflow-y: auto; overscroll-behavior: contain;
`,We=w.Ay.div`
  position: relative; width: 100%; height: 280px;
  background: #F4F2ED; overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
  @media(min-width:1024px){ height: 320px; }
`,Je=w.Ay.div`
  width: 100%; padding: 32px 0; text-align: center; background: #F4F2ED;
  font-size: 3rem;
`,Ke=w.Ay.div`
  padding: 20px;
`,Ze=w.Ay.h2`
  font-family: ${e=>e.$rtl?"'Almarai', sans-serif":"'Literata', Georgia, serif"};
  font-weight: 700; font-size: 1.375rem; line-height: 1.25; margin: 0 0 8px;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
`,et=w.Ay.div`
  font-size: 0.75rem; color: #5C5752; line-height: 1.6; margin: 0 0 12px;
  p { margin: 0; }
`,tt=w.Ay.div`
  display: flex; align-items: center; gap: 8px; margin-bottom: 16px;
`,it=w.Ay.span`
  font-size: 1.125rem; font-weight: 700;
  color: ${e=>e.theme.mainColor||"#9E7C0C"};
`,rt=w.Ay.span`
  font-size: 0.875rem; color: #918C86; text-decoration: line-through;
`,ot=w.Ay.span`
  font-size: 0.6875rem; font-weight: 600; padding: 2px 8px;
  border-radius: 999px; background: #FDE8E6; color: #B5342A;
`,nt=w.Ay.div`
  border-top: 1px solid #F0EDE7; padding-top: 16px; margin-bottom: 16px;
`,at=w.Ay.label`
  display: block; font-size: 0.6875rem; color: #918C86;
  margin-bottom: 8px; font-weight: 600;
`,st=w.Ay.textarea`
  width: 100%; border-radius: 10px; border: 1px solid #E5E2DB;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.textColor||"#1A1816"};
  padding: 12px; font-size: 0.75rem; resize: none; outline: none;
  font-family: inherit; box-sizing: border-box;
  &::placeholder { color: #918C86; }
  &:focus { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,lt=w.Ay.div`
  padding: 16px 20px; border-top: 1px solid #F0EDE7;
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
  display: flex; align-items: center; gap: 12px;
`,dt=w.Ay.div`
  display: flex; align-items: center; gap: 4px;
  border-radius: 999px; border: 1px solid #E5E2DB; overflow: hidden;
  button {
    width: 36px; height: 40px; border: none; background: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    color: #5C5752; transition: background 150ms;
    svg { width: 16px; height: 16px; }
    &:hover { background: #F4F2ED; }
  }
  span { width: 28px; text-align: center; font-size: 0.875rem; font-weight: 600;
    color: ${e=>e.theme.textColor||"#1A1816"}; }
`,ct=w.Ay.button`
  flex: 1; height: 44px; border: none; border-radius: 999px; cursor: pointer;
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: #fff; font-size: 0.75rem; font-weight: 600;
  transition: opacity 150ms; font-family: inherit;
  &:hover { opacity: 0.9; }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`,pt=w.Ay.div`
  position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 110;
  display: flex; justify-content: ${e=>e.$rtl?"flex-start":"flex-end"};
  background: rgba(0,0,0,0.45); animation: ${C} 200ms;
`,ht=w.Ay.div`
  width: 100%; max-width: 420px; height: 100%;
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
  display: flex; flex-direction: column;
  animation: ${e=>e.$rtl?$:A} 400ms cubic-bezier(0.16,1,0.3,1);
  box-shadow: -20px 0 50px rgba(0,0,0,0.15);
`,xt=w.Ay.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px; border-bottom: 1px solid #F0EDE7; flex-shrink: 0;
`,ut=w.Ay.h2`
  font-family: ${e=>e.$rtl?"'Almarai', sans-serif":"'Literata', Georgia, serif"};
  font-weight: 700; font-size: 1.125rem;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
`,mt=w.Ay.button`
  width: 32px; height: 32px; border-radius: 999px; border: none; cursor: pointer;
  background: #F4F2ED; color: #5C5752;
  display: flex; align-items: center; justify-content: center;
  transition: background 150ms;
  svg { width: 16px; height: 16px; }
  &:hover { background: #E5E2DB; }
`,gt=w.Ay.div`
  flex: 1; overflow-y: auto; padding: 0 20px;
`,ft=w.Ay.div`
  text-align: center; padding: 48px 0; color: #918C86; font-size: 0.875rem;
`,bt=w.Ay.div`
  display: flex; gap: 12px; padding: 16px 0;
  border-bottom: 1px solid #F0EDE7;
  &:last-child { border-bottom: none; }
`,vt=w.Ay.div`
  width: 56px; height: 56px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  background: #F4F2ED;
  img { width: 100%; height: 100%; object-fit: cover; }
`,yt=w.Ay.div`
  flex: 1; min-width: 0;
`,jt=w.Ay.h4`
  font-size: 0.75rem; font-weight: 600; margin: 0 0 2px;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
`,wt=w.Ay.span`
  font-size: 0.6875rem; color: ${e=>e.theme.mainColor||"#9E7C0C"};
`,Ct=w.Ay.p`
  font-size: 0.625rem; color: #918C86; margin: 4px 0 0; font-style: italic;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
`,kt=w.Ay.div`
  display: flex; align-items: center; gap: 4px; margin-top: 8px;
  border-radius: 8px; border: 1px solid #E5E2DB; width: fit-content;
  button {
    width: 28px; height: 28px; border: none; background: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    color: #5C5752; transition: color 150ms;
    svg { width: 12px; height: 12px; }
    &:hover { color: ${e=>e.theme.textColor||"#1A1816"}; }
  }
  span { width: 20px; text-align: center; font-size: 0.6875rem; font-weight: 600;
    color: ${e=>e.theme.popupTextColor||"#1A1816"}; }
`,At=w.Ay.span`
  font-size: 0.75rem; font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  align-self: flex-end;
`,$t=w.Ay.button`
  border: none; background: none; cursor: pointer; padding: 0; flex-shrink: 0;
  color: #918C86; transition: color 150ms;
  svg { width: 14px; height: 14px; }
  &:hover { color: #B5342A; }
`,Et=w.Ay.div`
  padding: 16px 20px; border-top: 1px solid #F0EDE7; flex-shrink: 0;
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
`,_t=w.Ay.div`
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;
  span:first-child { font-size: 0.75rem; color: #5C5752; }
  span:last-child { font-size: 1.125rem; font-weight: 700; color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,zt=w.Ay.button`
  width: 100%; height: 48px; border: none; border-radius: 999px; cursor: pointer;
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: #fff; font-size: 0.875rem; font-weight: 700; font-family: inherit;
  transition: opacity 150ms;
  &:hover { opacity: 0.9; }
`,Ft=w.Ay.label`
  display: block; font-size: 0.6875rem; font-weight: 600; color: #918C86;
  margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.04em;
`,Dt=w.Ay.input`
  width: 100%; height: 44px; border-radius: 10px; border: 1px solid #E5E2DB;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  padding: 0 16px; font-size: 0.75rem; outline: none; font-family: inherit;
  margin-bottom: 12px; box-sizing: border-box;
  &::placeholder { color: #918C86; }
  &:focus { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,St=w.Ay.textarea`
  width: 100%; border-radius: 10px; border: 1px solid #E5E2DB;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  padding: 12px 16px; font-size: 0.75rem; outline: none; resize: none; font-family: inherit;
  margin-bottom: 12px; box-sizing: border-box;
  &::placeholder { color: #918C86; }
  &:focus { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,Bt=w.Ay.div`
  display: flex; gap: 8px; margin-bottom: 16px;
`,Tt=w.Ay.button`
  flex: 1; height: 40px; border-radius: 10px; border: 1px solid;
  font-size: 0.75rem; font-weight: 600; cursor: pointer; transition: all 150ms; font-family: inherit;
  background: ${e=>e.$active?e.theme.mainColor||"#9E7C0C":e.theme.popupbackgroundColor||"#fff"};
  color: ${e=>e.$active?"#fff":"#5C5752"};
  border-color: ${e=>e.$active?e.theme.mainColor||"#9E7C0C":"#E5E2DB"};
  &:hover { border-color: ${e=>e.theme.mainColor||"#9E7C0C"}; }
`,Lt=w.Ay.div`
  display: flex; gap: 8px;
`,Nt=w.Ay.button`
  height: 48px; padding: 0 20px; border-radius: 10px;
  border: 1px solid #E5E2DB; background: ${e=>e.theme.popupbackgroundColor||"#fff"}; cursor: pointer;
  font-size: 0.75rem; font-weight: 600; color: #5C5752; font-family: inherit;
  transition: border-color 150ms;
  &:hover { border-color: #918C86; }
`,Mt=w.Ay.button`
  flex: 1; height: 48px; border: none; border-radius: 10px; cursor: pointer;
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: #fff; font-size: 0.875rem; font-weight: 700; font-family: inherit;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: opacity 150ms;
  svg { width: 18px; height: 18px; }
  &:hover { opacity: 0.9; }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`,Rt=w.Ay.div`
  position: fixed; left: 0; right: 0; bottom: var(--browser-bottom, 0px); z-index: 110;
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
  border-radius: 20px 20px 0 0; max-height: calc(var(--app-vh, 1vh) * 80); overflow-y: auto;
  padding: 0 0 calc(16px + env(safe-area-inset-bottom, 0px));
  animation: ${k} 400ms cubic-bezier(0.16,1,0.3,1);
  box-shadow: 0 -8px 30px rgba(0,0,0,0.1);
  @media(min-width:1024px){
    max-width: 480px; left: auto; right: auto;
    left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    bottom: auto;
    border-radius: 20px; max-height: calc(var(--app-vh, 1vh) * 85);
  }
`,Ot=w.Ay.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px 16px; position: sticky; top: 0; z-index: 2;
  background: ${e=>e.theme.popupbackgroundColor||"#fff"};
  border-bottom: 1px solid #F0EDE7;
`,It=w.Ay.h3`
  font-family: ${e=>e.$rtl?"'Almarai', sans-serif":"'Literata', Georgia, serif"};
  font-weight: 700; font-size: 1rem;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  margin: 0;
`,Pt=w.Ay.button`
  width: 32px; height: 32px; border-radius: 999px; border: none; cursor: pointer;
  background: #F4F2ED; color: #5C5752;
  display: flex; align-items: center; justify-content: center;
  svg { width: 16px; height: 16px; }
  &:hover { background: #E5E2DB; }
`,Ht=w.Ay.div`
  padding: 20px 24px;
`,qt=w.Ay.button`
  display: flex; align-items: center; justify-content: center; gap: 8px;
  width: 100%; height: 48px; border: none; border-radius: 10px; cursor: pointer;
  font-size: 0.875rem; font-weight: 700; transition: opacity 150ms; font-family: inherit;
  background: ${e=>"whatsapp"===e.$variant?"#25D366":"outline"===e.$variant?e.theme.popupbackgroundColor||"#fff":e.theme.textColor||"#1A1816"};
  color: ${e=>"outline"===e.$variant?e.theme.textColor||"#1A1816":"#fff"};
  border: ${e=>"outline"===e.$variant?"1px solid #E5E2DB":"none"};
  svg { width: 18px; height: 18px; }
  &:hover { opacity: 0.9; }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
  & + & { margin-top: 8px; }
`,Gt=w.Ay.div`
  background: ${e=>e.theme.textColor||"#1A1816"};
  color: #fff; padding: 8px 16px; font-size: 0.75rem; font-weight: 500;
  text-align: center; letter-spacing: 0.01em;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  strong { color: ${e=>e.theme.categoryActive||"#F7F1DC"}; }
`,Yt=w.Ay.button`
  border: none; background: none; color: rgba(255,255,255,0.5); cursor: pointer;
  padding: 0; display: flex; align-items: center;
  svg { width: 14px; height: 14px; }
  &:hover { color: #fff; }
`,Ut=w.Ay.div`
  position: fixed; z-index: 300;
  bottom: calc(56px + env(safe-area-inset-bottom, 0px) + 60px + 16px);
  left: 16px; right: 16px;
  display: flex; flex-direction: column; gap: 8px; pointer-events: none;
  @media(min-width:768px){ left: auto; right: 24px; bottom: 24px; max-width: 360px; }
`,Vt=w.Ay.div`
  background: ${e=>"success"===e.$type?"#1B7A3A":"error"===e.$type?"#B5342A":"#1A1816"};
  color: #fff; padding: 12px 16px; border-radius: 10px; font-size: 0.75rem; font-weight: 500;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  animation: ${E} 300ms ease;
  pointer-events: auto;
`,Qt=(w.Ay.img`
  width: 18px; height: 18px; border-radius: 4px; object-fit: cover;
  margin-inline-end: 4px; flex-shrink: 0;
`,w.Ay.img`
  width: 22px; height: 22px; border-radius: 5px; object-fit: cover;
  margin-inline-end: 6px; flex-shrink: 0;
`),Xt=w.Ay.div`
  display: flex; align-items: baseline; gap: 8px; margin-bottom: 16px;
`,Wt=w.Ay.span`
  font-size: 0.6875rem; color: #918C86; font-weight: 500;
`,Jt=w.Ay.div`
  display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px;
  scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
  scrollbar-width: none; &::-webkit-scrollbar { display: none; }
`,Kt=w.Ay.div`
  flex: 0 0 160px; scroll-snap-align: start;
  background: ${e=>e.theme.BoxColor||"#fff"}; border: 1px solid #F0EDE7;
  border-radius: 10px; overflow: hidden; cursor: pointer;
  transition: border-color 250ms;
  &:hover { border-color: #E5E2DB; }
`,Zt=w.Ay.div`
  width: 100%; height: 120px; background: #F4F2ED; overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`,ei=w.Ay.div`
  padding: 8px 10px;
`,ti=w.Ay.h4`
  font-size: 0.6875rem; font-weight: 600; margin: 0 0 2px;
  color: ${e=>e.theme.BoxTextColor||"#1A1816"};
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
`,ii=w.Ay.span`
  font-size: 0.6875rem; font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#9E7C0C"};
`,ri=w.Ay.section`
  padding: 0 16px 16px;
  max-width: 1200px; margin: 0 auto;
  @media(min-width:640px){ padding: 0 24px 16px; }
`,oi=w.Ay.div`
  display: flex; gap: 12px; overflow-x: auto;
  scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
  scrollbar-width: none; &::-webkit-scrollbar { display: none; }
`,ni=w.Ay.div`
  flex: 0 0 280px; scroll-snap-align: start; border-radius: 14px;
  overflow: hidden; cursor: pointer; transition: transform 250ms;
  &:hover { transform: translateY(-2px); }
  @media(min-width:640px){ flex: 0 0 320px; }
`,ai=w.Ay.div`
  padding: 20px; min-height: 140px; display: flex; flex-direction: column;
  justify-content: flex-end; color: #fff;
  background: ${e=>e.$bg||"linear-gradient(135deg, #1A1816 0%, #3D3A36 100%)"};
  @media(min-width:640px){ min-height: 160px; }
`,si=w.Ay.span`
  font-size: 9px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.06em; opacity: 0.8; margin-bottom: 6px;
`,li=w.Ay.h3`
  font-family: 'Literata', Georgia, serif; font-weight: 700;
  font-size: 1.125rem; margin: 0 0 4px; line-height: 1.2;
`,di=w.Ay.p`
  font-size: 0.6875rem; opacity: 0.7; margin: 0 0 10px;
`,ci=w.Ay.span`
  display: inline-block; padding: 6px 14px; border-radius: 999px;
  background: rgba(255,255,255,0.2); backdrop-filter: blur(4px);
  font-size: 0.6875rem; font-weight: 600; width: fit-content;
`,pi=(w.Ay.div`
  display: flex; gap: 12px; overflow-x: auto; padding: 0 16px 20px;
  max-width: 1200px; margin: 0 auto;
  scrollbar-width: none; &::-webkit-scrollbar { display: none; }
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
`,w.Ay.div`
  padding: 16px 16px 12px;
  max-width: 1200px; margin: 0 auto;
  @media(min-width:640px){ padding: 16px 24px 12px; }
`,w.Ay.div`
  flex: 0 0 160px; scroll-snap-align: start;
  background: ${e=>e.theme.BoxColor||"#fff"}; border: 1px solid #F0EDE7;
  border-radius: 14px; overflow: hidden; cursor: pointer;
  transition: border-color 250ms;
  &:hover { border-color: #E5E2DB; }
`,w.Ay.div`
  width: 100%; height: 120px; background: #F4F2ED; overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`,w.Ay.div`
  padding: 8px 10px;
`,w.Ay.h4`
  font-size: 0.6875rem; font-weight: 600; margin: 0 0 2px;
  color: ${e=>e.theme.BoxTextColor||"#1A1816"};
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
`,w.Ay.span`
  font-size: 0.6875rem; font-weight: 700;
  color: ${e=>e.theme.BoxPriceColor||e.theme.mainColor||"#9E7C0C"};
`,w.Ay.span`
  font-size: 0.5625rem; color: #918C86; font-weight: 500;
  margin-inline-end: 2px;
`),hi=w.Ay.span`
  display: block; font-size: 0.5625rem; color: ${e=>e.theme.mainColor||"#9E7C0C"};
  font-weight: 500; margin-top: 2px;
`,xi=w.Ay.span`
  display: inline-flex; align-items: center; gap: 4px;
  &::before {
    content: ''; width: 6px; height: 6px; border-radius: 50%;
    background: ${e=>e.$open?"#1B7A3A":"#B5342A"};
  }
  color: ${e=>e.$open?"#1B7A3A":"#B5342A"};
  font-weight: 600;
`,ui=w.Ay.div`
  margin-top: 20px; border-top: 1px solid #F0EDE7; padding-top: 16px;
`,mi=w.Ay.h4`
  font-size: 0.6875rem; font-weight: 600; color: #918C86;
  text-transform: uppercase; letter-spacing: 0.06em; margin: 0 0 12px;
`,gi=w.Ay.div`
  display: flex; gap: 10px; overflow-x: auto;
  scrollbar-width: none; &::-webkit-scrollbar { display: none; }
`,fi=w.Ay.div`
  flex: 0 0 120px; cursor: pointer;
`,bi=w.Ay.div`
  width: 100%; height: 80px; border-radius: 10px; overflow: hidden;
  background: #F4F2ED; margin-bottom: 6px;
  img { width: 100%; height: 100%; object-fit: cover; }
`,vi=w.Ay.p`
  font-size: 0.625rem; font-weight: 600; margin: 0 0 2px;
  color: ${e=>e.theme.textColor||"#1A1816"};
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
`,yi=w.Ay.span`
  font-size: 0.625rem; font-weight: 700;
  color: ${e=>e.theme.mainColor||"#9E7C0C"};
`;w.Ay.button`
  position: absolute; inset-inline-end: 12px; top: 50%; transform: translateY(-50%);
  border: none; background: none; cursor: pointer; color: #918C86; padding: 4px;
  display: flex; align-items: center;
  svg { width: 14px; height: 14px; }
  &:hover { color: ${e=>e.theme.textColor||"#1A1816"}; }
`;var ji=i(56723);const wi="https://storage.googleapis.com/menugic-images/";function Ci(e){let{item:t,restaurantName:i,currencySymbol:o,activeLanguage:n,dispatch:a}=e;const s="ar"===n&&t.ar_name?t.ar_name:t.en_name,l=function(e){var t,i;const r=null===(t=e.images)||void 0===t?void 0:t.findIndex((t=>t.id===e.new_cover_id)),o=r>=0?e.images[r]:null===(i=e.images)||void 0===i?void 0:i[0];return null!==o&&void 0!==o&&o.url?`${wi}${o.url}`:null}(t),d=t.price*t.quantity,p=(0,r.useMemo)((()=>(0,b.qh)(t,n)),[t,n]);return(0,ji.jsxs)(bt,{children:[l&&(0,ji.jsx)(vt,{children:(0,ji.jsx)("img",{src:l,alt:s})}),(0,ji.jsxs)(yt,{children:[(0,ji.jsxs)("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8},children:[(0,ji.jsx)(jt,{children:s}),(0,ji.jsx)($t,{onClick:()=>a((0,c.dt)(i,t.uniqueId)),children:(0,ji.jsx)(g.IXo,{})})]}),(0,ji.jsx)(wt,{children:(0,h.T)(t.price,o)}),p.length>0&&(0,ji.jsx)("div",{style:{fontSize:"0.625rem",color:"#918C86",marginTop:4},children:p.filter((e=>"line"===e.type)).map(((e,t)=>(0,ji.jsx)("div",{children:e.text},t)))}),t.instruction&&(0,ji.jsx)(Ct,{children:t.instruction}),(0,ji.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:8},children:[(0,ji.jsxs)(kt,{children:[(0,ji.jsx)("button",{onClick:()=>{t.quantity<=1?a((0,c.dt)(i,t.uniqueId)):a((0,c.v)(i,t.uniqueId,t.quantity-1))},children:(0,ji.jsx)(g.QLg,{})}),(0,ji.jsx)("span",{children:t.quantity}),(0,ji.jsx)("button",{onClick:()=>a((0,c.v)(i,t.uniqueId,t.quantity+1)),children:(0,ji.jsx)(g.GGD,{})})]}),(0,ji.jsx)(At,{children:(0,h.T)(d,o)})]})]})]})}function ki(e){var t,i;let{restaurant:a,restaurantName:s,activeLanguage:d,currencySymbol:x,features:u,cart:m,popupHandler:b,isRtl:w}=e;const C=(0,l.wA)(),{handleApiCallAsync:k}=(0,f.h)({onSuccess:()=>{}}),[A,$]=(0,r.useState)("cart"),[E,_]=(0,r.useState)(""),[z,F]=(0,r.useState)(""),[D,S]=(0,r.useState)(""),[B,T]=(0,r.useState)(""),[L,N]=(0,r.useState)(""),[M,R]=(0,r.useState)(""),[O,I]=(0,r.useState)(""),P=(0,r.useMemo)((()=>(0,n.u0)(a)),[a]);(0,r.useEffect)((()=>{1===P.length&&I((e=>e||P[0].id))}),[P]);const H=m.reduce(((e,t)=>e+t.price*t.quantity),0),q=(0,r.useMemo)((()=>{const e=[];return null!==u&&void 0!==u&&u.delivery_order&&e.push({key:"Delivery",label:"ar"===d?"\u062a\u0648\u0635\u064a\u0644":"Delivery"}),null!==u&&void 0!==u&&u.takeaway_order&&e.push({key:"TakeAway",label:"ar"===d?"\u0627\u0633\u062a\u0644\u0627\u0645":"Pickup"}),null!==u&&void 0!==u&&u.dinein_order&&e.push({key:"DineIn",label:"ar"===d?"\u0641\u064a \u0627\u0644\u0645\u0637\u0639\u0645":"Dine-in"}),e}),[u,d]);(0,r.useEffect)((()=>{if(E||!q.length)return;q.find((e=>"Delivery"===e.key))?_("Delivery"):1===q.length&&_(q[0].key)}),[q,E]);const G=(null===a||void 0===a||null===(t=a.branches)||void 0===t||null===(i=t[0])||void 0===i?void 0:i.whatsapp_number)||"";return(0,ji.jsx)(pt,{$rtl:w,onClick:()=>b(null),children:(0,ji.jsxs)(ht,{$rtl:w,onClick:e=>e.stopPropagation(),children:[(0,ji.jsxs)(xt,{children:[(0,ji.jsx)(ut,{$rtl:w,children:"cart"===A?"ar"===d?"\u0627\u0644\u0633\u0644\u0629":"Your Cart":"ar"===d?"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628":"Checkout"}),(0,ji.jsx)(mt,{onClick:()=>b(null),children:(0,ji.jsx)(g.yGN,{})})]}),(0,ji.jsx)(gt,{children:"cart"===A?(0,ji.jsx)(ji.Fragment,{children:0===m.length?(0,ji.jsx)(ft,{children:"ar"===d?"\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0631\u063a\u0629":"Your cart is empty"}):m.map((e=>(0,ji.jsx)(Ci,{item:e,restaurantName:s,currencySymbol:x,activeLanguage:d,dispatch:C},e.uniqueId)))}):(0,ji.jsxs)("div",{style:{padding:"16px 0"},children:[q.length>1&&(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(Ft,{children:"ar"===d?"\u0646\u0648\u0639 \u0627\u0644\u0637\u0644\u0628":"Order Type"}),(0,ji.jsx)(Bt,{children:q.map((e=>(0,ji.jsx)(Tt,{$active:E===e.key,onClick:()=>_(e.key),children:e.label},e.key)))})]}),(0,ji.jsx)(Dt,{value:z,onChange:e=>F(e.target.value),placeholder:"ar"===d?"\u0627\u0644\u0627\u0633\u0645":"Your Name"}),(0,ji.jsx)(Dt,{value:D,onChange:e=>S(e.target.value),placeholder:"ar"===d?"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641":"Phone Number"}),"Delivery"===E&&(0,ji.jsx)(St,{value:B,onChange:e=>T(e.target.value),placeholder:"ar"===d?"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644":"Delivery Address",rows:2}),"DineIn"===E&&(0,ji.jsx)(Dt,{value:L,onChange:e=>N(e.target.value),placeholder:"ar"===d?"\u0631\u0642\u0645 \u0627\u0644\u0637\u0627\u0648\u0644\u0629":"Table Number"}),P.length>0&&(0,ji.jsxs)("div",{style:{marginBottom:12},children:[(0,ji.jsx)(Ft,{as:"span",children:"ar"===d?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639":"Payment Method"}),(0,ji.jsx)(j.A,{methods:P,value:O,onChange:I,activeLanguage:d,deliveryType:E,ariaLabel:"ar"===d?"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639":"Payment Method"})]}),(0,ji.jsx)(St,{value:M,onChange:e=>R(e.target.value),placeholder:"ar"===d?"\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0625\u0636\u0627\u0641\u064a\u0629":"Order Notes (optional)",rows:2})]})}),m.length>0&&(0,ji.jsxs)(Et,{children:["cart"===A&&(0,ji.jsx)(o.o,{restaurant:a,activeLanguage:d,style:{margin:"0 0 12px"}}),(0,ji.jsxs)(_t,{children:[(0,ji.jsx)("span",{children:"ar"===d?"\u0627\u0644\u0645\u062c\u0645\u0648\u0639":"Total"}),(0,ji.jsx)("span",{children:(0,h.T)(H,x)})]}),"cart"===A?(0,ji.jsx)(zt,{onClick:()=>$("checkout"),children:"ar"===d?"\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0628":"Proceed to Checkout"}):(0,ji.jsxs)(Lt,{children:[(0,ji.jsx)(Nt,{onClick:()=>$("cart"),children:"ar"===d?"\u0631\u062c\u0648\u0639":"Back"}),(0,ji.jsxs)(Mt,{onClick:async()=>{var e,t;let i=(()=>{const e=(()=>{try{return JSON.parse(a.features||"{}")}catch{return{}}})();return(0,y.fy)(null===a||void 0===a?void 0:a.whatsapp_template_id,{restaurantName:(null===a||void 0===a?void 0:a.en_slogan)||s,orderType:E,cart:m,currencySymbol:x,activeLanguage:d,customerName:z,customerPhone:D,fullAddress:"Delivery"===E?B:null,tableNumber:"DineIn"===E?L:null,note:M,customWhatsappTemplate:e.custom_whatsapp_template||"",itemFormat:e.whatsapp_item_format||"default",...(0,n.QT)(O,E)})})();const r=[...m.map((e=>{var t,i;return{id:e.id,quantity:e.quantity,branch_id:null===a||void 0===a||null===(t=a.branches)||void 0===t||null===(i=t[0])||void 0===i?void 0:i.id,restaurant_id:null===a||void 0===a?void 0:a.id}}))],o=[...m.map((e=>({product_id:e.id,product_name:"ar"===d&&e.ar_name?e.ar_name:e.en_name,quantity:e.quantity,price:e.price,total_price:e.price*e.quantity,form_data:e.formData||{},instruction:e.instruction||"",product_details:{en_name:e.en_name,ar_name:e.ar_name,en_price:e.en_price,ar_price:e.ar_price,category_id:e.category_id}})))];k({products:r,restaurant_id:null===a||void 0===a?void 0:a.id,branch_id:null===a||void 0===a||null===(e=a.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id,delivery_type:E,customer_name:z,customer_phone:D,customer_address:"Delivery"===E?B:null,customer_latitude:null,customer_longitude:null,table_number:"DineIn"===E?L:null,note:M,items:o,subtotal:H,total:H,currency:null===a||void 0===a?void 0:a.currency,...O?{payment_method:O}:{}},s).then((e=>{if(null!==a&&void 0!==a&&a.id){var t,i,r,n;const s=(null===a||void 0===a||null===(t=a.branches)||void 0===t||null===(i=t[0])||void 0===i?void 0:i.id)||null;(0,p.trackOrderPlaced)(a.id,(null===e||void 0===e||null===(r=e.data)||void 0===r||null===(n=r.order)||void 0===n?void 0:n.id)||null,E,H,s,{items:o,customerName:z})}})).catch((e=>console.error("Order creation failed:",e))),(0,v.JT)(G,i),C((0,c.sX)(s)),b(null)},disabled:!E||!z||P.length>0&&!O,children:[(0,ji.jsx)(g.kGk,{}),"ar"===d?"\u0625\u0631\u0633\u0627\u0644 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628":"Send via WhatsApp"]})]})]})]})})}const Ai=w.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,$i=w.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid #f0ede7;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin-top: 2px;
    color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
`,Ei=w.Ay.div`
  flex: 1;
  min-width: 0;
`,_i=w.Ay.h4`
  font-size: 0.8125rem;
  font-weight: 600;
  margin: 0 0 4px;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
`,zi=w.Ay.p`
  font-size: 0.75rem;
  color: #918c86;
  margin: 0 0 2px;
  &:last-child {
    margin-bottom: 0;
  }
`,Fi=w.Ay.a`
  font-size: 0.75rem;
  color: #918c86;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  transition: color 150ms;
  svg {
    width: 14px;
    height: 14px;
    margin: 0;
    color: inherit;
  }
  &:hover {
    color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
`,Di=w.Ay.p`
  text-align: center;
  color: #918c86;
  font-size: 0.8125rem;
  padding: 32px 0;
  margin: 0;
`;function Si(e){let{restaurant:t,activeLanguage:i,popupHandler:r,isRtl:o}=e;const n=(e,t)=>o&&t||e,a=(null===t||void 0===t?void 0:t.branches)||[];return(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(z,{onClick:()=>r(null)}),(0,ji.jsxs)(Rt,{children:[(0,ji.jsxs)(Ot,{children:[(0,ji.jsx)(It,{$rtl:o,children:n("Branches","\u0627\u0644\u0641\u0631\u0648\u0639")}),(0,ji.jsx)(Pt,{onClick:()=>r(null),children:(0,ji.jsx)(g.yGN,{})})]}),(0,ji.jsx)(Ht,{children:0===a.length?(0,ji.jsx)(Di,{children:n("No branches available","\u0644\u0627 \u062a\u0648\u062c\u062f \u0641\u0631\u0648\u0639")}):(0,ji.jsx)(Ai,{children:a.map((e=>(0,ji.jsxs)($i,{children:[(0,ji.jsx)(g.HzC,{}),(0,ji.jsxs)(Ei,{children:[(0,ji.jsx)(_i,{children:o&&e.ar_name?e.ar_name:e.name}),e.address&&(0,ji.jsx)(zi,{children:e.address}),e.phone&&(0,ji.jsxs)(Fi,{href:`tel:${e.phone}`,children:[(0,ji.jsx)(g.QFc,{}),e.phone]}),e.whatsapp_number&&(0,ji.jsxs)(Fi,{href:`https://wa.me/${e.whatsapp_number}`,target:"_blank",rel:"noopener noreferrer",children:[(0,ji.jsx)(g.X6_,{}),n("WhatsApp","\u0648\u0627\u062a\u0633\u0627\u0628")]})]})]},e.id)))})})]})]})}var Bi=i(11222);const Ti=w.Ay.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
`,Li=w.Ay.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  transition: transform 150ms;
  &:hover {
    transform: scale(1.15);
  }
  svg {
    width: 32px;
    height: 32px;
    color: ${e=>e.$filled?e.theme.mainColor||"#9E7C0C":"#E5E2DB"};
    fill: ${e=>e.$filled?e.theme.mainColor||"#9E7C0C":"none"};
    transition: color 150ms, fill 150ms;
  }
`,Ni=w.Ay.textarea`
  width: 100%;
  border-radius: 10px;
  border: 1px solid #e5e2db;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  padding: 12px 16px;
  font-size: 0.8125rem;
  outline: none;
  resize: none;
  font-family: inherit;
  margin-bottom: 16px;
  box-sizing: border-box;
  &::placeholder {
    color: #918c86;
  }
  &:focus {
    border-color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
`,Mi=w.Ay.div`
  text-align: center;
  padding: 32px 0;
`,Ri=w.Ay.p`
  font-size: 1.125rem;
  font-weight: 700;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  margin: 0 0 8px;
`,Oi=w.Ay.p`
  font-size: 0.8125rem;
  color: #918c86;
  margin: 0;
`;function Ii(e){let{restaurant:t,restaurantName:i,activeLanguage:o,popupHandler:n,isRtl:a}=e;const s=(e,t)=>a&&t||e,[l,d]=(0,r.useState)(0),[c,p]=(0,r.useState)(""),[h,x]=(0,r.useState)("idle");return(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(z,{onClick:()=>n(null)}),(0,ji.jsxs)(Rt,{children:[(0,ji.jsxs)(Ot,{children:[(0,ji.jsx)(It,{$rtl:a,children:s("Feedback","\u062a\u0642\u064a\u064a\u0645")}),(0,ji.jsx)(Pt,{onClick:()=>n(null),children:(0,ji.jsx)(g.yGN,{})})]}),(0,ji.jsx)(Ht,{children:"success"===h?(0,ji.jsxs)(Mi,{children:[(0,ji.jsx)(Ri,{children:s("Thank you!","\u0634\u0643\u0631\u0627 \u0644\u0643!")}),(0,ji.jsx)(Oi,{children:s("Your feedback has been submitted","\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u062a\u0642\u064a\u064a\u0645\u0643 \u0628\u0646\u062c\u0627\u062d")})]}):(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(Ti,{children:[1,2,3,4,5].map((e=>(0,ji.jsx)(Li,{onClick:()=>d(e),$filled:e<=l,children:(0,ji.jsx)(g.usP,{})},e)))}),(0,ji.jsx)(Ni,{value:c,onChange:e=>p(e.target.value),placeholder:s("Write your feedback...","\u0623\u0643\u062a\u0628 \u062a\u0639\u0644\u064a\u0642\u0643 \u0647\u0646\u0627..."),rows:3}),(0,ji.jsxs)(qt,{onClick:async()=>{if(l){x("sending");try{await Bi.A.post("https://api.menugic.com/feedback",{restaurant_id:null===t||void 0===t?void 0:t.id,rating:l,comment:c,restaurant_name:i}),x("success")}catch{x("error")}}},disabled:!l||"sending"===h,children:[(0,ji.jsx)(g.kGk,{}),"sending"===h?s("Sending...","\u062c\u0627\u0631\u064a \u0627\u0644\u0625\u0631\u0633\u0627\u0644..."):s("Submit","\u0625\u0631\u0633\u0627\u0644")]})]})})]})]})}const Pi=w.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Hi=w.Ay.a`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid #f0ede7;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  text-decoration: none;
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  font-size: 0.8125rem;
  transition: border-color 150ms;
  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
  &:hover {
    border-color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
`,qi=w.Ay.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid #f0ede7;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.popupTextColor||"#1A1816"};
  font-size: 0.8125rem;
  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin-top: 2px;
    color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
`;function Gi(e){var t;let{restaurant:i,activeLanguage:r,popupHandler:o,isRtl:n}=e;const a=(e,t)=>n&&t||e,s=null===i||void 0===i||null===(t=i.branches)||void 0===t?void 0:t[0];return(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(z,{onClick:()=>o(null)}),(0,ji.jsxs)(Rt,{children:[(0,ji.jsxs)(Ot,{children:[(0,ji.jsx)(It,{$rtl:n,children:a("Contact","\u062a\u0648\u0627\u0635\u0644")}),(0,ji.jsx)(Pt,{onClick:()=>o(null),children:(0,ji.jsx)(g.yGN,{})})]}),(0,ji.jsx)(Ht,{children:(0,ji.jsxs)(Pi,{children:[(null===s||void 0===s?void 0:s.phone)&&(0,ji.jsxs)(Hi,{href:`tel:${s.phone}`,children:[(0,ji.jsx)(g.QFc,{}),(0,ji.jsx)("span",{children:s.phone})]}),(null===s||void 0===s?void 0:s.whatsapp_number)&&(0,ji.jsxs)(qt,{as:"a",href:`https://wa.me/${s.whatsapp_number}`,target:"_blank",rel:"noopener noreferrer",$variant:"whatsapp",children:[(0,ji.jsx)(g.X6_,{}),a("WhatsApp","\u0648\u0627\u062a\u0633\u0627\u0628")]}),(null===s||void 0===s?void 0:s.email)&&(0,ji.jsxs)(Hi,{href:`mailto:${s.email}`,children:[(0,ji.jsx)(g.pHD,{}),(0,ji.jsx)("span",{children:s.email})]}),(null===s||void 0===s?void 0:s.address)&&(0,ji.jsxs)(qi,{children:[(0,ji.jsx)(g.HzC,{}),(0,ji.jsx)("span",{children:s.address})]})]})})]})]})}const Yi=w.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
`,Ui=w.Ay.div`
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #e5e2db;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  font-size: 0.75rem;
  color: #918c86;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Vi=w.Ay.button`
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid #e5e2db;
  background: ${e=>e.theme.searchbackground||"#F4F2ED"};
  color: ${e=>e.theme.mainColor||"#9E7C0C"};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 150ms;
  svg {
    width: 18px;
    height: 18px;
  }
  &:hover {
    border-color: ${e=>e.theme.mainColor||"#9E7C0C"};
  }
`,Qi=w.Ay.span`
  font-size: 0.6875rem;
  color: ${e=>e.theme.mainColor||"#9E7C0C"};
  font-weight: 600;
  text-align: center;
  display: block;
  margin-bottom: 12px;
`;function Xi(e){let{restaurant:t,popupHandler:i,isRtl:o}=e;const n=(e,t)=>o&&t||e,[a,s]=(0,r.useState)(!1),l=window.location.href;return(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(z,{onClick:()=>i(null)}),(0,ji.jsxs)(Rt,{children:[(0,ji.jsxs)(Ot,{children:[(0,ji.jsx)(It,{$rtl:o,children:n("Share","\u0645\u0634\u0627\u0631\u0643\u0629")}),(0,ji.jsx)(Pt,{onClick:()=>i(null),children:(0,ji.jsx)(g.yGN,{})})]}),(0,ji.jsxs)(Ht,{children:[(0,ji.jsxs)(Yi,{children:[(0,ji.jsx)(Ui,{children:l}),(0,ji.jsx)(Vi,{onClick:async()=>{try{await navigator.clipboard.writeText(l),s(!0),setTimeout((()=>s(!1)),2e3)}catch{}},children:a?(0,ji.jsx)(g.YrT,{}):(0,ji.jsx)(g.nxz,{})})]}),a&&(0,ji.jsx)(Qi,{children:n("Copied!","\u062a\u0645 \u0627\u0644\u0646\u0633\u062e!")}),navigator.share&&(0,ji.jsxs)(qt,{onClick:()=>{navigator.share&&navigator.share({title:null===t||void 0===t?void 0:t.name,url:l})},children:[(0,ji.jsx)(g.Pum,{}),n("Share","\u0645\u0634\u0627\u0631\u0643\u0629")]})]})]})]})}var Wi=i(38495),Ji=i(71481),Ki=i(35979),Zi=i(27470);const er="https://storage.googleapis.com/menugic-images/",tr="https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&family=DM+Sans:wght@400;500;600;700&family=Literata:opsz,wght@7..72,400;600;700&display=swap";function ir(){var e,t,i,u,m,f,b,v,y,j,w;const[C,k]=(0,a.ok)(),A=C.get("productId"),{restaurantName:$}=(0,s.g)(),E=window.location.hostname.split(".")[0],ne="menugic"!==E&&"localhost"!==E&&"www"!==E&&"api"!==E&&"staging-api"!==E?E:$,ae=(0,l.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[ne]})),se=(0,l.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[ne])||void 0===i?void 0:i.activeLanguage)||"en"})),le=(0,l.wA)(),de=(0,l.d4)((e=>e.cart[ne]||[])),ce=de.reduce(((e,t)=>e+t.quantity),0),pe="ar"===se,he=(0,r.useMemo)((()=>JSON.parse((null===ae||void 0===ae?void 0:ae.features)||"{}")),[null===ae||void 0===ae?void 0:ae.features]),ue=(0,r.useMemo)((()=>[...(null===ae||void 0===ae?void 0:ae.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)))),[null===ae||void 0===ae?void 0:ae.categories]),me=(null===ae||void 0===ae||null===(e=ae.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.currency_symbol)||"$",Ue=(0,r.useMemo)((()=>{try{return JSON.parse((null===ae||void 0===ae?void 0:ae.social_media)||"{}")}catch{return{}}}),[null===ae||void 0===ae?void 0:ae.social_media]),Ve=null!==ae&&void 0!==ae&&ae.logoURL?`${er}${ae.logoURL}`:null,Qe=(0,r.useMemo)((()=>{const e=[];for(const t of ue)for(const i of t.products||[])i.is_deleted||(i.is_best_seller||i.featured)&&e.push(i);return e}),[ue]),Xe=(0,r.useMemo)((()=>{const e=[];for(const t of ue)for(const i of t.products||[])i.is_deleted||Number(i.discount)>0&&e.push(i);return e}),[ue]),[We,Je]=(0,r.useState)(null),[Ke,Ze]=(0,r.useState)(null),[et,tt]=(0,r.useState)(!1),[it,rt]=(0,r.useState)(!1),[ot,nt]=(0,r.useState)(""),[at,st]=(0,r.useState)(""),[lt,dt]=(0,r.useState)(!0),[ct,pt]=(0,r.useState)("home"),[ht,xt]=(0,r.useState)([]),ut=(0,r.useRef)(0),mt=(0,r.useRef)(!1),gt=(0,r.useRef)(null),ft=(0,r.useRef)(null),bt=(0,r.useCallback)((function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"default";const i=++ut.current;xt((r=>[...r,{id:i,message:e,type:t}])),setTimeout((()=>xt((e=>e.filter((e=>e.id!==i))))),2500)}),[]),vt=(0,r.useMemo)((()=>{var e;if(null===ae||void 0===ae||null===(e=ae.workingHours)||void 0===e||!e.length)return null;const t=new Date,i=t.toLocaleDateString("en-US",{weekday:"long"}),r=60*t.getHours()+t.getMinutes(),o=ae.workingHours.find((e=>{var t;return(null===(t=e.en_day)||void 0===t?void 0:t.toLowerCase())===i.toLowerCase()}));if(null===o||void 0===o||!o.opening_time||null===o||void 0===o||!o.closing_time)return null;const[n,a]=o.opening_time.split(":").map(Number),[s,l]=o.closing_time.split(":").map(Number);return r>=60*n+a&&r<=60*s+l}),[null===ae||void 0===ae?void 0:ae.workingHours]),yt=(0,r.useCallback)((function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"en_name",i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"ar_name";return pe&&null!==e&&void 0!==e&&e[i]?e[i]:(null===e||void 0===e?void 0:e[t])||""}),[pe]),jt=(0,r.useCallback)((e=>pe&&null!==e&&void 0!==e&&e.ar_category?e.ar_category:(null===e||void 0===e?void 0:e.en_category)||""),[pe]),wt=(0,r.useCallback)((e=>pe&&null!==e&&void 0!==e&&e.ar_description?e.ar_description:(null===e||void 0===e?void 0:e.en_description)||(null===e||void 0===e?void 0:e.description)||""),[pe]),Ct=(0,r.useCallback)(((e,t)=>pe&&t||e),[pe]);(0,r.useEffect)((()=>{if(!document.querySelector(`link[href="${tr}"]`)){const e=document.createElement("link");e.rel="stylesheet",e.href=tr,document.head.appendChild(e)}}),[]),(0,r.useEffect)((()=>(document.documentElement.setAttribute("dir",pe?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[pe]),(0,r.useEffect)((()=>{if(null!==ae&&void 0!==ae&&ae.id){var e,t;const i=(null===ae||void 0===ae||null===(e=ae.branches)||void 0===e||null===(t=e[0])||void 0===t?void 0:t.id)||null;(0,p.trackVisit)(ae.id,i),(0,p.trackPageView)(ae.id,i)}}),[null===ae||void 0===ae?void 0:ae.id]),(0,r.useEffect)((()=>{const e=()=>tt(window.scrollY>10);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)}),[]),(0,r.useEffect)((()=>{const e=document.querySelectorAll("[data-section]");if(!e.length)return;const t=new IntersectionObserver((e=>{if(!mt.current)for(const i of e)if(i.isIntersecting){var t;const e=Number(i.target.dataset.section);Ze(e);const r=null===(t=gt.current)||void 0===t?void 0:t.querySelector(`[data-cat="${e}"]`);null===r||void 0===r||r.scrollIntoView({inline:"center",behavior:"smooth",block:"nearest"});break}}),{rootMargin:"-100px 0px -60% 0px",threshold:0});return e.forEach((e=>t.observe(e))),()=>t.disconnect()}),[ue]),(0,r.useEffect)((()=>{ue.length&&!Ke&&Ze(ue[0].id)}),[ue]);const kt=(0,r.useCallback)((e=>{document.body.style.overflow=null==e?"auto":"hidden",Je(e)}),[]),At=(0,r.useCallback)((e=>{le((0,d.y)({name:ne,activeLanguage:e}))}),[le,ne]);(0,r.useEffect)((()=>{const e=C.get("popup");if("feedback"===e||"contactForm"===e){kt(e);const t=new URLSearchParams(C);t.delete("popup"),k(t,{replace:!0})}}),[]);const $t=(0,r.useCallback)((e=>{const t=new URLSearchParams(C);t.set("productId",e),k(t)}),[C,k]),Et=(0,r.useCallback)((()=>{const e=new URLSearchParams(C);e.delete("productId"),k(e)}),[C,k]);(0,r.useEffect)((()=>{const e=e=>{"Escape"===e.key&&(it?(rt(!1),nt("")):A?Et():We&&kt(null))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)}),[it,A,We,Et,kt]);const _t=(0,r.useMemo)((()=>{if(!A)return null;for(const t of ue){var e;const i=null===(e=t.products)||void 0===e?void 0:e.find((e=>String(e.id)===String(A)));if(i)return i}return null}),[A,ue]),zt=(0,r.useCallback)((e=>{Ze(e),mt.current=!0;const t=document.getElementById(`section-${e}`);if(t){const e=t.getBoundingClientRect().top+window.scrollY-110;window.scrollTo({top:e,behavior:"smooth"})}setTimeout((()=>{mt.current=!1}),800)}),[]),Ft=(0,r.useMemo)((()=>{const e=[];for(const t of ue)for(const i of t.products||[])i.is_deleted||e.push({...i,_catName:jt(t)});return e}),[ue,jt]),Dt=(0,r.useMemo)((()=>{const e=(it?ot:at).trim().toLowerCase();return e?Ft.filter((t=>((t.en_name||"").toLowerCase()+" "+(t.ar_name||"").toLowerCase()).includes(e))).slice(0,20):[]}),[it,ot,at,Ft]),St=(0,r.useCallback)(((e,t)=>{e.stopPropagation(),le((0,c.bE)(ne,t,1,{},parseFloat(t.en_price)||0,"",void 0));const i=pe&&t.ar_name?t.ar_name:t.en_name;bt(pe?`${i} \u0623\u064f\u0636\u064a\u0641 \u0644\u0644\u0633\u0644\u0629`:`${i} added to cart`,"success")}),[le,ne,pe,bt]),Bt=(0,r.useMemo)((()=>((null===ae||void 0===ae?void 0:ae.languages)||"en").split("&")),[null===ae||void 0===ae?void 0:ae.languages]);return ae?(0,ji.jsxs)(_,{$rtl:pe,children:[(0,ji.jsx)(o.Z,{restaurant:ae,activeLanguage:se}),lt&&!(0,n.tb)(ae,se)&&(ae.en_slogan||ae.ar_slogan)&&(0,ji.jsxs)(Gt,{children:[(0,ji.jsx)("span",{children:pe&&ae.ar_slogan?ae.ar_slogan:ae.en_slogan}),(0,ji.jsx)(Yt,{onClick:()=>dt(!1),children:(0,ji.jsx)(g.yGN,{})})]}),(0,ji.jsx)(F,{$scrolled:et,children:(0,ji.jsxs)(D,{children:[(0,ji.jsx)(S,{children:Ve?(0,ji.jsx)("img",{src:Ve,alt:""}):(0,ji.jsx)("span",{children:(ae.name||"M")[0]})}),(0,ji.jsx)(B,{$rtl:pe,children:pe&&ae.ar_name?ae.ar_name:ae.name}),(0,ji.jsx)(T,{children:(0,ji.jsx)("input",{value:at,onChange:e=>st(e.target.value),placeholder:Ct("Search menu...","\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629...")})}),(0,ji.jsxs)(L,{children:[(0,ji.jsx)(N,{className:"mobile-only",onClick:()=>{rt(!0),nt("")},children:(0,ji.jsx)(g.CKj,{})}),Bt.length>1&&(0,ji.jsx)(M,{onClick:()=>At(pe?"en":"ar"),children:pe?"EN":"\u0639"}),(null===he||void 0===he?void 0:he.cart)&&(0,ji.jsxs)(N,{onClick:()=>kt("cart"),children:[(0,ji.jsx)(g.iHs,{}),ce>0&&(0,ji.jsx)(R,{children:ce})]})]})]})}),(0,ji.jsxs)(O,{children:[(0,ji.jsx)(P,{children:Ve?(0,ji.jsx)("img",{src:Ve,alt:""}):(0,ji.jsx)("span",{children:(ae.name||"M")[0]})}),(0,ji.jsxs)(I,{children:[(0,ji.jsx)(H,{$rtl:pe,children:pe&&ae.ar_name?ae.ar_name:ae.name}),(0,ji.jsx)(q,{children:pe&&ae.ar_slogan?ae.ar_slogan:ae.en_slogan||""}),(0,ji.jsxs)(G,{children:[null!==vt&&(0,ji.jsx)(xi,{$open:vt,children:vt?Ct("Open","\u0645\u0641\u062a\u0648\u062d"):Ct("Closed","\u0645\u063a\u0644\u0642")}),(null===(i=ae.branches)||void 0===i?void 0:i[0])&&(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsxs)("span",{style:{display:"flex",alignItems:"center",gap:4},children:[(0,ji.jsx)(g.HzC,{})," ",pe&&ae.branches[0].ar_name?ae.branches[0].ar_name:ae.branches[0].name||ae.branches[0].address||""]}),ae.branches[0].phone&&(0,ji.jsxs)("span",{style:{display:"flex",alignItems:"center",gap:4},children:[(0,ji.jsx)(g.QFc,{})," ",ae.branches[0].phone]})]})]}),(0,ji.jsxs)(Y,{children:[(null===(u=ae.branches)||void 0===u?void 0:u.length)>0&&(0,ji.jsxs)(U,{onClick:()=>kt("location"),children:[(0,ji.jsx)(g.HzC,{})," ",Ct("Branches","\u0627\u0644\u0641\u0631\u0648\u0639")]}),(0,ji.jsxs)(U,{onClick:()=>kt("contact"),children:[(0,ji.jsx)(g.S8s,{})," ",Ct("Info","\u0645\u0639\u0644\u0648\u0645\u0627\u062a")]}),(0,ji.jsxs)(U,{onClick:()=>kt("share"),children:[(0,ji.jsx)(g.Pum,{})," ",Ct("Share","\u0645\u0634\u0627\u0631\u0643\u0629")]})]})]})]}),(0,ji.jsx)(V,{children:(0,ji.jsx)(Q,{ref:gt,children:(0,ji.jsxs)(X,{role:"tablist",children:[Qe.length>0&&(0,ji.jsx)(W,{"data-cat":"best-sellers",$active:"best-sellers"===Ke,onClick:()=>{var e;Ze("best-sellers"),pt("menu"),null===(e=document.getElementById("section-best-sellers"))||void 0===e||e.scrollIntoView({behavior:"smooth",block:"start"})},role:"tab",children:Ct("\ud83d\udd25 Best Sellers","\ud83d\udd25 \u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b")}),Xe.length>0&&(0,ji.jsx)(W,{"data-cat":"offers",$active:"offers"===Ke,onClick:()=>{var e;Ze("offers"),pt("menu"),null===(e=document.getElementById("section-offers"))||void 0===e||e.scrollIntoView({behavior:"smooth",block:"start"})},role:"tab",children:Ct("\ud83c\udff7\ufe0f Offers","\ud83c\udff7\ufe0f \u0639\u0631\u0648\u0636")}),ue.map((e=>(0,ji.jsxs)(W,{"data-cat":e.id,$active:Ke===e.id,onClick:()=>{zt(e.id),pt("menu")},role:"tab",children:[jt(e),(0,Ki.$1)(e)&&(0,ji.jsx)(Zi.MV,{lang:se,style:{marginInlineStart:6,fontSize:10}})]},e.id)))]})})}),Qe.length>0&&!at.trim()&&(0,ji.jsxs)(ri,{children:[(0,ji.jsx)(re,{$rtl:pe,style:{marginBottom:12},children:Ct("Today's Specials","\u0639\u0631\u0648\u0636 \u0627\u0644\u064a\u0648\u0645")}),(0,ji.jsx)(oi,{children:Qe.slice(0,4).map(((e,t)=>{const i=["linear-gradient(135deg, #8B4513 0%, #D2691E 100%)","linear-gradient(135deg, #1A1816 0%, #3D3A36 100%)","linear-gradient(135deg, #B5342A 0%, #D4564C 100%)","linear-gradient(135deg, #9E7C0C 0%, #C9A84C 100%)"];return(0,ji.jsx)(ni,{onClick:()=>$t(e.id),children:(0,ji.jsxs)(ai,{$bg:i[t%i.length],children:[(0,ji.jsx)(si,{children:e.is_best_seller?Ct("BEST SELLER","\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b"):Ct("FEATURED","\u0645\u0645\u064a\u0632")}),(0,ji.jsx)(li,{children:yt(e)}),(0,ji.jsx)(di,{children:(0,h.T)(parseFloat(e.en_price)||0,me)}),(0,ji.jsx)(ci,{children:Ct("Order Now \u2192","\u0627\u0637\u0644\u0628 \u0627\u0644\u0622\u0646 \u2190")})]})},e.id)}))})]}),(0,ji.jsxs)(J,{children:[(0,ji.jsx)(K,{children:ue.map((e=>{const t=(e.products||[]).filter((e=>!e.is_deleted)).length;return(0,ji.jsxs)(Z,{$active:Ke===e.id,onClick:()=>zt(e.id),children:[(0,ji.jsxs)("span",{style:{display:"flex",alignItems:"center"},children:[e.image_url&&(0,ji.jsx)(Qt,{src:(0,x.V)(e.image_url),alt:"",onError:e=>{e.target.style.display="none"}}),jt(e),(0,Ki.$1)(e)&&(0,ji.jsx)(Zi.MV,{lang:se,style:{marginInlineStart:6,fontSize:10}})]}),(0,ji.jsx)(ee,{children:t})]},e.id)}))}),(0,ji.jsxs)(te,{style:{paddingBottom:ce>0?80:24},children:[at.trim()&&Dt.length>0&&(0,ji.jsxs)("div",{style:{marginBottom:24},children:[(0,ji.jsx)(re,{$rtl:pe,children:Ct("Search Results","\u0646\u062a\u0627\u0626\u062c \u0627\u0644\u0628\u062d\u062b")}),(0,ji.jsx)(oe,{children:Dt.map((e=>(0,ji.jsx)(or,{product:e,getName:yt,getDesc:wt,currencySymbol:me,openProduct:$t,quickAdd:St,features:he,isRtl:pe,loc:Ct},e.id)))})]}),!at.trim()&&Qe.length>0&&(0,ji.jsxs)(ie,{id:"section-best-sellers","data-section":"best-sellers",children:[(0,ji.jsxs)(Xt,{children:[(0,ji.jsx)(re,{$rtl:pe,style:{margin:0},children:Ct("\ud83d\udd25 Best Sellers","\ud83d\udd25 \u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b")}),(0,ji.jsxs)(Wt,{children:[Qe.length," ",Ct("items","\u0635\u0646\u0641")]})]}),(0,ji.jsx)(Jt,{children:Qe.map((e=>(0,ji.jsxs)(Kt,{onClick:()=>$t(e.id),children:[(0,ji.jsx)(Zt,{children:rr(e)&&(0,ji.jsx)("img",{src:rr(e),alt:""})}),(0,ji.jsxs)(ei,{children:[(0,ji.jsx)(ti,{children:yt(e)}),(0,ji.jsx)(ii,{children:(0,h.T)(parseFloat(e.en_price)||0,me)})]})]},e.id)))})]}),!at.trim()&&Xe.length>0&&(0,ji.jsxs)(ie,{id:"section-offers","data-section":"offers",children:[(0,ji.jsxs)(Xt,{children:[(0,ji.jsx)(re,{$rtl:pe,style:{margin:0},children:Ct("\ud83c\udff7\ufe0f Offers","\ud83c\udff7\ufe0f \u0639\u0631\u0648\u0636")}),(0,ji.jsxs)(Wt,{children:[Xe.length," ",Ct("items","\u0635\u0646\u0641")]})]}),(0,ji.jsx)(Jt,{children:Xe.map((e=>{const t=parseFloat(e.en_price)||0,i=Number(e.discount)||0;return(0,ji.jsxs)(Kt,{onClick:()=>$t(e.id),children:[(0,ji.jsx)(Zt,{children:rr(e)&&(0,ji.jsx)("img",{src:rr(e),alt:""})}),(0,ji.jsxs)(ei,{children:[(0,ji.jsx)(ti,{children:yt(e)}),(0,ji.jsxs)("div",{children:[(0,ji.jsx)(ii,{children:(0,h.T)(t*(1-i/100),me)}),(0,ji.jsx)(xe,{style:{fontSize:"0.5625rem"},children:(0,h.T)(t,me)})]})]})]},e.id)}))})]}),!at.trim()&&ue.map((e=>{const t=(e.products||[]).filter((e=>!e.is_deleted&&1!==e.is_deleted)).sort(((e,t)=>(t.priority||0)-(e.priority||0))),i=(0,Ki.$1)(e);return t.length||i?(0,ji.jsxs)(ie,{id:`section-${e.id}`,"data-section":e.id,children:[(0,ji.jsxs)(Xt,{children:[(0,ji.jsxs)(re,{$rtl:pe,style:{margin:0},children:[jt(e),i&&(0,ji.jsx)(Zi.MV,{lang:se,style:{marginInlineStart:8}})]}),(0,ji.jsxs)(Wt,{children:[t.length," ",Ct("items","\u0635\u0646\u0641")]})]}),i&&!t.length&&(0,ji.jsx)(Zi.nE,{lang:se}),(0,ji.jsx)(oe,{children:t.map((e=>(0,ji.jsx)(or,{product:e,getName:yt,getDesc:wt,currencySymbol:me,openProduct:$t,quickAdd:St,features:he,isRtl:pe,loc:Ct},e.id)))})]},e.id):null}))]})]}),(0,ji.jsx)(ge,{children:(0,ji.jsxs)(fe,{children:[(0,ji.jsxs)(be,{children:[(0,ji.jsxs)("div",{children:[(0,ji.jsx)(ye,{$rtl:pe,children:pe&&ae.ar_name?ae.ar_name:ae.name}),(0,ji.jsx)(je,{children:pe&&ae.ar_description?ae.ar_description:ae.en_description||""}),(0,ji.jsxs)(Ce,{children:[Ue.instagram&&(0,ji.jsx)("a",{href:Ue.instagram,target:"_blank",rel:"noopener noreferrer",children:(0,ji.jsx)(Ji.ao$,{})}),Ue.facebook&&(0,ji.jsx)("a",{href:Ue.facebook,target:"_blank",rel:"noopener noreferrer",children:(0,ji.jsx)(Ji.iYk,{})}),Ue.tiktok&&(0,ji.jsx)("a",{href:Ue.tiktok,target:"_blank",rel:"noopener noreferrer",children:(0,ji.jsx)(Ji.kkU,{})})]})]}),(0,ji.jsxs)("div",{children:[(0,ji.jsx)(ve,{children:Ct("Contact","\u062a\u0648\u0627\u0635\u0644")}),(null===(m=ae.branches)||void 0===m||null===(f=m[0])||void 0===f?void 0:f.phone)&&(0,ji.jsx)(we,{href:`tel:${ae.branches[0].phone}`,children:ae.branches[0].phone}),(null===(b=ae.branches)||void 0===b||null===(v=b[0])||void 0===v?void 0:v.email)&&(0,ji.jsx)(we,{href:`mailto:${ae.branches[0].email}`,children:ae.branches[0].email}),(null===(y=ae.branches)||void 0===y||null===(j=y[0])||void 0===j?void 0:j.address)&&(0,ji.jsx)(je,{children:ae.branches[0].address})]}),(null===(w=ae.workingHours)||void 0===w?void 0:w.length)>0&&(0,ji.jsxs)("div",{children:[(0,ji.jsx)(ve,{children:Ct("Hours","\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u0639\u0645\u0644")}),ae.workingHours.map(((e,t)=>(0,ji.jsxs)(je,{children:[pe&&e.ar_day?e.ar_day:e.en_day,": ",e.opening_time," - ",e.closing_time]},t)))]}),(0,ji.jsxs)("div",{children:[(0,ji.jsx)(ve,{children:Ct("Legal","\u0642\u0627\u0646\u0648\u0646\u064a")}),(0,ji.jsx)(je,{children:Ct("Privacy Policy","\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629")}),(0,ji.jsx)(je,{children:Ct("Terms of Service","\u0634\u0631\u0648\u0637 \u0627\u0644\u062e\u062f\u0645\u0629")})]})]}),(0,ji.jsxs)(ke,{children:[(0,ji.jsxs)("span",{children:["\xa9 ",(new Date).getFullYear()," ",ae.name]}),(0,ji.jsxs)("span",{children:["Powered by ",(0,ji.jsx)("a",{href:"https://menugic.com",target:"_blank",rel:"noopener noreferrer",children:"Menugic"})]})]})]})}),(0,ji.jsxs)(Ae,{children:[(0,ji.jsxs)($e,{$active:"home"===ct,onClick:()=>{pt("home"),window.scrollTo({top:0,behavior:"smooth"})},children:[(0,ji.jsx)(g.V5Y,{}),(0,ji.jsx)("span",{children:Ct("Home","\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629")})]}),(0,ji.jsxs)($e,{$active:"menu"===ct,onClick:()=>{pt("menu");const e=document.querySelector("[data-section]");if(e){const t=e.getBoundingClientRect().top+window.scrollY-110;window.scrollTo({top:t,behavior:"smooth"})}},children:[(0,ji.jsx)(g.QPV,{}),(0,ji.jsx)("span",{children:Ct("Menu","\u0627\u0644\u0642\u0627\u0626\u0645\u0629")})]}),(0,ji.jsxs)($e,{$active:"search"===ct,onClick:()=>{pt("search"),rt(!0),nt("")},children:[(0,ji.jsx)(g.CKj,{}),(0,ji.jsx)("span",{children:Ct("Search","\u0628\u062d\u062b")})]}),(null===he||void 0===he?void 0:he.cart)&&(0,ji.jsxs)($e,{$active:"cart"===ct,onClick:()=>{pt("cart"),kt("cart")},children:[(0,ji.jsx)(g.iHs,{}),ce>0&&(0,ji.jsx)(Ee,{children:ce}),(0,ji.jsx)("span",{children:Ct("Cart","\u0627\u0644\u0633\u0644\u0629")})]}),(0,ji.jsxs)($e,{$active:"more"===ct,onClick:()=>{pt("more"),kt("more")},children:[(0,ji.jsx)(g.$Ri,{}),(0,ji.jsx)("span",{children:Ct("More","\u0627\u0644\u0645\u0632\u064a\u062f")})]})]}),(null===he||void 0===he?void 0:he.cart)&&ce>0&&(0,ji.jsx)(_e,{children:(0,ji.jsxs)(ze,{onClick:()=>kt("cart"),children:[(0,ji.jsxs)("div",{style:{display:"flex",alignItems:"center"},children:[(0,ji.jsx)(Fe,{children:ce}),(0,ji.jsx)(De,{children:Ct("View Cart","\u0639\u0631\u0636 \u0627\u0644\u0633\u0644\u0629")})]}),(0,ji.jsx)(Se,{children:(0,h.T)(de.reduce(((e,t)=>e+t.price*t.quantity),0),me)})]})}),it&&(0,ji.jsxs)(Be,{children:[(0,ji.jsxs)(Te,{children:[(0,ji.jsx)(Le,{ref:ft,value:ot,onChange:e=>nt(e.target.value),placeholder:Ct("Search menu...","\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629..."),autoFocus:!0}),(0,ji.jsx)(Ne,{onClick:()=>{rt(!1),nt("")},children:Ct("Cancel","\u0625\u0644\u063a\u0627\u0621")})]}),(0,ji.jsx)(Me,{children:ot.trim()?Dt.length>0?Dt.map((e=>(0,ji.jsxs)(Re,{onClick:()=>{rt(!1),nt(""),$t(e.id)},children:[(0,ji.jsx)(Oe,{children:rr(e)&&(0,ji.jsx)("img",{src:rr(e),alt:""})}),(0,ji.jsxs)(Ie,{children:[(0,ji.jsx)("h4",{children:yt(e)}),(0,ji.jsx)("p",{children:e._catName})]}),(0,ji.jsx)(Pe,{children:(0,h.T)(parseFloat(e.en_price)||0,me)})]},e.id))):(0,ji.jsx)(He,{children:Ct("No results found","\u0644\u0645 \u064a\u062a\u0645 \u0627\u0644\u0639\u062b\u0648\u0631 \u0639\u0644\u0649 \u0646\u062a\u0627\u0626\u062c")}):(0,ji.jsx)(He,{children:Ct("Type to search...","\u0627\u0643\u062a\u0628 \u0644\u0644\u0628\u062d\u062b...")})})]}),_t&&(0,ji.jsx)(nr,{product:_t,restaurant:ae,restaurantName:ne,activeLanguage:se,isRtl:pe,currencySymbol:me,features:he,onClose:Et,getName:yt,getDesc:wt,loc:Ct,dispatch:le,openProduct:$t,categories:ue,showToast:bt}),"more"===We&&(0,ji.jsxs)(ji.Fragment,{children:[(0,ji.jsx)(z,{onClick:()=>kt(null)}),(0,ji.jsxs)(qe,{children:[(0,ji.jsx)(Ge,{}),(0,ji.jsxs)(Ye,{onClick:()=>kt("contact"),children:[(0,ji.jsx)(g.QFc,{})," ",Ct("Contact","\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627")]}),(0,ji.jsxs)(Ye,{onClick:()=>kt("location"),children:[(0,ji.jsx)(g.HzC,{})," ",Ct("Branches","\u0627\u0644\u0641\u0631\u0648\u0639")]}),(null===he||void 0===he?void 0:he.about_us)&&(0,ji.jsxs)(Ye,{onClick:()=>kt("about"),children:[(0,ji.jsx)(g.S8s,{})," ",Ct("About Us","\u0645\u0646 \u0646\u062d\u0646")]}),(null===he||void 0===he?void 0:he.feedback)&&(0,ji.jsxs)(Ye,{onClick:()=>kt("feedback"),children:[(0,ji.jsx)(g.mEP,{})," ",Ct("Feedback","\u062a\u0642\u064a\u064a\u0645")]}),(0,ji.jsxs)(Ye,{onClick:()=>kt("share"),children:[(0,ji.jsx)(g.Pum,{})," ",Ct("Share","\u0645\u0634\u0627\u0631\u0643\u0629")]})]})]}),We&&"more"!==We&&(0,ji.jsx)(z,{onClick:()=>kt(null)}),"cart"===We&&(0,ji.jsx)(ki,{restaurant:ae,restaurantName:ne,activeLanguage:se,currencySymbol:me,features:he,cart:de,popupHandler:kt,isRtl:pe}),"location"===We&&(0,ji.jsx)(Si,{restaurant:ae,activeLanguage:se,popupHandler:kt,isRtl:pe}),"feedback"===We&&(0,ji.jsx)(Ii,{restaurant:ae,restaurantName:ne,activeLanguage:se,popupHandler:kt,isRtl:pe}),"contact"===We&&(0,ji.jsx)(Gi,{restaurant:ae,activeLanguage:se,popupHandler:kt,isRtl:pe}),"share"===We&&(0,ji.jsx)(Xi,{restaurant:ae,popupHandler:kt,isRtl:pe}),"about"===We&&(0,ji.jsx)(Wi.A,{restaurant:ae,showPopup:We,popupHandler:kt}),ht.length>0&&(0,ji.jsx)(Ut,{children:ht.map((e=>(0,ji.jsx)(Vt,{$type:e.type,children:e.message},e.id)))})]}):null}function rr(e){var t,i;const r=null===(t=e.images)||void 0===t?void 0:t.findIndex((t=>t.id===e.new_cover_id)),o=r>=0?e.images[r]:null===(i=e.images)||void 0===i?void 0:i[0];return null!==o&&void 0!==o&&o.url?(0,x.V)(o.url):null}function or(e){let{product:t,getName:i,getDesc:r,currencySymbol:o,openProduct:n,quickAdd:a,features:s,isRtl:l,loc:d}=e;const c=i(t),p=(x=r(t))?x.replace(/<[^>]*>/g,"").trim():"";var x;const u=rr(t),m=parseFloat(t.en_price)||0,f=Number(t.discount)||0,b=f>0?m*(1-f/100):m,v=(0,Ki.xp)(t),y=!v&&(1===t.out_of_stock||!0===t.out_of_stock),j=(()=>{try{const e=JSON.parse(t.form_json||"{}");return e&&Object.keys(e).length>0}catch{return!1}})(),w=(null===s||void 0===s?void 0:s.cart)&&!y&&!v&&!j;return(0,ji.jsxs)(ne,{$unavailable:y,onClick:()=>!y&&n(t.id),children:[(0,ji.jsx)(ae,{children:u&&(0,ji.jsx)("img",{src:u,alt:c,loading:"lazy"})}),t.is_best_seller&&(0,ji.jsx)(se,{$type:"best",children:d("Best Seller","\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b")}),!t.is_best_seller&&t.featured&&(0,ji.jsx)(se,{$type:"featured",children:d("Featured","\u0645\u0645\u064a\u0632")}),!t.is_best_seller&&!t.featured&&f>0&&(0,ji.jsxs)(se,{$type:"sale",children:["-",f,"%"]}),!t.is_best_seller&&!t.featured&&!f&&(t.new||t.is_new)&&(0,ji.jsx)(se,{$type:"new",children:d("New","\u062c\u062f\u064a\u062f")}),(0,ji.jsxs)(le,{children:[(0,ji.jsx)(de,{children:c}),p&&(0,ji.jsx)(ce,{children:p}),(0,ji.jsxs)(pe,{children:[(0,ji.jsxs)("div",{children:[(0,ji.jsxs)("span",{children:[j&&(0,ji.jsx)(pi,{children:d("From","\u0645\u0646")}),(0,ji.jsx)(he,{children:(0,h.T)(b,o)})]}),f>0&&(0,ji.jsx)(xe,{children:(0,h.T)(m,o)}),j&&(0,ji.jsx)(hi,{children:d("Customizable","\u0642\u0627\u0628\u0644 \u0644\u0644\u062a\u062e\u0635\u064a\u0635")})]}),v?(0,ji.jsx)(me,{children:d((0,Ki.YO)("en"),(0,Ki.YO)("ar"))}):y?(0,ji.jsx)(me,{children:d("Sold Out","\u0646\u0641\u0630\u062a \u0627\u0644\u0643\u0645\u064a\u0629")}):null!==s&&void 0!==s&&s.cart?(0,ji.jsx)(ue,{onClick:e=>w?a(e,t):void 0,children:(0,ji.jsx)(g.GGD,{})}):null]})]})]})}function nr(e){let{product:t,restaurant:i,restaurantName:o,activeLanguage:n,isRtl:a,currencySymbol:s,features:l,onClose:d,getName:x,getDesc:f,loc:b,dispatch:v,openProduct:y,categories:j,showToast:w}=e;const[C,k]=(0,r.useState)(1),[A,$]=(0,r.useState)(""),[E,_]=(0,r.useState)({}),[z,F]=(0,r.useState)(0),D=(0,Ki.xp)(t),S=x(t),B=f(t),T=rr(t),L=parseFloat(t.en_price)||0,N=Number(t.discount)||0,M=N>0?L*(1-N/100):L,R=(0,r.useMemo)((()=>{try{const e=JSON.parse(t.form_json||"{}");if(e&&Object.keys(e).length>0)return e}catch{}return null}),[t.form_json]),O=2===(null===R||void 0===R?void 0:R.version),I=(0,r.useMemo)((()=>{if(!j)return[];for(const e of j){if((e.products||[]).find((e=>e.id===t.id)))return(e.products||[]).filter((e=>e.id!==t.id&&!e.is_deleted)).slice(0,4)}return[]}),[j,t.id]);(0,r.useEffect)((()=>{F(M)}),[M]);const P=z*C;(0,r.useEffect)((()=>{if(null!==i&&void 0!==i&&i.id&&null!==t&&void 0!==t&&t.id){var e,r,o;const n=(null===i||void 0===i||null===(e=i.branches)||void 0===e||null===(r=e[0])||void 0===r?void 0:r.id)||null;(0,p.trackItemView)(i.id,t.id,t.category_id,n,{name:S,price:L,category:(null===(o=t.category)||void 0===o?void 0:o.en_category)||""})}}),[null===t||void 0===t?void 0:t.id]);const H=(0,r.useCallback)((e=>{F(e)}),[]);return(0,ji.jsx)(Ue,{onClick:d,children:(0,ji.jsxs)(Ve,{onClick:e=>e.stopPropagation(),children:[(0,ji.jsx)(Qe,{onClick:d,children:(0,ji.jsx)(g.yGN,{})}),(0,ji.jsxs)(Xe,{children:[T?(0,ji.jsx)(We,{children:(0,ji.jsx)("img",{src:T,alt:S})}):(0,ji.jsx)(Je,{children:"\ud83c\udf7d\ufe0f"}),(0,ji.jsxs)(Ke,{children:[(0,ji.jsx)(Ze,{$rtl:a,children:S}),B&&(0,ji.jsx)(et,{dangerouslySetInnerHTML:{__html:B}}),(0,ji.jsxs)(tt,{children:[(0,ji.jsx)(it,{children:(0,h.T)(M,s)}),N>0&&(0,ji.jsx)(rt,{children:(0,h.T)(L,s)}),N>0&&(0,ji.jsxs)(ot,{children:["-",N,"%"]})]}),D?(0,ji.jsx)("div",{style:{marginTop:8,fontSize:13,fontWeight:600,color:"#dc3545",textAlign:a?"right":"left"},children:b((0,Ki.YO)("en"),(0,Ki.YO)("ar"))}):(1===t.out_of_stock||!0===t.out_of_stock)&&(0,ji.jsx)("div",{style:{marginTop:8,fontSize:13,fontWeight:600,color:"#dc3545",textAlign:a?"right":"left"},children:b("Out of stock","\u063a\u064a\u0631 \u0645\u062a\u0648\u0641\u0631 \u062d\u0627\u0644\u064a\u0627\u064b")}),(0,ji.jsx)(m.A,{macros:null===t||void 0===t?void 0:t.macros,activeLanguage:n}),O&&R&&(0,ji.jsx)(nt,{children:(0,ji.jsx)(u.A,{options:R,formData:E,setFormData:_,activeLanguage:n,basePrice:M,onPriceChange:H})}),(0,ji.jsx)(at,{children:b("Special Instructions","\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u062e\u0627\u0635\u0629")}),(0,ji.jsx)(st,{value:A,onChange:e=>$(e.target.value),placeholder:b("Add your notes here...","\u0623\u0636\u0641 \u0645\u0644\u0627\u062d\u0638\u0627\u062a\u0643 \u0647\u0646\u0627..."),rows:2}),I.length>0&&(0,ji.jsxs)(ui,{children:[(0,ji.jsx)(mi,{children:b("You Might Also Like","\u0642\u062f \u064a\u0639\u062c\u0628\u0643 \u0623\u064a\u0636\u0627\u064b")}),(0,ji.jsx)(gi,{children:I.map((e=>(0,ji.jsxs)(fi,{onClick:()=>{d(),setTimeout((()=>y(e.id)),100)},children:[(0,ji.jsx)(bi,{children:rr(e)&&(0,ji.jsx)("img",{src:rr(e),alt:""})}),(0,ji.jsx)(vi,{children:x(e)}),(0,ji.jsx)(yi,{children:(0,h.T)(parseFloat(e.en_price)||0,s)})]},e.id)))})]})]})]}),(null===l||void 0===l?void 0:l.cart)&&D&&(0,ji.jsx)(lt,{children:(0,ji.jsx)(ct,{disabled:!0,"aria-disabled":"true",style:{opacity:.55,cursor:"not-allowed"},children:b((0,Ki.YO)("en"),(0,Ki.YO)("ar"))})}),(null===l||void 0===l?void 0:l.cart)&&!D&&!(1===t.out_of_stock||!0===t.out_of_stock)&&(0,ji.jsxs)(lt,{children:[(0,ji.jsxs)(dt,{children:[(0,ji.jsx)("button",{onClick:()=>k(Math.max(1,C-1)),children:(0,ji.jsx)(g.QLg,{})}),(0,ji.jsx)("span",{children:C}),(0,ji.jsx)("button",{onClick:()=>k(C+1),children:(0,ji.jsx)(g.GGD,{})})]}),(0,ji.jsxs)(ct,{onClick:()=>{if(!D){if(null!==i&&void 0!==i&&i.id&&null!==t&&void 0!==t&&t.id){var e,r;const o=(null===i||void 0===i||null===(e=i.branches)||void 0===e||null===(r=e[0])||void 0===r?void 0:r.id)||null;(0,p.trackAddToCart)(i.id,t.id,t.category_id,C,o,{name:S,price:z})}v((0,c.bE)(o,t,C,E,z,A,void 0)),w&&w(a?`${S} \u0623\u064f\u0636\u064a\u0641 \u0644\u0644\u0633\u0644\u0629`:`${S} added to cart`,"success"),d()}},children:[b("Add to Cart","\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629")," \u2014 ",(0,h.T)(P,s)]})]})]})})}},13332:(e,t,i)=>{i.d(t,{n:()=>p});var r=i(82483),o=i(85537),n=i(68116),a=i(14159),s=i(48917),l=class extends a.Q{#e;#t=void 0;#i;#r;constructor(e,t){super(),this.#e=e,this.setOptions(t),this.bindMethods(),this.#o()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){const t=this.options;this.options=this.#e.defaultMutationOptions(e),(0,s.f8)(this.options,t)||this.#e.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#i,observer:this}),t?.mutationKey&&this.options.mutationKey&&(0,s.EN)(t.mutationKey)!==(0,s.EN)(this.options.mutationKey)?this.reset():"pending"===this.#i?.state.status&&this.#i.setOptions(this.options)}onUnsubscribe(){this.hasListeners()||this.#i?.removeObserver(this)}onMutationUpdate(e){this.#o(),this.#n(e)}getCurrentResult(){return this.#t}reset(){this.#i?.removeObserver(this),this.#i=void 0,this.#o(),this.#n()}mutate(e,t){return this.#r=t,this.#i?.removeObserver(this),this.#i=this.#e.getMutationCache().build(this.#e,this.options),this.#i.addObserver(this),this.#i.execute(e)}#o(){const e=this.#i?.state??(0,o.$)();this.#t={...e,isPending:"pending"===e.status,isSuccess:"success"===e.status,isError:"error"===e.status,isIdle:"idle"===e.status,mutate:this.mutate,reset:this.reset}}#n(e){n.j.batch((()=>{if(this.#r&&this.hasListeners()){const t=this.#t.variables,i=this.#t.context;"success"===e?.type?(this.#r.onSuccess?.(e.data,t,i),this.#r.onSettled?.(e.data,null,t,i)):"error"===e?.type&&(this.#r.onError?.(e.error,t,i),this.#r.onSettled?.(void 0,e.error,t,i))}this.listeners.forEach((e=>{e(this.#t)}))}))}},d=i(42186),c=i(33857);function p(e,t){const i=(0,d.jE)(t),[o]=r.useState((()=>new l(i,e)));r.useEffect((()=>{o.setOptions(e)}),[o,e]);const a=r.useSyncExternalStore(r.useCallback((e=>o.subscribe(n.j.batchCalls(e))),[o]),(()=>o.getCurrentResult()),(()=>o.getCurrentResult())),s=r.useCallback(((e,t)=>{o.mutate(e,t).catch(c.l)}),[o]);if(a.error&&(0,c.G)(o.options.throwOnError,[a.error]))throw a.error;return{...a,mutate:s,mutateAsync:a.mutate}}},38:(e,t,i)=>{function r(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)e[r]=i[r]}return e}i.d(t,{A:()=>o});var o=function e(t,i){function o(e,o,n){if("undefined"!==typeof document){"number"===typeof(n=r({},i,n)).expires&&(n.expires=new Date(Date.now()+864e5*n.expires)),n.expires&&(n.expires=n.expires.toUTCString()),e=encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var a="";for(var s in n)n[s]&&(a+="; "+s,!0!==n[s]&&(a+="="+n[s].split(";")[0]));return document.cookie=e+"="+t.write(o,e)+a}}return Object.create({set:o,get:function(e){if("undefined"!==typeof document&&(!arguments.length||e)){for(var i=document.cookie?document.cookie.split("; "):[],r={},o=0;o<i.length;o++){var n=i[o].split("="),a=n.slice(1).join("=");try{var s=decodeURIComponent(n[0]);if(r[s]=t.read(a,s),e===s)break}catch(l){}}return e?r[e]:r}},remove:function(e,t){o(e,"",r({},t,{expires:-1}))},withAttributes:function(t){return e(this.converter,r({},this.attributes,t))},withConverter:function(t){return e(r({},this.converter,t),this.attributes)}},{attributes:{value:Object.freeze(i)},converter:{value:Object.freeze(t)}})}({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"})}}]);
//# sourceMappingURL=3098.d76416b8.chunk.js.map
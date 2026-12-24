"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[5439],{27470:(e,t,i)=>{i.d(t,{MV:()=>o,nE:()=>a});i(82483);var r=i(35979),n=i(56723);const o=e=>{let{lang:t,style:i,className:o}=e;return(0,n.jsx)("span",{className:o,dir:String(t||"").startsWith("ar")?"rtl":"ltr",style:{display:"inline-block",padding:"2px 8px",borderRadius:999,fontSize:11,fontWeight:600,lineHeight:1.5,whiteSpace:"nowrap",background:"rgba(0,0,0,0.65)",color:"#fff",letterSpacing:.2,verticalAlign:"middle",...i},children:(0,r.YO)(t)})},a=e=>{let{lang:t,style:i,className:o}=e;return(0,n.jsx)("div",{className:o,dir:String(t||"").startsWith("ar")?"rtl":"ltr",style:{width:"100%",padding:"40px 16px",textAlign:"center",fontSize:15,opacity:.75,gridColumn:"1 / -1",...i},children:(0,r.RM)(t)})}},15439:(e,t,i)=>{i.r(t),i.d(t,{default:()=>bt});var r=i(82483),n=i(93376),o=i(91965),a=i(17123),l=i(81926),s=i(41190);const d=s.Ay.div`
  min-height: 100vh;
  background: ${e=>e.theme.backgroundColor||"#FBFAF8"};
  color: ${e=>e.theme.textColor||"#262324"};
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  direction: ${e=>e.$rtl?"rtl":"ltr"};
`,c=s.Ay.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
  @media (min-width: 640px) { padding: 0 24px; }
`,m=s.Ay.h2`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.75rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  margin-bottom: 12px;
  text-align: ${e=>e.$center?"center":"start"};
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
`,p=s.Ay.p`
  font-size: 0.75rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"99":"#7A7472"};
  line-height: 1.6;
  max-width: 520px;
  text-align: ${e=>e.$center?"center":"start"};
  ${e=>e.$center&&s.AH`margin: 0 auto;`}
`,h=s.Ay.div`
  background: ${e=>e.theme.mainColor||"#262324"};
  color: #fff;
  font-size: 0.75rem;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  letter-spacing: 0.02em;
  strong { color: rgba(255,255,255,0.85); }
`,x=s.Ay.button`
  color: #fff;
  opacity: 0.5;
  padding: 2px;
  &:hover { opacity: 1; }
`,g=s.Ay.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: ${e=>e.theme.backgroundColor||"#FBFAF8"};
  height: 60px;
  border-bottom: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  transition: box-shadow 0.25s;
  ${e=>e.$scrolled&&s.AH`box-shadow: 0 1px 2px rgba(0,0,0,0.03);`}
`,u=s.Ay.div`
  display: flex;
  align-items: center;
  height: 100%;
  gap: 16px;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
`,f=s.Ay.a`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.375rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: ${e=>e.theme.textColor||"#262324"};
  text-decoration: none;
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
`,y=s.Ay.nav`
  display: none;
  flex: 1;
  justify-content: center;
  gap: 20px;
  @media (min-width: 1024px) { display: flex; }
`,v=s.Ay.a`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  letter-spacing: 0.01em;
  text-decoration: none;
  transition: color 0.15s;
  &:hover { color: ${e=>e.theme.textColor||"#262324"}; }
`,b=s.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`,j=s.Ay.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  transition: background 0.15s;
  &:hover { background: ${e=>e.theme.mainColor?e.theme.mainColor+"10":"#F5F3F0"}; }
`,A=s.Ay.a`
  display: none;
  padding: 8px 20px;
  background: ${e=>e.theme.mainColor||"#262324"};
  color: #fff;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: background 0.15s;
  &:hover { opacity: 0.9; }
  @media (min-width: 1024px) { display: inline-flex; }
`,w=s.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  @media (min-width: 1024px) { display: none; }
`,C=s.Ay.section`
  padding: 40px 0 48px;
  background: #fff;
`,_=s.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }
`,$=s.Ay.div`
  max-width: 540px;
  flex: 1;
`,k=s.Ay.p`
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${e=>e.theme.mainColor||"#B39B8E"};
  margin-bottom: 12px;
`,z=s.Ay.h1`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 2.25rem;
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 16px;
  letter-spacing: -0.01em;
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
  @media (min-width: 640px) { font-size: 3rem; }
`,E=s.Ay.p`
  font-size: 0.875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  line-height: 1.7;
  margin-bottom: 24px;
`,S=s.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 32px;
`,B=s.Ay.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.75rem;
  letter-spacing: 0.02em;
  transition: all 0.15s;
  border: none;
  cursor: pointer;
  text-decoration: none;

  ${e=>e.$primary&&s.AH`
    background: ${e.theme.mainColor||"#262324"};
    color: #fff;
    &:hover { opacity: 0.9; }
  `}
  ${e=>e.$outline&&s.AH`
    background: none;
    border: 1px solid ${e.theme.mainColor?e.theme.mainColor+"30":"#E8E4E0"};
    color: ${e.theme.textColor||"#262324"};
    &:hover { background: ${e.theme.mainColor?e.theme.mainColor+"08":"#F5F3F0"}; }
  `}
  ${e=>e.$wa&&s.AH`
    background: #25D366;
    color: #fff;
    &:hover { background: #1DA851; }
  `}
  ${e=>e.$accent&&s.AH`
    background: ${e.theme.mainColor||"#B39B8E"};
    color: #fff;
    &:hover { opacity: 0.9; }
  `}
`,F=s.Ay.div`
  height: 240px;
  border-radius: 20px;
  background: linear-gradient(135deg,
    ${e=>e.theme.mainColor?e.theme.mainColor+"20":"#F0EAE5"} 0%,
    ${e=>e.theme.mainColor?e.theme.mainColor+"08":"#F8F5F2"} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  flex: 1;
  overflow: hidden;
  @media (min-width: 640px) { height: 360px; }
`,I=s.Ay.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`,W=s.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  svg { color: ${e=>e.theme.mainColor||"#B39B8E"}; }
`,N=s.Ay.div`
  padding: 24px 0;
  background: ${e=>e.theme.mainColor?e.theme.mainColor+"12":"#F0EAE5"};
  border-top: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  border-bottom: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
`,D=s.Ay.div`
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
  text-align: center;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
`,P=s.Ay.div``,M=s.Ay.div`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.75rem;
  font-weight: 600;
  color: ${e=>e.theme.textColor||"#262324"};
  line-height: 1;
`,T=s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  margin-top: 4px;
`,O=s.Ay.section`
  padding: 48px 0;
  background: #fff;
`,R=s.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 24px;
  @media (min-width: 640px) { grid-template-columns: repeat(4, 1fr); }
`,H=s.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px 12px;
  border-radius: 14px;
  background: ${e=>e.theme.backgroundColor||"#FBFAF8"};
  border: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  &:hover {
    border-color: ${e=>e.theme.mainColor||"#B39B8E"};
    transform: translateY(-2px);
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  }
`,q=s.Ay.div`
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: ${e=>e.$color||(e.theme.mainColor?e.theme.mainColor+"15":"#F0EAE5")};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  margin-bottom: 12px;
`,L=s.Ay.div`
  font-weight: 600;
  font-size: 0.75rem;
`,V=s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"60":"#A9A3A0"};
  margin-top: 2px;
`,U=s.Ay.article`
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  border: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  &:hover {
    border-color: ${e=>e.theme.mainColor||"#B39B8E"};
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    transform: translateY(-2px);
  }
  ${e=>e.$unavailable&&s.AH`opacity: 0.45; pointer-events: none;`}
`,Y=s.Ay.div`
  height: 160px;
  background: ${e=>e.$bg||"#F5F3F0"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  position: relative;
`,G=s.Ay.span`
  position: absolute;
  top: 8px;
  inset-inline-start: 8px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 4px;
  background: ${e=>"popular"===e.$type?e.theme.mainColor||"#B39B8E":"new"===e.$type?"#262324":"#C4A265"};
  color: #fff;
`,Q=s.Ay.div`
  padding: 16px;
`,J=s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.mainColor||"#B39B8E"};
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 600;
  margin-bottom: 4px;
`,K=s.Ay.h3`
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 4px;
  line-height: 1.3;
`,X=s.Ay.p`
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"60":"#A9A3A0"};
  line-height: 1.5;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,Z=s.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  svg { width: 12px; height: 12px; }
`,ee=s.Ay.span`
  font-weight: 700;
  font-size: 0.75rem;
  color: ${e=>e.theme.textColor||"#262324"};
`,te=s.Ay.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 36px;
  margin-top: 12px;
  border: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"30":"#E8E4E0"};
  border-radius: 999px;
  font-size: 0.6875rem;
  font-weight: 600;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  transition: all 0.15s;
  &:hover {
    border-color: ${e=>e.theme.mainColor||"#262324"};
    color: ${e=>e.theme.textColor||"#262324"};
    background: ${e=>e.theme.mainColor?e.theme.mainColor+"08":"#F5F3F0"};
  }
`,ie=s.Ay.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 8px;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
  ${U} { flex: 0 0 260px; scroll-snap-align: start; }
`,re=s.Ay.nav`
  position: sticky;
  top: 60px;
  z-index: 30;
  background: #fff;
  border-bottom: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  margin: 16px 0 24px;
`,ne=s.Ay.ul`
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 8px 0;
  &::-webkit-scrollbar { display: none; }
`,oe=s.Ay.button`
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
  transition: all 0.15s;
  border: none;
  background: ${e=>e.$active?e.theme.mainColor||"#262324":"none"};
  color: ${e=>e.$active?"#fff":e.theme.textColor?e.theme.textColor+"60":"#A9A3A0"};
  cursor: pointer;
  &:hover { color: ${e=>e.$active?"#fff":e.theme.textColor||"#262324"}; background: ${e=>e.$active?e.theme.mainColor||"#262324":e.theme.mainColor?e.theme.mainColor+"08":"#F5F3F0"}; }
`,ae=s.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  @media (min-width: 480px) { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 1024px) { grid-template-columns: repeat(3, 1fr); }
`,le=s.Ay.section`
  margin-bottom: 32px;
`,se=s.Ay.h3`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.375rem;
  font-weight: 500;
  margin-bottom: 16px;
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
`,de=s.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 24px;
  @media (min-width: 640px) { grid-template-columns: repeat(2, 1fr); }
`,ce=s.Ay.div`
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid #C4A265;
  background: #FBF5EA;
  position: relative;
`,me=s.Ay.span`
  position: absolute;
  top: 12px;
  inset-inline-end: 12px;
  padding: 4px 12px;
  background: #C4A265;
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 700;
  border-radius: 999px;
  letter-spacing: 0.04em;
`,pe=s.Ay.div`
  padding: 20px;
`,he=s.Ay.h3`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 8px;
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
`,xe=s.Ay.p`
  font-size: 0.75rem;
  color: #7A7472;
  line-height: 1.6;
  margin-bottom: 12px;
`,ge=s.Ay.ul`
  margin-bottom: 16px;
  li {
    font-size: 0.6875rem;
    color: #7A7472;
    padding: 4px 0;
    display: flex;
    align-items: center;
    gap: 8px;
    svg { width: 14px; height: 14px; color: #5A8A6C; flex-shrink: 0; }
  }
`,ue=s.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,fe=s.Ay.span`
  font-weight: 700;
  font-size: 1.125rem;
`,ye=s.Ay.span`
  font-weight: 400;
  font-size: 0.75rem;
  color: #A9A3A0;
  text-decoration: line-through;
  margin-inline-start: 8px;
`,ve=s.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 24px;
  @media (min-width: 640px) { grid-template-columns: repeat(4, 1fr); }
`,be=s.Ay.div`
  text-align: center;
  padding: 20px 12px;
  border: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  border-radius: 14px;
`,je=s.Ay.div`
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EAE5"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
  font-size: 1.25rem;
`,Ae=s.Ay.div`
  font-weight: 600;
  font-size: 0.75rem;
  margin-bottom: 4px;
`,we=(s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"60":"#A9A3A0"};
  line-height: 1.5;
`,s.Ay.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 24px;
  @media (min-width: 640px) { grid-template-columns: repeat(4, 1fr); }
`),Ce=s.Ay.div`
  text-align: center;
`,_e=s.Ay.div`
  width: 80px;
  height: 80px;
  border-radius: 999px;
  background: ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EAE5"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
  font-size: 1.5rem;
  font-family: 'Crimson Pro', Georgia, serif;
  font-weight: 600;
  color: ${e=>e.theme.mainColor||"#B39B8E"};
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`,$e=s.Ay.div`
  font-weight: 600;
  font-size: 0.75rem;
`,ke=s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.mainColor||"#B39B8E"};
  margin-bottom: 4px;
`,ze=s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"60":"#A9A3A0"};
  line-height: 1.5;
`,Ee=s.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 24px;
  @media (min-width: 640px) { grid-template-columns: repeat(2, 1fr); }
`,Se=s.Ay.div`
  padding: 20px;
  border: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  border-radius: 14px;
  background: #fff;
`,Be=s.Ay.div`
  display: flex;
  gap: 1px;
  color: #D4A843;
  margin-bottom: 12px;
`,Fe=s.Ay.p`
  font-size: 0.75rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  line-height: 1.7;
  font-style: italic;
  margin-bottom: 12px;
`,Ie=s.Ay.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,We=s.Ay.div`
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EAE5"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: ${e=>e.theme.mainColor||"#B39B8E"};
`,Ne=s.Ay.div`
  font-weight: 600;
  font-size: 0.75rem;
`,De=(s.Ay.div`
  font-size: 0.6875rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"60":"#A9A3A0"};
`,s.Ay.section`
  padding: 48px 0;
`),Pe=s.Ay.div`
  text-align: center;
  padding: 40px 24px;
  background: ${e=>e.theme.mainColor||"#262324"};
  border-radius: 20px;
  color: #fff;
`,Me=s.Ay.h2`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.75rem;
  font-weight: 500;
  margin-bottom: 12px;
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
`,Te=s.Ay.p`
  font-size: 0.75rem;
  opacity: 0.7;
  margin-bottom: 24px;
  max-width: 400px;
  margin-inline: auto;
`,Oe=s.Ay.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`,Re=s.Ay.section`
  padding: 48px 0;
  background: #fff;
`,He=s.Ay.div`
  max-width: 680px;
  margin: 24px auto 0;
`,qe=s.Ay.div`
  border-bottom: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
`,Le=s.Ay.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
  border: none;
  background: none;
  gap: 16px;
  svg { flex-shrink: 0; transition: transform 0.15s; }
  ${e=>e.$open&&s.AH`svg { transform: rotate(180deg); }`}
`,Ve=s.Ay.div`
  font-size: 0.75rem;
  color: ${e=>e.theme.textColor?e.theme.textColor+"88":"#7A7472"};
  line-height: 1.7;
  padding-bottom: 16px;
  display: ${e=>e.$open?"block":"none"};
`,Ue=s.Ay.footer`
  background: ${e=>e.theme.mainColor||"#262324"};
  color: #fff;
  padding: 48px 0 24px;
  margin-top: 32px;
`,Ye=s.Ay.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 32px;
  @media (min-width: 640px) { grid-template-columns: 2fr 1fr 1fr 1fr; }
`,Ge=s.Ay.div`
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255,255,255,0.4);
  margin-bottom: 12px;
`,Qe=s.Ay.div`
  font-family: 'Crimson Pro', Georgia, serif;
  font-size: 1.375rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  margin-bottom: 8px;
  ${e=>e.$rtl&&s.AH`font-family: 'Cairo', 'Segoe UI', sans-serif;`}
`,Je=s.Ay.div`
  font-size: 0.75rem;
  color: rgba(255,255,255,0.5);
  line-height: 1.5;
`,Ke=s.Ay.div`
  font-size: 0.75rem;
  color: rgba(255,255,255,0.55);
  cursor: pointer;
  padding: 4px 0;
  &:hover { color: rgba(255,255,255,0.8); }
`,Xe=s.Ay.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid rgba(255,255,255,0.06);
  font-size: 0.6875rem;
  color: rgba(255,255,255,0.3);
  strong { color: rgba(255,255,255,0.45); }
`,Ze=s.Ay.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 80;
  background: #fff;
  border-top: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  display: flex;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  height: calc(56px + env(safe-area-inset-bottom, 0px));
  @media (min-width: 1024px) { display: none; }
`,et=s.Ay.button`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 10px;
  font-weight: 500;
  color: ${e=>e.$active?e.theme.mainColor||"#262324":e.theme.textColor?e.theme.textColor+"55":"#A9A3A0"};
  transition: color 0.15s;
  padding: 4px 0;
  text-decoration: none;
  border: none;
  background: none;
  cursor: pointer;
  ${e=>e.$book&&s.AH`color: ${e.theme.mainColor||"#B39B8E"}; font-weight: 600;`}
`,tt=s.Ay.div`
  position: fixed;
  top: 0; right: 0; bottom: 0; left: 0;
  background: rgba(0,0,0,0.4);
  z-index: 100;
  animation: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
`,it=s.Ay.div`
  position: fixed;
  z-index: 101;
  background: #fff;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);

  /* Mobile: bottom sheet */
  bottom: var(--browser-bottom, 0px);
  left: 0;
  right: 0;
  max-height: calc(var(--app-vh, 1vh) * 92);
  border-radius: 20px 20px 0 0;
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  /* Desktop: right panel */
  @media (min-width: 1024px) {
    top: 0;
    bottom: 0;
    inset-inline-end: 0;
    left: auto;
    right: auto;
    width: 520px;
    max-height: calc(var(--app-vh, 1vh) * 100);
    border-radius: 20px 0 0 20px;
    animation: slideInEnd 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    @keyframes slideInEnd { from { transform: translateX(100%); } to { transform: translateX(0); } }
  }
`,rt=s.Ay.button`
  position: absolute;
  top: 12px;
  inset-inline-end: 12px;
  z-index: 10;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
`,nt=s.Ay.div`
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
`,ot=s.Ay.div`
  width: 100%;
  height: 220px;
  background: ${e=>e.$bg||"#F5F3F0"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
`,at=s.Ay.div`
  padding: 20px 16px;
`,lt=s.Ay.div`
  padding: 12px 16px;
  border-top: 1px solid ${e=>e.theme.mainColor?e.theme.mainColor+"15":"#F0EDEA"};
  display: flex;
  gap: 12px;
  align-items: center;
  ${B} { flex: 1; height: 44px; }
`;s.Ay.div`
  position: fixed;
  bottom: calc(56px + env(safe-area-inset-bottom, 0px) + 12px);
  inset-inline: 16px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  pointer-events: none;
  @media (min-width: 1024px) { bottom: 24px; left: auto; right: 24px; align-items: flex-end; }
`,s.Ay.div`
  background: ${e=>"success"===e.$type?"#5A8A6C":"error"===e.$type?"#C44B3F":"#262324"};
  color: #fff;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 500;
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);
  pointer-events: auto;
  max-width: 340px;
  width: 100%;
  animation: toastIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  @keyframes toastIn { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
`;var st=i(5633),dt=i(35979),ct=i(27470),mt=i(2200),pt=i(56723);const ht=(0,pt.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:(0,pt.jsx)("polyline",{points:"20 6 9 17 4 12"})}),xt=(0,pt.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,pt.jsx)("polyline",{points:"6 9 12 15 18 9"})}),gt=(0,pt.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,pt.jsx)("path",{d:"M18 6L6 18M6 6l12 12"})}),ut=(0,pt.jsxs)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,pt.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,pt.jsx)("polyline",{points:"12 6 12 12 16 14"})]}),ft=(0,pt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,pt.jsx)("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),yt=e=>(0,pt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:e?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5",children:(0,pt.jsx)("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01z"})}),vt=(0,pt.jsx)("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:(0,pt.jsx)("path",{d:"M3 12h18M3 6h18M3 18h18"})});function bt(){var e,t,i,s,U;const{restaurantName:Y}=(0,n.g)(),G=window.location.hostname.split(".")[0],Q="menugic"!==G&&"localhost"!==G&&"www"!==G&&"api"!==G&&"staging-api"!==G?G:Y,J=(0,o.d4)((e=>{var t;return null===(t=e.restaurant)||void 0===t?void 0:t[Q]})),K=(0,o.d4)((e=>{var t,i;return(null===(t=e.restaurant)||void 0===t||null===(i=t[Q])||void 0===i?void 0:i.activeLanguage)||"en"})),X=(0,o.wA)(),Z="ar"===K,ee=(0,r.useCallback)(((e,t)=>Z?t||e||"":e||""),[Z]),[te,ut]=(0,r.useState)(!0),[bt,At]=(0,r.useState)(!1),[wt,Ct]=(0,r.useState)(null),[_t,$t]=(0,r.useState)(null),[kt,zt]=(0,r.useState)(null),[Et,St]=(0,r.useState)(!1);(0,r.useEffect)((()=>{null!==J&&void 0!==J&&J.restaurant_id&&((0,l.trackVisit)(J.restaurant_id),(0,l.trackPageView)(J.restaurant_id))}),[null===J||void 0===J?void 0:J.restaurant_id]),(0,r.useEffect)((()=>(document.documentElement.setAttribute("dir",Z?"rtl":"ltr"),()=>document.documentElement.removeAttribute("dir"))),[Z]),(0,r.useEffect)((()=>{const e=()=>At(window.scrollY>10);return window.addEventListener("scroll",e,{passive:!0}),()=>window.removeEventListener("scroll",e)}),[]);const Bt=(0,r.useRef)(null),Ft=[...(null===J||void 0===J?void 0:J.categories)||[]].sort(((e,t)=>(t.priority||0)-(e.priority||0)||(e.id||0)-(t.id||0)));if((0,r.useEffect)((()=>{var e;if(!J||!Ft.length)return;zt(null===(e=Ft[0])||void 0===e?void 0:e.id);const t=new IntersectionObserver((e=>{e.forEach((e=>{e.isIntersecting&&zt(Number(e.target.dataset.catId))}))}),{rootMargin:"-120px 0px -50% 0px",threshold:0});return document.querySelectorAll("[data-cat-id]").forEach((e=>t.observe(e))),()=>t.disconnect()}),[null===J||void 0===J?void 0:J.restaurant_id,Ft.length,K]),!J)return null;const It=Ft.flatMap((e=>(e.products||[]).map((t=>({...t,categoryName:ee(e.en_category,e.ar_category),categoryId:e.id}))))),Wt=J.staffMembers||[],Nt=J.faqs||[],Dt=J.packages||[],Pt=J.galleryItems||[],Mt=J.branches||[],Tt=J.aboutUs,Ot=J.badges||[],Rt=(J.socialMedia,J.workingHours||[]),Ht={en:J.en_slogan,ar:J.ar_slogan,sub_en:J.en_slogan_subtext,sub_ar:J.ar_slogan_subtext},qt=J.statItems||[],Lt=J.currency||"USD",Vt="USD"===Lt?"$":"LBP"===Lt?"LBP ":(0,mt.Q)(Lt),Ut=e=>null==e?"":`${Vt}${parseFloat(e).toFixed(2).replace(/\.00$/,"")}`,Yt=It.filter((e=>e.featured||e.is_best_seller)),Gt=((null===(e=Mt[0])||void 0===e?void 0:e.whatsapp)||J.phone_number||"").replace(/[^0-9]/g,""),Qt=e=>{const t=encodeURIComponent(e||(Z?"\u0645\u0631\u062d\u0628\u0627\u064b\u060c \u0623\u0648\u062f \u0627\u0644\u0627\u0633\u062a\u0641\u0633\u0627\u0631 \u0639\u0646 \u062e\u062f\u0645\u0627\u062a\u0643\u0645.":"Hi, I'd like to inquire about your services."));window.open(`https://wa.me/${Gt}?text=${t}`,"_blank")},Jt=e=>{const t=document.getElementById(e);t&&t.scrollIntoView({behavior:"smooth"})},Kt=e=>{zt(e);const t=document.getElementById(`svc-cat-${e}`);if(t){const e=t.getBoundingClientRect().top+window.scrollY-120;window.scrollTo({top:e,behavior:"smooth"})}};return(0,pt.jsxs)(d,{$rtl:Z,children:[te&&Ht.en&&(0,pt.jsxs)(h,{children:[(0,pt.jsx)("span",{dangerouslySetInnerHTML:{__html:ee(Ht.en,Ht.ar)}}),(0,pt.jsx)(x,{onClick:()=>ut(!1),"aria-label":"Dismiss",children:gt})]}),(0,pt.jsx)(g,{$scrolled:bt,children:(0,pt.jsxs)(u,{children:[(0,pt.jsx)(f,{href:"#",$rtl:Z,children:ee(J.restaurantName,J.restaurantName)}),(0,pt.jsxs)(y,{children:[(0,pt.jsx)(v,{href:"#services-area",children:Z?"\u0627\u0644\u062e\u062f\u0645\u0627\u062a":"Services"}),Tt&&(0,pt.jsx)(v,{href:"#about-section",children:Z?"\u0639\u0646\u0627":"About"}),Wt.length>0&&(0,pt.jsx)(v,{href:"#team-section",children:Z?"\u0627\u0644\u0641\u0631\u064a\u0642":"Team"}),(0,pt.jsx)(v,{href:"#faq-section",children:Z?"\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629":"FAQ"}),(0,pt.jsx)(v,{href:"#contact-section",children:Z?"\u0627\u062a\u0635\u0644\u064a \u0628\u0646\u0627":"Contact"})]}),(0,pt.jsxs)(b,{children:[(0,pt.jsx)(j,{onClick:()=>X((0,a.y)({name:Q,language:Z?"en":"ar"})),"aria-label":"Language",children:Z?"EN":"\u0639"}),(0,pt.jsx)(A,{href:"#",onClick:e=>{e.preventDefault(),Qt()},children:Z?"\u0627\u062d\u062c\u0632\u064a \u0627\u0644\u0622\u0646":"Book Now"})]}),(0,pt.jsx)(w,{onClick:()=>St(!0),"aria-label":"Menu",children:vt})]})}),Et&&(0,pt.jsxs)(pt.Fragment,{children:[(0,pt.jsx)(tt,{onClick:()=>St(!1)}),(0,pt.jsxs)("div",{style:{position:"fixed",insetBlockStart:0,insetInlineStart:0,width:280,height:"100%",background:"#fff",zIndex:101,display:"flex",flexDirection:"column",boxShadow:"0 8px 32px rgba(0,0,0,0.08)"},children:[(0,pt.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:16,borderBottom:"1px solid #F0EDEA"},children:[(0,pt.jsx)("span",{style:{fontFamily:"'Crimson Pro', serif",fontSize:"1.125rem",fontWeight:600},children:ee(J.restaurantName,J.restaurantName)}),(0,pt.jsx)("button",{onClick:()=>St(!1),style:{background:"none",border:"none",cursor:"pointer"},children:gt})]}),(0,pt.jsxs)("div",{style:{flex:1,overflowY:"auto",padding:16},children:[[{id:"services-area",label:Z?"\u0627\u0644\u062e\u062f\u0645\u0627\u062a":"Services"},{id:"about-section",label:Z?"\u0639\u0646\u0627":"About"},{id:"team-section",label:Z?"\u0627\u0644\u0641\u0631\u064a\u0642":"Team"},{id:"faq-section",label:Z?"\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629":"FAQ"},{id:"contact-section",label:Z?"\u0627\u062a\u0635\u0644\u064a \u0628\u0646\u0627":"Contact"}].map((e=>(0,pt.jsx)("div",{style:{padding:"12px 0",borderBottom:"1px solid #F0EDEA",fontSize:"0.875rem",fontWeight:500,color:"#7A7472",cursor:"pointer"},onClick:()=>{St(!1),Jt(e.id)},children:e.label},e.id))),(0,pt.jsx)(B,{$primary:!0,style:{width:"100%",marginTop:16},onClick:()=>{St(!1),Qt()},children:Z?"\u0627\u062d\u062c\u0632\u064a \u0627\u0644\u0622\u0646":"Book Now"})]})]})]}),(0,pt.jsxs)("main",{children:[(0,pt.jsx)(C,{children:(0,pt.jsx)(c,{children:(0,pt.jsxs)(_,{children:[(0,pt.jsxs)($,{children:[Ht.sub_en&&(0,pt.jsx)(k,{children:ee(Ht.sub_en,Ht.sub_ar)}),(0,pt.jsx)(z,{$rtl:Z,children:Tt?ee(Tt.en_title,Tt.ar_title):ee(J.restaurantName,J.restaurantName)}),(0,pt.jsx)(E,{children:Tt?ee(Tt.en_subtitle,Tt.ar_subtitle):ee(J.en_slogan,J.ar_slogan)}),(0,pt.jsxs)(S,{children:[(0,pt.jsx)(B,{$primary:!0,onClick:()=>Qt(),children:Z?"\u0627\u062d\u062c\u0632\u064a \u0645\u0648\u0639\u062f":"Book Appointment"}),(0,pt.jsx)(B,{$outline:!0,onClick:()=>Jt("services-area"),children:Z?"\u0627\u0633\u062a\u0643\u0634\u0641\u064a \u0627\u0644\u062e\u062f\u0645\u0627\u062a":"Explore Services"})]}),Ot.length>0&&(0,pt.jsx)(I,{children:Ot.slice(0,3).map((e=>(0,pt.jsxs)(W,{children:[ft,(0,pt.jsx)("span",{children:ee(e.en_text,e.ar_text)})]},e.id)))})]}),(0,pt.jsx)(F,{children:J.cover_url?(0,pt.jsx)("img",{src:J.cover_url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover"}}):"\ud83c\udf38"})]})})}),qt.length>0&&(0,pt.jsx)(N,{children:(0,pt.jsx)(D,{children:qt.map(((e,t)=>(0,pt.jsxs)(P,{children:[(0,pt.jsx)(M,{children:e.value||e.en_value}),(0,pt.jsx)(T,{children:ee(e.en_label,e.ar_label)})]},t)))})}),Tt&&(0,pt.jsx)("section",{id:"about-section",style:{padding:"48px 0"},children:(0,pt.jsx)(c,{children:(0,pt.jsxs)("div",{style:{maxWidth:680,margin:"0 auto",textAlign:"center"},children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0639\u0646 \u0645\u0631\u0643\u0632\u0646\u0627":"About Our Clinic"}),(0,pt.jsx)("p",{style:{fontSize:"0.75rem",color:"#7A7472",lineHeight:1.8},children:ee(Tt.en_story||Tt.en_subtitle,Tt.ar_story||Tt.ar_subtitle)})]})})}),Ft.length>0&&(0,pt.jsx)(O,{id:"categories-section",children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u062e\u062f\u0645\u0627\u062a\u0646\u0627":"Our Services"}),(0,pt.jsx)(p,{$center:!0,children:Z?"\u0627\u0643\u062a\u0634\u0641\u064a \u0645\u062c\u0645\u0648\u0639\u0629 \u0639\u0644\u0627\u062c\u0627\u062a\u0646\u0627 \u0627\u0644\u0641\u0627\u062e\u0631\u0629 \u0627\u0644\u0645\u0635\u0645\u0645\u0629 \u0644\u062a\u0639\u0632\u064a\u0632 \u062c\u0645\u0627\u0644\u0643 \u0627\u0644\u0637\u0628\u064a\u0639\u064a.":"Discover our range of premium treatments designed to enhance your natural beauty."}),(0,pt.jsx)(R,{children:Ft.map((e=>{const t=(e.products||[]).length;return(0,pt.jsxs)(H,{onClick:()=>Kt(e.id),children:[(0,pt.jsx)(q,{$color:void e.image_url,children:e.image_url?(0,pt.jsx)("img",{src:e.image_url,alt:"",style:{width:28,height:28,objectFit:"contain"}}):"\u2728"}),(0,pt.jsx)(L,{children:ee(e.en_category,e.ar_category)}),(0,dt.$1)(e)&&(0,pt.jsx)(ct.MV,{lang:K,style:{margin:"4px 0"}}),(0,pt.jsxs)(V,{children:[t," ",Z?1===t?"\u062e\u062f\u0645\u0629":"\u062e\u062f\u0645\u0627\u062a":1===t?"service":"services"]})]},e.id)}))})]})}),Yt.length>0&&(0,pt.jsx)("section",{style:{padding:"48px 0"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$rtl:Z,children:Z?"\u0627\u0644\u0623\u0643\u062b\u0631 \u0637\u0644\u0628\u0627\u064b":"Most Requested"}),(0,pt.jsx)(ie,{children:Yt.map((e=>(0,pt.jsx)(jt,{svc:e,loc:ee,sym:Vt,formatPrice:Ut,isAr:Z,onOpen:()=>Ct(e)},e.id)))})]})}),(0,pt.jsx)("section",{id:"services-area",style:{padding:"48px 0",background:"#fff"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$rtl:Z,children:Z?"\u062c\u0645\u064a\u0639 \u0627\u0644\u062e\u062f\u0645\u0627\u062a":"All Services"}),(0,pt.jsx)(re,{ref:Bt,children:(0,pt.jsx)(ne,{children:Ft.map((e=>(0,pt.jsx)("li",{children:(0,pt.jsxs)(oe,{$active:kt===e.id,onClick:()=>Kt(e.id),children:[ee(e.en_category,e.ar_category),(0,dt.$1)(e)&&(0,pt.jsx)(ct.MV,{lang:K,style:{marginInlineStart:6,fontSize:9}})]})},e.id)))})}),Ft.map((e=>{const t=(e.products||[]).sort(((e,t)=>(t.priority||0)-(e.priority||0))),i=(0,dt.$1)(e);return t.length||i?(0,pt.jsxs)(le,{id:`svc-cat-${e.id}`,"data-cat-id":e.id,children:[(0,pt.jsxs)(se,{$rtl:Z,children:[ee(e.en_category,e.ar_category),i&&(0,pt.jsx)(ct.MV,{lang:K,style:{marginInlineStart:8}})]}),i&&!t.length&&(0,pt.jsx)(ct.nE,{lang:K}),(0,pt.jsx)(ae,{children:t.map((t=>(0,pt.jsx)(jt,{svc:{...t,categoryName:ee(e.en_category,e.ar_category)},loc:ee,sym:Vt,formatPrice:Ut,isAr:Z,onOpen:()=>Ct({...t,categoryName:ee(e.en_category,e.ar_category)})},t.id)))})]},e.id):null}))]})}),Dt.length>0&&(0,pt.jsx)("section",{id:"packages-section",style:{padding:"48px 0"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0627\u0644\u0628\u0627\u0642\u0627\u062a \u0648\u0627\u0644\u0639\u0631\u0648\u0636":"Packages & Offers"}),(0,pt.jsx)(de,{children:Dt.map((e=>(0,pt.jsxs)(ce,{children:[(e.en_badge||e.ar_badge)&&(0,pt.jsx)(me,{children:ee(e.en_badge,e.ar_badge)}),(0,pt.jsxs)(pe,{children:[(0,pt.jsx)(he,{$rtl:Z,children:ee(e.en_name,e.ar_name)}),(0,pt.jsx)(xe,{children:ee(e.en_description,e.ar_description)}),e.included_items&&(0,pt.jsx)(ge,{children:(Array.isArray(e.included_items)?e.included_items:[]).map(((e,t)=>(0,pt.jsxs)("li",{children:[ht," ","string"===typeof e?e:ee(e.en,e.ar)]},t)))}),(0,pt.jsxs)(ue,{children:[(0,pt.jsxs)("div",{children:[(0,pt.jsx)(fe,{children:Ut(e.price)}),e.original_price&&(0,pt.jsx)(ye,{children:Ut(e.original_price)})]}),(0,pt.jsx)(B,{$primary:!0,onClick:()=>Qt(`${Z?"\u0623\u0648\u062f \u0627\u0644\u0627\u0633\u062a\u0641\u0633\u0627\u0631 \u0639\u0646 \u0628\u0627\u0642\u0629 ":"I'd like to inquire about "} ${ee(e.en_name,e.ar_name)}`),children:Z?"\u0627\u062d\u062c\u0632\u064a":"Book"})]})]})]},e.id)))})]})}),Pt.length>0&&(0,pt.jsx)("section",{id:"results-section",style:{padding:"48px 0",background:"#fff"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0646\u062a\u0627\u0626\u062c \u062d\u0642\u064a\u0642\u064a\u0629":"Real Results"}),(0,pt.jsx)(p,{$center:!0,children:Z?"\u0627\u0644\u0646\u062a\u0627\u0626\u062c \u062a\u062e\u062a\u0644\u0641 \u0645\u0646 \u0634\u062e\u0635 \u0644\u0622\u062e\u0631.":"Individual results may vary."}),(0,pt.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(140px, 1fr))",gap:12,marginTop:24},children:Pt.map((e=>(0,pt.jsxs)("div",{style:{borderRadius:14,overflow:"hidden",background:"#F5F3F0"},children:[(0,pt.jsx)("img",{src:e.image_url,alt:ee(e.en_caption,e.ar_caption)||"",style:{width:"100%",height:140,objectFit:"cover"}}),(e.en_caption||e.ar_caption)&&(0,pt.jsx)("div",{style:{padding:"8px 12px",fontSize:"0.6875rem",color:"#7A7472"},children:ee(e.en_caption,e.ar_caption)})]},e.id)))})]})}),Ot.length>3&&(0,pt.jsx)("section",{id:"trust-section",style:{padding:"48px 0"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0644\u0645\u0627\u0630\u0627 \u062a\u062e\u062a\u0627\u0631\u064a\u0646 "+J.restaurantName:`Why Choose ${J.restaurantName}`}),(0,pt.jsx)(ve,{children:Ot.map((e=>(0,pt.jsxs)(be,{children:[(0,pt.jsx)(je,{children:e.icon_type||"\u2b50"}),(0,pt.jsx)(Ae,{children:ee(e.en_text,e.ar_text)})]},e.id)))})]})}),Wt.length>0&&(0,pt.jsx)("section",{id:"team-section",style:{padding:"48px 0",background:"#fff"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u062a\u0639\u0631\u0641\u064a \u0639\u0644\u0649 \u0641\u0631\u064a\u0642\u0646\u0627":"Meet Our Team"}),(0,pt.jsx)(we,{children:Wt.map((e=>(0,pt.jsxs)(Ce,{children:[(0,pt.jsx)(_e,{children:e.photo_url?(0,pt.jsx)("img",{src:e.photo_url,alt:ee(e.en_name,e.ar_name)}):(ee(e.en_name,e.ar_name)||"").substring(0,2).toUpperCase()}),(0,pt.jsx)($e,{children:ee(e.en_name,e.ar_name)}),(0,pt.jsx)(ke,{children:ee(e.en_role,e.ar_role)}),(0,pt.jsx)(ze,{children:ee(e.en_bio,e.ar_bio)})]},e.id)))})]})}),J.feedbacks&&J.feedbacks.length>0&&(0,pt.jsx)("section",{id:"testimonials-section",style:{padding:"48px 0"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0645\u0627\u0630\u0627 \u062a\u0642\u0648\u0644 \u0639\u0645\u064a\u0644\u0627\u062a\u0646\u0627":"What Our Clients Say"}),(0,pt.jsx)(Ee,{children:J.feedbacks.slice(0,4).map(((e,t)=>(0,pt.jsxs)(Se,{children:[(0,pt.jsx)(Be,{children:[1,2,3,4,5].map((t=>(0,pt.jsx)("span",{children:yt(t<=(e.rating||5))},t)))}),(0,pt.jsxs)(Fe,{children:['"',e.comments,'"']}),(0,pt.jsxs)(Ie,{children:[(0,pt.jsx)(We,{children:(e.name||"?").charAt(0)}),(0,pt.jsx)("div",{children:(0,pt.jsx)(Ne,{children:e.name})})]})]},t)))})]})}),(0,pt.jsx)(De,{children:(0,pt.jsx)(c,{children:(0,pt.jsxs)(Pe,{children:[(0,pt.jsx)(Me,{$rtl:Z,children:Z?"\u0645\u0633\u062a\u0639\u062f\u0629 \u0644\u0628\u062f\u0621 \u0631\u062d\u0644\u062a\u0643\u061f":"Ready to Start Your Journey?"}),(0,pt.jsx)(Te,{children:Z?"\u0627\u062d\u062c\u0632\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0627\u0644\u064a\u0648\u0645 \u0648\u0627\u0643\u062a\u0634\u0641\u064a \u0627\u0644\u0639\u0644\u0627\u062c \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0643.":"Book a consultation today and discover the right treatment for you."}),(0,pt.jsxs)(Oe,{children:[(0,pt.jsx)(B,{$accent:!0,onClick:()=>Qt(),style:{border:"none"},children:Z?"\u0627\u062d\u062c\u0632\u064a \u0627\u0644\u0622\u0646":"Book Now"}),(0,pt.jsx)(B,{$wa:!0,onClick:()=>Qt(),style:{border:"none"},children:"WhatsApp"})]})]})})}),Nt.length>0&&(0,pt.jsx)(Re,{id:"faq-section",children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629":"Frequently Asked Questions"}),(0,pt.jsx)(He,{children:Nt.map((e=>(0,pt.jsxs)(qe,{children:[(0,pt.jsxs)(Le,{$open:_t===e.id,onClick:()=>$t(_t===e.id?null:e.id),children:[ee(e.en_question,e.ar_question)," ",xt]}),(0,pt.jsx)(Ve,{$open:_t===e.id,children:ee(e.en_answer,e.ar_answer)})]},e.id)))})]})}),(0,pt.jsx)("section",{id:"contact-section",style:{padding:"48px 0"},children:(0,pt.jsxs)(c,{children:[(0,pt.jsx)(m,{$center:!0,$rtl:Z,children:Z?"\u0632\u0648\u0631\u064a \u0645\u0631\u0643\u0632\u0646\u0627":"Visit Us"}),(0,pt.jsxs)("div",{style:{maxWidth:600,margin:"24px auto 0",display:"flex",flexDirection:"column",gap:12,fontSize:"0.75rem",color:"#7A7472"},children:[Mt.map((e=>(0,pt.jsxs)("div",{style:{padding:16,border:"1px solid #F0EDEA",borderRadius:14},children:[(0,pt.jsx)("div",{style:{fontWeight:600,color:"#262324",marginBottom:4},children:ee(e.en_name||e.name,e.ar_name)}),(0,pt.jsx)("div",{children:ee(e.en_location||e.location,e.ar_location)}),e.phone&&(0,pt.jsxs)("div",{style:{marginTop:4},children:["\ud83d\udcde ",e.phone]})]},e.id))),J.phone_number&&(0,pt.jsxs)("div",{children:["\ud83d\udcde ",J.phone_number]}),Rt.length>0&&(0,pt.jsxs)("div",{style:{marginTop:8},children:["\ud83d\udd50 ",Rt.map((e=>`${e.day||""}: ${e.from||""} - ${e.to||""}`)).join(" \xb7 ")]})]})]})})]}),(0,pt.jsx)(Ue,{children:(0,pt.jsxs)(c,{children:[(0,pt.jsxs)(Ye,{children:[(0,pt.jsxs)("div",{children:[(0,pt.jsx)(Qe,{$rtl:Z,children:J.restaurantName}),(0,pt.jsx)(Je,{children:ee(J.en_slogan,J.ar_slogan)})]}),(0,pt.jsxs)("div",{children:[(0,pt.jsx)(Ge,{children:Z?"\u0627\u0644\u062e\u062f\u0645\u0627\u062a":"Services"}),Ft.slice(0,6).map((e=>(0,pt.jsx)(Ke,{onClick:()=>Kt(e.id),children:ee(e.en_category,e.ar_category)},e.id)))]}),(0,pt.jsxs)("div",{children:[(0,pt.jsx)(Ge,{children:Z?"\u0627\u0644\u0634\u0631\u0643\u0629":"Company"}),(0,pt.jsx)(Ke,{onClick:()=>Jt("about-section"),children:Z?"\u0639\u0646\u0627":"About"}),(0,pt.jsx)(Ke,{onClick:()=>Jt("team-section"),children:Z?"\u0627\u0644\u0641\u0631\u064a\u0642":"Team"}),(0,pt.jsx)(Ke,{onClick:()=>Jt("faq-section"),children:Z?"\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629":"FAQ"})]}),(0,pt.jsxs)("div",{children:[(0,pt.jsx)(Ge,{children:Z?"\u0627\u062a\u0635\u0644\u064a \u0628\u0646\u0627":"Contact"}),J.phone_number&&(0,pt.jsx)(Ke,{children:J.phone_number}),Rt.length>0&&(0,pt.jsxs)(Ke,{children:[null===(t=Rt[0])||void 0===t?void 0:t.from," - ",null===(i=Rt[0])||void 0===i?void 0:i.to]})]})]}),(0,pt.jsxs)(Xe,{children:[(0,pt.jsxs)("span",{children:["\xa9 ",(new Date).getFullYear()," ",J.restaurantName]}),(0,pt.jsxs)("span",{children:["Powered by ",(0,pt.jsx)("strong",{children:"Menugic"})]})]})]})}),(0,pt.jsxs)(Ze,{children:[(0,pt.jsxs)(et,{$active:!0,onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),children:[(0,pt.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,pt.jsx)("path",{d:"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),(0,pt.jsx)("polyline",{points:"9 22 9 12 15 12 15 22"})]}),(0,pt.jsx)("span",{children:Z?"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629":"Home"})]}),(0,pt.jsxs)(et,{onClick:()=>Jt("services-area"),children:[(0,pt.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,pt.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),(0,pt.jsx)("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),(0,pt.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),(0,pt.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"})]}),(0,pt.jsx)("span",{children:Z?"\u0627\u0644\u062e\u062f\u0645\u0627\u062a":"Services"})]}),(0,pt.jsxs)(et,{$book:!0,onClick:()=>Qt(),children:[(0,pt.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,pt.jsx)("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),(0,pt.jsx)("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),(0,pt.jsx)("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),(0,pt.jsx)("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),(0,pt.jsx)("span",{children:Z?"\u0627\u062d\u062c\u0632\u064a":"Book"})]}),(0,pt.jsxs)(et,{onClick:()=>Qt(),children:[(0,pt.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",children:(0,pt.jsx)("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"})}),(0,pt.jsx)("span",{children:"WhatsApp"})]}),(0,pt.jsxs)(et,{onClick:()=>Jt("contact-section"),children:[(0,pt.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[(0,pt.jsx)("circle",{cx:"12",cy:"12",r:"1"}),(0,pt.jsx)("circle",{cx:"19",cy:"12",r:"1"}),(0,pt.jsx)("circle",{cx:"5",cy:"12",r:"1"})]}),(0,pt.jsx)("span",{children:Z?"\u0627\u0644\u0645\u0632\u064a\u062f":"More"})]})]}),wt&&(0,pt.jsxs)(pt.Fragment,{children:[(0,pt.jsx)(tt,{onClick:()=>Ct(null)}),(0,pt.jsxs)(it,{children:[(0,pt.jsx)(rt,{onClick:()=>Ct(null),children:gt}),(0,pt.jsxs)(nt,{children:[(0,pt.jsx)(ot,{$bg:wt.cover_id?void 0:"#F0EAE5",children:null!==(s=wt.images)&&void 0!==s&&null!==(U=s[0])&&void 0!==U&&U.url?(0,pt.jsx)("img",{src:wt.images[0].url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover"}}):"\u2728"}),(0,pt.jsxs)(at,{children:[(0,pt.jsx)("div",{style:{fontSize:"0.6875rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",color:"#B39B8E",marginBottom:8},children:wt.categoryName||""}),(0,pt.jsx)("h2",{style:{fontFamily:"'Crimson Pro', serif",fontSize:"1.75rem",fontWeight:500,marginBottom:12},children:ee(wt.en_name,wt.ar_name)}),(0,pt.jsx)("p",{style:{fontSize:"0.75rem",color:"#7A7472",lineHeight:1.8,marginBottom:20},children:ee(wt.en_description,wt.ar_description)}),(0,pt.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:12,marginBottom:20},children:[wt.duration_minutes&&(0,pt.jsxs)("div",{style:{padding:12,background:"#FBFAF8",borderRadius:10,textAlign:"center"},children:[(0,pt.jsx)("div",{style:{fontSize:"0.6875rem",color:"#A9A3A0",marginBottom:2},children:Z?"\u0627\u0644\u0645\u062f\u0629":"Duration"}),(0,pt.jsxs)("div",{style:{fontWeight:700,fontSize:"0.75rem"},children:[wt.duration_minutes," min"]})]}),wt.sessions_count&&(0,pt.jsxs)("div",{style:{padding:12,background:"#FBFAF8",borderRadius:10,textAlign:"center"},children:[(0,pt.jsx)("div",{style:{fontSize:"0.6875rem",color:"#A9A3A0",marginBottom:2},children:Z?"\u0627\u0644\u062c\u0644\u0633\u0627\u062a":"Sessions"}),(0,pt.jsx)("div",{style:{fontWeight:700,fontSize:"0.75rem"},children:wt.sessions_count})]}),(0,pt.jsxs)("div",{style:{padding:12,background:"#FBFAF8",borderRadius:10,textAlign:"center"},children:[(0,pt.jsx)("div",{style:{fontSize:"0.6875rem",color:"#A9A3A0",marginBottom:2},children:Z?"\u0627\u0644\u0633\u0639\u0631":"Price"}),(0,pt.jsx)("div",{style:{fontWeight:700,fontSize:"0.75rem"},children:wt.requires_consultation?Z?"\u064a\u062a\u0637\u0644\u0628 \u0627\u0633\u062a\u0634\u0627\u0631\u0629":"Consultation required":wt.en_price?Ut(wt.en_price):"\u2014"})]})]}),(0,pt.jsx)(st.A,{macros:null===wt||void 0===wt?void 0:wt.macros,activeLanguage:Z?"ar":"en"}),wt.en_benefits&&(0,pt.jsxs)("div",{style:{marginBottom:20},children:[(0,pt.jsxs)("div",{style:{fontWeight:700,fontSize:"0.75rem",marginBottom:8,display:"flex",alignItems:"center",gap:8},children:[ht," ",Z?"\u0627\u0644\u0641\u0648\u0627\u0626\u062f":"Benefits"]}),(0,pt.jsx)("ul",{style:{listStyle:"none"},children:(Array.isArray(wt.en_benefits)?wt.en_benefits:[]).map(((e,t)=>(0,pt.jsxs)("li",{style:{fontSize:"0.75rem",color:"#7A7472",padding:"4px 0",display:"flex",alignItems:"flex-start",gap:8},children:[(0,pt.jsx)("span",{style:{width:4,height:4,borderRadius:"50%",background:"#B39B8E",marginTop:7,flexShrink:0}}),"string"===typeof e?e:ee(e.en,e.ar)]},t)))})]}),wt.en_preparation&&(0,pt.jsxs)("div",{style:{marginBottom:20},children:[(0,pt.jsx)("div",{style:{fontWeight:700,fontSize:"0.75rem",marginBottom:8},children:Z?"\u0627\u0644\u062a\u062d\u0636\u064a\u0631":"Preparation"}),(0,pt.jsx)("p",{style:{fontSize:"0.75rem",color:"#7A7472",lineHeight:1.7},children:ee(wt.en_preparation,wt.ar_preparation)})]}),wt.en_aftercare&&(0,pt.jsxs)("div",{style:{marginBottom:20},children:[(0,pt.jsx)("div",{style:{fontWeight:700,fontSize:"0.75rem",marginBottom:8},children:Z?"\u0627\u0644\u0639\u0646\u0627\u064a\u0629 \u0628\u0639\u062f \u0627\u0644\u0639\u0644\u0627\u062c":"Aftercare"}),(0,pt.jsx)("p",{style:{fontSize:"0.75rem",color:"#7A7472",lineHeight:1.7},children:ee(wt.en_aftercare,wt.ar_aftercare)})]})]})]}),(0,dt.Ah)(wt,Ft)?(0,pt.jsx)(lt,{children:(0,pt.jsx)(B,{$primary:!0,disabled:!0,"aria-disabled":"true",style:{opacity:.55,cursor:"not-allowed"},children:(0,dt.YO)(K)})}):(0,pt.jsxs)(lt,{children:[(0,pt.jsx)(B,{$primary:!0,onClick:()=>{Ct(null),Qt(`${Z?"\u0623\u0648\u062f \u062d\u062c\u0632 \u0645\u0648\u0639\u062f \u0644\u0640 ":"I'd like to book "} ${ee(wt.en_name,wt.ar_name)}`)},children:Z?"\u0627\u062d\u062c\u0632\u064a \u0627\u0644\u0622\u0646":"Book Now"}),(0,pt.jsx)(B,{$wa:!0,onClick:()=>Qt(`${Z?"\u0623\u0648\u062f \u0627\u0644\u0627\u0633\u062a\u0641\u0633\u0627\u0631 \u0639\u0646 ":"I'd like to inquire about "} ${ee(wt.en_name,wt.ar_name)}`),style:{border:"none"},children:"WhatsApp"})]})]})]})]})}function jt(e){var t,i,r,n;let{svc:o,loc:a,formatPrice:l,isAr:s,onOpen:d}=e;const c=o.duration_minutes,m=o.sessions_count,p=o.requires_consultation,h=(0,dt.xp)(o);return(0,pt.jsxs)(U,{onClick:d,tabIndex:0,$unavailable:o.out_of_stock&&!h,children:[(0,pt.jsxs)(Y,{$bg:null!==(t=o.images)&&void 0!==t&&null!==(i=t[0])&&void 0!==i&&i.url?void 0:"#F0EAE5",children:[null!==(r=o.images)&&void 0!==r&&null!==(n=r[0])&&void 0!==n&&n.url?(0,pt.jsx)("img",{src:o.images[0].url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover"}}):"\u2728",o.featured&&(0,pt.jsx)(G,{$type:"popular",children:s?"\u0645\u0637\u0644\u0648\u0628":"Popular"}),o.new&&(0,pt.jsx)(G,{$type:"new",children:s?"\u062c\u062f\u064a\u062f":"New"}),h&&(0,pt.jsx)(G,{$type:"soon",style:{insetInlineStart:"auto",insetInlineEnd:8},children:(0,dt.YO)(s?"ar":"en")})]}),(0,pt.jsxs)(Q,{children:[o.categoryName&&(0,pt.jsx)(J,{children:o.categoryName}),(0,pt.jsx)(K,{children:a(o.en_name,o.ar_name)}),(0,pt.jsx)(X,{children:a(o.en_description,o.ar_description)}),(0,pt.jsxs)(Z,{children:[c&&(0,pt.jsxs)(pt.Fragment,{children:[ut,(0,pt.jsxs)("span",{children:[o.duration_minutes," min"]})]}),m&&(0,pt.jsxs)("span",{children:["\xb7 ",o.sessions_count," ",s?"\u062c\u0644\u0633\u0627\u062a":"sessions"]})]}),(0,pt.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12},children:[p?(0,pt.jsx)("span",{style:{color:"#B39B8E",fontWeight:600,fontSize:"0.6875rem"},children:s?"\u064a\u062a\u0637\u0644\u0628 \u0627\u0633\u062a\u0634\u0627\u0631\u0629":"Consultation required"}):(0,pt.jsxs)(ee,{children:[o.en_price?l(o.en_price):"",(o.duration_minutes&&o.sessions_count,"")]}),(0,pt.jsx)(te,{onClick:e=>{e.stopPropagation(),d()},children:s?"\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644":"View Details"})]})]})]})}},5633:(e,t,i)=>{i.d(t,{A:()=>s});i(82483);var r=i(52891),n=i(65470),o=i(41190),a=i(42103),l=i(56723);function s(e){let{macros:t,activeLanguage:i="en"}=e;const s=(0,o.DP)(),d=(0,a.yO)((0,a.Rt)(t));if(0===d.length)return null;const c="ar"===i,m=(null===s||void 0===s?void 0:s.mainColor)||(null===s||void 0===s?void 0:s.maincolor)||"#a6ce39",p=(null===s||void 0===s?void 0:s.BoxTextColor)||(null===s||void 0===s?void 0:s.textColor)||"#1a1a1a",h=(null===s||void 0===s?void 0:s.borderColor)||"rgba(128,128,128,0.22)",x=(null===s||void 0===s?void 0:s.BoxColor)||"transparent";return(0,l.jsx)(r.A,{dir:c?"rtl":"ltr",sx:{width:"100%",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(68px, 1fr))",gap:"6px",margin:"8px 0"},children:d.map((e=>(0,l.jsxs)(r.A,{sx:{background:x,border:`1px solid ${h}`,borderRadius:"8px",padding:"6px 4px",textAlign:"center",minWidth:0},children:[(0,l.jsx)(n.A,{component:"div",sx:{fontSize:"12px",fontWeight:700,lineHeight:1.25,color:m,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:(0,a.VP)(e)}),(0,l.jsx)(n.A,{component:"div",sx:{fontSize:"9px",fontWeight:600,marginTop:"2px",letterSpacing:"0.2px",color:p,opacity:.6,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(0,a.PC)(e,i)})]},e.id)))})}},42103:(e,t,i)=>{i.d(t,{Nw:()=>a,PC:()=>c,Rt:()=>l,VP:()=>m,Y7:()=>p,l9:()=>o,yO:()=>d});var r=i(70061);const n=1;function o(){return{version:n,items:[]}}function a(e){const t=((null===e||void 0===e?void 0:e.items)||[]).map((e=>{var t,i,n,o;return{...e,id:e.id||(0,r.A)(),labelEn:String(null!==(t=e.labelEn)&&void 0!==t?t:""),labelAr:String(null!==(i=e.labelAr)&&void 0!==i?i:""),value:String(null!==(n=e.value)&&void 0!==n?n:""),unit:String(null!==(o=e.unit)&&void 0!==o?o:""),showOnCard:Boolean(e.showOnCard)}}));let i=!1;for(const r of t)r.showOnCard&&(i?r.showOnCard=!1:i=!0);return{version:n,items:t}}function l(e){if(null==e||""===e)return o();let t=e;if("string"===typeof t){const e=t.trim();if(!e)return o();try{t=JSON.parse(e)}catch{return o()}}return t&&"object"===typeof t&&Array.isArray(t.items)?a(t):o()}function s(e){var t;if(!e)return!1;const i=Boolean((e.labelEn||"").trim()||(e.labelAr||"").trim()),r=Boolean(String(null!==(t=e.value)&&void 0!==t?t:"").trim());return i&&r}function d(e){return((null===e||void 0===e?void 0:e.items)||[]).filter(s)}function c(e,t){const i=((null===e||void 0===e?void 0:e.labelEn)||"").trim(),r=((null===e||void 0===e?void 0:e.labelAr)||"").trim();return"ar"===t?r||i:i||r}function m(e){var t;const i=String(null!==(t=null===e||void 0===e?void 0:e.value)&&void 0!==t?t:"").trim(),r=((null===e||void 0===e?void 0:e.unit)||"").trim();return i?r?`${i} ${r}`:i:""}function p(e){const t=a(e);return t.items=t.items.filter(s),0===t.items.length?null:JSON.stringify(t)}},81926:(e,t,i)=>{i.r(t),i.d(t,{trackAddToCart:()=>x,trackCheckoutStart:()=>g,trackEvent:()=>m,trackItemView:()=>h,trackOrderPlaced:()=>f,trackPageView:()=>p,trackSearch:()=>u,trackVisit:()=>c});var r=i(7763);const n="https://api.menugic.com",o=()=>{let e=localStorage.getItem("menugic_visitor_id");return e||(e=`visitor_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,localStorage.setItem("menugic_visitor_id",e)),e},a=()=>{let e=sessionStorage.getItem("menugic_session_id");return e||(e=`session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,sessionStorage.setItem("menugic_session_id",e)),e},l=()=>{const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"},s={},d=e=>!!s[e]||(s[e]=!0,!1),c=async function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(!d(`visit_${e}`))try{const i=(()=>{const e=new URLSearchParams(window.location.search),t=e.get("utm_source"),i=e.get("utm_medium"),r=e.get("utm_campaign");if("true"===e.get("qr")||"qr"===e.get("source"))return{source:"QR",medium:i||null,campaign:r||null,utm_source:t,utm_medium:i,utm_campaign:r};const n=document.referrer;if(n)try{const e=new URL(n).hostname.toLowerCase();if(e.includes("instagram.com"))return{source:"Instagram",medium:i||"social",campaign:r||null,utm_source:t||"instagram",utm_medium:i||"social",utm_campaign:r};if(e.includes("facebook.com"))return{source:"Facebook",medium:i||"social",campaign:r||null,utm_source:t||"facebook",utm_medium:i||"social",utm_campaign:r};if(e.includes("tiktok.com"))return{source:"TikTok",medium:i||"social",campaign:r||null,utm_source:t||"tiktok",utm_medium:i||"social",utm_campaign:r};if(e.includes("google.com")||e.includes("google."))return{source:"Google",medium:i||"organic",campaign:r||null,utm_source:t||"google",utm_medium:i||"organic",utm_campaign:r};if(e.includes("whatsapp.com")||e.includes("wa.me"))return{source:"WhatsApp",medium:i||"messaging",campaign:r||null,utm_source:t||"whatsapp",utm_medium:i||"messaging",utm_campaign:r}}catch(o){}return{source:t||"Direct",medium:i||null,campaign:r||null,utm_source:t,utm_medium:i,utm_campaign:r}})(),r=o(),s={restaurant_id:e,branch_id:t,session_id:a(),visitor_id:r,source:i.source,medium:i.medium,campaign:i.campaign,utm_source:i.utm_source,utm_medium:i.utm_medium,utm_campaign:i.utm_campaign,landing_page:window.location.pathname,device_type:l(),language:navigator.language||navigator.userLanguage||"en",referrer:document.referrer||null};fetch(`${n}/analytics/track/visit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}).catch((e=>console.error("Error tracking visit:",e)))}catch(i){console.error("Error in trackVisit:",i)}},m=async function(e,t){let{branchId:i=null,productId:r=null,categoryId:l=null,orderId:s=null,orderType:d=null,revenue:c=null,quantity:m=null,metadata:p=null}=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{const h=o(),x={restaurant_id:e,branch_id:i,session_id:a(),visitor_id:h,event_type:t,product_id:r,category_id:l,order_id:s,order_type:d,revenue:c,quantity:m,metadata:p};fetch(`${n}/analytics/track/event`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(x)}).catch((e=>{console.error("Error tracking event:",e)}))}catch(h){console.error("Error in trackEvent:",h)}},p=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;d(`pageview_${e}`)||(m(e,"page_view",{branchId:t}),(0,r.y$)())},h=function(e,t,i){let n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{};m(e,"item_view",{branchId:arguments.length>3&&void 0!==arguments[3]?arguments[3]:null,productId:t,categoryId:i}),(0,r.KP)({productId:t,productName:n.name||"",price:n.price||0,category:n.category||""})},x=function(e,t,i){let n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1,o=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};m(e,"add_to_cart",{branchId:arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,productId:t,categoryId:i,quantity:n}),(0,r.Ku)({productId:t,productName:o.name||"",price:o.price||0,quantity:n})},g=function(e){let t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};m(e,"checkout_start",{branchId:arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,orderType:arguments.length>2&&void 0!==arguments[2]?arguments[2]:null}),(0,r.PU)({items:t.items||[],totalValue:t.totalValue||0})},u=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;!t||t.trim().length<2||m(e,"search",{searchQuery:t.trim().toLowerCase(),resultsCount:i})},f=function(e,t,i,n){let o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,a=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;const l=((null===a||void 0===a?void 0:a.items)||[]).map((e=>{var t,i,r,n;return{product_id:null!==(t=null!==(i=e.product_id)&&void 0!==i?i:e.id)&&void 0!==t?t:null,quantity:null!==(r=e.quantity)&&void 0!==r?r:null,price:null!==(n=e.price)&&void 0!==n?n:null}}));m(e,"order_placed",{branchId:o,orderId:t,orderType:i,revenue:n,metadata:{items:l}}),(0,r.r0)({orderId:t,items:l,totalValue:n||0})}},2200:(e,t,i)=>{i.d(t,{Q:()=>n});const r={dollar:"$",lb:"L.L.",gram:"g",kilogram:"kg",killogram:"kg",IQD:"IQD",JOD:"JOD",SAR:"SAR",AED:"AED",QAR:"QAR",KWD:"KWD",EGP:"EGP"},n=e=>r[e]||e||""},52891:(e,t,i)=>{i.d(t,{A:()=>v});var r=i(58168),n=i(98587),o=i(82483),a=i(29765),l=i(42768),s=i(22748),d=i(49770),c=i(9800),m=i(56723);const p=["className","component"];var h=i(87318),x=i(95809),g=i(5663);const u=(0,i(5024).A)("MuiBox",["root"]),f=(0,x.A)(),y=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};const{themeId:t,defaultTheme:i,defaultClassName:h="MuiBox-root",generateClassName:x}=e,g=(0,l.default)("div",{shouldForwardProp:e=>"theme"!==e&&"sx"!==e&&"as"!==e})(s.A);return o.forwardRef((function(e,o){const l=(0,c.A)(i),s=(0,d.A)(e),{className:u,component:f="div"}=s,y=(0,n.A)(s,p);return(0,m.jsx)(g,(0,r.A)({as:f,ref:o,className:(0,a.A)(u,x?x(h):h),theme:t&&l[t]||l},y))}))}({themeId:g.A,defaultTheme:f,defaultClassName:u.root,generateClassName:h.A.generate}),v=y},65470:(e,t,i)=>{i.d(t,{A:()=>b});var r=i(98587),n=i(58168),o=i(82483),a=i(29765),l=i(49770),s=i(80254),d=i(26855),c=i(30988),m=i(71251),p=i(5024),h=i(52304);function x(e){return(0,h.Ay)("MuiTypography",e)}(0,p.A)("MuiTypography",["root","h1","h2","h3","h4","h5","h6","subtitle1","subtitle2","body1","body2","inherit","button","caption","overline","alignLeft","alignRight","alignCenter","alignJustify","noWrap","gutterBottom","paragraph"]);var g=i(56723);const u=["align","className","component","gutterBottom","noWrap","paragraph","variant","variantMapping"],f=(0,d.Ay)("span",{name:"MuiTypography",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:i}=e;return[t.root,i.variant&&t[i.variant],"inherit"!==i.align&&t[`align${(0,m.A)(i.align)}`],i.noWrap&&t.noWrap,i.gutterBottom&&t.gutterBottom,i.paragraph&&t.paragraph]}})((e=>{let{theme:t,ownerState:i}=e;return(0,n.A)({margin:0},"inherit"===i.variant&&{font:"inherit"},"inherit"!==i.variant&&t.typography[i.variant],"inherit"!==i.align&&{textAlign:i.align},i.noWrap&&{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},i.gutterBottom&&{marginBottom:"0.35em"},i.paragraph&&{marginBottom:16})})),y={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",subtitle1:"h6",subtitle2:"h6",body1:"p",body2:"p",inherit:"p"},v={primary:"primary.main",textPrimary:"text.primary",secondary:"secondary.main",textSecondary:"text.secondary",error:"error.main"},b=o.forwardRef((function(e,t){const i=(0,c.A)({props:e,name:"MuiTypography"}),o=(e=>v[e]||e)(i.color),d=(0,l.A)((0,n.A)({},i,{color:o})),{align:p="inherit",className:h,component:b,gutterBottom:j=!1,noWrap:A=!1,paragraph:w=!1,variant:C="body1",variantMapping:_=y}=d,$=(0,r.A)(d,u),k=(0,n.A)({},d,{align:p,color:o,className:h,component:b,gutterBottom:j,noWrap:A,paragraph:w,variant:C,variantMapping:_}),z=b||(w?"p":_[C]||y[C])||"span",E=(e=>{const{align:t,gutterBottom:i,noWrap:r,paragraph:n,variant:o,classes:a}=e,l={root:["root",o,"inherit"!==e.align&&`align${(0,m.A)(t)}`,i&&"gutterBottom",r&&"noWrap",n&&"paragraph"]};return(0,s.A)(l,x,a)})(k);return(0,g.jsx)(f,(0,n.A)({as:z,ref:t,ownerState:k,className:(0,a.A)(E.root,h)},$))}))}}]);
//# sourceMappingURL=5439.d6d64cf9.chunk.js.map
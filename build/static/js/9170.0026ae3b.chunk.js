"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9170],{49170:(e,n,t)=>{t.r(n),t.d(n,{default:()=>f});var a=t(82483),r=t(93376),s=t(41190),l=t(45243),o=t(73607),i=t(34827),d=t(81557),c=t(68959),p=t(85270),h=t(56723);const u=s.Ay.div`
  display: flex;
  justify-content: flex-end;
  min-height: 34px;
`,x=s.Ay.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`,g=s.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: center;
  padding: 4px 6px 0;
`,j=s.Ay.span`
  align-self: center;
  padding: 6px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--brand) 12%, #fff);
  color: var(--brand);
  font-weight: 700;
  font-size: 13px;
`,m=s.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  input { width: 20px; height: 20px; accent-color: var(--brand); flex: none; }
`;function f(e){let{slug:n}=e;const t=(0,r.Zp)(),[s,f]=(0,a.useState)(null),[b,y]=(0,a.useState)(null),[_,v]=(0,a.useState)(""),[$,w]=(0,a.useState)(""),[k,C]=(0,a.useState)(!0),[S,A]=(0,a.useState)(""),[F,T]=(0,a.useState)("join"),[E,J]=(0,a.useState)(!1),[D,H]=(0,a.useState)(null),[U,P]=(0,a.useState)(null);(0,a.useEffect)((()=>{const e=l.Eq.get(n),a=new URLSearchParams(window.location.search).has("new");!e||a?l.FH.get(`/p/${n}/info`).then((e=>{f(e),y(e.restaurant.default_language)})).catch((e=>H({tone:"bad",text:e.message}))):t(`/c/${e}`,{replace:!0})}),[n,t]);const Q=(0,o.t)(b);if(!s)return(0,h.jsx)(i.YW,{children:D?(0,h.jsx)(i.B_,{children:(0,h.jsx)(i.$T,{$tone:"bad",children:D.text})}):(0,h.jsx)(i.y$,{})});const{restaurant:Z,program:z}=s,L="ar"===b,X=z&&z.design||{},q=z?(0,c._Y)((0,c.m)({design:X,brandColor:Z.main_color,needed:z.stamps_needed,rewardEn:z.reward_en,rewardAr:z.reward_ar}).colors):Z.main_color,B=z?L?z.reward_ar:z.reward_en:"",M=Z.languages&&String(Z.languages).includes("ar");return(0,h.jsx)(i.YW,{$brand:q,$rtl:L,children:(0,h.jsxs)(i.B_,{children:[(0,h.jsx)(u,{children:M&&(0,h.jsx)(x,{type:"button",onClick:()=>y(L?"en":"ar"),children:L?"English":"\u0639\u0631\u0628\u064a"})}),z?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(d.A,{restaurant:Z,design:X,stamps:z.signup_bonus||0,needed:z.stamps_needed,rewardEn:z.reward_en,rewardAr:z.reward_ar,lang:b}),(0,h.jsxs)(g,{children:[(0,h.jsx)(i.H1,{children:Q.joinTitle(Z.display_name)}),(0,h.jsx)(i.QX,{children:Q.joinPitch(z.stamps_needed,B)}),z.signup_bonus>0&&!z.cashier_only&&(0,h.jsxs)(j,{children:["\ud83c\udf81 ",Q.joinBonus(z.signup_bonus)]})]}),"join"===F&&z.cashier_only?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(i.$T,{$tone:"warn",role:"status",style:{textAlign:"center"},children:[(0,h.jsx)("b",{style:{display:"block",fontSize:16},children:Q.counterJoinTitle}),Q.counterJoinText]}),(0,h.jsxs)(i.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),J(!0),H(null);try{const e=await l.FH.post(`/p/${n}/otp`,{phone:$,lang:b});P(e.dev_code||null),T("code"),H({tone:"ok",text:Q.codeSent})}catch(t){H({tone:"unavailable"===t.code?"warn":"bad",text:"unavailable"===t.code?Q.askCounterLink:t.message})}finally{J(!1)}},children:[(0,h.jsx)("b",{children:Q.haveCardQ}),(0,h.jsxs)("div",{children:[(0,h.jsx)(i.JU,{htmlFor:"phone",children:Q.enterPhone}),(0,h.jsx)(i.pd,{id:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",dir:"ltr",value:$,onChange:e=>w(e.target.value),placeholder:"70 123 456"})]}),D&&(0,h.jsx)(i.$T,{$tone:D.tone,children:D.text}),(0,h.jsx)(i.$n,{type:"submit",$big:!0,disabled:E||$.replace(/\D/g,"").length<7,children:Q.sendCode})]})]}):"join"===F?(0,h.jsxs)(i.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),J(!0),H(null);try{const e=await l.FH.post(`/p/${n}/join`,{phone:$,name:_,offers_opt_in:k,lang:b});if(e.card_token)return l.Eq.set(n,e.card_token),void t(`/c/${e.card_token}`);if(e.exists&&e.can_verify){const e=await l.FH.post(`/p/${n}/otp`,{phone:$,lang:b});P(e.dev_code||null),T("code"),H({tone:"ok",text:Q.existsCode})}else H({tone:"warn",text:Q.existsAsk})}catch(a){"cashier_only"===a.code?(f({...s,program:{...z,cashier_only:!0}}),H(null)):H({tone:"bad",text:a.message})}finally{J(!1)}},children:[(0,h.jsxs)("div",{children:[(0,h.jsx)(i.JU,{htmlFor:"name",children:Q.yourName}),(0,h.jsx)(i.pd,{id:"name",autoComplete:"given-name",value:_,onChange:e=>v(e.target.value),placeholder:Q.namePlaceholder,maxLength:80})]}),(0,h.jsxs)("div",{children:[(0,h.jsx)(i.JU,{htmlFor:"phone",children:Q.enterPhone}),(0,h.jsx)(i.pd,{id:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",dir:"ltr",value:$,onChange:e=>w(e.target.value),placeholder:"70 123 456"})]}),(0,h.jsxs)(m,{children:[(0,h.jsx)("input",{type:"checkbox",checked:k,onChange:e=>C(e.target.checked)}),Q.offersJoin]}),D&&(0,h.jsx)(i.$T,{$tone:D.tone,children:D.text}),(0,h.jsx)(i.$n,{type:"submit",$big:!0,disabled:E||$.replace(/\D/g,"").length<7,children:Q.getCard}),(0,h.jsx)(i.QX,{$small:!0,style:{textAlign:"center"},children:Q.howItWorks})]}):(0,h.jsxs)(i.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),J(!0),H(null);try{const e=await l.FH.post(`/p/${n}/otp/verify`,{phone:$,code:S});l.Eq.set(n,e.card_token),t(`/c/${e.card_token}`)}catch(a){H({tone:"bad",text:a.message})}finally{J(!1)}},children:[(0,h.jsx)(i.JU,{htmlFor:"code",children:Q.enterCode}),(0,h.jsx)(i.pd,{id:"code",inputMode:"numeric",autoComplete:"one-time-code",dir:"ltr",maxLength:6,value:S,onChange:e=>A(e.target.value.replace(/\D/g,""))}),D&&(0,h.jsx)(i.$T,{$tone:D.tone,children:D.text}),U&&(0,h.jsx)(i.QX,{$small:!0,children:Q.devCode(U)}),(0,h.jsx)(i.$n,{type:"submit",$big:!0,disabled:E||6!==S.length,children:Q.open}),(0,h.jsx)(i.$n,{type:"button",$variant:"link",onClick:()=>{T("join"),A(""),H(null)},children:Q.otherNumber})]})]}):(0,h.jsx)(i.Zp,{children:(0,h.jsx)(i.QX,{children:L?"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0648\u0644\u0627\u0621 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629 \u062d\u0627\u0644\u064a\u064b\u0627.":"The loyalty card isn't open yet."})}),(0,h.jsx)(p.A,{contacts:s.contacts,lang:b,menuUrl:"/"})]})})}}}]);
//# sourceMappingURL=9170.0026ae3b.chunk.js.map
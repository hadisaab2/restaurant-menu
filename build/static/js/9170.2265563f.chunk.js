"use strict";(self.webpackChunkrestaurant_menu=self.webpackChunkrestaurant_menu||[]).push([[9170],{49170:(e,n,t)=>{t.r(n),t.d(n,{default:()=>f});var a=t(82483),r=t(93376),s=t(41190),l=t(45243),o=t(73607),i=t(34827),d=t(81557),c=t(68959),p=t(85270),u=t(56723);const x=s.Ay.div`
  display: flex;
  justify-content: flex-end;
  min-height: 34px;
`,h=s.Ay.button`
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
`,m=s.Ay.span`
  align-self: center;
  padding: 6px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--brand) 12%, #fff);
  color: var(--brand);
  font-weight: 700;
  font-size: 13px;
`,j=s.Ay.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  input { width: 20px; height: 20px; accent-color: var(--brand); flex: none; }
`;function f(e){let{slug:n}=e;const t=(0,r.Zp)(),[s,f]=(0,a.useState)(null),[b,y]=(0,a.useState)(null),[_,w]=(0,a.useState)(""),[v,$]=(0,a.useState)(""),[k,C]=(0,a.useState)(!0),[S,A]=(0,a.useState)(""),[F,E]=(0,a.useState)("join"),[H,T]=(0,a.useState)(!1),[U,D]=(0,a.useState)(null),[J,P]=(0,a.useState)(null);(0,a.useEffect)((()=>{const e=l.Eq.get(n),a=new URLSearchParams(window.location.search).has("new");!e||a?l.FH.get(`/p/${n}/info`).then((e=>{f(e),y(e.restaurant.default_language)})).catch((e=>D({tone:"bad",text:e.message}))):t(`/c/${e}`,{replace:!0})}),[n,t]);const Q=(0,o.t)(b);if(!s)return(0,u.jsx)(i.YW,{children:U?(0,u.jsx)(i.B_,{children:(0,u.jsx)(i.$T,{$tone:"bad",children:U.text})}):(0,u.jsx)(i.y$,{})});const{restaurant:X,program:Z}=s,q="ar"===b,z=Z&&Z.design||{},B=Z?(0,c._Y)((0,c.m)({design:z,brandColor:X.main_color,needed:Z.stamps_needed,rewardEn:Z.reward_en,rewardAr:Z.reward_ar}).colors):X.main_color,L=Z?q?Z.reward_ar:Z.reward_en:"",W=X.languages&&String(X.languages).includes("ar");return(0,u.jsx)(i.YW,{$brand:B,$rtl:q,children:(0,u.jsxs)(i.B_,{children:[(0,u.jsx)(x,{children:W&&(0,u.jsx)(h,{type:"button",onClick:()=>y(q?"en":"ar"),children:q?"English":"\u0639\u0631\u0628\u064a"})}),Z?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(d.A,{restaurant:X,design:z,stamps:Z.signup_bonus||0,needed:Z.stamps_needed,rewardEn:Z.reward_en,rewardAr:Z.reward_ar,lang:b}),(0,u.jsxs)(g,{children:[(0,u.jsx)(i.H1,{children:Q.joinTitle(X.display_name)}),(0,u.jsx)(i.QX,{children:Q.joinPitch(Z.stamps_needed,L)}),Z.signup_bonus>0&&(0,u.jsxs)(m,{children:["\ud83c\udf81 ",Q.joinBonus(Z.signup_bonus)]})]}),"join"===F?(0,u.jsxs)(i.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),T(!0),D(null);try{const e=await l.FH.post(`/p/${n}/join`,{phone:v,name:_,offers_opt_in:k,lang:b});if(e.card_token)return l.Eq.set(n,e.card_token),void t(`/c/${e.card_token}`);if(e.exists&&e.can_verify){const e=await l.FH.post(`/p/${n}/otp`,{phone:v,lang:b});P(e.dev_code||null),E("code"),D({tone:"ok",text:Q.existsCode})}else D({tone:"warn",text:Q.existsAsk})}catch(a){D({tone:"bad",text:a.message})}finally{T(!1)}},children:[(0,u.jsxs)("div",{children:[(0,u.jsx)(i.JU,{htmlFor:"name",children:Q.yourName}),(0,u.jsx)(i.pd,{id:"name",autoComplete:"given-name",value:_,onChange:e=>w(e.target.value),placeholder:Q.namePlaceholder,maxLength:80})]}),(0,u.jsxs)("div",{children:[(0,u.jsx)(i.JU,{htmlFor:"phone",children:Q.enterPhone}),(0,u.jsx)(i.pd,{id:"phone",type:"tel",inputMode:"tel",autoComplete:"tel",dir:"ltr",value:v,onChange:e=>$(e.target.value),placeholder:"70 123 456"})]}),(0,u.jsxs)(j,{children:[(0,u.jsx)("input",{type:"checkbox",checked:k,onChange:e=>C(e.target.checked)}),Q.offersJoin]}),U&&(0,u.jsx)(i.$T,{$tone:U.tone,children:U.text}),(0,u.jsx)(i.$n,{type:"submit",$big:!0,disabled:H||v.replace(/\D/g,"").length<7,children:Q.getCard}),(0,u.jsx)(i.QX,{$small:!0,style:{textAlign:"center"},children:Q.howItWorks})]}):(0,u.jsxs)(i.Zp,{as:"form",onSubmit:async e=>{e.preventDefault(),T(!0),D(null);try{const e=await l.FH.post(`/p/${n}/otp/verify`,{phone:v,code:S});l.Eq.set(n,e.card_token),t(`/c/${e.card_token}`)}catch(a){D({tone:"bad",text:a.message})}finally{T(!1)}},children:[(0,u.jsx)(i.JU,{htmlFor:"code",children:Q.enterCode}),(0,u.jsx)(i.pd,{id:"code",inputMode:"numeric",autoComplete:"one-time-code",dir:"ltr",maxLength:6,value:S,onChange:e=>A(e.target.value.replace(/\D/g,""))}),U&&(0,u.jsx)(i.$T,{$tone:U.tone,children:U.text}),J&&(0,u.jsx)(i.QX,{$small:!0,children:Q.devCode(J)}),(0,u.jsx)(i.$n,{type:"submit",$big:!0,disabled:H||6!==S.length,children:Q.open}),(0,u.jsx)(i.$n,{type:"button",$variant:"link",onClick:()=>{E("join"),A(""),D(null)},children:Q.otherNumber})]})]}):(0,u.jsx)(i.Zp,{children:(0,u.jsx)(i.QX,{children:q?"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0648\u0644\u0627\u0621 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629 \u062d\u0627\u0644\u064a\u064b\u0627.":"The loyalty card isn't open yet."})}),(0,u.jsx)(p.A,{contacts:s.contacts,lang:b,menuUrl:"/"})]})})}}}]);
//# sourceMappingURL=9170.2265563f.chunk.js.map
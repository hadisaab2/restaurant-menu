/**
 * /rewards: where the printed loyalty QR leads. A phone that already opened
 * its card goes straight to it. Otherwise the customer joins with name and
 * number and lands on their new card. A number that already has a card opens
 * only with a WhatsApp code (when sending is on) or a link from the counter.
 * When the owner made enrolment cashier-only, the join form is replaced by
 * "Ask at the counter to join"; members still ask for their code here.
 */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { api, savedCard } from "./api";
import { t } from "./i18n";
import { Button, Card, H1, Input, Label, Muted, Notice, Page, Spinner, Wrap } from "./ui";
import LoyaltyCard from "./LoyaltyCard";
import { pageAccent, resolveStyle } from "./cardThemes";
import Contacts from "./Contacts";

const TopBar = styled.div`
  display: flex;
  justify-content: flex-end;
  min-height: 34px;
`;
const LangBtn = styled.button`
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
`;
const Pitch = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: center;
  padding: 4px 6px 0;
`;
const Bonus = styled.span`
  align-self: center;
  padding: 6px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--brand) 12%, #fff);
  color: var(--brand);
  font-weight: 700;
  font-size: 13px;
`;
const Check = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  input { width: 20px; height: 20px; accent-color: var(--brand); flex: none; }
`;

export default function MyRewardsPage({ slug }) {
  const navigate = useNavigate();
  const [info, setInfo] = useState(null);
  const [lang, setLang] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [offers, setOffers] = useState(true);
  const [code, setCode] = useState("");
  const [step, setStep] = useState("join");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [devCode, setDevCode] = useState(null);

  useEffect(() => {
    const saved = savedCard.get(slug);
    const fresh = new URLSearchParams(window.location.search).has("new");
    if (saved && !fresh) {
      navigate(`/c/${saved}`, { replace: true });
      return;
    }
    api
      .get(`/p/${slug}/info`)
      .then((d) => {
        setInfo(d);
        setLang(d.restaurant.default_language);
      })
      .catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, [slug, navigate]);

  const L = t(lang);
  if (!info) return <Page>{msg ? <Wrap><Notice $tone="bad">{msg.text}</Notice></Wrap> : <Spinner />}</Page>;

  const { restaurant, program } = info;
  const ar = lang === "ar";
  const design = (program && program.design) || {};
  const brand = program
    ? pageAccent(resolveStyle({ design, brandColor: restaurant.main_color, needed: program.stamps_needed, rewardEn: program.reward_en, rewardAr: program.reward_ar }).colors)
    : restaurant.main_color;
  const reward = program ? (ar ? program.reward_ar : program.reward_en) : "";
  const canSwitch = restaurant.languages && String(restaurant.languages).includes("ar");

  const join = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await api.post(`/p/${slug}/join`, { phone, name, offers_opt_in: offers, lang });
      if (r.card_token) {
        savedCard.set(slug, r.card_token);
        navigate(`/c/${r.card_token}`);
        return;
      }
      if (r.exists && r.can_verify) {
        const o = await api.post(`/p/${slug}/otp`, { phone, lang });
        setDevCode(o.dev_code || null);
        setStep("code");
        setMsg({ tone: "ok", text: L.existsCode });
      } else {
        setMsg({ tone: "warn", text: L.existsAsk });
      }
    } catch (err) {
      if (err.code === "cashier_only") {
        // The owner switched to cashier-only while this page was open.
        setInfo({ ...info, program: { ...program, cashier_only: true } });
        setMsg(null);
      } else setMsg({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  // Cashier-only programs: a member asks for a WhatsApp code with just the number.
  // The answer is the same whether or not the number has a card.
  const requestCode = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const o = await api.post(`/p/${slug}/otp`, { phone, lang });
      setDevCode(o.dev_code || null);
      setStep("code");
      setMsg({ tone: "ok", text: L.codeSent });
    } catch (err) {
      setMsg({ tone: err.code === "unavailable" ? "warn" : "bad", text: err.code === "unavailable" ? L.askCounterLink : err.message });
    } finally {
      setBusy(false);
    }
  };

  const verify = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await api.post(`/p/${slug}/otp/verify`, { phone, code });
      savedCard.set(slug, r.card_token);
      navigate(`/c/${r.card_token}`);
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page $brand={brand} $rtl={ar}>
      <Wrap>
        <TopBar>{canSwitch && <LangBtn type="button" onClick={() => setLang(ar ? "en" : "ar")}>{ar ? "English" : "عربي"}</LangBtn>}</TopBar>

        {!program ? (
          <Card><Muted>{ar ? "بطاقة الولاء غير متاحة حاليًا." : "The loyalty card isn't open yet."}</Muted></Card>
        ) : (
          <>
            <LoyaltyCard restaurant={restaurant} design={design} stamps={program.signup_bonus || 0} needed={program.stamps_needed} rewardEn={program.reward_en} rewardAr={program.reward_ar} lang={lang} />
            <Pitch>
              <H1>{L.joinTitle(restaurant.display_name)}</H1>
              <Muted>{L.joinPitch(program.stamps_needed, reward)}</Muted>
              {program.signup_bonus > 0 && !program.cashier_only && <Bonus>🎁 {L.joinBonus(program.signup_bonus)}</Bonus>}
            </Pitch>

            {step === "join" && program.cashier_only ? (
              <>
                <Notice $tone="warn" role="status" style={{ textAlign: "center" }}>
                  <b style={{ display: "block", fontSize: 16 }}>{L.counterJoinTitle}</b>
                  {L.counterJoinText}
                </Notice>
                <Card as="form" onSubmit={requestCode}>
                  <b>{L.haveCardQ}</b>
                  <div>
                    <Label htmlFor="phone">{L.enterPhone}</Label>
                    <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="70 123 456" />
                  </div>
                  {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
                  <Button type="submit" $big disabled={busy || phone.replace(/\D/g, "").length < 7}>{L.sendCode}</Button>
                </Card>
              </>
            ) : step === "join" ? (
              <Card as="form" onSubmit={join}>
                <div>
                  <Label htmlFor="name">{L.yourName}</Label>
                  <Input id="name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={L.namePlaceholder} maxLength={80} />
                </div>
                <div>
                  <Label htmlFor="phone">{L.enterPhone}</Label>
                  <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="70 123 456" />
                </div>
                <Check>
                  <input type="checkbox" checked={offers} onChange={(e) => setOffers(e.target.checked)} />
                  {L.offersJoin}
                </Check>
                {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
                <Button type="submit" $big disabled={busy || phone.replace(/\D/g, "").length < 7}>{L.getCard}</Button>
                <Muted $small style={{ textAlign: "center" }}>{L.howItWorks}</Muted>
              </Card>
            ) : (
              <Card as="form" onSubmit={verify}>
                <Label htmlFor="code">{L.enterCode}</Label>
                <Input id="code" inputMode="numeric" autoComplete="one-time-code" dir="ltr" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
                {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
                {devCode && <Muted $small>{L.devCode(devCode)}</Muted>}
                <Button type="submit" $big disabled={busy || code.length !== 6}>{L.open}</Button>
                <Button type="button" $variant="link" onClick={() => { setStep("join"); setCode(""); setMsg(null); }}>{L.otherNumber}</Button>
              </Card>
            )}
          </>
        )}

        <Contacts contacts={info.contacts} lang={lang} menuUrl="/" />
      </Wrap>
    </Page>
  );
}

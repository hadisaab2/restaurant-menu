/**
 * /rewards: a customer who lost their card link types their phone, gets a
 * one-time code on WhatsApp, and lands on their card. Never used at the counter.
 */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "./api";
import { t } from "./i18n";
import { Brand, Button, Card, H1, Input, Label, Muted, Notice, Page, Spinner, Wrap } from "./ui";

export default function MyRewardsPage({ slug }) {
  const navigate = useNavigate();
  const [info, setInfo] = useState(null);
  const [lang, setLang] = useState(null);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState("phone");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [devCode, setDevCode] = useState(null);

  useEffect(() => {
    api
      .get(`/p/${slug}/info`)
      .then((d) => {
        setInfo(d);
        setLang(d.restaurant.default_language);
      })
      .catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, [slug]);

  const L = t(lang);
  if (!info) return <Page>{msg ? <Wrap><Notice $tone="bad">{msg.text}</Notice></Wrap> : <Spinner />}</Page>;

  const request = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await api.post(`/p/${slug}/otp`, { phone, lang });
      setDevCode(r.dev_code || null);
      setStep("code");
      setMsg({ tone: "ok", text: L.codeSent });
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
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
      navigate(`/c/${r.card_token}`);
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page $brand={info.restaurant.main_color} $rtl={lang === "ar"}>
      <Wrap>
        <Brand restaurant={info.restaurant} lang={lang} onLang={() => setLang(lang === "ar" ? "en" : "ar")} />
        <Card as="form" onSubmit={step === "phone" ? request : verify}>
          <H1>{L.myRewards}</H1>
          <Label htmlFor="phone">{L.enterPhone}</Label>
          <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={step === "code"} placeholder="70 123 456" />
          {step === "code" && (
            <>
              <Label htmlFor="code">{L.enterCode}</Label>
              <Input id="code" inputMode="numeric" autoComplete="one-time-code" dir="ltr" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
            </>
          )}
          {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
          {devCode && <Muted $small>{L.devCode(devCode)}</Muted>}
          <Button type="submit" $big disabled={busy || (step === "phone" ? phone.replace(/\D/g, "").length < 7 : code.length !== 6)}>
            {step === "phone" ? L.sendCode : L.open}
          </Button>
        </Card>
      </Wrap>
    </Page>
  );
}

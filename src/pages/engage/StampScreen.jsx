/**
 * The counter's stamp screen: type the phone on a big keypad → see the card
 * → "+1 stamp" (or "Redeem"). A new number needs a second tap (catches typos)
 * and one spoken yes/no about offers. Every tap carries a fresh action key so
 * a double tap is counted once.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { api, actionKey, openWhatsApp } from "./api";
import { Button, Card, H1, H2, Input, Label, Muted, Notice, Pill, Row } from "./ui";

const Pad = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;
const Key = styled.button`
  min-height: 58px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: #fff;
  font-size: 24px;
  font-weight: 700;
  cursor: pointer;
  &:active { background: var(--soft); }
`;
const PhoneDisplay = styled.div`
  font-size: 30px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-align: center;
  font-variant-numeric: tabular-nums;
  min-height: 40px;
  direction: ltr;
`;
const StampDots = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  span {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px solid var(--brand);
  }
  span.on { background: var(--brand); }
`;

const LOOKUP_AT = 8; // Lebanese numbers: 8 digits (7 for some old 03 numbers)

const format = (d) => (d.length > 2 ? `${d.slice(0, 2)} ${d.slice(2, 5)}${d.length > 5 ? ` ${d.slice(5)}` : ""}` : d);

export function Keypad({ value, onChange, max = 8 }) {
  const press = (k) => {
    if (k === "⌫") onChange(value.slice(0, -1));
    else if (k === "C") onChange("");
    else if (value.length < max) onChange(value + k);
  };
  return (
    <Pad>
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((k) => (
        <Key key={k} type="button" onClick={() => press(k)} aria-label={k === "⌫" ? "Delete" : k === "C" ? "Clear" : k}>
          {k}
        </Key>
      ))}
    </Pad>
  );
}

export default function StampScreen({ token, program }) {
  const [digits, setDigits] = useState("");
  const [card, setCard] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [done, setDone] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [name, setName] = useState("");
  const [offers, setOffers] = useState(null);
  const [amount, setAmount] = useState("");
  const lookedUp = useRef("");
  const minAmount = program && program.min_amount ? Number(program.min_amount) : null;

  const reset = () => {
    setDigits("");
    setCard(null);
    setMsg(null);
    setDone(null);
    setConfirming(false);
    setName("");
    setOffers(null);
    setAmount("");
    lookedUp.current = "";
  };

  useEffect(() => {
    setDone(null);
    setConfirming(false);
    if (digits.length < 7) {
      setCard(null);
      lookedUp.current = "";
      return;
    }
    if (digits.length < LOOKUP_AT && !(digits.length === 7 && digits.startsWith("3"))) return;
    if (lookedUp.current === digits) return;
    lookedUp.current = digits;
    setMsg(null);
    api
      .get("/staff/customers/lookup", { token, params: { phone: digits } })
      .then((r) => lookedUp.current === digits && setCard(r))
      .catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, [digits, token]);

  const stamp = async () => {
    if (card && card.is_new && !confirming) {
      setConfirming(true);
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      const r = await api.post(
        "/staff/stamps",
        { phone: digits, name: name || undefined, offers_opt_in: offers === true, confirm_new: Boolean(card && card.is_new), amount: amount || undefined, idempotency_key: actionKey() },
        { token }
      );
      setDone(r);
      setCard({ is_new: false, customer: r.customer });
      setConfirming(false);
    } catch (e) {
      if (e.data && e.data.customer) setCard({ is_new: false, customer: e.data.customer });
      setMsg({ tone: e.code === "daily_limit" || e.code === "too_soon" ? "warn" : "bad", text: e.message });
    } finally {
      setBusy(false);
    }
  };

  const redeem = async (reward) => {
    setBusy(true);
    setMsg(null);
    try {
      await api.post(`/staff/rewards/${reward.id}/redeem`, { idempotency_key: actionKey() }, { token });
      setMsg({ tone: "ok", text: `Redeemed: ${reward.reward_en}. Give it to the customer now.` });
      const r = await api.get("/staff/customers/lookup", { token, params: { phone: digits } });
      setCard(r);
      setDone(null);
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    } finally {
      setBusy(false);
    }
  };

  const sendCard = async () => {
    try {
      const r = await api.post(`/staff/customers/${card.customer.id}/card-link`, {}, { token });
      openWhatsApp(r.whatsapp_link);
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    }
  };

  const c = card && card.customer;
  const needed = (c && c.needed) || (program && program.stamps_needed) || 8;
  const dots = useMemo(() => Array.from({ length: needed }, (_, i) => i < ((c && c.stamps) || 0)), [needed, c]);
  const newNeedsAnswer = card && card.is_new && offers === null;

  return (
    <>
      <Card>
        <Label>Customer phone</Label>
        <PhoneDisplay aria-live="polite">{digits ? `+961 ${format(digits)}` : <Muted>+961 …</Muted>}</PhoneDisplay>
        <Keypad value={digits} onChange={setDigits} />
      </Card>

      {card && card.is_new && !done && (
        <Card>
          <Row $between>
            <H2>New customer</H2>
            <Pill $tone="warn">Not on the card yet</Pill>
          </Row>
          <Label htmlFor="cname">Name (optional)</Label>
          <Input id="cname" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
          <Label>Ask: "Can we send you offers on WhatsApp?"</Label>
          <Row>
            <Button type="button" $block $variant={offers === true ? undefined : "ghost"} onClick={() => setOffers(true)}>Yes</Button>
            <Button type="button" $block $variant={offers === false ? undefined : "ghost"} onClick={() => setOffers(false)}>No</Button>
          </Row>
        </Card>
      )}

      {c && !card.is_new && (
        <Card>
          <Row $between>
            <H2>{c.name || "Customer"}</H2>
            <Muted $small>{c.visits} visit{c.visits === 1 ? "" : "s"}</Muted>
          </Row>
          <StampDots>{dots.map((on, i) => <span key={i} className={on ? "on" : ""} />)}</StampDots>
          <strong>{c.stamps} / {needed} stamps</strong>
          {c.last_visit_at && <Muted $small>Last visit {new Date(c.last_visit_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</Muted>}
          {c.rewards && c.rewards.map((r) => (
            <Button key={r.id} $big $variant="ok" disabled={busy} onClick={() => redeem(r)}>🎁 Redeem {r.reward_en}</Button>
          ))}
          <Button type="button" $variant="ghost" onClick={sendCard}>Send card link on WhatsApp</Button>
        </Card>
      )}

      {minAmount && card && !done && (
        <Card>
          <Label htmlFor="amount">Bill amount (a stamp needs at least {minAmount})</Label>
          <Input id="amount" type="number" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Card>
      )}

      {confirming && (
        <Notice $tone="warn">Is this number right? <strong dir="ltr">+961 {format(digits)}</strong> — tap again to add them.</Notice>
      )}
      {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}

      {card && !done && (
        <Button $big $block disabled={busy || newNeedsAnswer || (minAmount && !amount)} onClick={stamp}>
          {card.is_new ? (confirming ? "Yes, add customer + 1 stamp" : "Add customer + 1 stamp") : "+1 stamp"}
        </Button>
      )}

      {done && (
        <Card>
          <Notice $tone="ok">
            <H1 as="div">{done.reward_issued ? "🎉 Reward unlocked!" : done.duplicate ? "Already stamped" : "✓ Stamp added"}</H1>
            <div>{done.customer.stamps} / {needed} stamps{done.joined ? " · new member" : ""}</div>
          </Notice>
          {done.queued ? (
            <Muted>Receipt sent to WhatsApp automatically.</Muted>
          ) : (
            done.receipt_link && <Button $variant="whatsapp" $big onClick={() => openWhatsApp(done.receipt_link)}>Send receipt on WhatsApp</Button>
          )}
          <Button $variant="ghost" $big onClick={reset}>Next customer</Button>
        </Card>
      )}
    </>
  );
}

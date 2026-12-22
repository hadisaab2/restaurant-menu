/**
 * /c/<token>: the customer's loyalty card (the private link replaces a Wallet
 * pass). The card in the restaurant's chosen design, rewards ready to use,
 * member code for the counter, recent visits, the restaurant's menu and social
 * links, and card settings (offers on/off, delete my card).
 */
import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { FaGift } from "react-icons/fa6";
import { api, savedCard } from "./api";
import { t, formatDate } from "./i18n";
import { Button, Card, H2, Muted, Notice, Page, Row, Spinner, Wrap } from "./ui";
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

const rise = keyframes`from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; }`;
const Ticket = styled.section`
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 18px;
  background: #fff;
  border: 2px dashed var(--brand);
  animation: ${rise} 0.4s ease both;
  @media (prefers-reduced-motion: reduce) { animation: none; }
  &::before, &::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 18px;
    height: 18px;
    margin-top: -9px;
    border-radius: 50%;
    background: var(--soft);
    border: 2px dashed var(--brand);
  }
  &::before { left: -11px; clip-path: inset(0 0 0 50%); }
  &::after { right: -11px; clip-path: inset(0 50% 0 0); }
`;
const GiftTile = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: var(--brand);
  color: #fff;
  display: grid;
  place-items: center;
  svg { width: 24px; height: 24px; }
`;
const TicketTitle = styled.div`
  font-size: 18px;
  font-weight: 800;
  line-height: 1.2;
`;
const Code = styled.div`
  font-size: 32px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-align: center;
  font-variant-numeric: tabular-nums;
  padding: 4px 0;
`;
const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;
const Chip = styled.span`
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--soft);
  border: 1px solid var(--line);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;
const Progress = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 2px 4px 0;
`;
const ProgressTop = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: var(--muted);
  strong { font-size: 15px; color: var(--ink); font-variant-numeric: tabular-nums; }
`;
const Track = styled.div`
  height: 8px;
  border-radius: 999px;
  background: var(--line);
  overflow: hidden;
  i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--brand);
    transition: width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`;
const Toggle = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  input { width: 22px; height: 22px; accent-color: var(--brand); flex: none; }
`;
const Details = styled.details`
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 4px 18px;
  summary {
    cursor: pointer;
    padding: 12px 0;
    font-weight: 700;
    font-size: 15px;
    list-style-position: inside;
  }
  > div { display: flex; flex-direction: column; gap: 10px; padding: 4px 0 16px; }
`;

/** Animate the newest stamp only when the count went up since the last visit to this page. */
const seenKey = (id) => `menugic_card_seen_${id}`;
const grewSinceLastVisit = (id, stamps) => {
  try {
    const before = Number(localStorage.getItem(seenKey(id)) || -1);
    localStorage.setItem(seenKey(id), String(stamps));
    return before >= 0 && stamps > before;
  } catch (e) {
    return false;
  }
};

export default function CardPage() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState(null);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [animate, setAnimate] = useState(false);

  const load = useCallback(async () => {
    try {
      const d = await api.get(`/p/cards/${token}`);
      setData(d);
      setLang((l) => l || d.restaurant.default_language);
      savedCard.set(d.restaurant.name, token);
      setAnimate(grewSinceLastVisit(d.card.id, d.card.stamps));
    } catch (e) {
      setError(e);
    }
  }, [token]);
  useEffect(() => {
    load();
  }, [load]);

  const L = t(lang);
  if (deleted) return <Page><Wrap><Card><Muted>{L.deleted}</Muted></Card></Wrap></Page>;
  if (error && !data) return <Page><Wrap><Card><Muted>{error.status === 404 ? L.notFound : error.message}</Muted></Card></Wrap></Page>;
  if (!data) return <Page><Spinner /></Page>;

  const { restaurant, card } = data;
  const design = data.design || {};
  const needed = card.needed || 8;
  const look = resolveStyle({ design, brandColor: restaurant.main_color, needed, rewardEn: card.reward_en, rewardAr: card.reward_ar });
  const brand = pageAccent(look.colors);
  const ar = lang === "ar";
  const reward = ar ? card.reward_ar : card.reward_en;
  const left = Math.max(needed - card.stamps, 0);
  const canSwitch = restaurant.languages && String(restaurant.languages).includes("ar");

  const setOffers = async (value) => {
    setSaving(true);
    setNote(null);
    try {
      await api.patch(`/p/cards/${token}`, { offers_opt_in: value });
      setData({ ...data, card: { ...card, offers_opt_in: value } });
      setNote({ tone: "ok", text: L.saved });
    } catch (e) {
      setNote({ tone: "bad", text: e.message });
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    try {
      await api.del(`/p/cards/${token}`);
      savedCard.clear(restaurant.name);
      setDeleted(true);
    } catch (e) {
      setNote({ tone: "bad", text: e.message });
    }
  };

  return (
    <Page $brand={brand} $rtl={ar}>
      <Wrap>
        <TopBar>{canSwitch && <LangBtn type="button" onClick={() => setLang(ar ? "en" : "ar")}>{ar ? "English" : "عربي"}</LangBtn>}</TopBar>

        <LoyaltyCard
          restaurant={restaurant}
          design={design}
          stamps={card.stamps}
          needed={needed}
          holder={card.name}
          code={card.member_code}
          rewardEn={card.reward_en}
          rewardAr={card.reward_ar}
          lang={lang}
          animateLast={animate}
          labels={{ aria: L.stampsOf(card.stamps, needed) }}
        />

        <Progress>
          <ProgressTop>
            <strong>{L.stampsOf(card.stamps, needed)}</strong>
            {reward && <span>{L.toGo(left, reward)}</span>}
          </ProgressTop>
          <Track role="progressbar" aria-valuemin={0} aria-valuemax={needed} aria-valuenow={card.stamps}>
            <i style={{ width: `${Math.min(100, (card.stamps / needed) * 100)}%` }} />
          </Track>
        </Progress>

        {card.rewards.map((r) => (
          <Ticket key={r.id}>
            <GiftTile><FaGift aria-hidden /></GiftTile>
            <div>
              <Muted $small>{L.rewardReady}</Muted>
              <TicketTitle>{ar ? r.reward_ar : r.reward_en}</TicketTitle>
              <Muted $small>
                {L.showAtCounter}
                {r.expires_at ? ` · ${L.expires(formatDate(r.expires_at, lang, { day: "numeric", month: "short", year: "numeric" }))}` : ""}
              </Muted>
            </div>
          </Ticket>
        ))}

        <Card>
          <Row $between>
            <H2>{L.memberCode}</H2>
            <Muted $small dir="ltr">{card.phone}</Muted>
          </Row>
          <Code dir="ltr">{card.member_code}</Code>
          <Muted $small style={{ textAlign: "center" }}>{L.memberHelp}</Muted>
        </Card>

        <Card>
          <H2>{L.recentVisits}</H2>
          {card.recent_visits.length ? (
            <Chips>
              {card.recent_visits.map((v) => <Chip key={v}>{formatDate(v, lang, { weekday: "short", day: "numeric", month: "short" })}</Chip>)}
            </Chips>
          ) : (
            <Muted>{L.noVisits}</Muted>
          )}
        </Card>

        <Details>
          <summary>{L.cardSettings}</summary>
          <div>
            <Toggle>
              <input type="checkbox" checked={card.offers_opt_in} disabled={saving} onChange={(e) => setOffers(e.target.checked)} />
              {L.offersLabel}
            </Toggle>
            <Muted $small>{L.offersHelp}</Muted>
            {note && <Notice $tone={note.tone}>{note.text}</Notice>}
            {!confirmDelete ? (
              <Button $variant="ghost" onClick={() => setConfirmDelete(true)}>{L.deleteCard}</Button>
            ) : (
              <Notice $tone="bad">
                <div style={{ marginBottom: 10 }}>{L.deleteConfirm}</div>
                <Row $wrap>
                  <Button $variant="danger" onClick={remove}>{L.deleteYes}</Button>
                  <Button $variant="ghost" onClick={() => setConfirmDelete(false)}>{L.cancel}</Button>
                </Row>
              </Notice>
            )}
          </div>
        </Details>

        <Contacts contacts={data.contacts} lang={lang} menuUrl="/" />
      </Wrap>
    </Page>
  );
}

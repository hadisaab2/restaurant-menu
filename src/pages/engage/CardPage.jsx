/**
 * /c/<token>: the customer's loyalty card (the private link replaces a Wallet
 * pass). Stamp grid, reward, member code for the counter, recent visits,
 * offers on/off, and "delete my card".
 */
import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { api } from "./api";
import { t, formatDate } from "./i18n";
import { Brand, Button, Card, H1, H2, Muted, Notice, Page, Row, Spinner, Wrap } from "./ui";

const Stamps = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 6px 0;
`;
const Stamp = styled.div`
  width: 52px;
  height: 52px;
  flex: none;
  border-radius: 50%;
  border: 2px ${(p) => (p.$on ? "solid" : "dashed")} ${(p) => (p.$on ? "var(--brand)" : "#c9ced6")};
  background: ${(p) => (p.$on ? "var(--brand)" : "transparent")};
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 20px;
  font-weight: 800;
`;
const Code = styled.div`
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-align: center;
  font-variant-numeric: tabular-nums;
  padding: 8px 0;
`;
const RewardBox = styled(Card)`
  border: 2px solid var(--brand);
  text-align: center;
  align-items: center;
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

export default function CardPage() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState(null);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const load = useCallback(async () => {
    try {
      const d = await api.get(`/p/cards/${token}`);
      setData(d);
      setLang((l) => l || d.restaurant.default_language);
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
  const needed = card.needed || 8;
  const reward = lang === "ar" ? card.reward_ar : card.reward_en;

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
      setDeleted(true);
    } catch (e) {
      setNote({ tone: "bad", text: e.message });
    }
  };

  return (
    <Page $brand={restaurant.main_color} $rtl={lang === "ar"}>
      <Wrap>
        <Brand restaurant={restaurant} lang={lang} onLang={() => setLang(lang === "ar" ? "en" : "ar")} />

        {card.rewards.length > 0 && (
          <RewardBox>
            <Muted>{L.rewardReady}</Muted>
            <H1>🎁 {lang === "ar" ? card.rewards[0].reward_ar : card.rewards[0].reward_en}</H1>
            <Muted>{L.showAtCounter}</Muted>
          </RewardBox>
        )}

        <Card>
          <Row $between>
            <H2>{L.yourCard}</H2>
            {card.name && <Muted>{card.name}</Muted>}
          </Row>
          <Stamps $n={needed} role="img" aria-label={L.stampsOf(card.stamps, needed)}>
            {Array.from({ length: needed }, (_, i) => (
              <Stamp key={i} $on={i < card.stamps}>{i < card.stamps ? "✓" : ""}</Stamp>
            ))}
          </Stamps>
          <strong>{L.stampsOf(card.stamps, needed)}</strong>
          {reward && <Muted>{L.toGo(Math.max(needed - card.stamps, 0), reward)}</Muted>}
        </Card>

        <Card>
          <Muted>{L.memberCode}</Muted>
          <Code>{card.member_code}</Code>
          <Muted $small dir="ltr" style={{ textAlign: "center" }}>{card.phone}</Muted>
        </Card>

        <Card>
          <H2>{L.recentVisits}</H2>
          {card.recent_visits.length ? (
            card.recent_visits.map((v) => <Muted key={v}>{formatDate(v, lang, { weekday: "short", day: "numeric", month: "short" })}</Muted>)
          ) : (
            <Muted>{L.noVisits}</Muted>
          )}
        </Card>

        <Card>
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
        </Card>
      </Wrap>
    </Page>
  );
}

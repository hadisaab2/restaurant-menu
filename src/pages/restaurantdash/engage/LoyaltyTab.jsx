/**
 * Owner dashboard → Loyalty card. Overview (numbers, trend, alerts, best
 * customers, live activity), Customers (progress, history, corrections), Card
 * design, QR codes, Rules and Staff. Talks to /public/engage with the owner's
 * login; built on the same kit as Reports so the dashboard looks like one app.
 */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import {
  FiActivity, FiAlertTriangle, FiArrowLeft, FiAward, FiExternalLink, FiGift, FiGrid, FiHeart, FiLayout, FiMessageCircle, FiRepeat,
  FiRotateCcw, FiSearch, FiSettings, FiStar, FiUserPlus, FiUsers, FiEdit3, FiShield, FiZap,
} from "react-icons/fi";
import { api, ownerToken } from "../../engage/api";
import { getCookie } from "../../../utilities/manageCookies";
import LoyaltyCard from "../../engage/LoyaltyCard";
import QrStudio, { siteOrigin } from "../../engage/QrStudio";
import CardDesign from "./CardDesign";
import {
  Section, Hero, HeroLabel, HeroValue, Kpi, KpiGrid, Split, Card, CardHead, Tabs, TabBtn, Avatar, Meter, ChartTip, DataTable,
  Button, Input, Label, Muted, Notice, Pill, Row, Select, Spinner, useDebounced,
} from "../kit";

// ───────────── helpers ─────────────
const TZ = "Asia/Beirut";
const when = (d) => (d ? new Date(d).toLocaleString("en-GB", { timeZone: TZ, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
const ago = (d) => {
  if (!d) return "—";
  const s = Math.round((Date.now() - new Date(d)) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 7 * 86400) return `${Math.floor(s / 86400)} d ago`;
  return when(d);
};
const dayLabel = (k) => {
  const [, m, d] = k.split("-").map(Number);
  return `${d} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]}`;
};

/** Ledger entry types: label, colour, icon and a sentence for the feed. */
const TYPE = {
  SIGNUP_BONUS: { label: "Joined", tone: "#14b8a6", Icon: FiUserPlus, verb: "joined the card" },
  STAMP: { label: "Stamp", tone: "#5b5bf0", Icon: FiStar, verb: "got a stamp" },
  REWARD_ISSUED: { label: "Reward unlocked", tone: "#f59e0b", Icon: FiGift, verb: "unlocked a reward" },
  REDEEM: { label: "Reward used", tone: "#ec4899", Icon: FiAward, verb: "used a reward" },
  REVERSAL: { label: "Reversal", tone: "#ef4444", Icon: FiRotateCcw, verb: "had an entry reversed" },
  ADJUSTMENT: { label: "Correction", tone: "#8b5cf6", Icon: FiEdit3, verb: "had a correction" },
};
const TypeChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  background: ${(p) => `color-mix(in srgb, ${p.$c} 12%, #fff)`};
  color: ${(p) => p.$c};
  svg { width: 12px; height: 12px; }
`;
const Chip = ({ type, delta }) => {
  const t = TYPE[type] || { label: type, tone: "#64748b", Icon: FiActivity };
  return <TypeChip $c={t.tone}><t.Icon aria-hidden />{t.label}{delta ? ` ${delta > 0 ? "+" : ""}${delta}` : ""}</TypeChip>;
};

const slugOf = () => {
  try {
    return JSON.parse(getCookie("userInfo") || "{}").restaurant_name || null;
  } catch (e) {
    return null;
  }
};

// ───────────── layout bits ─────────────
const HeroTop = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(240px, 340px);
  gap: 22px;
  align-items: center;
  @media (max-width: 820px) { grid-template-columns: 1fr; }
`;
const HeroSub = styled.div`
  font-size: 14px;
  color: rgba(226, 232, 240, 0.82);
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 6px;
  b { color: #fff; }
`;
const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  a {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 14px;
    border-radius: 11px;
    font-size: 13.5px;
    font-weight: 700;
    text-decoration: none;
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.16);
    transition: background-color 0.15s ease;
  }
  a:hover { background: rgba(255, 255, 255, 0.18); }
  a.primary { background: #fff; color: #111827; border-color: #fff; }
  svg { width: 14px; height: 14px; }
`;
const StatusDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: ${(p) => (p.$on ? "rgba(52, 211, 153, 0.16)" : "rgba(248, 113, 113, 0.18)")};
  color: ${(p) => (p.$on ? "#6ee7b7" : "#fca5a5")};
  i { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
`;
const Feed = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
`;
const FeedItem = styled.li`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 11px 2px;
  border-bottom: 1px solid #f0f1f5;
  &:last-child { border-bottom: 0; }
  p { margin: 0; font-size: 14px; line-height: 1.35; min-width: 0; }
  p button { all: unset; cursor: pointer; font-weight: 700; color: var(--ink); }
  p button:hover { text-decoration: underline; }
  small { display: block; font-size: 12px; color: var(--muted); margin-top: 2px; }
  time { font-size: 12px; color: var(--muted); white-space: nowrap; }
`;
const TopList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const TopRow = styled.button`
  all: unset;
  cursor: pointer;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  border-radius: 12px;
  padding: 6px;
  margin: -6px;
  &:hover { background: #f6f7fb; }
  b { font-size: 14px; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  small { font-size: 12px; color: var(--muted); }
  em { font-style: normal; font-weight: 800; font-size: 15px; font-variant-numeric: tabular-nums; }
`;
const AlertRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  font-size: 14px;
  svg { color: #ea580c; flex: none; }
`;
const SearchBox = styled.label`
  position: relative;
  flex: 1;
  max-width: 360px;
  min-width: 200px;
  svg { position: absolute; inset-inline-start: 13px; top: 50%; transform: translateY(-50%); color: #94a3b8; }
  input { padding-inline-start: 38px; }
`;
const Timeline = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  &::before { content: ""; position: absolute; inset-inline-start: 15px; top: 8px; bottom: 8px; width: 2px; background: #eef0f4; }
  li {
    position: relative;
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    padding: 9px 0;
  }
  li > i {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    z-index: 1;
    svg { width: 14px; height: 14px; }
  }
  li p { margin: 0; font-size: 14px; }
  li small { display: block; color: var(--muted); font-size: 12px; }
  li.reversed p { text-decoration: line-through; opacity: 0.6; }
`;
const StatRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
  div { padding: 12px 14px; border-radius: 14px; background: #f6f7fb; }
  small { display: block; font-size: 12px; color: var(--muted); font-weight: 600; }
  b { font-size: 22px; font-weight: 800; font-variant-numeric: tabular-nums; }
`;
const RuleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`;
const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  small { color: var(--muted); font-size: 12px; line-height: 1.4; }
`;
const Summary = styled.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px 18px;
  border-radius: 16px;
  background: linear-gradient(135deg, #eef2ff 0%, #f0fdfa 100%);
  border: 1px solid #e0e7ff;
  font-size: 15px;
  line-height: 1.55;
  svg { flex: none; width: 22px; height: 22px; color: var(--accent); margin-top: 2px; }
  b { color: #1e1b4b; }
`;
const Switch = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid #e9ebf1;
  cursor: pointer;
  div b { display: block; font-size: 14px; }
  div small { color: var(--muted); font-size: 12.5px; }
  input { appearance: none; width: 42px; height: 24px; border-radius: 999px; background: #d1d5db; position: relative; cursor: pointer; flex: none; transition: background-color 0.2s ease; }
  input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform 0.2s ease; }
  input:checked { background: var(--accent); }
  input:checked::after { transform: translateX(18px); }
`;

// ───────────── Overview ─────────────
function Overview({ program, restaurant, onOpenCustomer, onTab }) {
  const [days, setDays] = useState(30);
  const [o, setO] = useState(null);
  const [act, setAct] = useState(null);
  const [error, setError] = useState(null);
  const load = useCallback(() => {
    api.get("/staff/overview", { token: ownerToken(), params: { days } }).then(setO).catch((e) => setError(e.message));
    api.get("/staff/activity", { token: ownerToken(), params: { days: 7 } }).then(setAct).catch(() => setAct({ entries: [], alerts: [], undo_requests: [] }));
  }, [days]);
  useEffect(() => {
    load();
  }, [load]);

  const reverse = async (ledgerId) => {
    try {
      await api.post(`/staff/ledger/${ledgerId}/reverse`, { reason: "Undo requested by staff" }, { token: ownerToken() });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const slug = slugOf();
  const design = program ? { card_design: program.card_design, stamp_icon: program.stamp_icon, stamp_icon_url: program.stamp_icon_url, card_bg_url: program.card_bg_url, accent_color: program.accent_color, style: (() => { try { return JSON.parse(program.card_style || "null"); } catch (e) { return null; } })() } : {};
  const spark = (k) => (o ? o.series.map((r) => r[k]) : null);
  const tip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const r = payload[0].payload;
    return (
      <ChartTip>
        <b>{dayLabel(r.day)}</b>
        <span><i style={{ background: "#5b5bf0" }} />{r.stamps} stamps</span>
        <span><i style={{ background: "#14b8a6" }} />{r.joins} joined</span>
        <span><i style={{ background: "#ec4899" }} />{r.rewards} rewards used</span>
      </ChartTip>
    );
  };

  if (error && !o) return <Notice $tone="bad">{error}</Notice>;
  if (!o) return <Spinner />;
  return (
    <>
      <Hero>
        <HeroTop>
          <div>
            <Row $gap="10px" $wrap>
              <HeroLabel>Loyalty card</HeroLabel>
              {program && <StatusDot $on={program.is_active}><i />{program.is_active ? "Active" : "Paused"}</StatusDot>}
            </Row>
            <HeroValue>{o.members.toLocaleString()} members</HeroValue>
            <HeroSub>
              <span><b>+{o.joined}</b> joined in {o.days} days</span>
              <span><b>{o.returning}</b> came back 2+ times</span>
              {program && <span>{program.stamps_needed} stamps = <b>{program.reward_en}</b></span>}
            </HeroSub>
            <HeroActions>
              {slug && <a className="primary" href={`${siteOrigin(slug)}/staff`} target="_blank" rel="noopener noreferrer"><FiZap aria-hidden />Counter screen</a>}
              {slug && <a href={`${siteOrigin(slug)}/rewards?new=1`} target="_blank" rel="noopener noreferrer"><FiExternalLink aria-hidden />Customer page</a>}
              <a href="#design" onClick={(e) => { e.preventDefault(); onTab("design"); }}><FiLayout aria-hidden />Edit card</a>
              <a href="#qr" onClick={(e) => { e.preventDefault(); onTab("qr"); }}><FiGrid aria-hidden />QR to print</a>
            </HeroActions>
          </div>
          {program && (
            <LoyaltyCard restaurant={restaurant} design={design} stamps={Math.max(1, program.stamps_needed - 2)} needed={program.stamps_needed} holder="Your customer" rewardEn={program.reward_en} rewardAr={program.reward_ar} />
          )}
        </HeroTop>
      </Hero>

      <Row $between $wrap>
        <Muted>Compared with the {o.days} days before.</Muted>
        <Select value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ maxWidth: 170 }} aria-label="Period">
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </Select>
      </Row>

      <KpiGrid $min={180}>
        <Kpi label="New members" num={o.joined} delta={o.joined_change} icon={FiUserPlus} color="#14b8a6" spark={spark("joins")} />
        <Kpi label="Stamps given" num={o.stamps} delta={o.stamps_change} icon={FiStar} color="#5b5bf0" spark={spark("stamps")} />
        <Kpi label="Rewards used" num={o.rewards_redeemed} delta={o.redeemed_change} icon={FiAward} color="#ec4899" spark={spark("rewards")} />
        <Kpi label="Unused rewards" num={o.rewards_waiting} icon={FiGift} color="#f59e0b" hint="unlocked, not used yet" />
        <Kpi label="Returning" num={o.returning} icon={FiRepeat} color="#8b5cf6" hint={o.members ? `${Math.round((o.returning / o.members) * 100)}% of members` : ""} />
        <Kpi label="Accept offers" num={o.offers_opt_in} icon={FiMessageCircle} color="#0ea5e9" hint={o.members ? `${Math.round((o.offers_opt_in / o.members) * 100)}% on WhatsApp` : ""} />
      </KpiGrid>

      <Split $cols="minmax(0, 1.7fr) minmax(280px, 1fr)">
        <Card>
          <CardHead title="Stamps and new members" note="Every day of the period" />
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <ComposedChart data={o.series} margin={{ top: 10, right: 4, bottom: 0, left: -18 }}>
                <CartesianGrid stroke="#eef0f5" vertical={false} />
                <XAxis dataKey="day" tickFormatter={dayLabel} tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} minTickGap={18} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} />
                <Tooltip content={tip} cursor={{ fill: "rgba(91,91,240,.06)" }} />
                <Bar dataKey="stamps" fill="#7c7ef5" radius={[6, 6, 0, 0]} maxBarSize={20} animationDuration={700} />
                <Line dataKey="joins" stroke="#14b8a6" strokeWidth={2.5} dot={false} type="monotone" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHead title="Best customers" note="Most visits" />
          {o.top.length === 0 ? <Muted>No members yet. Print the loyalty QR and put it on the counter.</Muted> : (
            <TopList>
              {o.top.map((c, i) => (
                <TopRow key={c.id} type="button" onClick={() => onOpenCustomer(c.id)}>
                  <Avatar name={c.name || c.phone} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <b>{c.name || "Customer"}</b>
                    <Meter value={c.stamps} max={o.stamps_needed || 1} h={5} color={["#f59e0b", "#94a3b8", "#c2410c"][i] || undefined} />
                  </div>
                  <div style={{ textAlign: "end" }}><em>{c.visits}</em><small style={{ display: "block" }}>visits</small></div>
                </TopRow>
              ))}
            </TopList>
          )}
        </Card>
      </Split>

      {act && (act.alerts.length > 0 || act.undo_requests.length > 0) && (
        <Card>
          <CardHead title="Needs your attention" note="Unusual stamping and undo requests from staff" />
          {act.alerts.map((a) => (
            <AlertRow key={`a${a.customer_id}`}>
              <Row $gap="10px"><FiAlertTriangle aria-hidden /><span><b>{a.name || a.phone}</b> got {a.stamps_24h} stamps in 24 hours</span></Row>
              <Button $variant="ghost" onClick={() => onOpenCustomer(a.customer_id)}>Check card</Button>
            </AlertRow>
          ))}
          {act.undo_requests.map((u) => (
            <AlertRow key={`u${u.id}`}>
              <Row $gap="10px"><FiRotateCcw aria-hidden /><span><b>{u.staff}</b> asked to undo entry #{u.ledger_id}{u.details.reason ? `: “${u.details.reason}”` : ""} · {ago(u.at)}</span></Row>
              <Button $variant="danger" onClick={() => reverse(u.ledger_id)}>Reverse it</Button>
            </AlertRow>
          ))}
        </Card>
      )}

      <Card>
        <CardHead title="Latest activity" note="Last 7 days, newest first" />
        {!act ? <Spinner /> : act.entries.length === 0 ? <Muted>No activity yet. Open the counter screen to add the first stamp.</Muted> : (
          <Feed>
            {act.entries.slice(0, 25).map((e) => {
              const t = TYPE[e.type] || TYPE.STAMP;
              const who = (e.customer && (e.customer.name || e.customer.phone)) || `#${e.customer_id}`;
              return (
                <FeedItem key={e.id}>
                  <Avatar name={who} size={36} />
                  <p>
                    <button type="button" onClick={() => onOpenCustomer(e.customer_id)}>{who}</button> {t.verb}
                    <small>{e.staff ? `by ${e.staff}` : e.actor === "customer" ? "from the QR code" : e.actor === "system" ? "automatic, from an order" : `by ${e.actor}`}{e.order_id ? ` · order #${e.order_id}` : ""}</small>
                  </p>
                  <Row $gap="8px">
                    {e.reversed ? <Pill $tone="bad">reversed</Pill> : <Chip type={e.type} delta={e.type === "STAMP" ? null : e.delta} />}
                    <time dateTime={e.created_at}>{ago(e.created_at)}</time>
                  </Row>
                </FeedItem>
              );
            })}
          </Feed>
        )}
      </Card>
    </>
  );
}

// ───────────── Customers ─────────────
function CustomerDetail({ id, onBack, program, restaurant }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [adj, setAdj] = useState({ delta: "", reason: "" });
  const load = useCallback(() => api.get(`/staff/customers/${id}`, { token: ownerToken() }).then(setData).catch((e) => setError(e.message)), [id]);
  useEffect(() => {
    load();
  }, [load]);

  const reverse = async (e) => {
    try {
      await api.post(`/staff/ledger/${e.id}/reverse`, { reason: "Reversed by owner" }, { token: ownerToken() });
      load();
    } catch (err) {
      setError(err.message);
    }
  };
  const adjust = async (ev) => {
    ev.preventDefault();
    try {
      await api.post(`/staff/customers/${id}/adjust`, { delta: Number(adj.delta), reason: adj.reason }, { token: ownerToken() });
      setAdj({ delta: "", reason: "" });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!data) return error ? <Notice $tone="bad">{error}</Notice> : <Spinner />;
  const c = data.customer;
  const design = program ? { card_design: program.card_design, stamp_icon: program.stamp_icon, stamp_icon_url: program.stamp_icon_url, card_bg_url: program.card_bg_url, accent_color: program.accent_color, style: (() => { try { return JSON.parse(program.card_style || "null"); } catch (e) { return null; } })() } : {};
  return (
    <>
      <div><Button $variant="ghost" onClick={onBack}><FiArrowLeft aria-hidden /> All customers</Button></div>
      <Split $cols="minmax(0, 1.2fr) minmax(280px, 1fr)">
        <Card>
          <Row $gap="14px" $wrap>
            <Avatar name={c.name || c.phone} size={54} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{c.name || "Customer"}</h1>
              <Muted dir="ltr" style={{ textAlign: "start" }}>{c.phone || "deleted"} · joined {when(c.created_at)} · via {c.source === "qr" ? "QR code" : c.source}</Muted>
            </div>
            <Pill $tone={c.offers_opt_in ? "ok" : undefined}>{c.offers_opt_in ? "Accepts offers" : "No offers"}</Pill>
          </Row>
          <StatRow>
            <div><small>Stamps</small><b>{c.stamps} / {c.needed}</b></div>
            <div><small>Visits</small><b>{c.visits}</b></div>
            <div><small>Rewards waiting</small><b>{c.rewards.length}</b></div>
            <div><small>Last visit</small><b style={{ fontSize: 15 }}>{c.last_visit_at ? ago(c.last_visit_at) : "—"}</b></div>
          </StatRow>
        </Card>
        {program && <LoyaltyCard restaurant={restaurant} design={design} stamps={c.stamps} needed={c.needed} holder={c.name} rewardEn={program.reward_en} rewardAr={program.reward_ar} />}
      </Split>
      {error && <Notice $tone="bad">{error}</Notice>}
      <Split $cols="minmax(0, 1.4fr) minmax(280px, 1fr)">
        <Card>
          <CardHead title="History" note="Every stamp, reward and correction" />
          <Timeline>
            {data.ledger.map((e) => {
              const t = TYPE[e.type] || TYPE.STAMP;
              return (
                <li key={e.id} className={e.reversed ? "reversed" : undefined}>
                  <i style={{ background: `color-mix(in srgb, ${t.tone} 14%, #fff)`, color: t.tone }}><t.Icon aria-hidden /></i>
                  <p>
                    {t.label}{e.delta ? ` (${e.delta > 0 ? "+" : ""}${e.delta})` : ""}{e.note ? ` · ${e.note}` : ""}
                    <small>{when(e.created_at)} · {e.staff || e.actor}{e.reversed ? " · reversed" : ""}</small>
                  </p>
                  {["STAMP", "SIGNUP_BONUS", "ADJUSTMENT", "REDEEM"].includes(e.type) && !e.reversed && <Button $variant="ghost" onClick={() => reverse(e)}>Reverse</Button>}
                </li>
              );
            })}
          </Timeline>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card as="form" onSubmit={adjust}>
            <CardHead title="Correct the balance" note="For example, moving a paper card over. The reason is kept." />
            <Row $wrap>
              <Input type="number" placeholder="+2 or -1" value={adj.delta} onChange={(e) => setAdj({ ...adj, delta: e.target.value })} style={{ maxWidth: 120 }} aria-label="Stamps to add or remove" />
              <Input placeholder="Reason" value={adj.reason} onChange={(e) => setAdj({ ...adj, reason: e.target.value })} style={{ flex: 1, minWidth: 140 }} aria-label="Reason" />
            </Row>
            <Button type="submit" disabled={!adj.delta || !adj.reason}>Save correction</Button>
          </Card>
          <Card>
            <CardHead title="Consent record" />
            {data.consents.map((x, i) => (
              <Row key={i} $between>
                <Muted $small>{x.type === "offers" ? "Offers on WhatsApp" : "Card & order updates"} · {x.source}</Muted>
                <Pill $tone={x.value ? "ok" : undefined}>{x.value ? "yes" : "no"}</Pill>
              </Row>
            ))}
          </Card>
        </div>
      </Split>
    </>
  );
}

function Customers({ openId, setOpenId, program, restaurant }) {
  const [search, setSearch] = useState("");
  const q = useDebounced(search, 250);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (openId) return;
    api.get("/staff/customers", { token: ownerToken(), params: { search: q } }).then(setData).catch((e) => setError(e.message));
  }, [q, openId]);

  if (openId) return <CustomerDetail id={openId} onBack={() => setOpenId(null)} program={program} restaurant={restaurant} />;
  const needed = (program && program.stamps_needed) || 8;
  const columns = [
    {
      key: "name", label: "Customer", render: (c) => (
        <Row $gap="10px"><Avatar name={c.name || c.phone} size={32} /><div><b>{c.name || "—"}</b><Muted $small dir="ltr" style={{ textAlign: "start" }}>{c.phone}</Muted></div></Row>
      ),
    },
    {
      key: "stamps", label: "Progress", render: (c) => (
        <div style={{ minWidth: 130 }}><Row $between><Muted $small>{c.stamps} / {needed}</Muted>{c.rewards ? <TypeChip $c="#f59e0b"><FiGift aria-hidden />{c.rewards}</TypeChip> : null}</Row><Meter value={c.stamps} max={needed} h={6} /></div>
      ),
    },
    { key: "visits", label: "Visits", align: "end" },
    { key: "last", label: "Last visit", render: (c) => ago(c.last_visit_at) },
    { key: "offers", label: "Offers", render: (c) => <Pill $tone={c.offers_opt_in ? "ok" : undefined}>{c.offers_opt_in ? "yes" : "no"}</Pill> },
  ];
  return (
    <>
      <Row $between $wrap>
        <div>
          <h2 style={{ margin: 0, fontSize: 18 }}>{data ? `${data.total.toLocaleString()} member${data.total === 1 ? "" : "s"}` : "Members"}</h2>
          <Muted $small>Tap a customer to see their card, history and corrections.</Muted>
        </div>
        <SearchBox><FiSearch aria-hidden /><Input placeholder="Search name or last digits" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search customers" /></SearchBox>
      </Row>
      <DataTable columns={columns} rows={data ? data.customers : []} loading={!data} error={error} empty="No members match." onRowClick={(c) => setOpenId(c.id)} />
    </>
  );
}

// ───────────── Rules ─────────────
function Rules({ onSaved }) {
  const [p, setP] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api.get("/owner/program", { token: ownerToken() }).then((r) => setP(r.program)).catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, []);
  if (!p) return msg ? <Notice $tone="bad">{msg.text}</Notice> : <Spinner />;
  const set = (k) => (e) => setP({ ...p, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault();
    setMsg(null);
    setBusy(true);
    try {
      const r = await api.put("/owner/program", {
        is_active: p.is_active, stamps_needed: Number(p.stamps_needed), signup_bonus: Number(p.signup_bonus), reward_en: p.reward_en, reward_ar: p.reward_ar,
        min_amount: p.min_amount === "" || p.min_amount === null ? null : Number(p.min_amount), max_per_day: Number(p.max_per_day),
        min_minutes_between: Number(p.min_minutes_between), reward_expiry_days: p.reward_expiry_days ? Number(p.reward_expiry_days) : null, auto_stamp_orders: p.auto_stamp_orders,
        cashier_only: Boolean(p.cashier_only),
      }, { token: ownerToken() });
      setP(r.program);
      onSaved(r.program);
      setMsg({ tone: "ok", text: "Saved. The counter screen uses the new rules right away." });
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    } finally {
      setBusy(false);
    }
  };
  const field = (label, k, help, props = {}) => (
    <Field>
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} value={p[k] ?? ""} onChange={set(k)} {...props} />
      {help && <small>{help}</small>}
    </Field>
  );
  return (
    <form onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Summary>
        <FiHeart aria-hidden />
        <div>
          Customers get <b>{p.reward_en || "a reward"}</b> after <b>{p.stamps_needed} stamps</b>
          {Number(p.signup_bonus) > 0 && <>, starting with <b>{p.signup_bonus} free</b> when they join</>}.
          {" "}Up to <b>{p.max_per_day} stamp{Number(p.max_per_day) === 1 ? "" : "s"} a day</b>
          {Number(p.min_minutes_between) > 0 && <>, <b>{p.min_minutes_between} min</b> apart</>}
          {p.min_amount ? <>, on bills from <b>{p.min_amount}</b></> : null}.
          {p.reward_expiry_days ? <> Rewards expire after <b>{p.reward_expiry_days} days</b>.</> : <> Rewards never expire.</>}
          {p.cashier_only && <> Only the cashier enrols new members.</>}
        </div>
      </Summary>

      <Switch>
        <div><b>Card is active</b><small>When off, the counter can't add stamps and new customers can't join.</small></div>
        <input type="checkbox" checked={Boolean(p.is_active)} onChange={set("is_active")} />
      </Switch>

      <Card>
        <CardHead title="The reward" note="What customers are collecting for" />
        <RuleGrid>
          {field("Stamps for a reward", "stamps_needed", "2 to 50. 6 to 10 works best.", { type: "number", min: 2, max: 50 })}
          {field("Reward (English)", "reward_en", "For example Free Pizza or 50% off.")}
          {field("Reward (Arabic)", "reward_ar", null, { dir: "rtl" })}
          {field("Reward expires after (days)", "reward_expiry_days", "Empty means never.", { type: "number", min: 1 })}
        </RuleGrid>
      </Card>

      <Card>
        <CardHead title="Joining" />
        <RuleGrid>
          {field("Free stamps when joining", "signup_bonus", "Cards that start with 2 of 10 get finished far more often than empty 8-stamp cards.", { type: "number", min: 0, max: 10 })}
        </RuleGrid>
        <Switch style={{ marginTop: 12 }}>
          <div><b>Only the cashier can enrol new members</b><small>Customers can't join from the QR code or the rewards page, and menu orders don't create new cards. Members still open their card.</small></div>
          <input type="checkbox" aria-label="Only the cashier can enrol new members" checked={Boolean(p.cashier_only)} onChange={set("cashier_only")} />
        </Switch>
      </Card>

      <Card>
        <CardHead title="Limits" note="Protect the card from mistakes and abuse" />
        <RuleGrid>
          {field("Stamps per day per card", "max_per_day", null, { type: "number", min: 0, max: 20 })}
          {field("Minutes between stamps", "min_minutes_between", "Stops double stamping the same visit.", { type: "number", min: 0, max: 1440 })}
          {field("Minimum bill for a stamp", "min_amount", "Empty means any bill.", { type: "number", min: 0, step: "0.5" })}
        </RuleGrid>
      </Card>

      <Switch>
        <div><b>Stamp menu orders automatically</b><small>Adds a stamp when an online order is marked completed.{p.cashier_only ? " Only for customers who already have a card." : ""}</small></div>
        <input type="checkbox" checked={Boolean(p.auto_stamp_orders)} onChange={set("auto_stamp_orders")} />
      </Switch>

      {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
      <div><Button type="submit" $big disabled={busy}>Save rules</Button></div>
    </form>
  );
}

// ───────────── Staff ─────────────
function StaffReport() {
  const [data, setData] = useState(null);
  const [days, setDays] = useState(30);
  useEffect(() => {
    api.get("/staff/reports/staff", { token: ownerToken(), params: { days } }).then(setData).catch(() => setData({ rows: [] }));
  }, [days]);
  const max = useMemo(() => Math.max(1, ...((data && data.rows.map((r) => r.stamps)) || [1])), [data]);
  const columns = [
    { key: "who", label: "Who", render: (r) => <Row $gap="10px"><Avatar name={r.who} size={30} /><b>{r.who}</b></Row> },
    { key: "stamps", label: "Stamps", render: (r) => <div style={{ minWidth: 160 }}><Row $between><b>{r.stamps}</b></Row><Meter value={r.stamps} max={max} h={6} /></div> },
    { key: "redemptions", label: "Rewards used", align: "end" },
    { key: "reversals", label: "Reversals", align: "end", render: (r) => (r.reversals ? <TypeChip $c="#ef4444">{r.reversals}</TypeChip> : 0) },
    { key: "adjustments", label: "Corrections", align: "end" },
  ];
  return (
    <>
      <Row $between $wrap>
        <div>
          <h2 style={{ margin: 0, fontSize: 18 }}>Stamps and rewards by staff</h2>
          <Muted $small>Many reversals for one person is worth a conversation.</Muted>
        </div>
        <Select value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ maxWidth: 170 }} aria-label="Period">
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </Select>
      </Row>
      <DataTable columns={columns} rows={data ? data.rows.map((r) => ({ ...r, id: r.who })) : []} loading={!data} empty="No stamps in this period." />
    </>
  );
}

// ───────────── page ─────────────
const TABS = [
  ["overview", "Overview", FiActivity],
  ["customers", "Customers", FiUsers],
  ["design", "Card design", FiLayout],
  ["qr", "QR codes", FiGrid],
  ["rules", "Rules", FiSettings],
  ["staff", "Staff", FiShield],
];

export default function LoyaltyTab() {
  const [sub, setSub] = useState("overview");
  const [openId, setOpenId] = useState(null);
  const [program, setProgram] = useState(null);
  const [restaurant, setRestaurant] = useState(null);
  useEffect(() => {
    api.get("/owner/program", { token: ownerToken() }).then((r) => { setProgram(r.program); setRestaurant(r.restaurant); }).catch(() => null);
  }, [sub]);
  const openCustomer = (id) => {
    setOpenId(id);
    setSub("customers");
  };
  return (
    <Section>
      <Tabs role="tablist">
        {TABS.map(([k, l, Icon]) => (
          <TabBtn key={k} role="tab" aria-selected={sub === k} $active={sub === k} onClick={() => { setSub(k); if (k !== "customers") setOpenId(null); }}>
            <Icon aria-hidden />{l}
          </TabBtn>
        ))}
      </Tabs>
      {sub === "overview" && <Overview program={program} restaurant={restaurant} onOpenCustomer={openCustomer} onTab={setSub} />}
      {sub === "customers" && <Customers openId={openId} setOpenId={setOpenId} program={program} restaurant={restaurant} />}
      {sub === "design" && <CardDesign />}
      {sub === "qr" && <QrStudio slug={slugOf()} kinds={["loyalty", "menu"]} />}
      {sub === "rules" && <Rules onSaved={setProgram} />}
      {sub === "staff" && <StaffReport />}
    </Section>
  );
}


/**
 * Owner → Today (VIP dashboard): today vs yesterday at the same time, open
 * orders, orders per hour (with yesterday behind it), today's best sellers,
 * menu visits and things that need attention. Refreshes every minute; numbers
 * come from the same metrics as Reports.
 */
import React, { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from "recharts";
import { FiAlertTriangle, FiArrowRight, FiBarChart2, FiDollarSign, FiEye, FiList, FiShoppingBag, FiTrendingUp } from "react-icons/fi";
import {
  adminGet, moneyMap, money, timeOnly, StatusPill, Kpi, KpiGrid, Section, Split, CardHead, Button, Card, Muted, Notice, Row, Spinner,
  Hero, HeroLabel, HeroValue, HeroGrid, Insight, CountUp, DeltaChip, LiveDot, Thumb, RankBadge, Meter, ChartTip, Stagger,
} from "../kit";
import { STARTED, STARTED_AVERAGE, STARTED_HELP } from "../orderWording";

const TYPE = { Delivery: "Delivery", TakeAway: "Takeaway", DineIn: "Dine-in" };
const beirutHour = () => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", hourCycle: "h23" }).format(new Date()));
const greeting = (h) => (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
const ago = (d) => {
  const m = Math.max(0, Math.round((Date.now() - new Date(d)) / 60000));
  return m < 1 ? "just now" : m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} h ${m % 60} min ago`;
};
const cumulative = (xs, upTo) => {
  let t = 0;
  return xs.slice(0, upTo + 1).map((n) => (t += n));
};

const OpenList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
  li {
    display: grid;
    grid-template-columns: 4px minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    padding: 10px 12px 10px 0;
    border-radius: 12px;
    background: #f8f9fc;
    overflow: hidden;
  }
  li > i { align-self: stretch; border-radius: 0 4px 4px 0; }
  li > div { min-width: 0; }
  li strong { font-variant-numeric: tabular-nums; }
  li small { display: block; color: var(--muted); font-size: 12.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li > span { display: flex; align-items: center; gap: 8px; font-variant-numeric: tabular-nums; font-weight: 700; }
`;
const STATUS_BAR = { pending: "#f59e0b", confirmed: "#6366f1", preparing: "#0ea5e9", ready: "#22c55e" };

const TopList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
  li { display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto; gap: 12px; align-items: center; }
  li > div { min-width: 0; display: grid; gap: 5px; }
  li b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li > span:last-child { font-variant-numeric: tabular-nums; font-weight: 800; }
`;

export default function Today({ setSection }) {
  const [d, setD] = useState(null);
  const [error, setError] = useState(null);
  const load = useCallback(() => adminGet("/analytics/reports/today").then((x) => { setD(x); setError(null); }).catch((e) => setError(e.message)), []);
  useEffect(() => {
    load();
    const t = setInterval(() => document.visibilityState === "visible" && load(), 60000);
    return () => clearInterval(t);
  }, [load]);

  if (!d) return <Section>{error ? <Notice $tone="bad">{error}</Notice> : <Spinner />}</Section>;
  const s = d.summary;
  const y = d.yesterday_same_time;
  const cur = d.default_currency;
  const nowHour = beirutHour();
  const yHourly = d.hourly_yesterday || Array(24).fill(0);
  const hours = d.hourly.map((n, h) => ({ h, today: n, yesterday: yHourly[h] }));
  const curKeys = Object.keys(s.byCurrency);
  const revenue = s.byCurrency[cur] ? s.byCurrency[cur].revenue : 0;
  const yRevenue = y.byCurrency[cur] ? y.byCurrency[cur].revenue : 0;
  const revDelta = yRevenue ? (revenue - yRevenue) / yRevenue : null;
  const busiest = hours.reduce((a, x) => (x.today > a.today ? x : a), hours[0]);
  const maxTop = Math.max(1, ...(d.top_items || []).map((p) => p.quantity));
  const go = (section) => setSection && setSection(section);

  const Tip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const r = payload[0].payload;
    return (
      <ChartTip>
        <b>{String(r.h).padStart(2, "0")}:00 – {String(r.h + 1).padStart(2, "0")}:00</b>
        <span><i style={{ background: "#5b5bf0" }} />Today: {r.today} orders started</span>
        <span><i style={{ background: "#cbd5e1" }} />Yesterday: {r.yesterday}</span>
      </ChartTip>
    );
  };

  return (
    <Section>
      <Stagger>
        <Hero>
          <Row $between $wrap style={{ alignItems: "flex-start" }}>
            <div>
              <HeroLabel style={{ display: "flex", alignItems: "center", gap: 8 }}><LiveDot /> Live · updates every minute</HeroLabel>
              <div style={{ fontSize: 22, fontWeight: 750, marginTop: 6 }}>{greeting(nowHour)} 👋</div>
              <Muted style={{ color: "rgba(226,232,240,.75)" }}>{new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", weekday: "long", day: "numeric", month: "long" }).format(new Date())}</Muted>
            </div>
            <Row $gap="8px" $wrap>
              <Button $variant="ghost" onClick={() => go("Orders")}><FiList aria-hidden="true" />{STARTED}</Button>
              <Button $variant="ghost" onClick={() => go("Reports")}><FiBarChart2 aria-hidden="true" />Reports</Button>
            </Row>
          </Row>
          <div>
            <HeroLabel>Value of orders started today</HeroLabel>
            <HeroValue>{curKeys.length > 1 ? moneyMap(s.byCurrency, "revenue", cur) : <CountUp value={revenue} format={(n) => money(cur === "lb" ? Math.round(n) : Math.round(n * 100) / 100, cur)} />}</HeroValue>
            <Row $wrap $gap="8px" style={{ marginTop: 8 }}>
              <DeltaChip delta={revDelta} onDark suffix={revDelta == null ? "first orders started today" : undefined} />
              <span style={{ fontSize: 13, color: "rgba(226,232,240,.78)" }}>yesterday by this time: {money(yRevenue, cur)}</span>
            </Row>
          </div>
          <HeroGrid>
            <Insight icon={FiShoppingBag} label={STARTED} title={`${s.orders} today`} sub={`${y.orders} yesterday by now`} />
            <Insight icon={FiEye} label="Menu visits" title={d.visits.toLocaleString()} sub={d.visits ? `${((s.orders / d.visits) * 100).toFixed(1)}% started an order` : "no visits yet"} />
            {busiest.today > 0 && <Insight icon={FiTrendingUp} label="Busiest hour" title={`${String(busiest.h).padStart(2, "0")}:00`} sub={`${busiest.today} orders started`} />}
            {d.top_items && d.top_items[0] && <Insight image={d.top_items[0].image} label="Most ordered" title={d.top_items[0].name} sub={`${d.top_items[0].quantity} in orders started today`} />}
          </HeroGrid>
        </Hero>
        <Muted $small>{STARTED} = {STARTED_HELP}</Muted>

        {d.alerts.map((a, i) => (
          <Notice key={i} $tone="warn">
            <Row $between $wrap><span style={{ display: "flex", alignItems: "center", gap: 8 }}><FiAlertTriangle aria-hidden="true" />{a.text}</span>{a.section && setSection && <Button $variant="ghost" onClick={() => go(a.section)}>Open <FiArrowRight aria-hidden="true" /></Button>}</Row>
          </Notice>
        ))}

        <KpiGrid>
          <Kpi icon={FiShoppingBag} label="Orders started today" num={s.orders} delta={d.changes.orders} hint={`yesterday by now: ${y.orders}`} spark={cumulative(d.hourly, nowHour)} color="#5b5bf0" />
          <Kpi icon={FiDollarSign} label={STARTED_AVERAGE} value={moneyMap(s.byCurrency, "aov", cur)} hint={`yesterday: ${moneyMap(y.byCurrency, "aov", cur)}`} color="#14b8a6" />
          <Kpi icon={FiEye} label="Menu visits today" num={d.visits} hint={d.visits ? `${((s.orders / d.visits) * 100).toFixed(1)}% started an order` : null} color="#8b5cf6" />
        </KpiGrid>

        <Card>
          <CardHead title="Orders started per hour" note="Today in colour, yesterday in grey behind it">
            <Muted $small>Now: {String(nowHour).padStart(2, "0")}:00</Muted>
          </CardHead>
          <div style={{ width: "100%", height: 180 }}>
            <ResponsiveContainer>
              <BarChart data={hours} barGap={-14} margin={{ top: 6, right: 0, bottom: 0, left: 0 }}>
                <XAxis dataKey="h" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} interval={2} tickFormatter={(h) => `${String(h).padStart(2, "0")}`} />
                <Tooltip content={<Tip />} cursor={{ fill: "rgba(91,91,240,.06)" }} />
                <Bar dataKey="yesterday" fill="#e2e8f0" radius={[5, 5, 0, 0]} maxBarSize={14} animationDuration={600} />
                <Bar dataKey="today" radius={[5, 5, 0, 0]} maxBarSize={14} animationDuration={800}>
                  {hours.map((x) => <Cell key={x.h} fill={x.h === nowHour ? "#14b8a6" : "#5b5bf0"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Split $cols="minmax(0, 1.4fr) minmax(0, 1fr)">
          <Card>
            <CardHead title={`Open orders started (${d.open_orders.length})`}>
              <Button $variant="link" onClick={() => go("Orders")}>Manage</Button>
            </CardHead>
            {d.open_orders.length === 0 ? (
              <Muted>Nothing waiting. 🎉</Muted>
            ) : (
              <OpenList>
                {d.open_orders.map((o) => (
                  <li key={o.id}>
                    <i style={{ background: STATUS_BAR[o.status] || "#cbd5e1" }} />
                    <div>
                      <strong>{o.order_number || `#${o.id}`}</strong> <Muted as="span" $small>· {o.customer_name || "Guest"}</Muted>
                      <small>{timeOnly(o.order_date)} · {ago(o.order_date)} · {TYPE[o.delivery_type] || o.delivery_type}</small>
                    </div>
                    <span>{money(o.total, o.currency || cur)}<StatusPill status={o.status} delivery={o.delivery_type === "Delivery"} /></span>
                  </li>
                ))}
              </OpenList>
            )}
          </Card>
          <Card>
            <CardHead title="Most ordered today" />
            {d.top_items && d.top_items.length ? (
              <TopList>
                {d.top_items.map((p, i) => (
                  <li key={p.name}>
                    <RankBadge rank={i + 1} size={24} />
                    <Thumb src={p.image} name={p.name} size={44} />
                    <div><b title={p.name}>{p.name}</b><Meter value={p.quantity} max={maxTop} h={5} /></div>
                    <span>×{p.quantity}</span>
                  </li>
                ))}
              </TopList>
            ) : <Muted>No orders started yet today.</Muted>}
          </Card>
        </Split>
      </Stagger>
    </Section>
  );
}

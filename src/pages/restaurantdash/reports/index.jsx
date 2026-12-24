/**
 * Owner → Reports (VIP). Replaces Analytics + the PDF Report page. Every
 * number comes from the backend metrics service (same as the Orders list):
 * revenue skips cancelled orders, currencies stay apart, days are Beirut time.
 * Checkout rows are "orders started" (DR-002): saved before WhatsApp opens,
 * so the labels never say orders / sales / revenue.
 * Tabs: Orders started, Products, Customers, Operations, Menu traffic, Loyalty.
 */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { ResponsiveContainer, ComposedChart, Bar, Area, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import {
  FiAward, FiBarChart2, FiCalendar, FiClock, FiDollarSign, FiDownload, FiEye, FiFileText, FiGift, FiGlobe, FiHeart, FiLogOut,
  FiMousePointer, FiPackage, FiPercent, FiRepeat, FiSend, FiShoppingBag, FiSlash, FiStar, FiTrendingUp, FiTruck, FiUserPlus, FiUsers, FiUserX, FiXCircle, FiZap,
} from "react-icons/fi";
import {
  adminGet, adminDownload, money, moneyMap, pct, rangeOf, PRESETS, DateRange, Kpi, KpiGrid, Section, Split, CardHead,
  Button, Card, H1, Muted, Notice, Row, Select, Spinner, TabBtn, Tabs, Scroll,
  Hero, HeroLabel, HeroValue, HeroGrid, Insight, CountUp, DeltaChip, Donut, Meter, Thumb, Avatar, RankBadge, RankMove, ChartTip, Stagger,
} from "../kit";
import { STARTED, STARTED_AVERAGE, STARTED_HELP, STARTED_VALUE, startedCount } from "../orderWording";

const TABS = [["sales", STARTED, FiTrendingUp], ["products", "Products", FiPackage], ["customers", "Customers", FiUsers], ["operations", "Operations", FiClock], ["traffic", "Menu traffic", FiGlobe], ["loyalty", "Loyalty", FiGift]];
const TYPE = { Delivery: "Delivery", TakeAway: "Takeaway", DineIn: "Dine-in", unknown: "Unknown" };
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-07" → "7 Dec", "2026-12" → "Dec 2026". */
const keyLabel = (k) => {
  if (!k) return "";
  const [y, m, d] = k.split("-").map(Number);
  return d ? `${d} ${MONTHS[m - 1]}` : `${MONTHS[m - 1]} ${y}`;
};
const hourLabel = (h) => `${String(h).padStart(2, "0")}:00`;
const shortMoney = (v) => (v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${+(v / 1e3).toFixed(1)}k` : `${v}`);
const days = (r) => Math.round((new Date(r.to) - new Date(r.from)) / 86400000) + 1;
const rangeName = (r) => {
  const p = PRESETS.find((x) => x[0] === r.preset);
  return p ? p[1] : `${r.from} → ${r.to}`;
};
/** Count-up props for a money value when there is one currency, plain text otherwise. */
const moneyProps = (byCurrency, key, cur) => {
  const keys = Object.keys(byCurrency || {});
  if (keys.length > 1) return { value: moneyMap(byCurrency, key) };
  const c = keys[0] || cur;
  const v = byCurrency && byCurrency[c] ? byCurrency[c][key] : 0;
  return { num: v, format: (n) => money(c === "lb" ? Math.round(n) : Math.round(n * 100) / 100, c) };
};

// ───────────── heatmap ─────────────

const Heat = styled.div`
  display: grid;
  grid-template-columns: 38px repeat(24, minmax(16px, 1fr));
  gap: 3px;
  font-size: 11px;
  min-width: 560px;
  & > i {
    aspect-ratio: 1;
    border-radius: 5px;
    transition: transform .15s ease, box-shadow .15s ease;
    &:hover { transform: scale(1.25); box-shadow: 0 4px 10px -4px rgba(30, 27, 75, .5); position: relative; z-index: 1; }
  }
`;
const HeatScale = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--muted);
  span { width: 72px; height: 8px; border-radius: 999px; background: linear-gradient(90deg, #eef0ff, #5b5bf0 60%, #1e1b4b); }
`;
const heatColor = (n, max) => {
  if (!n) return "#f1f2f7";
  const t = n / max;
  return t > 0.85 ? "#1e1b4b" : `rgba(91, 91, 240, ${0.18 + 0.75 * t})`;
};
function Heatmap({ grid }) {
  const max = Math.max(1, ...grid.flat());
  return (
    <>
      <Scroll>
        <Heat role="img" aria-label="Orders started by weekday and hour">
          <span />
          {Array.from({ length: 24 }, (_, h) => <Muted key={h} $small style={{ textAlign: "center" }}>{h % 3 === 0 ? h : ""}</Muted>)}
          {grid.map((row, d) => (
            <React.Fragment key={d}>
              <Muted $small style={{ alignSelf: "center", fontWeight: 600 }}>{DAYS[d]}</Muted>
              {row.map((n, h) => <i key={h} title={`${DAYS_LONG[d]} ${hourLabel(h)} · ${startedCount(n)}`} style={{ background: heatColor(n, max) }} />)}
            </React.Fragment>
          ))}
        </Heat>
      </Scroll>
      <HeatScale>Fewer <span /> More</HeatScale>
    </>
  );
}

// ───────────── bar list ─────────────

const List = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
  li { display: grid; gap: 6px; min-width: 0; }
  li > div { display: flex; justify-content: space-between; gap: 10px; font-size: 14px; min-width: 0; }
  li > div > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: flex; align-items: center; gap: 8px; min-width: 0; }
  li > div > b { font-variant-numeric: tabular-nums; font-weight: 700; white-space: nowrap; }
`;
function BarList({ rows, label, value, fmt = (v) => v.toLocaleString(), color, lead }) {
  const max = Math.max(1, ...rows.map(value));
  if (!rows.length) return <Muted>No data in this period.</Muted>;
  return (
    <List>
      {rows.map((r, i) => (
        <li key={i}>
          <div><span title={String(label(r))}>{lead && lead(r, i)}{label(r)}</span><b>{fmt(value(r), r)}</b></div>
          <Meter value={value(r)} max={max} color={color} />
        </li>
      ))}
    </List>
  );
}

// ───────────── sales ─────────────

const revenueIn = (x, cur) => (x.revenue && x.revenue[cur]) || 0;

function SalesChart({ d }) {
  const cur = d.default_currency;
  const prev = d.previous_series || [];
  const rows = d.series.map((x, i) => ({
    key: x.key, orders: x.orders, revenue: revenueIn(x, cur), previous: prev[i] ? revenueIn(prev[i], cur) : null, prevKey: prev[i] && prev[i].key,
  }));
  const Tip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const r = payload[0].payload;
    return (
      <ChartTip>
        <b>{d.group_by === "week" ? `Week of ${keyLabel(r.key)}` : keyLabel(r.key)}</b>
        <span><i style={{ background: "#5b5bf0" }} />Value {money(r.revenue, cur)}</span>
        <span><i style={{ background: "#99f6e4" }} />{startedCount(r.orders)}</span>
        {r.previous != null && <span><i style={{ background: "#94a3b8" }} />Before: {money(r.previous, cur)}{r.prevKey ? ` (${keyLabel(r.prevKey)})` : ""}</span>}
      </ChartTip>
    );
  };
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <ComposedChart data={rows} margin={{ top: 10, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5b5bf0" stopOpacity={0.32} />
              <stop offset="100%" stopColor="#5b5bf0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#eef0f5" vertical={false} />
          <XAxis dataKey="key" tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} tickFormatter={keyLabel} minTickGap={18} />
          <YAxis yAxisId="r" tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} width={48} tickFormatter={shortMoney} />
          <YAxis yAxisId="o" orientation="right" allowDecimals={false} tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} width={28} />
          <Tooltip content={<Tip />} cursor={{ fill: "rgba(91,91,240,.06)" }} />
          <Bar yAxisId="o" dataKey="orders" fill="#ccfbf1" radius={[6, 6, 0, 0]} maxBarSize={22} animationDuration={700} />
          <Line yAxisId="r" dataKey="previous" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} dot={false} animationDuration={700} />
          <Area yAxisId="r" type="monotone" dataKey="revenue" stroke="#5b5bf0" strokeWidth={2.5} fill="url(#revFill)" dot={false} activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }} animationDuration={900} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

const ChartKey = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12.5px;
  color: var(--muted);
  span { display: inline-flex; align-items: center; gap: 6px; }
  i { width: 14px; height: 3px; border-radius: 2px; display: inline-block; }
`;

function SalesTab({ d, range }) {
  const cur = d.default_currency;
  const s = d.summary;
  const series = d.series;
  const best = series.reduce((a, x) => (revenueIn(x, cur) > revenueIn(a, cur) ? x : a), series[0] || {});
  let peak = { n: 0 };
  d.heatmap.forEach((row, wd) => row.forEach((n, h) => { if (n > peak.n) peak = { n, wd, h }; }));
  const star = d.top_items && d.top_items[0];
  const topType = d.by_type[0];
  const aovSeries = series.map((x) => (x.orders ? revenueIn(x, cur) / x.orders : 0));
  return (
    <Stagger>
      <Hero>
        <Row $between $wrap style={{ alignItems: "flex-end" }}>
          <div>
            <HeroLabel>{STARTED_VALUE} · {rangeName(range)}</HeroLabel>
            <HeroValue><CountUp value={s.byCurrency[cur] ? s.byCurrency[cur].revenue : 0} format={(n) => money(cur === "lb" ? Math.round(n) : Math.round(n * 100) / 100, cur)} /></HeroValue>
            <Row $wrap $gap="8px" style={{ marginTop: 8 }}>
              <DeltaChip delta={d.changes[`revenue_${cur}`]} onDark />
              <span style={{ fontSize: 13, color: "rgba(226,232,240,.78)" }}>vs the {days(range)} days before · {s.orders.toLocaleString()} orders started</span>
            </Row>
          </div>
          {d.top_items && d.top_items.length > 0 && (
            <Row $gap="0" aria-label="Most ordered items">
              {d.top_items.map((p, i) => (
                <span key={p.name} title={`${p.name} · ${p.quantity} in orders started`} style={{ marginInlineStart: i ? -12 : 0, borderRadius: 14, boxShadow: "0 0 0 3px #151a3a" }}>
                  <Thumb src={p.image} name={p.name} size={56} />
                </span>
              ))}
            </Row>
          )}
        </Row>
        <HeroGrid>
          {star && <Insight image={star.image} label="Star of the period" title={star.name} sub={`${star.quantity} in orders started`} />}
          {best && best.key && revenueIn(best, cur) > 0 && <Insight icon={FiCalendar} label={d.group_by === "day" ? "Best day" : `Best ${d.group_by}`} title={keyLabel(best.key)} sub={`${money(revenueIn(best, cur), cur)} · ${startedCount(best.orders)}`} />}
          {peak.n > 0 && <Insight icon={FiZap} label="Busiest time" title={`${DAYS_LONG[peak.wd]}s, ${hourLabel(peak.h)}`} sub={`${startedCount(peak.n)} in that hour`} />}
          {topType && s.orders > 0 && <Insight icon={FiTruck} label="Most orders started by" title={TYPE[topType.key] || topType.key} sub={`${Math.round((topType.orders / s.orders) * 100)}% of orders started`} />}
        </HeroGrid>
      </Hero>
      <KpiGrid>
        <Kpi icon={FiShoppingBag} label={STARTED} num={s.orders} delta={d.changes.orders} hint="vs before" spark={series.map((x) => x.orders)} color="#5b5bf0" />
        <Kpi icon={FiDollarSign} label={STARTED_AVERAGE} {...moneyProps(s.byCurrency, "aov", cur)} delta={d.changes[`aov_${cur}`]} hint="vs before" spark={aovSeries} color="#14b8a6" />
        <Kpi icon={FiXCircle} label="Cancelled" num={s.cancelled} hint={`${pct(s.cancelled_rate)} of all orders started`} spark={series.map((x) => x.cancelled)} color="#f43f5e" />
      </KpiGrid>
      <Card>
        <CardHead title={`${STARTED_VALUE} by ${d.group_by}`} note={Object.keys(s.byCurrency).length > 1 ? `Chart in ${cur === "lb" ? "L.L." : "$"}; also ${Object.keys(s.byCurrency).filter((c) => c !== cur).map((c) => moneyMap({ [c]: s.byCurrency[c] }, "revenue")).join(", ")}` : null}>
          <ChartKey>
            <span><i style={{ background: "#5b5bf0" }} />Value</span>
            <span><i style={{ background: "#99f6e4", height: 8 }} />{STARTED}</span>
            <span><i style={{ background: "repeating-linear-gradient(90deg,#94a3b8 0 4px,transparent 4px 7px)" }} />Previous {days(range)} days</span>
          </ChartKey>
        </CardHead>
        <SalesChart d={d} />
      </Card>
      <Card>
        <CardHead title="Busiest times" note="Orders started by weekday and hour, Beirut time" />
        <Heatmap grid={d.heatmap} />
      </Card>
      <Split>
        <Card>
          <CardHead title="Orders started by type" />
          <Donut rows={d.by_type.map((r) => ({ label: TYPE[r.key] || r.key, value: r.orders, sub: money(revenueIn(r, cur), cur) }))} centerLabel="started" size={130} />
        </Card>
        <Card>
          <CardHead title="Payment chosen" />
          <Donut rows={d.by_payment.map((r) => ({ label: r.key.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase()), value: r.orders }))} centerLabel="started" size={130} />
        </Card>
        {d.by_branch.length > 1 && (
          <Card>
            <CardHead title="Branches" />
            <BarList rows={d.by_branch} label={(r) => r.key} value={(r) => r.orders} fmt={(v, r) => `${v} · ${money(revenueIn(r, cur), cur)}`} />
          </Card>
        )}
      </Split>
    </Stagger>
  );
}

// ───────────── products ─────────────

const Podium = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;
const PodiumCard = styled(Card)`
  padding: 0;
  gap: 0;
  overflow: hidden;
  &:hover { transform: translateY(-2px); box-shadow: 0 1px 2px rgba(16,24,40,.05), 0 18px 34px -18px rgba(16,24,40,.3); }
  &:hover img { transform: scale(1.05); }
  figure { margin: 0; position: relative; aspect-ratio: 16 / 10; background: linear-gradient(135deg, #eef0ff, #e0f7f4); overflow: hidden; }
  figure > span { width: 100% !important; height: 100% !important; border-radius: 0 !important; font-size: 44px !important; }
  figure img { transition: transform .5s cubic-bezier(.2,.7,.2,1); }
  figure > b { position: absolute; top: 12px; inset-inline-start: 12px; }
  figure > em { position: absolute; bottom: 10px; inset-inline-end: 10px; font-style: normal; background: rgba(15,23,42,.72); color: #fff; border-radius: 999px; padding: 3px 10px; font-size: 12px; font-weight: 700; backdrop-filter: blur(4px); }
  & > div { padding: 14px 16px 16px; display: grid; gap: 8px; }
  h3 { margin: 0; font-size: 17px; font-weight: 750; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (prefers-reduced-motion: reduce) { &:hover, &:hover img { transform: none; } }
`;
const Stat = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  strong { font-size: 22px; font-weight: 800; }
  span { color: var(--muted); font-size: 13px; }
`;
const ItemCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 180px;
  div { min-width: 0; }
  b { display: block; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 260px; }
  small { color: var(--muted); font-size: 12px; }
`;
const BestTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th { text-align: start; font-size: 11.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); font-weight: 700; padding: 10px 10px; border-bottom: 1px solid var(--line); white-space: nowrap; }
  td { padding: 10px; border-bottom: 1px solid #f1f2f6; vertical-align: middle; font-variant-numeric: tabular-nums; }
  tbody tr { transition: background-color .15s ease; }
  tbody tr:hover { background: #f8f8ff; }
  tbody tr:last-child td { border-bottom: 0; }
  .num { text-align: end; white-space: nowrap; }
`;
const TileGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 10px;
`;
const Tile = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 8px;
  border-radius: 12px;
  background: #f8f9fc;
  border: 1px solid #f0f1f6;
  div { min-width: 0; }
  b { display: block; font-size: 13.5px; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  small { color: var(--muted); font-size: 12px; }
`;
const Pair = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: #f8f9fc;
  min-width: 0;
  & > span:first-child { display: flex; flex: none; }
  & > span:first-child > span + span { margin-inline-start: -10px; box-shadow: 0 0 0 2px #f8f9fc; }
  div { min-width: 0; flex: 1; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  b { font-variant-numeric: tabular-nums; white-space: nowrap; font-size: 13px; }
`;

function ProductsTab({ d }) {
  const cur = d.default_currency;
  const best = d.best_sellers;
  const top3 = best.slice(0, 3);
  const imgOf = Object.fromEntries(best.map((p) => [p.name, p.image]));
  const maxQty = Math.max(1, ...best.map((p) => p.quantity));
  const qtyDelta = (p) => (p.prev_quantity ? (p.quantity - p.prev_quantity) / p.prev_quantity : null);
  if (!best.length) return <Notice>No orders started in this period.</Notice>;
  return (
    <Stagger>
      <KpiGrid>
        <Kpi icon={FiPackage} label="Items in orders started" num={d.total_quantity} color="#5b5bf0" />
        <Kpi icon={FiStar} label="Different items" num={best.length} color="#f59e0b" hint={best.length >= 50 ? "top 50 shown" : null} />
        <Kpi icon={FiSlash} label="Never ordered" num={d.never_ordered.length} color="#f43f5e" hint="items on the menu" />
      </KpiGrid>
      <Podium>
        {top3.map((p) => (
          <PodiumCard key={p.name}>
            <figure>
              <Thumb src={p.image} name={p.name} size={300} />
              <b><RankBadge rank={p.rank} size={34} /></b>
              <em>{Math.round(p.share * 100)}% of items</em>
            </figure>
            <div>
              <Row $between $gap="8px">
                <h3 title={p.name}>{p.name}</h3>
                <RankMove rank={p.rank} prev={p.prev_rank} />
              </Row>
              {p.category && <Muted $small style={{ marginTop: -6 }}>{p.category}</Muted>}
              <Stat><strong><CountUp value={p.quantity} /> in orders started</strong><span>{moneyMap(p.revenue, null, cur)}</span></Stat>
              <Meter value={p.quantity} max={maxQty} />
              <Muted $small>{p.prev_quantity ? `${p.prev_quantity} the period before` : "None the period before"}{qtyDelta(p) != null && <> · <DeltaChip delta={qtyDelta(p)} /></>}</Muted>
            </div>
          </PodiumCard>
        ))}
      </Podium>
      <Card>
        <CardHead title="Most ordered" note="Rank change compares with the previous period of the same length" />
        <Scroll>
          <BestTable>
            <thead><tr><th>#</th><th>Item</th><th style={{ minWidth: 150 }}>Qty</th><th className="num">In orders started</th><th className="num">Value</th><th className="num">Trend</th></tr></thead>
            <tbody>
              {best.slice(0, 30).map((p) => (
                <tr key={p.name}>
                  <td><RankBadge rank={p.rank} /></td>
                  <td><ItemCell><Thumb src={p.image} name={p.name} size={42} /><div><b title={p.name}>{p.name}</b>{p.category && <small>{p.category}</small>}</div></ItemCell></td>
                  <td><div style={{ display: "grid", gap: 5 }}><b>{p.quantity} <Muted as="span" $small>· {pct(p.share)}</Muted></b><Meter value={p.quantity} max={maxQty} h={5} /></div></td>
                  <td className="num">{p.orders}</td>
                  <td className="num"><b>{moneyMap(p.revenue, null, cur)}</b></td>
                  <td className="num"><RankMove rank={p.rank} prev={p.prev_rank} /></td>
                </tr>
              ))}
            </tbody>
          </BestTable>
        </Scroll>
      </Card>
      <Split>
        <Card>
          <CardHead title="Categories" note="Share of items sold" />
          <Donut rows={d.by_category.map((r) => ({ label: r.category, value: r.quantity, sub: `×${r.quantity}` }))} centerLabel="items" />
        </Card>
        <Card>
          <CardHead title="Most chosen options" />
          <BarList rows={d.options.slice(0, 8)} label={(r) => r.option} value={(r) => r.quantity} fmt={(v) => `×${v}`} color="linear-gradient(90deg,#14b8a6,#0ea5e9)" />
        </Card>
      </Split>
      <Split>
        <Card>
          <CardHead title="Often ordered together" note="Good ideas for a combo" />
          {d.together.length ? (
            <div style={{ display: "grid", gap: 8 }}>
              {d.together.slice(0, 6).map((r) => {
                const [a, b] = r.pair.split(" + ");
                return (
                  <Pair key={r.pair}>
                    <span><Thumb src={imgOf[a]} name={a} size={34} round /><Thumb src={imgOf[b]} name={b} size={34} round /></span>
                    <div title={r.pair}>{a} <Muted as="span">+</Muted> {b}</div>
                    <b>{startedCount(r.orders)}</b>
                  </Pair>
                );
              })}
            </div>
          ) : <Muted>Not enough orders started yet.</Muted>}
        </Card>
        <Card>
          <CardHead title={`Never ordered (${d.never_ordered.length})`} note="A better photo, description or a promotion can wake these up" />
          <TileGrid>
            {d.never_ordered.slice(0, 12).map((x) => (
              <Tile key={x.id}><Thumb src={x.image} name={x.name} size={40} /><div><b title={x.name}>{x.name}</b>{x.category && <small>{x.category}</small>}</div></Tile>
            ))}
          </TileGrid>
          {d.never_ordered.length > 12 && <Muted $small>+ {d.never_ordered.length - 12} more in the Excel export.</Muted>}
        </Card>
      </Split>
    </Stagger>
  );
}

// ───────────── customers ─────────────

const People = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  li { display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 4px; border-bottom: 1px solid #f1f2f6; }
  li:last-child { border-bottom: 0; }
  li > div { min-width: 0; display: grid; gap: 5px; }
  li > div > b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li > div > small { color: var(--muted); font-size: 12px; }
  li > span:last-child { text-align: end; font-variant-numeric: tabular-nums; display: grid; }
  li > span:last-child b { font-size: 14.5px; }
  li > span:last-child small { color: var(--muted); font-size: 12px; }
`;

function CustomersTab({ d }) {
  const mainSpent = (p) => Object.values(p.spent || {})[0] || 0;
  const maxSpent = Math.max(1, ...d.top.map(mainSpent));
  return (
    <Stagger>
      <KpiGrid $min={180}>
        <Kpi icon={FiUsers} label="Customers" num={d.customers} hint="who started an order" color="#5b5bf0" />
        <Kpi icon={FiUserPlus} label="New" num={d.new} hint="first order started ever" color="#14b8a6" />
        <Kpi icon={FiRepeat} label="Returning" num={d.returning} color="#8b5cf6" />
        <Kpi icon={FiHeart} label="Repeat rate" value={pct(d.repeat_rate)} hint="2+ orders started in the period" color="#ec4899" />
        <Kpi icon={FiUserX} label="Lapsed 60+ days" num={d.lapsed_60} hint="worth a win-back offer" color="#f59e0b" />
      </KpiGrid>
      <Split $cols="minmax(0, 1fr) minmax(0, 1.6fr)">
        <Card>
          <CardHead title="New vs returning" />
          <Donut rows={[{ label: "New", value: d.new, color: "#14b8a6" }, { label: "Returning", value: d.returning, color: "#5b5bf0" }]} centerLabel="customers" />
        </Card>
        <Card>
          <CardHead title="Top customers" note="By orders started in this period" />
          {d.top.length ? (
            <People>
              {d.top.slice(0, 10).map((p, i) => (
                <li key={p.phone}>
                  <RankBadge rank={i + 1} size={24} />
                  <Avatar name={p.name || p.phone} />
                  <div><b>{p.name || "Guest"}</b><small dir="ltr" style={{ textAlign: "start" }}>{p.phone}</small><Meter value={mainSpent(p)} max={maxSpent} h={4} /></div>
                  <span><b>{moneyMap(p.spent)}</b><small>{startedCount(p.orders)}</small></span>
                </li>
              ))}
            </People>
          ) : <Muted>No customers with a phone number in this period.</Muted>}
        </Card>
      </Split>
    </Stagger>
  );
}

// ───────────── operations ─────────────

function OperationsTab({ d }) {
  const from = Object.entries(d.cancelled_from || {});
  return (
    <Stagger>
      <KpiGrid>
        <Kpi icon={FiClock} label="Average time to ready" value={d.avg_prep_minutes == null ? "—" : `${d.avg_prep_minutes} min`} hint={`${startedCount(d.measured_orders)} measured`} color="#5b5bf0" />
        <Kpi icon={FiAward} label="Average time to done" value={d.avg_complete_minutes == null ? "—" : `${d.avg_complete_minutes} min`} color="#14b8a6" />
        <Kpi icon={FiXCircle} label="Cancelled" num={d.cancelled} hint={`${pct(d.cancelled_rate)} of orders started`} color="#f43f5e" />
        <Kpi icon={FiZap} label="Open right now" num={d.open_now} color="#f59e0b" />
      </KpiGrid>
      {d.avg_prep_minutes == null && <Notice>Times appear once staff move orders through Preparing → Ready → Completed (Orders page or the counter screen).</Notice>}
      <Split>
        <Card>
          <CardHead title="Peak hours" note="The five busiest hours of the week" />
          <BarList rows={d.peak_hours} label={(r) => `${DAYS_LONG[r.weekday]} ${hourLabel(r.hour)}`} value={(r) => r.orders} fmt={(v) => startedCount(v)} lead={(r, i) => <RankBadge rank={i + 1} size={22} />} />
        </Card>
        <Card>
          <CardHead title="When orders get cancelled" />
          {from.length ? <BarList rows={from.map(([k, v]) => ({ k, v }))} label={(r) => `From ${r.k}`} value={(r) => r.v} color="linear-gradient(90deg,#fb7185,#f43f5e)" /> : <Muted>No cancellations recorded with a step.</Muted>}
        </Card>
      </Split>
    </Stagger>
  );
}

// ───────────── traffic ─────────────

const Funnel = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 6px;
  li { display: grid; grid-template-columns: minmax(110px, 170px) minmax(0, 1fr) 86px; gap: 12px; align-items: center; font-size: 14px; }
  li > span:first-child { font-weight: 600; }
  li > div { display: flex; justify-content: center; }
  li > div > i {
    display: block;
    height: 34px;
    border-radius: 10px;
    min-width: 6px;
    animation: funnelIn .7s cubic-bezier(.2,.7,.2,1) both;
  }
  li > b { text-align: end; font-variant-numeric: tabular-nums; }
  li > b small { display: block; color: var(--muted); font-weight: 600; font-size: 11.5px; }
  @keyframes funnelIn { from { transform: scaleX(0); opacity: 0; } to { transform: scaleX(1); opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { li > div > i { animation: none; } }
  @media (max-width: 520px) { li { grid-template-columns: 1fr 70px; } li > div { grid-column: 1 / -1; order: 3; justify-content: flex-start; } }
`;
const FUNNEL_COLORS = ["#c7d2fe", "#a5b4fc", "#818cf8", "#6366f1", "#14b8a6"];

function TrafficTab({ d }) {
  const top = Math.max(1, ...d.funnel.map((x) => x.count));
  return (
    <Stagger>
      <KpiGrid>
        <Kpi icon={FiEye} label="Menu visits" num={d.visits} color="#5b5bf0" />
        <Kpi icon={FiUsers} label="Unique visitors" num={d.unique_visitors} color="#8b5cf6" />
        <Kpi icon={FiPercent} label="Conversion" value={pct(d.conversion)} hint="orders started ÷ visits" color="#14b8a6" />
        <Kpi icon={FiLogOut} label="Left right away" value={pct(d.bounce_rate)} hint="bounce rate" color="#f59e0b" />
      </KpiGrid>
      <Card>
        <CardHead title="From visit to order started" note={'"Viewed an item" can exceed visits: one visit often opens several items'} />
        <Funnel>
          {d.funnel.map((r, i) => {
            const prev = i ? d.funnel[i - 1].count : null;
            return (
              <li key={r.step}>
                <span>{r.step}</span>
                <div><i style={{ width: `${Math.max(2, (r.count / top) * 100)}%`, background: FUNNEL_COLORS[i % FUNNEL_COLORS.length], animationDelay: `${i * 80}ms` }} /></div>
                <b>{r.count.toLocaleString()}{prev ? <small>{pct(r.count / prev)} of previous</small> : null}</b>
              </li>
            );
          })}
        </Funnel>
      </Card>
      <Split>
        <Card>
          <CardHead title="Where visitors come from" />
          <Donut rows={d.sources.map((r) => ({ label: r.source, value: r.visits }))} centerLabel="visits" size={130} />
        </Card>
        <Card>
          <CardHead title="Devices" />
          <Donut rows={d.devices.map((r) => ({ label: r.device.replace(/^\w/, (c) => c.toUpperCase()), value: r.visits }))} centerLabel="visits" size={130} />
        </Card>
        {d.searches.length > 0 && (
          <Card>
            <CardHead title="What people search for" />
            <BarList rows={d.searches.slice(0, 8)} label={(r) => `“${r.term}”`} value={(r) => r.count} color="linear-gradient(90deg,#8b5cf6,#ec4899)" />
          </Card>
        )}
      </Split>
    </Stagger>
  );
}

// ───────────── loyalty ─────────────

function LoyaltyTab({ d }) {
  if (!d.enabled) return <Notice>The loyalty card isn't running for this restaurant yet. Ask Menugic to switch it on.</Notice>;
  return (
    <Stagger>
      <KpiGrid>
        <Kpi icon={FiUsers} label="Members" num={d.members} hint={`${d.new_members} new in this period`} color="#5b5bf0" />
        <Kpi icon={FiStar} label="Stamps given" num={d.stamps} color="#f59e0b" />
        <Kpi icon={FiGift} label="Rewards unlocked" num={d.rewards_unlocked} hint={`${d.rewards_used} used`} color="#ec4899" />
        <Kpi icon={FiSend} label="Campaigns sent" num={d.campaigns} hint={`${d.marketing_sent} messages`} color="#14b8a6" />
        <Kpi icon={FiFileText} label="Receipts & alerts" num={d.utility_sent} color="#0ea5e9" />
        <Kpi icon={FiMousePointer} label="Said stop to offers" num={d.opt_outs} color="#94a3b8" />
      </KpiGrid>
    </Stagger>
  );
}

// ───────────── page ─────────────

const Toolbar = styled(Card)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
`;

export default function Reports() {
  const [tab, setTab] = useState("sales");
  const [range, setRange] = useState(rangeOf("30d"));
  const [type, setType] = useState("");
  const [data, setData] = useState({});
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(null);
  const params = useMemo(() => ({ from: range.from, to: range.to, type: type || undefined }), [range, type]);
  const key = `${tab}|${params.from}|${params.to}|${params.type || ""}`;

  const load = useCallback(async () => {
    setError(null);
    try {
      const d = await adminGet(`/analytics/reports/${tab}`, params);
      setData((x) => ({ ...x, [key]: d }));
    } catch (e) {
      setError(e.message);
    }
  }, [tab, params, key]);
  useEffect(() => {
    if (!data[key]) load();
  }, [key, load, data]);

  const download = async (kind) => {
    setBusy(kind);
    try {
      await adminDownload(`/analytics/reports/${kind === "pdf" ? "pdf" : "export"}`, params, `report.${kind === "pdf" ? "pdf" : "xlsx"}`);
    } catch (e) {
      setError("Couldn't prepare the file. Try again.");
    } finally {
      setBusy(null);
    }
  };

  const d = data[key];
  return (
    <Section>
      <Row $between $wrap style={{ alignItems: "flex-end" }}>
        <div>
          <H1 style={{ fontSize: 26, display: "flex", alignItems: "center", gap: 10 }}><FiBarChart2 style={{ color: "var(--accent)" }} aria-hidden="true" />Reports</H1>
          <Muted>{rangeName(range)} · {range.from} → {range.to} · Beirut time · cancelled excluded from value</Muted>
          <Muted $small>{STARTED} = {STARTED_HELP}</Muted>
        </div>
        <Row $gap="8px">
          <Button $variant="ghost" disabled={Boolean(busy)} onClick={() => download("xlsx")}><FiDownload aria-hidden="true" />{busy === "xlsx" ? "Preparing…" : "Excel"}</Button>
          <Button disabled={Boolean(busy)} onClick={() => download("pdf")}><FiFileText aria-hidden="true" />{busy === "pdf" ? "Preparing…" : "PDF report"}</Button>
        </Row>
      </Row>
      <Toolbar $tight>
        <Tabs role="tablist" aria-label="Report">
          {TABS.map(([k, l, Icon]) => <TabBtn key={k} role="tab" aria-selected={tab === k} $active={tab === k} onClick={() => setTab(k)}><Icon aria-hidden="true" />{l}</TabBtn>)}
        </Tabs>
        <Row $wrap $gap="8px">
          <DateRange value={range} onChange={setRange} />
          <Select value={type} onChange={(e) => setType(e.target.value)} style={{ width: "auto", minHeight: 40, fontSize: 14 }} aria-label="Order type">
            <option value="">All order types</option>
            <option value="Delivery">Delivery</option>
            <option value="TakeAway">Takeaway</option>
            <option value="DineIn">Dine-in</option>
          </Select>
        </Row>
      </Toolbar>
      {error && <Notice $tone="bad">{error}</Notice>}
      {!d && !error && <Spinner />}
      {d && tab === "sales" && <SalesTab d={d} range={range} key={key} />}
      {d && tab === "products" && <ProductsTab d={d} key={key} />}
      {d && tab === "customers" && <CustomersTab d={d} key={key} />}
      {d && tab === "operations" && <OperationsTab d={d} key={key} />}
      {d && tab === "traffic" && <TrafficTab d={d} key={key} />}
      {d && tab === "loyalty" && <LoyaltyTab d={d} key={key} />}
    </Section>
  );
}


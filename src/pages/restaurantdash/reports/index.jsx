/**
 * Owner → Reports (VIP). Replaces Analytics + the PDF Report page. Every
 * number comes from the backend metrics service (same as the Orders list):
 * revenue skips cancelled orders, currencies stay apart, days are Beirut time.
 * Tabs: Sales, Products, Customers, Operations, Menu traffic, Loyalty.
 */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import {
  adminGet, adminDownload, money, moneyMap, pct, rangeOf, DateRange, Kpi, KpiGrid, Section,
  Button, Card, H1, H2, Muted, Notice, Row, Select, Spinner, TabBtn, Tabs, Table, Scroll,
} from "../kit";

const TABS = [["sales", "Sales"], ["products", "Products"], ["customers", "Customers"], ["operations", "Operations"], ["traffic", "Menu traffic"], ["loyalty", "Loyalty"]];
const TYPE = { Delivery: "Delivery", TakeAway: "Takeaway", DineIn: "Dine-in", unknown: "Unknown" };
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Bars = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
const BarRow = styled.div`
  display: grid;
  grid-template-columns: minmax(90px, 38%) 1fr auto;
  gap: 10px;
  align-items: center;
  font-size: 14px;
  span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  i { display: block; height: 8px; border-radius: 4px; background: var(--brand); }
  b { font-variant-numeric: tabular-nums; font-weight: 600; }
`;
const Track = styled.div`
  background: var(--soft);
  border-radius: 4px;
`;
function HBars({ rows, label, value, fmt = (v) => v.toLocaleString() }) {
  const max = Math.max(1, ...rows.map(value));
  if (!rows.length) return <Muted>No data in this period.</Muted>;
  return (
    <Bars>
      {rows.map((r, i) => (
        <BarRow key={i}>
          <span title={label(r)}>{label(r)}</span>
          <Track><i style={{ width: `${(value(r) / max) * 100}%` }} /></Track>
          <b>{fmt(value(r), r)}</b>
        </BarRow>
      ))}
    </Bars>
  );
}

const Heat = styled.div`
  display: grid;
  grid-template-columns: 40px repeat(24, minmax(14px, 1fr));
  gap: 2px;
  font-size: 11px;
  min-width: 520px;
  div { aspect-ratio: 1; border-radius: 3px; }
`;
function Heatmap({ grid }) {
  const max = Math.max(1, ...grid.flat());
  return (
    <Scroll>
      <Heat role="img" aria-label="Orders by weekday and hour">
        <span />
        {Array.from({ length: 24 }, (_, h) => <Muted key={h} $small style={{ textAlign: "center", aspectRatio: "auto" }}>{h % 3 === 0 ? h : ""}</Muted>)}
        {grid.map((row, d) => (
          <React.Fragment key={d}>
            <Muted $small style={{ aspectRatio: "auto", alignSelf: "center" }}>{DAYS[d]}</Muted>
            {row.map((n, h) => <div key={h} title={`${DAYS[d]} ${h}:00 · ${n} orders`} style={{ background: n ? `rgba(31,41,55,${0.15 + (0.85 * n) / max})` : "var(--soft)" }} />)}
          </React.Fragment>
        ))}
      </Heat>
    </Scroll>
  );
}

const revenueOf = (byCurrency, cur) => (byCurrency && byCurrency[cur] ? byCurrency[cur].revenue : 0);

function SalesTab({ d }) {
  const cur = d.default_currency;
  const s = d.summary;
  const chart = d.series.map((x) => ({ key: x.key, Orders: x.orders, Revenue: x.revenue[cur] || 0 }));
  const others = Object.keys(s.byCurrency).filter((c) => c !== cur);
  return (
    <>
      <KpiGrid>
        <Kpi label="Orders" value={s.orders.toLocaleString()} delta={d.changes.orders} hint={`vs ${d.previous.from} → ${d.previous.to}`} />
        <Kpi label="Revenue" value={moneyMap(s.byCurrency, "revenue")} delta={d.changes[`revenue_${cur}`]} hint="excl. cancelled" />
        <Kpi label="Average order" value={moneyMap(s.byCurrency, "aov")} delta={d.changes[`aov_${cur}`]} />
        <Kpi label="Cancelled" value={`${s.cancelled} (${pct(s.cancelled_rate)})`} />
      </KpiGrid>
      <Card>
        <Row $between $wrap><H2>Orders and revenue by {d.group_by}</H2><Muted $small>Revenue in {cur === "lb" ? "L.L." : "$"}{others.length ? ` (also ${others.map((c) => moneyMap({ [c]: s.byCurrency[c] }, "revenue")).join(", ")} in other currencies)` : ""}</Muted></Row>
        <div style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer>
            <ComposedChart data={chart} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="#eef0f3" vertical={false} />
              <XAxis dataKey="key" tick={{ fontSize: 11 }} tickFormatter={(k) => (d.group_by === "month" ? k : k.slice(5))} />
              <YAxis yAxisId="o" allowDecimals={false} tick={{ fontSize: 11 }} width={32} />
              <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 11 }} width={70} tickFormatter={(v) => (v >= 1e6 ? `${v / 1e6}M` : v >= 1e3 ? `${v / 1e3}k` : v)} />
              <Tooltip formatter={(v, name) => (name === "Revenue" ? money(v, cur) : v)} />
              <Legend />
              <Bar yAxisId="o" dataKey="Orders" fill="#cbd2dc" radius={[3, 3, 0, 0]} />
              <Line yAxisId="r" dataKey="Revenue" stroke="#1f2937" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <H2>Busiest times</H2>
        <Muted $small>Orders by weekday and hour (Beirut). Darker = more orders.</Muted>
        <Heatmap grid={d.heatmap} />
      </Card>
      <Row $wrap style={{ alignItems: "stretch" }}>
        <Card style={{ flex: 1, minWidth: 260 }}><H2>Order type</H2><HBars rows={d.by_type} label={(r) => TYPE[r.key] || r.key} value={(r) => r.orders} fmt={(v, r) => `${v} · ${money(revenueOf({ [cur]: { revenue: r.revenue[cur] || 0 } }, cur), cur)}`} /></Card>
        <Card style={{ flex: 1, minWidth: 260 }}><H2>Payment</H2><HBars rows={d.by_payment} label={(r) => r.key.replace(/_/g, " ")} value={(r) => r.orders} /></Card>
        {d.by_branch.length > 1 && <Card style={{ flex: 1, minWidth: 260 }}><H2>Branches</H2><HBars rows={d.by_branch} label={(r) => r.key} value={(r) => r.orders} /></Card>}
      </Row>
    </>
  );
}

function ProductsTab({ d }) {
  const cur = d.default_currency;
  return (
    <>
      <Card>
        <H2>Best sellers</H2>
        <Scroll>
          <Table>
            <thead><tr><th>#</th><th>Item</th><th style={{ textAlign: "end" }}>Sold</th><th style={{ textAlign: "end" }}>In orders</th><th style={{ textAlign: "end" }}>Revenue</th></tr></thead>
            <tbody>
              {d.best_sellers.slice(0, 25).map((p, i) => (
                <tr key={p.name}><td>{i + 1}</td><td>{p.name}</td><td style={{ textAlign: "end" }}>{p.quantity}</td><td style={{ textAlign: "end" }}>{p.orders}</td><td style={{ textAlign: "end" }}>{moneyMap(p.revenue) || money(0, cur)}</td></tr>
              ))}
            </tbody>
          </Table>
        </Scroll>
      </Card>
      <Row $wrap style={{ alignItems: "stretch" }}>
        <Card style={{ flex: 1, minWidth: 280 }}><H2>Categories</H2><HBars rows={d.by_category} label={(r) => r.category} value={(r) => r.quantity} fmt={(v) => `×${v}`} /></Card>
        <Card style={{ flex: 1, minWidth: 280 }}><H2>Most chosen options</H2><HBars rows={d.options.slice(0, 12)} label={(r) => r.option} value={(r) => r.quantity} fmt={(v) => `×${v}`} /></Card>
      </Row>
      <Row $wrap style={{ alignItems: "stretch" }}>
        <Card style={{ flex: 1, minWidth: 280 }}>
          <H2>Often ordered together</H2>
          {d.together.length ? <HBars rows={d.together} label={(r) => r.pair} value={(r) => r.orders} fmt={(v) => `${v} orders`} /> : <Muted>Not enough orders yet.</Muted>}
        </Card>
        <Card style={{ flex: 1, minWidth: 280 }}>
          <H2>Never ordered in this period ({d.never_ordered.length})</H2>
          <Muted $small>Candidates for a photo, a better description, a promotion, or removal.</Muted>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{d.never_ordered.slice(0, 60).map((x) => <span key={x.id} style={{ background: "var(--soft)", borderRadius: 8, padding: "3px 8px", fontSize: 13 }}>{x.name}</span>)}</div>
        </Card>
      </Row>
    </>
  );
}

function CustomersTab({ d }) {
  return (
    <>
      <KpiGrid>
        <Kpi label="Customers who ordered" value={d.customers} />
        <Kpi label="New" value={d.new} hint="first order in this period" />
        <Kpi label="Returning" value={d.returning} />
        <Kpi label="Repeat rate" value={pct(d.repeat_rate)} hint="ordered 2+ times in the period" />
        <Kpi label="Lapsed 60+ days" value={d.lapsed_60} hint="worth a win-back campaign" />
      </KpiGrid>
      <Card>
        <H2>Top customers</H2>
        <Scroll>
          <Table>
            <thead><tr><th>Customer</th><th>Phone</th><th style={{ textAlign: "end" }}>Orders</th><th style={{ textAlign: "end" }}>Spent</th></tr></thead>
            <tbody>{d.top.map((p) => <tr key={p.phone}><td>{p.name || "—"}</td><td dir="ltr">{p.phone}</td><td style={{ textAlign: "end" }}>{p.orders}</td><td style={{ textAlign: "end" }}>{moneyMap(p.spent)}</td></tr>)}</tbody>
          </Table>
        </Scroll>
      </Card>
    </>
  );
}

function OperationsTab({ d }) {
  const from = Object.entries(d.cancelled_from || {});
  return (
    <>
      <KpiGrid>
        <Kpi label="Average time to ready" value={d.avg_prep_minutes == null ? "—" : `${d.avg_prep_minutes} min`} hint={`${d.measured_orders} orders measured`} />
        <Kpi label="Average time to done" value={d.avg_complete_minutes == null ? "—" : `${d.avg_complete_minutes} min`} />
        <Kpi label="Cancelled" value={`${d.cancelled} (${pct(d.cancelled_rate)})`} />
        <Kpi label="Open right now" value={d.open_now} />
      </KpiGrid>
      {d.avg_prep_minutes == null && <Notice>Times appear once staff move orders through Preparing → Ready → Completed (Orders page or the counter screen).</Notice>}
      <Row $wrap style={{ alignItems: "stretch" }}>
        <Card style={{ flex: 1, minWidth: 280 }}><H2>Peak hours</H2><HBars rows={d.peak_hours} label={(r) => `${DAYS[r.weekday]} ${String(r.hour).padStart(2, "0")}:00`} value={(r) => r.orders} fmt={(v) => `${v} orders`} /></Card>
        <Card style={{ flex: 1, minWidth: 280 }}><H2>When orders get cancelled</H2>{from.length ? <HBars rows={from.map(([k, v]) => ({ k, v }))} label={(r) => `from ${r.k}`} value={(r) => r.v} /> : <Muted>No cancellations recorded with a step.</Muted>}</Card>
      </Row>
    </>
  );
}

function TrafficTab({ d }) {
  const top = Math.max(1, d.funnel[0].count);
  return (
    <>
      <KpiGrid>
        <Kpi label="Menu visits" value={d.visits.toLocaleString()} />
        <Kpi label="Unique visitors" value={d.unique_visitors.toLocaleString()} />
        <Kpi label="Conversion" value={pct(d.conversion)} hint="real orders ÷ visits" />
        <Kpi label="Left right away" value={pct(d.bounce_rate)} hint="bounce rate" />
      </KpiGrid>
      <Card>
        <H2>From visit to order</H2>
        <HBars rows={d.funnel} label={(r) => r.step} value={(r) => r.count} fmt={(v) => `${v.toLocaleString()} · ${pct(v / top)}`} />
        <Muted $small>"Viewed an item" can exceed visits: one visit often opens several items.</Muted>
      </Card>
      <Row $wrap style={{ alignItems: "stretch" }}>
        <Card style={{ flex: 1, minWidth: 260 }}><H2>Where visitors come from</H2><HBars rows={d.sources} label={(r) => r.source} value={(r) => r.visits} /></Card>
        <Card style={{ flex: 1, minWidth: 260 }}><H2>Devices</H2><HBars rows={d.devices} label={(r) => r.device} value={(r) => r.visits} /></Card>
        {d.searches.length > 0 && <Card style={{ flex: 1, minWidth: 260 }}><H2>What people search for</H2><HBars rows={d.searches} label={(r) => r.term} value={(r) => r.count} /></Card>}
      </Row>
    </>
  );
}

function LoyaltyTab({ d }) {
  if (!d.enabled) return <Notice>The loyalty card isn't running for this restaurant yet. Ask Menugic to switch it on.</Notice>;
  return (
    <KpiGrid>
      <Kpi label="Members" value={d.members} hint={`${d.new_members} new in this period`} />
      <Kpi label="Stamps" value={d.stamps} />
      <Kpi label="Rewards unlocked" value={d.rewards_unlocked} hint={`${d.rewards_used} used`} />
      <Kpi label="Campaigns sent" value={d.campaigns} hint={`${d.marketing_sent} messages`} />
      <Kpi label="Receipts & alerts" value={d.utility_sent} />
      <Kpi label="Said stop to offers" value={d.opt_outs} />
    </KpiGrid>
  );
}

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
      <Row $between $wrap>
        <div>
          <H1>Reports</H1>
          <Muted>{range.from} → {range.to} · Beirut time · cancelled orders excluded from revenue</Muted>
        </div>
        <Row $gap="6px">
          <Button $variant="ghost" disabled={Boolean(busy)} onClick={() => download("xlsx")}>{busy === "xlsx" ? "Preparing…" : "Excel"}</Button>
          <Button $variant="ghost" disabled={Boolean(busy)} onClick={() => download("pdf")}>{busy === "pdf" ? "Preparing…" : "PDF"}</Button>
        </Row>
      </Row>
      <Card $tight>
        <Row $wrap $gap="10px">
          <DateRange value={range} onChange={setRange} />
          <Select value={type} onChange={(e) => setType(e.target.value)} style={{ width: "auto", minHeight: 40 }} aria-label="Order type">
            <option value="">All order types</option>
            <option value="Delivery">Delivery</option>
            <option value="TakeAway">Takeaway</option>
            <option value="DineIn">Dine-in</option>
          </Select>
        </Row>
      </Card>
      <Tabs>{TABS.map(([k, l]) => <TabBtn key={k} $active={tab === k} onClick={() => setTab(k)}>{l}</TabBtn>)}</Tabs>
      {error && <Notice $tone="bad">{error}</Notice>}
      {!d && !error && <Spinner />}
      {d && tab === "sales" && <SalesTab d={d} />}
      {d && tab === "products" && <ProductsTab d={d} />}
      {d && tab === "customers" && <CustomersTab d={d} />}
      {d && tab === "operations" && <OperationsTab d={d} />}
      {d && tab === "traffic" && <TrafficTab d={d} />}
      {d && tab === "loyalty" && <LoyaltyTab d={d} />}
    </Section>
  );
}

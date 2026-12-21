/**
 * Owner → Today (VIP dashboard): today vs yesterday at the same time, open
 * orders, orders per hour, menu visits and things that need attention.
 * Refreshes every minute; numbers come from the same metrics as Reports.
 */
import React, { useCallback, useEffect, useState } from "react";
import { adminGet, moneyMap, timeOnly, StatusPill, Kpi, KpiGrid, Section, Button, Card, H1, H2, Muted, Notice, Row, Spinner, money } from "../kit";

const TYPE = { Delivery: "Delivery", TakeAway: "Takeaway", DineIn: "Dine-in" };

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
  const maxH = Math.max(1, ...d.hourly);
  const nowHour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", hourCycle: "h23" }).format(new Date()));

  return (
    <Section>
      <Row $between $wrap>
        <div>
          <H1>Today</H1>
          <Muted>{new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", weekday: "long", day: "numeric", month: "long" }).format(new Date())} · updates every minute</Muted>
        </div>
        <Row $gap="6px">
          <Button $variant="ghost" onClick={() => setSection && setSection("Orders")}>All orders</Button>
          <Button $variant="ghost" onClick={() => setSection && setSection("Reports")}>Reports</Button>
        </Row>
      </Row>
      {d.alerts.map((a, i) => (
        <Notice key={i} $tone="warn">
          <Row $between $wrap><span>{a.text}</span>{a.section && setSection && <Button $variant="ghost" onClick={() => setSection(a.section)}>Open</Button>}</Row>
        </Notice>
      ))}
      <KpiGrid>
        <Kpi label="Orders today" value={s.orders} delta={d.changes.orders} hint={`yesterday by now: ${y.orders}`} />
        <Kpi label="Revenue today" value={moneyMap(s.byCurrency, "revenue")} hint={`yesterday by now: ${moneyMap(y.byCurrency, "revenue")}`} />
        <Kpi label="Average order" value={moneyMap(s.byCurrency, "aov")} />
        <Kpi label="Menu visits today" value={d.visits.toLocaleString()} hint={d.visits ? `${((s.orders / d.visits) * 100).toFixed(1)}% ordered` : null} />
      </KpiGrid>
      <Card>
        <H2>Orders per hour</H2>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 110 }} role="img" aria-label="Orders per hour today">
          {d.hourly.map((n, h) => (
            <div key={h} title={`${h}:00 · ${n} orders`} style={{ flex: 1, height: `${Math.max(2, (n / maxH) * 100)}%`, background: h === nowHour ? "var(--ok)" : n ? "var(--brand)" : "var(--line)", borderRadius: "3px 3px 0 0" }} />
          ))}
        </div>
        <Row $between><Muted $small>00:00</Muted><Muted $small>12:00</Muted><Muted $small>23:00</Muted></Row>
      </Card>
      <Card>
        <Row $between><H2>Open orders ({d.open_orders.length})</H2><Button $variant="link" onClick={() => setSection && setSection("Orders")}>Manage</Button></Row>
        {d.open_orders.length === 0 && <Muted>Nothing waiting. 🎉</Muted>}
        {d.open_orders.map((o) => (
          <Row key={o.id} $between $wrap style={{ borderBottom: "1px solid var(--line)", paddingBottom: 8 }}>
            <div>
              <strong>{o.order_number || `#${o.id}`}</strong> <Muted as="span" $small>· {timeOnly(o.order_date)} · {TYPE[o.delivery_type] || o.delivery_type} · {o.customer_name || "—"}</Muted>
            </div>
            <Row $gap="8px"><span>{money(o.total, o.currency || d.default_currency)}</span><StatusPill status={o.status} delivery={o.delivery_type === "Delivery"} /></Row>
          </Row>
        ))}
      </Card>
    </Section>
  );
}

/**
 * Owner → Orders started (VIP). Every row is a checkout saved before WhatsApp
 * opened (DR-002), so the screen says "orders started". Search (order number, name, phone, item), filters,
 * period, server-side sort and pages, totals that skip cancelled orders and
 * keep currencies apart, a new-order alert, CSV/Excel export, and an order
 * panel with items + options, timeline, customer history, next-step actions,
 * WhatsApp and receipt printing.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiClock, FiDollarSign, FiShoppingBag, FiTrendingUp } from "react-icons/fi";
import { getCookie } from "../../../utilities/manageCookies";
import {
  adminGet, adminSend, useDebounced, money, moneyMap, dateTime, timeOnly, StatusPill, STATUS, rangeOf, DateRange,
  Kpi, KpiGrid, DataTable, ExportButtons, SidePanel, Section, Button, Card, H1, H2, Input, Muted, Notice, Row, Select, Spinner, TabBtn, Tabs, pct, Avatar,
} from "../kit";
import { printReceipt } from "./receipt";
import { STARTED, STARTED_AVERAGE, STARTED_HELP, STARTED_VALUE, startedCount } from "../orderWording";

const NEXT = { pending: "preparing", confirmed: "preparing", preparing: "ready", ready: "completed" };
const POLL_MS = 15000;
const nextLabel = (o) => {
  const to = NEXT[o.status];
  if (to === "preparing") return "Start preparing";
  if (to === "ready") return o.type === "Delivery" ? "On the way" : "Ready";
  if (to === "completed") return o.type === "Delivery" ? "Delivered" : "Completed";
  return null;
};

// A short two-tone chime (Web Audio; only plays after the owner has clicked on the page).
const chime = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [880, 1320].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.18);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + i * 0.18 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.18 + 0.3);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.18);
      o.stop(ctx.currentTime + i * 0.18 + 0.32);
    });
  } catch (e) {
    /* no audio */
  }
};

const restaurantLabel = () => {
  try {
    const u = JSON.parse(getCookie("userInfo") || "{}");
    return String(u.restaurant_name || "").split("-").map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");
  } catch (e) {
    return "";
  }
};

function OrderPanel({ id, onClose, onChanged }) {
  const [o, setO] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [follow, setFollow] = useState(null);
  const [cancelArm, setCancelArm] = useState(false);

  const load = useCallback(() => adminGet(`/orders/admin/${id}`).then((d) => setO(d.order)).catch((e) => setError(e.message)), [id]);
  useEffect(() => {
    load();
  }, [load]);

  const move = async (to) => {
    setBusy(true);
    setCancelArm(false);
    try {
      const r = await adminSend("patch", `/orders/${id}/status`, { status: to });
      setFollow(r.order || null);
      await load();
      onChanged();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!o) return <SidePanel onClose={onClose} label="Order started">{error ? <Notice $tone="bad">{error}</Notice> : <Spinner />}</SidePanel>;
  const statusUrl = o.status_url;
  const wa = o.customer_phone ? `https://wa.me/${o.customer_phone.replace(/\D/g, "")}` : null;

  return (
    <SidePanel onClose={onClose} label={`Order started ${o.number}`}>
      <Row $between>
        <div>
          <H1>{o.number}</H1>
          <Muted>{dateTime(o.date)} · {o.type_label}{o.table_number ? ` · table ${o.table_number}` : ""}{o.branch ? ` · ${o.branch}` : ""}</Muted>
        </div>
        <Button $variant="ghost" onClick={onClose} aria-label="Close">✕</Button>
      </Row>

      <Card>
        <Row $between $wrap>
          <StatusPill status={o.status} delivery={o.type === "Delivery"} />
          {o.prep_minutes != null && <Muted $small>Ready in {o.prep_minutes} min</Muted>}
        </Row>
        {NEXT[o.status] && (
          <Row $wrap>
            <Button $big disabled={busy} onClick={() => move(NEXT[o.status])}>{nextLabel(o)}</Button>
            {cancelArm ? (
              <Button $variant="danger" disabled={busy} onClick={() => move("cancelled")}>Confirm cancel</Button>
            ) : (
              <Button $variant="ghost" disabled={busy} onClick={() => setCancelArm(true)}>Cancel order</Button>
            )}
          </Row>
        )}
        {follow && follow.whatsapp_link && !follow.queued && (
          <Button $variant="whatsapp" onClick={() => window.open(follow.whatsapp_link, "_blank", "noopener")}>Tell the customer on WhatsApp</Button>
        )}
        {follow && follow.auto_stamp && (
          <Notice $tone={follow.auto_stamp.ok ? "ok" : "warn"}>{follow.auto_stamp.ok ? `Loyalty stamp added (${follow.auto_stamp.stamps}/${follow.auto_stamp.needed}).` : `No loyalty stamp: ${follow.auto_stamp.message}.`}</Notice>
        )}
        <Row $wrap $gap="6px">
          <Button $variant="ghost" onClick={() => printReceipt(o, o.branch || restaurantLabel(), "80mm")}>Print receipt</Button>
          <Button $variant="ghost" onClick={() => printReceipt(o, o.branch || restaurantLabel(), "a4")}>Print A4</Button>
          {wa && <Button $variant="ghost" onClick={() => window.open(wa, "_blank", "noopener")}>WhatsApp customer</Button>}
          {statusUrl && <Button $variant="ghost" onClick={() => window.open(statusUrl, "_blank", "noopener")}>Status page</Button>}
        </Row>
      </Card>

      <Card>
        <H2>Items</H2>
        {o.items.map((i, n) => (
          <div key={n} style={{ borderBottom: "1px solid var(--line)", paddingBottom: 8 }}>
            <Row $between>
              <strong>{i.quantity} × {i.name}</strong>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>{money(i.line_total, o.currency)}</span>
            </Row>
            {i.options.map((opt) => <Muted key={opt} $small>{opt}</Muted>)}
          </div>
        ))}
        {Number(o.subtotal) > 0 && Number(o.subtotal) !== Number(o.total) && <Row $between><Muted>Subtotal</Muted><span>{money(o.subtotal, o.currency)}</span></Row>}
        {o.delivery_zone && <Row $between><Muted>Delivery · {o.delivery_zone}</Muted><span>{money(o.delivery_fee, o.currency)}</span></Row>}
        <Row $between><strong>Total</strong><strong>{money(o.total, o.currency)}</strong></Row>
        <Muted $small>Payment: {o.payment_method || "—"} · {o.payment_status || "—"}{o.paid_at ? ` · paid ${dateTime(o.paid_at)}` : ""}</Muted>
        {o.note && <Notice>Note: {o.note}</Notice>}
      </Card>

      <Card>
        <H2>Customer</H2>
        <strong>{o.customer_name || "—"}</strong>
        {o.customer_phone && <Muted dir="ltr">{o.customer_phone}</Muted>}
        {o.delivery_zone && <Muted>Area: {o.delivery_zone}</Muted>}
        {o.customer_address && <Muted>{o.customer_address}</Muted>}
        {o.map_url && <Button $variant="link" onClick={() => window.open(o.map_url, "_blank", "noopener")}>Open location on the map</Button>}
        {o.customer && (
          <Muted $small>
            {startedCount(o.customer.orders)} in total · worth {moneyMap(o.customer.spent, "revenue")} · customer since {dateTime(o.customer.first_order)}
          </Muted>
        )}
      </Card>

      <Card>
        <H2>Timeline</H2>
        {o.timeline.map((t, n) => (
          <Row key={n} $between>
            <span>{t.status === "received" ? "Order started (WhatsApp opened)" : (STATUS[t.status] || { label: t.status }).label}{t.by ? <Muted as="span" $small> · {t.by}</Muted> : null}</span>
            <Muted $small>{dateTime(t.at)}</Muted>
          </Row>
        ))}
      </Card>
      {error && <Notice $tone="bad">{error}</Notice>}
    </SidePanel>
  );
}

const STATUS_TABS = ["", "pending", "confirmed", "preparing", "ready", "completed", "cancelled"];

export default function Orders() {
  const [range, setRange] = useState(rangeOf("30d"));
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [branch, setBranch] = useState("");
  const [payment, setPayment] = useState("");
  const [search, setSearch] = useState("");
  const q = useDebounced(search, 300);
  const [sort, setSort] = useState({ sort: "date", dir: "desc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [fresh, setFresh] = useState(new Set());
  const lastSeen = useRef(null);

  const params = useMemo(
    () => ({ from: range.from, to: range.to, status: status || undefined, type: type || undefined, branch_id: branch || undefined, payment: payment || undefined, q: q || undefined, sort: sort.sort, dir: sort.dir, page, page_size: pageSize }),
    [range, status, type, branch, payment, q, sort, page, pageSize]
  );
  useEffect(() => setPage(1), [range, status, type, branch, payment, q, sort, pageSize]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await adminGet("/orders/admin/list", params));
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [params]);
  useEffect(() => {
    load();
  }, [load]);

  // New-order alert: watch today's newest order id.
  useEffect(() => {
    const check = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const today = rangeOf("today");
        const r = await adminGet("/orders/admin/list", { from: today.from, to: today.to, sort: "date", dir: "desc", page: 1, page_size: 25 });
        const ids = r.orders.map((o) => o.id);
        const max = Math.max(0, ...ids);
        if (lastSeen.current != null && max > lastSeen.current) {
          const newOnes = ids.filter((x) => x > lastSeen.current);
          setFresh((s) => new Set([...s, ...newOnes]));
          document.title = `(${newOnes.length}) New order started · Menugic`;
          chime();
          load();
        }
        lastSeen.current = Math.max(lastSeen.current || 0, max);
      } catch (e) {
        /* keep polling */
      }
    };
    check();
    const t = setInterval(check, POLL_MS);
    const reset = () => {
      document.title = "Menugic";
    };
    window.addEventListener("focus", reset);
    return () => {
      clearInterval(t);
      window.removeEventListener("focus", reset);
    };
  }, [load]);

  const s = data && data.summary;
  const counts = (data && data.status_counts) || {};
  const all = Object.values(counts).reduce((a, b) => a + b, 0);
  const exportParams = { ...params, page: undefined, page_size: undefined, sort: undefined, dir: undefined };

  const columns = [
    { key: "number", label: "Order", sort: "number", render: (o) => <strong>{o.number}</strong> },
    { key: "date", label: "Time", sort: "date", render: (o) => dateTime(o.date) },
    { key: "customer", label: "Customer", sort: "customer", render: (o) => <Row $gap="10px"><Avatar name={o.customer_name || o.customer_phone || "?"} size={30} /><div style={{ minWidth: 0 }}><div>{o.customer_name || "—"}</div><Muted $small dir="ltr">{o.customer_phone || ""}</Muted></div></Row> },
    { key: "type", label: "Type", sort: "type", render: (o) => <div><div>{o.type_label}</div>{o.branch && <Muted $small>{o.branch}</Muted>}</div> },
    { key: "items", label: "Items", align: "end", render: (o) => o.items_count },
    { key: "total", label: "Total", sort: "total", align: "end", render: (o) => <strong>{money(o.total, o.currency)}</strong> },
    { key: "payment", label: "Payment", render: (o) => <Muted $small>{o.payment_method}</Muted> },
    { key: "status", label: "Status", sort: "status", render: (o) => <StatusPill status={o.status} delivery={o.type === "Delivery"} /> },
  ];

  return (
    <Section onClick={() => fresh.size && (document.title = "Menugic")}>
      <Row $between $wrap>
        <div>
          <H1>{STARTED}</H1>
          <Muted>{range.from === range.to ? range.from : `${range.from} → ${range.to}`} · Beirut time</Muted>
          <Muted $small>{STARTED_HELP}</Muted>
        </div>
        <ExportButtons path="/orders/admin/export" params={exportParams} name="orders" />
      </Row>

      <Card $tight>
        <Row $wrap $gap="10px">
          <DateRange value={range} onChange={setRange} />
          <Input placeholder="Search order #, name, phone or item" value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, minWidth: 220, minHeight: 40 }} aria-label="Search orders started" />
        </Row>
        <Row $wrap $gap="8px">
          <Select value={type} onChange={(e) => setType(e.target.value)} style={{ width: "auto", minHeight: 40 }} aria-label="Type">
            <option value="">All types</option>
            <option value="Delivery">Delivery</option>
            <option value="TakeAway">Takeaway</option>
            <option value="DineIn">Dine-in</option>
          </Select>
          {data && data.branches.length > 1 && (
            <Select value={branch} onChange={(e) => setBranch(e.target.value)} style={{ width: "auto", minHeight: 40 }} aria-label="Branch">
              <option value="">All branches</option>
              {data.branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </Select>
          )}
          <Select value={payment} onChange={(e) => setPayment(e.target.value)} style={{ width: "auto", minHeight: 40 }} aria-label="Payment">
            <option value="">All payments</option>
            {["whatsapp", "cod", "pay_at_store", "card", "omt", "whish", "visa"].map((p) => <option key={p} value={p}>{p.replace(/_/g, " ")}</option>)}
          </Select>
          <Select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))} style={{ width: "auto", minHeight: 40 }} aria-label="Rows per page">
            {[25, 50, 100].map((n) => <option key={n} value={n}>{n} per page</option>)}
          </Select>
        </Row>
      </Card>

      <KpiGrid>
        <Kpi icon={FiShoppingBag} color="#5b5bf0" label={STARTED} value={s ? s.orders.toLocaleString() : "…"} hint={s && s.cancelled ? `+ ${s.cancelled} cancelled (${pct(s.cancelled_rate)})` : "excl. cancelled"} />
        <Kpi icon={FiDollarSign} color="#14b8a6" label={STARTED_VALUE} value={s ? moneyMap(s.byCurrency, "revenue") : "…"} hint="excl. cancelled" />
        <Kpi icon={FiTrendingUp} color="#8b5cf6" label={STARTED_AVERAGE} value={s ? moneyMap(s.byCurrency, "aov") : "…"} />
        <Kpi icon={FiClock} color="#f59e0b" label="Waiting" value={(counts.pending || 0) + (counts.confirmed || 0) + (counts.preparing || 0)} hint={`${counts.ready || 0} ready`} />
      </KpiGrid>

      <Tabs>
        {STATUS_TABS.map((st) => (
          <TabBtn key={st || "all"} $active={status === st} onClick={() => setStatus(st)}>
            {st ? STATUS[st].label : "All"} <span style={{ opacity: 0.7 }}>{st ? counts[st] || 0 : all}</span>
          </TabBtn>
        ))}
      </Tabs>

      <DataTable
        columns={columns}
        rows={(data && data.orders) || []}
        loading={loading}
        error={error}
        empty={q ? `No orders started match "${q}".` : "No orders started in this period."}
        sort={sort.sort}
        dir={sort.dir}
        onSort={(k, d) => setSort({ sort: k, dir: d })}
        page={page}
        pageSize={pageSize}
        total={(data && data.total) || 0}
        onPage={setPage}
        onRowClick={(o) => {
          setOpenId(o.id);
          setFresh((f) => {
            const n = new Set(f);
            n.delete(o.id);
            return n;
          });
        }}
        rowClass={(o) => (fresh.has(o.id) ? "fresh" : undefined)}
      />
      {fresh.size > 0 && <Notice $tone="warn">🔔 {fresh.size} new {fresh.size === 1 ? "order" : "orders"} started (highlighted). Last check {timeOnly(new Date())}.</Notice>}
      {openId && <OrderPanel id={openId} onClose={() => setOpenId(null)} onChanged={load} />}
    </Section>
  );
}

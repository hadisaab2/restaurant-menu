/**
 * Open orders for the counter: one big button for the next step
 * (Preparing → Ready / On the way → Completed). "Ready" hands staff the
 * pre-written WhatsApp message; "Completed" adds the loyalty stamp by itself.
 */
import React, { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { api, openWhatsApp } from "./api";
import { Button, Card, H2, Muted, Notice, Pill, Row, Spinner, TabBtn, Tabs } from "./ui";

const POLL_MS = 15000;
const NEXT = { pending: "preparing", confirmed: "preparing", preparing: "ready", ready: "completed" };
const TONE = { pending: "warn", confirmed: "warn", preparing: undefined, ready: "ok", completed: "ok", cancelled: "bad" };

const Items = styled.div`
  font-size: 14.5px;
  line-height: 1.5;
`;

const nextLabel = (o) => {
  const to = NEXT[o.status];
  if (to === "preparing") return "Start preparing";
  if (to === "ready") return o.delivery_type === "Delivery" ? "On the way" : "Ready";
  if (to === "completed") return o.delivery_type === "Delivery" ? "Delivered" : "Picked up";
  return null;
};
const statusLabel = (o) => (o.status === "ready" && o.delivery_type === "Delivery" ? "on the way" : o.status);
const ago = (d) => {
  const m = Math.max(0, Math.round((Date.now() - new Date(d)) / 60000));
  return m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} h ${m % 60} min ago`;
};

export default function OrdersScreen({ token }) {
  const [scope, setScope] = useState("open");
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(null);
  const [results, setResults] = useState({});
  const [cancelArm, setCancelArm] = useState(null); // order id waiting for "Confirm cancel"

  const load = useCallback(async () => {
    try {
      const r = await api.get("/staff/orders", { token, params: { scope } });
      setOrders(r.orders);
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  }, [token, scope]);

  useEffect(() => {
    setOrders(null);
    load();
    const id = setInterval(() => document.visibilityState === "visible" && load(), POLL_MS);
    return () => clearInterval(id);
  }, [load]);

  const move = async (o, to) => {
    setCancelArm(null);
    setBusy(o.id);
    try {
      const r = await api.post(`/staff/orders/${o.id}/status`, { status: to }, { token });
      setResults((x) => ({ ...x, [o.id]: r.order }));
      await load();
    } catch (e) {
      setResults((x) => ({ ...x, [o.id]: { error: e.message } }));
    } finally {
      setBusy(null);
    }
  };

  const shown = orders || [];
  const followUps = Object.entries(results).filter(([id]) => !shown.some((o) => String(o.id) === id));

  return (
    <>
      <Tabs>
        <TabBtn $active={scope === "open"} onClick={() => setScope("open")}>Open</TabBtn>
        <TabBtn $active={scope === "done"} onClick={() => setScope("done")}>Done today</TabBtn>
      </Tabs>
      {error && <Notice $tone="bad">{error}</Notice>}
      {followUps.map(([id, r]) =>
        r.auto_stamp ? (
          <Notice key={id} $tone={r.auto_stamp.ok ? "ok" : "warn"}>
            Order completed. {r.auto_stamp.ok ? `Stamp added (${r.auto_stamp.stamps}/${r.auto_stamp.needed}${r.auto_stamp.reward ? ", reward unlocked 🎉" : ""}).` : `No stamp: ${r.auto_stamp.message}.`}
            {r.auto_stamp.receipt_link && !r.auto_stamp.queued && (
              <Row style={{ marginTop: 8 }}><Button $variant="whatsapp" onClick={() => openWhatsApp(r.auto_stamp.receipt_link)}>Send stamp receipt</Button></Row>
            )}
          </Notice>
        ) : null
      )}
      {!orders && !error && <Spinner />}
      {orders && orders.length === 0 && <Card><Muted>{scope === "open" ? "No open orders right now." : "Nothing finished yet today."}</Muted></Card>}
      {shown.map((o) => {
        const r = results[o.id];
        return (
          <Card key={o.id}>
            <Row $between>
              <H2>{o.number}</H2>
              <Pill $tone={TONE[o.status]}>{statusLabel(o)}</Pill>
            </Row>
            <Muted $small>
              {o.delivery_type}{o.table_number ? ` · table ${o.table_number}` : ""} · {o.customer_name || "—"} · {ago(o.created_at)}
            </Muted>
            <Items>{o.items.map((i, n) => <div key={n}>{i.quantity} × {i.name}</div>)}</Items>
            {r && r.error && <Notice $tone="bad">{r.error}</Notice>}
            {o.status === "ready" && r && r.whatsapp_link && (
              r.queued ? <Muted>Customer told on WhatsApp automatically.</Muted> : (
                <Button $variant="whatsapp" $big onClick={() => openWhatsApp(r.whatsapp_link)}>Tell the customer on WhatsApp</Button>
              )
            )}
            {o.status === "ready" && !o.has_phone && <Muted $small>No phone on this order: call the customer by name.</Muted>}
            {NEXT[o.status] && (
              <Row>
                <Button $big $block disabled={busy === o.id} onClick={() => move(o, NEXT[o.status])}>{nextLabel(o)}</Button>
                {cancelArm === o.id ? (
                  <Button $variant="danger" disabled={busy === o.id} onClick={() => move(o, "cancelled")}>Confirm cancel</Button>
                ) : (
                  <Button $variant="ghost" disabled={busy === o.id} onClick={() => setCancelArm(o.id)} aria-label="Cancel order">✕</Button>
                )}
              </Row>
            )}
          </Card>
        );
      })}
    </>
  );
}

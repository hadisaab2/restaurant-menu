/**
 * /o/<token> on the restaurant's subdomain: the customer's live order page.
 * Polls every 10 s until the order is done; no login, no phone shown.
 */
import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { api } from "./api";
import { t, formatMoney, formatTime } from "./i18n";
import { Brand, Button, Card, H1, H2, Muted, Notice, Page, Row, Spinner, Wrap } from "./ui";

const POLL_MS = 10000;
const DONE = ["completed", "cancelled"];

const Steps = styled.ol`
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
`;
const Step = styled.li`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: ${(p) => (p.$on ? "var(--ink)" : "var(--muted)")};
  &::before {
    content: "";
    height: 6px;
    border-radius: 3px;
    background: ${(p) => (p.$on ? "var(--brand)" : "var(--line)")};
  }
`;
const Big = styled.div`
  font-size: 34px;
  line-height: 1;
`;
const Items = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  li { display: flex; justify-content: space-between; gap: 12px; font-size: 15px; }
`;

const stepIndex = (status) => ({ pending: 0, confirmed: 0, preparing: 1, ready: 2, completed: 3 }[status] ?? 0);

export default function OrderStatusPage() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [lang, setLang] = useState(null);

  const load = useCallback(async () => {
    try {
      const d = await api.get(`/p/orders/${token}`);
      setData(d);
      setError(null);
      setLang((l) => l || d.restaurant.default_language);
    } catch (e) {
      setError(e);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const status = data && data.order.status;
  useEffect(() => {
    if (!data || DONE.includes(status)) return undefined;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, POLL_MS);
    return () => clearInterval(id);
  }, [data, status, load]);

  // The tab title flags "ready" for customers who switched apps.
  useEffect(() => {
    if (!data) return;
    const name = data.restaurant.display_name;
    document.title = status === "ready" ? `✅ ${name}` : name;
  }, [data, status]);

  const L = t(lang);
  if (error && !data) {
    return (
      <Page>
        <Wrap>
          <Card>
            <Muted>{error.status === 404 ? L.notFound : error.message}</Muted>
            <Button $variant="ghost" onClick={load}>{L.retry}</Button>
          </Card>
        </Wrap>
      </Page>
    );
  }
  if (!data) return <Page><Spinner /></Page>;

  const { restaurant, order } = data;
  const delivery = order.delivery_type === "Delivery";
  const idx = stepIndex(order.status);
  const labels = [L.received, L.preparing, delivery ? L.onTheWay : L.ready, delivery ? L.delivered : L.completed];
  const headline = {
    pending: L.receivedHeadline, confirmed: L.receivedHeadline, preparing: L.preparingHeadline,
    ready: delivery ? L.onTheWayHeadline : L.readyHeadline, completed: L.completedHeadline,
  }[order.status];
  const emoji = { ready: delivery ? "🛵" : "✅", completed: "🎉", preparing: "👨‍🍳" }[order.status] || "🧾";

  return (
    <Page $brand={restaurant.main_color} $rtl={lang === "ar"}>
      <Wrap>
        <Brand restaurant={restaurant} lang={lang} onLang={() => setLang(lang === "ar" ? "en" : "ar")} />
        <Card>
          <Row $between>
            <Muted>{L.order} {order.number}</Muted>
            <Muted $small>{formatTime(order.created_at, lang)}</Muted>
          </Row>
          {order.status === "cancelled" ? (
            <Notice $tone="bad">{L.orderCancelled}</Notice>
          ) : (
            <>
              <Row $gap="14px">
                <Big aria-hidden>{emoji}</Big>
                <H1 role="status" aria-live="polite">{headline}</H1>
              </Row>
              <Steps>
                {labels.map((label, i) => (
                  <Step key={label} $on={i <= idx}>{label}</Step>
                ))}
              </Steps>
              {!DONE.includes(order.status) && <Muted $small>{L.updatesLive}</Muted>}
            </>
          )}
        </Card>
        <Card>
          <H2>{L.items}</H2>
          <Items>
            {order.items.map((i, n) => (
              <li key={n}>
                <span>{i.name}</span>
                <span>×{i.quantity}</span>
              </li>
            ))}
          </Items>
          {order.delivery_zone && (
            <Row $between>
              <Muted>{L.delivery} · {order.delivery_zone}</Muted>
              <span>{formatMoney(order.delivery_fee, order.currency)}</span>
            </Row>
          )}
          <Row $between>
            <strong>{L.total}</strong>
            <strong>{formatMoney(order.total, order.currency)}</strong>
          </Row>
          {order.branch && <Muted $small>{L.branch}: {order.branch}</Muted>}
        </Card>
      </Wrap>
    </Page>
  );
}

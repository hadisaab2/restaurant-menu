/**
 * Owner → Customers (VIP): one list per phone joining orders, accounts,
 * loyalty card, feedback and messages (replaces Customers + Registered
 * customers). Segments, search, sort, pages, CSV/Excel export, and a profile
 * with spend, favourite items and one timeline. "Send a campaign" hands the
 * segment to the Campaigns tab.
 */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FiDollarSign, FiGift, FiShoppingBag, FiTrendingUp, FiUserCheck, FiUsers } from "react-icons/fi";
import {
  adminGet, useDebounced, moneyMap, dateOnly, dateTime, Kpi, KpiGrid, DataTable, ExportButtons, SidePanel, Section,
  Button, Card, H1, H2, Input, Muted, Notice, Pill, Row, Spinner, TabBtn, Tabs, money, Avatar,
} from "../kit";
import { STARTED, STARTED_AVERAGE, STARTED_HELP } from "../orderWording";

const KIND = { order: "🧾", feedback: "⭐", message: "💬", loyalty: "🎟️", whatsapp: "📲" };
const CAMPAIGN_SEGMENT = { new: "new", regulars: "regulars", lapsed_30: "lapsed_30", lapsed_60: "lapsed_60", lapsed_90: "lapsed_90", offers: "all", loyalty: "all", all: "all" };
const TYPE_LABEL = { Delivery: "Delivery", TakeAway: "Takeaway", DineIn: "Dine-in" };

function Profile({ phone, onClose, onCampaign }) {
  const [d, setD] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    adminGet(`/customers/hub/profile/${encodeURIComponent(phone)}`).then(setD).catch((e) => setError(e.message));
  }, [phone]);
  if (!d) return <SidePanel onClose={onClose} label="Customer">{error ? <Notice $tone="bad">{error}</Notice> : <Spinner />}</SidePanel>;
  const c = d.customer;
  const s = d.stats;
  return (
    <SidePanel onClose={onClose} label={c.name || phone}>
      <Row $between>
        <div>
          <H1>{c.name || "Customer"}</H1>
          <Muted dir="ltr">{c.phone}{c.email ? ` · ${c.email}` : ""}</Muted>
        </div>
        <Button $variant="ghost" onClick={onClose} aria-label="Close">✕</Button>
      </Row>
      <Row $wrap $gap="6px">
        {c.registered && <Pill>Account</Pill>}
        {c.loyalty && <Pill $tone="ok">Loyalty · {c.stamps} stamps</Pill>}
        {c.offers_opt_in === true && <Pill $tone="ok">Offers: yes</Pill>}
        {c.offers_opt_in === false && <Pill>Offers: no</Pill>}
        {c.avg_rating && <Pill $tone="warn">★ {c.avg_rating}</Pill>}
      </Row>
      <Row $wrap $gap="6px">
        <Button $variant="whatsapp" onClick={() => window.open(`https://wa.me/${c.phone.replace(/\D/g, "")}`, "_blank", "noopener")}>WhatsApp</Button>
        <Button $variant="ghost" onClick={() => window.open(`tel:${c.phone}`, "_self")}>Call</Button>
      </Row>
      <KpiGrid>
        <Kpi icon={FiShoppingBag} color="#5b5bf0" label={STARTED} value={s.orders} hint={c.cancelled ? `+ ${c.cancelled} cancelled` : null} />
        <Kpi icon={FiDollarSign} color="#14b8a6" label="Value of orders started" value={moneyMap(s.spent)} />
        <Kpi icon={FiTrendingUp} color="#8b5cf6" label={STARTED_AVERAGE} value={moneyMap(s.aov, "aov")} />
      </KpiGrid>
      <Card>
        <Row $between><Muted>Customer since</Muted><strong>{dateOnly(s.first_order || c.last_seen)}</strong></Row>
        <Row $between><Muted>Last order started</Muted><strong>{dateOnly(s.last_order)}</strong></Row>
        {s.days_between_orders != null && <Row $between><Muted>Starts an order every</Muted><strong>~{s.days_between_orders} days</strong></Row>}
        {s.usual_type && <Row $between><Muted>Usually</Muted><strong>{TYPE_LABEL[s.usual_type] || s.usual_type}</strong></Row>}
      </Card>
      {s.favourite_items.length > 0 && (
        <Card>
          <H2>Favourite items</H2>
          {s.favourite_items.map((i) => <Row key={i.name} $between><span>{i.name}</span><Muted>×{i.quantity}</Muted></Row>)}
        </Card>
      )}
      <Card>
        <H2>Timeline</H2>
        {d.timeline.length === 0 && <Muted>Nothing yet.</Muted>}
        {d.timeline.map((t, n) => (
          <Row key={n} $between style={{ alignItems: "flex-start" }}>
            <div style={{ minWidth: 0 }}>
              <span aria-hidden>{KIND[t.kind]} </span>
              <strong>{t.title}</strong>
              {t.detail && <Muted $small>{t.detail}{t.status ? ` · ${t.status}` : ""}</Muted>}
            </div>
            <div style={{ textAlign: "end", flex: "none" }}>
              {t.amount != null && <div>{money(t.amount, t.currency)}</div>}
              <Muted $small>{dateTime(t.at)}</Muted>
            </div>
          </Row>
        ))}
      </Card>
      {onCampaign && c.offers_opt_in && <Muted $small>This customer said yes to offers and can receive campaigns.</Muted>}
    </SidePanel>
  );
}

export default function Customers({ onCampaign }) {
  const [segment, setSegment] = useState("all");
  const [search, setSearch] = useState("");
  const q = useDebounced(search, 300);
  const [sort, setSort] = useState({ sort: "last_seen", dir: "desc" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(null);

  const params = useMemo(() => ({ segment, q: q || undefined, sort: sort.sort, dir: sort.dir, page, page_size: 25 }), [segment, q, sort, page]);
  useEffect(() => setPage(1), [segment, q, sort]);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await adminGet("/customers/hub", params));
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

  const columns = [
    { key: "name", label: "Customer", sort: "name", render: (p) => <Row $gap="10px"><Avatar name={p.name || p.phone} /><div style={{ minWidth: 0 }}><strong>{p.name || "—"}</strong><Muted $small dir="ltr">{p.phone}</Muted></div></Row> },
    { key: "orders", label: STARTED, sort: "orders", align: "end", render: (p) => p.orders },
    { key: "spent", label: "Value started", sort: "spent", align: "end", render: (p) => <strong>{moneyMap(p.spent)}</strong> },
    { key: "last", label: "Last seen", sort: "last_seen", render: (p) => dateOnly(p.last_seen) },
    { key: "first", label: "Since", sort: "first_order", render: (p) => dateOnly(p.first_order) },
    {
      key: "tags", label: "", render: (p) => (
        <Row $gap="4px" $wrap>
          {p.registered && <Pill>Account</Pill>}
          {p.loyalty && <Pill $tone="ok">Card</Pill>}
          {p.feedback > 0 && <Pill $tone="warn">★ {p.avg_rating || ""}</Pill>}
          {p.threads > 0 && <Pill>💬 {p.threads}</Pill>}
        </Row>
      ),
    },
  ];
  const t = data && data.totals;
  const exportParams = { segment, q: q || undefined, sort: sort.sort, dir: sort.dir };

  return (
    <Section>
      <Row $between $wrap>
        <div>
          <H1>Customers</H1>
          <Muted>Everyone who started an order, signed up, joined the card, left feedback or wrote to you, one row per phone.</Muted>
          <Muted $small>{STARTED} = {STARTED_HELP}</Muted>
        </div>
        <ExportButtons path="/customers/hub/export" params={exportParams} name="customers" />
      </Row>
      <KpiGrid>
        <Kpi icon={FiUsers} color="#5b5bf0" label="Customers" value={t ? t.customers.toLocaleString() : "…"} />
        <Kpi icon={FiShoppingBag} color="#14b8a6" label="Started an order" value={t ? t.with_orders.toLocaleString() : "…"} />
        <Kpi icon={FiUserCheck} color="#8b5cf6" label="Accounts" value={t ? t.registered.toLocaleString() : "…"} />
        <Kpi icon={FiGift} color="#ec4899" label="On the card" value={t ? t.loyalty.toLocaleString() : "…"} />
      </KpiGrid>
      <Card $tight>
        <Input placeholder="Search name, phone or email" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search customers" style={{ minHeight: 40 }} />
        <Tabs>
          {data && Object.entries(data.segments).map(([k, label]) => (
            <TabBtn key={k} $active={segment === k} onClick={() => { setSegment(k); if (k === "top") setSort({ sort: "spent", dir: "desc" }); }} title={label}>
              {label.split(" (")[0]} <span style={{ opacity: 0.7 }}>{data.counts[k]}</span>
            </TabBtn>
          ))}
        </Tabs>
        {onCampaign && CAMPAIGN_SEGMENT[segment] && data && data.counts[segment] > 0 && (
          <Row $wrap>
            <Muted $small>Only customers who said yes to offers receive campaigns.</Muted>
            <Button $variant="ghost" onClick={() => onCampaign(CAMPAIGN_SEGMENT[segment])}>Send a campaign to this group</Button>
          </Row>
        )}
      </Card>
      <DataTable
        columns={columns}
        rows={(data && data.customers) || []}
        loading={loading}
        error={error}
        empty={q ? `No customer matches "${q}".` : "No customers in this group."}
        sort={sort.sort}
        dir={sort.dir}
        onSort={(k, dir) => setSort({ sort: k, dir })}
        page={page}
        pageSize={25}
        total={(data && data.total) || 0}
        onPage={setPage}
        onRowClick={(p) => setOpen(p.phone)}
      />
      {open && <Profile phone={open} onClose={() => setOpen(null)} onCampaign={onCampaign} />}
      {!data && !error && <Spinner />}
      {error && !data && <Notice $tone="bad">{error}</Notice>}
    </Section>
  );
}

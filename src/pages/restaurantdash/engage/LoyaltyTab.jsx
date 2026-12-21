/**
 * Owner dashboard → Loyalty: activity (with fraud alerts and undo requests),
 * customers (ledger, reverse, correct), the card's rules, and a per-staff
 * report. Talks to /public/engage with the owner's login.
 */
import React, { useCallback, useEffect, useState } from "react";
import { api, ownerToken } from "../../engage/api";
import { Button, Card, Grid, H1, H2, Input, Label, Muted, Notice, Pill, Row, Scroll, Select, Spinner, TabBtn, Table, Tabs } from "../../engage/ui";

const when = (d) => (d ? new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Beirut", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
const TYPE = { SIGNUP_BONUS: "Signup bonus", STAMP: "Stamp", REWARD_ISSUED: "Reward unlocked", REDEEM: "Reward used", REVERSAL: "Reversal", ADJUSTMENT: "Correction" };

function Activity({ onOpenCustomer }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [days, setDays] = useState(7);
  const load = useCallback(() => api.get("/staff/activity", { token: ownerToken(), params: { days } }).then(setData).catch((e) => setError(e.message)), [days]);
  useEffect(() => {
    load();
  }, [load]);

  const reverse = async (ledgerId) => {
    const reason = "Undo requested by staff";
    try {
      await api.post(`/staff/ledger/${ledgerId}/reverse`, { reason }, { token: ownerToken() });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (!data) return error ? <Notice $tone="bad">{error}</Notice> : <Spinner />;
  return (
    <>
      {data.alerts.length > 0 && (
        <Notice $tone="warn">
          <strong>Check these cards:</strong> more than 3 stamps in 24 hours.
          {data.alerts.map((a) => (
            <div key={a.customer_id} style={{ marginTop: 6 }}>
              <Button $variant="link" onClick={() => onOpenCustomer(a.customer_id)}>{a.name || "Customer"} {a.phone} · {a.stamps_24h} stamps</Button>
            </div>
          ))}
        </Notice>
      )}
      {data.undo_requests.length > 0 && (
        <Card>
          <H2>Undo requests</H2>
          {data.undo_requests.map((u) => (
            <Row key={u.id} $between $wrap>
              <Muted>{u.staff} asked to undo entry #{u.ledger_id}{u.details.reason ? `: "${u.details.reason}"` : ""} · {when(u.at)}</Muted>
              <Button $variant="danger" onClick={() => reverse(u.ledger_id)}>Reverse it</Button>
            </Row>
          ))}
        </Card>
      )}
      <Card>
        <Row $between $wrap>
          <H2>Latest activity</H2>
          <Select value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ maxWidth: 160 }}>
            <option value={1}>Today</option>
            <option value={7}>7 days</option>
            <option value={30}>30 days</option>
          </Select>
        </Row>
        {data.entries.length === 0 ? (
          <Muted>No stamps yet. Open the counter screen to add the first one.</Muted>
        ) : (
          <Scroll>
            <Table>
              <thead><tr><th>When</th><th>Customer</th><th>What</th><th>By</th></tr></thead>
              <tbody>
                {data.entries.map((e) => (
                  <tr key={e.id}>
                    <td>{when(e.created_at)}</td>
                    <td><Button $variant="link" onClick={() => onOpenCustomer(e.customer_id)}>{(e.customer && (e.customer.name || e.customer.phone)) || `#${e.customer_id}`}</Button></td>
                    <td>{TYPE[e.type]} {e.delta ? `(${e.delta > 0 ? "+" : ""}${e.delta})` : ""} {e.reversed && <Pill $tone="bad">reversed</Pill>}{e.order_id ? ` · order #${e.order_id}` : ""}</td>
                    <td>{e.staff || e.actor}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Scroll>
        )}
      </Card>
    </>
  );
}

function CustomerDetail({ id, onBack }) {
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
  return (
    <>
      <Button $variant="ghost" onClick={onBack}>← All customers</Button>
      <Card>
        <Row $between $wrap>
          <H1>{c.name || "Customer"}</H1>
          <Pill $tone={c.offers_opt_in ? "ok" : undefined}>{c.offers_opt_in ? "Offers: yes" : "Offers: no"}</Pill>
        </Row>
        <Muted dir="ltr">{c.phone || "deleted"} · joined {when(c.created_at)} via {c.source}</Muted>
        <strong>{c.stamps} / {c.needed} stamps · {c.visits} visits · {c.rewards.length} reward(s) waiting</strong>
      </Card>
      {error && <Notice $tone="bad">{error}</Notice>}
      <Card as="form" onSubmit={adjust}>
        <H2>Correct the balance</H2>
        <Muted $small>For example, moving a paper card over. Every correction is kept with its reason.</Muted>
        <Row $wrap>
          <Input type="number" placeholder="+2 or -1" value={adj.delta} onChange={(e) => setAdj({ ...adj, delta: e.target.value })} style={{ maxWidth: 140 }} />
          <Input placeholder="Reason" value={adj.reason} onChange={(e) => setAdj({ ...adj, reason: e.target.value })} />
          <Button type="submit" disabled={!adj.delta || !adj.reason}>Save</Button>
        </Row>
      </Card>
      <Card>
        <H2>History</H2>
        <Scroll>
          <Table>
            <thead><tr><th>When</th><th>What</th><th>By</th><th /></tr></thead>
            <tbody>
              {data.ledger.map((e) => (
                <tr key={e.id}>
                  <td>{when(e.created_at)}</td>
                  <td>{TYPE[e.type]} {e.delta ? `(${e.delta > 0 ? "+" : ""}${e.delta})` : ""}{e.note ? ` · ${e.note}` : ""}{e.reversed && <> <Pill $tone="bad">reversed</Pill></>}</td>
                  <td>{e.staff || e.actor}</td>
                  <td>{["STAMP", "SIGNUP_BONUS", "ADJUSTMENT", "REDEEM"].includes(e.type) && !e.reversed && <Button $variant="ghost" onClick={() => reverse(e)}>Reverse</Button>}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Scroll>
      </Card>
      <Card>
        <H2>Consent record</H2>
        {data.consents.map((x, i) => <Muted key={i} $small>{when(x.at)} · {x.type === "offers" ? "Offers" : "Card & order updates"}: {x.value ? "yes" : "no"} ({x.source})</Muted>)}
      </Card>
    </>
  );
}

function Customers({ openId, setOpenId }) {
  const [search, setSearch] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (openId) return undefined;
    const t = setTimeout(() => api.get("/staff/customers", { token: ownerToken(), params: { search } }).then(setData).catch((e) => setError(e.message)), 250);
    return () => clearTimeout(t);
  }, [search, openId]);

  if (openId) return <CustomerDetail id={openId} onBack={() => setOpenId(null)} />;
  return (
    <Card>
      <Row $between $wrap>
        <H2>{data ? `${data.total} member${data.total === 1 ? "" : "s"}` : "Members"}</H2>
        <Input placeholder="Search name or last digits" value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 280 }} />
      </Row>
      {error && <Notice $tone="bad">{error}</Notice>}
      {!data ? <Spinner /> : (
        <Scroll>
          <Table>
            <thead><tr><th>Name</th><th>Phone</th><th>Stamps</th><th>Visits</th><th>Last visit</th><th>Offers</th></tr></thead>
            <tbody>
              {data.customers.map((c) => (
                <tr key={c.id} onClick={() => setOpenId(c.id)} style={{ cursor: "pointer" }}>
                  <td>{c.name || "—"}{c.rewards ? " 🎁" : ""}</td>
                  <td dir="ltr">{c.phone}</td>
                  <td>{c.stamps}</td>
                  <td>{c.visits}</td>
                  <td>{when(c.last_visit_at)}</td>
                  <td>{c.offers_opt_in ? "yes" : "no"}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Scroll>
      )}
    </Card>
  );
}

function Settings() {
  const [p, setP] = useState(null);
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    api.get("/owner/program", { token: ownerToken() }).then((r) => setP(r.program)).catch((e) => setMsg({ tone: "bad", text: e.message }));
  }, []);
  if (!p) return msg ? <Notice $tone="bad">{msg.text}</Notice> : <Spinner />;
  const set = (k, cast = (v) => v) => (e) => setP({ ...p, [k]: cast(e.target.type === "checkbox" ? e.target.checked : e.target.value) });
  const save = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const r = await api.put("/owner/program", {
        is_active: p.is_active, stamps_needed: Number(p.stamps_needed), signup_bonus: Number(p.signup_bonus), reward_en: p.reward_en, reward_ar: p.reward_ar,
        min_amount: p.min_amount === "" || p.min_amount === null ? null : Number(p.min_amount), max_per_day: Number(p.max_per_day),
        min_minutes_between: Number(p.min_minutes_between), reward_expiry_days: p.reward_expiry_days ? Number(p.reward_expiry_days) : null, auto_stamp_orders: p.auto_stamp_orders,
      }, { token: ownerToken() });
      setP(r.program);
      setMsg({ tone: "ok", text: "Saved. The counter screen uses the new rules right away." });
    } catch (err) {
      setMsg({ tone: "bad", text: err.message });
    }
  };
  const field = (label, k, props = {}) => (
    <div>
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} value={p[k] ?? ""} onChange={set(k)} {...props} />
    </div>
  );
  return (
    <Card as="form" onSubmit={save}>
      <H2>Stamp card rules</H2>
      <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600 }}>
        <input type="checkbox" checked={Boolean(p.is_active)} onChange={set("is_active")} /> Card is active
      </label>
      <Grid $min="200px">
        {field("Stamps for a reward", "stamps_needed", { type: "number", min: 2, max: 50 })}
        {field("Free stamps when joining", "signup_bonus", { type: "number", min: 0, max: 10 })}
        {field("Reward (English)", "reward_en")}
        {field("Reward (Arabic)", "reward_ar", { dir: "rtl" })}
        {field("Minimum bill for a stamp (empty = none)", "min_amount", { type: "number", min: 0, step: "0.5" })}
        {field("Stamps per day per card", "max_per_day", { type: "number", min: 0, max: 20 })}
        {field("Minutes between stamps", "min_minutes_between", { type: "number", min: 0, max: 1440 })}
        {field("Reward expires after (days, empty = never)", "reward_expiry_days", { type: "number", min: 1 })}
      </Grid>
      <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600 }}>
        <input type="checkbox" checked={Boolean(p.auto_stamp_orders)} onChange={set("auto_stamp_orders")} /> Add a stamp automatically when a menu order is marked completed
      </label>
      <Muted $small>Pre-filled stamps help: cards that start with 2 of 10 get finished far more often than empty 8-stamp cards.</Muted>
      {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
      <Button type="submit" $big>Save rules</Button>
    </Card>
  );
}

function StaffReport() {
  const [data, setData] = useState(null);
  const [days, setDays] = useState(7);
  useEffect(() => {
    api.get("/staff/reports/staff", { token: ownerToken(), params: { days } }).then(setData).catch(() => setData({ rows: [] }));
  }, [days]);
  return (
    <Card>
      <Row $between $wrap>
        <H2>Stamps and rewards by staff</H2>
        <Select value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ maxWidth: 160 }}>
          <option value={7}>7 days</option>
          <option value={30}>30 days</option>
          <option value={90}>90 days</option>
        </Select>
      </Row>
      {!data ? <Spinner /> : (
        <Scroll>
          <Table>
            <thead><tr><th>Who</th><th>Stamps</th><th>Rewards used</th><th>Reversals</th><th>Corrections</th></tr></thead>
            <tbody>{data.rows.map((r) => <tr key={r.who}><td>{r.who}</td><td>{r.stamps}</td><td>{r.redemptions}</td><td>{r.reversals}</td><td>{r.adjustments}</td></tr>)}</tbody>
          </Table>
        </Scroll>
      )}
    </Card>
  );
}

export default function LoyaltyTab() {
  const [sub, setSub] = useState("activity");
  const [openId, setOpenId] = useState(null);
  const openCustomer = (id) => {
    setOpenId(id);
    setSub("customers");
  };
  return (
    <>
      <Tabs>
        {[["activity", "Activity"], ["customers", "Customers"], ["settings", "Card rules"], ["report", "Staff report"]].map(([k, l]) => (
          <TabBtn key={k} $active={sub === k} onClick={() => { setSub(k); if (k !== "customers") setOpenId(null); }}>{l}</TabBtn>
        ))}
      </Tabs>
      {sub === "activity" && <Activity onOpenCustomer={openCustomer} />}
      {sub === "customers" && <Customers openId={openId} setOpenId={setOpenId} />}
      {sub === "settings" && <Settings />}
      {sub === "report" && <StaffReport />}
    </>
  );
}

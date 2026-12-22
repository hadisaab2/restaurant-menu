/**
 * Shared admin kit for the owner dashboard's VIP sections (Orders, Customers,
 * Reports…): one table, one date-range picker, one money/date format, one
 * authenticated fetch + download. Primitives (Card, Button, Pill…) come from
 * the engage UI kit so every section looks the same.
 */
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import styled from "styled-components";
import { getCookie } from "../../../utilities/manageCookies";
import { Button, Card as BaseCard, Muted, Pill, Row, Select, Spinner } from "../../engage/ui";
import { CountUp, DeltaChip, Sparkline } from "./viz";

export * from "../../engage/ui";
export * from "./viz";

/** Cards: soft shadow, a touch more lift on hover. */
export const Card = styled(BaseCard)`
  border-color: #e9ebf1;
  border-radius: 18px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, .04), 0 6px 18px -12px rgba(16, 24, 40, .12);
  transition: box-shadow .2s ease, transform .2s ease;
`;

/** Segmented tabs with a sliding white pill. */
export const Tabs = styled.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: #e9ebf3;
  overflow-x: auto;
  scrollbar-width: none;
  align-self: flex-start;
  max-width: 100%;
  &::-webkit-scrollbar { display: none; }
`;
export const TabBtn = styled.button`
  border: 0;
  background: ${(p) => (p.$active ? "#fff" : "transparent")};
  color: ${(p) => (p.$active ? "#1e1b4b" : "#5d6470")};
  box-shadow: ${(p) => (p.$active ? "0 1px 2px rgba(16,24,40,.08), 0 4px 10px -6px rgba(16,24,40,.25)" : "none")};
  border-radius: 10px;
  padding: 8px 14px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  transition: background-color .18s ease, color .18s ease, box-shadow .18s ease;
  svg { width: 15px; height: 15px; color: ${(p) => (p.$active ? "var(--accent)" : "currentColor")}; }
  &:hover { color: #1e1b4b; }
  &:focus { outline: none; }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
`;

const BASE = process.env.REACT_APP_BASE_URL;
const auth = () => ({ Authorization: `Bearer ${getCookie("accessToken")}` });

// ───────────── data ─────────────

export const adminGet = async (path, params) => {
  try {
    const res = await axios.get(`${BASE}${path}`, { params, headers: auth() });
    return res.data;
  } catch (err) {
    const d = err.response && err.response.data;
    const e = new Error((d && d.message) || "Couldn't load. Check the connection and try again.");
    e.status = err.response && err.response.status;
    throw e;
  }
};

export const adminSend = async (method, path, data) => {
  try {
    const res = await axios({ method, url: `${BASE}${path}`, data, headers: auth() });
    return res.data;
  } catch (err) {
    const d = err.response && err.response.data;
    throw new Error((d && d.message) || "Couldn't save. Try again.");
  }
};

/** Downloads a file from an authenticated endpoint (export buttons). */
export const adminDownload = async (path, params, fallbackName) => {
  const res = await axios.get(`${BASE}${path}`, { params, headers: auth(), responseType: "blob" });
  const cd = res.headers["content-disposition"] || "";
  const m = /filename="?([^"]+)"?/.exec(cd);
  const url = URL.createObjectURL(res.data);
  const a = document.createElement("a");
  a.href = url;
  a.download = (m && m[1]) || fallbackName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

/** Debounced value (search boxes). */
export const useDebounced = (value, ms = 300) => {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
};

// ───────────── format ─────────────

const TZ = "Asia/Beirut";
export const CURRENCY = { dollar: { symbol: "$", decimals: 2, before: true }, lb: { symbol: "L.L.", decimals: 0, before: false } };

export const money = (amount, currency = "dollar") => {
  const c = CURRENCY[currency] || CURRENCY.dollar;
  const n = Number(amount || 0);
  const s = n.toLocaleString("en-US", { minimumFractionDigits: n % 1 && c.decimals ? c.decimals : 0, maximumFractionDigits: c.decimals });
  return c.before ? `${c.symbol}${s}` : `${s} ${c.symbol}`;
};

/** { dollar: 12, lb: 900000 } → "$12 · 900,000 L.L." */
export const moneyMap = (map, key, fallbackCurrency) => {
  const entries = Object.entries(map || {}).map(([cur, v]) => [cur, key ? v[key] : v]).filter(([, v]) => v);
  return entries.length ? entries.map(([cur, v]) => money(v, cur)).join(" · ") : money(0, fallbackCurrency);
};

export const dateTime = (d) => (d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(d)) : "—");
export const dateOnly = (d) => (d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short", year: "numeric" }).format(new Date(d)) : "—");
export const timeOnly = (d) => (d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(new Date(d)) : "");
export const beirutDay = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
export const addDays = (day, n) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
};
export const pct = (x) => (x == null ? "—" : `${(x * 100).toFixed(x !== 0 && Math.abs(x) < 0.1 ? 1 : 0)}%`);

export const STATUS = {
  pending: { label: "Pending", tone: "warn" },
  confirmed: { label: "Confirmed", tone: undefined },
  preparing: { label: "Preparing", tone: undefined },
  ready: { label: "Ready", tone: "ok" },
  completed: { label: "Completed", tone: "ok" },
  cancelled: { label: "Cancelled", tone: "bad" },
};
export const StatusPill = ({ status, delivery }) => {
  const s = STATUS[status] || { label: status };
  return <Pill $tone={s.tone}>{status === "ready" && delivery ? "On the way" : s.label}</Pill>;
};

// ───────────── date range ─────────────

export const PRESETS = [
  ["today", "Today", () => [beirutDay(), beirutDay()]],
  ["yesterday", "Yesterday", () => [addDays(beirutDay(), -1), addDays(beirutDay(), -1)]],
  ["7d", "7 days", () => [addDays(beirutDay(), -6), beirutDay()]],
  ["30d", "30 days", () => [addDays(beirutDay(), -29), beirutDay()]],
  ["month", "This month", () => [`${beirutDay().slice(0, 7)}-01`, beirutDay()]],
  ["lastmonth", "Last month", () => {
    const first = `${beirutDay().slice(0, 7)}-01`;
    const end = addDays(first, -1);
    return [`${end.slice(0, 7)}-01`, end];
  }],
  ["90d", "90 days", () => [addDays(beirutDay(), -89), beirutDay()]],
  ["year", "This year", () => [`${beirutDay().slice(0, 4)}-01-01`, beirutDay()]],
];
export const rangeOf = (preset) => {
  const p = PRESETS.find((x) => x[0] === preset) || PRESETS[3];
  const [from, to] = p[2]();
  return { preset: p[0], from, to };
};

const DateInput = styled.input`
  min-height: 40px;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0 10px;
  font-size: 14px;
  background: #fff;
`;

export function DateRange({ value, onChange }) {
  return (
    <Row $wrap $gap="8px">
      <Select value={value.preset || "custom"} onChange={(e) => (e.target.value === "custom" ? onChange({ ...value, preset: "custom" }) : onChange(rangeOf(e.target.value)))} style={{ width: "auto", minHeight: 40 }} aria-label="Period">
        {PRESETS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        <option value="custom">Custom…</option>
      </Select>
      <DateInput type="date" value={value.from} max={value.to} onChange={(e) => e.target.value && onChange({ preset: "custom", from: e.target.value, to: value.to })} aria-label="From" />
      <Muted>to</Muted>
      <DateInput type="date" value={value.to} min={value.from} onChange={(e) => e.target.value && onChange({ preset: "custom", from: value.from, to: e.target.value })} aria-label="To" />
    </Row>
  );
}

// ───────────── KPI ─────────────

const KpiBox = styled(Card)`
  gap: 6px;
  min-width: 0;
  padding: 16px 16px 12px;
  overflow: hidden;
  &:hover { box-shadow: 0 1px 2px rgba(16, 24, 40, .05), 0 14px 28px -16px rgba(16, 24, 40, .22); transform: translateY(-1px); }
  @media (prefers-reduced-motion: reduce) { &:hover { transform: none; } }
`;
const KpiHead = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  span { font-size: 12px; text-transform: uppercase; letter-spacing: .05em; font-weight: 700; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`;
const KpiIcon = styled.i`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  flex: none;
  display: grid;
  place-items: center;
  color: ${(p) => p.$c};
  background: color-mix(in srgb, ${(p) => p.$c} 13%, #fff);
  svg { width: 16px; height: 16px; }
`;
const KpiValue = styled.div`
  font-size: 26px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  letter-spacing: -.01em;
  overflow-wrap: anywhere;
`;
const KpiFoot = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12.5px;
  color: var(--muted);
  min-height: 20px;
`;
/**
 * Number card. value: text; or num + format to count up. spark: numbers for
 * the little chart. icon: a react-icons component. invert: a fall is good.
 */
export function Kpi({ label, value, num, format, hint, delta, invert, icon: Icon, color = "#5b5bf0", spark }) {
  return (
    <KpiBox $tight>
      <KpiHead>
        {Icon && <KpiIcon $c={color} aria-hidden="true"><Icon /></KpiIcon>}
        <span title={label}>{label}</span>
      </KpiHead>
      <KpiValue>{num != null ? <CountUp value={num} format={format} /> : value}</KpiValue>
      {(hint || delta != null) && (
        <KpiFoot>
          {delta != null && <DeltaChip delta={delta} invert={invert} />}
          {hint && <span>{hint}</span>}
        </KpiFoot>
      )}
      {spark && <Sparkline data={spark} color={color} />}
    </KpiBox>
  );
}

// ───────────── table ─────────────

const TableWrap = styled.div`
  overflow-x: auto;
  border: 1px solid #e9ebf1;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(16, 24, 40, .04), 0 6px 18px -12px rgba(16, 24, 40, .12);
`;
const T = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  th {
    position: sticky;
    top: 0;
    background: #f8f9fc;
    text-align: start;
    font-size: 11.5px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    font-weight: 600;
    padding: 10px 12px;
    white-space: nowrap;
    border-bottom: 1px solid var(--line);
  }
  th button { all: unset; cursor: pointer; }
  td {
    padding: 11px 12px;
    border-bottom: 1px solid var(--line);
    vertical-align: middle;
    font-variant-numeric: tabular-nums;
  }
  tbody tr { cursor: ${(p) => (p.$clickable ? "pointer" : "default")}; }
  tbody tr { transition: background-color .15s ease; }
  tbody tr:hover { background: ${(p) => (p.$clickable ? "#f6f6ff" : "transparent")}; }
  tbody tr.fresh { background: #fff8e6; }
  tbody tr:last-child td { border-bottom: 0; }
`;

/**
 * columns: [{ key, label, sort?: sortKey, align?, render?(row) }]
 * Server-side sort and pages: pass sort/dir/onSort and page/pageSize/total/onPage.
 */
export function DataTable({ columns, rows, loading, error, empty = "Nothing here.", sort, dir, onSort, page, pageSize, total, onPage, onRowClick, rowClass }) {
  const pages = total && pageSize ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  return (
    <>
      <TableWrap>
        <T $clickable={Boolean(onRowClick)}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} style={{ textAlign: c.align || "start" }} aria-sort={sort && c.sort === sort ? (dir === "asc" ? "ascending" : "descending") : undefined}>
                  {c.sort && onSort ? (
                    <button type="button" onClick={() => onSort(c.sort, sort === c.sort && dir === "desc" ? "asc" : "desc")}>
                      {c.label} {sort === c.sort ? (dir === "asc" ? "↑" : "↓") : ""}
                    </button>
                  ) : c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id || i} className={rowClass ? rowClass(r) : undefined} onClick={onRowClick ? () => onRowClick(r) : undefined}>
                {columns.map((c) => <td key={c.key} style={{ textAlign: c.align || "start" }}>{c.render ? c.render(r) : r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </T>
        {loading && rows.length === 0 && <Spinner />}
        {!loading && !error && rows.length === 0 && <Muted style={{ padding: 18 }}>{empty}</Muted>}
        {error && <Muted style={{ padding: 18, color: "var(--bad)" }}>{error}</Muted>}
      </TableWrap>
      {onPage && total > pageSize && (
        <Row $between $wrap>
          <Muted $small>{((page - 1) * pageSize + 1).toLocaleString()}–{Math.min(page * pageSize, total).toLocaleString()} of {total.toLocaleString()}</Muted>
          <Row $gap="6px">
            <Button $variant="ghost" disabled={page <= 1} onClick={() => onPage(page - 1)}>‹ Previous</Button>
            <Muted $small>Page {page} / {pages}</Muted>
            <Button $variant="ghost" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next ›</Button>
          </Row>
        </Row>
      )}
    </>
  );
}

// ───────────── export ─────────────

export function ExportButtons({ path, params, name }) {
  const [busy, setBusy] = useState(null);
  const [err, setErr] = useState(null);
  const go = async (format) => {
    setBusy(format);
    setErr(null);
    try {
      await adminDownload(path, { ...params, format }, `${name}.${format}`);
    } catch (e) {
      setErr("Export failed. Try again.");
    } finally {
      setBusy(null);
    }
  };
  return (
    <Row $gap="6px">
      <Button $variant="ghost" disabled={Boolean(busy)} onClick={() => go("xlsx")}>{busy === "xlsx" ? "Preparing…" : "Excel"}</Button>
      <Button $variant="ghost" disabled={Boolean(busy)} onClick={() => go("csv")}>{busy === "csv" ? "Preparing…" : "CSV"}</Button>
      {err && <Muted $small style={{ color: "var(--bad)" }}>{err}</Muted>}
    </Row>
  );
}

// ───────────── side panel ─────────────

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 18, 25, 0.35);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
`;
const Panel = styled.aside`
  --brand: #1e1b4b;
  --accent: #5b5bf0;
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  width: min(560px, 100vw);
  height: 100%;
  overflow-y: auto;
  background: var(--soft);
  color: var(--ink);
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: -12px 0 32px rgba(0, 0, 0, 0.12);
`;

export function SidePanel({ onClose, children, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    if (ref.current) ref.current.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <Overlay onClick={onClose}>
      <Panel role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} ref={ref} onClick={(e) => e.stopPropagation()}>
        {children}
      </Panel>
    </Overlay>
  );
}

/** CSS variables + layout for a dashboard section. */
export const Section = styled.div`
  --brand: #1e1b4b;
  --accent: #5b5bf0;
  --accent-2: #14b8a6;
  --ink: #111827;
  --muted: #5d6470;
  --line: #e9ebf1;
  --soft: #f4f5fa;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  color: var(--ink);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 1240px;
  margin-inline: auto;
  box-sizing: border-box;
  min-width: 0;
`;

export const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${(p) => p.$min || 200}px, 1fr));
  gap: 14px;
  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    & > * { padding: 12px; }
    & > * > div:nth-child(2) { font-size: 20px; }
  }
`;

/** Two or three cards side by side, stacking on narrow screens. */
export const Split = styled.div`
  display: grid;
  grid-template-columns: ${(p) => p.$cols || "repeat(auto-fit, minmax(300px, 1fr))"};
  gap: 16px;
  align-items: stretch;
  min-width: 0;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

/** Card title row: title + optional muted note on the right. */
export const CardHead = ({ title, note, children }) => (
  <Row $between $wrap style={{ alignItems: "baseline" }}>
    <div style={{ minWidth: 0 }}>
      <h2 style={{ margin: 0, fontSize: 16, fontWeight: 750 }}>{title}</h2>
      {note && <Muted $small>{note}</Muted>}
    </div>
    {children}
  </Row>
);

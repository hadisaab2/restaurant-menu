/**
 * Visual pieces for the VIP dashboard (Today, Reports, Orders, Customers):
 * animated numbers, sparklines, donuts, product photos, the gradient summary
 * card, rank badges and trend chips. Motion is short and stops for people who
 * ask for reduced motion.
 */
import React, { useEffect, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Tooltip } from "recharts";

export const PALETTE = ["#5b5bf0", "#14b8a6", "#f59e0b", "#ec4899", "#0ea5e9", "#8b5cf6", "#84cc16", "#f97316"];

const reduced = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Eases a number from its last value to the new one. */
export const useCountUp = (target, ms = 700) => {
  const [v, setV] = useState(reduced() ? target : 0);
  const from = useRef(0);
  useEffect(() => {
    if (reduced() || typeof target !== "number" || !isFinite(target)) {
      setV(target);
      return undefined;
    }
    const start = from.current;
    const t0 = performance.now();
    let raf;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(start + (target - start) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = target;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
};

export function CountUp({ value, format = (n) => Math.round(n).toLocaleString() }) {
  const v = useCountUp(Number(value) || 0);
  return <>{format(v)}</>;
}

// ───────────── motion ─────────────

export const rise = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
`;
const grow = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;
const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, .55); }
  70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
`;

/** Children fade up one after another. */
export const Stagger = styled.div`
  display: contents;
  & > * { animation: ${rise} .45s cubic-bezier(.2, .7, .2, 1) both; }
  ${[...Array(12)].map((_, i) => css`& > *:nth-child(${i + 1}) { animation-delay: ${i * 45}ms; }`)}
  @media (prefers-reduced-motion: reduce) { & > * { animation: none; } }
`;

export const LiveDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  display: inline-block;
  animation: ${pulse} 1.8s ease-out infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

// ───────────── chips ─────────────

const ChipBox = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  background: ${(p) => (p.$tone === "up" ? "rgba(22,163,74,.12)" : p.$tone === "down" ? "rgba(220,38,38,.1)" : "rgba(100,116,139,.12)")};
  color: ${(p) => (p.$tone === "up" ? "#15803d" : p.$tone === "down" ? "#b91c1c" : "#475569")};
  ${(p) => p.$onDark && css`
    background: ${p.$tone === "up" ? "rgba(74,222,128,.18)" : p.$tone === "down" ? "rgba(248,113,113,.2)" : "rgba(255,255,255,.14)"};
    color: ${p.$tone === "up" ? "#86efac" : p.$tone === "down" ? "#fca5a5" : "#e2e8f0"};
  `}
`;

/** ▲ 12% / ▼ 5% chip. invert: a fall is good (cancellations). */
export function DeltaChip({ delta, invert, onDark, suffix }) {
  if (delta == null) return suffix ? <ChipBox $onDark={onDark}>{suffix}</ChipBox> : null;
  if (delta === 0) return <ChipBox $onDark={onDark}>— 0%</ChipBox>;
  const good = invert ? delta < 0 : delta > 0;
  const n = Math.abs(delta) * 100;
  return (
    <ChipBox $tone={good ? "up" : "down"} $onDark={onDark}>
      {delta > 0 ? "▲" : "▼"} {n >= 10 ? Math.round(n) : n.toFixed(1)}%{suffix ? ` ${suffix}` : ""}
    </ChipBox>
  );
}

/** Rank movement versus the previous period. */
export function RankMove({ rank, prev }) {
  if (!prev) return <ChipBox $tone="up">New</ChipBox>;
  if (prev === rank) return <ChipBox>—</ChipBox>;
  return <ChipBox $tone={prev > rank ? "up" : "down"}>{prev > rank ? "▲" : "▼"} {Math.abs(prev - rank)}</ChipBox>;
}

const Medal = styled.span`
  width: ${(p) => p.$size || 26}px;
  height: ${(p) => p.$size || 26}px;
  border-radius: 50%;
  display: inline-grid;
  place-items: center;
  font-size: ${(p) => Math.round((p.$size || 26) * 0.46)}px;
  font-weight: 800;
  flex: none;
  font-variant-numeric: tabular-nums;
  color: ${(p) => (p.$rank <= 3 ? "#fff" : "#475569")};
  background: ${(p) => (p.$rank === 1 ? "linear-gradient(135deg,#fbbf24,#d97706)" : p.$rank === 2 ? "linear-gradient(135deg,#cbd5e1,#64748b)" : p.$rank === 3 ? "linear-gradient(135deg,#fdba74,#c2410c)" : "#f1f5f9")};
  box-shadow: ${(p) => (p.$rank <= 3 ? "0 2px 6px -2px rgba(0,0,0,.35)" : "none")};
`;
export const RankBadge = ({ rank, size }) => <Medal $rank={rank} $size={size}>{rank}</Medal>;

// ───────────── photos ─────────────

const ThumbBox = styled.span`
  width: ${(p) => p.$size}px;
  height: ${(p) => p.$size}px;
  border-radius: ${(p) => (p.$round ? "50%" : `${Math.max(8, p.$size / 5)}px`)};
  flex: none;
  overflow: hidden;
  display: inline-grid;
  place-items: center;
  background: linear-gradient(135deg, #eef0ff, #e0f7f4);
  color: #5b5bf0;
  font-weight: 800;
  font-size: ${(p) => Math.round(p.$size * 0.38)}px;
  img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;
/** Product photo, or its initial on a soft tint when there is none. */
export function Thumb({ src, name = "", size = 40, round }) {
  const [broken, setBroken] = useState(false);
  return (
    <ThumbBox $size={size} $round={round} aria-hidden="true">
      {src && !broken ? <img src={src} alt="" loading="lazy" onError={() => setBroken(true)} /> : (name.trim()[0] || "•").toUpperCase()}
    </ThumbBox>
  );
}

/** Initials avatar with a colour picked from the name. */
export function Avatar({ name, size = 34 }) {
  const n = (name || "?").trim();
  const initials = n.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
  let h = 0;
  for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const c = PALETTE[h % PALETTE.length];
  return (
    <ThumbBox $size={size} $round style={{ background: `color-mix(in srgb, ${c} 16%, #fff)`, color: c, fontSize: Math.round(size * 0.36) }} aria-hidden="true">
      {initials}
    </ThumbBox>
  );
}

// ───────────── bars ─────────────

const MeterTrack = styled.span`
  display: block;
  height: ${(p) => p.$h || 6}px;
  border-radius: 999px;
  background: #eef0f4;
  overflow: hidden;
  i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: ${(p) => p.$color || "linear-gradient(90deg, #5b5bf0, #14b8a6)"};
    transform-origin: left center;
    animation: ${grow} .7s cubic-bezier(.2, .7, .2, 1) both;
    @media (prefers-reduced-motion: reduce) { animation: none; }
  }
  [dir="rtl"] & i { transform-origin: right center; }
`;
export const Meter = ({ value, max = 1, color, h }) => (
  <MeterTrack $color={color} $h={h}><i style={{ width: `${Math.max(2, Math.min(100, (value / (max || 1)) * 100))}%` }} /></MeterTrack>
);

// ───────────── charts ─────────────

let gid = 0;
/** Tiny area chart for KPI cards. */
export function Sparkline({ data, color = "#5b5bf0", height = 42 }) {
  const id = useRef(`sp${++gid}`).current;
  if (!data || data.length < 2) return <div style={{ height }} />;
  const rows = data.map((v, i) => ({ i, v: Number(v) || 0 }));
  return (
    <div style={{ height, marginInline: -4 }} aria-hidden="true">
      <ResponsiveContainer>
        <AreaChart data={rows} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#${id})`} isAnimationActive={!reduced()} animationDuration={800} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const DonutWrap = styled.div`
  display: grid;
  grid-template-columns: ${(p) => p.$size}px 1fr;
  align-items: center;
  gap: 18px;
  @media (max-width: 420px) { grid-template-columns: 1fr; justify-items: center; }
`;
const DonutCenter = styled.div`
  position: relative;
  width: ${(p) => p.$size}px;
  height: ${(p) => p.$size}px;
  & > div:last-child {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    text-align: center;
    pointer-events: none;
    b { font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums; }
    span { font-size: 11.5px; color: var(--muted); }
  }
`;
const Legend = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
  min-width: 0;
  width: 100%;
  li { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto; gap: 8px; align-items: center; font-size: 13.5px; }
  li > i { width: 10px; height: 10px; border-radius: 3px; }
  li > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  li > b { font-variant-numeric: tabular-nums; font-weight: 700; }
  li small { color: var(--muted); font-weight: 600; margin-inline-start: 6px; }
`;
/** Donut with a centre total and a legend: rows [{ label, value, sub? }]. */
export function Donut({ rows, size = 150, centerLabel, centerValue, fmt = (v) => v.toLocaleString() }) {
  const total = rows.reduce((a, r) => a + r.value, 0);
  if (!total) return <div style={{ color: "var(--muted)" }}>No data in this period.</div>;
  return (
    <DonutWrap $size={size}>
      <DonutCenter $size={size}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={rows} dataKey="value" nameKey="label" innerRadius="66%" outerRadius="100%" paddingAngle={rows.length > 1 ? 2 : 0} stroke="none" isAnimationActive={!reduced()} animationDuration={800}>
              {rows.map((r, i) => <Cell key={r.label} fill={r.color || PALETTE[i % PALETTE.length]} />)}
            </Pie>
            <Tooltip formatter={(v) => fmt(v)} />
          </PieChart>
        </ResponsiveContainer>
        <div><b>{centerValue != null ? centerValue : total.toLocaleString()}</b>{centerLabel && <span>{centerLabel}</span>}</div>
      </DonutCenter>
      <Legend>
        {rows.map((r, i) => (
          <li key={r.label}>
            <i style={{ background: r.color || PALETTE[i % PALETTE.length] }} />
            <span title={r.label}>{r.label}</span>
            <b>{Math.round((r.value / total) * 100)}%<small>{r.sub != null ? r.sub : fmt(r.value)}</small></b>
          </li>
        ))}
      </Legend>
    </DonutWrap>
  );
}

/** Chart tooltip in the dashboard's style. */
export const ChartTip = styled.div`
  background: #0f172a;
  color: #f8fafc;
  border-radius: 10px;
  padding: 8px 10px;
  font-size: 12.5px;
  box-shadow: 0 8px 24px -8px rgba(15, 23, 42, .5);
  display: grid;
  gap: 2px;
  b { font-size: 13px; }
  span { display: flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
  i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }
`;

// ───────────── summary card ─────────────

/** Dark gradient band that opens Today and Reports. */
export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  padding: 22px 24px;
  color: #f8fafc;
  background:
    radial-gradient(120% 140% at 100% 0%, rgba(20, 184, 166, .35) 0%, transparent 55%),
    radial-gradient(90% 120% at 0% 100%, rgba(91, 91, 240, .45) 0%, transparent 60%),
    linear-gradient(135deg, #0b1020 0%, #151a3a 100%);
  display: grid;
  gap: 16px;
  box-shadow: 0 18px 40px -24px rgba(15, 23, 42, .7);
  @media (max-width: 560px) { padding: 18px; border-radius: 16px; }
`;
export const HeroLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: rgba(226, 232, 240, .72);
`;
export const HeroValue = styled.div`
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -.01em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;
export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
`;
const InsightBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, .07);
  border: 1px solid rgba(255, 255, 255, .09);
  backdrop-filter: blur(4px);
  & > svg { flex: none; width: 34px; height: 34px; padding: 8px; border-radius: 10px; background: rgba(255,255,255,.1); color: #a5b4fc; box-sizing: border-box; }
  div { min-width: 0; }
  small { display: block; font-size: 11.5px; color: rgba(226, 232, 240, .7); text-transform: uppercase; letter-spacing: .05em; font-weight: 600; }
  strong { display: block; font-size: 15px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  em { font-style: normal; font-size: 12.5px; color: rgba(226, 232, 240, .78); }
`;
export const Insight = ({ icon: Icon, image, label, title, sub }) => (
  <InsightBox>
    {image !== undefined ? <Thumb src={image} name={title} size={38} /> : Icon && <Icon aria-hidden="true" />}
    <div>
      <small>{label}</small>
      <strong title={typeof title === "string" ? title : undefined}>{title}</strong>
      {sub && <em>{sub}</em>}
    </div>
  </InsightBox>
);

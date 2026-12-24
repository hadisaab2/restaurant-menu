/**
 * QR designer for the owner dashboard: menu QR and loyalty QR, six ready
 * styles, the logo inside the code, its own colour for the dots, corner frames
 * and corner centres, a print frame (brand frame, bold, white poster, or none)
 * with its own two colours and text colour, and "match my loyalty card".
 * Downloads PNG, SVG (code only, for print shops) and a PDF sized A6 / A5 / A4.
 * The look is saved per restaurant (/owner/qr-style) so every download matches.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import QRCodeStyling from "qr-code-styling";
import jsPDF from "jspdf";
import { FaDownload, FaFilePdf, FaVectorSquare, FaQrcode, FaBorderAll, FaFillDrip, FaFont, FaWandMagicSparkles, FaCheck } from "react-icons/fa6";
import { api, ownerToken, ENGAGE } from "./api";
import { Button, Input, Label, Muted, Notice, Select, Spinner } from "./ui";
import { inkOn, mix, resolveStyle } from "./cardThemes";
import { Choice, ChoiceBtn, ColorField, Colors, Group, Line } from "./editorUi";

// ── helpers ──
const lum = (hex) => {
  const n = parseInt(String(hex || "#000000").slice(1), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};
/** Codes scan reliably only when the dots are dark on white: darken light colours. */
export const scanSafe = (hex) => {
  let c = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex : "#111827";
  // 0.22 is from decode tests: lighter dots (e.g. gold at 0.27) failed on printed-size scans.
  for (let i = 0; i < 12 && lum(c) > 0.22; i += 1) c = mix(c, "#000000", 0.15);
  return c;
};

/** Public site for a restaurant (staging builds point at *.staging.menugic.com). */
export const siteOrigin = (slug) =>
  `https://${slug}.${String(process.env.REACT_APP_BASE_URL || "").includes("staging") ? "staging." : ""}menugic.com`;

// Gradients and thin "classy" dots failed decode tests, so every style uses solid dark colours.
const presetsFor = (brand) => {
  const b = scanSafe(brand);
  return [
    { key: "classic", label: "Classic", dots: "square", corners: "square", corner_dots: "square", color: "#111111", corner_color: null, corner_dot_color: null },
    { key: "brand", label: "Rounded", dots: "rounded", corners: "extra-rounded", corner_dots: "dot", color: b, corner_color: scanSafe(mix(b, "#000000", 0.3)), corner_dot_color: null },
    { key: "dots", label: "Dots", dots: "dots", corners: "extra-rounded", corner_dots: "dot", color: scanSafe(mix(b, "#000000", 0.15)), corner_color: b, corner_dot_color: null },
    { key: "elegant", label: "Two-tone", dots: "rounded", corners: "extra-rounded", corner_dots: "dot", color: b, corner_color: "#111111", corner_dot_color: b },
    { key: "gold", label: "Gold", dots: "rounded", corners: "extra-rounded", corner_dots: "dot", color: scanSafe("#5c430c"), corner_color: null, corner_dot_color: null },
    { key: "soft", label: "Soft", dots: "extra-rounded", corners: "dot", corner_dots: "dot", color: scanSafe(mix(b, "#000000", 0.25)), corner_color: null, corner_dot_color: null },
  ];
};

const qrOptions = (style, data, logo, size) => ({
  width: size,
  height: size,
  type: "canvas",
  data,
  margin: Math.round(size * 0.02),
  image: style.logo && logo ? logo : undefined,
  qrOptions: { errorCorrectionLevel: "H" },
  imageOptions: { crossOrigin: "anonymous", margin: Math.round(size * 0.012), imageSize: 0.26, hideBackgroundDots: true },
  dotsOptions: { type: style.dots === "classy" || style.dots === "classy-rounded" ? "rounded" : style.dots, color: scanSafe(style.color) },
  cornersSquareOptions: { type: style.corners, color: scanSafe(style.corner_color || style.color) },
  cornersDotOptions: { type: style.corner_dots, color: scanSafe(style.corner_dot_color || style.corner_color || style.color) },
  backgroundOptions: { color: "#ffffff" },
});

/** The logo on a rounded square of one colour, so a transparent or light logo stands out in the code. */
const logoPlate = (img, color) => {
  const S = 400;
  const pad = S * 0.14;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  ctx.fillStyle = color;
  roundRect(ctx, 0, 0, S, S, S * 0.2);
  ctx.fill();
  const k = Math.min((S - pad * 2) / img.width, (S - pad * 2) / img.height);
  const w = img.width * k;
  const h = img.height * k;
  ctx.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
  return c.toDataURL("image/png");
};

const loadImg = (src) =>
  new Promise((resolve, reject) => {
    const i = new Image();
    i.crossOrigin = "anonymous";
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = src;
  });

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const FONT = `system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", Tahoma, sans-serif`;
const fitText = (ctx, text, weight, size, maxW) => {
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${FONT}`;
    s -= 2;
  } while (s > 18 && ctx.measureText(text).width > maxW);
};

/** Frame colours: saved ones, or built from the brand colour. */
const frameColors = (style, brand) => {
  const a = style.frame_color || brand;
  const b = style.frame_color2 || mix(a, "#000000", 0.35);
  return { a, b };
};

/**
 * The print-ready picture:
 *   card → frame colour border around a white panel
 *   bold → frame colour page, the code on a white tile, light text
 *   tent → white poster with frame colour bars
 *   none → the code alone
 */
const compose = async ({ qrBlob, logoImg, style, brand, name, textEn, textAr, sub, url }) => {
  const qrUrl = URL.createObjectURL(qrBlob);
  const qr = await loadImg(qrUrl);
  URL.revokeObjectURL(qrUrl);
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  if (style.frame === "none") {
    c.width = 1100;
    c.height = 1100;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(qr, 50, 50, 1000, 1000);
    return c;
  }
  const W = 1200;
  const H = 1700;
  c.width = W;
  c.height = H;
  const { a, b } = frameColors(style, brand);
  const bold = style.frame === "bold";
  const panel = style.frame === "card" ? { x: 56, y: 56, w: W - 112, h: H - 112 } : { x: 0, y: 0, w: W, h: H };
  const gradient = () => {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  };
  if (style.frame === "card") {
    ctx.fillStyle = gradient();
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, panel.x, panel.y, panel.w, panel.h, 64);
    ctx.fill();
  } else if (bold) {
    ctx.fillStyle = gradient();
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = a;
    ctx.fillRect(0, 0, W, 26);
    ctx.fillRect(0, H - 26, W, 26);
  }
  const text = style.text_color || (bold ? inkOn(a) : scanSafe(a));
  let y = panel.y + 70;
  if (logoImg) {
    const maxW = 460;
    const maxH = 170;
    const k = Math.min(maxW / logoImg.width, maxH / logoImg.height);
    const lw = logoImg.width * k;
    const lh = logoImg.height * k;
    if (bold) {
      ctx.fillStyle = "#ffffff";
      roundRect(ctx, (W - lw) / 2 - 34, y - 18, lw + 68, maxH + 36, 36);
      ctx.fill();
    }
    ctx.drawImage(logoImg, (W - lw) / 2, y + (maxH - lh) / 2, lw, lh);
    y += maxH + (bold ? 56 : 30);
  } else {
    ctx.fillStyle = text;
    fitText(ctx, name, 800, 64, 900);
    ctx.textAlign = "center";
    ctx.fillText(name, W / 2, y + 90);
    y += 150;
  }
  const qrSize = bold ? 760 : 800;
  if (bold) {
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, (W - qrSize) / 2 - 30, y - 30, qrSize + 60, qrSize + 60, 48);
    ctx.fill();
  }
  ctx.drawImage(qr, (W - qrSize) / 2, y, qrSize, qrSize);
  y += qrSize + (bold ? 120 : 92);
  ctx.textAlign = "center";
  ctx.fillStyle = text;
  fitText(ctx, textEn, 800, 62, 1000);
  ctx.direction = "ltr";
  ctx.fillText(textEn, W / 2, y);
  y += 82;
  ctx.direction = "rtl";
  fitText(ctx, textAr, 700, 56, 1000);
  ctx.fillText(textAr, W / 2, y);
  ctx.direction = "ltr";
  if (sub) {
    y += 66;
    ctx.fillStyle = bold ? text : "#4b5563";
    ctx.globalAlpha = bold ? 0.85 : 1;
    fitText(ctx, sub, 600, 34, 1000);
    ctx.fillText(sub, W / 2, y);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = bold ? text : "#9ca3af";
  ctx.globalAlpha = bold ? 0.7 : 1;
  ctx.font = `500 26px ${FONT}`;
  ctx.fillText(url.replace(/^https:\/\//, ""), W / 2, panel.y + panel.h - 44);
  ctx.globalAlpha = 1;
  return c;
};

const download = (blob, filename) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

// ── UI ──
const Layout = styled.div`
  --brand: ${(p) => p.$brand || "#1f2937"};
  --accent: ${(p) => p.$brand || "#5b5bf0"};
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  color: var(--ink);
  display: grid;
  grid-template-columns: minmax(280px, 420px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  @media (max-width: 960px) { grid-template-columns: 1fr; }
`;
const Side = styled.div`
  position: sticky;
  top: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 960px) { position: static; }
`;
const PreviewBox = styled.div`
  border-radius: 22px;
  background:
    radial-gradient(120% 90% at 0% 0%, #eef0f8 0%, transparent 60%),
    radial-gradient(120% 90% at 100% 100%, #f6efe7 0%, transparent 60%),
    #f7f7fa;
  border: 1px solid #e9ebf1;
  padding: 26px;
  display: grid;
  place-items: center;
  min-height: 300px;
  img { width: 100%; height: auto; border-radius: 10px; box-shadow: 0 18px 40px -20px rgba(0, 0, 0, 0.45); }
`;
const DownloadCard = styled.div`
  background: #fff;
  border: 1px solid #e9ebf1;
  border-radius: 18px;
  padding: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`;
const Kinds = styled.div`
  display: inline-flex;
  padding: 4px;
  gap: 4px;
  border-radius: 14px;
  background: #e9ebf3;
  align-self: flex-start;
`;
const KindBtn = styled.button`
  border: 0;
  border-radius: 10px;
  padding: 8px 16px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  background: ${(p) => (p.$on ? "#fff" : "transparent")};
  color: ${(p) => (p.$on ? "var(--ink)" : "var(--muted)")};
  box-shadow: ${(p) => (p.$on ? "0 1px 3px rgba(16,24,40,.15)" : "none")};
`;
const Presets = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
  @media (max-width: 1280px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
`;
const PresetBtn = styled.button`
  border: 2px solid ${(p) => (p.$on ? "var(--accent)" : "#e9ebf1")};
  background: #fff;
  border-radius: 14px;
  padding: 8px 8px 6px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ink);
  img { width: 100%; aspect-ratio: 1; border-radius: 6px; }
`;
const FramePic = styled.span`
  width: 100%;
  aspect-ratio: 0.72;
  border-radius: 8px;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  background: ${(p) => (p.$k === "card" || p.$k === "bold" ? `linear-gradient(135deg, ${p.$a}, ${p.$b})` : "#fff")};
  border: 1px solid #e9ebf1;
  padding: ${(p) => (p.$k === "card" ? "6px" : "0")};
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    width: ${(p) => (p.$k === "card" ? "100%" : "62%")};
    height: ${(p) => (p.$k === "card" ? "100%" : "46%")};
    border-radius: 6px;
    background: ${(p) => (p.$k === "card" ? "#fff" : p.$k === "bold" ? "#fff" : "transparent")};
    box-sizing: border-box;
  }
  &::after {
    content: "";
    position: absolute;
    width: 40%;
    aspect-ratio: 1;
    background: repeating-conic-gradient(#111 0 25%, #fff 0 50%) 50% / 25% 25%;
    border-radius: 3px;
  }
  ${(p) => (p.$k === "tent" ? `box-shadow: inset 0 5px 0 ${p.$a}, inset 0 -5px 0 ${p.$a};` : "")}
`;
const Toggle = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  input { width: 18px; height: 18px; accent-color: var(--accent); }
`;
const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
`;
const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
`;

const FRAMES = [
  ["card", "Brand frame"],
  ["bold", "Bold"],
  ["tent", "White poster"],
  ["none", "QR only"],
];

export default function QrStudio({ slug, kinds = ["menu"], initialKind }) {
  const [kind, setKind] = useState(initialKind || kinds[0]);
  const [info, setInfo] = useState(null);
  const [style, setStyle] = useState(null);
  const [savedStyle, setSavedStyle] = useState("");
  const [canSave, setCanSave] = useState(true);
  const [logo, setLogo] = useState(null); // { url, img } or false
  const [preview, setPreview] = useState(null);
  const [thumbs, setThumbs] = useState({});
  const [msg, setMsg] = useState(null);
  const [paper, setPaper] = useState("a5");
  const [busy, setBusy] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!slug) return;
    api.get(`/p/${slug}/info`).then(setInfo).catch((e) => setMsg({ tone: "bad", text: e.message }));
    api
      .get("/owner/qr-style", { token: ownerToken() })
      .then((r) => {
        setStyle(r.style);
        setSavedStyle(JSON.stringify(r.style));
      })
      .catch(() => {
        setCanSave(false);
        setStyle({ preset: "custom", dots: "rounded", corners: "extra-rounded", corner_dots: "dot", color: "#111827", corner_color: null, corner_dot_color: null, background: "#ffffff", logo: true, frame: "card", frame_color: null, frame_color2: null, text_color: null, menu_text_en: "Scan for our menu", menu_text_ar: "امسح الرمز لرؤية المنيو", loyalty_text_en: "Scan to collect stamps", loyalty_text_ar: "امسح الرمز واجمع الطوابع" });
      });
    const logoUrl = `${ENGAGE}/p/${slug}/logo.png`;
    loadImg(logoUrl).then((img) => setLogo({ url: logoUrl, img })).catch(() => setLogo(false));
  }, [slug]);

  // No loyalty card for this restaurant → menu QR only.
  useEffect(() => {
    if (info && !info.program && kind === "loyalty") setKind("menu");
  }, [info, kind]);

  const brand = (info && info.restaurant.main_color) || "#1f2937";
  const presets = useMemo(() => presetsFor(brand), [brand]);
  const url = kind === "loyalty" ? `${siteOrigin(slug)}/rewards` : `${siteOrigin(slug)}/`;
  const program = info && info.program;
  // Cashier-only enrolment: the loyalty QR can't be used to join (members can still open their card).
  const joinOff = Boolean(program && program.cashier_only);
  const sub = kind === "loyalty" && program ? `${program.stamps_needed} stamps = ${program.reward_en} · ${program.stamps_needed} طوابع = ${program.reward_ar}` : "";
  const textEn = style ? (kind === "loyalty" ? style.loyalty_text_en : style.menu_text_en) : "";
  const textAr = style ? (kind === "loyalty" ? style.loyalty_text_ar : style.menu_text_ar) : "";
  const ready = info && style && logo !== null;
  const logoBg = style && style.logo_bg;
  const logoSrc = useMemo(() => {
    if (!logo) return undefined;
    if (!logoBg) return logo.url;
    try {
      return logoPlate(logo.img, logoBg);
    } catch (e) {
      return logo.url; // canvas blocked (logo without CORS) → plain logo
    }
  }, [logo, logoBg]);

  // New restaurants start on the brand preset.
  useEffect(() => {
    if (style && style.preset === "custom" && style.color === "#111827" && info) {
      const p = presets[1];
      setStyle((s) => ({ ...s, preset: p.key, dots: p.dots, corners: p.corners, corner_dots: p.corner_dots, color: p.color, corner_color: p.corner_color, corner_dot_color: p.corner_dot_color }));
    }
  }, [style, info, presets]);

  const render = useCallback(async () => {
    if (!ready) return null;
    const qr = new QRCodeStyling(qrOptions(style, url, logoSrc, 1000));
    const qrBlob = await qr.getRawData("png");
    return compose({ qrBlob, logoImg: logo && logo.img, style, brand, name: info.restaurant.display_name, textEn, textAr, sub, url });
  }, [ready, style, url, logo, logoSrc, brand, info, textEn, textAr, sub]);

  useEffect(() => {
    let live = true;
    const timer = setTimeout(async () => {
      try {
        const c = await render();
        if (!c || !live) return;
        canvasRef.current = c;
        setPreview(c.toDataURL("image/png"));
      } catch (e) {
        if (live) setMsg({ tone: "bad", text: "The QR preview failed. Try another style." });
      }
    }, 150);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [render]);

  // Small previews of the six styles.
  useEffect(() => {
    if (!ready) return;
    let live = true;
    (async () => {
      const out = {};
      for (const p of presets) {
        const qr = new QRCodeStyling(qrOptions({ ...style, ...p }, url, logoSrc, 240));
        // eslint-disable-next-line no-await-in-loop
        const blob = await qr.getRawData("png");
        out[p.key] = URL.createObjectURL(blob);
      }
      if (live) setThumbs(out);
    })();
    return () => {
      live = false;
    };
  }, [ready, presets, url, logoSrc]); // eslint-disable-line react-hooks/exhaustive-deps

  const available = kinds.filter((k) => k !== "loyalty" || (info && info.program));
  if (!slug) return <Notice $tone="bad">Restaurant not found.</Notice>;
  if (!ready) return msg ? <Notice $tone={msg.tone}>{msg.text}</Notice> : <Spinner />;

  const set = (patch) => setStyle((s) => ({ ...s, ...patch }));
  const pick = (p) => set({ preset: p.key, dots: p.dots, corners: p.corners, corner_dots: p.corner_dots, color: p.color, corner_color: p.corner_color, corner_dot_color: p.corner_dot_color });
  const fileBase = `${slug}-${kind === "loyalty" ? "loyalty" : "menu"}-qr`;
  const fc = frameColors(style, brand);
  const dirty = canSave && JSON.stringify(style) !== savedStyle;

  /** Takes the colours of the restaurant's loyalty card. */
  const matchCard = () => {
    const look = resolveStyle({ design: program.design || {}, brandColor: brand, needed: program.stamps_needed });
    const c = look.colors;
    set({
      preset: "custom",
      color: scanSafe(c.bg),
      corner_color: scanSafe(c.bg),
      corner_dot_color: scanSafe(c.reward),
      frame_color: c.bg,
      frame_color2: c.bg2 || mix(c.bg, "#000000", 0.3),
      text_color: style.frame === "bold" ? c.text : scanSafe(c.bg),
    });
  };

  const save = async () => {
    setMsg(null);
    try {
      const r = await api.put("/owner/qr-style", { style }, { token: ownerToken() });
      setStyle(r.style);
      setSavedStyle(JSON.stringify(r.style));
      setMsg({ tone: "ok", text: "Style saved. Menu and loyalty QR codes use it." });
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    }
  };

  const savePng = () => canvasRef.current && canvasRef.current.toBlob((b) => download(b, `${fileBase}.png`), "image/png");
  const saveSvg = async () => {
    const qr = new QRCodeStyling({ ...qrOptions(style, url, logoSrc, 1000), type: "svg" });
    download(await qr.getRawData("svg"), `${fileBase}.svg`);
  };
  const savePdf = async () => {
    setBusy(true);
    try {
      const c = canvasRef.current;
      const sizes = { a6: [105, 148], a5: [148, 210], a4: [210, 297] };
      const [pw, ph] = sizes[paper];
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: paper });
      const m = 8;
      const k = Math.min((pw - 2 * m) / c.width, (ph - 2 * m) / c.height);
      const w = c.width * k;
      const h = c.height * k;
      pdf.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", (pw - w) / 2, (ph - h) / 2, w, h);
      pdf.save(`${fileBase}-${paper}.pdf`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout $brand={scanSafe(brand)}>
      <Side>
        {available.length > 1 && (
          <Kinds role="tablist">
            {available.map((k) => (
              <KindBtn key={k} type="button" role="tab" aria-selected={kind === k} $on={kind === k} onClick={() => setKind(k)}>
                {k === "loyalty" ? (joinOff ? "Loyalty QR · join off" : "Loyalty QR") : "Menu QR"}
              </KindBtn>
            ))}
          </Kinds>
        )}
        <PreviewBox>{preview ? <img src={preview} alt={`${kind} QR code preview`} /> : <Spinner />}</PreviewBox>
        <DownloadCard>
          <Button type="button" onClick={savePng}><FaDownload aria-hidden /> PNG</Button>
          <Select value={paper} onChange={(e) => setPaper(e.target.value)} style={{ width: 92, minHeight: 44 }} aria-label="Paper size">
            <option value="a6">A6</option>
            <option value="a5">A5</option>
            <option value="a4">A4</option>
          </Select>
          <Button type="button" onClick={savePdf} disabled={busy}><FaFilePdf aria-hidden /> PDF</Button>
          <Button type="button" $variant="ghost" onClick={saveSvg}><FaVectorSquare aria-hidden /> SVG</Button>
        </DownloadCard>
        {kind === "loyalty" && joinOff && (
          <Notice $tone="warn">
            Joining from this QR is off: only the cashier can enrol new members (Loyalty card → Card rules). Customers who scan it see
            "Ask at the counter to join", and members can still open their card.
          </Notice>
        )}
        <Muted $small>
          {kind === "loyalty"
            ? joinOff
              ? "Members scan it to open their card. New customers are asked to join at the counter. Stamps are added at the counter."
              : "Print it for the counter and tables. Customers scan it, join in seconds and open their card. Stamps are still added at the counter."
            : "Opens your menu."}{" "}
          <span dir="ltr">{url.replace(/^https:\/\//, "")}</span>
        </Muted>
      </Side>

      <Stack>
        <Group open>
          <summary><i><FaQrcode /></i><div>Style<small>Every style was tested to scan with the logo inside</small></div></summary>
          <div>
            <Presets>
              {presets.map((p) => (
                <PresetBtn key={p.key} type="button" $on={style.preset === p.key} aria-pressed={style.preset === p.key} onClick={() => pick(p)}>
                  {thumbs[p.key] ? <img src={thumbs[p.key]} alt="" /> : <div style={{ width: "100%", aspectRatio: "1" }} />}
                  {p.label}
                </PresetBtn>
              ))}
            </Presets>
            <Toggle>
              <input type="checkbox" checked={style.logo && Boolean(logo)} disabled={!logo} onChange={(e) => set({ logo: e.target.checked })} />
              {logo ? "Logo in the middle of the code" : "Add a logo in Settings to put it in the code"}
            </Toggle>
            {style.logo && logo && (
              <Colors>
                <ColorField label="Colour behind the logo" optional value={style.logo_bg} onChange={(v) => set({ logo_bg: v })} />
              </Colors>
            )}
          </div>
        </Group>

        <Group open>
          <summary><i><FaBorderAll /></i><div>Print frame</div></summary>
          <div>
            <Choice $min={110}>
              {FRAMES.map(([k, l]) => (
                <ChoiceBtn key={k} type="button" $on={style.frame === k} aria-pressed={style.frame === k} onClick={() => set({ frame: k })}>
                  <FramePic $k={k} $a={fc.a} $b={fc.b} />
                  <b>{l}{style.frame === k && <FaCheck aria-hidden style={{ marginInlineStart: 6, width: 11, color: "var(--accent)" }} />}</b>
                </ChoiceBtn>
              ))}
            </Choice>
          </div>
        </Group>

        <Group open>
          <summary><i><FaFillDrip /></i><div>Colours<small>Code colours are darkened when needed so phones can scan them</small></div></summary>
          <div>
            <Colors>
              <ColorField label="Dots" value={style.color} onChange={(v) => set({ preset: "custom", color: v })} />
              <ColorField label="Corner frames" value={style.corner_color || style.color} onChange={(v) => set({ preset: "custom", corner_color: v })} />
              <ColorField label="Corner centres" value={style.corner_dot_color || style.corner_color || style.color} onChange={(v) => set({ preset: "custom", corner_dot_color: v })} />
              {style.frame !== "none" && <ColorField label="Frame" value={fc.a} onChange={(v) => set({ frame_color: v })} />}
              {(style.frame === "card" || style.frame === "bold") && <ColorField label="Frame second colour" value={fc.b} onChange={(v) => set({ frame_color2: v })} />}
              {style.frame !== "none" && <ColorField label="Text" value={style.text_color || (style.frame === "bold" ? inkOn(fc.a) : scanSafe(fc.a))} onChange={(v) => set({ text_color: v })} />}
            </Colors>
            <Line>
              {program && <Button type="button" $variant="ghost" onClick={matchCard}><FaWandMagicSparkles aria-hidden /> Match my loyalty card</Button>}
              <Button type="button" $variant="ghost" onClick={() => { pick(presets.find((p) => p.key === "brand")); set({ frame_color: null, frame_color2: null, text_color: null }); }}>Reset colours</Button>
            </Line>
          </div>
        </Group>

        {style.frame !== "none" && (
          <Group open>
            <summary><i><FaFont /></i><div>Text on the print</div></summary>
            <div>
              <Fields>
                <div>
                  <Label htmlFor="qr-en">English</Label>
                  <Input id="qr-en" maxLength={60} value={textEn} onChange={(e) => set(kind === "loyalty" ? { loyalty_text_en: e.target.value } : { menu_text_en: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="qr-ar">Arabic</Label>
                  <Input id="qr-ar" dir="rtl" maxLength={60} value={textAr} onChange={(e) => set(kind === "loyalty" ? { loyalty_text_ar: e.target.value } : { menu_text_ar: e.target.value })} />
                </div>
              </Fields>
            </div>
          </Group>
        )}

        {msg && <Notice $tone={msg.tone}>{msg.text}</Notice>}
        {canSave && (
          <Line>
            <Button type="button" onClick={save} disabled={!dirty}>{dirty ? "Save QR style" : "Style saved"}</Button>
            <Muted $small>Saved styles are used for both the menu and the loyalty QR.</Muted>
          </Line>
        )}
      </Stack>
    </Layout>
  );
}

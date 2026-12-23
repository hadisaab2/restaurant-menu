import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ThemeProvider, useTheme } from "styled-components";
import "./theme10.css";
import "./additions.css";
import Box, { I } from "./Box";
import Builder from "./Builder";
import ProductSheet from "./ProductSheet";
import { makeT } from "./i18n";
import {
  boxInfo, boxListPrice, byPriority, isTrue, listPrice, productImage, productOptions, splitHeadline, stripHtml, todaysHours, unitPrice,
} from "./model";
import { changelanuage } from "../../redux/restaurant/restaurantActions";
import { addToCart } from "../../redux/cart/cartActions";
import { trackVisit, trackPageView, trackItemView, trackAddToCart, trackSearch } from "../../utilities/analyticsTracking";
import { convertPrice } from "../../utilities/convertPrice";
import { getCurrencySymbol } from "../../utilities/getCurrencySymbol";
import { getImageUrl } from "../../utilities/imageUrl";
import { isCategoryComingSoon } from "../../utilities/comingSoon";
import { emptySelection, hasAnyOptions, serializeOptions } from "../../product-options/schema";
import { cartItemFormDataToLines } from "../../product-options/cartLabels";
import { isBoxOnly, sourceCategories } from "../../product-options/linkedGroups";
import { AnnouncementBar } from "../../components/announcement";
import CartPopup from "../theme8/popup/cart";
import axios from "axios";
import { GET_ALL_CATEGORY_PRODUCTS_URL } from "../../apis/URLs";

/**
 * Theme 10 "Pizza Box" — the Napotelli design (theme-prototypes/tre-pizze).
 *
 * Categories render as list rows; a category holding box products renders as
 * the dark "pick a box" section, and each box opens the box builder. The
 * checkout is theme 8's (order types, branches, areas, payment, WhatsApp).
 */

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..800;1,62..125,400..700&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Reem+Kufi:wght@500;600;700&display=swap";
const CLOSE_MS = 230;
const EMBED_CAP = 10;
/** "96170886986" → "+96170886986": international numbers are stored without the plus. */
const telOf = (n) => { const v = String(n).replace(/\s/g, ""); return /^\d{10,}$/.test(v) ? `+${v}` : v; };
const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* Colours: restaurant theme → CSS variables; text on brand / header picks white or ink for contrast. */
const isHex = (c) => typeof c === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c);
function luminance(c) {
  const hex = c.replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((x) => x + x).join("") : hex;
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const readableOn = (c) => (contrast(c, "#FFFFFF") >= contrast(c, "#211E1B") ? "#FFFFFF" : "#211E1B");
function themeVars(th = {}) {
  const v = {};
  const set = (name, c) => { if (isHex(c)) v[name] = c; };
  set("--brand", th.mainColor);
  set("--olive", th.secondColor);
  set("--ink", th.textColor);
  set("--cream", th.backgroundColor);
  set("--paper", th.BoxColor);
  const head = isHex(th.headerColor) ? th.headerColor : th.textColor;
  set("--header", head);
  if (isHex(th.mainColor)) v["--on-brand"] = readableOn(th.mainColor);
  if (isHex(head)) v["--on-header"] = readableOn(head);
  // "Build your box" section: its own background when set, else the text colour as before.
  if (isHex(th.boxSectionColor)) {
    v["--sig-bg"] = th.boxSectionColor;
    v["--sig-fg"] = readableOn(th.boxSectionColor);
    // The brand word in the title ("Fill it your way") when the brand is too close to the section colour to read.
    if (isHex(th.mainColor) && contrast(th.mainColor, th.boxSectionColor) < 3) {
      // on a dark section: the gold of the box (as in the logo); on a light one: a deep shade of the brand
      v["--sig-accent"] = v["--sig-fg"] === "#FFFFFF" ? "var(--kraft-hi)" : `color-mix(in srgb, ${th.mainColor} 55%, #000)`;
    }
  }
  // Brand-coloured words on the dark sections: a very dark brand (e.g. #041D15)
  // would vanish there, so lighten it towards the cream until it reads.
  if (isHex(th.mainColor) && contrast(th.mainColor, isHex(head) ? head : "#1C1714") < 3) {
    v["--brand-on-dark"] = `color-mix(in srgb, ${th.mainColor} 35%, ${isHex(th.backgroundColor) ? th.backgroundColor : "#F8F4EB"})`;
  }
  return v;
}

export default function Theme10() {
  const { restaurantName: paramRestaurantName } = useParams();
  const subdomain = window.location.hostname.split(".")[0];
  const restaurantName =
    !["menugic", "localhost", "www", "api", "staging-api"].includes(subdomain) ? subdomain : paramRestaurantName;

  const dispatch = useDispatch();
  const theme = useTheme();
  // Theme 8's checkout needs its popup colours; restaurants switched to theme 10 may not have them.
  const cartTheme = useMemo(() => ({
    ...theme,
    popupbackgroundColor: theme?.popupbackgroundColor || theme?.backgroundColor || "#fbf8f2",
    popupTextColor: theme?.popupTextColor || theme?.textColor || "#211e1b",
    popupbuttonText: theme?.popupbuttonText || "#ffffff",
    formColor: theme?.formColor || theme?.textColor || "#4a4036",
  }), [theme]);
  const restaurant = useSelector((s) => s.restaurant?.[restaurantName]);
  const cart = useSelector((s) => s.cart?.[restaurantName] || []);
  const lang = restaurant?.activeLanguage || "en";
  const isAr = lang === "ar";
  const t = useMemo(() => makeT(lang), [lang]);

  const features = useMemo(() => { try { return JSON.parse(restaurant?.features || "{}"); } catch { return {}; } }, [restaurant?.features]);
  const canOrder = features.cart !== false;
  const currency = restaurant?.branches?.[0]?.currency_symbol || getCurrencySymbol(restaurant?.currency) || "$";
  const money = useCallback((n) => <bdi>{convertPrice(Math.round((Number(n) || 0) * 100) / 100, currency)}</bdi>, [currency]);
  const L = (o, f = "name") => (o ? (isAr && o[`ar_${f}`]) || o[`en_${f}`] || o[`ar_${f}`] || "" : "");
  const LL = (row) => (isAr ? row?.labelAr || row?.labelEn : row?.labelEn || row?.labelAr) || "";
  const bid = restaurant?.branches?.[0]?.id || null;

  /* ── menu model ── */
  // GET /restaurants/:name embeds at most 10 products per category; load the rest of any full one.
  const [fullProducts, setFullProducts] = useState({});
  useEffect(() => {
    const capped = (restaurant?.categories || []).filter((c) => (c.products || []).length >= EMBED_CAP);
    let alive = true;
    capped.forEach((c) => {
      axios.get(GET_ALL_CATEGORY_PRODUCTS_URL(c.id))
        .then(({ data }) => { if (alive && Array.isArray(data)) setFullProducts((m) => ({ ...m, [c.id]: data })); })
        .catch(() => {});
    });
    return () => { alive = false; };
  }, [restaurant?.categories]);
  const categories = useMemo(
    () => (restaurant?.categories || []).map((c) => (fullProducts[c.id] ? { ...c, products: fullProducts[c.id] } : c)),
    [restaurant?.categories, fullProducts],
  );

  const sections = useMemo(() => {
    const all = categories;
    return [...all].sort(byPriority).map((cat) => {
      // Box-only items (mini pizzas) are offered inside boxes, not on their own.
      const products = (cat.products || []).filter((p) => !isTrue(p.is_deleted) && !isTrue(p.hide) && !isBoxOnly(p)).sort(byPriority);
      const rows = [];
      const boxes = [];
      products.forEach((p) => {
        const info = boxInfo(p, cat, all);
        if (info) boxes.push({ p, cat, info });
        else rows.push({ p, cat, options: productOptions(p, cat) });
      });
      return { cat, rows, boxes, soon: isCategoryComingSoon(cat) };
    }).filter((s) => s.rows.length || s.boxes.length);
  }, [categories]);

  const allBoxes = useMemo(() => sections.flatMap((s) => s.boxes), [sections]);
  const featured = useMemo(() => allBoxes.find((b) => isTrue(b.p.is_best_seller) || isTrue(b.p.featured)) || allBoxes[0] || null, [allBoxes]);
  // Categories whose products fill a round spot in a box (the pizzas) are shown round everywhere.
  const roundCats = useMemo(() => new Set(allBoxes.flatMap((b) => b.info.slotGroups).flatMap(sourceCategories)
    .filter((c) => c.shape !== "rect").map((c) => String(c.categoryId))), [allBoxes]);
  const productById = useMemo(() => {
    const m = {};
    categories.forEach((c) => (c.products || []).forEach((p) => { m[p.id] = p; }));
    return m;
  }, [categories]);

  /* ── page setup: fonts, direction, analytics ── */
  useEffect(() => {
    if (!document.querySelector(`link[href="${FONT_URL}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FONT_URL;
      document.head.appendChild(link);
    }
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("dir", isAr ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
    return () => document.documentElement.removeAttribute("dir");
  }, [isAr, lang]);
  useEffect(() => {
    if (restaurant?.id) {
      trackVisit(restaurant.id, bid);
      trackPageView(restaurant.id, bid);
    }
  }, [restaurant?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── toast ── */
  const [toastMsg, setToastMsg] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const toastTimer = useRef(null);
  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastOn(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastOn(false), 2200);
  }, []);

  /* ── layers (sheet / builder / search); the phone's back button closes them ── */
  const [layer, setLayer] = useState(null);
  const [closing, setClosing] = useState(false);
  const layerRef = useRef(null);
  layerRef.current = layer;

  const finishClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setLayer(null); setClosing(false); }, reduceMotion() ? 0 : CLOSE_MS);
  }, []);
  const openLayer = useCallback((next) => {
    window.history.pushState({ t10: true }, "");
    setClosing(false);
    setLayer(next);
  }, []);
  const closeLayer = useCallback(() => {
    if (window.history.state?.t10) window.history.back(); // popstate does the closing
    else finishClose();
  }, [finishClose]);
  useEffect(() => {
    const onPop = () => { if (layerRef.current) finishClose(); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [finishClose]);
  useEffect(() => {
    if (!layer) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") closeLayer(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [layer, closeLayer]);

  const openProduct = useCallback((entry) => {
    if (restaurant?.id) {
      trackItemView(restaurant.id, entry.p.id, entry.p.category_id, bid, {
        name: entry.p.en_name, price: parseFloat(entry.p.en_price) || 0, category: entry.cat?.en_category || "",
      });
    }
    openLayer(entry.info ? { type: "builder", ...entry } : { type: "sheet", ...entry });
  }, [openLayer, restaurant?.id, bid]);

  /* ── cart ── */
  const [cartOpen, setCartOpen] = useState(false);
  const count = cart.reduce((s, i) => s + (Number(i.quantity) || 0), 0);
  const subtotal = cart.reduce((s, i) => s + (Number(i.price) || 0) * (Number(i.quantity) || 0), 0);
  const [bump, setBump] = useState(0);
  const openCart = () => {
    if (!canOrder) return;
    window.history.pushState({}, "");
    document.body.style.overflow = "hidden";
    setCartOpen(true);
  };
  const cartPopupHandler = (type) => {
    document.body.style.overflow = type == null ? "auto" : "hidden";
    setCartOpen(type === "cart");
  };

  const addLine = (p, options, selection, qty, unit, instruction = "", image = "", fromLayer = true) => {
    let item = options && hasAnyOptions(options) ? { ...p, form_json: serializeOptions(options) } : p;
    // A box without its own photo shows its first pizza in the cart.
    if (image && !(p.images || []).length) item = { ...item, images: [{ id: 0, url: image }] };
    dispatch(addToCart(restaurantName, item, qty, selection, unit, instruction, undefined));
    if (restaurant?.id) trackAddToCart(restaurant.id, p.id, p.category_id, qty, bid, { name: p.en_name, price: unit });
    setBump((b) => b + 1);
    if (fromLayer) closeLayer();
    toast(t("added"));
  };
  // "+" on a product with nothing to choose adds it straight away; anything with choices opens its sheet.
  const quickAdd = (e, { p, cat, options }) => {
    if (options && hasAnyOptions(options)) return;
    e.stopPropagation();
    addLine(p, options, emptySelection(), 1, unitPrice(p, cat, options, emptySelection()), "", "", false);
  };
  // Box picks are kept per box while the page is open, so closing the builder doesn't lose them.
  const boxDrafts = useRef({});

  /* ── header + category nav ── */
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const navRef = useRef(null);
  const lockSpy = useRef(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!sections.length || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver((entries) => {
      if (lockSpy.current) return;
      const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setActive(hit.target.dataset.cat);
    }, { rootMargin: "-120px 0px -60% 0px", threshold: 0 });
    sections.forEach((s) => { const el = document.getElementById(`sec-${s.cat.id}`); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [sections]);
  useEffect(() => {
    const btn = navRef.current?.querySelector(`[data-cat="${active}"]`);
    const nav = navRef.current;
    if (btn && nav) nav.scrollTo({ left: btn.offsetLeft - nav.clientWidth / 2 + btn.clientWidth / 2, behavior: reduceMotion() ? "auto" : "smooth" });
  }, [active]);
  const scrollToCat = (id) => {
    const el = document.getElementById(`sec-${id}`);
    if (!el) return;
    setActive(String(id));
    lockSpy.current = true;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (56 + 48 + 8), behavior: reduceMotion() ? "auto" : "smooth" });
    setTimeout(() => { lockSpy.current = false; }, 900);
  };

  /* ── hero lid opens once on screen ── */
  const [lidOpen, setLidOpen] = useState(reduceMotion());
  useEffect(() => {
    if (lidOpen) return undefined;
    const id = setTimeout(() => setLidOpen(true), 350);
    return () => clearTimeout(id);
  }, [lidOpen]);

  /* ── search ── */
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out = [];
    sections.forEach((s) => [...s.boxes, ...s.rows].forEach((entry) => {
      const hay = `${entry.p.en_name || ""} ${entry.p.ar_name || ""} ${stripHtml(entry.p.en_description)} ${stripHtml(entry.p.ar_description)}`.toLowerCase();
      if (hay.includes(q)) out.push(entry);
    }));
    return out.slice(0, 30);
  }, [query, sections]);
  useEffect(() => {
    const q = query.trim();
    if (q.length < 3 || !restaurant?.id) return undefined;
    const id = setTimeout(() => trackSearch(restaurant.id, q, results.length), 900);
    return () => clearTimeout(id);
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!restaurant) return null;

  /* ── derived content ── */
  const languages = String(restaurant.languages || "en").split("&").filter(Boolean);
  const displayName = String(restaurant.name || "").trim();
  const brandName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
  const logo = restaurant.logoURL ? getImageUrl(restaurant.logoURL) : "";
  const [h1a, h1b] = L(restaurant, "slogan") ? splitHeadline(L(restaurant, "slogan")) : [t("h1a"), t("h1b")];
  const lede = L(restaurant, "slogan_subtext");
  const hours = todaysHours(restaurant.workingHours);
  const types = [
    features.delivery_order !== false && t("delivery"),
    features.takeaway_order !== false && t("takeaway"),
    features.dinein_order !== false && t("dineIn"),
  ].filter(Boolean);
  const piecesOf = (b) => b.info.preview.map((id, i) => {
    const it = id && b.info.itemOf(b.info.kinds[i], id);
    return it ? { img: it.imageUrl, name: LL(it) } : null;
  });
  // Long spots on cards: the previewed item's shape (a panuozzo), else the group's.
  const rectsOf = (b) => b.info.kinds.map((gid, i) => {
    const it = b.info.preview[i] != null && b.info.itemOf(gid, b.info.preview[i]);
    return it ? it.shape === "rect" : b.info.groupOf[gid]?.shape === "rect";
  });
  const boxPrice = (b) => boxListPrice(b.p, b.cat, b.info).price;
  // a box priced by what's inside has no price of its own: it shows one only once the customer picks
  const boxPriceTag = (b) => (b.info.byItems ? null : <span className="price">{money(boxPrice(b))}</span>);
  const heroPieces = featured
    ? piecesOf(featured)
    : sections.flatMap((s) => s.rows).map((r) => productImage(r.p)).filter(Boolean).slice(0, 3).map((img) => ({ img, name: "" }));
  const fixedBoxes = allBoxes.filter((b) => !b.info.byItems);
  const minBox = fixedBoxes.length ? Math.min(...fixedBoxes.map(boxPrice)) : null;
  const boxMeta = (b) => [...b.info.slotGroups.map((g) => `${g.count || 1} ${LL(g)}`), b.info.dips > 0 && t("dipsN", { n: b.info.dips })].filter(Boolean).join(" + ");
  const firstSection = sections.find((s) => !s.boxes.length) || sections[0];
  const socials = (restaurant.socialMedia || []).filter((s) => s && (s.link || s.url));
  // Floating WhatsApp: the first branch's WhatsApp number, else a WhatsApp social link.
  const waNumber = String((restaurant.branches || []).find((b) => b.whatsapp_number)?.whatsapp_number || "").replace(/\D/g, "");
  const waSocial = socials.find((s) => /whats|wa\.me/i.test(`${s.platform || s.name || ""} ${s.link || s.url}`));
  const waLink = waNumber ? `https://wa.me/${waNumber}` : waSocial ? (waSocial.link || waSocial.url) : "";

  const row = (entry) => {
    const { p, cat, options } = entry;
    const out = isTrue(p.out_of_stock);
    const soon = isTrue(p.coming_soon) || isCategoryComingSoon(cat);
    const img = productImage(p);
    const pr = listPrice(p, cat, options);
    const desc = stripHtml(L(p, "description"));
    return (
      <button key={p.id} className={`row ${out || soon ? "is-out" : ""}`} type="button" onClick={() => openProduct(entry)}>
        <span className="row__text">
          <h3>{L(p)}</h3>
          {desc && <p>{desc}</p>}
          <span className="row__meta">
            {soon ? <span className="soldout label">{t("comingSoon")}</span>
              : out ? <span className="soldout label">{t("soldOut")}</span>
              : (
                <span className="price">
                  {pr.from && <span className="from">{t("from")}</span>}
                  {pr.pct > 0 && <s>{money(pr.before)}</s>}
                  {money(pr.price)}
                </span>
              )}
            {pr.pct > 0 && !out && !soon && <span className="tag">{t("off", { n: pr.pct })}</span>}
          </span>
        </span>
        {img && (
          <span className={`row__img ${roundCats.has(String(cat.id)) ? "row__img--round" : ""}`}>
            <img src={img} alt="" loading="lazy" />
            {canOrder && !out && !soon && <span className="add-btn" aria-hidden="true" onClick={(e) => quickAdd(e, entry)}><I.plus /></span>}
          </span>
        )}
      </button>
    );
  };

  const boxesSection = (s) => (
    <section className="section section--boxes" id={`sec-${s.cat.id}`} data-cat={s.cat.id} key={s.cat.id} aria-labelledby={`h-${s.cat.id}`}>
      <div className={isHex(theme && theme.boxSectionColor) ? "signature signature--custom" : "signature"}>
        <div className="signature__in">
          <div className="signature__head">
            <div>
              <p className="eyebrow" style={{ margin: 0 }}>{L(s.cat, "category")}</p>
              <h2 id={`h-${s.cat.id}`}>{t("sigTitle")} <em>{t("sigTitleEm")}</em></h2>
            </div>
          </div>
          <div className="boxes" style={{ "--n": s.boxes.length }}>
            {s.boxes.map((b) => (
              <button className="boxcard" type="button" key={b.p.id} onClick={() => openProduct(b)}>
                <div className="boxcard__stage">
                  {b === featured && allBoxes.length > 1 && <span className="boxcard__tag label">{t("mostLoved")}</span>}
                  <Box pieces={piecesOf(b)} rects={rectsOf(b)} dips={b.info.dips} lid lidText={displayName} cls="box--static box--card" t={t} />
                </div>
                <div className="boxcard__body">
                  <div className="boxcard__row"><h3>{L(b.p)}</h3>{boxPriceTag(b)}</div>
                  {LL({ labelEn: b.info.tagline && b.info.tagline.en, labelAr: b.info.tagline && b.info.tagline.ar }) ? (
                    <span className="boxcard__tagline">{LL({ labelEn: b.info.tagline.en, labelAr: b.info.tagline.ar })}</span>
                  ) : (
                    <span className="boxcard__meta">{boxMeta(b)}</span>
                  )}
                  {stripHtml(L(b.p, "description")) && <p>{stripHtml(L(b.p, "description"))}</p>}
                  <span className="boxcard__go">{t("buildThis")}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      {s.rows.length > 0 && <div className="rows" style={{ marginTop: 18 }}>{s.rows.map(row)}</div>}
    </section>
  );

  const lineText = (item) => cartItemFormDataToLines(item, lang).filter((b) => b.type === "line").map((b) => b.text).join(", ");

  return (
    <>
      <AnnouncementBar restaurant={restaurant} activeLanguage={lang} />
      <div className="t10" dir={isAr ? "rtl" : "ltr"} lang={lang} style={themeVars(theme)}>
        <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
          <div className="topbar__in wrap">
            <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              {logo ? <img className="brand__logo" src={logo} alt={displayName} /> : <span className="brand__name">{displayName}</span>}
            </a>
            <div className="topbar__actions">
              {features.search !== false && (
                <button className="icon-btn" type="button" aria-label={t("search")} onClick={() => { setQuery(""); openLayer({ type: "search" }); }}><I.search /></button>
              )}
              {languages.length > 1 && (
                <button className="lang-btn" type="button" lang={isAr ? "en" : "ar"} aria-label={isAr ? "English" : "العربية"}
                  onClick={() => dispatch(changelanuage({ name: restaurantName, activeLanguage: isAr ? "en" : "ar" }))}>
                  {isAr ? "EN" : "ع"}
                </button>
              )}
              {canOrder && (
                <button className="icon-btn cart-btn" type="button" aria-label={t("yourOrder")} onClick={openCart}>
                  <I.bag />
                  {count > 0 && <span key={bump} className={`cart-btn__count ${bump ? "bump" : ""}`}>{count}</span>}
                </button>
              )}
            </div>
          </div>
        </header>

        <main id="top">
          <section className="hero" aria-labelledby="heroTitle">
            <div className="hero__in wrap">
              {hours && <p className="hero__meta label"><span className="dot" aria-hidden="true" />{t("openToday")} · <bdi>{hours}</bdi></p>}
              <div className="hero__copy">
                <h1 id="heroTitle">{h1a}{h1b && <em>{h1b}</em>}</h1>
                {lede && <p className="hero__lede">{lede}</p>}
              </div>
              {heroPieces.length > 0 && (
                <div className="hero__visual">
                  <Box pieces={heroPieces} rects={featured ? rectsOf(featured) : []} dips={featured?.info.dips || 0} lid lidOpen={lidOpen} lidText={displayName} cls="box--hero" t={t} />
                  {minBox != null && <div className="sticker" aria-hidden="true"><small>{t("from")}</small><b>{convertPrice(minBox, currency)}</b></div>}
                </div>
              )}
              <div className="hero__cta">
                <div className="hero__btns">
                  {featured && (
                    <button className="btn" type="button" onClick={() => openProduct(featured)}>
                      {t("build")}{!featured.info.byItems && <><span className="sep" aria-hidden="true" /><span className="price">{t("from")} {money(boxPrice(featured))}</span></>}
                    </button>
                  )}
                  {firstSection && (
                    <button className="btn btn--ghost" type="button" onClick={() => scrollToCat(firstSection.cat.id)}>
                      {t("explore")}<I.down />
                    </button>
                  )}
                </div>
                {canOrder && types.length > 0 && <p className="hero__note">{types.join(" · ")}</p>}
              </div>
            </div>
          </section>

          <nav className="catnav" aria-label="Menu categories">
            <div className="catnav__in wrap" ref={navRef}>
              {sections.map((s) => (
                <button key={s.cat.id} type="button" data-cat={s.cat.id}
                  className={`cat ${s.boxes.length ? "cat--box" : ""} ${String(active) === String(s.cat.id) ? "is-active" : ""}`}
                  onClick={() => scrollToCat(s.cat.id)}>
                  {s.boxes.length > 0 && <span className="brand__mark" aria-hidden="true"><i /><i /><i /></span>}
                  {L(s.cat, "category")}
                </button>
              ))}
            </div>
          </nav>

          <div className="menu-layout wrap">
            <div className="menu-main">
              {sections.map((s) => (s.boxes.length ? boxesSection(s) : (
                <section className="section" id={`sec-${s.cat.id}`} data-cat={s.cat.id} key={s.cat.id} aria-labelledby={`h-${s.cat.id}`}>
                  <header className="section__head">
                    <h2 id={`h-${s.cat.id}`}>{L(s.cat, "category")}</h2>
                    {s.soon && <p className="section__kicker">{t("comingSoon")}</p>}
                  </header>
                  <div className="rows">{s.rows.map(row)}</div>
                </section>
              )))}
            </div>

            {canOrder && (
              <aside className="order-panel" aria-label={t("yourOrder")}>
                <h2 className="op-title">{t("yourOrder")}</h2>
                {cart.length === 0 ? (
                  <div className="op-empty">
                    <Box pieces={[null, null, null]} cls="box--static" t={t} />
                    <p>{t("emptyText")}</p>
                    {featured && <button className="btn btn--block" type="button" onClick={() => openProduct(featured)}>{t("build")}</button>}
                  </div>
                ) : (
                  <>
                    <div className="op-list">
                      {cart.map((item) => {
                        const sub = lineText(item);
                        return (
                          <div className="op-item" key={item.uniqueId}>
                            <b>{item.quantity}× {isAr ? item.ar_name || item.en_name : item.en_name}</b>
                            <span className="price">{money((Number(item.price) || 0) * item.quantity)}</span>
                            {sub && <span>{sub}</span>}
                          </div>
                        );
                      })}
                    </div>
                    <div className="op-total"><span>{t("subtotal")}</span><span className="price">{money(subtotal)}</span></div>
                    <button className="btn btn--block" type="button" onClick={openCart}>{t("checkout")}</button>
                  </>
                )}
              </aside>
            )}
          </div>
        </main>

        <footer className="footer">
          <div className="footer__in wrap">
            <div>
              <h2>{t("visitUs")}</h2>
            </div>
            {(restaurant.branches || []).length > 0 && (
              <div className="footer__branches">
                {restaurant.branches.map((b) => (
                  <div className="fbranch" key={b.id}>
                    <b>{String(b.name || "").trim()}</b>
                    {b.location && <span>{String(b.location).trim()}</span>}
                    {b.phone_number && <a href={`tel:${telOf(b.phone_number)}`}><I.phone /><bdi>{telOf(b.phone_number)}</bdi></a>}
                  </div>
                ))}
              </div>
            )}
            {socials.length > 0 && (
              <div className="footer__links">
                {socials.slice(0, 6).map((s, i) => {
                  const link = s.link || s.url;
                  return (
                    <a key={i} className="btn btn--ghost" href={link.startsWith("http") ? link : `https://${link}`} target="_blank" rel="noopener noreferrer">
                      {s.platform || s.name || link}
                    </a>
                  );
                })}
              </div>
            )}
            <div className="footer__fine">
              <span>© {new Date().getFullYear()} {brandName}</span>
              <a className="powered" href="https://www.menugic.com" target="_blank" rel="noopener noreferrer">
                <span>{t("poweredBy")}</span>
                <img src="/menugicLogo.png" alt="" width="18" height="18" />
                <b>Menugic</b>
              </a>
            </div>
          </div>
        </footer>

        {canOrder && count > 0 && !cartOpen && (
          <button className="orderbar" type="button" onClick={openCart}>
            <span className="orderbar__count">{count}</span>
            <span className="orderbar__label">{t("viewOrder")}</span>
            <span className="orderbar__price">{money(subtotal)}<I.arrow /></span>
          </button>
        )}

        {layer && <div className={`scrim ${closing ? "out" : ""}`} style={{ zIndex: layer.type === "builder" ? 69 : layer.type === "search" ? 74 : 59 }} onClick={closeLayer} />}

        {layer?.type === "sheet" && (
          <ProductSheet
            key={layer.p.id}
            product={layer.p} cat={layer.cat} options={layer.options} isAr={isAr} lang={lang} t={t} money={money} closing={closing}
            round={roundCats.has(String(layer.cat?.id))}
            canOrder={canOrder && !isTrue(layer.p.out_of_stock) && !isTrue(layer.p.coming_soon) && !isCategoryComingSoon(layer.cat)}
            blockedText={isTrue(layer.p.coming_soon) || isCategoryComingSoon(layer.cat) ? t("comingSoon") : canOrder ? t("soldOut") : L(layer.p)}
            onClose={closeLayer}
            onAdd={({ selection, qty, unit, instruction }) => addLine(layer.p, layer.options, selection, qty, unit, instruction)}
          />
        )}

        {layer?.type === "builder" && (
          <Builder
            key={layer.p.id}
            product={layer.p} info={layer.info} isAr={isAr} t={t} money={money} productById={productById}
            catLabel={(id) => L(categories.find((c) => String(c.id) === String(id)), "category")}
            lidText={displayName} closing={closing} toast={toast}
            draft={boxDrafts.current[layer.p.id]} onDraft={(d) => { boxDrafts.current[layer.p.id] = d; }}
            priceOf={(sel) => unitPrice(layer.p, layer.cat, layer.info.options, sel)}
            onClose={closeLayer}
            onAdd={({ selection, qty, unit }) => {
              if (!canOrder || isTrue(layer.p.out_of_stock) || isTrue(layer.p.coming_soon) || isCategoryComingSoon(layer.cat)) {
                toast(isTrue(layer.p.out_of_stock) ? t("soldOut") : t("comingSoon"));
                return;
              }
              const first = Object.entries(selection.groups || {}).flatMap(([gid, picks]) => Object.keys(picks).map((id) => layer.info.itemOf(gid, id)))
                .find((it) => it?.imageUrl);
              delete boxDrafts.current[layer.p.id];
              addLine(layer.p, layer.info.options, selection, qty, unit, "", first?.imageUrl || "");
            }}
          />
        )}

        {layer?.type === "search" && (
          <div className={`search ${closing ? "out" : ""}`} role="dialog" aria-modal="true" aria-label={t("search")}>
            <div className="search__bar">
              <label>
                <I.search />
                {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
                <input autoFocus type="search" value={query} placeholder={t("searchPh")} onChange={(e) => setQuery(e.target.value)} aria-label={t("search")} />
              </label>
              <button className="icon-btn" type="button" onClick={closeLayer} aria-label={t("close")}><I.x /></button>
            </div>
            <div className="search__list">
              {query.trim() && results.length === 0 && <p className="search__empty">{t("noResults", { q: query.trim() })}</p>}
              {results.map((entry) => {
                const img = productImage(entry.p);
                return (
                  <button key={entry.p.id} className="sr" type="button" onClick={() => {
                    // swap the search layer for the product without stacking history entries
                    setLayer(entry.info ? { type: "builder", ...entry } : { type: "sheet", ...entry });
                  }}>
                    {img ? <img src={img} alt="" /> : <span />}
                    <span><b>{L(entry.p)}</b><span>{L(entry.cat, "category")}</span></span>
                    {entry.info ? boxPriceTag(entry) : <span className="price">{money(listPrice(entry.p, entry.cat, entry.options).price)}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {waLink && !layer && !cartOpen && (
          <a className="wa-fab" href={waLink.startsWith("http") ? waLink : `https://${waLink}`} target="_blank" rel="noopener noreferrer" aria-label={t("whatsapp")} title={t("whatsapp")}>
            <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.97 4.86-10.82 10.84-10.82 5.96 0 10.8 4.85 10.8 10.82 0 5.96-4.84 10.8-10.8 10.8Zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.17-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.41-.03-.57-.08-.16-.73-1.77-1-2.42-.27-.64-.54-.55-.73-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.56 4.91.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.1 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38Z"/></svg>
          </a>
        )}

        <div className={`toast ${toastOn ? "show" : ""}`} role="status" aria-live="polite"><I.check /><span>{toastMsg}</span></div>
      </div>

      {canOrder && (
        <ThemeProvider theme={cartTheme}>
          <CartPopup restaurant={restaurant} showPopup={cartOpen ? "cart" : null} popupHandler={cartPopupHandler}
            compact brandName={brandName} orderTitle={`Welcome to ${brandName} - New Order`} />
        </ThemeProvider>
      )}
    </>
  );
}

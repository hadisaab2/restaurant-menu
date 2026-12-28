import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Box, { I } from "./Box";
import { boxSelection, spotAddonChoices, stripHtml } from "./model";
import { validateSelection } from "../../product-options/validation";
import { setGroupItemQty, emptySelection } from "../../product-options/schema";

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const useDesktop = () => {
  const q = "(min-width: 900px)";
  const [on, setOn] = useState(() => window.matchMedia?.(q).matches);
  useEffect(() => {
    const m = window.matchMedia?.(q);
    if (!m) return undefined;
    const h = () => setOn(m.matches);
    m.addEventListener?.("change", h);
    return () => m.removeEventListener?.("change", h);
  }, []);
  return on;
};

/**
 * Full-screen box builder. Spots belong to groups (info.kinds); a flavour only
 * goes into a spot of its own group. The cart gets the picks as group counts.
 */
export default function Builder({
  product, info, isAr, t, money, productById, catLabel, lidText, closing,
  priceOf, onClose, onAdd, toast, draft, onDraft,
}) {
  const desktop = useDesktop();
  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const { kinds, groupOf, itemOf } = info;
  // Picks survive closing the builder: it reopens with the box as the customer left it.
  const [slots, setSlots] = useState(() => (draft?.slots?.length === kinds.length ? draft.slots : Array(kinds.length).fill(null)));
  const [target, setTarget] = useState(() => Math.max(0, (draft?.slots || []).findIndex((s) => s == null)));
  const [swap, setSwap] = useState(null);
  const [extras, setExtras] = useState(() => draft?.extras || emptySelection());
  const [qty, setQty] = useState(() => draft?.qty || 1);
  // Add-on ids chosen per spot (a pizza's own add-ons offered inside boxes); reset when the spot changes.
  const [spotAddons, setSpotAddons] = useState(() => (draft?.spotAddons?.length === kinds.length ? draft.spotAddons : Array(kinds.length).fill([])));
  useEffect(() => { onDraft?.({ slots, extras, qty, spotAddons }); }, [slots, extras, qty, spotAddons]); // eslint-disable-line react-hooks/exhaustive-deps
  const clearSpotAddons = (i) => setSpotAddons((prev) => (prev[i]?.length ? prev.map((a, j) => (j === i ? [] : a)) : prev));
  const toggleSpotAddon = (i, aid) => setSpotAddons((prev) => prev.map((a, j) => {
    if (j !== i) return a;
    const cur = a || [];
    return cur.includes(aid) ? cur.filter((x) => x !== aid) : [...cur, aid];
  }));
  const [err, setErr] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [flight, setFlight] = useState(null); // { slot, from: HTMLImageElement }
  const [pop, setPop] = useState(-1);

  const LL = (row) => (isAr ? row?.labelAr || row?.labelEn : row?.labelEn || row?.labelAr) || "";
  const name = isAr ? product.ar_name || product.en_name : product.en_name || product.ar_name;
  const desc = stripHtml(isAr ? product.ar_description || product.en_description : product.en_description || product.ar_description);
  const groupIds = useMemo(() => [...new Set(kinds)], [kinds]);
  const SPLIT = /\s*[,،]\s*/;
  const descOf = (it) => {
    const p = productById[it.productId];
    return p ? stripHtml(isAr ? p.ar_description || p.en_description : p.en_description || p.ar_description) : "";
  };
  // Leading ingredients most flavours share ("Tomato sauce, mozzarella") say nothing on a card: show what's different.
  const sharedLead = useMemo(() => {
    const out = {};
    groupIds.forEach((gid) => {
      const lists = (groupOf[gid]?.items || []).map((it) => descOf(it).split(SPLIT).filter(Boolean));
      const lead = [];
      for (let i = 0; i < 3; i += 1) {
        const word = lists[0]?.[i];
        if (!word || lists.filter((l) => l[i] === word).length < Math.max(3, lists.length * 0.6)) break;
        lead.push(word);
      }
      out[gid] = lead;
    });
    return out;
  }, [groupIds, groupOf, productById, isAr]); // eslint-disable-line react-hooks/exhaustive-deps
  const cardDesc = (gid, it) => {
    const parts = descOf(it).split(SPLIT).filter(Boolean);
    const lead = sharedLead[gid] || [];
    const rest = lead.length && parts.length > lead.length && lead.every((w, i) => parts[i] === w) ? parts.slice(lead.length) : parts;
    const text = rest.join(isAr ? "، " : ", ");
    return isAr ? text : text.charAt(0).toUpperCase() + text.slice(1);
  };
  // A spot is long when it holds a panuozzo (or, empty, when its group's spots are long).
  const rects = kinds.map((gid, i) => {
    const it = slots[i] && itemOf(gid, slots[i]);
    return it ? it.shape === "rect" : groupOf[gid]?.shape === "rect";
  });

  // A group taking choices from several categories (pizza OR panuozzo) lists each under its category name.

  const itemBlocks = (g) => {

    const items = g.items || [];

    const cats = [...new Set(items.map((it) => it.categoryId).filter(Boolean))];

    if (cats.length < 2) return [{ key: "all", title: "", items }];

    return cats.map((c) => ({ key: String(c), title: catLabel ? catLabel(c) : "", items: items.filter((it) => it.categoryId === c) }));

  };


  const filled = slots.filter(Boolean).length;
  const firstEmpty = (list, gid) => {
    const i = list.findIndex((s, j) => s == null && (!gid || kinds[j] === gid));
    return i < 0 ? null : i;
  };
  const kindFull = (gid) => kinds.every((k, j) => k !== gid || slots[j] != null);
  const selection = boxSelection(info, slots, extras, spotAddons);
  const errors = validateSelection(info.options, selection);
  const complete = filled === kinds.length && Object.keys(errors).length === 0;
  const unit = priceOf(selection);
  const kindLabel = (gid) => LL(groupOf[gid]);

  // Filled spots whose item offers add-ons inside this box.
  const addonSpots = slots
    .map((id, i) => (id ? { i, gid: kinds[i], id, it: itemOf(kinds[i], id), choices: spotAddonChoices(info, kinds[i], id) } : null))
    .filter((sp) => sp && sp.it && sp.choices.length);
  const chosenAddons = (sp) => sp.choices.filter((a) => (spotAddons[sp.i] || []).includes(a.id));

  const pieces = slots.map((id, i) => {
    const it = id && itemOf(kinds[i], id);
    return it ? { img: it.imageUrl, name: LL(it) } : null;
  });

  // Fly the tapped flavour into its spot.
  useLayoutEffect(() => {
    if (!flight) return;
    const root = rootRef.current;
    const slot = root?.querySelector(`[data-slot="${flight.slot}"] .slot__pizza`);
    const fromImg = flight.from;
    setFlight(null);
    if (!slot || !fromImg || reduceMotion()) { setPop(flight.slot); return; }
    const a = fromImg.getBoundingClientRect();
    const b = slot.getBoundingClientRect();
    if (!a.width || !b.width) { setPop(flight.slot); return; }
    const rect = rects[flight.slot];
    const clone = fromImg.cloneNode();
    clone.className = rect ? "fly fly--pn" : "fly";
    Object.assign(clone.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    // On the page root, not the builder: the builder's open animation uses a
    // transform, which would make position: fixed relative to it.
    (root.closest(".t10") || root).appendChild(clone);
    slot.style.opacity = "0";
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const sc = b.width / a.width;
    const turn = rect ? [0, 0] : [-120, -200]; // pizzas spin in, sandwiches slide in flat
    const anim = clone.animate([
      { transform: "translate(0,0) scale(1) rotate(0deg)" },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 40}px) scale(${((1 + sc) / 2) * 1.05}) rotate(${turn[0]}deg)`, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(${sc}) rotate(${turn[1]}deg)` },
    ], { duration: 520, easing: "cubic-bezier(.3,.7,.2,1)" });
    const done = () => {
      clone.remove();
      slot.style.opacity = "";
      slot.animate?.([{ transform: "scale(1.08)" }, { transform: "scale(.97)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" });
    };
    anim.onfinish = done;
    anim.oncancel = done;
  }, [flight]); // eslint-disable-line react-hooks/exhaustive-deps

  const shake = () => {
    const pr = rootRef.current?.querySelector(".bd-progress");
    if (pr && !reduceMotion()) pr.animate([{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }], { duration: 300 });
  };

  const place = (i, id, fromImg) => {
    const next = [...slots];
    if (next[i] !== id) clearSpotAddons(i);
    next[i] = id;
    setSlots(next);
    setSwap(null);
    setTarget(firstEmpty(next));
    setPop(-1);
    setFlight({ slot: i, from: fromImg });
  };

  const pick = (gid, it, fromImg) => {
    const id = String(it.id);
    const repeat = (Number(it.maxQty) || 1) > 1;
    if (swap != null) {
      if (kinds[swap] !== gid) return toast(t("wrongSlot", { kind: kindLabel(kinds[swap]) }));
      if (!repeat && slots.some((s, j) => s === id && kinds[j] === gid) && slots[swap] !== id) return toast(t("oncePerBox"));
      return place(swap, id, fromImg);
    }
    if (!repeat && slots.some((s, j) => s === id && kinds[j] === gid)) return toast(t("oncePerBox"));
    const i = target != null && slots[target] == null && kinds[target] === gid ? target : firstEmpty(slots, gid);
    if (i == null) {
      toast(groupIds.length > 1 && filled < kinds.length ? t("kindFull", { kind: kindLabel(gid) }) : t("boxFull"));
      shake();
      return undefined;
    }
    return place(i, id, fromImg);
  };

  const unpick = (gid, id) => {
    let i = -1;
    slots.forEach((s, j) => { if (s === id && kinds[j] === gid) i = j; });
    if (i < 0) return;
    const next = [...slots];
    next[i] = null;
    clearSpotAddons(i);
    setSlots(next);
    setSwap(null);
    setTarget(firstEmpty(next));
  };

  const removeAt = (i) => {
    if (slots[i] == null) return;
    const next = [...slots];
    next[i] = null;
    clearSpotAddons(i);
    setSlots(next);
    setSwap(null);
    setTarget(i);
  };

  const onSlot = (i) => {
    if (slots[i]) setSwap(swap === i ? null : i);
    else { setSwap(null); setTarget(i); }
    // bring the matching list into view (e.g. the panuozzo list for the sandwich spot)
    if (groupIds.length > 1 && (swap !== i || !slots[i])) {
      const sec = rootRef.current?.querySelector(`#bdSec-${CSS.escape(String(kinds[i]))}`);
      const sc = scrollRef.current;
      if (sec && sc) sc.scrollTo({ top: sc.scrollTop + sec.getBoundingClientRect().top - sc.getBoundingClientRect().top - 8, behavior: reduceMotion() ? "auto" : "smooth" });
    }
  };

  const tapDisabled = (gid, it, count) => {
    if (swap != null && kinds[swap] !== gid) return toast(t("wrongSlot", { kind: kindLabel(kinds[swap]) }));
    if (kindFull(gid) && !count) return toast(groupIds.length > 1 && filled < kinds.length ? t("kindFull", { kind: kindLabel(gid) }) : t("boxFull"));
    return toast(t("oncePerBox"));
  };

  const add = () => {
    if (!complete) { setErr(true); shake(); return; }
    onAdd({ selection, qty, unit });
  };

  // Once every spot is filled: what's in the box, each flavour once with its count and full ingredients.
  const contents = [];
  if (filled === kinds.length) {
    slots.forEach((id, i) => {
      const it = itemOf(kinds[i], id);
      const adds = it ? chosenAddons({ i, choices: spotAddonChoices(info, kinds[i], id) }) : [];
      const combo = adds.map((a) => a.id).sort().join("|");
      const row = contents.find((c) => c.id === id && c.gid === kinds[i] && c.combo === combo);
      if (row) { row.count += 1; return; }
      if (it) contents.push({ id, gid: kinds[i], it, count: 1, slot: i, combo, adds });
    });
  }

  // The moment the last spot fills, bring the contents into view (the list is usually scrolled down to the flavours).
  const wasFull = useRef(filled === kinds.length);
  useEffect(() => {
    const full = filled === kinds.length;
    if (full && !wasFull.current) {
      const sc = scrollRef.current;
      if (sc) setTimeout(() => sc.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" }), reduceMotion() ? 0 : 560);
    }
    wasFull.current = full;
  }, [filled, kinds.length]);

  // Ingredients only: a trailing size ("· 30–35 cm") is the whole pizza's, not what's in the box.
  const ingredientsOf = (it) => descOf(it).replace(/\s*[·•|]\s*[^·•|]*(cm|سم)[^·•|]*$/i, "").trim();

  const left = kinds.length - filled;
  const extraError = Object.keys(errors).find((k) => info.extraGroups.some((g) => `group_${g.id}` === k));
  const missingExtra = extraError ? info.extraGroups.find((g) => `group_${g.id}` === extraError) : null;
  const footLabel = left ? t("pickN", { n: left }) : missingExtra ? LL(missingExtra) : t("addBox");

  let hint;
  if (swap != null) {
    hint = (
      <>
        <span>{t("swapHint")}</span>
        <button type="button" onClick={() => removeAt(swap)}>{t("remove")}</button>
        <button type="button" onClick={() => setSwap(null)}>{t("cancel")}</button>
      </>
    );
  } else if (filled === kinds.length) {
    const firstExtra = info.extraGroups[0];
    // Jump to the pieces' add-ons first (when a piece has some), else to the first extra choice.
    const jump = addonSpots.length
      ? { id: "bdSec-spotx", text: t("addSpotAddons") }
      : firstExtra ? { id: `bdSec-x-${firstExtra.id}`, text: t("addExtra", { kind: isAr ? LL(firstExtra) : LL(firstExtra).toLowerCase() }) } : null;
    hint = (
      <>
        <span className="ready"><I.check />{t("ready")}</span>
        {jump && (
          <button type="button" onClick={() => document.getElementById(jump.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}>
            {jump.text}<I.down />
          </button>
        )}
      </>
    );
  } else {
    hint = filled === 0 ? <span>{t("tapToAdd")}</span> : null;
  }

  const order = (n) => (desktop ? undefined : { order: n });
  const meta = [...info.slotGroups.map((g) => `${g.count || 1} ${LL(g)}`), info.dips > 0 && t("dipsN", { n: info.dips })].filter(Boolean).join(" + ");

  return (
    <div className={`builder ${closing ? "out" : ""}`} role="dialog" aria-modal="true" aria-label={name} ref={rootRef}>
      <div className="bd-body">
        <div className="bd-left">
          <div className={`bd-stage ${stuck ? "is-stuck" : ""}`} style={order(1)}>
            <Box pieces={pieces} rects={rects} dips={info.dips} interactive t={t} lid={desktop} lidText={lidText}
              target={swap == null ? target : null} swap={swap} pop={pop} onSlot={onSlot} onRemove={removeAt} />
            <div className={`bd-progress ${filled === kinds.length ? "is-done" : ""}`} style={{ "--n": kinds.length }}>
              <div className="bd-progress__bar" aria-hidden="true">{slots.map((s, i) => <i key={i} className={s ? "on" : ""} />)}</div>
              <span className="bd-progress__text" role="status">{t("ofN", { a: filled, b: kinds.length })}</span>
            </div>
            <p className="bd-hint">{hint}</p>
          </div>
          <div className="bd-info">
            <p className="eyebrow" style={{ margin: "0 0 8px", color: "var(--ink-3)" }}>{meta}</p>
            <h2>{name}</h2>
            {desc && <p className="bd-desc">{desc}</p>}
          </div>
        </div>
        <div className="bd-side">
          <div className="bd-top" style={order(0)}>
            <button className="icon-btn" type="button" onClick={onClose} aria-label={t("close")}><I.x /></button>
            <div className="bd-top__title"><h2>{name}</h2><span>{info.byItems && filled === 0 ? meta : <>{money(unit)} · {meta}</>}</span></div>
          </div>
          <div className="bd-scroll" ref={scrollRef} style={order(2)} onScroll={(e) => setStuck(e.currentTarget.scrollTop > 4)}>
            <div className="bd-main">
              {contents.length > 0 && swap == null && (
                <section className="bd-section bd-contents" aria-labelledby="bdContents">
                  <h3 id="bdContents">
                    {t("inYourBox")}
                    <span className="label">{info.dips > 0 ? `+ ${t("dipsN", { n: info.dips })}` : t("tapToSwap")}</span>
                  </h3>
                  <ul>
                    {contents.map((c) => {
                      const full = ingredientsOf(c.it);
                      const each = (Number(c.it.priceModifier) || 0) + c.adds.reduce((n, a) => n + (Number(a.priceModifier) || 0), 0);
                      return (
                        <li key={`${c.gid}-${c.id}-${c.combo}`}>
                          <button type="button" className="bdc" onClick={() => onSlot(c.slot)} aria-label={`${LL(c.it)}, ${t("swapThis")}`}>
                            {c.it.imageUrl ? <img className={c.it.shape === "rect" ? "is-rect" : ""} src={c.it.imageUrl} alt="" /> : <span className="bdc__ph" />}
                            <span className="bdc__text">
                              <b>{c.count > 1 && <span className="bdc__n">{c.count}×</span>}{LL(c.it)}{c.adds.map((a) => <span className="bdc__add" key={a.id}> + {LL(a)}</span>)}</b>
                              {full && <span>{full}</span>}
                            </span>
                            {info.byItems && each > 0 && <span className="price">{money(each * c.count)}</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
              {groupIds.map((gid) => {
                const g = groupOf[gid];
                const full = kindFull(gid) && swap == null;
                const otherSwap = swap != null && kinds[swap] !== gid;
                return (
                  <section className="bd-section" id={`bdSec-${gid}`} key={gid}>
                    <h3>
                      {groupIds.length > 1 ? t("choose", { kind: LL(g) }) : t("chooseFlavours")}
                      <span className="label">{(g.items || []).some((it) => (Number(it.maxQty) || 1) > 1) ? t("repeatsOk") : t("flavourRule")}</span>
                    </h3>
                    {itemBlocks(g).map((block) => (
                    <React.Fragment key={block.key}>
                    {block.title && <h4 className="bd-sub">{block.title}</h4>}
                    <div className="flavours flavours--grid">
                      {block.items.map((it) => {
                        const id = String(it.id);
                        const count = slots.filter((s, j) => s === id && kinds[j] === gid).length;
                        const repeat = (Number(it.maxQty) || 1) > 1;
                        const locked = !repeat && count > 0 && !(swap != null && slots[swap] === id);
                        const dis = locked || (full && !count) || otherSwap;
                        const p = productById[it.productId];
                        const itDesc = p ? cardDesc(gid, it) : "";
                        const extra = Number(it.priceModifier) || 0;
                        return (
                          <div style={{ position: "relative" }} key={id}>
                            <button
                              className={`flv ${it.shape === "rect" ? "flv--pn" : ""} ${count ? "is-picked" : ""} ${locked ? "is-locked" : ""}`}
                              type="button"
                              data-pick={id}
                              aria-disabled={dis && !count ? "true" : undefined}
                              aria-label={`${LL(it)}${count ? `, ${count} ${t("inBox")}` : ""}`}
                              onClick={(e) => {
                                const img = e.currentTarget.querySelector("img");
                                if (dis && !count) return tapDisabled(gid, it, count);
                                return pick(gid, it, img);
                              }}
                            >
                              {it.imageUrl ? <img src={it.imageUrl} alt="" draggable="false" /> : <span />}
                              <span>
                                <span className="flv__name">{LL(it)}</span>
                                {itDesc && <span className="flv__desc">{itDesc}</span>}
                                {locked
                                  ? <span className="flv__lock">{t("inBox")}</span>
                                  : info.byItems ? <span className="flv__price">{money(extra)}</span>
                                  : extra ? <span className="flv__price is-extra">+{money(extra)}</span> : null}
                              </span>
                            </button>
                            {count > 0 && (
                              <>
                                <span className="flv__count" aria-hidden="true">{count}</span>
                                <button className="flv__minus" type="button" aria-label={`${t("remove")} ${LL(it)}`} onClick={() => unpick(gid, id)}>
                                  <I.minus />
                                </button>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    </React.Fragment>
                    ))}
                  </section>
                );
              })}

              {addonSpots.length > 0 && (
                <section className="bd-section opt-group bd-spotx" id="bdSec-spotx" aria-labelledby="bdSpotx">
                  <h3 id="bdSpotx">{t("spotAddons")}<span className="label">{t("optional")}</span></h3>
                  <ul>
                    {addonSpots.map((sp) => {
                      const twins = addonSpots.filter((o) => o.gid === sp.gid && o.id === sp.id);
                      const name = `${LL(sp.it)}${twins.length > 1 ? ` · ${t("pieceN", { n: twins.findIndex((o) => o.i === sp.i) + 1 })}` : ""}`;
                      return (
                        <li key={sp.i} data-spot={sp.i}>
                          <span className="bd-spotx__name">
                            {sp.it.imageUrl ? <img className={sp.it.shape === "rect" ? "is-rect" : ""} src={sp.it.imageUrl} alt="" /> : <span className="bdc__ph" />}
                            <b>{name}</b>
                          </span>
                          <div className="bd-spotx__choices" role="group" aria-label={name}>
                            {sp.choices.map((a) => {
                              const on = (spotAddons[sp.i] || []).includes(a.id);
                              return (
                                <button key={a.id} className="choice" type="button" role="checkbox" aria-checked={on}
                                  onClick={() => toggleSpotAddon(sp.i, a.id)}>
                                  {on && <I.check />}{LL(a)}<small>+{money(Number(a.priceModifier) || 0)}</small>
                                </button>
                              );
                            })}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {info.extraGroups.map((g) => {
                const picks = extras.groups?.[g.id] || {};
                const bad = err && errors[`group_${g.id}`];
                return (
                  <section className={`bd-section opt-group ${bad ? "has-error" : ""}`} id={`bdSec-x-${g.id}`} key={g.id}>
                    <h3>{LL(g)}<span className={`label ${g.required ? "req" : ""}`} style={g.required ? { color: "var(--brand)" } : undefined}>{g.required ? t("required") : g.max ? t("upTo", { n: g.max }) : t("optional")}</span></h3>
                    <div className="choices" role={g.type === "single" ? "radiogroup" : "group"} aria-label={LL(g)}>
                      {(g.items || []).map((it) => {
                        const on = Number(picks[it.id]) > 0;
                        return (
                          <button key={it.id} className="choice" type="button" role={g.type === "single" ? "radio" : "checkbox"} aria-checked={on}
                            onClick={() => setExtras((prev) => setGroupItemQty(prev, g, it, on && g.type !== "single" ? 0 : 1))}>
                            {LL(it)}{Number(it.priceModifier) ? <small>+{money(Number(it.priceModifier))}</small> : null}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {info.addons.length > 0 && (
                <section className="bd-section opt-group">
                  <h3>{t("addons")}<span className="label">{t("optional")}</span></h3>
                  <div className="checks">
                    {info.addons.map((a) => {
                      const on = extras.addonIds.includes(a.id);
                      return (
                        <button key={a.id} className="check" type="button" role="checkbox" aria-checked={on}
                          onClick={() => setExtras((prev) => ({ ...prev, addonIds: on ? prev.addonIds.filter((x) => x !== a.id) : [...prev.addonIds, a.id] }))}>
                          <span className="check__box"><I.check /></span><span>{LL(a)}</span>
                          <span className="price">+{money(Number(a.priceModifier) || 0)}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          </div>
          <div className="bd-foot" style={order(3)}>
            <div className="bd-qty">
              <div className="stepper" role="group" aria-label={t("boxes")}>
                <button type="button" disabled={qty <= 1} aria-label="−" onClick={() => setQty((q) => Math.max(1, q - 1))}><I.minus /></button>
                <output aria-live="polite">{qty}</output>
                <button type="button" aria-label="+" onClick={() => setQty((q) => Math.min(20, q + 1))}><I.plus /></button>
              </div>
              <span className="label">{qty === 1 ? t("box") : t("boxesWord")}</span>
            </div>
            <button className="btn" type="button" disabled={!complete} onClick={add}>
              <span>{footLabel}</span>{!(info.byItems && filled === 0) && <><span className="sep" aria-hidden="true" /><span className="price">{money(unit * qty)}</span></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

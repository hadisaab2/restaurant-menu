import React, { useMemo, useState } from "react";
import { I } from "./Box";
import { listPrice, productImage, stripHtml, unitPrice } from "./model";
import { validateSelection } from "../../product-options/validation";
import { emptySelection, setGroupItemQty } from "../../product-options/schema";
import MacrosStrip from "../../product-macros/MacrosStrip";

/** Product details + options, in the prototype's sheet (bottom sheet on phones, dialog on desktop). */
export default function ProductSheet({
  product, cat, options, isAr, t, money, closing, canOrder, blockedText, lang, onClose, onAdd, round = false,
}) {
  const [sel, setSel] = useState(() => ({
    ...emptySelection(),
    sizeId: options?.sizes?.length ? options.sizes[0].id : null,
  }));
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [err, setErr] = useState(false);

  const LL = (row) => (isAr ? row?.labelAr || row?.labelEn : row?.labelEn || row?.labelAr) || "";
  const name = isAr ? product.ar_name || product.en_name : product.en_name || product.ar_name;
  const desc = stripHtml(isAr ? product.ar_description || product.en_description : product.en_description || product.ar_description);
  const img = productImage(product);
  const shown = listPrice(product, cat, options);
  const unit = unitPrice(product, cat, options, sel);
  const errors = useMemo(() => (options ? validateSelection(options, sel) : {}), [options, sel]);

  const add = () => {
    if (Object.keys(errors).length) { setErr(true); return; }
    onAdd({ selection: options ? sel : {}, qty, unit, instruction: notes.trim() });
  };

  const toggle = (key, id) =>
    setSel((prev) => {
      const list = prev[key] || [];
      return { ...prev, [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] };
    });

  return (
    <div className={`sheet ${closing ? "out" : ""}`} role="dialog" aria-modal="true" aria-label={name}>
      <div className="grabber" aria-hidden="true" />
      <button className="sheet__close" type="button" onClick={onClose} aria-label={t("close")}><I.x /></button>
      <div className="sheet__layout">
        <div className={`sheet__media ${round && img ? "sheet__media--round" : "sheet__media--photo"}`}>{img && <img src={img} alt="" />}</div>
        <div className="sheet__side">
          <div className="sheet__scroll">
            <div className="sheet__body">
              <div className="sheet__title">
                <h2>{name}</h2>
                {desc && <p>{desc}</p>}
                <span className="price">
                  {shown.from && <span className="from">{t("from")}</span>}
                  {shown.pct > 0 && <s>{money(shown.before)}</s>}
                  {money(shown.price)}
                </span>
              </div>

              <MacrosStrip macros={product?.macros} activeLanguage={lang} />

              {options?.sizes?.length > 1 && (
                <div className="opt-group">
                  <div className="opt-group__head"><h3>{t("size")}</h3><span className="label req">{t("required")}</span></div>
                  <div className="choices" role="radiogroup" aria-label={t("size")}>
                    {options.sizes.map((s) => (
                      <button key={s.id} className="choice" type="button" role="radio" aria-checked={sel.sizeId === s.id}
                        onClick={() => setSel((prev) => ({ ...prev, sizeId: s.id }))}>
                        {LL(s)} <small>{money(unitPrice(product, cat, options, { ...emptySelection(), sizeId: s.id }))}</small>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(options?.groups || []).map((g) => {
                const picks = sel.groups?.[g.id] || {};
                const bad = err && errors[`group_${g.id}`];
                const hint = g.required ? `${t("required")}${g.type === "single" ? ` · ${t("chooseOne")}` : ""}` : g.max ? t("upTo", { n: g.max }) : t("optional");
                return (
                  <div className={`opt-group ${bad ? "has-error" : ""}`} key={g.id}>
                    <div className="opt-group__head"><h3>{LL(g)}</h3><span className={`label ${g.required ? "req" : ""}`}>{hint}</span></div>
                    <div className="choices" role={g.type === "single" ? "radiogroup" : "group"} aria-label={LL(g)}>
                      {(g.items || []).map((it) => {
                        const on = Number(picks[it.id]) > 0;
                        return (
                          <button key={it.id} className="choice" type="button" role={g.type === "single" ? "radio" : "checkbox"} aria-checked={on}
                            onClick={() => setSel((prev) => setGroupItemQty(prev, g, it, on && g.type !== "single" ? 0 : 1))}>
                            {LL(it)}{Number(it.priceModifier) ? <small>+{money(Number(it.priceModifier))}</small> : null}
                          </button>
                        );
                      })}
                    </div>
                    {bad && <p className="opt-err" role="alert">{t("pleaseChoose")}</p>}
                  </div>
                );
              })}

              {options?.addons?.length > 0 && (
                <div className="opt-group">
                  <div className="opt-group__head"><h3>{t("addons")}</h3><span className="label">{t("optional")}</span></div>
                  <div className="checks">
                    {options.addons.map((a) => (
                      <button key={a.id} className="check" type="button" role="checkbox" aria-checked={sel.addonIds.includes(a.id)} onClick={() => toggle("addonIds", a.id)}>
                        <span className="check__box"><I.check /></span><span>{LL(a)}</span>
                        {Number(a.priceModifier) ? <span className="price">+{money(Number(a.priceModifier))}</span> : <span />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {options?.removals?.length > 0 && (
                <div className="opt-group">
                  <div className="opt-group__head"><h3>{t("without")}</h3><span className="label">{t("optional")}</span></div>
                  <div className="checks">
                    {options.removals.map((r) => (
                      <button key={r.id} className="check" type="button" role="checkbox" aria-checked={sel.removalIds.includes(r.id)} onClick={() => toggle("removalIds", r.id)}>
                        <span className="check__box"><I.check /></span><span>{LL(r)}</span><span />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {canOrder && (
                <label className="opt-group notes">
                  <span className="opt-group__head"><h3>{t("notes")}</h3><span className="label">{t("optional")}</span></span>
                  <textarea maxLength={200} placeholder={t("notesPh")} value={notes} onChange={(e) => setNotes(e.target.value)} />
                </label>
              )}
            </div>
          </div>
          <div className="sheet__foot">
            {canOrder ? (
              <>
                <div className="stepper" role="group" aria-label={t("quantity")}>
                  <button type="button" disabled={qty <= 1} aria-label="−" onClick={() => setQty((q) => Math.max(1, q - 1))}><I.minus /></button>
                  <output aria-live="polite">{qty}</output>
                  <button type="button" aria-label="+" onClick={() => setQty((q) => Math.min(20, q + 1))}><I.plus /></button>
                </div>
                <button className="btn" type="button" onClick={add}>
                  {t("addToOrder")}<span className="sep" aria-hidden="true" /><span className="price">{money(unit * qty)}</span>
                </button>
              </>
            ) : (
              <button className="btn" type="button" disabled>{blockedText}</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

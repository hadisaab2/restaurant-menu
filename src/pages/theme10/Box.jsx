import React from "react";

/* Line icons shared by the theme (stroke styling comes from theme10.css). */
const svg = (d, extra = {}) => (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...extra} {...props}>{d}</svg>
);
export const I = {
  plus: svg(<path d="M12 5v14M5 12h14" />),
  minus: svg(<path d="M5 12h14" />),
  x: svg(<path d="M6 6l12 12M18 6 6 18" />),
  check: svg(<path d="m5 12.5 4.5 4.5L19 7.5" />),
  arrow: svg(<path d="M5 12h14M13 6l6 6-6 6" />, { className: "flip-rtl" }),
  down: svg(<path d="M12 5v14M6 13l6 6 6-6" />),
  bike: svg(<><circle cx="6" cy="16.5" r="3" /><circle cx="18" cy="16.5" r="3" /><path d="M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5" /></>),
  search: svg(<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>),
  bag: svg(<><path d="M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>),
  phone: svg(<path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2Z" />),
  pin: svg(<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>),
};

/**
 * The cardboard box.
 * pieces: one entry per spot: { img, name } or null (empty).
 * rects:  per spot, true for rectangular spots (a panuozzo).
 * dips:   how many dip cups are served in the box (drawn along the front edge).
 */
export default function Box({
  pieces, rects = [], lid = false, lidOpen = true, lidText = "", interactive = false,
  dips = 0, target = null, swap = null, pop = -1, cls = "", t, onSlot, onRemove,
}) {
  const n = pieces.length;
  const cols = n <= 3 ? n : 3;
  return (
    <div className={`box ${n > 3 ? "box--6" : ""} ${cls}`} style={{ "--cols": cols }}>
      {lid && (
        <div className="box__lid-wrap" aria-hidden="true">
          <div className="box__lid" style={lidOpen ? undefined : { "--lid-angle": "180deg" }}>
            <div className="box__lid-face box__lid-face--in">
              <div className="lid-print"><div className="lid-print__name">{lidText}</div><div className="lid-print__dots"><i /><i /><i /></div></div>
            </div>
            <div className="box__lid-face box__lid-face--out">
              <div className="lid-print"><div className="lid-print__name">{lidText}</div></div>
            </div>
          </div>
        </div>
      )}
      <div className="box__base">
        <div className="box__tray">
          {pieces.map((piece, i) => {
            const classes = [
              "slot",
              rects[i] ? "slot--pn" : "",
              piece ? "has-pizza" : "",
              i === target && !piece ? "is-target" : "",
              i === swap ? "is-swap" : "",
            ].join(" ");
            const slotProps = interactive
              ? {
                  role: "button",
                  tabIndex: 0,
                  "data-slot": i,
                  "aria-label": piece ? `${i + 1}: ${piece.name}` : `${i + 1}: ${t("fillHere")}`,
                  onClick: () => onSlot?.(i),
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSlot?.(i); }
                    if ((e.key === "Delete" || e.key === "Backspace") && piece) { e.preventDefault(); onRemove?.(i); }
                  },
                }
              : {};
            return (
              <div key={i} className={classes} {...slotProps}>
                {piece ? (
                  <>
                    <span className={`slot__pizza ${i === pop ? "pop" : ""}`}>
                      {piece.img && <img src={piece.img} alt="" draggable="false" />}
                    </span>
                    {interactive && (
                      <>
                        <span className="slot__name">{piece.name}</span>
                        <button className="slot__x" type="button" aria-label={`${t("remove")} ${piece.name}`}
                          onClick={(e) => { e.stopPropagation(); onRemove?.(i); }}>
                          <I.x />
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <span className="slot__well">
                    {interactive && (i === target ? <I.plus className="slot__plus" /> : <span className="slot__num">{i + 1}</span>)}
                  </span>
                )}
              </div>
            );
          })}
          {dips > 0 && (
            <div className="box__dips" aria-hidden="true">
              {Array.from({ length: dips }, (_, i) => <span key={i} className="dip" />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Prints an order receipt from the owner's Orders page: 80 mm thermal
 * (counter printers) or A4. Prints through a hidden iframe so no popup is
 * needed; Arabic item names print right-to-left inside their own line.
 */
import { money, dateTime } from "../kit";

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const css = (size) => `
  @page { size: ${size === "a4" ? "A4" : "80mm auto"}; margin: ${size === "a4" ? "16mm" : "4mm"}; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", "Noto Kufi Arabic", sans-serif; color: #000; font-size: ${size === "a4" ? "12pt" : "10pt"}; }
  .wrap { width: ${size === "a4" ? "100%" : "72mm"}; }
  h1 { font-size: ${size === "a4" ? "18pt" : "13pt"}; margin: 0 0 2mm; text-align: center; }
  .muted { color: #333; font-size: 0.9em; }
  .center { text-align: center; }
  .row { display: flex; justify-content: space-between; gap: 3mm; }
  hr { border: 0; border-top: 1px dashed #000; margin: 2.5mm 0; }
  .item { margin: 1.5mm 0; }
  .opt { padding-inline-start: 4mm; font-size: 0.88em; }
  .total { font-weight: 800; font-size: 1.15em; }
  [dir=rtl] { text-align: right; }
`;

export function receiptHtml(order, restaurantName, size = "80mm") {
  const cur = order.currency;
  const items = order.items
    .map(
      (i) => `<div class="item"><div class="row"><span>${i.quantity} × ${esc(i.name)}</span><span>${money(i.line_total, cur)}</span></div>
      ${i.name_ar ? `<div class="opt" dir="rtl">${esc(i.name_ar)}</div>` : ""}
      ${(i.options || []).map((o) => `<div class="opt">${esc(o)}</div>`).join("")}</div>`
    )
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(order.number)}</title><style>${css(size)}</style></head><body><div class="wrap">
    <h1>${esc(restaurantName || "")}</h1>
    <div class="center muted">${esc(order.number)} · ${esc(dateTime(order.date))}</div>
    <div class="center"><strong>${esc(order.type_label || order.type || "")}</strong>${order.table_number ? ` · Table ${esc(order.table_number)}` : ""}${order.branch ? ` · ${esc(order.branch)}` : ""}</div>
    <hr>
    ${order.customer_name ? `<div>${esc(order.customer_name)}</div>` : ""}
    ${order.customer_phone ? `<div dir="ltr">${esc(order.customer_phone)}</div>` : ""}
    ${order.customer_address ? `<div class="muted">${esc(order.customer_address)}</div>` : ""}
    ${order.customer_name || order.customer_phone || order.customer_address ? "<hr>" : ""}
    ${items}
    <hr>
    ${order.subtotal && Number(order.subtotal) !== Number(order.total) ? `<div class="row"><span>Subtotal</span><span>${money(order.subtotal, cur)}</span></div>` : ""}
    <div class="row total"><span>Total</span><span>${money(order.total, cur)}</span></div>
    ${order.payment_method ? `<div class="muted">Payment: ${esc(order.payment_method)} (${esc(order.payment_status || "")})</div>` : ""}
    ${order.note ? `<hr><div>Note: ${esc(order.note)}</div>` : ""}
    <hr><div class="center muted">Thank you!</div>
  </div></body></html>`;
}

export function printReceipt(order, restaurantName, size = "80mm") {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  Object.assign(frame.style, { position: "fixed", right: "0", bottom: "0", width: "0", height: "0", border: "0" });
  document.body.appendChild(frame);
  const doc = frame.contentWindow.document;
  doc.open();
  doc.write(receiptHtml(order, restaurantName, size));
  doc.close();
  setTimeout(() => {
    frame.contentWindow.focus();
    frame.contentWindow.print();
    setTimeout(() => frame.remove(), 1500);
  }, 250);
}

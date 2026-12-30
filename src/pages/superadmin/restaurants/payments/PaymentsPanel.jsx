import React, { useEffect, useState } from "react";
import {
  Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, CircularProgress, FormControlLabel, Switch,
  Table, TableBody, TableCell, TableHead, TableRow, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import { useBillingSetup, useEditPayment, useRestaurantBilling } from "../../../../apis/billing/billing";
import MarkPaidDialog from "./MarkPaidDialog";
import InvoicesSection from "./InvoicesSection";
import ReceiptDialog from "./ReceiptDialog";
import { ROW_STATUS, STATUS, addDays, errText, fmtDate, relativeDue, usd, waLink } from "./paymentUi";

// The "Covers" column is dropped on phones so amount, status and the action stay in view.
const HIDE_XS = { display: { xs: "none", sm: "table-cell" } };

const Section = ({ title, hint, action, children }) => (
  <Box sx={{ mt: 2.5 }}>
    <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, flexWrap: "wrap", mb: 1 }}>
      <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 700, fontSize: 15 }}>{title}</Typography>
      {hint && <Typography variant="caption" color="text.secondary">{hint}</Typography>}
      <Box sx={{ flex: 1 }} />
      {action}
    </Box>
    {children}
  </Box>
);

const Fact = ({ label, value, sub }) => (
  <Box sx={{ minWidth: 120 }}>
    <Typography variant="caption" color="text.secondary" sx={{ display: "block", textTransform: "uppercase", letterSpacing: ".04em", fontWeight: 600 }}>{label}</Typography>
    <Typography variant="body1" sx={{ fontWeight: 700 }}>{value}</Typography>
    {sub && <Typography variant="caption" color="text.secondary">{sub}</Typography>}
  </Box>
);

const ordinal = (n) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;
const describeDate = (cycle, date) => {
  if (!date) return "";
  const d = Number(date.split("-")[2]);
  if (cycle === "yearly") return `Due every year on ${fmtDate(date).replace(/ \d{4}$/, "")}`;
  return d > 28 ? `Due on the ${ordinal(d)} of every month (or the month's last day)` : `Due on the ${ordinal(d)} of every month`;
};

/**
 * Everything about what one client pays Menugic, top to bottom:
 *   1. where they stand (status, next due, last paid),
 *   2. the plan (monthly or yearly, price, next due date) — one Save,
 *   3. the payment schedule, each line with "Mark paid", and Copy / WhatsApp / Print,
 *   4. payments received (dates can be corrected),
 *   5. "More": auto-suspend and PDF invoices.
 */
export default function PaymentsPanel({ restaurantId, onChanged }) {
  const billing = useRestaurantBilling(restaurantId);
  const setup = useBillingSetup(restaurantId);
  const editPayment = useEditPayment(restaurantId);
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState({ text: "", error: false });
  const [paying, setPaying] = useState(null); // count of installments to mark paid
  const [editing, setEditing] = useState(null); // { id, paidAt, amount, periodStart, periodEnd }
  const [receiptOf, setReceiptOf] = useState(null); // payment whose receipt dialog is open

  const data = billing.data;
  const s = data && data.summary;
  const p = data && data.profile;

  useEffect(() => {
    if (!s || !p) return;
    const legacy = p.legacy || {};
    const price = s.cycle === "yearly" ? s.yearlyAmount : s.monthlyAmount;
    setForm({
      cycle: s.cycle,
      price: price != null ? String(price) : legacy.amount != null ? String(legacy.amount) : "",
      priceFromLegacy: price == null && legacy.amount != null,
      nextDue: s.nextDue || "",
      plan: p.planSaved || "",
      billedTo: p.billedToSaved || "",
      phone: p.phone || "",
      autoSuspend: !!s.autoSuspend,
      dueDays: s.dueDays || 5,
    });
  }, [s && s.cycle, s && s.monthlyAmount, s && s.yearlyAmount, s && s.nextDue, s && s.autoSuspend, s && s.dueDays, p && p.planSaved, p && p.billedToSaved, p && p.phone]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!restaurantId) return null;
  if (billing.isLoading || (data && !form)) return <Box sx={{ mt: 2 }}><CircularProgress size={20} /></Box>;
  if (billing.isError || !s) {
    return <Typography color="error" sx={{ mt: 2 }} variant="body2">Couldn't load payments. Try again, or check that the billing database update ran on the server.</Typography>;
  }

  const say = (text, error = false) => setMessage({ text, error });
  const st = STATUS[s.status] || STATUS.not_set;
  const yearly = form.cycle === "yearly";
  const otherCyclePrice = yearly ? s.monthlyAmount : s.yearlyAmount;
  const rows = data.schedule || [];
  const payments = data.payments || [];
  const phone = form.phone || p.phone || p.phoneFallback || "";

  const switchCycle = (cycle) => {
    if (!cycle || cycle === form.cycle) return;
    const stored = cycle === "yearly" ? s.yearlyAmount : s.monthlyAmount;
    const guess = stored != null ? stored : cycle === "yearly" && s.monthlyAmount != null ? (s.monthlyAmount * 12).toFixed(2) : "";
    setForm({ ...form, cycle, price: guess !== "" ? String(guess) : "", priceFromLegacy: false });
  };

  const savePlan = (extra = {}) =>
    setup.mutate(
      {
        cycle: form.cycle, price: form.price === "" ? null : form.price, nextDue: form.nextDue || null,
        plan: form.plan, billedTo: form.billedTo, phone: form.phone, autoSuspend: form.autoSuspend, dueDays: Number(form.dueDays) || 5,
        ...extra,
      },
      {
        onSuccess: () => {
          say("Plan saved");
          onChanged && onChanged();
        },
        onError: (e) => say(errText(e), true),
      }
    );

  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
      say(`${what} copied`);
    } catch (e) {
      say("Copy failed — select the text and copy it", true);
    }
  };

  const printSchedule = () => {
    const w = window.open("", "_blank", "noopener=no,width=720,height=900");
    if (!w) return say("The browser blocked the print window — allow pop-ups, or use Copy", true);
    const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    w.document.write(`<!doctype html><meta charset="utf-8"><title>Payment schedule — ${esc(p.billedTo)}</title>
<style>body{font:15px/1.6 system-ui,sans-serif;margin:40px;color:#0f172a}pre{white-space:pre-wrap;font:inherit}</style>
<pre>${esc(data.shareText)}</pre><script>window.print()</script>`);
    w.document.close();
  };

  const saveEdit = () =>
    editPayment.mutate(
      {
        id: editing.id,
        paidAt: editing.paidAt,
        amount: editing.amount,
        ...(editing.periodStart !== editing.origStart || editing.periodEnd !== editing.origEnd
          ? { periodStart: editing.periodStart, periodEnd: editing.periodEnd }
          : {}),
      },
      {
        onSuccess: () => {
          setEditing(null);
          say("Payment corrected");
          onChanged && onChanged();
        },
        onError: (e) => say(errText(e), true),
      }
    );

  return (
    <Box sx={{ mt: 2, p: { xs: 1.5, sm: 2.5 }, border: "1px solid", borderColor: "divider", borderRadius: 2, width: "100%", boxSizing: "border-box", bgcolor: "background.paper" }}>
      {/* 1. Where this client stands */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, fontSize: 18 }}>Payments</Typography>
        <Chip label={st.label} color={st.color} size="small" sx={{ fontWeight: 700 }} />
        <Box sx={{ flex: 1 }} />
        {rows.length > 0 && (
          <Button variant="contained" color="success" size="small" onClick={() => setPaying(1)}>Mark next payment paid</Button>
        )}
      </Box>
      <Box sx={{ display: "flex", gap: { xs: 2, sm: 4 }, flexWrap: "wrap", mt: 1.5, p: 1.5, bgcolor: "action.hover", borderRadius: 1.5 }}>
        <Fact label="Next payment" value={fmtDate(s.nextDue)} sub={s.nextDue ? `${usd(s.price)} · ${relativeDue(s.daysUntilDue)}` : "Set it in the plan below"} />
        <Fact label="Paid until" value={fmtDate(s.paidThrough)} sub={s.paidThrough ? "" : "Nothing counted as paid yet"} />
        <Fact label="Last paid" value={fmtDate(s.lastPaidAt)} sub={s.lastPaidAt ? "" : p.legacy && p.legacy.isPaid ? "Older payments weren't recorded with a date" : ""} />
        <Fact label="Plan" value={s.price != null ? `${s.cycle === "yearly" ? "Yearly" : "Monthly"} ${usd(s.price)}` : s.cycle === "yearly" ? "Yearly" : "Monthly"} sub={s.price == null ? "No price yet" : ""} />
        {s.autoSuspend && <Fact label="Auto-suspend" value={s.deadline ? `from ${fmtDate(s.deadline)}` : "On"} sub="if still unpaid" />}
      </Box>

      {message.text && (
        <Typography variant="body2" sx={{ mt: 1.5, fontWeight: 600 }} color={message.error ? "error" : "success.main"} role="status">{message.text}</Typography>
      )}

      {/* 2. The plan */}
      <Section title="Plan" hint="How this client pays. Saving here doesn't touch past payments.">
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "flex-start" }}>
          <ToggleButtonGroup size="small" exclusive value={form.cycle} onChange={(e, v) => switchCycle(v)} aria-label="Billing plan">
            <ToggleButton value="monthly" sx={{ px: 2 }}>Monthly</ToggleButton>
            <ToggleButton value="yearly" sx={{ px: 2 }}>Yearly</ToggleButton>
          </ToggleButtonGroup>
          <TextField id="pay-price" label={yearly ? "Price per year ($)" : "Price per month ($)"} type="number" size="small" sx={{ width: 170 }}
            inputProps={{ step: 0.01, min: 0 }} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value, priceFromLegacy: false })}
            helperText={form.priceFromLegacy ? "From the old Amount field — check it" : otherCyclePrice != null ? `${yearly ? "Monthly" : "Yearly"} price on file: ${usd(otherCyclePrice)}` : " "} />
          <TextField id="pay-next-due" label="Next unpaid payment due" type="date" size="small" sx={{ width: 200 }} InputLabelProps={{ shrink: true }}
            value={form.nextDue} onChange={(e) => setForm({ ...form, nextDue: e.target.value })}
            helperText={describeDate(form.cycle, form.nextDue) || "The schedule starts here"} />
        </Box>
        <Typography variant="body2" color="text.secondary" data-testid="plan-meaning" sx={{ mt: 1, maxWidth: 640 }}>
          {form.nextDue
            ? <>The first payment the client has <b>not</b> paid yet. Saving counts everything before it as paid (paid until <b>{fmtDate(addDays(form.nextDue, -1))}</b>).</>
            : "The first payment the client has not paid yet. Everything before it counts as paid."}
          {" "}A client who just paid? Keep this date on the period they paid for and use <b>Mark paid</b>: it moves the date on by itself.
        </Typography>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "flex-start", mt: 1 }}>
          <TextField id="pay-billed-to" label="Client name (on messages)" size="small" sx={{ flex: "1 1 200px" }} placeholder={p.billedTo}
            InputLabelProps={{ shrink: true }} value={form.billedTo} onChange={(e) => setForm({ ...form, billedTo: e.target.value })} />
          <TextField id="pay-phone" label="Client WhatsApp" size="small" sx={{ flex: "1 1 180px" }} placeholder="03 123 456 or +961…"
            InputLabelProps={{ shrink: true }} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
            helperText={!form.phone && p.phoneFallback ? "Empty: WhatsApp uses the branch number" : " "} />
          <TextField id="pay-plan-name" label="Package name" size="small" sx={{ flex: "1 1 160px" }} placeholder={p.plan}
            InputLabelProps={{ shrink: true }} value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })} />
        </Box>
        <Box sx={{ mt: 1.5 }}>
          <Button variant="contained" size="small" onClick={() => savePlan()} disabled={setup.isPending}>{setup.isPending ? "Saving…" : "Save plan"}</Button>
        </Box>
      </Section>

      {/* 3. The schedule */}
      <Section
        title={yearly && s.cycle === "yearly" ? "Next yearly payment" : "Payment schedule — next 12 months"}
        hint={rows.length ? "Unpaid payments, oldest first" : ""}
        action={rows.length > 0 && (
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <Button size="small" variant="outlined" onClick={() => copy(data.shareText, "Schedule")}>Copy</Button>
            <Button size="small" variant="outlined" color="success" href={waLink(phone, data.shareText)} target="_blank" rel="noopener noreferrer">WhatsApp</Button>
            <Button size="small" variant="outlined" onClick={printSchedule}>Print</Button>
          </Box>
        )}
      >
        {rows.length ? (
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small" aria-label="Payment schedule">
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>Due date</TableCell>
                  <TableCell sx={HIDE_XS}>Covers</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right" />
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((r, i) => {
                  const rs = ROW_STATUS[r.status] || ROW_STATUS.upcoming;
                  return (
                    <TableRow key={r.dueDate} hover>
                      <TableCell>{r.n}</TableCell>
                      <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>{fmtDate(r.dueDate)}</TableCell>
                      <TableCell sx={{ ...HIDE_XS, whiteSpace: "nowrap", color: "text.secondary" }}>{fmtDate(r.periodStart)} – {fmtDate(r.periodEnd)}</TableCell>
                      <TableCell align="right">{usd(r.amount)}</TableCell>
                      <TableCell><Chip size="small" label={rs.label} color={rs.color} variant={r.status === "upcoming" ? "outlined" : "filled"} /></TableCell>
                      <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                        <Button size="small" onClick={() => setPaying(i + 1)} aria-label={`Mark paid up to ${fmtDate(r.dueDate)}`}>
                          {i === 0 ? "Mark paid" : `Paid up to here`}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">Choose monthly or yearly, set when the next payment is due, and press Save plan. The schedule appears here.</Typography>
        )}
      </Section>

      {/* 4. History */}
      <Section title="Payments received" hint={payments.length ? "Newest first. Receipt (PDF) for the client; Edit fixes a date, amount or the period it covers." : ""}>
        {payments.length ? (
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small" aria-label="Payments received">
              <TableHead>
                <TableRow>
                  <TableCell>Paid on</TableCell>
                  <TableCell sx={HIDE_XS}>Covers</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell sx={HIDE_XS}>Note</TableCell>
                  <TableCell align="right" />
                </TableRow>
              </TableHead>
              <TableBody>
                {payments.map((row) => (editing && editing.id === row.id ? (
                  <TableRow key={row.id}>
                    <TableCell colSpan={5} sx={{ bgcolor: "action.hover" }}>
                      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", alignItems: "flex-start" }}>
                        <TextField size="small" type="date" label="Paid on" InputLabelProps={{ shrink: true }} value={editing.paidAt}
                          onChange={(e) => setEditing({ ...editing, paidAt: e.target.value })} inputProps={{ "aria-label": "Paid on" }} />
                        <TextField size="small" type="date" label="Covers from" InputLabelProps={{ shrink: true }} value={editing.periodStart}
                          onChange={(e) => setEditing({ ...editing, periodStart: e.target.value })} inputProps={{ "aria-label": "Covers from" }} />
                        <TextField size="small" type="date" label="Covers to" InputLabelProps={{ shrink: true }} value={editing.periodEnd}
                          onChange={(e) => setEditing({ ...editing, periodEnd: e.target.value })} inputProps={{ "aria-label": "Covers to" }} />
                        <TextField size="small" type="number" label="Amount ($)" InputLabelProps={{ shrink: true }} value={editing.amount}
                          onChange={(e) => setEditing({ ...editing, amount: e.target.value })} inputProps={{ step: 0.01, min: 0, "aria-label": "Amount" }} sx={{ width: 110 }} />
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button size="small" variant="contained" onClick={saveEdit} disabled={editPayment.isPending}>Save</Button>
                          <Button size="small" onClick={() => setEditing(null)}>Cancel</Button>
                        </Box>
                      </Box>
                      {(editing.periodStart !== editing.origStart || editing.periodEnd !== editing.origEnd) && editing.origEnd === s.paidThrough && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
                          This is the latest payment, so the next payment will be due {fmtDate(editing.periodEnd ? addDays(editing.periodEnd, 1) : null)}.
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow key={row.id} hover>
                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>{fmtDate(row.paid_on)}</TableCell>
                    <TableCell sx={{ ...HIDE_XS, whiteSpace: "nowrap", color: "text.secondary" }}>{fmtDate(row.period_start)} – {fmtDate(row.period_end)}</TableCell>
                    <TableCell align="right">{usd(row.amount)}</TableCell>
                    <TableCell sx={HIDE_XS}>{row.note || ""}</TableCell>
                    <TableCell align="right" sx={{ whiteSpace: "nowrap", "& .MuiButton-root": { display: { xs: "flex", sm: "inline-flex" }, ml: "auto" } }}>
                      <Button size="small" onClick={() => setReceiptOf(row)} aria-label={`Receipt (PDF) for the payment of ${fmtDate(row.paid_on)}`}>Receipt (PDF)</Button>
                      <Button size="small" onClick={() => setEditing({
                        id: row.id, paidAt: row.paid_on, amount: String(row.amount),
                        periodStart: String(row.period_start).slice(0, 10), periodEnd: String(row.period_end).slice(0, 10),
                        origStart: String(row.period_start).slice(0, 10), origEnd: String(row.period_end).slice(0, 10),
                      })}>Edit</Button>
                    </TableCell>
                  </TableRow>
                )))}
              </TableBody>
            </Table>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">No payments recorded yet. They appear here when you press Mark paid.</Typography>
        )}
      </Section>

      {/* 5. Less used */}
      <Accordion disableGutters elevation={0} sx={{ mt: 2.5, border: "1px solid", borderColor: "divider", borderRadius: "8px !important", "&:before": { display: "none" } }}>
        <AccordionSummary expandIcon={<span aria-hidden="true" style={{ fontSize: 14 }}>▼</span>}>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>More: auto-suspend and invoices (bill in advance)</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
            <FormControlLabel
              control={<Switch checked={!!form.autoSuspend} onChange={(e) => setForm({ ...form, autoSuspend: e.target.checked })} />}
              label="Take the website offline automatically when a payment is late"
            />
            <TextField id="pay-due-days" label="Days to pay" type="number" size="small" sx={{ width: 120 }} inputProps={{ min: 1, max: 28 }}
              value={form.dueDays} onChange={(e) => setForm({ ...form, dueDays: e.target.value })}
              helperText="5 = offline on day 6" />
            <Button size="small" variant="outlined" onClick={() => savePlan()} disabled={setup.isPending}>Save</Button>
          </Box>
          <InvoicesSection restaurantId={restaurantId} />
        </AccordionDetails>
      </Accordion>

      <ReceiptDialog payment={receiptOf} phone={phone} onClose={() => setReceiptOf(null)} />
      <MarkPaidDialog
        open={!!paying}
        initialCount={paying || 1}
        onClose={() => setPaying(null)}
        restaurantId={restaurantId}
        name={p.billedTo}
        onDone={(text) => {
          say(text);
          onChanged && onChanged();
        }}
      />
    </Box>
  );
}

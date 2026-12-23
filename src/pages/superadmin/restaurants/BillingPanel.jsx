import React, { useEffect, useState } from "react";
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, MenuItem, Switch,
  Table, TableBody, TableCell, TableHead, TableRow, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import {
  downloadInvoicePdf, fetchInvoicePdf, getInvoiceShare, useCreateInvoice, useInvoiceAction, useRecordPayment,
  useRestaurantBilling, useRestaurantInvoices, useUpdateBillingSettings, useUpdateInvoicePlan,
} from "../../../apis/billing/billing";

const fmtDate = (d) =>
  d ? new Date(`${String(d).slice(0, 10)}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
const usd = (n) => (n == null || n === "" || isNaN(Number(n)) ? "—" : `$${Number(n).toFixed(2)}`);
const errText = (e) => (e && e.response && e.response.data && e.response.data.message) || "Something went wrong — try again";

const STATE = {
  off: { label: "Auto-suspend off", color: "default" },
  not_set: { label: "Set a paid-through date", color: "warning" },
  paid: { label: "Paid", color: "success" },
  due: { label: "Payment due now", color: "warning" },
  overdue: { label: "Overdue — suspends on next visit", color: "error" },
  suspended: { label: "Suspended for non-payment", color: "error" },
};
const STATUS = { unpaid: { label: "Unpaid", color: "warning" }, paid: { label: "Paid", color: "success" }, void: { label: "Cancelled", color: "default" } };

/** Lebanese numbers → international digits for wa.me (03 123456 / 76 973 501 / +961…). */
const waDigits = (phone) => {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("961")) return d.replace(/^9610/, "961");
  if (d.startsWith("0")) d = d.slice(1);
  return d.length >= 7 && d.length <= 8 ? `961${d}` : d;
};

const Block = ({ title, children, action }) => (
  <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
      <Typography variant="body2" sx={{ fontWeight: 700, flex: 1 }}>{title}</Typography>
      {action}
    </Box>
    {children}
  </Box>
);

/**
 * Everything about what one client pays Menugic: the plan and price, who the
 * invoices go to (and their WhatsApp), auto-suspension, invoices and payment
 * schedules, and the payment history.
 */
export default function BillingPanel({ restaurantId }) {
  const billing = useRestaurantBilling(restaurantId);
  const invoices = useRestaurantInvoices(restaurantId);
  const savePlan = useUpdateInvoicePlan(restaurantId);
  const saveSettings = useUpdateBillingSettings(restaurantId);
  const pay = useRecordPayment(restaurantId);
  const create = useCreateInvoice(restaurantId);
  const act = useInvoiceAction(restaurantId);

  const [form, setForm] = useState(null);
  const [draft, setDraft] = useState(null);
  const [send, setSend] = useState(null);
  const [payForm, setPayForm] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(null);

  const s = billing.data?.status;
  const p = invoices.data?.profile;
  useEffect(() => {
    if (!s || !p) return;
    setForm({
      cycle: p.cycle, monthlyAmount: p.monthlyAmount ?? "", yearlyAmount: p.yearlyAmount ?? "",
      plan: p.plan || "", billedTo: p.billedTo || "", phone: p.phone || "",
      autoSuspend: !!s.enabled, dueDayEnd: s.dueDayEnd || 5, paidThrough: s.paidThrough || "",
    });
  }, [p?.cycle, p?.monthlyAmount, p?.yearlyAmount, p?.plan, p?.billedTo, p?.phone, s?.enabled, s?.dueDayEnd, s?.paidThrough]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!restaurantId) return null;
  if (billing.isLoading || invoices.isLoading || (!form && s && p)) return <Box sx={{ mt: 2 }}><CircularProgress size={20} /></Box>;
  if (billing.isError || invoices.isError || !s || !p) {
    return <Typography color="error" sx={{ mt: 2 }} variant="body2">Couldn't load billing. Check that the billing database updates have been run on the server.</Typography>;
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const st = STATE[s.state] || STATE.off;
  const yearlyFallback = form.monthlyAmount !== "" ? (Number(form.monthlyAmount) * 12).toFixed(2) : "";
  const list = invoices.data.invoices;
  const payments = billing.data.payments || [];

  const onSave = async () => {
    try {
      await savePlan.mutateAsync({
        cycle: form.cycle, monthlyAmount: form.monthlyAmount, yearlyAmount: form.yearlyAmount,
        plan: form.plan, billedTo: form.billedTo, phone: form.phone,
      });
      await saveSettings.mutateAsync({ autoSuspend: form.autoSuspend, dueDayEnd: form.dueDayEnd, paidThrough: form.paidThrough || null });
      setMessage("Billing saved");
    } catch (e) {
      setMessage(errText(e));
    }
  };

  // ── invoices ──
  const amountFor = (cycle, months) =>
    cycle === "yearly"
      ? (form.yearlyAmount !== "" ? form.yearlyAmount : yearlyFallback)
      : form.monthlyAmount !== "" ? (Number(form.monthlyAmount) * months).toFixed(2) : "";
  const openDraft = () => {
    const months = 12;
    setDraft({ cycle: form.cycle, months, amount: String(amountFor(form.cycle, months)), discount: "", periodStart: invoices.data.next?.periodStart || "", dueOn: "", note: "" });
  };
  const setDraftCycle = (cycle) => cycle && setDraft((d) => ({ ...d, cycle, months: 12, amount: String(amountFor(cycle, 12)) }));
  const onCreate = () =>
    create.mutate(
      { ...draft, amount: draft.amount === "" ? undefined : draft.amount, discount: draft.discount === "" ? undefined : draft.discount, dueOn: draft.dueOn || undefined },
      {
        onSuccess: (res) => {
          setDraft(null);
          setMessage(`${res.invoice.number} created`);
          openSend(res.invoice);
        },
        onError: (e) => setMessage(errText(e)),
      }
    );
  const onAction = (inv, action, body = {}) =>
    act.mutate(
      { id: inv.id, action, ...body },
      {
        onSuccess: (res) => {
          const r = res.invoice || {};
          const back = r.reactivated ? " — website back online" : "";
          if (action === "void") setMessage(`${inv.number} cancelled`);
          else if (r.schedule) setMessage(`${inv.number}: ${r.monthsPaid} of ${inv.months} months paid${back}`);
          else setMessage(`${inv.number} marked paid${back}`);
        },
        onError: (e) => setMessage(errText(e)),
      }
    );

  // ── sending ──
  const openSend = async (inv) => {
    setBusy(`send-${inv.id}`);
    try {
      const share = await getInvoiceShare(inv.id);
      setSend({ invoice: inv, link: share.link, text: share.text, phone: form.phone || share.phone || "" });
    } catch (e) {
      setMessage(errText(e));
    } finally {
      setBusy(null);
    }
  };
  // Keep the number for next time when it was typed or changed here.
  const rememberPhone = () => {
    if (send.phone && send.phone !== p.phone) {
      savePlan.mutate({ phone: send.phone });
      setForm((f) => ({ ...f, phone: send.phone }));
    }
  };
  const canShareFiles = typeof navigator !== "undefined" && !!navigator.canShare;
  const sharePdf = async () => {
    setBusy("share");
    try {
      const file = await fetchInvoicePdf(send.invoice);
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        rememberPhone();
        await navigator.share({ files: [file], text: send.text });
      } else {
        await downloadInvoicePdf(send.invoice);
        setMessage("This browser can't share files — the PDF was downloaded, drop it into the WhatsApp chat");
      }
    } catch (e) {
      if (e && e.name !== "AbortError") setMessage("Couldn't share the PDF — use Download PDF instead");
    } finally {
      setBusy(null);
    }
  };
  const onDownload = async (inv) => {
    setBusy(`pdf-${inv.id}`);
    try {
      await downloadInvoicePdf(inv);
    } catch (e) {
      setMessage("Couldn't prepare the PDF — try again");
    } finally {
      setBusy(null);
    }
  };
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied");
    } catch (e) {
      setMessage("Copy failed — select the text and copy it");
    }
  };

  // ── payment without an invoice ──
  const onPay = () =>
    pay.mutate(
      { months: payForm.months, amount: payForm.amount === "" ? undefined : payForm.amount, note: payForm.note },
      {
        onSuccess: (res) => {
          setPayForm(null);
          setMessage(`Payment recorded — paid through ${fmtDate(res.status.paidThrough)}${res.reactivated ? ". Website is back online." : ""}`);
          invoices.refetch();
        },
        onError: () => setMessage("Recording the payment failed — try again"),
      }
    );

  const draftTotal = draft ? Math.max(0, (Number(draft.amount) || 0) - (Number(draft.discount) || 0)) : 0;
  const draftSchedule = draft && draft.cycle === "monthly" && Number(draft.months) > 1;

  return (
    <Box sx={{ mt: 3, p: 2, border: "1px solid", borderColor: "divider", borderRadius: 2, width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Billing</Typography>
        <Chip size="small" label={form.cycle === "yearly" ? "Yearly plan" : "Monthly plan"} color="primary" variant="outlined" />
        <Chip size="small" label={st.label} color={st.color} />
        <Typography variant="body2" color="text.secondary">
          {s.paidThrough ? `Paid through ${fmtDate(s.paidThrough)}` : "Nothing paid yet"}
          {s.deadline && s.enabled ? ` · next month due by ${fmtDate(s.deadline)}` : ""}
          {" · "}clients pay by Whish or OMT to 70 886 986
        </Typography>
      </Box>

      <Block title="Plan">
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "flex-start" }}>
          <ToggleButtonGroup size="small" exclusive value={form.cycle} onChange={(e, v) => v && setForm({ ...form, cycle: v })}>
            <ToggleButton value="monthly">Monthly</ToggleButton>
            <ToggleButton value="yearly">Yearly</ToggleButton>
          </ToggleButtonGroup>
          <TextField id="bill-monthly" label="Monthly price ($)" type="number" size="small" sx={{ width: 150 }} inputProps={{ step: 0.01, min: 0 }}
            value={form.monthlyAmount} onChange={set("monthlyAmount")} />
          <TextField id="bill-yearly" label="Yearly price ($)" type="number" size="small" sx={{ width: 150 }} inputProps={{ step: 0.01, min: 0 }}
            placeholder={yearlyFallback} InputLabelProps={{ shrink: true }} helperText={yearlyFallback && form.yearlyAmount === "" ? "Empty = 12 × monthly" : ""}
            value={form.yearlyAmount} onChange={set("yearlyAmount")} />
          <TextField id="bill-plan" label="Plan name" size="small" sx={{ width: 170 }} value={form.plan} onChange={set("plan")} />
          <TextField id="bill-to" label="Billed to" size="small" sx={{ flex: "1 1 180px" }} value={form.billedTo} onChange={set("billedTo")} />
        </Box>
      </Block>

      <Block title="Client & payments">
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "flex-start" }}>
          <TextField id="bill-phone" label="Client WhatsApp (invoices go here)" size="small" sx={{ width: 250 }}
            value={form.phone} onChange={set("phone")} helperText="03 123 456, 76 973 501 or +961…" />
          <TextField id="bill-due-day" label="Pay by day" type="number" size="small" sx={{ width: 110 }}
            inputProps={{ min: 1, max: 28 }} helperText={`1st–${form.dueDayEnd || 5}th of the month`} value={form.dueDayEnd} onChange={set("dueDayEnd")} />
          <TextField id="bill-paid-through" label="Paid through" type="date" size="small" sx={{ width: 170 }}
            InputLabelProps={{ shrink: true }} helperText="Moves by itself when a month is paid" value={form.paidThrough || ""} onChange={set("paidThrough")} />
          <FormControlLabel
            control={<Switch checked={!!form.autoSuspend} onChange={(e) => setForm({ ...form, autoSuspend: e.target.checked })} />}
            label="Suspend the website automatically if unpaid"
          />
        </Box>
        <Box sx={{ display: "flex", gap: 1, mt: 1.5, alignItems: "center", flexWrap: "wrap" }}>
          <Button variant="contained" size="small" onClick={onSave} disabled={savePlan.isPending || saveSettings.isPending}>
            {savePlan.isPending || saveSettings.isPending ? "Saving…" : "Save billing"}
          </Button>
          <Typography variant="caption" color="text.secondary">Billing saves here, separately from “Save changes” at the top.</Typography>
        </Box>
      </Block>

      {message && <Typography variant="body2" sx={{ mt: 2, fontWeight: 600 }} color="primary">{message}</Typography>}

      <Block title="Invoices" action={<Button variant="contained" size="small" onClick={openDraft}>New invoice</Button>}>
        {list.length > 0 ? (
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Invoice</TableCell>
                  <TableCell>Period</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell>Payment</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {list.map((inv) => {
                  const stt = STATUS[inv.status] || STATUS.unpaid;
                  const kind = inv.cycle === "yearly" ? "Yearly" : inv.schedule ? `${inv.months}-month schedule` : "1 month";
                  return (
                    <TableRow key={inv.id}>
                      <TableCell><b>{inv.number}</b><Typography variant="caption" display="block" color="text.secondary">{kind} · issued {fmtDate(inv.issued_on)}</Typography></TableCell>
                      <TableCell>{fmtDate(inv.period_start)} – {fmtDate(inv.period_end)}</TableCell>
                      <TableCell align="right">{usd(inv.total)}{inv.schedule && <Typography variant="caption" display="block" color="text.secondary">{usd(inv.total / inv.months)} / month</Typography>}</TableCell>
                      <TableCell>
                        <Chip size="small" label={inv.schedule && inv.status === "unpaid" ? `${inv.monthsPaid} of ${inv.months} paid` : stt.label} color={stt.color} />
                        <Typography variant="caption" display="block" color="text.secondary">
                          {inv.status === "paid" ? `Paid ${fmtDate(inv.paid_at)}` : inv.status === "void" ? "" : inv.schedule && inv.nextMonth ? `Next ${usd(inv.nextMonth.amount)} by ${fmtDate(inv.nextMonth.payBy)}` : `Due ${fmtDate(inv.due_on)}`}
                        </Typography>
                      </TableCell>
                      <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                        <Button size="small" onClick={() => onDownload(inv)} disabled={busy === `pdf-${inv.id}`}>{busy === `pdf-${inv.id}` ? "…" : "PDF"}</Button>
                        {inv.status !== "void" && <Button size="small" color="success" onClick={() => openSend(inv)} disabled={busy === `send-${inv.id}`}>Send</Button>}
                        {inv.status === "unpaid" && (inv.schedule
                          ? <Button size="small" variant="outlined" onClick={() => onAction(inv, "paid", { months: 1 })} disabled={act.isPending}>Month paid</Button>
                          : <Button size="small" variant="outlined" onClick={() => onAction(inv, "paid")} disabled={act.isPending}>Mark paid</Button>)}
                        {inv.status === "unpaid" && <Button size="small" color="error" onClick={() => onAction(inv, "void")} disabled={act.isPending}>Cancel</Button>}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">No invoices yet. Set the price, then “New invoice”.</Typography>
        )}
      </Block>

      <Block
        title="Payment history"
        action={!payForm && <Button size="small" onClick={() => setPayForm({ months: 1, amount: "", note: "" })}>Record a payment without an invoice</Button>}
      >
        {payForm && (
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center", mb: 2, p: 1.5, bgcolor: "action.hover", borderRadius: 1 }}>
            <TextField id="pay-months" select label="Months" size="small" sx={{ width: 110 }} value={payForm.months}
              onChange={(e) => setPayForm({ ...payForm, months: e.target.value })}>
              {[1, 2, 3, 6, 12].map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
            </TextField>
            <TextField id="pay-amount" label="Amount ($)" type="number" size="small" sx={{ width: 130 }} InputLabelProps={{ shrink: true }}
              placeholder={form.monthlyAmount !== "" ? (Number(form.monthlyAmount) * payForm.months).toFixed(2) : ""}
              value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} />
            <TextField id="pay-note" label="Note" size="small" sx={{ flex: "1 1 180px" }} value={payForm.note} onChange={(e) => setPayForm({ ...payForm, note: e.target.value })} />
            <Button variant="contained" size="small" onClick={onPay} disabled={pay.isPending}>Record payment</Button>
            <Button size="small" onClick={() => setPayForm(null)}>Close</Button>
          </Box>
        )}
        {payments.length > 0 ? (
          <Box sx={{ overflowX: "auto" }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Paid on</TableCell>
                  <TableCell>Covers</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Note</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {payments.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{fmtDate(row.paid_at)}</TableCell>
                    <TableCell>{fmtDate(row.period_start)} – {fmtDate(row.period_end)}</TableCell>
                    <TableCell align="right">{usd(row.amount)}</TableCell>
                    <TableCell>{row.note || ""}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary">No payments yet.</Typography>
        )}
      </Block>

      <Dialog open={!!draft} onClose={() => setDraft(null)} maxWidth="sm" fullWidth>
        <DialogTitle>New invoice — {p.billedTo}</DialogTitle>
        {draft && (
          <DialogContent sx={{ display: "grid", gap: 2, pt: "8px !important" }}>
            <ToggleButtonGroup size="small" exclusive value={draft.cycle} onChange={(e, v) => setDraftCycle(v)}>
              <ToggleButton value="monthly">Paid monthly</ToggleButton>
              <ToggleButton value="yearly">Paid once a year</ToggleButton>
            </ToggleButtonGroup>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              {draft.cycle === "monthly" && (
                <TextField id="draft-months" select label="Months" size="small" sx={{ width: 110 }} value={draft.months}
                  onChange={(e) => setDraft({ ...draft, months: e.target.value, amount: String(amountFor("monthly", e.target.value) || draft.amount) })}>
                  {[1, 3, 6, 12].map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
                </TextField>
              )}
              <TextField id="draft-amount" label="Amount ($)" type="number" size="small" sx={{ width: 140 }} inputProps={{ step: 0.01, min: 0 }}
                value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} />
              <TextField id="draft-discount" label="Discount ($)" type="number" size="small" sx={{ width: 140 }} inputProps={{ step: 0.01, min: 0 }}
                value={draft.discount} onChange={(e) => setDraft({ ...draft, discount: e.target.value })} />
            </Box>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <TextField id="draft-start" label="Starts" type="date" size="small" InputLabelProps={{ shrink: true }}
                value={draft.periodStart} onChange={(e) => setDraft({ ...draft, periodStart: e.target.value })} helperText="Next unpaid month by default" />
              <TextField id="draft-due" label={draftSchedule ? "First month pay by" : "Pay by"} type="date" size="small" InputLabelProps={{ shrink: true }}
                value={draft.dueOn} onChange={(e) => setDraft({ ...draft, dueOn: e.target.value })} helperText="Empty = the plan's pay-by day" />
            </Box>
            <TextField id="draft-note" label="Note on the invoice (optional)" size="small" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} />
            <Typography variant="h6">
              Total: {usd(draftTotal)}
              {draftSchedule && <Typography component="span" variant="body2" color="text.secondary"> · {draft.months} monthly payments of {usd(draftTotal / draft.months)}</Typography>}
            </Typography>
            {draftSchedule && (
              <Typography variant="body2" color="text.secondary">
                The PDF lists every month with its pay-by date. The client pays month by month; press “Month paid” each time a payment arrives.
              </Typography>
            )}
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setDraft(null)}>Close</Button>
          <Button variant="contained" onClick={onCreate} disabled={create.isPending || !draft || !(Number(draft.amount) > 0)}>
            {create.isPending ? "Creating…" : "Create invoice"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={!!send} onClose={() => setSend(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Send {send?.invoice.number} on WhatsApp</DialogTitle>
        {send && (
          <DialogContent sx={{ display: "grid", gap: 2, pt: "8px !important" }}>
            <TextField id="send-phone" label="Client WhatsApp" size="small" value={send.phone} onChange={(e) => setSend({ ...send, phone: e.target.value })}
              helperText={send.phone && send.phone !== p.phone ? "This number is saved as the client's WhatsApp when you send" : "03 123 456, 76 973 501 or +961…"} />
            <TextField id="send-text" label="Message" multiline minRows={6} value={send.text} onChange={(e) => setSend({ ...send, text: e.target.value })} />
            <Typography variant="body2" color="text.secondary">
              “Open chat” sends the message with a link that opens the PDF. To send the PDF file itself, use “Share PDF file” and pick WhatsApp.
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {canShareFiles && <Button size="small" variant="outlined" onClick={sharePdf} disabled={busy === "share"}>{busy === "share" ? "Preparing…" : "Share PDF file"}</Button>}
              <Button size="small" onClick={() => onDownload(send.invoice)}>Download PDF</Button>
              <Button size="small" onClick={() => copy(send.text)}>Copy message</Button>
              <Button size="small" onClick={() => copy(send.link)}>Copy link</Button>
            </Box>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setSend(null)}>Close</Button>
          <Button variant="contained" color="success" disabled={!send || !waDigits(send.phone)} onClick={rememberPhone}
            href={send ? `https://wa.me/${waDigits(send.phone)}?text=${encodeURIComponent(send.text)}` : undefined} target="_blank" rel="noopener noreferrer">
            Open chat
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

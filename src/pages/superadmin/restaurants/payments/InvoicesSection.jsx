import React, { useState } from "react";
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem,
  Table, TableBody, TableCell, TableHead, TableRow, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import {
  downloadInvoicePdf, fetchInvoicePdf, getInvoiceShare, useCreateInvoice, useInvoiceAction, useRestaurantInvoices, useUpdateInvoicePlan,
} from "../../../../apis/billing/billing";
import { waDigits } from "./paymentUi";

const fmtDate = (d) =>
  d ? new Date(`${String(d).slice(0, 10)}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
const usd = (n) => (n == null || n === "" || isNaN(Number(n)) ? "—" : `$${Number(n).toFixed(2)}`);
const errText = (e) => (e && e.response && e.response.data && e.response.data.message) || "Something went wrong — try again";

const STATUS = { unpaid: { label: "Unpaid", color: "warning" }, paid: { label: "Paid", color: "success" }, void: { label: "Cancelled", color: "default" } };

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
 * PDF invoices for one client (issue, download, send on WhatsApp, mark paid,
 * cancel). The plan, price and schedule live in PaymentsPanel above it; this
 * reads them from the same restaurant row.
 */
export default function InvoicesSection({ restaurantId }) {
  const invoices = useRestaurantInvoices(restaurantId);
  const savePlan = useUpdateInvoicePlan(restaurantId);
  const create = useCreateInvoice(restaurantId);
  const act = useInvoiceAction(restaurantId);

  const [draft, setDraft] = useState(null);
  const [send, setSend] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(null);

  const p = invoices.data?.profile;
  if (!restaurantId) return null;
  if (invoices.isLoading) return <Box sx={{ mt: 2 }}><CircularProgress size={20} /></Box>;
  if (invoices.isError || !p) return <Typography color="error" sx={{ mt: 2 }} variant="body2">Couldn't load invoices.</Typography>;

  const form = {
    cycle: p.cycle, monthlyAmount: p.monthlyAmount ?? "", yearlyAmount: p.yearlyAmount ?? "", phone: p.phone || "",
  };
  const yearlyFallback = form.monthlyAmount !== "" ? (Number(form.monthlyAmount) * 12).toFixed(2) : "";
  const list = invoices.data.invoices;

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

  const draftTotal = draft ? Math.max(0, (Number(draft.amount) || 0) - (Number(draft.discount) || 0)) : 0;
  const draftSchedule = draft && draft.cycle === "monthly" && Number(draft.months) > 1;

  return (
    <Box sx={{ width: "100%" }}>
      {message && <Typography variant="body2" sx={{ mt: 2, fontWeight: 600 }} color="primary">{message}</Typography>}

      <Block title="PDF invoices (optional)" action={<Button variant="outlined" size="small" onClick={openDraft}>New invoice</Button>}>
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
          <Typography variant="body2" color="text.secondary">No invoices. An invoice bills a period in advance. For a payment you already received, use “Receipt (PDF)” under Payments received.</Typography>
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

import React, { useEffect, useState } from "react";
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem,
  Table, TableBody, TableCell, TableHead, TableRow, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import {
  downloadInvoicePdf, getInvoiceShare, useCreateInvoice, useInvoiceAction, useRestaurantInvoices, useUpdateInvoicePlan,
} from "../../../apis/billing/billing";

const fmtDate = (d) =>
  d ? new Date(`${String(d).slice(0, 10)}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
const usd = (n) => (n == null || n === "" || isNaN(Number(n)) ? "—" : `$${Number(n).toFixed(2)}`);
const STATUS = { unpaid: { label: "Unpaid", color: "warning" }, paid: { label: "Paid", color: "success" }, void: { label: "Cancelled", color: "default" } };
const errText = (e) => (e && e.response && e.response.data && e.response.data.message) || "Something went wrong — try again";

/** Lebanese numbers → international digits for wa.me (03 123456 / 76 973 501 / +961…). */
const waDigits = (phone) => {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("961")) return d.replace(/^9610/, "961");
  if (d.startsWith("0")) d = d.slice(1);
  return d.length >= 7 && d.length <= 8 ? `961${d}` : d;
};

/**
 * Menugic invoices for one client: the plan (monthly or yearly, own price,
 * billed-to details), issuing an invoice for the next unpaid period, PDF,
 * sending on WhatsApp (public link), marking paid and cancelling.
 */
export default function InvoicesPanel({ restaurantId }) {
  const { data, isLoading, isError } = useRestaurantInvoices(restaurantId);
  const savePlan = useUpdateInvoicePlan(restaurantId);
  const create = useCreateInvoice(restaurantId);
  const act = useInvoiceAction(restaurantId);

  const [plan, setPlan] = useState({ cycle: "monthly", monthlyAmount: "", yearlyAmount: "", billedTo: "", phone: "", plan: "" });
  const [draft, setDraft] = useState(null);
  const [send, setSend] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(null);

  const p = data?.profile;
  useEffect(() => {
    if (!p) return;
    setPlan({
      cycle: p.cycle, monthlyAmount: p.monthlyAmount ?? "", yearlyAmount: p.yearlyAmount ?? "",
      billedTo: p.billedTo || "", phone: p.phone || "", plan: p.plan || "",
    });
  }, [p?.cycle, p?.monthlyAmount, p?.yearlyAmount, p?.billedTo, p?.phone, p?.plan]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!restaurantId) return null;
  if (isLoading) return <Box sx={{ mt: 2 }}><CircularProgress size={20} /></Box>;
  if (isError || !p) {
    return <Typography color="error" sx={{ mt: 2 }} variant="body2">Couldn't load invoices. Check that the invoices database update has been run on the server.</Typography>;
  }

  const yearlyFallback = plan.monthlyAmount !== "" ? (Number(plan.monthlyAmount) * 12).toFixed(2) : "";
  const onSavePlan = () =>
    savePlan.mutate(plan, { onSuccess: () => setMessage("Plan saved"), onError: (e) => setMessage(errText(e)) });

  const openDraft = () => {
    const cycle = plan.cycle;
    const months = cycle === "yearly" ? 12 : 1;
    const amount = cycle === "yearly"
      ? (plan.yearlyAmount !== "" ? plan.yearlyAmount : yearlyFallback)
      : plan.monthlyAmount;
    setDraft({ cycle, months, amount: amount === "" ? "" : String(amount), discount: "", periodStart: data.next?.periodStart || "", dueOn: "", note: "" });
  };
  const setCycle = (cycle) => {
    if (!cycle) return;
    const amount = cycle === "yearly" ? (plan.yearlyAmount !== "" ? plan.yearlyAmount : yearlyFallback) : plan.monthlyAmount;
    setDraft((d) => ({ ...d, cycle, months: cycle === "yearly" ? 12 : 1, amount: amount === "" ? "" : String(amount) }));
  };
  const onCreate = () =>
    create.mutate(
      { ...draft, amount: draft.amount === "" ? undefined : draft.amount, discount: draft.discount === "" ? undefined : draft.discount, dueOn: draft.dueOn || undefined },
      {
        onSuccess: (res) => {
          setDraft(null);
          setMessage(`Invoice ${res.invoice.number} created`);
          openSend(res.invoice);
        },
        onError: (e) => setMessage(errText(e)),
      }
    );

  const openSend = async (inv) => {
    setBusy(`send-${inv.id}`);
    try {
      const s = await getInvoiceShare(inv.id);
      setSend({ invoice: inv, link: s.link, text: s.text, phone: plan.phone || s.phone || "" });
    } catch (e) {
      setMessage(errText(e));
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
  const onAction = (inv, action) =>
    act.mutate(
      { id: inv.id, action },
      {
        onSuccess: (res) => setMessage(action === "paid" ? `${inv.number} marked paid${res.invoice?.reactivated ? " — website back online" : ""}` : `${inv.number} cancelled`),
        onError: (e) => setMessage(errText(e)),
      }
    );
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied");
    } catch (e) {
      setMessage("Copy failed — select the text and copy it");
    }
  };

  const draftTotal = draft ? Math.max(0, (Number(draft.amount) || 0) - (Number(draft.discount) || 0)) : 0;

  return (
    <Box sx={{ mt: 3, p: 2, border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap", mb: 1.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Plan & invoices</Typography>
        <Chip size="small" label={p.cycle === "yearly" ? "Yearly plan" : "Monthly plan"} color="primary" variant="outlined" />
        <Typography variant="body2" color="text.secondary">
          Paid by Whish or OMT to 70 886 986 · next period {fmtDate(data.next?.periodStart)} – {fmtDate(data.next?.periodEnd)}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
        <ToggleButtonGroup size="small" exclusive value={plan.cycle} onChange={(e, v) => v && setPlan({ ...plan, cycle: v })}>
          <ToggleButton value="monthly">Monthly</ToggleButton>
          <ToggleButton value="yearly">Yearly</ToggleButton>
        </ToggleButtonGroup>
        <TextField id="inv-monthly" label="Monthly price ($)" type="number" size="small" sx={{ width: 150 }} inputProps={{ step: 0.01, min: 0 }}
          value={plan.monthlyAmount} onChange={(e) => setPlan({ ...plan, monthlyAmount: e.target.value })} />
        <TextField id="inv-yearly" label="Yearly price ($)" type="number" size="small" sx={{ width: 150 }} inputProps={{ step: 0.01, min: 0 }}
          placeholder={yearlyFallback} InputLabelProps={{ shrink: true }} helperText={yearlyFallback && plan.yearlyAmount === "" ? `Empty = 12 × monthly` : " "}
          value={plan.yearlyAmount} onChange={(e) => setPlan({ ...plan, yearlyAmount: e.target.value })} />
        <TextField id="inv-plan" label="Plan name" size="small" sx={{ width: 170 }} value={plan.plan} onChange={(e) => setPlan({ ...plan, plan: e.target.value })} />
        <TextField id="inv-billed" label="Billed to" size="small" sx={{ flex: "1 1 180px" }} value={plan.billedTo} onChange={(e) => setPlan({ ...plan, billedTo: e.target.value })} />
        <TextField id="inv-phone" label="Client WhatsApp" size="small" sx={{ width: 170 }} value={plan.phone} onChange={(e) => setPlan({ ...plan, phone: e.target.value })} />
        <Button variant="outlined" size="small" onClick={onSavePlan} disabled={savePlan.isPending}>Save plan</Button>
        <Button variant="contained" size="small" onClick={openDraft}>New invoice</Button>
      </Box>

      {message && <Typography variant="body2" sx={{ mt: 1.5 }} color="text.secondary">{message}</Typography>}

      {data.invoices.length > 0 ? (
        <Table size="small" sx={{ mt: 2 }}>
          <TableHead>
            <TableRow>
              <TableCell>Invoice</TableCell>
              <TableCell>Period</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Due</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.invoices.map((inv) => {
              const st = STATUS[inv.status] || STATUS.unpaid;
              return (
                <TableRow key={inv.id}>
                  <TableCell><b>{inv.number}</b><Typography variant="caption" display="block" color="text.secondary">{inv.cycle === "yearly" ? "Yearly" : `${inv.months} month${inv.months > 1 ? "s" : ""}`} · issued {fmtDate(inv.issued_on)}</Typography></TableCell>
                  <TableCell>{fmtDate(inv.period_start)} – {fmtDate(inv.period_end)}</TableCell>
                  <TableCell align="right">{usd(inv.total)}{inv.discount > 0 && <Typography variant="caption" display="block" color="text.secondary">−{usd(inv.discount)}</Typography>}</TableCell>
                  <TableCell>{inv.status === "paid" ? `Paid ${fmtDate(inv.paid_at)}` : fmtDate(inv.due_on)}</TableCell>
                  <TableCell><Chip size="small" label={st.label} color={st.color} /></TableCell>
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Button size="small" onClick={() => onDownload(inv)} disabled={busy === `pdf-${inv.id}`}>{busy === `pdf-${inv.id}` ? "…" : "PDF"}</Button>
                    {inv.status !== "void" && <Button size="small" color="success" onClick={() => openSend(inv)} disabled={busy === `send-${inv.id}`}>WhatsApp</Button>}
                    {inv.status === "unpaid" && <Button size="small" variant="outlined" onClick={() => onAction(inv, "paid")} disabled={act.isPending}>Mark paid</Button>}
                    {inv.status === "unpaid" && <Button size="small" color="error" onClick={() => onAction(inv, "void")} disabled={act.isPending}>Cancel</Button>}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>No invoices yet. Set the price, then “New invoice”.</Typography>
      )}

      <Dialog open={!!draft} onClose={() => setDraft(null)} maxWidth="sm" fullWidth>
        <DialogTitle>New invoice — {p.billedTo}</DialogTitle>
        {draft && (
          <DialogContent sx={{ display: "grid", gap: 2, pt: "8px !important" }}>
            <ToggleButtonGroup size="small" exclusive value={draft.cycle} onChange={(e, v) => setCycle(v)}>
              <ToggleButton value="monthly">Monthly</ToggleButton>
              <ToggleButton value="yearly">Yearly (12 months)</ToggleButton>
            </ToggleButtonGroup>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              {draft.cycle === "monthly" && (
                <TextField id="draft-months" select label="Months" size="small" sx={{ width: 110 }} value={draft.months}
                  onChange={(e) => setDraft({ ...draft, months: e.target.value, amount: plan.monthlyAmount !== "" ? String((Number(plan.monthlyAmount) * e.target.value).toFixed(2)) : draft.amount })}>
                  {[1, 2, 3, 6].map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
                </TextField>
              )}
              <TextField id="draft-amount" label="Amount ($)" type="number" size="small" sx={{ width: 140 }} inputProps={{ step: 0.01, min: 0 }}
                value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} />
              <TextField id="draft-discount" label="Discount ($)" type="number" size="small" sx={{ width: 140 }} inputProps={{ step: 0.01, min: 0 }}
                value={draft.discount} onChange={(e) => setDraft({ ...draft, discount: e.target.value })} />
            </Box>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <TextField id="draft-start" label="Service starts" type="date" size="small" InputLabelProps={{ shrink: true }}
                value={draft.periodStart} onChange={(e) => setDraft({ ...draft, periodStart: e.target.value })} helperText="Next unpaid period by default" />
              <TextField id="draft-due" label="Pay by" type="date" size="small" InputLabelProps={{ shrink: true }}
                value={draft.dueOn} onChange={(e) => setDraft({ ...draft, dueOn: e.target.value })} helperText="Empty = the plan's pay-by day" />
            </Box>
            <TextField id="draft-note" label="Note on the invoice (optional)" size="small" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} />
            <Typography variant="h6">Total: {usd(draftTotal)}</Typography>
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
        <DialogTitle>Send {send?.invoice.number}</DialogTitle>
        {send && (
          <DialogContent sx={{ display: "grid", gap: 2, pt: "8px !important" }}>
            <TextField id="send-phone" label="Client WhatsApp" size="small" value={send.phone} onChange={(e) => setSend({ ...send, phone: e.target.value })} helperText="03 123 456, 76 973 501 or +961…" />
            <TextField id="send-text" label="Message" multiline minRows={6} value={send.text} onChange={(e) => setSend({ ...send, text: e.target.value })} />
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
              <Typography variant="body2" sx={{ wordBreak: "break-all", flex: "1 1 200px" }}>{send.link}</Typography>
              <Button size="small" onClick={() => copy(send.link)}>Copy link</Button>
              <Button size="small" onClick={() => copy(send.text)}>Copy message</Button>
            </Box>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setSend(null)}>Close</Button>
          <Button variant="contained" color="success" disabled={!send || !waDigits(send.phone)}
            href={send ? `https://wa.me/${waDigits(send.phone)}?text=${encodeURIComponent(send.text)}` : undefined} target="_blank" rel="noopener noreferrer">
            Open WhatsApp
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

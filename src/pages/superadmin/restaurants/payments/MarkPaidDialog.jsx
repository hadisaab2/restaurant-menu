import React, { useEffect, useState } from "react";
import {
  Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography,
} from "@mui/material";
import { useMarkPaid, useRestaurantBilling } from "../../../../apis/billing/billing";
import { beirutToday, errText, fmtDate, usd } from "./paymentUi";

/**
 * "A payment came in": the date the client paid (today by default), how many
 * months (or years) it covers, and the amount. Used from the grid and from the
 * schedule. Payments always pay the oldest unpaid month first.
 */
export default function MarkPaidDialog({ open, onClose, restaurantId, name, initialCount = 1, onDone }) {
  const billing = useRestaurantBilling(open ? restaurantId : null);
  const markPaid = useMarkPaid(restaurantId);
  const [form, setForm] = useState({ count: initialCount, paidAt: beirutToday(), amount: "", note: "" });
  const [error, setError] = useState("");

  const data = billing.data;
  const rows = (data && data.schedule) || [];
  const yearly = data && data.summary && data.summary.cycle === "yearly";
  const price = data && data.summary ? data.summary.price : null;

  useEffect(() => {
    if (open) {
      setForm({ count: initialCount, paidAt: beirutToday(), amount: "", note: "" });
      setError("");
    }
  }, [open, initialCount]);

  const count = Math.min(Number(form.count) || 1, Math.max(rows.length, 1));
  const first = rows[0];
  const last = rows[count - 1];
  const suggested = price != null ? (price * count).toFixed(2) : "";
  const unit = yearly ? "year" : "month";

  const onSave = () => {
    setError("");
    markPaid.mutate(
      { count, paidAt: form.paidAt, amount: form.amount === "" ? undefined : form.amount, note: form.note || undefined },
      {
        onSuccess: (res) => {
          const back = res.reactivated ? " Website is back online." : "";
          onDone && onDone(`Payment saved (${fmtDate(form.paidAt)}). Next payment due ${fmtDate(res.summary && res.summary.nextDue)}.${back}`);
          onClose();
        },
        onError: (e) => setError(errText(e)),
      }
    );
  };

  return (
    <Dialog open={!!open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 17, pb: 0.5 }}>Mark as paid</DialogTitle>
      <DialogContent sx={{ display: "grid", gap: 2, pt: "12px !important" }}>
        <Typography variant="body2" color="text.secondary">{name}</Typography>
        {billing.isLoading && <CircularProgress size={20} />}
        {billing.isError && <Typography color="error" variant="body2">Couldn't load this client's payments.</Typography>}
        {data && !first && (
          <Typography variant="body2" color="error">
            Set up the plan first (monthly or yearly, and when the next payment is due).
          </Typography>
        )}
        {first && (
          <>
            <TextField
              id="markpaid-date" label="Date paid" type="date" size="small" InputLabelProps={{ shrink: true }}
              value={form.paidAt} onChange={(e) => setForm({ ...form, paidAt: e.target.value })}
              inputProps={{ max: beirutToday() }} helperText="The day the client paid you"
            />
            <TextField
              id="markpaid-count" select label="Covers" size="small" value={count}
              onChange={(e) => setForm({ ...form, count: e.target.value, amount: "" })}
              helperText={last ? `${fmtDate(first.periodStart)} – ${fmtDate(last.periodEnd)}` : ""}
            >
              {rows.map((r, i) => (
                <MenuItem key={r.dueDate} value={i + 1}>{`${i + 1} ${unit}${i ? "s" : ""} (due ${fmtDate(rows[0].dueDate)}${i ? ` … ${fmtDate(r.dueDate)}` : ""})`}</MenuItem>
              ))}
            </TextField>
            <TextField
              id="markpaid-amount" label="Amount received ($)" type="number" size="small" InputLabelProps={{ shrink: true }}
              inputProps={{ step: 0.01, min: 0 }} placeholder={suggested} value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              helperText={suggested ? `Empty = ${usd(suggested)} (plan price × ${count})` : "No price set on the plan: enter the amount"}
            />
            <TextField id="markpaid-note" label="Note (optional)" size="small" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Whish, OMT, cash…" />
          </>
        )}
        {error && <Typography color="error" variant="body2" role="alert">{error}</Typography>}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Box sx={{ flex: 1 }} />
        <Button variant="contained" color="success" onClick={onSave}
          disabled={!first || !form.paidAt || markPaid.isPending || (form.amount === "" && price == null)}>
          {markPaid.isPending ? "Saving…" : "Save payment"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

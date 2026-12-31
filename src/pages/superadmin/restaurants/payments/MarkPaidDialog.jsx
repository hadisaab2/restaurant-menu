import React, { useEffect, useMemo, useState } from "react";
import {
  Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography,
} from "@mui/material";
import { useMarkPaid, useRestaurantBilling } from "../../../../apis/billing/billing";
import { addDays, addMonthsClamped, beirutToday, errText, fmtDate, periodFrom, usd } from "./paymentUi";

const OTHER = "other";

/**
 * "A payment came in". The superadmin enters the date the client paid, which
 * period it covers (the earliest unpaid one by default, or one picked), how
 * many months or years, and the amount. Before saving, the dialog spells out
 * in plain words what the payment covers and when the next one will be due.
 */
export default function MarkPaidDialog({ open, onClose, restaurantId, name, initialCount = 1, onDone }) {
  const billing = useRestaurantBilling(open ? restaurantId : null);
  const markPaid = useMarkPaid(restaurantId);
  const [form, setForm] = useState({ start: "", other: "", count: initialCount, paidAt: beirutToday(), amount: "", note: "" });
  const [error, setError] = useState("");

  const data = billing.data;
  const rows = useMemo(() => (data && data.schedule) || [], [data]);
  const s = (data && data.summary) || {};
  const cycle = s.cycle === "yearly" ? "yearly" : "monthly";
  const step = cycle === "yearly" ? 12 : 1;
  const unit = cycle === "yearly" ? "year" : "month";
  const first = rows[0];
  // The period just before the earliest unpaid one: what the owner means when the
  // client paid for the current period but the plan already counts it as settled.
  const before = first ? addMonthsClamped(first.dueDate, -step) : null;

  useEffect(() => {
    if (open) {
      setForm({ start: "", other: "", count: initialCount, paidAt: beirutToday(), amount: "", note: "" });
      setError("");
    }
  }, [open, initialCount]);

  const start = form.start === OTHER ? form.other : form.start || (first && first.dueDate) || "";
  const isDefault = !!first && (form.start === "" || form.start === first.dueDate);
  const maxCount = isDefault ? Math.max(rows.length, 1) : cycle === "yearly" ? 3 : 12;
  const count = Math.min(Number(form.count) || 1, maxCount);

  // From the schedule when the default start is kept (the same days the server uses), else from the chosen start.
  let preview = null;
  if (first && isDefault) {
    const last = rows[count - 1];
    preview = { periodStart: first.periodStart, periodEnd: last.periodEnd, nextDue: addDays(last.periodEnd, 1) };
  } else if (/^\d{4}-\d{2}-\d{2}$/.test(start)) {
    preview = periodFrom(start, cycle, count);
  }
  const paidThrough = s.paidThrough;
  const alreadyCounted = !!(preview && paidThrough && preview.periodEnd <= paidThrough);
  const nextDueShown = preview ? (alreadyCounted ? s.nextDue : preview.nextDue) : null;
  const startsLater = !!(preview && preview.periodStart > addDays(beirutToday(), 31));
  const price = s.price;
  const suggested = price != null ? (price * count).toFixed(2) : "";

  const onSave = () => {
    setError("");
    markPaid.mutate(
      {
        count,
        paidAt: form.paidAt,
        ...(isDefault ? {} : { periodStart: start }),
        amount: form.amount === "" ? undefined : form.amount,
        note: form.note || undefined,
      },
      {
        onSuccess: (res) => {
          const back = res.reactivated ? " Website is back online." : "";
          onDone && onDone(`Payment saved: covers ${fmtDate(preview.periodStart)} – ${fmtDate(preview.periodEnd)}. Next payment due ${fmtDate(res.summary && res.summary.nextDue)}.${back}`);
          onClose();
        },
        onError: (e) => setError(errText(e)),
      }
    );
  };

  const startOptions = first
    ? [
        { value: first.dueDate, label: `${fmtDate(first.dueDate)}: earliest unpaid ${unit}${first.status === "overdue" ? " (overdue)" : ""}` },
        ...rows.slice(1, 3).map((r) => ({ value: r.dueDate, label: fmtDate(r.dueDate) })),
        { value: before, label: `${fmtDate(before)}: the ${unit} before (the plan counts it as paid)` },
        { value: OTHER, label: "Another date…" },
      ]
    : [];

  return (
    <Dialog open={!!open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 17, pb: 0.5 }}>Mark as paid</DialogTitle>
      <DialogContent sx={{ display: "grid", gap: 2, pt: "12px !important" }}>
        <Typography variant="body2" color="text.secondary">{name}</Typography>
        {billing.isLoading && <CircularProgress size={20} />}
        {billing.isError && <Typography color="error" variant="body2">Couldn't load this client's payments.</Typography>}
        {data && !first && (
          <Typography variant="body2" color="error">Set up the plan first (monthly or yearly, and when the next unpaid payment is due).</Typography>
        )}
        {first && (
          <>
            <TextField id="markpaid-date" label="Date paid" type="date" size="small" InputLabelProps={{ shrink: true }}
              value={form.paidAt} onChange={(e) => setForm({ ...form, paidAt: e.target.value })}
              inputProps={{ max: beirutToday() }} helperText="The day the client paid you" />
            <TextField id="markpaid-start" select label="Covers from" size="small" value={form.start || first.dueDate}
              onChange={(e) => setForm({ ...form, start: e.target.value, amount: "" })}>
              {startOptions.map((o) => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}
            </TextField>
            {form.start === OTHER && (
              <TextField id="markpaid-other" label="First day it covers" type="date" size="small" InputLabelProps={{ shrink: true }}
                value={form.other} onChange={(e) => setForm({ ...form, other: e.target.value })} />
            )}
            <TextField id="markpaid-count" select label="How long" size="small" value={count}
              onChange={(e) => setForm({ ...form, count: e.target.value, amount: "" })}>
              {Array.from({ length: maxCount }, (_, i) => (
                <MenuItem key={i + 1} value={i + 1}>{`${i + 1} ${unit}${i ? "s" : ""}`}</MenuItem>
              ))}
            </TextField>
            <TextField id="markpaid-amount" label="Amount received ($)" type="number" size="small" InputLabelProps={{ shrink: true }}
              inputProps={{ step: 0.01, min: 0 }} placeholder={suggested} value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              helperText={suggested ? `Empty = ${usd(suggested)} (plan price × ${count})` : "No price set on the plan: enter the amount"} />
            <TextField id="markpaid-note" label="Note (optional)" size="small" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Whish, OMT, cash…" />
            {preview && (
              <Box role="status" data-testid="markpaid-summary" sx={{ p: 1.5, borderRadius: 1.5, bgcolor: "#ecfdf5", border: "1px solid #a7f3d0" }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  This payment covers {fmtDate(preview.periodStart)} – {fmtDate(preview.periodEnd)}.
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  Next payment will be due {fmtDate(nextDueShown)}.
                </Typography>
              </Box>
            )}
            {startsLater && !alreadyCounted && (
              <Alert severity="warning" sx={{ py: 0 }}>
                This period starts in the future. If the client is paying for the current {unit}, choose an earlier "Covers from".
              </Alert>
            )}
            {alreadyCounted && (
              <Alert severity="info" sx={{ py: 0 }}>
                The plan already counts this period as paid (paid until {fmtDate(paidThrough)}), so the next due date doesn't move.
              </Alert>
            )}
          </>
        )}
        {error && <Typography color="error" variant="body2" role="alert">{error}</Typography>}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Box sx={{ flex: 1 }} />
        <Button variant="contained" color="success" onClick={onSave}
          disabled={!first || !preview || !form.paidAt || markPaid.isPending || (form.amount === "" && price == null)}>
          {markPaid.isPending ? "Saving…" : "Save payment"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

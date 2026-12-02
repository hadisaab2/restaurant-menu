import React, { useEffect, useState } from "react";
import {
  Box, Button, Chip, CircularProgress, FormControlLabel, MenuItem, Switch,
  Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography,
} from "@mui/material";
import { useRecordPayment, useRestaurantBilling, useUpdateBillingSettings } from "../../../apis/billing/billing";

const fmtDate = (d) =>
  d ? new Date(`${String(d).slice(0, 10)}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
const money = (n) => (n == null || n === "" ? "—" : `$${Number(n).toFixed(2)}`);

const STATE = {
  off: { label: "Auto-suspend off", color: "default" },
  not_set: { label: "Set a paid-through date", color: "warning" },
  paid: { label: "Paid", color: "success" },
  due: { label: "Payment due now", color: "warning" },
  overdue: { label: "Overdue — suspends on next visit", color: "error" },
  suspended: { label: "Suspended for non-payment", color: "error" },
};

/**
 * Monthly billing for one restaurant: opt-in automatic suspension when a month
 * isn't paid by its due day, payment recording, and payment history.
 */
export default function BillingPanel({ restaurantId }) {
  const { data, isLoading, isError } = useRestaurantBilling(restaurantId);
  const save = useUpdateBillingSettings(restaurantId);
  const pay = useRecordPayment(restaurantId);

  const [form, setForm] = useState({ autoSuspend: false, monthlyAmount: "", dueDayEnd: 5, paidThrough: "" });
  const [payForm, setPayForm] = useState({ months: 1, amount: "", note: "" });
  const [message, setMessage] = useState("");

  const s = data?.status;
  useEffect(() => {
    if (!s) return;
    setForm({ autoSuspend: s.enabled, monthlyAmount: s.monthlyAmount ?? "", dueDayEnd: s.dueDayEnd || 5, paidThrough: s.paidThrough || "" });
  }, [s?.enabled, s?.monthlyAmount, s?.dueDayEnd, s?.paidThrough]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!restaurantId) return null;
  if (isLoading) return <Box sx={{ mt: 2 }}><CircularProgress size={20} /></Box>;
  if (isError || !s) {
    return <Typography color="error" sx={{ mt: 2 }} variant="body2">Couldn't load billing. Check that the billing database update has been run on the server.</Typography>;
  }

  const st = STATE[s.state] || STATE.off;
  const suggested = (Number(form.monthlyAmount) || 0) * (Number(payForm.months) || 1);

  const onSave = () =>
    save.mutate(
      { autoSuspend: form.autoSuspend, monthlyAmount: form.monthlyAmount, dueDayEnd: form.dueDayEnd, paidThrough: form.paidThrough || null },
      { onSuccess: () => setMessage("Billing settings saved"), onError: () => setMessage("Saving failed — try again") }
    );
  const onPay = () =>
    pay.mutate(
      { months: payForm.months, amount: payForm.amount === "" ? undefined : payForm.amount, note: payForm.note },
      {
        onSuccess: (res) => {
          setPayForm({ months: 1, amount: "", note: "" });
          setMessage(`Payment recorded — paid through ${fmtDate(res.status.paidThrough)}${res.reactivated ? ". Website is back online." : ""}`);
        },
        onError: () => setMessage("Recording the payment failed — try again"),
      }
    );

  return (
    <Box sx={{ mt: 3, p: 2, border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap", mb: 1.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Monthly billing</Typography>
        <Chip size="small" label={st.label} color={st.color} />
        {s.paidThrough && <Typography variant="body2" color="text.secondary">Paid through {fmtDate(s.paidThrough)}</Typography>}
        {s.deadline && s.enabled && (
          <Typography variant="body2" color="text.secondary">
            · Next: {fmtDate(s.nextPeriodStart)}, pay by {fmtDate(s.deadline)}
          </Typography>
        )}
      </Box>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
        <FormControlLabel
          control={<Switch checked={!!form.autoSuspend} onChange={(e) => setForm({ ...form, autoSuspend: e.target.checked })} />}
          label="Suspend website automatically if unpaid"
        />
        <TextField id="billing-monthly" label="Monthly amount ($)" type="number" size="small" sx={{ width: 150 }}
          inputProps={{ step: 0.01, min: 0 }} value={form.monthlyAmount}
          onChange={(e) => setForm({ ...form, monthlyAmount: e.target.value })} />
        <TextField id="billing-due-day" label="Pay by day" type="number" size="small" sx={{ width: 110 }}
          inputProps={{ min: 1, max: 28 }} helperText={`1st–${form.dueDayEnd || 5}th`} value={form.dueDayEnd}
          onChange={(e) => setForm({ ...form, dueDayEnd: e.target.value })} />
        <TextField id="billing-paid-through" label="Paid through" type="date" size="small" sx={{ width: 170 }}
          InputLabelProps={{ shrink: true }} value={form.paidThrough || ""}
          onChange={(e) => setForm({ ...form, paidThrough: e.target.value })} />
        <Button variant="outlined" size="small" onClick={onSave} disabled={save.isPending}>Save billing</Button>
      </Box>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center", mt: 2, pt: 2, borderTop: "1px dashed", borderColor: "divider" }}>
        <Typography variant="body2" sx={{ fontWeight: 700 }}>Record a payment</Typography>
        <TextField id="billing-pay-months" select label="Months" size="small" sx={{ width: 110 }} value={payForm.months}
          onChange={(e) => setPayForm({ ...payForm, months: e.target.value })}>
          {[1, 2, 3, 6, 12].map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
        </TextField>
        <TextField id="billing-pay-amount" label="Amount ($)" type="number" size="small" sx={{ width: 130 }}
          placeholder={suggested ? suggested.toFixed(2) : ""} InputLabelProps={{ shrink: true }}
          value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} />
        <TextField id="billing-pay-note" label="Note" size="small" sx={{ flex: "1 1 180px" }}
          value={payForm.note} onChange={(e) => setPayForm({ ...payForm, note: e.target.value })} />
        <Button variant="contained" size="small" onClick={onPay} disabled={pay.isPending}>
          Record payment
        </Button>
      </Box>

      {message && <Typography variant="body2" sx={{ mt: 1.5 }} color="text.secondary">{message}</Typography>}

      {data.payments?.length > 0 && (
        <Table size="small" sx={{ mt: 2 }}>
          <TableHead>
            <TableRow>
              <TableCell>Paid on</TableCell>
              <TableCell>Covers</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Note</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.payments.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{fmtDate(p.paid_at)}</TableCell>
                <TableCell>{fmtDate(p.period_start)} – {fmtDate(p.period_end)}</TableCell>
                <TableCell align="right">{money(p.amount)}</TableCell>
                <TableCell>{p.note || ""}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Box>
  );
}

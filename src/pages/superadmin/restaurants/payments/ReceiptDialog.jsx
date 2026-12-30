import React, { useEffect, useRef, useState } from "react";
import { Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from "@mui/material";
import { createReceipt, downloadInvoicePdf, getInvoiceShare } from "../../../../apis/billing/billing";
import { errText, fmtDate, usd, waLink } from "./paymentUi";

/**
 * The PDF receipt for one recorded payment. The server makes it once (number
 * RCT-…) and returns the same one afterwards; the PDF is the invoice generator
 * in "Receipt · PAID" form. Download it, or send the client the link on
 * WhatsApp (a wa.me link with the message ready; no WhatsApp API).
 */
export default function ReceiptDialog({ payment, phone, onClose }) {
  const [state, setState] = useState({ loading: false, error: "", invoice: null, link: "", text: "", phone: "" });
  const [note, setNote] = useState("");
  // The dialog keeps showing the last payment while it fades out after Close (payment is null by then).
  const last = useRef(null);
  if (payment) last.current = payment;
  const shown = payment || last.current;

  useEffect(() => {
    if (!payment) return undefined;
    let live = true;
    setState({ loading: true, error: "", invoice: null, link: "", text: "", phone: "" });
    setNote("");
    (async () => {
      try {
        const { invoice } = await createReceipt(payment.id);
        const share = await getInvoiceShare(invoice.id);
        if (live) setState({ loading: false, error: "", invoice, link: share.link, text: share.text, phone: phone || share.phone || "" });
      } catch (e) {
        if (live) setState((s) => ({ ...s, loading: false, error: errText(e) }));
      }
    })();
    return () => {
      live = false;
    };
  }, [payment, phone]);

  const inv = state.invoice;
  const download = async () => {
    try {
      await downloadInvoicePdf(inv);
      setNote("PDF downloaded");
    } catch (e) {
      setNote("Couldn't prepare the PDF — try again");
    }
  };
  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
      setNote(`${what} copied`);
    } catch (e) {
      setNote("Copy failed — select the text and copy it");
    }
  };

  return (
    <Dialog open={!!payment} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 17 }}>Receipt{inv ? ` ${inv.number}` : ""}</DialogTitle>
      <DialogContent sx={{ display: "grid", gap: 2 }}>
        {state.loading && <CircularProgress size={22} />}
        {state.error && <Typography color="error" variant="body2" role="alert">{state.error}</Typography>}
        {inv && (
          <>
            <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: "action.hover", display: "grid", gap: 0.5 }}>
              <Typography variant="body2"><b>{inv.billed_to}</b> · {inv.plan}</Typography>
              <Typography variant="body2">Covers {fmtDate(inv.period_start)} – {fmtDate(inv.period_end)}</Typography>
              <Typography variant="body2">{usd(inv.total)} paid on {fmtDate(shown && shown.paid_on)} · <b>PAID</b></Typography>
            </Box>
            <TextField id="receipt-text" label="Message for the client" multiline minRows={5} value={state.text}
              onChange={(e) => setState({ ...state, text: e.target.value })} />
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Button variant="contained" size="small" onClick={download}>Download PDF</Button>
              <Button size="small" variant="outlined" href={state.link} target="_blank" rel="noopener noreferrer">Open PDF</Button>
              <Button size="small" variant="outlined" onClick={() => copy(state.link, "Link")}>Copy link</Button>
              <Button size="small" variant="outlined" onClick={() => copy(state.text, "Message")}>Copy message</Button>
            </Box>
            {note && <Typography variant="body2" color="success.main" role="status">{note}</Typography>}
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Close</Button>
        <Box sx={{ flex: 1 }} />
        <Button variant="contained" color="success" disabled={!inv} href={inv ? waLink(state.phone, state.text) : undefined} target="_blank" rel="noopener noreferrer">
          Send on WhatsApp
        </Button>
      </DialogActions>
    </Dialog>
  );
}

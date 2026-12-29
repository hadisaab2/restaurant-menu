import React from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, useMediaQuery } from "@mui/material";
import PaymentsPanel from "./PaymentsPanel";

/** The payments panel opened from the grid (full screen on a phone). */
export default function PaymentsDialog({ restaurant, onClose, onChanged }) {
  const phone = useMediaQuery("(max-width:600px)");
  const open = !!restaurant;
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth fullScreen={phone}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 17, pb: 0 }}>
        {restaurant ? restaurant.restaurantName || restaurant.username : ""}
      </DialogTitle>
      <DialogContent sx={{ px: { xs: 1.5, sm: 3 } }}>
        {open && <PaymentsPanel restaurantId={restaurant.restaurant_id} onChanged={onChanged} />}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

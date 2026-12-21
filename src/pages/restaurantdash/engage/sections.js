/** Dashboard section keys → label, for the restaurant's switched-on features. */
export const engageSections = (features = {}) => {
  const on = (k) => features && features[k] === true;
  return [
    on("loyalty") && { key: "Loyalty", label: "Loyalty card" },
    (on("loyalty") || on("order_tracking") || on("appointments")) && { key: "Staff", label: "Staff & counter" },
    (on("campaigns") || on("whatsapp_auto")) && { key: "Campaigns", label: on("campaigns") ? "Campaigns" : "WhatsApp log" },
    on("appointments") && { key: "Appointments", label: "Appointments" },
  ].filter(Boolean);
};


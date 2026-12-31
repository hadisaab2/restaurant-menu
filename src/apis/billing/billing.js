import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCookie } from "../../utilities/manageCookies";

const BASE_URL = process.env.REACT_APP_BASE_URL;
const headers = () => ({ Authorization: `Bearer ${getCookie("accessToken")}` });
const key = (id) => ["restaurant-billing", String(id)];

// GET /restaurants/billing/:id  → { restaurant, status, payments }
export const useRestaurantBilling = (restaurantId) =>
  useQuery({
    queryKey: key(restaurantId),
    enabled: !!restaurantId,
    queryFn: async () => (await axios.get(`${BASE_URL}/restaurants/billing/${restaurantId}`, { headers: headers() })).data,
  });

// PUT /restaurants/billing/:id  { autoSuspend, monthlyAmount, dueDayEnd, paidThrough }
export const useUpdateBillingSettings = (restaurantId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => (await axios.put(`${BASE_URL}/restaurants/billing/${restaurantId}`, payload, { headers: headers() })).data,
    onSuccess: (data) => qc.setQueryData(key(restaurantId), data),
  });
};

// POST /restaurants/billing/:id/payments  { months, amount, note }
export const useRecordPayment = (restaurantId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => (await axios.post(`${BASE_URL}/restaurants/billing/${restaurantId}/payments`, payload, { headers: headers() })).data,
    onSuccess: (data) => qc.setQueryData(key(restaurantId), data),
  });
};

// ───────────── invoices ─────────────
const invKey = (id) => ["restaurant-invoices", String(id)];

// GET /restaurants/billing/:id/invoices → { profile, next, invoices }
export const useRestaurantInvoices = (restaurantId) =>
  useQuery({
    queryKey: invKey(restaurantId),
    enabled: !!restaurantId,
    queryFn: async () => (await axios.get(`${BASE_URL}/restaurants/billing/${restaurantId}/invoices`, { headers: headers() })).data,
  });

const useInvoiceMutation = (restaurantId, fn) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: invKey(restaurantId) });
      qc.invalidateQueries({ queryKey: key(restaurantId) });
    },
  });
};

// PUT /restaurants/billing/:id/plan { cycle, monthlyAmount, yearlyAmount, billedTo, phone, plan }
export const useUpdateInvoicePlan = (restaurantId) =>
  useInvoiceMutation(restaurantId, async (payload) => (await axios.put(`${BASE_URL}/restaurants/billing/${restaurantId}/plan`, payload, { headers: headers() })).data);

// POST /restaurants/billing/:id/invoices { cycle, months, amount, discount, periodStart, dueOn, note }
export const useCreateInvoice = (restaurantId) =>
  useInvoiceMutation(restaurantId, async (payload) => (await axios.post(`${BASE_URL}/restaurants/billing/${restaurantId}/invoices`, payload, { headers: headers() })).data);

// POST /restaurants/billing/invoices/:invoiceId/paid | /void
export const useInvoiceAction = (restaurantId) =>
  useInvoiceMutation(restaurantId, async ({ id, action, ...body }) => (await axios.post(`${BASE_URL}/restaurants/billing/invoices/${id}/${action}`, body, { headers: headers() })).data);

/** The invoice PDF as a File (superadmin copy), for sharing. */
export const fetchInvoicePdf = async (invoice) => {
  const res = await axios.get(`${BASE_URL}/restaurants/billing/invoices/${invoice.id}/pdf`, { headers: headers(), responseType: "blob" });
  return new File([res.data], `Menugic-Invoice-${invoice.number}.pdf`, { type: "application/pdf" });
};

/** Downloads the invoice PDF (superadmin copy). */
export const downloadInvoicePdf = async (invoice) => {
  const file = await fetchInvoicePdf(invoice);
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Menugic-Invoice-${invoice.number}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};

// GET /restaurants/billing/invoices/:invoiceId/share → { link, text, phone }
export const getInvoiceShare = async (invoiceId) =>
  (await axios.get(`${BASE_URL}/restaurants/billing/invoices/${invoiceId}/share`, { headers: headers() })).data;

// ───────────── payments (plan, schedule, payment received) ─────────────
// Each returns the full GET /restaurants/billing/:id answer
// { summary, profile, schedule, shareText, payments, status }.
const usePaymentsMutation = (restaurantId, fn) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: (data) => {
      qc.setQueryData(key(restaurantId), data);
      qc.invalidateQueries({ queryKey: invKey(restaurantId) });
    },
  });
};

// PUT /restaurants/billing/:id/setup { cycle, price, nextDue, plan, billedTo, phone, autoSuspend, dueDays }
export const useBillingSetup = (restaurantId) =>
  usePaymentsMutation(restaurantId, async (payload) => (await axios.put(`${BASE_URL}/restaurants/billing/${restaurantId}/setup`, payload, { headers: headers() })).data);

// POST /restaurants/billing/:id/mark-paid { count, paidAt, amount, note }
export const useMarkPaid = (restaurantId) =>
  usePaymentsMutation(restaurantId, async (payload) => (await axios.post(`${BASE_URL}/restaurants/billing/${restaurantId}/mark-paid`, payload, { headers: headers() })).data);

// PATCH /restaurants/billing/payments/:paymentId { paidAt, amount, note }
export const useEditPayment = (restaurantId) =>
  usePaymentsMutation(restaurantId, async ({ id, ...payload }) => (await axios.patch(`${BASE_URL}/restaurants/billing/payments/${id}`, payload, { headers: headers() })).data);

// POST /restaurants/billing/payments/:paymentId/receipt → { invoice, link } (made once per payment)
export const createReceipt = async (paymentId) =>
  (await axios.post(`${BASE_URL}/restaurants/billing/payments/${paymentId}/receipt`, {}, { headers: headers() })).data;

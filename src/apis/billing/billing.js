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

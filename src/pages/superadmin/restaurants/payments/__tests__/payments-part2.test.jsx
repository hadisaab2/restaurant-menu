import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axios from "axios";
import PaymentsPanel from "../PaymentsPanel";
import MarkPaidDialog from "../MarkPaidDialog";
import { addMonthsClamped, periodFrom } from "../paymentUi";

jest.mock("axios");

// Napotelli after the plan was saved with "Next payment due" = 1 Jan 2028 (paid until 31 Dec 2027).
const YEARLY = {
  status: { state: "off" },
  summary: {
    cycle: "yearly", price: 300, monthlyAmount: null, yearlyAmount: 300, legacyAmount: null, anchor: "2028-01-01",
    paidThrough: "2027-12-31", nextDue: "2028-01-01", daysUntilDue: 367, status: "paid", lastPaidAt: null,
    autoSuspend: false, dueDays: 5, deadline: "2028-01-05", suspended: false,
  },
  profile: { billedTo: "QA Pizza", billedToSaved: "", phone: "70 123 456", plan: "Premium Package", planSaved: "", website: "qa.menugic.com", legacy: {} },
  schedule: [{ n: 1, dueDate: "2028-01-01", periodStart: "2028-01-01", periodEnd: "2028-12-31", amount: 300, status: "upcoming" }],
  shareText: "Hello",
  payments: [{ id: 4, paid_on: "2026-12-29", period_start: "2028-01-01", period_end: "2028-12-31", amount: 300, note: "1 year" }],
};

const wrap = (ui) => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
};
const pick = async (label, option) => {
  fireEvent.mouseDown(screen.getByLabelText(label));
  fireEvent.click(await screen.findByRole("option", { name: option }));
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.get.mockImplementation(async (url) => {
    if (/\/invoices$/.test(url)) return { data: { profile: { cycle: "yearly", phone: "" }, next: {}, invoices: [] } };
    if (/\/share$/.test(url)) return { data: { link: "https://x/public/invoices/abc.pdf", text: "Thank you! Your receipt RCT-231-2026-001", phone: null } };
    return { data: YEARLY };
  });
  axios.post.mockImplementation(async (url) => {
    if (/\/receipt$/.test(url)) {
      return { data: { invoice: { id: 9, number: "RCT-231-2026-001", billed_to: "QA Pizza", plan: "Premium Package", period_start: "2027-01-01", period_end: "2027-12-31", total: 300 }, link: "https://x" } };
    }
    return { data: { ...YEARLY, reactivated: false } };
  });
  axios.patch.mockResolvedValue({ data: YEARLY });
});

test("periodFrom / addMonthsClamped match the server's rules", () => {
  expect(periodFrom("2027-01-01", "yearly", 1)).toEqual({ periodStart: "2027-01-01", periodEnd: "2027-12-31", nextDue: "2028-01-01" });
  expect(periodFrom("2027-01-31", "monthly", 1)).toEqual({ periodStart: "2027-01-31", periodEnd: "2027-02-27", nextDue: "2027-02-28" });
  expect(addMonthsClamped("2028-02-29", -12)).toBe("2027-02-28");
});

test("Mark paid says in plain words what the payment covers and when the next one is due", async () => {
  wrap(<MarkPaidDialog open restaurantId={231} name="QA Pizza" onClose={() => {}} />);
  const summary = await screen.findByTestId("markpaid-summary");
  expect(summary.textContent).toBe("This payment covers 1 Jan 2028 – 31 Dec 2028.Next payment will be due 1 Jan 2029.");
  // A period a year ahead gets a warning.
  expect(screen.getByText(/This period starts in the future/)).toBeTruthy();
});

test("the owner picks the year before: covers 2027, next due stays 1 Jan 2028, periodStart is sent", async () => {
  wrap(<MarkPaidDialog open restaurantId={231} name="QA Pizza" onClose={() => {}} />);
  await screen.findByTestId("markpaid-summary");
  await pick("Covers from", /1 Jan 2027: the year before/);
  expect(screen.getByTestId("markpaid-summary").textContent).toBe("This payment covers 1 Jan 2027 – 31 Dec 2027.Next payment will be due 1 Jan 2028.");
  expect(screen.getByText(/already counts this period as paid/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Save payment" }));
  await waitFor(() => expect(axios.post).toHaveBeenCalled());
  expect(axios.post.mock.calls[0][1]).toMatchObject({ count: 1, periodStart: "2027-01-01" });
});

test("another date: the summary follows the typed start", async () => {
  wrap(<MarkPaidDialog open restaurantId={231} name="QA Pizza" onClose={() => {}} />);
  await screen.findByTestId("markpaid-summary");
  await pick("Covers from", "Another date…");
  fireEvent.change(screen.getByLabelText("First day it covers"), { target: { value: "2027-03-15" } });
  expect(screen.getByTestId("markpaid-summary").textContent).toBe("This payment covers 15 Mar 2027 – 14 Mar 2028.Next payment will be due 15 Mar 2028.");
});

test("the default start sends no periodStart (the server's own earliest unpaid period)", async () => {
  wrap(<MarkPaidDialog open restaurantId={231} name="QA Pizza" onClose={() => {}} />);
  await screen.findByTestId("markpaid-summary");
  fireEvent.click(screen.getByRole("button", { name: "Save payment" }));
  await waitFor(() => expect(axios.post).toHaveBeenCalled());
  expect(axios.post.mock.calls[0][1].periodStart).toBeUndefined();
});

test("the plan explains 'Next unpaid payment due' with the paid-until date", async () => {
  wrap(<PaymentsPanel restaurantId={231} />);
  const meaning = await screen.findByTestId("plan-meaning");
  expect(meaning.textContent).toMatch(/has not paid yet.*paid until 31 Dec 2027/);
  expect(screen.getByLabelText("Next unpaid payment due")).toBeTruthy();
});

test("Edit fixes the period a payment covers", async () => {
  // State after the mistake: the payment covers 2028, so paid until 31 Dec 2028.
  const after = { ...YEARLY, summary: { ...YEARLY.summary, paidThrough: "2028-12-31", nextDue: "2029-01-01" } };
  axios.get.mockImplementation(async (url) => (/\/invoices$/.test(url) ? { data: { profile: { cycle: "yearly" }, next: {}, invoices: [] } } : { data: after }));
  wrap(<PaymentsPanel restaurantId={231} />);
  const table = await screen.findByRole("table", { name: "Payments received" });
  fireEvent.click(within(table).getByRole("button", { name: "Edit" }));
  fireEvent.change(screen.getByLabelText("Covers from"), { target: { value: "2027-01-01" } });
  fireEvent.change(screen.getByLabelText("Covers to"), { target: { value: "2027-12-31" } });
  expect(screen.getByText(/next payment will be due 1 Jan 2028/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(axios.patch).toHaveBeenCalled());
  expect(axios.patch.mock.calls[0][0]).toMatch(/\/restaurants\/billing\/payments\/4$/);
  expect(axios.patch.mock.calls[0][1]).toMatchObject({ periodStart: "2027-01-01", periodEnd: "2027-12-31" });
});

test("Receipt (PDF): made from the payment, with download and a WhatsApp link", async () => {
  wrap(<PaymentsPanel restaurantId={231} />);
  await screen.findByRole("table", { name: "Payments received" });
  fireEvent.click(screen.getByRole("button", { name: /Receipt \(PDF\) for the payment of 29 Dec 2026/ }));
  expect(await screen.findByText("Receipt RCT-231-2026-001")).toBeTruthy();
  expect(axios.post.mock.calls[0][0]).toMatch(/\/restaurants\/billing\/payments\/4\/receipt$/);
  expect(screen.getByRole("button", { name: "Download PDF" })).toBeTruthy();
  const wa = screen.getByRole("link", { name: "Send on WhatsApp" }).getAttribute("href");
  expect(wa).toBe(`https://wa.me/96170123456?text=${encodeURIComponent("Thank you! Your receipt RCT-231-2026-001")}`);
});

test("closing the receipt never crashes (the dialog fades out after the payment is cleared)", async () => {
  const errors = jest.spyOn(console, "error").mockImplementation(() => {});
  wrap(<PaymentsPanel restaurantId={231} />);
  await screen.findByRole("table", { name: "Payments received" });
  fireEvent.click(screen.getByRole("button", { name: /Receipt \(PDF\) for the payment/ }));
  await screen.findByText("Receipt RCT-231-2026-001");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  await waitFor(() => expect(screen.queryByText("Receipt RCT-231-2026-001")).toBeNull());
  expect(screen.getByRole("table", { name: "Payments received" })).toBeTruthy();
  expect(errors.mock.calls.filter((c) => /paid_on/.test(String(c[0])))).toHaveLength(0);
  errors.mockRestore();
});

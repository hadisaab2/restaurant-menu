import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axios from "axios";
import PaymentsPanel from "../PaymentsPanel";
import TableRestaurants from "../../tableRestaurants";
import { countByFilter, fmtDate, matchesFilter, planLabel, relativeDue, waDigits, waLink } from "../paymentUi";

jest.mock("axios");

const BILLING = {
  status: { state: "off" },
  summary: {
    cycle: "monthly", price: 20, monthlyAmount: 20, yearlyAmount: null, legacyAmount: null, anchor: "2027-01-31",
    paidThrough: "2027-01-30", nextDue: "2027-01-31", daysUntilDue: 3, status: "due_soon", lastPaidAt: "2026-12-30",
    autoSuspend: false, dueDays: 5, deadline: "2027-02-04", suspended: false,
  },
  profile: { billedTo: "QA Cafe", billedToSaved: "", phone: "03 123 456", plan: "Premium Package", planSaved: "", website: "qa-pay.menugic.com", legacy: {} },
  schedule: [
    { n: 1, dueDate: "2027-01-31", periodStart: "2027-01-31", periodEnd: "2027-02-27", amount: 20, status: "due_soon" },
    { n: 2, dueDate: "2027-02-28", periodStart: "2027-02-28", periodEnd: "2027-03-30", amount: 20, status: "upcoming" },
  ],
  shareText: "Hello QA Cafe,\n1. 31 Jan 2027 — $20.00",
  payments: [{ id: 5, paid_on: "2026-12-30", period_start: "2026-12-31", period_end: "2027-01-30", amount: 20, note: "1 month" }],
};

const wrap = (ui) => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
};

beforeEach(() => {
  jest.clearAllMocks();
  axios.get.mockImplementation(async (url) => {
    if (/\/invoices$/.test(url)) return { data: { profile: { cycle: "monthly", monthlyAmount: 20, phone: "" }, next: {}, invoices: [] } };
    return { data: BILLING };
  });
  axios.post.mockResolvedValue({ data: { ...BILLING, reactivated: false } });
  axios.put.mockResolvedValue({ data: BILLING });
  axios.patch.mockResolvedValue({ data: BILLING });
});

describe("paymentUi", () => {
  it("formats dates without a time zone shift", () => {
    expect(fmtDate("2027-01-31")).toBe("31 Jan 2027");
    expect(fmtDate("2027-01-31T00:00:00.000Z")).toBe("31 Jan 2027");
    expect(fmtDate(null)).toBe("—");
  });
  it("says how far the due date is", () => {
    expect(relativeDue(0)).toBe("due today");
    expect(relativeDue(5)).toBe("in 5 days");
    expect(relativeDue(-1)).toBe("1 day late");
    expect(relativeDue(-12)).toBe("12 days late");
  });
  it("plan label, with the old amount marked as unconfirmed", () => {
    expect(planLabel({ cycle: "yearly", price: 200 })).toBe("Yearly $200.00");
    expect(planLabel({ cycle: "monthly", price: null, legacyAmount: 25 })).toBe("Monthly · $25.00?");
  });
  it("filters and counts (suspended counts as overdue)", () => {
    const rows = [{ billing: { status: "overdue" } }, { billing: { status: "suspended" } }, { billing: { status: "paid" } }, { billing: null }];
    expect(countByFilter(rows)).toEqual({ all: 4, overdue: 2, due_soon: 0, paid: 1, not_set: 1 });
    expect(matchesFilter(rows[3], "not_set")).toBe(true);
  });
  it("wa.me links for Lebanese numbers, no API", () => {
    expect(waDigits("03 123 456")).toBe("9613123456");
    expect(waDigits("+961 76 973 501")).toBe("96176973501");
    expect(waLink("70886986", "a b")).toBe("https://wa.me/96170886986?text=a%20b");
  });
});

describe("PaymentsPanel", () => {
  it("shows where the client stands, the schedule and the history", async () => {
    wrap(<PaymentsPanel restaurantId={42} />);
    expect(await screen.findByText("Payment schedule — next 12 months")).toBeTruthy();
    expect(screen.getAllByText("Due soon").length).toBeGreaterThan(1); // header chip + first row
    const schedule = screen.getByRole("table", { name: "Payment schedule" });
    expect(within(schedule).getByText("28 Feb 2027")).toBeTruthy();
    const history = screen.getByRole("table", { name: "Payments received" });
    expect(within(history).getByText("30 Dec 2026")).toBeTruthy();
    expect(screen.getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toBe(`https://wa.me/9613123456?text=${encodeURIComponent(BILLING.shareText)}`);
  });

  it("saves the plan with one request", async () => {
    wrap(<PaymentsPanel restaurantId={42} />);
    await screen.findByRole("heading", { name: "Plan" });
    fireEvent.click(screen.getByRole("button", { name: "Yearly" }));
    fireEvent.change(screen.getByLabelText("Price per year ($)"), { target: { value: "200" } });
    fireEvent.change(screen.getByLabelText("Next unpaid payment due"), { target: { value: "2027-03-17" } });
    fireEvent.click(screen.getByRole("button", { name: "Save plan" }));
    await waitFor(() => expect(axios.put).toHaveBeenCalled());
    const [url, body] = axios.put.mock.calls[0];
    expect(url).toMatch(/\/restaurants\/billing\/42\/setup$/);
    expect(body).toMatchObject({ cycle: "yearly", price: "200", nextDue: "2027-03-17" });
  });

  it("'Paid up to here' on row 2 records two months with the date entered", async () => {
    wrap(<PaymentsPanel restaurantId={42} />);
    await screen.findByText("Payment schedule — next 12 months");
    fireEvent.click(screen.getByRole("button", { name: "Mark paid up to 28 Feb 2027" }));
    const date = await screen.findByLabelText("Date paid");
    fireEvent.change(date, { target: { value: "2027-01-20" } });
    fireEvent.click(screen.getByRole("button", { name: "Save payment" }));
    await waitFor(() => expect(axios.post).toHaveBeenCalled());
    const [url, body] = axios.post.mock.calls[0];
    expect(url).toMatch(/\/restaurants\/billing\/42\/mark-paid$/);
    expect(body).toMatchObject({ count: 2, paidAt: "2027-01-20" });
  });

  it("corrects the date of a recorded payment", async () => {
    wrap(<PaymentsPanel restaurantId={42} />);
    await screen.findByText("Payments received");
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Paid on"), { target: { value: "2026-12-29" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(axios.patch).toHaveBeenCalled());
    expect(axios.patch.mock.calls[0][0]).toMatch(/\/restaurants\/billing\/payments\/5$/);
    expect(axios.patch.mock.calls[0][1]).toMatchObject({ paidAt: "2026-12-29" });
  });
});

describe("restaurants grid", () => {
  const rows = [
    { restaurant_id: 1, username: "qa-a", restaurantName: "QA A", billing: { ...BILLING.summary, status: "overdue", daysUntilDue: -4, nextDue: "2027-01-06" } },
    { restaurant_id: 2, username: "qa-b", restaurantName: "QA B", billing: { ...BILLING.summary, status: "not_set", nextDue: null, lastPaidAt: null, price: null } },
  ];
  const grid = (props) => wrap(<TableRestaurants restaurants={rows} setSelectedIdForAction={() => {}} setIsPopupOpen={() => {}} handleEdit={() => {}} handleView={() => {}} {...props} />);

  it("shows plan, next due, last paid and status instead of the old columns", () => {
    grid();
    ["Plan", "Next due", "Last paid", "Status"].forEach((h) => expect(screen.getByRole("columnheader", { name: h })).toBeTruthy());
    expect(screen.queryByRole("columnheader", { name: "Is paid" })).toBeNull();
    expect(screen.getByText("4 days late")).toBeTruthy();
    expect(screen.getByText("Overdue")).toBeTruthy();
    expect(screen.getByText("No plan")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Mark paid" })).toHaveLength(1); // only where a schedule exists
  });

  it("Mark paid in the grid opens the payment form for that client", async () => {
    grid();
    fireEvent.click(screen.getByRole("button", { name: "Mark paid" }));
    expect(await screen.findByLabelText("Date paid")).toBeTruthy();
    expect(within(screen.getByRole("dialog")).getByText("QA A")).toBeTruthy();
  });

  it("sales users never see payment columns", () => {
    grid({ salesUserId: 9, restaurants: rows.map(({ billing, ...r }) => r) });
    expect(screen.queryByRole("columnheader", { name: "Status" })).toBeNull();
  });
});

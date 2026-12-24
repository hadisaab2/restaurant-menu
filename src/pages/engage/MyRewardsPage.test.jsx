/**
 * Loyalty cashier-only enrolment on /rewards: the join form is replaced by
 * "Ask at the counter to join" (EN + AR) and members can still ask for their
 * WhatsApp code; with the setting off the join form is unchanged.
 */
import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import MyRewardsPage from "./MyRewardsPage";
import { api } from "./api";

jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));
jest.mock("./api", () => ({ api: { get: jest.fn(), post: jest.fn() }, savedCard: { get: () => null, set: jest.fn() } }));
jest.mock("./LoyaltyCard", () => () => <div data-testid="card" />);
jest.mock("./Contacts", () => () => null);

const info = (cashierOnly, lang = "en") => ({
  restaurant: { display_name: "QA VIP", main_color: "#123456", default_language: lang, languages: "en&ar" },
  program: { stamps_needed: 8, reward_en: "Free drink", reward_ar: "مشروب مجاني", signup_bonus: 0, design: {}, cashier_only: cashierOnly },
  contacts: {},
});

beforeEach(() => jest.clearAllMocks());

test("cashier-only: counter message instead of the join form (EN)", async () => {
  api.get.mockResolvedValue(info(true));
  render(<MyRewardsPage slug="dr002-qa-vip" />);
  expect(await screen.findByText("Ask at the counter to join")).toBeInTheDocument();
  expect(screen.queryByText("Get my card")).not.toBeInTheDocument();
  expect(screen.queryByLabelText("Your name")).not.toBeInTheDocument();
  expect(screen.getByText("Already have a card?")).toBeInTheDocument();
});

test("cashier-only: Arabic", async () => {
  api.get.mockResolvedValue(info(true, "ar"));
  render(<MyRewardsPage slug="dr002-qa-vip" />);
  expect(await screen.findByText("اطلب الانضمام عند الصندوق")).toBeInTheDocument();
  expect(screen.queryByText("احصل على بطاقتي")).not.toBeInTheDocument();
});

test("cashier-only: a member asks for a code (no join call)", async () => {
  api.get.mockResolvedValue(info(true));
  api.post.mockResolvedValue({ sent: true });
  render(<MyRewardsPage slug="dr002-qa-vip" />);
  fireEvent.change(await screen.findByLabelText("Your phone number"), { target: { value: "70000123" } });
  fireEvent.click(screen.getByText("Send me a code on WhatsApp"));
  await waitFor(() => expect(api.post).toHaveBeenCalledWith("/p/dr002-qa-vip/otp", { phone: "70000123", lang: "en" }));
  expect(api.post.mock.calls.some(([path]) => path.endsWith("/join"))).toBe(false);
  expect(await screen.findByText("Enter the 6-digit code")).toBeInTheDocument();
});

test("setting off: the join form is shown as before", async () => {
  api.get.mockResolvedValue(info(false));
  render(<MyRewardsPage slug="dr002-qa-vip" />);
  expect(await screen.findByText("Get my card")).toBeInTheDocument();
  expect(screen.queryByText("Ask at the counter to join")).not.toBeInTheDocument();
});

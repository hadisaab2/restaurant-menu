/**
 * Theme 2 header top: the account icon is the shared CustomerAccountNav (as in theme 8's
 * fix, 2dfa6f9). It used to be a separate icon calling a toggle() the panel does not expose.
 * Signed out it opens the sign-in modal (EN/AR); hidden when registration is off.
 */
import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import HeaderTop from "./index";

jest.mock("axios");
jest.mock("react-router-dom", () => ({ useParams: () => ({ restaurantName: "qa-store" }) }));
jest.mock("../../../../utilities/customerAuthStorage", () => ({
  getCustomerAccessToken: jest.fn(() => null),
  setCustomerAccessToken: jest.fn(),
  clearCustomerAccessToken: jest.fn(),
}));

const renderTop = ({ lang = "en", features = { cart: true, user_registration: true } } = {}) => {
  const store = createStore(() => ({
    cart: {},
    restaurant: {
      "qa-store": { id: 5, name: "QA Store", languages: "en&ar", activeLanguage: lang, features: JSON.stringify(features) },
    },
  }));
  return render(
    <Provider store={store}>
      <HeaderTop setshowSidebar={jest.fn()} showSidebar={false} />
    </Provider>
  );
};

test("EN: one account icon, and it opens the sign-in modal", () => {
  renderTop();
  const buttons = screen.getAllByRole("button", { name: "Account" });
  expect(buttons).toHaveLength(1);
  fireEvent.click(buttons[0]);
  expect(screen.getByText("Welcome back")).toBeInTheDocument();
});

test("AR: the account icon opens the Arabic sign-in modal", () => {
  renderTop({ lang: "ar" });
  fireEvent.click(screen.getByRole("button", { name: "الحساب" }));
  expect(screen.getByText("مرحباً بعودتك")).toBeInTheDocument();
});

test("no account icon when registration is off", () => {
  renderTop({ features: { cart: true, user_registration: false } });
  expect(screen.queryByRole("button", { name: "Account" })).not.toBeInTheDocument();
});

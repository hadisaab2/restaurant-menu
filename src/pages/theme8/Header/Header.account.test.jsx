/**
 * Theme 8 header: the account icon opens the shared customer account panel
 * (CustomerAccountNav, as in themes 3 and 4). Signed out it opens the sign-in modal;
 * signed in it opens the account menu. EN and AR. Hidden when registration is off.
 */
import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import axios from "axios";
import Header from "./index";

jest.mock("axios");
jest.mock("../../../utilities/customerAuthStorage", () => ({
  getCustomerAccessToken: jest.fn(() => null),
  setCustomerAccessToken: jest.fn(),
  clearCustomerAccessToken: jest.fn(),
}));
const auth = require("../../../utilities/customerAuthStorage");

const restaurant = { id: 5, name: "QA Store", features: JSON.stringify({ cart: true, user_registration: true }) };

const renderHeader = (props = {}) => {
  const store = createStore(() => ({ cart: {}, restaurant: {} }));
  const popupHandler = jest.fn();
  render(
    <Provider store={store}>
      <Header restaurant={restaurant} restaurantName="qa-store" activeLanguage="en" cartCount={0}
        showAccount popupHandler={popupHandler} {...props} />
    </Provider>
  );
  return { popupHandler };
};

beforeEach(() => {
  jest.clearAllMocks();
  auth.getCustomerAccessToken.mockReturnValue(null);
});

test("signed out (EN): the account icon opens the sign-in modal", () => {
  const { popupHandler } = renderHeader();
  fireEvent.click(screen.getByRole("button", { name: "Account" }));
  expect(screen.getByText("Welcome back")).toBeInTheDocument();
  expect(popupHandler).toHaveBeenCalledWith(null); // other popups are closed first
});

test("signed out (AR): the account icon opens the Arabic sign-in modal", () => {
  renderHeader({ activeLanguage: "ar" });
  fireEvent.click(screen.getByRole("button", { name: "الحساب" }));
  expect(screen.getByText("مرحباً بعودتك")).toBeInTheDocument();
});

test("signed in: the account icon opens the account menu", async () => {
  auth.getCustomerAccessToken.mockReturnValue("token");
  axios.get.mockResolvedValue({ data: { id: 1, full_name: "QA Customer", email: "qa@example.test" } });
  renderHeader();
  await screen.findByRole("button", { name: "Wishlist" }); // profile loaded
  fireEvent.click(screen.getByRole("button", { name: "Account" }));
  expect(screen.getByText("QA Customer")).toBeInTheDocument();
  expect(screen.getByText("My orders")).toBeInTheDocument();
  expect(screen.getByText("Log out")).toBeInTheDocument();
});

test("no account icon when registration is off", () => {
  renderHeader({ showAccount: false });
  expect(screen.queryByRole("button", { name: "Account" })).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Cart" })).toBeInTheDocument();
});

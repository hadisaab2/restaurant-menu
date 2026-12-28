/**
 * A box line (template-10 builder box, priceBy "items", list price 0) in the cart:
 * no stray "0" under its name (the size/add-on/removal row used to get a number, 0, as its
 * condition), its contents are listed, and its price is the real line price (box total × qty).
 * Same check for every theme that shares this CartStep (1-6 and 8; theme 10 uses theme 8's).
 */
import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { createStore } from "redux";

jest.mock("react-router-dom", () => ({ useParams: () => ({ restaurantName: "qa-store" }) }));

const STEPS = {
  theme1: require("../theme1/popup/cart/Wizard/CartStep").default,
  theme2: require("../theme2/popup/cart/Wizard/CartStep").default,
  theme3: require("../theme3/popup/cart/Wizard/CartStep").default,
  theme4: require("../theme4/popup/cart/Wizard/CartStep").default,
  theme5: require("../theme5/popup/cart/Wizard/CartStep").default,
  theme6: require("../theme6/popup/cart/Wizard/CartStep").default,
  theme8: require("../theme8/popup/cart/Wizard/CartStep").default,
};

// Shape of a real cart line built by theme 10's builder on staging (Triple Box, 3 pizzas).
const boxOptions = {
  version: 2, sizes: [], addons: [], removals: [],
  builder: { kind: "box", enabled: true, priceBy: "items", dips: 3 },
  groups: [{
    id: "pz", type: "multi", required: true, max: null, count: 3,
    labelEn: "Pizzas or Panuzzo", labelAr: "بيتزا أو بانوزو",
    items: [
      { id: "11", labelEn: "Margherita", labelAr: "مارغريتا", priceModifier: 4.5 },
      { id: "12", labelEn: "Pepperoni", labelAr: "بيبروني", priceModifier: 5 },
      { id: "13", labelEn: "Vegetariana", labelAr: "نباتية", priceModifier: 5 },
    ],
  }],
};
const boxLine = (quantity = 1) => ({
  id: 99, uniqueId: "box-1", en_name: "The Triple Box", ar_name: "العلبة الثلاثية", en_price: "0",
  images: [], quantity, price: 14.5, instruction: "",
  form_json: JSON.stringify(boxOptions),
  formData: { sizeId: null, addonIds: [], removalIds: [], groups: { pz: { 11: 1, 12: 1, 13: 1 } } },
});
const sizedLine = {
  id: 7, uniqueId: "pizza-1", en_name: "Margherita", ar_name: "مارغريتا", en_price: "12.5",
  images: [], quantity: 1, price: 14, instruction: "",
  form_json: JSON.stringify({ version: 2, sizes: [{ id: "L", labelEn: "Large", labelAr: "كبير", priceModifier: 1.5 }], addons: [], removals: [], groups: [] }),
  formData: { sizeId: "L", addonIds: [], removalIds: [] },
};

const renderCart = (CartStep, cart, lang = "en") => {
  const store = createStore(() => ({ cart: { "qa-store": cart }, restaurant: {} }));
  return render(
    <Provider store={store}>
      <CartStep restaurant={{ currency: "dollar" }} activeLanguage={lang} />
    </Provider>
  );
};

// An element whose own text is exactly "0" (Testing Library matches an element by its own text nodes).
const strayZeros = () => screen.queryAllByText("0");

describe.each(Object.entries(STEPS))("%s cart: box line", (theme, CartStep) => {
  test("no stray 0 under the name; contents listed; real line price (EN)", () => {
    renderCart(CartStep, [boxLine(2)]);
    expect(screen.getByText("The Triple Box")).toBeInTheDocument();
    expect(strayZeros()).toHaveLength(0);
    ["Margherita", "Pepperoni", "Vegetariana"].forEach((n) => expect(screen.getByText(n)).toBeInTheDocument());
    // 14.50 × 2 for the line and the total, never the list price 0.
    expect(screen.getAllByText("29$")).toHaveLength(2);
    expect(screen.queryByText("0$")).not.toBeInTheDocument();
  });

  test("Arabic: no stray 0, Arabic contents", () => {
    renderCart(CartStep, [boxLine(1)], "ar");
    expect(screen.getByText("العلبة الثلاثية")).toBeInTheDocument();
    expect(strayZeros()).toHaveLength(0);
    expect(screen.getByText("مارغريتا")).toBeInTheDocument();
  });

  test("a line with a size still shows its size pill (unchanged)", () => {
    renderCart(CartStep, [sizedLine, boxLine(1)]);
    expect(screen.getByText("Size: Large")).toBeInTheDocument();
    expect(screen.getByText("28.50$")).toBeInTheDocument();
  });
});

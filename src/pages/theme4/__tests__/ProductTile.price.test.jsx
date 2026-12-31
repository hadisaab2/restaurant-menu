/**
 * Theme 4 product tile: a box priced by its contents (list price "0") showed
 * "0$". Now it shows "from" the cheapest full box (EN and AR), a box or
 * product with nothing priced shows no price, a normal product is unchanged,
 * and quick add opens a box instead of putting an empty 0$ box in the cart.
 */
import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Product from "../products/product";

jest.mock("axios");
jest.mock("react-router-dom", () => ({ useParams: () => ({ restaurantName: "qa-t4" }) }));

const v2 = (o) => JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], ...o });
const box = {
  id: 9043, category_id: 7, en_name: "The Triple Box", ar_name: "العلبة الثلاثية", en_price: "0", discount: "0", images: [],
  form_json: v2({
    builder: { enabled: true, kind: "box", priceBy: "items", dips: 3 },
    groups: [{ id: "pz", type: "multi", required: true, count: 3, items: [{ id: "11", priceModifier: 4.5 }, { id: "12", priceModifier: 5 }] }],
  }),
};
const fixedZeroBox = {
  ...box, id: 9044, en_name: "Free Box", form_json: v2({
    builder: { enabled: true, kind: "box" },
    groups: [{ id: "pz", type: "multi", count: 2, items: [{ id: "11", priceModifier: 0 }] }],
  }),
};
const plain = { id: 1, category_id: 7, en_name: "Water", ar_name: "مياه", en_price: "1.5", discount: "0", images: [], form_json: "{}" };
const sized = {
  id: 2, category_id: 7, en_name: "Pan", ar_name: "مقلاة", en_price: "", discount: "0", images: [],
  form_json: v2({ sizes: [{ id: "a", labelEn: "20 cm", priceModifier: 20 }, { id: "b", labelEn: "28 cm", priceModifier: 42 }] }),
};
const categories = [{ id: 7, discount: "0.00", form_json: "{}" }];

function setup(plate, lang = "en", extra = {}, cats = categories) {
  const actions = [];
  const state = {
    restaurant: { "qa-t4": { activeLanguage: lang, currency: "dollar", features: JSON.stringify({ cart: true }), categories, ...extra } },
  };
  const store = createStore((s = state, a) => { actions.push(a); return s; });
  const setSearchParams = jest.fn();
  const setactivePlate = jest.fn();
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const utils = render(
    <Provider store={store}>
      <QueryClientProvider client={qc}>
        <Product
          plate={plate} index={0} activePlate={null} setactivePlate={setactivePlate}
          setSearchParams={setSearchParams} searchParams={new URLSearchParams()}
          activeCategoryId={7} categories={cats} disableDetails={false}
        />
      </QueryClientProvider>
    </Provider>
  );
  return { ...utils, actions, setSearchParams, setactivePlate };
}

const priceText = () => screen.queryByTestId("t4-tile-price")?.textContent ?? null;

afterEach(() => window.history.pushState({}, "", "/"));

describe("Theme 4 tile price", () => {
  it("box priced by its contents: from the cheapest full box, never 0$ (EN)", () => {
    setup(box, "en");
    expect(priceText()).toBe("from13.50$");
    expect(screen.queryByText("0$")).toBeNull();
  });

  it("same box in Arabic: ابتداءً من, right-aligned row", () => {
    setup(box, "ar");
    expect(priceText()).toBe("ابتداءً من13.50$");
    expect(screen.getByText("ابتداءً من")).toBeInTheDocument();
  });

  it("box with nothing priced: no price at all", () => {
    setup(fixedZeroBox, "en");
    expect(priceText()).toBeNull();
    expect(screen.queryByText(/0\$/)).toBeNull();
  });

  it("normal product: unchanged, no 'from'", () => {
    setup(plain, "en");
    expect(priceText()).toBe("1.50$");
  });

  it("empty price with priced sizes: from the cheapest size", () => {
    setup(sized, "ar");
    expect(priceText()).toBe("ابتداءً من20$");
  });

  it("category discount applies to the from price", () => {
    setup(box, "en", {}, [{ id: 7, discount: "10", form_json: "{}" }]);
    // 13.5 struck through, 13.5 x 0.9 = 12.15 after the discount.
    expect(priceText()).toBe("from13.50$12.15$");
  });

  it("quick add on a box opens it instead of adding a 0$ box", () => {
    const { actions, setSearchParams, container } = setup(box, "en");
    fireEvent.load(container.querySelector("img"));
    fireEvent.click(screen.getByTitle("Add to cart"));
    expect(actions.some((a) => a.type === "ADD_TO_CART")).toBe(false);
    expect(setSearchParams).toHaveBeenCalled();
    expect(setSearchParams.mock.calls[0][0].get("productId")).toBe("9043");
  });

  it("quick add on a normal product still adds it", () => {
    const { actions } = setup(plain, "en");
    fireEvent.click(screen.getByTitle("Add to cart"));
    const add = actions.find((a) => a.type === "ADD_TO_CART");
    expect(add).toBeTruthy();
  });
});

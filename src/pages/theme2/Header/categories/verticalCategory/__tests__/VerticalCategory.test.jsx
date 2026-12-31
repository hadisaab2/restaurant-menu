/**
 * Theme 2 category pills: full name in title / aria-label, the first letter when a
 * category has no image, a tap or Enter switches the category, and the arrows stop at
 * length - 4 now that about 4 cards (4.2) are visible. EN and AR.
 */
import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import { ThemeProvider } from "styled-components";
import VerticalCategory from "../index";

jest.mock("react-router-dom", () => ({ useParams: () => ({ restaurantName: "qa-store" }) }));
jest.mock("../../../../../../apis/categories/logCategory", () => ({ sendCategoryVisitLog: jest.fn() }));

const theme = {
  categoryActive: "#ffffff",
  categoryUnActive: "#7393b3",
  categoryActiveIcon: "#7393b3",
  categoryUnactiveIcon: "#ffffff",
  categoryActiveText: "#000000",
  categoryUnactiveText: "#ffffff",
  textColor: "#ffffff",
};

const cats = [
  { id: 1, priority: 9, en_category: "Cold Sandwich", ar_category: "سندويشات", image_url: "a.png" },
  { id: 2, priority: 8, en_category: "Italian Specialty", ar_category: "التخصصات الإيطالية", image_url: "" },
  { id: 3, priority: 7, en_category: "Croissant", ar_category: "كرواسون", image_url: null },
  { id: 4, priority: 6, en_category: "Manakish", ar_category: "مناقيش", image_url: "b.png" },
  { id: 5, priority: 5, en_category: "Salad", ar_category: "سلطة", image_url: "c.png" },
  { id: 6, priority: 4, en_category: "Wrap", ar_category: "", image_url: "d.png" },
];

beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn();
});

const renderPills = ({ lang = "en", categories = cats, position = 0, restaurant = {} } = {}) => {
  const store = createStore(() => ({ restaurant: { "qa-store": { activeLanguage: lang, ...restaurant } } }));
  const setactiveCategory = jest.fn();
  const setcarouselPosition = jest.fn();
  const utils = render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <VerticalCategory
          categories={categories.map((c) => ({ ...c }))}
          activeCategory={1}
          setactiveCategory={setactiveCategory}
          carouselPosition={position}
          setcarouselPosition={setcarouselPosition}
        />
      </ThemeProvider>
    </Provider>
  );
  return { ...utils, setactiveCategory, setcarouselPosition };
};

test("EN: every pill is a button named by its full name (title + aria-label)", () => {
  renderPills();
  const pill = screen.getByRole("button", { name: "Italian Specialty" });
  expect(pill).toHaveAttribute("title", "Italian Specialty");
  expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Cold Sandwich" })).toHaveAttribute("aria-pressed", "true");
});

test("EN: no image -> the first letter in the circle; with an image -> the image", () => {
  const { container } = renderPills();
  const pill = (name) => screen.getByRole("button", { name });
  expect(pill("Italian Specialty").textContent).toBe("IItalian Specialty");
  expect(pill("Croissant").textContent).toBe("CCroissant");
  expect(pill("Italian Specialty").querySelector("img")).toBeNull();
  expect(pill("Cold Sandwich").querySelector("img")).not.toBeNull();
  expect(pill("Cold Sandwich").textContent).toBe("Cold Sandwich");
  expect(container.querySelectorAll("img")).toHaveLength(4);
});

test("AR: Arabic names, Arabic initial, English fallback when Arabic is empty", () => {
  renderPills({ lang: "ar" });
  expect(screen.getByRole("button", { name: "التخصصات الإيطالية" }).textContent).toBe("ا" + "التخصصات الإيطالية");
  expect(screen.getByRole("button", { name: "كرواسون" }).textContent).toBe("ككرواسون");
  expect(screen.getByRole("button", { name: "Wrap" })).toHaveAttribute("title", "Wrap");
});

test("'All items' with the store logo shows the logo, not a letter", () => {
  const all = { id: "all-items", priority: 999, en_category: "All Items", ar_category: "كل الأصناف", isAllItems: true, image_url: null };
  renderPills({ categories: [all, ...cats], restaurant: { logoURL: "logo.png" } });
  const pill = screen.getByRole("button", { name: "All Items" });
  expect(pill.querySelector("img")).toHaveAttribute("src", "https://storage.googleapis.com/menugic-images/logo.png");
});

test("a tap and Enter switch the category and move the row to it", () => {
  const { setactiveCategory, setcarouselPosition } = renderPills();
  fireEvent.click(screen.getByRole("button", { name: "Croissant" }));
  expect(setactiveCategory).toHaveBeenLastCalledWith(3);
  expect(setcarouselPosition).toHaveBeenLastCalledWith(2);
  fireEvent.keyDown(screen.getByRole("button", { name: "Salad" }), { key: "Enter" });
  expect(setactiveCategory).toHaveBeenLastCalledWith(5);
  expect(setcarouselPosition).toHaveBeenLastCalledWith(4);
});

test("arrows: forward stops at length - 4; back only after the first step", () => {
  // 6 categories, 4.2 visible -> last start position is 2.
  const atOne = renderPills({ position: 1 });
  const svgs = () => atOne.container.querySelectorAll("svg");
  expect(svgs()).toHaveLength(2); // back + forward
  fireEvent.click(svgs()[1]);
  expect(atOne.setcarouselPosition).toHaveBeenLastCalledWith(2);
  atOne.unmount();

  const atEnd = renderPills({ position: 2 });
  fireEvent.click(atEnd.container.querySelectorAll("svg")[1]);
  expect(atEnd.setcarouselPosition).not.toHaveBeenCalled();
  fireEvent.click(atEnd.container.querySelectorAll("svg")[0]);
  expect(atEnd.setcarouselPosition).toHaveBeenLastCalledWith(1);
  atEnd.unmount();

  const atStart = renderPills({ position: 0 });
  expect(atStart.container.querySelectorAll("svg")).toHaveLength(1); // forward only
});

test("4 categories fit (4.2 visible): no arrows", () => {
  const { container } = renderPills({ categories: cats.slice(0, 4) });
  expect(container.querySelectorAll("svg")).toHaveLength(0);
});

test("5 categories overflow 4.2 cards: the forward arrow shows", () => {
  const { container } = renderPills({ categories: cats.slice(0, 5) });
  expect(container.querySelectorAll("svg")).toHaveLength(1);
});

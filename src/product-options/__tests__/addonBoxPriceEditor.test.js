import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProductOptionsEditor from "../ProductOptionsEditor";

const withAddon = (extra = {}) => ({
  version: 2, sizes: [], removals: [],
  addons: [{ id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 4, ...extra }],
});

const renderEditor = (value, box) => {
  const onChange = jest.fn();
  render(
    <QueryClientProvider client={new QueryClient()}>
      <ProductOptionsEditor value={value} onChange={onChange} box={box} />
    </QueryClientProvider>
  );
  return onChange;
};

test("Pizza Box theme: each add-on has an optional 'Price inside a box'", () => {
  const onChange = renderEditor(withAddon(), { categories: [], templateId: 10 });
  // the last one is the add-on's (the first is the product's own box price)
  const fields = screen.getAllByLabelText("Price inside a box");
  expect(fields).toHaveLength(2);
  const field = fields[1];
  expect(field.value).toBe("");
  expect(screen.getByText("Empty: not offered inside boxes.")).toBeTruthy();
  fireEvent.change(field, { target: { value: "2" } });
  expect(onChange.mock.calls.at(-1)[0].addons[0]).toMatchObject({ id: "chk", priceModifier: 4, boxPriceModifier: 2 });
});

test("clearing the field removes boxPriceModifier (not offered in boxes)", () => {
  const onChange = renderEditor(withAddon({ boxPriceModifier: 2 }), { categories: [], templateId: 10 });
  fireEvent.change(screen.getAllByLabelText("Price inside a box")[1], { target: { value: "" } });
  expect("boxPriceModifier" in onChange.mock.calls.at(-1)[0].addons[0]).toBe(false);
});

test("other themes and the category editor do not show the field", () => {
  renderEditor(withAddon(), { categories: [], templateId: 4 });
  expect(screen.queryByLabelText("Price inside a box")).toBeNull();
});

test("...unless an add-on already has a box price (so it can be seen and cleared)", () => {
  renderEditor(withAddon({ boxPriceModifier: 2 }), undefined);
  expect(screen.getByLabelText("Price inside a box").value).toBe("2");
});

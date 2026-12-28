import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import Builder from "./Builder";
import { boxInfo } from "./model";
import { makeT } from "./i18n";
import { computeUnitPrice } from "../../product-options/pricing";

const opts = (extra) => JSON.stringify({ version: 2, sizes: [], addons: [], removals: [], ...extra });
const pestolina = {
  id: 12, en_name: "Pestolina", ar_name: "بستولينا", en_price: "14", priority: 0,
  form_json: opts({ boxPrice: 6, addons: [{ id: "chk", labelEn: "Chicken", labelAr: "دجاج", priceModifier: 4, boxPriceModifier: 2 }] }),
};
const margherita = { id: 11, en_name: "Margherita", ar_name: "مارغريتا", en_price: "12", priority: 1, form_json: opts({ boxPrice: 5 }) };
const categories = [{ id: 7, products: [margherita, pestolina] }];
const box = (priceBy) => ({
  id: 100, en_name: "Triple Box", ar_name: "العلبة الثلاثية", en_price: "0",
  form_json: JSON.stringify({
    version: 2, sizes: [], addons: [], removals: [],
    builder: { enabled: true, kind: "box", ...(priceBy ? { priceBy } : {}) },
    groups: [{ id: "pz", labelEn: "Pizzas", labelAr: "بيتزا", type: "multi", required: true, max: null, count: 3, items: [], source: { categoryId: 7 } }],
  }),
});

const setup = ({ lang = "en", priceBy = "items" } = {}) => {
  const product = box(priceBy);
  const info = boxInfo(product, { id: 9 }, categories);
  const onAdd = jest.fn();
  render(
    <Builder
      product={product} info={info} isAr={lang === "ar"} t={makeT(lang)} money={(n) => `$${n}`}
      productById={{ 11: margherita, 12: pestolina }} catLabel={() => ""} lidText="" closing={false}
      priceOf={(sel) => Number(computeUnitPrice(product.en_price, info.options, sel))}
      onClose={() => {}} onAdd={onAdd} toast={() => {}} draft={undefined} onDraft={() => {}}
    />
  );
  const pick = (id) => fireEvent.click(document.querySelector(`[data-pick="${id}"]`));
  return { onAdd, pick };
};

test("chicken on one Pestolina spot only: total 19 and the selection carries it", () => {
  const { onAdd, pick } = setup();
  pick("12");
  // after one Pestolina is in, its add-on can be chosen for that spot
  expect(screen.getByRole("group", { name: "Pestolina" })).toBeTruthy();
  pick("12");
  pick("11");
  const rows = document.querySelectorAll(".bd-spotx li");
  expect(rows).toHaveLength(2);
  expect(rows[0].textContent).toContain("Pestolina · piece 1");
  fireEvent.click(within(rows[0]).getByRole("checkbox", { name: /Chicken/ }));
  expect(within(rows[0]).getByRole("checkbox", { name: /Chicken/ }).getAttribute("aria-checked")).toBe("true");
  expect(within(rows[1]).getByRole("checkbox", { name: /Chicken/ }).getAttribute("aria-checked")).toBe("false");
  // box contents list the piece with its add-on
  expect(document.querySelector(".bd-contents").textContent).toContain("Pestolina + Chicken");
  const addBtn = document.querySelector(".bd-foot .btn");
  expect(addBtn.textContent).toContain("$19");
  fireEvent.click(addBtn);
  expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ unit: 19, qty: 1 }));
  expect(onAdd.mock.calls[0][0].selection.extra).toEqual({ itemAddons: { pz: { 12: [["chk"]] } } });
});

test("removing a spot clears its add-on", () => {
  const { pick } = setup();
  pick("12");
  fireEvent.click(within(document.querySelector(".bd-spotx li")).getByRole("checkbox", { name: /Chicken/ }));
  expect(document.querySelector(".bd-top__title span").textContent).toContain("$8");
  fireEvent.click(document.querySelector(".flv__minus"));
  expect(document.querySelector(".bd-spotx")).toBeNull();
  pick("12");
  expect(within(document.querySelector(".bd-spotx li")).getByRole("checkbox", { name: /Chicken/ }).getAttribute("aria-checked")).toBe("false");
});

test("Arabic labels", () => {
  const { pick } = setup({ lang: "ar" });
  pick("12");
  expect(screen.getByText("إضافات على القطع")).toBeTruthy();
  expect(screen.getByRole("checkbox", { name: /دجاج/ })).toBeTruthy();
});

test("a fixed-price box offers no item add-ons", () => {
  const { pick } = setup({ priceBy: null });
  pick("12");
  expect(document.querySelector(".bd-spotx")).toBeNull();
});

import {
  isProductComingSoon,
  isProductComingSoonInState,
  comingSoonText,
  comingSoonEmptyText,
} from "../comingSoon";
import { comingSoonCartGuard } from "../../redux/cart/comingSoonGuard";
import { ADD_TO_CART, CLEAR_CART } from "../../redux/cart/cartActions";

const categories = [
  { id: 1, coming_soon: false },
  { id: 2, coming_soon: 1 },
];

describe("isProductComingSoon", () => {
  test("defaults stay off (live menus unchanged)", () => {
    expect(isProductComingSoon({ id: 9, category_id: 1 }, categories)).toBe(false);
    expect(isProductComingSoon({ id: 9, coming_soon: 0, category_id: 1 }, categories)).toBe(false);
    expect(isProductComingSoon(null, categories)).toBe(false);
  });
  test("own flag", () => {
    expect(isProductComingSoon({ coming_soon: true })).toBe(true);
    expect(isProductComingSoon({ coming_soon: "true" })).toBe(true);
  });
  test("inherits from category", () => {
    expect(isProductComingSoon({ category_id: 2 }, categories)).toBe(true);
    expect(isProductComingSoon({ category_id: "2" }, categories)).toBe(true);
  });
  test("searches every restaurant in state", () => {
    const state = { cafe: { categories } };
    expect(isProductComingSoonInState(state, { category_id: 2 })).toBe(true);
    expect(isProductComingSoonInState(state, { category_id: 1 }, "cafe")).toBe(false);
  });
});

describe("labels", () => {
  test("EN / AR", () => {
    expect(comingSoonText("en")).toBe("Coming soon");
    expect(comingSoonText("ar")).toBe("قريباً");
    expect(comingSoonEmptyText("ar")).toMatch(/قريباً/);
  });
});

describe("comingSoonCartGuard", () => {
  const run = (action) => {
    const next = jest.fn((a) => a);
    const storeApi = { getState: () => ({ restaurant: { cafe: { categories } } }) };
    comingSoonCartGuard(storeApi)(next)(action);
    return next;
  };
  const add = (item) => ({ type: ADD_TO_CART, payload: { restaurantName: "cafe", item } });

  test("lets normal products through", () => {
    expect(run(add({ id: 1, category_id: 1 }))).toHaveBeenCalled();
  });
  test("blocks coming-soon products and categories", () => {
    expect(run(add({ id: 1, category_id: 1, coming_soon: true }))).not.toHaveBeenCalled();
    expect(run(add({ id: 1, category_id: 2 }))).not.toHaveBeenCalled();
  });
  test("ignores other actions", () => {
    expect(run({ type: CLEAR_CART, payload: { restaurantName: "cafe" } })).toHaveBeenCalled();
  });
});

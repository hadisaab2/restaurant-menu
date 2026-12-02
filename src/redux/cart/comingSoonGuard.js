import { ADD_TO_CART } from "./cartActions";
import { isProductComingSoonInState } from "../../utilities/comingSoon";

/**
 * Central cart guard: drops any ADD_TO_CART for a product that is coming soon
 * (its own flag, or its category's flag), whichever UI path or deep link
 * dispatched it. Everything else passes through untouched.
 */
export const comingSoonCartGuard = (storeApi) => (next) => (action) => {
  if (action && action.type === ADD_TO_CART) {
    const { restaurantName, item } = action.payload || {};
    if (isProductComingSoonInState(storeApi.getState()?.restaurant, item, restaurantName)) {
      return action; // swallowed: never reaches the cart reducer
    }
  }
  return next(action);
};

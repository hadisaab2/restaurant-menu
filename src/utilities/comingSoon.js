/**
 * "Coming soon" helpers for products and categories.
 *
 * A product is coming soon when its own `coming_soon` flag is on, or when the
 * category it belongs to is coming soon. Coming-soon products stay visible
 * (with a badge) but can never be ordered. Coming soon wins over out of stock.
 *
 * With every flag at its default (false/0/missing) all helpers return false,
 * so existing menus render exactly as before.
 */
import { useSelector } from "react-redux";

export const COMING_SOON_TEXT = { en: "Coming soon", ar: "قريباً" };
export const COMING_SOON_EMPTY_TEXT = {
  en: "Coming soon — new items are on the way",
  ar: "قريباً — أصناف جديدة في الطريق",
};

export const isComingSoonFlag = (value) =>
  value === true || value === 1 || value === "1" || value === "true";

const isArabic = (lang) => String(lang || "").toLowerCase().startsWith("ar");

export const comingSoonText = (lang) =>
  isArabic(lang) ? COMING_SOON_TEXT.ar : COMING_SOON_TEXT.en;

export const comingSoonEmptyText = (lang) =>
  isArabic(lang) ? COMING_SOON_EMPTY_TEXT.ar : COMING_SOON_EMPTY_TEXT.en;

export const isCategoryComingSoon = (category) =>
  isComingSoonFlag(category?.coming_soon);

/** Category ids are global primary keys, so a plain id match is safe. */
export const findCategoryById = (categories, categoryId) => {
  if (!Array.isArray(categories) || categoryId == null) return undefined;
  // eslint-disable-next-line eqeqeq
  return categories.find((c) => c && c.id == categoryId);
};

/**
 * @param product     product / plate / service object
 * @param categories  optional array of categories (restaurant.categories)
 *                    used to inherit the category flag
 */
export const isProductComingSoon = (product, categories) => {
  if (!product) return false;
  if (isComingSoonFlag(product.coming_soon)) return true;
  if (isComingSoonFlag(product.category_coming_soon)) return true;
  if (isCategoryComingSoon(product.category) || isCategoryComingSoon(product.Category)) return true;
  return isCategoryComingSoon(findCategoryById(categories, product.category_id));
};

/** Same check against every restaurant held in the redux `restaurant` slice. */
export const isProductComingSoonInState = (restaurantState, product, restaurantName) => {
  if (!product) return false;
  if (isProductComingSoon(product)) return true;
  if (!restaurantState || typeof restaurantState !== "object") return false;
  const own = restaurantName ? restaurantState[restaurantName] : null;
  if (own && isProductComingSoon(product, own.categories)) return true;
  return Object.keys(restaurantState).some((key) =>
    isProductComingSoon(product, restaurantState[key]?.categories)
  );
};

/** Hook form: reads categories from redux so callers only pass the product. */
export const useProductComingSoon = (product) =>
  useSelector((state) => isProductComingSoonInState(state?.restaurant, product));

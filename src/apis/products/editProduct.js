import axios from "axios";
import { EDIT_PRODUCT_URL } from "../URLs";
import { useMutation } from "@tanstack/react-query";
import { getCookie } from "../../utilities/manageCookies";
import { LANGUAGES } from "../../global";

const editProduct = async (id, payload) => {
  try {
    const url = EDIT_PRODUCT_URL(id);
    const formData = new FormData();
    const { EN, ENAR, AR } = LANGUAGES;
    const { Lang } = JSON.parse(getCookie("userInfo"));

    switch (Lang) {
      case EN:
        formData.append("en_name", payload.en_name);
        payload.en_description && formData.append("en_description", payload.en_description);
        formData.append("en_price", payload.en_price);
        break;
      case AR:
        formData.append("ar_name", payload.ar_name);
        payload.ar_description && formData.append("ar_description", payload.ar_description);

        formData.append("en_price", payload.en_price);

        break;
      case ENAR:
        formData.append("en_name", payload.en_name);
        payload.en_description && formData.append("en_description", payload.en_description);
        formData.append("en_price", payload.en_price);
        formData.append("ar_name", payload.ar_name);
        payload.ar_description && formData.append("ar_description", payload.ar_description);
        break;
      default:
        break;
    }

    formData.append("restaurant_id", payload.restaurant_id);
    formData.append("category_id", payload.category_id);
    payload.images.forEach((imageData, index) => {
      formData.append(`images[${index}][url]`, imageData.url);
      formData.append(`images[${index}][file]`, imageData?.file);
      formData.append(`images[${index}][isDeleted]`, imageData.isDeleted);
      formData.append(`images[${index}][id]`, imageData.id);
    });

    formData.append(`priority`, payload.priority);
    formData.append(`product_code`, payload.product_code);
    formData.append(`discount`, payload.discount);
    formData.append(`cover_id`, payload.cover_id);
    formData.append(`form_json`, payload.form_json);
    formData.append(`new`, payload.new);
    formData.append(`square_dimension`, payload.square_dimension);
    formData.append(`hide`, payload.hide);
    formData.append(`out_of_stock`, payload.out_of_stock);
    // Only sent when the caller sets it, so other callers keep the stored value.
    if ("coming_soon" in payload) formData.append(`coming_soon`, Boolean(payload.coming_soon));
    formData.append(`featured`, payload.featured);
    formData.append(`is_best_seller`, payload.is_best_seller);
    // Only sent when the caller sets them ("" means clear; the backend maps it to NULL).
    if (payload.menu_visibility) formData.append(`menu_visibility`, payload.menu_visibility);
    if ("delivery_price" in payload) formData.append(`delivery_price`, payload.delivery_price ?? "");
    if ("macros" in payload) formData.append(`macros`, payload.macros ?? "");

    
    const response = await axios.put(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${getCookie("accessToken")}`,
      },
    });

    return response;
  } catch (error) {
    throw error;
  }
};

export const useEditProductQuery = ({ onSuccess, onError = () => {} }) => {
  const { error, mutate, isPending } = useMutation({
    mutationFn: (params) => editProduct(params[0], params[1]),
    onSuccess,
    onError,
  });

  const handleApiCall = (id, data) => mutate([id, data]);

  return { isPending, error, handleApiCall };
};

import axios from "axios";
import { GET_FEEDBACKS_URL } from "../URLs";
import { getCookie } from "../../utilities/manageCookies";

export const getFeedbacks = async (restaurantId) => {
  const response = await axios.get(GET_FEEDBACKS_URL(restaurantId), {
    headers: { Authorization: `Bearer ${getCookie("accessToken")}` },
  });
  return response;
};

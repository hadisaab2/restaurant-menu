import axios from "axios";
import { GET_RESTAURANT_URL } from "../URLs";
import { useQuery } from "@tanstack/react-query";

// The menu's first request: give up after 15 s instead of waiting for ever, so the
// loading screen can offer "Try again".
export const RESTAURANT_TIMEOUT_MS = 15000;

const getRestaurant = async (restaurantName) => {
  try {
    const url = GET_RESTAURANT_URL(restaurantName);
    const response = await axios.get(url, { timeout: RESTAURANT_TIMEOUT_MS });
    return response;
  } catch (error) {
    throw error;
  }
};

/** One more try on a network error or timeout (no response). A 404 or a 500 is final. */
export const retryRestaurant = (failureCount, error) => failureCount < 1 && !error?.response;

export const useGetRestaurant = ({ onSuccess,onError, restaurantName }) => {
  const { error, isLoading, status, data} = useQuery({
    queryFn: () => getRestaurant(restaurantName),
    retry: retryRestaurant,
    retryDelay: 600,
    queryKey: ["restaurant"],
    onSuccess,
    refetchOnWindowFocus: false,
  });

  return { error, isLoading, status, response: data };
};

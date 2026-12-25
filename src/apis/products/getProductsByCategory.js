import axios from "axios";
import { getCookie } from "../../utilities/manageCookies";
import { GET_PRODUCTS_URL } from "../URLs";
// import { useQuery } from "@tanstack/react-query";
import { useInfiniteQuery } from "@tanstack/react-query";
import { sendCategoryVisitLog } from "../categories/logCategory";

/**
 * Records each unique (category, session) view at most once per page lifetime,
 * to avoid double-counting when react-query refetches or pagination loads.
 */
const _loggedCategoryVisits = new Set();
function logCategoryOnce(categoryId) {
  if (!categoryId || categoryId === "all-items") return;
  const key = String(categoryId);
  if (_loggedCategoryVisits.has(key)) return;
  _loggedCategoryVisits.add(key);
  sendCategoryVisitLog(categoryId);
}

// const getProducts = async (categoryId, page) => {
//   try {
//     const url = GET_PRODUCTS_URL(categoryId, page);

//     const response = await axios.get(url);

//     return response;
//   } catch (error) {
//     throw error;
//   }
// };

// export const useGetProducts = ({ onSuccess, categoryId, page }) => {
//   const { error, isLoading, status, data, refetch } = useQuery({
//     queryFn: () => getProducts(categoryId, page),
//     queryKey: [`products-${categoryId}`, page],
//     onSuccess,
//     keepPreviousData: true,
//     retry:false
//   });
//   return { error, isLoading, status, response: data, refetch };
// };



const getProducts = async (categoryId, page = 0, menuMode) => {
  try {
    if (page === 0) {
      logCategoryOnce(categoryId);
    }
    const url = GET_PRODUCTS_URL(categoryId, page, menuMode);
    // The owner's own dashboard also lists hidden products; the server decides from the login.
    const token = getCookie("accessToken");
    const response = await axios.get(url, token ? { headers: { Authorization: `Bearer ${token}` } } : undefined);
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const useGetProducts = (categoryId, menuMode) => {
  // Ensure categoryId is always a serializable primitive value
  const serializableCategoryId = categoryId != null ? String(categoryId) : null;

  return useInfiniteQuery({
    queryKey: ['products', serializableCategoryId, menuMode || 'all'],
    queryFn: ({ pageParam = 0 }) => getProducts(serializableCategoryId, pageParam, menuMode),
    getNextPageParam: (lastPage, allPages) => {
      // Check if the number of products is less than 10 to determine if there's a next page
      if (lastPage.length < 10) {
        return undefined; // There are less than 10 items, so no next page
      }
      return allPages.length; // Returns the index for the next page, which is the length of the allPages array
    },
    keepPreviousData: true,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 0,
    enabled: !!serializableCategoryId
  });
};
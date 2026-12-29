import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { NOTFOUND } from "../../routes/URLs";
import { useGetRestaurant } from "../../apis/restaurants/getRestaurant";
import {
  addmenu,
  changelanuage,
} from "../../redux/restaurant/restaurantActions";
import { ThemeProvider } from "styled-components";
import Loading from "./loading";
import { initRestaurantPixel, shouldLoadRestaurantPixel } from "../../utilities/analytics/metaPixel";
import usePreviewData from "../../utilities/preview/usePreviewData";
import { isPreview } from "../../utilities/preview/previewMode";
import { configureOrderTracking } from "../../utilities/orderTracking";
import { brandFromRestaurant } from "../../components/BrandSplash/brand";
import {
  currentBrand,
  hideSplash,
  isSplashActive,
  markSplash,
  saveBrand,
  showSplashError,
  stylesReady,
} from "../../components/BrandSplash/splash";

// Lazy load themes — only the one needed for this restaurant will be downloaded
const themeLoaders = {
  1: () => import("../../pages/theme1"),
  2: () => import("../../pages/theme2"),
  3: () => import("../../pages/theme3"),
  4: () => import("../../pages/theme4"),
  5: () => import("../../pages/theme5"),
  6: () => import("../../pages/theme6"),
  7: () => import("../../pages/theme7"),
  8: () => import("../../pages/theme8"),
  9: () => import("../../pages/theme9"),
  10: () => import("../../pages/theme10"),
};
const Theme1 = lazy(themeLoaders[1]);
const Theme2 = lazy(themeLoaders[2]);
const Theme3 = lazy(themeLoaders[3]);
const Theme4 = lazy(themeLoaders[4]);
const Theme5 = lazy(themeLoaders[5]);
const Theme6 = lazy(themeLoaders[6]);
const Theme7 = lazy(themeLoaders[7]);
const Theme8 = lazy(themeLoaders[8]);
const Theme9 = lazy(themeLoaders[9]);
const Theme10 = lazy(themeLoaders[10]);
const Theme3NotSubscribed = lazy(() => import("../../pages/theme3/NotSubscribed"));

// Start downloading a theme as soon as its number is known (the server's splash
// says it before the restaurant request returns). The chunk is fetched once.
const prefetched = new Set();
const prefetchTheme = (id) => {
  const load = themeLoaders[Number(id)];
  if (!load || prefetched.has(Number(id))) return;
  prefetched.add(Number(id));
  load().catch(() => prefetched.delete(Number(id)));
};

const parseTheme = (theme) => {
  try {
    return typeof theme === "string" ? JSON.parse(theme || "{}") || {} : theme || {};
  } catch (e) {
    return {};
  }
};

// Tiny component inside Suspense — only renders after lazy chunk loads
function ThemeLoaded({ onReady }) {
  useEffect(() => { onReady(); }, []);
  return null;
}

export default function SubDomainTemplate({ restaurantName }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // The branded splash from index.html is on screen (store home page); otherwise the old loader.
  const [splashOn] = useState(() => {
    const on = isSplashActive();
    if (on) prefetchTheme(currentBrand()?.tpl);
    return on;
  });
  const { isLoading, response, error } = useGetRestaurant({
    restaurantName: restaurantName,
  });
  // Same object as response.data on normal visits; edited settings in Studio / preview links
  const data = usePreviewData(response?.data);

  useEffect(() => {
    if (!error) return;
    // An unknown store is "not found"; a network error or a server error keeps the
    // splash with "Try again" (the old loader has no such state, so it goes to not found).
    const status = error?.response?.status;
    if (splashOn && status !== 404 && showSplashError()) return;
    if (splashOn) hideSplash();
    navigate(NOTFOUND);
  }, [error, navigate, splashOn]);

  const restaurant = useSelector((state) => state.restaurant?.[restaurantName]);
  const [themeReady, setThemeReady] = useState(false);
  // The app's stylesheet may still be arriving (the server sends it without blocking the splash).
  const [cssReady, setCssReady] = useState(false);
  useEffect(() => {
    let live = true;
    stylesReady().then(() => live && setCssReady(true));
    return () => {
      live = false;
    };
  }, []);

  // Check if restaurant is valid (subscribed/activated)
  useEffect(() => {
    // Always prioritize response data if available
    if (!isLoading && response?.data) {
      // Check response data directly (supports both is_valid and IsValid)
      const responseIsValid = response.data.is_valid !== undefined 
        ? response.data.is_valid 
        : (response.data.IsValid !== undefined ? response.data.IsValid : true);
      
      console.log('SubDomainTemplate - Checking validity:', {
        'response.data.is_valid': response.data.is_valid,
        'response.data.IsValid': response.data.IsValid,
        'responseIsValid': responseIsValid
      });
      
      // Invalid restaurants are handled in the render (NotSubscribed page for all themes)
    }
    // Don't check Redux state - only use response data to avoid stale data issues
  }, [isLoading, response, navigate]);
  

  
  useEffect(() => {
    if (!isLoading && response?.data) {
      prefetchTheme(data?.template_id ?? response.data.template_id);
      // Next visit: this browser can paint the brand even before the server's splash arrives.
      if (!isPreview()) saveBrand(brandFromRestaurant(response.data));
      dispatch(addmenu(data));
      configureOrderTracking(response.data, restaurantName);
      document.title = response.data.name;
      // document.body.style.fontFamily = `"${response.data.font}", "Noto Kufi Arabic"`;

      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      // The logo's small copy (≤ 512 px) when the API sent one: a favicon needs no more.
      link.href = `https://storage.googleapis.com/menugic-images/${response.data.logoSmallURL || response.data.logoURL}`;


      dispatch(
        changelanuage({
          name: restaurantName,
          activeLanguage: data.default_language || data.languages.replace("&ar", "") || "en",
        })
      );

      // Restaurant Meta Pixel: only with the meta_pixel feature on, a valid id, and not in preview (DR-003)
      if (shouldLoadRestaurantPixel(response.data) && !isPreview()) {
        initRestaurantPixel(response.data.meta_pixel_id);
      }
    }
  }, [isLoading]);
  // Studio / preview link: push edited settings into the menu whenever they change
  const previewDefaultLang = useRef(null);
  useEffect(() => {
    if (!isPreview() || isLoading || !data) return;
    const defaultLang = data.default_language || data.languages?.replace("&ar", "") || "en";
    const keepLang = previewDefaultLang.current === defaultLang ? restaurant?.activeLanguage : null;
    previewDefaultLang.current = defaultLang;
    dispatch(addmenu(data));
    dispatch(changelanuage({ name: restaurantName, activeLanguage: keepLang || defaultLang }));
  }, [data, isLoading]);

  const onThemeReady = () => {
    markSplash("theme-ready");
    setThemeReady(true);
    if (splashOn) hideSplash();
  };

  // Don't render if restaurant is not valid
  // Only check response data to avoid stale Redux data
  const getIsValid = () => {
    if (!isLoading && response?.data) {
      const isValid = response.data.is_valid !== undefined 
        ? response.data.is_valid 
        : (response.data.IsValid !== undefined ? response.data.IsValid : true);
      return isValid;
    }
    // If still loading, don't block rendering
    return true;
  };
  
  const isValid = getIsValid();
  if (isValid === false || isValid === 0) {
    if (response?.data) {
      return (
        <ThemeProvider
          theme={{
            ...JSON.parse(data.theme || '{}'),
            font: data.font,
          }}
        >
          <Suspense fallback={null}>
            <Theme3NotSubscribed restaurant={data} />
            <ThemeLoaded onReady={hideSplash} />
          </Suspense>
        </ThemeProvider>
      );
    }
    return null;
  }

  // No fixed minimum any more: the menu shows as soon as its data, its stylesheet and its theme are in.
  const dataReady = restaurant?.categories && !isLoading && cssReady;

  return (
    <>
      {dataReady && <ThemeProvider
        theme={{
          ...JSON.parse(data.theme),
          font: data.font,
        }}
      >
        <Suspense fallback={null}>
          <ThemeLoaded onReady={onThemeReady} />
          {restaurant?.template_id == 1 && <Theme1 />}
          {restaurant?.template_id == 2 && <Theme2 />}
          {restaurant?.template_id == 3 && <Theme3 />}
          {restaurant?.template_id == 4 && <Theme4 />}
          {restaurant?.template_id == 5 && <Theme5 />}
          {restaurant?.template_id == 6 && <Theme6 />}
          {restaurant?.template_id == 7 && <Theme7 />}
          {restaurant?.template_id == 8 && <Theme8 />}
          {restaurant?.template_id == 9 && <Theme9 />}
          {restaurant?.template_id == 10 && <Theme10 />}
        </Suspense>
      </ThemeProvider>
      }
      {!splashOn && (
        <Loading
          restaurantName={restaurantName}
          theme={data ? parseTheme(data.theme) : undefined}
          viewLoading={dataReady && themeReady}
        />
      )}
    </>
  );

}

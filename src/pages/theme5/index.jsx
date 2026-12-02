import React, { useCallback, useEffect, useState } from "react";
import { AnnouncementBar } from "../../components/announcement";
import {
  BlurOverlay,
  Cart,
  CartBtn,
  Container,
  DetailsBtn,
  Location,
  MenuWrapper,
  CartCount,
  ParamProductContainer,
} from "./styles";
import Header from "./Header";
import { useParams, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Products from "./products";
import LocationPopup from "./popup/location";
import CartPopup from "./popup/cart";
import SideBar from "./Sidebar";
import ProductParam from "./ProductParam";
import Share from "./popup/share";
import FeedbackPopup from "../theme3/popup/feedback";
import ContactFormPopup from "../theme3/popup/contactForm";
import AboutUsPopup from "../theme4/popup/aboutUs";
import { InstallPrompt } from "./installPrompt";
import LandingPage from "./LandingPage";
import MultiBusinessLanding from "./MultiBusinessLanding";
import BackToParent from "../../components/BackToParent";
import MenuModeContext from "./MenuModeContext";
import { trackVisit, trackPageView, trackSearch } from "../../utilities/analyticsTracking";

export default function Theme5() {
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("productId");
  const categoryId = searchParams.get("categoryId");
  const { restaurantName: paramRestaurantName } = useParams();
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0];
  // Determine the restaurant name to use
  const restaurantName =
    subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
      ? subdomain
      : paramRestaurantName;

  const restaurant = useSelector((state) => state.restaurant?.[restaurantName]);
  const activeLanguage = useSelector(
    (state) => state.restaurant?.[restaurantName]?.activeLanguage || "en"
  );

  // Set document direction for RTL when Arabic
  useEffect(() => {
    document.documentElement.setAttribute("dir", activeLanguage === "ar" ? "rtl" : "ltr");
    return () => document.documentElement.removeAttribute("dir");
  }, [activeLanguage]);

  // Deep links bypass the landing page
  const hasDeepLink = !!(productId || categoryId);
  const [menuMode, setMenuMode] = useState(() => {
    if (hasDeepLink) return "dine_in";
    return null;
  });

  const handleModeSelect = (mode) => {
    setMenuMode(mode);
  };

  const [showPopup, setshowPopup] = useState(null);
  const [searchText, setSearchText] = useState("");

  // Track search queries (debounced)
  useEffect(() => {
    if (!searchText || searchText.length < 2 || !restaurant?.id) return;
    const timer = setTimeout(() => {
      trackSearch(restaurant.id, searchText);
    }, 1500);
    return () => clearTimeout(timer);
  }, [searchText, restaurant?.id]);

  const [showSidebar, setshowSidebar] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPopup, setShowInstallPopup] = useState(true);

  const showAllItemsCategory =
    (Number(restaurant?.template_id) === 2 || Number(restaurant?.template_id) === 5) &&
    (restaurant?.show_all_items_category === true ||
      restaurant?.show_all_items_category === 1 ||
      restaurant?.show_all_items_category === "1");
  const allItemsCategory = {
    id: "all-items",
    en_category: "All Items",
    ar_category: "كل الأصناف",
    isAllItems: true,
    priority: 999999,
    image_url: restaurant?.logoURL || restaurant?.cover_url || null,
  };
  // Sort categories by priority DESC, then id ASC to match display order
  const sortedCategories = [...(restaurant?.categories || [])].sort(
    (a, b) => (b.priority || 0) - (a.priority || 0) || (a.id || 0) - (b.id || 0)
  );
  const theme2Categories = showAllItemsCategory
    ? [allItemsCategory, ...sortedCategories]
    : sortedCategories;
  const [carouselPosition, setcarouselPosition] = useState(
    !categoryId
      ? 0
      : theme2Categories.findIndex((category) => category.id == categoryId)
  );
 

  const itemCount = useSelector((state) => {
    const items = state.cart[restaurantName] || []; // Access cart by restaurant name, default to empty array if not found
    return items.reduce((total, item) => total + item.quantity, 0); // Sum up all quantities in the restaurant's cart
  });
  const [activeCategory, setactiveCategory] = useState(
    categoryId ? categoryId : theme2Categories?.[0]?.id
  );

  const setactiveCategoryWithUrl = useCallback(
    (id) => {
      setactiveCategory(id);
      const next = new URLSearchParams(searchParams);
      if (id === "all-items") next.delete("categoryId");
      else next.set("categoryId", id);
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  const popupHandler = (type) => {
    if (type == null) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
    setshowPopup(type);
  };

  const handleClickOutside = () => {
    if (showPopup != null) {
      popupHandler(null)
    }
  }
  
  

  
    useEffect(() => {
      if (restaurant?.id) {
        const branchId = restaurant?.branches?.[0]?.id || null;
        trackVisit(restaurant.id, branchId);
        trackPageView(restaurant.id, branchId);
      }
    }, [restaurant?.id]);

    useEffect(() => {
      const popup = searchParams.get("popup");
      if (popup === "feedback" || popup === "contactForm") {
        popupHandler(popup);
        const next = new URLSearchParams(searchParams);
        next.delete("popup");
        setSearchParams(next, { replace: true });
      }
    }, []);

    useEffect(() => {
      const handleBeforeInstallPrompt = (event) => {
        event.preventDefault();
        setDeferredPrompt(event);
        setShowInstallPopup(true);
      };

      window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

      window.addEventListener('appinstalled', (event) => {
        console.log('🎉 Application installed successfully!');
      });
  
      return () => {
        window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      };
    }, []);
  
    const handleInstallClick = async () => {
      if (!deferredPrompt) return;
  
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
  
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted the install");
      } else {
        console.log("User dismissed the install");
      }
  
      setDeferredPrompt(null);
      setShowInstallPopup(false);
    };
  
  let features = {};
  try {
    features = JSON.parse(restaurant?.features || "{}");
  } catch (_) {
    features = {};
  }
  const sliderImages = restaurant?.sliderImages || [];
  const showMenuSlider =
    (restaurant?.show_slider_image === true ||
      restaurant?.show_slider_image === 1 ||
      restaurant?.show_slider_image === "1") &&
    sliderImages.length > 0;
  // Multi-business parent: show brand landing instead of menu
  const childRestaurants = restaurant?.children || [];
  if (childRestaurants.length > 0) {
    return (
      <>
      <AnnouncementBar restaurant={restaurant} activeLanguage={activeLanguage} />
      <MultiBusinessLanding
        restaurant={restaurant}
        restaurantName={restaurantName}
        activeLanguage={activeLanguage}
        children={childRestaurants}
      />
      </>
    );
  }

  // Parse accent color for BackToParent
  let accentColor = "#8b6f4e";
  try {
    const themeObj = typeof restaurant?.theme === "string" ? JSON.parse(restaurant.theme) : restaurant?.theme;
    if (themeObj?.mainColor) accentColor = themeObj.mainColor;
  } catch (_) {}

  // Show landing page if no mode chosen yet
  if (!menuMode) {
    return (
      <>
        <AnnouncementBar restaurant={restaurant} activeLanguage={activeLanguage} />
        <BackToParent parent={restaurant?.parent} activeLanguage={activeLanguage} accentColor={accentColor} />
        <LandingPage
          restaurant={restaurant}
          restaurantName={restaurantName}
          activeLanguage={activeLanguage}
          onSelect={handleModeSelect}
        />
      </>
    );
  }

  return (
    <MenuModeContext.Provider value={{ menuMode, setMenuMode: handleModeSelect }}>
      <AnnouncementBar restaurant={restaurant} activeLanguage={activeLanguage} />
      <BackToParent parent={restaurant?.parent} activeLanguage={activeLanguage} accentColor={accentColor} />
      <Container id="wrapper">
        <MenuWrapper onClick={handleClickOutside} >
          <BlurOverlay showPopup={showPopup} />
          <Header
            categories={theme2Categories}
            activeCategory={activeCategory}
            setactiveCategory={setactiveCategoryWithUrl}
            setSearchText={setSearchText}
            searchText={searchText}
            setshowSidebar={setshowSidebar}
            showSidebar={showSidebar}
            carouselPosition={carouselPosition}
            setcarouselPosition={setcarouselPosition}
            popupHandler={popupHandler}
            showMenuSlider={showMenuSlider}
            sliderImages={sliderImages}
            menuMode={menuMode}
            onModeChange={handleModeSelect}
          />
          <Products
            menu={restaurant.categories}
            activeCategory={activeCategory}
            showPopup={showPopup}
            searchText={searchText}
            setactiveCategory={setactiveCategoryWithUrl}
            setcarouselPosition={setcarouselPosition}
            carouselPosition={carouselPosition}
            categories={theme2Categories}
            menuMode={menuMode}
          />
        </MenuWrapper>
        <DetailsBtn onClick={() => {
          window.history.pushState({}, ""); // Add a history entry
          popupHandler("location")
        }}>
          <Location />
        </DetailsBtn>
        {features?.cart &&<CartBtn onClick={() => {
          window.history.pushState({}, ""); // Add a history entry
          popupHandler("cart")
        }}>
          <CartCount>{itemCount}</CartCount>
          <Cart />
        </CartBtn>}
        <LocationPopup
          restaurant={restaurant}
          showPopup={showPopup}
          popupHandler={popupHandler}
        />
        {features?.cart && <CartPopup
          restaurant={restaurant}
          showPopup={showPopup}
          popupHandler={popupHandler}
        />}
        <Share
          showPopup={showPopup}
          popupHandler={popupHandler}
          activeCategory={activeCategory}
        />
        <FeedbackPopup
          restaurant={restaurant}
          showPopup={showPopup}
          popupHandler={popupHandler}
        />
        <ContactFormPopup
          restaurant={restaurant}
          showPopup={showPopup}
          popupHandler={popupHandler}
        />
        <AboutUsPopup
          restaurant={restaurant}
          showPopup={showPopup}
          popupHandler={popupHandler}
        />
        <SideBar
          categories={theme2Categories}
          activeCategory={activeCategory}
          setactiveCategory={setactiveCategoryWithUrl}
          setshowSidebar={setshowSidebar}
          showSidebar={showSidebar}
          setcarouselPosition={setcarouselPosition}
        />
        {productId &&<ProductParam productId={productId} searchParams={searchParams} setSearchParams={setSearchParams} />}
        {features?.install_app && <InstallPrompt showInstallPopup={showInstallPopup} onInstall={handleInstallClick} restaurantName={restaurantName} onDismiss={() => setShowInstallPopup(false)} />}
      </Container>
    </MenuModeContext.Provider>
  );
}

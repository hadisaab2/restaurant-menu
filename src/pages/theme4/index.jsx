import React, { useEffect, useRef, useState } from "react";
import { AnnouncementBar } from "../../components/announcement";
import {
  BlurOverlay,
  Container,
  MenuWrapper,
  ParamProductContainer,
} from "./styles";
import Header from "./Header";
import { useParams, useSearchParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { changelanuage } from "../../redux/restaurant/restaurantActions";
import Products from "./products";
import LocationPopup from "./popup/location";
import CartPopup from "./popup/cart";
import FeedbackPopup from "./popup/feedback";
import ContactPopup from "./popup/contact";
import ContactFormPopup from "./popup/contactForm";
import AboutUsPopup from "./popup/aboutUs";
import SideBar from "./Sidebar";
import ProductParam from "./ProductParam";
import Share from "./popup/share";
import { InstallPrompt } from "./installPrompt";
import CategoriesGrid from "./CategoriesGrid";
import CategoryHeader from "./CategoryHeader";
import HomePage from "./HomePage";
import ShopPage from "./ShopPage";
import NavigationBar from "./NavigationBar";
import BottomTabBar from "./BottomTabBar";
import CartAnimation from "./CartAnimation";
import { trackVisit, trackPageView } from "../../utilities/analyticsTracking";
import BackToParent from "../../components/BackToParent";

export default function Theme3() {
  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("productId"); // Get productId from URL
  const categoryId = searchParams.get("categoryId"); // Get productId from URL
  const page = searchParams.get("page");
  const [isProductDetailsOpen, setIsProductDetailsOpen] = useState(false);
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
  const dispatch = useDispatch();

  // Set document direction for RTL when Arabic
  useEffect(() => {
    document.documentElement.setAttribute("dir", activeLanguage === "ar" ? "rtl" : "ltr");
    return () => document.documentElement.removeAttribute("dir");
  }, [activeLanguage]);
  const showAllItemsCategory =
    Number(restaurant?.template_id) === 4 &&
    (restaurant?.show_all_items_category === true ||
      restaurant?.show_all_items_category === 1 ||
      restaurant?.show_all_items_category === "1");
  const allItemsCategory = {
    id: "all-items",
    en_category: "All Items",
    ar_category: "كل الأصناف",
    isAllItems: true,
    priority: 999999,
  };
  // Sort categories by priority DESC, then id ASC
  const sortedCategories = [...(restaurant?.categories || [])].sort(
    (a, b) => (b.priority || 0) - (a.priority || 0) || (a.id || 0) - (b.id || 0)
  );
  const theme3Categories = showAllItemsCategory
    ? [allItemsCategory, ...sortedCategories]
    : sortedCategories;

  // Theme4: category display mode (classic = categories grid then products; shop = one page with pills + products)
  const theme = restaurant?.theme
    ? typeof restaurant.theme === "string"
      ? JSON.parse(restaurant.theme)
      : restaurant.theme
    : {};
  const categoryDisplayMode = theme.categoryDisplayMode || "classic";
  const isShopMode = Number(restaurant?.template_id) === 4 && categoryDisplayMode === "shop";
  const shopCategories = isShopMode ? [allItemsCategory, ...sortedCategories] : theme3Categories;

  const handleLanguage = (lang) => {
    dispatch(changelanuage({ name: restaurantName, activeLanguage: lang }));
  };

  // Navigation handlers
  const handleProductsClick = () => {
    if (viewMode === "home") {
      handleExploreClick();
    } else if (viewMode === "products") {
      handleBackToCategories();
    } else {
      // Already in categories view
      setViewMode("categories");
    }
  };

  const handleSocialMediaClick = () => {
    // Scroll to social media section on home page, or go to home if not there
    if (viewMode !== "home") {
      handleBackToHome();
      // Wait for home to render, then scroll
      setTimeout(() => {
        const socialSection = document.getElementById("social-media-section");
        if (socialSection) {
          socialSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const socialSection = document.getElementById("social-media-section");
      if (socialSection) {
        socialSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleBranchesClick = () => {
    window.history.pushState({}, "");
    popupHandler("location");
  };

  const handleFeedbackClick = () => {
    window.history.pushState({}, "");
    popupHandler("feedback");
  };

  const handleContactClick = () => {
    window.history.pushState({}, "");
    popupHandler("contactForm");
  };

  const handleAboutClick = () => {
    window.history.pushState({}, "");
    popupHandler("about");
  };

  const handleOrderClick = () => {
    // Open cart popup
    if (features?.cart) {
      popupHandler("cart");
    }
  };

  const [showPopup, setshowPopup] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [showSidebar, setshowSidebar] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPopup, setShowInstallPopup] = useState(true);

  const initialCarouselIndex = (() => {
    if (!categoryId) return 0;
    const index = theme3Categories.findIndex((category) => category.id == categoryId);
    return index >= 0 ? index : 0;
  })();
  const [carouselPosition, setcarouselPosition] = useState(initialCarouselIndex);
 
  // State to track if we're viewing home, categories, or products
  const [viewMode, setViewMode] = useState(categoryId ? "products" : "home");
  const prevViewModeRef = useRef(viewMode);
  const prevPopupRef = useRef(showPopup);
  const prevSidebarRef = useRef(showSidebar);
  const [cartAnimationTrigger, setCartAnimationTrigger] = useState(0);
  const [cartAnimationSource, setCartAnimationSource] = useState(null);
  const onAddToCart = (element) => {
    setCartAnimationTrigger((t) => t + 1);
    setCartAnimationSource(element);
  };

  const itemCount = useSelector((state) => {
    const items = state.cart[restaurantName] || []; // Access cart by restaurant name, default to empty array if not found
    return items.reduce((total, item) => total + item.quantity, 0); // Sum up all quantities in the restaurant's cart
  });
  const [activeCategory, setactiveCategory] = useState(
    categoryId ? categoryId : null
  );

  // Handle explore click - switch from home to categories view (or shop page in shop mode)
  const handleExploreClick = (categoryId = null) => {
    if (categoryId) {
      handleCategoryClick(categoryId);
    } else {
      if (isShopMode) {
        setViewMode("products");
        setactiveCategory("all-items");
        setSearchText("");
        const newParams = new URLSearchParams(searchParams);
        newParams.set("categoryId", "all-items");
        setSearchParams(newParams);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setViewMode("categories");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  // Handle category click - switch to products view
  const handleCategoryClick = (categoryId) => {
    setactiveCategory(categoryId);
    setViewMode("products");
    setSearchText("");
    // Update URL with categoryId
    const newParams = new URLSearchParams(searchParams);
    newParams.set("categoryId", categoryId);
    setSearchParams(newParams);
  };

  // Handle back button - return to categories view (or home in shop mode)
  const handleBackToCategories = () => {
    if (isShopMode) {
      handleBackToHome();
      return;
    }
    setViewMode("categories");
    setactiveCategory(null);
    setSearchText("");
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("categoryId");
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle back to home
  const handleBackToHome = () => {
    setViewMode("home");
    setactiveCategory(null);
    setSearchText("");
    // Clear all URL params
    setSearchParams({});
  };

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
      // Log PWA requirements
      console.log('🔍 PWA Debug Info:');
      console.log('- Protocol:', window.location.protocol);
      console.log('- Host:', window.location.hostname);
      console.log('- Navigator:', navigator.userAgent);

      const handleBeforeInstallPrompt = (event) => {
        event.preventDefault();
        console.log('✅ Install prompt event captured!');
        setDeferredPrompt(event);
        setShowInstallPopup(true);
      };
  
      window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  
      // Check if app is already installed
      window.addEventListener('appinstalled', (event) => {
        console.log('🎉 Application installed successfully!');
      });
  
      return () => {
        window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      };
    }, []);

    // Track visit when restaurant is loaded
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

  let features=JSON.parse(restaurant?.features || "{}")

  // Handle URL categoryId changes
  useEffect(() => {
    if (categoryId) {
      setactiveCategory(categoryId);
      setViewMode("products");
    }
    // Don't automatically change viewMode when categoryId is removed
    // Let handleBackToCategories control the viewMode change
  }, [categoryId]);

  // Shop mode: "categories" view is not used; redirect to products (shop page) with all-items
  useEffect(() => {
    if (isShopMode && viewMode === "categories") {
      setViewMode("products");
      setactiveCategory("all-items");
      setSearchText("");
      const newParams = new URLSearchParams(searchParams);
      newParams.set("categoryId", "all-items");
      setSearchParams(newParams);
    }
  }, [isShopMode, viewMode]);

  // Close popups when navigating (productId or categoryId changes)
  useEffect(() => {
    if ((productId || categoryId) && showPopup && (showPopup === "feedback" || showPopup === "contactForm")) {
      popupHandler(null);
    }
  }, [productId, categoryId]);

  // Scroll to top when switching to categories view
  useEffect(() => {
    if (viewMode === "categories") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [viewMode]);

  // Add history entries for view modes/popup states that don't change the URL,
  // so the phone back button can step back inside the app.
  useEffect(() => {
    const prevView = prevViewModeRef.current;
    if (prevView !== viewMode) {
      if (
        viewMode === "categories" &&
        !categoryId &&
        !productId &&
        !page
      ) {
        window.history.pushState({ viewMode: "categories" }, "", window.location.href);
      }
      prevViewModeRef.current = viewMode;
    }
  }, [viewMode, categoryId, productId, page]);

  useEffect(() => {
    const prevPopup = prevPopupRef.current;
    if (prevPopup !== showPopup) {
      if (showPopup) {
        window.history.pushState({ popup: showPopup }, "", window.location.href);
      }
      prevPopupRef.current = showPopup;
    }
  }, [showPopup]);

  useEffect(() => {
    const prevSidebar = prevSidebarRef.current;
    if (prevSidebar !== showSidebar) {
      if (showSidebar) {
        // Close any opened popup when opening sidebar
        popupHandler(null);
        window.history.pushState({ sidebar: true }, "", window.location.href);
      }
      prevSidebarRef.current = showSidebar;
    }
  }, [showSidebar]);

  // Check if product details are open by checking URL directly
  // This handles both direct URL access and clicking from product list
  useEffect(() => {
    const checkProductDetails = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const hasProductId = urlParams.get("productId") !== null;
      setIsProductDetailsOpen(hasProductId);
    };
    
    // Check immediately
    checkProductDetails();
    
    // Listen for URL changes (including pushState and replaceState)
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;
    
    window.history.pushState = function(...args) {
      originalPushState.apply(window.history, args);
      setTimeout(checkProductDetails, 0);
    };
    
    window.history.replaceState = function(...args) {
      originalReplaceState.apply(window.history, args);
      setTimeout(checkProductDetails, 0);
    };
    
    // Also check on popstate (back/forward navigation)
    window.addEventListener("popstate", checkProductDetails);
    
    return () => {
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      window.removeEventListener("popstate", checkProductDetails);
    };
  }, [searchParams]);

  useEffect(() => {
    const handlePopState = (event) => {
      const urlParams = new URLSearchParams(window.location.search);
      const hasProductId = urlParams.get("productId");
      const hasCategoryId = urlParams.get("categoryId");
      const hasPage = urlParams.get("page");

      if (showSidebar) {
        setshowSidebar(false);
        return;
      }

      if (showPopup) {
        popupHandler(null);
        return;
      }

      if (hasProductId || hasPage || hasCategoryId) {
        return;
      }

      const nextViewMode = event?.state?.viewMode === "categories" ? "categories" : "home";
      setViewMode(nextViewMode);
      setactiveCategory(null);
      setSearchText("");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [showPopup]);

  // Parse accent color for BackToParent
  let accentColor = "#8b6f4e";
  try {
    const themeObj = typeof restaurant?.theme === "string" ? JSON.parse(restaurant.theme) : restaurant?.theme;
    if (themeObj?.mainColor || themeObj?.maincolor) accentColor = themeObj.mainColor || themeObj.maincolor;
  } catch (_) {}

  return (
    <>
    <AnnouncementBar restaurant={restaurant} activeLanguage={activeLanguage} />
    <BackToParent parent={restaurant?.parent} activeLanguage={activeLanguage} accentColor={accentColor} />
    <Container id="wrapper">
      {/* Navigation Bar - Hidden when product details or About Us popup is open */}
      <NavigationBar
        onProductsClick={handleProductsClick}
        onSocialMediaClick={handleSocialMediaClick}
        onBranchesClick={handleBranchesClick}
        onContactFormClick={handleContactClick}
        onFeedbackClick={handleFeedbackClick}
        onOrderClick={handleOrderClick}
        onHomeClick={handleBackToHome}
        onCategoryClick={handleCategoryClick}
        onContactClick={handleContactClick}
        categories={theme3Categories}
        activeCategory={activeCategory}
        setshowSidebar={setshowSidebar}
        showSidebar={showSidebar}
        popupHandler={popupHandler}
        isProductDetailsOpen={isProductDetailsOpen || showPopup === "about"}
        onAboutClick={restaurant?.show_about_us !== false ? handleAboutClick : undefined}
      />
      
      <MenuWrapper onClick={handleClickOutside} >
        <BlurOverlay showPopup={showPopup} />

        {viewMode === "home" && (
          <HomePage
            onExploreClick={handleExploreClick}
            setSearchParams={setSearchParams}
            searchParams={searchParams}
            categories={theme3Categories}
          />
        )}

        {/* Show HeaderTop only (logo and menu) - not in shop mode */}
        {viewMode === "categories" && !isShopMode && (
          <Header
            categories={theme3Categories}
            activeCategory={activeCategory}
            setactiveCategory={setactiveCategory}
            setSearchText={setSearchText}
            searchText={searchText}
            setshowSidebar={setshowSidebar}
            showSidebar={showSidebar}
            carouselPosition={carouselPosition}
            setcarouselPosition={setcarouselPosition}
            popupHandler={popupHandler}
          />
        )}

        {/* Show Category Header when viewing products (classic mode only), but not when viewing a product directly */}
        {viewMode === "products" && activeCategory && !productId && !isShopMode && (
          <CategoryHeader
            categoryId={activeCategory}
            categories={theme3Categories}
            onBack={handleBackToCategories}
            searchText={searchText}
            setSearchText={setSearchText}
            popupHandler={popupHandler}
            setshowSidebar={setshowSidebar}
            showSidebar={showSidebar}
          />
        )}

        {/* Show Categories Grid initially (classic mode only) */}
        {viewMode === "categories" && !isShopMode && (
          <CategoriesGrid
            categories={
              searchText
                ? theme3Categories.filter((cat) =>
                    activeLanguage === "en"
                      ? cat.en_category.toLowerCase().includes(searchText.toLowerCase())
                      : cat.ar_category.toLowerCase().includes(searchText.toLowerCase())
                  )
                : theme3Categories
            }
            onCategoryClick={handleCategoryClick}
          />
        )}

        {/* Show Shop page (categories + products on one page) when shop mode */}
        {viewMode === "products" && isShopMode && (
          <ShopPage
            categories={shopCategories}
            activeCategory={activeCategory || "all-items"}
            setactiveCategory={setactiveCategory}
            searchText={searchText}
            setSearchText={setSearchText}
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            menu={restaurant?.categories || []}
            showPopup={showPopup}
            setcarouselPosition={setcarouselPosition}
            carouselPosition={carouselPosition}
            onAddToCart={onAddToCart}
          />
        )}

        {/* Show Products (classic) when a category is selected */}
        {viewMode === "products" && activeCategory && !isShopMode && (
          <Products
            menu={restaurant?.categories || []}
            activeCategory={activeCategory}
            showPopup={showPopup}
            searchText={searchText}
            setactiveCategory={setactiveCategory}
            setcarouselPosition={setcarouselPosition}
            carouselPosition={carouselPosition}
            categories={theme3Categories}
            onAddToCart={onAddToCart}
          />
        )}
      </MenuWrapper>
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
      <ContactPopup
        restaurant={restaurant}
        showPopup={showPopup}
        popupHandler={popupHandler}
      />
      <FeedbackPopup
        restaurant={restaurant}
        showPopup={showPopup}
        popupHandler={popupHandler}
        isPage={false}
      />
      <ContactFormPopup
        restaurant={restaurant}
        showPopup={showPopup}
        popupHandler={popupHandler}
        isPage={false}
      />
      <AboutUsPopup showPopup={showPopup} popupHandler={popupHandler} />
      <SideBar
        categories={theme3Categories}
        activeCategory={activeCategory}
        setactiveCategory={setactiveCategory}
        setshowSidebar={setshowSidebar}
        showSidebar={showSidebar}
        setcarouselPosition={setcarouselPosition}
        onHomeClick={handleBackToHome}
        onCategoryClick={handleCategoryClick}
        onFeedbackClick={handleFeedbackClick}
        onContactClick={handleContactClick}
        onBranchesClick={() => {
          window.history.pushState({}, "");
          popupHandler("location");
        }}
        branches={restaurant?.branches || []}
      />
      {productId &&<ProductParam productId={productId} searchParams={searchParams} setSearchParams={setSearchParams} />}
      {features?.install_app && <InstallPrompt showInstallPopup={showInstallPopup} onInstall={handleInstallClick} restaurantName={restaurantName} onDismiss={() => setShowInstallPopup(false)} />}
      
      {/* Bottom Tab Bar - Hidden when product details or About Us popup is open */}
      <BottomTabBar
        isProductDetailsOpen={isProductDetailsOpen || showPopup === "about"}
        activeView={viewMode}
        showPopup={showPopup}
        onHomeClick={handleBackToHome}
        onCategoriesClick={() => {
          if (viewMode === "products") {
            handleBackToCategories();
          } else {
            setViewMode("categories");
            setactiveCategory(null);
            const newParams = new URLSearchParams(searchParams);
            newParams.delete("categoryId");
            setSearchParams(newParams);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onCartClick={() => {
          if (features?.cart) {
            popupHandler("cart");
          }
        }}
        onBranchesClick={() => {
          window.history.pushState({}, "");
          popupHandler("location");
        }}
        onContactClick={handleContactClick}
        onFeedbackClick={handleFeedbackClick}
        restaurantName={restaurantName}
        branches={restaurant?.branches || []}
      />

      {/* Cart Animation */}
      <CartAnimation
        trigger={cartAnimationTrigger}
        sourceElement={cartAnimationSource}
        onComplete={() => {
          setCartAnimationSource(null);
        }}
      />

    </Container>
    </>
  );
}

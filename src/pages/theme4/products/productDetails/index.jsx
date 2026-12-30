import React, { useEffect, useState, useRef } from "react";
import { isProductComingSoon, comingSoonText } from "../../../../utilities/comingSoon";
import {
  AddToCart,
  BackBtn,
  BackIcon,
  Backdrop,
  ButtonWrapper,
  Category,
  FakeContainer,
  Image,
  ImagesContainer,
  ItemCategory,
  ItemDescription,
  ItemInfo,
  ItemInfoWrapper,
  ItemName,
  ItemPrice,
  TitlePriceRow,
  Minus,
  Plus,
  Quantity,
  QuantityWrapper,
  Wrapper,
  Carousel,
  ImageWrapper,
  CarouselItem,
  CarouselBack,
  CarouselForward,
  LoaderWrapper,
  Loader,
  CopyButton,
  InfoContainer,
  InstructionLabel,
  Instruction,
  InstructionContainer,
  QuantityPrice,
  DiscountPrice,
  PriceContainer,
  ProductHeader,
  ProductHeaderTitle,
  OutOfStockNotice,
  SwiperWrapper,
  MagnifyBtn,
  ZoomOverlay,
  ZoomCloseBtn,
  ZoomImage,
} from "./styles";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/pagination";
import { IoClose } from "react-icons/io5";
import { MdZoomIn } from "react-icons/md";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../../redux/cart/cartActions";
import { trackAddToCart, trackItemView } from "../../../../utilities/analyticsTracking";
import CarouselLoader from "./carouselLoader";
import ProductForm from "./Form";
import ProductOptionsPicker from "../../../../product-options/ProductOptionsPicker";
import MacrosStrip from "../../../../product-macros/MacrosStrip";
import { emptySelection } from "../../../../product-options/schema";
import { FaRegCopy } from "react-icons/fa";
import { TiTick } from "react-icons/ti";

import { translateForm } from "../../../../utilities/translate";
import { useLogProduct } from "../../../../apis/products/logProduct";
import { convertPrice } from "../../../../utilities/convertPrice";
import { popupPrice, fromLabel } from "../../priceDisplay";
import { getImageUrl } from "../../../../utilities/imageUrl";
import { toast } from "react-toastify";
import { getCurrencySymbol } from "../../../../utilities/getCurrencySymbol";
import { safeHtml } from "../../../../utilities/safeHtml";

const _ = require('lodash');

export default function ProductDetails({
  activePlate,
  setactivePlate,
  menu,
  plates,
  productPositions,
  categories,
  activeCategoryId,
  setSearchParams,
  searchParams
}) {
  const { restaurantName: paramRestaurantName } = useParams();

  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0];

  // Determine the restaurant name to use
  const restaurantName =
    subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
      ? subdomain
      : paramRestaurantName;

  const restaurant = useSelector((state) => state.restaurant?.[restaurantName]);
  const activeCategory = categories.find((category) => category.id == activeCategoryId)


  const { response } = useLogProduct({
    productId: plates[activePlate]?.id,
  });


  useEffect(() => {
    let formJson = null;
    //if product have a form than we'll take the form of it else we take form of category
    if (!_.isEmpty(plates[activePlate]?.form_json)) {//la etjanab json.parse la undefined
      if (!_.isEmpty(JSON.parse(plates[activePlate]?.form_json))) {
        formJson = plates[activePlate]?.form_json
      } else {
        formJson = activeCategory?.form_json
      }
    }
    if (!_.isEmpty(formJson)) {
      const parsed = JSON.parse(formJson);
      setFormSchema(parsed);
      if (parsed?.version === 2 && parsed?.sizes?.length > 0) {
        const bp = parseFloat(plates[activePlate]?.en_price) || 0;
        const match = parsed.sizes.find(
          (s) => s.priceMode === "absolute" && Number(s.priceModifier) === bp
        );
        setFormData(() => ({ ...emptySelection(), sizeId: match ? match.id : parsed.sizes[0].id }));
      }
    } else {
      setFormSchema({});
    }



  }, [restaurant.activeLanguage]);

  // Track product view when product details open
  useEffect(() => {
    if (plates[activePlate]?.id && restaurant?.id) {
      const branchId = restaurant?.branches?.[0]?.id || null;
      trackItemView(
        restaurant.id,
        plates[activePlate].id,
        plates[activePlate].category_id,
        branchId
      );
    }
  }, [activePlate, plates, restaurant?.id]);

  const [formSchema, setFormSchema] = useState({});
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomTranslate, setZoomTranslate] = useState({ x: 0, y: 0 });
  const [zoomDragging, setZoomDragging] = useState(false);
  const zoomLastTouch = useRef(null);
  const zoomLastDist = useRef(null);

  const getZoomImageUrl = () => {
    const img = images[carouselIndex];
    if (!img) return restaurantLogoUrl || "";
    return img.url
      ? getImageUrl(img.url)
      : restaurantLogoUrl || "";
  };

  const handleZoomTouchStart = (e) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      zoomLastDist.current = Math.hypot(dx, dy);
    } else if (e.touches.length === 1) {
      setZoomDragging(true);
      zoomLastTouch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleZoomTouchMove = (e) => {
    if (e.touches.length === 2 && zoomLastDist.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const delta = dist / zoomLastDist.current;
      setZoomScale((prev) => Math.min(Math.max(prev * delta, 1), 5));
      zoomLastDist.current = dist;
    } else if (e.touches.length === 1 && zoomDragging && zoomScale > 1) {
      const touch = e.touches[0];
      const dx = touch.clientX - zoomLastTouch.current.x;
      const dy = touch.clientY - zoomLastTouch.current.y;
      setZoomTranslate((prev) => ({ x: prev.x + dx / zoomScale, y: prev.y + dy / zoomScale }));
      zoomLastTouch.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleZoomTouchEnd = () => {
    setZoomDragging(false);
    zoomLastDist.current = null;
    zoomLastTouch.current = null;
  };

  const openZoom = (e) => {
    e.stopPropagation();
    setZoomScale(1);
    setZoomTranslate({ x: 0, y: 0 });
    setZoomOpen(true);
  };

  const closeZoom = () => {
    setZoomOpen(false);
  };

  const [formData, setFormData] = useState({});

  const [formErrors, setFormErrors] = useState({});

  const dispatch = useDispatch();

  const [quantity, setQuantity] = useState(1);
  const [carouselSwiped, setCarouselSwiped] = useState(false);

  let finalDiscount;

  if (parseFloat(activeCategory.discount) === 0.00) {
    finalDiscount = parseFloat(plates[activePlate].discount);
  } else {
    finalDiscount = parseFloat(activeCategory.discount);
  }

  const enPrice = plates[activePlate]?.en_price || "0";
  const basePrice = enPrice.includes(".") ? parseFloat(enPrice).toFixed(2) : parseFloat(enPrice).toFixed(0);
  const [totalPrice, setTotalPrice] = useState(basePrice); // Example base price
  const [instruction, setInstruction] = useState("");

  const handlePriceChange = (newPrice) => {
    setTotalPrice(newPrice);
  };
  // Header price: the live total, else "from" the lowest real option, else none (never "0$").
  const headerPrice = popupPrice(totalPrice, plates[activePlate], activeCategory, categories);

  const [CloseAnimation, setCloseAnimation] = useState(true);
  const [carouselIndex, setcarouselIndex] = useState(0);
  const CLOSE_ANIMATION_MS = 450;
  const isClosingRef = useRef(false);
  
  // Prevent body scroll when popup is open
  useEffect(() => {
    if (CloseAnimation) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [CloseAnimation]);
  
  const closeDetails = () => {
    if (isClosingRef.current) return; // Prevent multiple close calls
    isClosingRef.current = true;
    
    setCloseAnimation(false);
    // Set activePlate to null immediately to prevent reopening
    setactivePlate(null);
    
    setTimeout(() => {
      document.body.style.overflow = "auto";
      isClosingRef.current = false; // Reset after animation
    }, CLOSE_ANIMATION_MS);
  };
  
  const handleBack = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isClosingRef.current) return; // Prevent multiple close calls
    isClosingRef.current = true;
    
    // Set activePlate to null FIRST to prevent any component from reopening
    setactivePlate(null);
    
    // Close the popup animation
    setCloseAnimation(false);
    
    // Create a new URLSearchParams object to ensure React detects the change
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("productId");
    
    // Ensure we stay on the products page by keeping categoryId in URL
    if (activeCategoryId && !newParams.get("categoryId")) {
      newParams.set("categoryId", activeCategoryId);
    }
    
    // Update URL first using replaceState (synchronously)
    window.history.replaceState({}, "", `?${newParams.toString()}`);
    
    // Then update React state - this ensures URL is updated before state
    setSearchParams(newParams);
    
    setTimeout(() => {
      document.body.style.overflow = "auto";
      isClosingRef.current = false; // Reset after animation
    }, CLOSE_ANIMATION_MS);
  };
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const fullUrl = window.location.href; // Copies full URL including pathname and search params
    navigator.clipboard.writeText(fullUrl)
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 4000);

  }
  const handleright = () => {
    setCarouselSwiped(true);
    setcarouselIndex(carouselIndex + 1);
  };
  const handleleft = () => {
    setCarouselSwiped(true);
    setcarouselIndex(carouselIndex - 1);
  };

  const divRef = useRef(null);
  const swiperRef = useRef(null);
  const [startX, setStartX] = useState(null);

  const handleTouchStart = (event) => {
    setStartX(event.touches[0].clientX);
  };

  const handleTouchMove = (event) => {
    if (startX) {
      const currentX = event.touches[0].clientX;
      const deltaX = currentX - startX;

      if (deltaX > 5) {
        if (carouselIndex !== 0) handleleft();
      } else if (deltaX < -5) {
        if ((plates[activePlate]?.images?.length ?? 0) > carouselIndex + 1)
          handleright();
      }

      setStartX(null);
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      // Set activePlate to null immediately to prevent reopening
      setactivePlate(null);
      
      // Revert to the products list (selected category) when browser back is pressed
      // Create a new URLSearchParams object to ensure React detects the change
      const newParams = new URLSearchParams(searchParams);
      newParams.delete("productId");
      
      // Keep categoryId to stay on products page
      if (activeCategoryId && !newParams.get("categoryId")) {
        newParams.set("categoryId", activeCategoryId);
      }
      
      setSearchParams(newParams);
      
      // Close the popup animation
      setCloseAnimation(false);
      setTimeout(() => {
        document.body.style.overflow = "auto";
      }, CLOSE_ANIMATION_MS);
    };

    // Add event listener for popstate
    window.addEventListener("popstate", handlePopState);

    // Cleanup event listener
    return () => window.removeEventListener("popstate", handlePopState);
  }, [activeCategoryId, searchParams, setSearchParams, setactivePlate, CLOSE_ANIMATION_MS]);

  const isV2Options = formSchema?.version === 2 && Array.isArray(formSchema?.sizes);

  function getRequiredKeys(formSchema) {
    return formSchema.components
      .filter(component => component.validate?.required)
      .map(component => component.key);
  }

  function validateFormData(formSchema, formData) {
    const errors = {};
    const requiredKeys = getRequiredKeys(formSchema);

    requiredKeys.forEach(key => {
      if (
        !(key in formData) ||
        formData[key]?.length === 0 ||
        JSON.stringify(formData[key]) === '{}'
      ) {
        errors[key] = 'This field is required.';
      }
    });

    return errors;
  }


  const handleAddToCart = () => {
    if (isComingSoon) return;
    if (isV2Options) {
      const errors = {};
      if (formSchema.sizes?.length > 0 && !formData?.sizeId) {
        errors.size = 'Please select a size.';
      }
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }
    } else if (JSON.stringify(formSchema) !== "{}") {
      const errors = validateFormData(formSchema, formData);

      if (Object.keys(errors).length > 0) {
        setFormErrors(errors); // update state with errors
        return; // block add to cart
      }
    }


    let discountedPrice = (totalPrice * (1 - parseFloat(finalDiscount) / 100))
    closeDetails();
    dispatch(
      addToCart(restaurantName, plates[activePlate], quantity, formData, discountedPrice, instruction)
    );
    
    // Track add to cart
    if (restaurant?.id && plates[activePlate]?.id) {
      const branchId = restaurant?.branches?.[0]?.id || null;
      trackAddToCart(
        restaurant.id,
        plates[activePlate].id,
        plates[activePlate].category_id,
        quantity,
        branchId
      );
    }
    
    toast.success(
      restaurant?.activeLanguage === "en"
        ? "Added to cart"
        : "تمت الإضافة إلى السلة"
    );
    setQuantity(1);
    setFormErrors({})
  };

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleFormChange = (submission) => {
    console.log(submission.data);

    setFormData(submission.data);
  };
  // Get restaurant logo URL for fallback
  const restaurantLogoUrl = restaurant?.logoURL
    ? getImageUrl(restaurant.logoURL)
    : null;

  // this code is to put the image cover at the beggining of the array
  let images = [...(plates[activePlate]?.images ?? [])];
  
  // If no images available, create a fallback image object with restaurant logo
  if (images.length === 0 && restaurantLogoUrl) {
    images = [{
      id: 'fallback-logo',
      url: restaurant.logoURL,
      isFallback: true
    }];
  }
  
  // Find the index of the image that should be first
  const index = images.findIndex((image) => image.id === plates[activePlate]?.new_cover_id);

  // If the image is found and it's not already the first element, move it to the front
  if (index > 0) {
    const [imageToBeFirst] = images.splice(index, 1); // Remove the image from its current position
    images.unshift(imageToBeFirst); // Add it to the beginning of the array
  }

  const [loadedIndices, setLoadedIndices] = useState({});

  const handleImageLoad = (index) => {
    setLoadedIndices((prev) => ({
      ...prev,
      [index]: true,
    }));
  };


  const rawDescription =
    restaurant?.activeLanguage === "en"
      ? plates[activePlate]?.en_description
      : plates[activePlate]?.ar_description;
  
  // Remove <br> tags from description
  const description = rawDescription 
    ? rawDescription.replace(/<br\s*\/?>/gi, '')
    : '';

  const currencySymbol = getCurrencySymbol(restaurant?.currency);

  let features = JSON.parse(restaurant.features)
  const isOutOfStock =
    Boolean(plates[activePlate]?.out_of_stock) ||
    Number(plates[activePlate]?.out_of_stock) === 1;
  // Coming soon (product or its category) wins over out of stock.
  const isComingSoon = isProductComingSoon(plates[activePlate], categories || restaurant?.categories);





  // Get category name from activeCategory
  const categoryName = activeCategory
    ? (restaurant?.activeLanguage === "en"
        ? activeCategory.en_category
        : activeCategory.ar_category)
    : "";

  const carouselStyle = restaurant?.product_details_carousel_style || "normal";

  return (
    <>
      <Backdrop 
        CloseAnimation={CloseAnimation}
        onClick={handleBack}
      />
      <Wrapper
        // x={productPositions[activePlate]?.x}
        // y={productPositions[activePlate]?.y}
        // width={productPositions[activePlate]?.width}
        CloseAnimation={CloseAnimation}
      >
        <ProductHeader CloseAnimation={CloseAnimation}>
          <BackBtn onClick={handleBack} CloseAnimation={CloseAnimation}>
            <BackIcon />
          </BackBtn>
          <ProductHeaderTitle activeLanguage={restaurant?.activeLanguage}>
            {categoryName}
          </ProductHeaderTitle>
          <CopyButton onClick={handleCopy} CloseAnimation={CloseAnimation}>
            {!copied ? <FaRegCopy /> : <TiTick />}
          </CopyButton>
        </ProductHeader>

        <ImagesContainer squareDimension={plates[activePlate]?.square_dimension} CloseAnimation={CloseAnimation}>
          {images.length === 1 ? (
            <Carousel ref={divRef} carouselIndex={0}>
              <CarouselItem>
                <ImageWrapper>
                  {!loadedIndices[0] && (
                    <LoaderWrapper>
                      <Loader />
                    </LoaderWrapper>
                  )}
                  <Image
                    src={
                      images[0]?.url
                        ? getImageUrl(images[0].url)
                        : restaurantLogoUrl || ""
                    }
                    onLoad={() => handleImageLoad(0)}
                    onError={(e) => {
                      if (restaurantLogoUrl && e.target.src !== restaurantLogoUrl) {
                        e.target.src = restaurantLogoUrl;
                      }
                    }}
                    CloseAnimation={CloseAnimation}
                    Loaded={loadedIndices[0]}
                    alt="Image 0"
                  />
                  <MagnifyBtn onClick={openZoom}><MdZoomIn /></MagnifyBtn>
                </ImageWrapper>
              </CarouselItem>
            </Carousel>
          ) : carouselStyle === "normal" ? (
            <>
              <CarouselBack
                CloseAnimation={CloseAnimation}
                onClick={() => {
                  setCarouselSwiped(true);
                  if (carouselIndex !== 0) handleleft();
                }}
              />
              <CarouselForward
                CloseAnimation={CloseAnimation}
                onClick={() => {
                  setCarouselSwiped(true);
                  if (images.length > carouselIndex + 1) handleright();
                }}
              />
              <Carousel
                carouselIndex={carouselIndex}
                ref={divRef}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
              >
                {images.map((image, index) => (
                  <CarouselItem key={image.id || index}>
                    <ImageWrapper>
                      {!loadedIndices[index] && (
                        <LoaderWrapper>
                          <Loader />
                        </LoaderWrapper>
                      )}
                      <Image
                        src={
                          loadedIndices[index] || index === carouselIndex
                            ? (image.url
                                ? getImageUrl(image.url)
                                : restaurantLogoUrl || "")
                            : ""
                        }
                        onLoad={() => handleImageLoad(index)}
                        onError={(e) => {
                          if (restaurantLogoUrl && e.target.src !== restaurantLogoUrl) {
                            e.target.src = restaurantLogoUrl;
                          }
                        }}
                        CloseAnimation={CloseAnimation}
                        Loaded={loadedIndices[index]}
                        alt={`Image ${index}`}
                      />
                      {index === carouselIndex && (
                        <MagnifyBtn onClick={openZoom}><MdZoomIn /></MagnifyBtn>
                      )}
                    </ImageWrapper>
                  </CarouselItem>
                ))}
              </Carousel>
            </>
          ) : carouselStyle === "effect-cards" ? (
            <>
              <CarouselBack
                CloseAnimation={CloseAnimation}
                onClick={() => {
                  setCarouselSwiped(true);
                  swiperRef.current?.slidePrev();
                }}
              />
              <SwiperWrapper $closeAnimation={CloseAnimation}>
                <Swiper
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  onSlideChange={(swiper) => {
                    setcarouselIndex(swiper.realIndex);
                    setCarouselSwiped(true);
                  }}
                  modules={[EffectCards]}
                  effect="cards"
                  grabCursor
                  className="product-details-swiper"
                  initialSlide={0}
                  key={plates[activePlate]?.id}
                >
                  {images.map((image, index) => (
                    <SwiperSlide key={image.id || index}>
                      <ImageWrapper>
                        {!loadedIndices[index] && (
                          <LoaderWrapper>
                            <Loader />
                          </LoaderWrapper>
                        )}
                        <Image
                          $cardSlide
                          src={
                            loadedIndices[index] || index === carouselIndex
                              ? (image.url
                                  ? getImageUrl(image.url)
                                  : restaurantLogoUrl || "")
                              : ""
                          }
                          onLoad={() => handleImageLoad(index)}
                          onError={(e) => {
                            if (restaurantLogoUrl && e.target.src !== restaurantLogoUrl) {
                              e.target.src = restaurantLogoUrl;
                            }
                          }}
                          CloseAnimation={CloseAnimation}
                          Loaded={loadedIndices[index]}
                          alt={`Image ${index}`}
                        />
                        {index === carouselIndex && (
                          <MagnifyBtn onClick={openZoom}><MdZoomIn /></MagnifyBtn>
                        )}
                      </ImageWrapper>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </SwiperWrapper>
              <CarouselForward
                CloseAnimation={CloseAnimation}
                onClick={() => {
                  setCarouselSwiped(true);
                  swiperRef.current?.slideNext();
                }}
              />
            </>
          ) : (
            <>
              <SwiperWrapper $closeAnimation={CloseAnimation} $paginationFraction>
                <Swiper
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  onSlideChange={(swiper) => {
                    setcarouselIndex(swiper.realIndex);
                    setCarouselSwiped(true);
                  }}
                  modules={[Pagination]}
                  pagination={{ type: "fraction" }}
                  className="product-details-swiper product-details-swiper-fraction"
                  initialSlide={0}
                  key={plates[activePlate]?.id}
                >
                  {images.map((image, index) => (
                    <SwiperSlide key={image.id || index}>
                      <ImageWrapper>
                        {!loadedIndices[index] && (
                          <LoaderWrapper>
                            <Loader />
                          </LoaderWrapper>
                        )}
                        <Image
                          $cardSlide
                          src={
                            loadedIndices[index] || index === carouselIndex
                              ? (image.url
                                  ? getImageUrl(image.url)
                                  : restaurantLogoUrl || "")
                              : ""
                          }
                          onLoad={() => handleImageLoad(index)}
                          onError={(e) => {
                            if (restaurantLogoUrl && e.target.src !== restaurantLogoUrl) {
                              e.target.src = restaurantLogoUrl;
                            }
                          }}
                          CloseAnimation={CloseAnimation}
                          Loaded={loadedIndices[index]}
                          alt={`Image ${index}`}
                        />
                        {index === carouselIndex && (
                          <MagnifyBtn onClick={openZoom}><MdZoomIn /></MagnifyBtn>
                        )}
                      </ImageWrapper>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </SwiperWrapper>
            </>
          )}
        </ImagesContainer>
        {/* <FakeContainer squareDimension={plates[activePlate]?.square_dimension} CloseAnimation={CloseAnimation} /> */}
        {images.length !== 1 && (
          <CarouselLoader
            images={images}
            carouselIndex={carouselIndex}
            CloseAnimation={CloseAnimation}
            carouselSwiped={carouselSwiped}
          />
        )}

        <ItemInfoWrapper>
          <InfoContainer>

            <ItemInfo CloseAnimation={CloseAnimation} activeLanguage={restaurant.activeLanguage}>
              <TitlePriceRow activeLanguage={restaurant.activeLanguage}>
                <ItemName activeLanguage={restaurant.activeLanguage}>
                  {restaurant.activeLanguage == "en"
                    ? plates[activePlate]?.en_name
                    : plates[activePlate]?.ar_name}
                </ItemName>
                {headerPrice.price != null && (
                  <PriceContainer>
                    {headerPrice.from && <span style={{ opacity: 0.8, fontSize: "0.8em", whiteSpace: "nowrap" }}>{fromLabel(restaurant.activeLanguage)}</span>}
                    <ItemPrice activeLanguage={restaurant.activeLanguage} discounted={finalDiscount != 0.00}>
                      {convertPrice(headerPrice.price, currencySymbol)}
                    </ItemPrice>
                    {finalDiscount != 0.00 &&
                      <DiscountPrice activeLanguage={restaurant.activeLanguage}>
                        {convertPrice(headerPrice.price * (1 - parseFloat(finalDiscount) / 100), currencySymbol)}
                      </DiscountPrice>
                    }
                  </PriceContainer>
                )}
              </TitlePriceRow>
              {(!_.isEmpty(description)) && (

                <ItemDescription activeLanguage={restaurant.activeLanguage}
                  dangerouslySetInnerHTML={safeHtml(description)}
                />
              )}
              {(isOutOfStock || isComingSoon) && (
                <OutOfStockNotice>
                  {isComingSoon ? comingSoonText(restaurant.activeLanguage) : restaurant.activeLanguage === "en"
                    ? "Out of stock"
                    : "غير متوفر حالياً"}
                </OutOfStockNotice>
              )}

              <MacrosStrip
                macros={plates[activePlate]?.macros}
                activeLanguage={restaurant?.activeLanguage}
              />
              {isV2Options && (
                <ProductOptionsPicker
                  options={formSchema}
                  formData={formData}
                  setFormData={setFormData}
                  formErrors={formErrors}
                  activeLanguage={restaurant.activeLanguage}
                  basePrice={basePrice}
                  onPriceChange={handlePriceChange}
                />
              )}
              {!isV2Options && formSchema?.components && <ProductForm formSchema={formSchema} onPriceChange={handlePriceChange} formData={formData} setFormData={setFormData} basePrice={basePrice} formErrors={formErrors} />}
              <InstructionContainer activeLanguage={restaurant.activeLanguage}>
                <InstructionLabel>{restaurant.activeLanguage == "en"
                  ? "Any Special Instuction ?"
                  : "أي تعليمات خاصة؟"}</InstructionLabel>
                <Instruction activeLanguage={restaurant.activeLanguage} onChange={(e) => setInstruction(e.target.value)} placeholder={restaurant.activeLanguage == "en"
                  ? "Special Instruction"
                  : "تعليمات خاصة"} />
              </InstructionContainer>

            </ItemInfo>
          </InfoContainer>
        </ItemInfoWrapper>
        {features?.cart && !isOutOfStock && !isComingSoon &&
          <ButtonWrapper CloseAnimation={CloseAnimation}>
            <QuantityWrapper CloseAnimation={CloseAnimation}>
              <Plus onClick={handleIncrement}>+</Plus>
              <Quantity>{quantity}</Quantity>
              <Minus onClick={handleDecrement}>-</Minus>
            </QuantityWrapper>
            <AddToCart onClick={handleAddToCart}>{restaurant.activeLanguage == "en"
              ? "Add To Cart"
              : "أضف إلى السلة"}
              {parseFloat(totalPrice) > 0 && (
              <QuantityPrice>
                {convertPrice(quantity * (totalPrice * (1 - parseFloat(finalDiscount) / 100)), currencySymbol)}
              </QuantityPrice>
              )}
            </AddToCart>
          </ButtonWrapper>
        }
        {features?.cart && isComingSoon &&
          <ButtonWrapper CloseAnimation={CloseAnimation}>
            <AddToCart type="button" disabled aria-disabled="true" style={{ opacity: 0.6, cursor: "not-allowed", justifyContent: "center" }}>
              {comingSoonText(restaurant.activeLanguage)}
            </AddToCart>
          </ButtonWrapper>
        }
      </Wrapper>
      {zoomOpen && (
        <ZoomOverlay
          onClick={closeZoom}
          onTouchStart={handleZoomTouchStart}
          onTouchMove={handleZoomTouchMove}
          onTouchEnd={handleZoomTouchEnd}
        >
          <ZoomCloseBtn onClick={closeZoom}><IoClose /></ZoomCloseBtn>
          <ZoomImage
            src={getZoomImageUrl()}
            alt="Zoomed"
            $scale={zoomScale}
            $translateX={zoomTranslate.x}
            $translateY={zoomTranslate.y}
            $dragging={zoomDragging}
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={() => {
              if (zoomScale > 1) {
                setZoomScale(1);
                setZoomTranslate({ x: 0, y: 0 });
              } else {
                setZoomScale(2.5);
              }
            }}
          />
        </ZoomOverlay>
      )}
    </>
  );
}

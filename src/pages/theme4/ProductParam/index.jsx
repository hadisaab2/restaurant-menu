import React, { useEffect, useRef, useState } from 'react'
import { isProductComingSoon, comingSoonText } from "../../../utilities/comingSoon";
import { AddToCart, BackBtn, BackIcon, Backdrop, ButtonWrapper, Carousel, CarouselBack, CarouselForward, CarouselItem, Category, CopyButton, DiscountPrice, FakeContainer, Image, ImagesContainer, ImageWrapper, InfoContainer, Instruction, InstructionContainer, InstructionLabel, ItemCategory, ItemDescription, ItemInfo, ItemInfoWrapper, ItemName, ItemPrice, Loader, LoaderWrapper, MagnifyBtn, Minus, Plus, PriceContainer, ProductDetailSkeleton, ProductHeader, ProductHeaderTitle, Quantity, QuantityPrice, QuantityWrapper, SearchProductContainer, SkeletonBox, SwiperWrapper, TitlePriceRow, ZoomCloseBtn, ZoomImage, ZoomOverlay, OutOfStockNotice } from './styles'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-cards'
import 'swiper/css/pagination'
import { IoClose } from 'react-icons/io5'
import { MdZoomIn } from 'react-icons/md'
import { useGetProduct } from '../../../apis/products/getProduct';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import _ from 'lodash';
import { addToCart } from '../../../redux/cart/cartActions';
import CarouselLoader from "./carouselLoader";
import ProductForm from "./Form";
import ProductOptionsPicker from "../../../product-options/ProductOptionsPicker";
import MacrosStrip from "../../../product-macros/MacrosStrip";
import { emptySelection } from "../../../product-options/schema";
import { FaRegCopy } from 'react-icons/fa6';
import { TiTick } from 'react-icons/ti';
import { useLogProduct } from '../../../apis/products/logProduct';
import { convertPrice } from '../../../utilities/convertPrice';
import { popupPrice, fromLabel } from '../priceDisplay';
import { getImageUrl } from '../../../utilities/imageUrl';
import { getCurrencySymbol } from "../../../utilities/getCurrencySymbol";
import { safeHtml } from "../../../utilities/safeHtml";

export default function ProductParam({ productId, setSearchParams, searchParams }) {
    const { restaurantName: paramRestaurantName } = useParams();

    const hostname = window.location.hostname;
    const subdomain = hostname.split(".")[0];
    const restaurantName =
        subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
            ? subdomain
            : paramRestaurantName;
    const restaurant = useSelector((state) => state.restaurant?.[restaurantName]);

    let formJson = null;


    const { response: fetchedProduct, isLoading: productLoading } = useGetProduct({
        productId: productId,
        onSuccess: () => {
        }
    });

    const { response } = useLogProduct({
        productId: productId,
    });


    useEffect(() => {
        if (fetchedProduct?.en_price && !productLoading) {
            setBasePrice(parseFloat(fetchedProduct.en_price));
            setTotalPrice(parseFloat(fetchedProduct?.en_price))
            if (parseFloat(fetchedProduct?.category?.discount) === 0.00) {
                setfinalDiscount(parseFloat(fetchedProduct?.discount) || 0)
            } else {
                setfinalDiscount(parseFloat(fetchedProduct?.category?.discount) || 0)
            }

        }
    }, [productLoading]);



    if (!_.isEmpty(fetchedProduct?.form_json)) {//la etjanab json.parse la undefined
        if (!_.isEmpty(JSON.parse(fetchedProduct?.form_json))) {
            formJson = fetchedProduct?.form_json
        } else {
            formJson = fetchedProduct?.category?.form_json
        }
    }
    const [formSchema, setFormSchema] = useState({});

    useEffect(() => {
        if (!_.isEmpty(formJson)) {
            const parsed = JSON.parse(formJson);
            setFormSchema(parsed);
            if (parsed?.version === 2 && parsed?.sizes?.length > 0) {
                const bp = parseFloat(fetchedProduct?.en_price) || 0;
                const match = parsed.sizes.find(
                    (s) => s.priceMode === "absolute" && Number(s.priceModifier) === bp
                );
                setFormData(() => ({ ...emptySelection(), sizeId: match ? match.id : parsed.sizes[0].id }));
            }
        }
    }, [formJson]);

    const [formData, setFormData] = useState({});
    const [formErrors, setFormErrors] = useState({});
    const isOutOfStock =
        Boolean(fetchedProduct?.out_of_stock) ||
        Number(fetchedProduct?.out_of_stock) === 1;
    // Coming soon (product or its category) wins over out of stock.
    const isComingSoon = isProductComingSoon(fetchedProduct, restaurant?.categories);

    const [zoomOpen, setZoomOpen] = useState(false);
    const [zoomScale, setZoomScale] = useState(1);
    const [zoomTranslate, setZoomTranslate] = useState({ x: 0, y: 0 });
    const [zoomDragging, setZoomDragging] = useState(false);
    const zoomLastTouch = useRef(null);
    const zoomLastDist = useRef(null);

    const getZoomImageUrl = () => {
        const img = images[carouselIndex];
        if (!img) return restaurantLogoUrl || "";
        return img?.url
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

    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);
    const [carouselSwiped, setCarouselSwiped] = useState(false);
    // const basePrice = parseFloat(fetchedProduct?.en_price || 0);
    const [basePrice, setBasePrice] = useState(parseFloat(fetchedProduct?.en_price) || 0); // Example base price
    const [totalPrice, setTotalPrice] = useState(parseFloat(fetchedProduct?.en_price) || 0); // Example base price
    const [instruction, setInstruction] = useState(""); // Example base price
    const [finalDiscount, setfinalDiscount] = useState(0); // Example base price


    const handlePriceChange = (newPrice) => {
        setTotalPrice(parseFloat(newPrice) || 0);
    };


    const [CloseAnimation, setCloseAnimation] = useState(true);
    const [carouselIndex, setcarouselIndex] = useState(0);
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
    
    const handleBack = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (isClosingRef.current) return;
        isClosingRef.current = true;
        // Clear URL immediately so this component unmounts before any delayed tap/click
        // can hit the product grid and reopen (fixes 2nd-close-reopens bug)
        document.body.style.overflow = "auto";
        const newParams = new URLSearchParams(searchParams);
        newParams.delete("productId");
        window.history.replaceState({}, "", `${window.location.pathname}${newParams.toString() ? `?${newParams.toString()}` : ""}`);
        setSearchParams(newParams);

        setCloseAnimation(false);
        setcarouselIndex(0);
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
                if ((fetchedProduct?.images?.length ?? 0) > carouselIndex + 1)
                    handleright();
            }

            setStartX(null);
        }
    };

    useEffect(() => {
        const handlePopState = () => {
            // Revert to the normal view when back is pressed
            handleBack();
        };

        // Add event listener for popstate
        window.addEventListener("popstate", handlePopState);

        // Cleanup event listener
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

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
        setTimeout(() => {
            searchParams.delete("productId"); // Remove the parameter
            setSearchParams(searchParams);
            document.body.style.overflow = "auto";
        }, 800);
        dispatch(
            addToCart(restaurantName, fetchedProduct, quantity, formData, discountedPrice, instruction)
        );
        setCloseAnimation(false);
        setQuantity(1);
    };
    const handleIncrement = () => {
        setQuantity(quantity + 1);
    };

    const handleDecrement = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const restaurantLogoUrl = restaurant?.logoURL
        ? `https://storage.googleapis.com/menugic-images/${restaurant.logoURL}`
        : null;

    let images = [...(fetchedProduct?.images ?? [])];
    if (images.length === 0 && restaurantLogoUrl) {
        images = [{ id: 'fallback-logo', url: restaurant.logoURL, isFallback: true }];
    }
    const index = images.findIndex((image) => image.id === fetchedProduct?.new_cover_id);
    if (index > 0) {
        const [imageToBeFirst] = images.splice(index, 1);
        images.unshift(imageToBeFirst);
    }

    const [loadedIndices, setLoadedIndices] = useState({});

    const handleImageLoad = (index) => {
        setLoadedIndices((prev) => ({
            ...prev,
            [index]: true,
        }));
    };
    const description =
        restaurant?.activeLanguage === "en"
            ? fetchedProduct?.en_description
            : fetchedProduct?.ar_description;

    const currencySymbol = getCurrencySymbol(restaurant?.currency);
    // Header price: the live total, else "from" the lowest real option, else none (never "0$").
    const headerPrice = popupPrice(totalPrice, fetchedProduct, fetchedProduct?.category, restaurant?.categories);




    const carouselStyle = restaurant?.product_details_carousel_style || "normal";

    return (
        <>
            <Backdrop 
                CloseAnimation={CloseAnimation}
                onClick={handleBack}
            />
            <SearchProductContainer
                CloseAnimation={CloseAnimation}
            >
                <ProductHeader CloseAnimation={CloseAnimation}>
                    <BackBtn onClick={handleBack} CloseAnimation={CloseAnimation}>
                        <BackIcon />
                    </BackBtn>
                    <ProductHeaderTitle activeLanguage={restaurant?.activeLanguage}>
                        {productLoading ? "—" : (restaurant?.activeLanguage === "en" ? fetchedProduct?.category?.en_category : fetchedProduct?.category?.ar_category)}
                    </ProductHeaderTitle>
                    <CopyButton onClick={handleCopy} CloseAnimation={CloseAnimation} style={{ visibility: productLoading ? "hidden" : "visible" }}>
                        {!copied ? <FaRegCopy /> : <TiTick />}
                    </CopyButton>
                </ProductHeader>
                {productLoading ? (
                    <ProductDetailSkeleton>
                        <SkeletonBox width="100%" height="40vh" radius="16px" style={{ maxWidth: "400px", marginBottom: "20px" }} />
                        <SkeletonBox width="85%" height="28px" style={{ marginBottom: "12px" }} />
                        <SkeletonBox width="45%" height="22px" style={{ marginBottom: "8px" }} />
                        <SkeletonBox width="70%" height="14px" style={{ marginBottom: "6px" }} />
                        <SkeletonBox width="60%" height="14px" />
                    </ProductDetailSkeleton>
                ) : (
                    <React.Fragment>
                        <ImagesContainer squareDimension={fetchedProduct?.square_dimension} CloseAnimation={CloseAnimation}>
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
                                                                ? (image?.url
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
                                            key={fetchedProduct?.id}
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
                                                                    ? (image?.url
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
                                            key={fetchedProduct?.id}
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
                                                                    ? (image?.url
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
                                            ? fetchedProduct?.en_name
                                            : fetchedProduct?.ar_name}
                                    </ItemName>
                                    {headerPrice.price != null && (
                                        <PriceContainer data-testid="t4-popup-price">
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
                                <ItemDescription activeLanguage={restaurant.activeLanguage}
                                    dangerouslySetInnerHTML={safeHtml(description)}
                                />
                                {(isOutOfStock || isComingSoon) && (
                                    <OutOfStockNotice>
                                        {isComingSoon ? comingSoonText(restaurant.activeLanguage) : restaurant.activeLanguage === "en"
                                            ? "Out of stock"
                                            : "غير متوفر حالياً"}
                                    </OutOfStockNotice>
                                )}
                                <MacrosStrip
                                  macros={fetchedProduct?.macros}
                                  activeLanguage={restaurant?.activeLanguage}
                                />
                                {isV2Options && (
                                    <ProductOptionsPicker
                                        options={formSchema}
                                        formData={formData}
                                        setFormData={setFormData}
                                        formErrors={formErrors}
                                        activeLanguage={restaurant.activeLanguage}
                                        basePrice={fetchedProduct?.en_price}
                                        onPriceChange={handlePriceChange}
                                    />
                                )}
                                {!isV2Options && formSchema?.components && <ProductForm formSchema={formSchema} onPriceChange={handlePriceChange} formData={formData} setFormData={setFormData} basePrice={fetchedProduct?.en_price} formErrors={formErrors} />}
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
                    {!isOutOfStock && !isComingSoon && (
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
                            <QuantityPrice data-testid="t4-popup-total">
                                {convertPrice(quantity * (totalPrice * (1 - parseFloat(finalDiscount) / 100)), currencySymbol)}
                            </QuantityPrice>
                            )}

                        </AddToCart>
                    </ButtonWrapper>
                    )}
                    {isComingSoon && (
                    <ButtonWrapper CloseAnimation={CloseAnimation}>
                        <AddToCart type="button" disabled aria-disabled="true" style={{ opacity: 0.6, cursor: "not-allowed", justifyContent: "center" }}>
                            {comingSoonText(restaurant.activeLanguage)}
                        </AddToCart>
                    </ButtonWrapper>
                    )}
                    </React.Fragment>
                )}
            </SearchProductContainer>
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
    )
}

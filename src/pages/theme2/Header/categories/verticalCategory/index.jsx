import React, { useRef, useEffect, useLayoutEffect, useState } from "react";
import {
  Container,
  CarouselContainer,
  Carousel,
  CarouselItem,
  CategoryName,
  CategoryWrapper,
  IconWrapper,
  TextContainer,
  Icon,
  Initial,
  ArrowIcon,
  LeftArrowIcon
} from "./styles";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { sendCategoryVisitLog } from "../../../../../apis/categories/logCategory";
import { isCategoryComingSoon } from "../../../../../utilities/comingSoon";
import { ComingSoonBadge } from "../../../../../components/ComingSoon";
import { getImageUrl } from "../../../../../utilities/imageUrl";
import {
  BASE_FONT_PX,
  VISIBLE_PILLS,
  categoryInitial,
  fitFontSize,
  measureWord,
  widestWord,
} from "./pillText";

// One pill name. Words never break: when the longest word is wider than the text box,
// the font steps down (12px to 10.5px). Past two lines the text ends in an ellipsis.
// Measured once per name and on resize / font load: one width read, no layout writes.
function PillName({ name, activeLanguage, activeCategory, categoryId, children }) {
  const ref = useRef(null);
  const [fontSize, setFontSize] = useState(BASE_FONT_PX);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    let alive = true;
    const fit = () => {
      if (!alive) return;
      const available = el.clientWidth;
      if (!available) return;
      const cs = window.getComputedStyle(el);
      const font = `${cs.fontStyle} ${cs.fontWeight} ${BASE_FONT_PX}px ${cs.fontFamily}`;
      setFontSize(fitFontSize(widestWord(name, (w) => measureWord(w, font)), available - 1));
    };
    const refit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit).catch(() => {});
    window.addEventListener("resize", refit);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", refit);
    };
  }, [name, activeLanguage]);

  return (
    <CategoryName
      ref={ref}
      activeCategory={activeCategory}
      categoryId={categoryId}
      $lang={activeLanguage}
      style={fontSize !== BASE_FONT_PX ? { fontSize: `${fontSize}px` } : undefined}
    >
      {name}
      {children}
    </CategoryName>
  );
}

export default function VerticalCategory({
  categories,
  activeCategory,
  setactiveCategory,
  carouselPosition,
  setcarouselPosition
}) {
  const { restaurantName: paramRestaurantName } = useParams();

  const hostname = window.location.hostname;
  const subdomain = hostname.split('.')[0];

  // Determine the restaurant name to use
  const restaurantName = (subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api")
    ? subdomain
    : paramRestaurantName;

  const activeLanuguage = useSelector(
    (state) => state.restaurant?.[restaurantName].activeLanguage
  );
  const restaurant = useSelector(
    (state) => state.restaurant?.[restaurantName]
  );

  // 3.5 pills are visible, so the row scrolls once there are more than 3, and the last
  // useful start position is length - 3 (the browser stops at the end of the row).
  const hasMore = categories?.length > Math.floor(VISIBLE_PILLS);
  const lastPosition = Math.max(0, (categories?.length || 0) - Math.floor(VISIBLE_PILLS));

  const handleArrow = () => {
    if (carouselPosition < lastPosition) {
      setcarouselPosition(carouselPosition + 1);
    }
  }

  const handleLeftArrow = ()=>{
    if (carouselPosition >0) {
      setcarouselPosition(carouselPosition - 1);
    }
  }

  const itemClick = (id, index) => {
    sendCategoryVisitLog(id);
    setactiveCategory(id);
    setcarouselPosition(index);
  };

  const itemKeyDown = (e, id, index) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      itemClick(id, index);
    }
  };

  const carouselRefs = useRef([]); // Array to hold refs for each carousel item


  // Initialize refs for each carousel item when categories change
  useEffect(() => {
    carouselRefs.current = carouselRefs.current.slice(0, categories.length); // Ensure we have enough refs for each category
  }, [categories.length]); // Update refs if categories change

  // Scroll to the current item when the carouselPosition changes
  useEffect(() => {

    if (carouselRefs.current[carouselPosition]) {
      carouselRefs.current[carouselPosition].scrollIntoView({
        behavior: "smooth",
        block: "nearest", // Align the item nearest to the viewport
        inline: "start", // Start edge: left in English, right in Arabic
      });
    }
  }, [carouselPosition]); // Trigger scrolling when carouselPosition changes

  const iconSrc = (category) =>
    category.image_url
      ? getImageUrl(category.image_url)
      : category.isAllItems && restaurant?.logoURL
      ? `https://storage.googleapis.com/menugic-images/${restaurant.logoURL}`
      : category.isAllItems && restaurant?.cover_url
      ? `https://storage.googleapis.com/menugic-images/${restaurant.cover_url}`
      : "";

  return (
    <Container>
      {(hasMore && carouselPosition >= 1 ) && <LeftArrowIcon onClick={handleLeftArrow} />}
      <CarouselContainer

      >
        <Carousel carouselPosition={carouselPosition}>
          {categories?.sort((a, b) => b.priority - a.priority).map((category, index) => {
            const name = activeLanuguage == "en"
              ? (category.en_category || category.ar_category)
              : (category.ar_category || category.en_category);
            const src = iconSrc(category);
            const isActive = category.id == activeCategory;
            return (
              <CarouselItem
                key={category.id}
                activeLanuguage={activeLanuguage}
                activeCategory={activeCategory}
                categoryId={category.id}
                onClick={() => itemClick(category.id,index)}
                onKeyDown={(e) => itemKeyDown(e, category.id, index)}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={name}
                title={name}
                data-category-pill=""
                ref={(el) => (carouselRefs.current[index] = el)} // Assign ref to each category item
                >
                <CategoryWrapper activeCategory={activeCategory} categoryId={category.id}>
                  <IconWrapper activeCategory={activeCategory} categoryId={category.id} >
                    {src ? (
                      <Icon src={src} alt="" />
                    ) : (
                      <Initial aria-hidden="true" activeCategory={activeCategory} categoryId={category.id}>
                        {categoryInitial(name)}
                      </Initial>
                    )}
                  </IconWrapper>
                  <TextContainer>
                    <PillName
                      name={name}
                      activeLanguage={activeLanuguage}
                      activeCategory={activeCategory}
                      categoryId={category.id}
                    >
                      {isCategoryComingSoon(category) && <ComingSoonBadge lang={activeLanuguage} style={{ marginInlineStart: 4, fontSize: 9, padding: "1px 6px" }} />}
                    </PillName>
                  </TextContainer>
                </CategoryWrapper>
              </CarouselItem>
            );
          })}
        </Carousel>
      </CarouselContainer>
      {hasMore && <ArrowIcon onClick={handleArrow} />}
    </Container>
  );
}

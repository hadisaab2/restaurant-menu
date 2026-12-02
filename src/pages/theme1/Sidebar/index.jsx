import React, { useState } from "react";
import {
  BlurLayer,
  Brand,
  CategoryName,
  Container,
  Icon,
  IconWrapper,
  Search,
  SearchContainer,
  SearchIcon,
  Tab,
  Tabs,
  Wrapper,
  BrandContainer,
  MenuIcon
} from "./styles";
import { useParams, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getImageUrl } from "../../../utilities/imageUrl";
import { isCategoryComingSoon } from "../../../utilities/comingSoon";
import { ComingSoonBadge } from "../../../components/ComingSoon";

export default function SideBar({
  activeCategory,
  setactiveCategory,
  categories,
  showSidebar,
  setshowSidebar,
  setcarouselPosition
}) {
  const { restaurantName: paramRestaurantName } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0];

  // Determine the restaurant name to use
  const restaurantName =
    subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
      ? subdomain
      : paramRestaurantName;

  const restaurant = useSelector((state) => state.restaurant?.[restaurantName]);
  const [searchText, setSearchText] = useState("")

  const handlesearch = (e) => {
    setSearchText(e.target.value)

  }

  const filteredCategories = categories?.filter((category) =>
    restaurant?.activeLanguage === "en"
      ? (category.en_category || "").toLowerCase().includes(searchText.toLowerCase())
      : (category.ar_category || "").toLowerCase().includes(searchText.toLowerCase())
  );

  const itemClick = (id, index) => {
    setactiveCategory(id);

    setcarouselPosition(index)
    setshowSidebar(false)
  };

  return (
    <Wrapper showSidebar={showSidebar}>
      <BlurLayer onClick={() => { setshowSidebar(false) }} showSidebar={showSidebar} />
      <Container >

        <MenuIcon />
        <BrandContainer>
          <Brand
            showSidebar={showSidebar}
            src={
              restaurant.logoURL &&
              `https://storage.googleapis.com/menugic-images/${restaurant.logoURL}`
            }
          />
        </BrandContainer>
        <SearchContainer showSidebar={showSidebar}>
          <SearchIcon activeLanguage={restaurant?.activeLanguage} />
          <Search
            type="text"
            activeLanguage={restaurant?.activeLanguage}
            dir={restaurant?.activeLanguage == "en" ? "ltr" : "rtl"}
            placeholder={restaurant?.activeLanguage == "en" ? "Search Categories" : "قائمة البحث"}
            onChange={handlesearch}
            value={searchText}
          />
        </SearchContainer>
        <Tabs showSidebar={showSidebar}>
          {filteredCategories
            ?.sort((a, b) => b.priority - a.priority)
            .map((category, index) => {
              return (
                <Tab key={index} onClick={() => itemClick(category.id, index)}>
                  {restaurant.category_type != "horizantal-withoutIcon" && <IconWrapper
                    activeCategory={activeCategory}
                    categoryId={category.id}
                  >
                    <Icon
                      src={
                        category.image_url
                          ? getImageUrl(category.image_url)
                          : category.isAllItems && restaurant?.logoURL
                          ? `https://storage.googleapis.com/menugic-images/${restaurant.logoURL}`
                          : category.isAllItems && restaurant?.cover_url
                          ? `https://storage.googleapis.com/menugic-images/${restaurant.cover_url}`
                          : ""
                      }
                    />
                  </IconWrapper>}

                  <CategoryName
                    categoryType={restaurant.category_type=="horizantal-withoutIcon"}
                    activeCategory={activeCategory}
                    categoryId={category.id}
                  >
                    {restaurant?.activeLanguage == "en"
                      ? category.en_category
                      : category.ar_category}
                    {isCategoryComingSoon(category) && <ComingSoonBadge lang={restaurant?.activeLanguage} style={{ marginInlineStart: 4, fontSize: 9, padding: "1px 6px" }} />}
                  </CategoryName>
                </Tab>
              );
            })}
        </Tabs>
      </Container>
    </Wrapper>
  );
}

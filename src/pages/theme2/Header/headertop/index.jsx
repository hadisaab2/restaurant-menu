import React from "react";
import {
  Container,
  Brand,
  LanguageContainer,
  Language,
  Ball,
  Wrapper,
  ButtonsContainer,
  MenuIcon,
  HeaderWrapper,
} from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { changelanuage } from "../../../../redux/restaurant/restaurantActions";
import { useParams } from "react-router-dom";
import CustomerAccountNav from "../../../../components/CustomerAccountNav";

export default function HeaderTop({ setshowSidebar, showSidebar }) {
  const { restaurantName: paramRestaurantName } = useParams();

  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0];

  const restaurantName =
    subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
      ? subdomain
      : paramRestaurantName;

  const restaurant = useSelector((state) => state.restaurant?.[restaurantName]);
  const dispatch = useDispatch();
  const activeLanguage = restaurant?.activeLanguage || "en";

  const handlelanguage = (lang) => {
    dispatch(changelanuage({ name: restaurantName, activeLanguage: lang }));
  };

  let features = {};
  try { features = JSON.parse(restaurant?.features || "{}"); } catch (_) {}

  return (
    <Container>
      <Brand
        src={
          restaurant?.logoURL &&
          `https://storage.googleapis.com/menugic-images/${restaurant.logoURL}`
        }
      />
      <HeaderWrapper>
        <ButtonsContainer>
          <MenuIcon onClick={() => { setshowSidebar(!showSidebar); }} />
        </ButtonsContainer>

        <ButtonsContainer style={{ gap: 8 }}>
          {/* User account: the shared panel renders its own icon, sign-in modal and menu. */}
          {features?.user_registration !== false && (
            <CustomerAccountNav
              restaurant={restaurant}
              restaurantName={restaurantName}
              activeLanguage={activeLanguage}
            />
          )}

          {/* Language Toggle */}
          {restaurant?.languages === "en&ar" && (
            <LanguageContainer>
              <Wrapper />
              <Ball activeLanguage={activeLanguage} />
              <Language
                activeLanguage={activeLanguage}
                language={"en"}
                onClick={() => handlelanguage("en")}
              >
                En
              </Language>
              <Language
                activeLanguage={activeLanguage}
                language={"ar"}
                onClick={() => handlelanguage("ar")}
              >
                Ar
              </Language>
            </LanguageContainer>
          )}
        </ButtonsContainer>
      </HeaderWrapper>
    </Container>
  );
}

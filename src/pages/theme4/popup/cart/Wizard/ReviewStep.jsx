import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { convertPrice } from "../../../../../utilities/convertPrice";
import { getImageUrl } from "../../../../../utilities/imageUrl";
import { getCurrencySymbol } from "../../../../../utilities/getCurrencySymbol";
import { getPaymentMethodLabel } from "../../../../../utilities/checkoutSettings";
import { wizardText } from "../../../../../components/cartWizard/wizardText";
import {
  ReviewContainer,
  ReviewSection,
  SectionTitle,
  ReviewItem,
  ReviewLabel,
  ReviewValue,
  ItemsList,
  ReviewCartItem,
  ItemSummary,
  Divider,
  TotalValue,
  ReviewItemImage,
} from "./ReviewStepStyles";

export default function ReviewStep({ formData, restaurant, activeLanguage }) {
  const { restaurantName: paramRestaurantName } = useParams();
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0];
  const restaurantName =
    subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
      ? subdomain
      : paramRestaurantName;

  const cart = useSelector((state) => state.cart[restaurantName] || []);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const currencySymbol = getCurrencySymbol(restaurant?.currency);
  const zone = formData.deliveryType === "Delivery" ? formData.selectedZone : null;
  const fee = zone ? zone.fee : 0;
  const tx = wizardText(activeLanguage);
  const r = tx.review;

  return (
    <ReviewContainer>
      <SectionTitle>{r.title}</SectionTitle>

      <ReviewSection>
        <SectionTitle style={{ fontSize: "18px", marginBottom: "15px" }}>
          {r.items}
        </SectionTitle>
        <ItemsList>
          {cart.map((item) => (
            <ReviewCartItem key={item.uniqueId}>
              <ItemSummary>
                <ReviewItemImage
                  src={getImageUrl(item.images?.[0]?.url)}
                  alt={activeLanguage === "en" ? item.en_name : item.ar_name}
                />
                <ReviewValue style={{ flex: 2 }}>
                  {item.quantity}x{" "}
                  <strong>
                    {activeLanguage === "en" ? item.en_name : item.ar_name}
                  </strong>
                </ReviewValue>
                <ReviewValue>
                  {convertPrice(item.price * item.quantity, currencySymbol)}
                </ReviewValue>
              </ItemSummary>
            </ReviewCartItem>
          ))}
        </ItemsList>
        <Divider />
        {zone && (
          <>
            <ReviewItem>
              <ReviewLabel>{r.subtotal}</ReviewLabel>
              <ReviewValue>{convertPrice(totalPrice, currencySymbol)}</ReviewValue>
            </ReviewItem>
            <ReviewItem>
              <ReviewLabel>{r.deliveryFee} · {zone.name}</ReviewLabel>
              <ReviewValue>{fee > 0 ? convertPrice(fee, currencySymbol) : r.free}</ReviewValue>
            </ReviewItem>
          </>
        )}
        <ReviewItem>
          <ReviewLabel>{r.total}</ReviewLabel>
          <TotalValue>
            {convertPrice(totalPrice + fee, currencySymbol)}
          </TotalValue>
        </ReviewItem>
      </ReviewSection>

      <ReviewSection>
        <SectionTitle style={{ fontSize: "18px", marginBottom: "15px" }}>
          {r.details}
        </SectionTitle>
        <ReviewItem>
          <ReviewLabel>{r.orderType}</ReviewLabel>
          <ReviewValue>{tx.orderTypes[formData.deliveryType] || formData.deliveryType}</ReviewValue>
        </ReviewItem>
        {formData.selectedBranch && (
          <ReviewItem>
            <ReviewLabel>{r.branch}</ReviewLabel>
            <ReviewValue>{formData.selectedBranch.name}</ReviewValue>
          </ReviewItem>
        )}
        {formData.selectedRegion && (
          <ReviewItem>
            <ReviewLabel>{r.region}</ReviewLabel>
            <ReviewValue>{formData.selectedRegion}</ReviewValue>
          </ReviewItem>
        )}
        {formData.paymentMethod && (
          <ReviewItem>
            <ReviewLabel>{r.payment}</ReviewLabel>
            <ReviewValue>{getPaymentMethodLabel(formData.paymentMethod, activeLanguage, formData.deliveryType)}</ReviewValue>
          </ReviewItem>
        )}
      </ReviewSection>

      <ReviewSection>
        <SectionTitle style={{ fontSize: "18px", marginBottom: "15px" }}>
          {r.contact}
        </SectionTitle>
        <ReviewItem>
          <ReviewLabel>{r.name}</ReviewLabel>
          <ReviewValue>{formData.fullName}</ReviewValue>
        </ReviewItem>
        <ReviewItem>
          <ReviewLabel>{r.phone}</ReviewLabel>
          <ReviewValue>{formData.phoneNumber}</ReviewValue>
        </ReviewItem>
        {formData.deliveryType === "Delivery" && formData.fullAddress && (
          <ReviewItem>
            <ReviewLabel>{r.address}</ReviewLabel>
            <ReviewValue>{formData.fullAddress}</ReviewValue>
          </ReviewItem>
        )}
        {formData.deliveryType === "DineIn" && formData.tableNumber && (
          <ReviewItem>
            <ReviewLabel>{r.table}</ReviewLabel>
            <ReviewValue>{formData.tableNumber}</ReviewValue>
          </ReviewItem>
        )}
        {formData.note && (
          <ReviewItem>
            <ReviewLabel>{r.notes}</ReviewLabel>
            <ReviewValue>{formData.note}</ReviewValue>
          </ReviewItem>
        )}
      </ReviewSection>
    </ReviewContainer>
  );
}


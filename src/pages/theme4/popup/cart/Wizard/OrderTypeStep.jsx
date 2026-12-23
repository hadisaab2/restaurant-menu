import React from "react";
import BranchSelect from "../order/branchSelect";
import RegionSelect from "../order/regionSelect";
import DeliveryAreaPicker from "../../../../../components/cartWizard/DeliveryAreaPicker";
import { getCurrencySymbol } from "../../../../../utilities/getCurrencySymbol";
import {
  OrderTypeContainer,
  Error,
  SectionTitle,
  SectionDescription,
  DropdownWrapper,
  TypeChoices,
  TypeChoice,
} from "./OrderTypeStepStyles";

/* Line icons for the order types (stroke = currentColor). */
const icon = (d) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const TYPE_ICONS = {
  Delivery: icon(<><circle cx="6" cy="16.5" r="3" /><circle cx="18" cy="16.5" r="3" /><path d="M6 16.5 9.5 9h5l3.5 7.5M12 9l2-3h2.5" /></>),
  TakeAway: icon(<><path d="M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>),
  DineIn: icon(<path d="M7 4v8h10M7 12v8M17 12v8M5 12h14" />),
};

export default function OrderTypeStep({
  formData,
  updateFormData,
  restaurant,
  errors,
  setErrors,
  activeLanguage = "en",
}) {
  const isAr = activeLanguage === "ar";
  const hasOnlineBranch = () => {
    return restaurant?.branches?.some((branch) => branch.is_online);
  };

  let features = {};
  try {
    features = JSON.parse(restaurant?.features || "{}");
  } catch (e) {
    features = {};
  }

  const handleDeliveryTypeChange = (value) => {
    if (value === formData.deliveryType) return;
    updateFormData({
      deliveryType: value || "",
      selectedBranch: restaurant?.branches?.[0] || null,
      selectedRegion: "",
    });
    setErrors({});
  };

  const deliveryOptions = [
    features.delivery_order && { value: "Delivery", label: isAr ? "توصيل" : "Delivery" },
    features.takeaway_order && { value: "TakeAway", label: isAr ? "استلام" : "Take Away" },
    features.dinein_order && { value: "DineIn", label: isAr ? "في المطعم" : "Dine In" },
  ].filter(Boolean);

  return (
    <OrderTypeContainer>
      <SectionTitle>{isAr ? "كيف تريد طلبك؟" : "How do you want it?"}</SectionTitle>
      <SectionDescription>
        {isAr ? "اختر طريقة استلام طلبك" : "Choose how you would like to receive your order"}
      </SectionDescription>

      <DropdownWrapper>
        <TypeChoices role="radiogroup" aria-label={isAr ? "طريقة الطلب" : "Order type"} $n={deliveryOptions.length} $error={!!errors.deliveryType}>
          {deliveryOptions.map((option) => (
            <TypeChoice
              key={option.value}
              type="button"
              role="radio"
              aria-checked={formData.deliveryType === option.value}
              onClick={() => handleDeliveryTypeChange(option.value)}
            >
              {TYPE_ICONS[option.value]}
              <span>{option.label}</span>
            </TypeChoice>
          ))}
        </TypeChoices>
        {errors.deliveryType && <Error>{errors.deliveryType}</Error>}
      </DropdownWrapper>

      {restaurant?.branches?.length > 1 && !hasOnlineBranch() && (
        <DropdownWrapper>
          <BranchSelect
            deliveryType={formData.deliveryType}
            branches={restaurant?.branches}
            selectedBranch={formData.selectedBranch}
            setSelectedBranch={(branch) =>
              updateFormData({ selectedBranch: branch, selectedRegion: "" })
            }
            setErrors={setErrors}
            errors={errors}
          />
          {errors.branch && <Error>{errors.branch}</Error>}
        </DropdownWrapper>
      )}

      {formData.selectedBranch &&
        formData.deliveryType === "Delivery" &&
        Array.isArray(formData.regions) &&
        formData.regions.length > 0 && (
          <DropdownWrapper>
            <RegionSelect
              selectedRegion={formData.selectedRegion}
              onRegionChange={(region) =>
                updateFormData({ selectedRegion: region })
              }
              selectedBranch={
                restaurant?.branches?.length === 1
                  ? restaurant?.branches[0]
                  : formData.selectedBranch
              }
              setErrors={setErrors}
              errors={errors}
              onRegionsChange={(regions) => updateFormData({ regions })}
            />
            {errors.region && <Error>{errors.region}</Error>}
          </DropdownWrapper>
        )}

      {formData.selectedBranch && formData.deliveryType === "Delivery" && (
        <div>
          <DeliveryAreaPicker
            branchId={formData.selectedBranch.id}
            selected={formData.selectedZone}
            onPick={(zone) => updateFormData({ selectedZone: zone })}
            onZones={(deliveryZones) => updateFormData({ deliveryZones })}
            lang={activeLanguage}
            currencySymbol={getCurrencySymbol(restaurant?.currency)}
            error={errors.selectedZone}
          />
          {errors.selectedZone && <Error>{errors.selectedZone}</Error>}
        </div>
      )}
    </OrderTypeContainer>
  );
}


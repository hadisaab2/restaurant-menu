import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import { clearCart } from "../../../../../redux/cart/cartActions";
import { useAddOrderQuery } from "../../../../../apis/restaurants/addOrder";
import { CUSTOMER_ME_URL } from "../../../../../apis/URLs";
import { getCustomerAccessToken } from "../../../../../utilities/customerAuthStorage";
import { convertPrice } from "../../../../../utilities/convertPrice";
import { formatWhatsappNumber, openWhatsApp } from "../../../../../utilities/formatWhatsappNumber";
import { formatCartItemOptionsForOrderMessage } from "../../../../../product-options/cartLabels";
import { trackCheckoutStart, trackOrderPlaced } from "../../../../../utilities/analyticsTracking";
import { buildStyledMessage } from "../../../../../utilities/whatsappTemplates";
import { getEnabledPaymentMethods, getPaymentMessageParams } from "../../../../../utilities/checkoutSettings";
import CartStep from "./CartStep";
import OrderTypeStep from "./OrderTypeStep";
import DetailsStep from "./DetailsStep";
import ReviewStep from "./ReviewStep";
import { getCurrencySymbol } from "../../../../../utilities/getCurrencySymbol";
import WizardProgress from "../../../../../components/cartWizard/WizardProgress";
import { wizardText, wizardSteps, defaultOrderType } from "../../../../../components/cartWizard/wizardText";
import PaymentMethodStep from "../../../../../components/PaymentMethodStep";
import StripeCardForm from "../../../../../components/StripeCardForm";
import {
  WizardContainer,
  StepContent,
  NavigationButtons,
  NavButton,
  StepTitle,
  StepHeader,
  StepTitleText,
  StepCloseButton,
} from "./styles";

export default function Wizard({ popupHandler, restaurant }) {
  const { restaurantName: paramRestaurantName } = useParams();
  const hostname = window.location.hostname;
  const subdomain = hostname.split(".")[0];
  const restaurantName =
    subdomain !== "menugic" && subdomain !== "localhost" && subdomain !== "www" && subdomain !== "api" && subdomain !== "staging-api"
      ? subdomain
      : paramRestaurantName;

  const cart = useSelector((state) => state.cart[restaurantName] || []);
  const activeLanguage = useSelector(
    (state) => state.restaurant?.[restaurantName]?.activeLanguage || "en"
  );
  const dispatch = useDispatch();

  const [currentStep, setCurrentStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  useEffect(() => setFurthest((f) => Math.max(f, currentStep)), [currentStep]);
  const [formData, setFormData] = useState({
    deliveryType: "",
    selectedBranch: restaurant?.branches?.[0] || null,
    selectedRegion: "",
    regions: [],
    fullName: "",
    phoneNumber: "",
    fullAddress: "",
    selectedAddressId: null,
    selectedLocation: null,
    tableNumber: "",
    note: "",
    paymentMethod: "",
  });
  const [errors, setErrors] = useState({});
  // Payment methods the super admin enabled (none = no payment question, as before)
  const paymentMethods = useMemo(() => getEnabledPaymentMethods(restaurant), [restaurant]);
  useEffect(() => {
    if (paymentMethods.length === 1) {
      setFormData((prev) => (prev.paymentMethod ? prev : { ...prev, paymentMethod: paymentMethods[0].id }));
    }
  }, [paymentMethods]);
  const [paymentMethod, setPaymentMethod] = useState("whatsapp");
  const [clientSecret, setClientSecret] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Parse features for payment
  let features = {};
  try { features = JSON.parse(restaurant?.features || "{}"); } catch { features = {}; }
  const hasOnlinePayment = features.online_payment === true;

  const tx = wizardText(activeLanguage);
  const STEPS = wizardSteps(
    hasOnlinePayment ? ["cart", "orderType", "details", "payment", "review"] : ["cart", "orderType", "details", "review"],
    activeLanguage
  );

  const { handleApiCallAsync: handleAddOrderAsync, isPending } = useAddOrderQuery({
    onSuccess: () => {
      // Order submitted successfully
    },
  });

  // Auto-set delivery type if only one option available
  useEffect(() => {
    const loadCustomerProfile = async () => {
      const tok = getCustomerAccessToken(restaurantName);
      if (!tok) return;
      try {
        const { data } = await axios.get(CUSTOMER_ME_URL, {
          headers: { Authorization: `Bearer ${tok}` },
        });
        setFormData((prev) => ({
          ...prev,
          fullName: data.full_name || prev.fullName,
          phoneNumber: data.phone_number || prev.phoneNumber,
        }));
      } catch {
        /* ignore */
      }
    };
    loadCustomerProfile();
  }, [restaurantName]);

  // Start on Delivery when the restaurant offers it (otherwise its only order type, if just one)
  useEffect(() => {
    const type = defaultOrderType(restaurant?.features);
    if (type) setFormData((prev) => (prev.deliveryType ? prev : { ...prev, deliveryType: type }));
  }, [restaurant]);

  const updateFormData = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
    // Clear errors for updated fields
    const errorKeys = Object.keys(updates);
    setErrors((prev) => {
      const newErrors = { ...prev };
      errorKeys.forEach((key) => {
        if (newErrors[key]) delete newErrors[key];
      });
      return newErrors;
    });
  };

  const validateStep = (stepIndex) => {
    const newErrors = {};

    if (stepIndex === 1) {
      // Validate Order Type step
      if (!formData.deliveryType) {
        newErrors.deliveryType = tx.errors.deliveryType;
      }
      if (!formData.selectedBranch && restaurant?.branches?.length > 1) {
        const hasOnlineBranch = restaurant?.branches?.some(
          (branch) => branch.is_online
        );
        if (!hasOnlineBranch) {
          newErrors.branch = tx.errors.branch;
        }
      }
      if (
        formData.deliveryType === "Delivery" &&
        formData.selectedBranch &&
        Array.isArray(formData.regions) &&
        formData.regions.length > 0 &&
        !formData.selectedRegion
      ) {
        newErrors.region = tx.errors.region;
      }
    } else if (stepIndex === 2) {
      // Validate Details step
      if (!formData.fullName) {
        newErrors.fullName = tx.errors.fullName;
      }
      if (!formData.phoneNumber) {
        newErrors.phoneNumber = tx.errors.phoneNumber;
      }
      if (formData.deliveryType === "Delivery" && !formData.fullAddress) {
        newErrors.fullAddress = tx.errors.fullAddress;
      }
      if (formData.deliveryType === "DineIn" && !formData.tableNumber) {
        newErrors.tableNumber = tx.errors.tableNumber;
      }
      if (paymentMethods.length > 0 && !formData.paymentMethod) {
        newErrors.paymentMethod = tx.errors.paymentMethod;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      // Track checkout start when moving from cart to order type step
      if (currentStep === 0 && restaurant?.id) {
        const branchId = formData.selectedBranch?.id || null;
        trackCheckoutStart(restaurant.id, branchId, formData.deliveryType || null);
      }
      
      if (currentStep < STEPS.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  // Tapping a step circle: earlier steps open directly; a later one passes each step's
  // checks on the way and stops on the first that still needs something.
  const goToStep = (wanted) => {
    // never past the step after the furthest one reached: a step's own screen loads what its
    // checks need (e.g. a branch's delivery regions), so it can't be skipped unseen
    const target = Math.min(wanted, furthest + 1, STEPS.length - 1);
    if (target === currentStep) return;
    if (target < currentStep) {
      setErrors({});
      setCurrentStep(target);
      return;
    }
    for (let s = currentStep; s < target; s++) {
      if (!validateStep(s)) {
        setCurrentStep(s);
        return;
      }
    }
    if (currentStep === 0 && restaurant?.id) {
      trackCheckoutStart(restaurant.id, formData.selectedBranch?.id || null, formData.deliveryType || null);
    }
    setCurrentStep(target);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currencySymbol = getCurrencySymbol(restaurant?.currency);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async () => {
    if (!validateStep(2)) return;

    // Prepare full order items (needed for all payment methods)
    const fullOrderItems = cart.map((item) => ({
      product_id: item.id,
      product_name: activeLanguage === "en" ? item.en_name : item.ar_name,
      quantity: item.quantity,
      price: item.price,
      total_price: item.price * item.quantity,
      form_data: item.formData || {},
      instruction: item.instruction || "",
      product_details: {
        en_name: item.en_name,
        ar_name: item.ar_name,
        en_price: item.en_price,
        ar_price: item.ar_price,
        category_id: item.category_id,
      },
    }));

    const simplifiedCart = cart.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      branch_id: formData.selectedBranch?.id,
      restaurant_id: restaurant.id,
    }));

    const orderPayload = {
      products: simplifiedCart,
      restaurant_id: restaurant.id,
      branch_id: formData.selectedBranch?.id,
      delivery_type: formData.deliveryType,
      customer_name: formData.fullName,
      customer_phone: formData.phoneNumber,
      customer_address: formData.deliveryType === "Delivery" ? formData.fullAddress : null,
      customer_latitude: formData.selectedLocation?.latitude || null,
      customer_longitude: formData.selectedLocation?.longitude || null,
      table_number: formData.deliveryType === "DineIn" ? formData.tableNumber : null,
      note: formData.note,
      items: fullOrderItems,
      subtotal: totalPrice,
      total: totalPrice,
      currency: restaurant.currency,
    };

    // Handle COD / pay_at_store payment methods
    if (paymentMethod === "cod" || paymentMethod === "pay_at_store") {
      handleAddOrderAsync(
        { ...orderPayload, payment_method: paymentMethod },
        restaurantName
      ).then((r) => {
        if (restaurant?.id) {
          trackOrderPlaced(restaurant.id, r?.data?.order?.id, formData.deliveryType, totalPrice, formData.selectedBranch?.id, { items: fullOrderItems });
        }
      }).catch(console.error);
      dispatch(clearCart(restaurantName));
      popupHandler(null);
      return;
    }

    // Handle card payment
    if (paymentMethod === "card") {
      try {
        const orderResponse = await handleAddOrderAsync(
          { ...orderPayload, payment_method: "card" },
          restaurantName
        );
        const orderId = orderResponse?.data?.order?.id;
        if (orderId) {
          const { data: paymentData } = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/payments/create-intent`,
            { order_id: orderId }
          );
          setClientSecret(paymentData.data.client_secret);
          if (restaurant?.id) {
            trackOrderPlaced(restaurant.id, orderId, formData.deliveryType, totalPrice, formData.selectedBranch?.id, { items: fullOrderItems });
          }
        }
      } catch (e) {
        console.error("Payment intent failed:", e);
      }
      return;
    }

    // Default: WhatsApp flow
    const parsedFeatures = (() => { try { return JSON.parse(restaurant.features || "{}"); } catch { return {}; } })();
    const message = buildStyledMessage(restaurant?.whatsapp_template_id, {
      restaurantName: restaurant?.en_slogan || restaurantName,
      orderType: formData.deliveryType,
      cart,
      currencySymbol,
      activeLanguage,
      customerName: formData.fullName,
      customerPhone: formData.phoneNumber,
      fullAddress: formData.deliveryType === "Delivery" ? formData.fullAddress : null,
      selectedLocation: formData.selectedLocation,
      tableNumber: formData.deliveryType === "DineIn" ? formData.tableNumber : null,
      note: formData.note,
      selectedRegion: formData.selectedRegion,
      customWhatsappTemplate: parsedFeatures.custom_whatsapp_template || "",
      itemFormat: parsedFeatures.whatsapp_item_format || "default",
      ...getPaymentMessageParams(formData.paymentMethod, formData.deliveryType),
    });

    const whatsappPhone = formData.selectedBranch?.whatsapp_number
      ? formatWhatsappNumber(formData.selectedBranch.whatsapp_number, restaurant?.country_code)
      : restaurant.phone_number;

    // Create order in database (fire-and-forget to avoid iOS popup blocking)
    handleAddOrderAsync(
      { ...orderPayload, payment_method: formData.paymentMethod || "whatsapp" },
      restaurantName
    ).then((orderResponse) => {
      if (restaurant?.id) {
        trackOrderPlaced(
          restaurant.id,
          orderResponse?.data?.order?.id || null,
          formData.deliveryType,
          totalPrice,
          formData.selectedBranch?.id || null,
          { items: fullOrderItems, customerName: formData.fullName }
        );
      }
    }).catch((e) => console.error("Order creation failed:", e));

    // Open WhatsApp directly (deep link with fallback)
    openWhatsApp(whatsappPhone, message);
    dispatch(clearCart(restaurantName));
    popupHandler(null);
  };

  const renderStepContent = () => {
    const stepId = STEPS[currentStep]?.id;
    switch (stepId) {
      case "cart":
        return (
          <CartStep
            formData={formData}
            updateFormData={updateFormData}
            restaurant={restaurant}
            activeLanguage={activeLanguage}
          />
        );
      case "orderType":
        return (
          <OrderTypeStep
            formData={formData}
            updateFormData={updateFormData}
            restaurant={restaurant}
            errors={errors}
            setErrors={setErrors}
            activeLanguage={activeLanguage}
          />
        );
      case "details":
        return (
          <DetailsStep
            formData={formData}
            updateFormData={updateFormData}
            restaurant={restaurant}
            errors={errors}
            restaurantName={restaurantName}
            activeLanguage={activeLanguage}
          />
        );
      case "payment":
        return (
          <PaymentMethodStep
            restaurant={restaurant}
            activeLanguage={activeLanguage}
            selectedMethod={paymentMethod}
            onMethodChange={setPaymentMethod}
            totalPrice={totalPrice}
            currencySymbol={currencySymbol}
          />
        );
      case "review":
        if (paymentMethod === "card" && clientSecret) {
          return (
            <StripeCardForm
              clientSecret={clientSecret}
              restaurant={restaurant}
              onSuccess={() => {
                setPaymentSuccess(true);
                dispatch(clearCart(restaurantName));
                popupHandler(null);
              }}
              onError={(err) => console.error("Payment failed:", err)}
            />
          );
        }
        return (
          <ReviewStep
            formData={formData}
            restaurant={restaurant}
            activeLanguage={activeLanguage}
          />
        );
      default:
        return null;
    }
  };

  return (
    <WizardContainer>
      <StepHeader>
        <StepTitleText>{STEPS[currentStep].label}</StepTitleText>
        <StepCloseButton
          onClick={() => popupHandler(null)}
          aria-label={tx.close}
        >
          ✕
        </StepCloseButton>
      </StepHeader>
      <WizardProgress steps={STEPS} current={currentStep} onSelect={goToStep} lang={activeLanguage} />

      <StepContent>{renderStepContent()}</StepContent>

      <NavigationButtons>
        {currentStep > 0 && (
          <NavButton onClick={handleBack} variant="secondary">
            {tx.back}
          </NavButton>
        )}
        {currentStep < STEPS.length - 1 ? (
          <NavButton onClick={handleNext} variant="primary">
            {tx.next}
          </NavButton>
        ) : (
          <NavButton
            onClick={handleSubmit}
            variant="primary"
            disabled={isPending}
          >
            {isPending ? tx.submitting : tx.submit}
          </NavButton>
        )}
      </NavigationButtons>
    </WizardContainer>
  );
}


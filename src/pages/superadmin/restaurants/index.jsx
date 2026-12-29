import React, { useRef } from "react";
import MessageCredits from "./MessageCredits";
import {
  AddRestaurant,
  AddRestaurantForm,
  EditTabs,
  SettingsBar,
  SettingsBarRow,
  SettingsBarTitle,
  SettingsPane,
  OwnerDashboardFrame,
  Arrow,
  BackIcon,
  ColorsBlock,
  ColorSection,
  Container,
  FeaturesBlock,
  FeaturesSection,
  SloganBlock,
  SloganSection,
  FormSectionHeader,
  UploadBtn,
  UploadedImage,
  UploadImageText,
  UploadPhoto,
} from "./styles";
import { useForm } from "react-hook-form";
import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  FormControlLabel,
  FormLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Tabs,
  Tab,
  Typography,
  Alert,
  Autocomplete,
} from "@mui/material";
import { templates, ALL_FEATURES, DEFAULT_FEATURES, getColorGroupsForTemplate, getColorKeysForTemplate, COLOR_PRESETS } from "./themedata";
import { useGetQuickDemoTemplates, useCreateQuickDemo } from "../../../apis/restaurants/quickDemo";
import { useFetchOmegaPreview, useImportFromOmega, useFetchThrubitsPreview, useImportFromThrubits } from "../../../apis/restaurants/omegaImport";
import { useAddRestaurantQuery } from "../../../apis/restaurants/addRestaurant";
import { useGetRestaurants } from "../../../apis/restaurants/getRestaurants";
import { useEditRestaurantQuery } from "../../../apis/restaurants/editRestaurant";
import { useDuplicateRestaurantQuery } from "../../../apis/restaurants/duplicateRestaurant";
import { useBulkInsertExcelQuery } from "../../../apis/restaurants/bulkInsertExcel";
import { LoadingButton } from "@mui/lab";
import { useEffect } from "react";
import { isEmpty, rest } from "lodash";
import DeleteRestaurantPopup from "./deleteRestauarantPopup";
import { deleteCookie } from "../../../utilities/manageCookies";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ADMINSIGNIN } from "../../../routes/URLs";
import { useAddRestaurantCoverQuery } from "../../../apis/restaurants/addCoverLogo";
import { useEditRestaurantCoverQuery } from "../../../apis/restaurants/editCoverLogo";
import TableRestaurants from "./tableRestaurants";
import { BADGE_ICON_TYPES } from "../../../constants/badgeIconTypes";
import { useGetBadges } from "../../../apis/badges/getBadges";
import { useAddBadgeQuery } from "../../../apis/badges/addBadge";
import { useEditBadgeQuery } from "../../../apis/badges/editBadge";
import { useDeleteBadgeQuery } from "../../../apis/badges/deleteBadge";
import { useGetValueCards } from "../../../apis/valueCards/getValueCards";
import { useAddValueCardQuery } from "../../../apis/valueCards/addValueCard";
import { useEditValueCardQuery } from "../../../apis/valueCards/editValueCard";
import { useDeleteValueCardQuery } from "../../../apis/valueCards/deleteValueCard";
import { useUpdateValueCardsSectionQuery } from "../../../apis/valueCards/updateValueCardsSection";
import { useGetStatsSection } from "../../../apis/statsSection/getStatsSection";
import { useUpdateStatsSection } from "../../../apis/statsSection/updateStatsSection";
import { useAddStatItem } from "../../../apis/statsSection/addStatItem";
import { useEditStatItem } from "../../../apis/statsSection/editStatItem";
import { useDeleteStatItem } from "../../../apis/statsSection/deleteStatItem";
import BillingPanel from "./BillingPanel";
import SplashEditor from "./SplashEditor";
import { applyOverrides } from "../../../utilities/preview/previewMode";
import { useGetAboutUs } from "../../../apis/aboutUs/getAboutUs";
import { useUpdateAboutUsSectionQuery } from "../../../apis/aboutUs/updateAboutUsSection";
import { WHATSAPP_TEMPLATES, buildTemplatePreview, TEMPLATE_VARIABLES, ITEM_FORMATS } from "../../../utilities/whatsappTemplates";
import { useAddAboutUsValueQuery } from "../../../apis/aboutUs/addAboutUsValue";
import { useEditAboutUsValueQuery } from "../../../apis/aboutUs/editAboutUsValue";
import { useDeleteAboutUsValueQuery } from "../../../apis/aboutUs/deleteAboutUsValue";
import { isImageTooLarge, IMAGE_TOO_LARGE_MESSAGE, compressForUpload } from "../../../utilities/imageUpload";
import { suggestPassword, ownerPasswordProblem, MIN_OWNER_PASSWORD } from "../../../utilities/demoLogin";

/** Tabs of the restaurant settings form. */
const SETTINGS_TABS = [
  { id: "general", label: "General" },
  { id: "design", label: "Design" },
  { id: "content", label: "Home page" },
  { id: "orders", label: "Orders & WhatsApp" },
  { id: "payment", label: "Payment & billing" },
  { id: "features", label: "Features" },
];
/** Required fields outside General → their tab (used when Save finds a missing field). */
const TAB_OF_FIELD = { square_dimension: "design", category_type: "design", font: "design", font_size: "design" };

export default function Restaurants({ readOnly = false, salesUserId = null, basePath = "/restaurants", studioHandoff = null, onStudioHandoffConsumed }) {
  // salesUserId: when set, the user can only edit restaurants they created (created_by === salesUserId)
  const isSalesMode = !!salesUserId;
  const [isEditMode, setIsEditMode] = useState(false);
  // Edit screen tab: the restaurant's settings, or its owner's own dashboard.
  const [editTab, setEditTab] = useState("settings");
  // Restaurant settings split into tabs; one Save button above them saves every tab.
  const [settingsTab, setSettingsTab] = useState("general");
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAddComponent, setShowAddComponent] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedIdForAction, setSelectedIdForAction] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [template, setTemplate] = useState();
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [fileErrMsg, setFileErrMsg] = useState("Please upload image");
  const fileInputRef = useRef(null);
  const [viewColorSection, setViewColorSection] = useState(true);
  const [viewFeaturesSection, setViewFeaturesSection] = useState(true);
  const [viewSloganSection, setViewSloganSection] = useState(true);
  const [badgeDialogOpen, setBadgeDialogOpen] = useState(false);
  const [editingBadge, setEditingBadge] = useState(null);
  const [badgeForm, setBadgeForm] = useState({ en_text: "", ar_text: "", icon_type: "star" });
  const [valueCardDialogOpen, setValueCardDialogOpen] = useState(false);
  const [editingValueCard, setEditingValueCard] = useState(null);
  const [valueCardForm, setValueCardForm] = useState({ en_title: "", ar_title: "", en_description: "", ar_description: "", icon_type: "leaf" });
  const [valueCardSectionForm, setValueCardSectionForm] = useState({ en_section_label: "", ar_section_label: "", en_section_heading: "", ar_section_heading: "" });
  const [statsSectionForm, setStatsSectionForm] = useState({ en_title: "", ar_title: "", en_subtitle: "", ar_subtitle: "" });
  const [statItemDialogOpen, setStatItemDialogOpen] = useState(false);
  const [editingStatItem, setEditingStatItem] = useState(null);
  const [statItemForm, setStatItemForm] = useState({ value_type: "static", value: "", en_label: "", ar_label: "" });
  const [aboutUsSectionForm, setAboutUsSectionForm] = useState({
    en_title: "", ar_title: "", en_subtitle: "", ar_subtitle: "",
    en_story_title: "", ar_story_title: "", en_story: "", ar_story: "",
    en_values_title: "", ar_values_title: "", en_footer: "", ar_footer: "",
  });
  const [aboutUsValueDialogOpen, setAboutUsValueDialogOpen] = useState(false);
  const [editingAboutUsValue, setEditingAboutUsValue] = useState(null);
  const [aboutUsValueForm, setAboutUsValueForm] = useState({ en_title: "", ar_title: "", en_description: "", ar_description: "", icon_type: "heart" });
  const [squareDimension, setSquareDimension] = useState(true); // Default false
  const [showExcelModal, setShowExcelModal] = useState(false);
  const [showQuickDemoModal, setShowQuickDemoModal] = useState(false);
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [excelTab, setExcelTab] = useState(0); // 0: Normal, 1: Duplicate, 2: Products/Categories
  const [excelFile, setExcelFile] = useState(null);
  const [duplicateSourceId, setDuplicateSourceId] = useState("");
  const [duplicateFormData, setDuplicateFormData] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
    phone_number: "",
    template_id: "",
  });
  const [duplicateLogoFile, setDuplicateLogoFile] = useState(null);
  const [duplicateLogoPreview, setDuplicateLogoPreview] = useState(null);
  const [excelRestaurantId, setExcelRestaurantId] = useState("");
  const [excelUploading, setExcelUploading] = useState(false);
  const [excelMessage, setExcelMessage] = useState(null);
  const [gridSearch, setGridSearch] = useState("");
  const [liveTab, setLiveTab] = useState(1);
  const [paymentDateFrom, setPaymentDateFrom] = useState("");
  const [paymentDateTo, setPaymentDateTo] = useState("");
  const [paymentDatePassedOnly, setPaymentDatePassedOnly] = useState(false);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    getValues,
    unregister,
    setValue,
    formState,
    reset,
    watch
  } = useForm();
  // const watchedFeatures = watch("features", {});

  const { response, isLoading, refetch } = useGetRestaurants({
    onSuccess: () => { },
    basePath,
    filterParams: {
      is_live: liveTab === 0 ? "1" : "0",
      ...(gridSearch.trim() && { search: gridSearch.trim() }),
      ...(paymentDateFrom && { paymentDateFrom }),
      ...(paymentDateTo && { paymentDateTo }),
      ...(paymentDatePassedOnly && { paymentDatePassed: "1" }),
    },
  });

  const refetchRestaurants = () => {
    refetch()
      .then(({ data: { data } }) => setRestaurants(data))
      .catch((err) => console.log(err));
  };

  const { handleApiCall: editRestaurantCover } = useEditRestaurantCoverQuery({
    onSuccess: () => {
    },
  });

  const restaurantIdForBadges = selectedProduct?.restaurant_id;
  const isTemplate4 = Number(template) === 4;
  const isTemplate3Or4 = Number(template) === 3 || Number(template) === 4;
  const { response: badgesResponse, refetch: refetchBadges } = useGetBadges({
    restaurant_id: restaurantIdForBadges,
    enabled: !!restaurantIdForBadges && isTemplate3Or4,
  });
  const badgesList = badgesResponse?.data ?? [];
  const { mutate: addBadgeMutate } = useAddBadgeQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchBadges(),
  });
  const { mutate: editBadgeMutate } = useEditBadgeQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchBadges(),
  });
  const { mutate: deleteBadgeMutate } = useDeleteBadgeQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchBadges(),
  });

  const openAddBadge = () => {
    setEditingBadge(null);
    setBadgeForm({ en_text: "", ar_text: "", icon_type: "star" });
    setBadgeDialogOpen(true);
  };
  const openEditBadge = (b) => {
    setEditingBadge(b);
    setBadgeForm({
      en_text: b.en_text || "",
      ar_text: b.ar_text || "",
      icon_type: b.icon_type || "star",
    });
    setBadgeDialogOpen(true);
  };
  const saveBadge = () => {
    if (editingBadge) {
      editBadgeMutate(
        { id: editingBadge.id, en_text: badgeForm.en_text, ar_text: badgeForm.ar_text, icon_type: badgeForm.icon_type },
        { onSettled: () => setBadgeDialogOpen(false) }
      );
    } else {
      addBadgeMutate(
        {
          restaurant_id: restaurantIdForBadges,
          en_text: badgeForm.en_text,
          ar_text: badgeForm.ar_text,
          icon_type: badgeForm.icon_type,
        },
        { onSettled: () => setBadgeDialogOpen(false) }
      );
    }
  };

  const { response: valueCardsResponse, refetch: refetchValueCards } = useGetValueCards({
    restaurant_id: restaurantIdForBadges,
    enabled: !!restaurantIdForBadges && isTemplate3Or4,
  });
  const valueCardsData = valueCardsResponse?.data ?? {};
  const valueCardsList = valueCardsData?.cards ?? [];
  const valueCardsSection = valueCardsData?.section ?? null;
  const { mutate: addValueCardMutate } = useAddValueCardQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchValueCards(),
  });
  const { mutate: editValueCardMutate } = useEditValueCardQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchValueCards(),
  });
  const { mutate: deleteValueCardMutate } = useDeleteValueCardQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchValueCards(),
  });
  const { mutate: updateValueCardsSectionMutate } = useUpdateValueCardsSectionQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchValueCards(),
  });

  const { section: statsSection, items: statItemsList, refetch: refetchStatsSection } = useGetStatsSection({
    restaurant_id: restaurantIdForBadges,
    enabled: !!restaurantIdForBadges && isTemplate3Or4,
  });
  const { mutate: updateStatsSectionMutate } = useUpdateStatsSection({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchStatsSection(),
  });
  const { mutate: addStatItemMutate } = useAddStatItem({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchStatsSection(),
  });
  const { mutate: editStatItemMutate } = useEditStatItem({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchStatsSection(),
  });
  const { mutate: deleteStatItemMutate } = useDeleteStatItem({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchStatsSection(),
  });

  const { response: aboutUsResponse, refetch: refetchAboutUs } = useGetAboutUs({
    restaurant_id: restaurantIdForBadges,
    enabled: !!restaurantIdForBadges && isTemplate3Or4,
  });
  const aboutUsData = aboutUsResponse?.data ?? {};
  const aboutUsSection = aboutUsData?.section ?? null;
  const aboutUsValuesList = aboutUsData?.values ?? [];
  const { mutate: updateAboutUsSectionMutate } = useUpdateAboutUsSectionQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchAboutUs(),
  });
  const { mutate: addAboutUsValueMutate } = useAddAboutUsValueQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchAboutUs(),
  });
  const { mutate: editAboutUsValueMutate } = useEditAboutUsValueQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchAboutUs(),
  });
  const { mutate: deleteAboutUsValueMutate } = useDeleteAboutUsValueQuery({
    restaurant_id: restaurantIdForBadges,
    onSuccess: () => refetchAboutUs(),
  });

  useEffect(() => {
    if (valueCardsSection && isTemplate3Or4) {
      setValueCardSectionForm({
        en_section_label: valueCardsSection.en_section_label || "",
        ar_section_label: valueCardsSection.ar_section_label || "",
        en_section_heading: valueCardsSection.en_section_heading || "",
        ar_section_heading: valueCardsSection.ar_section_heading || "",
      });
    }
  }, [valueCardsSection, isTemplate3Or4]);

  useEffect(() => {
    if (statsSection && isTemplate3Or4) {
      setStatsSectionForm({
        en_title: statsSection.en_title || "",
        ar_title: statsSection.ar_title || "",
        en_subtitle: statsSection.en_subtitle || "",
        ar_subtitle: statsSection.ar_subtitle || "",
      });
    }
  }, [statsSection, isTemplate3Or4]);

  useEffect(() => {
    if (aboutUsSection && isTemplate3Or4) {
      setAboutUsSectionForm({
        en_title: aboutUsSection.en_title || "",
        ar_title: aboutUsSection.ar_title || "",
        en_subtitle: aboutUsSection.en_subtitle || "",
        ar_subtitle: aboutUsSection.ar_subtitle || "",
        en_story_title: aboutUsSection.en_story_title || "",
        ar_story_title: aboutUsSection.ar_story_title || "",
        en_story: aboutUsSection.en_story || "",
        ar_story: aboutUsSection.ar_story || "",
        en_values_title: aboutUsSection.en_values_title || "",
        ar_values_title: aboutUsSection.ar_values_title || "",
        en_footer: aboutUsSection.en_footer || "",
        ar_footer: aboutUsSection.ar_footer || "",
      });
    }
  }, [aboutUsSection, isTemplate3Or4]);

  const saveAboutUsSection = () => {
    updateAboutUsSectionMutate({
      restaurant_id: restaurantIdForBadges,
      ...aboutUsSectionForm,
    });
  };
  const openAddAboutUsValue = () => {
    setEditingAboutUsValue(null);
    setAboutUsValueForm({ en_title: "", ar_title: "", en_description: "", ar_description: "", icon_type: "heart" });
    setAboutUsValueDialogOpen(true);
  };
  const openEditAboutUsValue = (v) => {
    setEditingAboutUsValue(v);
    setAboutUsValueForm({
      en_title: v.en_title || "",
      ar_title: v.ar_title || "",
      en_description: v.en_description || "",
      ar_description: v.ar_description || "",
      icon_type: v.icon_type || "heart",
    });
    setAboutUsValueDialogOpen(true);
  };
  const saveAboutUsValue = () => {
    if (editingAboutUsValue) {
      editAboutUsValueMutate(
        {
          id: editingAboutUsValue.id,
          en_title: aboutUsValueForm.en_title,
          ar_title: aboutUsValueForm.ar_title,
          en_description: aboutUsValueForm.en_description,
          ar_description: aboutUsValueForm.ar_description,
          icon_type: aboutUsValueForm.icon_type,
        },
        { onSettled: () => setAboutUsValueDialogOpen(false) }
      );
    } else {
      addAboutUsValueMutate(
        {
          restaurant_id: restaurantIdForBadges,
          en_title: aboutUsValueForm.en_title,
          ar_title: aboutUsValueForm.ar_title,
          en_description: aboutUsValueForm.en_description,
          ar_description: aboutUsValueForm.ar_description,
          icon_type: aboutUsValueForm.icon_type,
        },
        { onSettled: () => setAboutUsValueDialogOpen(false) }
      );
    }
  };

  const saveStatsSection = () => {
    updateStatsSectionMutate({
      restaurant_id: restaurantIdForBadges,
      en_title: statsSectionForm.en_title,
      ar_title: statsSectionForm.ar_title,
      en_subtitle: statsSectionForm.en_subtitle,
      ar_subtitle: statsSectionForm.ar_subtitle,
    });
  };

  const openAddStatItem = () => {
    setEditingStatItem(null);
    setStatItemForm({ value_type: "static", value: "", en_label: "", ar_label: "" });
    setStatItemDialogOpen(true);
  };
  const openEditStatItem = (item) => {
    setEditingStatItem(item);
    setStatItemForm({
      value_type: item.value_type || "static",
      value: item.value || "",
      en_label: item.en_label || "",
      ar_label: item.ar_label || "",
    });
    setStatItemDialogOpen(true);
  };
  const saveStatItem = () => {
    if (editingStatItem) {
      editStatItemMutate({
        id: editingStatItem.id,
        value_type: statItemForm.value_type,
        value: statItemForm.value_type === "products_count" ? null : statItemForm.value,
        en_label: statItemForm.en_label,
        ar_label: statItemForm.ar_label,
      }, { onSettled: () => setStatItemDialogOpen(false) });
    } else {
      addStatItemMutate({
        restaurant_id: restaurantIdForBadges,
        display_order: statItemsList.length,
        value_type: statItemForm.value_type,
        value: statItemForm.value_type === "products_count" ? null : statItemForm.value,
        en_label: statItemForm.en_label,
        ar_label: statItemForm.ar_label,
      }, { onSettled: () => setStatItemDialogOpen(false) });
    }
  };

  const openAddValueCard = () => {
    setEditingValueCard(null);
    setValueCardForm({ en_title: "", ar_title: "", en_description: "", ar_description: "", icon_type: "leaf" });
    setValueCardDialogOpen(true);
  };
  const openEditValueCard = (c) => {
    setEditingValueCard(c);
    setValueCardForm({
      en_title: c.en_title || "",
      ar_title: c.ar_title || "",
      en_description: c.en_description || "",
      ar_description: c.ar_description || "",
      icon_type: c.icon_type || "leaf",
    });
    setValueCardDialogOpen(true);
  };
  const saveValueCard = () => {
    if (editingValueCard) {
      editValueCardMutate(
        {
          id: editingValueCard.id,
          en_title: valueCardForm.en_title,
          ar_title: valueCardForm.ar_title,
          en_description: valueCardForm.en_description,
          ar_description: valueCardForm.ar_description,
          icon_type: valueCardForm.icon_type,
        },
        { onSettled: () => setValueCardDialogOpen(false) }
      );
    } else {
      addValueCardMutate(
        {
          restaurant_id: restaurantIdForBadges,
          en_title: valueCardForm.en_title,
          ar_title: valueCardForm.ar_title,
          en_description: valueCardForm.en_description,
          ar_description: valueCardForm.ar_description,
          icon_type: valueCardForm.icon_type,
        },
        { onSettled: () => setValueCardDialogOpen(false) }
      );
    }
  };
  const saveValueCardsSection = () => {
    updateValueCardsSectionMutate({
      restaurant_id: restaurantIdForBadges,
      en_section_label: valueCardSectionForm.en_section_label,
      ar_section_label: valueCardSectionForm.ar_section_label,
      en_section_heading: valueCardSectionForm.en_section_heading,
      ar_section_heading: valueCardSectionForm.ar_section_heading,
    });
  };

  const { handleApiCall: handleEditApi, isPending: isEditing } =
    useEditRestaurantQuery({
      basePath,
      onSuccess: (response) => {
        const restaurantId = response?.data?.id;
        if (restaurantId && file) {
          editRestaurantCover({
            id: restaurantId,
            cover_url: file,
          });
        }
        // Show success alert
        alert("Restaurant updated successfully!");
        // Refetch restaurants to update the list
        refetchRestaurants();
        // Keep the form open - don't call resetComponent()
      },
    });

  const { handleApiCall: addRestaurantCover, isPending: isAddingCover } = useAddRestaurantCoverQuery({
    onSuccess: () => {
    },
  });



  const { handleApiCall, isPending } = useAddRestaurantQuery({
    onSuccess: (response) => {
      const restaurantId = response?.data?.id;
      if (restaurantId && file) {
        addRestaurantCover({
          id: restaurantId,
          cover_url: file,
        });
      }
      resetComponent()
    },
  });

  const { handleApiCall: handleDuplicateRestaurant, isPending: isDuplicating } = useDuplicateRestaurantQuery({
    onSuccess: (response) => {
      alert("Restaurant duplicated successfully!");
      setShowExcelModal(false);
      setDuplicateFormData({ name: "", username: "", password: "", email: "", phone_number: "" });
      setDuplicateSourceId("");
      refetchRestaurants();
    },
    onError: (error) => {
      alert(error.response?.data?.message || "Failed to duplicate restaurant");
    },
  });

  const { handleApiCall: handleBulkInsertExcel, isPending: isBulkInserting } = useBulkInsertExcelQuery({
    onSuccess: (response) => {
      const log = response.data?.log || [];
      const logMessage = log.length > 0 ? log.join("\n") : "Products and categories imported successfully!";
      setExcelMessage({ type: "success", text: logMessage });
      setTimeout(() => {
        setShowExcelModal(false);
        setExcelFile(null);
        setExcelRestaurantId("");
        setExcelMessage(null);
        refetchRestaurants();
      }, 3000);
    },
    onError: (error) => {
      setExcelMessage({ 
        type: "error", 
        text: error.response?.data?.message || "Failed to import Excel file" 
      });
    },
  });

  const resetComponent = () => {
    reset();
    refetchRestaurants();
    setSelectedIdForAction(null);
    setSelectedProduct(null);
    setShowAddComponent(false);
    handleOnDeleteImage();
    setIsEditMode(false);
    setIsViewOnly(false);
  }

  const handleSquareDimension = (event) => {
    setSquareDimension(!squareDimension); // Toggle between true/false
    setValue("square_dimension", !squareDimension);

  };




  const handletemplate = (e) => {
    const newTemplateId = e.target.value;
    setValue("template_id", newTemplateId, { shouldValidate: true });
    // Should empty all fields except these fields (keep template_id so it saves)
    const keepFields = ["username", "password", "language", "template_id"];
    Object.keys(getValues()).map((key) => {
      const shouldDeleteField = keepFields.every((field) => field !== key);
      if (shouldDeleteField) {
        unregister(key);
        setValue(key, undefined);
      }
    });
    setTemplate(newTemplateId);
  };

  useEffect(() => {
    if (!isLoading && response?.data) {
      setRestaurants(response.data);
    }
  }, [isLoading, response]);

  const handleEdit = ({
    username,
    phone_number,
    email,
    restaurantName,
    languages,
    template_id,
    theme: themeString,
    features: featureString,
    restaurant_id,
    currency,
    category_type,
    font,
    cover_url,
    font_size,
    square_dimension,
    has_slider,
    is_valid,
    IsValid,
    en_slogan,
    ar_slogan,
    en_slogan_subtext,
    ar_slogan_subtext,
    default_language,
    show_all_items_category,
    business_type,
    all_items_style,
    product_details_carousel_style,
    payment_date,
    amount,
    is_paid,
    show_about_us,
    show_slider_image,
    google_maps_api_key,
    country_code,
    meta_pixel_id,
    is_vip,
    parent_id,
    whatsapp_template_id,
  }) => {
    const theme = JSON.parse(themeString);
    const features = JSON.parse(featureString);
    
    setSelectedProduct({
      languages,
      template_id,
      theme,
      features,
      restaurant_id,
      currency,
      category_type,
      font,
      cover_url,
      font_size,
      square_dimension,
      has_slider,
      is_valid,
      IsValid,
      en_slogan,
      ar_slogan,
      en_slogan_subtext,
      ar_slogan_subtext,
      default_language,
      show_all_items_category,
      business_type,
      all_items_style,
      product_details_carousel_style,
      payment_date,
      amount,
      is_paid,
      show_about_us,
      show_slider_image,
      google_maps_api_key,
      country_code,
      meta_pixel_id,
      is_vip,
      parent_id,
      whatsapp_template_id,
    });
    setIsEditMode(true);
    setEditTab("settings");
    setTemplate(template_id);
    setValue("template_id", template_id);
    setValue("username", username);

    // Set features with nested fields merged in before setValue
    features.landing_columns = features.landing_columns || 3;
    features.online_payment = features.online_payment || false;
    features.stripe_publishable_key = features.stripe_publishable_key || "";
    features.stripe_secret_key = features.stripe_secret_key || "";
    features.payment_methods = features.payment_methods || ["whatsapp"];
    features.custom_whatsapp_template = features.custom_whatsapp_template || "";
    features.whatsapp_item_format = features.whatsapp_item_format || "default";
    setValue("features", features);

    setValue("phone_number", phone_number);
    setValue("email", email);
    setValue("name", restaurantName);
    setValue("currency", currency);
    setValue("category_type", category_type);

    setValue("font", font);
    setValue("font_size", font_size);
    setValue("square_dimension", square_dimension);
    setValue("has_slider", has_slider || false);
    setValue("is_valid", is_valid !== undefined ? is_valid : (IsValid !== undefined ? IsValid : true));
    setValue("en_slogan", en_slogan || "");
    setValue("ar_slogan", ar_slogan || "");
    setValue("en_slogan_subtext", en_slogan_subtext || "");
    setValue("ar_slogan_subtext", ar_slogan_subtext || "");
    setValue("default_language", default_language || "en");
    setValue("show_all_items_category", !!show_all_items_category);
    setValue("show_about_us", show_about_us !== false && show_about_us !== 0);
    setValue(
      "show_slider_image",
      show_slider_image === true ||
        show_slider_image === 1 ||
        show_slider_image === "1"
    );
    setValue("business_type", business_type || "restaurant");
    setValue("all_items_style", all_items_style || "grid");
    setValue("product_details_carousel_style", product_details_carousel_style || "normal");
    // Convert yyyy-mm-dd to dd/mm/yyyy for display
    const pdRaw = payment_date ? (payment_date.split?.("T")?.[0] ?? payment_date) : "";
    if (pdRaw && pdRaw.includes("-")) {
      const [y, m, d] = pdRaw.split("-");
      setValue("payment_date", `${parseInt(d)}/${parseInt(m)}/${y}`);
    } else {
      setValue("payment_date", pdRaw);
    }
    setValue("amount", amount != null && amount !== "" ? amount : "");
    setValue("is_paid", !!is_paid);
    setValue("is_vip", !!is_vip);
    setValue("google_maps_api_key", google_maps_api_key || "");
    setValue("country_code", country_code || "961");
    setValue("meta_pixel_id", meta_pixel_id || "");
    setValue("parent_id", parent_id || "");
    setValue("whatsapp_template_id", whatsapp_template_id || "");

    // Set theme colors in form: use getColorKeysForTemplate to get all expected color keys
    const colorKeys = getColorKeysForTemplate(template_id);
    const themeKey = (key) => theme[key] ?? theme[key?.toLowerCase?.()] ?? theme[key?.toUpperCase?.()];
    colorKeys.forEach((colorKey) => {
      const value = themeKey(colorKey) ?? (colorKey === "homepageBackgroundColor" ? "#ffffff" : "");
      setValue(`theme.[${colorKey}]`, value);
    });
    // Also set any extra keys from DB not in the template's color groups
    Object.keys(theme).forEach((key) => {
      if (!colorKeys.includes(key)) {
        setValue(`theme.[${key}]`, theme[key]);
      }
    });
    
    if (cover_url) {
      setImageUrl(
        `https://storage.googleapis.com/menugic-images/${cover_url}`
      );
    }
    setShowAddComponent(true);
    setSquareDimension(square_dimension);

    // Add restaurant ID to URL
    setSearchParams({ id: restaurant_id });
  };

  // Studio "Apply…": open this restaurant's edit form with the Studio changes filled in.
  // Nothing is saved here; the admin reviews the form and presses Save as usual.
  const [studioNotice, setStudioNotice] = useState(null);
  useEffect(() => {
    if (!studioHandoff?.row) return;
    const { row, overrides } = studioHandoff;
    const count =
      Object.keys(overrides).filter((k) => k !== "theme" && k !== "features").length +
      Object.keys(overrides.theme || {}).length +
      Object.keys(overrides.features || {}).length;
    setIsViewOnly(false);
    handleEdit(applyOverrides(row, overrides));
    setStudioNotice({ name: row.restaurantName || row.username, count });
    onStudioHandoffConsumed?.();
  }, [studioHandoff]);

  const handleView = (restaurant) => {
    handleEdit(restaurant);
    setIsViewOnly(true);
  };

  const handleAddRestaurant = () => {
    handleSubmit(
      (data) => {
        console.log("Form data:", data);
        
        // Reconstruct theme object from form data
        const theme = data.theme || {};
        const themeObject = {};
        Object.keys(theme).forEach((key) => {
          // Remove brackets from key if present (e.g., "[mainColor]" -> "mainColor")
          const cleanKey = key.replace(/[\[\]]/g, '');
          themeObject[cleanKey] = theme[key];
        });
        
        // Ensure homepageBackgroundColor has a default value if missing
        if (!themeObject.homepageBackgroundColor || themeObject.homepageBackgroundColor.trim() === '') {
          themeObject.homepageBackgroundColor = "#ffffff";
        }
        
        // Ensure has_slider and is_valid are always sent (even if false)
        const formData = {
          ...data,
          theme: themeObject, // Replace theme with properly constructed object
          template_id: data.template_id ?? selectedProduct?.template_id,
          has_slider: data.has_slider === true || data.has_slider === "true" || data.has_slider === 1,
          is_valid: data.is_valid === true || data.is_valid === "true" || data.is_valid === 1,
          default_language: data.default_language || "en", // Ensure default_language is always set
          show_all_items_category:
            data.show_all_items_category === true ||
            data.show_all_items_category === "true" ||
            data.show_all_items_category === 1,
          show_about_us: (Number(data.template_id) === 3 || Number(data.template_id) === 4 || Number(data.template_id) === 5) ? (data.show_about_us === true || data.show_about_us === "true" || data.show_about_us === 1 || data.show_about_us === undefined) : undefined,
          show_slider_image:
            Number(data.template_id) === 1 || Number(data.template_id) === 2
              ? data.show_slider_image === true ||
                data.show_slider_image === "true" ||
                data.show_slider_image === 1
              : undefined,
          business_type: data.business_type || "restaurant",
          all_items_style: data.all_items_style || "grid",
          product_details_carousel_style: data.product_details_carousel_style || "normal",
          payment_date: data.payment_date || null,
          amount: data.amount != null && data.amount !== "" ? data.amount : null,
          is_paid: data.is_paid === true || data.is_paid === "true" || data.is_paid === 1,
          is_vip: data.is_vip === true || data.is_vip === "true" || data.is_vip === 1,
          parent_id: data.parent_id || null,
        };
        console.log("Formatted form data:", formData);
        if (selectedProduct) {
          console.log("Editing restaurant:", selectedProduct.restaurant_id);
          handleEditApi(selectedProduct.restaurant_id, formData);
        } else {
          console.log("Adding new restaurant");
          handleApiCall(formData);
        }
      },
      (errors) => {
        // A required field on another tab: show that tab.
        const first = Object.keys(errors || {})[0];
        if (first) setSettingsTab(TAB_OF_FIELD[first] || "general");
        console.error("Form validation errors:", errors);
        console.error("Form state errors:", formState.errors);
      }
    )();
  };



  const handleFileChange = async ({ target }) => {
    const uploadedFile = target.files[0];
    target.value = null;
    if (!uploadedFile) return;
    if (isImageTooLarge(uploadedFile)) {
      setFileErrMsg(IMAGE_TOO_LARGE_MESSAGE);
      return;
    }
    setFileErrMsg("Please upload image");
    setImageUrl(URL.createObjectURL(uploadedFile));
    // Compressed in the browser before it is sent; SVG and GIF logos go as they are.
    setFile(await compressForUpload(uploadedFile, { maxSizeMB: 1, maxWidthOrHeight: 1024 }));
  };

  const handleOnDeleteImage = () => {
    setImageUrl(null);
    setFile(null);
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };


  // Sales users can't change the owner login (the server drops it, T-028), so they don't see it.
  const mainFields = [
    { label: "UserName", name: "username", required: true },
    // The superadmin sets the owner password (6+); the owner can change it in their dashboard.
    { label: isEditMode ? "New password (6+ characters, empty = keep)" : "Owner password (6+ characters)", name: "password", required: !isEditMode },
    { label: "Phone", name: "phone_number", required: true },
    { label: "Email", name: "email", required: true },
    { label: "Restaurant name", name: "name", required: true }
  ].filter((f) => !(isSalesMode && isEditMode && (f.name === "username" || f.name === "password")));
  // Plan, billing and feature switches are Menugic's (superadmin) settings.
  const settingsTabs = isSalesMode ? SETTINGS_TABS.filter((t) => t.id !== "features" && t.id !== "payment") : SETTINGS_TABS;


  return (
    <Container>
      {!showAddComponent ? (
        <>
          {!readOnly && !isSalesMode && (
            <DeleteRestaurantPopup
              refetchRestaurant={refetchRestaurants}
              isOpen={isPopupOpen}
              selectedIdForAction={selectedIdForAction}
              setIsOpen={setIsPopupOpen}
            />
          )}
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap", alignItems: "center" }}>
            {!readOnly && !isSalesMode && (
              <AddRestaurant onClick={() => {
                setValue("features", { ...DEFAULT_FEATURES });
                setShowAddComponent(true);
              }}>
                Add Restaurant
              </AddRestaurant>
            )}
            {!readOnly && !isSalesMode && (
              <Button
                variant="contained"
                sx={{
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  color: "white",
                  textTransform: "capitalize",
                  borderRadius: "10px",
                  fontWeight: 600,
                  fontSize: "14px",
                  padding: "8px 20px",
                  boxShadow: "0 4px 14px rgba(16,185,129,0.3)",
                  "&:hover": {
                    boxShadow: "0 6px 20px rgba(16,185,129,0.4)",
                    transform: "translateY(-1px)",
                  },
                }}
                onClick={() => setShowExcelModal(true)}
              >
                Add via Excel
              </Button>
            )}
            <Button
              variant="contained"
              sx={{
                background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                color: "white",
                textTransform: "capitalize",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "14px",
                padding: "8px 20px",
                boxShadow: "0 4px 14px rgba(139,92,246,0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(139,92,246,0.4)",
                  transform: "translateY(-1px)",
                },
              }}
              onClick={() => setShowQuickDemoModal(true)}
            >
              Quick Demo
            </Button>
            {!readOnly && !isSalesMode && (
              <Button
                variant="outlined"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 13,
                  borderColor: "#8b5cf6",
                  color: "#8b5cf6",
                  "&:hover": { borderColor: "#7c3aed", background: "rgba(139,92,246,0.05)" },
                }}
                onClick={() => setShowDuplicateModal(true)}
              >
                Duplicate Restaurant
              </Button>
            )}
          </div>
          <Tabs
            value={liveTab}
            onChange={(e, v) => setLiveTab(v)}
            sx={{
              mb: 2,
              "& .MuiTab-root": { textTransform: "none", fontWeight: 600, fontSize: 14 },
              "& .Mui-selected": { color: "#5eabb1" },
              "& .MuiTabs-indicator": { backgroundColor: "#5eabb1" },
            }}
          >
            <Tab label="Live" />
            <Tab label="Not Live" />
          </Tabs>
          <Box sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            alignItems: "center",
            mb: 2.5,
            p: 2,
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(15,23,42,0.07)",
            border: "1px solid rgba(148,163,184,0.18)",
          }}>
            <TextField
              size="small"
              placeholder="Search name, username, phone..."
              value={gridSearch}
              onChange={(e) => setGridSearch(e.target.value)}
              sx={{ minWidth: 200, flex: 1 }}
            />
            <TextField
              size="small"
              label="Payment date from"
              type="date"
              value={paymentDateFrom}
              onChange={(e) => setPaymentDateFrom(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ width: 160 }}
            />
            <TextField
              size="small"
              label="Payment date to"
              type="date"
              value={paymentDateTo}
              onChange={(e) => setPaymentDateTo(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ width: 160 }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={paymentDatePassedOnly}
                  onChange={(e) => setPaymentDatePassedOnly(e.target.checked)}
                  sx={{ "&.Mui-checked": { color: "#5eabb1" } }}
                />
              }
              label="Need renewal"
              sx={{ "& .MuiFormControlLabel-label": { fontSize: "13px", color: "#64748b" } }}
            />
          </Box>
          {/* <Table>
            <thead>
              <tr>
                <Th>User name</Th>
                <Th>Restaurant name</Th>
                <Th>Phone</Th>
              </tr>
            </thead>
            <tbody>
              {restaurants.map((restaurant) => {
                return (
                  <tr>
                    <Td>{restaurant.username}</Td>
                    <Td>{restaurant.restaurantName}</Td>
                    <Td>{restaurant.phone_number}</Td>
                    <Td>
                      <EditDeleteIcons>
                        <Edit onClick={() => handleEdit(restaurant)} />
                        <Delete
                          onClick={() => {
                            setSelectedIdForAction(restaurant.restaurant_id);
                            setIsPopupOpen(true);
                          }}
                        />
                      </EditDeleteIcons>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </Table> */}
          <TableRestaurants
            restaurants={restaurants}
            setSelectedIdForAction={setSelectedIdForAction}
            setIsPopupOpen={setIsPopupOpen}
            handleEdit={handleEdit}
            handleView={handleView}
            onRefresh={refetch}
            readOnly={readOnly}
            salesUserId={salesUserId}
          />
          <Button
            sx={{
              alignSelf: "flex-start",
              marginTop: "32px",
              textTransform: "capitalize",
              width: "140px",
              color: "#64748b",
              background: "white",
              border: "1px solid rgba(148,163,184,0.3)",
              borderRadius: "10px",
              fontWeight: 500,
              fontSize: "14px",
              boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
              "&:hover": {
                background: "#fef2f2",
                borderColor: "#fca5a5",
                color: "#ef4444",
              },
            }}
            variant="outlined"
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              deleteCookie("accessToken");
              deleteCookie("userInfo");
              navigate(ADMINSIGNIN);
            }}
          >
            Logout
          </Button>
          
          {/* Excel Upload Modal */}
          <Dialog 
            open={showExcelModal} 
            onClose={() => {
              setShowExcelModal(false);
              setExcelTab(0);
              setExcelFile(null);
              setDuplicateSourceId("");
              setDuplicateFormData({ name: "", username: "", password: "", email: "", phone_number: "" });
              setExcelRestaurantId("");
              setExcelMessage(null);
            }}
            maxWidth="md"
            fullWidth
          >
            <DialogTitle>Add Restaurant via Excel</DialogTitle>
            <DialogContent>
              <Tabs value={excelTab} onChange={(e, newValue) => setExcelTab(newValue)}>
                <Tab label="Normal Creation" />
                <Tab label="Duplicate Restaurant" />
                <Tab label="Import Products/Categories" />
              </Tabs>
              
              {excelMessage && (
                <Alert severity={excelMessage.type} style={{ marginTop: "16px" }}>
                  {excelMessage.text}
                </Alert>
              )}
              
              {excelTab === 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Use the "Add Restaurant" button above to create a restaurant normally, then use the "Import Products/Categories" tab to add products and categories from Excel.
                  </Typography>
                </Box>
              )}
              
              {excelTab === 1 && (
                <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}>
                  <Autocomplete
                    options={restaurants}
                    getOptionLabel={(option) => `${option.restaurantName} (${option.username})`}
                    value={restaurants.find((r) => r.restaurant_id === duplicateSourceId) || null}
                    onChange={(_, newVal) => setDuplicateSourceId(newVal ? newVal.restaurant_id : "")}
                    renderInput={(params) => <TextField {...params} label="Select Restaurant to Duplicate" />}
                    fullWidth
                  />
                  
                  <TextField
                    label="New Restaurant Name"
                    value={duplicateFormData.name}
                    onChange={(e) => setDuplicateFormData({ ...duplicateFormData, name: e.target.value })}
                    required
                    fullWidth
                  />
                  
                  <TextField
                    label="New Username"
                    value={duplicateFormData.username}
                    onChange={(e) => setDuplicateFormData({ ...duplicateFormData, username: e.target.value })}
                    required
                    fullWidth
                  />
                  
                  <TextField
                    label="Owner password (6+ characters)"
                    type="password"
                    value={duplicateFormData.password}
                    onChange={(e) => setDuplicateFormData({ ...duplicateFormData, password: e.target.value })}
                    required
                    fullWidth
                  />
                  
                  <TextField
                    label="Email (Optional)"
                    type="email"
                    value={duplicateFormData.email}
                    onChange={(e) => setDuplicateFormData({ ...duplicateFormData, email: e.target.value })}
                    fullWidth
                  />
                  
                  <TextField
                    label="Phone Number (Optional)"
                    value={duplicateFormData.phone_number}
                    onChange={(e) => setDuplicateFormData({ ...duplicateFormData, phone_number: e.target.value })}
                    fullWidth
                  />
                  
                  <LoadingButton
                    variant="contained"
                    onClick={() => {
                      if (!duplicateSourceId || !duplicateFormData.name || !duplicateFormData.username || !duplicateFormData.password) {
                        alert("Please fill in all required fields");
                        return;
                      }
                      const pwProblem = ownerPasswordProblem(duplicateFormData.password);
                      if (pwProblem) {
                        alert(pwProblem);
                        return;
                      }
                      handleDuplicateRestaurant({
                        source_restaurant_id: parseInt(duplicateSourceId),
                        ...duplicateFormData,
                      });
                    }}
                    loading={isDuplicating}
                    disabled={!duplicateSourceId || !duplicateFormData.name || !duplicateFormData.username || !duplicateFormData.password}
                  >
                    Duplicate Restaurant
                  </LoadingButton>
                </Box>
              )}
              
              {excelTab === 2 && (
                <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}>
                  <FormControl fullWidth>
                    <InputLabel>Select Restaurant</InputLabel>
                    <Select
                      value={excelRestaurantId}
                      onChange={(e) => setExcelRestaurantId(e.target.value)}
                      label="Select Restaurant"
                    >
                      {restaurants.map((restaurant) => (
                        <MenuItem key={restaurant.restaurant_id} value={restaurant.restaurant_id}>
                          {restaurant.restaurantName} ({restaurant.username})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  
                  <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                  >
                    {excelFile ? excelFile.name : "Upload Excel File"}
                    <input
                      type="file"
                      hidden
                      accept=".xlsx,.xls"
                      onChange={(e) => {
                        if (e.target.files[0]) {
                          setExcelFile(e.target.files[0]);
                        }
                      }}
                    />
                  </Button>
                  
                  {excelFile && (
                    <Typography variant="body2" color="text.secondary">
                      Selected: {excelFile.name}
                    </Typography>
                  )}
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Excel file should contain sheets: "Categories", "Products", and optionally "FormComponents"
                  </Typography>
                  
                  <LoadingButton
                    variant="contained"
                    onClick={() => {
                      if (!excelRestaurantId) {
                        alert("Please select a restaurant from the dropdown");
                        return;
                      }
                      if (!excelFile) {
                        alert("Please upload an Excel file");
                        return;
                      }
                      handleBulkInsertExcel({
                        restaurant_id: parseInt(excelRestaurantId),
                        excel_file: excelFile,
                      });
                    }}
                    loading={isBulkInserting}
                    disabled={!excelRestaurantId || !excelFile || isBulkInserting}
                  >
                    Import Products & Categories
                  </LoadingButton>
                </Box>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => {
                setShowExcelModal(false);
                setExcelTab(0);
                setExcelFile(null);
                setDuplicateSourceId("");
                setDuplicateFormData({ name: "", username: "", password: "", email: "", phone_number: "" });
                setExcelRestaurantId("");
                setExcelMessage(null);
              }}>
                Close
              </Button>
            </DialogActions>
          </Dialog>

          {/* Quick Demo Dialog */}
          <QuickDemoDialog
            open={showQuickDemoModal}
            onClose={() => setShowQuickDemoModal(false)}
            onSuccess={() => { setShowQuickDemoModal(false); refetchRestaurants(); }}
            basePath={basePath}
          />

          {/* Duplicate Restaurant Dialog */}
          <Dialog open={showDuplicateModal} onClose={() => { setShowDuplicateModal(false); setDuplicateLogoFile(null); setDuplicateLogoPreview(null); }} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700 }}>Duplicate Restaurant</DialogTitle>
            <DialogContent>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
                <Autocomplete
                  options={restaurants}
                  getOptionLabel={(option) => `${option.restaurantName} (${option.username})`}
                  value={restaurants.find((r) => r.restaurant_id === duplicateSourceId) || null}
                  onChange={(_, newVal) => setDuplicateSourceId(newVal ? newVal.restaurant_id : "")}
                  renderInput={(params) => <TextField {...params} label="Source Restaurant" />}
                  fullWidth
                />
                <TextField
                  label="New Restaurant Name *"
                  value={duplicateFormData.name}
                  onChange={(e) => setDuplicateFormData({ ...duplicateFormData, name: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="New Username *"
                  value={duplicateFormData.username}
                  onChange={(e) => setDuplicateFormData({ ...duplicateFormData, username: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Owner password * (6+ characters)"
                  type="password"
                  value={duplicateFormData.password}
                  onChange={(e) => setDuplicateFormData({ ...duplicateFormData, password: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Email (optional)"
                  type="email"
                  value={duplicateFormData.email}
                  onChange={(e) => setDuplicateFormData({ ...duplicateFormData, email: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Phone (optional)"
                  value={duplicateFormData.phone_number}
                  onChange={(e) => setDuplicateFormData({ ...duplicateFormData, phone_number: e.target.value })}
                  fullWidth
                />
                <FormControl fullWidth>
                  <InputLabel>Theme (optional — keeps source theme if empty)</InputLabel>
                  <Select
                    value={duplicateFormData.template_id}
                    onChange={(e) => setDuplicateFormData({ ...duplicateFormData, template_id: e.target.value })}
                    label="Theme (optional — keeps source theme if empty)"
                  >
                    <MenuItem value="">
                      <em>Keep source theme</em>
                    </MenuItem>
                    {templates.map((t) => (
                      <MenuItem key={t.id} value={t.id}>
                        {t.id}. {t.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Box>
                  <Button variant="outlined" component="label" sx={{ textTransform: "none" }}>
                    {duplicateLogoFile ? "Change Logo" : "Upload Logo (optional)"}
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setDuplicateLogoFile(file);
                          setDuplicateLogoPreview(URL.createObjectURL(file));
                        }
                      }}
                    />
                  </Button>
                  {duplicateLogoPreview && (
                    <Box sx={{ mt: 1, display: "flex", alignItems: "center", gap: 1 }}>
                      <img src={duplicateLogoPreview} alt="Logo preview" style={{ width: 60, height: 60, objectFit: "contain", borderRadius: 8, border: "1px solid #e2e8f0" }} />
                      <Button size="small" color="error" onClick={() => { setDuplicateLogoFile(null); setDuplicateLogoPreview(null); }}>Remove</Button>
                    </Box>
                  )}
                </Box>
                <div style={{ fontSize: 12, color: "#64748b", background: "#f8fafc", padding: 10, borderRadius: 8 }}>
                  Duplicates: all settings, categories, products (with images), branches, social media, slider images, badges, slogans.
                </div>
              </Box>
            </DialogContent>
            <DialogActions sx={{ padding: "12px 24px 20px" }}>
              <Button onClick={() => setShowDuplicateModal(false)} sx={{ textTransform: "none" }}>Cancel</Button>
              <LoadingButton
                variant="contained"
                loading={isDuplicating}
                disabled={!duplicateSourceId || !duplicateFormData.name || !duplicateFormData.username || Boolean(ownerPasswordProblem(duplicateFormData.password))}
                onClick={() => {
                  handleDuplicateRestaurant({
                    source_restaurant_id: parseInt(duplicateSourceId),
                    ...duplicateFormData,
                    ...(duplicateLogoFile ? { logoFile: duplicateLogoFile } : {}),
                  });
                  setShowDuplicateModal(false);
                  setDuplicateLogoFile(null);
                  setDuplicateLogoPreview(null);
                }}
                sx={{ textTransform: "none", background: "#8b5cf6" }}
              >
                Duplicate
              </LoadingButton>
            </DialogActions>
          </Dialog>
        </>
      ) : (
        <>
          <AddRestaurantForm data-owner-view={editTab === "owner" ? "true" : undefined}>
            {console.log(selectedProduct?.features)}
            <BackIcon
              className="owner-keep"
              onClick={() => {
                setEditTab("settings");
                reset();
                setSelectedIdForAction(null);
                setSelectedProduct(null);
                setShowAddComponent(false);
                handleOnDeleteImage();
                setIsEditMode(false);
                setIsViewOnly(false);
                setStudioNotice(null);
                // Remove restaurant ID from URL when closing
                setSearchParams({});
              }}
            />
            {isEditMode && !readOnly && !isSalesMode && selectedProduct?.restaurant_id && (
              <EditTabs className="owner-keep">
                <Tabs
                  value={editTab}
                  onChange={(e, value) => setEditTab(value)}
                  sx={{ "& .MuiTabs-indicator": { backgroundColor: "#5eabb1" }, "& .Mui-selected": { color: "#3d8f95 !important" } }}
                >
                  <Tab value="settings" label="Restaurant settings" sx={{ textTransform: "none", fontWeight: 600 }} />
                  <Tab value="owner" label="Owner dashboard" sx={{ textTransform: "none", fontWeight: 600 }} />
                </Tabs>
                {editTab === "owner" && (
                  <OwnerDashboardFrame>
                    <p>
                      Everything the owner of <b>{watch("name") || "this restaurant"}</b> sees, signed in as them: products, categories,
                      logo and every other section. Changes save straight to the restaurant.
                    </p>
                    <iframe
                      key={selectedProduct.restaurant_id}
                      title={`Owner dashboard of ${watch("name") || "this restaurant"}`}
                      src={`/superadmin/owner/${selectedProduct.restaurant_id}`}
                    />
                  </OwnerDashboardFrame>
                )}
              </EditTabs>
            )}
            {studioNotice && (
              <div role="status" style={{
                background: "#fff4e0",
                color: "#7a4a00",
                padding: "10px 16px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "13px",
                marginBottom: "8px",
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
              }}>
                <span>
                  {studioNotice.count} Studio change{studioNotice.count === 1 ? "" : "s"} filled in for {studioNotice.name}. Nothing is saved yet: check the form, then press Save.
                </span>
                <button type="button" onClick={() => setStudioNotice(null)} style={{ border: 0, background: "none", fontWeight: 700, cursor: "pointer", color: "inherit" }}>Dismiss</button>
              </div>
            )}
            {isViewOnly && (
              <div style={{
                background: "rgba(99,102,241,0.08)",
                color: "#6366f1",
                padding: "8px 16px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "13px",
                marginBottom: "8px",
              }}>
                View Only
              </div>
            )}

            <SettingsBar className="settings-bar">
              <SettingsBarRow>
                <SettingsBarTitle>
                  {isEditMode ? (watch("name") || "Edit restaurant") : "New restaurant"}
                  {isViewOnly && <span> · View only</span>}
                </SettingsBarTitle>
                {!isViewOnly && (
                  <LoadingButton
                    onClick={handleAddRestaurant}
                    loading={isPending || isEditing}
                    sx={{
                      background: "linear-gradient(135deg, #5eabb1 0%, #4a9ba0 100%)",
                      color: "white",
                      borderRadius: "10px",
                      fontWeight: 600,
                      fontSize: "14px",
                      padding: "9px 28px",
                      boxShadow: "0 4px 14px rgba(94,171,177,0.3)",
                      textTransform: "none",
                      "&:hover": { boxShadow: "0 6px 20px rgba(94,171,177,0.4)" },
                    }}
                  >
                    {isEditMode ? "Save changes" : "Add restaurant"}
                  </LoadingButton>
                )}
              </SettingsBarRow>
              <Tabs
                value={settingsTab}
                onChange={(e, value) => setSettingsTab(value)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{ minHeight: 40, "& .MuiTabs-indicator": { backgroundColor: "#5eabb1" }, "& .Mui-selected": { color: "#3d8f95 !important" } }}
              >
                {settingsTabs.map((t) => (
                  <Tab key={t.id} value={t.id} label={t.label} sx={{ textTransform: "none", fontWeight: 600, minHeight: 40 }} />
                ))}
              </Tabs>
            </SettingsBar>
            <SettingsPane hidden={settingsTab !== "general"}>
            {mainFields.map(({ label, name, required }) => (
              <TextField
                key={name}
                label={label}
                variant="outlined"
                name={name}
                {...register(name, {
                  ...(required ? { required: "Required" } : {}),
                  ...(name === "password" ? { minLength: { value: MIN_OWNER_PASSWORD, message: `At least ${MIN_OWNER_PASSWORD} characters` } } : {}),
                })}
                error={!isEmpty(formState?.errors?.[name])}
                helperText={
                  !isEmpty(formState?.errors?.[name]) && formState.errors?.[name].message
                }
                style={{ width: "30%" }}
                InputLabelProps={required ? { required: true } : undefined}
              />
            ))}
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel required>Language</InputLabel>
                <Select
                  label="Language"
                  {...register("languages", { required: "Required" })}
                  error={!isEmpty(formState?.errors?.languages)}
                  defaultValue={selectedProduct?.languages}
                >
                  <MenuItem value="en">En</MenuItem>
                  <MenuItem value="ar">Ar</MenuItem>
                  <MenuItem value="en&ar">En/Ar</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel required>Default Language</InputLabel>
                <Select
                  label="Default Language"
                  {...register("default_language", { required: "Required" })}
                  error={!isEmpty(formState?.errors?.default_language)}
                  defaultValue={selectedProduct?.default_language || "en"}
                >
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="ar">Arabic</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel required>Currency</InputLabel>
                <Select
                  label="Currency"
                  {...register("currency", { required: "Required" })}
                  error={!isEmpty(formState?.errors?.currency)}
                  defaultValue={selectedProduct?.currency}
                >
                  <MenuItem value="dollar">Dollar</MenuItem>
                  <MenuItem value="lb">Lb</MenuItem>
                  <MenuItem value="gram">Gram</MenuItem>
                  <MenuItem value="killogram">KilloGram</MenuItem>
                  <MenuItem value="IQD">Iraqi Dinar (IQD)</MenuItem>
                  <MenuItem value="JOD">Jordanian Dinar (JOD)</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ mb: 2 }}>
              <FormControl fullWidth required error={!isEmpty(formState?.errors?.country_code)}>
                <InputLabel>Country Code</InputLabel>
                <Select
                  label="Country Code"
                  {...register("country_code")}
                  defaultValue={selectedProduct?.country_code || "961"}
                >
                  <MenuItem value="961">Lebanon (+961)</MenuItem>
                  <MenuItem value="964">Iraq (+964)</MenuItem>
                  <MenuItem value="962">Jordan (+962)</MenuItem>
                  <MenuItem value="966">Saudi Arabia (+966)</MenuItem>
                  <MenuItem value="971">UAE (+971)</MenuItem>
                  <MenuItem value="974">Qatar (+974)</MenuItem>
                  <MenuItem value="965">Kuwait (+965)</MenuItem>
                  <MenuItem value="20">Egypt (+20)</MenuItem>
                </Select>
              </FormControl>
            </Box>
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "orders"}>
            {/* ── WhatsApp Order Message ── */}
            <Box sx={{ mb: 2, p: 2, border: "1px solid #e2e8f0", borderRadius: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700, color: "#0f172a" }}>
                WhatsApp Order Message
              </Typography>
              <Typography variant="caption" sx={{ display: "block", mb: 2, color: "#64748b" }}>
                Choose a message template that will be sent via WhatsApp when a customer places an order.
              </Typography>

              {/* Template Cards */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}>
                {[{ id: "", name: "Classic Clear (Default)", description: "Structured and easy to read — great default for most restaurants" }, ...WHATSAPP_TEMPLATES.filter(t => t.id !== "classic")].map((t) => {
                  const currentVal = watch("whatsapp_template_id") || "";
                  const isSelected = currentVal === t.id;
                  return (
                    <Box
                      key={t.id}
                      onClick={() => setValue("whatsapp_template_id", t.id)}
                      sx={{
                        p: 1.5,
                        border: isSelected ? "2px solid #3b82f6" : "1px solid #e2e8f0",
                        borderRadius: 1.5,
                        cursor: "pointer",
                        bgcolor: isSelected ? "#eff6ff" : "#fff",
                        transition: "all 0.15s",
                        "&:hover": { borderColor: "#93c5fd", bgcolor: isSelected ? "#eff6ff" : "#f8fafc" },
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                        <Box sx={{
                          width: 16, height: 16, borderRadius: "50%",
                          border: isSelected ? "5px solid #3b82f6" : "2px solid #cbd5e1",
                          bgcolor: isSelected ? "#fff" : "transparent",
                          flexShrink: 0,
                        }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#0f172a" }}>
                          {t.name}
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: "#64748b", ml: 3 }}>
                        {t.description}
                      </Typography>
                      {isSelected && (
                        <Box sx={{ mt: 1.5, p: 1.5, bgcolor: "#f1f5f9", borderRadius: 1, fontFamily: "monospace", fontSize: 11, whiteSpace: "pre-wrap", maxHeight: 220, overflowY: "auto", lineHeight: 1.5, color: "#334155" }}>
                          {buildTemplatePreview(t.id || "classic", watch("name") || "Restaurant", "", watch("features.whatsapp_item_format") || "default")}
                        </Box>
                      )}
                    </Box>
                  );
                })}

                {/* Custom Template Card */}
                {(() => {
                  const isCustom = watch("whatsapp_template_id") === "custom";
                  return (
                    <Box
                      onClick={() => setValue("whatsapp_template_id", "custom")}
                      sx={{
                        p: 1.5,
                        border: isCustom ? "2px solid #8b5cf6" : "1px solid #e2e8f0",
                        borderRadius: 1.5,
                        cursor: "pointer",
                        bgcolor: isCustom ? "#f5f3ff" : "#fff",
                        transition: "all 0.15s",
                        "&:hover": { borderColor: "#a78bfa", bgcolor: isCustom ? "#f5f3ff" : "#f8fafc" },
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                        <Box sx={{
                          width: 16, height: 16, borderRadius: "50%",
                          border: isCustom ? "5px solid #8b5cf6" : "2px solid #cbd5e1",
                          bgcolor: isCustom ? "#fff" : "transparent",
                          flexShrink: 0,
                        }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#0f172a" }}>
                          Custom Template
                        </Typography>
                        <Typography variant="caption" sx={{ px: 0.8, py: 0.2, bgcolor: "#8b5cf6", color: "#fff", borderRadius: 0.5, fontSize: 10, fontWeight: 600 }}>
                          ADVANCED
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: "#64748b", ml: 3 }}>
                        Build your own message template with variables
                      </Typography>

                      {isCustom && (
                        <Box sx={{ mt: 1.5 }}>
                          <Typography variant="caption" sx={{ display: "block", mb: 1, color: "#6d28d9", fontWeight: 600 }}>
                            Available Variables (click to insert):
                          </Typography>
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1.5 }}>
                            {TEMPLATE_VARIABLES.map((v) => (
                              <Box
                                key={v.key}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const ta = document.getElementById("custom-whatsapp-textarea");
                                  if (ta) {
                                    const start = ta.selectionStart;
                                    const end = ta.selectionEnd;
                                    const current = getValues("features.custom_whatsapp_template") || "";
                                    const updated = current.substring(0, start) + v.key + current.substring(end);
                                    setValue("features.custom_whatsapp_template", updated);
                                    setTimeout(() => { ta.focus(); ta.selectionStart = ta.selectionEnd = start + v.key.length; }, 0);
                                  } else {
                                    const current = getValues("features.custom_whatsapp_template") || "";
                                    setValue("features.custom_whatsapp_template", current + v.key);
                                  }
                                }}
                                title={v.label}
                                sx={{
                                  px: 0.8, py: 0.3, bgcolor: "#ede9fe", color: "#6d28d9", borderRadius: 0.5,
                                  fontSize: 11, fontFamily: "monospace", cursor: "pointer", userSelect: "none",
                                  "&:hover": { bgcolor: "#ddd6fe" },
                                }}
                              >
                                {v.key}
                              </Box>
                            ))}
                          </Box>

                          <textarea
                            id="custom-whatsapp-textarea"
                            value={watch("features.custom_whatsapp_template") || ""}
                            onChange={(e) => { e.stopPropagation(); setValue("features.custom_whatsapp_template", e.target.value); }}
                            onClick={(e) => e.stopPropagation()}
                            placeholder={"Example:\n📋 *{{restaurantName}} — New Order*\n━━━━━━━━━━━━━━━━━━\n\n📌 *Type:* {{orderType}}\n🕐 *Time:* {{timestamp}}\n\n*Items:*\n{{items}}\n\n━━━━━━━━━━━━━━━━━━\n💰 *Total: {{total}}*\n\n👤 {{customerName}}\n📞 {{customerPhone}}\n{{addressBlock}}\n{{tableBlock}}\n{{noteBlock}}\n{{mapLink}}"}
                            style={{
                              width: "100%", minHeight: 180, padding: 12, fontFamily: "monospace", fontSize: 12,
                              border: "1px solid #c4b5fd", borderRadius: 6, resize: "vertical",
                              backgroundColor: "#faf5ff", color: "#1e1b4b", lineHeight: 1.6,
                              outline: "none",
                            }}
                          />

                          {watch("features.custom_whatsapp_template") && (
                            <Box sx={{ mt: 1.5 }}>
                              <Typography variant="caption" sx={{ display: "block", mb: 0.5, color: "#6d28d9", fontWeight: 600 }}>
                                Live Preview:
                              </Typography>
                              <Box sx={{ p: 1.5, bgcolor: "#f1f5f9", borderRadius: 1, fontFamily: "monospace", fontSize: 11, whiteSpace: "pre-wrap", maxHeight: 250, overflowY: "auto", lineHeight: 1.5, color: "#334155" }}>
                                {buildTemplatePreview("custom", watch("name") || "Restaurant", watch("features.custom_whatsapp_template"), watch("features.whatsapp_item_format") || "default")}
                              </Box>
                            </Box>
                          )}
                        </Box>
                      )}
                    </Box>
                  );
                })()}
              </Box>

              {/* Item Format Selector */}
              <Typography variant="caption" sx={{ display: "block", mb: 1, color: "#475569", fontWeight: 600 }}>
                Item Format Style
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
                {ITEM_FORMATS.map((fmt) => {
                  const currentFmt = watch("features.whatsapp_item_format") || "default";
                  const isActive = currentFmt === fmt.id;
                  return (
                    <Box
                      key={fmt.id}
                      onClick={() => setValue("features.whatsapp_item_format", fmt.id)}
                      sx={{
                        flex: "1 1 calc(50% - 4px)", minWidth: 140,
                        p: 1, border: isActive ? "2px solid #3b82f6" : "1px solid #e2e8f0",
                        borderRadius: 1, cursor: "pointer",
                        bgcolor: isActive ? "#eff6ff" : "#fff",
                        transition: "all 0.15s",
                        "&:hover": { borderColor: "#93c5fd" },
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 600, color: "#0f172a", display: "block" }}>
                        {fmt.name}
                      </Typography>
                      <Box sx={{ fontFamily: "monospace", fontSize: 10, color: "#64748b", whiteSpace: "pre-wrap", mt: 0.5, lineHeight: 1.4 }}>
                        {fmt.example}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "design"}>
            {Number(getValues("template_id")) === 8 && (
              <Box sx={{ mb: 2 }}>
                <FormControl fullWidth>
                  <InputLabel>Landing Categories Per Row</InputLabel>
                  <Select
                    label="Landing Categories Per Row"
                    {...register("features.landing_columns")}
                    defaultValue={selectedProduct?.features?.landing_columns || 3}
                  >
                    <MenuItem value={1}>1 per row</MenuItem>
                    <MenuItem value={2}>2 per row</MenuItem>
                    <MenuItem value={3}>3 per row</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            )}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "payment"}>
            {/* ── Online Payment Settings ── */}
            <Box sx={{ mb: 2, p: 2, border: "1px solid #e2e8f0", borderRadius: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700, color: "#0f172a" }}>
                Online Payment
              </Typography>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!getValues("features.online_payment")}
                    onChange={(e) => setValue("features.online_payment", e.target.checked)}
                  />
                }
                label="Enable Online Payment"
              />
              {getValues("features.online_payment") && (
                <>
                  <TextField
                    {...register("features.stripe_publishable_key")}
                    label="Stripe Publishable Key"
                    variant="outlined"
                    fullWidth
                    placeholder="pk_live_..."
                    style={{ marginBottom: 12, marginTop: 8 }}
                    size="small"
                  />
                  <TextField
                    {...register("features.stripe_secret_key")}
                    label="Stripe Secret Key"
                    variant="outlined"
                    fullWidth
                    placeholder="sk_live_..."
                    type="password"
                    style={{ marginBottom: 12 }}
                    size="small"
                    helperText="Stored securely. Never exposed to the frontend."
                  />
                  <Typography variant="caption" sx={{ display: "block", mb: 1, color: "#64748b" }}>
                    Payment Methods (check all that apply):
                  </Typography>
                  {[
                    { value: "card", label: "Credit/Debit Card" },
                    { value: "whatsapp", label: "WhatsApp Order" },
                    { value: "cod", label: "Cash on Delivery" },
                    { value: "pay_at_store", label: "Pay at Store" },
                  ].map((method) => {
                    const currentMethods = getValues("features.payment_methods") || ["whatsapp"];
                    return (
                      <FormControlLabel
                        key={method.value}
                        control={
                          <Checkbox
                            checked={currentMethods.includes(method.value)}
                            onChange={(e) => {
                              const methods = [...currentMethods];
                              if (e.target.checked) {
                                if (!methods.includes(method.value)) methods.push(method.value);
                              } else {
                                const idx = methods.indexOf(method.value);
                                if (idx > -1) methods.splice(idx, 1);
                              }
                              setValue("features.payment_methods", methods);
                            }}
                          />
                        }
                        label={method.label}
                      />
                    );
                  })}
                </>
              )}
            </Box>

            {/* ── Checkout payment methods (shown in the cart, sent in the WhatsApp message) ── */}
            <Box sx={{ mb: 2, p: 2, border: "1px solid #e2e8f0", borderRadius: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 700, color: "#0f172a" }}>
                Checkout Payment Methods
              </Typography>
              <Typography variant="caption" sx={{ display: "block", mb: 1, color: "#64748b" }}>
                Customers choose one at checkout and it is added to the WhatsApp order. None checked = no payment question.
                {watch("features.online_payment") ? " Not used while Online Payment is enabled." : ""}
              </Typography>
              {[
                { value: "cod", label: "Cash on delivery" },
                { value: "omt", label: "OMT" },
                { value: "whish", label: "Whish" },
                { value: "visa", label: "Visa (card on delivery / pickup)" },
              ].map((method) => {
                const currentMethods = watch("features.checkout_payment_methods") || [];
                return (
                  <FormControlLabel
                    key={method.value}
                    control={
                      <Checkbox
                        checked={currentMethods.includes(method.value)}
                        onChange={(e) => {
                          const methods = currentMethods.filter((m) => m !== method.value);
                          if (e.target.checked) methods.push(method.value);
                          setValue("features.checkout_payment_methods", methods, { shouldDirty: true });
                        }}
                      />
                    }
                    label={method.label}
                  />
                );
              })}
            </Box>
            </SettingsPane>

            <SettingsPane hidden={settingsTab !== "content"}>
            {/* ── Announcement message (thin bar above the navbar + banner in the cart) ── */}
            <Box sx={{ mb: 2, p: 2, border: "1px solid #e2e8f0", borderRadius: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 700, color: "#0f172a" }}>
                Announcement Message
              </Typography>
              <Typography variant="caption" sx={{ display: "block", mb: 1, color: "#64748b" }}>
                e.g. "Free delivery for any order above $40". Shown in a thin bar at the top of the menu and in the cart. Keep it short.
              </Typography>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={watch("features.announcement_enabled") === true}
                    onChange={(e) => setValue("features.announcement_enabled", e.target.checked, { shouldDirty: true })}
                  />
                }
                label="Show announcement"
              />
              <TextField
                {...register("features.announcement_en")}
                label="Message (English)"
                variant="outlined"
                fullWidth
                size="small"
                inputProps={{ maxLength: 120 }}
                style={{ marginTop: 8, marginBottom: 12 }}
              />
              <TextField
                {...register("features.announcement_ar")}
                label="Message (Arabic)"
                variant="outlined"
                fullWidth
                size="small"
                inputProps={{ maxLength: 120, dir: "rtl" }}
                helperText="If one language is empty, the other is shown."
              />
            </Box>
            </SettingsPane>

            <SettingsPane hidden={settingsTab !== "design"}>
            <FormControl component="fieldset">
              <FormLabel component="legend">Square Dimension</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={squareDimension} onChange={handleSquareDimension} />}
                label="Square Dimension"
                {...register("square_dimension", { required: "Required" })}
              />
            </FormControl>
            <FormControl component="fieldset">
              <FormLabel component="legend">Has Slider</FormLabel>
              <FormControlLabel
                control={
                  <Checkbox 
                    {...register("has_slider")} 
                    defaultChecked={selectedProduct?.has_slider || false}
                    onChange={(e) => {
                      setValue("has_slider", e.target.checked);
                    }}
                  />
                }
                label="Enable Slider on Homepage"
              />
            </FormControl>
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "general"}>
            <FormControl component="fieldset">
              <FormLabel component="legend">Is Valid</FormLabel>
              <FormControlLabel
                control={
                  <Checkbox 
                    {...register("is_valid")} 
                    defaultChecked={selectedProduct?.is_valid !== undefined ? selectedProduct.is_valid : (selectedProduct?.IsValid !== undefined ? selectedProduct.IsValid : true)}
                    onChange={(e) => {
                      setValue("is_valid", e.target.checked);
                    }}
                  />
                }
                label="Restaurant is Valid/Active"
              />
            </FormControl>
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "payment"}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", mt: 1 }}>
              <TextField
                label="Payment Date (dd/mm/yyyy)"
                type="text"
                placeholder="17/3/2025"
                {...register("payment_date", {
                  setValueAs: (v) => {
                    if (!v) return null;
                    // Accept dd/mm/yyyy and convert to yyyy-mm-dd for API
                    const parts = v.split("/");
                    if (parts.length === 3) {
                      const [d, m, y] = parts;
                      return `${y.padStart(4, "20")}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
                    }
                    return v; // already yyyy-mm-dd
                  },
                })}
                InputLabelProps={{ shrink: true }}
                style={{ width: "180px" }}
              />
              <TextField
                label="Amount"
                type="number"
                inputProps={{ step: 0.01, min: 0 }}
                {...register("amount")}
                style={{ width: "120px" }}
              />
              <FormControl component="fieldset" style={{ display: "inline-flex" }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register("is_paid")}
                      defaultChecked={!!selectedProduct?.is_paid}
                      onChange={(e) => setValue("is_paid", e.target.checked)}
                    />
                  }
                  label="Is Paid"
                />
              </FormControl>
              <FormControl component="fieldset" style={{ display: "inline-flex" }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register("is_vip")}
                      defaultChecked={!!selectedProduct?.is_vip}
                      onChange={(e) => setValue("is_vip", e.target.checked)}
                    />
                  }
                  label="Is VIP"
                />
              </FormControl>
            </Box>
            {!readOnly && !isSalesMode && selectedProduct?.restaurant_id && <BillingPanel restaurantId={selectedProduct.restaurant_id} />}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "content"}>
            <FormSectionHeader>Slogan & Slogan Subtext</FormSectionHeader>
            <SloganSection onClick={() => setViewSloganSection(!viewSloganSection)}>
              {viewSloganSection ? "▼ Collapse" : "▶ Expand"} Slogan fields
              <Arrow />
            </SloganSection>
            <SloganBlock viewSloganSection={viewSloganSection}>
              <Box sx={{ width: "48%" }}>
                <TextField
                  label="Slogan (English)"
                  {...register("en_slogan")}
                  defaultValue={selectedProduct?.en_slogan || ""}
                  fullWidth
                  multiline
                  rows={2}
                />
              </Box>
              <Box sx={{ width: "48%" }}>
                <TextField
                  label="Slogan (Arabic)"
                  {...register("ar_slogan")}
                  defaultValue={selectedProduct?.ar_slogan || ""}
                  fullWidth
                  multiline
                  rows={2}
                />
              </Box>
              <Box sx={{ width: "48%" }}>
                <TextField
                  label="Slogan Subtext (English)"
                  {...register("en_slogan_subtext")}
                  defaultValue={selectedProduct?.en_slogan_subtext || ""}
                  fullWidth
                  multiline
                  rows={2}
                />
              </Box>
              <Box sx={{ width: "48%" }}>
                <TextField
                  label="Slogan Subtext (Arabic)"
                  {...register("ar_slogan_subtext")}
                  defaultValue={selectedProduct?.ar_slogan_subtext || ""}
                  fullWidth
                  multiline
                  rows={2}
                />
              </Box>
            </SloganBlock>
            {isTemplate3Or4 && selectedProduct && (
              <>
                <FormSectionHeader>Badges (theme3 & 4 hero)</FormSectionHeader>
                <Box sx={{ width: "100%", mt: 1, mb: 2 }}>
                <Button variant="outlined" size="small" onClick={openAddBadge} sx={{ mb: 1 }}>
                  Add Badge
                </Button>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {badgesList.map((b) => (
                    <Box
                      key={b.id}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        padding: "6px 10px",
                        border: "1px solid #ccc",
                        borderRadius: 1,
                        backgroundColor: "#fafafa",
                      }}
                    >
                      <span>{b.en_text || b.ar_text || "(no text)"}</span>
                      <Button size="small" onClick={() => openEditBadge(b)}>
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        onClick={() => deleteBadgeMutate(b.id)}
                      >
                        Delete
                      </Button>
                    </Box>
                  ))}
                </Box>
                </Box>
                <FormSectionHeader>Value Cards (theme3 & 4 – Why Us section)</FormSectionHeader>
                <Box sx={{ width: "100%", mt: 1, mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Section label & heading (e.g. &quot;Why Reflex&quot; / &quot;Food your pets will love&quot;)
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
                    <TextField
                      label="Section label (EN)"
                      size="small"
                      value={valueCardSectionForm.en_section_label}
                      onChange={(e) => setValueCardSectionForm((p) => ({ ...p, en_section_label: e.target.value }))}
                      sx={{ width: "220px" }}
                    />
                    <TextField
                      label="Section label (AR)"
                      size="small"
                      value={valueCardSectionForm.ar_section_label}
                      onChange={(e) => setValueCardSectionForm((p) => ({ ...p, ar_section_label: e.target.value }))}
                      sx={{ width: "220px" }}
                    />
                    <TextField
                      label="Section heading (EN)"
                      size="small"
                      value={valueCardSectionForm.en_section_heading}
                      onChange={(e) => setValueCardSectionForm((p) => ({ ...p, en_section_heading: e.target.value }))}
                      sx={{ minWidth: "260px", flex: 1 }}
                    />
                    <TextField
                      label="Section heading (AR)"
                      size="small"
                      value={valueCardSectionForm.ar_section_heading}
                      onChange={(e) => setValueCardSectionForm((p) => ({ ...p, ar_section_heading: e.target.value }))}
                      sx={{ minWidth: "260px", flex: 1 }}
                    />
                    <Button variant="contained" size="small" onClick={saveValueCardsSection}>
                      Update section
                    </Button>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Cards (icon + title + description)
                  </Typography>
                  <Button variant="outlined" size="small" onClick={openAddValueCard} sx={{ mb: 1 }}>
                    Add Value Card
                  </Button>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {valueCardsList.map((c) => (
                      <Box
                        key={c.id}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          padding: "6px 10px",
                          border: "1px solid #ccc",
                          borderRadius: 1,
                          backgroundColor: "#fafafa",
                        }}
                      >
                        <span>{c.en_title || c.ar_title || "(no title)"}</span>
                        <Button size="small" onClick={() => openEditValueCard(c)}>
                          Edit
                        </Button>
                        <Button size="small" color="error" onClick={() => deleteValueCardMutate(c.id)}>
                          Delete
                        </Button>
                      </Box>
                    ))}
                  </Box>
                </Box>
                {isTemplate3Or4 && (
                  <>
                    <FormSectionHeader>About us (theme3 & 4 – popup)</FormSectionHeader>
                    <Box sx={{ width: "100%", mt: 1, mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Title, subtitle, story, values heading, footer. Shown in About us popup from navbar.
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
                        <TextField label="Title (EN)" size="small" value={aboutUsSectionForm.en_title} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, en_title: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Title (AR)" size="small" value={aboutUsSectionForm.ar_title} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, ar_title: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Subtitle (EN)" size="small" value={aboutUsSectionForm.en_subtitle} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, en_subtitle: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Subtitle (AR)" size="small" value={aboutUsSectionForm.ar_subtitle} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, ar_subtitle: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Story title (EN)" size="small" value={aboutUsSectionForm.en_story_title} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, en_story_title: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Story title (AR)" size="small" value={aboutUsSectionForm.ar_story_title} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, ar_story_title: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Values title (EN)" size="small" value={aboutUsSectionForm.en_values_title} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, en_values_title: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Values title (AR)" size="small" value={aboutUsSectionForm.ar_values_title} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, ar_values_title: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Footer (EN)" size="small" value={aboutUsSectionForm.en_footer} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, en_footer: e.target.value }))} sx={{ width: "200px" }} />
                        <TextField label="Footer (AR)" size="small" value={aboutUsSectionForm.ar_footer} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, ar_footer: e.target.value }))} sx={{ width: "200px" }} />
                        <Button variant="contained" size="small" onClick={saveAboutUsSection}>Update section</Button>
                      </Box>
                      <TextField label="Story (EN)" size="small" multiline rows={2} fullWidth value={aboutUsSectionForm.en_story} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, en_story: e.target.value }))} sx={{ mb: 1 }} />
                      <TextField label="Story (AR)" size="small" multiline rows={2} fullWidth value={aboutUsSectionForm.ar_story} onChange={(e) => setAboutUsSectionForm((p) => ({ ...p, ar_story: e.target.value }))} sx={{ mb: 2 }} />
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Value cards (icon: heart, leaf, users, award)</Typography>
                      <Button variant="outlined" size="small" onClick={openAddAboutUsValue} sx={{ mb: 1 }}>Add value</Button>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {aboutUsValuesList.map((v) => (
                          <Box key={v.id} sx={{ display: "flex", alignItems: "center", gap: 1, padding: "6px 10px", border: "1px solid #ccc", borderRadius: 1, backgroundColor: "#fafafa" }}>
                            <span>{v.en_title || v.ar_title || "(no title)"}</span>
                            <Button size="small" onClick={() => openEditAboutUsValue(v)}>Edit</Button>
                            <Button size="small" color="error" onClick={() => deleteAboutUsValueMutate(v.id)}>Delete</Button>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </>
                )}
                <FormSectionHeader>Stats section (theme3 & 4 – Trusted by owners)</FormSectionHeader>
                <Box sx={{ width: "100%", mt: 1, mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Title &amp; subtitle (e.g. &quot;Trusted by 5,000+ owners&quot; / &quot;Across the region&quot;). Add stat items below; use &quot;Products count&quot; for live product count from DB.
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
                    <TextField label="Title (EN)" size="small" value={statsSectionForm.en_title} onChange={(e) => setStatsSectionForm((p) => ({ ...p, en_title: e.target.value }))} sx={{ width: "220px" }} />
                    <TextField label="Title (AR)" size="small" value={statsSectionForm.ar_title} onChange={(e) => setStatsSectionForm((p) => ({ ...p, ar_title: e.target.value }))} sx={{ width: "220px" }} />
                    <TextField label="Subtitle (EN)" size="small" value={statsSectionForm.en_subtitle} onChange={(e) => setStatsSectionForm((p) => ({ ...p, en_subtitle: e.target.value }))} sx={{ width: "220px" }} />
                    <TextField label="Subtitle (AR)" size="small" value={statsSectionForm.ar_subtitle} onChange={(e) => setStatsSectionForm((p) => ({ ...p, ar_subtitle: e.target.value }))} sx={{ width: "220px" }} />
                    <Button variant="contained" size="small" onClick={saveStatsSection}>Update section</Button>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Stat items (value + label, or Products count from DB)</Typography>
                  <Button variant="outlined" size="small" onClick={openAddStatItem} sx={{ mb: 1 }}>Add stat item</Button>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {(statItemsList || []).map((item) => (
                      <Box key={item.id} sx={{ display: "flex", alignItems: "center", gap: 1, padding: "6px 10px", border: "1px solid #ccc", borderRadius: 1, backgroundColor: "#fafafa" }}>
                        <span>{item.value_type === "products_count" ? "(Products count)" : (item.value || "—")} – {item.en_label || item.ar_label || "(no label)"}</span>
                        <Button size="small" onClick={() => openEditStatItem(item)}>Edit</Button>
                        <Button size="small" color="error" onClick={() => deleteStatItemMutate(item.id)}>Delete</Button>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </>
            )}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "design"}>
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel required>Category Type</InputLabel>
                <Select
                  label="Category Type"
                  {...register("category_type", { required: "Required" })}
                  error={!isEmpty(formState?.errors?.category_type)}
                  defaultValue={selectedProduct?.category_type}
                >
                  <MenuItem value="vertical-category">vertical-category</MenuItem>
                  <MenuItem value="horizantal-withoutIcon">horizantal-withoutIcon</MenuItem>

                </Select>
              </FormControl>
            </Box>
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel required>Font</InputLabel>
                <Select
                  label="Font"
                  {...register("font", { required: "Required" })}
                  error={!isEmpty(formState?.errors?.font)}
                  defaultValue={selectedProduct?.font}
                >
                  <MenuItem value="Arial">Arial</MenuItem>
                  <MenuItem value="Times New Roman">Times New Roman</MenuItem>
                  <MenuItem value="Courier New">Courier New</MenuItem>
                  <MenuItem value="Georgia">Georgia</MenuItem>
                  <MenuItem value="Verdana">Verdana</MenuItem>
                  <MenuItem value="Roboto Flex">Roboto Flex</MenuItem>
                  <MenuItem value="Teko">Teko</MenuItem>
                  <MenuItem value="Gotu">Gotu</MenuItem>


                </Select>
              </FormControl>
            </Box>

            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel required>Font Size</InputLabel>
                <Select
                  label="Font Size"
                  {...register("font_size", { required: "Required" })}
                  error={!isEmpty(formState?.errors?.font_size)}
                  defaultValue={selectedProduct?.font_size}
                >
                  <MenuItem value="14px">14px</MenuItem>
                  <MenuItem value="15px">15px</MenuItem>
                  <MenuItem value="16px">16px</MenuItem>
                  <MenuItem value="17px">17px</MenuItem>
                  <MenuItem value="18px">18px</MenuItem>

                </Select>
              </FormControl>
            </Box>
            </SettingsPane>


            <SettingsPane hidden={settingsTab !== "general"}>
            <UploadPhoto
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            {imageUrl ? (
              <Button
                variant="contained"
                color="error"
                style={{ width: "150px", height: "40px" }}
                onClick={() => handleOnDeleteImage()}
              >
                Delete
              </Button>
            ) : (
              <UploadBtn onClick={handleButtonClick}>Upload Image</UploadBtn>
            )}
            {!imageUrl && !getValues().image && (
              <UploadImageText>{fileErrMsg}</UploadImageText>
            )}
            {imageUrl && <UploadedImage src={imageUrl} alt="Uploaded" />}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "design"}>
            <FormSectionHeader>Theme colors</FormSectionHeader>
            <ColorSection onClick={() => setViewColorSection(!viewColorSection)}>
              {viewColorSection ? "▼ Collapse" : "▶ Expand"} Color Section
              <Arrow />
            </ColorSection>
            <ColorsBlock viewColorSection={viewColorSection}>

              <Box sx={{ width: "32%", marginTop: "5px" }}>
                <FormControl fullWidth>
                  <InputLabel required>Template</InputLabel>
                  <Select
                    label="Template"
                    {...register("template_id", { required: "Required" })}
                    error={!isEmpty(formState?.errors?.template_id)}
                    onChange={handletemplate}
                    value={watch("template_id") ?? selectedProduct?.template_id ?? ""}
                  >
                    {templates.map(({ name, id, description }) => (
                      <MenuItem key={id} value={id}>
                        <span><strong>{id}.</strong> {name} <span style={{ color: "#999", fontSize: 12 }}>— {description}</span></span>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              {/* Color Presets */}
              {Number(template) > 0 && (
                <Box sx={{ width: "100%", mt: 2, mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700, color: "#555", textTransform: "uppercase", fontSize: 11, letterSpacing: 1 }}>
                    Quick Presets
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                    {COLOR_PRESETS.map((preset) => (
                      <Box
                        key={preset.name}
                        onClick={() => {
                          const keys = getColorKeysForTemplate(Number(template));
                          keys.forEach((key) => {
                            if (preset.colors[key]) {
                              setValue(`theme.[${key}]`, preset.colors[key]);
                            }
                          });
                        }}
                        sx={{
                          cursor: "pointer",
                          border: "1px solid #ddd",
                          borderRadius: 2,
                          padding: "10px 16px",
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          transition: "all 0.2s",
                          "&:hover": { borderColor: preset.colors.mainColor, boxShadow: `0 2px 8px ${preset.colors.mainColor}30` },
                        }}
                      >
                        <Box sx={{ display: "flex", gap: 0.5 }}>
                          <Box sx={{ width: 16, height: 16, borderRadius: "50%", border: "1px solid #ccc", backgroundColor: preset.colors.backgroundColor }} />
                          <Box sx={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: preset.colors.mainColor }} />
                          <Box sx={{ width: 16, height: 16, borderRadius: "50%", border: "1px solid #ccc", backgroundColor: preset.colors.textColor }} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>{preset.name}</Typography>
                          <Typography sx={{ fontSize: 10, color: "#999" }}>{preset.description}</Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}

              {/* Color groups — organized by purpose, with color pickers */}
              {/* Parent restaurants (with children) only need general colors for the landing page */}
              {selectedProduct && restaurants.some(r => r.parent_id === selectedProduct.restaurant_id) && (
                <Box sx={{ mt: 1, mb: 1, p: 1.5, bgcolor: "#e3f2fd", borderRadius: 1, fontSize: 12, color: "#1565c0" }}>
                  This is a parent restaurant. Only general colors apply to the landing page. Each child restaurant manages its own theme independently.
                </Box>
              )}
              {getColorGroupsForTemplate(Number(template))
                .filter(group => {
                  const isParent = selectedProduct && restaurants.some(r => r.parent_id === selectedProduct.restaurant_id);
                  return !isParent || group.key === "general";
                })
                .map((group) => (
                <Box key={group.key} sx={{ width: "100%", mt: 2 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700, color: "#555", textTransform: "uppercase", fontSize: 11, letterSpacing: 1 }}>
                    {group.title}
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {group.colors.map(({ key, label }) => {
                      const val = watch(`theme.[${key}]`) || selectedProduct?.theme?.[key] || (key === "homepageBackgroundColor" ? "#ffffff" : "");
                      return (
                        <Box key={key} sx={{ display: "flex", alignItems: "center", gap: 1, width: "32%", minWidth: 240, mb: 0.5 }}>
                          <input
                            type="color"
                            value={val || "#ffffff"}
                            onChange={(e) => setValue(`theme.[${key}]`, e.target.value)}
                            style={{ width: 36, height: 36, border: "1px solid #ddd", cursor: "pointer", borderRadius: 6, padding: 2 }}
                          />
                          <TextField
                            size="small"
                            variant="outlined"
                            {...register(`theme.[${key}]`)}
                            defaultValue={val}
                            placeholder="#ffffff"
                            style={{ width: 110 }}
                          />
                          <Typography variant="caption" sx={{ color: "#888", fontSize: 11 }}>{label}</Typography>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              ))}
            </ColorsBlock>
            {/* Loading screen: theme.splashBackground / splashBar / splashInk / splashLogo / splashName, saved with the theme */}
            {Number(template) > 0 && selectedProduct?.restaurant_id && (
              <Box sx={{ width: "100%", mt: 3, mb: 2 }} id="loading-screen">
                <FormSectionHeader>Loading screen</FormSectionHeader>
                <SplashEditor
                  restaurantId={selectedProduct.restaurant_id}
                  defaultLanguage={watch("default_language") || selectedProduct.default_language}
                  watch={watch}
                  setValue={setValue}
                  disabled={isViewOnly}
                />
              </Box>
            )}
            {isTemplate4 && (
              <>
                <FormSectionHeader>Category / Shop layout (theme4)</FormSectionHeader>
                <FormControl fullWidth sx={{ mb: 2, maxWidth: 400 }}>
                  <InputLabel>Layout</InputLabel>
                  <Select
                    label="Layout"
                    {...register("theme.[categoryDisplayMode]")}
                    defaultValue={selectedProduct?.theme?.categoryDisplayMode ?? "classic"}
                    onChange={(e) => setValue("theme.[categoryDisplayMode]", e.target.value)}
                  >
                    <MenuItem value="classic">Classic (categories on home, product list on separate page)</MenuItem>
                    <MenuItem value="shop">Shop (categories and products on one page)</MenuItem>
                  </Select>
                </FormControl>
              </>
            )}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "features"}>
            <FormSectionHeader>Features</FormSectionHeader>
            <FeaturesSection onClick={() => setViewFeaturesSection(!viewFeaturesSection)}>
              {viewFeaturesSection ? "▼ Collapse" : "▶ Expand"} Feature Section
              <Arrow />
            </FeaturesSection>
            <FeaturesBlock viewFeaturesSection={viewFeaturesSection}>
              {ALL_FEATURES.map((feature) => (
                <FormControl key={feature.key} component="fieldset" style={{ display: "flex", flexDirection: "row", minWidth: "32%" }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...register(`features.${feature.key}`)}
                        defaultChecked={getValues(`features.${feature.key}`) ?? feature.defaultValue}
                        onChange={(e) => {
                          setValue("features", {
                            ...getValues("features"),
                            [feature.key]: e.target.checked,
                          });
                        }}
                      />
                    }
                    label={feature.label}
                  />
                </FormControl>
              ))}
            </FeaturesBlock>
            {selectedProduct?.id && (
              <MessageCredits restaurantId={selectedProduct.id} />
            )}
            {getValues("features.google_maps_integrated") && (
              <TextField
                {...register("google_maps_api_key")}
                label="Google Maps API Key"
                variant="outlined"
                fullWidth
                placeholder="Enter your Google Maps API key"
                style={{ marginBottom: 16 }}
                helperText="Required when Google Maps integration is enabled."
              />
            )}
            {getValues("features.meta_pixel") && (
              <TextField
                {...register("meta_pixel_id")}
                label="Meta Pixel ID"
                variant="outlined"
                fullWidth
                placeholder="Enter Meta Pixel ID (e.g., 1234567890123456)"
                style={{ marginBottom: 16 }}
                helperText="Get this from Meta Events Manager. Events fire automatically."
              />
            )}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "content"}>
            {(Number(template) === 3 || Number(template) === 4) && (
              <FormControl component="fieldset" style={{ display: "flex", flexDirection: "row" }}>
                <FormLabel component="legend">Theme 3 & 4</FormLabel>
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register("show_about_us")}
                      defaultChecked={getValues("show_about_us") ?? true}
                      onChange={(e) => setValue("show_about_us", e.target.checked)}
                    />
                  }
                  label="Show About Us"
                />
              </FormControl>
            )}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "design"}>
            {(Number(template) === 1 || Number(template) === 2 || Number(template) === 3 || Number(template) === 4) && (
              <>
                <FormControl component="fieldset" style={{ display: "flex", flexDirection: "row" }}>
                  <FormLabel component="legend">Theme 1, 2, 3 & 4</FormLabel>
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...register("show_all_items_category")}
                        defaultChecked={getValues("show_all_items_category") ?? false}
                        onChange={(e) => setValue("show_all_items_category", e.target.checked)}
                      />
                    }
                    label="Show All Items Category"
                  />
                </FormControl>
                {getValues("show_all_items_category") && (
                  <Box sx={{ width: "30%" }}>
                    <FormControl fullWidth>
                      <InputLabel>All Items Style</InputLabel>
                      <Select
                        label="All Items Style"
                        error={!isEmpty(formState?.errors?.all_items_style)}
                        value={getValues("all_items_style") || selectedProduct?.all_items_style || "grid"}
                        onChange={(e) => {
                          setValue("all_items_style", e.target.value, { shouldValidate: true });
                        }}
                      >
                        <MenuItem value="grid">Grid (Default)</MenuItem>
                        <MenuItem value="list">List (Image Left, Details Right)</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                )}
              </>
            )}
            {(Number(template) === 1 || Number(template) === 2) && (
              <FormControl
                component="fieldset"
                style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}
              >
                <FormLabel component="legend">Theme 1 &amp; 2 — menu slider</FormLabel>
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register("show_slider_image")}
                      defaultChecked={
                        !!(
                          selectedProduct?.show_slider_image === true ||
                          selectedProduct?.show_slider_image === 1
                        )
                      }
                      onChange={(e) =>
                        setValue("show_slider_image", e.target.checked)
                      }
                    />
                  }
                  label="Show slider on menu (theme3-style carousel). Add images in Restaurant Dashboard → Slider images."
                />
              </FormControl>
            )}
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "general"}>
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel>Business Type</InputLabel>
                <Select
                  label="Business Type"
                  error={!isEmpty(formState?.errors?.business_type)}
                  value={getValues("business_type") || selectedProduct?.business_type || "restaurant"}
                  onChange={(e) => {
                    setValue("business_type", e.target.value, { shouldValidate: true });
                  }}
                >
                  <MenuItem value="restaurant">Restaurant (Menu)</MenuItem>
                  <MenuItem value="business">Business (Products)</MenuItem>
                  <MenuItem value="clinic">Clinic / Aesthetic Center</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ width: "30%" }}>
              <FormControl fullWidth>
                <InputLabel>Parent Restaurant</InputLabel>
                <Select
                  label="Parent Restaurant"
                  value={getValues("parent_id") || selectedProduct?.parent_id || ""}
                  onChange={(e) => {
                    setValue("parent_id", e.target.value, { shouldValidate: true });
                  }}
                >
                  <MenuItem value="">None (Independent)</MenuItem>
                  {restaurants
                    .filter((r) => r.restaurant_id !== selectedProduct?.restaurant_id)
                    .map((r) => (
                      <MenuItem key={r.restaurant_id} value={r.restaurant_id}>
                        {r.restaurantName} (ID: {r.restaurant_id})
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
            </SettingsPane>
            <SettingsPane hidden={settingsTab !== "design"}>
            {(Number(template) === 2 || Number(template) === 3) && (
              <Box sx={{ width: "30%" }}>
                <FormControl fullWidth>
                  <InputLabel>Product details carousel style</InputLabel>
                  <Select
                    label="Product details carousel style"
                    value={getValues("product_details_carousel_style") || selectedProduct?.product_details_carousel_style || "normal"}
                    onChange={(e) => {
                      setValue("product_details_carousel_style", e.target.value, { shouldValidate: true });
                    }}
                  >
                    <MenuItem value="normal">Normal (default)</MenuItem>
                    <MenuItem value="pagination-fraction">Pagination fraction</MenuItem>
                    <MenuItem value="effect-cards">Effect Cards</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            )}
            </SettingsPane>

          </AddRestaurantForm>
        </>
      )}
      <Dialog open={valueCardDialogOpen} onClose={() => setValueCardDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingValueCard ? "Edit Value Card" : "Add Value Card"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <TextField
              label="Title (English)"
              value={valueCardForm.en_title}
              onChange={(e) => setValueCardForm((p) => ({ ...p, en_title: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Title (Arabic)"
              value={valueCardForm.ar_title}
              onChange={(e) => setValueCardForm((p) => ({ ...p, ar_title: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Description (English)"
              value={valueCardForm.en_description}
              onChange={(e) => setValueCardForm((p) => ({ ...p, en_description: e.target.value }))}
              fullWidth
              multiline
              rows={2}
            />
            <TextField
              label="Description (Arabic)"
              value={valueCardForm.ar_description}
              onChange={(e) => setValueCardForm((p) => ({ ...p, ar_description: e.target.value }))}
              fullWidth
              multiline
              rows={2}
            />
            <FormControl fullWidth>
              <InputLabel>Icon</InputLabel>
              <Select
                value={valueCardForm.icon_type}
                label="Icon"
                onChange={(e) => setValueCardForm((p) => ({ ...p, icon_type: e.target.value }))}
              >
                {BADGE_ICON_TYPES.map((t) => (
                  <MenuItem key={t.value} value={t.value}>
                    {t.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setValueCardDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveValueCard}>
            {editingValueCard ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={aboutUsValueDialogOpen} onClose={() => setAboutUsValueDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingAboutUsValue ? "Edit About us value" : "Add About us value"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <TextField label="Title (EN)" value={aboutUsValueForm.en_title} onChange={(e) => setAboutUsValueForm((p) => ({ ...p, en_title: e.target.value }))} fullWidth />
            <TextField label="Title (AR)" value={aboutUsValueForm.ar_title} onChange={(e) => setAboutUsValueForm((p) => ({ ...p, ar_title: e.target.value }))} fullWidth />
            <TextField label="Description (EN)" value={aboutUsValueForm.en_description} onChange={(e) => setAboutUsValueForm((p) => ({ ...p, en_description: e.target.value }))} fullWidth multiline rows={2} />
            <TextField label="Description (AR)" value={aboutUsValueForm.ar_description} onChange={(e) => setAboutUsValueForm((p) => ({ ...p, ar_description: e.target.value }))} fullWidth multiline rows={2} />
            <FormControl fullWidth>
              <InputLabel>Icon</InputLabel>
              <Select value={aboutUsValueForm.icon_type} label="Icon" onChange={(e) => setAboutUsValueForm((p) => ({ ...p, icon_type: e.target.value }))}>
                <MenuItem value="heart">Heart</MenuItem>
                <MenuItem value="leaf">Leaf</MenuItem>
                <MenuItem value="users">Users</MenuItem>
                <MenuItem value="award">Award</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAboutUsValueDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveAboutUsValue}>{editingAboutUsValue ? "Save" : "Add"}</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={statItemDialogOpen} onClose={() => setStatItemDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingStatItem ? "Edit Stat Item" : "Add Stat Item"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                value={statItemForm.value_type}
                label="Type"
                onChange={(e) => setStatItemForm((p) => ({ ...p, value_type: e.target.value }))}
              >
                <MenuItem value="static">Static (custom value)</MenuItem>
                <MenuItem value="products_count">Products count (from DB)</MenuItem>
              </Select>
            </FormControl>
            {statItemForm.value_type === "static" && (
              <TextField
                label="Value (e.g. 24h, 100%)"
                value={statItemForm.value}
                onChange={(e) => setStatItemForm((p) => ({ ...p, value: e.target.value }))}
                fullWidth
              />
            )}
            <TextField label="Label (EN)" value={statItemForm.en_label} onChange={(e) => setStatItemForm((p) => ({ ...p, en_label: e.target.value }))} fullWidth />
            <TextField label="Label (AR)" value={statItemForm.ar_label} onChange={(e) => setStatItemForm((p) => ({ ...p, ar_label: e.target.value }))} fullWidth />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatItemDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveStatItem}>{editingStatItem ? "Save" : "Add"}</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={badgeDialogOpen} onClose={() => setBadgeDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingBadge ? "Edit Badge" : "Add Badge"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <TextField
              label="Text (English)"
              value={badgeForm.en_text}
              onChange={(e) => setBadgeForm((p) => ({ ...p, en_text: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Text (Arabic)"
              value={badgeForm.ar_text}
              onChange={(e) => setBadgeForm((p) => ({ ...p, ar_text: e.target.value }))}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Icon</InputLabel>
              <Select
                value={badgeForm.icon_type}
                label="Icon"
                onChange={(e) => setBadgeForm((p) => ({ ...p, icon_type: e.target.value }))}
              >
                {BADGE_ICON_TYPES.map((t) => (
                  <MenuItem key={t.value} value={t.value}>
                    {t.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBadgeDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveBadge}>
            {editingBadge ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

// ── Quick Demo Dialog ──
function QuickDemoDialog({ open, onClose, onSuccess, basePath = "/restaurants" }) {
  const { data: demoTemplates, isLoading: loadingTemplates } = useGetQuickDemoTemplates(basePath);
  const { createDemo, isPending } = useCreateQuickDemo({ basePath,
    onSuccess: (data) => {
      setResult(data);
    },
  });

  // Omega import hooks
  const { fetchPreview, isFetching, previewData, resetPreview } = useFetchOmegaPreview();
  const { importOmega, isImporting } = useImportFromOmega({
    onSuccess: (data) => { setResult(data); },
  });
  // Thrubits import hooks
  const { fetchThrubitsPreview, isFetchingThrubits, thrubitsPreviewData, resetThrubitsPreview } = useFetchThrubitsPreview();
  const { importThrubits, isImportingThrubits } = useImportFromThrubits({
    onSuccess: (data) => { setResult(data); },
  });

  const [mode, setMode] = useState("template"); // "template" | "import"
  const [importSource, setImportSource] = useState("omega"); // "omega" | "thrubits"
  const [omegaSlug, setOmegaSlug] = useState("");
  const [thrubitsSlug, setThrubitsSlug] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  // The owner password is typed here (required, 6+), prefilled with a suggestion
  // that can be kept or overwritten. Nothing is generated on the server.
  const [password, setPassword] = useState(() => suggestPassword());
  const passwordProblem = ownerPasswordProblem(password);
  const [templateId, setTemplateId] = useState(3);
  const [colorPreset, setColorPreset] = useState("Clean Teal");
  const [currency, setCurrency] = useState("dollar");
  const [languages, setLanguages] = useState("en&ar");
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [result, setResult] = useState(null);

  const selectedTemplate = demoTemplates?.find((t) => t.file === businessType);

  // Auto-fill name from import preview (Omega or Thrubits)
  const activePreview = importSource === "thrubits" ? thrubitsPreviewData : previewData;
  useEffect(() => {
    if (activePreview?.name && mode === "import") {
      setName(activePreview.name);
      const autoUser = activePreview.name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 20);
      setUsername(autoUser);
      if (activePreview.currency) setCurrency(activePreview.currency === "lbp" ? "lbp" : "dollar");
    }
  }, [activePreview, mode]);

  const handleCreate = () => {
    if (mode === "import") {
      if (!name || !username || !activePreview || passwordProblem) return;
      const commonConfig = { restaurantName: name, username, password, templateId, colorPreset, currency, languages, defaultLanguage: "en" };
      if (importSource === "thrubits") {
        if (!thrubitsSlug) return;
        importThrubits({ thrubitsSlug, ...commonConfig });
      } else {
        if (!omegaSlug) return;
        importOmega({ omegaSlug, ...commonConfig });
      }
    } else {
      if (!businessType || !name || !username || passwordProblem) return;
      const payload = new FormData();
      payload.append("businessType", businessType);
      payload.append("restaurantName", name);
      payload.append("username", username);
      payload.append("password", password);
      payload.append("templateId", templateId);
      payload.append("colorPreset", colorPreset);
      payload.append("currency", currency);
      payload.append("languages", languages);
      payload.append("defaultLanguage", "en");
      if (logoFile) payload.append("logo", logoFile);
      createDemo(payload);
    }
  };

  const handleClose = () => {
    if (result) onSuccess();
    else onClose();
    setResult(null);
    setBusinessType("");
    setName("");
    setUsername("");
    setPassword(suggestPassword());
    setLogoFile(null);
    setLogoPreview(null);
    setOmegaSlug("");
    resetPreview();
    setMode("template");
  };

  const handleFetchOmega = () => {
    if (!omegaSlug) return;
    fetchPreview(omegaSlug);
  };

  const businessIcons = {
    restaurant: "🍽️", cafe: "☕", pizza: "🍕", "flower-shop": "🌸",
    cosmetics: "💄", bakery: "🧁", grocery: "🛒", "gym-supplements": "💪", "balloon-shop": "🎈",
    burger: "🍔", "organic-beauty": "🌿", "charms-accessories": "🎀",
    jewelry: "💍", "gift-shop": "🎁", "mens-clothing": "👔", "womens-clothing": "👗",
  };

  const isCreateDisabled = Boolean(passwordProblem) || (mode === "import"
    ? !activePreview || !name || !username
    : !businessType || !name || !username);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 20 }}>
        Quick Demo
        <Typography variant="body2" color="text.secondary">
          Create a fully populated demo restaurant in seconds
        </Typography>
      </DialogTitle>
      <DialogContent>
        {result ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <Typography variant="h5" sx={{ mb: 1, color: "#10b981" }}>
              {mode === "import" ? "Import Complete!" : "Demo Created!"}
            </Typography>
            <Typography variant="body1" sx={{ mb: 0.5, fontWeight: 600 }}>{result.restaurant.name}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {result.summary.categories} categories, {result.summary.products} products
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              Username: <strong>{result.restaurant.username}</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              Password: <strong style={{ userSelect: "all", fontFamily: "monospace" }}>{password}</strong>
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1.5 }}>
              The owner signs in with this password and can change it in Settings → Password.
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              URL: <a href={`/${result.restaurant.username}`} target="_blank" rel="noopener noreferrer">/{result.restaurant.username}</a>
            </Typography>
            {mode === "import" && (
              <Alert severity="success" sx={{ textAlign: "left", mt: 2 }}>
                All images have been downloaded and uploaded to our servers.
              </Alert>
            )}
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mt: 1 }}>
            {/* Mode Toggle */}
            <Box sx={{ display: "flex", bgcolor: "#f3f4f6", borderRadius: 2, p: 0.5 }}>
              <Box
                onClick={() => { setMode("template"); resetPreview(); }}
                sx={{
                  flex: 1, py: 1, textAlign: "center", borderRadius: 1.5, cursor: "pointer",
                  fontWeight: 600, fontSize: 13, transition: "all 0.2s",
                  bgcolor: mode === "template" ? "#6d28d9" : "transparent",
                  color: mode === "template" ? "#fff" : "#666",
                }}
              >
                Use Template
              </Box>
              <Box
                onClick={() => { setMode("import"); setBusinessType(""); }}
                sx={{
                  flex: 1, py: 1, textAlign: "center", borderRadius: 1.5, cursor: "pointer",
                  fontWeight: 600, fontSize: 13, transition: "all 0.2s",
                  bgcolor: mode === "import" ? "#6d28d9" : "transparent",
                  color: mode === "import" ? "#fff" : "#666",
                }}
              >
                Import from URL
              </Box>
            </Box>

            {mode === "import" ? (
              <>
                {/* Import Source Toggle */}
                <Box sx={{ display: "flex", gap: 0, bgcolor: "#f1f5f9", borderRadius: 2, p: 0.5, mb: 1 }}>
                  {[{ key: "omega", label: "Omega" }, { key: "thrubits", label: "Thrubits" }].map((s) => (
                    <Box key={s.key}
                      onClick={() => { setImportSource(s.key); resetPreview(); resetThrubitsPreview(); }}
                      sx={{
                        flex: 1, py: 0.5, textAlign: "center", borderRadius: 1.5, cursor: "pointer",
                        fontWeight: 600, fontSize: 12, transition: "all 0.2s",
                        bgcolor: importSource === s.key ? "#8b5cf6" : "transparent",
                        color: importSource === s.key ? "#fff" : "#666",
                      }}>
                      {s.label}
                    </Box>
                  ))}
                </Box>

                {/* Slug Input */}
                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    {importSource === "thrubits" ? "Thrubits Restaurant Slug" : "Omega Restaurant Slug"}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    {importSource === "thrubits" ? (
                      <TextField
                        size="small"
                        placeholder="e.g. royal-donuts"
                        value={thrubitsSlug}
                        onChange={(e) => setThrubitsSlug(e.target.value)}
                        fullWidth
                        InputProps={{
                          startAdornment: (
                            <Typography sx={{ color: "#999", fontSize: 12, mr: 0.5, whiteSpace: "nowrap" }}>
                              rest.thrubits.com/restaurant/
                            </Typography>
                          ),
                        }}
                      />
                    ) : (
                      <TextField
                        size="small"
                        placeholder="e.g. gilbertsburgerbite"
                        value={omegaSlug}
                        onChange={(e) => setOmegaSlug(e.target.value)}
                        fullWidth
                        InputProps={{
                          startAdornment: (
                            <Typography sx={{ color: "#999", fontSize: 12, mr: 0.5, whiteSpace: "nowrap" }}>
                              menu.omegasoftware.ca/
                            </Typography>
                          ),
                        }}
                      />
                    )}
                    <LoadingButton
                      variant="contained"
                      size="small"
                      onClick={() => {
                        if (importSource === "thrubits") {
                          if (thrubitsSlug) fetchThrubitsPreview(thrubitsSlug);
                        } else {
                          if (omegaSlug) fetchPreview(omegaSlug);
                        }
                      }}
                      loading={isFetching || isFetchingThrubits}
                      disabled={importSource === "thrubits" ? !thrubitsSlug : !omegaSlug}
                      sx={{ minWidth: 80, textTransform: "none", bgcolor: "#6d28d9" }}
                    >
                      Fetch
                    </LoadingButton>
                  </Box>
                </Box>

                {/* Import Preview */}
                {activePreview && (
                  <Box sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 2, bgcolor: "#fafafa" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1.5 }}>
                      {activePreview.logo && (
                        <img src={activePreview.logo} alt="Logo" style={{ width: 48, height: 48, borderRadius: 10, objectFit: "cover", border: "1px solid #ddd" }} />
                      )}
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{activePreview.name}</Typography>
                        <Typography sx={{ fontSize: 12, color: "#666" }}>{activePreview.address}</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 1 }}>
                      {activePreview.categories?.map((c, i) => (
                        <Box key={i} sx={{ fontSize: 11, px: 1.2, py: 0.4, bgcolor: "#e8e0f5", borderRadius: 1, color: "#6d28d9", fontWeight: 500 }}>
                          {c.name} ({c.itemCount})
                        </Box>
                      ))}
                    </Box>
                    <Typography sx={{ fontSize: 12, color: "#888" }}>
                      Total: <strong>{activePreview.totalItems} items</strong> | Currency: {activePreview.currency} | {activePreview.phone && `Phone: ${activePreview.phone}`}
                    </Typography>
                  </Box>
                )}
              </>
            ) : (
              /* Business Type - Template Mode */
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>Business Type</Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {loadingTemplates ? (
                    <Typography color="text.secondary">Loading templates...</Typography>
                  ) : (
                    demoTemplates?.map((t) => (
                      <Box
                        key={t.file}
                        onClick={() => {
                          setBusinessType(t.file);
                          setCurrency(t.defaultCurrency || "dollar");
                          setColorPreset(t.defaultColorPreset || "Clean Teal");
                          setTemplateId(t.defaultThemeTemplate || 3);
                        }}
                        sx={{
                          cursor: "pointer",
                          border: businessType === t.file ? "2px solid #6d28d9" : "1px solid #ddd",
                          borderRadius: 2,
                          px: 1.5, py: 1,
                          display: "flex", alignItems: "center", gap: 1,
                          bgcolor: businessType === t.file ? "#f5f3ff" : "transparent",
                          transition: "all 0.15s",
                          "&:hover": { borderColor: "#8b5cf6" },
                        }}
                      >
                        <span style={{ fontSize: 18 }}>{businessIcons[t.file] || "🏪"}</span>
                        <Box>
                          <Typography sx={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{t.displayName}</Typography>
                          <Typography sx={{ fontSize: 10, color: "#999" }}>{t.categoriesCount} cats, {t.productsCount} items</Typography>
                        </Box>
                      </Box>
                    ))
                  )}
                </Box>
              </Box>
            )}

            {/* Name + Username + Password */}
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <TextField size="small" label="Restaurant Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required />
              <TextField size="small" label="Username" value={username} onChange={(e) => setUsername(e.target.value)} fullWidth required />
            </Box>
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
              <TextField size="small" label="Owner password" required value={password} onChange={(e) => setPassword(e.target.value)} error={Boolean(passwordProblem)} helperText={passwordProblem || `${MIN_OWNER_PASSWORD}+ characters; suggestion, edit freely`} inputProps={{ autoComplete: "off", spellCheck: false }} sx={{ maxWidth: 240 }} />
              {mode === "template" && (
                <>
                  <Button variant="outlined" component="label" size="small" sx={{ minWidth: 120, height: 40, textTransform: "none" }}>
                    {logoFile ? "Change Logo" : "Upload Logo"}
                    <input type="file" accept="image/*" hidden onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setLogoFile(file);
                        setLogoPreview(URL.createObjectURL(file));
                      }
                    }} />
                  </Button>
                  {logoPreview && <img src={logoPreview} alt="Logo" style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover", border: "1px solid #ddd" }} />}
                </>
              )}
            </Box>

            {/* Template Selection */}
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>Theme Template</Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {templates.map((t) => (
                  <Box
                    key={t.id}
                    onClick={() => setTemplateId(t.id)}
                    sx={{
                      cursor: "pointer",
                      border: templateId === t.id ? "2px solid #6d28d9" : "1px solid #ddd",
                      borderRadius: 1.5,
                      px: 1.5, py: 0.8,
                      bgcolor: templateId === t.id ? "#f5f3ff" : "transparent",
                      transition: "all 0.15s",
                      "&:hover": { borderColor: "#8b5cf6" },
                    }}
                  >
                    <Typography sx={{ fontSize: 12, fontWeight: 600 }}>{t.id}. {t.name}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Color Preset */}
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>Color Preset</Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {COLOR_PRESETS.map((p) => (
                  <Box
                    key={p.name}
                    onClick={() => setColorPreset(p.name)}
                    sx={{
                      cursor: "pointer",
                      border: colorPreset === p.name ? "2px solid #6d28d9" : "1px solid #ddd",
                      borderRadius: 1.5,
                      px: 1.5, py: 0.8,
                      display: "flex", alignItems: "center", gap: 1,
                      bgcolor: colorPreset === p.name ? "#f5f3ff" : "transparent",
                      "&:hover": { borderColor: "#8b5cf6" },
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 0.3 }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid #ccc", bgcolor: p.colors.backgroundColor }} />
                      <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: p.colors.mainColor }} />
                      <Box sx={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid #ccc", bgcolor: p.colors.textColor }} />
                    </Box>
                    <Typography sx={{ fontSize: 11, fontWeight: 500 }}>{p.name}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Currency + Language */}
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel>Currency</InputLabel>
                <Select value={currency} onChange={(e) => setCurrency(e.target.value)} label="Currency">
                  <MenuItem value="dollar">Dollar ($)</MenuItem>
                  <MenuItem value="lb">Lebanese (L.L.)</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel>Languages</InputLabel>
                <Select value={languages} onChange={(e) => setLanguages(e.target.value)} label="Languages">
                  <MenuItem value="en">English only</MenuItem>
                  <MenuItem value="ar">Arabic only</MenuItem>
                  <MenuItem value="en&ar">English & Arabic</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Summary */}
            {mode === "template" && selectedTemplate && (
              <Alert severity="info" icon={false}>
                Will create: <strong>{selectedTemplate.categoriesCount} categories</strong>, <strong>{selectedTemplate.productsCount} products</strong> with images and options
              </Alert>
            )}
            {mode === "import" && previewData && (
              <Alert severity="info" icon={false}>
                Will import: <strong>{activePreview.categories?.length} categories</strong>, <strong>{activePreview.totalItems} products</strong> — images will be downloaded to our servers
              </Alert>
            )}
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>{result ? "Done" : "Cancel"}</Button>
        {!result && (
          <LoadingButton
            variant="contained"
            onClick={handleCreate}
            loading={isPending || isImporting || isImportingThrubits}
            disabled={isCreateDisabled}
            sx={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)" }}
          >
            {mode === "import" ? "Import & Create" : "Create Demo"}
          </LoadingButton>
        )}
      </DialogActions>
    </Dialog>
  );
}
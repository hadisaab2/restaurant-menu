import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  BackIcon,
  ProductInfo,
  UploadPhoto,
  UploadBtn,
  UploadedImage,
  Row,
  fieldStyle,
  productRichTextWrapperSx,
  UploadedImageContainer,
  UploadedImageWrapper,
  ImagesContainer,
  Delete,
  ButtonsContainer,
  CoverImage,
  UploadImageText,
  Tabs,
  Tab
} from "./styles";
import {
  TextField,
  Box,
  Grid,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  FormHelperText,
  FormControlLabel,
  Checkbox,
  FormLabel,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { LANGUAGES } from "../../../../global/index";
import { useAddProductQuery } from "../../../../apis/products/addPRoduct";
import { yupResolver } from "@hookform/resolvers/yup";
import { isEmpty } from "lodash";
import {
  EnArProductSchema,
  arProductSchema,
  enProductSchema,
} from "../yup-shap";
import { LoadingButton } from "@mui/lab";
import { useGetCategories } from "../../../../apis/categories/getCategories";
import { useEditProductQuery } from "../../../../apis/products/editProduct";
import { useDeleteProductQuery } from "../../../../apis/products/deleteProduct";
import { toast } from "react-toastify";
import { getImageUrl } from "../../../../utilities/imageUrl";
import { useQueryClient } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import ProductRichTextEditor from "./ProductRichTextEditor";
import { FaPlus } from "react-icons/fa6";
import imageCompression from "browser-image-compression";
import { isImageTooLarge, IMAGE_TOO_LARGE_MESSAGE } from "../../../../utilities/imageUpload";

import ProductOptionsEditor, {
  optionsFromFormJsonString,
} from "../../../../product-options/ProductOptionsEditor";
import { emptyOptions, serializeOptions } from "../../../../product-options/schema";
import { boxProblems } from "../../../../product-options/boxEditing";
import MacrosEditor, { macrosFromJson } from "../../../../product-macros/MacrosEditor";
import { emptyMacros, serializeMacros } from "../../../../product-macros/schema";
import { dashboardColors } from "../../../../styles/theme";

export default function AddProduct({
  setIsFormOpen,
  selectedProduct,
  refetchProducts,
  setSelectedProduct,
  userInformation,
}) {
  const queryClient = useQueryClient();
  const [images, setImages] = useState([]);
  const [fileErrMsg, setFileErrMsg] = useState("");
  const [coverId, setCoverId] = useState(null);
  const [isNew, setIsNew] = useState(false); // Default false
  const [squareDimension, setSquareDimension] = useState(userInformation?.square_dimension); // Default false
  const [isHidden, setIsHidden] = useState(false);
  const [isOutOfStock, setIsOutOfStock] = useState(false);
  const [isComingSoon, setIsComingSoon] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [menuVisibility, setMenuVisibility] = useState('both');

  const [productOptions, setProductOptions] = useState(() => emptyOptions());
  const [productMacros, setProductMacros] = useState(() => emptyMacros());
  const [activeTab,setActiveTab]=useState("productinfo")
  const [categories, setCategories] = useState([]);
  const fileInputRef = useRef(null);
  const { AR, EN, ENAR } = LANGUAGES;

  const schema =
    userInformation.Lang === LANGUAGES.AR
      ? arProductSchema
      : userInformation.Lang === LANGUAGES.EN
      ? enProductSchema
      : EnArProductSchema;

  const { register, handleSubmit, formState, setValue, getValues, watch } =
    useForm({
      resolver: yupResolver(schema),
      defaultValues: {
        discount: 0,
        priority: 1,
        product_code: 0,
      },
    });

  useLayoutEffect(() => {
    if (!images || !Array.isArray(images) || images.length === 0) return;
    const visible = images.filter((img) => !img.isDeleted);
    if (visible.length === 0) return;
    const firstId = visible[0]?.id;
    if (!firstId) return;
    setCoverId((prev) => {
      if (prev != null && prev !== "") {
        const matchById = visible.some((img) => img.id === prev);
        const matchByUrl =
          typeof prev === "string" &&
          visible.some((img) => String(img.url).includes(String(prev)));
        if (matchById || matchByUrl) {
          setValue("cover_id", prev);
          return prev;
        }
      }
      setValue("cover_id", firstId);
      return firstId;
    });
  }, [images]);

  const { handleApiCall, isPending } = useAddProductQuery({
    onSuccess: () => {
      setSelectedProduct(null);
      refetchProducts();
      setIsFormOpen(false);
      queryClient.resetQueries(["products"], { exact: true });
    },
    onError: () => {
      toast.error("Failed to add product !!");
    },
  });

  const { handleApiCall: handleDeleteProduct, isPending: isDeleting } =
    useDeleteProductQuery({
      onSuccess: () => {
        setSelectedProduct(null);
        refetchProducts();
        setIsFormOpen(false);
      },
    });

  const { handleApiCall: handleEditApi, isPending: isEditing } =
    useEditProductQuery({
      onSuccess: () => {
        setSelectedProduct(null);
        setIsFormOpen(false);
        queryClient.resetQueries(["products"], { exact: true });
      },
      onError: () => {
        toast.error("Failed to edit product !!");
      },
    });

  const { isLoading, response } = useGetCategories({
    onSuccess: () => setIsFormOpen(false),
    restaurantId: userInformation.restaurant_id,
  });


  const handleFileChange = async (event) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      return;
    }

    if (files.length + images.length > 8) {
      setFileErrMsg("Limit 8 images");
      return;
    }

    // Up to 20 MB may be picked; every image is compressed below before upload.
    if (Array.from(files).some(isImageTooLarge)) {
      setFileErrMsg(IMAGE_TOO_LARGE_MESSAGE);
      return;
    }

    let hasError = false;
    for (const file of files) {

      try {
        const options = {
          maxSizeMB: 0.3, // Maximum file size (MB)
          maxWidthOrHeight: 1920, // Compressed file's maximum width or height
          useWebWorker: false, // the library's worker loads its code from cdn.jsdelivr.net (blocked by the CSP)
        };

        const compressedFile = await imageCompression(file, options);

        // Generate a unique ID and create a new file object with a modified file name
        const uniqueId = uuidv4();
        const modifiedFile = new File([compressedFile], `${uniqueId}`, {
          type: compressedFile.type,
        });

        // Add new image object to the images state
        setImages((prevImages) => [
          ...prevImages,
          {
            url: URL.createObjectURL(file),
            isDeleted: false,
            file: modifiedFile,
            id: uniqueId,
          },
        ]);
      } catch (error) {
        console.error("Error compressing image:", error);
        setFileErrMsg("Error compressing image");
        hasError = true;
        break;
      }
    }

    if (!hasError) {
      setFileErrMsg("");
    }

    // Clear the input after the files have been handled
    event.target.value = null;
  };

  useEffect(() => {
    if (!isLoading) {
      setCategories(response.data);
    }
  }, [isLoading]);

  useEffect(() => {
    if (selectedProduct) {
      if (userInformation.Lang === EN) {
        const { en_name, en_description, en_price } = selectedProduct;

        setValue("en_name", en_name);
        en_description&&setValue("en_description", en_description);
        setValue("en_price", en_price);
      } else if (userInformation.Lang === AR) {
        const { ar_name, ar_description,en_price } = selectedProduct;
        setValue("en_price", en_price);
        setValue("ar_name", ar_name);
        ar_description && setValue("ar_description", ar_description);
      } else {
        const { en_name, en_description, en_price, ar_name, ar_description } =
          selectedProduct;

        setValue("en_name", en_name);
        en_description&&setValue("en_description", en_description);
        setValue("en_price", en_price);

        setValue("ar_name", ar_name);
        ar_description && setValue("ar_description", ar_description);
      }

      const formattedImages = selectedProduct.images.map((image) => ({
        url: image.url,
        isDeleted: false,
        id: image.id,
      }));
      setImages(formattedImages);
      setValue("images", formattedImages);
      setValue("category_id", selectedProduct.category_id);
      setValue("priority", selectedProduct.priority);
      setValue("product_code", selectedProduct.product_code);
      setValue("discount", selectedProduct.discount ?? 0);

      setValue("cover_id", selectedProduct.cover_id);
      const opts = optionsFromFormJsonString(selectedProduct.form_json);
      setValue("form_json", serializeOptions(opts));
      setCoverId(selectedProduct.cover_id);
      setProductOptions(opts);
      setProductMacros(macrosFromJson(selectedProduct.macros));
      setValue("new", selectedProduct.new);
      setValue("square_dimension", selectedProduct.square_dimension);
      setValue("hide", selectedProduct.hide);
      setValue("out_of_stock", selectedProduct.out_of_stock);
      setValue("featured", selectedProduct.featured);
      setValue("is_best_seller", selectedProduct.is_best_seller);

      setIsNew(selectedProduct.new)
      setSquareDimension(selectedProduct.square_dimension)
      setIsHidden(Boolean(selectedProduct.hide));
      setIsOutOfStock(Boolean(selectedProduct.out_of_stock));
      setIsComingSoon(Boolean(selectedProduct.coming_soon));
      setIsFeatured(Boolean(selectedProduct.featured));
      setIsBestSeller(Boolean(selectedProduct.is_best_seller));

      setMenuVisibility(selectedProduct.menu_visibility || 'both');
      setValue('menu_visibility', selectedProduct.menu_visibility || 'both');
      setValue('delivery_price', selectedProduct.delivery_price || '');

    } else {
      setProductOptions(emptyOptions());
      setImages([]);
      setCoverId(null);
      setValue("discount", 0);
      setMenuVisibility('both');
      setValue('menu_visibility', 'both');
      setValue('delivery_price', '');
    }
  }, [selectedProduct]);


  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleAddProduct = () => {
    if (!coverId) {
      toast.error("Please select a cover for the product");
      return;
    }
    const boxIssues = boxProblems(productOptions, categories);
    if (boxIssues.length) {
      setActiveTab("formbuilder");
      toast.error(boxIssues[0]);
      return;
    }
    handleSubmit((data) => {
      if (selectedProduct) {
        handleEditApi(selectedProduct.id, {
          ...data,
          images,
          restaurant_id: userInformation.restaurant_id,
          cover_id: coverId,
          form_json: serializeOptions(productOptions),
          macros: serializeMacros(productMacros),
          new:isNew,
          square_dimension:squareDimension,
          hide: isHidden,
          out_of_stock: isOutOfStock,
          coming_soon: isComingSoon,
          featured: isFeatured,
          is_best_seller: isBestSeller,
          menu_visibility: menuVisibility,
          delivery_price: data.delivery_price || null,
        });
      } else {
        handleApiCall({
          ...data,
          images,
          restaurant_id: userInformation.restaurant_id,
          cover_id: coverId,
          form_json: serializeOptions(productOptions),
          macros: serializeMacros(productMacros),
          new:isNew,
          square_dimension:squareDimension,
          hide: isHidden,
          out_of_stock: isOutOfStock,
          coming_soon: isComingSoon,
          featured: isFeatured,
          is_best_seller: isBestSeller,
          menu_visibility: menuVisibility,
          delivery_price: data.delivery_price || null,
        });
      }
    })();
  };

  const handleTextChange = (name) => (value) => {
    setValue(name, value);
  };

  const handleOnDeleteImage = (imageUrl) => {
    //if coverid is the deleted one just return cover id to null based on 2 conditions old image and new image
    const image = images.find((img) => img.url === imageUrl);

    if (imageUrl.includes(coverId) || image.id === coverId) {
      setCoverId(null);
    }
    let updatedimages;
    if (imageUrl.includes("blob")) {
      // if new image deleted then just remove from array
      updatedimages = images.filter((image) => image.url !== imageUrl);
    } else {
      //if old image set key is deleted to true
      updatedimages = images.map((image) => {
        if (image.url === imageUrl) {
          return { ...image, isDeleted: true };
        }
        return image;
      });
    }
    //set images and form
    setImages(updatedimages);
    setValue("images", updatedimages);
  };

  const handleisNew = (event) => {
    setIsNew(!isNew); // Toggle between true/false
  };
  const handleSquareDimension = (event) => {
    setSquareDimension(!squareDimension); // Toggle between true/false
  };
  const handleHidden = () => {
    setIsHidden(!isHidden);
  };
  const handleOutOfStock = () => {
    setIsOutOfStock(!isOutOfStock);
  };
  const handleComingSoon = () => {
    setIsComingSoon(!isComingSoon);
  };
  const handleFeatured = () => {
    setIsFeatured(!isFeatured);
  };
  const handleBestSeller = () => {
    setIsBestSeller(!isBestSeller);
  };

  
  const handleCover = (url) => {
    let id;
    if (url.includes("blob")) {
      const image = images.find((img) => img.url === url);
      id = image?.id;
    } else {
      id = url.replace(/^\d+-/, "");
    }
    setCoverId(id);
    setValue("cover_id", id);
  };
  //check if display english is true
  const displayEnglish =
    userInformation.Lang === LANGUAGES.EN ||
    userInformation.Lang === LANGUAGES.ENAR;
  //check if display arabic is true

  const displayArabic =
    userInformation.Lang === LANGUAGES.AR ||
    userInformation.Lang === LANGUAGES.ENAR;

  const fields = [
    {
      name: "en_name",
      label: "English name",
      display: displayEnglish,
      type: "text",
      mui_type: "textfield",
    },
    {
      name: "ar_name",
      label: "Arabic name",
      display: displayArabic,
      type: "text",
      mui_type: "textfield",
    },
    {
      name: "en_description",
      label: "English description",
      display: displayEnglish,
      type: "text",
      mui_type: "textarea",
    },
    {
      name: "ar_description",
      label: "Arabic description",
      display: displayArabic,
      type: "text",
      mui_type: "textarea",
    },
    {
      name: "en_price",
      label: "en_price",
      display: displayEnglish||displayArabic,
      type: "number",
      mui_type: "textfield",
    },
  ];
  const fieldsToDisplay = fields.filter(({ display }) => display); //all field with display ture

  return (
    <>
      <ProductInfo activeTab={activeTab} >
        <BackIcon
          onClick={() => {
            setSelectedProduct(null);
            setIsFormOpen(false);
            setImages(null);
            setCoverId(null);
          }}
        />
        <Tabs>
          <Tab activeTab={activeTab} tab={"productinfo"} onClick={()=>{setActiveTab("productinfo")}}>Product Details</Tab>
          <Tab activeTab={activeTab} tab={"formbuilder"} onClick={()=>{setActiveTab("formbuilder")}}>Product options</Tab>
          <Tab activeTab={activeTab} tab={"macros"} onClick={()=>{setActiveTab("macros")}}>Macros</Tab>
        </Tabs>
        {activeTab=="productinfo" ?
        <>
        <UploadPhoto
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
        />

        <ImagesContainer>
          <UploadedImageContainer>
            <UploadedImageWrapper>
              <UploadBtn onClick={handleButtonClick}>
                Upload Image
                <FaPlus style={{ fontSize: "20px" }} />
              </UploadBtn>
            </UploadedImageWrapper>
          </UploadedImageContainer>
          {images.map(({ url, isDeleted, id }) => {
            const imageUrl = url.includes("blob") ? url : getImageUrl(url);
            if (!isDeleted) {
              return (
                <UploadedImageContainer>
                  <UploadedImageWrapper>
                    <UploadedImage src={imageUrl} alt="Uploaded" />
                    <ButtonsContainer>
                      <CoverImage onClick={() => handleCover(url)}>
                        {coverId === id || url.includes(coverId)
                          ? "Selected"
                          : "Select Cover"}
                      </CoverImage>
                      <Delete
                        onClick={() => {
                          handleOnDeleteImage(url);
                        }}
                      />
                    </ButtonsContainer>
                  </UploadedImageWrapper>
                </UploadedImageContainer>
              );
            }
          })}
        </ImagesContainer>
        <Row>
          <UploadImageText>{fileErrMsg}</UploadImageText>
        </Row>

        <Grid container spacing={2} sx={{ width: "100%", mb: 2 }}>
          {fieldsToDisplay.map(({ name, label, type, mui_type }) =>
            mui_type === "textfield" ? (
              <Grid
                item
                xs={12}
                md={6}
                key={`${selectedProduct?.id ?? "new"}-${name}`}
              >
                <TextField
                  label={label}
                  name={name}
                  variant="outlined"
                  {...register(name)}
                  fullWidth
                  sx={fieldStyle}
                  type={type}
                  error={!isEmpty(formState?.errors?.[name])}
                  helperText={
                    !isEmpty(formState?.errors?.[name]) &&
                    formState.errors?.[name].message
                  }
                />
              </Grid>
            ) : (
              <Grid
                item
                xs={12}
                md={6}
                key={`${selectedProduct?.id ?? "new"}-${name}`}
              >
                <ProductRichTextEditor
                  value={watch(name) ?? ""}
                  onChange={handleTextChange(name)}
                  placeholder={label}
                  documentDir={name.includes("ar_") ? "rtl" : "ltr"}
                  sx={productRichTextWrapperSx}
                />
              </Grid>
            )
          )}

          <Grid item xs={12} md={6}>
            <TextField
              label={"Priority"}
              name={"priority"}
              variant="outlined"
              {...register("priority")}
              fullWidth
              sx={fieldStyle}
              error={!isEmpty(formState?.errors?.priority)}
              helperText={
                !isEmpty(formState?.errors?.priority) && "Required Field"
              }
              type="number"
              inputProps={{ min: 1 }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label={"Product_code"}
              name={"product_code"}
              variant="outlined"
              {...register("product_code")}
              fullWidth
              sx={fieldStyle}
              type="number"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label={"Discount"}
              name={"discount"}
              variant="outlined"
              {...register("discount")}
              fullWidth
              sx={fieldStyle}
              type="number"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={fieldStyle}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  {...register("category_id")}
                  error={!isEmpty(formState?.errors?.category_id)}
                  defaultValue={selectedProduct?.category_id}
                >
                  <MenuItem value={0}>Offer</MenuItem>
                  {categories.map(({ id, en_category, ar_category }) => (
                    <MenuItem value={id} key={id}>
                      {userInformation.Lang === LANGUAGES.AR
                        ? ar_category
                        : en_category}
                    </MenuItem>
                  ))}
                </Select>
                {!isEmpty(formState?.errors?.category_id) && (
                  <FormHelperText style={{ color: "#d64241" }}>
                    Required field
                  </FormHelperText>
                )}
              </FormControl>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={fieldStyle}>
              <FormControl fullWidth>
                <InputLabel>Menu Availability</InputLabel>
                <Select
                  label="Menu Availability"
                  value={menuVisibility}
                  onChange={(e) => {
                    setMenuVisibility(e.target.value);
                    setValue('menu_visibility', e.target.value);
                  }}
                >
                  <MenuItem value="both">Both Menus</MenuItem>
                  <MenuItem value="dine_in">Dine-In Only</MenuItem>
                  <MenuItem value="delivery">Delivery Only</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>
          {menuVisibility !== 'dine_in' && (
            <Grid item xs={12} md={6}>
              <TextField
                label="Delivery Price"
                name="delivery_price"
                variant="outlined"
                {...register("delivery_price")}
                fullWidth
                sx={fieldStyle}
                type="number"
                placeholder="Same as main price if empty"
              />
            </Grid>
          )}
        </Grid>
        <FormControl component="fieldset">
              <FormLabel component="legend">New Item</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={isNew} onChange={handleisNew} />}
                label="New Item"
              />
          </FormControl>

          <FormControl component="fieldset">
              <FormLabel component="legend">Square Dimension</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={squareDimension} onChange={handleSquareDimension} />}
                label="Square Dimension"
              />
          </FormControl>          
          <FormControl component="fieldset">
              <FormLabel component="legend">Visibility</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={isHidden} onChange={handleHidden} />}
                label="Hide product"
              />
          </FormControl>

          <FormControl component="fieldset">
              <FormLabel component="legend">Stock</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={isOutOfStock} onChange={handleOutOfStock} />}
                label="Out of stock"
              />
              <FormControlLabel
                control={<Checkbox checked={isComingSoon} onChange={handleComingSoon} />}
                label="Coming soon"
              />
          </FormControl>

          <FormControl component="fieldset">
              <FormLabel component="legend">Featured</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={isFeatured} onChange={handleFeatured} />}
                label="Featured product"
              />
          </FormControl>

          <FormControl component="fieldset">
              <FormLabel component="legend">Bestseller</FormLabel>
              <FormControlLabel
                control={<Checkbox checked={isBestSeller} onChange={handleBestSeller} />}
                label="Bestseller"
              />
          </FormControl>
        </>: activeTab=="macros" ? <MacrosEditor
            value={productMacros}
            onChange={setProductMacros}
            languageHint={userInformation.Lang === LANGUAGES.AR ? "ar" : "en"}
          /> : <ProductOptionsEditor
            value={productOptions}
            onChange={setProductOptions}
            languageHint={userInformation.Lang === LANGUAGES.AR ? "ar" : "en"}
            box={{
              categories,
              ownCategoryId: watch("category_id"),
              templateId: userInformation?.template_id,
            }}
          />
}
        <Row>
          <LoadingButton
            loading={isPending || isEditing}
            variant="contained"
            style={{ backgroundColor: dashboardColors.mainColor }}
            onClick={handleAddProduct}
          >
            Save Product
          </LoadingButton>
        </Row>

      </ProductInfo>
      
    </>
  );
}

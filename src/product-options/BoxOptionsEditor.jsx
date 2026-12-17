import React from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { FaPlus, FaTrash } from "react-icons/fa6";
import { GET_ALL_CATEGORY_PRODUCTS_URL } from "../apis/URLs";
import {
  addBoxPart,
  addExtraGroup,
  boxExtras,
  boxParts,
  editExtraItem,
  removeExtraGroup,
  updateExtraGroup,
  boxProblems,
  disableBox,
  enableBox,
  isBoxProduct,
  removeBoxPart,
  updateBoxPart,
  boxDips,
  setBoxDips,
  boxPricedByItems,
  setBoxPricedByItems,
  itemBoxPrice,
  setItemBoxPrice,
  itemBoxOnly,
  setItemBoxOnly,
} from "./boxEditing";
import { boxPriceOf } from "./linkedGroups";

const BOX_TEMPLATE_ID = 10;

/** Every product of a category (names only matter here), for "leave out". */
function useCategoryProducts(categoryId) {
  return useQuery({
    queryKey: ["box-editor-products", categoryId],
    queryFn: async () => (await axios.get(GET_ALL_CATEGORY_PRODUCTS_URL(categoryId))).data,
    enabled: Boolean(categoryId),
    staleTime: 60 * 1000,
    retry: false,
  });
}

const catName = (c, isAr) => (isAr ? c.ar_category || c.en_category : c.en_category || c.ar_category) || `#${c.id}`;
const prodName = (p, isAr) => (isAr ? p.ar_name || p.en_name : p.en_name || p.ar_name) || `#${p.id}`;

function BoxPart({ part, index, canRemove, categories, ownCategoryId, isAr, byItems, onPatch, onRemove }) {
  const categoryId = part.source?.categoryId || "";
  const { data, isLoading } = useCategoryProducts(categoryId);
  const products = Array.isArray(data) ? data.filter((p) => !p.is_deleted) : [];
  const excluded = new Set((part.source?.exclude || []).map(String));
  const choosable = categories.filter((c) => String(c.id) !== String(ownCategoryId));
  const shown = products.filter((p) => !excluded.has(String(p.id)) && !p.hide);
  const also = part.source?.also || [];

  return (
    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "action.hover", border: "1px solid", borderColor: "divider" }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="subtitle2" fontWeight={700}>
          {isAr ? `الجزء ${index + 1}` : `Part ${index + 1}`}
        </Typography>
        {canRemove && (
          <IconButton size="small" color="error" aria-label="remove part" onClick={onRemove}>
            <FaTrash size={14} />
          </IconButton>
        )}
      </Stack>
      <Grid container spacing={1.5}>
        <Grid item xs={12} sm={6} md={3}>
          <TextField size="small" fullWidth label={isAr ? "الاسم (إنجليزي)" : "Name (English)"} placeholder="Pizzas"
            value={part.labelEn} onChange={(e) => onPatch({ labelEn: e.target.value })} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField size="small" fullWidth label={isAr ? "الاسم (عربي)" : "Name (Arabic)"} placeholder="بيتزا"
            value={part.labelAr} onChange={(e) => onPatch({ labelAr: e.target.value })} />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <TextField size="small" fullWidth type="number" label={isAr ? "العدد في العلبة" : "How many"}
            inputProps={{ min: 1, max: 12, step: 1 }} value={part.count ?? ""}
            onChange={(e) => onPatch({ count: e.target.value === "" ? "" : Math.min(12, Math.max(1, Math.floor(Number(e.target.value) || 1))) })} />
        </Grid>
        <Grid item xs={6} sm={8} md={4}>
          <ToggleButtonGroup size="small" exclusive fullWidth value={part.shape === "rect" ? "rect" : "round"}
            onChange={(_, v) => v && onPatch({ shape: v })} aria-label="spot shape">
            <ToggleButton value="round" sx={{ textTransform: "none" }}>{isAr ? "دائري (بيتزا)" : "Round (pizza)"}</ToggleButton>
            <ToggleButton value="rect" sx={{ textTransform: "none" }}>{isAr ? "طويل (ساندويش)" : "Long (sandwich)"}</ToggleButton>
          </ToggleButtonGroup>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl size="small" fullWidth>
            <InputLabel>{isAr ? "الخيارات من فئة" : "Choices come from category"}</InputLabel>
            <Select label={isAr ? "الخيارات من فئة" : "Choices come from category"} value={categoryId}
              onChange={(e) => onPatch({ categoryId: e.target.value ? Number(e.target.value) : null })}>
              <MenuItem value=""><em>{isAr ? "اختر فئة" : "Choose a category"}</em></MenuItem>
              {choosable.map((c) => (
                <MenuItem key={c.id} value={c.id}>{catName(c, isAr)}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <Autocomplete
            multiple size="small" disabled={!categoryId} loading={isLoading}
            options={products}
            getOptionLabel={(p) => prodName(p, isAr)}
            isOptionEqualToValue={(a, b) => String(a.id) === String(b.id)}
            value={products.filter((p) => excluded.has(String(p.id)))}
            onChange={(_, list) => onPatch({ exclude: list.map((p) => Number(p.id)) })}
            renderInput={(params) => (
              <TextField {...params} label={isAr ? "استبعاد منتجات (اختياري)" : "Leave out (optional)"} />
            )}
          />
        </Grid>
        {categoryId !== "" && (
          <Grid item xs={12}>
            <Autocomplete
              multiple size="small"
              options={choosable.filter((c) => String(c.id) !== String(categoryId))}
              getOptionLabel={(c) => catName(c, isAr)}
              isOptionEqualToValue={(a, b) => String(a.id) === String(b.id)}
              value={also.map((a) => choosable.find((c) => String(c.id) === String(a.categoryId))).filter(Boolean)}
              onChange={(_, list) => onPatch({
                also: list.map((c) => also.find((a) => String(a.categoryId) === String(c.id)) || { categoryId: Number(c.id) }),
              })}
              renderInput={(params) => (
                <TextField {...params}
                  label={isAr ? "أيضاً من فئات أخرى (اختياري)" : "Also from other categories (optional)"}
                  helperText={isAr
                    ? "كل مكان في العلبة يقبل منتجاً من أي من هذه الفئات، مثلاً بيتزا أو بانوزو."
                    : "Each spot takes a product from any of these categories, e.g. a pizza or a panuozzo."} />
              )}
            />
            {also.map((a) => {
              const c = choosable.find((x) => String(x.id) === String(a.categoryId));
              return (
                <Stack key={a.categoryId} direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
                  <Typography variant="body2" sx={{ minWidth: 120 }}>{c ? catName(c, isAr) : `#${a.categoryId}`}</Typography>
                  <ToggleButtonGroup size="small" exclusive value={a.shape === "rect" ? "rect" : "round"}
                    onChange={(_, v) => v && onPatch({
                      also: also.map((x) => (x === a ? (v === "rect" ? { categoryId: x.categoryId, shape: "rect" } : { categoryId: x.categoryId }) : x)),
                    })}
                    aria-label="shape in the box">
                    <ToggleButton value="round" sx={{ textTransform: "none" }}>{isAr ? "دائري" : "Round"}</ToggleButton>
                    <ToggleButton value="rect" sx={{ textTransform: "none" }}>{isAr ? "طويل" : "Long"}</ToggleButton>
                  </ToggleButtonGroup>
                </Stack>
              );
            })}
          </Grid>
        )}
      </Grid>
      {categoryId !== "" && !isLoading && (
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
          {shown.length
            ? `${isAr ? "يختار الزبون من" : "Customers choose from"}: ${shown.map((p) => {
              const price = boxPriceOf(p);
              return byItems ? `${prodName(p, isAr)} (${price == null ? (isAr ? "بدون سعر" : "no box price") : price})` : prodName(p, isAr);
            }).join(", ")}`
            : isAr ? "لا توجد منتجات ظاهرة في هذه الفئة." : "This category has no visible products yet."}
        </Typography>
      )}
      {byItems && !isLoading && shown.some((p) => boxPriceOf(p) == null) && (
        <Alert severity="warning" sx={{ mt: 1 }}>
          {isAr
            ? "بعض المنتجات بدون \"السعر داخل العلبة\"، فتُحسب مجاناً. أضفه من خيارات كل منتج."
            : "Some products have no \"Price inside a box\", so they count as free. Set it in each product's options."}
        </Alert>
      )}
    </Box>
  );
}

/** An extra choice inside the box, e.g. "Dips — pick up to 3", with its own options. */
function ExtraGroup({ group, index, isAr, onPatch, onItem, onRemove }) {
  return (
    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "action.hover", border: "1px solid", borderColor: "divider" }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="subtitle2" fontWeight={700}>
          {isAr ? `اختيار إضافي ${index + 1}` : `Extra choice ${index + 1}`}
        </Typography>
        <IconButton size="small" color="error" aria-label="remove extra choice" onClick={onRemove}>
          <FaTrash size={14} />
        </IconButton>
      </Stack>
      <Grid container spacing={1.5}>
        <Grid item xs={12} sm={6} md={4}>
          <TextField size="small" fullWidth label={isAr ? "الاسم (إنجليزي)" : "Name (English)"} placeholder="Dips"
            value={group.labelEn} onChange={(e) => onPatch({ labelEn: e.target.value })} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField size="small" fullWidth label={isAr ? "الاسم (عربي)" : "Name (Arabic)"} placeholder="صلصات"
            value={group.labelAr} onChange={(e) => onPatch({ labelAr: e.target.value })} />
        </Grid>
        <Grid item xs={6} md={2}>
          <TextField size="small" fullWidth type="number" label={isAr ? "حتى (عدد)" : "Pick up to"}
            inputProps={{ min: 1, max: 20, step: 1 }} value={group.max ?? ""}
            helperText={group.max ? "" : isAr ? "بدون حد" : "No limit"}
            onChange={(e) => onPatch({ max: e.target.value === "" ? "" : Math.max(1, Math.floor(Number(e.target.value) || 1)) })} />
        </Grid>
        <Grid item xs={6} md={2}>
          <FormControlLabel sx={{ mt: 0.5 }}
            control={<Switch size="small" checked={Boolean(group.required)} onChange={(e) => onPatch({ required: e.target.checked })} />}
            label={isAr ? "إلزامي" : "Required"} />
        </Grid>
      </Grid>
      <Stack spacing={1} sx={{ mt: 1.5 }}>
        {(group.items || []).map((it) => (
          <Stack key={it.id} direction={{ xs: "column", sm: "row" }} spacing={1} alignItems={{ sm: "center" }}>
            <TextField size="small" fullWidth label={isAr ? "الخيار (إنجليزي)" : "Option (English)"} value={it.labelEn}
              onChange={(e) => onItem({ id: it.id, labelEn: e.target.value })} />
            <TextField size="small" fullWidth label={isAr ? "الخيار (عربي)" : "Option (Arabic)"} value={it.labelAr}
              onChange={(e) => onItem({ id: it.id, labelAr: e.target.value })} />
            <TextField size="small" type="number" sx={{ minWidth: 120 }} label={isAr ? "سعر إضافي" : "Extra price"}
              inputProps={{ step: "0.01", min: 0 }} value={it.priceModifier ?? ""}
              onChange={(e) => onItem({ id: it.id, priceModifier: e.target.value === "" ? "" : parseFloat(e.target.value) || 0 })} />
            <IconButton size="small" color="error" aria-label="remove option" onClick={() => onItem({ remove: it.id })}>
              <FaTrash size={13} />
            </IconButton>
          </Stack>
        ))}
        <Button startIcon={<FaPlus size={12} />} size="small" sx={{ alignSelf: "flex-start" }} onClick={() => onItem("add")}>
          {isAr ? "إضافة خيار" : "Add option"}
        </Button>
      </Stack>
    </Box>
  );
}

/**
 * "Build your box" settings in the product form. Only shown for restaurants on
 * template 10, or for a product that is already a box.
 */
export default function BoxOptionsEditor({ options, onChange, categories = [], ownCategoryId, templateId, isAr }) {
  const isBox = isBoxProduct(options);
  const onBoxTheme = Number(templateId) === BOX_TEMPLATE_ID;
  if (!onBoxTheme && !isBox) return null;
  const byItems = boxPricedByItems(options);

  const parts = boxParts(options);
  const extras = boxExtras(options);
  const problems = isBox ? boxProblems(options, categories) : [];
  const total = parts.reduce((n, p) => n + (Number(p.count) || 0), 0);

  return (
    <Box sx={{ p: 2, mb: 2, borderRadius: 2, border: "1px solid", borderColor: isBox ? "primary.main" : "divider", bgcolor: "background.paper" }}>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1}>
        <Box>
          <Typography fontWeight={600} variant="subtitle1">{isAr ? "اصنع علبتك" : "Build your box"}</Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            {isAr
              ? `الزبون يملأ العلبة بمنتجات من فئة أخرى. ${byItems ? "سعر العلبة = سعر المنتج + مجموع ما بداخلها." : "سعر العلبة هو سعر المنتج."}`
              : `Customers fill the box with products from another category. ${byItems ? "Box price = this product's price + the sum of what's inside." : "The box price is this product's price."}`}
          </Typography>
        </Box>
        <FormControlLabel
          control={<Switch checked={isBox} onChange={(e) => onChange(e.target.checked ? enableBox(options) : disableBox(options))} />}
          label={isAr ? "هذا المنتج علبة" : "This product is a box"}
        />
      </Stack>

      {isBox && !onBoxTheme && (
        <Alert severity="warning" sx={{ mt: 1.5 }}>
          {isAr
            ? "العلب تظهر فقط في قالب Pizza Box (10). في القوالب الأخرى لا يمكن طلب هذا المنتج."
            : "Boxes only work in the Pizza Box theme (10). In other themes this product can't be ordered."}
        </Alert>
      )}

      {!isBox && onBoxTheme && (
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} sx={{ mt: 1.5 }}>
          <TextField size="small" type="number" sx={{ width: 200 }} label={isAr ? "السعر داخل العلبة" : "Price inside a box"}
            inputProps={{ min: 0, step: "0.01" }} value={itemBoxPrice(options) ?? ""}
            onChange={(e) => onChange(setItemBoxPrice(options, e.target.value))} />
          <Typography variant="caption" color="text.secondary">
            {isAr
              ? "يُستعمل عندما يختار الزبون هذا المنتج داخل علبة سعرها حسب محتواها (مثلاً ميني بيتزا). اتركه فارغاً إن لم يكن يدخل في علبة."
              : "Used when a customer picks this item inside a box priced by what's inside (e.g. a mini pizza). Leave empty if it never goes in a box."}
          </Typography>
        </Stack>
      )}

      {!isBox && onBoxTheme && (
        <FormControlLabel sx={{ mt: 1 }}
          control={<Switch checked={itemBoxOnly(options)} onChange={(e) => onChange(setItemBoxOnly(options, e.target.checked))} />}
          label={isAr ? "داخل العلب فقط (لا يظهر وحده في القائمة)" : "Only inside boxes (not shown on its own in the menu)"}
        />
      )}

      {isBox && (
        <Stack spacing={1.5} sx={{ mt: 2 }}>
          <Box>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.75 }}>{isAr ? "سعر العلبة" : "Box price"}</Typography>
            <ToggleButtonGroup size="small" exclusive value={byItems ? "items" : "fixed"}
              onChange={(_, v) => v && onChange(setBoxPricedByItems(options, v === "items"))} aria-label="box price">
              <ToggleButton value="fixed" sx={{ textTransform: "none" }}>{isAr ? "سعر ثابت (سعر المنتج)" : "Fixed (this product's price)"}</ToggleButton>
              <ToggleButton value="items" sx={{ textTransform: "none" }}>{isAr ? "حسب ما بداخلها" : "Sum of what's inside"}</ToggleButton>
            </ToggleButtonGroup>
            {byItems && (
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.75 }}>
                {isAr
                  ? "كل منتج يُحسب بـ\"السعر داخل العلبة\" المحدد في خياراته. سعر هذا المنتج يُضاف كرسم ثابت (ضع ٠ إن لم يكن هناك رسم)."
                  : "Each item counts at the \"Price inside a box\" set in its own options. This product's price is added as a fixed fee (set it to 0 for none)."}
              </Typography>
            )}
          </Box>
          {parts.map((part, i) => (
            <BoxPart
              key={part.id}
              part={part}
              index={i}
              canRemove={parts.length > 1}
              categories={categories}
              ownCategoryId={ownCategoryId}
              isAr={isAr}
              byItems={byItems}
              onPatch={(patch) => onChange(updateBoxPart(options, part.id, patch))}
              onRemove={() => onChange(removeBoxPart(options, part.id))}
            />
          ))}
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            <Button startIcon={<FaPlus size={14} />} variant="outlined" size="small" onClick={() => onChange(addBoxPart(options))}>
              {isAr ? "إضافة جزء" : "Add a part"}
            </Button>
            <Typography variant="caption" color="text.secondary">
              {isAr
                ? `${total} قطع في العلبة. مثال: جزء "بيتزا" ×2 من فئة البيتزا + جزء "بانوزو" ×1 طويل.`
                : `${total} pieces in the box. Example: "Pizzas" ×2 from your pizza category + "Panuozzo" ×1, long.`}
            </Typography>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} sx={{ pt: 1 }}>
            <TextField size="small" type="number" sx={{ width: 200 }} label={isAr ? "صلصات في كل علبة" : "Dips in every box"}
              inputProps={{ min: 0, max: 6, step: 1 }} value={boxDips(options)}
              onChange={(e) => onChange(setBoxDips(options, e.target.value))} />
            <Typography variant="caption" color="text.secondary">
              {isAr
                ? "تُقدَّم دائماً مع العلبة وتظهر داخلها. ليست اختياراً للزبون. ٠ = بدون."
                : "Always served with the box and drawn inside it. Not a choice for the customer. 0 = none."}
            </Typography>
          </Stack>
          <Box sx={{ pt: 1 }}>
            <Typography variant="subtitle2" fontWeight={700}>{isAr ? "اختيارات إضافية داخل العلبة" : "Extra choices in the box"}</Typography>
            <Typography variant="caption" color="text.secondary" display="block">
              {isAr ? "مثلا: الصلصات — اختر حتى ٣. السعر الإضافي يُضاف إلى سعر العلبة." : "For example Dips: pick up to 3. An extra price is added to the box price."}
            </Typography>
          </Box>
          {extras.map((g, i) => (
            <ExtraGroup
              key={g.id}
              group={g}
              index={i}
              isAr={isAr}
              onPatch={(patch) => onChange(updateExtraGroup(options, g.id, patch))}
              onItem={(change) => onChange(editExtraItem(options, g.id, change))}
              onRemove={() => onChange(removeExtraGroup(options, g.id))}
            />
          ))}
          <Button startIcon={<FaPlus size={14} />} variant="outlined" size="small" sx={{ alignSelf: "flex-start" }}
            onClick={() => onChange(addExtraGroup(options))}>
            {isAr ? "إضافة اختيار إضافي" : "Add an extra choice"}
          </Button>
          {problems.length > 0 && (
            <Alert severity="info">
              {problems.map((p) => <div key={p}>{p}</div>)}
            </Alert>
          )}
        </Stack>
      )}
    </Box>
  );
}

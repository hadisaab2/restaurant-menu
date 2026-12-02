import React, { useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { useTheme } from "styled-components";
import { computeUnitPrice } from "./pricing";
import { emptySelection, isV2Selection, groupItemQty, setGroupItemQty } from "./schema";
import { FiCheck, FiX, FiMinus, FiPlus } from "react-icons/fi";

export default function ProductOptionsPicker({
  options,
  formData,
  setFormData,
  formErrors = {},
  activeLanguage,
  basePrice,
  onPriceChange,
  onUserSizeChange,
}) {
  const theme = useTheme();
  const sel = isV2Selection(formData) ? formData : emptySelection();
  const isAr = activeLanguage === "ar";
  const mainColor = theme?.mainColor || theme?.maincolor || "#a6ce39";
  const selectedTextColor = theme?.popupbackgroundColor || "#ffffff";
  const defaultTextColor = theme?.popupTextColor || theme?.textColor || "#333333";
  const bgTint = mainColor + "12"; // 7% opacity tint of accent
  const borderLight = mainColor + "40"; // 25% opacity border

  const addonKey = (sel.addonIds || []).slice().sort().join(",");
  const removalKey = (sel.removalIds || []).slice().sort().join(",");
  const groupsKey = sel.groups ? JSON.stringify(sel.groups) : "";

  useEffect(() => {
    const price = computeUnitPrice(basePrice, options, sel);
    onPriceChange(price);
  }, [basePrice, options, sel.sizeId, addonKey, removalKey, groupsKey]);

  const changeGroupQty = (group, item, qty) => {
    onUserSizeChange?.();
    setFormData((prev) => setGroupItemQty(prev, group, item, qty));
  };

  const labelFor = (row) =>
    isAr ? row.labelAr || row.labelEn : row.labelEn || row.labelAr;

  const priceTag = (modifier) => {
    const p = Number(modifier);
    if (!p || p === 0) return null;
    return p > 0 ? `+${p}` : `${p}`;
  };

  // ── Section Header ──
  const SectionTitle = ({ children }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
      <Box sx={{ width: 3, height: 16, borderRadius: 1, bgcolor: mainColor }} />
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: defaultTextColor,
          opacity: 0.7,
        }}
      >
        {children}
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ width: "100%", mt: 2, mb: 1 }}>

      {/* ── Sizes ── */}
      {options?.sizes?.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <SectionTitle>{isAr ? "الحجم" : "Size"}</SectionTitle>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {options.sizes.map((s) => {
              const selected = sel.sizeId === s.id;
              return (
                <Box
                  key={s.id}
                  onClick={() => {
                    onUserSizeChange?.();
                    setFormData((prev) => {
                      const base = isV2Selection(prev) ? prev : emptySelection();
                      return { ...base, sizeId: s.id };
                    });
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                    px: 2,
                    py: 1,
                    borderRadius: "12px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    border: `1.5px solid ${selected ? mainColor : borderLight}`,
                    bgcolor: selected ? mainColor : bgTint,
                    color: selected ? selectedTextColor : defaultTextColor,
                    boxShadow: selected ? `0 2px 8px ${mainColor}30` : "none",
                    "&:hover": {
                      borderColor: mainColor,
                      bgcolor: selected ? mainColor : mainColor + "1A",
                    },
                  }}
                >
                  <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                    {labelFor(s)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
          {formErrors.size && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, display: "block" }}>
              {isAr ? "يرجى اختيار الحجم" : "Please select a size"}
            </Typography>
          )}
        </Box>
      )}

      {/* ── Add-ons ── */}
      {options?.addons?.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <SectionTitle>{isAr ? "إضافات" : "Add-ons"}</SectionTitle>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
            {options.addons.map((a) => {
              const checked = (sel.addonIds || []).includes(a.id);
              const price = priceTag(a.priceModifier);
              return (
                <Box
                  key={a.id}
                  onClick={() => {
                    onUserSizeChange?.();
                    setFormData((prev) => {
                      const p = isV2Selection(prev) ? prev : emptySelection();
                      const ids = new Set(p.addonIds || []);
                      if (ids.has(a.id)) ids.delete(a.id);
                      else ids.add(a.id);
                      return { ...p, addonIds: [...ids] };
                    });
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: 1.5,
                    py: 1.2,
                    borderRadius: "10px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    border: `1.5px solid ${checked ? mainColor : borderLight}`,
                    bgcolor: checked ? bgTint : "transparent",
                    "&:hover": { borderColor: mainColor },
                  }}
                >
                  {/* Custom checkbox */}
                  <Box
                    sx={{
                      width: 22,
                      height: 22,
                      borderRadius: "6px",
                      border: `2px solid ${checked ? mainColor : borderLight}`,
                      bgcolor: checked ? mainColor : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.15s ease",
                      flexShrink: 0,
                    }}
                  >
                    {checked && <FiCheck size={14} color={selectedTextColor} strokeWidth={3} />}
                  </Box>
                  <Typography
                    sx={{
                      flex: 1,
                      fontSize: 14,
                      fontWeight: checked ? 600 : 400,
                      color: defaultTextColor,
                    }}
                  >
                    {labelFor(a)}
                  </Typography>
                  {price && (
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: mainColor,
                        flexShrink: 0,
                      }}
                    >
                      {price}
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      )}

      {/* ── Option groups (e.g. "Choose a sauce") ── */}
      {(options?.groups || []).map((group) => {
        const picks = sel.groups?.[group.id] || {};
        const pickedCount = Object.keys(picks).filter((k) => picks[k] > 0).length;
        const hint = group.required
          ? isAr ? "مطلوب" : "Required"
          : group.max
          ? isAr ? `حتى ${group.max}` : `Up to ${group.max}`
          : null;
        return (
          <Box key={group.id} sx={{ mb: 3 }}>
            <SectionTitle>
              {labelFor(group)}
              {hint && <span style={{ marginInlineStart: 8, opacity: 0.8, textTransform: "none", letterSpacing: 0 }}>· {hint}</span>}
            </SectionTitle>
            {group.type === "single" ? (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {(group.items || []).map((it) => {
                  const selected = groupItemQty(sel, group.id, it.id) > 0;
                  const price = priceTag(it.priceModifier);
                  return (
                    <Box
                      key={it.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => changeGroupQty(group, it, selected && !group.required ? 0 : 1)}
                      sx={{
                        display: "flex", alignItems: "center", gap: 0.8, px: 2, py: 1, borderRadius: "12px",
                        cursor: "pointer", transition: "all 0.2s ease",
                        border: `1.5px solid ${selected ? mainColor : borderLight}`,
                        bgcolor: selected ? mainColor : bgTint,
                        color: selected ? selectedTextColor : defaultTextColor,
                      }}
                    >
                      <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{labelFor(it)}</Typography>
                      {price && <Typography sx={{ fontSize: 11, fontWeight: 600, opacity: 0.85 }}>{price}</Typography>}
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
                {(group.items || []).map((it) => {
                  const qty = groupItemQty(sel, group.id, it.id);
                  const price = priceTag(it.priceModifier);
                  const stepper = (Number(it.maxQty) || 1) > 1;
                  const atMax = !qty && group.max && pickedCount >= group.max;
                  return (
                    <Box
                      key={it.id}
                      onClick={stepper ? undefined : () => !atMax && changeGroupQty(group, it, qty ? 0 : 1)}
                      sx={{
                        display: "flex", alignItems: "center", gap: 1.5, px: 1.5, py: 1.2, borderRadius: "10px",
                        cursor: stepper ? "default" : atMax ? "not-allowed" : "pointer",
                        opacity: atMax ? 0.5 : 1,
                        border: `1.5px solid ${qty ? mainColor : borderLight}`,
                        bgcolor: qty ? bgTint : "transparent",
                      }}
                    >
                      {!stepper && (
                        <Box sx={{
                          width: 22, height: 22, borderRadius: "6px", flexShrink: 0,
                          border: `2px solid ${qty ? mainColor : borderLight}`, bgcolor: qty ? mainColor : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {qty > 0 && <FiCheck size={14} color={selectedTextColor} strokeWidth={3} />}
                        </Box>
                      )}
                      <Typography sx={{ flex: 1, fontSize: 14, fontWeight: qty ? 600 : 400, color: defaultTextColor }}>
                        {labelFor(it)}
                      </Typography>
                      {price && <Typography sx={{ fontSize: 12, fontWeight: 600, color: mainColor, flexShrink: 0 }}>{price}</Typography>}
                      {stepper && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexShrink: 0 }}>
                          <Box
                            component="button" type="button" aria-label={isAr ? "أقل" : "Less"}
                            disabled={!qty}
                            onClick={() => changeGroupQty(group, it, qty - 1)}
                            sx={{ width: 28, height: 28, borderRadius: "50%", border: `1.5px solid ${borderLight}`, bgcolor: "transparent", color: defaultTextColor, display: "grid", placeItems: "center", cursor: qty ? "pointer" : "not-allowed", opacity: qty ? 1 : 0.4 }}
                          ><FiMinus size={14} /></Box>
                          <Typography sx={{ minWidth: 18, textAlign: "center", fontWeight: 700, color: defaultTextColor }}>{qty}</Typography>
                          <Box
                            component="button" type="button" aria-label={isAr ? "أكثر" : "More"}
                            disabled={qty >= (Number(it.maxQty) || 1) || atMax}
                            onClick={() => changeGroupQty(group, it, qty + 1)}
                            sx={{ width: 28, height: 28, borderRadius: "50%", border: 0, bgcolor: mainColor, color: selectedTextColor, display: "grid", placeItems: "center", cursor: "pointer", "&:disabled": { opacity: 0.4, cursor: "not-allowed" } }}
                          ><FiPlus size={14} /></Box>
                        </Box>
                      )}
                    </Box>
                  );
                })}
              </Box>
            )}
            {formErrors[`group_${group.id}`] && (
              <Typography variant="caption" color="error" sx={{ mt: 0.5, display: "block" }}>
                {isAr ? "يرجى الاختيار" : "Please make a choice"}
              </Typography>
            )}
          </Box>
        );
      })}

      {/* ── Removals ── */}
      {options?.removals?.length > 0 && (
        <Box sx={{ mb: 1 }}>
          <SectionTitle>{isAr ? "إزالة" : "Remove"}</SectionTitle>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
            {options.removals.map((r) => {
              const checked = (sel.removalIds || []).includes(r.id);
              return (
                <Box
                  key={r.id}
                  onClick={() => {
                    onUserSizeChange?.();
                    setFormData((prev) => {
                      const p = isV2Selection(prev) ? prev : emptySelection();
                      const ids = new Set(p.removalIds || []);
                      if (ids.has(r.id)) ids.delete(r.id);
                      else ids.add(r.id);
                      return { ...p, removalIds: [...ids] };
                    });
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                    px: 1.5,
                    py: 0.8,
                    borderRadius: "8px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    border: `1.5px solid ${checked ? "#ef4444" : borderLight}`,
                    bgcolor: checked ? "#fef2f2" : "transparent",
                    "&:hover": { borderColor: checked ? "#ef4444" : mainColor },
                  }}
                >
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      borderRadius: "4px",
                      border: `2px solid ${checked ? "#ef4444" : borderLight}`,
                      bgcolor: checked ? "#ef4444" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.15s ease",
                      flexShrink: 0,
                    }}
                  >
                    {checked && <FiX size={12} color="#fff" strokeWidth={3} />}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: checked ? 500 : 400,
                      color: checked ? "#ef4444" : defaultTextColor,
                      textDecoration: checked ? "line-through" : "none",
                      opacity: checked ? 0.8 : 1,
                    }}
                  >
                    {labelFor(r)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
}

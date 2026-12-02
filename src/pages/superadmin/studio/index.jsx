import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/material";
import { MdExpandMore, MdOpenInNew, MdLink, MdRestartAlt, MdPhoneIphone, MdTabletMac, MdDesktopWindows, MdUndo } from "react-icons/md";
import { useGetRestaurants } from "../../../apis/restaurants/getRestaurants";
import { templates, getColorGroupsForTemplate, COLOR_PRESETS, ALL_FEATURES } from "../restaurants/themedata";
import { encodeOverrides, PREVIEW_FEATURE_FIELDS } from "../../../utilities/preview/previewMode";
import * as S from "./styles";

/*
 * Studio: try a restaurant's template, colours, fonts, layout options, texts and
 * features on its real menu, live, without saving anything.
 *  - The preview is the real menu in an iframe opened with ?studio=1; settings are sent with postMessage.
 *  - "Copy client link" encodes the changes in the link (?preview=…); nothing is stored anywhere.
 *  - "Apply…" opens the restaurant's normal edit form with the changes filled in; saving happens there.
 */

const DEVICES = {
  phone: { w: 390, h: 844, label: "Phone", icon: <MdPhoneIphone /> },
  tablet: { w: 820, h: 1180, label: "Tablet", icon: <MdTabletMac /> },
  desktop: { w: 1366, h: 860, label: "Desktop", icon: <MdDesktopWindows /> },
};

const FONTS = ["Arial", "Times New Roman", "Courier New", "Georgia", "Verdana", "Roboto Flex", "Teko", "Gotu"];
const FONT_SIZES = ["14px", "15px", "16px", "17px", "18px"];
const CURRENCIES = [["dollar", "Dollar"], ["lb", "Lb"], ["gram", "Gram"], ["killogram", "Kilogram"], ["IQD", "Iraqi Dinar"], ["JOD", "Jordanian Dinar"]];
// Feature switches that change what the client sees (no keys, billing or reports here)
const STUDIO_FEATURES = ALL_FEATURES.filter((f) => f.key in PREVIEW_FEATURE_FIELDS && PREVIEW_FEATURE_FIELDS[f.key] === "bool");

const parseJSON = (s) => {
  if (s && typeof s === "object") return s;
  try { return JSON.parse(s || "{}") || {}; } catch { return {}; }
};
const truthy = (v) => v === true || v === 1 || v === "1" || v === "true";

/** The restaurant's saved settings, in the shape the Studio edits. */
const baseOf = (row) => ({
  template_id: Number(row.template_id) || 1,
  font: row.font || "",
  font_size: row.font_size || "",
  category_type: row.category_type || "",
  languages: row.languages || "en",
  default_language: row.default_language || "en",
  currency: row.currency || "",
  en_slogan: row.en_slogan || "",
  ar_slogan: row.ar_slogan || "",
  en_slogan_subtext: row.en_slogan_subtext || "",
  ar_slogan_subtext: row.ar_slogan_subtext || "",
  all_items_style: row.all_items_style || "grid",
  product_details_carousel_style: row.product_details_carousel_style || "normal",
  show_all_items_category: truthy(row.show_all_items_category),
  show_about_us: row.show_about_us !== false && row.show_about_us !== 0,
  show_slider_image: truthy(row.show_slider_image),
  has_slider: truthy(row.has_slider),
  theme: parseJSON(row.theme),
  features: parseJSON(row.features),
});

/** "#abc" / "#AABBCC" → "#aabbcc" (for <input type=color>); anything else → null */
const toHex6 = (c) => {
  if (typeof c !== "string") return null;
  const m = c.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((x) => x + x).join("") : m[1];
  return `#${h.toLowerCase()}`;
};
const sameValue = (a, b) => {
  if (typeof a === "string" && typeof b === "string") {
    const ha = toHex6(a), hb = toHex6(b);
    if (ha && hb) return ha === hb;
  }
  return a === b || (a == null && b === "") || (a === "" && b == null);
};

/** Menu URL of a restaurant: subdomain in production, /:name on localhost. */
export const menuBaseUrl = (username) => {
  const { hostname, origin } = window.location;
  if (hostname === "localhost" || hostname === "127.0.0.1") return `${origin}/${username}`;
  return `https://${username}.menugic.com/`;
};

const countChanges = (ov) =>
  Object.keys(ov).filter((k) => k !== "theme" && k !== "features").length +
  Object.keys(ov.theme || {}).length +
  Object.keys(ov.features || {}).length;

// Field rows live outside the component so React keeps them mounted (inputs keep focus while typing).
function ChangedDot({ on, onUndo, label }) {
  return on ? (
    <Tooltip title={`Undo ${label}`}>
      <S.UndoBtn type="button" onClick={onUndo} aria-label={`Undo ${label}`}><MdUndo /></S.UndoBtn>
    </Tooltip>
  ) : <S.UndoSpacer />;
}
function SelectRow({ f, k, label, options }) {
  return (
    <S.FieldRow>
      <FormControl fullWidth size="small">
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={f.val(k) ?? ""} onChange={(e) => f.setTop(k, e.target.value)}>
          {options.map(([v, l]) => <MenuItem key={v} value={v}>{l}</MenuItem>)}
        </Select>
      </FormControl>
      <ChangedDot on={f.isChanged(k)} label={label} onUndo={() => f.setTop(k, f.base[k])} />
    </S.FieldRow>
  );
}
function SwitchRow({ checked, onChange, label, changed, onUndo }) {
  return (
    <S.FieldRow>
      <FormControlLabel sx={{ flex: 1, m: 0 }} control={<Switch size="small" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />} label={<S.SwitchLabel>{label}</S.SwitchLabel>} />
      <ChangedDot on={changed} label={label} onUndo={onUndo} />
    </S.FieldRow>
  );
}
function TextRow({ f, k, label, dir }) {
  return (
    <S.FieldRow>
      <TextField fullWidth size="small" label={label} value={f.val(k) ?? ""} onChange={(e) => f.setTop(k, e.target.value)} inputProps={{ dir }} />
      <ChangedDot on={f.isChanged(k)} label={label} onUndo={() => f.setTop(k, f.base[k])} />
    </S.FieldRow>
  );
}

export default function Studio({ onApply }) {
  const { response, isLoading } = useGetRestaurants({ basePath: "/restaurants" });
  const rows = useMemo(() => (Array.isArray(response?.data) ? response.data : []), [response]);

  const [row, setRow] = useState(null);
  const base = useMemo(() => (row ? baseOf(row) : null), [row]);
  const [ov, setOv] = useState({});
  const [device, setDevice] = useState("phone");
  const [frameKey, setFrameKey] = useState(0);
  const [toast, setToast] = useState("");
  const [confirmApply, setConfirmApply] = useState(false);
  const [pendingRow, setPendingRow] = useState(null);
  const [shareLink, setShareLink] = useState("");
  const changes = countChanges(ov);

  // ── values ─────────────────────────────────────────────────────────
  const val = (k) => (k in ov ? ov[k] : base?.[k]);
  const themeVal = (k) => ov.theme?.[k] ?? base?.theme?.[k] ?? "";
  const featureVal = (k) => (ov.features && k in ov.features ? ov.features[k] : base?.features?.[k]);
  const templateId = Number(val("template_id")) || 1;

  const tidy = (next) => {
    const out = { ...next };
    if (out.theme && !Object.keys(out.theme).length) delete out.theme;
    if (out.features && !Object.keys(out.features).length) delete out.features;
    return out;
  };
  const setTop = (k, v) => setOv((prev) => {
    const next = { ...prev };
    if (sameValue(v, base[k])) delete next[k]; else next[k] = v;
    return tidy(next);
  });
  const setThemeKeys = (entries) => setOv((prev) => {
    const theme = { ...(prev.theme || {}) };
    Object.entries(entries).forEach(([k, v]) => {
      if (sameValue(v, base.theme[k])) delete theme[k]; else theme[k] = v;
    });
    return tidy({ ...prev, theme });
  });
  const setFeature = (k, v) => setOv((prev) => {
    const features = { ...(prev.features || {}) };
    if (sameValue(v, base.features[k])) delete features[k]; else features[k] = v;
    return tidy({ ...prev, features });
  });
  const isChanged = (k) => k in ov;
  const isThemeChanged = (k) => !!ov.theme && k in ov.theme;

  // ── preview frame ──────────────────────────────────────────────────
  const frameRef = useRef(null);
  const frameUrl = row ? `${menuBaseUrl(row.username)}${menuBaseUrl(row.username).includes("?") ? "&" : "?"}studio=1` : "";
  const frameOrigin = useMemo(() => { try { return frameUrl ? new URL(frameUrl).origin : ""; } catch { return ""; } }, [frameUrl]);
  const ovRef = useRef(ov);
  ovRef.current = ov;

  const sendToFrame = useCallback((overrides) => {
    const win = frameRef.current?.contentWindow;
    if (win && frameOrigin) win.postMessage({ source: "menugic-studio", type: "overrides", overrides }, frameOrigin);
  }, [frameOrigin]);

  // the menu says "ready" when it can receive settings (also after it reloads)
  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== frameOrigin || e.source !== frameRef.current?.contentWindow) return;
      if (e.data?.source === "menugic-preview" && e.data.type === "ready") sendToFrame(ovRef.current);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [frameOrigin, sendToFrame]);

  // live: send every change (colour pickers fire fast, so batch to one per frame)
  useEffect(() => {
    if (!row) return undefined;
    const id = requestAnimationFrame(() => sendToFrame(ov));
    return () => cancelAnimationFrame(id);
  }, [ov, row, sendToFrame]);

  // scale the device to fit the available space
  const stageRef = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const fit = () => {
      const d = DEVICES[device];
      const s = Math.min(1, (el.clientWidth - 32) / d.w, (el.clientHeight - 32) / d.h);
      setScale(Math.max(0.2, s));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [device, row]);

  // ── actions ────────────────────────────────────────────────────────
  const chooseRestaurant = (next) => {
    if (!next || next === row) return;
    if (changes > 0) { setPendingRow(next); return; }
    setRow(next); setOv({}); setShareLink(""); setFrameKey((k) => k + 1);
  };
  const reset = () => { setOv({}); setShareLink(""); };

  const copy = async (text, msg) => {
    try { await navigator.clipboard.writeText(text); setToast(msg); }
    catch { setToast("Copy failed: select the link and copy it"); }
  };
  const makeShareLink = () => {
    const link = `${menuBaseUrl(row.username)}${menuBaseUrl(row.username).includes("?") ? "&" : "?"}preview=${encodeOverrides(ov)}`;
    setShareLink(link);
    copy(link, "Client link copied. It shows these changes; nothing is saved.");
  };

  const colorGroups = useMemo(() => getColorGroupsForTemplate(templateId), [templateId]);
  const d = DEVICES[device];

  // ── render helpers ─────────────────────────────────────────────────
  const f = { val, setTop, isChanged, base };

  const section = (title, count, children, defaultExpanded = false) => (
    <Accordion disableGutters defaultExpanded={defaultExpanded} sx={{ boxShadow: "none", borderBottom: "1px solid #eef0f4", "&:before": { display: "none" } }}>
      <AccordionSummary expandIcon={<MdExpandMore />}>
        <S.SectionTitle>{title}{count > 0 && <S.Count>{count}</S.Count>}</S.SectionTitle>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>{children}</AccordionDetails>
    </Accordion>
  );

  const colorChanges = Object.keys(ov.theme || {}).filter((k) => k !== "categoryDisplayMode").length;
  const layoutKeys = ["category_type", "all_items_style", "show_all_items_category", "product_details_carousel_style", "show_about_us", "show_slider_image", "has_slider"];
  const layoutChanges = layoutKeys.filter(isChanged).length + (isThemeChanged("categoryDisplayMode") ? 1 : 0) + (ov.features && "landing_columns" in ov.features ? 1 : 0);
  const textKeys = ["en_slogan", "ar_slogan", "en_slogan_subtext", "ar_slogan_subtext"];
  const announcementKeys = ["announcement_enabled", "announcement_en", "announcement_ar"];
  const featureChanges = Object.keys(ov.features || {}).filter((k) => k !== "landing_columns" && !announcementKeys.includes(k)).length;

  return (
    <S.Wrap>
      <S.Toolbar>
        <Autocomplete
          sx={{ minWidth: 280, flex: "1 1 280px", maxWidth: 420 }}
          size="small"
          loading={isLoading}
          options={rows}
          value={row}
          onChange={(_, v) => chooseRestaurant(v)}
          getOptionLabel={(r) => `${r.restaurantName || r.username} · ${r.username}.menugic.com`}
          isOptionEqualToValue={(a, b) => a.restaurant_id === b.restaurant_id}
          renderInput={(params) => <TextField {...params} label="Restaurant" placeholder="Search by name" />}
        />
        <ToggleButtonGroup size="small" exclusive value={device} onChange={(_, v) => v && setDevice(v)} aria-label="Preview size">
          {Object.entries(DEVICES).map(([k, dv]) => (
            <ToggleButton key={k} value={k} aria-label={dv.label}><Tooltip title={dv.label}><span style={{ display: "flex" }}>{dv.icon}</span></Tooltip></ToggleButton>
          ))}
        </ToggleButtonGroup>
        <S.Spacer />
        {row && (
          <>
            <S.ChangesPill $on={changes > 0}>{changes ? `${changes} unsaved change${changes > 1 ? "s" : ""}` : "No changes"}</S.ChangesPill>
            <Button size="small" startIcon={<MdRestartAlt />} disabled={!changes} onClick={reset}>Reset</Button>
            <Button size="small" variant="outlined" startIcon={<MdLink />} onClick={makeShareLink}>Copy client link</Button>
            <Button size="small" variant="contained" disabled={!changes || !onApply} onClick={() => setConfirmApply(true)}>Apply to restaurant…</Button>
          </>
        )}
      </S.Toolbar>

      {shareLink && (
        <Alert severity="info" onClose={() => setShareLink("")} sx={{ mb: 1.5 }}>
          Client link (shows these changes, saves nothing):{" "}
          <S.LinkText href={shareLink} target="_blank" rel="noreferrer">{shareLink}</S.LinkText>
        </Alert>
      )}

      {!row ? (
        <S.Empty>
          <h3>Pick a restaurant to start</h3>
          <p>Try templates, colours, fonts, layout, texts and features on the real menu. Nothing is saved until you apply the changes and press Save in the restaurant form.</p>
        </S.Empty>
      ) : (
        <S.Body>
          <S.Panel>
            {section("Template", isChanged("template_id") ? 1 : 0, (
              <S.TemplateGrid>
                {templates.map((t) => (
                  <S.TemplateCard key={t.id} type="button" $active={t.id === templateId} onClick={() => setTop("template_id", t.id)}>
                    <b>{t.id}. {t.name}</b>
                    <span>{t.description}</span>
                    {t.id === base.template_id && <S.Current>Current</S.Current>}
                  </S.TemplateCard>
                ))}
              </S.TemplateGrid>
            ), true)}

            {section("Colours", colorChanges, (
              <>
                <S.Label>Presets</S.Label>
                <S.Presets>
                  {COLOR_PRESETS.map((p) => (
                    <Tooltip key={p.name} title={p.description || p.name}>
                      <S.Preset type="button" onClick={() => setThemeKeys(p.colors)}>
                        <S.Swatches>{["mainColor", "backgroundColor", "BoxColor", "textColor"].map((k) => <i key={k} style={{ background: p.colors[k] }} />)}</S.Swatches>
                        {p.name}
                      </S.Preset>
                    </Tooltip>
                  ))}
                </S.Presets>
                {colorGroups.map((g) => (
                  <div key={g.key}>
                    <S.Label>{g.title}</S.Label>
                    {g.colors.map((c) => {
                      const v = themeVal(c.key);
                      return (
                        <S.ColorRow key={c.key}>
                          <S.ColorInput type="color" value={toHex6(v) || "#000000"} onChange={(e) => setThemeKeys({ [c.key]: e.target.value })} aria-label={c.label} />
                          <S.ColorName>{c.label}</S.ColorName>
                          <S.Hex value={v} spellCheck={false} onChange={(e) => setThemeKeys({ [c.key]: e.target.value })} aria-label={`${c.label} value`} />
                          <ChangedDot on={isThemeChanged(c.key)} label={c.label} onUndo={() => setThemeKeys({ [c.key]: base.theme[c.key] })} />
                        </S.ColorRow>
                      );
                    })}
                  </div>
                ))}
              </>
            ))}

            {section("Fonts", ["font", "font_size"].filter(isChanged).length, (
              <>
                <SelectRow f={f} k="font" label="Font" options={FONTS.map((f) => [f, f])} />
                <SelectRow f={f} k="font_size" label="Font size" options={FONT_SIZES.map((f) => [f, f])} />
              </>
            ))}

            {section("Layout", layoutChanges, (
              <>
                <SelectRow f={f} k="category_type" label="Category type" options={[["vertical-category", "Vertical"], ["horizantal-withoutIcon", "Horizontal, no icon"]]} />
                {(templateId === 3 || templateId === 4) && (
                  <S.FieldRow>
                    <FormControl fullWidth size="small">
                      <InputLabel>Layout</InputLabel>
                      <Select label="Layout" value={themeVal("categoryDisplayMode") || "classic"} onChange={(e) => setThemeKeys({ categoryDisplayMode: e.target.value })}>
                        <MenuItem value="classic">Classic (categories, then products)</MenuItem>
                        <MenuItem value="shop">Shop (all on one page)</MenuItem>
                      </Select>
                    </FormControl>
                    <ChangedDot on={isThemeChanged("categoryDisplayMode")} label="Layout" onUndo={() => setThemeKeys({ categoryDisplayMode: base.theme.categoryDisplayMode })} />
                  </S.FieldRow>
                )}
                {templateId === 8 && (
                  <S.FieldRow>
                    <TextField fullWidth size="small" type="number" label="Landing categories per row" inputProps={{ min: 1, max: 6 }}
                      value={featureVal("landing_columns") ?? 3} onChange={(e) => setFeature("landing_columns", Number(e.target.value))} />
                    <ChangedDot on={!!ov.features && "landing_columns" in ov.features} label="Landing categories per row" onUndo={() => setFeature("landing_columns", base.features.landing_columns)} />
                  </S.FieldRow>
                )}
                {templateId <= 4 && (
                  <>
                    <SwitchRow label="Show “All items” category" checked={val("show_all_items_category")} onChange={(v) => setTop("show_all_items_category", v)} changed={isChanged("show_all_items_category")} onUndo={() => setTop("show_all_items_category", base.show_all_items_category)} />
                    {val("show_all_items_category") && <SelectRow f={f} k="all_items_style" label="All items style" options={[["grid", "Grid"], ["list", "List"]]} />}
                  </>
                )}
                {(templateId === 2 || templateId === 3) && (
                  <SelectRow f={f} k="product_details_carousel_style" label="Product photo carousel" options={[["normal", "Normal"], ["pagination-fraction", "Pagination fraction"], ["effect-cards", "Effect cards"]]} />
                )}
                {(templateId === 3 || templateId === 4) && (
                  <SwitchRow label="Show About Us" checked={val("show_about_us")} onChange={(v) => setTop("show_about_us", v)} changed={isChanged("show_about_us")} onUndo={() => setTop("show_about_us", base.show_about_us)} />
                )}
                {(templateId === 1 || templateId === 2) && (
                  <SwitchRow label="Show slider on menu" checked={val("show_slider_image")} onChange={(v) => setTop("show_slider_image", v)} changed={isChanged("show_slider_image")} onUndo={() => setTop("show_slider_image", base.show_slider_image)} />
                )}
                <SwitchRow label="Slider on homepage" checked={val("has_slider")} onChange={(v) => setTop("has_slider", v)} changed={isChanged("has_slider")} onUndo={() => setTop("has_slider", base.has_slider)} />
              </>
            ))}

            {section("Texts", textKeys.filter(isChanged).length + announcementKeys.filter((k) => ov.features && k in ov.features).length, (
              <>
                <TextRow f={f} k="en_slogan" label="Slogan (EN)" />
                <TextRow f={f} k="ar_slogan" label="Slogan (AR)" dir="rtl" />
                <TextRow f={f} k="en_slogan_subtext" label="Slogan subtext (EN)" />
                <TextRow f={f} k="ar_slogan_subtext" label="Slogan subtext (AR)" dir="rtl" />
                <S.Label>Announcement bar</S.Label>
                <SwitchRow label="Show announcement" checked={featureVal("announcement_enabled")} onChange={(v) => setFeature("announcement_enabled", v)} changed={!!ov.features && "announcement_enabled" in ov.features} onUndo={() => setFeature("announcement_enabled", base.features.announcement_enabled)} />
                {["en", "ar"].map((l) => (
                  <S.FieldRow key={l}>
                    <TextField fullWidth size="small" label={`Announcement (${l.toUpperCase()})`} value={featureVal(`announcement_${l}`) ?? ""} onChange={(e) => setFeature(`announcement_${l}`, e.target.value)} inputProps={{ dir: l === "ar" ? "rtl" : undefined }} />
                    <ChangedDot on={!!ov.features && `announcement_${l}` in ov.features} label={`announcement (${l})`} onUndo={() => setFeature(`announcement_${l}`, base.features[`announcement_${l}`])} />
                  </S.FieldRow>
                ))}
              </>
            ))}

            {section("Features", featureChanges, (
              <>
                {STUDIO_FEATURES.map((f) => (
                  <SwitchRow key={f.key} label={f.label} checked={featureVal(f.key) ?? f.defaultValue} onChange={(v) => setFeature(f.key, v)}
                    changed={!!ov.features && f.key in ov.features} onUndo={() => setFeature(f.key, base.features[f.key])} />
                ))}
              </>
            ))}

            {section("Language & currency", ["languages", "default_language", "currency"].filter(isChanged).length, (
              <>
                <SelectRow f={f} k="languages" label="Languages" options={[["en", "English"], ["ar", "Arabic"], ["en&ar", "English + Arabic"]]} />
                <SelectRow f={f} k="default_language" label="Default language" options={[["en", "English"], ["ar", "Arabic"]]} />
                <SelectRow f={f} k="currency" label="Currency" options={CURRENCIES} />
              </>
            ))}
          </S.Panel>

          <S.Stage ref={stageRef}>
            <S.StageBar>
              <span><b>Live preview</b> · {row.username}.menugic.com · orders and tracking are off</span>
              <S.StageLinks>
                <button type="button" onClick={() => setFrameKey((k) => k + 1)}>Reload</button>
                <a href={`${menuBaseUrl(row.username)}${menuBaseUrl(row.username).includes("?") ? "&" : "?"}preview=${encodeOverrides(ov)}`} target="_blank" rel="noreferrer">Open in new tab <MdOpenInNew /></a>
              </S.StageLinks>
            </S.StageBar>
            <S.DeviceBox style={{ width: d.w * scale, height: d.h * scale }}>
              <S.Device $phone={device === "phone"} style={{ width: d.w, height: d.h, transform: `scale(${scale})` }}>
                <iframe key={`${row.restaurant_id}-${frameKey}`} ref={frameRef} title={`${row.username} preview`} src={frameUrl} />
              </S.Device>
            </S.DeviceBox>
          </S.Stage>
        </S.Body>
      )}

      <Dialog open={confirmApply} onClose={() => setConfirmApply(false)}>
        <DialogTitle>Apply {changes} change{changes > 1 ? "s" : ""} to {row?.restaurantName || row?.username}?</DialogTitle>
        <DialogContent>
          This opens the restaurant's edit form with the Studio changes filled in. Nothing is saved until you check the form and press its save button.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmApply(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => { setConfirmApply(false); onApply({ row, overrides: ov }); }}>Open edit form</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={!!pendingRow} onClose={() => setPendingRow(null)}>
        <DialogTitle>Discard {changes} unsaved change{changes > 1 ? "s" : ""}?</DialogTitle>
        <DialogContent>Switching restaurant clears the Studio changes for {row?.restaurantName || row?.username}.</DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingRow(null)}>Keep editing</Button>
          <Button color="error" onClick={() => { setRow(pendingRow); setPendingRow(null); setOv({}); setShareLink(""); setFrameKey((k) => k + 1); }}>Discard and switch</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={3500} onClose={() => setToast("")} message={toast} anchorOrigin={{ vertical: "bottom", horizontal: "center" }} />
    </S.Wrap>
  );
}

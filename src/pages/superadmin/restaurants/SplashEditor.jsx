/**
 * Superadmin → Restaurants → edit → "Loading screen".
 *
 * Edits the theme keys the branded splash reads (template-back services/splashBrand.js,
 * src/components/BrandSplash/brand.js): splashBackground, splashBar, splashInk ("#rrggbb"
 * or "" = follow the theme), splashLogo ("on" | "off") and splashName. They are ordinary
 * theme.[key] form values, so the restaurant's Save writes them with the rest of the theme.
 *
 * The preview is the server's own rendering (GET /superadmin/restaurants/:id/splash-preview):
 * the built index.html through injectSplash() with the unsaved values, so it is exactly
 * what customers get on their first paint. Scripts are removed; it runs in a sandboxed frame.
 */
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Box, Button, Switch, TextField, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { getCookie } from "../../../utilities/manageCookies";
import { contrast, SPLASH_NAME_MAX } from "../../../components/BrandSplash/brand";

const BASE = process.env.REACT_APP_BASE_URL;
const HEX6 = /^#[0-9a-fA-F]{6}$/;
const COLORS = [
  { key: "splashBackground", brandKey: "bg", label: "Background", hint: "Behind the logo" },
  { key: "splashBar", brandKey: "bar", label: "Bar / accent", hint: "The thin loading bar" },
  { key: "splashInk", brandKey: "ink", label: "Text", hint: "Name, messages, “Powered by”" },
];

/** Plain text the server accepts: no quotes, brackets or semicolons (they would be refused on save). */
export const cleanName = (v) =>
  String(v || "")
    .replace(/'/g, "’")
    .replace(/"/g, "”")
    .replace(/[<>\\;{}]/g, "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .slice(0, SPLASH_NAME_MAX);

export default function SplashEditor({ restaurantId, defaultLanguage, watch, setValue, disabled }) {
  const field = (k) => `theme.[${k}]`;
  const val = (k) => {
    const v = watch(field(k));
    return typeof v === "string" ? v : "";
  };
  const values = {
    splashBackground: val("splashBackground"),
    splashBar: val("splashBar"),
    splashInk: val("splashInk"),
    splashLogo: val("splashLogo") || "on",
    splashName: val("splashName"),
    backgroundColor: val("backgroundColor"),
    mainColor: val("mainColor"),
  };
  const [lang, setLang] = useState(defaultLanguage === "ar" ? "ar" : "en");
  const [state, setState] = useState("normal");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [replay, setReplay] = useState(0);
  const seq = useRef(0);

  const set = (k, v) => setValue(field(k), v, { shouldDirty: true });

  // Re-render the preview (debounced) whenever a value, the language or the state changes.
  const depKey = JSON.stringify([values, lang, state, restaurantId]);
  useEffect(() => {
    if (!restaurantId) return undefined;
    const my = ++seq.current;
    const t = setTimeout(async () => {
      try {
        const hex = (v) => (HEX6.test(v) ? v : "");
        const { data } = await axios.get(`${BASE}/superadmin/restaurants/${restaurantId}/splash-preview`, {
          params: {
            bg: hex(values.splashBackground), bar: hex(values.splashBar), ink: hex(values.splashInk),
            themeBg: hex(values.backgroundColor) || undefined, themeMain: hex(values.mainColor) || undefined,
            logo: values.splashLogo === "off" ? "off" : "on", name: values.splashName, lang,
            state: state === "normal" ? undefined : state,
          },
          headers: { Authorization: `Bearer ${getCookie("accessToken")}` },
        });
        if (my === seq.current) {
          setPreview(data);
          setError("");
        }
      } catch (e) {
        if (my === seq.current) setError(e?.response?.data?.message || "The preview could not be loaded.");
      }
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depKey]);

  if (!restaurantId) {
    return <Typography sx={{ fontSize: 13, color: "#64748b" }}>Save the restaurant first; the loading screen can then be set here.</Typography>;
  }

  const brand = preview?.brand;
  const defaults = preview?.defaults;
  const warn = [];
  if (brand && contrast(brand.ink, brand.bg) < 4.5) warn.push("The text colour is hard to read on this background (contrast under 4.5:1).");
  if (brand && contrast(brand.bar, brand.bg) < 3) warn.push("The bar is hard to see on this background (contrast under 3:1).");
  const custom = COLORS.some(({ key }) => HEX6.test(values[key]));

  return (
    <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", alignItems: "flex-start", width: "100%" }} data-testid="splash-editor">
      <Box sx={{ flex: "1 1 320px", minWidth: 280, maxWidth: 520 }}>
        <Typography sx={{ fontSize: 13, color: "#475569", mb: 2, lineHeight: 1.5 }}>
          What customers see while the menu opens. Empty colours follow the theme; changes show on the right and are saved with the restaurant.
        </Typography>
        {COLORS.map(({ key, brandKey, label, hint }) => {
          const own = HEX6.test(values[key]);
          const shown = own ? values[key] : defaults?.[brandKey] || "#ffffff";
          return (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <input
                type="color"
                aria-label={`${label} colour`}
                value={shown}
                disabled={disabled}
                onChange={(e) => set(key, e.target.value.toLowerCase())}
                style={{ width: 40, height: 36, border: "1px solid #e2e8f0", borderRadius: 8, padding: 2, cursor: disabled ? "default" : "pointer", background: "#fff" }}
              />
              {/* Plain inputs: the admin page stretches MUI fields to 100 % on phones */}
              <input
                type="text"
                value={values[key]}
                placeholder={defaults?.[brandKey] || "#rrggbb"}
                disabled={disabled}
                aria-label={`${label} hex`}
                aria-invalid={values[key] !== "" && !own}
                onChange={(e) => set(key, e.target.value.trim().slice(0, 7))}
                style={{
                  width: 96, flex: "none", height: 36, padding: "0 10px", borderRadius: 8, fontSize: 13,
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", color: "#0f172a", background: "#fff",
                  border: `1px solid ${values[key] !== "" && !own ? "#dc2626" : "#cbd5e1"}`,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: 13, fontWeight: 600, color: "#0f172a", lineHeight: 1.2 }}>{label}</Typography>
                <Typography sx={{ fontSize: 11.5, color: "#64748b" }}>{own ? hint : `From the theme · ${hint}`}</Typography>
              </div>
            </div>
          );
        })}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
          <Switch
            checked={values.splashLogo !== "off"}
            disabled={disabled}
            onChange={(e) => set("splashLogo", e.target.checked ? "on" : "off")}
            inputProps={{ "aria-label": "Show the logo" }}
          />
          <div style={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Show the logo</Typography>
            <Typography sx={{ fontSize: 11.5, color: "#64748b" }}>Off, or when there is no logo: the brand name below.</Typography>
          </div>
        </div>
        <TextField
          size="small"
          label="Brand name (optional)"
          value={values.splashName}
          disabled={disabled}
          onChange={(e) => set("splashName", cleanName(e.target.value))}
          placeholder={brand && values.splashLogo !== "off" && !values.splashName ? "Shown when there is no logo" : ""}
          helperText={`Instead of the restaurant's web name · ${values.splashName.length}/${SPLASH_NAME_MAX}`}
          sx={{ mt: 2, width: "100%", maxWidth: 360 }}
        />
        <Box sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
            disabled={disabled || !custom}
            onClick={() => COLORS.forEach(({ key }) => set(key, ""))}
          >
            Use theme colours
          </Button>
        </Box>
        {warn.map((w) => (
          <Typography key={w} role="status" sx={{ mt: 1.5, fontSize: 12.5, color: "#9a3412", bgcolor: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 1.5, px: 1.25, py: 0.75 }}>
            {w}
          </Typography>
        ))}
      </Box>

      <Box sx={{ flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 1.25 }}>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center" }}>
          <ToggleButtonGroup size="small" exclusive value={lang} onChange={(_, v) => v && setLang(v)} aria-label="Preview language">
            <ToggleButton value="en">EN</ToggleButton>
            <ToggleButton value="ar">عربي</ToggleButton>
          </ToggleButtonGroup>
          <ToggleButtonGroup size="small" exclusive value={state} onChange={(_, v) => v && setState(v)} aria-label="Preview state">
            <ToggleButton value="normal">Loading</ToggleButton>
            <ToggleButton value="slow">Slow connection</ToggleButton>
            <ToggleButton value="error">Error</ToggleButton>
          </ToggleButtonGroup>
          <Button size="small" variant="contained" disableElevation onClick={() => setReplay((n) => n + 1)}>
            Replay
          </Button>
        </Box>
        {/* Phone frame: a 390 × 844 screen shown at 70 %. Plain divs: the admin page forces MUI Boxes to 100 % on phones. */}
        <div
          style={{
            width: 273, height: 591, padding: 10, boxSizing: "content-box", flex: "none", borderRadius: 38, background: "#0f172a",
            boxShadow: "0 18px 40px -18px rgba(15,23,42,.55), 0 2px 6px rgba(15,23,42,.2)", position: "relative",
          }}
        >
          <div style={{ width: 273, height: 591, borderRadius: 30, overflow: "hidden", background: brand?.bg || "#fff", position: "relative" }}>
            {preview?.html ? (
              <iframe
                key={replay}
                title="Loading screen preview"
                srcDoc={preview.html}
                // No allow-scripts: nothing in the preview can run. allow-same-origin keeps the frame
                // in-process, so it lays out at its own 390 px on every screen.
                sandbox="allow-same-origin"
                style={{ width: 390, height: 844, border: 0, transform: "scale(0.7)", transformOrigin: "0 0", display: "block" }}
              />
            ) : (
              <Typography sx={{ p: 3, fontSize: 13, color: "#64748b" }}>{error || "Loading the preview…"}</Typography>
            )}
          </div>
        </div>
        <Typography sx={{ fontSize: 11.5, color: "#64748b", maxWidth: 290, textAlign: "center" }}>
          {error ? error : "The real loading screen, rendered by the server with these settings. Replay restarts it."}
        </Typography>
      </Box>
    </Box>
  );
}

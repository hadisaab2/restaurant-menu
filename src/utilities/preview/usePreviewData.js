import { useEffect, useMemo, useState } from "react";
import {
  PREVIEW_MODE,
  previewParam,
  decodeOverrides,
  sanitizeOverrides,
  applyOverrides,
  isTrustedStudioOrigin,
} from "./previewMode";

/**
 * Restaurant data as the menu should show it.
 * Normal visits: returns `data` unchanged (same object).
 * Preview link: `data` + the settings encoded in ?preview=.
 * Studio: `data` + the settings the Super Admin Studio sends live.
 */
export default function usePreviewData(data) {
  const [overrides, setOverrides] = useState(() =>
    PREVIEW_MODE === "link" ? decodeOverrides(previewParam()) : null
  );

  useEffect(() => {
    if (PREVIEW_MODE !== "studio") return undefined;
    const onMessage = (e) => {
      if (!isTrustedStudioOrigin(e.origin)) return;
      const msg = e.data;
      if (!msg || msg.source !== "menugic-studio" || msg.type !== "overrides") return;
      setOverrides(sanitizeOverrides(msg.overrides));
    };
    window.addEventListener("message", onMessage);
    // Tell the Studio we can receive settings (the message carries no data).
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ source: "menugic-preview", type: "ready" }, "*");
    }
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return useMemo(() => applyOverrides(data, overrides), [data, overrides]);
}

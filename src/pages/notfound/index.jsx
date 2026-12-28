import React, { useEffect } from "react";
import { hideSplash } from "../../components/BrandSplash/splash";

// Shown for an unknown store (x.menugic.com where x is not a restaurant) and unknown paths.
export default function NotFound() {
  useEffect(() => {
    hideSplash();
  }, []);
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        padding: "24px 16px",
        background: "#faf8f4",
        color: "#141414",
        textAlign: "center",
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Kufi Arabic", sans-serif',
      }}
    >
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 650, letterSpacing: "-0.01em" }}>This menu isn’t here</h1>
      <p lang="ar" dir="rtl" style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
        هذه القائمة غير موجودة
      </p>
      <p style={{ margin: "4px 0 0", maxWidth: 360, fontSize: 14, lineHeight: 1.5, color: "#4a4540" }}>
        Check the address, or ask the restaurant for its menu link.
      </p>
      <a
        href="https://www.menugic.com"
        style={{ marginTop: 12, fontSize: 13, fontWeight: 600, color: "#141414", textUnderlineOffset: 3 }}
      >
        menugic.com
      </a>
    </main>
  );
}

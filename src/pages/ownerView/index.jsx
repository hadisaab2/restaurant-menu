import React, { lazy, Suspense, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getCookie, startOwnerSession } from "../../utilities/manageCookies";
import { OWNER_SESSION_URL } from "../../apis/URLs";

// Loaded only after the owner session starts, so every section reads the
// owner's login from its first render.
const RestaurantDash = lazy(() => import("../restaurantdash"));

/*
 * A restaurant's own dashboard, opened by a superadmin (shown inside the
 * "Owner dashboard" tab of Superadmin → Restaurants → edit). It asks the API
 * for a short-lived owner login and keeps it in memory for this page only,
 * so the superadmin stays signed in everywhere else.
 */
export default function OwnerView() {
  const { restaurantId } = useParams();
  const [status, setStatus] = useState({ state: "loading" });

  useEffect(() => {
    const me = JSON.parse(getCookie("userInfo") || "{}");
    if (me.role_id !== 1) {
      setStatus({ state: "error", message: "Only a superadmin can open a restaurant's dashboard here." });
      return;
    }
    axios
      .post(OWNER_SESSION_URL(restaurantId), null, {
        headers: { Authorization: `Bearer ${getCookie("accessToken")}` },
      })
      .then(({ data }) => {
        startOwnerSession(data.accessToken, JSON.stringify(jwtDecode(data.accessToken)));
        setStatus({ state: "ready" });
      })
      .catch((error) => {
        const message = error?.response?.data?.message || "The owner dashboard could not be opened. Try again.";
        setStatus({ state: "error", message });
      });
  }, [restaurantId]);

  if (status.state === "error") return <Notice>{status.message}</Notice>;
  if (status.state === "loading") return <Notice>Opening the owner dashboard…</Notice>;
  return (
    <Suspense fallback={<Notice>Opening the owner dashboard…</Notice>}>
      <RestaurantDash embedded />
    </Suspense>
  );
}

function Notice({ children }) {
  return (
    <div
      role="status"
      style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: 24, color: "#475569", fontSize: 14, textAlign: "center" }}
    >
      {children}
    </div>
  );
}

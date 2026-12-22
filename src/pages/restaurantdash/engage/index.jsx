/**
 * Engagement tabs of the owner dashboard. Which ones show depends on the
 * restaurant's features (superadmin → features): loyalty, order_tracking,
 * whatsapp_auto, campaigns, appointments.
 */
import React from "react";
import styled from "styled-components";
import { getCookie } from "../../../utilities/manageCookies";
import { ownerToken } from "../../engage/api";
import AppointmentsScreen from "../../engage/AppointmentsScreen";
import LoyaltyTab from "./LoyaltyTab";
import StaffTab from "./StaffTab";
import CampaignsTab from "./CampaignsTab";
export { engageSections } from "./sections";

const Frame = styled.div`
  --brand: #1f2937;
  --ink: #16181d;
  --muted: #5d6470;
  --line: #e6e8ec;
  --soft: #f5f6f8;
  --ok: #157347;
  --warn: #b45309;
  --bad: #b42318;
  color: var(--ink);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 1100px;
  min-width: 0;
`;

export default function EngageSection({ section, features = {} }) {
  const branches = (() => {
    try {
      return JSON.parse(getCookie("userInfo") || "{}").branches || [];
    } catch (e) {
      return [];
    }
  })();
  // Loyalty uses the dashboard kit's own layout (Section), like Reports.
  if (section === "Loyalty") return <LoyaltyTab />;
  return (
    <Frame>
      {section === "Staff" && <StaffTab branches={branches} />}
      {section === "Campaigns" && <CampaignsTab campaignsOn={features.campaigns === true} />}
      {section === "Appointments" && <AppointmentsScreen token={ownerToken()} loyaltyOn={features.loyalty === true} />}
    </Frame>
  );
}

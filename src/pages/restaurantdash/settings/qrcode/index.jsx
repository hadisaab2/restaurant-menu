/**
 * Settings → QR code: the menu QR (and the loyalty QR when the loyalty card is
 * on) in the restaurant's saved style, ready to download and print.
 */
import React from "react";
import QrStudio from "../../../engage/QrStudio";
import { Container } from "./styles";

export default function QrCode({ userInformation }) {
  return (
    <Container>
      <div style={{ width: "100%" }}>
        <QrStudio slug={userInformation?.restaurant_name} kinds={["menu", "loyalty"]} />
      </div>
    </Container>
  );
}

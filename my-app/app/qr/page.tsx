"use client";

import { QRCodeCanvas } from "qrcode.react";

export default function Page() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>QR Code Example</h1>
      <QRCodeCanvas value="https://gicjp.com/" size={200} />
    </div>
  );
}

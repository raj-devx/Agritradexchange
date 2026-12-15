import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "AgriTradeXchange — Agricultural Procurement & Trade Network";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/img/logo/logo-light.png")).toString("base64")}`;

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0d4a29 0%, #1a7a44 100%)",
          color: "#f3f8f3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="AgriTradeXchange" width={420} height={175} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 800, lineHeight: 1.05 }}>
            Sell farm produce into confirmed buyer orders
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "rgba(244,246,240,0.75)" }}>
            Farmer-first B2B agri trade network · Gujarat, India
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 26, color: "#f7c95c" }}>
          <span>Groundnut</span>·<span>Cumin</span>·<span>Cotton</span>·<span>Turmeric</span>·<span>Pulses</span>
        </div>
      </div>
    ),
    size,
  );
}

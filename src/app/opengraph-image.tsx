import { ImageResponse } from "next/og";

export const alt = "AgriTradeXchange — Agricultural Procurement & Trade Network";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              background: "linear-gradient(135deg,#2aa353,#0b3a20)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid rgba(255,255,255,0.25)",
              fontSize: 48,
            }}
          >
            🌱
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
            AgriTrade<span style={{ color: "#f7c95c" }}>X</span>change
          </div>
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

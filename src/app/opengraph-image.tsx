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
          background: "linear-gradient(135deg, #2c4a31 0%, #46704a 100%)",
          color: "#faf3e5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              background: "linear-gradient(135deg,#5f8f45,#223a27)",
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
            AgriTrade<span style={{ color: "#efbf63" }}>X</span>change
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
        <div style={{ display: "flex", gap: 14, fontSize: 26, color: "#efbf63" }}>
          <span>Groundnut</span>·<span>Cumin</span>·<span>Cotton</span>·<span>Turmeric</span>·<span>Pulses</span>
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "OMA.KASAS — Asesoramiento integral inmobiliario · Buenos Aires";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4EFE6",
          color: "#1B1815",
          padding: "56px 80px",
          display: "flex",
          flexDirection: "column",
          fontFamily: '"Georgia", "Times New Roman", serif',
        }}
      >
        {/* Top row — masthead metadata */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#5C554C",
            borderBottom: "1px solid #C8BFB1",
            paddingBottom: 16,
          }}
        >
          <span>§ 00 — Inicio</span>
          <span>Buenos Aires · MMXXVI</span>
        </div>

        {/* Brand mark */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: 220,
              letterSpacing: -10,
              lineHeight: 0.9,
            }}
          >
            OMA
          </span>
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              background: "#B5533C",
              margin: "0 28px",
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 220,
              letterSpacing: -10,
              lineHeight: 0.9,
            }}
          >
            KASAS
          </span>
        </div>

        {/* Bottom row — descriptor */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#5C554C",
            borderTop: "1px solid #C8BFB1",
            paddingTop: 16,
          }}
        >
          <span>Asesoramiento integral inmobiliario</span>
          <span>Liderado por Juli Cutrin</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

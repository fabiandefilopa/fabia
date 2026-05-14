import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "fabIA — Coaching de IA en Argentina";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Decoración de fondo */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(109,40,217,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -200,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(236,72,153,0.18) 0%, transparent 70%)",
          }}
        />

        {/* Logo wordmark grande */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 160,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          <span style={{ color: "#0B0B0B" }}>fab</span>
          <span
            style={{
              background: "linear-gradient(90deg, #6D28D9, #C026D3, #EC4899)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            IA
          </span>
        </div>

        {/* Mensaje principal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: "#0B0B0B",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Coaching individual en
            <br />
            Inteligencia Artificial.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#4B5563",
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            Programa Esencial (principiantes) y Pro (avanzados).
            <br />
            Consulta inicial sin cargo · Argentina.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

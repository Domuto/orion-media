import { ImageResponse } from "next/og";

export const alt = "Orion Media — Digital agency in Atlanta";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shared branded social-share card used for both Open Graph and Twitter.
export default function Image() {
  const bone = "#F4F1EA";
  const muted = "#86868E";

  const Diamond = ({ s }) => (
    <div
      style={{
        width: s,
        height: s,
        background: bone,
        transform: "rotate(45deg)",
      }}
    />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(120% 90% at 70% 0%, #17171A 0%, #0A0A0B 60%)",
          color: bone,
          padding: "72px 88px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
            fontSize: 30,
            letterSpacing: "0.28em",
            color: muted,
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Diamond s={12} />
            <Diamond s={16} />
            <Diamond s={12} />
          </div>
          Digital agency
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 34,
              fontSize: 150,
              fontWeight: 800,
              letterSpacing: "0.04em",
              lineHeight: 1,
            }}
          >
            <Diamond s={26} />
            ORION
            <Diamond s={26} />
          </div>
          <div
            style={{
              fontSize: 34,
              color: "rgba(244,241,234,0.72)",
              maxWidth: 820,
            }}
          >
            Video, photography, drone, web, and social — one team, start to finish.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: muted,
          }}
        >
          <span>Atlanta, GA · Est. 2017</span>
          <span>orionmediaco.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

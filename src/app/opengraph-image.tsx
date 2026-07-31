import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — AI Engineer & Full Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background:
            "radial-gradient(1200px 600px at 20% -10%, rgba(59,130,246,0.35), transparent 60%), radial-gradient(900px 500px at 100% 110%, rgba(139,92,246,0.3), transparent 55%), #060608",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            color: "#60a5fa",
            fontSize: 30,
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            {site.initials}
          </div>
          AI ENGINEER
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: 92,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 38,
            color: "#a1a1aa",
            maxWidth: 900,
          }}
        >
          {site.tagline}
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 16,
            fontSize: 26,
            color: "#e4e4e7",
          }}
        >
          {site.roles.map((r) => (
            <div
              key={r}
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 999,
                padding: "10px 22px",
              }}
            >
              {r}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The picture shown when the site is shared (WhatsApp, LinkedIn, Slack, X, Google Discover…).
export const alt = "Suman Debnath — Senior Frontend Engineer (React.js & Next.js) portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "public/profile.png"));
const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "radial-gradient(circle at 75% 45%, #0c2340 0%, #05070d 60%)",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#7dd3fc", textTransform: "uppercase" }}>Portfolio</div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02, marginTop: 18, color: "#ffffff" }}>Suman</div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.02,
              backgroundImage: "linear-gradient(90deg, #a78bfa, #38bdf8)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Debnath
          </div>
          <div style={{ fontSize: 34, marginTop: 28, color: "#bae6fd" }}>Senior Frontend Engineer</div>
          <div style={{ fontSize: 26, marginTop: 10, color: "#94a3b8" }}>React.js · Next.js · Node.js · Kolkata, India</div>
        </div>
        <img
          src={photoSrc}
          width={360}
          height={482}
          alt=""
          style={{ borderRadius: 28, border: "2px solid rgba(125,211,252,0.35)", objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}

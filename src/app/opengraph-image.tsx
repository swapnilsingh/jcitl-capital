import { ImageResponse } from "next/og";
import { SITE } from "@/lib/seo";

/**
 * Branded Open Graph / social-share card (1200×630), generated at request time.
 * This is share metadata only — it never renders inside the site's pages, so
 * on-page content is unaffected. Applies to every route that doesn't override.
 */
export const alt = SITE.title;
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
          backgroundColor: "#0a0a0c",
          backgroundImage:
            "radial-gradient(1000px 520px at 15% -10%, rgba(194,160,106,0.18), transparent 60%), radial-gradient(900px 500px at 100% 120%, rgba(110,122,156,0.14), transparent 60%)",
          color: "#ece9e3",
          fontFamily: "sans-serif",
        }}
      >
        {/* Eyebrow — mirrors the site's gold-bar kicker. */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{ width: "6px", height: "34px", backgroundColor: "#c2a06a" }}
          />
          <div
            style={{
              fontSize: "26px",
              letterSpacing: "6px",
              textTransform: "uppercase",
              color: "#c2a06a",
              fontWeight: 700,
            }}
          >
            JCiTL
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "76px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-1.5px",
              maxWidth: "1000px",
            }}
          >
            A Diversified Capital Group
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#9d9a92",
              maxWidth: "940px",
              lineHeight: 1.35,
            }}
          >
            Advisory · Venture Capital · Private Equity · Mergers &amp;
            Acquisitions
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "28px",
            color: "#6c6962",
          }}
        >
          <span style={{ color: "#c2a06a" }}>jcitl.com</span>
          <span>Four disciplines. One standard.</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

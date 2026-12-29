import { ImageResponse } from "next/og";

export const alt = "M. Vicky Mosafan | Product Engineer & AI Systems";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #07110F 0%, #0E1C18 55%, #132A22 100%)",
          padding: "64px 72px",
          color: "#F7F6EF",
          fontFamily: "sans-serif",
          border: "2px solid rgba(200,241,105,0.32)",
        }}
      >
        {/* Top Identity Row with Bespoke VM Brand Mark */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg width="78" height="78" viewBox="0 0 64 64" fill="none">
              <path
                d="M12 3H52L61 12V52L52 61H12L3 52V12L12 3Z"
                fill="#0E1C18"
                stroke="#27463B"
                strokeWidth="2"
              />
              <path
                d="M44 3H52L61 12V20"
                stroke="#C8F169"
                strokeWidth="2.8"
                strokeLinecap="square"
              />
              <path
                d="M35.8 19L41.8 33.4L47.2 19H53V46H47.2V31.6L42.9 42H40.3L33.4 25.8L35.8 19Z"
                fill="#F7F6EF"
              />
              <path
                d="M11 19H17.6L23.5 36.2L29.8 19H36.2L26.2 46H20.8L11 19Z"
                fill="#C8F169"
              />
              <path
                d="M23.7 18.2L27.1 21.6L23.7 25L20.3 21.6L23.7 18.2Z"
                fill="#7DD3FC"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "#C8F169",
                  textTransform: "uppercase",
                }}
              >
                VICKY MOSAFAN // PORTFOLIO
              </span>
              <span style={{ fontSize: 20, color: "#AEBDB5", marginTop: 4 }}>
                Product Engineer &amp; AI Systems
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              border: "1px solid rgba(200,241,105,0.45)",
              background: "rgba(200,241,105,0.12)",
              color: "#C8F169",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            IPK 3.94 · CRAFTRIG MCP
          </div>
        </div>

        {/* Center Main Display Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.02em" }}>
            M. Vicky Mosafan
          </div>
          <div style={{ fontSize: 32, color: "#D4DED7", lineHeight: 1.35, maxWidth: 960 }}>
            Produk digital production-grade dengan fondasi full-stack yang kuat dan workflow AI
            yang disiplin lewat Craftrig MCP, BuildFlow ERP, dan NexaPip Marketplace.
          </div>
        </div>

        {/* Bottom Proof Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247,246,239,0.16)",
            paddingTop: 24,
            fontSize: 20,
            color: "#AEBDB5",
          }}
        >
          <div style={{ display: "flex", gap: 36 }}>
            <span style={{ color: "#C8F169", fontWeight: 700 }}>Craftrig MCP (40 Tools · 125/125)</span>
            <span style={{ color: "#7DD3FC", fontWeight: 700 }}>BuildFlow ERP 12 Modul</span>
            <span style={{ color: "#FF8A72", fontWeight: 700 }}>NexaPip Marketplace</span>
          </div>
          <span>vickylabs.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

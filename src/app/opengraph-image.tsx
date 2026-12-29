import { ImageResponse } from "next/og";

export const alt = "Vicky Mosafan - Product Engineer & AI Systems";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const PROOF = [
  { label: "Craftrig MCP", value: "40 tools - 125/125", color: "#C8F169" },
  { label: "MotionCraft", value: "design authority", color: "#7DD3FC" },
  { label: "Browser QA", value: "13 viewport", color: "#FF8A72" },
];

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
          padding: "60px 72px",
          color: "#F7F6EF",
          fontFamily: "sans-serif",
          border: "2px solid rgba(200,241,105,0.32)",
        }}
      >
        {/* Top identity row with the VM brand mark */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg width="76" height="76" viewBox="0 0 64 64" fill="none">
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
                Product Engineer / AI Systems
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
            OPENCODE + CRAFTRIG
          </div>
        </div>

        {/* Center display: same promise as the hero */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 70, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.03em" }}>
            Saya membangun produk
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 16, fontSize: 70, fontWeight: 700, letterSpacing: "-0.03em" }}>
            <span>digital yang</span>
            <span style={{ color: "#C8F169", fontSize: 84 }}>tahan diuji.</span>
          </div>
          <div style={{ fontSize: 30, color: "#D4DED7", lineHeight: 1.4, maxWidth: 980 }}>
            Full-stack yang kuat, AI workflow yang disiplin: Craftrig untuk orkestrasi dan
            verifikasi, MotionCraft untuk arah desain.
          </div>
        </div>

        {/* Bottom proof strip */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            borderTop: "1px solid rgba(247,246,239,0.16)",
            paddingTop: 22,
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 36, fontSize: 20 }}>
            {PROOF.map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: item.color, fontWeight: 700 }}>{item.label}</span>
                <span style={{ color: "#AEBDB5" }}>{item.value}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 18,
              color: "#AEBDB5",
            }}
          >
            <span>vickylabs.vercel.app</span>
            <span style={{ color: "#C8F169" }}>Jember, Indonesia</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

import "server-only";
import React, { useId } from "react";
import { BackdropParallaxScope, ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";

function useSafeId(): string {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * Global Fixed Blueprint HUD, Interactive Coordinate Grid & Multi-Layer Parallax Backdrop.
 * - Pure vector blueprint HUD geometry (zero glass orbs, zero 3D spheres, zero emojis).
 * - Strict Full-Stack engineering and Craftrig MCP / Blueprint / Kahn DAG / File-Sync / Playwright QA motifs only.
 * - Uses edge/corner-anchored responsive SVG clusters with vectorEffect="non-scaling-stroke"
 *   and React.useId()-scoped <defs> IDs.
 * - Non-translated fixed .hud-interactive-grid tracks non-touch pointer coordinates via rAF + CSS vars.
 */
export function StudioBackdrop() {
  const uid = useSafeId();
  const busGradId = `${uid}-global-bus`;
  const railGradId = `${uid}-global-rail`;

  return (
    <BackdropParallaxScope
      mode="global"
      trackPointer
      data-backdrop-scope="global"
      className="studio-backdrop-root pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={
        {
          "--hud-cursor-x": "50vw",
          "--hud-cursor-y": "50vh",
          "--hud-cursor-opacity": "0",
        } as React.CSSProperties
      }
    >
      {/* Layer 1 (Slow Background): Architectural Dual-Resolution Grid & Outer Datum Frame */}
      <ParallaxBackdropLayer
        depth="background"
        className="pointer-events-none absolute -inset-y-24 inset-x-0"
      >
        <div className="bg-architectural-grid absolute inset-0" />

        {/* Full-Width Horizontal Architectural Datum Hairlines */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-28 h-[42vh] w-full opacity-55"
          fill="none"
        >
          <defs>
            <linearGradient id={busGradId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.45" />
              <stop offset="18%" stopColor="var(--hud-line)" stopOpacity="0.22" />
              <stop offset="50%" stopColor="var(--hud-line)" stopOpacity="0.06" />
              <stop offset="82%" stopColor="var(--hud-accent)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="52"
            x2="1200"
            y2="52"
            stroke={`url(#${busGradId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="348"
            x2="1200"
            y2="348"
            stroke={`url(#${busGradId})`}
            strokeWidth="1"
            strokeDasharray="6 10"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Left & Right Outer Calibration Rails */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 36 400"
          preserveAspectRatio="none"
          className="absolute top-28 bottom-28 left-2 hidden h-[calc(100%-14rem)] w-5 opacity-60 sm:block lg:left-4"
          fill="none"
        >
          <defs>
            <linearGradient id={railGradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0" />
              <stop offset="25%" stopColor="var(--hud-line)" stopOpacity="0.7" />
              <stop offset="75%" stopColor="var(--hud-accent)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="400"
            stroke={`url(#${railGradId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((yPos) => (
            <line
              key={yPos}
              x1="6"
              y1={yPos}
              x2={yPos % 80 === 0 ? "18" : "12"}
              y2={yPos}
              stroke="var(--hud-line-strong)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </ParallaxBackdropLayer>

      {/* Layer 2 (Medium Midground): Edge & Corner-Anchored Blueprint HUD Chassis */}
      <ParallaxBackdropLayer
        depth="midground"
        className="pointer-events-none absolute -inset-y-24 inset-x-0"
      >
        {/* Top-Left 45-deg Chamfered Blueprint Corner Bracket & Rig Telemetry */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 280 180"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-28 left-2 w-[126px] opacity-55 sm:left-4 sm:w-[200px] sm:opacity-80 lg:w-[268px] lg:opacity-90"
          fill="none"
        >
          <path
            d="M 10 128 V 32 L 32 10 H 204"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 18 104 V 36 L 36 18 H 152"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 32 10 H 72 M 10 32 V 72"
            stroke="var(--hud-primary)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          {/* Mini Chamfered Status Chassis */}
          <path
            d="M 42 32 H 126 L 134 40 V 58 L 126 66 H 42 L 34 58 V 40 Z"
            fill="var(--hud-node-fill)"
            fillOpacity="0.72"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 46 49 H 58 L 64 43 H 84"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="44"
            y="54"
            fill="var(--hud-primary)"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="1.6"
            opacity="0.88"
          >
            RIG-40 // MCP
          </text>
          <text
            x="148"
            y="30"
            fill="var(--hud-line)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.4"
          >
            X:00 Y:00
          </text>
        </svg>

        {/* Top-Right Blueprint Viewport Scale & Orthogonal Conduit */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 280 180"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-28 right-2 w-[126px] opacity-55 sm:right-4 sm:w-[200px] sm:opacity-80 lg:w-[268px] lg:opacity-90"
          fill="none"
        >
          <path
            d="M 76 10 H 248 L 270 32 V 128"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 118 18 H 244 L 262 36 V 102"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 208 10 H 248 L 270 32 V 62"
            stroke="var(--hud-accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          {/* Breakpoint Ruler Ticks */}
          <path
            d="M 122 36 H 236"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {[132, 152, 172, 192, 212, 232].map((xPos, idx) => (
            <line
              key={xPos}
              x1={xPos}
              y1="30"
              x2={xPos}
              y2={idx % 2 === 0 ? "42" : "38"}
              stroke={idx % 2 === 0 ? "var(--hud-accent)" : "var(--hud-line)"}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <text
            x="130"
            y="57"
            fill="var(--hud-accent)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
            opacity="0.85"
          >
            SCALE 1:1 // 13-VP
          </text>
        </svg>

        {/* Bottom-Left Full-Stack Pipeline Bus Stub */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 280 150"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-28 left-2 hidden w-[160px] opacity-65 sm:block sm:left-4 sm:w-[210px] lg:w-[270px] lg:opacity-85"
          fill="none"
        >
          <path
            d="M 10 22 V 118 L 32 140 H 214"
            stroke="var(--hud-line)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 10 86 V 118 L 32 140 H 78"
            stroke="var(--hud-primary)"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 38 110 H 92 L 106 96 H 176"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="38,104 44,110 38,116 32,110"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="176,90 182,96 176,102 170,96"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="40"
            y="129"
            fill="var(--hud-line)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.4"
          >
            UI - API - OUTBOX - DB
          </text>
        </svg>

        {/* Bottom-Right Chamfered Sync & SHA-256 Lock Corner */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 280 150"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-28 right-2 w-[124px] opacity-55 sm:right-4 sm:w-[200px] sm:opacity-80 lg:w-[268px] lg:opacity-90"
          fill="none"
        >
          <path
            d="M 74 140 H 248 L 270 118 V 24"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 122 132 H 244 L 262 114 V 52"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {/* Octagonal SHA-256 Verification Shield Vector */}
          <path
            d="M 226 62 L 240 68 V 82 C 240 91 233 97 226 100 C 219 97 212 91 212 82 V 68 Z"
            fill="var(--hud-node-fill)"
            fillOpacity="0.82"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 221 81 L 225 85 L 232 76"
            stroke="var(--hud-accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="114"
            y="119"
            fill="var(--hud-primary)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
            opacity="0.88"
          >
            DAG // SHA-256 SYNC
          </text>
        </svg>
      </ParallaxBackdropLayer>

      {/* Layer 3 (Fast Counter-Parallax Accent): Outer-Margin Target Reticles & DAG Diamonds */}
      <ParallaxBackdropLayer
        depth="accent"
        className="pointer-events-none absolute -inset-y-24 inset-x-0"
      >
        {/* Mid-Right Precision Target Reticle (Wireframe Hairlines Only — Zero Shaded Spheres) */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 120 120"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[42%] right-3 hidden w-16 opacity-65 md:block lg:right-6 lg:w-24 lg:opacity-80"
          fill="none"
        >
          <circle
            cx="60"
            cy="60"
            r="44"
            stroke="var(--hud-line)"
            strokeWidth="1"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx="60"
            cy="60"
            r="26"
            stroke="var(--hud-line-strong)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 60 8 V 24 M 60 96 V 112 M 8 60 H 24 M 96 60 H 112"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="60,54 66,60 60,66 54,60"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Mid-Left Crosshair & Kahn Wave Node Marker */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 96 140"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[52%] left-3 hidden w-14 opacity-60 md:block lg:left-6 lg:w-20 lg:opacity-80"
          fill="none"
        >
          <path
            d="M 24 14 V 52 L 42 70 V 124"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="24,8 30,14 24,20 18,14"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="42,64 48,70 42,76 36,70"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 36 124 H 48 M 42 118 V 130"
            stroke="var(--hud-highlight)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      {/* Non-Translated Fixed Pointer-Tracking Coordinate Grid Layer (Aligns 1:1 with Client Pointer) */}
      <div
        aria-hidden="true"
        className="hud-interactive-grid pointer-events-none fixed inset-0"
      />
    </BackdropParallaxScope>
  );
}

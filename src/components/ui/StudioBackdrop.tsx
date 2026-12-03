"use client";

import React, { useEffect, useId, useRef } from "react";
import {
  ParallaxBackdropLayer,
  useBackdropParallax,
} from "@/components/motion/MotionPrimitives";

/**
 * Global Fixed Blueprint HUD, Interactive Coordinate Grid & Multi-Layer Parallax Backdrop.
 * - Pure vector blueprint HUD geometry (zero glass orbs, zero 3D spheres, zero emojis).
 * - Strict Full-Stack engineering and Craftrig MCP / Blueprint / Kahn DAG / File-Sync / Playwright QA motifs only.
 * - Uses edge/corner-anchored responsive SVG clusters with vectorEffect="non-scaling-stroke"
 *   and React.useId()-scoped <defs> IDs.
 * - Non-translated fixed .hud-interactive-grid tracks non-touch pointer coordinates via rAF + CSS vars.
 */
export function StudioBackdrop() {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const { isActive, layers } = useBackdropParallax({ mode: "global" });

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    if (!isActive) {
      rootEl.style.setProperty("--hud-cursor-opacity", "0");
      return;
    }

    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;

    const flushCursor = () => {
      rafId = 0;
      const el = rootRef.current;
      if (!el) return;
      el.style.setProperty("--hud-cursor-x", `${pendingX}px`);
      el.style.setProperty("--hud-cursor-y", `${pendingY}px`);
      el.style.setProperty("--hud-cursor-opacity", "1");
    };

    const hideCursor = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      rootRef.current?.style.setProperty("--hud-cursor-opacity", "0");
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        hideCursor();
        return;
      }
      pendingX = Math.round(e.clientX);
      pendingY = Math.round(e.clientY);
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(flushCursor);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        hideCursor();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointercancel", hideCursor, { passive: true });
    window.addEventListener("blur", hideCursor, { passive: true });
    document.addEventListener("mouseleave", hideCursor, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointercancel", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isActive]);

  const busGradId = `${uid}-global-bus`;
  const railGradId = `${uid}-global-rail`;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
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
        y={layers.background}
        isActive={isActive}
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
        y={layers.midground}
        isActive={isActive}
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
        y={layers.accent}
        isActive={isActive}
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
    </div>
  );
}

export type SectionBackdropVariant =
  | "hero"
  | "work"
  | "archive"
  | "workflow"
  | "experience"
  | "film"
  | "stack"
  | "contact";

export interface SectionBackdropProps {
  variant: SectionBackdropVariant;
  className?: string;
}

/**
 * Per-Section Multi-Layer Parallax Technical Blueprint Backdrop:
 * - Distinct 3-layer (background / midground / accent) engineering topology per variant.
 * - Mounted across all 8 sections on `/` and all 7 sections on `/projects/*`.
 * - Strict Full-Stack engineering and Craftrig MCP / Blueprint / Kahn DAG / File-Sync / Playwright QA motifs only.
 */
export function SectionBackdrop({ variant, className }: SectionBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const { isActive, layers } = useBackdropParallax({
    mode: "section",
    targetRef: containerRef,
  });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-backdrop-variant={variant}
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className ?? ""}`}
    >
      {variant === "hero" ? (
        <HeroBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "work" ? (
        <WorkBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "archive" ? (
        <ArchiveBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "workflow" ? (
        <WorkflowBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "experience" ? (
        <ExperienceBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "film" ? (
        <FilmBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "stack" ? (
        <StackBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}

      {variant === "contact" ? (
        <ContactBackdropLayers uid={uid} isActive={isActive} layers={layers} />
      ) : null}
    </div>
  );
}

interface VariantLayerProps {
  uid: string;
  isActive: boolean;
  layers: ReturnType<typeof useBackdropParallax>["layers"];
}

function HeroBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const bgGlowId = `${uid}-hero-datum`;
  const railGradId = `${uid}-hero-rail`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(56% 48% at 76% 36%, var(--hud-glow) 0%, transparent 72%), radial-gradient(42% 38% at 14% 24%, var(--accent-soft) 0%, transparent 72%)",
          }}
        />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-55"
          fill="none"
        >
          <defs>
            <linearGradient id={bgGlowId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.45" />
              <stop offset="28%" stopColor="var(--hud-line)" stopOpacity="0.16" />
              <stop offset="72%" stopColor="var(--hud-accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="44"
            x2="1200"
            y2="44"
            stroke={`url(#${bgGlowId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="276"
            x2="1200"
            y2="276"
            stroke={`url(#${bgGlowId})`}
            strokeWidth="1"
            strokeDasharray="5 9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Left Chamfered Viewport Rail */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 260 220"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-20 left-2 w-[124px] opacity-55 sm:left-4 sm:w-[205px] sm:opacity-80 lg:w-[260px]"
          fill="none"
        >
          <defs>
            <linearGradient id={railGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <path
            d="M 10 170 V 36 L 34 12 H 212"
            stroke={`url(#${railGradId})`}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 22 146 V 42 L 42 22 H 158"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {[56, 82, 108, 134].map((yPos, idx) => (
            <line
              key={yPos}
              x1="10"
              y1={yPos}
              x2={idx % 2 === 0 ? "22" : "17"}
              y2={yPos}
              stroke="var(--hud-line-strong)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <text
            x="44"
            y="40"
            fill="var(--hud-primary)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.6"
            opacity="0.9"
          >
            00 // ARCH-STUDIO
          </text>
        </svg>

        {/* Right Orthogonal Coordinate Rail */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 260 220"
          preserveAspectRatio="xMidYMid meet"
          className="absolute right-2 bottom-20 w-[124px] opacity-55 sm:right-4 sm:w-[205px] sm:opacity-80 lg:w-[260px]"
          fill="none"
        >
          <path
            d="M 48 208 H 226 L 250 184 V 48"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 96 196 H 218 L 238 176 V 84"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 152 172 H 204 L 222 154 V 116"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="104"
            y="186"
            fill="var(--hud-accent)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
            opacity="0.88"
          >
            NEXT.16 // TS.5
          </text>
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Concentric Hairline Target Reticle near Portrait Outer Margin */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 180 180"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-24 right-4 w-[104px] opacity-50 sm:right-8 sm:w-[148px] sm:opacity-80 lg:w-[178px]"
          fill="none"
        >
          <circle
            cx="90"
            cy="90"
            r="72"
            stroke="var(--hud-line)"
            strokeWidth="1"
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx="90"
            cy="90"
            r="48"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 90 10 V 30 M 90 150 V 170 M 10 90 H 30 M 150 90 H 170"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="90,82 98,90 90,98 82,90"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-accent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Left Precision Crosshair + SYS Coordinate Marker */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 140 80"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-24 left-4 hidden w-28 opacity-75 md:block lg:left-8 lg:w-32"
          fill="none"
        >
          <path
            d="M 12 40 H 28 M 20 32 V 48"
            stroke="var(--hud-primary)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 32 40 H 124"
            stroke="var(--hud-line)"
            strokeWidth="1"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="38"
            y="32"
            fill="var(--hud-highlight)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.6"
          >
            00 // SYS
          </text>
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function WorkBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const runwayId = `${uid}-work-runway`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(48% 36% at 78% 18%, var(--hud-glow) 0%, transparent 70%), radial-gradient(40% 34% at 14% 80%, var(--accent-soft) 0%, transparent 72%)",
          }}
        />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-55"
          fill="none"
        >
          <defs>
            <linearGradient id={runwayId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.48" />
              <stop offset="30%" stopColor="var(--hud-line)" stopOpacity="0.16" />
              <stop offset="70%" stopColor="var(--hud-line)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="86"
            x2="1200"
            y2="86"
            stroke={`url(#${runwayId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="260"
            x2="1200"
            y2="260"
            stroke={`url(#${runwayId})`}
            strokeWidth="1"
            strokeDasharray="6 10"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="420"
            x2="1200"
            y2="420"
            stroke={`url(#${runwayId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Top-Right Full-Stack Vertical-Slice Topology (UI -> API -> QUEUE -> DB) */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 300 170"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-20 right-2 w-[132px] opacity-55 sm:right-4 sm:w-[220px] sm:opacity-85 lg:w-[296px]"
          fill="none"
        >
          <path
            d="M 28 54 H 96 L 116 74 H 196 L 216 54 H 276"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 54 114 H 136 L 156 94 H 248"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
          {[
            { x: 26, y: 36, label: "UI" },
            { x: 108, y: 56, label: "API" },
            { x: 196, y: 36, label: "MQ" },
            { x: 248, y: 76, label: "DB" },
          ].map((node) => (
            <g key={node.label}>
              <path
                d={`M ${node.x + 6} ${node.y} H ${node.x + 38} L ${node.x + 44} ${node.y + 6} V ${node.y + 24} L ${node.x + 38} ${node.y + 30} H ${node.x + 6} L ${node.x} ${node.y + 24} V ${node.y + 6} Z`}
                fill="var(--hud-node-fill)"
                fillOpacity="0.86"
                stroke="var(--hud-line-strong)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <text
                x={node.x + 22}
                y={node.y + 18}
                textAnchor="middle"
                fill="var(--hud-primary)"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                fontWeight="700"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Left Margin Vertical Slice Bus */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 180 220"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-24 left-2 hidden w-[140px] opacity-65 sm:block sm:left-4 sm:w-[175px] lg:w-[210px] lg:opacity-85"
          fill="none"
        >
          <path
            d="M 18 16 V 168 L 40 190 H 158"
            stroke="var(--hud-line)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 34 38 V 148 L 56 170 H 126"
            stroke="var(--hud-primary)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="44"
            y="184"
            fill="var(--hud-accent)"
            fontFamily="var(--font-mono)"
            fontSize="8"
            letterSpacing="1.4"
          >
            SLICE // CQRS
          </text>
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 120 120"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[42%] left-2 w-14 opacity-50 sm:left-5 sm:w-20 sm:opacity-80"
          fill="none"
        >
          <path
            d="M 16 60 H 92"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="32,52 40,60 32,68 24,60"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="72,54 78,60 72,66 66,60"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-accent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          className="absolute right-3 bottom-24 hidden w-16 opacity-75 md:block lg:right-6 lg:w-20"
          fill="none"
        >
          <path
            d="M 20 50 H 80 M 50 20 V 80"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="50,42 58,50 50,58 42,50"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-highlight)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function ArchiveBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const vaultLineId = `${uid}-arch-vault`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(46% 38% at 78% 22%, var(--hud-glow) 0%, transparent 72%), radial-gradient(42% 36% at 12% 76%, var(--accent-soft) 0%, transparent 72%)",
          }}
        />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-50"
          fill="none"
        >
          <defs>
            <linearGradient id={vaultLineId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--hud-accent)" stopOpacity="0.4" />
              <stop offset="50%" stopColor="var(--hud-line)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--hud-primary)" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect
            x="24"
            y="24"
            width="1152"
            height="272"
            stroke={`url(#${vaultLineId})`}
            strokeWidth="1"
            strokeDasharray="8 10"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Top-Right Layered Module Rack Outlines */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 260 180"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-20 right-2 w-[124px] opacity-55 sm:right-4 sm:w-[200px] sm:opacity-80 lg:w-[260px]"
          fill="none"
        >
          {[0, 36, 72].map((dy, idx) => (
            <g key={dy}>
              <path
                d={`M 48 ${28 + dy} H 224 L 236 ${40 + dy} V ${54 + dy} H 48 Z`}
                fill="var(--hud-node-fill)"
                fillOpacity="0.65"
                stroke={idx === 0 ? "var(--hud-primary)" : "var(--hud-line-strong)"}
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="64"
                y1={41 + dy}
                x2="136"
                y2={41 + dy}
                stroke="var(--hud-line)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx="212" cy={41 + dy} r="3" fill={idx === 1 ? "var(--hud-accent)" : "var(--hud-primary)"} />
            </g>
          ))}
          <text
            x="52"
            y="148"
            fill="var(--hud-line)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
          >
            INVARIANT // VAULT
          </text>
        </svg>

        {/* Bottom-Left System Invariant Bracket */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 220 140"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-20 left-2 hidden w-[150px] opacity-70 sm:block sm:left-4 sm:w-[190px] lg:w-[230px]"
          fill="none"
        >
          <path
            d="M 16 18 V 104 L 38 126 H 188"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 38 42 H 92 L 106 56 H 164"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="32"
            y="34"
            width="16"
            height="16"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 90 160"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[36%] right-3 hidden w-14 opacity-70 md:block lg:right-6 lg:w-16"
          fill="none"
        >
          {[24, 56, 88, 120].map((yPos, idx) => (
            <g key={yPos}>
              <line
                x1="20"
                y1={yPos}
                x2="58"
                y2={yPos}
                stroke="var(--hud-line-strong)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <polygon
                points={`66,${yPos - 5} 71,${yPos} 66,${yPos + 5} 61,${yPos}`}
                fill="var(--hud-node-fill)"
                stroke={idx % 2 === 0 ? "var(--hud-primary)" : "var(--hud-accent)"}
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function WorkflowBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const dagBusId = `${uid}-wf-dag`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-85"
          style={{
            background:
              "radial-gradient(50% 42% at 72% 24%, var(--hud-glow) 0%, transparent 70%), radial-gradient(38% 34% at 8% 84%, var(--accent-soft) 0%, transparent 72%)",
          }}
        />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-55"
          fill="none"
        >
          <defs>
            <linearGradient id={dagBusId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--hud-highlight)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="68"
            x2="1200"
            y2="68"
            stroke={`url(#${dagBusId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="252"
            x2="1200"
            y2="252"
            stroke={`url(#${dagBusId})`}
            strokeWidth="1"
            strokeDasharray="6 8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Top-Right Craftrig MCP Kahn DAG Topology (PRD -> DAG -> LOCK -> QA) */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-20 right-2 w-[138px] opacity-55 sm:right-4 sm:w-[230px] sm:opacity-85 lg:w-[310px]"
          fill="none"
        >
          {/* Directed Acyclic Edges */}
          <path
            d="M 48 54 H 104 L 122 36 H 164 M 104 54 L 122 72 H 164 M 204 36 L 222 54 H 254 M 204 72 L 222 54"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 48 118 H 254"
            stroke="var(--hud-accent)"
            strokeWidth="1"
            strokeDasharray="4 5"
            vectorEffect="non-scaling-stroke"
          />
          {[
            { cx: 34, cy: 54, label: "PRD" },
            { cx: 184, cy: 36, label: "DAG" },
            { cx: 184, cy: 72, label: "LOCK" },
            { cx: 274, cy: 54, label: "QA" },
          ].map((n) => (
            <g key={n.label}>
              <path
                d={`M ${n.cx - 18} ${n.cy - 11} H ${n.cx + 12} L ${n.cx + 18} ${n.cy - 5} V ${n.cy + 11} H ${n.cx - 12} L ${n.cx - 18} ${n.cy + 5} Z`}
                fill="var(--hud-node-fill)"
                fillOpacity="0.9"
                stroke={n.label === "QA" ? "var(--hud-accent)" : "var(--hud-primary)"}
                strokeWidth="1.3"
                vectorEffect="non-scaling-stroke"
              />
              <text
                x={n.cx}
                y={n.cy + 3}
                textAnchor="middle"
                fill="var(--hud-highlight)"
                fontFamily="var(--font-mono)"
                fontSize="8"
                fontWeight="700"
              >
                {n.label}
              </text>
            </g>
          ))}
          <text
            x="52"
            y="136"
            fill="var(--hud-line)"
            fontFamily="var(--font-mono)"
            fontSize="8"
            letterSpacing="1.4"
          >
            KAHN TOPO // ZERO-LLM
          </text>
        </svg>

        {/* Bottom-Left Blueprint PRD Sheet Corner & Host Conduits */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 240 150"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-20 left-2 hidden w-[160px] opacity-70 sm:block sm:left-4 sm:w-[205px] lg:w-[245px]"
          fill="none"
        >
          <path
            d="M 14 20 H 124 L 144 40 V 134 H 14 Z"
            fill="var(--hud-node-fill)"
            fillOpacity="0.45"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 124 20 V 40 H 144"
            stroke="var(--hud-primary)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <line x1="30" y1="58" x2="120" y2="58" stroke="var(--hud-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="30" y1="76" x2="104" y2="76" stroke="var(--hud-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="30" y1="94" x2="114" y2="94" stroke="var(--hud-accent)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <text
            x="30"
            y="118"
            fill="var(--hud-primary)"
            fontFamily="var(--font-mono)"
            fontSize="8"
            letterSpacing="1.4"
          >
            SPEC.MD // LOCK
          </text>
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* SHA-256 Lock Shield Vector + Wave Diamond Markers */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 110 120"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-24 left-3 w-14 opacity-55 sm:left-8 sm:w-20 sm:opacity-85"
          fill="none"
        >
          <path
            d="M 55 16 L 86 28 V 56 C 86 76 72 90 55 98 C 38 90 24 76 24 56 V 28 Z"
            fill="var(--hud-node-fill)"
            fillOpacity="0.88"
            stroke="var(--hud-primary)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="45"
            y="50"
            width="20"
            height="16"
            rx="2"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 49 50 V 44 C 49 40.5 51.5 38 55 38 C 58.5 38 61 40.5 61 44 V 50"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 90 90"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[46%] right-4 hidden w-14 opacity-75 md:block lg:right-8 lg:w-18"
          fill="none"
        >
          <polygon
            points="45,20 70,45 45,70 20,45"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="45,35 55,45 45,55 35,45"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function ExperienceBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const spineId = `${uid}-exp-spine`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(46% 42% at 12% 66%, var(--hud-glow) 0%, transparent 72%), radial-gradient(38% 36% at 90% 28%, var(--accent-soft) 0%, transparent 72%)",
          }}
        />
        {/* Left & Right Vertical Calibration Rules */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-55"
          fill="none"
        >
          <defs>
            <linearGradient id={spineId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0" />
              <stop offset="25%" stopColor="var(--hud-line-strong)" stopOpacity="0.6" />
              <stop offset="75%" stopColor="var(--hud-accent)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1="28"
            y1="20"
            x2="28"
            y2="580"
            stroke={`url(#${spineId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="1172"
            y1="20"
            x2="1172"
            y2="580"
            stroke={`url(#${spineId})`}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="150"
            x2="1200"
            y2="150"
            stroke="var(--hud-line)"
            strokeWidth="1"
            strokeDasharray="4 10"
            opacity="0.35"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="450"
            x2="1200"
            y2="450"
            stroke="var(--hud-line)"
            strokeWidth="1"
            strokeDasharray="4 10"
            opacity="0.35"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Right Margin Git Branch Fork & Merge Topology */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 180 340"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-24 right-2 w-[108px] opacity-55 sm:right-4 sm:w-[155px] sm:opacity-80 lg:w-[190px]"
          fill="none"
        >
          <path
            d="M 128 20 V 320"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 128 66 L 84 110 V 210 L 128 254"
            stroke="var(--hud-accent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 84 150 H 46 L 34 162"
            stroke="var(--hud-line)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="128" cy="66" r="5" fill="var(--hud-node-fill)" stroke="var(--hud-primary)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <circle cx="84" cy="150" r="5" fill="var(--hud-node-fill)" stroke="var(--hud-accent)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <circle cx="128" cy="254" r="5" fill="var(--hud-node-fill)" stroke="var(--hud-primary)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <text
            x="34"
            y="144"
            fill="var(--hud-accent)"
            fontFamily="var(--font-mono)"
            fontSize="8"
            letterSpacing="1.3"
          >
            MAIN // RELEASE
          </text>
        </svg>

        {/* Left Margin Branch Elevation Rail */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 140 240"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-24 left-2 hidden w-[125px] opacity-70 sm:block sm:left-4 sm:w-[155px]"
          fill="none"
        >
          <path
            d="M 28 18 V 188 L 48 208 H 122"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 28 76 L 56 104 V 156"
            stroke="var(--hud-primary)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="56,150 62,156 56,162 50,156"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Milestone Elevation Ticks (01..05) */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 100 260"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[30%] left-2 hidden w-16 opacity-70 md:block lg:left-5 lg:w-20"
          fill="none"
        >
          {["01", "02", "03", "04", "05"].map((num, idx) => {
            const yPos = 28 + idx * 50;
            return (
              <g key={num}>
                <line
                  x1="12"
                  y1={yPos}
                  x2="34"
                  y2={yPos}
                  stroke="var(--hud-line-strong)"
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x="42"
                  y={yPos + 3}
                  fill={idx % 2 === 0 ? "var(--hud-primary)" : "var(--hud-accent)"}
                  fontFamily="var(--font-mono)"
                  fontSize="8.5"
                  letterSpacing="1.2"
                >
                  {num}
                </text>
              </g>
            );
          })}
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function FilmBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const frameGradId = `${uid}-film-frame`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(52% 46% at 48% 54%, var(--hud-glow) 0%, transparent 72%)",
          }}
        />
        {/* Widescreen 16:9 Optical Registration Grid */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-50"
          fill="none"
        >
          <defs>
            <linearGradient id={frameGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--hud-line)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <line x1="0" y1="54" x2="1200" y2="54" stroke={`url(#${frameGradId})`} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="346" x2="1200" y2="346" stroke={`url(#${frameGradId})`} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="400" y1="20" x2="400" y2="380" stroke="var(--hud-line)" strokeWidth="1" strokeDasharray="3 10" opacity="0.3" vectorEffect="non-scaling-stroke" />
          <line x1="800" y1="20" x2="800" y2="380" stroke="var(--hud-line)" strokeWidth="1" strokeDasharray="3 10" opacity="0.3" vectorEffect="non-scaling-stroke" />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Top-Right Cinema Viewfinder Aperture Bracket & SMPTE Frame-Tick Ruler */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 260 150"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-20 right-2 w-[124px] opacity-55 sm:right-4 sm:w-[200px] sm:opacity-80 lg:w-[260px]"
          fill="none"
        >
          <path
            d="M 80 18 H 236 L 248 30 V 104"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 96 32 H 222"
            stroke="var(--hud-line)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {[104, 120, 136, 152, 168, 184, 200, 216].map((xPos, idx) => (
            <line
              key={xPos}
              x1={xPos}
              y1="26"
              x2={xPos}
              y2={idx % 2 === 0 ? "38" : "34"}
              stroke={idx % 2 === 0 ? "var(--hud-primary)" : "var(--hud-line)"}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <text
            x="104"
            y="54"
            fill="var(--hud-accent)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
          >
            16:9 // 60FPS WALKTHROUGH
          </text>
        </svg>

        {/* Bottom-Left Viewfinder Corner Bracket */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 220 120"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-20 left-2 w-[116px] opacity-55 sm:left-4 sm:w-[180px] sm:opacity-80 lg:w-[220px]"
          fill="none"
        >
          <path
            d="M 14 24 V 94 L 28 108 H 164"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 32 90 H 124"
            stroke="var(--hud-accent)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="32"
            y="82"
            fill="var(--hud-primary)"
            fontFamily="var(--font-mono)"
            fontSize="8"
            letterSpacing="1.5"
          >
            CH-01..06 // AUDIO
          </text>
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Shutter-Angle Arc Ticks & Lens Calibration Crosshairs (Open Arcs Only) */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 120 120"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[42%] right-3 hidden w-16 opacity-70 md:block lg:right-6 lg:w-22"
          fill="none"
        >
          <path
            d="M 60 16 A 44 44 0 0 1 104 60"
            stroke="var(--hud-primary)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 60 104 A 44 44 0 0 1 16 60"
            stroke="var(--hud-accent)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 48 60 H 72 M 60 48 V 72"
            stroke="var(--hud-highlight)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function StackBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const tierId = `${uid}-stack-tier`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(44% 38% at 78% 18%, var(--hud-glow) 0%, transparent 70%), radial-gradient(40% 34% at 18% 84%, var(--accent-soft) 0%, transparent 72%)",
          }}
        />
        {/* 4-Tier Architecture Matrix Datum Lanes */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-50"
          fill="none"
        >
          <defs>
            <linearGradient id={tierId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.42" />
              <stop offset="25%" stopColor="var(--hud-line)" stopOpacity="0.12" />
              <stop offset="75%" stopColor="var(--hud-line)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.42" />
            </linearGradient>
          </defs>
          {[64, 154, 244, 334].map((yPos) => (
            <line
              key={yPos}
              x1="0"
              y1={yPos}
              x2="1200"
              y2={yPos}
              stroke={`url(#${tierId})`}
              strokeWidth="1"
              strokeDasharray={yPos % 128 === 0 ? undefined : "5 9"}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Top-Right 4-Tier Schema Matrix Block (FE / BE / DB / QA) */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 260 190"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-20 right-2 w-[124px] opacity-55 sm:right-4 sm:w-[205px] sm:opacity-80 lg:w-[260px]"
          fill="none"
        >
          <path
            d="M 86 20 V 146"
            stroke="var(--hud-line)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          {[
            { y: 24, tag: "FE", sub: "NEXT / REACT" },
            { y: 58, tag: "BE", sub: "NEST / CQRS" },
            { y: 92, tag: "DB", sub: "PG / REDIS" },
            { y: 126, tag: "QA", sub: "PLAYWRIGHT" },
          ].map((row, idx) => (
            <g key={row.tag}>
              <path
                d={`M 98 ${row.y} H 236 L 244 ${row.y + 8} V ${row.y + 24} H 98 Z`}
                fill="var(--hud-node-fill)"
                fillOpacity="0.72"
                stroke={idx % 2 === 0 ? "var(--hud-primary)" : "var(--hud-accent)"}
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="86"
                y1={row.y + 12}
                x2="98"
                y2={row.y + 12}
                stroke="var(--hud-line-strong)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <text
                x="110"
                y={row.y + 15}
                fill={idx % 2 === 0 ? "var(--hud-primary)" : "var(--hud-accent)"}
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                fontWeight="700"
              >
                {row.tag}
              </text>
              <text
                x="136"
                y={row.y + 15}
                fill="var(--hud-line)"
                fontFamily="var(--font-mono)"
                fontSize="7.5"
                letterSpacing="1"
              >
                {row.sub}
              </text>
            </g>
          ))}
        </svg>

        {/* Bottom-Left Schema Frame Outline */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 220 140"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-20 left-2 hidden w-[145px] opacity-70 sm:block sm:left-4 sm:w-[190px] lg:w-[225px]"
          fill="none"
        >
          <path
            d="M 16 24 H 136 L 152 40 V 116 H 16 Z"
            fill="var(--hud-node-fill)"
            fillOpacity="0.55"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <line x1="16" y1="50" x2="152" y2="50" stroke="var(--hud-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M 32 72 H 96 M 32 90 H 122" stroke="var(--hud-accent)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <text x="28" y="41" fill="var(--hud-primary)" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="1.3">
            SCHEMA // POLYMORPH
          </text>
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Telemetry Waveform Vector + Polyglot Port Markers */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 160 80"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-[46%] left-2 hidden w-28 opacity-75 md:block lg:left-5 lg:w-36"
          fill="none"
        >
          <path
            d="M 10 54 L 34 54 L 48 26 L 66 58 L 84 36 L 104 48 L 146 48"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="48,20 54,26 48,32 42,26"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <polygon
            points="84,30 90,36 84,42 78,36"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

function ContactBackdropLayers({ uid, isActive, layers }: VariantLayerProps) {
  const horizonId = `${uid}-ct-horizon`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
        y={layers.background}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(56% 52% at 50% 62%, var(--hud-glow) 0%, transparent 72%)",
          }}
        />
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-20 h-[calc(100%-10rem)] w-full opacity-60"
          fill="none"
        >
          <defs>
            <linearGradient id={horizonId} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--hud-primary)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--hud-highlight)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--hud-accent)" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="210"
            x2="1200"
            y2="210"
            stroke={`url(#${horizonId})`}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="0"
            y1="232"
            x2="1200"
            y2="232"
            stroke="var(--hud-line)"
            strokeWidth="1"
            strokeDasharray="6 10"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="midground"
        y={layers.midground}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        {/* Left Uplink Port Bracket */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 220 130"
          preserveAspectRatio="xMidYMid meet"
          className="absolute bottom-20 left-2 w-[118px] opacity-55 sm:left-4 sm:w-[185px] sm:opacity-80 lg:w-[225px]"
          fill="none"
        >
          <path
            d="M 14 24 V 96 L 34 116 H 196"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 38 78 H 112 L 130 96 H 184"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="40"
            y="68"
            fill="var(--hud-primary)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
          >
            UPLINK // READY
          </text>
        </svg>

        {/* Right Downlink Port Bracket */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 220 130"
          preserveAspectRatio="xMidYMid meet"
          className="absolute right-2 bottom-20 w-[118px] opacity-55 sm:right-4 sm:w-[185px] sm:opacity-80 lg:w-[225px]"
          fill="none"
        >
          <path
            d="M 24 116 H 186 L 206 96 V 24"
            stroke="var(--hud-line-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 36 96 H 90 L 108 78 H 182"
            stroke="var(--hud-accent)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="84"
            y="68"
            fill="var(--hud-accent)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
            letterSpacing="1.5"
          >
            HANDSHAKE // 200
          </text>
        </svg>
      </ParallaxBackdropLayer>

      <ParallaxBackdropLayer
        depth="accent"
        y={layers.accent}
        isActive={isActive}
        className="pointer-events-none absolute -inset-y-16 inset-x-0"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 90 90"
          preserveAspectRatio="xMidYMid meet"
          className="absolute top-24 right-4 hidden w-14 opacity-75 md:block lg:right-8 lg:w-16"
          fill="none"
        >
          <polygon
            points="45,25 65,45 45,65 25,45"
            fill="var(--hud-node-fill)"
            stroke="var(--hud-primary)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 10 45 H 25 M 65 45 H 80"
            stroke="var(--hud-accent)"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </ParallaxBackdropLayer>
    </>
  );
}

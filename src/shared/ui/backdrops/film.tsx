import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function FilmBackdropLayers({ uid }: VariantLayerProps) {
  const frameGradId = `${uid}-film-frame`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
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

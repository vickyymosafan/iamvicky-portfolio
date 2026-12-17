import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function HeroBackdropLayers({ uid }: VariantLayerProps) {
  const bgGlowId = `${uid}-hero-datum`;
  const railGradId = `${uid}-hero-rail`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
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

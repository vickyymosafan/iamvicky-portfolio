import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function ArchiveBackdropLayers({ uid }: VariantLayerProps) {
  const vaultLineId = `${uid}-arch-vault`;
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

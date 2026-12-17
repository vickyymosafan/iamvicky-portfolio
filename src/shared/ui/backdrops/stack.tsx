import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function StackBackdropLayers({ uid }: VariantLayerProps) {
  const tierId = `${uid}-stack-tier`;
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

import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function WorkBackdropLayers({ uid }: VariantLayerProps) {
  const runwayId = `${uid}-work-runway`;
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

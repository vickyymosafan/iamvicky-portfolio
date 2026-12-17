import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function WorkflowBackdropLayers({ uid }: VariantLayerProps) {
  const dagBusId = `${uid}-wf-dag`;
  return (
    <>
      <ParallaxBackdropLayer
        depth="background"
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

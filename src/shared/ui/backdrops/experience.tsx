import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function ExperienceBackdropLayers({ uid }: VariantLayerProps) {
  const spineId = `${uid}-exp-spine`;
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

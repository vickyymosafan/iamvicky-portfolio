import "server-only";
import React from "react";
import { ParallaxBackdropLayer } from "@/shared/motion/backdrop-parallax";
import type { VariantLayerProps } from "./types";

export function ContactBackdropLayers({ uid }: VariantLayerProps) {
  const horizonId = `${uid}-ct-horizon`;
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


"use client";

import React from "react";
import { BrandLogo } from "@/shared/ui/BrandLogo";

export function Scene01Hook() {
  return (
    <div
      id="bm-v1"
      style={{ position: "absolute", inset: 0 }}
      className="flex flex-col items-center justify-center px-14"
    >
      <div
        id="bm-v1-kicker"
        style={{ fontSize: 17, letterSpacing: "0.24em" }}
        className="mb-4 inline-flex items-center gap-3 font-mono font-semibold uppercase text-[#38bdf8]"
      >
        <BrandLogo size={34} tone="dark" className="shrink-0" />
        <span>BEYOND RAW CHAT PROMPTING</span>
      </div>

      <div
        id="bm-v1-title-1"
        style={{ fontSize: 48, lineHeight: 1.08 }}
        className="font-heading font-medium text-[#d1d7e0]"
      >
        Deterministic Architecture ×
      </div>

      <div id="bm-v1-title-2" className="relative mt-4 inline-block px-6 py-3">
        <svg
          viewBox="0 0 1000 160"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
        >
          <rect
            id="bm-v1-box-stroke"
            x="4"
            y="4"
            width="992"
            height="152"
            rx="18"
            pathLength={100}
            fill="rgba(245,166,35,0.10)"
            stroke="#f5a623"
            strokeWidth="4"
            strokeDasharray="100"
            strokeDashoffset="100"
          />
        </svg>
        <div
          style={{ fontSize: 56, lineHeight: 1.04 }}
          className="relative font-heading font-semibold tracking-tight text-white"
        >
          AI-Augmented Engineering
        </div>
      </div>

      <div
        id="bm-v1-rail"
        className="mt-4 h-[4px] w-[620px] rounded-full bg-gradient-to-r from-[#f5a623] via-[#ffba42] to-[#38bdf8]"
      />

      <div id="bm-v1-nodes" className="mt-4 flex items-center gap-2.5">
        {["Deterministic PRDs", "Craftrig MCP", "Autonomous Agents", "Verified Delivery"].map(
          (item) => (
            <div
              key={item}
              style={{ fontSize: 15 }}
              className="bm-pill rounded-full border border-white/20 bg-[#121722]/95 px-4 py-1.5 font-mono font-semibold text-[#f4f5f7]"
            >
              {item}
            </div>
          )
        )}
      </div>
    </div>
  );
}

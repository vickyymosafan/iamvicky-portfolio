"use client";

import React from "react";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { VIEWPORT_PROFILES } from "../constants";

export function Scene06QaShip() {
  return (
    <div id="bm-v6" style={{ position: "absolute", inset: 0, padding: "43px 55px", display: "none" }}>
      <div id="bm-v6-tests" className="flex items-end justify-between border-b border-white/15 pb-3">
        <div>
          <div style={{ fontSize: 15, letterSpacing: "0.2em" }} className="font-mono font-bold uppercase text-[#38bdf8]">
            PHASE 05 // ZERO-TOKEN QA &amp; ANTI-GAMING GATE
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.05 }} className="mt-1 font-heading font-bold text-white">
            Playwright 13-VP · Axe · WebGL · Commit 1.0.0
          </div>
        </div>
        <div style={{ fontSize: 16 }} className="rounded-lg bg-[#f5a623] px-3.5 py-1 font-mono font-bold text-[#080a0f]">
          88/88 PASS
        </div>
      </div>

      <div
        id="bm-v6-viewports"
        className="mt-4 grid gap-2.5"
        style={{ gridTemplateColumns: "repeat(13, minmax(0, 1fr))" }}
      >
        {VIEWPORT_PROFILES.map((vp) => (
          <div
            key={vp}
            className="bm-vp rounded-lg border-2 border-[#38bdf8] bg-[#38bdf8]/15 py-1.5 text-center"
          >
            <div style={{ fontSize: 13 }} className="font-mono font-bold text-[#38bdf8] tabular-nums">
              {vp}
            </div>
            <div style={{ fontSize: 10 }} className="mt-1 font-mono text-white">
              OK
            </div>
          </div>
        ))}
      </div>

      <div id="bm-v6-deploy" className="mt-4 grid grid-cols-4 gap-3">
        {["GitHub Actions CI/CD", "Vercel Edge", "Cloudflare Workers", "Hostinger & Railway"].map(
          (dep) => (
            <div
              key={dep}
              style={{ fontSize: 15 }}
              className="rounded-lg border border-[#38bdf8]/55 bg-[#101622] px-3 py-1.5 text-center font-mono font-semibold text-[#f4f5f7]"
            >
              {dep}
            </div>
          )
        )}
      </div>

      <div id="bm-v6-finale" className="mt-6 text-center">
        <div style={{ fontSize: 46, lineHeight: 1.05 }} className="font-heading font-bold tracking-tight text-white">
          Engineered to ship.{" "}
          <span className="text-[#f5a623]">Verified to last.</span>
        </div>
        <div style={{ fontSize: 16, letterSpacing: "0.2em" }} className="mt-2.5 inline-flex items-center justify-center gap-2.5 font-mono uppercase text-[#9aa5b6]">
          <BrandLogo size={30} tone="dark" className="shrink-0" />
          <span>M. VICKY MOSAFAN · FULL-STACK &amp; AI-AUGMENTED ENGINEER</span>
        </div>
      </div>
    </div>
  );
}

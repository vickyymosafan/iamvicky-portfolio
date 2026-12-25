"use client";

import React, { useState } from "react";
import Image from "next/image";
import { HOME_COPY } from "@/content";

const DIVE_SRC = "/assets/hero-dive-plate.webp";
const DIVE_FALLBACK_SRC = "/assets/studio-plate.webp";

/**
 * Act 02 camera dive. The 3D interior is pre-rendered Nano Banana 3 artwork
 * (generated via Gemini Web), so the dive is a pure GPU transform (`scale` /
 * `translate`) scrubbed by the parent ScrollTrigger — no WebGL, no Three.js and
 * no video seeks on the main thread.
 */
export function HeroDiveLayer() {
  const [src, setSrc] = useState(DIVE_SRC);

  return (
    <div aria-hidden="true" className="hero-cine-layer hero-dive-layer z-10 overflow-hidden bg-background">
      <div className="hero-dive-plate absolute inset-0">
        <Image
          src={src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          loading="eager"
          onError={() => setSrc(DIVE_FALLBACK_SRC)}
        />
      </div>

      {/* Film grade over the dive so the seam to the case stage stays soft. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_42%,transparent_42%,rgba(7,17,15,0.4)_78%,rgba(7,17,15,0.8)_100%)]" />
      <div className="hero-grain pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute bottom-24 left-10 z-[2] max-w-xs rounded-xl border border-white/10 bg-background/92 px-4 py-3">
        <span className="mb-2 block h-px w-10 bg-primary/70" />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground [text-shadow:0_1px_14px_rgba(7,17,15,0.9)]">
          {HOME_COPY.hero.cinematic.diveCaption}
        </p>
      </div>
    </div>
  );
}

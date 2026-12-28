"use client";

import React from "react";
import Image from "next/image";
import * as m from "framer-motion/m";
import { HOME_COPY } from "@/content";

const DIVE_ASSETS = {
  portal: { src: "/assets/hero-dive-portal.webp", width: 1344, height: 756 },
  inside: { src: "/assets/hero-dive-inside.webp", width: 1344, height: 756 },
  ring: { src: "/assets/hero-lens-ring.webp", width: 1024, height: 1024 },
  tiles: { src: "/assets/hero-float-tiles.webp", width: 1152, height: 864 },
} as const;

interface HeroDiveLayerProps {
  /** True while the GSAP timeline is inside the camera-dive beat. */
  active: boolean;
}

/**
 * Act 02 "Camera enters the laptop screen" (desktop cinematic only).
 * Full-visualization movie plate built from four Nano Banana 3 renders made
 * on Gemini Web — no video, no WebGL, no Google Flow asset:
 * - Beat A: obsidian keyboard + glowing laptop-screen portal (hero-dive-portal)
 *   with the 3D cinema lens iris ring closing in around the screen.
 * - Beat B: camera flies through the interface world (hero-dive-inside) while
 *   the foreground glass UI tiles parallax past.
 * Division of motion:
 * - GSAP ScrollTrigger (in HeroSection) scrubs the outer wrappers: portal push,
 *   inside crossfade, tiles parallax, lens ring close, iris wipe to Act 03.
 * - Framer Motion drives the living inner planes while the beat is active:
 *   slow lens-ring rotation, portal breathing, tile float — all compositor-only
 *   transforms, switched off when the beat ends so nothing animates off-screen.
 */
export function HeroDiveLayer({ active }: HeroDiveLayerProps) {
  return (
    <div
      aria-hidden="true"
      className="hero-cine-layer hero-dive-layer z-10 overflow-hidden bg-background"
    >
      {/* Beat A: approach the glowing laptop-screen portal */}
      <div className="hero-dive-portal absolute inset-0">
        <m.div
          className="hero-dive-plane"
          animate={active ? { scale: [1, 1.028, 1] } : { scale: 1 }}
          transition={
            active
              ? { duration: 8.5, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.4 }
          }
        >
          <Image
            src={DIVE_ASSETS.portal.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </m.div>
      </div>

      {/* Beat B: inside the emerald interface world */}
      <div className="hero-dive-inside absolute inset-0">
        <m.div
          className="hero-dive-plane"
          animate={active ? { scale: [1, 1.045, 1] } : { scale: 1 }}
          transition={
            active
              ? { duration: 6.8, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.4 }
          }
        >
          <Image
            src={DIVE_ASSETS.inside.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            loading="lazy"
          />
        </m.div>
      </div>

      {/* Lens iris ring closing in around the screen */}
      <m.div
        className="hero-dive-lens"
        animate={active ? { rotate: 360 } : { rotate: 0 }}
        transition={
          active
            ? { duration: 46, repeat: Infinity, ease: "linear" }
            : { duration: 0.6 }
        }
      >
        <Image
          src={DIVE_ASSETS.ring.src}
          alt=""
          width={DIVE_ASSETS.ring.width}
          height={DIVE_ASSETS.ring.height}
          sizes="92vmin"
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </m.div>

      {/* Foreground glass UI tiles parallax plane */}
      <div className="hero-dive-tiles">
        <m.div
          className="h-full w-full"
          animate={active ? { y: [0, -16, 0], rotate: [-1.5, 1, -1.5] } : { y: 0, rotate: 0 }}
          transition={
            active
              ? { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.4 }
          }
        >
          <Image
            src={DIVE_ASSETS.tiles.src}
            alt=""
            width={DIVE_ASSETS.tiles.width}
            height={DIVE_ASSETS.tiles.height}
            sizes="46vw"
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </m.div>
      </div>

      {/* Film grade so the cut to the case stage stays soft */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_46%,transparent_44%,rgba(7,17,15,0.42)_80%,rgba(7,17,15,0.85)_100%)]" />

      <div className="hero-dive-caption pointer-events-none absolute bottom-24 left-10 z-[2] max-w-xs rounded-xl border border-white/10 bg-background/92 px-4 py-3">
        <span className="mb-2 block h-px w-10 bg-primary/70" />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground [text-shadow:0_1px_14px_rgba(7,17,15,0.9)]">
          {HOME_COPY.hero.cinematic.diveCaption}
        </p>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import * as m from "framer-motion/m";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";
import { useIsReducedMotionHydrated } from "@/shared/motion/tokens";

interface PreloaderThresholdSceneProps {
  /** True while the camera is inside the energy chamber. */
  active: boolean;
}

/**
 * Act 02 of the preloader gate — the threshold chamber.
 *
 * The Nano Banana 3 threshold plate (camera passing through the portal energy)
 * is revealed by Framer Motion with a radial iris wipe and a counter-rotating
 * energy ring, while a bloom flare pulses on the centre. GSAP drives the outer
 * zoom + hand-off; this component owns the living inner planes only.
 */
export function PreloaderThresholdScene({ active }: PreloaderThresholdSceneProps) {
  const reducedMotion = useIsReducedMotionHydrated();
  const living = !reducedMotion && active;

  return (
    <div className="preloader-threshold">
      <m.div
        className="preloader-threshold-img"
        initial={{ scale: 1.18, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
      >
        <Image
          src="/assets/threshold-chamber-deep.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
      </m.div>

      {/* Counter-rotating energy ring that frames the burst */}
      <m.div
        className="preloader-threshold-ring"
        aria-hidden="true"
        animate={living ? { rotate: [0, -360] } : { rotate: 0 }}
        transition={
          living
            ? { duration: 22, repeat: Infinity, ease: "linear" }
            : { duration: 0.4 }
        }
      />

      {/*
        Anamorphic flare burst. GSAP owns opacity (0 → 0.92 peak → 0) and
        scaleX (0.85 → 1.45) from the gate timeline; the layer itself blends
        in screen mode over the chamber plate. No per-frame filter/blend
        animation.
      */}
      <div className="preloader-threshold-flare" aria-hidden="true">
        <Image
          src="/assets/portal-anamorphic-flare.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Speed lines that streak outward from the centre */}
      <m.div
        className="preloader-threshold-speed"
        aria-hidden="true"
        animate={living ? { scale: [1, 1.35], opacity: [0.5, 0] } : { scale: 1, opacity: 0 }}
        transition={
          living
            ? { duration: 1.1, repeat: Infinity, ease: "easeOut" }
            : { duration: 0.3 }
        }
      />
    </div>
  );
}

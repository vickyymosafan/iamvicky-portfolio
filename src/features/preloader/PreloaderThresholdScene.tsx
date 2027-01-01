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
          src="/assets/preloader-threshold-plate.webp"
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

      {/* Bloom flare that pulses as the camera enters the chamber */}
      <m.div
        className="preloader-threshold-flare"
        aria-hidden="true"
        animate={living ? { opacity: [0.55, 0.95, 0.6], scale: [1, 1.08, 1] } : { opacity: 0.7, scale: 1 }}
        transition={
          living
            ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.4 }
        }
      />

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

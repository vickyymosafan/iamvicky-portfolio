"use client";

import Image from "next/image";
import * as m from "framer-motion/m";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";
import { useIsReducedMotionHydrated } from "@/shared/motion/tokens";

/**
 * Act 01 of the preloader gate — the portal studio.
 *
 * Split of motion (MotionCraft):
 * - GSAP (in PreloaderGate) scrubs the outer camera push: plate zoom, threshold
 *   hand-off, veil lift and the hero settle.
 * - Framer Motion drives the living inner planes while the gate is on screen:
 *   slow portal breathing, counter-rotating volumetric shaft drift, the film
 *   grade light sweep, an entrance halo/ring and the HUD caption reveal.
 *   Compositor-only transforms/opacity; nothing animates once the gate unmounts.
 *
 * The plate is a Nano Banana 3 render: a glowing emerald glass portal standing
 * on a dark wet studio floor with volumetric rays and drifting dust.
 */
export function PreloaderPortalScene() {
  const reducedMotion = useIsReducedMotionHydrated();
  const living = !reducedMotion;

  return (
    <div className="preloader-plate">
      {/*
        Static-filter bloom duplicate of the portal plate. It lives INSIDE
        .preloader-plate so it inherits the GSAP camera zoom for free; only its
        opacity is scrubbed (0 → 1 while the plate dives into the glass).
        The blur itself never animates — compositor-safe.
      */}
      <div className="preloader-plate-blur" aria-hidden="true">
        <Image
          src="/assets/preloader-portal-plate.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Portal plate */}
      <m.div
        className="preloader-plate-plane"
        animate={
          living
            ? { scale: [1, 1.018, 1], rotate: [0, 0.4, 0], y: [0, -4, 0] }
            : { scale: 1, rotate: 0, y: 0 }
        }
        transition={
          living
            ? {
                duration: 9.5,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.5, 1],
              }
            : { duration: 0.4 }
        }
      >
        <Image
          src="/assets/preloader-portal-plate.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          className="preloader-plate-img object-cover object-center"
        />

        {/* Volumetric god rays streaming from the top-left key light */}
        <m.div
          className="preloader-volumetric"
          aria-hidden="true"
          animate={living ? { rotate: [0, 1.6, 0], opacity: [0.78, 0.95, 0.78] } : { rotate: 0, opacity: 0.85 }}
          transition={
            living
              ? { duration: 12, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.4 }
          }
        />

        {/* Depth-of-field vignette + cinematic emerald grade */}
        <div className="preloader-dof" aria-hidden="true" />
        <div className="preloader-grade" aria-hidden="true" />

        {/* Film-grade light sweep that catches the glass every ~7s */}
        <m.div
          className="preloader-sheen"
          aria-hidden="true"
          animate={living ? { x: ["-70%", "130%"] } : { x: "-70%" }}
          transition={
            living
              ? { duration: 7.5, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }
              : { duration: 0 }
          }
        />
      </m.div>

      {/* Framer-Motion entrance: portal rises out of the dark once decoded */}
      <m.div
        className="preloader-portal-halo"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: ARCHITECTURAL_EASE }}
      >
        <m.div
          className="preloader-portal-ring"
          animate={living ? { rotate: 360 } : { rotate: 0 }}
          transition={
            living
              ? { duration: 38, repeat: Infinity, ease: "linear" }
              : { duration: 0.4 }
          }
        />
      </m.div>

      {/* HUD copy that decodes in with the portal */}
      <m.p
        className="preloader-caption"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: ARCHITECTURAL_EASE }}
      >
        STUDIO / EMERALD PORTAL
      </m.p>
    </div>
  );
}

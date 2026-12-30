"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeroFilmLayer } from "./HeroFilmLayer";
import { HeroEditorial } from "./HeroEditorial";
import { HeroDiveLayer } from "./HeroDiveLayer";
import { HeroCaseStage } from "./HeroCaseStage";
import { HeroHud } from "./HeroHud";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll progress landmarks shared by the timeline, HUD and dive layer. */
export const HERO_BEATS = {
  diveIn: 0.3,
  insideIn: 0.44,
  tilesIn: 0.47,
  wipeStart: 0.62,
  diveOut: 0.66,
  caseIn: 0.72,
  wipeEnd: 0.82,
} as const;

/**
 * Scroll-driven cinematic hero ("movie by scrolling"):
 * - 400svh scroll track on desktop (fine pointer, motion-safe) with a sticky
 *   100svh stage; GSAP scrubs a three-act sequence:
 *   01 studio film (Nano Banana 3 cyclorama plate + Bob-built 3D monolith
 *   rendered live with Three.js) → 02 camera dive into the laptop screen
 *   portal (Nano Banana 3 portal → interface-world plates, rotating lens iris
 *   ring closing in, glass UI tiles parallaxing past) → iris-wipe to 03 case
 *   stage.
 * - Motion signature: rotating lens/aperture rack-focus + multi-plane portal
 *   crossfade + scaling lens-barrel iris wipe. This differs from the Cara Kerja
 *   vertical dolly, Karya horizontal reel, Workflow orbital turntable, Archive
 *   exploded Z film gate and Experience folio page-turn.
 * - Framer Motion animates the living inner planes (lens ring rotation, portal
 *   breathing, tile float) only while the dive beat is active; GSAP scrubs the
 *   outer wrappers plus the iris wipe. Three.js runs only for the Act 01
 *   monolith and is dynamically imported on desktop fine-pointer motion-safe
 *   devices; mobile / reduced motion gets the pre-rendered Bob fallback.
 * - Same layers stack in normal flow on mobile / reduced motion: static film
 *   hero + editorial copy, then the case stage as a regular block.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [diveActive, setDiveActive] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)",
        () => {
          const q = gsap.utils.selector(sectionRef);
          const filmLayer = q(".hero-film-layer")[0];
          const plate = q(".hero-cine-plate")[0];
          const wordmark = q(".hero-wordmark")[0];
          const copyShell = q(".hero-copy-shell")[0];
          const diveLayer = q(".hero-dive-layer")[0];
          const caseLayer = q(".hero-case-layer")[0];
          const screenUi = q(".hero-screen-ui")[0];
          const ticket = q(".hero-ticket-motion")[0];
          const caseCopy = q(".hero-case-copy")[0];
          const shutter = q(".hero-shutter")[0];
          const portal = q(".hero-dive-portal")[0];
          const inside = q(".hero-dive-inside")[0];
          const lens = q(".hero-dive-lens")[0];
          const tiles = q(".hero-dive-tiles")[0];
          const irisWipe = q(".hero-iris-wipe")[0];
          const hudBar = q(".hero-hud-bar")[0];
          const hudTime = q(".hero-hud-timecode")[0];

          if (!filmLayer || !diveLayer || !caseLayer) return;

          if (irisWipe) gsap.set(irisWipe, { autoAlpha: 0, scale: 0.74, rotate: 0 });

          const formatTime = (sec: number) => {
            const s = Math.max(0, sec);
            const mm2 = String(Math.floor(s / 60)).padStart(2, "0");
            const ss = String(Math.floor(s % 60)).padStart(2, "0");
            const ff = String(Math.floor((s % 1) * 24)).padStart(2, "0");
            return `${mm2}:${ss}:${ff}`;
          };

          // The dive is pre-rendered Nano Banana 3 plates, so the timecode is a
          // nominal 8s clip mapped across the dive beats — no video seek.
          const applyTimecode = (p: number) => {
            if (!hudTime) return;
            const local = gsap.utils.clamp(
              0,
              1,
              (p - HERO_BEATS.diveIn) / (HERO_BEATS.diveOut - HERO_BEATS.diveIn)
            );
            hudTime.textContent = formatTime(local * 8);
          };

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;

                applyTimecode(p);
                setDiveActive(
                  p >= HERO_BEATS.diveIn && p < HERO_BEATS.diveOut + 0.04
                );
                if (hudBar) hudBar.style.transform = `scaleX(${p.toFixed(4)})`;
              },
            },
          });

          // Act 01: studio film breathes, copy exits.
          if (plate) tl.fromTo(plate, { scale: 1.05, yPercent: 0 }, { scale: 1.16, yPercent: -2, duration: 0.34 }, 0);
          if (wordmark) tl.to(wordmark, { yPercent: -14, opacity: 0, duration: 0.1 }, 0.2);
          if (copyShell) tl.to(copyShell, { autoAlpha: 0, yPercent: -6, duration: 0.16 }, 0.12);

          // Act 01 → 02: match cut into the screen-portal dive.
          if (filmLayer) tl.to(filmLayer, { autoAlpha: 0, duration: 0.06 }, HERO_BEATS.diveIn);
          tl.fromTo(diveLayer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, HERO_BEATS.diveIn);

          // Beat A: portal push with the lens iris ring closing toward the screen.
          if (portal) {
            tl.fromTo(
              portal,
              { scale: 1.06, yPercent: 1.5 },
              { scale: 1.2, yPercent: -1, duration: 0.34, ease: "power1.out" },
              HERO_BEATS.diveIn
            );
          }
          if (lens) {
            tl.fromTo(
              lens,
              { scale: 2.05, rotate: -64, autoAlpha: 0 },
              { scale: 0.92, rotate: 18, autoAlpha: 1, duration: 0.26, ease: "power1.inOut" },
              HERO_BEATS.diveIn
            );
            tl.to(lens, { scale: 0.62, autoAlpha: 0, duration: 0.08 }, HERO_BEATS.insideIn + 0.12);
          }

          // Beat B: fly through the interface world; portal dissolves behind it.
          if (inside) {
            tl.fromTo(
              inside,
              { autoAlpha: 0, scale: 0.84 },
              { autoAlpha: 1, scale: 1.14, duration: 0.2, ease: "power1.out" },
              HERO_BEATS.insideIn
            );
          }
          if (portal) tl.to(portal, { autoAlpha: 0, duration: 0.1 }, HERO_BEATS.insideIn + 0.08);
          if (tiles) {
            tl.fromTo(
              tiles,
              { autoAlpha: 0, scale: 0.86, xPercent: 10 },
              { autoAlpha: 1, scale: 1.16, xPercent: -8, duration: 0.22, ease: "power1.out" },
              HERO_BEATS.tilesIn
            );
            tl.to(tiles, { autoAlpha: 0, duration: 0.06 }, HERO_BEATS.wipeStart);
          }

          // Act 02 → 03: lens-barrel iris wipe opens over the case stage.
          tl.to(diveLayer, { autoAlpha: 0, duration: 0.06 }, HERO_BEATS.diveOut);
          tl.fromTo(caseLayer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, HERO_BEATS.diveOut);
          if (caseLayer) tl.to(caseLayer, { pointerEvents: "auto", duration: 0.01 }, HERO_BEATS.caseIn);
          if (irisWipe) {
            tl.set(irisWipe, { autoAlpha: 1, scale: 0.74, rotate: 0 }, HERO_BEATS.wipeStart);
            tl.to(
              irisWipe,
              { scale: 9.2, rotate: 150, duration: 0.16, ease: "power2.in" },
              HERO_BEATS.wipeStart
            );
            tl.to(irisWipe, { autoAlpha: 0, duration: 0.04 }, HERO_BEATS.wipeEnd);
          }
          if (shutter) {
            tl.fromTo(shutter, { opacity: 0 }, { opacity: 0.75, duration: 0.02 }, HERO_BEATS.diveOut + 0.01);
            tl.to(shutter, { opacity: 0, duration: 0.06 }, HERO_BEATS.diveOut + 0.04);
          }
          const caseStage = q(".hero-case-stage")[0];
          if (caseStage) {
            tl.fromTo(caseStage, { scale: 1.05 }, { scale: 1, duration: 0.18 }, HERO_BEATS.diveOut);
          }

          // Act 03: stage UI reveals in place as the iris opens.
          if (screenUi) tl.fromTo(screenUi, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.1 }, HERO_BEATS.caseIn);
          if (ticket) tl.fromTo(ticket, { opacity: 0, y: 28, rotate: -4 }, { opacity: 1, y: 0, rotate: -1.5, duration: 0.12 }, HERO_BEATS.caseIn + 0.02);
          if (caseCopy) tl.fromTo(caseCopy, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.12 }, HERO_BEATS.caseIn + 0.06);

          // Letterbox opens for the dive, closes once the case stage lands.
          const letterboxTop = q(".hero-letterbox-top")[0];
          const letterboxBottom = q(".hero-letterbox-bottom")[0];
          if (letterboxTop && letterboxBottom) {
            tl.fromTo([letterboxTop, letterboxBottom], { height: "0svh" }, { height: "4svh", duration: 0.08 }, HERO_BEATS.diveIn);
            tl.to([letterboxTop, letterboxBottom], { height: "0svh", duration: 0.08 }, HERO_BEATS.caseIn);
          }

          tl.to({}, { duration: 0.08 }, 0.92); // hold tail

          return () => {
            setDiveActive(false);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Vicky Mosafan — Product Engineer dan AI Systems Engineer"
      className="hero-movie"
    >
      <div className="hero-movie-stage">
        <HeroFilmLayer paused={diveActive} />
        <HeroEditorial />
        <HeroDiveLayer active={diveActive} />
        <HeroCaseStage />
        {/* Lens-barrel iris wipe overlay: sits above the case stage, below HUD */}
        <div className="hero-iris-wipe" aria-hidden="true">
          <Image
            src="/assets/hero-lens-ring.webp"
            alt=""
            width={1024}
            height={1024}
            sizes="140vmin"
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </div>
        <div className="hero-shutter" aria-hidden="true" />
        <HeroHud />
      </div>
    </section>
  );
}

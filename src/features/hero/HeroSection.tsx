"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeroFilmLayer } from "./HeroFilmLayer";
import { HeroEditorial } from "./HeroEditorial";
import { HeroDiveLayer } from "./HeroDiveLayer";
import { HeroCaseStage } from "./HeroCaseStage";
import { HeroHud } from "./HeroHud";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll progress landmarks shared by the timeline and the HUD. */
export const HERO_BEATS = {
  diveIn: 0.3,
  diveOut: 0.66,
  caseIn: 0.74,
} as const;

/**
 * Scroll-driven cinematic hero ("movie by scrolling"):
 * - 400svh scroll track on desktop (fine pointer, motion-safe) with a sticky
 *   100svh stage; GSAP scrubs a three-act sequence:
 *   01 studio film → 02 camera dive (scrubbed AI clip) → 03 case stage.
 * - Same layers stack in normal flow on mobile / reduced motion: static film
 *   hero + editorial copy, then the case stage as a regular block.
 * - The dive video is Blob-preloaded and only seeks (never plays); one
 *   scrubbed currentTime per scroll frame.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
          const caseFrame = q(".hero-case-frame")[0];
          const screenUi = q(".hero-screen-ui")[0];
          const ticket = q(".hero-ticket-motion")[0];
          const caseCopy = q(".hero-case-copy")[0];
          const shutter = q(".hero-shutter")[0];
          const video = q(".hero-dive-video")[0] as HTMLVideoElement | undefined;
          const hudBar = q(".hero-hud-bar")[0];
          const hudTime = q(".hero-hud-timecode")[0];

          if (!filmLayer || !diveLayer || !caseLayer) return;

          let lastProgress = 0;
          const formatTime = (sec: number) => {
            const s = Math.max(0, sec);
            const mm2 = String(Math.floor(s / 60)).padStart(2, "0");
            const ss = String(Math.floor(s % 60)).padStart(2, "0");
            const ff = String(Math.floor((s % 1) * 24)).padStart(2, "0");
            return `${mm2}:${ss}:${ff}`;
          };

          const applyVideoTime = (p: number) => {
            if (!video || video.readyState < 1 || !Number.isFinite(video.duration)) return;
            const local = gsap.utils.clamp(
              0,
              1,
              (p - HERO_BEATS.diveIn) / (HERO_BEATS.diveOut - HERO_BEATS.diveIn)
            );
            const target = local * Math.max(0, video.duration - 0.05);
            if (Math.abs(video.currentTime - target) > 0.004) {
              video.currentTime = target;
            }
            if (hudTime) hudTime.textContent = formatTime(target);
          };

          const onVideoMeta = () => applyVideoTime(lastProgress);
          video?.addEventListener("loadedmetadata", onVideoMeta);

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
                lastProgress = p;

                // Scrub the camera-dive clip between its two beats.
                applyVideoTime(p);

                if (hudBar) hudBar.style.transform = `scaleX(${p.toFixed(4)})`;
              },
            },
          });

          // Act 01: studio film breathes, copy exits.
          if (plate) tl.fromTo(plate, { scale: 1.05, yPercent: 0 }, { scale: 1.16, yPercent: -2, duration: 0.34 }, 0);
          if (wordmark) tl.to(wordmark, { yPercent: -14, opacity: 0, duration: 0.1 }, 0.2);
          if (copyShell) tl.to(copyShell, { autoAlpha: 0, yPercent: -6, duration: 0.16 }, 0.12);

          // Act 01 → 02: match cut into the dive layer. Until the AI clip is
          // available the same layer holds a plate push-in fallback.
          if (filmLayer) tl.to(filmLayer, { autoAlpha: 0, duration: 0.06 }, HERO_BEATS.diveIn);
          tl.fromTo(diveLayer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, HERO_BEATS.diveIn);
          const diveFallback = q(".hero-dive-fallback")[0];
          if (diveFallback) tl.fromTo(diveFallback, { scale: 1.02 }, { scale: 1.24, duration: 0.36, ease: "power1.in" }, HERO_BEATS.diveIn);

          // Act 02 → 03: dissolve to the case stage + shutter flash.
          tl.to(diveLayer, { autoAlpha: 0, duration: 0.08 }, HERO_BEATS.diveOut);
          tl.fromTo(caseLayer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, HERO_BEATS.diveOut);
          if (caseLayer) tl.to(caseLayer, { pointerEvents: "auto", duration: 0.01 }, HERO_BEATS.diveOut);
          if (shutter) {
            tl.fromTo(shutter, { opacity: 0 }, { opacity: 0.8, duration: 0.02 }, HERO_BEATS.diveOut + 0.02);
            tl.to(shutter, { opacity: 0, duration: 0.06 }, HERO_BEATS.diveOut + 0.04);
          }
          if (caseFrame) tl.fromTo(caseFrame, { scale: 1.05 }, { scale: 1, duration: 0.18 }, HERO_BEATS.diveOut);

          // Act 03: stage UI reveals in place.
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
            video?.removeEventListener("loadedmetadata", onVideoMeta);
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
        <HeroFilmLayer />
        <HeroEditorial />
        <HeroDiveLayer />
        <HeroCaseStage />
        <div className="hero-shutter" aria-hidden="true" />
        <HeroHud />
      </div>
    </section>
  );
}

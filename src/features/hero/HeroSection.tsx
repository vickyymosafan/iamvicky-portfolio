"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HeroFilmLayer } from "./HeroFilmLayer";
import { HeroEditorial } from "./HeroEditorial";

gsap.registerPlugin(useGSAP);

const DESKTOP_MOTION_OK =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Film-still hero: one static studio frame on desktop (fine pointer, motion-safe
 * CSS reveals only), stacked film → editorial copy on mobile.
 * - 01 studio film: wide parallax plate (hero-stage-parallax-wide.webp),
 *   wordmark, lanyard badge, viewfinder frame and lower-third caption.
 * - 02 editorial copy: status strip, headline, body, CTAs and metrics.
 * No scroll track, no camera dive, no case stage, no HUD, no WebGL.
 *
 * Receive choreography: the preloader gate plays its auto movie shot and then
 * dispatches `preloader:handoff`. On every viewport the hero marks the document
 * with `hero-gate-done` so the CSS reveals stand down for the session; on
 * desktop (fine pointer, motion-safe) the ambient plate breathe starts on the
 * same frame.
 */
export function HeroSection() {
  useGSAP(() => {
    // Viewport-independent: the gate owns the entrance, so the hero's CSS
    // reveals must not replay once the gate is gone (mobile included).
    const onHandoff = () => {
      document.documentElement.classList.add("hero-gate-done");
    };
    window.addEventListener("preloader:handoff", onHandoff);

    const mm = gsap.matchMedia();

    mm.add(DESKTOP_MOTION_OK, () => {
      const stage = document.getElementById("hero");
      const plate = stage?.querySelector<HTMLElement>(".hero-plate") ?? null;
      if (!plate) return;

      let breathe: gsap.core.Tween | null = null;

      const onGateHandoff = () => {
        if (breathe) return;
        breathe = gsap.to(plate, {
          scale: 1.022,
          duration: 9,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      };

      window.addEventListener("preloader:handoff", onGateHandoff);

      return () => {
        window.removeEventListener("preloader:handoff", onGateHandoff);
        breathe?.kill();
        breathe = null;
      };
    });

    return () => {
      window.removeEventListener("preloader:handoff", onHandoff);
      mm.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      aria-label="Vicky Mosafan — Product Engineer dan AI Systems Engineer"
      className="hero-movie"
    >
      <div className="hero-movie-stage">
        <HeroFilmLayer />
        <HeroEditorial />
      </div>
    </section>
  );
}

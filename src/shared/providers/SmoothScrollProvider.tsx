"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import type Lenis from "lenis";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
  resizeScroll: () => void;
  /** Direct Lenis handle for one-off momentum work (preloader hand-off). */
  getLenis: () => Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  pauseScroll: () => {},
  resumeScroll: () => {},
  resizeScroll: () => {},
  getLenis: () => null,
});

function ScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
}

/**
 * MotionCraft Single-Ticker Smooth Scroll Provider (Lenis + GSAP ScrollTrigger + LazyMotion):
 * - Drives Lenis directly from GSAP's ticker with lagSmoothing(0) and lenis.on('scroll', ScrollTrigger.update)
 *   so pinned horizontal & vertical scrollytelling stays 100% frame-locked with zero scroll drift.
 * - Wraps the app in <LazyMotion features={domAnimation} strict> + <MotionConfig reducedMotion="user">.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = -84) => {
    const lenis = lenisRef.current?.lenis;

    if (lenis) {
      lenis.scrollTo(target, {
        offset,
        duration: 0.85,
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const pauseScroll = useCallback(() => {
    lenisRef.current?.lenis?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    lenisRef.current?.lenis?.start();
  }, []);

  const resizeScroll = useCallback(() => {
    lenisRef.current?.lenis?.resize();
    ScrollTrigger.refresh();
  }, []);

  const getLenis = useCallback((): Lenis | null => lenisRef.current?.lenis ?? null, []);

  const value = useMemo(
    () => ({ scrollTo, pauseScroll, resumeScroll, resizeScroll, getLenis }),
    [scrollTo, pauseScroll, resumeScroll, resizeScroll, getLenis]
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScrollContext.Provider value={value}>
          <ReactLenis
            root
            ref={lenisRef}
            options={{
              autoRaf: false,
              autoResize: true,
              lerp: 0.12,
              smoothWheel: true,
              syncTouch: false,
              wheelMultiplier: 1.05,
              touchMultiplier: 1.0,
              respectReducedMotion: true,
              stopInertiaOnNavigate: true,
              anchors: { offset: -84 },
            }}
          >
            <ScrollTriggerSync />
            {children}
          </ReactLenis>
        </SmoothScrollContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

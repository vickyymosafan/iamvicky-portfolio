"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  m,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useDesktopFinePointer } from "@/shared/hooks/useDesktopFinePointer";
import { useNearViewport } from "@/shared/hooks/useNearViewport";
import { SPRING_PARALLAX, useIsReducedMotionHydrated } from "./tokens";

export type ParallaxLayerDepth = "background" | "midground" | "accent";
export type BackdropParallaxMode = "global" | "section";

export interface UseBackdropParallaxOptions {
  mode: BackdropParallaxMode;
  targetRef?: React.RefObject<HTMLElement | null>;
  ranges?: Partial<Record<ParallaxLayerDepth, readonly [number, number]>>;
}

export interface BackdropParallaxResult {
  isActive: boolean;
  shouldReduceMotion: boolean;
  layers: Record<ParallaxLayerDepth, MotionValue<number>>;
}

const DEFAULT_BACKDROP_PARALLAX_RANGES: Record<
  BackdropParallaxMode,
  Record<ParallaxLayerDepth, readonly [number, number]>
> = {
  section: {
    background: [18, -18],
    midground: [44, -44],
    accent: [-68, 68],
  },
  global: {
    background: [16, -16],
    midground: [48, -48],
    accent: [-76, 76],
  },
};

const emptySubscribe = () => () => {};
const getClientMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

/**
 * Multi-layer staggered scroll parallax hook for global and section backdrops.
 * Uses a useSyncExternalStore mounted gate so SSR and initial hydration emit
 * neutral styles without transform mismatch, then activates GPU-composited
 * transforms post-mount unless prefers-reduced-motion is active.
 */
export function useBackdropParallax({
  mode,
  targetRef,
  ranges,
}: UseBackdropParallaxOptions): BackdropParallaxResult {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getClientMountedSnapshot,
    getServerMountedSnapshot
  );
  const reducedMotion = useReducedMotion();
  const shouldReduceMotion = Boolean(reducedMotion);
  const isActive = isMounted && !shouldReduceMotion;

  const { scrollYProgress } = useScroll(
    mode === "section"
      ? { target: targetRef, offset: ["start end", "end start"] }
      : undefined
  );

  const defaultRanges = DEFAULT_BACKDROP_PARALLAX_RANGES[mode];
  const backgroundRange = ranges?.background ?? defaultRanges.background;
  const midgroundRange = ranges?.midground ?? defaultRanges.midground;
  const accentRange = ranges?.accent ?? defaultRanges.accent;

  const rawBackgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    isActive ? [backgroundRange[0], backgroundRange[1]] : [0, 0]
  );
  const rawMidgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    isActive ? [midgroundRange[0], midgroundRange[1]] : [0, 0]
  );
  const rawAccentY = useTransform(
    scrollYProgress,
    [0, 1],
    isActive ? [accentRange[0], accentRange[1]] : [0, 0]
  );

  const background = useSpring(rawBackgroundY, SPRING_PARALLAX);
  const midground = useSpring(rawMidgroundY, SPRING_PARALLAX);
  const accent = useSpring(rawAccentY, SPRING_PARALLAX);

  const layers = useMemo(
    () => ({
      background,
      midground,
      accent,
    }),
    [background, midground, accent]
  );

  return {
    isActive,
    shouldReduceMotion,
    layers,
  };
}

const BackdropParallaxContext = createContext<Record<
  ParallaxLayerDepth,
  MotionValue<number>
> | null>(null);

function BackdropParallaxDriver({
  mode,
  targetRef,
  onLayers,
}: {
  mode: BackdropParallaxMode;
  targetRef: React.RefObject<HTMLDivElement | null>;
  onLayers: (layers: Record<ParallaxLayerDepth, MotionValue<number>> | null) => void;
}) {
  const { layers } = useBackdropParallax({
    mode,
    targetRef: mode === "section" ? targetRef : undefined,
  });

  useEffect(() => {
    onLayers(layers);
    return () => onLayers(null);
  }, [layers, onLayers]);

  return null;
}

export interface BackdropParallaxScopeProps {
  mode: BackdropParallaxMode;
  className?: string;
  style?: React.CSSProperties;
  /** Track non-touch pointer coordinates into --hud-cursor-* CSS vars (global HUD only). */
  trackPointer?: boolean;
  "data-backdrop-scope"?: string;
  "data-backdrop-variant"?: string;
  children: React.ReactNode;
}

/**
 * Client island that owns the scroll-parallax motion values for a backdrop.
 * - Static SVG geometry is passed as `children` from Server Component backdrops.
 * - Disables scroll parallax on mobile/touch viewports and under `prefers-reduced-motion`
 *   so mobile mounts 0 useScroll/useSpring hooks and 0 GPU compositor layers.
 * - For section backdrops on desktop, activates useScroll only while within 220px of viewport.
 */
export function BackdropParallaxScope({
  mode,
  className,
  style,
  trackPointer = false,
  children,
  ...dataAttrs
}: BackdropParallaxScopeProps) {
  const isDesktopFine = useDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const parallaxAllowed = isDesktopFine && !shouldReduceMotion;
  const { ref: rootRef, isNearViewport } = useNearViewport<HTMLDivElement>({
    rootMargin: "220px 0px",
    once: false,
    enabled: mode === "section" && parallaxAllowed,
  });
  const [layers, setLayers] = useState<Record<ParallaxLayerDepth, MotionValue<number>> | null>(
    null
  );

  const shouldMountDriver = parallaxAllowed && (mode === "global" || isNearViewport);

  useEffect(() => {
    if (!trackPointer) return;
    const rootEl = rootRef.current;
    if (!rootEl) return;

    if (!parallaxAllowed) {
      rootEl.style.setProperty("--hud-cursor-opacity", "0");
      return;
    }

    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;

    const flushCursor = () => {
      rafId = 0;
      const el = rootRef.current;
      if (!el) return;
      el.style.setProperty("--hud-cursor-x", `${pendingX}px`);
      el.style.setProperty("--hud-cursor-y", `${pendingY}px`);
      el.style.setProperty("--hud-cursor-opacity", "1");
    };

    const hideCursor = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      rootRef.current?.style.setProperty("--hud-cursor-opacity", "0");
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        hideCursor();
        return;
      }
      pendingX = Math.round(e.clientX);
      pendingY = Math.round(e.clientY);
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(flushCursor);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") hideCursor();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointercancel", hideCursor, { passive: true });
    window.addEventListener("blur", hideCursor, { passive: true });
    document.addEventListener("mouseleave", hideCursor, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointercancel", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [trackPointer, parallaxAllowed, rootRef]);

  return (
    <div ref={rootRef} aria-hidden="true" className={className} style={style} {...dataAttrs}>
      {shouldMountDriver ? (
        <BackdropParallaxDriver mode={mode} targetRef={rootRef} onLayers={setLayers} />
      ) : null}
      <BackdropParallaxContext.Provider value={shouldMountDriver ? layers : null}>
        {children}
      </BackdropParallaxContext.Provider>
    </div>
  );
}

export interface ParallaxBackdropLayerProps {
  depth: ParallaxLayerDepth;
  className?: string;
  children: React.ReactNode;
}

/**
 * Parallax layer wrapper compatible with <LazyMotion strict>.
 * Avoids permanent `will-change: transform`; applies transform only when its
 * parent <BackdropParallaxScope> is active on desktop near the viewport.
 */
export function ParallaxBackdropLayer({
  depth,
  className,
  children,
}: ParallaxBackdropLayerProps): React.ReactElement {
  const layers = useContext(BackdropParallaxContext);
  return (
    <m.div
      data-parallax-layer={depth}
      style={layers ? { y: layers[depth] } : undefined}
      className={className}
    >
      {children}
    </m.div>
  );
}

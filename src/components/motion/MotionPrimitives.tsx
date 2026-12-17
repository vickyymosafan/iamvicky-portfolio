"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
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

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 440,
  damping: 30,
};

export const SPRING_PARALLAX = {
  stiffness: 120,
  damping: 28,
  restDelta: 0.001,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

const emptySubscribe = () => () => {};
const getClientMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

const DESKTOP_FINE_QUERY = "(min-width: 1024px) and (pointer: fine)";
function subscribeDesktopFine(onChange: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(DESKTOP_FINE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function getDesktopFineSnapshot(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(DESKTOP_FINE_QUERY).matches
  );
}
function getDesktopFineServerSnapshot(): boolean {
  return false;
}

/**
 * True only on desktop fine-pointer viewports (>= 1024px, non-touch).
 * Lets decorative scroll-parallax hooks skip mounting useScroll/useSpring and
 * GPU compositor layers on mobile/touch devices without hydration mismatch.
 */
export function useIsDesktopFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeDesktopFine,
    getDesktopFineSnapshot,
    getDesktopFineServerSnapshot
  );
}

export function useIsReducedMotionHydrated(): boolean {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getClientMountedSnapshot,
    getServerMountedSnapshot
  );
  const reducedMotion = useReducedMotion();
  return isMounted && Boolean(reducedMotion);
}

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Compositor-only architectural section reveal.
 * Keeps resting opacity at 1 so content is never hidden under prefers-reduced-motion.
 */
export function SectionReveal({
  children,
  className,
  delay = 0,
  y = 20,
}: SectionRevealProps) {
  return (
    <m.div
      initial={{ y, scale: 0.992 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.52, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.055,
  delayChildren = 0.03,
}: StaggerGroupProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({ children, className, y = 16 }: StaggerItemProps) {
  return (
    <m.div
      variants={{
        hidden: { y, scale: 0.988 },
        visible: {
          y: 0,
          scale: 1,
          transition: { duration: 0.44, ease: ARCHITECTURAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface ScrollDepthParallaxProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}

function ScrollDepthDriver({
  targetRef,
  distance,
  onMotionValue,
}: {
  targetRef: React.RefObject<HTMLDivElement | null>;
  distance: number;
  onMotionValue: (value: MotionValue<number> | null) => void;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const smoothY = useSpring(rawY, SPRING_PARALLAX);

  useEffect(() => {
    onMotionValue(smoothY);
    return () => onMotionValue(null);
  }, [smoothY, onMotionValue]);

  return null;
}

/**
 * GPU-composited scroll-linked parallax (useScroll -> useTransform -> useSpring).
 * Mounted only on desktop fine-pointer viewports when motion is allowed so mobile
 * incurs 0 useScroll/useSpring hooks and 0 permanent compositor layers.
 */
export function ScrollDepthParallax({
  children,
  className,
  distance = 22,
}: ScrollDepthParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDesktopFine = useIsDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [y, setY] = useState<MotionValue<number> | null>(null);

  return (
    <div ref={containerRef} className={className}>
      {active ? (
        <ScrollDepthDriver targetRef={containerRef} distance={distance} onMotionValue={setY} />
      ) : null}
      <m.div className="relative" style={active && y ? { y } : undefined}>
        {children}
      </m.div>
    </div>
  );
}

interface ScrollScaleStageProps {
  children: React.ReactNode;
  className?: string;
}

interface ScrollScaleValues {
  scale: MotionValue<number>;
  y: MotionValue<number>;
}

function ScrollScaleDriver({
  targetRef,
  onMotionValues,
}: {
  targetRef: React.RefObject<HTMLDivElement | null>;
  onMotionValues: (values: ScrollScaleValues | null) => void;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "center 72%"],
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.968, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useSpring(rawScale, SPRING_PARALLAX);
  const y = useSpring(rawY, SPRING_PARALLAX);
  const values = useMemo(() => ({ scale, y }), [scale, y]);

  useEffect(() => {
    onMotionValues(values);
    return () => onMotionValues(null);
  }, [values, onMotionValues]);

  return null;
}

/**
 * Subtle scroll-linked entrance scale & elevation for showcase frames.
 * Only attaches useScroll/useSpring on desktop fine-pointer viewports.
 */
export function ScrollScaleStage({ children, className }: ScrollScaleStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const isDesktopFine = useIsDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [motionValues, setMotionValues] = useState<ScrollScaleValues | null>(null);

  return (
    <div ref={stageRef} className={className}>
      {active ? <ScrollScaleDriver targetRef={stageRef} onMotionValues={setMotionValues} /> : null}
      <m.div className="relative" style={active && motionValues ? motionValues : undefined}>
        {children}
      </m.div>
    </div>
  );
}

interface ScrollProgressLineProps {
  targetRef: React.RefObject<HTMLElement | null>;
  className?: string;
  orientation?: "vertical" | "horizontal";
}

/**
 * Scroll-driven timeline spine / accent beam (scaleY / scaleX via useScroll + useSpring).
 */
export function ScrollProgressLine({
  targetRef,
  className,
  orientation = "vertical",
}: ScrollProgressLineProps) {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 78%", "end 62%"],
  });
  const progress = useSpring(scrollYProgress, SPRING_PARALLAX);

  return (
    <m.div
      aria-hidden="true"
      className={className}
      style={
        orientation === "vertical"
          ? {
              scaleY: shouldReduceMotion ? 1 : progress,
              transformOrigin: "top center",
            }
          : {
              scaleX: shouldReduceMotion ? 1 : progress,
              transformOrigin: "left center",
            }
      }
    />
  );
}

interface SlidingPillProps {
  className?: string;
}

/**
 * Spring pill indicator for navigation & category filter tabs.
 * Uses pure transform/opacity animation compatible with <LazyMotion features={domAnimation} strict>.
 */
export function SlidingPill({ className }: SlidingPillProps) {
  return (
    <m.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={SPRING_PILL}
      className={className}
    />
  );
}

/**
 * Single animated SVG path wrapper for Server Components using <LazyMotion strict>.
 */
export function AnimatedSvgPath({
  d,
  stroke,
  strokeWidth = 1.8,
  strokeLinecap = "round",
  duration = 1.05,
}: {
  d: string;
  stroke: string;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt" | "square";
  duration?: number;
}) {
  return (
    <m.path
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      initial={{ pathLength: 0.15 }}
      whileInView={{ pathLength: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, ease: ARCHITECTURAL_EASE }}
    />
  );
}

interface DividerRevealProps {
  className?: string;
}

export function DividerReveal({ className }: DividerRevealProps) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.72, ease: ARCHITECTURAL_EASE }}
      style={{ transformOrigin: "left center" }}
      className={className}
    />
  );
}

interface KineticTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "view";
}

/**
 * Masked split-word kinetic typography reveal.
 * Keeps resting opacity at 1 and renders statically under prefers-reduced-motion.
 */
export function KineticTextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.048,
  trigger = "view",
}: KineticTextRevealProps) {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const words = text.split(" ");

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <m.span
              className="inline-block"
              initial={{ y: "105%" }}
              animate={trigger === "mount" ? { y: "0%" } : undefined}
              whileInView={trigger === "view" ? { y: "0%" } : undefined}
              viewport={trigger === "view" ? VIEWPORT_ONCE : undefined}
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: ARCHITECTURAL_EASE,
              }}
            >
              {word}
            </m.span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

interface KineticScrollBandProps {
  items: readonly string[];
  direction?: "left" | "right";
  className?: string;
}

function KineticBandDriver({
  targetRef,
  direction,
  onMotionValue,
}: {
  targetRef: React.RefObject<HTMLDivElement | null>;
  direction: "left" | "right";
  onMotionValue: (value: MotionValue<number> | null) => void;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const rawX = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "left" ? [44, -76] : [-76, 44]
  );
  const smoothX = useSpring(rawX, SPRING_PARALLAX);

  useEffect(() => {
    onMotionValue(smoothX);
    return () => onMotionValue(null);
  }, [smoothX, onMotionValue]);

  return null;
}

/**
 * Decorative scroll-linked kinetic typographic ribbon.
 * Only attaches useScroll/useSpring on desktop fine-pointer viewports.
 */
export function KineticScrollBand({
  items,
  direction = "left",
  className,
}: KineticScrollBandProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const isDesktopFine = useIsDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [x, setX] = useState<MotionValue<number> | null>(null);

  return (
    <div
      ref={bandRef}
      data-kinetic-band
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-x-clip border-y border-border/60 py-3 ${className ?? ""}`}
    >
      {active ? (
        <KineticBandDriver targetRef={bandRef} direction={direction} onMotionValue={setX} />
      ) : null}
      <m.div
        style={active && x ? { x } : undefined}
        className="flex w-max items-center gap-6 whitespace-nowrap font-heading text-xs font-bold uppercase tracking-[0.26em] text-muted sm:text-sm"
      >
        {[...items, ...items].map((item, idx) => (
          <React.Fragment key={`${item}-${idx}`}>
            <span className={idx % 2 === 0 ? "text-muted" : "text-primary"}>
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-primary" />
          </React.Fragment>
        ))}
      </m.div>
    </div>
  );
}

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

const BackdropParallaxContext = createContext<Record<ParallaxLayerDepth, MotionValue<number>> | null>(
  null
);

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
 * - Static SVG geometry is passed as `children` from Server Component `StudioBackdrop`.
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
  const rootRef = useRef<HTMLDivElement>(null);
  const isDesktopFine = useIsDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const parallaxAllowed = isDesktopFine && !shouldReduceMotion;
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [layers, setLayers] = useState<Record<ParallaxLayerDepth, MotionValue<number>> | null>(
    null
  );

  useEffect(() => {
    if (mode !== "section" || !parallaxAllowed) return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsNearViewport(visible);
      },
      { rootMargin: "220px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, parallaxAllowed]);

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
  }, [trackPointer, parallaxAllowed]);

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

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { type MotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useDesktopFinePointer } from "@/shared/hooks/useDesktopFinePointer";
import { SPRING_PARALLAX, useIsReducedMotionHydrated } from "./tokens";

/**
 * Scroll drivers designed for <LazyMotion features={domAnimation} strict> trees.
 */

export interface ScrollDepthParallaxProps {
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
  const isDesktopFine = useDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [y, setY] = useState<MotionValue<number> | null>(null);

  return (
    <div ref={containerRef} className={`relative ${className ?? ""}`}>
      {active ? (
        <ScrollDepthDriver targetRef={containerRef} distance={distance} onMotionValue={setY} />
      ) : null}
      <m.div className="relative" style={active && y ? { y } : undefined}>
        {children}
      </m.div>
    </div>
  );
}

export interface ScrollScaleStageProps {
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
  const isDesktopFine = useDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [motionValues, setMotionValues] = useState<ScrollScaleValues | null>(null);

  return (
    <div ref={stageRef} className={`relative ${className ?? ""}`}>
      {active ? <ScrollScaleDriver targetRef={stageRef} onMotionValues={setMotionValues} /> : null}
      <m.div className="relative" style={active && motionValues ? motionValues : undefined}>
        {children}
      </m.div>
    </div>
  );
}

export interface ScrollProgressLineProps {
  targetRef: React.RefObject<HTMLElement | null>;
  className?: string;
  orientation?: "vertical" | "horizontal";
}

function ScrollProgressLineDriver({
  targetRef,
  onProgress,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  onProgress: (value: MotionValue<number> | null) => void;
}) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 78%", "end 62%"],
  });
  const progress = useSpring(scrollYProgress, SPRING_PARALLAX);

  useEffect(() => {
    onProgress(progress);
    return () => onProgress(null);
  }, [progress, onProgress]);

  return null;
}

/**
 * Scroll-driven timeline spine / accent beam (scaleY / scaleX via useScroll + useSpring).
 * Conditionally mounts its scroll driver only on desktop fine-pointer viewports so mobile
 * mounts 0 useScroll/useSpring hooks.
 */
export function ScrollProgressLine({
  targetRef,
  className,
  orientation = "vertical",
}: ScrollProgressLineProps) {
  const isDesktopFine = useDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [progress, setProgress] = useState<MotionValue<number> | null>(null);

  return (
    <>
      {active ? (
        <ScrollProgressLineDriver targetRef={targetRef} onProgress={setProgress} />
      ) : null}
      <m.div
        aria-hidden="true"
        className={className}
        style={
          orientation === "vertical"
            ? {
                scaleY: active && progress ? progress : 1,
                transformOrigin: "top center",
              }
            : {
                scaleX: active && progress ? progress : 1,
                transformOrigin: "left center",
              }
        }
      />
    </>
  );
}

export interface KineticScrollBandProps {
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
  const isDesktopFine = useDesktopFinePointer();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const active = isDesktopFine && !shouldReduceMotion;
  const [x, setX] = useState<MotionValue<number> | null>(null);

  return (
    <div
      ref={bandRef}
      data-kinetic-band
      aria-hidden="true"
      className={`relative pointer-events-none select-none overflow-x-clip border-y border-border/60 py-3 ${className ?? ""}`}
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

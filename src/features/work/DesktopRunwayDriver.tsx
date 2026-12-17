"use client";

import { useEffect, useMemo } from "react";
import {
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { SPRING_PARALLAX } from "@/shared/motion";

export interface DesktopRunwayMotionValues {
  smoothX: MotionValue<number>;
  progressScale: MotionValue<number>;
}

export interface DesktopRunwayDriverProps {
  runwayRef: React.RefObject<HTMLDivElement | null>;
  maxShift: number;
  totalSlides: number;
  onSlideIndexChange: (index: number) => void;
  onMotionValues: (values: DesktopRunwayMotionValues | null) => void;
}

/**
 * Conditionally mounted scroll-linked horizontal driver for desktop fine-pointer
 * viewports only. Mobile/touch and reduced-motion viewports never mount this
 * component, ensuring 0 `useScroll`/`useSpring` overhead on mobile.
 */
export function DesktopRunwayDriver({
  runwayRef,
  maxShift,
  totalSlides,
  onSlideIndexChange,
  onMotionValues,
}: DesktopRunwayDriverProps) {
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);
  const smoothX = useSpring(rawX, SPRING_PARALLAX);
  const progressScale = useSpring(scrollYProgress, SPRING_PARALLAX);

  const values = useMemo(
    () => ({ smoothX, progressScale }),
    [smoothX, progressScale]
  );

  useEffect(() => {
    onMotionValues(values);
    return () => onMotionValues(null);
  }, [values, onMotionValues]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (totalSlides <= 1) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.round(clamped * (totalSlides - 1));
    onSlideIndexChange(idx);
  });

  return null;
}

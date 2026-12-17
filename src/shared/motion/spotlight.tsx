"use client";

import React, { useCallback, useRef } from "react";
import { useIsReducedMotionHydrated } from "./tokens";

/**
 * Pointer-tracking studio spotlight hook.
 * Lazily caches bounding rect on pointerenter so hydration does 0 layout reads
 * and pointermove performs 0 layout reads.
 */
export function usePointerSpotlight<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const shouldReduceMotion = useIsReducedMotionHydrated();

  const onPointerEnter = useCallback(
    (e?: React.PointerEvent<T>) => {
      if (shouldReduceMotion || !ref.current || e?.pointerType === "touch") return;
      rectRef.current = ref.current.getBoundingClientRect();
    },
    [shouldReduceMotion]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      if (shouldReduceMotion || e.pointerType === "touch") return;
      const el = ref.current;
      if (!el) return;
      const rect = rectRef.current ?? el.getBoundingClientRect();
      rectRef.current = rect;
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mouse-x", `${x.toFixed(1)}%`);
      el.style.setProperty("--mouse-y", `${y.toFixed(1)}%`);
    },
    [shouldReduceMotion]
  );

  return { ref, onPointerEnter, onPointerMove };
}

export function SpotlightOverlay() {
  return <span aria-hidden="true" className="studio-spotlight-layer" />;
}

export interface HoverSpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function HoverSpotlightCard({
  children,
  className,
  onPointerEnter: userEnter,
  onPointerMove: userMove,
  ...rest
}: HoverSpotlightCardProps) {
  const { ref, onPointerEnter, onPointerMove } = usePointerSpotlight<HTMLDivElement>();

  return (
    <div
      ref={ref}
      {...rest}
      onPointerEnter={(e) => {
        onPointerEnter(e);
        userEnter?.(e);
      }}
      onPointerMove={(e) => {
        onPointerMove(e);
        userMove?.(e);
      }}
      className={`studio-spotlight-card ${className ?? ""}`}
    >
      <SpotlightOverlay />
      {children}
    </div>
  );
}

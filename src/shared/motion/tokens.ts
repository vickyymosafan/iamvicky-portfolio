"use client";

import { useSyncExternalStore } from "react";
import { useDesktopFinePointer } from "@/shared/hooks/useDesktopFinePointer";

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

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getClientReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

/**
 * Hydration-safe reduced-motion hook: returns `false` on SSR and initial hydration,
 * then mirrors OS `prefers-reduced-motion` post-mount with zero animation-library overhead.
 */
export function useIsReducedMotionHydrated(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

export { useDesktopFinePointer, useDesktopFinePointer as useIsDesktopFinePointer };

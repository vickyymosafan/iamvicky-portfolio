"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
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

const emptySubscribe = () => () => {};
const getClientMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

/**
 * Hydration-safe reduced-motion hook: returns `false` on SSR and initial hydration,
 * then mirrors OS `prefers-reduced-motion` post-mount.
 */
export function useIsReducedMotionHydrated(): boolean {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getClientMountedSnapshot,
    getServerMountedSnapshot
  );
  const reducedMotion = useReducedMotion();
  return isMounted && Boolean(reducedMotion);
}

export { useDesktopFinePointer, useDesktopFinePointer as useIsDesktopFinePointer };

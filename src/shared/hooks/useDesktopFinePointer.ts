"use client";

import { useSyncExternalStore } from "react";

export const DESKTOP_FINE_POINTER_QUERY = "(min-width: 1024px) and (pointer: fine)";

function subscribeDesktopFinePointer(onChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(DESKTOP_FINE_POINTER_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getDesktopFinePointerSnapshot(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(DESKTOP_FINE_POINTER_QUERY).matches
  );
}

function getDesktopFinePointerServerSnapshot(): boolean {
  return false;
}

/**
 * Returns true only on desktop fine-pointer viewports (>= 1024px, non-touch).
 * Uses React 19 `useSyncExternalStore` with `false` server snapshot so SSR and
 * initial hydration never mismatch while mobile/touch devices skip desktop-only
 * scroll/parallax listeners and compositor layers.
 */
export function useDesktopFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeDesktopFinePointer,
    getDesktopFinePointerSnapshot,
    getDesktopFinePointerServerSnapshot
  );
}

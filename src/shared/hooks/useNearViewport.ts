"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseNearViewportOptions {
  rootMargin?: string;
  once?: boolean;
  enabled?: boolean;
}

export interface UseNearViewportResult<T extends HTMLElement = HTMLDivElement> {
  ref: React.RefObject<T | null>;
  isNearViewport: boolean;
  activate: () => void;
}

/**
 * Shared IntersectionObserver hook for deferring heavy chunks or gating
 * scroll-linked animations until an element approaches the viewport.
 */
export function useNearViewport<T extends HTMLElement = HTMLDivElement>({
  rootMargin = "320px 0px",
  once = true,
  enabled = true,
}: UseNearViewportOptions = {}): UseNearViewportResult<T> {
  const ref = useRef<T | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  const activate = useCallback(() => {
    setIsNearViewport(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    if (once && isNearViewport) return;

    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setIsNearViewport(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (once) {
          if (visible) {
            setIsNearViewport(true);
            observer.disconnect();
          }
        } else {
          setIsNearViewport(visible);
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, isNearViewport, once, rootMargin]);

  return {
    ref,
    isNearViewport: enabled ? isNearViewport : false,
    activate,
  };
}

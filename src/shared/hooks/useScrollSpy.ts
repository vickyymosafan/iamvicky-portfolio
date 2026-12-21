"use client";

import { useEffect, useState } from "react";

export interface ScrollSpyEntry {
  readonly id: string;
  readonly navId: string;
}

export interface UseScrollSpyOptions {
  entries: readonly ScrollSpyEntry[];
  defaultSection?: string;
  bottomSection?: string;
  scrolledThreshold?: number;
  triggerOffset?: number;
  bottomTolerance?: number;
}

export interface UseScrollSpyResult {
  activeSection: string;
  scrolled: boolean;
}

/**
 * Zero-layout-read scroll spy:
 * - Defers initial offset measurement to `requestAnimationFrame` (`scheduleMeasure()`)
 *   so mounting/hydrating performs 0 forced synchronous reflows.
 * - Re-measures only on `ResizeObserver`, `resize`, and `load` events.
 * - Scroll frames read only `window.scrollY`.
 */
export function useScrollSpy({
  entries,
  defaultSection = "hero",
  bottomSection = "contact",
  scrolledThreshold = 24,
  triggerOffset = 150,
  bottomTolerance = 40,
}: UseScrollSpyOptions): UseScrollSpyResult {
  const [activeSection, setActiveSection] = useState<string>(defaultSection);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let cachedOffsets: Array<{ navId: string; top: number }> = [];
    let maxScrollBottom = 0;
    let scrollRafId = 0;
    let measureRafId = 0;

    const updateFromScroll = () => {
      scrollRafId = 0;
      const y = window.scrollY;
      const isScrolled = y > scrolledThreshold;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const triggerY = y + triggerOffset;
      let current = defaultSection;
      for (const item of cachedOffsets) {
        if (triggerY >= item.top) {
          current = item.navId;
        }
      }
      if (maxScrollBottom > 0 && y >= maxScrollBottom - bottomTolerance) {
        current = bottomSection;
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const measureSections = () => {
      measureRafId = 0;
      const y = window.scrollY;
      const next: Array<{ navId: string; top: number }> = [];
      for (const entry of entries) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        next.push({ navId: entry.navId, top: el.getBoundingClientRect().top + y });
      }
      cachedOffsets = next.sort((a, b) => a.top - b.top);
      maxScrollBottom = document.documentElement.scrollHeight - window.innerHeight;
      updateFromScroll();
    };

    const scheduleMeasure = () => {
      if (!measureRafId) {
        measureRafId = window.requestAnimationFrame(measureSections);
      }
    };

    const onScroll = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    // Defer initial DOM measurement to the next animation frame (0 forced reflow on hydration)
    scheduleMeasure();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    if (document.body) {
      resizeObserver?.observe(document.body);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (measureRafId) window.cancelAnimationFrame(measureRafId);
    };
  }, [entries, defaultSection, bottomSection, scrolledThreshold, triggerOffset, bottomTolerance]);

  return { activeSection, scrolled };
}

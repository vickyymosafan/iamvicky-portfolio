"use client";

import React from "react";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { useScrollSpy } from "@/shared/hooks/useScrollSpy";
import { STORY_NAV_ITEMS, STORY_SPY_MAP } from "./Navbar";

/**
 * Fixed right-edge Scrollytelling Chapter Rail (desktop 2xl+):
 * Gives visitors persistent spatial orientation through all 7 story chapters
 * with zero per-frame layout reads (IntersectionObserver via useScrollSpy).
 */
export function StoryChapterRail() {
  const { scrollTo } = useSmoothScroll();
  const { activeSection } = useScrollSpy({
    entries: STORY_SPY_MAP,
    defaultSection: "hero",
    bottomSection: "contact",
  });

  const activeIndex = Math.max(
    0,
    STORY_NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );

  return (
    <aside
      aria-label="Story chapter indicator"
      className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 2xl:flex"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-1.5 rounded-2xl border border-border/80 bg-surface/80 px-2.5 py-3 shadow-xl">
        <span className="font-chamfer text-[11px] font-bold tracking-[0.18em] text-primary">
          {String(activeIndex + 1).padStart(2, "0")} / 0{STORY_NAV_ITEMS.length}
        </span>
        <div className="my-1 h-px w-full bg-border" aria-hidden="true" />
        <ul className="flex flex-col items-end gap-1">
          {STORY_NAV_ITEMS.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(`#${item.id}`, item.id === "hero" ? 0 : -84)}
                  aria-current={isActive ? "location" : undefined}
                  aria-label={`Jump to chapter ${item.index}: ${item.label}`}
                  className="group flex cursor-pointer items-center gap-2 py-1 text-right"
                >
                  <span
                    className={`font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? "font-semibold text-primary"
                        : "text-muted opacity-70 group-hover:text-foreground group-hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`block transition-all duration-200 ${
                      isActive
                        ? "h-2.5 w-2.5 rotate-45 bg-primary shadow-[0_0_12px_var(--primary-glow)]"
                        : "h-1.5 w-1.5 rounded-full bg-border-strong group-hover:bg-primary/70"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

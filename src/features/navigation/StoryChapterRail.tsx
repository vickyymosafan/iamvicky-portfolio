"use client";

import React from "react";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { useScrollSpy } from "@/shared/hooks/useScrollSpy";
import { STORY_NAV_ITEMS, STORY_SPY_MAP } from "./Navbar";

/**
 * Minimal Floating Section Overlay Indicator (Desktop xl+):
 * - Replaces the old boxed middle-right sidebar with a clean, translucent floating marker
 *   overlay (zero opaque card container, zero permanent text wall blocking the right edge).
 * - Hovering or focusing any tick reveals a sleek frosted label overlay to the left.
 */
export function StoryChapterRail() {
  const { scrollTo } = useSmoothScroll();
  const { activeSection } = useScrollSpy({
    entries: STORY_SPY_MAP,
    defaultSection: "hero",
    bottomSection: "contact",
  });

  return (
    <aside
      aria-label="Overlay lompat cepat antar bagian"
      className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center xl:flex"
    >
      <div className="relative flex flex-col items-center py-1">
        {/* Whisper-thin vertical alignment hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border-strong/60 to-transparent"
        />

        <ul className="pointer-events-auto relative flex flex-col items-center gap-1">
          {STORY_NAV_ITEMS.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <li key={item.id} className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => scrollTo(`#${item.id}`, item.id === "hero" ? 0 : -84)}
                  aria-current={isActive ? "location" : undefined}
                  aria-label={`Lompat ke bagian ${item.label}`}
                  className="group relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
                >
                  {/* Floating translucent label overlay revealed smoothly on hover/focus */}
                  <span
                    aria-hidden="true"
                    className="mc-liquid-glass pointer-events-none absolute right-10 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-foreground opacity-0 translate-x-1.5 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  >
                    <span className="mr-1.5 text-primary">{item.index}</span>
                    <span>{item.label}</span>
                  </span>

                  {/* Active Halo Ring */}
                  <span
                    aria-hidden="true"
                    className={`absolute h-5 w-5 rounded-full border transition-all duration-200 ${
                      isActive
                        ? "scale-100 border-primary/55 bg-primary/15"
                        : "scale-75 border-transparent bg-transparent group-hover:scale-100 group-hover:border-border-strong"
                    }`}
                  />

                  {/* Precision Center Marker */}
                  <span
                    aria-hidden="true"
                    className={`relative block transition-all duration-200 ${
                      isActive
                        ? "h-2 w-2 rotate-45 bg-primary shadow-[0_0_12px_var(--primary-glow)]"
                        : "h-1.5 w-1.5 rounded-full bg-muted/70 group-hover:scale-125 group-hover:bg-primary"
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

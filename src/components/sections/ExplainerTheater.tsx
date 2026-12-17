"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";

const BangMotionStackExplainer = dynamic(
  () =>
    import("@/components/sections/BangMotionStackExplainer").then(
      (mod) => mod.BangMotionStackExplainer
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-border-strong bg-[#080a0f] font-mono text-xs uppercase tracking-[0.16em] text-[#f5a623]">
        Loading Interactive Engineering Walkthrough...
      </div>
    ),
  }
);

/**
 * Defers downloading GSAP + BangMotionStackExplainer (~105 KB) until the user
 * scrolls near Section 04 (#film) or clicks the trigger, keeping initial `/`
 * JavaScript and DOM size lean.
 */
export function ExplainerTheater() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [explainerReady, setExplainerReady] = useState(false);

  useEffect(() => {
    if (explainerReady) return;
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setExplainerReady(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setExplainerReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [explainerReady]);

  return (
    <div ref={containerRef}>
      {explainerReady ? (
        <BangMotionStackExplainer />
      ) : (
        <button
          type="button"
          onClick={() => setExplainerReady(true)}
          className="group flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl bg-[#0b0e15] px-4 font-mono text-xs uppercase tracking-[0.16em] text-[#f5a623] hover:bg-[#0e121b]"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-primary/15 text-primary transition-transform duration-200 group-hover:scale-105">
            <Play className="h-5 w-5 fill-current" aria-hidden="true" />
          </span>
          <span>Load 6-Chapter Interactive Walkthrough</span>
        </button>
      )}
    </div>
  );
}

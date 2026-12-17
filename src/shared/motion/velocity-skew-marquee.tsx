"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { stepMarqueeTrack } from "./motioncraft-primitives";
import { cn } from "@/shared/lib/cn";

export interface VelocitySkewMarqueeProps {
  topItems: readonly string[];
  bottomItems?: readonly string[];
  className?: string;
  label?: string;
}

/**
 * MotionCraft Primitive: Velocity-Skew Dual-Direction Infinite Editorial Marquee
 * - Zero-seam modulo GPU transform (`translate3d` + `skewX(±7deg)` reacting to scroll velocity).
 * - Automatically pauses when offscreen (IntersectionObserver) or under prefers-reduced-motion.
 * - Includes explicit Pause/Play button (WCAG 2.2.2).
 */
export function VelocitySkewMarquee({
  topItems,
  bottomItems,
  className,
  label = "Engineering stack velocity marquee",
}: VelocitySkewMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const hoveredRef = useRef(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    const topEl = topTrackRef.current;
    const bottomEl = bottomTrackRef.current;
    if (!container || !topEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let inView = false;
    let rafId = 0;
    let lastTime = performance.now();
    let offsetTop = 0;
    let offsetBottom = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let smoothSkew = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      scrollVelocity = Math.max(-900, Math.min(900, scrollVelocity + delta * 4.5));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Exponential velocity decay
      scrollVelocity *= Math.exp(-6.5 * dt);
      const targetSkew = Math.max(-7, Math.min(7, scrollVelocity * 0.014));
      smoothSkew += (targetSkew - smoothSkew) * Math.min(1, dt * 10);

      if (!pausedRef.current) {
        const hoverFactor = hoveredRef.current ? 0.25 : 1;
        const speedTop = (54 + Math.abs(scrollVelocity) * 0.18) * hoverFactor;
        const topSpan = topEl.scrollWidth / 2;
        offsetTop = stepMarqueeTrack(offsetTop, topSpan, speedTop, dt);
        topEl.style.transform = `translate3d(${-offsetTop.toFixed(2)}px, 0, 0) skewX(${smoothSkew.toFixed(2)}deg)`;

        if (bottomEl) {
          const speedBottom = (44 + Math.abs(scrollVelocity) * 0.14) * hoverFactor;
          const bottomSpan = bottomEl.scrollWidth / 2;
          offsetBottom = stepMarqueeTrack(offsetBottom, bottomSpan, speedBottom, dt);
          bottomEl.style.transform = `translate3d(${(-bottomSpan + offsetBottom).toFixed(2)}px, 0, 0) skewX(${(-smoothSkew).toFixed(2)}deg)`;
        }
      }

      if (inView) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        inView = visible;
        if (visible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "120px 0px" }
    );

    io.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      inView = false;
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const renderRibbonItems = (items: readonly string[], accentTone: "primary" | "accent") => (
    <>
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1 ? "true" : undefined}
          className="flex shrink-0 items-center gap-5 pr-5"
        >
          {items.map((item) => (
            <span
              key={`${dup}-${item}`}
              className="inline-flex items-center gap-4 whitespace-nowrap font-heading text-lg font-bold tracking-[0.06em] uppercase text-foreground/85 sm:text-2xl"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rotate-45",
                  accentTone === "primary" ? "bg-primary" : "bg-accent"
                )}
              />
            </span>
          ))}
        </div>
      ))}
    </>
  );

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={label}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={cn(
        "relative overflow-hidden border-y border-border bg-surface/65 py-5",
        className
      )}
    >
      <div className="space-y-3" data-marquee-track>
        <div className="overflow-hidden">
          <div ref={topTrackRef} className="flex w-max will-change-transform">
            {renderRibbonItems(topItems, "primary")}
          </div>
        </div>

        {bottomItems && bottomItems.length > 0 ? (
          <div className="overflow-hidden opacity-75">
            <div ref={bottomTrackRef} className="flex w-max will-change-transform">
              {renderRibbonItems(bottomItems, "accent")}
            </div>
          </div>
        ) : null}
      </div>

      {/* WCAG 2.2.2 Pause / Play control */}
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? "Play scrolling marquee" : "Pause scrolling marquee"}
        className="absolute right-4 bottom-2.5 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background/90 text-muted hover:border-primary hover:text-primary"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Pause, Play, type LucideIcon } from "lucide-react";
import { RippleButton } from "./ripple";
import { useIsReducedMotionHydrated } from "./tokens";

export interface MarqueeItem {
  label: string;
  meta?: string;
  icon?: LucideIcon;
  iconNode?: React.ReactNode;
}

export interface InfiniteMarqueeProps {
  items: readonly MarqueeItem[];
  label: string;
  direction?: "left" | "right";
  durationSeconds?: number;
  className?: string;
}

/**
 * Infinite marquee / ticker with WCAG 2.2.2 visible Pause/Play control.
 */
export function InfiniteMarquee({
  items,
  label,
  direction = "left",
  durationSeconds = 36,
  className,
}: InfiniteMarqueeProps) {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const [paused, setPaused] = useState(false);

  const renderChip = (item: MarqueeItem, key: string) => {
    const Icon = item.icon;
    return (
      <span
        key={key}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-xs text-foreground shadow-xs"
      >
        {item.iconNode ? (
          item.iconNode
        ) : Icon ? (
          <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        ) : (
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        )}
        <span className="font-semibold">{item.label}</span>
        {item.meta ? <span className="text-[11px] text-muted">{item.meta}</span> : null}
      </span>
    );
  };

  return (
    <div
      role="region"
      aria-label={label}
      className={`relative flex items-center gap-3 rounded-2xl border border-border bg-surface/75 px-3 py-2.5 backdrop-blur-xs sm:px-4 ${className ?? ""}`}
    >
      <div
        data-paused={paused || shouldReduceMotion ? "true" : "false"}
        className="marquee-viewport min-w-0 flex-1 py-0.5"
      >
        <div
          className="marquee-track"
          data-direction={direction}
          style={
            {
              "--marquee-duration": `${durationSeconds}s`,
            } as React.CSSProperties
          }
        >
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {items.map((item, idx) => renderChip(item, `a-${item.label}-${idx}`))}
          </div>
          <div
            aria-hidden="true"
            className="marquee-duplicate flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            {items.map((item, idx) => renderChip(item, `b-${item.label}-${idx}`))}
          </div>
        </div>
      </div>

      {!shouldReduceMotion ? (
        <RippleButton
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? `Play ${label}` : `Pause ${label}`}
          className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-3 py-1 font-mono text-[11px] font-semibold text-foreground hover:border-primary hover:text-primary"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3 fill-current text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Pause</span>
            </>
          )}
        </RippleButton>
      ) : null}
    </div>
  );
}

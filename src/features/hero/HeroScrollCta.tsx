"use client";

import React from "react";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";

interface HeroScrollCtaProps {
  target: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

/**
 * Scroll CTA shared by the hero copy buttons: routes through Lenis so the
 * jump lands below the floating nav, matching the rest of the page.
 */
export function HeroScrollCta({ target, variant = "primary", children }: HeroScrollCtaProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => scrollTo(target, -84)}
      className={
        variant === "primary"
          ? "group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary pl-5 pr-1.5 font-mono text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
          : "inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-primary transition-colors hover:border-primary hover:text-primary-hover"
      }
    >
      {children}
    </button>
  );
}

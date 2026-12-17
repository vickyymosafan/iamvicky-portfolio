"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { CopyEmailButton } from "@/features/contact/ContactFooterActions";

/**
 * MotionCraft Paket A — `cta-magnetic-stage` primary action controls:
 * - Zero-rerender GPU magnetic pointer pull via damped rAF spring (0KB extra motion bundle).
 * - Automatically disabled on touch devices & prefers-reduced-motion.
 */
export function MagneticCtaButtons() {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const rafRef = useRef<number>(0);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const wakeSpring = () => {
    if (rafRef.current) return;
    const step = () => {
      const el = linkRef.current;
      if (!el) {
        rafRef.current = 0;
        return;
      }
      const cur = currentRef.current;
      const tgt = targetRef.current;
      cur.x += (tgt.x - cur.x) * 0.18;
      cur.y += (tgt.y - cur.y) * 0.18;

      el.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;

      if (Math.abs(tgt.x - cur.x) > 0.08 || Math.abs(tgt.y - cur.y) > 0.08) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        cur.x = tgt.x;
        cur.y = tgt.y;
        el.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = linkRef.current?.getBoundingClientRect();
    if (!rect) return;
    targetRef.current = {
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.22,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.22,
    };
    wakeSpring();
  };

  const handleLeave = () => {
    targetRef.current = { x: 0, y: 0 };
    wakeSpring();
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
      <a
        ref={linkRef}
        href={`mailto:${PROFILE.email}`}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="cta-glow mc-chamfer-btn group inline-flex min-h-12 max-w-full cursor-pointer items-center gap-2.5 bg-primary px-6 py-3 font-chamfer text-xs font-bold tracking-[0.12em] uppercase text-primary-foreground will-change-transform hover:bg-primary-hover sm:text-sm"
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{PROFILE.email}</span>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>

      <CopyEmailButton email={PROFILE.email} />

      <a
        href={PROFILE.cvPdfPath}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-background/80 px-5 py-3 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
      >
        <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
        <span>Download CV</span>
      </a>
    </div>
  );
}

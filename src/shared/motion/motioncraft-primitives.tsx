"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { cn } from "@/shared/lib/cn";

/**
 * MotionCraft Primitive: Cubic Bezier Signal Packet Evaluator
 * Samples smooth horizontal cubic Bezier curves between draggable glass capability nodes.
 */
export function sampleCubicBezier(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  t: number
): { x: number; y: number } {
  const dx = Math.max(56, Math.abs(bx - ax) * 0.48);
  const cx1 = ax + dx;
  const cy1 = ay;
  const cx2 = bx - dx;
  const cy2 = by;
  const u = 1 - t;
  return {
    x: u * u * u * ax + 3 * u * u * t * cx1 + 3 * u * t * t * cx2 + t * t * t * bx,
    y: u * u * u * ay + 3 * u * u * t * cy1 + 3 * u * t * t * cy2 + t * t * t * by,
  };
}

/**
 * MotionCraft Primitive: 3D Spring Perspective Metal Card Tilt & Specular Sheen Coordinates
 */
export function computeCardTilt(nx: number, ny: number, maxDeg = 10) {
  const rx = -ny * maxDeg;
  const ry = nx * maxDeg;
  const gx = 50 + nx * 38;
  const gy = 50 + ny * 38;
  return { rx, ry, gx, gy };
}

/**
 * MotionCraft Primitive: Zero-Seam Modulo Dual Marquee Integrator
 */
export function stepMarqueeTrack(
  offset: number,
  span: number,
  velocity: number,
  dt: number
): number {
  const next = offset + velocity * Math.min(dt, 0.05);
  return span > 0 ? ((next % span) + span) % span : 0;
}

/**
 * MotionCraft Primitive: 400ms Width-Pinned A-Z Character Scramble Decoder
 * Prevents layout reflow jitter during hover/entrance decode animations.
 */
export function createWidthPinnedDecoder(
  el: HTMLElement,
  targetText: string,
  reducedMotion: boolean
) {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";
  let rafId = 0;
  let failsafeId = 0;

  const settle = () => {
    if (rafId) cancelAnimationFrame(rafId);
    if (failsafeId) window.clearTimeout(failsafeId);
    rafId = 0;
    failsafeId = 0;
    el.textContent = targetText;
  };

  const run = (durationMs = 380) => {
    const n = targetText.length;
    if (reducedMotion || n === 0) {
      settle();
      return;
    }
    settle();

    // Pin current width once so character width changes never cause horizontal reflow
    const naturalWidth = el.getBoundingClientRect().width;
    if (naturalWidth > 0) {
      el.style.minWidth = `${Math.ceil(naturalWidth)}px`;
    }

    const start = performance.now();
    let lastRoll = 0;
    const pool = new Array<string>(n);
    const reroll = () => {
      for (let i = 0; i < n; i++) {
        pool[i] = CHARS.charAt((Math.random() * CHARS.length) | 0);
      }
    };
    reroll();

    const step = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const frontier = p * n;
      if (now - lastRoll > 42) {
        reroll();
        lastRoll = now;
      }
      let out = "";
      for (let i = 0; i < n; i++) {
        const ch = targetText.charAt(i);
        if (i < frontier || ch === " " || ch === "·" || ch === "/") {
          out += ch;
        } else if (i < frontier + 3.6) {
          out += pool[i];
        } else {
          out += ch;
        }
      }
      el.textContent = out;
      if (p < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        settle();
      }
    };

    rafId = requestAnimationFrame(step);
    failsafeId = window.setTimeout(settle, durationMs + 420);
  };

  return { run, settle };
}

export interface DecodeTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
  triggerOnHover?: boolean;
  durationMs?: number;
  triggerKey?: string | number;
}

/**
 * Width-pinned architectural decode label (Stratum-class 400ms A-Z scramble).
 * Automatically renders static text under prefers-reduced-motion.
 */
export function DecodeText({
  text,
  className,
  triggerOnMount = false,
  triggerOnHover = true,
  durationMs = 380,
  triggerKey,
}: DecodeTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const decoderRef = useRef<ReturnType<typeof createWidthPinnedDecoder> | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const decoder = createWidthPinnedDecoder(el, text, reduced);
    decoderRef.current = decoder;

    if (triggerOnMount || triggerKey !== undefined) {
      decoder.run(durationMs);
    }

    return () => {
      decoder.settle();
      decoderRef.current = null;
    };
  }, [durationMs, text, triggerKey, triggerOnMount]);

  const handleMouseEnter = useCallback(() => {
    if (triggerOnHover) {
      decoderRef.current?.run(durationMs);
    }
  }, [durationMs, triggerOnHover]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={handleMouseEnter}
      className={cn("inline-block", className)}
    >
      {text}
    </span>
  );
}

export interface LiquidGlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "nav" | "article" | "aside";
  chamfered?: boolean;
}

/**
 * MotionCraft GPU-Safe Liquid Glass container (<=14px blur cap + 1px directional specular rim).
 */
export function LiquidGlassSurface({
  children,
  className,
  as: Tag = "div",
  chamfered = false,
}: LiquidGlassSurfaceProps) {
  return (
    <Tag
      className={cn(
        "mc-liquid-glass",
        chamfered ? "mc-chamfer-panel" : "rounded-3xl",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export interface SpecularTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxDeg?: number;
}

/**
 * MotionCraft Specular Fresnel Tilt Card:
 * Updates 3D perspective tilt + specular light glint directly on DOM style via rAF
 * (zero React state re-renders, disabled automatically on touch & reduced motion).
 */
export function SpecularTiltCard({
  children,
  className,
  maxDeg = 8,
}: SpecularTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const { rx, ry, gx, gy } = computeCardTilt(nx, ny, maxDeg);
        el.style.transform = `perspective(920px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0,0,0)`;
        if (sheenRef.current) {
          sheenRef.current.style.opacity = "1";
          sheenRef.current.style.background = `radial-gradient(280px circle at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255, 224, 166, 0.20), rgba(56, 189, 248, 0.08) 42%, transparent 72%)`;
        }
      });
    },
    [maxDeg]
  );

  const handlePointerLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const el = cardRef.current;
    if (el) {
      el.style.transform = "perspective(920px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden transition-transform duration-300 ease-out will-change-transform",
        className
      )}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-20">{children}</div>
    </div>
  );
}

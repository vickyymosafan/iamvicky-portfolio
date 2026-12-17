"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useIsReducedMotionHydrated } from "./tokens";

export interface RippleWave {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function useRipple() {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const [ripples, setRipples] = useState<RippleWave[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const t of timers) window.clearTimeout(t);
    };
  }, []);

  const spawnAt = useCallback(
    (el: HTMLElement, clientX?: number, clientY?: number) => {
      if (shouldReduceMotion) return;
      const rect = el.getBoundingClientRect();
      const x = typeof clientX === "number" ? clientX - rect.left : rect.width / 2;
      const y = typeof clientY === "number" ? clientY - rect.top : rect.height / 2;
      const size = Math.max(48, Math.ceil(Math.hypot(rect.width, rect.height) * 2.05));
      const id = ++nextIdRef.current;

      setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);
      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 620);
      timersRef.current.push(timer);
    },
    [shouldReduceMotion]
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      spawnAt(e.currentTarget, e.clientX, e.clientY);
    },
    [spawnAt]
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        spawnAt(e.currentTarget);
      }
    },
    [spawnAt]
  );

  const removeRipple = useCallback((id: number) => {
    setRipples((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { ripples, onPointerDown, onKeyDown, removeRipple };
}

export function RippleLayer({
  ripples,
  onDone,
}: {
  ripples: RippleWave[];
  onDone: (id: number) => void;
}) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {ripples.map((wave) => (
        <span
          key={wave.id}
          onAnimationEnd={() => onDone(wave.id)}
          className="ripple-wave"
          style={{
            left: `${wave.x}px`,
            top: `${wave.y}px`,
            width: `${wave.size}px`,
            height: `${wave.size}px`,
          }}
        />
      ))}
    </span>
  );
}

export type RippleButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function RippleButton({
  children,
  className,
  onPointerDown: userPointerDown,
  onKeyDown: userKeyDown,
  type = "button",
  ...rest
}: RippleButtonProps) {
  const { ripples, onPointerDown, onKeyDown, removeRipple } = useRipple();

  return (
    <button
      type={type}
      {...rest}
      onPointerDown={(e) => {
        onPointerDown(e);
        userPointerDown?.(e);
      }}
      onKeyDown={(e) => {
        onKeyDown(e);
        userKeyDown?.(e);
      }}
      className={`relative ${className ?? ""}`}
    >
      <RippleLayer ripples={ripples} onDone={removeRipple} />
      {children}
    </button>
  );
}

export type RippleLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function RippleLink({
  children,
  className,
  onPointerDown: userPointerDown,
  onKeyDown: userKeyDown,
  ...rest
}: RippleLinkProps) {
  const { ripples, onPointerDown, onKeyDown, removeRipple } = useRipple();

  return (
    <a
      {...rest}
      onPointerDown={(e) => {
        onPointerDown(e);
        userPointerDown?.(e);
      }}
      onKeyDown={(e) => {
        onKeyDown(e);
        userKeyDown?.(e);
      }}
      className={`relative ${className ?? ""}`}
    >
      <RippleLayer ripples={ripples} onDone={removeRipple} />
      {children}
    </a>
  );
}

export interface SmoothScrollLinkProps extends RippleLinkProps {
  href: string;
  scrollOffset?: number;
}

/**
 * Client anchor island that combines RippleLink with Lenis smooth scrolling,
 * allowing Server Components (Hero, Stack, Footer) to trigger smooth anchor jumps.
 */
export function SmoothScrollLink({
  href,
  scrollOffset = -80,
  onClick,
  ...rest
}: SmoothScrollLinkProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <RippleLink
      href={href}
      {...rest}
      onClick={(e) => {
        if (href.startsWith("#")) {
          e.preventDefault();
          scrollTo(href, scrollOffset);
        }
        onClick?.(e);
      }}
    />
  );
}

export interface SmoothScrollButtonProps extends RippleButtonProps {
  scrollTarget: string | number;
  scrollOffset?: number;
}

/**
 * Client button island that triggers Lenis smooth scrolling from Server Components.
 */
export function SmoothScrollButton({
  scrollTarget,
  scrollOffset = -80,
  onClick,
  ...rest
}: SmoothScrollButtonProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <RippleButton
      {...rest}
      onClick={(e) => {
        scrollTo(scrollTarget, scrollOffset);
        onClick?.(e);
      }}
    />
  );
}

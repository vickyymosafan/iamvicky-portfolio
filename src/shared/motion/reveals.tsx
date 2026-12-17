"use client";

import React from "react";
import { m } from "framer-motion";
import {
  ARCHITECTURAL_EASE,
  SPRING_PILL,
  VIEWPORT_ONCE,
  useIsReducedMotionHydrated,
} from "./tokens";

export interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Compositor-only architectural section reveal.
 * Keeps resting opacity at 1 so content is never hidden under prefers-reduced-motion.
 */
export function SectionReveal({
  children,
  className,
  delay = 0,
  y = 20,
}: SectionRevealProps) {
  return (
    <m.div
      initial={{ y, scale: 0.992 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.52, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.055,
  delayChildren = 0.03,
}: StaggerGroupProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({ children, className, y = 16 }: StaggerItemProps) {
  return (
    <m.div
      variants={{
        hidden: { y, scale: 0.988 },
        visible: {
          y: 0,
          scale: 1,
          transition: { duration: 0.44, ease: ARCHITECTURAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export interface SlidingPillProps {
  className?: string;
}

/**
 * Spring pill indicator for navigation & category filter tabs.
 * Uses pure transform/opacity animation compatible with <LazyMotion features={domAnimation} strict>.
 */
export function SlidingPill({ className }: SlidingPillProps) {
  return (
    <m.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={SPRING_PILL}
      className={className}
    />
  );
}

/**
 * Single animated SVG path wrapper for Server Components using <LazyMotion strict>.
 */
export function AnimatedSvgPath({
  d,
  stroke,
  strokeWidth = 1.8,
  strokeLinecap = "round",
  duration = 1.05,
}: {
  d: string;
  stroke: string;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt" | "square";
  duration?: number;
}) {
  return (
    <m.path
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      initial={{ pathLength: 0.15 }}
      whileInView={{ pathLength: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, ease: ARCHITECTURAL_EASE }}
    />
  );
}

export interface DividerRevealProps {
  className?: string;
}

export function DividerReveal({ className }: DividerRevealProps) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.72, ease: ARCHITECTURAL_EASE }}
      style={{ transformOrigin: "left center" }}
      className={className}
    />
  );
}

export interface KineticTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "view";
}

/**
 * Masked split-word kinetic typography reveal.
 * Keeps resting opacity at 1 and renders statically under prefers-reduced-motion.
 */
export function KineticTextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.048,
  trigger = "view",
}: KineticTextRevealProps) {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const words = text.split(" ");

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <m.span
              className="inline-block"
              initial={{ y: "105%" }}
              animate={trigger === "mount" ? { y: "0%" } : undefined}
              whileInView={trigger === "view" ? { y: "0%" } : undefined}
              viewport={trigger === "view" ? VIEWPORT_ONCE : undefined}
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: ARCHITECTURAL_EASE,
              }}
            >
              {word}
            </m.span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

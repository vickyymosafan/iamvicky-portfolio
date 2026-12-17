import "server-only";
import React from "react";
import { StudioBackdrop } from "./global";
import type {
  BackdropSlotKey,
  BackdropSlots,
  SectionBackdropProps,
  SectionBackdropVariant,
} from "./types";

export { StudioBackdrop } from "./global";
export type {
  BackdropSlotKey,
  BackdropSlots,
  SectionBackdropProps,
  SectionBackdropVariant,
} from "./types";

const STATIC_SECTION_GLOWS: Record<SectionBackdropVariant, string> = {
  hero: "radial-gradient(60% 45% at 74% 18%, rgba(245, 166, 35, 0.08) 0%, transparent 65%)",
  work: "radial-gradient(56% 42% at 18% 22%, rgba(56, 189, 248, 0.07) 0%, transparent 65%)",
  archive: "radial-gradient(52% 42% at 82% 28%, rgba(245, 166, 35, 0.06) 0%, transparent 65%)",
  workflow: "radial-gradient(58% 46% at 50% 18%, rgba(56, 189, 248, 0.08) 0%, transparent 68%)",
  experience: "radial-gradient(55% 44% at 22% 26%, rgba(245, 166, 35, 0.07) 0%, transparent 66%)",
  film: "radial-gradient(55% 44% at 78% 24%, rgba(245, 166, 35, 0.06) 0%, transparent 66%)",
  stack: "radial-gradient(60% 44% at 80% 18%, rgba(56, 189, 248, 0.07) 0%, transparent 66%)",
  contact: "radial-gradient(64% 48% at 50% 82%, rgba(245, 166, 35, 0.08) 0%, transparent 68%)",
};

/**
 * Server-side helper returning non-parallax MotionCraft backdrop slots.
 */
export function getBackdropSlots(keys: readonly BackdropSlotKey[]): BackdropSlots {
  return Object.fromEntries(
    keys.map((key) => [
      key,
      key === "global" ? <StudioBackdrop key={key} /> : <SectionBackdrop key={key} variant={key} />,
    ])
  );
}

/**
 * Zero-Parallax Ambient Section Atmospheric Tint:
 * - Static radial Solar-Obsidian depth layer with zero scroll transforms or SVG overhead.
 */
export function SectionBackdrop({ variant, className }: SectionBackdropProps) {
  return (
    <div
      aria-hidden="true"
      data-backdrop-variant={variant}
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className ?? ""}`}
      style={{ background: STATIC_SECTION_GLOWS[variant] }}
    />
  );
}

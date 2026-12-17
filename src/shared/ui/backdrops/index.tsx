import "server-only";
import React, { useId } from "react";
import { BackdropParallaxScope } from "@/shared/motion/backdrop-parallax";
import { ArchiveBackdropLayers } from "./archive";
import { ContactBackdropLayers } from "./contact";
import { ExperienceBackdropLayers } from "./experience";
import { FilmBackdropLayers } from "./film";
import { StudioBackdrop } from "./global";
import { HeroBackdropLayers } from "./hero";
import { StackBackdropLayers } from "./stack";
import type { BackdropSlotKey, BackdropSlots, SectionBackdropProps } from "./types";
import { WorkBackdropLayers } from "./work";
import { WorkflowBackdropLayers } from "./workflow";

export { StudioBackdrop } from "./global";
export type {
  BackdropSlotKey,
  BackdropSlots,
  SectionBackdropProps,
  SectionBackdropVariant,
} from "./types";

function useSafeId(): string {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * Server-side helper: pre-renders backdrops so Client Component sections can
 * receive them as `backdrops` slot props without bundling the SVG geometry.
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
 * Per-Section Multi-Layer Parallax Technical Blueprint Backdrop:
 * - Distinct 3-layer (background / midground / accent) engineering topology per variant.
 * - Mounted across all 8 sections on `/` and all 7 sections on `/projects/*`.
 */
export function SectionBackdrop({ variant, className }: SectionBackdropProps) {
  const uid = useSafeId();

  return (
    <BackdropParallaxScope
      mode="section"
      data-backdrop-variant={variant}
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className ?? ""}`}
    >
      {variant === "hero" ? <HeroBackdropLayers uid={uid} /> : null}
      {variant === "work" ? <WorkBackdropLayers uid={uid} /> : null}
      {variant === "archive" ? <ArchiveBackdropLayers uid={uid} /> : null}
      {variant === "workflow" ? <WorkflowBackdropLayers uid={uid} /> : null}
      {variant === "experience" ? <ExperienceBackdropLayers uid={uid} /> : null}
      {variant === "film" ? <FilmBackdropLayers uid={uid} /> : null}
      {variant === "stack" ? <StackBackdropLayers uid={uid} /> : null}
      {variant === "contact" ? <ContactBackdropLayers uid={uid} /> : null}
    </BackdropParallaxScope>
  );
}

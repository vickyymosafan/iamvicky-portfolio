import type React from "react";

export type SectionBackdropVariant =
  | "hero"
  | "work"
  | "archive"
  | "workflow"
  | "experience"
  | "film"
  | "stack"
  | "contact";

export type BackdropSlotKey = SectionBackdropVariant | "global";
export type BackdropSlots = Partial<Record<BackdropSlotKey, React.ReactNode>>;

export interface SectionBackdropProps {
  variant: SectionBackdropVariant;
  className?: string;
}

export interface VariantLayerProps {
  uid: string;
}

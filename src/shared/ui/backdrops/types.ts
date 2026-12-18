export type SectionBackdropVariant =
  | "hero"
  | "work"
  | "archive"
  | "workflow"
  | "experience"
  | "film"
  | "stack"
  | "contact";

export interface SectionBackdropProps {
  variant: SectionBackdropVariant;
  className?: string;
}

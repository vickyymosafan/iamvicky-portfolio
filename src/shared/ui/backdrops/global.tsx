import "server-only";
import React from "react";
import { MagneticVectorBackdrop } from "@/shared/motion/magnetic-vector-backdrop";

/**
 * Global Zero-Parallax MotionCraft Backdrop (`magnetic-dot-matrix-field`):
 * - Server Component wrapper preserving Clean Architecture `server-only` boundary.
 * - Replaces legacy multi-layer parallax SVG blueprint HUD with a stationary precision
 *   magnetic compass vector field.
 */
export function StudioBackdrop() {
  return <MagneticVectorBackdrop />;
}

"use client";

import React, { useEffect, useRef } from "react";

interface VectorNeedle {
  baseX: number;
  baseY: number;
  angle: number;
  offsetX: number;
  offsetY: number;
  glow: number;
}

/**
 * MotionCraft MCP `magnetic-dot-matrix-field` (Zero-Parallax Precision Backdrop):
 * - Stationary full-viewport compass vector grid reacting smoothly (`Math.atan2` + radial repulsion)
 *   to pointer proximity in Solar Obsidian Amber (#f5a623) and Telemetry Cyan (#38bdf8).
 * - Zero scroll parallax, strict DPR <= 1.5 cap, 0% idle CPU sleep when needles settle,
 *   static single-frame fallback on touch & prefers-reduced-motion, and clean unmount teardown.
 */
export function MagneticVectorBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const interactive = !prefersReduced && finePointer;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let needles: VectorNeedle[] = [];
    let pointerActive = false;
    let pointerX = -9999;
    let pointerY = -9999;

    const MAGNETIC_RADIUS = 215;
    const NEEDLE_HALF_LEN = 4.5;
    const REST_ANGLE = -Math.PI * 0.25; // crisp 45-degree architectural datum angle

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = width < 640 ? 54 : 46;
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;
      const offsetX = (width - (cols - 1) * step) * 0.5;
      const offsetY = (height - (rows - 1) * step) * 0.5;

      const next: VectorNeedle[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          next.push({
            baseX: offsetX + c * step,
            baseY: offsetY + r * step,
            angle: REST_ANGLE,
            offsetX: 0,
            offsetY: 0,
            glow: 0,
          });
        }
      }
      needles = next;
    };

    const drawFrame = (): boolean => {
      ctx.clearRect(0, 0, width, height);
      let stillAnimating = false;

      for (let i = 0; i < needles.length; i++) {
        const n = needles[i];
        let targetAngle = REST_ANGLE;
        let targetOx = 0;
        let targetOy = 0;
        let targetGlow = 0;

        if (interactive && pointerActive) {
          const dx = pointerX - n.baseX;
          const dy = pointerY - n.baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < MAGNETIC_RADIUS) {
            const influence = 1 - dist / MAGNETIC_RADIUS;
            const eased = influence * influence * (3 - 2 * influence);
            targetAngle = Math.atan2(dy, dx);
            const invDist = dist > 0.001 ? 1 / dist : 0;
            // Subtle magnetic repulsion radially outward
            targetOx = -dx * invDist * eased * 6.5;
            targetOy = -dy * invDist * eased * 6.5;
            targetGlow = eased;
          }
        }

        if (interactive) {
          // Shortest angular delta interpolation
          let diff = targetAngle - n.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;

          n.angle += diff * 0.16;
          n.offsetX += (targetOx - n.offsetX) * 0.16;
          n.offsetY += (targetOy - n.offsetY) * 0.16;
          n.glow += (targetGlow - n.glow) * 0.14;

          if (
            Math.abs(diff) > 0.004 ||
            Math.abs(targetOx - n.offsetX) > 0.04 ||
            Math.abs(targetOy - n.offsetY) > 0.04 ||
            Math.abs(targetGlow - n.glow) > 0.004
          ) {
            stillAnimating = true;
          }
        }

        const cx = n.baseX + n.offsetX;
        const cy = n.baseY + n.offsetY;
        const halfLen = NEEDLE_HALF_LEN + n.glow * 3.2;
        const cos = Math.cos(n.angle);
        const sin = Math.sin(n.angle);

        ctx.beginPath();
        ctx.moveTo(cx - cos * halfLen, cy - sin * halfLen);
        ctx.lineTo(cx + cos * halfLen, cy + sin * halfLen);

        if (n.glow > 0.05) {
          // Blend neutral hairline -> Solar Amber (#f5a623) near core / Telemetry Cyan (#38bdf8) on outer ring
          const alpha = 0.09 + n.glow * 0.42;
          ctx.strokeStyle =
            n.glow > 0.45
              ? `rgba(245, 166, 35, ${alpha.toFixed(3)})`
              : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1 + n.glow * 0.55;
        } else {
          ctx.strokeStyle = "rgba(245, 246, 248, 0.075)";
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      return stillAnimating;
    };

    const tick = () => {
      rafId = 0;
      if (document.hidden) return;
      const keepGoing = drawFrame();
      if (keepGoing) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      pointerActive = true;
      pointerX = e.clientX;
      pointerY = e.clientY;
      wake();
    };

    const onPointerLeave = () => {
      if (!interactive) return;
      pointerActive = false;
      wake();
    };

    const onResize = () => {
      buildGrid();
      drawFrame();
    };

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && interactive) {
        wake();
      }
    };

    buildGrid();
    drawFrame();

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (interactive) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseleave", onPointerLeave);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle static Solar-Obsidian radial atmospheric depth (zero parallax) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 48% at 18% 12%, rgba(245, 166, 35, 0.055) 0%, transparent 64%), radial-gradient(54% 46% at 84% 72%, rgba(56, 189, 248, 0.05) 0%, transparent 66%)",
        }}
      />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

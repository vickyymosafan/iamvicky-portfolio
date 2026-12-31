"use client";

import { useEffect, useRef } from "react";

interface PreloaderAtmosphereProps {
  /** 0 → 1 portal push progress; drives parallax + wind speed. */
  progress: number;
  /** When false the loop parks itself (reduced motion / unmounted). */
  active?: boolean;
}

interface Particle {
  x: number;
  y: number;
  z: number; // depth 0.2 (far) .. 1 (near) → size, speed, blur
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

/**
 * Weather + dust particle field for the preloader portal.
 * Three depth bands: far motes (tiny, slow, soft), mid dust (drifting up),
 * near rain streaks (fast, elongated, motion-blurred by low alpha).
 * Compositor-friendly: one canvas, no per-frame allocation, paused offscreen.
 */
export function PreloaderAtmosphere({ progress, active = true }: PreloaderAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress);
  const activeRef = useRef(active);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    let raf = 0;
    let running = true;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];

    const seed = () => {
      const count = Math.round(Math.min(190, Math.max(70, (width * height) / 12000)));
      particles = Array.from({ length: count }, () => {
        const z = Math.pow(Math.random(), 1.7) * 0.8 + 0.2;
        const rain = z > 0.72;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          vx: (Math.random() - 0.5) * 0.22 * z,
          vy: (rain ? 2.6 : 0.22) * z + Math.random() * 0.4,
          len: rain ? 10 + z * 26 : 1.2 + z * 2.2,
          alpha: rain ? 0.1 + z * 0.2 : 0.08 + z * 0.22,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!running || !visible) return;

      ctx.clearRect(0, 0, width, height);

      const p = progressRef.current;
      const push = 1 + p * 1.9; // portal push accelerates weather inward
      const pull = 1 - p * 0.35; // vignette tightens as we enter

      for (const particle of particles) {
        if (motionOk) {
          particle.x += particle.vx * push;
          particle.y += particle.vy * push;
          if (particle.y > height + 40) {
            particle.y = -40;
            particle.x = Math.random() * width;
          }
          if (particle.x < -30) particle.x = width + 30;
          if (particle.x > width + 30) particle.x = -30;
        }

        const streak = particle.len * (0.4 + p * 1.4);
        const cx = width * 0.5;
        const cy = height * 0.5;
        const dx = particle.x - cx;
        const dy = particle.y - cy;
        const ox = dx * (1 - p * 0.16);
        const oy = dy * (1 - p * 0.16);

        ctx.globalAlpha = particle.alpha * pull;
        ctx.strokeStyle = particle.z > 0.72 ? "rgba(200, 241, 105, 0.9)" : "rgba(214, 236, 226, 0.9)";
        ctx.lineWidth = particle.z > 0.72 ? Math.max(0.6, particle.z * 1.1) : Math.max(0.5, particle.z * 1.6);
        ctx.beginPath();
        ctx.moveTo(cx + ox, cy + oy);
        ctx.lineTo(cx + ox - particle.vx * streak, cy + oy - particle.vy * streak * 0.6);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    draw();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="preloader-atmosphere"
    />
  );
}

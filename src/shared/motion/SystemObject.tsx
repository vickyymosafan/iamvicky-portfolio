"use client";

import React, { useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { useIsReducedMotionHydrated } from "./tokens";
import { getSystemObjectMode, type SystemObjectMode } from "./system-object";

interface SystemObjectProps {
  activeChapter?: number;
  interactive?: boolean;
  className?: string;
}

const NODES = [
  { x: 18, y: 30, label: "Masalah", color: "var(--accent)" },
  { x: 38, y: 66, label: "Fondasi", color: "var(--primary)" },
  { x: 55, y: 28, label: "AI", color: "var(--accent)" },
  { x: 72, y: 64, label: "Produk", color: "var(--primary)" },
  { x: 84, y: 31, label: "Rilis", color: "var(--warm)" },
] as const;

export function SystemObject({ activeChapter = 0, interactive = true, className = "" }: SystemObjectProps) {
  const reducedMotion = useIsReducedMotionHydrated();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<SystemObjectMode>("static");
  const [visible, setVisible] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMode = () => {
      const coarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
      setMode(getSystemObjectMode({ reducedMotion, coarsePointer, viewportWidth: window.innerWidth }));
    };
    updateMode();
    window.addEventListener("resize", updateMode, { passive: true });
    return () => window.removeEventListener("resize", updateMode);
  }, [reducedMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || mode === "static" || !visible) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - bounds.top) / bounds.height - 0.5) * -7,
      y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 9,
    });
  };

  return (
    <div
      ref={stageRef}
      className={`system-object-stage relative aspect-square w-full max-w-[620px] ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      role="img"
      aria-label="Objek sistem modular yang menggambarkan alur produk, data, dan verifikasi."
    >
      <m.div
        className="absolute inset-[10%] rounded-[38%] border border-primary/25 bg-primary/[0.035]"
        animate={mode === "full" && visible ? { rotate: [0, 5, -4, 0], scale: [1, 1.02, 0.99, 1] } : { rotate: 0, scale: 1 }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{ rotateX: tilt.x, rotateY: tilt.y, transformPerspective: 900 }}
        aria-hidden="true"
      />
      <m.div
        className="absolute inset-[20%] rounded-full border border-accent/30"
        animate={mode === "full" && visible ? { rotate: [0, -360] } : { rotate: 0 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      />
      <div className="absolute inset-[31%] rounded-[30%] border border-primary/40 bg-surface/80 shadow-[0_0_80px_-20px_var(--primary-glow)]" aria-hidden="true">
        <div className="absolute inset-3 rounded-[24%] border border-dashed border-border-strong/70" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-3 w-3 rounded-full bg-primary shadow-[0_0_22px_var(--primary)]" />
        </div>
        <div className="absolute bottom-4 left-0 right-0 text-center font-mono text-[9px] tracking-[0.25em] text-muted">VERIFIED</div>
      </div>

      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M18 30 L38 66 L55 28 L72 64 L84 31" fill="none" stroke="rgba(125,211,252,.35)" strokeWidth=".35" strokeDasharray="1.6 1.8" />
        <path d="M18 30 L55 28 L84 31" fill="none" stroke="rgba(200,241,105,.25)" strokeWidth=".3" />
      </svg>

      {NODES.map((node, index) => {
        const isActive = index <= activeChapter || (activeChapter === 0 && index === 0);
        return (
          <m.div
            key={node.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            animate={mode === "full" && visible && isActive ? { y: [0, -5, 0] } : { y: 0 }}
            transition={{ duration: 3.2 + index * 0.25, repeat: Infinity, ease: "easeInOut", delay: index * 0.14 }}
            aria-hidden="true"
          >
            <span className="block h-4 w-4 rounded-full border-2 border-background" style={{ backgroundColor: node.color, boxShadow: isActive ? `0 0 18px ${node.color}` : "none", opacity: isActive ? 1 : 0.5 }} />
            <span className="absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-muted">{node.label}</span>
          </m.div>
        );
      })}
      <div className="absolute bottom-[7%] left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-[9px] tracking-[0.14em] text-muted" aria-hidden="true">
        SYSTEMS / IN MOTION
      </div>
    </div>
  );
}

"use client";

import gsap from "gsap";
import { VO_BEATS } from "@/content/vo-beats";
import { STAGE_H, STAGE_W, TOTAL_DURATION, formatClock } from "./constants";

export interface BuildTimelineParams {
  stage: HTMLDivElement;
  world: HTMLDivElement;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  clockRef: React.RefObject<HTMLSpanElement | null>;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  lastWholeSecRef: React.MutableRefObject<number>;
  lastBeatIdxRef: React.MutableRefObject<number>;
  onBeatChange: (idx: number) => void;
  onComplete: () => void;
}

/**
 * Builds the GPU-composited 6-chapter GSAP master timeline with zero React state
 * updates per animation frame (HUD progress rail & clock mutate DOM refs directly).
 */
export function buildExplainerTimeline({
  stage,
  world,
  progressBarRef,
  clockRef,
  audioRef,
  lastWholeSecRef,
  lastBeatIdxRef,
  onBeatChange,
  onComplete,
}: BuildTimelineParams): gsap.core.Timeline {
  gsap.config({ force3D: true, autoSleep: 60, nullTargetWarn: false });
  gsap.ticker.lagSmoothing(500, 33);

  const q = (sel: string) => stage.querySelector<HTMLElement | SVGElement>(sel);
  const qa = (sel: string) => Array.from(stage.querySelectorAll<HTMLElement | SVGElement>(sel));

  const orbitRingEl = q("#bm-bg-orbit");
  const mcpNumEl = q("#bm-mcp-count");
  const testsEl = q("#bm-tests-val");
  const packetEl = q("#bm-packet-val");

  const CAM = { s: 1, fx: STAGE_W / 2, fy: STAGE_H / 2 };

  const applyCam = (t: number) => {
    const breath = 1 + 0.006 * Math.sin(t * 0.85);
    const s = CAM.s * breath;
    let tx = STAGE_W / 2 - CAM.fx * s;
    let ty = STAGE_H / 2 - CAM.fy * s;
    tx = Math.min(0, Math.max(STAGE_W - STAGE_W * s, tx));
    ty = Math.min(0, Math.max(STAGE_H - STAGE_H * s, ty));
    world.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;

    if (orbitRingEl) {
      orbitRingEl.style.transform = `rotate3d(0, 0, 1, ${(t * 5.0).toFixed(2)}deg)`;
    }
  };

  const syncHudRefs = (t: number) => {
    if (progressBarRef.current) {
      const ratio = Math.min(1, Math.max(0, t / TOTAL_DURATION));
      progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    const wholeSec = Math.floor(t);
    if (wholeSec !== lastWholeSecRef.current) {
      lastWholeSecRef.current = wholeSec;
      if (clockRef.current) {
        clockRef.current.textContent = `${formatClock(t)} / ${formatClock(TOTAL_DURATION)}`;
      }
    }
  };

  const tl = gsap.timeline({
    paused: true,
    onUpdate: () => {
      const t = tl.time();
      applyCam(t);
      syncHudRefs(t);

      const idx = VO_BEATS.findIndex((b) => t >= b.start && t < b.end);
      if (idx !== -1 && idx !== lastBeatIdxRef.current) {
        lastBeatIdxRef.current = idx;
        onBeatChange(idx);
      }

      const audio = audioRef.current;
      if (audio && !audio.paused && !tl.paused()) {
        if (Math.abs(audio.currentTime - t) > 0.24) {
          audio.currentTime = t;
        }
      }
    },
    onComplete,
  });

  const shot = (at: number, dur: number, s: number, fx: number, fy: number, ease = "power2.inOut") => {
    tl.to(CAM, { s, fx, fy, duration: dur, ease }, at);
  };

  tl.set(CAM, { s: 1.05, fx: 480, fy: 270 }, 0);
  tl.set(["#bm-v2", "#bm-v3", "#bm-v4", "#bm-v5", "#bm-v6"], { autoAlpha: 0, display: "none" }, 0);
  tl.set("#bm-v1", { display: "flex", autoAlpha: 1 }, 0);
  tl.set("#bm-wipe", { scaleX: 0, transformOrigin: "0% 50%" }, 0);

  // VIEW 1 (0.00s – 7.76s): HOOK — AI-AUGMENTED ENGINEERING CORE
  shot(0, 1.35, 1.0, 480, 270, "power3.out");
  tl.fromTo("#bm-v1-kicker", { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.65, ease: "power4.out" }, 0.12);
  tl.fromTo("#bm-v1-title-1", { opacity: 0, y: 76, scaleY: 1.18 }, { opacity: 1, y: 0, scaleY: 1, duration: 0.78, ease: "power4.out" }, 0.42);
  tl.fromTo("#bm-v1-title-2", { opacity: 0, x: -72, skewX: -8, scaleX: 1.08 }, { opacity: 1, x: 0, skewX: 0, scaleX: 1, duration: 0.78, ease: "power4.out" }, 1.75);
  tl.fromTo("#bm-v1-box-stroke", { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.85, ease: "power3.out" }, 1.86);
  tl.fromTo("#bm-v1-rail", { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.95, ease: "power3.out" }, 3.3);
  tl.fromTo(qa("#bm-v1-nodes .bm-pill"), { opacity: 0, y: 32, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.14, ease: "back.out(1.6)" }, 3.95);
  shot(4.8, 2.5, 1.08, 490, 278, "sine.inOut");

  // Shutter Wipe (Obsidian -> Warm Blueprint Ivory) at 7.38s
  tl.set("#bm-wipe", { transformOrigin: "0% 50%", scaleX: 0, backgroundColor: "#f5a623" }, 7.38);
  tl.to("#bm-wipe", { scaleX: 1, duration: 0.34, ease: "power3.in" }, 7.38);
  tl.set("#bm-v1", { autoAlpha: 0, display: "none" }, 7.73);
  tl.set("#bm-v2", { display: "block", autoAlpha: 1 }, 7.73);
  tl.set(CAM, { s: 1.22, fx: 310, fy: 230 }, 7.73);
  tl.set("#bm-wipe", { transformOrigin: "100% 50%" }, 7.74);
  tl.to("#bm-wipe", { scaleX: 0, duration: 0.4, ease: "power3.out" }, 7.74);

  // VIEW 2 (7.76s – 22.64s): DETERMINISTIC PRDs · BUILDFLOW ERP · 21 AGENT SKILLS
  shot(7.76, 1.25, 1.14, 310, 240, "power2.out");
  tl.fromTo("#bm-v2-head", { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 0.7, ease: "power4.out" }, 7.85);
  tl.fromTo(qa("#bm-v2-blueprint path, #bm-v2-blueprint rect"), { strokeDashoffset: 900, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 1.05, stagger: 0.14, ease: "power2.out" }, 9.2);
  tl.fromTo(qa("#bm-v2-locks .bm-lock"), { opacity: 0, scale: 0.8, y: 28 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, stagger: 0.45, ease: "back.out(1.7)" }, 12.3);
  shot(17.6, 1.4, 1.14, 670, 280, "power2.inOut");
  tl.fromTo("#bm-v2-skills-panel", { opacity: 0, x: 84 }, { opacity: 1, x: 0, duration: 0.72, ease: "power4.out" }, 18.1);
  tl.fromTo(qa("#bm-v2-skill-chips .bm-chip"), { opacity: 0, scale: 0.76 }, { opacity: 1, scale: 1, duration: 0.34, stagger: 0.08, ease: "back.out(1.7)" }, 18.9);
  shot(20.6, 1.25, 1.0, 480, 270, "power2.inOut");

  // Push-Through into Multi-Agent Orchestration (23.2s -> 23.67s)
  shot(23.2, 0.46, 2.0, 480, 270, "power2.in");
  tl.to("#bm-v2", { autoAlpha: 0, duration: 0.2 }, 23.46);
  tl.set("#bm-v2", { display: "none" }, 23.67);
  tl.set("#bm-v3", { display: "block", autoAlpha: 1 }, 23.66);
  tl.set(CAM, { s: 1.38, fx: 480, fy: 270 }, 23.66);
  shot(23.67, 0.92, 1.0, 480, 270, "power3.out");

  // VIEW 3 (23.67s – 40.12s): 5 MCP HOSTS · CRAFTRIG DETERMINISTIC CONTROL LAYER
  tl.fromTo("#bm-v3-claude", { opacity: 0, x: -100, rotateY: -20 }, { opacity: 1, x: 0, rotateY: 0, duration: 0.78, ease: "power4.out" }, 23.67);
  tl.fromTo("#bm-v3-antigravity", { opacity: 0, x: 100, rotateY: 20 }, { opacity: 1, x: 0, rotateY: 0, duration: 0.78, ease: "power4.out" }, 24.95);
  tl.fromTo(qa("#bm-v3-conduits path"), { strokeDashoffset: 680 }, { strokeDashoffset: 0, duration: 1.15, stagger: 0.2, ease: "power2.out" }, 26.8);
  shot(29.8, 1.15, 1.12, 480, 340, "power2.inOut");
  tl.fromTo("#bm-v3-mcp-core", { opacity: 0, y: 72, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power4.out" }, 30.15);

  const mcpCounter = { v: 0 };
  let lastMcpInt = -1;
  tl.to(
    mcpCounter,
    {
      v: 40,
      duration: 1.35,
      ease: "power2.out",
      onUpdate: () => {
        const val = Math.round(mcpCounter.v);
        if (val !== lastMcpInt && mcpNumEl) {
          lastMcpInt = val;
          mcpNumEl.textContent = `${val}`;
        }
      },
    },
    30.9
  );
  tl.fromTo(qa("#bm-v3-gates .bm-gate"), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.52, stagger: 0.52, ease: "power3.out" }, 34.9);
  shot(37.9, 1.4, 1.0, 480, 270, "power2.inOut");

  // Directional Whip-Pan (View 3 -> View 4)
  tl.to("#bm-v3", { x: -160, skewX: -6, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 39.8);
  tl.set("#bm-v3", { display: "none" }, 40.11);
  tl.set("#bm-v4", { display: "block", autoAlpha: 1, x: 160, skewX: 6 }, 40.11);
  tl.to("#bm-v4", { x: 0, skewX: 0, duration: 0.48, ease: "power3.out" }, 40.11);

  // VIEW 4 (40.12s – 55.86s): ZERO-CONFLICT FILE I/O & SHA-256 SYNC GUARD
  tl.fromTo("#bm-v4-head", { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 0.65, ease: "power4.out" }, 40.25);
  tl.fromTo("#bm-v4-ownership", { opacity: 0, x: -84 }, { opacity: 1, x: 0, duration: 0.68, ease: "power4.out" }, 42.4);
  tl.fromTo("#bm-v4-atomic", { opacity: 0, x: -84 }, { opacity: 1, x: 0, duration: 0.68, ease: "power4.out" }, 43.8);
  tl.fromTo(qa("#bm-v4-sync-paths path"), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.95, stagger: 0.14, ease: "power2.out" }, 45.4);
  tl.fromTo("#bm-v4-sha", { opacity: 0, scale: 0.78 }, { opacity: 1, scale: 1, duration: 0.65, ease: "back.out(1.6)" }, 46.0);

  shot(47.4, 1.05, 1.15, 670, 240, "power2.inOut");
  tl.fromTo("#bm-v4-metrics", { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 47.7);

  const testsObj = { v: 0 };
  tl.to(
    testsObj,
    {
      v: 88,
      duration: 1.45,
      ease: "power2.out",
      onUpdate: () => {
        if (testsEl) testsEl.textContent = `${Math.round(testsObj.v)}/88`;
      },
    },
    48.1
  );

  const packetObj = { v: 18000 };
  tl.to(
    packetObj,
    {
      v: 2500,
      duration: 1.35,
      ease: "power3.out",
      onUpdate: () => {
        if (packetEl) packetEl.textContent = `≤${Math.round(packetObj.v)}t`;
      },
    },
    51.4
  );
  tl.fromTo("#bm-packet-bar", { scaleX: 1, transformOrigin: "0% 50%" }, { scaleX: 0.18, duration: 1.35, ease: "power3.out" }, 51.4);

  shot(53.4, 0.95, 1.0, 480, 270, "power2.inOut");
  tl.fromTo("#bm-v4-audit", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 53.8);

  // Shutter Wipe (View 4 -> View 5 Full-Stack Matrix)
  tl.set("#bm-wipe", { transformOrigin: "0% 50%", scaleX: 0, backgroundColor: "#38bdf8" }, 55.52);
  tl.to("#bm-wipe", { scaleX: 1, duration: 0.3, ease: "power3.in" }, 55.52);
  tl.set("#bm-v4", { autoAlpha: 0, display: "none" }, 55.84);
  tl.set("#bm-v5", { display: "block", autoAlpha: 1 }, 55.84);
  tl.set(CAM, { s: 1.14, fx: 270, fy: 210 }, 55.84);
  tl.set("#bm-wipe", { transformOrigin: "100% 50%" }, 55.86);
  tl.to("#bm-wipe", { scaleX: 0, duration: 0.36, ease: "power3.out" }, 55.86);

  // VIEW 5 (55.86s – 78.89s): FULL-STACK PRODUCTION MATRIX
  tl.fromTo("#bm-stack-fe", { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.68, ease: "power4.out" }, 56.7);
  shot(63.2, 1.15, 1.14, 690, 210, "power2.inOut");
  tl.fromTo("#bm-stack-be", { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.68, ease: "power4.out" }, 63.8);
  shot(66.8, 1.15, 1.14, 270, 380, "power2.inOut");
  tl.fromTo("#bm-stack-db", { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.68, ease: "power4.out" }, 67.3);
  shot(73.2, 1.15, 1.14, 690, 380, "power2.inOut");
  tl.fromTo("#bm-stack-lang", { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.68, ease: "power4.out" }, 73.7);
  shot(76.8, 1.35, 1.0, 480, 270, "power2.inOut");

  // Push-Through into Verification & Global Edge Ship
  tl.to("#bm-v5", { scale: 0.92, autoAlpha: 0, duration: 0.32, ease: "power2.in" }, 78.55);
  tl.set("#bm-v5", { display: "none" }, 78.88);
  tl.set("#bm-v6", { display: "block", autoAlpha: 1, scale: 1.08 }, 78.88);
  tl.to("#bm-v6", { scale: 1, duration: 0.6, ease: "power3.out" }, 78.88);

  // VIEW 6 (78.89s – 97.59s): ZERO-TOKEN 13-VP PLAYWRIGHT QA & GRAND FINALE
  tl.fromTo("#bm-v6-tests", { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 0.65, ease: "power4.out" }, 79.2);
  tl.fromTo(qa("#bm-v6-viewports .bm-vp"), { opacity: 0.15, scale: 0.82 }, { opacity: 1, scale: 1, duration: 0.24, stagger: 0.11, ease: "back.out(1.7)" }, 81.8);
  tl.fromTo("#bm-v6-deploy", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, 88.0);
  tl.fromTo("#bm-v6-finale", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" }, 92.2);
  shot(92.4, 4.6, 1.06, 480, 280, "sine.inOut");
  tl.to({}, { duration: 0.01 }, TOTAL_DURATION);

  tl.pause(5.2, true);
  applyCam(5.2);
  syncHudRefs(5.2);

  return tl;
}

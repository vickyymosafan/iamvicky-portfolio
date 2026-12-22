"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  FileCode2,
  GitBranch,
  Move,
  Pause,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { AI_WORKFLOW_STAGES } from "@/content/workflow";
import { HOME_COPY } from "@/content";
import { DecodeText, sampleCubicBezier } from "@/shared/motion/motioncraft-primitives";

type TopologyId = "craftrig" | "rag" | "outbox";

type InspectorMode = "timeline" | "console" | "artifact";

/** One Indonesian narrative sentence per topology preset (stage-header story mode). */
const TOPOLOGY_NARRATIVES: Record<TopologyId, string> = {
  craftrig:
    "Blueprint yang sudah dilint dikompilasi menjadi DAG Kahn deterministik: setiap tahap punya skill, batas token, dan bukti yang bisa diaudit ulang.",
  rag:
    "pgvector dan BM25 digabung lewat wRRF dengan jalur cepat Redis, lalu loop Self-Critic menolak jawaban yang belum lolos bukti.",
  outbox:
    "Perubahan ledger dikirim lewat Outbox BullMQ dengan idempotensi, sehingga double-entry tetap konsisten sampai ke QA akhir.",
};

interface TimelineMoment {
  label: string;
  content: string;
}

/** Evidence timeline moments derived only from existing stage data (no invented facts). */
function buildEvidenceMoments(stage: (typeof AI_WORKFLOW_STAGES)[number]): TimelineMoment[] {
  return [
    { label: "Masuk", content: stage.readableFlow.input },
    { label: "Proses", content: stage.readableFlow.process },
    { label: "Tools", content: stage.tools.join(" · ") },
    { label: "Terverifikasi", content: stage.readableFlow.verified },
    { label: "Bukti keluaran", content: stage.statusLine },
  ];
}

interface NodePoint {
  x: number; // normalized 0..1 inside stage
  y: number; // normalized 0..1 inside stage
}

const TOPOLOGY_PRESETS: Record<
  TopologyId,
  {
    label: string;
    subtitle: string;
    packetColor: string;
    edgeColor: string;
    positions: readonly NodePoint[];
    edges: readonly [number, number][];
  }
> = {
  craftrig: {
    label: "CRAFTRIG DAG",
     subtitle: "Pipeline jalur kritis Kahn · 40 tools MCP · 88/88 tes",
     packetColor: "#C8F169",
     edgeColor: "rgba(200, 241, 105, 0.34)",
    positions: [
      { x: 0.14, y: 0.24 },
      { x: 0.33, y: 0.74 },
      { x: 0.50, y: 0.24 },
      { x: 0.67, y: 0.74 },
      { x: 0.86, y: 0.24 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [1, 3],
      [3, 4],
      [2, 4],
    ],
  },
  rag: {
    label: "HYBRID RAG",
     subtitle: "pgvector + BM25 wRRF + jalur cepat Redis 694ms + loop Self-Critic",
     packetColor: "#7DD3FC",
     edgeColor: "rgba(125, 211, 252, 0.34)",
    positions: [
      { x: 0.14, y: 0.50 },
      { x: 0.38, y: 0.22 },
      { x: 0.38, y: 0.78 },
      { x: 0.63, y: 0.50 },
      { x: 0.86, y: 0.24 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
  },
  outbox: {
    label: "ERP OUTBOX",
     subtitle: "NestJS CQRS → Redis 7 BullMQ Outbox → ledger double-entry dan QA",
     packetColor: "#FF8A72",
     edgeColor: "rgba(255, 138, 114, 0.34)",
    positions: [
      { x: 0.14, y: 0.22 },
      { x: 0.33, y: 0.76 },
      { x: 0.50, y: 0.48 },
      { x: 0.68, y: 0.76 },
      { x: 0.86, y: 0.22 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 3],
      [3, 4],
      [2, 4],
    ],
  },
};

/**
 * MotionCraft Paket A Chapter 04 — `interactive-node-constellation`:
 * - Desktop & tablet (`>= 640px`): draggable translucent glass capability nodes linked by glowing
 *   Canvas 2D cubic Bezier signal packets with guaranteed non-overlapping node spacing and an
 *   isolated header status strip above the canvas.
 * - Mobile (`< 640px`): clean touch-friendly 5-step vertical interactive pipeline (zero overlap).
 * - Topology presets, WCAG 2.2.2 Pause/Play toggle, offscreen pause, DPR cap <= 1.5, and live telemetry.
 */
export function AiWorkflowSection() {
  const [topology, setTopology] = useState<TopologyId>("craftrig");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [inspectorTab, setInspectorTab] = useState<InspectorMode>("timeline");
  const [paused, setPaused] = useState(false);
  const [positions, setPositions] = useState<NodePoint[]>(() => [
    ...TOPOLOGY_PRESETS.craftrig.positions,
  ]);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const positionsRef = useRef<NodePoint[]>(positions);
  const topologyRef = useRef<TopologyId>(topology);
  const selectedRef = useRef<number>(selectedIdx);
  const pausedRef = useRef<boolean>(paused);
  const dragStateRef = useRef<{
    idx: number;
    pointerId: number;
  } | null>(null);

  useEffect(() => {
    positionsRef.current = positions;
  }, [positions]);

  useEffect(() => {
    topologyRef.current = topology;
  }, [topology]);

  useEffect(() => {
    selectedRef.current = selectedIdx;
  }, [selectedIdx]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const handleSelectTopology = useCallback((next: TopologyId) => {
    setTopology(next);
    setPositions([...TOPOLOGY_PRESETS[next].positions]);
  }, []);

  const handleResetLayout = useCallback(() => {
    setPositions([...TOPOLOGY_PRESETS[topology].positions]);
  }, [topology]);

  // 60fps Offscreen-Paused DPR-Capped (<=1.5) Canvas 2D Cubic Bezier Signal Engine
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = false;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let phase = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (width < 10 || height < 10) {
        rafId = 0;
        return;
      }

      if (!prefersReduced && !pausedRef.current) {
        phase = (phase + dt * 0.42) % 1;
      }

      const preset = TOPOLOGY_PRESETS[topologyRef.current];
      const pts = positionsRef.current;
      const activeNode = selectedRef.current;

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural coordinate dot matrix inside constellation canvas
      ctx.fillStyle = "rgba(247, 246, 239, 0.08)";
      const gridStep = 36;
      for (let gx = 18; gx < width; gx += gridStep) {
        for (let gy = 18; gy < height; gy += gridStep) {
          ctx.fillRect(gx, gy, 1.2, 1.2);
        }
      }

      // Draw cubic Bezier edges + glowing signal packets
      preset.edges.forEach(([fromIdx, toIdx], edgeIdx) => {
        const a = pts[fromIdx];
        const b = pts[toIdx];
        if (!a || !b) return;

        const ax = a.x * width;
        const ay = a.y * height;
        const bx = b.x * width;
        const by = b.y * height;
        const dx = Math.max(56, Math.abs(bx - ax) * 0.48);
        const isHighlighted = fromIdx === activeNode || toIdx === activeNode;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.bezierCurveTo(ax + dx, ay, bx - dx, by, bx, by);
        ctx.strokeStyle = isHighlighted ? preset.packetColor : preset.edgeColor;
        ctx.lineWidth = isHighlighted ? 2 : 1.25;
        ctx.stroke();

        // Two staggered glowing packets per edge
        for (let pIdx = 0; pIdx < 2; pIdx++) {
          const t = (phase + edgeIdx * 0.17 + pIdx * 0.5) % 1;
          const pos = sampleCubicBezier(ax, ay, bx, by, t);

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, isHighlighted ? 4.5 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = preset.packetColor;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, isHighlighted ? 9.5 : 6.5, 0, Math.PI * 2);
          ctx.fillStyle = preset.edgeColor;
          ctx.fill();
        }
      });

      if (inView) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    resize();
    renderFrame(performance.now());

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView && !rafId && width >= 10 && height >= 10) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        }
      },
      { rootMargin: "100px 0px" }
    );

    const ro = new ResizeObserver(() => {
      resize();
      if (width >= 10 && height >= 10 && !rafId) {
        lastTime = performance.now();
        if (inView) {
          rafId = requestAnimationFrame(renderFrame);
        } else {
          renderFrame(performance.now());
        }
      }
    });

    io.observe(stage);
    ro.observe(stage);

    return () => {
      inView = false;
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const handleNodePointerDown = (idx: number, e: React.PointerEvent<HTMLButtonElement>) => {
    setSelectedIdx(idx);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = { idx, pointerId: e.pointerId };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const stage = stageRef.current;
    if (!drag || !stage) return;

    const rect = stage.getBoundingClientRect();
    const nx = Math.min(0.86, Math.max(0.14, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(0.84, Math.max(0.16, (e.clientY - rect.top) / rect.height));

    setPositions((prev) => {
      const next = [...prev];
      next[drag.idx] = { x: nx, y: ny };
      return next;
    });
  };

  const handleStagePointerUp = () => {
    dragStateRef.current = null;
  };

  const activeStage = AI_WORKFLOW_STAGES[selectedIdx] ?? AI_WORKFLOW_STAGES[0];
  const activePreset = useMemo(() => TOPOLOGY_PRESETS[topology], [topology]);
  const localizedStageTitle = HOME_COPY.workflow.stages[selectedIdx] ?? activeStage.title;
  const evidenceMoments = useMemo(() => buildEvidenceMoments(activeStage), [activeStage]);

  return (
    <section
      id="workflow"
      aria-label="Workflow AI yang dapat diperiksa"
      className="relative overflow-hidden border-t border-border bg-background py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_6%,rgba(200,241,105,0.12),transparent_28%),radial-gradient(circle_at_6%_88%,rgba(125,211,252,0.09),transparent_30%),linear-gradient(180deg,#07110F_0%,#0B1A16_50%,#07110F_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]"
      />
      <div className="relative mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
        {/* Header & Workflow Mode Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-accent">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>04 // WORKFLOW AI YANG DAPAT DIPERIKSA</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl">
              Workflow AI{" "}
              <span className="text-primary">yang dapat diperiksa.</span>
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              Setiap tahap memperlihatkan input, proses, dan bukti yang menjaga delivery tetap terarah.
            </p>
          </div>

          {/* Preset Tabs + Motion Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(TOPOLOGY_PRESETS) as TopologyId[]).map((key) => {
              const selected = key === topology;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSelectTopology(key)}
                  className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 font-chamfer text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface/85 text-muted hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {TOPOLOGY_PRESETS[key].label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleResetLayout}
                  aria-label="Atur ulang posisi node"
                  title="Atur ulang posisi node"
              className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/85 text-muted hover:border-primary hover:text-primary sm:inline-flex"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? "Putar animasi alur" : "Jeda animasi alur"}
              title={paused ? "Putar alur" : "Jeda alur"}
              className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/85 text-muted hover:border-primary hover:text-primary sm:inline-flex"
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 12-Col Split: Interactive Bezier Canvas Stage (7 cols) + Live Node Inspector (5 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Draggable Spatial Constellation Stage (Desktop/Tablet) + Clean Vertical Pipeline (Mobile) */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div className="mc-liquid-glass overflow-hidden rounded-3xl">
              {/* Isolated Header Status Strip (Never overlaps canvas nodes) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-background/75 px-4 py-2.5 font-mono text-[11px] text-ink-secondary">
                <span className="inline-flex items-center gap-2">
                  <Move className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{activePreset.subtitle}</span>
                </span>
                <span className="hidden text-muted sm:inline">Pipeline interaktif · seret node untuk mengatur ulang</span>
              </div>

              {/* Mobile (< 640px): Zero-Overlap Vertical Signal Pipeline */}
              <div className="space-y-2.5 p-4 sm:hidden">
                {AI_WORKFLOW_STAGES.map((stage, idx) => {
                  const isSelected = idx === selectedIdx;
                  const mobileMoments = isSelected ? buildEvidenceMoments(stage) : [];
                  return (
                    <div
                      key={stage.id}
                      className={`overflow-hidden rounded-2xl border transition-colors ${
                        isSelected
                          ? "border-primary bg-primary-soft/75 shadow-[0_0_24px_-8px_var(--primary-glow)]"
                          : "border-border bg-background/75 hover:border-border-strong"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        aria-pressed={isSelected}
                        className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left ${
                          isSelected ? "text-foreground" : "text-ink-secondary"
                        }`}
                      >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-background font-chamfer text-xs font-bold text-primary">
                          {stage.step}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-heading text-sm font-bold text-foreground">
                            {HOME_COPY.workflow.stages[idx] ?? stage.shortTitle}
                          </div>
                          <div className="truncate font-mono text-[11px] text-muted">
                            {stage.tools[0]}
                          </div>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          isSelected ? "bg-primary" : "bg-accent/60"
                        }`}
                      />
                      </button>
                      {isSelected && (
                        <div className="border-t border-primary/25 px-4 py-3">
                          <ol
                            aria-label={`Jejak bukti tahap ${stage.step}`}
                            className="wf-evidence-timeline relative ml-1 space-y-3 border-l border-border pl-5"
                          >
                            {mobileMoments.map((moment, i) => (
                              <li key={moment.label} className="relative">
                                <span
                                  aria-hidden="true"
                                  className={`absolute top-1 -left-[26px] h-2.5 w-2.5 rounded-full border-2 ${
                                    i === mobileMoments.length - 1
                                      ? "border-primary bg-primary shadow-[0_0_10px_var(--primary-glow)]"
                                      : "border-primary/55 bg-background"
                                  }`}
                                />
                                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                                  {moment.label}
                                </div>
                                <p className="mt-0.5 text-[11px] leading-relaxed text-ink-secondary [overflow-wrap:anywhere]">
                                  {moment.content}
                                </p>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Tablet & Desktop (>= 640px): Draggable Bezier Constellation Canvas */}
              <div
                ref={stageRef}
                onPointerMove={handleStagePointerMove}
                onPointerUp={handleStagePointerUp}
                onPointerCancel={handleStagePointerUp}
                className="relative hidden h-[410px] w-full overflow-hidden select-none touch-none sm:block"
              >
                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                />

                {/* Cinematic atmosphere: vignette + grain + scanline (compositor-only, reduced-motion safe) */}
                <div
                  aria-hidden="true"
                  className="wf-stage-vignette pointer-events-none absolute inset-0"
                />
                <div aria-hidden="true" className="wf-stage-grain pointer-events-none absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="wf-stage-scanline pointer-events-none absolute inset-0"
                />

                {/* 5 Draggable Glass Capability Nodes */}
                {AI_WORKFLOW_STAGES.map((stage, idx) => {
                  const pos = positions[idx] ?? TOPOLOGY_PRESETS.craftrig.positions[idx];
                  const isSelected = idx === selectedIdx;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onPointerDown={(e) => handleNodePointerDown(idx, e)}
                      onClick={() => setSelectedIdx(idx)}
                      aria-pressed={isSelected}
                      style={{
                        left: `${(pos.x * 100).toFixed(2)}%`,
                        top: `${(pos.y * 100).toFixed(2)}%`,
                        transform: "translate3d(-50%, -50%, 0)",
                      }}
                      className={`absolute z-10 flex w-[128px] cursor-grab flex-col items-start rounded-2xl border px-3 py-2 text-left transition-all active:cursor-grabbing md:w-[156px] md:px-3.5 md:py-2.5 ${
                        isSelected
                          ? "border-primary bg-background/95 text-foreground shadow-[0_0_28px_-4px_var(--primary-glow)]"
                          : "border-border-strong/75 bg-surface/90 text-ink-secondary opacity-65 hover:border-primary/60 hover:opacity-100"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1.5 font-chamfer text-[11px] font-bold tracking-[0.12em] text-primary">
                        <span>{stage.step}</span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${
                            isSelected ? "bg-primary" : "bg-accent/70"
                          }`}
                        />
                      </div>
                      <span className="mt-1 line-clamp-2 max-w-full font-heading text-[13px] font-bold leading-tight text-foreground md:text-sm">
                        {HOME_COPY.workflow.stages[idx] ?? stage.shortTitle}
                      </span>
                      <span className="mt-1 block max-w-full truncate font-mono text-[10px] leading-tight text-muted">
                        {stage.tools[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Keyboard Quick Stage Selector Pills (Desktop/Tablet) */}
            <div className="hidden gap-2 sm:grid sm:grid-cols-5">
              {AI_WORKFLOW_STAGES.map((stage, idx) => {
                const isCurrent = idx === selectedIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`flex min-h-11 cursor-pointer items-start gap-1.5 rounded-xl border px-3 py-2 text-left font-mono text-[11px] leading-snug transition-colors ${
                      isCurrent
                        ? "border-primary bg-primary-soft text-foreground"
                        : "border-border bg-surface/75 text-muted hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span className="shrink-0 font-bold text-primary">{stage.step}</span>
                    <span className="min-w-0">{HOME_COPY.workflow.stages[idx] ?? stage.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5-Col Liquid Glass Node Telemetry Inspector */}
          <aside className="mc-liquid-glass flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-4">
                <div>
                  <span className="font-chamfer text-[11px] font-bold tracking-[0.18em] uppercase text-primary">
                    <DecodeText
                      text={`TAHAP ${activeStage.step} // DETAIL`}
                      triggerKey={activeStage.id}
                    />
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-foreground">
                    {localizedStageTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {activeStage.description}
                  </p>
                  <p
                    role="note"
                    aria-label="Narasi preset"
                    className="wf-inspector-reveal mt-2 rounded-xl border border-primary/25 bg-primary-soft/40 px-3.5 py-2.5 text-xs leading-relaxed text-foreground"
                    key={topology}
                  >
                    {TOPOLOGY_NARRATIVES[topology]}
                  </p>
                </div>
              </div>

              {/* Readable 3-Step Flow */}
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="rounded-xl border border-border bg-background/70 px-3.5 py-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase text-primary">
                    Masuk:
                  </span>{" "}
                  <span className="text-ink-secondary">{activeStage.readableFlow.input}</span>
                </div>
                <div className="rounded-xl border border-border bg-background/70 px-3.5 py-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase text-accent">
                    Proses:
                  </span>{" "}
                  <span className="text-ink-secondary">{activeStage.readableFlow.process}</span>
                </div>
                <div className="rounded-xl border border-primary/35 bg-primary-soft/50 px-3.5 py-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase text-primary">
                    Terverifikasi:
                  </span>{" "}
                  <span className="text-foreground">{activeStage.readableFlow.verified}</span>
                </div>
              </div>

              {/* Console vs Artifact Switcher */}
              <div className="overflow-hidden rounded-2xl border border-border bg-background/90">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setInspectorTab("timeline")}
                      aria-pressed={inspectorTab === "timeline"}
                      className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                        inspectorTab === "timeline"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <GitBranch className="h-3 w-3" aria-hidden="true" />
                      <span>Jejak bukti</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectorTab("console")}
                      aria-pressed={inspectorTab === "console"}
                      className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                        inspectorTab === "console"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <Terminal className="h-3 w-3" aria-hidden="true" />
                      <span>Log proses</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectorTab("artifact")}
                      aria-pressed={inspectorTab === "artifact"}
                      className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                        inspectorTab === "artifact"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <FileCode2 className="h-3 w-3" aria-hidden="true" />
                      <span>{activeStage.artifactLanguage}</span>
                    </button>
                  </div>
                  <span className="truncate font-mono text-[11px] text-muted">
                    {inspectorTab === "timeline"
                      ? `Jejak bukti tahap ${activeStage.step}`
                      : inspectorTab === "console"
                        ? activeStage.terminalTitle
                        : activeStage.artifactTitle}
                  </span>
                </div>

                <div
                  tabIndex={0}
                  aria-label={`Keluaran konsol telemetri tahap ${activeStage.step}`}
                  className="max-h-56 overflow-y-auto overflow-x-hidden p-3.5 font-mono text-[11px] leading-relaxed [overflow-wrap:anywhere]"
                >
                  {inspectorTab === "timeline" ? (
                    <ol
                      aria-label={`Jejak bukti tahap ${activeStage.step}`}
                      className="wf-evidence-timeline relative ml-1 space-y-3 border-l border-border pl-5"
                    >
                      {evidenceMoments.map((moment, i) => (
                        <li key={moment.label} className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute top-1 -left-[26px] h-2.5 w-2.5 rounded-full border-2 ${
                              i === evidenceMoments.length - 1
                                ? "border-primary bg-primary shadow-[0_0_10px_var(--primary-glow)]"
                                : "border-primary/55 bg-background"
                            }`}
                          />
                          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                            {moment.label}
                          </div>
                          <p className="mt-0.5 text-ink-secondary [overflow-wrap:anywhere]">
                            {moment.content}
                          </p>
                        </li>
                      ))}
                    </ol>
                  ) : inspectorTab === "console" ? (
                    <div className="space-y-1.5">
                      <div className="text-primary">$ {activeStage.command}</div>
                      {activeStage.consoleLines.map((line, i) => (
                        <div key={i} className="text-ink-secondary">
                          {line.kind === "comment" ? (
                            <span className="text-muted">{line.value}</span>
                          ) : line.kind === "pass" ? (
                            <span>
                              <span className="font-bold text-primary">[{line.label}]</span>{" "}
                              {line.value}
                            </span>
                          ) : line.kind === "metric" ? (
                            <span>
                              <span className="font-bold text-accent">[{line.label}]</span>{" "}
                              {line.value}
                            </span>
                          ) : line.kind === "keyval" ? (
                            <span>
                              <span className="text-muted">{line.label}:</span> {line.value}
                            </span>
                          ) : (
                            <span className="text-foreground">{line.value}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <pre className="whitespace-pre-wrap text-ink-secondary">
                      {activeStage.artifactLines.join("\n")}
                    </pre>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Verified Status */}
            <div className="mt-4 flex items-start gap-2 border-t border-border pt-3.5 font-mono text-[11px] leading-relaxed text-primary">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{activeStage.statusLine}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

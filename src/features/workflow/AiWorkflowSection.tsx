"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Cpu,
  FileCode2,
  FileText,
  GitBranch,
  Network,
  Palette,
  Pause,
  Play,
  ShieldCheck,
  Terminal,
  Users,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as m from "framer-motion/m";
import { AI_WORKFLOW_STAGES } from "@/content/workflow";
import { HOME_COPY } from "@/content";
import { DecodeText } from "@/shared/motion/motioncraft-primitives";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import {
  WORKFLOW_CORE_VISUAL,
  WORKFLOW_VISUALS,
} from "./workflow-assets";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type TopologyId = "stack" | "rag" | "outbox";
type InspectorMode = "timeline" | "console" | "artifact";

const CINEMATIC_QUERY =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const STAGE_ICONS = [FileText, Network, Palette, Users, CheckCircle2, ShieldCheck] as const;

/** One Indonesian narrative sentence per topology preset (stage-header story mode). */
const TOPOLOGY_NARRATIVES: Record<TopologyId, string> = {
  stack:
    "Satu orchestrator fullstack pegang MCP, skill, dan browser: spec dikunci dulu, Craftrig menyusun DAG task, MotionCraft memutuskan desain, subagent mengerjakan potongan kecil lewat relay, lalu Chrome agent dan browse-plus mengumpulkan bukti sebelum quality gate.",
  rag:
    "pgvector dan BM25 digabung lewat wRRF dengan jalur cepat Redis, lalu loop Self-Critic nolak jawaban yang belum lolos bukti.",
  outbox:
    "Perubahan ledger dikirim lewat Outbox BullMQ dengan idempotensi, jadi double-entry tetap konsisten sampai QA akhir.",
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

const TOPOLOGY_PRESETS: Record<
  TopologyId,
  {
    label: string;
    subtitle: string;
    packetColor: string;
    edgeColor: string;
  }
> = {
    stack: {
      label: "AGENT STACK",
      subtitle: "Orchestrator fullstack · Craftrig 39 tools · MotionCraft · browse + browse-plus 24 tools",
      packetColor: "#C8F169",
      edgeColor: "rgba(200, 241, 105, 0.34)",
    },
    rag: {
      label: "HYBRID RAG",
      subtitle: "pgvector + BM25 wRRF + jalur cepat Redis 694ms + loop Self-Critic",
      packetColor: "#7DD3FC",
      edgeColor: "rgba(125, 211, 252, 0.34)",
    },
    outbox: {
      label: "ERP OUTBOX",
      subtitle: "NestJS CQRS -> Redis 7 BullMQ Outbox -> ledger double-entry dan QA",
      packetColor: "#FF8A72",
      edgeColor: "rgba(255, 138, 114, 0.34)",
    },
  };

/**
 * MotionCraft Chapter 04 — "Workflow Observatory":
 * - Desktop (fine pointer, motion-safe): a tall scroll track pins a 100svh
 *   stage. GSAP ScrollTrigger scrubs a 3D orbital turntable of six stage
 *   dioramas around a central AI lens; the active stage feeds the glass
 *   inspector. This is a rotation/orbit motion, distinct from the hero's
 *   camera dive, Cara Kerja's vertical dolly, and Karya's horizontal reel.
 * - Mobile / tablet / coarse pointer / reduced motion: the same six stages
 *   render as a normal-flow active diorama with the timeline + inspector, no
 *   pinning, no 3D rotation.
 * - Nano Banana 3 artwork is generated via MotionCraft's Gemini Web prompt
 *   pack (see workflow-assets.ts). Pause/Play stops ambient loops for WCAG 2.2.2.
 */
export function AiWorkflowSection() {
  const [topology, setTopology] = useState<TopologyId>("stack");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [inspectorTab, setInspectorTab] = useState<InspectorMode>("timeline");
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(CINEMATIC_QUERY, () => {
        const track = section.querySelector<HTMLElement>(".wf-track");
        const ring = ringRef.current;
        const core = coreRef.current;
        const bar = progressRef.current;
        if (!track || !ring || !core) return;

        const count = AI_WORKFLOW_STAGES.length;
        const panelAngle = 360 / count;
        const maxRotation = (count - 1) * panelAngle;

        const applyProgress = (raw: number) => {
          const p = Math.min(1, Math.max(0, raw));
          ring.style.setProperty("--wf-ring-rot", `${(-p * maxRotation).toFixed(2)}deg`);
          ring.style.setProperty("--wf-ring-tilt", `${(7 - p * 11).toFixed(2)}deg`);
          core.style.setProperty("--wf-core-turn", `${(p * 210).toFixed(2)}deg`);
          core.style.setProperty("--wf-core-shift", `${((0.5 - p) * 22).toFixed(2)}px`);
          if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
          const next = Math.round(p * (count - 1));
          if (activeIndexRef.current !== next) {
            activeIndexRef.current = next;
            setSelectedIdx(next);
          }
        };

        const trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
          onRefresh: (self) => applyProgress(self.progress),
        });
        applyProgress(trigger.progress);

        return () => {
          trigger.kill();
          ring.style.removeProperty("--wf-ring-rot");
          ring.style.removeProperty("--wf-ring-tilt");
          core.style.removeProperty("--wf-core-turn");
          core.style.removeProperty("--wf-core-shift");
          if (bar) bar.style.transform = "";
          activeIndexRef.current = 0;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const selectStage = useCallback(
    (index: number) => {
      const next = Math.min(AI_WORKFLOW_STAGES.length - 1, Math.max(0, index));
      activeIndexRef.current = next;
      setSelectedIdx(next);

      if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
      if (!window.matchMedia(CINEMATIC_QUERY).matches) return;

      const track = sectionRef.current?.querySelector<HTMLElement>(".wf-track");
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const distance = Math.max(0, rect.height - window.innerHeight);
      const progress = next / Math.max(1, AI_WORKFLOW_STAGES.length - 1);
      scrollTo(Math.round(top + progress * distance), 0);
    },
    [scrollTo]
  );

  const handleSelectTopology = useCallback((next: TopologyId) => {
    setTopology(next);
  }, []);

  const activeStage = AI_WORKFLOW_STAGES[selectedIdx] ?? AI_WORKFLOW_STAGES[0];
  const activePreset = useMemo(() => TOPOLOGY_PRESETS[topology], [topology]);
  const localizedStageTitle = HOME_COPY.workflow.stages[selectedIdx] ?? activeStage.title;
  const evidenceMoments = useMemo(() => buildEvidenceMoments(activeStage), [activeStage]);
  const activeVisual = WORKFLOW_VISUALS[activeStage.id] ?? WORKFLOW_VISUALS.prd;
  const stageTotal = String(AI_WORKFLOW_STAGES.length).padStart(2, "0");
  const stepProgress = selectedIdx / Math.max(1, AI_WORKFLOW_STAGES.length - 1);

  return (
    <section
      ref={sectionRef}
      id="workflow"
      aria-label="Workflow AI yang dapat diperiksa"
      className="wf-observatory"
      data-paused={paused ? "true" : "false"}
      style={
        {
          "--wf-accent": activePreset.packetColor,
          "--wf-accent-soft": activePreset.edgeColor,
          "--wf-panel-angle": `${(360 / AI_WORKFLOW_STAGES.length).toFixed(2)}deg`,
          "--wf-step-progress": stepProgress.toFixed(4),
        } as React.CSSProperties
      }
    >
      <div className="wf-track">
        <div className="wf-stage">
          {/* Cinematic observatory atmosphere */}
          <div className="wf-atmosphere" aria-hidden="true">
            <span className="wf-glow wf-glow--a" />
            <span className="wf-glow wf-glow--b" />
            <span className="wf-orbit-floor" />
            <span className="wf-beam" />
            <span className="wf-vignette" />
            <span className="wf-frame-corners" />
          </div>

          <div className="wf-stage-content">
            <header className="wf-header">
              <div className="wf-header-copy">
                <p className="wf-kicker">
                  <Cpu aria-hidden="true" />
                  <span>04 // WORKFLOW AI YANG BISA DICEK</span>
                </p>
                <h2 className="wf-title">
                  Workflow AI <span>yang bisa dicek, bukan cuma dipamerin.</span>
                </h2>
                <p className="wf-intro">
                  Enam tahap dalam satu alur yang bisa dibedah: spec dan rencana yang terkunci,
                  blueprint Craftrig jadi DAG autopilot, keputusan desain lewat MotionCraft,
                  gelombang subagent paralel dengan relay MCP, QA browser lewat Chrome agent dan
                  browse-plus, sampai quality gate dan rilis. Orchestrator fullstack pegang MCP
                  dan browser; subagent tidak pernah mengarang hasil tool.
                </p>
              </div>

              <div className="wf-controls">
                <div className="wf-presets" role="group" aria-label="Preset topologi">
                  {(Object.keys(TOPOLOGY_PRESETS) as TopologyId[]).map((key) => {
                    const selected = key === topology;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleSelectTopology(key)}
                        className="wf-preset"
                      >
                        {TOPOLOGY_PRESETS[key].label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-label={paused ? "Putar animasi alur" : "Jeda animasi alur"}
                  title={paused ? "Putar alur" : "Jeda alur"}
                  className="wf-play-toggle"
                >
                  {paused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </header>

            <div className="wf-body">
              {/* Observatory visual: core lens + 3D orbital stage ring */}
              <div className="wf-visual" aria-hidden="true">
                <div className="wf-visual-hud">
                  <span className="wf-hud-reel">WORKFLOW REEL · 04</span>
                  <span className="wf-hud-count">
                    <b>{activeStage.step}</b> / {stageTotal}
                  </span>
                </div>

                <div className="wf-core">
                  <span className="wf-core-halo" />
                  <div className="wf-core-float">
                    <div ref={coreRef} className="wf-core-orbit">
                      <Image
                        src={WORKFLOW_CORE_VISUAL.src}
                        alt=""
                        width={WORKFLOW_CORE_VISUAL.width}
                        height={WORKFLOW_CORE_VISUAL.height}
                        sizes="(min-width: 1024px) 22vw, 60vw"
                        className="wf-core-img"
                        loading="lazy"
                      />
                      <span className="wf-core-ring wf-core-ring--a" />
                      <span className="wf-core-ring wf-core-ring--b" />
                    </div>
                  </div>
                  <span className="wf-core-caption">ORCHESTRATION CORE</span>
                </div>

                <div className="wf-ring-viewport">
                  <div ref={ringRef} className="wf-ring">
                    {AI_WORKFLOW_STAGES.map((stage, idx) => {
                      const visual = WORKFLOW_VISUALS[stage.id] ?? WORKFLOW_VISUALS.prd;
                      const Icon = STAGE_ICONS[idx] ?? FileCode2;
                      return (
                        <div
                          key={stage.id}
                          className="wf-panel"
                          data-active={idx === selectedIdx ? "true" : "false"}
                          style={{ "--wf-i": idx } as React.CSSProperties}
                        >
                          <div className="wf-panel-art">
                            <Image
                              src={visual.src}
                              alt=""
                              width={visual.width}
                              height={visual.height}
                              sizes="(min-width: 1024px) 26rem, 80vw"
                              className="wf-panel-img"
                            />
                          </div>
                          <div className="wf-panel-meta">
                            <span className="wf-panel-icon">
                              <Icon aria-hidden="true" />
                            </span>
                            <div className="wf-panel-copy">
                              <span className="wf-panel-step">{stage.step}</span>
                              <strong>{HOME_COPY.workflow.stages[idx] ?? stage.shortTitle}</strong>
                              <small>{stage.tools[0]}</small>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile / reduced-motion active diorama */}
                <m.div
                  key={activeStage.id}
                  className="wf-mobile-visual"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="wf-mobile-frame">
                    <Image
                      src={activeVisual.src}
                      alt=""
                      width={activeVisual.width}
                      height={activeVisual.height}
                      sizes="(max-width: 1023px) 88vw, 40vw"
                      className="wf-mobile-img"
                    />
                    <span className="wf-mobile-core">
                      <Image
                        src={WORKFLOW_CORE_VISUAL.src}
                        alt=""
                        width={WORKFLOW_CORE_VISUAL.width}
                        height={WORKFLOW_CORE_VISUAL.height}
                        sizes="120px"
                        className="wf-mobile-core-img"
                      />
                    </span>
                  </div>
                  <div className="wf-mobile-caption">
                    <span>{activeStage.step}</span>
                    <strong>{HOME_COPY.workflow.stages[selectedIdx] ?? activeStage.shortTitle}</strong>
                  </div>
                </m.div>

                <div className="wf-visual-caption">
                  <m.span
                    key={`step-${activeStage.id}`}
                    className="wf-visual-step"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeStage.step}
                  </m.span>
                  <m.div
                    key={`copy-${activeStage.id}`}
                    className="wf-visual-copy"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{localizedStageTitle}</p>
                    <small>{activeStage.tagline}</small>
                  </m.div>
                </div>
              </div>

              {/* Glass inspector */}
              <aside
                className="wf-inspector"
                aria-label={`Detail tahap ${activeStage.step}`}
                data-lenis-prevent
              >
                <div className="wf-inspector-head">
                  <span className="wf-inspector-kicker">
                    <DecodeText
                      text={`TAHAP ${activeStage.step} // DETAIL`}
                      triggerKey={activeStage.id}
                    />
                  </span>
                  <m.h3
                    key={`title-${activeStage.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {localizedStageTitle}
                  </m.h3>
                  <m.p
                    key={`desc-${activeStage.id}`}
                    className="wf-inspector-desc"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeStage.description}
                  </m.p>
                  <m.p
                    key={`note-${topology}`}
                    role="note"
                    aria-label="Narasi preset"
                    className="wf-preset-note"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {TOPOLOGY_NARRATIVES[topology]}
                  </m.p>
                </div>

                {/* Readable 3-step flow */}
                <div className="wf-readable">
                  <div className="wf-readable-row">
                    <span className="wf-readable-label wf-readable-label--in">Masuk:</span>{" "}
                    <span>{activeStage.readableFlow.input}</span>
                  </div>
                  <div className="wf-readable-row">
                    <span className="wf-readable-label wf-readable-label--process">Proses:</span>{" "}
                    <span>{activeStage.readableFlow.process}</span>
                  </div>
                  <div className="wf-readable-row wf-readable-row--verified">
                    <span className="wf-readable-label wf-readable-label--verified">Terverifikasi:</span>{" "}
                    <span>{activeStage.readableFlow.verified}</span>
                  </div>
                </div>

                {/* Console vs Artifact Switcher */}
                <div className="wf-console">
                  <div className="wf-console-bar">
                    <div className="wf-console-tabs">
                      <button
                        type="button"
                        onClick={() => setInspectorTab("timeline")}
                        aria-pressed={inspectorTab === "timeline"}
                        className="wf-console-tab"
                      >
                        <GitBranch className="h-3 w-3" aria-hidden="true" />
                        <span>Jejak bukti</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectorTab("console")}
                        aria-pressed={inspectorTab === "console"}
                        className="wf-console-tab"
                      >
                        <Terminal className="h-3 w-3" aria-hidden="true" />
                        <span>Log proses</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectorTab("artifact")}
                        aria-pressed={inspectorTab === "artifact"}
                        className="wf-console-tab"
                      >
                        <FileCode2 className="h-3 w-3" aria-hidden="true" />
                        <span>{activeStage.artifactLanguage}</span>
                      </button>
                    </div>
                    <span className="wf-console-path">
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
                    className="wf-console-body"
                  >
                    {inspectorTab === "timeline" ? (
                      <ol
                        aria-label={`Jejak bukti tahap ${activeStage.step}`}
                        className="wf-evidence-timeline"
                      >
                        {evidenceMoments.map((moment, i) => (
                          <li key={moment.label}>
                            <span
                              aria-hidden="true"
                              className={`wf-evidence-dot ${
                                i === evidenceMoments.length - 1 ? "is-last" : ""
                              }`}
                            />
                            <div className="wf-evidence-label">{moment.label}</div>
                            <p>{moment.content}</p>
                          </li>
                        ))}
                      </ol>
                    ) : inspectorTab === "console" ? (
                      <div className="wf-console-lines">
                        <div className="wf-console-cmd">$ {activeStage.command}</div>
                        {activeStage.consoleLines.map((line, i) => (
                          <div key={i}>
                            {line.kind === "comment" ? (
                              <span className="wf-console-comment">{line.value}</span>
                            ) : line.kind === "pass" ? (
                              <span>
                                <span className="wf-console-pass">[{line.label}]</span> {line.value}
                              </span>
                            ) : line.kind === "metric" ? (
                              <span>
                                <span className="wf-console-metric">[{line.label}]</span> {line.value}
                              </span>
                            ) : line.kind === "keyval" ? (
                              <span>
                                <span className="wf-console-comment">{line.label}:</span> {line.value}
                              </span>
                            ) : (
                              <span className="wf-console-code">{line.value}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <pre className="wf-console-pre">{activeStage.artifactLines.join("\n")}</pre>
                    )}
                  </div>
                </div>

                <div className="wf-inspector-status">
                  <CheckCircle2 aria-hidden="true" />
                  <span>{activeStage.statusLine}</span>
                </div>
              </aside>
            </div>

            {/* Film timeline / accessible stage selector */}
            <nav className="wf-timeline" aria-label="Tahap workflow">
              <span className="wf-progress" aria-hidden="true">
                <span ref={progressRef} />
              </span>
              <div className="wf-timeline-steps">
                {AI_WORKFLOW_STAGES.map((stage, idx) => {
                  const selected = idx === selectedIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => selectStage(idx)}
                      aria-current={selected ? "step" : undefined}
                      aria-label={`${stage.step} ${stage.shortTitle} — ${
                        HOME_COPY.workflow.stages[idx] ?? stage.shortTitle
                      }`}
                      className="wf-step"
                    >
                      <span className="wf-step-index">{stage.step}</span>
                      <span className="wf-step-copy">
                        <strong>{HOME_COPY.workflow.stages[idx] ?? stage.shortTitle}</strong>
                        <small>{stage.tools[0]}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

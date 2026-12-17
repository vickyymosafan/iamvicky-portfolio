"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Database,
  GitBranch,
  Monitor,
  Sparkles,
  Terminal,
} from "lucide-react";

const CRAFTRIG_WAVES = [
  {
    id: "verify",
    label: "state: verify (Zero-Token)",
    criticalDepth: "Run First · 0 LLM Tokens",
    tasks: [
      { role: "localhost_inspect_responsive", lock: "SharedBrowserPool [13 viewports · 320px–1920px]", status: "13/13 PASS · 0 OVERFLOW", skill: "responsive-first-browser-qa" },
      { role: "localhost_audit_visual_a11y", lock: "Dark + Light · @axe-core/playwright + WebGL guard", status: "0 AXE · 0 CONTRAST", skill: "accessibility-qa" },
      { role: "localhost_run_interaction_scenario", lock: "Bounded non-destructive E2E flow assertions", status: "SCENARIO PASS", skill: "interaction-functional-qa" },
    ],
  },
  {
    id: "dispatch",
    label: "state: dispatch (Locks)",
    criticalDepth: "Kahn DP · <= 2500-tok Packet",
    tasks: [
      { role: "frontend-developer", lock: "src/content/case-studies/* + src/app/projects/[slug]/* (SHA-256 baseline)", status: "CASE-INSENSITIVE LOCK", skill: "frontend-implementation" },
      { role: "motion-developer", lock: "src/features/explainer/BangMotionStackExplainer.tsx (AsyncMutex)", status: "PRE-EDIT SYNC CLEAN", skill: "motion-animation" },
    ],
  },
  {
    id: "repair-done",
    label: "state: repair -> done",
    criticalDepth: "Budget 5 · Anti-Gaming Gate",
    tasks: [
      { role: "state: repair", lock: "1 single-skill fix task carrying only failed evidence IDs", status: "REPAIR BUDGET 0/5", skill: "ui-layout-repair" },
      { role: "craftrig_evaluate_quality_gate", lock: "fileSyncAudit (live disk SHA-256) + stale-tab guard", status: "GATE PASS · noPush: true", skill: "evidence-and-release-governance" },
    ],
  },
];

export function CraftrigDagLocksScreen() {
  const [waveId, setWaveId] = useState(CRAFTRIG_WAVES[1].id);
  const activeWave = CRAFTRIG_WAVES.find((w) => w.id === waveId) ?? CRAFTRIG_WAVES[0];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#0B0E15", borderColor: "#243045", color: "#F5F6F8" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#111723", borderColor: "#243045" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <GitBranch className="h-4 w-4" style={{ color: "#F5A623" }} aria-hidden="true" />
          <span>AUTOPILOT CONTROL LOOP · KAHN DAG &amp; ZERO-CONFLICT FILE I/O</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CRAFTRIG_WAVES.map((w) => {
            const active = w.id === activeWave.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => setWaveId(w.id)}
                className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
                style={{
                  backgroundColor: active ? "#F5A623" : "#1C2434",
                  color: active ? "#0B0E15" : "#F5F6F8",
                }}
              >
                {w.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#243045" }}>
          <Image
            src="/images/case-studies/craftrig-dag-studio.webp"
            alt="Craftrig MCP Studio visual showing the deterministic Autopilot Control Loop (verify, dispatch, repair, needs_human, done), 40 MCP tools, 88/88 tests PASS, 5 connected MCP hosts, and case-insensitive SHA-256 file locks"
            width={1280}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span style={{ color: "#38BDF8" }}>
            Autopilot State: {activeWave.label} ({activeWave.criticalDepth})
          </span>
          <span style={{ color: "#34D399" }}>Zero Hidden LLMs · Zero Vector/RRF RAG · AsyncMutex I/O</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {activeWave.tasks.map((t) => (
            <div
              key={t.role}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 font-mono text-xs"
              style={{ backgroundColor: "#151B27", borderColor: "#243045" }}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold [overflow-wrap:anywhere]" style={{ color: "#F5A623" }}>
                    {t.role}
                  </span>
                  <span className="rounded px-2 py-0.5 text-[11px]" style={{ backgroundColor: "#0B0E15", color: "#38BDF8" }}>
                    primarySkill: {t.skill}
                  </span>
                </div>
                <p className="text-[11px] [overflow-wrap:anywhere]" style={{ color: "#CBD5E1" }}>
                  {t.lock}
                </p>
              </div>
              <span
                className="rounded-full px-3 py-1 text-[11px] font-bold"
                style={{ backgroundColor: "#0F2F28", color: "#34D399" }}
              >
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CraftrigPlaywrightQaScreen() {
  const [themeAudit, setThemeAudit] = useState<"dark" | "light">("dark");
  const viewports = [
    "320px",
    "360px",
    "375px",
    "390px",
    "414px",
    "430px",
    "768px",
    "844px",
    "1024px",
    "1280px",
    "1366px",
    "1440px",
    "1920px",
  ];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#0B0E15", borderColor: "#243045", color: "#F5F6F8" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#111723", borderColor: "#243045" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <Monitor className="h-4 w-4" style={{ color: "#38BDF8" }} aria-hidden="true" />
          <span>ZERO-TOKEN QA · SharedBrowserPool (4 CTX) · 13-VP + AXE + WEBGL</span>
        </div>
        <div className="flex gap-1.5">
          {(["dark", "light"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setThemeAudit(mode)}
              className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase"
              style={{
                backgroundColor: themeAudit === mode ? "#38BDF8" : "#1C2434",
                color: themeAudit === mode ? "#0B0E15" : "#F5F6F8",
              }}
            >
              {mode} Theme Audit
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#243045" }}>
          <Image
            src="/images/case-studies/craftrig-playwright-qa.webp"
            alt="Craftrig MCP Zero-Token Deterministic 13-Viewport Dual-Theme Playwright, Axe WCAG 2.2 AA, and WebGL QA Console showing Dark 1440px, Light 1440px, and Mobile 390px frames with 0 violations"
            width={1280}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "#151B27", borderColor: "#243045" }}
        >
          <p className="font-mono text-xs font-bold" style={{ color: "#F5F6F8" }}>
            state: verify Sweep ({themeAudit === "dark" ? "Obsidian Dark Polarity" : "Warm Ivory Light Polarity"} · Axe + Contrast + WebGL + ariaSnapshot)
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {viewports.map((vp) => (
              <span
                key={vp}
                className="rounded border px-2.5 py-1 font-mono text-[11px] font-semibold"
                style={{
                  backgroundColor: "#0B0E15",
                  borderColor: "#1E3A5F",
                  color: "#38BDF8",
                }}
              >
                {vp} PASS
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CraftrigBlueprintSqliteScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border p-4 sm:p-6 space-y-4"
      style={{ backgroundColor: "#0B0E15", borderColor: "#243045", color: "#F5F6F8" }}
    >
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#243045" }}>
        <Image
          src="/images/case-studies/craftrig-blueprint-sqlite.webp"
          alt="Craftrig MCP Blueprint Architect Interview, deterministic rule/regex SkillRouter, <= 2500-token task packets, and Lean node:sqlite WAL 50 MB Evidence Diet visual dashboard"
          width={1280}
          height={760}
          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          className="rounded-xl border p-4 space-y-1.5"
          style={{ backgroundColor: "#151B27", borderColor: "#243045" }}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold" style={{ color: "#F5A623" }}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Deterministic SkillRouter &amp; REQ-001..N</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "#CBD5E1" }}>
            WorkspaceRepoScanner + Blueprint Linter + rule/regex SkillRouter assign 1 Tier-1 primarySkill and log telemetry.skillsSkipped—zero hidden LLM calls.
          </p>
        </div>

        <div
          className="rounded-xl border p-4 space-y-1.5"
          style={{ backgroundColor: "#151B27", borderColor: "#243045" }}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold" style={{ color: "#38BDF8" }}>
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>Lean node:sqlite WAL &amp; 50 MB Diet</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "#CBD5E1" }}>
            512 KB cache cap, bounded WAL, 30s idle auto-close to 0 RAM, &lt;= 2500-token packets, SHA-256 JPEG dedup, and Brotli .json.br plan archives.
          </p>
        </div>
      </div>
    </div>
  );
}

export function CraftrigQualityGateScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border p-4 sm:p-6 space-y-4"
      style={{ backgroundColor: "#0B0E15", borderColor: "#243045", color: "#F5F6F8" }}
    >
      <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#243045" }}>
        <Image
          src="/images/case-studies/craftrig-architecture-gate.webp"
          alt="Craftrig MCP 5-layer Clean Architecture (Domain, Application, Infrastructure, Interfaces Zod v4 40 tools, Skills and Catalogs) and Anti-Gaming Quality Gate with fileSyncAudit and noPush Conventional Commits 1.0.0"
          width={1280}
          height={760}
          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
          className="h-auto w-full object-contain"
        />
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 font-mono text-xs"
        style={{ backgroundColor: "#111723", borderColor: "#243045" }}
      >
        <div className="flex items-center gap-2 font-bold [overflow-wrap:anywhere]" style={{ color: "#34D399" }}>
          <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>state: done -&gt; fileSyncAudit SHA-256 PASS (Never Overwrite Stale Tabs)</span>
        </div>
        <span
          className="rounded-full px-3 py-1 text-[11px] font-bold"
          style={{ backgroundColor: "#3D2B0D", color: "#F5A623" }}
        >
          noPush: true · COMMIT 1.0.0
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
   BEYOND RAG: ARTIFICIAL SUPER INTELLIGENCE — 4 VISUAL UI/UX SCREENS
   Deep Teal-Obsidian #061014 / Glass #0D1D25 / Electric Cyan #22D3EE /
   Grounded Emerald #34D399 / Multi-Hop Amber #F5A623
   ============================================================================ */


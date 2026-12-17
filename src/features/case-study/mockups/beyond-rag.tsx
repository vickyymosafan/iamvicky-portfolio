"use client";

import React, { useState } from "react";
import Image from "next/image";

export function BeyondRagChatUiScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#061014", borderColor: "#1D3B46", color: "#E2F8FA" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 font-mono text-xs"
        style={{ backgroundColor: "#0A181F", borderColor: "#1D3B46" }}
      >
        <span className="font-bold" style={{ color: "#22D3EE" }}>
          BEYOND RAG · VIRTUALIZED 60fps ACADEMIC CHAT UI (NEXT.JS + SHADCN)
        </span>
        <span
          className="rounded-full px-3 py-0.5 text-[11px] font-bold"
          style={{ backgroundColor: "#0F2F28", color: "#34D399" }}
        >
          SELF-CRITIC 0.94 PASS
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#1D3B46" }}>
          <Image
            src="/images/case-studies/beyond-rag-chat-ui.webp"
            alt="Beyond RAG Smartchat AI Assistant UI displaying chat history sidebar, Markdown table, LaTeX formula, clickable page citation badges, voice input, and live ASI reasoning trace"
            width={1280}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { label: "TanStack Virtual", detail: "Zero-jank 60fps message scrolling across long academic threads." },
            { label: "Inline Citations + LaTeX", detail: "Every fact tags [Panduan TA SI 2026, Hal X] with GFM tables & formulas." },
            { label: "Voice + PWA + Mock Mode", detail: "Speech-to-text input, installable PWA, & local synthetic dev streaming." },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border p-3.5"
              style={{ backgroundColor: "#0D1D25", borderColor: "#1D3B46" }}
            >
              <p className="font-mono text-[11px] font-bold uppercase" style={{ color: "#22D3EE" }}>
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "#CBD5E1" }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BeyondRagAdminDashboardScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#061014", borderColor: "#1D3B46", color: "#E2F8FA" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 font-mono text-xs"
        style={{ backgroundColor: "#0A181F", borderColor: "#1D3B46" }}
      >
        <span className="font-bold" style={{ color: "#22D3EE" }}>
          /admin/dashboard · MULTIMODAL PDF/DOCX CORPUS &amp; VERSION CONTROL
        </span>
        <span
          className="rounded-full px-3 py-0.5 text-[11px] font-bold"
          style={{ backgroundColor: "#3D2B0D", color: "#F5A623" }}
        >
          100/100 EVAL BENCHMARK
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#1D3B46" }}>
          <Image
            src="/images/case-studies/beyond-rag-admin-ui.webp"
            alt="Beyond RAG Admin Document Management Dashboard displaying 100/100 eval accuracy, 842 indexed chunks, 40 tables, 133 images, and PDF/DOCX document corpus table"
            width={1280}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

const HALLUCINATION_SCENARIOS = [
  {
    id: "grounded",
    label: "High Grounding (0.94)",
    retrievalScore: "0.91 (>= 0.82 direct pass)",
    groundingScore: "0.94 (>= 0.80 verified)",
    action: "SERVE CITED ANSWER + WRITE KV CACHE",
    verdict: "PASS" as const,
    note: "All claims matched verbatim against Panduan TA SI 2026 p.34-36 via Jaccard + exact phrase check.",
  },
  {
    id: "retry",
    label: "Partial Drift (0.68)",
    retrievalScore: "0.74 (borderline)",
    groundingScore: "0.68 (< 0.80 critic fail)",
    action: "TRIGGER corrective.ts MULTI-HOP RETRY (MAX 2x)",
    verdict: "RETRY" as const,
    note: "Groq Self-Critic detected missing prerequisite detail; expanded sub-query fetched Bab 3.2 cleanly.",
  },
  {
    id: "abstain",
    label: "Out-of-Scope (0.31)",
    retrievalScore: "0.31 (< 0.55 abstain gate)",
    groundingScore: "Abstained prior to generation",
    action: "SAFE ABSTAIN — ZERO HALLUCINATION",
    verdict: "ABSTAIN" as const,
    note: "Layer 2 Retrieval Gate blocked fabrication and guided student to official academic office.",
  },
];

export function BeyondRagAsiPipelineScreen() {
  const [scenarioId, setScenarioId] = useState(HALLUCINATION_SCENARIOS[0].id);
  const active =
    HALLUCINATION_SCENARIOS.find((s) => s.id === scenarioId) ?? HALLUCINATION_SCENARIOS[0];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#061014", borderColor: "#1D3B46", color: "#E2F8FA" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#0A181F", borderColor: "#1D3B46" }}
      >
        <span className="font-mono text-xs font-bold" style={{ color: "#22D3EE" }}>
          17-MODULE ASI ENGINE · INTERACTIVE 5-LAYER GUARD TESTER
        </span>
        <div className="flex flex-wrap gap-1.5">
          {HALLUCINATION_SCENARIOS.map((sc) => {
            const isSelected = sc.id === active.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
                style={{
                  backgroundColor: isSelected ? "#22D3EE" : "#11252E",
                  color: isSelected ? "#061014" : "#E2F8FA",
                }}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#1D3B46" }}>
          <Image
            src="/images/case-studies/beyond-rag-asi-pipeline.webp"
            alt="Beyond RAG 17-Module Cloudflare Workers Edge ASI Pipeline and 5-Layer Anti-Hallucination Shield architecture visual"
            width={1280}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div
          className="rounded-xl border p-4 font-mono text-xs space-y-2"
          style={{ backgroundColor: "#0D1D25", borderColor: "#1D3B46" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span style={{ color: "#22D3EE" }}>Retrieval: {active.retrievalScore}</span>
            <span style={{ color: "#F5A623" }}>Grounding: {active.groundingScore}</span>
            <span
              className="rounded-full px-3 py-0.5 text-[11px] font-bold"
              style={{
                backgroundColor:
                  active.verdict === "PASS"
                    ? "#0F2F28"
                    : active.verdict === "RETRY"
                    ? "#3D2B0D"
                    : "#3B1820",
                color:
                  active.verdict === "PASS"
                    ? "#34D399"
                    : active.verdict === "RETRY"
                    ? "#F5A623"
                    : "#FCA5A5",
              }}
            >
              {active.action}
            </span>
          </div>
          <p className="leading-relaxed" style={{ color: "#CBD5E1" }}>
            {active.note}
          </p>
        </div>
      </div>
    </div>
  );
}

const LLM_TIERS = [
  {
    id: "tier1",
    label: "Normal (Gemini Primary)",
    activeProvider: "Gemini 2.5 Flash + Groq ASI Preprocessing",
    status: "HEALTHY · 700 / 1,500 RPD",
    detail: "Gemini handles final grounded synthesis & 768-dim embeddings while Groq handles query rewrite & self-critic.",
  },
  {
    id: "tier2",
    label: "Gemini 429 Failover",
    activeProvider: "Cohere Command-A (Emergency Cascade)",
    status: "CIRCUIT OPEN ON TIER 1 (5 fails/1m)",
    detail: "ProviderRateLimiterDO opens circuit on Gemini and seamlessly routes synthesis to Cohere Command-A with 0 user errors.",
  },
  {
    id: "tier3",
    label: "All Primary Busy",
    activeProvider: "OpenRouter Free + KV L1/L2 Cache",
    status: "LAST-RESORT SAFETY NET ACTIVE",
    detail: "KV cache serves >80% repeat academic queries in <500ms while OpenRouter free handles uncached edge bursts.",
  },
];

export function BeyondRagLlmCascadeScreen() {
  const [tierId, setTierId] = useState(LLM_TIERS[0].id);
  const activeTier = LLM_TIERS.find((t) => t.id === tierId) ?? LLM_TIERS[0];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#061014", borderColor: "#1D3B46", color: "#E2F8FA" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#0A181F", borderColor: "#1D3B46" }}
      >
        <span className="font-mono text-xs font-bold" style={{ color: "#F5A623" }}>
          4-LLM CIRCUIT BREAKER &amp; DURABLE OBJECTS SIMULATOR
        </span>
        <div className="flex flex-wrap gap-1.5">
          {LLM_TIERS.map((tier) => {
            const selected = tier.id === activeTier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setTierId(tier.id)}
                className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
                style={{
                  backgroundColor: selected ? "#F5A623" : "#11252E",
                  color: selected ? "#061014" : "#E2F8FA",
                }}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#1D3B46" }}>
          <Image
            src="/images/case-studies/beyond-rag-llm-cascade.webp"
            alt="Beyond RAG 4-Provider LLM Circuit Breaker and SQLite Durable Objects Edge Guard telemetry visual"
            width={1280}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div
          className="rounded-xl border p-4 font-mono text-xs space-y-1.5"
          style={{ backgroundColor: "#0D1D25", borderColor: "#1D3B46" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold" style={{ color: "#22D3EE" }}>
              Active Route: {activeTier.activeProvider}
            </span>
            <span style={{ color: "#34D399" }}>{activeTier.status}</span>
          </div>
          <p className="leading-relaxed" style={{ color: "#CBD5E1" }}>
            {activeTier.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

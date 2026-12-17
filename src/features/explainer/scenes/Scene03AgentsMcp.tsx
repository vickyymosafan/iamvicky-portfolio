"use client";

import React from "react";

export function Scene03AgentsMcp() {
  return (
    <div
      id="bm-v3"
      style={{ position: "absolute", inset: 0, padding: "43px 55px", perspective: 1400, display: "none" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div style={{ fontSize: 16, letterSpacing: "0.2em" }} className="font-mono font-bold uppercase text-[#38bdf8]">
          PHASE 02 // PARALLEL MULTI-AGENT ORCHESTRATION
        </div>
        <div style={{ fontSize: 15 }} className="font-mono font-bold text-[#f5a623]">
          GITHUB: VICKYYMOSAFAN/MCP-CRAFTRIG
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div
          id="bm-v3-claude"
          className="rounded-xl border-2 border-[#f5a623]/75 bg-[#101520]/95 p-4"
        >
          <div style={{ fontSize: 14 }} className="font-mono font-bold uppercase text-[#f5a623]">
            MCP HOSTS · LLM LOOP
          </div>
          <div style={{ fontSize: 29 }} className="mt-1 font-heading font-bold text-white">
            Antigravity &amp; Claude Code
          </div>
          <div style={{ fontSize: 14 }} className="mt-2 font-mono text-[#d1d7e0]">
            Parallel Subagents · Native Reasoning
          </div>
        </div>

        <div
          id="bm-v3-antigravity"
          className="rounded-xl border-2 border-[#38bdf8]/75 bg-[#101520]/95 p-4"
        >
          <div style={{ fontSize: 14 }} className="font-mono font-bold uppercase text-[#38bdf8]">
            IDE HOSTS · PORTABLE SKILLS
          </div>
          <div style={{ fontSize: 29 }} className="mt-1 font-heading font-bold text-white">
            Cursor · Copilot · Windsurf
          </div>
          <div style={{ fontSize: 14 }} className="mt-2 font-mono text-[#d1d7e0]">
            21 Portable Skills · 70 Modules
          </div>
        </div>
      </div>

      <svg id="bm-v3-conduits" viewBox="0 0 1700 130" className="my-2 h-[58px] w-full">
        <path
          d="M 420 0 C 420 75, 850 55, 850 130"
          fill="none"
          stroke="#f5a623"
          strokeWidth="6"
          strokeDasharray="680"
          strokeDashoffset="680"
        />
        <path
          d="M 1280 0 C 1280 75, 850 55, 850 130"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="6"
          strokeDasharray="680"
          strokeDashoffset="680"
        />
      </svg>

      <div
        id="bm-v3-mcp-core"
        className="rounded-xl border-2 border-white/20 bg-[#0e131d]/95 p-4"
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <div>
            <div style={{ fontSize: 14 }} className="font-mono uppercase tracking-[0.14em] text-[#ffba42]">
              DETERMINISTIC CONTROL LAYER · ZERO HIDDEN LLMS · ZERO RAG
            </div>
            <div style={{ fontSize: 27 }} className="mt-1 font-heading font-bold text-white">
              Craftrig MCP Governance Rig · SDK v2
            </div>
          </div>
          <div className="rounded-lg bg-[#f5a623] px-4 py-2 text-center text-[#080a0f]">
            <div
              id="bm-mcp-count"
              style={{ fontSize: 36, lineHeight: 1 }}
              className="min-w-[2.4ch] font-heading font-extrabold tabular-nums"
            >
              40
            </div>
            <div style={{ fontSize: 12 }} className="font-mono font-bold uppercase">
              MCP TOOLS
            </div>
          </div>
        </div>

        <div id="bm-v3-gates" className="mt-3.5 grid grid-cols-3 gap-3">
          {[
            { title: "Kahn DAG Autopilot", detail: "Reverse DP + rule/regex SkillRouter", accent: "#f5a623" },
            { title: "Zero-Conflict File I/O", detail: "Case-insensitive locks + SHA-256", accent: "#38bdf8" },
            { title: "Anti-Gaming Gates", detail: "node:sqlite WAL + Zero-Token QA", accent: "#fb923c" },
          ].map((g) => (
            <div
              key={g.title}
              style={{ borderTopColor: g.accent }}
              className="bm-gate rounded-lg border border-white/15 border-t-4 bg-white/[0.04] p-3"
            >
              <div style={{ fontSize: 17, color: g.accent }} className="font-heading font-bold">
                {g.title}
              </div>
              <div style={{ fontSize: 13 }} className="mt-2 font-body text-[#d1d7e0]">
                {g.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

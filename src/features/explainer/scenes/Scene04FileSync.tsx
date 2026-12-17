"use client";

import React from "react";

export function Scene04FileSync() {
  return (
    <div id="bm-v4" style={{ position: "absolute", inset: 0, padding: "42px 54px", display: "none" }}>
      <div id="bm-v4-head" className="mb-4 flex items-end justify-between border-b border-white/15 pb-2.5">
        <div>
          <div style={{ fontSize: 15, letterSpacing: "0.2em" }} className="font-mono font-bold uppercase text-[#38bdf8]">
            PHASE 03 // ZERO-CONFLICT FILE I/O
          </div>
          <div style={{ fontSize: 35, lineHeight: 1.04 }} className="mt-1 font-heading font-bold text-white">
            Deterministic File Locks &amp; Sync Guard
          </div>
        </div>
        <div style={{ fontSize: 14 }} className="rounded-lg border border-[#f5a623]/60 bg-[#f5a623]/12 px-3 py-1 font-mono font-bold text-[#f5a623]">
          CASE-INSENSITIVE · SHA-256
        </div>
      </div>

      <div className="grid grid-cols-12 items-center gap-2">
        <div className="col-span-4 space-y-3">
          <div id="bm-v4-ownership" className="rounded-xl border-2 border-[#38bdf8]/70 bg-[#101622] p-3.5">
            <div style={{ fontSize: 13 }} className="font-mono font-bold text-[#38bdf8]">
              file-ownership.ts
            </div>
            <div style={{ fontSize: 21 }} className="mt-1 font-heading font-bold text-white">
              Case-Insensitive Locks
            </div>
            <div style={{ fontSize: 13 }} className="mt-2 font-mono text-[#d1d7e0]">
              Blocks NTFS/APFS Navbar.tsx collisions
            </div>
          </div>

          <div id="bm-v4-atomic" className="rounded-xl border-2 border-[#f5a623]/70 bg-[#101622] p-3.5">
            <div style={{ fontSize: 13 }} className="font-mono font-bold text-[#f5a623]">
              atomic-file-writer.ts
            </div>
            <div style={{ fontSize: 21 }} className="mt-1 font-heading font-bold text-white">
              Serialized AsyncMutex
            </div>
            <div style={{ fontSize: 13 }} className="mt-2 font-mono text-[#d1d7e0]">
              Node 22 flush:true · Win EPERM Retry
            </div>
          </div>
        </div>

        <div className="col-span-3 flex flex-col items-center">
          <svg id="bm-v4-sync-paths" viewBox="0 0 380 120" className="w-full">
            <path d="M 0 20 C 120 20, 140 60, 380 60" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="600" strokeDashoffset="600" />
            <path d="M 0 100 C 120 100, 140 60, 380 60" fill="none" stroke="#f5a623" strokeWidth="5" strokeDasharray="600" strokeDashoffset="600" />
          </svg>
          <div
            id="bm-v4-sha"
            className="my-3 w-full rounded-xl border-2 border-[#f5a623] bg-[#f5a623]/15 px-3 py-2 text-center"
          >
            <div style={{ fontSize: 12 }} className="font-mono font-bold uppercase text-[#f5a623]">
              PRE-EDIT GUARD
            </div>
            <div style={{ fontSize: 25 }} className="mt-1 font-heading font-extrabold text-white">
              SHA-256
            </div>
            <div style={{ fontSize: 12 }} className="mt-1 font-mono text-[#d1d7e0]">
              check_file_sync
            </div>
          </div>
        </div>

        <div id="bm-v4-metrics" className="col-span-5 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/20 bg-[#0e141f] p-3">
              <div style={{ fontSize: 12 }} className="font-mono uppercase text-[#9aa5b6]">
                TEST SUITE
              </div>
              <div
                id="bm-tests-val"
                style={{ fontSize: 34, lineHeight: 1.05 }}
                className="mt-2 min-w-[5ch] font-heading font-extrabold text-[#f5a623] tabular-nums"
              >
                88/88
              </div>
              <div style={{ fontSize: 12 }} className="mt-1 font-mono text-[#38bdf8]">
                Strict TypeScript PASS
              </div>
            </div>

            <div className="rounded-xl border border-white/20 bg-[#0e141f] p-3">
              <div style={{ fontSize: 12 }} className="font-mono uppercase text-[#9aa5b6]">
                DRIFT GUARD
              </div>
              <div
                style={{ fontSize: 34, lineHeight: 1.05 }}
                className="mt-2 font-heading font-extrabold text-[#38bdf8] tabular-nums"
              >
                0
              </div>
              <div style={{ fontSize: 12 }} className="mt-1 font-mono text-[#d1d7e0]">
                Lock &amp; Disk Conflicts
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/20 bg-[#0e141f] p-3">
            <div className="flex items-baseline justify-between">
              <span style={{ fontSize: 12 }} className="font-mono font-bold uppercase text-[#f5a623]">
                COMPACT TASK PACKET BUDGET
              </span>
              <span
                id="bm-packet-val"
                style={{ fontSize: 24 }}
                className="min-w-[5.5ch] text-right font-heading font-extrabold text-white tabular-nums"
              >
                ≤2500t
              </span>
            </div>
            <div className="mt-4 h-5 w-full overflow-hidden rounded-full bg-white/10">
              <div id="bm-packet-bar" className="h-full w-full bg-gradient-to-r from-[#38bdf8] to-[#f5a623]" />
            </div>
            <div style={{ fontSize: 11 }} className="mt-2 flex justify-between font-mono text-[#9aa5b6]">
              <span>≤2500-tok Packet URI</span>
              <span>vs 18,000t Raw Transcript</span>
            </div>
          </div>
        </div>
      </div>

      <div
        id="bm-v4-audit"
        className="mt-4 flex items-center justify-between rounded-xl border-2 border-[#38bdf8]/60 bg-[#0d1420] px-4 py-1.5"
      >
        <div style={{ fontSize: 16 }} className="font-heading font-bold text-[#38bdf8]">
          Auto fileSyncAudit &amp; Stale-Tab Protection (Never Overwrite)
        </div>
        <div style={{ fontSize: 13 }} className="font-mono text-white">
          Don&apos;t Save · File: Revert File · noPush: true
        </div>
      </div>
    </div>
  );
}

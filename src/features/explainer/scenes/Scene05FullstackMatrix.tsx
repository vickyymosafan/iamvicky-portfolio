"use client";

import React from "react";

export function Scene05FullstackMatrix() {
  return (
    <div id="bm-v5" style={{ position: "absolute", inset: 0, padding: "37px 48px", display: "none" }}>
      <div className="mb-4 flex items-end justify-between border-b border-white/15 pb-4">
        <div>
          <div style={{ fontSize: 14, letterSpacing: "0.2em" }} className="font-mono font-bold uppercase text-[#f5a623]">
            PHASE 04 // COMPLETE TECHNICAL STACK
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.05 }} className="mt-1 font-heading font-bold text-white">
            Full-Stack Production Architecture
          </div>
        </div>
        <div style={{ fontSize: 14 }} className="font-mono text-[#38bdf8]">
          END-TO-END TYPED BOUNDARIES
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div id="bm-stack-fe" className="rounded-xl border-2 border-[#f5a623]/65 bg-[#0f141e]/95 p-3.5">
          <div style={{ fontSize: 13 }} className="font-mono font-bold uppercase text-[#f5a623]">
            01 // FRONTEND ARCHITECTURE
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {["React 19", "Next.js 16", "Vue.js", "Tailwind CSS 4", "Framer Motion", "PWA & Recharts"].map(
              (s) => (
                <span key={s} style={{ fontSize: 15 }} className="rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1 font-mono font-semibold text-white">
                  {s}
                </span>
              )
            )}
          </div>
        </div>

        <div id="bm-stack-be" className="rounded-xl border-2 border-[#38bdf8]/65 bg-[#0f141e]/95 p-3.5">
          <div style={{ fontSize: 13 }} className="font-mono font-bold uppercase text-[#38bdf8]">
            02 // BACKEND &amp; EDGE APIS
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {["Node.js", "NestJS", "Express.js", "Hono", "Laravel", "OpenAPI & RBAC"].map(
              (s) => (
                <span key={s} style={{ fontSize: 15 }} className="rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1 font-mono font-semibold text-white">
                  {s}
                </span>
              )
            )}
          </div>
        </div>

        <div id="bm-stack-db" className="rounded-xl border-2 border-[#fb923c]/65 bg-[#0f141e]/95 p-3.5">
          <div style={{ fontSize: 13 }} className="font-mono font-bold uppercase text-[#fb923c]">
            03 // DATABASE, STORAGE &amp; CACHE
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {["PostgreSQL", "MySQL", "Prisma ORM", "node:sqlite WAL", "Neon", "Redis + BullMQ", "Dexie Offline"].map(
              (s) => (
                <span key={s} style={{ fontSize: 14 }} className="rounded-md border border-white/20 bg-white/[0.06] px-3 py-1.5 font-mono font-semibold text-white">
                  {s}
                </span>
              )
            )}
          </div>
        </div>

        <div id="bm-stack-lang" className="rounded-xl border-2 border-[#ffba42]/65 bg-[#0f141e]/95 p-3.5">
          <div style={{ fontSize: 13 }} className="font-mono font-bold uppercase text-[#ffba42]">
            04 // POLYGLOT LANGUAGES
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {["TypeScript", "JavaScript", "Python", "PHP", "Kotlin", "MQL5", "HTML / CSS"].map(
              (s) => (
                <span key={s} style={{ fontSize: 15 }} className="rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1 font-mono font-semibold text-white">
                  {s}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

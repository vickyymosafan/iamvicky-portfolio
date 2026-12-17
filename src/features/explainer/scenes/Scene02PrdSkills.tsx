"use client";

import React from "react";

export function Scene02PrdSkills() {
  return (
    <div
      id="bm-v2"
      style={{
        position: "absolute",
        inset: 0,
        padding: "38px 52px",
        display: "none",
        background:
          "radial-gradient(60% 50% at 80% 18%, rgba(180,83,9,0.14), transparent 65%), linear-gradient(155deg, #f8f6f0 0%, #f0ece2 62%, #e8e2d5 100%)",
        color: "#11141a",
      }}
    >
      <div id="bm-v2-head" className="mb-5 flex items-end justify-between border-b-2 border-[#11141a]/20 pb-3">
        <div>
          <div style={{ fontSize: 16, letterSpacing: "0.18em" }} className="font-mono font-bold uppercase text-[#b45309]">
            PHASE 01 // SPECIFICATION LOCK
          </div>
          <div style={{ fontSize: 39, lineHeight: 1.05 }} className="mt-2 font-heading font-bold tracking-tight text-[#11141a]">
            Deterministic PRDs &amp; 21 Agent Skills
          </div>
        </div>
        <div style={{ fontSize: 16 }} className="rounded-lg bg-[#b45309] px-3.5 py-1.5 font-mono font-bold text-white">
          BUILDFLOW ERP · 12 MODULES
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3 pt-4">
        <div className="col-span-6 space-y-3">
          <svg
            id="bm-v2-blueprint"
            viewBox="0 0 760 360"
            className="w-full rounded-xl border-2 border-[#11141a]/20 bg-white/90 p-4"
          >
            <rect x="20" y="20" width="720" height="320" fill="none" stroke="#b45309" strokeWidth="3" strokeDasharray="900" />
            <path d="M20 95 L740 95" stroke="#11141a" strokeWidth="2" strokeDasharray="900" />
            <path d="M260 95 L260 340" stroke="#0369a1" strokeWidth="2" strokeDasharray="900" />
            <path d="M510 95 L510 340" stroke="#0369a1" strokeWidth="2" strokeDasharray="900" />
            <text x="44" y="68" fill="#b45309" fontSize="28" fontFamily="monospace" fontWeight="700">
              FULLSTACK_BUILDFLOW-ERP.BLUEPRINT.YAML
            </text>
            <text x="44" y="160" fill="#11141a" fontSize="28" fontFamily="monospace" fontWeight="700">
              RELATIONAL ERD
            </text>
            <text x="44" y="210" fill="#4b5563" fontSize="24" fontFamily="monospace">
              12 Vertical Slices
            </text>
            <text x="284" y="160" fill="#0369a1" fontSize="28" fontFamily="monospace" fontWeight="700">
              OPENAPI 3.1
            </text>
            <text x="284" y="210" fill="#4b5563" fontSize="24" fontFamily="monospace">
              Typed Contracts
            </text>
            <text x="534" y="160" fill="#92400e" fontSize="28" fontFamily="monospace" fontWeight="700">
              RBAC MATRIX
            </text>
            <text x="534" y="210" fill="#4b5563" fontSize="24" fontFamily="monospace">
              Outbox &amp; 3-Way
            </text>
          </svg>

          <div id="bm-v2-locks" className="grid grid-cols-3 gap-2.5">
            {[
              { tag: "ERD LOCKED", sub: "Schema Invariants" },
              { tag: "OPENAPI", sub: "End-to-End Types" },
              { tag: "BUILDFLOW", sub: "12 ERP Modules" },
            ].map((lock) => (
              <div
                key={lock.tag}
                className="bm-lock rounded-lg border-2 border-[#b45309] bg-white px-2.5 py-1.5"
              >
                <div style={{ fontSize: 15 }} className="font-mono font-bold text-[#b45309]">
                  {lock.tag}
                </div>
                <div style={{ fontSize: 12 }} className="mt-1 font-body text-[#374151]">
                  {lock.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="bm-v2-skills-panel" className="col-span-6 rounded-xl border-2 border-[#11141a]/25 bg-[#0f131c] p-4 text-white">
          <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
            <span style={{ fontSize: 17 }} className="font-heading font-bold text-[#f5a623]">
              Agent Skills Prompt Engineering
            </span>
            <span style={{ fontSize: 18 }} className="font-mono font-bold text-white tabular-nums">
              21 SKILLS
            </span>
          </div>

          <div id="bm-v2-skill-chips" className="mt-3.5 grid grid-cols-2 gap-2">
            {[
              "Clean Architecture",
              "Design Direction",
              "Backend Contracts",
              "Frontend A11y QA",
              "Visual & Layout QA",
              "Motion & Physics",
              "Security Review",
              "Evidence Gates",
            ].map((skill) => (
              <div
                key={skill}
                style={{ fontSize: 14 }}
                className="bm-chip rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-2 font-mono font-semibold text-[#f4f5f7]"
              >
                ▸ {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

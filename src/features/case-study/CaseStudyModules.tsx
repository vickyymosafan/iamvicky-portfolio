"use client";

import React, { useState } from "react";
import { CheckCircle2, Layers } from "lucide-react";
import * as m from "framer-motion/m";
import type { FunctionalModule } from "@/domain/case-study";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";

interface CaseStudyModulesProps {
  shortTitle: string;
  moduleGroups: string[];
  modules: FunctionalModule[];
  accent: string;
}

/**
 * Functional modules grouped by domain boundary. The filter is a
 * pressed-button group; cards animate with Framer Motion layout transitions.
 */
export function CaseStudyModules({
  shortTitle,
  moduleGroups,
  modules,
  accent,
}: CaseStudyModulesProps) {
  const [activeGroup, setActiveGroup] = useState(moduleGroups[0] ?? "All");

  const visible =
    activeGroup === "All"
      ? modules
      : modules.filter((module) => module.group === activeGroup);

  const label = (group: string) => (group === "All" ? "Semua" : group);

  return (
    <section
      id="modul"
      className="study-section study-modules"
      style={{ "--study-accent": accent } as React.CSSProperties}
    >
      <div className="study-container">
        <header className="study-section-head">
          <p className="study-kicker">
            <span aria-hidden="true">04</span>
            <span>Isi sistem</span>
          </p>
          <h2 className="study-h2">Modul yang benar-benar dikirim</h2>
          <p className="study-lede">
            Ini bukan daftar fitur di slide. Setiap modul di bawah punya batas
            tanggung jawab yang jelas dan kemampuan yang bisa ditelusuri kembali
            ke kode {shortTitle}.
          </p>
        </header>

        <div className="study-module-bar">
          <div
            role="group"
            aria-label={`Filter modul ${shortTitle}`}
            className="study-module-tabs"
          >
            {moduleGroups.map((group) => {
              const selected = group === activeGroup;
              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveGroup(group)}
                  className="study-module-tab"
                >
                  {label(group)}
                </button>
              );
            })}
          </div>
          <span className="study-module-count">
            <Layers aria-hidden="true" />
            {visible.length} dari {modules.length} modul
          </span>
        </div>

        <m.ul layout className="study-module-grid">
          {visible.map((module) => (
            <m.li
              layout
              key={module.code}
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
              className="study-module-card"
            >
              <div className="study-module-card-top">
                <span className="study-module-code">{module.code}</span>
                <span className="study-module-group">{module.group}</span>
              </div>
              <h3>{module.name}</h3>
              <p>{module.summary}</p>
              <ul>
                {module.capabilities.map((capability) => (
                  <li key={capability}>
                    <CheckCircle2 aria-hidden="true" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}

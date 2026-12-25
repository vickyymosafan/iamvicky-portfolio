import React from "react";
import { CheckCircle2, Cpu, ShieldCheck } from "lucide-react";import type { CaseStudyRecord } from "@/domain/case-study";
import { ProjectArchitectureDiagram } from "@/features/case-study/ProjectArchitectureDiagram";
import { SectionReveal } from "@/shared/motion/reveals";

interface CaseStudyArchitectureProps {
  study: CaseStudyRecord;
  accent: string;
  accent2: string;
}

/**
 * Technical foundation: shared system-flow diagram, non-negotiable invariants
 * and the verified production stack below. The diagram stays in view on
 * desktop while the invariant ledger scrolls past it.
 */
export function CaseStudyArchitecture({
  study,
  accent,
  accent2,
}: CaseStudyArchitectureProps) {
  return (
    <section
      id="arsitektur"
      className="study-section study-arch"
      style={
        {
          "--study-accent": accent,
          "--study-accent-2": accent2,
          "--case-accent": accent,
        } as React.CSSProperties
      }
    >
      <div className="study-container">
        <SectionReveal className="study-section-head">
          <p className="study-kicker">
            <span aria-hidden="true">05</span>
            <span>Fondasi teknis</span>
          </p>
          <h2 className="study-h2">Arsitektur &amp; aturan yang dijaga</h2>
          <p className="study-lede">
            Tampilan boleh berubah, tapi fondasi ini yang bikin sistemnya tetap
            bisa dipercaya. Diagram alurnya nyata, dan setiap aturan di bawah
            punya konsekuensi teknis yang jelas.
          </p>
        </SectionReveal>

        <div className="study-arch-grid">
          <div className="study-arch-diagram">
            <ProjectArchitectureDiagram nodes={study.architecture} />
            <p className="study-arch-note">
              Diagram ini dipakai bersama oleh dokumentasi, handler API, dan
              skema data. Satu peta, satu sumber kebenaran.
            </p>
          </div>

          <div className="study-arch-invariants">
            <div className="study-arch-invariants-head">
              <ShieldCheck aria-hidden="true" />
              <span>Aturan yang tidak boleh dilanggar</span>
            </div>
            <ol>
              {study.invariants.map((invariant, index) => (
                <li key={invariant.title}>
                  <span className="study-arch-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="study-arch-category">{invariant.category}</p>
                    <h3>{invariant.title}</h3>
                    <p>{invariant.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="study-stack">
          <div className="study-stack-head">
            <Cpu aria-hidden="true" />
            <span>Teknologi produksi</span>
          </div>
          <ul>
            {study.techStack.map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

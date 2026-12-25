"use client";

import React, { useRef, useState } from "react";
import * as m from "framer-motion/m";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { WorkflowStep } from "@/domain/case-study";
import { ARCHITECTURAL_EASE, VIEWPORT_ONCE } from "@/shared/motion/tokens";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CaseStudyFlowProps {
  title: string;
  subtitle: string;
  steps: WorkflowStep[];
  accent: string;
  accent2: string;
}

/**
 * Scroll-through workflow: a sticky summary keeps the current step in view
 * while each detailed step passes by. GSAP tracks the active step and meter;
 * Framer Motion animates the summary transition and card reveals.
 */
export function CaseStudyFlow({
  title,
  subtitle,
  steps,
  accent,
  accent2,
}: CaseStudyFlowProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const meterRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  useGSAP(
    () => {
      const items = stepRefs.current.filter(
        (item): item is HTMLLIElement => Boolean(item)
      );
      if (!items.length) return;

      const triggers = items.map((item, index) =>
        ScrollTrigger.create({
          trigger: item,
          start: "top 58%",
          end: "bottom 58%",
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(index);
          },
        })
      );

      const meter = meterRef.current;
      const meterTrigger = meter
        ? ScrollTrigger.create({
            trigger: items[0],
            endTrigger: items[items.length - 1],
            start: "top 58%",
            end: "bottom 58%",
            onUpdate: (self) => {
              meter.style.transform = `scaleY(${self.progress.toFixed(3)})`;
            },
          })
        : null;

      return () => {
        triggers.forEach((trigger) => trigger.kill());
        meterTrigger?.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="alur"
      className="study-section study-flow"
      style={
        {
          "--study-accent": accent,
          "--study-accent-2": accent2,
        } as React.CSSProperties
      }
    >
      <div className="study-container">
        <header className="study-section-head">
          <p className="study-kicker">
            <span aria-hidden="true">03</span>
            <span>Alur &amp; cara kerja</span>
          </p>
          <h2 className="study-h2">{title}</h2>
          <p className="study-lede">{subtitle}</p>
        </header>

        <div className="study-flow-grid">
          <aside className="study-flow-aside">
            <div className="study-flow-meter" aria-hidden="true">
              <span ref={meterRef} />
            </div>
            <m.div
              key={activeStep?.step ?? "0"}
              className="study-flow-current"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            >
              <p className="study-flow-current-count">
                Langkah {activeStep?.step} / {String(steps.length).padStart(2, "0")}
              </p>
              <p className="study-flow-current-phase">{activeStep?.phase}</p>
              <p className="study-flow-current-title">{activeStep?.title}</p>
              <p className="study-flow-current-actor">{activeStep?.actor}</p>
            </m.div>
            <p className="study-flow-hint">
              Gulir untuk mengikuti urutan. Setiap langkah menunjukkan apa yang
              dilakukan pengguna, apa yang dikerjakan sistem, dan jaminan yang
              dijaga.
            </p>
          </aside>

          <ol className="study-flow-list">
            {steps.map((step, index) => (
              <m.li
                key={step.step}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                className="study-flow-step"
                data-active={activeIndex === index ? "true" : "false"}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.5,
                  ease: ARCHITECTURAL_EASE,
                  delay: (index % 2) * 0.04,
                }}
              >
                <div className="study-flow-step-head">
                  <span className="study-flow-step-index">{step.step}</span>
                  <div>
                    <p className="study-flow-step-phase">{step.phase}</p>
                    <h3>{step.title}</h3>
                    <p className="study-flow-step-actor">{step.actor}</p>
                  </div>
                </div>

                <dl className="study-flow-details">
                  <div>
                    <dt>Yang dilakukan pengguna</dt>
                    <dd>{step.userAction}</dd>
                  </div>
                  <div>
                    <dt>Yang dikerjakan sistem</dt>
                    <dd>{step.systemAction}</dd>
                  </div>
                  <div className="study-flow-guarantee">
                    <dt>Jaminan teknis</dt>
                    <dd>{step.guarantee}</dd>
                  </div>
                </dl>
              </m.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

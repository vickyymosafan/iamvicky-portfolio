"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Moon,
  Sun,
} from "lucide-react";
import type {
  FunctionalModule,
  UiScreenShowcase,
  WorkflowStep,
} from "@/data/caseStudies";
import { useTheme } from "@/components/providers/ThemeProvider";
import { HoverSpotlightCard } from "@/components/motion/InteractiveMotion";

const ProjectVisualMockups = dynamic(
  () =>
    import("@/components/case-study/ProjectVisualMockups").then(
      (mod) => mod.ProjectVisualMockups
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[340px] w-full items-center justify-center rounded-2xl border border-border bg-surface-elevated/60 font-mono text-xs uppercase tracking-[0.16em] text-primary">
        Loading Interactive UI/UX Screen Preview...
      </div>
    ),
  }
);

function handleRovingTabKeyDown(
  e: React.KeyboardEvent<HTMLButtonElement>,
  idx: number,
  total: number,
  onSelect: (nextIdx: number) => void,
  refs: React.MutableRefObject<(HTMLButtonElement | null)[]>
) {
  let nextIdx: number | null = null;
  if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
  else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = total - 1;

  if (nextIdx !== null) {
    e.preventDefault();
    onSelect(nextIdx);
    refs.current[nextIdx]?.focus();
  }
}

export function CaseStudyThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-primary" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
      )}
    </button>
  );
}

export function CaseStudyScreensShowcase({
  shortTitle,
  uiScreens,
}: {
  shortTitle: string;
  uiScreens: UiScreenShowcase[];
}) {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [mockupsReady, setMockupsReady] = useState(false);
  const screenTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mockupsReady) return;
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setMockupsReady(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMockupsReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mockupsReady]);

  const activeScreen = uiScreens[activeScreenIndex] ?? uiScreens[0];

  return (
    <div ref={containerRef} className="studio-card overflow-hidden rounded-2xl">
      <div className="border-b border-border bg-surface/90 px-3 pt-2 sm:px-5">
        <div
          role="tablist"
          aria-label={`${shortTitle} visual UI/UX screens`}
          className="cs-tablist-scroll"
        >
          {uiScreens.map((screen, idx) => {
            const selected = idx === activeScreenIndex;
            return (
              <button
                key={screen.id}
                ref={(el) => {
                  screenTabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setMockupsReady(true);
                  setActiveScreenIndex(idx);
                }}
                onKeyDown={(e) =>
                  handleRovingTabKeyDown(
                    e,
                    idx,
                    uiScreens.length,
                    (nextIdx) => {
                      setMockupsReady(true);
                      setActiveScreenIndex(nextIdx);
                    },
                    screenTabRefs
                  )
                }
                className={`cs-tab min-h-11 cursor-pointer px-4 py-2.5 font-mono text-xs font-semibold transition-colors ${
                  selected
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span className="mr-1.5 text-primary">0{idx + 1}</span>
                <span>{screen.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" className="space-y-6 p-4 sm:p-6">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className="space-y-1">
            <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              {activeScreen.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {activeScreen.summary}
            </p>
          </div>
          <span className="max-w-full break-words rounded-xl border border-border-strong bg-surface-elevated px-3 py-1 font-mono text-[11px] font-semibold text-primary sm:w-fit sm:shrink-0 sm:rounded-full">
            {activeScreen.routeBadge}
          </span>
        </div>

        {/* Live Interactive UI/UX Screen Preview (deferred until near viewport) */}
        {mockupsReady ? (
          <ProjectVisualMockups screenId={activeScreen.id} />
        ) : (
          <div className="flex min-h-[340px] w-full items-center justify-center rounded-2xl border border-border bg-surface-elevated/60 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Preparing Interactive Screen Simulation...
          </div>
        )}

        {/* UX Rationale Callouts */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {activeScreen.uxHighlights.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-elevated/60 p-3.5 text-xs leading-relaxed text-ink-secondary"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CaseStudyWorkflowStepper({
  workflowSteps,
}: {
  workflowSteps: WorkflowStep[];
}) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = workflowSteps[activeStepIndex] ?? workflowSteps[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Interactive Stepper Column */}
      <div className="space-y-2.5 lg:col-span-5">
        {workflowSteps.map((wf, idx) => {
          const isCurrent = idx === activeStepIndex;
          return (
            <button
              key={wf.step}
              type="button"
              data-workflow-step={wf.step}
              onClick={() => setActiveStepIndex(idx)}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex min-h-14 w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                isCurrent
                  ? "studio-card-featured"
                  : "studio-card hover:border-primary/60"
              }`}
            >
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                  isCurrent
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-surface-elevated text-primary"
                }`}
              >
                {wf.step}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-primary">{wf.phase}</span>
                  <span className="max-w-full [overflow-wrap:anywhere] text-muted">{wf.actor}</span>
                </div>
                <p className="mt-1 font-heading text-sm font-bold text-foreground sm:text-base">
                  {wf.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Deep-Dive Detail Card */}
      <div className="lg:col-span-7">
        <div className="studio-card-featured flex h-full flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div className="space-y-1">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                  STEP {activeStep.step} · {activeStep.phase}
                </span>
                <h3 className="font-heading text-2xl font-bold text-foreground">
                  {activeStep.title}
                </h3>
              </div>
              <span className="max-w-full [overflow-wrap:anywhere] rounded-xl border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground sm:rounded-full">
                Actor: {activeStep.actor}
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-surface/90 p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  1. What the User / Operator Does
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {activeStep.userAction}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface/90 p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                  2. What the System Executes Under the Hood
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {activeStep.systemAction}
                </p>
              </div>

              <div className="rounded-xl border border-primary/35 bg-primary-soft/60 p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  3. Enforced Engineering Guarantee
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-foreground">
                  {activeStep.guarantee}
                </p>
              </div>
            </div>
          </div>

          {/* Step Prev / Next Navigation */}
          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={() =>
                setActiveStepIndex(
                  (activeStepIndex - 1 + workflowSteps.length) % workflowSteps.length
                )
              }
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Step</span>
            </button>
            <span className="font-mono text-xs text-muted">
              {activeStepIndex + 1} / {workflowSteps.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveStepIndex((activeStepIndex + 1) % workflowSteps.length)
              }
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              <span>Next Step</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyModulesFilter({
  shortTitle,
  moduleGroups,
  modules,
}: {
  shortTitle: string;
  moduleGroups: string[];
  modules: FunctionalModule[];
}) {
  const [activeModuleGroup, setActiveModuleGroup] = useState<string>(
    moduleGroups[0] ?? "All"
  );
  const moduleTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleModules =
    activeModuleGroup === "All"
      ? modules
      : modules.filter((m) => m.group === activeModuleGroup);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-1">
        <div
          role="tablist"
          aria-label={`Filter ${shortTitle} functional modules`}
          className="cs-tablist-scroll"
        >
          {moduleGroups.map((group, idx) => {
            const selected = group === activeModuleGroup;
            return (
              <button
                key={group}
                ref={(el) => {
                  moduleTabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveModuleGroup(group)}
                onKeyDown={(e) =>
                  handleRovingTabKeyDown(
                    e,
                    idx,
                    moduleGroups.length,
                    (nextIdx) => setActiveModuleGroup(moduleGroups[nextIdx]),
                    moduleTabRefs
                  )
                }
                className={`cs-tab min-h-11 cursor-pointer px-4 py-2.5 font-mono text-xs font-semibold ${
                  selected ? "text-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        <span className="mb-1 w-fit rounded-full border border-border-strong bg-surface px-3.5 py-1 font-mono text-xs font-semibold text-primary">
          Showing {visibleModules.length} of {modules.length} Module Groups
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleModules.map((mod) => (
          <HoverSpotlightCard
            key={mod.code}
            className="studio-card flex flex-col justify-between gap-4 rounded-2xl p-6"
          >
            <div className="relative z-10 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="rounded-md border border-primary/40 bg-primary-soft px-2.5 py-0.5 font-bold text-primary">
                  {mod.code}
                </span>
                <span className="text-muted">{mod.group}</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground">{mod.name}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{mod.summary}</p>
            </div>

            <ul className="relative z-10 space-y-2 border-t border-border pt-4">
              {mod.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{cap}</span>
                </li>
              ))}
            </ul>
          </HoverSpotlightCard>
        ))}
      </div>
    </>
  );
}

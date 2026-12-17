"use client";

import React, { useMemo, useState } from "react";
import { m } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  ShieldCheck,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import {
  ARCHITECTURAL_EASE,
  SlidingPill,
  VIEWPORT_ONCE,
} from "@/components/motion/MotionPrimitives";
import {
  RippleButton,
  SpotlightOverlay,
  usePointerSpotlight,
} from "@/components/motion/InteractiveMotion";

const SKILL_FILTERS = [
  "All",
  "AI & Agents",
  "Frontend",
  "Backend",
  "Database & Cache",
  "Languages",
  "Testing & DevOps",
] as const;

const SKILL_ICONS: Record<string, typeof Cpu> = {
  "ai-augmented": Cpu,
  frontend: Layers,
  backend: Server,
  database: Database,
  languages: Code2,
  "testing-devops": ShieldCheck,
};

function SkillSpotlightCard({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
}) {
  const { ref, onPointerEnter, onPointerMove } = usePointerSpotlight<HTMLDivElement>();

  return (
    <m.div
      ref={ref}
      initial={{ y: 14, scale: 0.985 }}
      whileInView={{ y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      whileHover={{ y: -3 }}
      transition={{
        duration: 0.36,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      className={`studio-spotlight-card overflow-hidden ${className ?? ""}`}
    >
      <SpotlightOverlay />
      {children}
    </m.div>
  );
}

export function SkillFilterPanel() {
  const [skillFilter, setSkillFilter] = useState<(typeof SKILL_FILTERS)[number]>("All");

  const visibleSkillGroups = useMemo(() => {
    if (skillFilter === "All") return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.filterKey === skillFilter);
  }, [skillFilter]);

  return (
    <div className="studio-card space-y-6 rounded-3xl p-5 sm:p-7 lg:col-span-9">
      <div className="flex flex-col gap-3 border-b border-border pb-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="font-heading text-lg font-bold text-foreground">
            My Tech Stack
          </h3>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter technical skills by area"
        >
          {SKILL_FILTERS.map((cat) => {
            const active = skillFilter === cat;
            return (
              <RippleButton
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setSkillFilter(cat)}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-medium ${
                  active
                    ? "bg-primary font-semibold text-primary-foreground"
                    : "border border-border bg-surface-elevated text-muted hover:text-foreground"
                }`}
              >
                {active ? (
                  <SlidingPill className="pointer-events-none absolute inset-0 rounded-full bg-primary shadow-[0_0_20px_-4px_var(--primary-glow)]" />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </RippleButton>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleSkillGroups.map((group, idx) => {
          const Icon = SKILL_ICONS[group.id] ?? Code2;
          return (
            <SkillSpotlightCard
              key={group.id}
              delay={idx * 0.035}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-elevated/45 p-5 hover:border-primary/45"
            >
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {group.badge}
                  </span>
                </div>

                <div>
                  <h4 className="font-heading text-base font-bold text-foreground">
                    {group.label}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SkillSpotlightCard>
          );
        })}
      </div>
    </div>
  );
}

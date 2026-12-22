"use client";

import React, { useMemo, useRef, useState } from "react";
import { Layers } from "lucide-react";
import { SKILL_GROUPS } from "@/content/credentials";
import { SKILL_FILTERS, filterSkillGroups, type SkillFilter } from "@/domain/portfolio";

const TOTAL_SKILLS = SKILL_GROUPS.reduce((total, group) => total + group.items.length, 0);

/**
 * MotionCraft Focal Bento Tile — Filterable Technical Stack Matrix:
 * - Zero-rerender rAF CSS-variable (`--mx`, `--my`) radial spotlight.
 * - Uses pure domain selector `filterSkillGroups` from `@/domain/portfolio`.
 */
export function SkillFilterPanel() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>("All");
  const panelRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const visibleGroups = useMemo(
    () => filterSkillGroups(SKILL_GROUPS, activeFilter),
    [activeFilter]
  );
  const visibleSkillCount = visibleGroups.reduce((total, group) => total + group.items.length, 0);

  const filterLabels: Record<SkillFilter, string> = {
    All: "Semua",
    "AI & Agents": "AI dan agen",
    Frontend: "Frontend",
    Backend: "Backend",
    "Database & Cache": "Database dan cache",
    Languages: "Bahasa pemrograman",
    "Testing & DevOps": "Testing dan DevOps",
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    });
  };

  return (
    <div
      ref={panelRef}
      onPointerMove={handlePointerMove}
      className="@container relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border-strong/70 bg-surface/95 p-5 sm:p-7"
      style={{
        backgroundImage:
          "radial-gradient(480px circle at var(--mx, 20%) var(--my, 0%), rgba(200, 241, 105, 0.13), rgba(125, 211, 252, 0.06) 46%, transparent 70%)",
      }}
    >
      <div className="relative flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary-soft text-primary">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                01 // STACK TEKNIS
              </span>
              <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground sm:text-2xl">
                Stack teknologi produksi
              </h3>
            </div>
          </div>
          <span className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] font-semibold text-ink-secondary">
            {visibleGroups.length} kelompok · {visibleSkillCount} dari {TOTAL_SKILLS} tools
          </span>
        </div>

        <div
          role="group"
          aria-label="Filter kompetensi teknis"
          className="flex flex-col gap-2 border-y border-border/70 py-4 md:flex-row md:items-center md:justify-between md:gap-4"
        >
          <span className="shrink-0 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-muted">
            Filter kompetensi
          </span>
          <div className="flex flex-wrap gap-1.5 md:justify-end">
            {SKILL_FILTERS.map((filter) => {
              const selected = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-9 cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background/70 text-ink-secondary hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {filterLabels[filter]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, index) => (
            <article
              key={group.id}
              className="gallery-reveal group flex h-full min-w-0 flex-col rounded-2xl border border-border bg-background/70 p-5 transition-[border-color,background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/55 hover:bg-background/85 hover:shadow-[0_12px_32px_-14px_rgba(125,211,252,0.25)] focus-within:border-primary/55"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="font-chamfer text-4xl font-bold leading-none tracking-[-0.03em] text-primary/85 transition-colors duration-200 group-hover:text-primary sm:text-5xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-primary-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-primary">
                  {group.items.length} tools
                </span>
              </div>
              <span className="mt-3 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-accent">
                {group.badge}
              </span>
              <h4 className="mt-1 font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
                {group.label}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {group.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-surface-elevated/80 px-2 py-1 font-mono text-[11px] leading-none text-ink-secondary transition-colors duration-150 hover:border-primary/50 hover:text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

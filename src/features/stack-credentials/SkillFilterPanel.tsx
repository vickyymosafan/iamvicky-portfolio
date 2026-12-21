"use client";

import React, { useMemo, useRef, useState } from "react";
import { Layers } from "lucide-react";
import { SKILL_GROUPS } from "@/content/credentials";
import { SKILL_FILTERS, filterSkillGroups, type SkillFilter } from "@/domain/portfolio";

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
      className="@container relative overflow-hidden rounded-3xl border border-border-strong/70 bg-surface/95 p-6 sm:p-8 lg:col-span-7"
      style={{
        backgroundImage:
          "radial-gradient(460px circle at var(--mx, 50%) var(--my, 30%), rgba(245, 166, 35, 0.14), transparent 68%)",
      }}
    >
      <div className="space-y-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col gap-4 @lg:flex-row @lg:items-center @lg:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/35 bg-primary-soft text-primary">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                 01 // STACK TEKNIS
              </span>
              <h3 className="font-heading text-xl font-bold text-foreground">
                 Stack teknologi produksi
              </h3>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter kompetensi teknis"
            className="flex flex-wrap gap-1.5"
          >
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
                      : "border-border bg-background/70 text-muted hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                   {filterLabels[filter]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Skill Groups Grid */}
        <div className="grid grid-cols-1 gap-4 @md:grid-cols-2">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/50"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-heading text-sm font-bold text-foreground">
                  {group.label}
                </h4>
                <span className="rounded-full bg-primary-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-primary">
                  {group.items.length}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {group.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

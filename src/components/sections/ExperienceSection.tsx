import React from "react";
import Image from "next/image";
import { BarChart3, Rocket, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  KineticTextReveal,
  ScrollDepthParallax,
  SectionReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SectionBackdrop } from "@/components/ui/StudioBackdrop";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";

const STAT_ICONS = [BarChart3, Rocket, Sparkles] as const;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="cv-auto-section relative scroll-mt-20 border-t border-border py-20 sm:py-28"
    >
      {/* Experience Technical Blueprint HUD Backdrop */}
      <SectionBackdrop variant="experience" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ================================================================
              LEFT STICKY STORYTELLING COLUMN (Server Component)
             ================================================================ */}
          <div className="space-y-7 lg:sticky lg:top-28 lg:col-span-5">
            <SectionReveal className="space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <span>03 / Experience Timeline</span>
              </div>

              <h2 className="font-heading text-3xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                <KineticTextReveal text="Hands-on delivery across" />{" "}
                <KineticTextReveal text="web, health & fintech." delay={0.12} className="text-primary" />
              </h2>

              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                From Kotlin internships and custom PHP architecture platforms to offline
                elderly healthcare PWAs, 11 MQL5 trading releases, and fintech portals,
                every role sharpened how I ship dependable software under real constraints.
              </p>

              {/* Compact 3-Stat Journey Proof Pill Box */}
              <StaggerGroup className="grid grid-cols-3 gap-2 rounded-2xl border border-border-strong bg-surface/90 p-3.5 sm:p-4">
                {PROFILE.journeyHighlights.map((item, idx) => {
                  const Icon = STAT_ICONS[idx] ?? Sparkles;
                  return (
                    <StaggerItem
                      key={item.label}
                      className={`flex min-w-0 flex-col items-start gap-1 ${
                        idx > 0 ? "border-l border-border pl-2.5 sm:pl-3" : ""
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                        <span className="font-heading text-base font-bold text-foreground tabular-nums sm:text-xl">
                          {item.value}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] leading-tight text-muted">
                        {item.label}
                      </span>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </SectionReveal>

            {/* Borderless Seamlessly-Blended Workstation Visual with Scroll Parallax */}
            <ScrollDepthParallax distance={18} className="relative hidden lg:block">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full opacity-70"
                style={{
                  background:
                    "radial-gradient(circle at 50% 56%, var(--primary-glow) 0%, var(--primary-soft) 45%, transparent 74%)",
                }}
              />
              <div className="studio-visual-blend relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/redesign/hero-stack-laptop.jpg"
                  alt="VM developer workstation surrounded by floating tech stack tiles"
                  fill
                  sizes="480px"
                  className="animate-studio-float scale-[1.06] object-cover"
                />
              </div>
            </ScrollDepthParallax>
          </div>

          {/* ================================================================
              RIGHT VERTICAL TIMELINE RAIL & CARDS (Client Island)
             ================================================================ */}
          <ExperienceTimeline />
        </div>
      </div>
    </section>
  );
}

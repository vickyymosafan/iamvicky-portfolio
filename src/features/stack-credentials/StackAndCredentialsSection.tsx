import React from "react";
import {
  Award,
  ExternalLink,
  FileDown,
  GraduationCap,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { CERTIFICATIONS, EDUCATION, LEADERSHIP } from "@/content/credentials";
import { PROFILE } from "@/content/profile";
import { AnimatedSvgPath, RippleLink, SmoothScrollLink } from "@/shared/motion";
import { SpecularTiltCard } from "@/shared/motion/motioncraft-primitives";
import { SkillFilterPanel } from "@/features/stack-credentials/SkillFilterPanel";

/**
 * MotionCraft Paket A Chapter 06 — `bento-asymmetric-telemetry`:
 * - Tailwind v4 `@container` 12-column asymmetric Bento Grid.
 * - Combines the 7-col rAF cursor-spotlight Stack Matrix, 5-col Liquid Glass Specular
 *   Engineer Pass with live SVG telemetry wave, Education monograph, 8 Google Cloud AI badges,
 *   and Community Leadership strip.
 */
export function StackAndCredentialsSection() {
  return (
    <section
      id="stack"
      aria-label="Chapter 06 — Asymmetric Telemetry Bento and Credentials"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>06 // ASYMMETRIC TELEMETRY BENTO</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl">
              Engineered Stack,{" "}
              <span className="text-primary">Academic Rigor &amp; Proof.</span>
            </h2>
          </div>

          <RippleLink
            href={PROFILE.cvPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Download Full Resume (PDF)</span>
          </RippleLink>
        </div>

        {/* Row 1: 7-Col Interactive Stack Matrix + 5-Col Liquid Glass Specular Telemetry Pass */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <SkillFilterPanel />

          <div className="lg:col-span-5">
            <SpecularTiltCard
              maxDeg={7}
              className="mc-liquid-glass flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-chamfer text-[11px] font-bold tracking-[0.18em] uppercase text-accent">
                    02 // ENGINEER TELEMETRY PASS
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    VERIFIED
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {PROFILE.aboutShortBio}
                  </p>
                </div>

                {/* Live Telemetry Numbers */}
                <div className="grid grid-cols-3 gap-2.5 border-y border-border py-4">
                  {PROFILE.careerHighlights.map((highlight) => (
                    <div key={highlight.label} className="space-y-0.5">
                      <div
                        className={`font-heading text-2xl font-bold tabular-nums ${
                          highlight.tone === "primary"
                            ? "text-primary"
                            : highlight.tone === "accent"
                            ? "text-accent"
                            : "text-foreground"
                        }`}
                      >
                        {highlight.value}
                      </div>
                      <div className="font-mono text-[11px] leading-tight text-muted">
                        {highlight.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Animated Luminous Telemetry Wave */}
                <div className="rounded-2xl border border-border bg-background/70 p-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase text-muted">
                    <span>QUALITY GATE SIGNAL</span>
                    <span className="text-primary">60FPS · 0 ERRORS</span>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 44"
                    className="h-11 w-full"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="bento-wave-grad" x1="0%" y1="50%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="#f5a623" stopOpacity="0.25" />
                        <stop offset="52%" stopColor="#ffe39e" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    <AnimatedSvgPath
                      d="M 4 34 C 52 30, 74 12, 128 16 C 180 20, 206 34, 256 26 C 282 22, 300 12, 316 6"
                      stroke="url(#bento-wave-grad)"
                    />
                    <circle cx="128" cy="16" r="4.5" fill="#07090e" stroke="#f5a623" strokeWidth="2" />
                    <circle cx="256" cy="26" r="4.5" fill="#07090e" stroke="#38bdf8" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <SmoothScrollLink
                  href="#contact"
                  scrollOffset={-84}
                  className="cta-glow mc-chamfer-btn inline-flex min-h-11 w-full items-center justify-center bg-primary px-5 py-2.5 font-chamfer text-xs font-bold tracking-[0.14em] uppercase text-primary-foreground hover:bg-primary-hover"
                >
                  Start a Technical Conversation
                </SmoothScrollLink>
                <p className="text-center font-mono text-[11px] text-muted">
                  &ldquo;{PROFILE.motto}&rdquo;
                </p>
              </div>
            </SpecularTiltCard>
          </div>
        </div>

        {/* Row 2: 5-Col Education Monograph + 7-Col Google Cloud & AI Certifications */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education Tile */}
          <div className="@container rounded-3xl border border-border bg-surface/90 p-6 sm:p-7 lg:col-span-5">
            <div className="mb-5 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  03 // ACADEMIC FOUNDATION
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  Education &amp; Thesis
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-2xl border border-border bg-background/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted">{edu.period}</span>
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {edu.highlight}
                    </span>
                  </div>
                  <h4 className="mt-2 font-heading text-base font-bold text-foreground">
                    {edu.institution}
                  </h4>
                  <p className="text-xs font-medium text-ink-secondary">{edu.degree}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Bento Tile */}
          <div className="@container rounded-3xl border border-border bg-surface/90 p-6 sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-accent">
                    04 // GOOGLE CLOUD &amp; AI BADGES
                  </span>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {CERTIFICATIONS.length} Verified Certifications
                  </h3>
                </div>
              </div>

              <RippleLink
                href={PROFILE.socials.googleSkills}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-strong bg-background/80 px-4 py-1.5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                <span>Verify Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </RippleLink>
            </div>

            <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
              {CERTIFICATIONS.map((cert, i) => (
                <div
                  key={cert}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-background/70 p-3.5 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-chamfer text-xs font-bold text-primary">
                      0{i + 1}
                    </span>
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold uppercase text-accent">
                      Google Skills
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-sm font-bold leading-snug text-foreground">
                    {cert}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: 12-Col Community & Leadership Telemetry Strip */}
        <div className="@container rounded-3xl border border-border bg-surface/90 p-6 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-primary" aria-hidden="true" />
              <div>
                <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  05 // LEADERSHIP &amp; SPEAKING
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  Community Impact
                </h3>
              </div>
            </div>
            <span className="font-mono text-xs text-muted">
              Indonesian (Native) · English (Technical)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((item) => (
              <div
                key={item.role}
                className="flex flex-col justify-between rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/50"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-primary">
                    {item.period}
                  </span>
                  <h4 className="font-heading text-sm font-bold leading-snug text-foreground">
                    {item.role}
                  </h4>
                  <p className="font-mono text-[11px] text-accent">{item.organization}</p>
                  <p className="pt-1 text-xs leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-primary hover:underline"
                  >
                    <span>@himaforsi_umjember</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

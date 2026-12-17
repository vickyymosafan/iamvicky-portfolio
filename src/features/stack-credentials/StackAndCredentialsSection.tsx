import React from "react";
import {
  BookOpenCheck,
  ExternalLink,
  FileDown,
  GraduationCap,
  ShieldCheck,
  Stamp,
  Users,
  Zap,
} from "lucide-react";
import {
  EDUCATION,
  HONORS_AWARDS,
  LEADERSHIP,
  PUBLICATIONS,
} from "@/content/credentials";
import { PROFILE } from "@/content/profile";
import { AnimatedSvgPath, RippleLink, SmoothScrollLink } from "@/shared/motion";
import { SpecularTiltCard } from "@/shared/motion/motioncraft-primitives";
import { SkillFilterPanel } from "@/features/stack-credentials/SkillFilterPanel";
import { CertificationFilterPanel } from "@/features/stack-credentials/CertificationFilterPanel";

/**
 * MotionCraft Paket A Chapter 06 — `bento-asymmetric-telemetry`:
 * - Tailwind v4 `@container` 12-column asymmetric Bento Grid.
 * - Combines the 7-col rAF cursor-spotlight Stack Matrix, 5-col Liquid Glass Specular
 *   Engineer Pass, Peer-Reviewed Journal Publications, Registered IP Copyright (HAKI / DJKI),
 *   Education Monograph, interactive 22-Certification Credentials Panel, and Community Leadership.
 */
export function StackAndCredentialsSection() {
  return (
    <section
      id="stack"
      aria-label="Chapter 06 — Technical Stack, Research Publications, IP, and Credentials"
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
              <span className="text-primary">Publications &amp; Verified Proof.</span>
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
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-chamfer text-[11px] font-bold tracking-[0.18em] uppercase text-accent">
                    02 // ENGINEER TELEMETRY PASS
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    LINKEDIN SYNCED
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
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase text-muted">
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

        {/* Row 2: 7-Col Peer-Reviewed Journal Publications + 5-Col Registered IP Copyright (HAKI / DJKI) */}
        <div id="publications" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Peer-Reviewed Publications Tile */}
          <div className="@container rounded-3xl border border-border bg-surface/90 p-6 sm:p-7 lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5">
              <BookOpenCheck className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  03 // PEER-REVIEWED RESEARCH
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  Published Journal Papers ({PUBLICATIONS.length})
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {PUBLICATIONS.map((pub) => (
                <article
                  key={pub.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-background/70 p-4 transition-colors hover:border-primary/55 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-muted">
                      PAPER {pub.index} · {pub.date}
                    </span>
                    <span className="rounded-full border border-primary/35 bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {pub.metricsBadge}
                    </span>
                  </div>

                  <h4 className="font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
                    {pub.title}
                  </h4>

                  <p className="font-mono text-xs text-accent">{pub.publisher}</p>

                  <p className="text-xs leading-relaxed text-ink-secondary">{pub.summary}</p>

                  <div className="pt-1">
                    <a
                      href={pub.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-1.5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                    >
                      <span>Read Published Paper</span>
                      <ExternalLink className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Registered Intellectual Property (HAKI / DJKI) Tile */}
          <div className="@container flex flex-col justify-between rounded-3xl border border-primary/40 bg-surface/95 p-6 sm:p-7 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Stamp className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-accent">
                    04 // INTELLECTUAL PROPERTY
                  </span>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Registered Software Copyright
                  </h3>
                </div>
              </div>

              {HONORS_AWARDS.map((award) => (
                <div
                  key={award.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border-strong/70 bg-background/75 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-muted">
                      ISSUED {award.date.toUpperCase()}
                    </span>
                    <span className="rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                      {award.registryBadge}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-heading text-lg font-bold leading-snug text-foreground">
                      {award.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-primary">{award.issuer}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary">{award.summary}</p>

                  <div className="border-t border-border pt-4">
                    <RippleLink
                      href={award.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mc-chamfer-btn inline-flex min-h-11 w-full items-center justify-center gap-2 bg-primary px-4 py-2 font-chamfer text-xs font-bold tracking-[0.1em] uppercase text-primary-foreground hover:bg-primary-hover"
                    >
                      <span>Verify Official PDKI Record</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </RippleLink>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted">
              Indexed on Indonesia&apos;s Directorate General of Intellectual Property (DJKI)
              database and SINTA national research portal.
            </p>
          </div>
        </div>

        {/* Row 3: 5-Col Education & Training + 7-Col Interactive 22 Verified Credentials Panel */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education Tile */}
          <div className="@container rounded-3xl border border-border bg-surface/90 p-6 sm:p-7 lg:col-span-5">
            <div className="mb-5 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  04B // ACADEMIC FOUNDATION
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  Education &amp; Specialized Tracks
                </h3>
              </div>
            </div>

            <div className="space-y-3.5">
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

          {/* 22 Verified Certifications Interactive Bento Tile */}
          <CertificationFilterPanel />
        </div>

        {/* Row 4: 12-Col Community Leadership & Volunteering Strip */}
        <div className="@container rounded-3xl border border-border bg-surface/90 p-6 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <span className="font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  06 // LEADERSHIP, SPEAKING &amp; VOLUNTEERING
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  Community Impact
                </h3>
              </div>
            </div>
            <span className="font-mono text-xs text-muted">
              Indonesian (Native) · English (Professional Working)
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
                    className="mt-3 inline-flex min-h-9 items-center gap-1.5 font-mono text-[11px] font-semibold text-primary hover:underline"
                  >
                    <span>{item.linkLabel ?? "View Showcase"}</span>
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

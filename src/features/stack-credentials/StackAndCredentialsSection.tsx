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
import { IssuerSeal } from "@/features/stack-credentials/IssuerSeal";

/**
 * Chapter 06 — Competencies, research, and verified credentials:
 * - Clean 12-column bento with aligned card headers, consistent radii/spacing, and
 *   equal-height rows: Stack Matrix + Engineer Pass, Publications + HAKI,
 *   Education + 22 Certifications, and Community Leadership.
 */
export function StackAndCredentialsSection() {
  return (
    <section
      id="stack"
      aria-label="Stack teknis, riset, kekayaan intelektual, dan kredensial"
      className="relative overflow-hidden border-t border-border py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_4%,rgba(125,211,252,0.08),transparent_30%),radial-gradient(circle_at_6%_92%,rgba(200,241,105,0.07),transparent_32%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />

      <div className="relative mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-chamfer text-xs font-semibold tracking-[0.2em] uppercase text-primary">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>06 // KOMPETENSI, RISET, DAN KREDENSIAL</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.025em] text-foreground sm:text-5xl">
              Stack engineering,{" "}
              <span className="text-primary">riset, dan bukti terverifikasi.</span>
            </h2>
            <p
              aria-label="Lead galeri"
              className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base"
            >
              Setiap klaim di halaman ini bisa dilacak ke sumbernya.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              Kompetensi teknis, publikasi, kekayaan intelektual, dan kredensial yang dapat
              ditelusuri langsung ke sumber resminya.
            </p>
          </div>

          <RippleLink
            href={PROFILE.cvPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            <FileDown className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Unduh CV lengkap (PDF)</span>
          </RippleLink>
        </div>

        {/* Row 1: Full-Width Interactive Stack Matrix */}
        <SkillFilterPanel />

        {/* Row 2: 4-Col Engineer Pass + 8-Col Peer-Reviewed Publications */}
        <div id="publications" className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <SpecularTiltCard
              maxDeg={7}
              className="mc-liquid-glass relative z-10 flex h-full flex-col justify-between rounded-3xl p-5 sm:p-7"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent-soft text-accent">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-accent">
                        02 // PROFIL TEKNIS
                      </span>
                      <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground sm:text-2xl">
                        {PROFILE.fullName}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary-soft px-2.5 py-0.5 font-mono text-[10px] font-bold text-primary">
                    REKAM TERVERIFIKASI
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {PROFILE.aboutShortBio}
                </p>

                {/* Live Telemetry Numbers */}
                <dl className="grid grid-cols-3 gap-2 border-y border-border py-4 sm:gap-3">
                  {PROFILE.careerHighlights.map((highlight) => (
                    <div
                      key={highlight.label}
                      className="flex min-w-0 flex-col border-l border-border/70 pl-2.5 first:border-l-0 first:pl-0 sm:pl-3"
                    >
                      <dt className="order-2 mt-1 font-mono text-[10px] leading-tight text-muted sm:text-[11px]">
                        {highlight.label}
                      </dt>
                      <dd
                        className={`order-1 font-heading text-xl font-bold tabular-nums sm:text-2xl ${
                          highlight.tone === "primary"
                            ? "text-primary"
                            : highlight.tone === "accent"
                              ? "text-accent"
                              : "text-foreground"
                        }`}
                      >
                        {highlight.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Animated Emerald-Sky Telemetry Wave */}
                <div className="rounded-2xl border border-border bg-background/70 p-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    <span>JEJAK PENGIRIMAN</span>
                    <span className="text-primary">IPK 3.94 · 2 JURNAL · 1 HAKI</span>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 44"
                    className="h-11 w-full"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="bento-wave-grad" x1="0%" y1="50%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="#C8F169" stopOpacity="0.3" />
                        <stop offset="52%" stopColor="#F1EEE5" stopOpacity="0.92" />
                        <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    <AnimatedSvgPath
                      d="M 4 34 C 52 30, 74 12, 128 16 C 180 20, 206 34, 256 26 C 282 22, 300 12, 316 6"
                      stroke="url(#bento-wave-grad)"
                    />
                    <circle cx="128" cy="16" r="4.5" fill="#07110F" stroke="#C8F169" strokeWidth="2" />
                    <circle cx="256" cy="26" r="4.5" fill="#07110F" stroke="#7DD3FC" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <SmoothScrollLink
                  href="#contact"
                  scrollOffset={-84}
                  className="cta-glow mc-chamfer-btn inline-flex min-h-11 w-full items-center justify-center bg-primary px-5 py-2.5 font-chamfer text-xs font-bold tracking-[0.14em] uppercase text-primary-foreground hover:bg-primary-hover"
                >
                  Mulai percakapan teknis
                </SmoothScrollLink>
                <p className="text-center font-mono text-[11px] leading-relaxed text-muted">
                  &ldquo;{PROFILE.motto}&rdquo;
                </p>
              </div>
            </SpecularTiltCard>
          </div>

          {/* Publications Tile */}
          <div className="flex min-w-0 flex-col rounded-3xl border border-border bg-surface/90 p-5 sm:p-7 lg:col-span-8">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary-soft text-primary">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  03 // RISET TINJAU SEJAWAT
                </span>
                <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground">
                  Publikasi jurnal ({PUBLICATIONS.length})
                </h3>
              </div>
            </div>

            <div className="mt-5 grid flex-1 grid-cols-1 gap-4">
              {PUBLICATIONS.map((pub) => (
                <article
                  key={pub.id}
                  className="gallery-reveal relative flex flex-col gap-2.5 overflow-hidden rounded-2xl border border-border bg-background/70 p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-primary/55 hover:bg-background/85 hover:shadow-[0_12px_32px_-14px_rgba(200,241,105,0.2)] sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-muted">
                      ARTIKEL {pub.index} · {pub.date}
                    </span>
                    <span className="rounded-full border border-primary/35 bg-primary-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {pub.metricsBadge}
                    </span>
                  </div>

                  <h4 className="font-heading text-base font-bold leading-snug text-foreground sm:text-lg">
                    {pub.title}
                  </h4>

                  <p className="font-mono text-[11px] leading-relaxed text-accent">
                    {pub.publisher}
                  </p>

                  <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {pub.summary}
                  </p>

                  <div className="mt-auto pt-1">
                    <a
                      href={pub.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-1.5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                    >
                      <span>Baca publikasi</span>
                      <ExternalLink className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>

        {/* Row 3: 4-Col Registered IP (HAKI / DJKI) + 8-Col Education & Training */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Registered Intellectual Property (HAKI / DJKI) Tile */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-primary/35 bg-surface/95 p-5 sm:p-7 lg:col-span-4">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent-soft text-accent">
                  <Stamp className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-accent">
                    04 // KEKAYAAN INTELEKTUAL
                  </span>
                  <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground">
                    Hak cipta perangkat lunak terdaftar
                  </h3>
                </div>
              </div>

              {HONORS_AWARDS.map((award) => (
                <div
                  key={award.id}
                  className="gallery-reveal flex flex-col gap-4 rounded-2xl border border-border-strong/70 bg-background/75 p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/55 hover:bg-background/90 hover:shadow-[0_12px_32px_-14px_rgba(255,138,114,0.22)] sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <IssuerSeal
                      issuer="Direktorat Jenderal Kekayaan Intelektual (DJKI), Indonesia"
                      className="h-12 w-12 shrink-0 opacity-90 sm:h-14 sm:w-14"
                    />
                    <span className="rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      {award.registryBadge}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] font-semibold text-muted">
                    DITERBITKAN {award.date.toUpperCase()}
                  </span>

                  <div>
                    <h4 className="font-heading text-lg font-bold leading-snug text-foreground">
                      {award.title}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-primary">
                      {award.issuer}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary">{award.summary}</p>

                  <div className="border-t border-border pt-4">
                    <RippleLink
                      href={award.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mc-chamfer-btn inline-flex min-h-11 w-full items-center justify-center gap-2 bg-primary px-4 py-2 font-chamfer text-xs font-bold tracking-[0.1em] uppercase text-primary-foreground hover:bg-primary-hover"
                    >
                      <span>Verifikasi catatan resmi PDKI</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </RippleLink>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted">
              Tercatat di pangkalan data DJKI dan portal riset nasional SINTA.
            </p>
          </div>

          {/* Education Tile */}
          <div className="flex min-w-0 flex-col rounded-3xl border border-border bg-surface/90 p-5 sm:p-7 lg:col-span-8">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary-soft text-primary">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  05 // FONDASI AKADEMIK
                </span>
                <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground">
                  Pendidikan dan jalur khusus
                </h3>
              </div>
            </div>

            <div className="mt-5 flex flex-1 flex-col gap-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="gallery-reveal rounded-2xl border border-border bg-background/70 p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-primary/50 hover:bg-background/85 hover:shadow-[0_10px_28px_-12px_rgba(125,211,252,0.2)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-muted">
                      {edu.period}
                    </span>
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      {edu.highlight}
                    </span>
                  </div>
                  <h4 className="mt-2 font-heading text-base font-bold leading-snug text-foreground">
                    {edu.institution}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold leading-relaxed text-ink-secondary">
                    {edu.degree}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{edu.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 4: Full-Width 22 Verified Certifications Interactive Bento Tile */}
        <CertificationFilterPanel />

        {/* Row 5: 12-Col Community Leadership & Volunteering Strip */}
        <div className="rounded-3xl border border-border bg-surface/90 p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary-soft text-primary">
                <Users className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-chamfer text-[11px] font-bold tracking-[0.16em] uppercase text-primary">
                  07 // KEPEMIMPINAN DAN KONTRIBUSI
                </span>
                <h3 className="mt-0.5 font-heading text-xl font-bold leading-tight text-foreground">
                  Dampak komunitas
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-muted">
              Bahasa Indonesia (penutur asli) · Inggris (profesional)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((item) => (
              <div
                key={item.role}
                className="gallery-reveal flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-background/70 p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-primary/50 hover:bg-background/85 hover:shadow-[0_10px_28px_-12px_rgba(200,241,105,0.18)]"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-primary">
                    {item.period}
                  </span>
                  <h4 className="font-heading text-sm font-bold leading-snug text-foreground">
                    {item.role}
                  </h4>
                  <p className="font-mono text-[11px] leading-relaxed text-accent">
                    {item.organization}
                  </p>
                  <p className="pt-1 text-xs leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-9 items-center gap-1.5 font-mono text-[11px] font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    <span>{item.linkLabel ?? "Lihat dokumentasi"}</span>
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

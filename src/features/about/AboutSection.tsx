import React from "react";
import { ArrowUpRight } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";

const PILLARS = [
  {
    number: "01",
    title: "Produk yang bisa dipakai",
    body: "Dibangun dari masalah nyata, bukan sekadar tampilan: alur yang dipahami pengguna sebelum satu baris UI ditulis.",
  },
  {
    number: "02",
    title: "Sistem yang bisa diuji",
    body: "Kontrak API, skema data, dan quality gate yang eksplisit sehingga setiap klaim bisa diverifikasi ulang.",
  },
  {
    number: "03",
    title: "Keputusan yang bisa dijelaskan",
    body: "Setiap pilihan teknis tercatat dengan alasannya, dari PRD dan ERD sampai keputusan rilis.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="Tentang Vicky Mosafan"
      className="relative overflow-hidden border-t border-border bg-surface/40 px-5 py-24 sm:px-8 sm:py-32"
    >
      <span
        aria-hidden="true"
        className="about-reveal pointer-events-none absolute -right-6 -top-14 select-none font-display text-[clamp(11rem,26vw,22rem)] font-semibold leading-none tracking-[-0.08em] text-foreground/[0.04] sm:-top-20"
      >
        07
      </span>
      <span
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div className="about-reveal">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">
              {HOME_COPY.about.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-foreground">
              {HOME_COPY.about.title}
            </h2>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] leading-relaxed text-muted">
              <span className="text-primary">{PROFILE.location}</span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span>{PROFILE.availability}</span>
            </p>
          </div>

          <div className="about-reveal">
            <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary">
              {HOME_COPY.about.body}
            </p>

            <ol className="mt-10 grid gap-0 border-t border-border sm:grid-cols-3">
              {PILLARS.map((pillar, index) => (
                <li
                  key={pillar.number}
                  className={`group relative border-border pb-8 pt-6 sm:pr-6 ${index > 0 ? "border-t sm:border-t-0 sm:pl-6" : ""}`}
                >
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-primary">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {pillar.body}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lihat kode dan eksperimen di GitHub"
                className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-bold tracking-[0.12em] text-primary hover:text-primary-hover"
              >
                LIHAT KODE DAN EKSPERIMEN
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#stack"
                className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-ink-secondary hover:text-foreground"
              >
                LIHAT BUKTI
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#workflow"
                className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-ink-secondary hover:text-foreground"
              >
                CARA KERJA
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

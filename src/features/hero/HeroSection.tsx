"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, FileDown, MapPin } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { RippleLink } from "@/shared/motion/ripple";
import { SystemObject } from "@/shared/motion/SystemObject";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="hero" aria-label="Vicky Mosafan — Product Engineer dan AI Systems Engineer" className="relative isolate overflow-hidden px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_22%,rgba(200,241,105,0.13),transparent_30%),linear-gradient(180deg,#07110F_0%,#0E1C18_72%,#07110F_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-24 -z-10 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,0.98fr)] lg:gap-6">
        <div className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.18em] text-primary sm:text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary-soft px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" aria-hidden="true" />
              TERSEDIA UNTUK KOLABORASI
            </span>
            <span className="text-muted">{HOME_COPY.hero.eyebrow}</span>
          </div>

          <h1 className="max-w-4xl font-display text-[clamp(3.2rem,8vw,7.8rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-foreground">
            Saya membangun produk digital yang <span className="text-primary">tahan diuji.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {HOME_COPY.hero.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollTo("#projects", -92)} className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-5 font-mono text-xs font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary-hover">
              {HOME_COPY.hero.explore}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden="true" />
            </button>
            <RippleLink href={PROFILE.cvPdfPath} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-5 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary">
              <FileDown className="h-4 w-4" aria-hidden="true" />
              {HOME_COPY.hero.downloadCv}
            </RippleLink>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-2 border-y border-border py-4 sm:gap-6">
            {HOME_COPY.hero.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{metric.value}</p>
                <p className="mt-1 font-mono text-[10px] leading-tight text-muted sm:text-xs">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {PROFILE.location}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] lg:justify-self-end">
          <div className="absolute inset-6 overflow-hidden rounded-[2.5rem] border border-primary/20 bg-surface/50 shadow-[0_30px_90px_-50px_rgba(0,0,0,.95)]">
            <Image src="/assets/studio-plate.webp" alt="Studio emerald untuk sistem produk Vicky Mosafan" className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-screen" width={1600} height={1066} priority />
            <Image src="/assets/studio-cutout.webp" alt="" aria-hidden="true" className="absolute bottom-0 left-1/2 z-10 h-[82%] w-auto max-w-none -translate-x-1/2 object-contain opacity-70 mix-blend-screen" width={1600} height={1066} priority />
            <Image src="/assets/lanyard-badge.webp" alt="" aria-hidden="true" className="absolute right-5 top-5 z-20 h-32 w-auto rotate-3 opacity-75" width={900} height={1200} priority />
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" aria-hidden="true" />
          </div>
          <div className="absolute left-4 top-3 rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-muted">SYSTEM / 001</div>
          <div className="relative z-10"><SystemObject /></div>
          <div className="pointer-events-none absolute bottom-2 right-0 max-w-[220px] rounded-2xl border border-border bg-surface/85 p-3 shadow-xl backdrop-blur-sm">
            <p className="font-mono text-[10px] leading-relaxed text-muted">{HOME_COPY.hero.objectLabel}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl items-center justify-between border-t border-border pt-4 font-mono text-[10px] tracking-[0.16em] text-muted sm:mt-20">
        <span>SCROLL UNTUK MENJELAJAHI</span>
      <button type="button" onClick={() => scrollTo("#workflow", -92)} className="inline-flex items-center gap-2 text-primary hover:text-primary-hover">
          CARA KERJA <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

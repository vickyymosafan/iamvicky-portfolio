import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";

export function AboutSection() {
  return (
    <section id="about" aria-label="Tentang Vicky Mosafan" className="border-t border-border bg-surface/40 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div><p className="font-mono text-xs font-semibold tracking-[.2em] text-primary">{HOME_COPY.about.eyebrow}</p><h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[.92] tracking-[-.06em] text-foreground">{HOME_COPY.about.title}</h2></div>
        <div><p className="max-w-2xl text-lg leading-relaxed text-ink-secondary">{HOME_COPY.about.body}</p><div className="mt-8 grid gap-3 sm:grid-cols-3">{["Produk yang bisa dipakai", "Sistem yang bisa diuji", "Keputusan yang bisa dijelaskan"].map((item) => <div key={item} className="rounded-2xl border border-border bg-background/50 p-4"><CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" /><p className="mt-5 font-display text-lg font-semibold text-foreground">{item}</p></div>)}</div><a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[.12em] text-primary hover:text-primary-hover">LIHAT KODE DAN EKSPERIMEN <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}

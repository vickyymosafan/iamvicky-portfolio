"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, FileDown, MapPin, ShieldCheck } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { RippleLink } from "@/shared/motion/ripple";
import { useIsReducedMotionHydrated } from "@/shared/motion/tokens";

/**
 * Cinematic editorial hero:
 * - Emerald studio plate + pixel-aligned transparent cutout, giant Anton display type,
 *   Caveat Brush script accent, and a swaying lanyard ID badge.
 * - Compositor-only scroll parallax guarded by prefers-reduced-motion; CSS keyframes
 *   default to visible rest states so nothing is hidden when motion is reduced.
 */
export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      if (stageRef.current) stageRef.current.style.transform = "";
      if (wordmarkRef.current) wordmarkRef.current.style.transform = "";
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(0, ${(progress * 9).toFixed(2)}%, 0)`;
      }
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `translate3d(0, ${(-progress * 14).toFixed(2)}%, 0)`;
      }
    };
    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Vicky Mosafan — Product Engineer dan AI Systems Engineer"
      className="relative isolate overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-14 sm:pt-32 lg:flex lg:min-h-[100svh] lg:flex-col lg:pb-8 lg:pt-28"
    >
      {/* Ambient emerald stage light + architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(56%_48%_at_82%_18%,rgba(200,241,105,0.14),transparent_58%),radial-gradient(46%_42%_at_4%_78%,rgba(125,211,252,0.10),transparent_60%),linear-gradient(180deg,#07110F_0%,#0C1A16_58%,#07110F_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_38%,black,transparent_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 -z-10 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        {/* Studio status strip */}
        <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-primary sm:text-[11px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary-soft px-3 py-1.5 backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]"
              aria-hidden="true"
            />
            TERSEDIA UNTUK KOLABORASI
          </span>
          <span className="text-muted">{HOME_COPY.hero.eyebrow}</span>
          <span className="inline-flex items-center gap-1.5 text-muted lg:ml-auto">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {PROFILE.location}
          </span>
        </div>

        <div className="mt-8 grid items-center gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Editorial display copy */}
          <div className="min-w-0 lg:col-span-7">
            <h1 className="hero-rise hero-rise-delay-1 font-cinematic text-[clamp(3.1rem,7.2vw,6.4rem)] uppercase leading-[0.87] tracking-[0.004em] text-foreground">
              <span className="block">Saya membangun</span>{" "}
              <span className="block text-foreground/90">produk digital</span>{" "}
              <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 sm:mt-2">
                <span className="font-body text-[0.3em] font-semibold uppercase tracking-[0.22em] text-muted">
                  yang
                </span>
                <span className="relative inline-block -rotate-2 font-script text-[1.14em] normal-case leading-[0.88] tracking-normal text-primary">
                  {HOME_COPY.hero.scriptAccent}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 12"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-2.5 w-full text-primary/70"
                  >
                    <path
                      d="M3 8.5C48 2.5 96 10 144 5.5C178 2.8 210 6.5 237 3.5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="hero-rise hero-rise-delay-2 mt-7 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:mt-8 sm:text-base lg:text-lg">
              {HOME_COPY.hero.body}
            </p>

            <div className="hero-rise hero-rise-delay-2 mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <button
                type="button"
                onClick={() => scrollTo("#projects", -88)}
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-5 font-mono text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                {HOME_COPY.hero.explore}
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              <RippleLink
                href={PROFILE.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-5 font-mono text-xs font-semibold text-foreground backdrop-blur-sm hover:border-primary hover:text-primary"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                {HOME_COPY.hero.downloadCv}
              </RippleLink>
            </div>

            <dl className="hero-rise hero-rise-delay-3 mt-9 grid max-w-lg grid-cols-3 gap-3 border-y border-border py-4 sm:mt-10 sm:gap-5">
              {HOME_COPY.hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex min-w-0 flex-col border-l border-border/70 pl-3 first:border-l-0 first:pl-0 sm:pl-5"
                >
                  <dt className="order-2 mt-1.5 font-mono text-[10px] leading-tight text-muted sm:text-[11px]">
                    {metric.label}
                  </dt>
                  <dd className="order-1 font-cinematic text-2xl leading-none tracking-wide text-primary sm:text-3xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Cinematic studio stage */}
          <div className="relative min-w-0 lg:col-span-5">
            <div
              ref={stageRef}
              className="relative mx-auto w-full max-w-[520px] will-change-transform"
            >
              <div className="hero-stage-reveal relative aspect-[4/5] w-full overflow-hidden rounded-[2.25rem] border border-border-strong/70 bg-surface shadow-[0_40px_120px_-54px_rgba(0,0,0,0.98),inset_0_1px_0_rgba(247,246,239,0.14)] sm:aspect-[5/4] lg:aspect-[17/20]">
                {/* Emerald studio plate — scaled to frame height so it registers with the cutout */}
                <Image
                  src="/assets/studio-plate.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 92vw"
                  className="object-cover object-center opacity-90"
                  priority
                />

                {/* Cinematic vignette + bottom ink fade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_62%_at_50%_36%,transparent_38%,rgba(7,17,15,0.72)_100%),linear-gradient(180deg,rgba(7,17,15,0.42)_0%,transparent_24%,rgba(7,17,15,0.12)_58%,rgba(7,17,15,0.94)_100%)]"
                />

                {/* Giant vertical wordmark behind the subject */}
                <div
                  ref={wordmarkRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 will-change-transform"
                >
                  <span className="block rotate-180 font-cinematic text-[clamp(3.6rem,6.6vw,5.6rem)] uppercase leading-none tracking-[0.08em] text-foreground/[0.11] [mask-image:linear-gradient(to_bottom,transparent_2%,black_24%,black_74%,transparent_98%)] [writing-mode:vertical-rl]">
                    Vicky Mosafan
                  </span>
                </div>

                {/* Pixel-aligned transparent subject cutout */}
                <Image
                  src="/assets/studio-cutout.webp"
                  alt="Product Engineer memegang laptop di studio emerald"
                  width={1600}
                  height={1066}
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 92vw"
                  className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_26px_40px_rgba(0,0,0,0.45)]"
                  priority
                />

                {/* Hanging lanyard badge with blank card lettering */}
                <div className="pointer-events-none absolute right-[4%] top-0 z-10 h-[52%] origin-top sm:h-[56%] lg:h-[50%]">
                  <div className="hero-lanyard-sway relative h-full">
                    <Image
                      src="/assets/lanyard-badge.webp"
                      alt=""
                      aria-hidden="true"
                      width={900}
                      height={1200}
                      priority
                      className="h-full w-auto object-contain object-top drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute left-1/2 top-[70%] w-[30%] -translate-x-1/2 -translate-y-1/2 -rotate-1 text-center text-[#12201b]"
                    >
                      <span className="block font-mono text-[5px] font-bold tracking-[0.16em] uppercase opacity-70 sm:text-[6px] lg:text-[7px]">
                        Product Engineer
                      </span>
                      <span className="mt-0.5 block font-heading text-[8px] font-extrabold uppercase leading-[1.02] sm:text-[10px] lg:text-[10px]">
                        Vicky
                        <br />
                        Mosafan
                      </span>
                      <span className="mt-0.5 block font-mono text-[5px] font-bold tracking-[0.16em] uppercase opacity-70 sm:text-[6px] lg:text-[7px]">
                        ID · 001
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stage tag capsule */}
                <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-foreground backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]"
                    aria-hidden="true"
                  />
                  {HOME_COPY.hero.stageTag}
                </div>

                {/* Bottom caption glass */}
                <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background/75 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[9px] font-semibold leading-snug tracking-[0.1em] text-foreground uppercase sm:text-[10px] sm:tracking-[0.12em]">
                      {HOME_COPY.hero.stageCaption}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] leading-snug text-muted">
                      {HOME_COPY.hero.objectLabel}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-primary-soft text-primary">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Tilted script annotation */}
              <div className="pointer-events-none absolute -left-2 -top-5 z-20 hidden -rotate-6 rounded-2xl border border-primary/35 bg-background/85 px-3.5 py-2 font-script text-lg leading-none text-primary shadow-xl backdrop-blur-md sm:block">
                dibangun untuk diuji
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll rail */}
        <div className="hero-rise hero-rise-delay-3 mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[10px] tracking-[0.16em] text-muted sm:mt-12">
          <span className="inline-flex items-center gap-2">
            <span
              className="hero-scroll-bead h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]"
              aria-hidden="true"
            />
            {HOME_COPY.hero.scrollHint}
          </span>
          <button
            type="button"
            onClick={() => scrollTo("#workflow", -88)}
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-primary transition-colors hover:border-primary hover:text-primary-hover"
          >
            CARA KERJA
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

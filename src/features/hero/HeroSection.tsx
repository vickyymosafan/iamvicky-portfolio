"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, FileDown, MapPin } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { RippleLink } from "@/shared/motion/ripple";
import { useIsReducedMotionHydrated } from "@/shared/motion/tokens";

/**
 * Full-bleed cinematic hero:
 * - One continuous film frame: emerald studio plate, pixel-aligned cutout, giant
 *   horizontal wordmark behind the subject, and a lanyard badge hanging from the
 *   top edge of the frame.
 * - The left side is graded into ink so the editorial headline sits inside the
 *   photograph instead of beside it.
 * - Compositor-only scroll parallax (locked plate+subject frame, wordmark, copy)
 *   guarded by prefers-reduced-motion and disabled on coarse pointers / below lg.
 */
export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motionQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    let rafId = 0;

    const reset = () => {
      section.style.setProperty("--hero-p", "0");
    };

    const update = () => {
      rafId = 0;
      if (shouldReduceMotion || !motionQuery.matches) {
        reset();
        return;
      }
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
      section.style.setProperty("--hero-p", progress.toFixed(4));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const handleQueryChange = () => {
      if (motionQuery.matches) schedule();
      else reset();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionQuery.addEventListener("change", handleQueryChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionQuery.removeEventListener("change", handleQueryChange);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Vicky Mosafan — Product Engineer dan AI Systems Engineer"
      className="hero-film relative isolate overflow-hidden bg-background lg:min-h-[100svh]"
    >
      {/* ------------------------------------------------------------------
          Film stage: plate -> wordmark -> subject -> lanyard -> grade -> frame
         ------------------------------------------------------------------ */}
      <div className="relative z-0 h-[62svh] min-h-[430px] w-full overflow-hidden sm:h-[66svh] lg:absolute lg:inset-0 lg:h-full lg:min-h-0">
        <div className="hero-film-reveal absolute inset-0">
          <div className="hero-film-parallax absolute inset-y-0 right-0 w-full lg:right-[-7%] lg:w-[84%] xl:w-[80%]">
            {/* Emerald studio plate */}
            <Image
              src="/assets/studio-plate.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1024px) 84vw, 100vw"
              className="object-cover object-center [filter:saturate(0.92)_contrast(1.05)_brightness(0.9)]"
              priority
            />

            {/* Giant wordmark behind the subject */}
            <div className="hero-wordmark-reveal pointer-events-none absolute inset-x-0 bottom-[10%] z-[1] overflow-hidden">
              <span className="hero-wordmark block whitespace-nowrap text-center font-cinematic text-[clamp(3.25rem,18vw,15rem)] uppercase leading-[0.72] tracking-[-0.01em] text-foreground/[0.2] [mask-image:linear-gradient(to_bottom,transparent_2%,black_34%,black_100%)]">
                Mosafan
              </span>
            </div>

            {/* Pixel-aligned transparent subject */}
            <div className="absolute inset-0 z-[2]">
              <Image
                src="/assets/studio-cutout.webp"
                alt="Product Engineer memegang laptop di studio emerald"
                fill
                sizes="(min-width: 1024px) 84vw, 100vw"
                className="object-cover object-center [filter:saturate(0.95)_contrast(1.03)_brightness(0.96)] drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
                priority
              />
            </div>

            {/* Hanging lanyard badge */}
            <div className="hero-lanyard-drop pointer-events-none absolute left-[10%] top-0 z-[3] h-[36%] sm:left-[9%] sm:h-[40%] lg:left-auto lg:right-[18%] lg:h-[48%]">
              <div className="hero-lanyard-sway relative h-full origin-top">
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
                  <span className="block font-mono text-[5px] font-bold uppercase tracking-[0.16em] opacity-70 sm:text-[6px] lg:text-[7px]">
                    Product Engineer
                  </span>
                  <span className="mt-0.5 block font-heading text-[8px] font-extrabold uppercase leading-[1.02] sm:text-[10px] lg:text-[10px]">
                    Vicky
                    <br />
                    Mosafan
                  </span>
                  <span className="mt-0.5 block font-mono text-[5px] font-bold uppercase tracking-[0.16em] opacity-70 sm:text-[6px] lg:text-[7px]">
                    ID · 001
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Left ink scrim so the headline lives inside the photograph */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4] hidden bg-[linear-gradient(90deg,#07110F_0%,rgba(7,17,15,0.96)_20%,rgba(7,17,15,0.62)_42%,rgba(7,17,15,0.12)_66%,transparent_100%)] lg:block"
          />

          {/* Mobile top / bottom fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-[26%] bg-gradient-to-b from-background/85 via-background/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[26%] bg-gradient-to-b from-transparent via-background/45 to-background lg:h-[22%]"
          />

          {/* Lens vignette + emerald / sky grade + light beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(120%_90%_at_60%_38%,transparent_36%,rgba(7,17,15,0.42)_74%,rgba(7,17,15,0.86)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(118deg,rgba(125,211,252,0.10)_0%,transparent_34%,rgba(200,241,105,0.10)_100%)] mix-blend-soft-light"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[18%] right-[6%] z-[4] h-[72%] w-[40%] rotate-[16deg] bg-[linear-gradient(180deg,rgba(200,241,105,0.16),transparent_72%)] blur-3xl mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[18%] top-[22%] z-[4] h-[34%] w-[28%] rounded-full bg-primary/10 blur-[90px]"
          />

          {/* Static 35mm grain */}
          <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 z-[5]" />
        </div>

        {/* Viewfinder frame */}
        <div
          aria-hidden="true"
          className="hero-frame-draw pointer-events-none absolute inset-3 z-[6] border border-foreground/10 sm:inset-5"
        >
          <span className="absolute -left-px -top-px h-5 w-5 border-l border-t border-primary/60" />
          <span className="absolute -right-px -top-px h-5 w-5 border-r border-t border-primary/60" />
          <span className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-primary/60" />
          <span className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-primary/60" />
        </div>

        {/* Film lower-third */}
        <div className="hero-frame-draw pointer-events-none absolute bottom-10 left-6 right-6 z-[6] sm:bottom-9 sm:left-9 sm:right-9 lg:bottom-24 lg:left-auto lg:right-10 lg:max-w-xs lg:text-right">
          <span className="mb-2 block h-px w-10 bg-primary/70 lg:ml-auto" />
          <p className="font-mono text-[9px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-foreground/90 [text-shadow:0_1px_14px_rgba(7,17,15,0.9)] sm:text-[10px]">
            {HOME_COPY.hero.stageCaption}
          </p>
          <p className="mt-1 hidden max-w-[34ch] font-mono text-[9px] leading-relaxed text-foreground/60 [text-shadow:0_1px_12px_rgba(7,17,15,0.9)] sm:text-[10px] lg:ml-auto lg:block">
            {HOME_COPY.hero.objectLabel}
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------------
          Editorial content: sits over the film on desktop, below it on mobile
         ------------------------------------------------------------------ */}
      <div className="hero-content-parallax relative z-20 mx-auto flex w-full max-w-[90rem] flex-col px-5 pb-10 pt-8 sm:px-8 lg:min-h-[100svh] lg:justify-between lg:px-10 lg:pb-7 lg:pt-28">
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
          <span className="inline-flex items-center gap-1.5 text-muted">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {PROFILE.location}
          </span>
        </div>

        {/* Headline block */}
        <div className="mt-7 lg:mt-0 lg:flex lg:flex-1 lg:items-center">
          <div className="min-w-0 lg:max-w-[46rem] xl:max-w-[48rem]">
            <h1 className="hero-rise hero-rise-delay-1 font-cinematic text-[clamp(2.5rem,9vw,7.2rem)] uppercase leading-[0.86] tracking-[0.004em] text-foreground [text-shadow:0_2px_30px_rgba(7,17,15,0.45)] lg:text-[clamp(4.2rem,6.6vw,7.2rem)]">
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

            <p className="hero-rise hero-rise-delay-2 mt-6 max-w-xl text-sm leading-relaxed text-ink-secondary [text-shadow:0_1px_18px_rgba(7,17,15,0.6)] sm:mt-7 sm:text-base lg:text-lg">
              {HOME_COPY.hero.body}
            </p>

            <div className="hero-rise hero-rise-delay-2 mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <button
                type="button"
                onClick={() => scrollTo("#projects", -84)}
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary pl-5 pr-1.5 font-mono text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                {HOME_COPY.hero.explore}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 transition-transform duration-200 group-hover:translate-y-0.5">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </span>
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

            <dl className="hero-rise hero-rise-delay-3 mt-8 grid max-w-lg grid-cols-3 gap-3 border-y border-border py-4 sm:mt-10 sm:gap-5">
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
        </div>

        {/* Bottom scroll rail */}
        <div className="hero-rise hero-rise-delay-3 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[10px] tracking-[0.16em] text-muted sm:mt-10 lg:mt-0">
          <span className="inline-flex items-center gap-2">
            <span
              className="hero-scroll-bead h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]"
              aria-hidden="true"
            />
            {HOME_COPY.hero.scrollHint}
          </span>
          <button
            type="button"
            onClick={() => scrollTo("#workflow", -84)}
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

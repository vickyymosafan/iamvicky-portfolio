import { ArrowDown, ArrowRight, FileDown, MapPin } from "lucide-react";
import { HOME_COPY, PROFILE } from "@/content";
import { RippleLink } from "@/shared/motion/ripple";
import { HeroScrollCta } from "./HeroScrollCta";

/**
 * Editorial copy block: sits over the film on desktop and below it on mobile.
 * In the cinematic sequence the whole shell exits as the camera dives.
 */
export function HeroEditorial() {
  return (
    <div className="hero-cine-layer hero-copy-layer relative z-20 w-full">
      <div className="hero-copy-shell mx-auto flex w-full max-w-[90rem] flex-col px-5 pb-10 pt-8 sm:px-8 lg:px-10 lg:pb-7 lg:pt-28">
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
            <h1 className="hero-rise hero-rise-delay-1 font-cinematic text-[clamp(3.1rem,9vw,7.2rem)] uppercase leading-[0.86] tracking-[0.004em] text-foreground [text-shadow:0_2px_30px_rgba(7,17,15,0.45)] lg:text-[clamp(4.2rem,6.6vw,7.2rem)]">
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
              <HeroScrollCta target="#projects">
                {HOME_COPY.hero.explore}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 transition-transform duration-200 group-hover:translate-y-0.5">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </HeroScrollCta>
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
          <HeroScrollCta target="#workflow" variant="ghost">
            CARA KERJA
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </HeroScrollCta>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import { HOME_COPY } from "@/content";

/**
 * Act 01 studio film: plate → wordmark → cutout → lanyard → grade → frame.
 * On mobile it occupies the top of the hero; in the cinematic desktop stage
 * GSAP fades and scales this layer while the copy layer exits.
 */
export function HeroFilmLayer() {
  return (
    <div className="hero-cine-layer hero-film-layer relative z-0 h-[62svh] min-h-[430px] w-full overflow-hidden sm:h-[66svh] lg:h-full lg:min-h-0">
      <div className="hero-film-reveal absolute inset-0">
        <div className="hero-cine-plate absolute inset-y-0 right-0 w-full will-change-transform lg:right-[-7%] lg:w-[84%] xl:w-[80%]">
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
            <span className="hero-wordmark block whitespace-nowrap text-center font-cinematic text-[clamp(5rem,22vw,15rem)] uppercase leading-[0.72] tracking-[-0.01em] text-foreground/[0.3] [mask-image:linear-gradient(to_bottom,transparent_2%,black_34%,black_100%)]">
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
          <div className="hero-lanyard-drop pointer-events-none absolute left-[3%] top-[-2%] z-[3] h-[36%] sm:left-[4%] sm:h-[40%] lg:left-auto lg:right-[18%] lg:h-[48%]">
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
          className="pointer-events-none absolute -top-[18%] right-0 z-[4] h-[72%] w-[34%] origin-top-right rotate-[16deg] bg-[linear-gradient(180deg,rgba(200,241,105,0.16),transparent_72%)] blur-3xl mix-blend-screen sm:right-[6%] sm:w-[40%]"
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
      <div className="hero-frame-draw pointer-events-none absolute bottom-24 left-7 right-7 z-[6] sm:bottom-28 sm:left-9 sm:right-9 lg:bottom-28 lg:left-auto lg:right-10 lg:max-w-xs lg:text-right">
        <span className="mb-2 block h-px w-10 bg-primary/70 lg:ml-auto" />
        <p className="font-mono text-[9px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-foreground/90 [text-shadow:0_1px_14px_rgba(7,17,15,0.9)] sm:text-[10px]">
          {HOME_COPY.hero.stageCaption}
        </p>
        <p className="mt-1 hidden max-w-[34ch] font-mono text-[9px] leading-relaxed text-foreground/60 [text-shadow:0_1px_12px_rgba(7,17,15,0.9)] sm:text-[10px] lg:ml-auto lg:block">
          {HOME_COPY.hero.objectLabel}
        </p>
      </div>
    </div>
  );
}

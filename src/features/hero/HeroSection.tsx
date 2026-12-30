import { HeroFilmLayer } from "./HeroFilmLayer";
import { HeroEditorial } from "./HeroEditorial";

/**
 * Film-still hero: one static studio frame on desktop (fine pointer, motion-safe
 * CSS reveals only), stacked film → editorial copy on mobile.
 * - 01 studio film: Nano Banana 3 monolith plate (hero-nb3-plate.webp),
 *   wordmark, lanyard badge, viewfinder frame and lower-third caption.
 * - 02 editorial copy: status strip, headline, body, CTAs and metrics.
 * No scroll track, no camera dive, no case stage, no HUD, no WebGL.
 */
export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Vicky Mosafan — Product Engineer dan AI Systems Engineer"
      className="hero-movie"
    >
      <div className="hero-movie-stage">
        <HeroFilmLayer />
        <HeroEditorial />
      </div>
    </section>
  );
}

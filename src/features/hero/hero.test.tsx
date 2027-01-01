import { cleanup, render, screen } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

// GSAP's matchMedia reads window.matchMedia during render; jsdom has none.
vi.hoisted(() => {
  if (typeof window !== "undefined" && !window.matchMedia) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }
});

vi.mock("@/shared/providers/SmoothScrollProvider", () => ({
  useSmoothScroll: () => ({
    scrollTo: vi.fn(),
    pauseScroll: vi.fn(),
    resumeScroll: vi.fn(),
    resizeScroll: vi.fn(),
    getLenis: () => null,
  }),
}));

import { HeroSection } from "@/features/hero/HeroSection";

afterEach(() => cleanup());

const RETIRED_ASSETS = [
  "hero-dive-portal.webp",
  "hero-dive-inside.webp",
  "hero-lens-ring.webp",
  "hero-float-tiles.webp",
  "case-plate.webp",
  "hero-monolith-fallback.webp",
  "hero-3d-plate.webp",
];

describe("HeroSection film-still hero", () => {
  it("renders the film layer and editorial copy with a single h1", () => {
    const { container } = render(<HeroSection />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Saya membangun")).toBeTruthy();
    expect(container.querySelector(".hero-film-layer")).toBeTruthy();
    expect(container.querySelector(".hero-copy-layer")).toBeTruthy();

    const sources = Array.from(container.querySelectorAll("img")).map(
      (img) => img.getAttribute("src") ?? ""
    );
    expect(sources.some((src) => src.includes("hero-stage-parallax-wide"))).toBe(true);
    expect(sources.some((src) => src.includes("lanyard-badge"))).toBe(true);
    expect(sources.some((src) => src.includes("studio-cutout"))).toBe(false);
    expect(container.querySelector(".hero-plate")).toBeTruthy();
    expect(container.querySelector(".hero-wordmark")).toBeTruthy();
    expect(container.querySelector(".hero-editorial")).toBeTruthy();
  });

  it("drops the dive layer, case stage, iris wipe, shutter and HUD", () => {
    const { container } = render(<HeroSection />);
    expect(container.querySelector(".hero-dive-layer")).toBeNull();
    expect(container.querySelector(".hero-case-layer")).toBeNull();
    expect(container.querySelector(".hero-iris-wipe")).toBeNull();
    expect(container.querySelector(".hero-shutter")).toBeNull();
    expect(container.querySelector(".hero-3d-stage")).toBeNull();
    expect(container.querySelector(".hero-hud")).toBeNull();
    expect(container.querySelector(".hero-scroll-bead")).toBeNull();
    expect(container.textContent).not.toContain("Di balik layar setiap produk.");
    expect(container.textContent).not.toContain("Kamera masuk ke layar laptop");
    expect(container.textContent).not.toContain("SCROLL / DRIVE");
    expect(container.textContent).not.toContain("Gulir untuk menjelajahi");
  });

  it("keeps the wide parallax plate on disk and removes the dive, case and Bob assets", () => {
    const platePath = path.join(process.cwd(), "public", "assets", "hero-stage-parallax-wide.webp");
    expect(fs.existsSync(platePath)).toBe(true);
    expect(fs.statSync(platePath).size).toBeGreaterThan(10_000);

    for (const asset of RETIRED_ASSETS) {
      const fullPath = path.join(process.cwd(), "public", "assets", asset);
      expect(fs.existsSync(fullPath), asset).toBe(false);
    }
    expect(fs.existsSync(path.join(process.cwd(), "public", "assets", "models", "hero-monolith.glb"))).toBe(false);
    expect(fs.existsSync(path.join(process.cwd(), "public", "assets", "models", "hero-monolith.pipe"))).toBe(false);
    expect(fs.existsSync(path.join(process.cwd(), "public", "assets", "hero-dive-scrub.mp4"))).toBe(false);
  });

  it("ships no dive or case components in the hero feature folder", () => {
    const heroDir = path.join(process.cwd(), "src", "features", "hero");
    const files = fs.readdirSync(heroDir);
    expect(files).not.toContain("HeroDiveLayer.tsx");
    expect(files).not.toContain("HeroCaseStage.tsx");
    expect(files).not.toContain("Hero3DStage.tsx");
    expect(files).not.toContain("HeroHud.tsx");
  });
});

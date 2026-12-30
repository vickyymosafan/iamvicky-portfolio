import { cleanup, render, screen } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

// GSAP registers ScrollTrigger at module import time and reads window.matchMedia
// right there, before any test body runs. vi.hoisted executes ahead of imports.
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
  useSmoothScroll: () => ({ scrollTo: vi.fn(), pauseScroll: vi.fn(), resumeScroll: vi.fn() }),
}));

import { HeroSection } from "@/features/hero/HeroSection";

afterEach(() => cleanup());

const DIVE_ASSETS = [
  "hero-dive-portal.webp",
  "hero-dive-inside.webp",
  "hero-lens-ring.webp",
  "hero-float-tiles.webp",
];

describe("HeroSection cinematic scroll sequence", () => {
  it("renders the three acts with a single h1 and the new studio + 3D assets", () => {
    const { container } = render(<HeroSection />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Saya membangun")).toBeTruthy();
    expect(screen.getAllByText("Di balik layar setiap produk.").length).toBeGreaterThan(0);

    const sources = Array.from(container.querySelectorAll("img")).map(
      (img) => img.getAttribute("src") ?? ""
    );
    expect(sources.some((src) => src.includes("hero-3d-plate"))).toBe(true);
    expect(sources.some((src) => src.includes("hero-monolith-fallback"))).toBe(true);
    expect(sources.some((src) => src.includes("case-plate"))).toBe(true);
    expect(sources.some((src) => src.includes("lanyard-badge"))).toBe(true);
  });

  it("keeps the 3D stage hidden from assistive tech and never renders the retired studio cutout", () => {
    const { container } = render(<HeroSection />);
    const stage = container.querySelector(".hero-3d-stage");
    expect(stage?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector(".hero-3d-canvas")).toBeTruthy();
    expect(
      Array.from(container.querySelectorAll("img")).some((img) =>
        (img.getAttribute("src") ?? "").includes("studio-cutout")
      )
    ).toBe(false);
  });

  it("ships the Bob model, its fallback render, and the Nano Banana 3 stage plate on disk", () => {
    const assets = [
      "hero-3d-plate.webp",
      "hero-monolith-fallback.webp",
    ];
    for (const asset of assets) {
      const fullPath = path.join(process.cwd(), "public", "assets", asset);
      expect(fs.existsSync(fullPath), asset).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(10_000);
    }
    const modelPath = path.join(process.cwd(), "public", "assets", "models", "hero-monolith.glb");
    expect(fs.existsSync(modelPath)).toBe(true);
    expect(fs.statSync(modelPath).size).toBeGreaterThan(10_000);
    const pipePath = path.join(process.cwd(), "public", "assets", "models", "hero-monolith.pipe");
    expect(fs.existsSync(pipePath)).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), "public", "assets", "hero-dive-scrub.mp4"))).toBe(false);
  });

  it("keeps the dive layer and iris wipe hidden from assistive tech and renders the Nano Banana 3 dive plates", () => {
    const { container } = render(<HeroSection />);
    const dive = container.querySelector(".hero-dive-layer");
    expect(dive?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector(".hero-dive-video")).toBeNull();
    expect(container.querySelector(".hero-iris-wipe")?.getAttribute("aria-hidden")).toBe("true");

    const diveSources = Array.from(dive?.querySelectorAll("img") ?? []).map(
      (img) => img.getAttribute("src") ?? ""
    );
    for (const asset of DIVE_ASSETS) {
      expect(diveSources.some((src) => src.includes(asset)), asset).toBe(true);
    }
    expect(
      Array.from(container.querySelectorAll(".hero-iris-wipe img")).some((img) =>
        (img.getAttribute("src") ?? "").includes("hero-lens-ring.webp")
      )
    ).toBe(true);
    expect(
      Array.from(container.querySelectorAll("img")).some((img) =>
        (img.getAttribute("src") ?? "").includes("hero-dive-plate")
      )
    ).toBe(false);
  });

  it("keeps the four generated dive assets on disk and drops the old Flow-era dive plate", () => {
    for (const asset of DIVE_ASSETS) {
      const fullPath = path.join(process.cwd(), "public", "assets", asset);
      expect(fs.existsSync(fullPath), asset).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(40_000);
    }
    expect(fs.existsSync(path.join(process.cwd(), "public", "assets", "hero-dive-scrub.mp4"))).toBe(false);
    expect(fs.existsSync(path.join(process.cwd(), "public", "assets", "hero-dive-plate.webp"))).toBe(false);
  });
});

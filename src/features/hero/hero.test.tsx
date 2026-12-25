import { cleanup, render, screen } from "@testing-library/react";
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

describe("HeroSection cinematic scroll sequence", () => {
  it("renders the three acts with a single h1 and the existing studio assets", () => {
    const { container } = render(<HeroSection />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Saya membangun")).toBeTruthy();
    expect(screen.getAllByText("Di balik layar setiap produk.").length).toBeGreaterThan(0);

    const sources = Array.from(container.querySelectorAll("img")).map(
      (img) => img.getAttribute("src") ?? ""
    );
    expect(sources.some((src) => src.includes("studio-plate"))).toBe(true);
    expect(sources.some((src) => src.includes("studio-cutout"))).toBe(true);
    expect(sources.some((src) => src.includes("case-plate"))).toBe(true);
    expect(sources.some((src) => src.includes("lanyard-badge"))).toBe(true);
  });

  it("keeps the dive layer hidden from assistive tech and renders the pre-rendered plate", () => {
    const { container } = render(<HeroSection />);
    const dive = container.querySelector(".hero-dive-layer");
    expect(dive?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector(".hero-dive-video")).toBeNull();
    const plate = container.querySelector(".hero-dive-plate img");
    expect(plate?.getAttribute("src") ?? "").toContain("hero-dive-plate");
  });
});

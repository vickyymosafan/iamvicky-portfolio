import { act, cleanup, render, screen } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

// GSAP / the gate read window.matchMedia during mount; jsdom's default can be
// missing or partial, so pin a deterministic stub (reduced motion → the gate
// fades out instead of playing the movie shot inside the test).
vi.hoisted(() => {
  if (typeof window !== "undefined") {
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

import { PreloaderGate } from "@/features/preloader/PreloaderGate";
import { PRELOAD_ASSETS } from "@/features/preloader/preload-manifest";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.body.className = "";
  document.documentElement.classList.remove("hero-gate-done");
});

describe("PreloaderGate", () => {
  it("renders the portal plate, weather canvas and progress HUD", () => {
    const { container } = render(<PreloaderGate />);

    const sources = Array.from(container.querySelectorAll("img")).map(
      (img) => img.getAttribute("src") ?? ""
    );
    expect(sources.some((src) => src.includes("preloader-portal-plate"))).toBe(true);
    expect(sources.some((src) => src.includes("threshold-chamber-deep"))).toBe(true);
    expect(sources.some((src) => src.includes("portal-anamorphic-flare"))).toBe(true);
    expect(container.querySelector(".preloader-threshold")).toBeTruthy();
    expect(container.querySelector(".preloader-plate-blur")).toBeTruthy();
    expect(container.querySelector(".preloader-atmosphere")).toBeTruthy();
    expect(container.querySelector(".preloader-veil")).toBeTruthy();
    expect(screen.getByRole("progressbar")).toBeTruthy();
    expect(screen.getByText("VICKY MOSAFAN · STUDIO")).toBeTruthy();
    expect(screen.getByRole("button", { name: /SUARA/ })).toBeTruthy();
  });

  it("starts in the loading phase with no scroll-driven control", () => {
    const { container } = render(<PreloaderGate />);
    const gate = container.querySelector(".preloader");
    expect(gate).toBeTruthy();
    expect(gate?.getAttribute("data-phase")).toBe("loading");
    expect(container.textContent).not.toContain("GULIR UNTUK MASUK");
  });

  it("ships the portal + threshold plates on disk and lists every preload asset", () => {
    const platePath = path.join(process.cwd(), "public", "assets", "preloader-portal-plate.webp");
    expect(fs.existsSync(platePath)).toBe(true);
    expect(fs.statSync(platePath).size).toBeGreaterThan(20_000);

    const thresholdPath = path.join(
      process.cwd(),
      "public",
      "assets",
      "threshold-chamber-deep.webp"
    );
    expect(fs.existsSync(thresholdPath)).toBe(true);
    expect(fs.statSync(thresholdPath).size).toBeGreaterThan(20_000);

    const flarePath = path.join(process.cwd(), "public", "assets", "portal-anamorphic-flare.webp");
    expect(fs.existsSync(flarePath)).toBe(true);

    const heroPath = path.join(process.cwd(), "public", "assets", "hero-stage-parallax-wide.webp");
    expect(fs.existsSync(heroPath)).toBe(true);

    // Every public image is preloaded up front; nothing blocks the gate.
    expect(PRELOAD_ASSETS.length).toBeGreaterThan(20);
    expect(PRELOAD_ASSETS).toContain("/assets/preloader-portal-plate.webp");
    expect(PRELOAD_ASSETS).toContain("/assets/hero-stage-parallax-wide.webp");
    expect(PRELOAD_ASSETS).toContain("/assets/threshold-chamber-deep.webp");
    expect(PRELOAD_ASSETS).toContain("/assets/portal-anamorphic-flare.webp");

    for (const asset of PRELOAD_ASSETS) {
      const fullPath = path.join(process.cwd(), "public", asset.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), asset).toBe(true);
    }
  });

  it("locks the floating navbar while the gate is active", () => {
    render(<PreloaderGate />);
    expect(document.body.classList.contains("preloader-active")).toBe(true);
  });

  it("never blocks when every asset fails to load", async () => {
    class FailingImage {
      decoding = "";
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_value: string) {
        // A 404 / broken file still counts as handled, never as a deadlock.
        queueMicrotask(() => this.onerror?.());
      }
    }
    vi.stubGlobal("Image", FailingImage as unknown as typeof Image);

    const { container } = render(<PreloaderGate />);
    await act(async () => {
      // One macrotask drains the whole microtask chain of the 68 failures.
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    // The gate moved past `loading` without throwing and the HUD survives.
    const gate = container.querySelector(".preloader");
    expect(gate).toBeTruthy();
    expect(gate?.getAttribute("data-phase")).not.toBe("loading");
    expect(screen.getByRole("progressbar")).toBeTruthy();
  });
});

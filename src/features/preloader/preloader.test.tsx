import { cleanup, render, screen } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/shared/providers/SmoothScrollProvider", () => ({
  useSmoothScroll: () => ({
    scrollTo: vi.fn(),
    pauseScroll: vi.fn(),
    resumeScroll: vi.fn(),
    resizeScroll: vi.fn(),
  }),
}));

import { PreloaderGate } from "@/features/preloader/PreloaderGate";
import { CRITICAL_ASSETS, PRELOAD_ASSETS } from "@/features/preloader/preload-manifest";

afterEach(() => {
  cleanup();
  document.body.className = "";
});

describe("PreloaderGate", () => {
  it("renders the portal plate, weather canvas and progress HUD", () => {
    const { container } = render(<PreloaderGate />);

    const sources = Array.from(container.querySelectorAll("img")).map(
      (img) => img.getAttribute("src") ?? ""
    );
    expect(sources.some((src) => src.includes("preloader-portal-plate"))).toBe(true);
    expect(sources.some((src) => src.includes("preloader-threshold-plate"))).toBe(true);
    expect(container.querySelector(".preloader-threshold")).toBeTruthy();
    expect(container.querySelector(".preloader-atmosphere")).toBeTruthy();
    expect(container.querySelector(".preloader-veil")).toBeTruthy();
    expect(screen.getByRole("progressbar")).toBeTruthy();
    expect(screen.getByText("VICKY MOSAFAN · STUDIO")).toBeTruthy();
    expect(screen.getByRole("button", { name: /SUARA/ })).toBeTruthy();
  });

  it("ships the portal + threshold plates on disk and lists every preload asset", () => {
    const platePath = path.join(process.cwd(), "public", "assets", "preloader-portal-plate.webp");
    expect(fs.existsSync(platePath)).toBe(true);
    expect(fs.statSync(platePath).size).toBeGreaterThan(20_000);

    const thresholdPath = path.join(process.cwd(), "public", "assets", "preloader-threshold-plate.webp");
    expect(fs.existsSync(thresholdPath)).toBe(true);
    expect(fs.statSync(thresholdPath).size).toBeGreaterThan(20_000);

    // Only the first-screen assets may block the loader; the rest warm after.
    expect(CRITICAL_ASSETS.length).toBeLessThanOrEqual(6);
    expect(CRITICAL_ASSETS).toContain("/assets/preloader-portal-plate.webp");
    expect(CRITICAL_ASSETS).toContain("/assets/preloader-threshold-plate.webp");
    expect(CRITICAL_ASSETS).toContain("/assets/hero-nb3-plate.webp");

    expect(PRELOAD_ASSETS.length).toBeGreaterThan(20);
    expect(PRELOAD_ASSETS).toContain("/assets/preloader-portal-plate.webp");
    expect(PRELOAD_ASSETS).toContain("/assets/hero-nb3-plate.webp");

    for (const asset of PRELOAD_ASSETS) {
      const fullPath = path.join(process.cwd(), "public", asset.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), asset).toBe(true);
    }
  });

  it("locks the floating navbar while the gate is active", () => {
    render(<PreloaderGate />);
    expect(document.body.classList.contains("preloader-active")).toBe(true);
  });
});

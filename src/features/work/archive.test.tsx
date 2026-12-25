import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ADDITIONAL_PROJECTS } from "@/content/projects";
import { filterArchiveProjects } from "@/domain/portfolio";
import { ARCHIVE_ASSETS } from "./archive-assets";
import { ScrambleArchiveDirectory } from "./ScrambleArchiveDirectory";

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

const FIRST_PROJECT = ADDITIONAL_PROJECTS[0];
const SECOND_PROJECT = ADDITIONAL_PROJECTS[1];
const TOTAL_COUNT = ADDITIONAL_PROJECTS.length;

function getPreviewHeading(name = FIRST_PROJECT.name) {
  return screen.getByRole("heading", { name, level: 4 });
}

describe("ScrambleArchiveDirectory", () => {
  afterEach(() => {
    cleanup();
    vi.doUnmock("@/content/projects");
    vi.resetModules();
  });

  it("keeps the three Nano Banana 3 archive assets on disk", () => {
    const visuals = Object.values(ARCHIVE_ASSETS);
    expect(visuals).toHaveLength(3);
    for (const visual of visuals) {
      const fullPath = path.join(process.cwd(), "public", visual.src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), visual.src).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(40_000);
      expect(visual.width).toBeGreaterThan(500);
      expect(visual.height).toBeGreaterThan(500);
    }
  });

  it("shows the first archive item as the initial preview", () => {
    render(<ScrambleArchiveDirectory />);

    expect(getPreviewHeading()).toBeTruthy();
    expect(screen.getByText(FIRST_PROJECT.fileCode)).toBeTruthy();
    expect(screen.getByText(FIRST_PROJECT.focus)).toBeTruthy();
    expect(screen.getByAltText(`Pratinjau ${FIRST_PROJECT.name}`)).toBeTruthy();
  });

  it("updates the preview when another archive item is selected via click", () => {
    render(<ScrambleArchiveDirectory />);

    fireEvent.click(screen.getByRole("button", { name: `Pilih pratinjau ${SECOND_PROJECT.name}` }));

    expect(getPreviewHeading(SECOND_PROJECT.name)).toBeTruthy();
    expect(screen.getByText(SECOND_PROJECT.fileCode)).toBeTruthy();
    expect(screen.getByText(SECOND_PROJECT.focus)).toBeTruthy();
    expect(screen.getByAltText(`Pratinjau ${SECOND_PROJECT.name}`)).toBeTruthy();
    expect(screen.queryByRole("heading", { name: FIRST_PROJECT.name, level: 4 })).toBeNull();
  });

  it("selects archive items with Enter and Space key presses", () => {
    render(<ScrambleArchiveDirectory />);

    fireEvent.keyDown(screen.getByRole("button", { name: `Pilih pratinjau ${SECOND_PROJECT.name}` }), { key: "Enter" });
    expect(getPreviewHeading(SECOND_PROJECT.name)).toBeTruthy();

    fireEvent.keyDown(screen.getByRole("button", { name: `Pilih pratinjau ${FIRST_PROJECT.name}` }), { key: " " });
    expect(getPreviewHeading()).toBeTruthy();
  });

  it("switches the list and preview to the first result of a category filter", () => {
    render(<ScrambleArchiveDirectory />);

    fireEvent.click(screen.getByRole("button", { name: "Mobile (1)" }));

    const mobileFirst = filterArchiveProjects(ADDITIONAL_PROJECTS, "Mobile")[0];
    expect(getPreviewHeading(mobileFirst.name)).toBeTruthy();
    expect(screen.queryByRole("heading", { name: FIRST_PROJECT.name, level: 4 })).toBeNull();
    expect(screen.queryByRole("button", { name: `Pilih pratinjau ${FIRST_PROJECT.name}` })).toBeNull();
  });

  it("renders an empty state and a reset that restores the first item", async () => {
    vi.resetModules();
    vi.doMock("@/content/projects", () => ({
      ADDITIONAL_PROJECTS: [
        {
          name: "Hanya Fullstack",
          fileCode: "ONLY-STACK.ts",
          category: "Full-Stack",
          tags: ["Test"],
          image: "/images/redesign/hero-stack-laptop.jpg",
          focus: "Contoh proyek untuk menguji filter kosong.",
          href: "https://example.com",
        },
      ],
    }));

    const { ScrambleArchiveDirectory: IsolatedArchive } = await import("./ScrambleArchiveDirectory");
    render(<IsolatedArchive />);

    fireEvent.click(screen.getByRole("button", { name: "Fintech (0)" }));
    expect(screen.getByText("Belum ada proyek di filter ini.")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Tampilkan semua" }));
    expect(getPreviewHeading("Hanya Fullstack")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Semua/ }).getAttribute("aria-pressed")).toBe("true");
  });

  it("expands all rows and collapses back with counts and aria-expanded", () => {
    render(<ScrambleArchiveDirectory />);

    expect(screen.getByRole("button", { name: `Tampilkan semua ${TOTAL_COUNT} proyek` }).getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("button", { name: `Pilih pratinjau ${ADDITIONAL_PROJECTS[6].name}` })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: `Tampilkan semua ${TOTAL_COUNT} proyek` }));

    expect(screen.getByRole("button", { name: `Pilih pratinjau ${ADDITIONAL_PROJECTS[6].name}` })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Tampilkan ringkas" }).getAttribute("aria-expanded")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Tampilkan ringkas" }));
    expect(screen.queryByRole("button", { name: `Pilih pratinjau ${ADDITIONAL_PROJECTS[6].name}` })).toBeNull();
    expect(screen.getByRole("button", { name: `Tampilkan semua ${TOTAL_COUNT} proyek` }).getAttribute("aria-expanded")).toBe("false");
  });
});

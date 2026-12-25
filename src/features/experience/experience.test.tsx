import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { EXPERIENCES } from "@/content/experiences";
import { EXPERIENCE_ASSETS } from "./experience-assets";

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

afterEach(() => cleanup());

beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("no-preference") === false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

/**
 * Kontrak career chronicle (kontrak aksesibel yang dipakai di seluruh test):
 * - "lead editorial"  : <p aria-label="Lead chronicle"> di header section.
 * - "journal sheet"   : <article> dengan accessible name memuat peran aktif,
 *                       plus elemen nomor babak /BABAK\s*0?1|CHAPTER\s*0?1/i.
 * - Navigasi babak via milestone tab (role tab) maupun prev/next.
 * - Babak tanpa tautan (mandiri) tidak me-render link apa pun di dalam article.
 */

function getJournalSheet() {
  return screen.getByRole("article", {
    name: new RegExp(EXPERIENCES[0].role, "i"),
  });
}

function openChapter(idx: number) {
  const exp = EXPERIENCES[idx];
  const tab = screen
    .getAllByRole("tab")
    .find((el) => el.textContent?.includes(exp.company.split("·")[0]?.trim() ?? ""));
  expect(tab).toBeTruthy();
  fireEvent.click(tab!);
}

describe("experience monograph artwork (Nano Banana 3)", () => {
  it("keeps the three generated assets on disk", () => {
    const visuals = Object.values(EXPERIENCE_ASSETS);
    expect(visuals).toHaveLength(3);
    for (const visual of visuals) {
      const fullPath = path.join(process.cwd(), "public", visual.src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), visual.src).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(40_000);
      expect(visual.width).toBeGreaterThan(500);
      expect(visual.height).toBeGreaterThan(500);
    }
  });
});

describe("experience chronicle: lead editorial di header section", () => {
  it("menyajikan paragraf lead naratif ber-label 'Lead chronicle' di header", () => {
    render(<ExperienceSection />);
    const lead = screen.getByText(/./, { selector: 'p[aria-label="Lead chronicle"]' });
    expect(lead.textContent.length).toBeGreaterThan(0);
  });
});

describe("experience chronicle: journal sheet babak aktif", () => {
  it("merender article bernama peran aktif dengan nomor babak BABAK 01", () => {
    render(<ExperienceSection />);
    const sheet = getJournalSheet();
    expect(within(sheet).getByText(/BABAK\s*0?1|CHAPTER\s*0?1/i)).toBeTruthy();
  });

  it("nomor babak berubah saat navigasi ke babak berikutnya", () => {
    render(<ExperienceSection />);
    const next = screen.getByRole("button", { name: /Tonggak karier berikutnya/i });
    fireEvent.click(next);
    const sheet = screen.getByRole("article", {
      name: new RegExp(EXPERIENCES[1].role, "i"),
    });
    expect(within(sheet).getByText(/BABAK\s*0?2|CHAPTER\s*0?2/i)).toBeTruthy();
  });
});

describe("experience chronicle: navigasi babak", () => {
  it("milestone tab mengubah peran, perusahaan, dan periode pada journal sheet", () => {
    render(<ExperienceSection />);
    for (const exp of EXPERIENCES) {
      openChapter(EXPERIENCES.indexOf(exp));
      const sheet = screen.getByRole("article", {
        name: new RegExp(exp.role, "i"),
      });
      expect(sheet.textContent).toContain(exp.role);
      expect(sheet.textContent).toContain(exp.company);
      expect(sheet.textContent).toContain(exp.period);
    }
  });

  it("tombol prev/next mengubah babak aktif melingkar", () => {
    render(<ExperienceSection />);
    const next = screen.getByRole("button", { name: /Tonggak karier berikutnya/i });
    const prev = screen.getByRole("button", { name: /Tonggak karier sebelumnya/i });

    fireEvent.click(next);
    fireEvent.click(next);
    const sheet = screen.getByRole("article", {
      name: new RegExp(EXPERIENCES[2].role, "i"),
    });
    expect(sheet.textContent).toContain(EXPERIENCES[2].company);

    fireEvent.click(prev);
    const back = screen.getByRole("article", {
      name: new RegExp(EXPERIENCES[1].role, "i"),
    });
    expect(back.textContent).toContain(EXPERIENCES[1].company);
  });

  it("tab milestone adalah button role=tab yang dapat fokus, aktivasi via klik setelah fokus mengganti babak", () => {
    // Catatan batasan jsdom: tombol <button> native merespons Enter/Space di
    // browser nyata, tapi jsdom tidak mensimulasikan activasi keydown -> click.
    // Tanpa @testing-library/user-event (dependensi baru dilarang), kontrak
    // keyboard dipin sebagai: tab fokus-dapat (button role=tab) dan fireEvent
    // .click setelah .focus() mengganti babak aktif.
    render(<ExperienceSection />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs.length).toBe(EXPERIENCES.length);
    for (const tab of tabs) {
      expect(tab.tagName).toBe("BUTTON");
    }

    const target = tabs[3] as HTMLButtonElement;
    target.focus();
    expect(document.activeElement).toBe(target);
    fireEvent.click(target);

    const sheet = screen.getByRole("article", {
      name: new RegExp(EXPERIENCES[3].role, "i"),
    });
    expect(sheet.textContent).toContain(EXPERIENCES[3].company);
  });
});

describe("experience chronicle: tautan babak", () => {
  it("babak mandiri (links: []) tidak menampilkan tautan apa pun", () => {
    render(<ExperienceSection />);
    openChapter(4);
    const sheet = screen.getByRole("article", {
      name: new RegExp(EXPERIENCES[4].role, "i"),
    });
    expect(within(sheet).queryAllByRole("link")).toEqual([]);
  });

  it("babak dengan tautan hanya menampilkan link yang ada di data", () => {
    render(<ExperienceSection />);
    openChapter(2);
    const exp = EXPERIENCES[2];
    const sheet = screen.getByRole("article", {
      name: new RegExp(exp.role, "i"),
    });
    const links = within(sheet).getAllByRole("link");
    expect(links.length).toBe(exp.links.length);
    for (const link of exp.links) {
      expect(
        links.some((el) => el.getAttribute("href") === link.href)
      ).toBe(true);
    }
  });
});

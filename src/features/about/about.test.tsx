import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AboutSection } from "@/features/about/AboutSection";
import { PROFILE } from "@/content/profile";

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

describe("AboutSection closing epilog contract", () => {
  it("renders the section meta line with location and availability from PROFILE", () => {
    render(<AboutSection />);
    const meta = screen.getByText((_, element) => {
      if (element?.tagName !== "P") return false;
      const text = element.textContent ?? "";
      return text.includes(PROFILE.location) && text.includes(PROFILE.availability);
    });
    expect(meta).toBeTruthy();
    expect(meta.textContent).toContain(PROFILE.location);
    expect(meta.textContent).toContain(PROFILE.availability);
  });

  it("renders the three pillars as an ordered list with visible numbers", () => {
    render(<AboutSection />);
    const list = screen.getByRole("list");
    expect(list.tagName).toBe("OL");
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    const renderedText = list.textContent ?? "";
    expect(renderedText).toMatch(/0?1/);
    expect(renderedText).toMatch(/0?2/);
    expect(renderedText).toMatch(/0?3/);
    expect(items).toHaveLength(3);
    expect(list.tagName).toBe("OL");
  });

  it("links to #stack and #workflow alongside the GitHub profile link", () => {
    render(<AboutSection />);
    expect(screen.getByRole("link", { name: /#stack|stack|Bukti/i }).getAttribute("href")).toBe("#stack");
    expect(screen.getByRole("link", { name: /#workflow|workflow|Cara kerja/i }).getAttribute("href")).toBe("#workflow");
    expect(screen.getByRole("link", { name: /github/i }).getAttribute("href")).toBe(PROFILE.socials.github);
  });
});

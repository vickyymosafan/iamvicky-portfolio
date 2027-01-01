import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AiWorkflowSection } from "@/features/workflow/AiWorkflowSection";
import { ContactFooter } from "@/features/contact/ContactFooter";

// GSAP registers ScrollTrigger at module import time and reads window.matchMedia.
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

describe("localized portfolio supporting sections", () => {
  it("renders the workflow as Indonesian product delivery stages", () => {
    render(<AiWorkflowSection />);
    expect(screen.getAllByText("Riset, spec, dan rencana").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Quality gate dan rilis").length).toBeGreaterThan(0);
    expect(screen.queryByText("Blueprint Architect Interview & Linter")).toBeNull();
  });

  it("renders the contact CTA in Indonesian", () => {
    render(<ContactFooter />);
    expect(screen.getByText("Ada masalah yang perlu dibangun?")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Mulai percakapan/i })).toBeTruthy();
  });
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HOME_COPY } from "@/content";

const { scrollToMock } = vi.hoisted(() => ({ scrollToMock: vi.fn() }));

vi.mock("@/shared/providers/SmoothScrollProvider", () => ({
  useSmoothScroll: () => ({ scrollTo: scrollToMock, pauseScroll: vi.fn(), resumeScroll: vi.fn() }),
}));
vi.mock("gsap", () => {
  const timeline = () => ({
    to: () => timeline(),
    fromTo: () => timeline(),
  });
  const gsap = {
    registerPlugin: () => undefined,
    utils: { selector: () => () => [] },
    matchMedia: () => ({ add: () => undefined, revert: () => undefined }),
    set: () => undefined,
    timeline,
  };
  return { default: gsap, gsap };
});
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: {} }));
vi.mock("@gsap/react", () => ({ useGSAP: (fn: () => unknown) => fn() }));

import { StoryCinematic } from "./StoryCinematic";

describe("StoryCinematic", () => {
  afterEach(() => {
    cleanup();
    scrollToMock.mockReset();
  });

  it("keeps the story contract: section id, all four acts, and their copy", () => {
    render(<StoryCinematic />);

    expect(document.getElementById("story")).toBeTruthy();
    expect(screen.getAllByRole("heading", { level: 2 })[0].textContent).toContain(HOME_COPY.story.title);
    expect(HOME_COPY.story.chapters).toHaveLength(4);
    for (const [index, chapter] of HOME_COPY.story.chapters.entries()) {
      const act = document.getElementById(`story-act-${index + 1}`);
      expect(act).toBeTruthy();
      expect(act?.textContent).toContain(chapter.title);
      expect(act?.textContent).toContain(chapter.proof);
      expect(act?.querySelector("svg, img")).toBeTruthy();
    }
  });

  it("routes every chapter-nav button through smooth scroll", () => {
    render(<StoryCinematic />);
    const nav = screen.getByRole("navigation", { name: "Navigasi babak cara kerja" });
    const buttons = Array.from(nav.querySelectorAll("button"));
    expect(buttons).toHaveLength(4);
    for (const [index, chapter] of HOME_COPY.story.chapters.entries()) {
      expect(buttons[index].textContent).toContain(chapter.title);
    }

    fireEvent.click(buttons[1]);
    expect(scrollToMock).toHaveBeenCalledWith("#story-act-2", -84);
  });

  it("marks the first act as current before any scroll", () => {
    render(<StoryCinematic />);
    const nav = screen.getByRole("navigation", { name: "Navigasi babak cara kerja" });
    const current = nav.querySelector('[aria-current="step"]');
    expect(current?.tagName).toBe("BUTTON");
    expect(current?.textContent).toContain(HOME_COPY.story.chapters[0].title);
  });
});

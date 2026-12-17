import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useScrollSpy, type ScrollSpyEntry } from "./useScrollSpy";

const ENTRIES: readonly ScrollSpyEntry[] = [
  { id: "hero", navId: "hero" },
  { id: "projects", navId: "projects" },
  { id: "contact", navId: "contact" },
];

describe("useScrollSpy", () => {
  let rafQueue: Array<{ id: number; cb: FrameRequestCallback }>;
  let nextRafId: number;
  let scrollYValue: number;

  const flushRaf = () => {
    const batch = rafQueue.splice(0, rafQueue.length);
    for (const item of batch) {
      item.cb(16);
    }
  };

  beforeEach(() => {
    rafQueue = [];
    nextRafId = 0;
    scrollYValue = 0;

    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = ++nextRafId;
      rafQueue.push({ id, cb });
      return id;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
      rafQueue = rafQueue.filter((item) => item.id !== id);
    });

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      get: () => scrollYValue,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 800,
    });
    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      value: 2400,
    });
  });

  afterEach(() => {
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("defers initial measurement to rAF (0 forced reflow on mount) and updates on scroll without layout reads", () => {
    const createSection = (id: string, top: number) => {
      const el = document.createElement("section");
      el.id = id;
      const getRect = vi.fn(
        () => ({ top, left: 0, right: 0, bottom: top + 600, width: 1000, height: 600 }) as DOMRect
      );
      el.getBoundingClientRect = getRect;
      document.body.appendChild(el);
      return getRect;
    };

    const heroRect = createSection("hero", 0);
    const projectsRect = createSection("projects", 700);
    const contactRect = createSection("contact", 1600);

    const { result, unmount } = renderHook(() =>
      useScrollSpy({ entries: ENTRIES, defaultSection: "hero", bottomSection: "contact" })
    );

    // Zero synchronous layout reads on mount/hydration
    expect(heroRect).not.toHaveBeenCalled();
    expect(projectsRect).not.toHaveBeenCalled();
    expect(contactRect).not.toHaveBeenCalled();
    expect(result.current).toEqual({ activeSection: "hero", scrolled: false });

    // Initial deferred measurement fires on rAF
    act(() => {
      flushRaf();
    });
    expect(heroRect).toHaveBeenCalledTimes(1);
    expect(projectsRect).toHaveBeenCalledTimes(1);
    expect(contactRect).toHaveBeenCalledTimes(1);

    // Scrolling into projects updates section without re-measuring DOM rects
    act(() => {
      scrollYValue = 650;
      window.dispatchEvent(new Event("scroll"));
      flushRaf();
    });
    expect(result.current).toEqual({ activeSection: "projects", scrolled: true });
    expect(projectsRect).toHaveBeenCalledTimes(1);

    // Scrolling near bottom highlights contact
    act(() => {
      scrollYValue = 1580;
      window.dispatchEvent(new Event("scroll"));
      flushRaf();
    });
    expect(result.current).toEqual({ activeSection: "contact", scrolled: true });

    unmount();
  });
});

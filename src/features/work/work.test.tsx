import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HOME_COPY } from "@/content";
import { FEATURED_PROJECTS } from "@/content/projects";
import { WORK_REEL } from "./reel-data";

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

import { WorkCinema, WORK_CINEMATIC_QUERY } from "./WorkCinema";

const PROJECTS = FEATURED_PROJECTS.slice(0, 5);
const ARTWORK_FILES = [
  "work-01-kora.webp",
  "work-02-hybrid-rag.webp",
  "work-03-beyond-rag.webp",
  "work-04-craftrig-mcp.webp",
  "work-05-buildflow-erp.webp",
];

const originalMatchMedia = window.matchMedia;
const originalInnerHeight = window.innerHeight;

afterEach(() => {
  cleanup();
  scrollToMock.mockReset();
  Object.defineProperty(window, "innerHeight", {
    value: originalInnerHeight,
    configurable: true,
    writable: true,
  });
  if (originalMatchMedia) {
    window.matchMedia = originalMatchMedia;
  } else {
    delete (window as unknown as { matchMedia?: unknown }).matchMedia;
  }
});

function renderReel(onInspectProject: (project: (typeof PROJECTS)[number]) => void = vi.fn()) {
  return render(<WorkCinema projects={PROJECTS} onInspectProject={onInspectProject} />);
}

describe("WorkCinema", () => {
  it("renders five full-bleed reel frames with artwork, copy and metadata", () => {
    renderReel();

    expect(document.getElementById("projects")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: HOME_COPY.work.title, level: 2 })
    ).toBeTruthy();
    expect(screen.getByText("REEL 01 / 05 — Kora")).toBeTruthy();

    PROJECTS.forEach((project, index) => {
      const frame = document.getElementById(`work-frame-${index + 1}`);
      const meta = WORK_REEL[project.id];
      expect(frame).toBeTruthy();
      expect(frame?.textContent).toContain(meta.displayTitle);
      expect(frame?.textContent).toContain(project.metrics[0].value);

      const image = frame?.querySelector("img");
      expect(image).toBeTruthy();
      expect(decodeURIComponent(image?.getAttribute("src") ?? "")).toContain(
        ARTWORK_FILES[index]
      );

      expect(
        screen.getByRole("button", {
          name: HOME_COPY.work.openCaseStudy(project.title),
        })
      ).toBeTruthy();
      const techLabels = Array.from(
        frame?.querySelectorAll(".work-tech span") ?? []
      ).map((node) => node.textContent);
      expect(techLabels).toEqual(project.tech.slice(0, 4));
    });

    const kora = document.getElementById("work-frame-1");
    expect(kora?.textContent).toContain(HOME_COPY.work.localExploration);
    expect(kora?.textContent).toContain(HOME_COPY.work.localExplorationDetail);
    expect(kora?.querySelectorAll(".work-link")).toHaveLength(0);
    expect(document.querySelectorAll(".work-link")).toHaveLength(4);

    const nav = screen.getByRole("navigation", {
      name: "Navigasi karya terpilih",
    });
    const films = within(nav).getAllByRole("button", {
      name: /^Pilih proyek /,
    });
    expect(films).toHaveLength(5);
    expect(films[0].getAttribute("aria-current")).toBe("step");
    expect(films[1].getAttribute("aria-current")).toBeNull();
    expect(within(nav).getByRole("button", { name: "Proyek sebelumnya" })).toBeTruthy();
    expect(within(nav).getByRole("button", { name: "Proyek berikutnya" })).toBeTruthy();
  });

  it("opens the case study for the active frame through onInspectProject", () => {
    const onInspectProject = vi.fn();
    renderReel(onInspectProject);

    fireEvent.click(
      screen.getByRole("button", {
        name: HOME_COPY.work.openCaseStudy("Kora"),
      })
    );
    expect(onInspectProject).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: "kora" })
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: HOME_COPY.work.openCaseStudy("Hybrid Retrieval Academic Chatbot"),
      })
    );
    expect(onInspectProject).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: "hybrid-rag-thesis" })
    );
  });

  it("navigates the stacked fallback with anchors, HUD and wrap-around arrows", () => {
    renderReel();

    fireEvent.click(
      screen.getByRole("button", { name: "Pilih proyek Beyond RAG" })
    );
    expect(scrollToMock).toHaveBeenLastCalledWith("#work-frame-3", -84);
    expect(screen.getByText("REEL 03 / 05 — Beyond RAG")).toBeTruthy();
    const nav = screen.getByRole("navigation", {
      name: "Navigasi karya terpilih",
    });
    expect(nav.querySelector('[aria-current="step"]')?.textContent).toContain(
      "Beyond RAG"
    );

    fireEvent.click(screen.getByRole("button", { name: "Proyek berikutnya" }));
    expect(scrollToMock).toHaveBeenLastCalledWith("#work-frame-4", -84);
    expect(screen.getByText("REEL 04 / 05 — Craftrig MCP")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Proyek sebelumnya" }));
    expect(scrollToMock).toHaveBeenLastCalledWith("#work-frame-3", -84);

    fireEvent.click(screen.getByRole("button", { name: "Pilih proyek Kora" }));
    fireEvent.click(screen.getByRole("button", { name: "Proyek sebelumnya" }));
    expect(scrollToMock).toHaveBeenLastCalledWith("#work-frame-5", -84);
    expect(screen.getByText("REEL 05 / 05 — BuildFlow ERP")).toBeTruthy();
  });

  it("lands pinned reel navigation on exact scrub progress and makes only the active frame interactive", async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === WORK_CINEMATIC_QUERY,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as unknown as typeof window.matchMedia;
    Object.defineProperty(window, "innerHeight", {
      value: 900,
      configurable: true,
      writable: true,
    });

    renderReel();

    const scrollEl = document.querySelector(".work-scroll") as HTMLElement;
    scrollEl.getBoundingClientRect = () =>
      ({
        top: 1000,
        bottom: 7000,
        height: 6000,
        left: 0,
        right: 1440,
        width: 1440,
        x: 0,
        y: 1000,
        toJSON: () => ({}),
      }) as DOMRect;

    const frame1 = document.getElementById("work-frame-1");
    const frame4 = document.getElementById("work-frame-4");
    expect(frame1?.hasAttribute("inert")).toBe(false);
    expect(frame4?.hasAttribute("inert")).toBe(true);

    fireEvent.click(
      screen.getByRole("button", { name: "Pilih proyek Craftrig MCP" })
    );

    // top (1000) + progress (3 / 4) * (6000 - 900) = 4825
    expect(scrollToMock).toHaveBeenLastCalledWith(4825, 0);
    expect(screen.getByText("REEL 04 / 05 — Craftrig MCP")).toBeTruthy();
    await waitFor(() => {
      expect(frame4?.hasAttribute("inert")).toBe(false);
    });
    expect(frame1?.hasAttribute("inert")).toBe(true);
  });

  it("swaps each artwork exclusively for its hand-built SVG scene when loading fails", async () => {
    renderReel();

    const firstFrame = document.getElementById("work-frame-1") as HTMLElement;
    fireEvent.error(firstFrame.querySelector("img") as HTMLImageElement);
    await waitFor(() => {
      expect(firstFrame.querySelector('svg[data-scene="0"]')).toBeTruthy();
    });
    expect(firstFrame.querySelector("img")).toBeNull();
    expect(screen.getByRole("img", { name: "Ilustrasi Kora" })).toBeTruthy();

    const remaining = Array.from(
      document.querySelectorAll<HTMLImageElement>(".work-frame img")
    );
    expect(remaining).toHaveLength(4);
    remaining.forEach((image) => fireEvent.error(image));

    await waitFor(() => {
      expect(
        document.querySelectorAll(".work-frame svg[data-scene]").length
      ).toBe(5);
    });
    expect(
      Array.from(document.querySelectorAll(".work-frame svg[data-scene]")).map(
        (node) => node.getAttribute("data-scene")
      )
    ).toEqual(["0", "1", "2", "3", "4"]);
  });
});

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AiWorkflowSection } from "@/features/workflow/AiWorkflowSection";
import { AI_WORKFLOW_STAGES } from "@/content/workflow";
import { WORKFLOW_CORE_VISUAL, WORKFLOW_VISUALS } from "./workflow-assets";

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

const PRESET_LABELS = ["CRAFTRIG DAG", "HYBRID RAG", "ERP OUTBOX"] as const;

function selectPreset(label: (typeof PRESET_LABELS)[number]) {
  fireEvent.click(screen.getByRole("button", { name: label }));
}

function selectStage(idx: number) {
  const stage = AI_WORKFLOW_STAGES[idx];
  const nodeButton =
    screen.queryAllByRole("button", { name: new RegExp(stage.shortTitle, "i") })[0]
    ?? screen.queryAllByRole("button", { name: new RegExp(stage.tools[0], "i") })[0]
    ?? screen.queryAllByRole("button", { name: new RegExp(`${stage.step} `) })[0];
  expect(nodeButton).toBeTruthy();
  fireEvent.click(nodeButton);
}

describe("evidence timeline (kontrak: list bernama Jejak bukti)", () => {
  it("renders an ordered evidence trail list in the inspector", () => {
    render(<AiWorkflowSection />);

    const timeline = screen.getAllByRole("list", { name: /jejak bukti/i })[0];
    const moments = within(timeline).getAllByRole("listitem");
    expect(moments.length).toBeGreaterThanOrEqual(4);
    for (const moment of moments) {
      expect(moment.textContent.length).toBeGreaterThan(0);
    }
  });

  it("follows the active stage: timeline content reflects the selected node", () => {
    render(<AiWorkflowSection />);

    for (let idx = 0; idx < AI_WORKFLOW_STAGES.length; idx += 1) {
      const stage = AI_WORKFLOW_STAGES[idx];
      selectStage(idx);

      const timeline = screen.getAllByRole("list", { name: /jejak bukti/i })[0];
      expect(timeline.getAttribute("aria-label")).toContain(stage.step);
      expect(timeline.textContent).toContain(stage.readableFlow.input);
      expect(timeline.textContent).toContain(stage.readableFlow.verified);
    }
  });

  it("swaps the timeline content when a different stage is selected", () => {
    render(<AiWorkflowSection />);

    const first = AI_WORKFLOW_STAGES[0];
    const second = AI_WORKFLOW_STAGES[1];

    let timeline = screen.getAllByRole("list", { name: /jejak bukti/i })[0];
    expect(timeline.textContent).toContain(first.readableFlow.input);
    expect(timeline.textContent).not.toContain(second.readableFlow.input);

    selectStage(1);

    timeline = screen.getAllByRole("list", { name: /jejak bukti/i })[0];
    expect(timeline.getAttribute("aria-label")).toContain(second.step);
    expect(timeline.textContent).toContain(second.readableFlow.input);
    expect(timeline.textContent).not.toContain(first.readableFlow.input);
  });
});

describe("preset narratives (kontrak: paragraf aria-label Narasi preset)", () => {
  it("renders a dedicated narrative paragraph in the stage header", () => {
    render(<AiWorkflowSection />);

    const narrative = screen.getByRole("note", { name: /narasi preset/i });
    expect(narrative.textContent.length).toBeGreaterThan(0);
  });

  it("shows a distinct narrative per preset", () => {
    render(<AiWorkflowSection />);

    const narratives = PRESET_LABELS.map((label) => {
      selectPreset(label);
      return screen.getByRole("note", { name: /narasi preset/i }).textContent;
    });

    expect(new Set(narratives).size).toBe(PRESET_LABELS.length);
  });

  it("swaps the narrative when switching between presets", () => {
    render(<AiWorkflowSection />);

    selectPreset("CRAFTRIG DAG");
    const craftrig = screen.getByRole("note", { name: /narasi preset/i }).textContent;

    selectPreset("HYBRID RAG");
    const rag = screen.getByRole("note", { name: /narasi preset/i }).textContent;

    selectPreset("ERP OUTBOX");
    const outbox = screen.getByRole("note", { name: /narasi preset/i }).textContent;

    expect(craftrig).toBeTruthy();
    expect(rag).toBeTruthy();
    expect(outbox).toBeTruthy();
    expect(craftrig).not.toBe(rag);
    expect(rag).not.toBe(outbox);
    expect(craftrig).not.toBe(outbox);
  });
});

describe("workflow diorama artwork (Nano Banana 3)", () => {
  it("keeps five stage assets plus one core lens on disk", () => {
    const visuals = [...Object.values(WORKFLOW_VISUALS), WORKFLOW_CORE_VISUAL];
    expect(visuals).toHaveLength(6);

    for (const visual of visuals) {
      const fullPath = path.join(process.cwd(), "public", visual.src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath), visual.src).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(20_000);
      expect(visual.width).toBeGreaterThan(500);
      expect(visual.height).toBeGreaterThan(500);
    }

    for (const stage of AI_WORKFLOW_STAGES) {
      expect(WORKFLOW_VISUALS[stage.id], stage.id).toBeTruthy();
    }
  });
});

describe("raw evidence tabs (kontrak)", () => {
  it("keeps the Log proses tab showing the active stage console lines", () => {
    render(<AiWorkflowSection />);

    const stage = AI_WORKFLOW_STAGES[0];
    fireEvent.click(screen.getByRole("button", { name: "Log proses" }));

    expect(screen.getAllByText(stage.readableFlow.verified).length).toBeGreaterThan(0);
    for (const line of stage.consoleLines) {
      if (line.kind === "comment" || line.kind === "code") continue;
      expect(screen.getAllByText(line.value).length).toBeGreaterThan(0);
    }
  });

  it("keeps the artifact tab showing the active stage artifact lines", () => {
    render(<AiWorkflowSection />);

    const stage = AI_WORKFLOW_STAGES[0];
    fireEvent.click(screen.getByRole("button", { name: stage.artifactLanguage }));

    const artifactText = stage.artifactLines.join("\n");
    const artifactNode = screen.getAllByText(
      (_, element) => element?.tagName === "PRE" && element.textContent === artifactText,
    );
    expect(artifactNode.length).toBeGreaterThan(0);
  });
});

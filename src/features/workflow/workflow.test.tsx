import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AiWorkflowSection } from "@/features/workflow/AiWorkflowSection";
import { AI_WORKFLOW_STAGES } from "@/content/workflow";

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

const PRESET_NARRATIVES: Record<(typeof PRESET_LABELS)[number], RegExp> = {
  "CRAFTRIG DAG": /jalur kritis/i,
  "HYBRID RAG": /pgvector/i,
  "ERP OUTBOX": /outbox/i,
};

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

describe("evidence timeline (kontrak)", () => {
  it("shows a timeline with Masuk, Proses, and Terverifikasi moments in the inspector", () => {
    render(<AiWorkflowSection />);

    expect(screen.getAllByText(/Masuk/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Proses/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Terverifikasi/i).length).toBeGreaterThan(0);
  });

  it("follows the selected stage when a node is selected", () => {
    render(<AiWorkflowSection />);

    for (const stage of AI_WORKFLOW_STAGES) {
      selectStage(AI_WORKFLOW_STAGES.indexOf(stage));

      expect(screen.getAllByText(stage.readableFlow.input).length).toBeGreaterThan(0);
      expect(screen.getAllByText(stage.readableFlow.process).length).toBeGreaterThan(0);
      expect(screen.getAllByText(stage.readableFlow.verified).length).toBeGreaterThan(0);
    }
  });

  it("changes the timeline content after selecting a different stage", () => {
    render(<AiWorkflowSection />);

    const first = AI_WORKFLOW_STAGES[0];
    const second = AI_WORKFLOW_STAGES[1];

    expect(screen.getAllByText(first.readableFlow.verified).length).toBeGreaterThan(0);
    expect(screen.queryByText(second.readableFlow.verified)).toBeNull();

    selectStage(1);

    expect(screen.getAllByText(second.readableFlow.verified).length).toBeGreaterThan(0);
    expect(screen.queryByText(first.readableFlow.verified)).toBeNull();
  });
});

describe("preset narratives (kontrak)", () => {
  it("keeps the three preset labels intact", () => {
    render(<AiWorkflowSection />);

    for (const label of PRESET_LABELS) {
      expect(screen.getByRole("button", { name: label })).toBeTruthy();
    }
  });

  it("shows a distinct Indonesian narrative per preset in the stage header", () => {
    render(<AiWorkflowSection />);

    for (const label of PRESET_LABELS) {
      selectPreset(label);
      expect(screen.getAllByText(PRESET_NARRATIVES[label]).length).toBeGreaterThan(0);
    }
  });

  it("swaps the narrative when switching between presets", () => {
    render(<AiWorkflowSection />);

    selectPreset("CRAFTRIG DAG");
    expect(screen.getAllByText(PRESET_NARRATIVES["CRAFTRIG DAG"]).length).toBeGreaterThan(0);
    expect(screen.queryByText(PRESET_NARRATIVES["HYBRID RAG"])).toBeNull();

    selectPreset("HYBRID RAG");
    expect(screen.getAllByText(PRESET_NARRATIVES["HYBRID RAG"]).length).toBeGreaterThan(0);
    expect(screen.queryByText(PRESET_NARRATIVES["CRAFTRIG DAG"])).toBeNull();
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

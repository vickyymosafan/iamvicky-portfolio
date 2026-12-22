import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FEATURED_PROJECTS } from "@/content/projects";
import { ProjectOrbit } from "./ProjectOrbit";
import { KoraProductMockup } from "./KoraProductMockup";

const KORA_TAB_LABELS = ["Now Playing", "Library offline", "Smart DJ / AutoEQ"] as const;

describe("ProjectOrbit", () => {
  afterEach(() => cleanup());

  it("renders Kora first with its local exploration status", () => {
    render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 2)} onInspectProject={vi.fn()} />);

    expect(screen.getByText("Kora")).toBeTruthy();
    expect(screen.getAllByText("Eksplorasi lokal").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /Buka studi kasus Kora/i })).toBeTruthy();
  });

  it("opens a project from a touch-friendly button without hover", async () => {
    const onInspectProject = vi.fn();
    render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 1)} onInspectProject={onInspectProject} />);

    screen.getByRole("button", { name: /Buka studi kasus Kora/i }).click();
    expect(onInspectProject).toHaveBeenCalledWith(expect.objectContaining({ id: "kora" }));
  });

  it("keeps one active project and updates the editorial copy from the project controls", () => {
    const onInspectProject = vi.fn();
    render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 2)} onInspectProject={onInspectProject} />);

    // Kora is the dominant active project, rendered as the product mockup.
    expect(screen.getByRole("heading", { name: "Kora", level: 3 })).toBeTruthy();
    const koraTab = screen.queryByRole("tab", { name: "Now Playing", hidden: true });
    if (koraTab) expect(koraTab.getAttribute("aria-selected")).toBe("true");

    const koraControl = screen.getByRole("button", { name: "Pilih proyek Kora" });
    const nextControl = screen.getByRole("button", { name: "Pilih proyek Hybrid Retrieval Academic Chatbot" });
    expect(koraControl.getAttribute("aria-pressed")).toBe("true");
    expect(nextControl.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(nextControl);

    expect(screen.getByRole("heading", { name: "Hybrid Retrieval Academic Chatbot", level: 3 })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Kora", level: 3 })).toBeNull();
    expect(screen.queryByRole("tab", { name: "Now Playing" })).toBeNull();
    expect(nextControl.getAttribute("aria-pressed")).toBe("true");
    expect(koraControl.getAttribute("aria-pressed")).toBe("false");

    // The case-study CTA follows the active project.
    fireEvent.click(screen.getByRole("button", { name: /Buka studi kasus Hybrid Retrieval Academic Chatbot/i }));
    expect(onInspectProject).toHaveBeenCalledWith(expect.objectContaining({ id: "hybrid-rag-thesis" }));
  });
});

describe("KoraProductMockup", () => {
  afterEach(() => cleanup());

  it("renders three selectable tabs with distinct panel content", () => {
    render(<KoraProductMockup />);

    const tabs = KORA_TAB_LABELS.map((label) => screen.getByRole("tab", { name: label }));
    expect(tabs[0].getAttribute("aria-selected")).toBe("true");
    expect(tabs[1].getAttribute("aria-selected")).toBe("false");

    // Keyboard-actual activation for each tab.
    for (let i = 0; i < KORA_TAB_LABELS.length; i += 1) {
      fireEvent.click(tabs[i]);
      for (let j = 0; j < KORA_TAB_LABELS.length; j += 1) {
        const expected = j === i ? "true" : "false";
        expect(tabs[j].getAttribute("aria-selected")).toBe(expected);
      }
    }
  });

  it("shows local exploration disclosure and no external links", () => {
    const { container } = render(<KoraProductMockup />);

    expect(screen.getByText("Eksplorasi lokal")).toBeTruthy();
    expect(screen.getByText("Source code tersedia saat diminta")).toBeTruthy();
    expect(container.querySelectorAll("a")).toHaveLength(0);
  });
});

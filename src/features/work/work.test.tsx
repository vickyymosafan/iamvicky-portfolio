import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FEATURED_PROJECTS } from "@/content/projects";
import { ProjectOrbit } from "./ProjectOrbit";

describe("ProjectOrbit", () => {
  afterEach(() => cleanup());

  it("renders Kora first with its local exploration status", () => {
    render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 2)} onInspectProject={vi.fn()} />);

    expect(screen.getByText("Kora")).toBeTruthy();
    expect(screen.getByText("Eksplorasi lokal")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Buka studi kasus Kora/i })).toBeTruthy();
  });

  it("opens a project from a touch-friendly button without hover", async () => {
    const onInspectProject = vi.fn();
    render(<ProjectOrbit projects={FEATURED_PROJECTS.slice(0, 1)} onInspectProject={onInspectProject} />);

    screen.getByRole("button", { name: /Buka studi kasus Kora/i }).click();
    expect(onInspectProject).toHaveBeenCalledWith(expect.objectContaining({ id: "kora" }));
  });
});

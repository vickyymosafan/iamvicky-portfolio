import { cleanup, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FEATURED_PROJECTS } from "@/content/projects";
import { hasCaseStudyPage } from "@/domain/case-study";
import { ProjectCaseStudyDialog } from "./ProjectCaseStudyDialog";

vi.mock("@/shared/providers", () => ({
  useSmoothScroll: () => ({ pauseScroll: vi.fn(), resumeScroll: vi.fn() }),
}));

vi.mock("@/shared/hooks/useNativeDialog", () => ({
  useNativeDialog: () => ({ dialogRef: vi.fn(), close: vi.fn() }),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

afterEach(() => cleanup());

describe("ProjectCaseStudyDialog", () => {
  it("recognizes public BuildFlow case-study routes", () => {
    expect(hasCaseStudyPage("buildflow-erp")).toBe(true);
  });

  it("shows Kora as local exploration without external-link controls", () => {
    render(<ProjectCaseStudyDialog project={FEATURED_PROJECTS[0]} onClose={vi.fn()} />);

    expect(screen.getByText("Eksplorasi lokal")).toBeTruthy();
    expect(screen.getByText("Source code tersedia saat diminta")).toBeTruthy();
    expect(screen.queryByRole("link", { name: /GitHub|Live|Demo|Play Store/i })).toBeNull();
  });

  it("keeps Kora free of public case-study and full-page routes", () => {
    const kora = FEATURED_PROJECTS.find((project) => project.id === "kora");
    render(<ProjectCaseStudyDialog project={kora ?? null} onClose={vi.fn()} />);

    expect(kora?.access).toBe("local-exploration");
    expect(hasCaseStudyPage("kora")).toBe(false);
    expect(screen.queryByText("Buka studi kasus lengkap")).toBeNull();
    expect(screen.queryByRole("link", { name: /studi kasus/i })).toBeNull();
    expect(screen.queryByRole("link", { name: /github|live|demo/i })).toBeNull();
    expect(screen.getByText(/Eksplorasi lokal/i)).toBeTruthy();
    expect(screen.getByText(/Source code tersedia saat diminta/i)).toBeTruthy();
  });

  it("keeps the public case-study route and label for BuildFlow", () => {
    const buildflow = FEATURED_PROJECTS.find((project) => project.id === "buildflow-erp");
    render(<ProjectCaseStudyDialog project={buildflow ?? null} onClose={vi.fn()} />);

    expect(document.body.textContent).toContain("Buka studi kasus lengkap");
    const caseStudyLabel = screen.getByText("Buka studi kasus lengkap");
    expect(caseStudyLabel.closest("a")?.getAttribute("href")).toBe("/projects/buildflow-erp");
  });

  it("renders dossier sections with only valid project links", () => {
    const buildflow = FEATURED_PROJECTS.find((project) => project.id === "buildflow-erp");
    render(<ProjectCaseStudyDialog project={buildflow ?? null} onClose={vi.fn()} />);

    expect(screen.getByText("Tantangan engineering")).toBeTruthy();
    expect(screen.getByText("Arsitektur dan delivery")).toBeTruthy();
    expect(screen.getByText("Keputusan engineering dan hasil yang diverifikasi")).toBeTruthy();
    expect(screen.getByText("Teknologi yang digunakan")).toBeTruthy();
    expect(screen.getByLabelText("Alur sistem")).toBeTruthy();

    const allLinks = Array.from(document.querySelectorAll("a"));
    for (const link of allLinks) {
      const href = link.getAttribute("href") ?? "";
      expect(href.startsWith("http") || href.startsWith("/")).toBe(true);
      expect(href).not.toMatch(/undefined|null|#$/);
    }
    expect(allLinks.length).toBeGreaterThan(0);
  });
});

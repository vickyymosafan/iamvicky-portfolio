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

  it("keeps the public case-study route for BuildFlow", () => {
    const buildflow = FEATURED_PROJECTS.find((project) => project.id === "buildflow-erp");
    render(<ProjectCaseStudyDialog project={buildflow ?? null} onClose={vi.fn()} />);

    expect(document.body.textContent).toContain("Buka studi kasus lengkap");
    const caseStudyLabel = screen.getByText("Buka studi kasus lengkap");
    expect(caseStudyLabel.closest("a")?.getAttribute("href")).toBe("/projects/buildflow-erp");
  });
});

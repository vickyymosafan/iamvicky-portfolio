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

  it("renders a titled poster, artwork and labeled close control", () => {
    render(<ProjectCaseStudyDialog project={FEATURED_PROJECTS[0]} onClose={vi.fn()} />);

    const dialog = document.querySelector("dialog.case-modal");
    const title = document.querySelector("dialog.case-modal h2");
    expect(title?.textContent).toBe("Kora");
    expect(dialog?.getAttribute("aria-labelledby")).toBe(title?.id);
    expect(screen.getByLabelText("Tutup dialog studi kasus")).toBeTruthy();

    const artwork = document.querySelector(".case-poster img");
    expect(artwork).toBeTruthy();
    expect(decodeURIComponent(artwork?.getAttribute("src") ?? "")).toContain(
      "work-01-kora.webp"
    );
  });

  it("falls back to the project cover image for projects outside the reel", () => {
    const arven = FEATURED_PROJECTS.find((project) => project.id === "arven-ecommerce");
    render(<ProjectCaseStudyDialog project={arven ?? null} onClose={vi.fn()} />);

    const artwork = document.querySelector(".case-poster img");
    expect(decodeURIComponent(artwork?.getAttribute("src") ?? "")).toContain(
      "proj-arven-ecommerce.jpg"
    );
    const caseStudyLabel = screen.getByText("Buka studi kasus lengkap");
    expect(caseStudyLabel.closest("a")?.getAttribute("href")).toBe("/projects/arven-ecommerce");
  });

  it("promotes one primary action and lists remaining links in the appendix", () => {
    const hybrid = FEATURED_PROJECTS.find(
      (project) => project.id === "hybrid-rag-thesis"
    );
    render(<ProjectCaseStudyDialog project={hybrid ?? null} onClose={vi.fn()} />);

    const footer = document.querySelector(".case-footer");
    const primary = footer?.querySelector("a.case-cta--primary");
    expect(primary?.getAttribute("href")).toBe("https://ai-smartchat.vercel.app/");
    expect(primary?.textContent).toContain("Demo langsung");

    const appendixHrefs = Array.from(document.querySelectorAll(".case-link")).map(
      (link) => link.getAttribute("href")
    );
    expect(appendixHrefs).toEqual([
      "https://sejurnal.com/pub/index.php/jikm/article/view/9451",
      "https://github.com/vickyymosafan/FullStack_ai-smartchat",
    ]);

    const allHrefs = Array.from(document.querySelectorAll("a")).map((link) =>
      link.getAttribute("href")
    );
    expect(new Set(allHrefs).size).toBe(allHrefs.length);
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

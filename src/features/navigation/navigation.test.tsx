import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "./Navbar";

vi.mock("@/shared/providers/SmoothScrollProvider", () => ({
  useSmoothScroll: () => ({ scrollTo: vi.fn() }),
}));

vi.mock("@/shared/providers/PortfolioInteractionsContext", () => ({
  usePortfolioInteractions: () => ({ openCommand: vi.fn(), inspectProject: vi.fn() }),
}));

vi.mock("@/shared/hooks/useScrollSpy", () => ({
  useScrollSpy: () => ({ activeSection: "projects", scrolled: true }),
}));

describe("Systems in Motion navigation", () => {
  it("renders Indonesian navigation labels and the primary work action", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: /Karya/ })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Cara kerja/ })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Tentang/ })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Kontak/ })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Jelajahi karya/i })).toBeTruthy();
  });
});

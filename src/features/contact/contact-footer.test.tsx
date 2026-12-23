import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContactFooter } from "@/features/contact/ContactFooter";
import { HOME_COPY } from "@/content/home";
import { PROFILE } from "@/content/profile";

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

describe("ContactFooter closing card contract", () => {
  it("keeps the essentials: mailto, copy email button, social links, back to top, copyright", () => {
    render(<ContactFooter />);
    expect(screen.getByRole("link", { name: new RegExp(HOME_COPY.contact.start, "i") }).getAttribute("href")).toBe(
      `mailto:${PROFILE.email}`
    );
    expect(screen.getByRole("button", { name: /Salin email/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: new RegExp(HOME_COPY.contact.github, "i") }).getAttribute("href")).toBe(
      PROFILE.socials.github
    );
    expect(screen.getByRole("link", { name: /linkedin/i }).getAttribute("href")).toBe(PROFILE.socials.linkedin);
    expect(screen.getByRole("link", { name: new RegExp(PROFILE.phone.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") }).getAttribute("href")).toBe(
      PROFILE.phoneHref
    );
    expect(screen.getByRole("link", { name: new RegExp(HOME_COPY.contact.cv, "i") }).getAttribute("href")).toBe(
      PROFILE.cvPdfPath
    );
    expect(screen.getByRole("button", { name: /Kembali ke atas/i })).toBeTruthy();
    const copyright = screen.getByText((_, el) => el?.tagName === "P" && (el.textContent ?? "").includes("©"));
    expect(copyright.textContent).toContain(PROFILE.fullName);
  });

  it("exposes quick navigation links with exact in-page hrefs", () => {
    render(<ContactFooter />);
    const expected = ["#projects", "#workflow", "#experience", "#stack", "#about"];
    const nav = screen.getByRole("navigation", { name: /navigasi cepat/i });
    for (const href of expected) {
      const link = within(nav)
        .getAllByRole("link")
        .find((el) => el.getAttribute("href") === href);
      expect(link).toBeTruthy();
    }
  });
});

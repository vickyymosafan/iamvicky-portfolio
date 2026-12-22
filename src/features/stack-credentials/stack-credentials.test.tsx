import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StackAndCredentialsSection } from "@/features/stack-credentials/StackAndCredentialsSection";
import { CERTIFICATIONS_LIST } from "@/content/credentials";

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

function getCredentialAnchors() {
  const hrefs = new Set(CERTIFICATIONS_LIST.map((cert) => cert.href));
  return Array.from(document.querySelectorAll("a[href]")).filter((anchor) =>
    hrefs.has(anchor.getAttribute("href") ?? "")
  );
}

describe("StackAndCredentialsSection gallery", () => {
  it("renders an editorial lead paragraph for the gallery", () => {
    render(<StackAndCredentialsSection />);
    expect(document.querySelector('p[aria-label="Lead galeri"]')).toBeTruthy();
  });

  it("shows a decorative issuer seal and the issuer text on every visible credential card", () => {
    render(<StackAndCredentialsSection />);
    const anchors = getCredentialAnchors();
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) {
      const seal = anchor.querySelector('svg[aria-hidden="true"][data-seal]');
      expect(
        seal,
        `credential card ${anchor.getAttribute("href")} must contain a decorative seal`
      ).toBeTruthy();
      expect(seal?.getAttribute("focusable")).toBe("false");
      const issuers = CERTIFICATIONS_LIST.map((cert) => cert.issuer);
      expect(
        issuers.some((issuer) => anchor.textContent?.includes(issuer)),
        `credential card ${anchor.getAttribute("href")} must name its issuer as text`
      ).toBe(true);
    }
  });

  it("filters credential cards by category pill and keeps the count text consistent", () => {
    const { container } = render(<StackAndCredentialsSection />);

    const initialCount = getCredentialAnchors().length;
    expect(initialCount).toBe(8); // truncated initial view

    const pill = screen.getByRole("button", { name: /Full-stack & Backend/ });
    fireEvent.click(pill);

    const filteredCount = getCredentialAnchors().length;
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(initialCount);

    const countText = container.textContent ?? "";
    expect(countText).toContain(`Menampilkan ${filteredCount} dari ${filteredCount} kredensial`);
  });
});

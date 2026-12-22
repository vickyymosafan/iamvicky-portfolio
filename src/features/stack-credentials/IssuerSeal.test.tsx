import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { IssuerSeal } from "@/features/stack-credentials/IssuerSeal";
import { CERTIFICATIONS_LIST } from "@/content/credentials";

afterEach(() => cleanup());

const ISSUERS = [
  ...new Set(CERTIFICATIONS_LIST.map((cert) => cert.issuer)),
  "Unknown Issuer",
];

describe("IssuerSeal", () => {
  it("renders an svg seal for every issuer in the data plus the fallback", () => {
    for (const issuer of ISSUERS) {
      const { container } = render(<IssuerSeal issuer={issuer} />);
      const svg = container.querySelector("svg");
      expect(svg, `seal svg for issuer "${issuer}"`).toBeTruthy();
    }
  });

  it("marks the seal decorative: aria-hidden and not focusable", () => {
    for (const issuer of ISSUERS) {
      const { container } = render(<IssuerSeal issuer={issuer} />);
      const svg = container.querySelector("svg");
      expect(svg?.getAttribute("aria-hidden")).toBe("true");
      expect(svg?.getAttribute("focusable")).toBe("false");
    }
  });

  it("renders a different seal per issuer", () => {
    const seals = ISSUERS.map((issuer) => {
      const { container, unmount } = render(<IssuerSeal issuer={issuer} />);
      const seal = container.querySelector("svg")?.getAttribute("data-seal");
      unmount();
      return seal;
    });
    expect(seals.every((seal) => typeof seal === "string" && seal.length > 0)).toBe(true);
    expect(new Set(seals).size).toBe(ISSUERS.length);
  });

  it("accepts an optional className on the seal svg", () => {
    const { container } = render(<IssuerSeal issuer="Google" className="h-10 w-10" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("class")).toContain("h-10");
  });

  it("renders a dedicated registry seal for the DJKI issuer", () => {
    const { container } = render(
      <IssuerSeal issuer="Direktorat Jenderal Kekayaan Intelektual (DJKI), Indonesia" />
    );
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("data-seal")).toBe("seal-djki-registry");
  });

  it("still gives unknown issuers the hex-monogram fallback", () => {
    const { container } = render(<IssuerSeal issuer="Totally Unknown Org" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("data-seal")).toBe("seal-hex-monogram");
  });
});

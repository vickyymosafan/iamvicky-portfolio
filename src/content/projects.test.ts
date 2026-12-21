import { describe, expect, it } from "vitest";
import { FEATURED_PROJECTS } from "./projects";

describe("featured project content", () => {
  it("includes Kora as a local mobile project without public links", () => {
    const kora = FEATURED_PROJECTS.find((project) => project.id === "kora");

    expect(kora).toMatchObject({
      title: "Kora",
      discipline: "Mobile",
      access: "local-exploration",
      links: [],
    });
  });
});

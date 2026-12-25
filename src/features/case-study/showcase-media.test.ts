import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { UiScreenId } from "@/domain/case-study";
import {
  ALL_SHOWCASE_MEDIA,
  getShowcaseImages,
} from "./showcase-media";

const CASE_FILES = [
  "arven.ts",
  "beyond-rag.ts",
  "buildflow.ts",
  "craftrig.ts",
  "nexapip.ts",
] as const;

const CASE_DIR = path.join(process.cwd(), "src", "content", "case-studies");
const PUBLIC_DIR = path.join(process.cwd(), "public");

function readShowcaseScreenIds(file: string): string[] {
  const source = fs.readFileSync(path.join(CASE_DIR, file), "utf8");
  const start = source.indexOf("uiScreens: [");
  const end = source.indexOf("workflowTitle:", start);
  expect(start, `${file} uiScreens`).toBeGreaterThan(-1);
  expect(end, `${file} workflowTitle`).toBeGreaterThan(start);
  const block = source.slice(start, end);
  return [...block.matchAll(/^\s*id: "([^"]+)"/gm)].map((match) => match[1]);
}

describe("case study showcase media", () => {
  it("maps every authored showcase screen to real captures on disk", () => {
    const authoredIds = new Set<string>();

    for (const file of CASE_FILES) {
      const screenIds = readShowcaseScreenIds(file);
      expect(screenIds.length, `${file} needs at least two real screens`).toBeGreaterThanOrEqual(2);

      const source = fs.readFileSync(path.join(CASE_DIR, file), "utf8");
      const designStart = source.indexOf("designSystem: {");
      const screensStart = source.indexOf("uiScreens: [");
      expect(designStart, `${file} design system`).toBeGreaterThan(-1);
      expect(screensStart).toBeGreaterThan(designStart);
      const designBlock = source.slice(designStart, screensStart);
      expect((designBlock.match(/hex: "#[0-9A-Fa-f]{6}"/g) ?? []).length).toBeGreaterThanOrEqual(6);
      expect((designBlock.match(/family: "/g) ?? []).length).toBeGreaterThanOrEqual(2);

      for (const screenId of screenIds) {
        const images = getShowcaseImages(screenId as UiScreenId);
        expect(images.length, `${file}:${screenId}`).toBeGreaterThan(0);

        for (const image of images) {
          expect(image.src.startsWith("/images/case-studies/")).toBe(true);
          expect(image.alt.length).toBeGreaterThan(12);
          expect(image.caption.length).toBeGreaterThan(12);
          expect(image.width).toBeGreaterThan(200);
          expect(image.height).toBeGreaterThan(200);
          expect(fs.existsSync(path.join(PUBLIC_DIR, image.src.slice(1)))).toBe(true);
        }

        authoredIds.add(screenId);
      }
    }

    const mediaIds = Object.keys(ALL_SHOWCASE_MEDIA);
    expect(mediaIds).toHaveLength(17);
    expect(Object.values(ALL_SHOWCASE_MEDIA).flat()).toHaveLength(21);
    expect(mediaIds.filter((id) => !authoredIds.has(id))).toEqual([]);
  });

  it("uses unique genuine screenshots instead of recreated mockups", () => {
    const sources = Object.values(ALL_SHOWCASE_MEDIA)
      .flat()
      .map((image) => image.src);

    expect(sources).toHaveLength(21);
    expect(new Set(sources).size).toBe(21);

    for (const file of CASE_FILES) {
      const source = fs.readFileSync(path.join(CASE_DIR, file), "utf8");
      expect(source).not.toMatch(/mockup|dummy/i);
      expect(source).not.toMatch(/\bBabak\b/);
    }

    expect(fs.existsSync(path.join(process.cwd(), "src", "features", "case-study", "mockups"))).toBe(
      false
    );
  });
});

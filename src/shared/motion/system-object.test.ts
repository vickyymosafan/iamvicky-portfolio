import { describe, expect, it } from "vitest";
import { getSystemObjectMode } from "./system-object";

describe("getSystemObjectMode", () => {
  it("uses static mode for reduced motion and mobile input", () => {
    expect(getSystemObjectMode({ reducedMotion: true, coarsePointer: false, viewportWidth: 1440 })).toBe("static");
    expect(getSystemObjectMode({ reducedMotion: false, coarsePointer: true, viewportWidth: 1024 })).toBe("static");
    expect(getSystemObjectMode({ reducedMotion: false, coarsePointer: false, viewportWidth: 390 })).toBe("static");
  });

  it("uses full mode for desktop fine-pointer motion", () => {
    expect(getSystemObjectMode({ reducedMotion: false, coarsePointer: false, viewportWidth: 1440 })).toBe("full");
  });
});

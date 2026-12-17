import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("joins static and conditional classes while ignoring falsy inputs", () => {
    expect(cn("flex", false && "hidden", null, undefined, "", "items-center")).toBe(
      "flex items-center"
    );
  });

  it("resolves conflicting Tailwind utility classes in favor of the latest token", () => {
    expect(cn("px-2 py-1 text-sm", "px-4 text-lg")).toBe("py-1 px-4 text-lg");
    expect(cn("bg-surface text-muted", "bg-primary text-primary-foreground")).toBe(
      "bg-primary text-primary-foreground"
    );
  });

  it("supports clsx object and nested array inputs", () => {
    expect(cn(["rounded-lg", { "font-semibold": true, "opacity-50": false }])).toBe(
      "rounded-lg font-semibold"
    );
  });
});

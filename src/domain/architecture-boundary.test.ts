import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const DOMAIN_ROOT = path.resolve(process.cwd(), "src/domain");

const FORBIDDEN_IMPORT_SPECIFIERS = [
  /^react(?:\/|$)/,
  /^react-dom(?:\/|$)/,
  /^next(?:\/|$)/,
  /^framer-motion(?:\/|$)/,
  /^gsap(?:\/|$)/,
  /^lenis(?:\/|$)/,
  /^lucide-react(?:\/|$)/,
  /^server-only$/,
  /^@\/app(?:\/|$)/,
  /^@\/components(?:\/|$)/,
  /^@\/features(?:\/|$)/,
  /^@\/content(?:\/|$)/,
  /^@\/data(?:\/|$)/,
  /^@\/shared(?:\/|$)/,
];

function collectProductionDomainFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectProductionDomainFiles(fullPath));
    } else if (
      /\.(ts|tsx)$/.test(entry.name) &&
      !/\.test\.(ts|tsx)$/.test(entry.name)
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

function extractImportSpecifiers(source: string): string[] {
  const specifiers: string[] = [];
  const pattern = /\b(?:import|export)\s+(?:type\s+)?[\s\S]*?\bfrom\s+["']([^"']+)["']|\bimport\s+["']([^"']+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    const specifier = match[1] ?? match[2];
    if (specifier) specifiers.push(specifier);
  }
  return specifiers;
}

describe("domain layer architecture boundary", () => {
  it("contains only pure TypeScript modules with zero React/Next/Framer/DOM/outer-layer imports", () => {
    const files = collectProductionDomainFiles(DOMAIN_ROOT);
    expect(files.length).toBeGreaterThan(0);

    const violations: string[] = [];

    for (const filePath of files) {
      const relative = path.relative(process.cwd(), filePath).replace(/\\/g, "/");
      const source = fs.readFileSync(filePath, "utf8");

      if (/^["']use client["'];?/m.test(source)) {
        violations.push(`${relative}: must not contain "use client" directive`);
      }

      for (const specifier of extractImportSpecifiers(source)) {
        if (FORBIDDEN_IMPORT_SPECIFIERS.some((rx) => rx.test(specifier))) {
          violations.push(`${relative}: forbidden import "${specifier}"`);
        }
      }
    }

    expect(violations).toEqual([]);
  });
});

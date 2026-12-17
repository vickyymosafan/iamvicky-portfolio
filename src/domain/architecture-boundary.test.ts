import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const SRC_ROOT = path.resolve(process.cwd(), "src");
const DOMAIN_ROOT = path.join(SRC_ROOT, "domain");
const SHARED_ROOT = path.join(SRC_ROOT, "shared");
const CONTENT_ROOT = path.join(SRC_ROOT, "content");
const CASE_STUDIES_CONTENT_ROOT = path.join(CONTENT_ROOT, "case-studies");
const BACKDROPS_ROOT = path.join(SHARED_ROOT, "ui", "backdrops");

const FORBIDDEN_DOMAIN_IMPORTS = [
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

const FORBIDDEN_SHARED_IMPORTS = [
  /^@\/app(?:\/|$)/,
  /^@\/features(?:\/|$)/,
  /^@\/content(?:\/|$)/,
  /^@\/components(?:\/|$)/,
  /^@\/data(?:\/|$)/,
];

const FORBIDDEN_CONTENT_IMPORTS = [
  /^react(?:\/|$)/,
  /^react-dom(?:\/|$)/,
  /^next(?:\/|$)/,
  /^framer-motion(?:\/|$)/,
  /^@\/app(?:\/|$)/,
  /^@\/features(?:\/|$)/,
  /^@\/shared(?:\/|$)/,
  /^@\/components(?:\/|$)/,
  /^@\/data(?:\/|$)/,
];

function collectProductionFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectProductionFiles(fullPath));
    } else if (/\.(ts|tsx)$/.test(entry.name) && !/\.test\.(ts|tsx)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

function extractImportSpecifiers(source: string): string[] {
  const specifiers: string[] = [];
  const pattern =
    /\b(?:import|export)\s+(?:type\s+)?[\s\S]*?\bfrom\s+["']([^"']+)["']|\bimport\s+["']([^"']+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    const specifier = match[1] ?? match[2];
    if (specifier) specifiers.push(specifier);
  }
  return specifiers;
}

function relPath(filePath: string): string {
  return path.relative(process.cwd(), filePath).replace(/\\/g, "/");
}

describe("Clean Architecture boundary guardrails", () => {
  it("keeps src/domain/** 100% pure TypeScript with zero framework or outer-layer imports", () => {
    const files = collectProductionFiles(DOMAIN_ROOT);
    expect(files.length).toBeGreaterThan(0);

    const violations: string[] = [];
    for (const filePath of files) {
      const source = fs.readFileSync(filePath, "utf8");
      if (/^["']use client["'];?/m.test(source)) {
        violations.push(`${relPath(filePath)}: must not contain "use client" directive`);
      }
      for (const specifier of extractImportSpecifiers(source)) {
        if (FORBIDDEN_DOMAIN_IMPORTS.some((rx) => rx.test(specifier))) {
          violations.push(`${relPath(filePath)}: forbidden import "${specifier}"`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("prevents src/shared/** from importing outer layers (app, features, content)", () => {
    const files = collectProductionFiles(SHARED_ROOT);
    expect(files.length).toBeGreaterThan(0);

    const violations: string[] = [];
    for (const filePath of files) {
      const source = fs.readFileSync(filePath, "utf8");
      for (const specifier of extractImportSpecifiers(source)) {
        if (FORBIDDEN_SHARED_IMPORTS.some((rx) => rx.test(specifier))) {
          violations.push(`${relPath(filePath)}: forbidden import "${specifier}"`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("prevents src/content/** from importing UI/feature/app layers and enforces server-only on case studies & backdrops", () => {
    const contentFiles = collectProductionFiles(CONTENT_ROOT);
    expect(contentFiles.length).toBeGreaterThan(0);

    const violations: string[] = [];
    for (const filePath of contentFiles) {
      const source = fs.readFileSync(filePath, "utf8");
      for (const specifier of extractImportSpecifiers(source)) {
        if (FORBIDDEN_CONTENT_IMPORTS.some((rx) => rx.test(specifier))) {
          violations.push(`${relPath(filePath)}: forbidden import "${specifier}"`);
        }
      }
    }

    for (const filePath of collectProductionFiles(CASE_STUDIES_CONTENT_ROOT)) {
      const source = fs.readFileSync(filePath, "utf8");
      if (!/^import\s+["']server-only["'];?/m.test(source)) {
        violations.push(`${relPath(filePath)}: missing import "server-only"`);
      }
    }

    for (const filePath of collectProductionFiles(BACKDROPS_ROOT)) {
      if (path.basename(filePath) === "types.ts") continue;
      const source = fs.readFileSync(filePath, "utf8");
      if (!/^import\s+["']server-only["'];?/m.test(source)) {
        violations.push(`${relPath(filePath)}: missing import "server-only"`);
      }
    }

    expect(violations).toEqual([]);
  });

  it("ensures legacy src/components and src/data directories and dead exports are completely removed", () => {
    expect(fs.existsSync(path.join(SRC_ROOT, "components"))).toBe(false);
    expect(fs.existsSync(path.join(SRC_ROOT, "data"))).toBe(false);

    const allFiles = collectProductionFiles(SRC_ROOT);
    const staleRefs: string[] = [];
    for (const filePath of allFiles) {
      const source = fs.readFileSync(filePath, "utf8");
      if (/@\/(components|data)\//.test(source)) {
        staleRefs.push(`${relPath(filePath)}: references removed @/components or @/data`);
      }
      if (/\bMOCKUP_ICON_SET\b/.test(source)) {
        staleRefs.push(`${relPath(filePath)}: dead export MOCKUP_ICON_SET still present`);
      }
    }
    expect(staleRefs).toEqual([]);
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  buildThemeInitScript,
  getNextThemeMode,
  isThemeMode,
  resolveThemeMode,
} from "./index";

describe("theme domain helpers (single Solar-Obsidian dark mode)", () => {
  it("validates ThemeMode strictly as dark", () => {
    expect(isThemeMode("dark")).toBe(true);
    expect(isThemeMode("light")).toBe(false);
    expect(isThemeMode("system")).toBe(false);
    expect(isThemeMode("")).toBe(false);
    expect(isThemeMode(null)).toBe(false);
    expect(isThemeMode(undefined)).toBe(false);
  });

  it("always resolves to DEFAULT_THEME (dark) regardless of storage or OS preference", () => {
    expect(resolveThemeMode("light", true)).toBe(DEFAULT_THEME);
    expect(resolveThemeMode("dark", false)).toBe(DEFAULT_THEME);
    expect(resolveThemeMode(null, true)).toBe(DEFAULT_THEME);
    expect(resolveThemeMode(undefined, false)).toBe(DEFAULT_THEME);
    expect(getNextThemeMode("dark")).toBe("dark");
  });
});

describe("buildThemeInitScript", () => {
  let metaEl: HTMLMetaElement;

  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    metaEl = document.createElement("meta");
    metaEl.name = "color-scheme";
    metaEl.content = "light";
    document.head.appendChild(metaEl);
  });

  afterEach(() => {
    metaEl.remove();
    vi.restoreAllMocks();
  });

  it("enforces dark theme and syncs color-scheme meta even if legacy light preference was stored", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");

    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(metaEl.getAttribute("content")).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("applies dark theme safely when localStorage throws", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });

    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(metaEl.getAttribute("content")).toBe("dark");
  });
});

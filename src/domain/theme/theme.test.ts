import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  buildThemeInitScript,
  getNextThemeMode,
  isThemeMode,
  resolveThemeMode,
} from "./index";

describe("theme domain helpers", () => {
  it("validates ThemeMode literals strictly", () => {
    expect(isThemeMode("dark")).toBe(true);
    expect(isThemeMode("light")).toBe(true);
    expect(isThemeMode("system")).toBe(false);
    expect(isThemeMode("")).toBe(false);
    expect(isThemeMode(null)).toBe(false);
    expect(isThemeMode(undefined)).toBe(false);
    expect(isThemeMode(123)).toBe(false);
  });

  it("resolves persisted preference before OS preference and falls back to DEFAULT_THEME", () => {
    expect(resolveThemeMode("light", false)).toBe("light");
    expect(resolveThemeMode("dark", true)).toBe("dark");
    expect(resolveThemeMode(null, true)).toBe("light");
    expect(resolveThemeMode(undefined, false)).toBe(DEFAULT_THEME);
    expect(resolveThemeMode("invalid", true)).toBe("light");
    expect(resolveThemeMode("invalid", false)).toBe("dark");
  });

  it("toggles cleanly between dark and light modes", () => {
    expect(getNextThemeMode("dark")).toBe("light");
    expect(getNextThemeMode("light")).toBe("dark");
  });
});

describe("buildThemeInitScript", () => {
  let metaEl: HTMLMetaElement;

  const mockMatchMedia = (prefersLight: boolean) => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-color-scheme: light)" ? prefersLight : false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
  };

  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    metaEl = document.createElement("meta");
    metaEl.name = "color-scheme";
    metaEl.content = "dark";
    document.head.appendChild(metaEl);
  });

  afterEach(() => {
    metaEl.remove();
    vi.restoreAllMocks();
  });

  it("applies stored light theme and syncs color-scheme meta", () => {
    mockMatchMedia(false);
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");

    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(metaEl.getAttribute("content")).toBe("light");
  });

  it("honors explicit stored dark theme even when OS prefers light", () => {
    mockMatchMedia(true);
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");

    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(metaEl.getAttribute("content")).toBe("dark");
  });

  it("uses OS light preference when storage has no valid theme", () => {
    mockMatchMedia(true);

    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(metaEl.getAttribute("content")).toBe("light");
  });

  it("falls back safely to dark when localStorage throws", () => {
    mockMatchMedia(true);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });

    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});

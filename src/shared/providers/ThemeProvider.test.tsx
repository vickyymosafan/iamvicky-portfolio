import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { THEME_STORAGE_KEY } from "@/domain/theme";
import { ThemeProvider, useTheme } from "./ThemeProvider";

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme} data-testid="theme-probe">
      {theme}
    </button>
  );
}

function mockMatchMedia(prefersLight: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-color-scheme: light)" ? prefersLight : false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("ThemeProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    document.head.innerHTML = '<meta name="color-scheme" content="dark" />';
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("resolves default dark theme when storage is empty and OS prefers dark", () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme-probe").textContent).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("dark");
  });

  it("resolves light theme when OS prefers light and storage is empty", () => {
    mockMatchMedia(true);

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme-probe").textContent).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("toggles between dark and light, syncing document dataset, meta tag, and localStorage", () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    const button = screen.getByTestId("theme-probe");
    expect(button.textContent).toBe("dark");

    fireEvent.click(button);
    expect(button.textContent).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("light");

    fireEvent.click(button);
    expect(button.textContent).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("dark");
  });
});

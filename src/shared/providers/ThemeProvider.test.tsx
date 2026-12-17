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

describe("ThemeProvider (single dark theme)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    document.head.innerHTML = '<meta name="color-scheme" content="light" />';
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("enforces Solar-Obsidian dark theme across document dataset, meta tag, and storage", () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    const button = screen.getByTestId("theme-probe");
    expect(button.textContent).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    fireEvent.click(button);
    expect(button.textContent).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});

export type ThemeMode = "dark";

export const DEFAULT_THEME: ThemeMode = "dark";
export const THEME_STORAGE_KEY = "vicky-portfolio-theme";
export const THEME_CHANGE_EVENT = "vicky-portfolio-theme-change";

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "dark";
}

export function resolveThemeMode(
  stored?: string | null,
  prefersLight?: boolean
): ThemeMode {
  void stored;
  void prefersLight;
  return DEFAULT_THEME;
}

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  void current;
  return DEFAULT_THEME;
}

/**
 * Deterministic inline bootstrap script injected in RootLayout <head>.
 * Enforces the single Solar-Obsidian dark theme immediately before first paint.
 */
export function buildThemeInitScript(storageKey: string = THEME_STORAGE_KEY): string {
  const keyLiteral = JSON.stringify(storageKey);
  const fallbackLiteral = JSON.stringify(DEFAULT_THEME);
  return `try{localStorage.setItem(${keyLiteral},${fallbackLiteral});}catch(e){}document.documentElement.dataset.theme=${fallbackLiteral};var el=document.querySelector('meta[name="color-scheme"]');if(el)el.setAttribute("content",${fallbackLiteral});`;
}

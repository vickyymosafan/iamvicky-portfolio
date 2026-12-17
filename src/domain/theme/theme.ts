export type ThemeMode = "dark" | "light";

export const DEFAULT_THEME: ThemeMode = "dark";
export const THEME_STORAGE_KEY = "vicky-portfolio-theme";
export const THEME_CHANGE_EVENT = "vicky-portfolio-theme-change";

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "dark" || value === "light";
}

export function resolveThemeMode(
  stored: string | null | undefined,
  prefersLight: boolean
): ThemeMode {
  if (isThemeMode(stored)) return stored;
  return prefersLight ? "light" : DEFAULT_THEME;
}

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  return current === "dark" ? "light" : "dark";
}

/**
 * Builds the deterministic inline bootstrap script injected in RootLayout <head>
 * so the persisted or OS-preferred theme applies before first paint without FOUC.
 * Shares THEME_STORAGE_KEY & DEFAULT_THEME with ThemeProvider as a single source of truth.
 */
export function buildThemeInitScript(storageKey: string = THEME_STORAGE_KEY): string {
  const keyLiteral = JSON.stringify(storageKey);
  const fallbackLiteral = JSON.stringify(DEFAULT_THEME);
  return `try{var t=localStorage.getItem(${keyLiteral});var m=t==="light"||t==="dark"?t:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":${fallbackLiteral});document.documentElement.dataset.theme=m;var el=document.querySelector('meta[name="color-scheme"]');if(el)el.setAttribute("content",m);}catch(e){document.documentElement.dataset.theme=${fallbackLiteral};}`;
}

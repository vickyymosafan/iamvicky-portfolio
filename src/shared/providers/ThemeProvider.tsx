"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY, type ThemeMode } from "@/domain/theme";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  toggleTheme: () => {},
});

function enforceDarkTheme() {
  document.documentElement.dataset.theme = DEFAULT_THEME;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = DEFAULT_THEME;
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, DEFAULT_THEME);
  } catch {
    // Ignore storage restrictions in sandboxed/private contexts
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    enforceDarkTheme();
  }, []);

  const toggleTheme = useCallback(() => {
    enforceDarkTheme();
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme: DEFAULT_THEME, toggleTheme }),
    [toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

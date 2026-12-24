import React, { createContext, useCallback, useContext, useEffect } from 'react';

export type ThemeMode = 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  isBreeze: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'light');
    root.classList.remove('dark');
    try {
      window.localStorage.removeItem('interactup_theme_mode_v1');
      window.localStorage.removeItem('interactup_theme_mode_v2');
      window.localStorage.removeItem('interactup_theme_v3');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setTheme = useCallback(() => {}, []);
  const toggleTheme = useCallback(() => {}, []);

  return (
    <ThemeContext.Provider
      value={{
        theme: 'light',
        isDark: false,
        isBreeze: false,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}

export const ThemeSwitch: React.FC<{ compact?: boolean }> = () => null;

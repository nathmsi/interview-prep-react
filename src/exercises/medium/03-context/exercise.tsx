/**
 * EXERCISE medium/03 — Typed context + provider
 * Lesson: lessons/medium/03-context.md
 *
 * Goal: ThemeContext with theme "light" | "dark" and toggle.
 *
 * Export:
 * - ThemeProvider
 * - useTheme() → { theme, toggleTheme }
 * - throw if useTheme is used outside provider
 */

import { createContext, useContext, type ReactNode } from "react";

export type Theme = "light" | "dark";

export type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider(_props: { children: ReactNode; initial?: Theme }) {
  throw new Error("TODO");
}

export function useTheme(): ThemeContextValue {
  throw new Error("TODO");
}

# Lesson 05 — Typed context + provider

## Why it matters in interviews

Context avoids **prop drilling**. Interviewers want safe defaults: typed value, custom hook, error if used outside provider.

## Pattern

```tsx
type ThemeContextValue = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const value = useMemo(
    () => ({ theme, toggleTheme: () => setTheme(t => t === "light" ? "dark" : "light") }),
    [theme],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

## Why `null` + throw?

`createContext(undefined)` makes "missing provider" hard to detect. `null` forces explicit check.

## Performance note

New object every render without `useMemo` re-renders all consumers. Mention in interviews when asked about context downsides.

## Common interview questions

- "When NOT to use context?" (frequent updates, server state → React Query)
- "Context vs Redux/Zustand?"
- "How prevent unnecessary re-renders?"

## Pitfalls

- Splitting context (state vs dispatch) for optimization — good advanced topic.
- Putting large frequently-changing values in one context.

## Before the exercise

Implement `ThemeProvider`, `useTheme`, optional `initial` prop.

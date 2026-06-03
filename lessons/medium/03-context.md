# Lesson 03 — Typed context + provider

> **Level:** Medium  
> **Exercise:** `src/exercises/medium/03-context/`

## What you will learn

- Avoid **prop drilling**
- `createContext`, `Provider`, safe `useTheme` hook
- `useMemo` to limit re-renders

---

## The basics

### Prop drilling

```tsx
<App theme={theme}>
  <Layout theme={theme}>
    <Header theme={theme} />
```

### Context

```tsx
const ThemeContext = createContext<ThemeContextValue | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [theme],
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
```

### Guard hook

```tsx
function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
```

`null` default + explicit error beats silent `undefined`.

### When **not** to use Context

- Very frequent updates → re-renders whole tree
- Server state → React Query / SWR
- Large global state → Zustand, Redux

### Optimization

- `useMemo` on `value` avoids new object every render
- Advanced: split **state** vs **dispatch** contexts

---

## In interviews

- “Context vs Redux?” → Context = simple injection; Redux = tooling, middleware
- “Re-renders?” → `useMemo` + split contexts

---

## Pitfalls

- Missing Provider → always `null`
- `value={{ theme, toggle }}` every render without `useMemo`

---

## Do the exercise

`ThemeProvider` + `useTheme` → `src/exercises/medium/03-context/`.

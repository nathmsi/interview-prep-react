# Lesson 10 — Generic useLocalStorage hook

## Why it matters in interviews

Syncing React state with **localStorage** tests generics, lazy initialization, SSR safety, and updater function pattern.

## Pattern

```tsx
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue(prev => {
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      localStorage.setItem(key, JSON.stringify(resolved));
      return resolved;
    });
  }, [key]);

  return [value, set] as const;
}
```

## SSR / hydration

`typeof window === "undefined"` guard — no `localStorage` on server. First client render reads storage (may mismatch SSR — mention trade-off).

## Generic `T`

Works for numbers, objects, arrays — JSON serialization limits (no `Date` without reviver).

## Common interview questions

- "Persist state across refreshes."
- "Custom hook with TypeScript generics."
- "Storage events across tabs?" (`window.addEventListener("storage", ...)`)

## Pitfalls

- `JSON.parse` without try/catch — corrupt storage breaks app.
- Storing secrets in localStorage — security red flag.
- Writing on every render — only in setter.

## Before the exercise

Implement `useLocalStorage<T>` with functional updater support.

# Lesson 02 — Debounced hook

> **Level:** Medium  
> **Exercise:** `src/exercises/medium/02-debounced-hook/`

## What you will learn

- Build a custom **`useDebouncedValue`** hook
- `useEffect` + **cleanup** (timers)
- Use case: search, auto-save

---

## The basics

### Problem

User types in a search box. You don’t want an API call on **every keystroke**, but ~300ms **after** they pause.

### Debounce

```
type → type → pause 300ms → one call
```

### Custom hook rules

- Name starts with `use`
- May compose other hooks
- Returns a value or callbacks

### Typical implementation

```tsx
function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}
```

### Why cleanup

If `value` changes before 300ms, cancel the old timer — avoids stale updates.

### Usage

```tsx
const [query, setQuery] = useState("");
const debouncedQuery = useDebouncedValue(query, 300);

useEffect(() => {
  if (!debouncedQuery) return;
  fetchResults(debouncedQuery);
}, [debouncedQuery]);
```

---

## In interviews

- “Debounce vs throttle?” → Debounce = after pause; throttle = at most once per interval while active
- “Effect dependencies?” → `value` and `delayMs`

---

## Pitfalls

- No `clearTimeout` → leaks and bugs
- `fetch` in `onChange` without debounce

---

## Do the exercise

`useDebouncedValue` → `src/exercises/medium/02-debounced-hook/`.

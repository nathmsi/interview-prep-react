# Lesson 04 — localStorage sync

> **Level:** Hard  
> **Exercise:** `src/exercises/hard/04-local-storage/`

## What you will learn

- `useLocalStorage`: React state + **persistence**
- `JSON.parse` / `JSON.stringify` + error handling
- SSR: `localStorage` doesn’t exist on the server

---

## The basics

### localStorage

```ts
localStorage.setItem("theme", "dark");
localStorage.getItem("theme"); // "dark"
```

- Synchronous, ~5MB, same **origin** only
- Stores **strings** — objects need JSON

### Hook pattern

```tsx
function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initial;
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // quota, private mode, etc.
    }
  }, [key, value]);

  return [value, setValue];
}
```

### Lazy initial state

`useState(() => …)` reads storage **once** on mount — avoids flash.

### Cross-tab sync (bonus)

```ts
window.addEventListener("storage", (e) => { /* e.key, e.newValue */ });
```

Fires for **other** tabs, not the one that wrote.

### Generic `<T>`

JSON doesn’t restore `Date`, `Map`, etc. without custom revivers.

---

## In interviews

- “localStorage vs sessionStorage?” → session = tab; local = persists
- “Security?” → never store sensitive tokens; XSS can read storage

---

## Pitfalls

- Accessing `localStorage` during SSR
- No `try/catch` on `JSON.parse`
- Storing functions in JSON

---

## Do the exercise

`useLocalStorage` → `src/exercises/hard/04-local-storage/`.

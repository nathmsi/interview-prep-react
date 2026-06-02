# Lesson 04 — Custom hook: useDebouncedValue

## Why it matters in interviews

Debouncing is a classic **custom hook** question (search inputs, autosave, resize handlers). Tests your `useEffect` + cleanup knowledge.

## Problem

User types fast — you don't want an API call on every keystroke. Wait until they **pause** for N ms.

## Implementation sketch

```tsx
function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
```

## Cleanup is critical

Without cleanup, stale timers fire after unmount or when `value` changes quickly — **race conditions** and memory leaks.

## Common interview questions

- "Implement debounce as a hook."
- "Debounce vs throttle?"
- "Why return a cleanup from useEffect?"

## Pitfalls

- Missing dependency array entries.
- Using `debounce` from lodash without explaining hook version.
- Not resetting timer when `delay` changes.

## Before the exercise

Implement `useDebouncedValue<T>`. Tests use fake timers.

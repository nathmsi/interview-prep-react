# Lesson 02 — Async fetch in React

> **Level:** Hard  
> **Exercise:** `src/exercises/hard/02-async-fetch/`

## What you will learn

- Handle **loading / success / error** (discriminated UI state)
- `useEffect` + **AbortController**
- Avoid race conditions

---

## The basics

### Typical states

```tsx
type State<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
```

Render by `status` — not four optional booleans.

### Fetch in `useEffect`

```tsx
useEffect(() => {
  const controller = new AbortController();
  setState({ status: "loading" });

  fetch(url, { signal: controller.signal })
    .then((res) => {
      if (!res.ok) throw new Error(res.statusText);
      return res.json();
    })
    .then((data) => setState({ status: "success", data }))
    .catch((err) => {
      if (err.name === "AbortError") return;
      setState({ status: "error", message: err.message });
    });

  return () => controller.abort();
}, [url]);
```

### Why AbortController

Component may **unmount** before fetch finishes. Without abort, `setState` on unmounted component = warning and bugs.

### Race condition

Request A starts, then B — B finishes first, then A overwrites B. Fix with abort, `cancelled` flag, or React Query.

### React 19+ (bonus)

`use()` for promises — mention if interviewer knows; exercise often stays on `useEffect`.

---

## In interviews

- “Why not fetch in render?” → side effects + infinite loops
- “React Query?” → cache, dedup, stale-while-revalidate

---

## Pitfalls

- Ignoring `res.ok`
- No cleanup on unmount
- Missing effect dependencies → infinite fetch loop

---

## Do the exercise

Component or hook with all states → `src/exercises/hard/02-async-fetch/`.

# Lesson 08 — Async fetch + loading/error states

## Why it matters in interviews

Data fetching hooks appear in every frontend interview. Model state as a **discriminated union** — same pattern as TS lesson 04.

## State machine

```tsx
type State<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
```

UI maps each status to different output — no boolean soup (`isLoading && !error && ...`).

## useEffect fetch pattern

```tsx
useEffect(() => {
  if (url === null) {
    setState({ status: "idle" });
    return;
  }

  let cancelled = false;
  setState({ status: "loading" });

  fetch(url)
    .then(res => res.json())
    .then(data => { if (!cancelled) setState({ status: "success", data }); })
    .catch(err => { if (!cancelled) setState({ status: "error", error: ... }); });

  return () => { cancelled = true; };
}, [url]);
```

## Production note

In real apps, mention **React Query / SWR** — caching, deduping, retries. For interviews, implementing the hook shows fundamentals.

## Common interview questions

- "Handle race conditions when url changes fast."
- "Why not fetch in render?"
- "Stale-while-revalidate?"

## Pitfalls

- Missing abort/cancel flag — setState on unmounted component.
- Not handling `!response.ok`.
- Fetching in `useEffect` without dependency on `url`.

## Before the exercise

Implement `useFetch<T>(url)` with idle when `url` is null.

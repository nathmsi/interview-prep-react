# Lesson 04 — Memoized list

> **Level:** Medium  
> **Exercise:** `src/exercises/medium/04-memo-list/`

## What you will learn

- `React.memo` to skip unnecessary re-renders
- `useMemo` for expensive calculations
- `useCallback` for stable callbacks passed to children

---

## The basics

### Re-renders

When **parent state** changes, React usually re-renders **all children**, even if their props are unchanged.

### `React.memo`

```tsx
const Row = memo(function Row({ item }: { item: Item }) {
  return <li>{item.name}</li>;
});
```

If `item` is shallow-equal to the previous render, React **skips** `Row`.

### `useCallback`

```tsx
const onSelect = useCallback((id: string) => {
  setSelected(id);
}, []);
```

Without it, `onSelect` is a **new function** every render → `memo` on the child doesn’t help if you pass `onSelect` as a prop.

### `useMemo`

```tsx
const sorted = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items],
);
```

Caches the **result** until `items` changes.

### When to optimize

1. Profile first (React DevTools)
2. Long lists + heavy children = good candidates
3. Stable props (`useCallback`, immutable data)

---

## In interviews

- “memo vs useMemo?” → `memo` = component; `useMemo` = computed value
- “Virtualization?” → `react-window` for 10k+ rows

---

## Pitfalls

- `memo` + new object prop every render `{ config: {} }`
- Wrong `useCallback` deps → stale closures

---

## Do the exercise

List + memoized rows → `src/exercises/medium/04-memo-list/`.

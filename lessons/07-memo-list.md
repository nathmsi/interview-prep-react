# Lesson 07 — Optimized lists (memo)

## Why it matters in interviews

List performance questions test **`React.memo`**, **stable callbacks**, and understanding **when re-renders happen**.

## Why lists re-render too much

Parent re-renders → all children re-render by default. For long lists, expensive rows matter.

## React.memo

```tsx
const UserRow = memo(function UserRow({ user, onSelect }: Props) {
  return <button onClick={() => onSelect(user.id)}>{user.name}</button>;
});
```

Memo skips re-render if props are **shallow equal**.

## Stable callbacks

Inline `onSelect={() => ...}` creates new function every parent render → memo useless.

```tsx
const handleSelect = useCallback((id: string) => onSelect(id), [onSelect]);
```

Pass `handleSelect` to every row — same reference across parent re-renders (when `onSelect` stable).

## Keys

Always `key={user.id}` — never index for dynamic lists.

## Common interview questions

- "When does React.memo not help?"
- "useMemo vs useCallback vs memo?"
- "Virtualization for 10k rows?" (react-window, TanStack Virtual)

## Pitfalls

- Memoizing everything — measure first.
- Custom comparison functions unless you know why.
- Context updates still re-render memoized children that consume context.

## Before the exercise

Implement `UserRow` (memo + render counter) and `UserList` with stable handler.

# Lesson 03 — useReducer + discriminated actions

## Why it matters in interviews

`useReducer` fits **complex state** with predictable transitions — carts, wizards, game state. Pairs naturally with **discriminated union actions** (same as TS lesson 04).

## Shape

```tsx
type State = { count: number; history: number[] };

type Action =
  | { type: "increment"; by?: number }
  | { type: "decrement"; by?: number }
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment": { ... }
    case "decrement": { ... }
    case "reset": return initialState;
  }
}
```

## Hook wrapper

```tsx
function useCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return {
    state,
    increment: (by?: number) => dispatch({ type: "increment", by }),
    reset: () => dispatch({ type: "reset" }),
  };
}
```

Expose **intent methods** instead of raw `dispatch` in UI components.

## useReducer vs useState

| useState | useReducer |
|----------|------------|
| Simple local state | Many sub-values or next state depends on previous |
| Few updates | Complex transition rules |
| — | Easier to test reducer in isolation |

## Common interview questions

- "When prefer useReducer over useState?"
- "How do you type actions?"
- "Is reducer allowed to mutate state?" (No — return new object)

## Pitfalls

- Mutating `state.history.push()` — spread into new array.
- Missing `default` in switch — add `assertNever` for exhaustiveness.
- Default parameter `by = 1` inside case blocks.

## Before the exercise

Implement `counterReducer`, `initialCounterState`, and `useCounter`.

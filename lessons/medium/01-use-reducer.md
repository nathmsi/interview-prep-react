# Lesson 01 — useReducer

> **Level:** Medium  
> **Exercise:** `src/exercises/medium/01-use-reducer/`

## What you will learn

- When **`useReducer`** replaces `useState`
- Model transitions with typed **actions**
- Pure **reducer** `(state, action) => state`

---

## The basics

### `useState` is enough often

Counter, one boolean, one text field → `useState`.

### When to use `useReducer`

- Several related sub-values (`count`, `step`, `history`)
- Explicit transitions (“if loading, SUBMIT is invalid”)
- Same logic testable outside the component

```tsx
type State = { count: number };
type Action = { type: "inc" } | { type: "dec" } | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "inc":
      return { count: state.count + 1 };
    case "dec":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
// dispatch({ type: "inc" })
```

### Reducer must be **pure**

- No `fetch`, no `Math.random()`, no mutating `state`
- Return a **new** object (immutability)

### Discriminated union on actions

```tsx
type Action =
  | { type: "add"; item: string }
  | { type: "remove"; id: string };
```

Same pattern as TypeScript lessons — exhaustive `switch`.

### vs Redux

`useReducer` = mini-Redux **local** to one component. Redux = global store + middleware.

---

## In interviews

- “useReducer vs useState?” → state complexity and transitions
- “Side effects?” → `useEffect` dispatches after async, not inside reducer

---

## Pitfalls

- `state.items.push()` instead of copying
- Untyped actions (`type: string`)

---

## Do the exercise

Cart or counter with typed actions → `src/exercises/medium/01-use-reducer/`.

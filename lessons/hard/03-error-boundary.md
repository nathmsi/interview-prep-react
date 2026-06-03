# Lesson 03 — Error boundary

> **Level:** Hard  
> **Exercise:** `src/exercises/hard/03-error-boundary/`

## What you will learn

- Catch **render** errors in children
- Limits: not event handlers, not raw async in handlers
- Class component pattern (still required natively)

---

## The basics

### What boundaries catch

When a child **throws** during render or in certain lifecycles, the boundary shows a **fallback** instead of crashing the app.

### What they don’t catch

| Error in… | Boundary? |
|-----------|-----------|
| Child render | ✅ |
| `useEffect` async | ❌ (use state) |
| `onClick` | ❌ (try/catch) |

### Class API

```tsx
type Props = { fallback: ReactNode; children: ReactNode };
type State = { hasError: boolean };

class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
```

Libraries like `react-error-boundary` wrap this.

### Production strategy

- Boundary per **route** or section
- Log to Sentry in `componentDidCatch`
- Don’t wrap the entire app in one giant boundary

---

## In interviews

- “try/catch vs boundary?” → try/catch = imperative; boundary = React tree
- No full `useErrorBoundary` equivalent in core React yet for this exercise

---

## Pitfalls

- Expecting boundary to catch `onClick` errors
- Functional boundary without a library

---

## Do the exercise

`ErrorBoundary` + tests → `src/exercises/hard/03-error-boundary/`.

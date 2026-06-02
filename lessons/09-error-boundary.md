# Lesson 09 — Error boundary

## Why it matters in interviews

Error boundaries catch **render errors** in the tree below them. Still must be a **class component** (no hook equivalent yet).

## API

```tsx
class ErrorBoundary extends Component<Props, { error: Error | null }> {
  state = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // log to Sentry, etc.
  }

  render() {
    if (this.state.error) {
      return this.props.fallback(this.state.error, () => this.setState({ error: null }));
    }
    return this.props.children;
  }
}
```

## What they DON'T catch

- Event handler errors (use try/catch)
- Async errors (use `.catch` or error state)
- Errors in the boundary itself
- SSR errors (different handling)

## Reset pattern

Pass `reset()` to fallback UI so user can retry after you fix underlying state.

## Common interview questions

- "Why no error boundary hook?"
- "Where place boundaries in the tree?"
- "Error boundary vs try/catch in async code?"

## Pitfalls

- Wrapping entire app in one boundary — too coarse for UX.
- Expecting boundary to catch failed `fetch` — it won't.

## Before the exercise

Implement `ErrorBoundary` with render-prop `fallback` and `Buggy` test component.

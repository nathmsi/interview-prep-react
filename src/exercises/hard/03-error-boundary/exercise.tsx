/**
 * EXERCISE hard/03 — Error boundary
 * Lesson: lessons/hard/03-error-boundary.md
 *
 * Goal: class component `ErrorBoundary` + fallback render prop.
 *
 * - catch render errors from children
 * - props: fallback: (error: Error, reset: () => void) => ReactNode
 * - reset re-mounts the child
 */

import { Component, type ErrorInfo, type ReactNode } from "react";

export type ErrorBoundaryProps = {
  children: ReactNode;
  fallback: (error: Error, reset: () => void) => ReactNode;
};

type ErrorBoundaryState = {
  error: Error | null;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    throw new Error("TODO");
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // optional logging
  }

  reset = (): void => {
    throw new Error("TODO");
  };

  render(): ReactNode {
    throw new Error("TODO");
  }
}

export function Buggy({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error("boom");
  return <span>ok</span>;
}

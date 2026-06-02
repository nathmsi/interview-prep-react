/**
 * EXERCISE 04 — Custom hook useDebouncedValue
 * Lesson: lessons/04-debounced-hook.md
 *
 * Goal: return a debounced value after `delay` ms.
 *
 * - updates when `value` or `delay` changes
 * - cleanup timer on unmount / re-render
 */

import { useEffect, useState } from "react";

export function useDebouncedValue<T>(value: T, delay: number): T {
  throw new Error("TODO");
}

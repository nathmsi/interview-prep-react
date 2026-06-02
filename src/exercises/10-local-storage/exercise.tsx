/**
 * EXERCISE 10 — Generic useLocalStorage hook
 * Lesson: lessons/10-local-storage.md
 *
 * Goal: hook synced with localStorage, typed, SSR-safe (typeof window).
 *
 * - parse/stringify JSON
 * - returns [value, setValue] like useState
 * - setValue accepts value or updater
 */

import { useCallback, useState } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  throw new Error("TODO");
}

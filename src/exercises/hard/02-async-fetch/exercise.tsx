/**
 * EXERCISE hard/02 — Async fetch + states
 * Lesson: lessons/hard/02-async-fetch.md
 *
 * Goal: hook `useFetch<T>(url)` returning discriminated union:
 * { status: "idle" | "loading" | "success"; data?: T } | { status: "error"; error: string }
 *
 * Uses mocked fetch in tests.
 */

import { useEffect, useState } from "react";

export type UseFetchIdle = { status: "idle" };
export type UseFetchLoading = { status: "loading" };
export type UseFetchSuccess<T> = { status: "success"; data: T };
export type UseFetchError = { status: "error"; error: string };

export type UseFetchState<T> =
  | UseFetchIdle
  | UseFetchLoading
  | UseFetchSuccess<T>
  | UseFetchError;

export function useFetch<T>(url: string | null): UseFetchState<T> {
  throw new Error("TODO");
}

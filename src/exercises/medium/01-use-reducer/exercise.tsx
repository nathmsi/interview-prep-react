/**
 * EXERCISE medium/01 — useReducer + discriminated actions
 * Lesson: lessons/medium/01-use-reducer.md
 *
 * Goal: typed reducer for a counter with history.
 *
 * State: { count: number; history: number[] }
 * Actions:
 * - { type: "increment"; by?: number }
 * - { type: "decrement"; by?: number }
 * - { type: "reset" }
 *
 * Export `counterReducer`, `initialCounterState`, hook `useCounter`.
 */

import { useReducer } from "react";

export type CounterState = {
  count: number;
  history: number[];
};

export type CounterAction =
  | { type: "increment"; by?: number }
  | { type: "decrement"; by?: number }
  | { type: "reset" };

export const initialCounterState: CounterState = { count: 0, history: [0] };

export function counterReducer(state: CounterState, action: CounterAction): CounterState {
  throw new Error("TODO");
}

export function useCounter() {
  throw new Error("TODO");
}

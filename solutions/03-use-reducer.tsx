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
  switch (action.type) {
    case "increment": {
      const by = action.by ?? 1;
      const count = state.count + by;
      return { count, history: [...state.history, count] };
    }
    case "decrement": {
      const by = action.by ?? 1;
      const count = state.count - by;
      return { count, history: [...state.history, count] };
    }
    case "reset":
      return initialCounterState;
  }
}

export function useCounter() {
  const [state, dispatch] = useReducer(counterReducer, initialCounterState);

  return {
    state,
    increment: (by?: number) => dispatch({ type: "increment", by }),
    decrement: (by?: number) => dispatch({ type: "decrement", by }),
    reset: () => dispatch({ type: "reset" }),
  };
}

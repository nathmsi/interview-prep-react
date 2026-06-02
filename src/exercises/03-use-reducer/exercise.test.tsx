import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { counterReducer, initialCounterState, useCounter } from "./exercise";

function CounterDemo() {
  const { state, increment, decrement, reset } = useCounter();
  return (
    <div>
      <span data-testid="count">{state.count}</span>
      <span data-testid="history">{state.history.join(",")}</span>
      <button type="button" onClick={() => increment()}>
        +
      </button>
      <button type="button" onClick={() => decrement(2)}>
        -
      </button>
      <button type="button" onClick={reset}>
        reset
      </button>
    </div>
  );
}

describe("03-use-reducer", () => {
  it("counterReducer increment", () => {
    const next = counterReducer(initialCounterState, { type: "increment", by: 3 });
    expect(next.count).toBe(3);
    expect(next.history).toEqual([0, 3]);
  });

  it("useCounter UI", async () => {
    const user = userEvent.setup();
    render(<CounterDemo />);
    await user.click(screen.getByText("+"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");
    await user.click(screen.getByText("-"));
    expect(screen.getByTestId("count")).toHaveTextContent("-1");
    await user.click(screen.getByText("reset"));
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });
});

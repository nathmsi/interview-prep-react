import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { useDebouncedValue } from "./exercise";

function DebounceDemo() {
  const [text, setText] = useState("");
  const debounced = useDebouncedValue(text, 300);
  return (
    <div>
      <input aria-label="search" value={text} onChange={(e) => setText(e.target.value)} />
      <output data-testid="debounced">{debounced}</output>
    </div>
  );
}

describe("04-debounced-hook", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("debounces value", async () => {
    vi.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<DebounceDemo />);

    await user.type(screen.getByLabelText("search"), "abc");
    expect(screen.getByTestId("debounced")).toHaveTextContent("");

    await act(async () => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByTestId("debounced")).toHaveTextContent("abc");
  });
});

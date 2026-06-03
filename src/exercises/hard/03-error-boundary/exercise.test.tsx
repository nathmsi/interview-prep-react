import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Buggy, ErrorBoundary } from "./exercise";

function App() {
  const [safe, setSafe] = useState(false);
  return (
    <ErrorBoundary
      fallback={(error, reset) => (
        <div>
          <span>caught: {error.message}</span>
          <button
            type="button"
            onClick={() => {
              setSafe(true);
              reset();
            }}
          >
            retry
          </button>
        </div>
      )}
    >
      <Buggy shouldThrow={!safe} />
    </ErrorBoundary>
  );
}

describe("09-error-boundary", () => {
  it("catches render error", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(<App />);
    expect(screen.getByText("caught: boom")).toBeInTheDocument();
    vi.restoreAllMocks();
  });

  it("reset after retry", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "retry" }));
    expect(screen.getByText("ok")).toBeInTheDocument();
    vi.restoreAllMocks();
  });
});

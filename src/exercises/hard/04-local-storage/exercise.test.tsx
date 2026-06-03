import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, beforeEach } from "vitest";
import { useLocalStorage } from "./exercise";

function StorageDemo() {
  const [count, setCount] = useLocalStorage("demo-count", 0);
  return (
    <button type="button" onClick={() => setCount((c) => c + 1)}>
      count: {count}
    </button>
  );
}

describe("10-local-storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("persists to localStorage", async () => {
    const user = userEvent.setup();
    render(<StorageDemo />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveTextContent("count: 1");
    expect(localStorage.getItem("demo-count")).toBe("1");
  });

  it("reads existing value", () => {
    localStorage.setItem("demo-count", "5");
    render(<StorageDemo />);
    expect(screen.getByRole("button")).toHaveTextContent("count: 5");
  });
});

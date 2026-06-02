import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, beforeEach } from "vitest";
import { UserList, resetUserRowRenderCount, userRowRenderCount } from "./exercise";

function Demo() {
  const [users] = useState([
    { id: "1", name: "Ada" },
    { id: "2", name: "Bob" },
  ]);
  const [clicks, setClicks] = useState(0);
  return (
    <div>
      <button type="button" onClick={() => setClicks((c) => c + 1)}>
        rerender parent ({clicks})
      </button>
      <UserList users={users} onSelect={() => undefined} />
    </div>
  );
}

describe("07-memo-list", () => {
  beforeEach(() => resetUserRowRenderCount());

  it("UserRow not re-rendered on unrelated parent update", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    const initial = userRowRenderCount;
    await user.click(screen.getByRole("button", { name: /rerender parent/i }));
    expect(userRowRenderCount).toBe(initial);
  });

  it("renders users", () => {
    render(<UserList users={[{ id: "1", name: "Ada" }]} onSelect={() => undefined} />);
    expect(screen.getByText("Ada")).toBeInTheDocument();
  });
});

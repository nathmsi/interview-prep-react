import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeProvider, useTheme } from "./exercise";

function ThemeBadge() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {theme}
    </button>
  );
}

describe("05-context", () => {
  it("toggle theme", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider initial="light">
        <ThemeBadge />
      </ThemeProvider>,
    );
    expect(screen.getByRole("button")).toHaveTextContent("light");
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveTextContent("dark");
  });

  it("throws outside provider", () => {
    expect(() => render(<ThemeBadge />)).toThrow(/ThemeProvider/i);
  });
});

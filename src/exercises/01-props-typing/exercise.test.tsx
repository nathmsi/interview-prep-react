import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Text } from "./exercise";

describe("01-props-typing", () => {
  it("rend span by default", () => {
    render(<Text>Hello</Text>);
    const el = screen.getByText("Hello");
    expect(el.tagName).toBe("SPAN");
  });

  it("rend anchor with href", () => {
    render(
      <Text as="a" href="https://example.com">
        Link
      </Text>,
    );
    const link = screen.getByRole("link", { name: "Link" });
    expect(link).toHaveAttribute("href", "https://example.com");
  });
});

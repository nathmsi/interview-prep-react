import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs } from "./exercise";

describe("06-compound-components", () => {
  it("switches panels", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultActiveId="a">
        <Tabs.List>
          <Tabs.Trigger id="a">A</Tabs.Trigger>
          <Tabs.Trigger id="b">B</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Panel id="a">Panel A</Tabs.Panel>
        <Tabs.Panel id="b">Panel B</Tabs.Panel>
      </Tabs>,
    );

    expect(screen.getByText("Panel A")).toBeVisible();
    expect(screen.queryByText("Panel B")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByText("Panel B")).toBeVisible();
    expect(screen.queryByText("Panel A")).not.toBeInTheDocument();
  });
});

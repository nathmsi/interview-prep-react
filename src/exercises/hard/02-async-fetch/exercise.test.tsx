import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { useFetch } from "./exercise";

function FetchDemo({ url }: { url: string | null }) {
  const state = useFetch<{ message: string }>(url);
  if (state.status === "idle") return <div>idle</div>;
  if (state.status === "loading") return <div>loading</div>;
  if (state.status === "error") return <div>error: {state.error}</div>;
  return <div>ok: {state.data.message}</div>;
}

describe("08-async-fetch", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ message: "hello" }),
        } as Response),
      ),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("loads data", async () => {
    render(<FetchDemo url="/api" />);
    expect(screen.getByText("loading")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText("ok: hello")).toBeInTheDocument();
    });
  });

  it("idle when url null", () => {
    render(<FetchDemo url={null} />);
    expect(screen.getByText("idle")).toBeInTheDocument();
  });
});

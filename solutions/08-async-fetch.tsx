import { useEffect, useState } from "react";

export type UseFetchIdle = { status: "idle" };
export type UseFetchLoading = { status: "loading" };
export type UseFetchSuccess<T> = { status: "success"; data: T };
export type UseFetchError = { status: "error"; error: string };

export type UseFetchState<T> =
  | UseFetchIdle
  | UseFetchLoading
  | UseFetchSuccess<T>
  | UseFetchError;

export function useFetch<T>(url: string | null): UseFetchState<T> {
  const [state, setState] = useState<UseFetchState<T>>({ status: "idle" });

  useEffect(() => {
    if (url === null) {
      setState({ status: "idle" });
      return;
    }

    let cancelled = false;
    setState({ status: "loading" });

    fetch(url)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as T;
      })
      .then((data) => {
        if (!cancelled) setState({ status: "success", data });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            status: "error",
            error: err instanceof Error ? err.message : "Unknown error",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}

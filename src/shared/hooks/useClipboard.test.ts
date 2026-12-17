import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useClipboard } from "./useClipboard";

describe("useClipboard", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("copies text, sets copied=true, and resets after resetMs with onReset callback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const onReset = vi.fn();

    const { result } = renderHook(() => useClipboard({ resetMs: 1200, onReset }));
    expect(result.current.copied).toBe(false);

    let ok = false;
    await act(async () => {
      ok = await result.current.copy("hello@vicky.dev");
    });

    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello@vicky.dev");
    expect(result.current.copied).toBe(true);
    expect(onReset).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1200);
    });

    expect(result.current.copied).toBe(false);
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("clears pending timeout on unmount so onReset never fires after unmount", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const onReset = vi.fn();

    const { result, unmount } = renderHook(() => useClipboard({ resetMs: 500, onReset }));

    await act(async () => {
      await result.current.copy("cleanup-check");
    });
    expect(result.current.copied).toBe(true);

    unmount();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(onReset).not.toHaveBeenCalled();
  });

  it("invokes onError and returns false when clipboard write fails", async () => {
    const boom = new Error("Permission denied");
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(boom) },
    });
    const onError = vi.fn();

    const { result } = renderHook(() => useClipboard({ onError }));

    let ok = true;
    await act(async () => {
      ok = await result.current.copy("blocked");
    });

    expect(ok).toBe(false);
    expect(result.current.copied).toBe(false);
    expect(onError).toHaveBeenCalledWith(boom);
  });
});

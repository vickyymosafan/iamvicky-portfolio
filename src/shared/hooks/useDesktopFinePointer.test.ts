import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DESKTOP_FINE_POINTER_QUERY,
  useDesktopFinePointer,
} from "./useDesktopFinePointer";

describe("useDesktopFinePointer", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("mirrors matchMedia state, reacts to change events, and cleans up listener on unmount", () => {
    let matches = false;
    const listeners = new Set<() => void>();

    const addEventListener = vi.fn((event: string, cb: () => void) => {
      if (event === "change") listeners.add(cb);
    });
    const removeEventListener = vi.fn((event: string, cb: () => void) => {
      if (event === "change") listeners.delete(cb);
    });

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: vi.fn((query: string) => ({
        matches: query === DESKTOP_FINE_POINTER_QUERY ? matches : false,
        media: query,
        addEventListener,
        removeEventListener,
      })),
    });

    const { result, unmount } = renderHook(() => useDesktopFinePointer());
    expect(result.current).toBe(false);
    expect(addEventListener).toHaveBeenCalledWith("change", expect.any(Function));

    act(() => {
      matches = true;
      for (const listener of listeners) listener();
    });
    expect(result.current).toBe(true);

    act(() => {
      matches = false;
      for (const listener of listeners) listener();
    });
    expect(result.current).toBe(false);

    unmount();
    expect(removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
    expect(listeners.size).toBe(0);
  });
});

import React from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useNearViewport, type UseNearViewportOptions } from "./useNearViewport";

function NearViewportHarness(props: UseNearViewportOptions) {
  const { ref, isNearViewport, activate } = useNearViewport<HTMLDivElement>(props);
  return (
    <div ref={ref} data-testid="target" data-near={String(isNearViewport)}>
      <button type="button" onClick={activate}>
        Activate
      </button>
    </div>
  );
}

describe("useNearViewport", () => {
  const originalIO = globalThis.IntersectionObserver;

  afterEach(() => {
    cleanup();
    globalThis.IntersectionObserver = originalIO;
    vi.restoreAllMocks();
  });

  it("activates once on intersection and disconnects observer", () => {
    let callback: IntersectionObserverCallback | null = null;
    const observe = vi.fn();
    const disconnect = vi.fn();

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe = observe;
      disconnect = disconnect;
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = "";
      thresholds = [];
    }

    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;

    render(<NearViewportHarness rootMargin="320px 0px" once />);

    const target = screen.getByTestId("target");
    expect(target.dataset.near).toBe("false");
    expect(observe).toHaveBeenCalledWith(target);

    act(() => {
      callback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });

    expect(target.dataset.near).toBe("true");
    expect(disconnect).toHaveBeenCalled();
  });

  it("tracks enter and exit continuously when once=false and disconnects on unmount", () => {
    let callback: IntersectionObserverCallback | null = null;
    const disconnect = vi.fn();

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe = vi.fn();
      disconnect = disconnect;
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = "";
      thresholds = [];
    }

    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;

    const { unmount } = render(<NearViewportHarness once={false} />);
    const target = screen.getByTestId("target");

    act(() => {
      callback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });
    expect(target.dataset.near).toBe("true");

    act(() => {
      callback?.(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });
    expect(target.dataset.near).toBe("false");

    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it("allows eager activation via activate() and disables observer when enabled=false", () => {
    const observe = vi.fn();
    class MockIntersectionObserver {
      observe = observe;
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = "";
      thresholds = [];
    }

    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver;

    const { rerender } = render(<NearViewportHarness enabled={false} />);
    expect(observe).not.toHaveBeenCalled();
    expect(screen.getByTestId("target").dataset.near).toBe("false");

    rerender(<NearViewportHarness enabled />);
    expect(observe).toHaveBeenCalledTimes(1);

    act(() => {
      screen.getByRole("button", { name: "Activate" }).click();
    });
    expect(screen.getByTestId("target").dataset.near).toBe("true");
  });
});

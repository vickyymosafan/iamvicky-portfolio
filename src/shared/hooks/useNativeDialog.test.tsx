import React, { useRef } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useNativeDialog } from "./useNativeDialog";

function DialogHarness({
  open,
  onClose,
  onOpen,
  onAfterClose,
}: {
  open: boolean;
  onClose: () => void;
  onOpen?: () => void;
  onAfterClose?: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { dialogRef, close } = useNativeDialog({
    open,
    onClose,
    initialFocusRef: inputRef,
    onOpen,
    onAfterClose,
  });

  return (
    <dialog ref={dialogRef} data-testid="modal">
      <input ref={inputRef} aria-label="Search input" />
      <button type="button" onClick={close}>
        Close
      </button>
    </dialog>
  );
}

describe("useNativeDialog", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("opens via showModal, focuses initial element on rAF, and handles native close", () => {
    const rafCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    const onOpen = vi.fn();
    const onClose = vi.fn();
    const onAfterClose = vi.fn();

    const { rerender } = render(
      <DialogHarness
        open={false}
        onOpen={onOpen}
        onClose={onClose}
        onAfterClose={onAfterClose}
      />
    );

    const dialog = screen.getByTestId("modal") as HTMLDialogElement;
    let isOpen = false;
    Object.defineProperty(dialog, "open", {
      configurable: true,
      get: () => isOpen,
    });
    dialog.showModal = vi.fn(() => {
      isOpen = true;
      dialog.setAttribute("open", "");
    });
    dialog.close = vi.fn(() => {
      isOpen = false;
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    });

    rerender(
      <DialogHarness
        open={true}
        onOpen={onOpen}
        onClose={onClose}
        onAfterClose={onAfterClose}
      />
    );

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(dialog.showModal).toHaveBeenCalledTimes(1);

    act(() => {
      for (const cb of rafCallbacks) cb(16);
    });
    expect(document.activeElement).toBe(screen.getByLabelText("Search input"));

    act(() => {
      screen.getByRole("button", { name: "Close" }).click();
    });

    expect(dialog.close).toHaveBeenCalledTimes(1);
    expect(onAfterClose).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes on backdrop pointerdown+pointerup outside rect when closedBy is unsupported", () => {
    const onClose = vi.fn();
    render(<DialogHarness open={false} onClose={onClose} />);

    const dialog = screen.getByTestId("modal") as HTMLDialogElement;
    dialog.close = vi.fn(() => {
      dialog.dispatchEvent(new Event("close"));
    });
    dialog.getBoundingClientRect = vi.fn(
      () =>
        ({
          left: 100,
          right: 400,
          top: 100,
          bottom: 400,
          width: 300,
          height: 300,
          x: 100,
          y: 100,
          toJSON: () => {},
        }) as DOMRect
    );

    // Drag starting inside and releasing outside MUST NOT close
    act(() => {
      const downInside = new MouseEvent("pointerdown", { clientX: 200, clientY: 200 });
      const upOutside = new MouseEvent("pointerup", { clientX: 20, clientY: 20 });
      dialog.dispatchEvent(downInside);
      dialog.dispatchEvent(upOutside);
    });
    expect(dialog.close).not.toHaveBeenCalled();

    // Click starting and ending outside MUST close
    act(() => {
      const downOutside = new MouseEvent("pointerdown", { clientX: 20, clientY: 20 });
      const upOutside = new MouseEvent("pointerup", { clientX: 20, clientY: 20 });
      dialog.dispatchEvent(downOutside);
      dialog.dispatchEvent(upOutside);
    });
    expect(dialog.close).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

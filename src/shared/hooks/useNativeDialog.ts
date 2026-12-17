"use client";

import { useCallback, useEffect, useRef } from "react";

export interface UseNativeDialogOptions {
  open: boolean;
  onClose: () => void;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  onOpen?: () => void;
  onAfterClose?: () => void;
}

export interface UseNativeDialogResult {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  close: () => void;
}

/**
 * Shared adapter for native HTML `<dialog>` modals opened via `showModal()`.
 * Handles top-layer lifecycle, initial focus on open, scroll-pause hooks,
 * `returnValue` reset on close, and Safari light-dismiss fallback when
 * `HTMLDialogElement.prototype.closedBy` is unavailable.
 */
export function useNativeDialog({
  open,
  onClose,
  initialFocusRef,
  onOpen,
  onAfterClose,
}: UseNativeDialogOptions): UseNativeDialogResult {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  const onOpenRef = useRef(onOpen);
  const onAfterCloseRef = useRef(onAfterClose);

  useEffect(() => {
    onCloseRef.current = onClose;
    onOpenRef.current = onOpen;
    onAfterCloseRef.current = onAfterClose;
  }, [onClose, onOpen, onAfterClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let focusRafId = 0;

    if (open) {
      if (!dialog.open) {
        onOpenRef.current?.();
        dialog.showModal();
        focusRafId = window.requestAnimationFrame(() => {
          initialFocusRef?.current?.focus();
        });
      }
    } else if (dialog.open) {
      dialog.close();
      onAfterCloseRef.current?.();
    }

    return () => {
      if (focusRafId) {
        window.cancelAnimationFrame(focusRafId);
      }
    };
  }, [open, initialFocusRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onAfterCloseRef.current?.();
      onCloseRef.current();
    };
    dialog.addEventListener("close", handleClose);

    if (
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype
    ) {
      return () => {
        dialog.removeEventListener("close", handleClose);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  return { dialogRef, close };
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseClipboardOptions {
  resetMs?: number;
  onReset?: () => void;
  onError?: (error: unknown) => void;
}

export interface UseClipboardResult {
  copied: boolean;
  copy: (text: string) => Promise<boolean>;
  reset: () => void;
}

/**
 * Safe Clipboard API adapter with automatic reset timeout cleanup on unmount
 * and protection against overlapping rapid clicks.
 */
export function useClipboard({
  resetMs = 2000,
  onReset,
  onError,
}: UseClipboardOptions = {}): UseClipboardResult {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const onResetRef = useRef(onReset);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onResetRef.current = onReset;
    onErrorRef.current = onError;
  }, [onReset, onError]);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setCopied(false);
  }, [clearTimer]);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      clearTimer();
      try {
        if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(text);
        setCopied(true);
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          setCopied(false);
          onResetRef.current?.();
        }, resetMs);
        return true;
      } catch (error) {
        setCopied(false);
        onErrorRef.current?.(error);
        return false;
      }
    },
    [clearTimer, resetMs]
  );

  return { copied, copy, reset };
}

"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useIsReducedMotionHydrated } from "./tokens";

export interface TypewriterTextProps {
  phrases: readonly string[];
  prefix?: string;
  className?: string;
}

/**
 * Accessible zero-CLS rotating typewriter effect with pause/play control.
 */
export function TypewriterText({ phrases, prefix, className }: TypewriterTextProps) {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const [paused, setPaused] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(() => phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex] ?? "";

  useEffect(() => {
    if (shouldReduceMotion || paused || phrases.length <= 1) return;

    let delay = deleting ? 26 : 44;
    if (!deleting && charCount === currentPhrase.length) {
      delay = 2400;
    } else if (deleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, currentPhrase.length, deleting, paused, phrases.length, shouldReduceMotion]);

  const visibleText = shouldReduceMotion
    ? phrases[0] ?? ""
    : currentPhrase.slice(0, charCount);

  return (
    <div
      role="note"
      aria-label={`Current engineering focus: ${phrases.join(", ")}`}
      className={`inline-flex min-h-10 max-w-full flex-wrap items-center gap-2 rounded-2xl border border-border-strong bg-surface/90 px-3.5 py-1.5 font-mono text-xs text-foreground ${className ?? ""}`}
    >
      {prefix ? <span className="shrink-0 font-bold text-primary">{prefix}</span> : null}
      <span
        aria-live="off"
        title={phrases.join(" · ")}
        className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-ink-secondary"
      >
        {visibleText}
        {!shouldReduceMotion && !paused ? (
          <span aria-hidden="true" className="typewriter-caret ml-1" />
        ) : null}
      </span>
      {!shouldReduceMotion && phrases.length > 1 ? (
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Play live role ticker" : "Pause live role ticker"}
          className="ml-auto inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-elevated text-muted hover:border-primary hover:text-primary"
        >
          {paused ? (
            <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
          ) : (
            <Pause className="h-2.5 w-2.5" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}

export function OneShotTypewriter({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const shouldReduceMotion = useIsReducedMotionHydrated();
  const [state, setState] = useState<{ source: string; count: number }>({
    source: text,
    count: text.length,
  });

  const activeCount = state.source === text ? state.count : shouldReduceMotion ? text.length : 0;

  useEffect(() => {
    if (shouldReduceMotion) return;

    let current = 0;
    const interval = window.setInterval(() => {
      current += 2;
      if (current >= text.length) {
        setState({ source: text, count: text.length });
        window.clearInterval(interval);
      } else {
        setState({ source: text, count: current });
      }
    }, 18);

    return () => window.clearInterval(interval);
  }, [text, shouldReduceMotion]);

  const rendered = shouldReduceMotion ? text : text.slice(0, activeCount);
  const done = rendered.length >= text.length;

  return (
    <span aria-label={text} title={text} className={className}>
      {rendered}
      {!shouldReduceMotion && !done ? (
        <span aria-hidden="true" className="typewriter-caret ml-0.5" />
      ) : null}
    </span>
  );
}

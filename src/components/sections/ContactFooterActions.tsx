"use client";

import React, { useState } from "react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RippleButton } from "@/components/motion/InteractiveMotion";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <RippleButton
        onClick={handleCopyEmail}
        className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-5 py-3 font-mono text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy Email</span>
          </>
        )}
      </RippleButton>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </>
  );
}

export function BackToTopButton() {
  const { scrollTo } = useSmoothScroll();

  return (
    <RippleButton
      onClick={() => scrollTo(0, 0)}
      className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-foreground hover:border-primary hover:text-primary"
    >
      <span>Back to top</span>
      <ArrowUp
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </RippleButton>
  );
}

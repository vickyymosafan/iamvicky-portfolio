"use client";

import React from "react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { useClipboard } from "@/shared/hooks/useClipboard";
import { RippleButton } from "@/shared/motion/ripple";

export function CopyEmailButton({ email }: { email: string }) {
  const { copied, copy } = useClipboard({
    resetMs: 2400,
    onError: () => {
      window.location.href = `mailto:${email}`;
    },
  });

  const handleCopyEmail = () => {
    void copy(email);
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
             <span>Tersalin</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
             <span>Salin email</span>
          </>
        )}
      </RippleButton>
      <span className="sr-only" aria-live="polite">
         {copied ? "Alamat email berhasil disalin." : ""}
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
       <span>Kembali ke atas</span>
      <ArrowUp
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </RippleButton>
  );
}

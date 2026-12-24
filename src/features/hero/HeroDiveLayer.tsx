"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HOME_COPY } from "@/content";

const DIVE_SRC = "/assets/hero-dive-scrub.mp4";

/**
 * Act 02 camera dive. The AI clip is pre-fetched as a whole Blob so scrubbing
 * never stalls on network chunks, then seeks are driven by the parent
 * ScrollTrigger (this element never plays). Falls back to the studio plate
 * poster if the browser cannot decode the clip.
 */
export function HeroDiveLayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [blobSrc, setBlobSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const controller = new AbortController();
    let objectUrl: string | null = null;

    fetch(DIVE_SRC, { signal: controller.signal })
      .then((response) => {
        if (response.status === 404) {
          return null;
        }
        if (!response.ok) throw new Error(`dive clip ${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        if (!blob) return;
        objectUrl = URL.createObjectURL(blob);
        setBlobSrc(objectUrl);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hero-cine-layer hero-dive-layer z-10 overflow-hidden bg-background">
      {/* Plate match-cut fallback while the clip loads (or if it is absent):
          camera push-in on the existing studio plate. */}
      <div className="hero-dive-fallback absolute inset-0">
        <Image
          src="/assets/studio-plate.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <video
        ref={videoRef}
        className={`hero-dive-video absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${blobSrc && !failed ? "opacity-100" : "opacity-0"}`}
        src={failed ? undefined : blobSrc ?? undefined}
        poster="/assets/studio-plate.webp"
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
        disablePictureInPicture
        onError={() => setFailed(true)}
      />

      {/* Film grade over the dive so the seam to the case stage stays soft. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_42%,transparent_42%,rgba(7,17,15,0.4)_78%,rgba(7,17,15,0.8)_100%)]" />
      <div className="hero-grain pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute bottom-24 left-10 z-[2] max-w-xs rounded-xl border border-white/10 bg-background/55 px-4 py-3 backdrop-blur-sm">
        <span className="mb-2 block h-px w-10 bg-primary/70" />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground [text-shadow:0_1px_14px_rgba(7,17,15,0.9)]">
          {HOME_COPY.hero.cinematic.diveCaption}
        </p>
      </div>
    </div>
  );
}

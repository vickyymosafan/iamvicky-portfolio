"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { UiScreenImage } from "@/domain/case-study";
import { useNativeDialog } from "@/shared/hooks/useNativeDialog";
import { useSmoothScroll } from "@/shared/providers";

interface CaseStudyLightboxProps {
  image: UiScreenImage | null;
  title: string;
  route: string;
  onClose: () => void;
}

/**
 * Native <dialog> lightbox for inspecting the real product captures at full
 * size. Esc, backdrop and the close control all dismiss it; long captures get
 * their own scroll container so the page itself never scrolls sideways.
 */
export function CaseStudyLightbox({
  image,
  title,
  route,
  onClose,
}: CaseStudyLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const { dialogRef, close } = useNativeDialog({
    open: Boolean(image),
    onClose,
    initialFocusRef: closeRef,
    onOpen: pauseScroll,
    onAfterClose: resumeScroll,
  });

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Pratinjau ${title}`}
      className="native-modal study-lightbox"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {image ? (
        <div className="study-lightbox-shell">
          <header className="study-lightbox-head">
            <div>
              <p className="study-lightbox-kicker">Tangkapan asli · {route}</p>
              <h2>{title}</h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Tutup pratinjau gambar"
              className="study-lightbox-close"
            >
              <X aria-hidden="true" />
            </button>
          </header>

          <div
            className="study-lightbox-stage"
            data-kind={image.kind}
            data-lenis-prevent
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="96vw"
              className="study-lightbox-image"
            />
          </div>

          <footer className="study-lightbox-foot">
            <p>{image.caption}</p>
            <span>
              {image.width} × {image.height} px
            </span>
          </footer>
        </div>
      ) : null}
    </dialog>
  );
}

"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Expand,
  ImageIcon,
  Palette,
  Type as TypeIcon,
} from "lucide-react";
import * as m from "framer-motion/m";
import type { CaseStudyRecord, UiScreenImage } from "@/domain/case-study";
import type { ShowcaseScreen } from "@/features/case-study/showcase-media";
import { CaseStudyLightbox } from "@/features/case-study/CaseStudyLightbox";
import { ARCHITECTURAL_EASE } from "@/shared/motion/tokens";

interface CaseStudyShowcaseProps {
  study: CaseStudyRecord;
  screens: ShowcaseScreen[];
  accent: string;
  accent2: string;
}

interface LightboxState {
  image: UiScreenImage;
  title: string;
  route: string;
}

function moveTabFocus(
  event: React.KeyboardEvent<HTMLButtonElement>,
  index: number,
  total: number,
  onSelect: (next: number) => void,
  refs: React.MutableRefObject<Array<HTMLButtonElement | null>>
) {
  let next: number | null = null;
  if (event.key === "ArrowRight") next = (index + 1) % total;
  else if (event.key === "ArrowLeft") next = (index - 1 + total) % total;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = total - 1;

  if (next !== null) {
    event.preventDefault();
    onSelect(next);
    refs.current[next]?.focus();
  }
}

/**
 * Visual UI/UX Showcase: real product captures only. Tabs switch between
 * authentic screens; some screens carry extra detail shots (equity panel,
 * upload dropzone, validation console). Clicking a capture opens a native
 * <dialog> lightbox at full resolution.
 */
export function CaseStudyShowcase({
  study,
  screens,
  accent,
  accent2,
}: CaseStudyShowcaseProps) {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeScreen = screens[activeScreenIndex] ?? screens[0];
  const activeImage =
    activeScreen?.images[activeImageIndex] ?? activeScreen?.images[0];

  if (!activeScreen || !activeImage) return null;

  const selectScreen = (index: number) => {
    setActiveScreenIndex(index);
    setActiveImageIndex(0);
  };

  const openLightbox = () => {
    setLightbox({
      image: activeImage,
      title: activeScreen.title,
      route: activeScreen.routeBadge,
    });
  };

  return (
    <section
      id="ui-asli"
      className="study-section study-showcase"
      style={
        {
          "--study-accent": accent,
          "--study-accent-2": accent2,
        } as React.CSSProperties
      }
    >
      <div className="study-container">
        <header className="study-section-head study-showcase-head">
          <div>
            <p className="study-kicker">
              <span aria-hidden="true">02</span>
              <span>UI asli &amp; design system</span>
            </p>
            <h2 className="study-h2">Lihat produk aslinya, bukan mockup</h2>
            <p className="study-lede">
              Semua tangkapan layar di bawah diambil dari aplikasi yang benar-benar
              berjalan. Pilih layar untuk membaca konteksnya, lalu perbesar kalau
              ingin memeriksa detail antarmuka lebih dekat.
            </p>
          </div>
          <span className="study-count-badge">
            <ImageIcon aria-hidden="true" />
            {screens.length} layar asli
          </span>
        </header>

        <div
          role="tablist"
          aria-label={`Layar asli ${study.shortTitle}`}
          className="study-showcase-tabs"
        >
          {screens.map((screen, index) => {
            const selected = index === activeScreenIndex;
            return (
              <button
                key={screen.id}
                id={`study-showcase-tab-${screen.id}`}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={screen.tabLabel}
                aria-controls="study-showcase-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectScreen(index)}
                onKeyDown={(event) =>
                  moveTabFocus(event, index, screens.length, selectScreen, tabRefs)
                }
                className="study-showcase-tab"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{screen.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          id="study-showcase-panel"
          role="tabpanel"
          aria-labelledby={`study-showcase-tab-${activeScreen.id}`}
          className="study-showcase-grid"
        >
          <div className="study-screen">
            <div className="study-frame-chrome">
              <span className="study-chrome-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="study-chrome-route">{activeScreen.routeBadge}</span>
              <button
                type="button"
                className="study-screen-expand"
                onClick={openLightbox}
              >
                <Expand aria-hidden="true" />
                <span>Perbesar</span>
              </button>
            </div>

            <div
              className="study-screen-stage"
              data-kind={activeImage.kind}
              role={activeImage.kind === "long" ? "region" : undefined}
              aria-label={
                activeImage.kind === "long"
                  ? `Gulir tangkapan ${activeImage.caption}`
                  : undefined
              }
              tabIndex={activeImage.kind === "long" ? 0 : undefined}
              style={
                {
                  "--study-ratio": `${activeImage.width} / ${activeImage.height}`,
                } as React.CSSProperties
              }
            >
              {activeImage.kind === "long" ? (
                <div className="study-screen-long" data-lenis-prevent>
                  <Image
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    sizes="(max-width: 900px) 92vw, 760px"
                    className="study-screen-image"
                    draggable={false}
                  />
                </div>
              ) : (
                <Image
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  sizes="(max-width: 900px) 92vw, 760px"
                  className="study-screen-image"
                  draggable={false}
                />
              )}
            </div>

            {activeScreen.images.length > 1 ? (
              <div className="study-screen-thumbs">
                <span className="study-screen-thumbs-label">
                  Detail lain di layar ini
                </span>
                <div>
                  {activeScreen.images.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      aria-pressed={index === activeImageIndex}
                      aria-label={`Tampilkan ${image.caption}`}
                      onClick={() => setActiveImageIndex(index)}
                      className="study-screen-thumb"
                    >
                      <Image
                        src={image.src}
                        alt=""
                        width={image.width}
                        height={image.height}
                        sizes="120px"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <p className="study-screen-caption">{activeImage.caption}</p>
          </div>

          <m.aside
            key={activeScreen.id}
            className="study-screen-info"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: ARCHITECTURAL_EASE }}
          >
            <div className="study-screen-info-top">
              <span>
                Layar {activeScreenIndex + 1} / {screens.length}
              </span>
              <span className="study-screen-badge">Bukan mockup</span>
            </div>
            <h3>{activeScreen.title}</h3>
            <p className="study-screen-summary">{activeScreen.summary}</p>

            <ul className="study-screen-highlights">
              {activeScreen.uxHighlights.map((highlight) => (
                <li key={highlight}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <button type="button" className="study-btn study-btn--primary" onClick={openLightbox}>
              <Expand aria-hidden="true" />
              <span>Buka gambar penuh</span>
            </button>
          </m.aside>
        </div>

        <div className="study-ds">
          <header className="study-ds-head">
            <p className="study-kicker">
              <span aria-hidden="true">02b</span>
              <span>Sistem desain</span>
            </p>
            <h3>{study.designSystem.themeLabel}</h3>
            <p>{study.designSystem.philosophy}</p>
          </header>

          <div className="study-ds-grid">
            <div className="study-ds-panel study-ds-colors">
              <div className="study-ds-panel-head">
                <span>
                  <Palette aria-hidden="true" /> Warna
                </span>
                <span>{study.designSystem.swatches.length} token</span>
              </div>
              <ul>
                {study.designSystem.swatches.map((swatch) => (
                  <li key={swatch.name}>
                    <span
                      className="study-swatch"
                      style={{ backgroundColor: swatch.hex, color: swatch.onHex }}
                      aria-hidden="true"
                    >
                      Aa
                    </span>
                    <span className="study-swatch-copy">
                      <strong>{swatch.name}</strong>
                      <span>{swatch.role}</span>
                    </span>
                    <code>{swatch.hex}</code>
                  </li>
                ))}
              </ul>
            </div>

            <div className="study-ds-panel study-ds-type">
              <div className="study-ds-panel-head">
                <span>
                  <TypeIcon aria-hidden="true" /> Tipografi
                </span>
                <span>{study.designSystem.typography.length} gaya</span>
              </div>
              <ul>
                {study.designSystem.typography.map((type) => (
                  <li key={type.role}>
                    <div className="study-type-meta">
                      <strong>{type.role}</strong>
                      <span>{type.family}</span>
                    </div>
                    <p
                      className="study-type-sample"
                      style={{ fontFamily: type.family }}
                    >
                      {type.sample}
                    </p>
                    <p className="study-type-usage">{type.usage}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="study-ds-panel study-ds-rules">
              <div className="study-ds-panel-head">
                <span>Bentuk &amp; kepadatan</span>
                <span>aturan main</span>
              </div>
              <dl className="study-ds-rules-list">
                <div>
                  <dt>Geometri</dt>
                  <dd>{study.designSystem.geometryRule}</dd>
                </div>
                <div>
                  <dt>Kepadatan</dt>
                  <dd>{study.designSystem.densityRule}</dd>
                </div>
              </dl>
              <ol className="study-ds-principles">
                {study.designSystem.uxPrinciples.map((principle, index) => (
                  <li key={principle}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <p>{principle}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <CaseStudyLightbox
        image={lightbox?.image ?? null}
        title={lightbox?.title ?? ""}
        route={lightbox?.route ?? ""}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}

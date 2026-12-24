"use client";

import React, { useState } from "react";
import { AudioLines, Disc3, Headphones, ListMusic, Sparkles, Wand2 } from "lucide-react";

const KORA_TABS = [
  { id: "now-playing", label: "Now Playing", icon: Headphones },
  { id: "library-offline", label: "Library offline", icon: ListMusic },
  { id: "smart-dj", label: "Smart DJ / AutoEQ", icon: Sparkles },
] as const;

type KoraTabId = (typeof KORA_TABS)[number]["id"];

function tabKeyDown(
  event: React.KeyboardEvent<HTMLButtonElement>,
  index: number,
  select: (index: number) => void
) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    select(index);
    return;
  }
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    event.preventDefault();
    select((index + 1) % KORA_TABS.length);
    return;
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    select((index - 1 + KORA_TABS.length) % KORA_TABS.length);
    return;
  }
  if (event.key === "Home") {
    event.preventDefault();
    select(0);
    return;
  }
  if (event.key === "End") {
    event.preventDefault();
    select(KORA_TABS.length - 1);
  }
}

interface PanelProps {
  eyebrow: string;
  title: string;
  body: string;
}

function Panel({ eyebrow, title, body }: PanelProps) {
  return (
    <div className="flex flex-1 flex-col gap-3">
      <p className="font-mono text-[9px] tracking-[0.18em] text-accent">{eyebrow}</p>
      <h4 className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-foreground">{title}</h4>
      <p className="text-[11px] leading-relaxed text-ink-secondary">{body}</p>
    </div>
  );
}

function NowPlayingPanel() {
  return (
    <Panel
      eyebrow="PLAYBACK / MEDIA3"
      title="Satu alur untuk dengar, antre, dan lanjut."
      body="Playback, queue, dan chapter berjalan di Media3 ExoPlayer dengan kontrol yang tetap dekat dengan isi lagu."
    />
  );
}

function LibraryOfflinePanel() {
  return (
    <Panel
      eyebrow="LIBRARY / LOKAL"
      title="Koleksi tetap bisa dibuka tanpa jaringan."
      body="Library offline menyimpan metadata dan antrean lokal sehingga lagu yang sudah ada di perangkat tetap bisa diputar."
    />
  );
}

function SmartDjPanel() {
  return (
    <Panel
      eyebrow="AUDIO INTELLIGENCE / RUST"
      title="Rekomendasi dan AutoEQ dijalankan di perangkat."
      body="Smart DJ lokal menyusun transisi lagu, sementara AutoEQ menyesuaikan karakter suara melalui inti Rust via UniFFI."
    />
  );
}

const PANELS: Record<KoraTabId, () => React.JSX.Element> = {
  "now-playing": NowPlayingPanel,
  "library-offline": LibraryOfflinePanel,
  "smart-dj": SmartDjPanel,
};

/**
 * Representative portfolio composition of the Kora Android app.
 * This is a designed UI study, not a screenshot of the shipped product.
 */
export function KoraProductMockup() {
  const [activeTab, setActiveTab] = useState<KoraTabId>("now-playing");
  const ActivePanel = PANELS[activeTab];

  const selectTabIndex = (index: number) => {
    const next = KORA_TABS[(index + KORA_TABS.length) % KORA_TABS.length];
    setActiveTab(next.id);
    document.getElementById(`kora-tab-${next.id}`)?.focus();
  };

  return (
    <div className="relative flex aspect-[4/3] h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(200,241,105,.16),transparent_55%),radial-gradient(circle_at_85%_85%,rgba(125,211,252,.14),transparent_55%),#07110F] px-4 py-6 sm:px-6 lg:py-8">
      <div className="w-full max-w-[20rem] origin-center scale-[0.82] sm:scale-[0.88] lg:scale-[0.92] xl:scale-[1]">
        {/* CSS device frame */}
        <div className="relative rounded-[2.4rem] border border-border-strong bg-[#0b1512] p-2.5 shadow-[0_36px_80px_-36px_rgba(0,0,0,.95),inset_0_1px_0_rgba(247,246,239,.12)]">
          <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-background" />
          <div className="relative overflow-hidden rounded-[1.9rem] border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-4 pb-3 pt-4 font-mono text-[8px] tracking-[0.16em] text-muted">
              <span>KORA / ANDROID</span>
              <span className="text-primary">LIVE MOCK</span>
            </div>

            <div
              role="tablist"
              aria-label="Pratinjau modul Kora"
              className="flex flex-wrap gap-0.5 border-b border-border px-2 py-2"
            >
              {KORA_TABS.map((tab) => {
                const Icon = tab.icon;
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`kora-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`kora-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(event) => tabKeyDown(event, KORA_TABS.indexOf(tab), selectTabIndex)}
                    className={`flex min-w-0 flex-none items-center justify-center gap-1 rounded-full px-1.5 py-2 font-mono text-[9px] leading-tight transition-colors sm:px-2 ${
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "border border-transparent text-muted hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate sm:overflow-visible">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-4 px-4 py-4">
              <div
                role="tabpanel"
                id={`kora-panel-${activeTab}`}
                aria-labelledby={`kora-tab-${activeTab}`}
                className="flex min-h-[10.5rem] flex-col"
              >
                <ActivePanel />
              </div>

              <div className="rounded-2xl border border-border bg-background/60 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-primary/40 bg-primary-soft text-primary">
                      <Disc3 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-foreground">Lagu contoh</p>
                      <p className="truncate font-mono text-[8px] text-muted">KORA · LOCAL SESSION</p>
                    </div>
                  </div>
                  <AudioLines className="h-4 w-4 text-accent" aria-hidden="true" />
                </div>
                <div aria-hidden="true" className="mt-3 h-1 rounded-full bg-border-strong">
                  <div className="h-1 w-1/2 rounded-full bg-primary" />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-background/70 px-2.5 py-1 font-mono text-[9px] text-accent">
                  <Wand2 className="h-3 w-3" aria-hidden="true" /> Eksplorasi lokal
                </span>
                <span className="font-mono text-[8px] leading-tight text-muted">Source code tersedia saat diminta</span>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[9px] tracking-[0.12em] text-muted">
          UI STUDI PORTOFOLIO · BUKAN TANGKAPAN LAYAR PRODUK
        </p>
      </div>
    </div>
  );
}

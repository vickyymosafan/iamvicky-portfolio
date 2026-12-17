"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Download,
  FileCheck2,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";

const NEXAPIP_PRODUCTS = [
  {
    id: "quantgridpro",
    name: "QuantGridPro v6.0",
    category: "Grid & Hedging · XAUUSD / EURUSD / GBPUSD",
    priceIdr: "Rp 890.000",
    promoNote: "Promo -26% (Normal Rp 1.200.000)",
    netProfit: "+247.8%",
    maxDd: "8.4%",
    profitFactor: "2.48",
    winRate: "74.2%",
    sharpe: "3.12",
    trades: "1,428",
    sha256: "9f4b21c8e7d3a049...7e12c71a",
    mt5Build: "Build 4260+ · 238.6 KB",
    equityPoints: "10,130 60,118 110,112 160,116 210,94 260,82 310,66 360,54 410,36 470,18",
  },
  {
    id: "scalpzone",
    name: "ScalpZone EA v5.10",
    category: "Scalper ECN · XAUUSD / EURUSD / GBPUSD",
    priceIdr: "Rp 800.000",
    promoNote: "Promo -20% (Normal Rp 1.000.000 · 5.0★)",
    netProfit: "+168.4%",
    maxDd: "5.1%",
    profitFactor: "2.21",
    winRate: "69.8%",
    sharpe: "2.89",
    trades: "2,190",
    sha256: "4a88e01f9c24bb53...c4902d0e",
    mt5Build: "Build 4260+ · .EX5 Asli",
    equityPoints: "10,132 60,124 110,110 160,104 210,98 260,88 310,74 360,60 410,44 470,28",
  },
];

export function NexaPipCatalogTesterScreen() {
  const [selectedId, setSelectedId] = useState(NEXAPIP_PRODUCTS[0].id);
  const active = NEXAPIP_PRODUCTS.find((p) => p.id === selectedId) ?? NEXAPIP_PRODUCTS[0];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#090A09", borderColor: "#2D332C", color: "#F4F6F4" }}
    >
      {/* Top Terminal Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#101210", borderColor: "#1F231F" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <TrendingUp className="h-4 w-4" style={{ color: "#C8F970" }} aria-hidden="true" />
          <span>NEXAPIP /market · REAL 1440px LIVE APP SCREENSHOT</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {NEXAPIP_PRODUCTS.map((prod) => {
            const isActive = prod.id === active.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setSelectedId(prod.id)}
                className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
                style={{
                  backgroundColor: isActive ? "#C8F970" : "#161916",
                  color: isActive ? "#090A09" : "#F4F6F4",
                }}
              >
                {prod.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Real Live /market Screenshot + Equity Artwork */}
      <div className="space-y-5 p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            className="overflow-hidden rounded-xl border lg:col-span-8"
            style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
          >
            <div
              className="flex items-center justify-between border-b px-3 py-2 font-mono text-[11px]"
              style={{ borderColor: "#1F231F", color: "#A9B4A8" }}
            >
              <span>Live Capture · nexapip.id/market (Desktop 1440px)</span>
              <span style={{ color: "#C8F970" }}>Orvyn Charcoal + Lime</span>
            </div>
            <Image
              src="/images/case-studies/nexapip-market-ui.jpg"
              alt="Live desktop screenshot of NexaPip Marketplace /market catalog displaying ScalpZone EA v5.10 and QuantGridPro v6.0 cards with Lifetime IDR pricing and strategy filters"
              width={1440}
              height={1780}
              sizes="(max-width: 1024px) 90vw, 760px"
              className="h-auto max-h-[460px] w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div
              className="overflow-hidden rounded-xl border"
              style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
            >
              <Image
                src="/images/case-studies/nexapip-equity-panel.webp"
                alt="NexaPip Equity Curve +247.8% official visual panel"
                width={640}
                height={640}
                sizes="(max-width: 1024px) 90vw, 380px"
                className="h-auto w-full object-cover"
              />
            </div>
            <div
              className="rounded-xl border p-3.5 space-y-1.5"
              style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
            >
              <p className="font-mono text-[11px] font-bold" style={{ color: "#C8F970" }}>
                {active.name} · {active.priceIdr}
              </p>
              <p className="font-mono text-[11px]" style={{ color: "#A9B4A8" }}>
                {active.promoNote}
              </p>
              <p className="font-mono text-[11px]" style={{ color: "#D7FB94" }}>
                PF {active.profitFactor} · DD {active.maxDd} · {active.mt5Build}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Strategy Tester Metrics Bar */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Net Profit", value: active.netProfit, highlight: true },
            { label: "Max Drawdown", value: active.maxDd, highlight: false },
            { label: "Profit Factor", value: active.profitFactor, highlight: true },
            { label: "Win Rate", value: active.winRate, highlight: false },
            { label: "Sharpe Ratio", value: active.sharpe, highlight: false },
            { label: "Total Trades", value: active.trades, highlight: false },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border p-3"
              style={{ backgroundColor: "#161916", borderColor: "#2D332C" }}
            >
              <p className="font-mono text-[11px]" style={{ color: "#A9B4A8" }}>
                {m.label}
              </p>
              <p
                className="mt-1 font-mono text-base font-bold tabular-nums"
                style={{ color: m.highlight ? "#C8F970" : "#F4F6F4" }}
              >
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const EX5_SAMPLES = [
  {
    id: "valid-ex5",
    filename: "QuantGridPro_v6.0.ex5",
    size: "238.6 KB",
    magic: "EX5\\0 (MetaEditor 5 Compiled Binary)",
    verdict: "PASS" as const,
    checks: [
      { label: "Extension allowlist (.ex5 only)", ok: true },
      { label: "Binary size within 64B - 50MB bounds", ok: true },
      { label: "MetaEditor 5 magic header (EX5\\0 / MQL5 / MZ)", ok: true },
      { label: "Zero raw MQL source tokens (#property / OnTick)", ok: true },
    ],
    output: "Stored in private ./storage/ex5/9f4b21c8...ex5 · SHA-256 persisted to ProductRelease.",
  },
  {
    id: "reject-ex4",
    filename: "LegacyMartingale.ex4",
    size: "212 KB",
    magic: "EX4 (MetaTrader 4 Binary)",
    verdict: "REJECT" as const,
    checks: [
      { label: "Extension allowlist (.ex5 only)", ok: false },
      { label: "Binary size within 64B - 50MB bounds", ok: true },
      { label: "MetaEditor 5 magic header (EX5\\0 / MQL5 / MZ)", ok: false },
      { label: "Zero raw MQL source tokens (#property / OnTick)", ok: true },
    ],
    output: "Blocked by src/domain/ex5.ts: File MT4 (.ex4) tidak didukung. NexaPip khusus biner MT5 (.ex5).",
  },
  {
    id: "reject-source",
    filename: "FakeCompiled_Renamed.ex5",
    size: "18 KB",
    magic: "ASCII UTF-8 (#property copyright ... void OnTick())",
    verdict: "REJECT" as const,
    checks: [
      { label: "Extension allowlist (.ex5 only)", ok: true },
      { label: "Binary size within 64B - 50MB bounds", ok: true },
      { label: "MetaEditor 5 magic header (EX5\\0 / MQL5 / MZ)", ok: false },
      { label: "Zero raw MQL source tokens (#property / OnTick)", ok: false },
    ],
    output: "Blocked by src/domain/ex5.ts: Terdeteksi source code MQL5 mentah (#property / OnTick) yang disamarkan sebagai .ex5.",
  },
];

export function NexaPipEx5VaultScreen() {
  const [sampleId, setSampleId] = useState(EX5_SAMPLES[0].id);
  const sample = EX5_SAMPLES.find((s) => s.id === sampleId) ?? EX5_SAMPLES[0];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#090A09", borderColor: "#2D332C", color: "#F4F6F4" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#101210", borderColor: "#1F231F" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <FileCheck2 className="h-4 w-4" style={{ color: "#C8F970" }} aria-hidden="true" />
          <span>/market/quantgridpro-v6 + src/domain/ex5.ts VAULT INSPECTOR</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {EX5_SAMPLES.map((item) => {
            const active = item.id === sample.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSampleId(item.id)}
                className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
                style={{
                  backgroundColor: active ? "#C8F970" : "#161916",
                  color: active ? "#090A09" : "#F4F6F4",
                }}
              >
                {item.filename}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Real Product Detail Screenshot + Official .EX5 Validation Panel */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div
            className="overflow-hidden rounded-xl border lg:col-span-7"
            style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
          >
            <div
              className="flex items-center justify-between border-b px-3 py-2 font-mono text-[11px]"
              style={{ borderColor: "#1F231F", color: "#A9B4A8" }}
            >
              <span>Live Capture · /market/quantgridpro-v6</span>
              <span style={{ color: "#C8F970" }}>Mayar Checkout + 6 Tabs</span>
            </div>
            <Image
              src="/images/case-studies/nexapip-product-detail-ui.jpg"
              alt="Live desktop screenshot of NexaPip QuantGridPro v6.0 detail page showing Lifetime IDR Rp 890.000 checkout card, technical specifications, and strategy architecture"
              width={1440}
              height={2200}
              sizes="(max-width: 1024px) 90vw, 660px"
              className="h-auto max-h-[380px] w-full object-cover object-top"
            />
          </div>

          <div
            className="flex flex-col justify-between overflow-hidden rounded-xl border lg:col-span-5"
            style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
          >
            <Image
              src="/images/case-studies/nexapip-validation-panel.webp"
              alt="NexaPip Binary .EX5 Validation SHA-256 Security Check MT5 64-bit Verified artwork"
              width={960}
              height={540}
              sizes="(max-width: 1024px) 90vw, 470px"
              className="h-auto w-full object-cover"
            />
            <div className="space-y-2 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-bold">{sample.filename}</p>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] font-bold"
                  style={{
                    backgroundColor: sample.verdict === "PASS" ? "#C8F970" : "#FCA5A5",
                    color: "#090A09",
                  }}
                >
                  {sample.verdict === "PASS" ? (
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{sample.verdict === "PASS" ? "VAULT ACCEPTED" : "UPLOAD REJECTED"}</span>
                </span>
              </div>
              <p className="font-mono text-[11px]" style={{ color: "#A9B4A8" }}>
                Size: {sample.size} · Header: {sample.magic}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {sample.checks.map((chk) => (
            <div
              key={chk.label}
              className="flex items-center gap-2.5 rounded-xl border p-3 font-mono text-xs"
              style={{ backgroundColor: "#161916", borderColor: "#2D332C" }}
            >
              {chk.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "#C8F970" }} aria-hidden="true" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" style={{ color: "#FCA5A5" }} aria-hidden="true" />
              )}
              <span>{chk.label}</span>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl border p-3.5 font-mono text-xs leading-relaxed"
          style={{
            backgroundColor: "#101210",
            borderColor: sample.verdict === "PASS" ? "#9ED93F" : "#EF4444",
            color: sample.verdict === "PASS" ? "#D7FB94" : "#FECACA",
          }}
        >
          {sample.output}
        </div>
      </div>
    </div>
  );
}

export function NexaPipBuyerLibraryScreen() {
  const [view, setView] = useState<"buyer" | "admin">("buyer");

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#090A09", borderColor: "#2D332C", color: "#F4F6F4" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#101210", borderColor: "#1F231F" }}
      >
        <span className="font-mono text-xs font-bold" style={{ color: "#C8F970" }}>
          {view === "buyer"
            ? "/library · KOLEKSI SAYA (LIFETIME OWNERSHIP)"
            : "/admin · SELLER RELEASE STUDIO VISUALS"}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setView("buyer")}
            className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
            style={{
              backgroundColor: view === "buyer" ? "#C8F970" : "#161916",
              color: view === "buyer" ? "#090A09" : "#F4F6F4",
            }}
          >
            Buyer /library
          </button>
          <button
            type="button"
            onClick={() => setView("admin")}
            className="min-h-8 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold"
            style={{
              backgroundColor: view === "admin" ? "#C8F970" : "#161916",
              color: view === "admin" ? "#090A09" : "#F4F6F4",
            }}
          >
            Admin /admin
          </button>
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Official Studio Dashboard & .EX5 Upload Visuals from NexaPip Repo */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div
            className="overflow-hidden rounded-xl border"
            style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
          >
            <Image
              src="/images/case-studies/nexapip-studio-dashboard.webp"
              alt="NexaPip EA Product Dashboard visual showing Lifetime Revenue IDR, Total Licenses, and Release Velocity"
              width={1024}
              height={576}
              sizes="(max-width: 768px) 90vw, 560px"
              className="h-auto w-full object-cover"
            />
          </div>
          <div
            className="overflow-hidden rounded-xl border"
            style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
          >
            <Image
              src="/images/case-studies/nexapip-upload-dropzone.webp"
              alt="NexaPip Upload .EX5 Studio dropzone visual component"
              width={1024}
              height={576}
              sizes="(max-width: 768px) 90vw, 560px"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {view === "buyer" ? (
          <div className="space-y-3">
            {[
              {
                name: "QuantGridPro v6.0",
                orderId: "ORD-NXP-2026-0194 · PAID Rp 890.000 via QRIS",
                sha: "sha256:9f4b21c8e7d3...c71a",
                downloads: "3 logged fetches",
              },
              {
                name: "ScalpZone EA v5.10",
                orderId: "ORD-NXP-2026-0211 · PAID Rp 800.000 via BCA VA",
                sha: "sha256:4a88e01f9c24...2d0e",
                downloads: "1 logged fetch",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
                style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
              >
                <div className="space-y-1">
                  <p className="font-heading text-base font-bold">{item.name}</p>
                  <p className="font-mono text-[11px]" style={{ color: "#A9B4A8" }}>
                    {item.orderId} · {item.downloads}
                  </p>
                  <p className="font-mono text-[11px]" style={{ color: "#D7FB94" }}>
                    {item.sha}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-bold"
                    style={{ backgroundColor: "#C8F970", color: "#090A09" }}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unduh .EX5</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold"
                    style={{ backgroundColor: "#161916", borderColor: "#2D332C", color: "#F4F6F4" }}
                  >
                    <span>Preset .SET</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                title: "Publish New Release",
                detail: "Upload QuantGridPro v6.1 .ex5 + .set changelog -> auto-unlocks for all paid Lifetime buyers.",
              },
              {
                title: "Order & Download Telemetry",
                detail: "Tracks PAID/PENDING Mayar orders alongside every DownloadLog timestamp & buyer ID.",
              },
              {
                title: "Verified Review Replies",
                detail: "Responds directly to verifiedPurchase buyer reviews with parameter guidance.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border p-4"
                style={{ backgroundColor: "#161916", borderColor: "#2D332C" }}
              >
                <p className="font-mono text-xs font-bold" style={{ color: "#C8F970" }}>
                  {card.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: "#D1D5DB" }}>
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function NexaPipMayarCircuitScreen() {
  const stages = [
    {
      num: "01",
      title: "Kurasi Strategi MT5",
      detail: "7 StrategyCategory enums + 99,9% Tick Riil metrics & input parameters.",
    },
    {
      num: "02",
      title: "Audit Biner .EX5",
      detail: "src/domain/ex5.ts header validation + SHA-256 digest in private ./storage/ex5/.",
    },
    {
      num: "03",
      title: "Checkout Mayar IDR",
      detail: "One-time Lifetime Rupiah checkout via QRIS, E-Wallet, and Virtual Account.",
    },
    {
      num: "04",
      title: "Koleksi Saya Lifetime",
      detail: "Authenticated .ex5 + .set streaming, DownloadLog audit, & free future releases.",
    },
  ];

  return (
    <div
      className="overflow-hidden rounded-2xl border p-4 sm:p-6 space-y-5"
      style={{ backgroundColor: "#090A09", borderColor: "#2D332C", color: "#F4F6F4" }}
    >
      <div
        className="overflow-hidden rounded-xl border"
        style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5 font-mono text-[11px]"
          style={{ borderColor: "#1F231F", color: "#A9B4A8" }}
        >
          <span>Full-Page Live Capture · nexapip.id/ (Scroll inside frame to explore all 5 chapters)</span>
          <span style={{ color: "#C8F970" }}>3D Mascot · Circuit · .EX5 · Studio</span>
        </div>
        <div data-lenis-prevent className="max-h-[460px] overflow-y-auto">
          <Image
            src="/images/case-studies/nexapip-home-full.webp"
            alt="Full-page live desktop screenshot of NexaPip Marketplace homepage showing 3D mascot hero, 4-stage neon-lime circuit, .EX5 security shield, featured EA cards, and Developer Studio"
            width={1280}
            height={4583}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((st) => (
          <div
            key={st.num}
            className="rounded-xl border p-4"
            style={{ backgroundColor: "#101210", borderColor: "#2D332C" }}
          >
            <span
              className="inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
              style={{ backgroundColor: "#C8F970", color: "#090A09" }}
            >
              STAGE {st.num}
            </span>
            <h4 className="mt-3 font-heading text-sm font-bold">{st.title}</h4>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "#CBD5E1" }}>
              {st.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


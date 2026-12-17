"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Box, RefreshCw } from "lucide-react";

const ARVEN_SIZES = [
  { size: "S", stock: 4, status: "AVAILABLE" as const },
  { size: "M", stock: 2, status: "LOW_STOCK" as const },
  { size: "L", stock: 1, status: "RESERVED_HOLD" as const },
  { size: "XL", stock: 0, status: "SOLD_OUT" as const },
];

export function ArvenStorefrontEditorialScreen() {
  const [selectedSize, setSelectedSize] = useState("M");
  const activeSizeObj = ARVEN_SIZES.find((s) => s.size === selectedSize) ?? ARVEN_SIZES[1];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#F8F7F3", borderColor: "#D8D2C5", color: "#17191B" }}
    >
      {/* Storefront Editorial Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em]"
        style={{ backgroundColor: "#F8F7F3", borderColor: "#E2DCD0", color: "#17191B" }}
      >
        <span className="font-bold">ARVEN · ATELIER SS26</span>
        <span>BEYOND TRENDS · BEYOND TIME</span>
        <span style={{ color: "#1F4E79" }}>IDR · ASIA/JAKARTA</span>
      </div>

      <div className="grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-12">
        {/* Real Verified Editorial Assets */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          <div className="overflow-hidden border" style={{ borderColor: "#D8D2C5" }}>
            <Image
              src="/images/case-studies/arven-atelier.webp"
              alt="ARVEN Luxury Atelier SS26 editorial collection campaign triptych"
              width={720}
              height={540}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 340px"
              className="h-56 w-full object-cover sm:h-64"
            />
            <div className="px-3 py-2 font-mono text-[11px]" style={{ backgroundColor: "#E9E4DA", color: "#17191B" }}>
              /collections/atelier · 0px Sharp Editorial Crop
            </div>
          </div>
          <div className="overflow-hidden border" style={{ borderColor: "#D8D2C5" }}>
            <Image
              src="/images/case-studies/arven-lookbook.webp"
              alt="ARVEN Archival SS26 ivory luxury fashion lookbook garment"
              width={720}
              height={540}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 340px"
              className="h-56 w-full object-cover sm:h-64"
            />
            <div className="px-3 py-2 font-mono text-[11px]" style={{ backgroundColor: "#E9E4DA", color: "#17191B" }}>
              /lookbook/archival-ss26-01 · Zero-WebGL Fast Load
            </div>
          </div>
        </div>

        {/* Commerce-First Variant Selector */}
        <div
          className="flex flex-col justify-between space-y-4 border p-4 lg:col-span-5"
          style={{ backgroundColor: "#FFFFFF", borderColor: "#D8D2C5" }}
        >
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "#1F4E79" }}>
              SKU: ARV-SS26-COAT-{activeSizeObj.size}
            </p>
            <h4 className="font-heading text-xl font-bold tracking-tight" style={{ color: "#17191B" }}>
              Structured Double-Faced Wool Trench
            </h4>
            <p className="font-mono text-base font-bold" style={{ color: "#17191B" }}>
              IDR 4,850,000
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "#35383A" }}>
              Server-authoritative pricing &amp; live inventory reservation buckets. Selecting a size verifies real variant availability before entering checkout.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[11px] font-semibold uppercase" style={{ color: "#35383A" }}>
              Select Size Variant
            </p>
            <div className="grid grid-cols-4 gap-2">
              {ARVEN_SIZES.map((item) => {
                const selected = item.size === selectedSize;
                return (
                  <button
                    key={item.size}
                    type="button"
                    onClick={() => setSelectedSize(item.size)}
                    className="min-h-10 cursor-pointer border font-mono text-xs font-bold"
                    style={{
                      backgroundColor: selected ? "#17191B" : "#F8F7F3",
                      borderColor: selected ? "#17191B" : "#C9C2B4",
                      color: selected ? "#F8F7F3" : "#17191B",
                    }}
                  >
                    {item.size}
                  </button>
                );
              })}
            </div>
            <div
              className="rounded px-3 py-2 font-mono text-[11px] font-semibold"
              style={{
                backgroundColor:
                  activeSizeObj.status === "AVAILABLE"
                    ? "#E6F0EB"
                    : activeSizeObj.status === "SOLD_OUT"
                    ? "#F6E4E4"
                    : "#F7EFE0",
                color:
                  activeSizeObj.status === "AVAILABLE"
                    ? "#234E3C"
                    : activeSizeObj.status === "SOLD_OUT"
                    ? "#7A2727"
                    : "#6D480B",
              }}
            >
              {activeSizeObj.status === "AVAILABLE"
                ? `In Stock (${activeSizeObj.stock} units) · Ready for Atomic Lock`
                : activeSizeObj.status === "LOW_STOCK"
                ? `Low Stock (${activeSizeObj.stock} left) · Sorted variant_id Lock Active`
                : activeSizeObj.status === "RESERVED_HOLD"
                ? "1 Unit in 15-min Checkout Reservation Window"
                : "Sold Out · 0 Oversell Invariant Enforced"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const OUTFIT_SLOTS = [
  { slot: "Outerwear", item: "Archival Wool Trench", sku: "ARV-OT-01", price: 4850000 },
  { slot: "Top", item: "Heavyweight Cashmere Knit", sku: "ARV-TP-04", price: 2450000 },
  { slot: "Bottom", item: "Pleated Drape Trouser", sku: "ARV-BT-09", price: 2150000 },
  { slot: "Footwear", item: "Architectural Derby Boot", sku: "ARV-FW-02", price: 3600000 },
];

export function ArvenOutfitStudioScreen() {
  const [renderMode, setRenderMode] = useState<"webgl" | "poster">("webgl");
  const [activeSlots, setActiveSlots] = useState<string[]>([
    "Outerwear",
    "Top",
    "Bottom",
    "Footwear",
  ]);

  const toggleSlot = (slotName: string) => {
    setActiveSlots((prev) =>
      prev.includes(slotName)
        ? prev.length > 1
          ? prev.filter((s) => s !== slotName)
          : prev
        : [...prev, slotName]
    );
  };

  const totalIdr = OUTFIT_SLOTS.filter((s) => activeSlots.includes(s.slot)).reduce(
    (sum, s) => sum + s.price,
    0
  );

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#F8F7F3", borderColor: "#D8D2C5", color: "#17191B" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "#E9E4DA", borderColor: "#D8D2C5" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold" style={{ color: "#17191B" }}>
          <Box className="h-4 w-4" style={{ color: "#1F4E79" }} aria-hidden="true" />
          <span>@arven/three-engine · OUTFIT STUDIO</span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setRenderMode("webgl")}
            className="min-h-8 cursor-pointer rounded px-3 py-1 font-mono text-[11px] font-semibold"
            style={{
              backgroundColor: renderMode === "webgl" ? "#17191B" : "#FFFFFF",
              color: renderMode === "webgl" ? "#F8F7F3" : "#17191B",
            }}
          >
            3D WebGL Rig
          </button>
          <button
            type="button"
            onClick={() => setRenderMode("poster")}
            className="min-h-8 cursor-pointer rounded px-3 py-1 font-mono text-[11px] font-semibold"
            style={{
              backgroundColor: renderMode === "poster" ? "#17191B" : "#FFFFFF",
              color: renderMode === "poster" ? "#F8F7F3" : "#17191B",
            }}
          >
            2D Poster Fallback
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-12">
        {/* Interactive Mannequin / Poster Viewport */}
        <div
          className="flex flex-col justify-between rounded-xl border p-4 lg:col-span-6"
          style={{
            backgroundColor: renderMode === "webgl" ? "#17191B" : "#FFFFFF",
            borderColor: "#C9C2B4",
            color: renderMode === "webgl" ? "#F8F7F3" : "#17191B",
          }}
        >
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span>
              {renderMode === "webgl"
                ? "R3F 9 · GLB AssetStatus: APPROVED"
                : "NO-WEBGL MODE · INSTANT POSTER FALLBACK"}
            </span>
            <span
              className="rounded px-2 py-0.5 font-bold"
              style={{
                backgroundColor: renderMode === "webgl" ? "#1F4E79" : "#E9E4DA",
                color: renderMode === "webgl" ? "#FFFFFF" : "#17191B",
              }}
            >
              {activeSlots.length}/4 SLOTS
            </span>
          </div>

          <div className="my-4 grid grid-cols-2 gap-2.5">
            {OUTFIT_SLOTS.map((s) => {
              const equipped = activeSlots.includes(s.slot);
              return (
                <div
                  key={s.slot}
                  className="rounded-lg border p-3 font-mono text-xs"
                  style={{
                    backgroundColor:
                      renderMode === "webgl"
                        ? equipped
                          ? "#262A2E"
                          : "#1D2024"
                        : equipped
                        ? "#F8F7F3"
                        : "#FFFFFF",
                    borderColor: equipped
                      ? renderMode === "webgl"
                        ? "#82B0DC"
                        : "#1F4E79"
                      : "#64748B",
                    opacity: equipped ? 1 : 0.65,
                  }}
                >
                  <p className="text-[11px] uppercase tracking-wider">{s.slot}</p>
                  <p className="mt-1 font-sans text-xs font-semibold">{s.item}</p>
                  <p className="mt-1 text-[11px]">{equipped ? "Equipped" : "Removed"}</p>
                </div>
              );
            })}
          </div>

          <p className="font-mono text-[11px]">
            {renderMode === "webgl"
              ? "Lazy-hydrated React Three Fiber 9 stage with orbit presets & mannequin slot anchors."
              : "Commerce-First guarantee: shoppers browse & buy full outfits even when GPU acceleration is disabled."}
          </p>
        </div>

        {/* Slot Toggles & Outfit Total */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
          <div className="space-y-2">
            <p className="font-mono text-xs font-bold uppercase" style={{ color: "#1F4E79" }}>
              Toggle Garment Rig Slots
            </p>
            <div className="space-y-2">
              {OUTFIT_SLOTS.map((slot) => {
                const equipped = activeSlots.includes(slot.slot);
                return (
                  <button
                    key={slot.slot}
                    type="button"
                    onClick={() => toggleSlot(slot.slot)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2 text-left"
                    style={{
                      backgroundColor: equipped ? "#FFFFFF" : "#EFECE4",
                      borderColor: equipped ? "#1F4E79" : "#D8D2C5",
                      color: "#17191B",
                    }}
                  >
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase" style={{ color: "#1F4E79" }}>
                        {slot.slot}
                      </span>
                      <p className="text-xs font-semibold">{slot.item}</p>
                    </div>
                    <span className="font-mono text-xs font-bold">
                      IDR {slot.price.toLocaleString("en-US")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg p-3.5"
            style={{ backgroundColor: "#17191B", color: "#F8F7F3" }}
          >
            <div>
              <p className="font-mono text-[11px] uppercase" style={{ color: "#CBD5E1" }}>
                Server-Verified Outfit Total
              </p>
              <p className="font-mono text-base font-bold">
                IDR {totalIdr.toLocaleString("en-US")}
              </p>
            </div>
            <span
              className="rounded px-3 py-1.5 font-mono text-xs font-bold"
              style={{ backgroundColor: "#1F4E79", color: "#FFFFFF" }}
            >
              Save to /account/outfits
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArvenAdminOpsScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#17191B", borderColor: "#35383A", color: "#F8F7F3" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 font-mono text-xs"
        style={{ backgroundColor: "#1F2225", borderColor: "#35383A" }}
      >
        <span className="font-bold" style={{ color: "#82B0DC" }}>
          ARVEN ADMIN CONSOLE · RBAC + TOTP MFA VERIFIED
        </span>
        <span className="rounded px-2 py-0.5 text-[11px]" style={{ backgroundColor: "#263D32", color: "#A7F3D0" }}>
          5 STATE MACHINES ACTIVE
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* 5 Independent State Machines */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { machine: "OrderStatus", state: "CONFIRMED", next: "PACKING" },
            { machine: "PaymentStatus", state: "SETTLED", next: "Midtrans Verified" },
            { machine: "ShipmentStatus", state: "IN_TRANSIT", next: "JNE-ARV8821" },
            { machine: "ReturnStatus", state: "NONE", next: "RMA Guarded" },
            { machine: "AssetStatus", state: "APPROVED", next: "GLB Live" },
          ].map((sm) => (
            <div
              key={sm.machine}
              className="rounded-lg border p-3"
              style={{ backgroundColor: "#232629", borderColor: "#35383A" }}
            >
              <p className="font-mono text-[11px]" style={{ color: "#94A3B8" }}>
                {sm.machine}
              </p>
              <p className="mt-1 font-mono text-xs font-bold" style={{ color: "#82B0DC" }}>
                {sm.state}
              </p>
              <p className="mt-0.5 text-[11px]" style={{ color: "#CBD5E1" }}>
                {sm.next}
              </p>
            </div>
          ))}
        </div>

        {/* Append-Only Inventory Movements Ledger */}
        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "#1E2124", borderColor: "#35383A" }}
        >
          <p className="font-mono text-xs font-bold uppercase" style={{ color: "#F8F7F3" }}>
            Append-Only inventory_movements Ledger (Zero Direct Balance Edits)
          </p>
          <div className="mt-3 space-y-2 font-mono text-xs">
            {[
              { type: "RESERVATION", sku: "ARV-SS26-COAT-M", qty: "-1", ref: "idem_88f1a · TTL 15m" },
              { type: "SALE", sku: "ARV-SS26-COAT-M", qty: "0 (committed)", ref: "midtrans_getStatus: settlement" },
              { type: "RELEASE", sku: "ARV-BT-09-L", qty: "+1", ref: "bullmq:inventory expiry sweep" },
            ].map((mv) => (
              <div
                key={`${mv.type}-${mv.ref}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded border px-3 py-2"
                style={{ backgroundColor: "#17191B", borderColor: "#35383A" }}
              >
                <span className="font-bold" style={{ color: "#82B0DC" }}>
                  {mv.type}
                </span>
                <span>{mv.sku}</span>
                <span style={{ color: "#A7F3D0" }}>{mv.qty}</span>
                <span style={{ color: "#CBD5E1" }}>{mv.ref}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArvenWorkerQueuesScreen() {
  const queues = [
    { name: "payment", priority: "CRITICAL", job: "Midtrans signature + getStatus + payment_events dedup" },
    { name: "inventory", priority: "CRITICAL", job: "15-min reservation expiry sweep -> RELEASE movement" },
    { name: "order", priority: "HIGH", job: "State-machine sync & transactional invoice generation" },
    { name: "shipping", priority: "HIGH", job: "Courier airway bill polling & ShipmentStatus updates" },
    { name: "notification", priority: "STANDARD", job: "Order confirmation, shipping & RMA emails" },
    { name: "media", priority: "ASYNC", job: "Editorial WebP / AVIF responsive asset derivatives" },
    { name: "3d-assets", priority: "ASYNC", job: "GLB mesh validation & poster fallback rendering" },
    { name: "analytics", priority: "ASYNC", job: "Conversion funnel & collection demand rollups" },
  ];

  return (
    <div
      className="overflow-hidden rounded-2xl border p-4 sm:p-5"
      style={{ backgroundColor: "#17191B", borderColor: "#35383A", color: "#F8F7F3" }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-bold" style={{ color: "#82B0DC" }}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>apps/worker · 8 ISOLATED BULLMQ 6 QUEUES (REDIS 8)</span>
        </div>
        <span className="font-mono text-[11px]" style={{ color: "#CBD5E1" }}>
          PostgreSQL 18 Outbox -&gt; BullMQ
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {queues.map((q) => (
          <div
            key={q.name}
            className="rounded-xl border p-3.5"
            style={{ backgroundColor: "#232629", borderColor: "#35383A" }}
          >
            <div className="flex items-center justify-between gap-2 font-mono text-xs">
              <span className="font-bold" style={{ color: "#F8F7F3" }}>
                q:{q.name}
              </span>
              <span
                className="rounded px-1.5 py-0.5 text-[11px] font-bold"
                style={{
                  backgroundColor: q.priority === "CRITICAL" ? "#1F4E79" : "#35383A",
                  color: "#FFFFFF",
                }}
              >
                {q.priority}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: "#CBD5E1" }}>
              {q.job}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


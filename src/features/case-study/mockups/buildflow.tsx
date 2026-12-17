"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Activity,
  CloudOff,
  Lock,
  PackageCheck,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";

/* ============================================================================
   BUILDFLOW CONSTRUCTION ERP — 4 VISUAL UI/UX SCREENS
   Authentic Calm Enterprise Palette: Deep Navy #17324D, Steel Blue #2F6B9A,
   Off-White #F4F7FA, Slate Ink #2D3D4B, Sage #4D8B70, Amber #C18A3A, Red #B95B5B
   ============================================================================ */

export function BuildFlowExecDashboardScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#F4F7FA", borderColor: "#CBD5E1", color: "#17324D" }}
    >
      {/* Realistic Enterprise Browser Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-xs"
        style={{ backgroundColor: "#17324D", color: "#F8FAFC" }}
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#4D8B70" }} />
          <span className="font-semibold">BuildFlow ERP · Executive Control Tower</span>
        </div>
        <span
          className="rounded px-2 py-0.5 text-[11px]"
          style={{ backgroundColor: "#2F6B9A", color: "#FFFFFF" }}
        >
          org: PT-KONSTRUKSI-NUSANTARA · RBAC: DIRECTOR
        </span>
      </div>

      {/* Real Official Mockup Asset */}
      <div className="p-3 sm:p-5">
        <div
          className="relative overflow-hidden rounded-xl border bg-white shadow-sm"
          style={{ borderColor: "#D6E0EB" }}
        >
          <Image
            src="/images/case-studies/buildflow-dashboard.webp"
            alt="BuildFlow Construction ERP Executive Dashboard UI showing 12 active projects, IDR 32.0B contract value, 68% budget utilization, cash flow chart, and pending approvals"
            width={1200}
            height={760}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Annotated UX Callout Strip */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            {
              label: "Top KPI Ribbon",
              detail: "12 Active Projects · IDR 32.0B Contract · 68% Budget · IDR 2.5B AR",
            },
            {
              label: "Approval Inbox",
              detail: "One-click Director sign-off with inline PO/PR budget ceiling validation",
            },
            {
              label: "Calm Slate Palette",
              detail: "Zero eye fatigue across 8-hour finance & QS cost-control sessions",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border p-3"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#D6E0EB" }}
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: "#2F6B9A" }}>
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "#2D3D4B" }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BuildFlowMobilePwaScreen() {
  return (
    <div
      className="overflow-hidden rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "#F4F7FA", borderColor: "#CBD5E1", color: "#17324D" }}
    >
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Official Mobile PWA Asset */}
        <div className="flex justify-center lg:col-span-5">
          <div
            className="w-full max-w-[290px] overflow-hidden rounded-2xl border-2 bg-white shadow-md"
            style={{ borderColor: "#17324D" }}
          >
            <Image
              src="/images/case-studies/buildflow-mobile-site.webp"
              alt="BuildFlow ERP Mobile Offline PWA Daily Site Report screen for Office Tower Jakarta"
              width={480}
              height={920}
              sizes="(max-width: 640px) 84vw, 290px"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Offline PWA Field Architecture Companion */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: "#17324D", color: "#FFFFFF" }}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PWA FIELD APP · SITE OPS</span>
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: "#FEF3C7", color: "#78350F" }}
            >
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>OFFLINE QUEUE READY</span>
            </span>
          </div>

          <h4 className="font-heading text-xl font-bold" style={{ color: "#17324D" }}>
            Daily Site Report (DSR/PRJ-01/2026-10-31)
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: "#2D3D4B" }}>
            Built for Site Supervisors standing inside basement pours or remote sites with unreliable mobile data. Every weather reading, mandor headcount, WBS progress delta, and site photo writes into local offline storage first, then replays cleanly through signed S3/R2 upload URLs.
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              {
                icon: CloudOff,
                title: "IndexedDB Draft Queue",
                desc: "Persists weather, worker roster & progress locally with idempotent retry keys.",
              },
              {
                icon: Lock,
                title: "Private Signed S3 Vault",
                desc: "Field photos upload privately with <= 15-minute signed download URLs.",
              },
              {
                icon: Activity,
                title: "Live WBS Progress Rollup",
                desc: "Approved DSR percentages update executive S-curves and progress billing.",
              },
              {
                icon: ShieldCheck,
                title: "Project-Scoped RBAC",
                desc: "Supervisors only see assigned site projects under organization -> branch scope.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border p-3.5"
                  style={{ backgroundColor: "#FFFFFF", borderColor: "#D6E0EB" }}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: "#2F6B9A" }} aria-hidden="true" />
                    <span className="font-mono text-xs font-bold" style={{ color: "#17324D" }}>
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "#2D3D4B" }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProcurementRow {
  poNumber: string;
  wbsCode: string;
  vendor: string;
  item: string;
  poQty: string;
  grQty: string;
  invAmount: string;
  boqVariance: string;
  status: "MATCHED" | "VARIANCE_HOLD" | "AWAITING_GR";
  sodNote: string;
}

const PROCUREMENT_ROWS: ProcurementRow[] = [
  {
    poNumber: "PO/2026/10/0042",
    wbsCode: "WBS-03.2 · Structural Concrete",
    vendor: "PT Semen Nusantara Beton",
    item: "Ready-Mix Concrete K-350 (180 m3)",
    poQty: "180.00 m3",
    grQty: "180.00 m3",
    invAmount: "IDR 243,000,000",
    boqVariance: "-1.4% under RAB",
    status: "MATCHED",
    sodNote: "Creator (USR-014) != Approver (DIR-002) · Ready for GL Accrual JV/2026/10/0123",
  },
  {
    poNumber: "PO/2026/10/0048",
    wbsCode: "WBS-04.1 · Rebar Reinforcement",
    vendor: "CV Baja Konstruksi Prima",
    item: "Deformed Steel Bar D19 SNI (42 ton)",
    poQty: "42.00 ton",
    grQty: "39.50 ton",
    invAmount: "IDR 638,400,000",
    boqVariance: "+6.2% OVERRUN",
    status: "VARIANCE_HOLD",
    sodNote: "Auto-held: Vendor billed 42t vs. Warehouse GR 39.5t (+2.5t discrepancy). AP blocked.",
  },
  {
    poNumber: "PO/2026/10/0051",
    wbsCode: "WBS-06.4 · MEP Switchgear",
    vendor: "PT Daya Panel Elektrik",
    item: "Main Distribution Panel 1600A (2 units)",
    poQty: "2.00 units",
    grQty: "0.00 units",
    invAmount: "Pending GR",
    boqVariance: "0.0% on RAB",
    status: "AWAITING_GR",
    sodNote: "PO approved by Procurement Mgr · Awaiting Site Warehouse Goods Receipt scan.",
  },
];

export function BuildFlowProcurement3WayScreen() {
  const [filter, setFilter] = useState<"ALL" | "MATCHED" | "VARIANCE_HOLD">("ALL");
  const [selectedPo, setSelectedPo] = useState<string>(PROCUREMENT_ROWS[0].poNumber);

  const visibleRows =
    filter === "ALL"
      ? PROCUREMENT_ROWS
      : PROCUREMENT_ROWS.filter((r) => r.status === filter);
  const activeRow =
    visibleRows.find((r) => r.poNumber === selectedPo) ?? visibleRows[0] ?? PROCUREMENT_ROWS[0];

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#F4F7FA", borderColor: "#CBD5E1", color: "#17324D" }}
    >
      {/* Top Enterprise Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
        style={{ backgroundColor: "#17324D", color: "#FFFFFF" }}
      >
        <div className="flex items-center gap-2 font-mono text-xs font-semibold">
          <PackageCheck className="h-4 w-4" style={{ color: "#93C5FD" }} aria-hidden="true" />
          <span>PROCUREMENT · 3-WAY MATCHING &amp; BOQ GUARD</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "MATCHED", "VARIANCE_HOLD"] as const).map((statusKey) => {
            const active = filter === statusKey;
            return (
              <button
                key={statusKey}
                type="button"
                onClick={() => setFilter(statusKey)}
                className="min-h-8 cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] font-semibold"
                style={{
                  backgroundColor: active ? "#2F6B9A" : "#224364",
                  color: "#FFFFFF",
                }}
              >
                {statusKey === "ALL"
                  ? "All POs (3)"
                  : statusKey === "MATCHED"
                  ? "Matched"
                  : "Variance Hold"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Interactive Row List (Zero Overflow on 320px) */}
      <div className="space-y-3 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-2.5">
          {visibleRows.map((row) => {
            const isSelected = activeRow.poNumber === row.poNumber;
            const badgeStyle =
              row.status === "MATCHED"
                ? { bg: "#DCFCE7", fg: "#14532D", text: "3-WAY MATCHED" }
                : row.status === "VARIANCE_HOLD"
                ? { bg: "#FEE2E2", fg: "#7F1D1D", text: "VARIANCE HOLD" }
                : { bg: "#FEF3C7", fg: "#78350F", text: "AWAITING GR" };

            return (
              <button
                key={row.poNumber}
                type="button"
                onClick={() => setSelectedPo(row.poNumber)}
                className="w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderColor: isSelected ? "#2F6B9A" : "#D6E0EB",
                  boxShadow: isSelected ? "0 0 0 2px rgba(47, 107, 154, 0.22)" : "none",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold" style={{ color: "#17324D" }}>
                      {row.poNumber}
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: "#475569" }}>
                      {row.wbsCode}
                    </span>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
                    style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.fg }}
                  >
                    {badgeStyle.text}
                  </span>
                </div>

                <div className="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-4">
                  <div className="sm:col-span-2">
                    <p className="font-semibold" style={{ color: "#17324D" }}>
                      {row.item}
                    </p>
                    <p style={{ color: "#475569" }}>{row.vendor}</p>
                  </div>
                  <div className="font-mono">
                    <span className="block text-[11px]" style={{ color: "#475569" }}>
                      PO / GR Qty
                    </span>
                    <span className="font-semibold" style={{ color: "#17324D" }}>
                      {row.poQty} / {row.grQty}
                    </span>
                  </div>
                  <div className="font-mono sm:text-right">
                    <span className="block text-[11px]" style={{ color: "#475569" }}>
                      Invoice · RAB Delta
                    </span>
                    <span className="font-semibold" style={{ color: "#17324D" }}>
                      {row.invAmount}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected PO Inspection Drawer */}
        <div
          className="rounded-xl border p-4"
          style={{ backgroundColor: "#EBF0F5", borderColor: "#CBD5E1" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold uppercase" style={{ color: "#17324D" }}>
              Audit &amp; SoD Verification · {activeRow.poNumber}
            </span>
            <span className="font-mono text-xs font-bold" style={{ color: "#2F6B9A" }}>
              BOQ Delta: {activeRow.boqVariance}
            </span>
          </div>
          <p className="mt-1.5 font-mono text-xs leading-relaxed" style={{ color: "#2D3D4B" }}>
            {activeRow.sodNote}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BuildFlowProcessErdScreen() {
  const [diagram, setDiagram] = useState<"process" | "erd">("process");

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ backgroundColor: "#F4F7FA", borderColor: "#CBD5E1", color: "#17324D" }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
        style={{ backgroundColor: "#17324D", color: "#FFFFFF" }}
      >
        <span className="font-mono text-xs font-semibold">
          BUILDFLOW OFFICIAL ARCHITECTURE ARTIFACTS
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setDiagram("process")}
            className="min-h-8 cursor-pointer rounded px-3 py-1 font-mono text-[11px] font-semibold"
            style={{
              backgroundColor: diagram === "process" ? "#2F6B9A" : "#224364",
              color: "#FFFFFF",
            }}
          >
            6-Stage Business Process
          </button>
          <button
            type="button"
            onClick={() => setDiagram("erd")}
            className="min-h-8 cursor-pointer rounded px-3 py-1 font-mono text-[11px] font-semibold"
            style={{
              backgroundColor: diagram === "erd" ? "#2F6B9A" : "#224364",
              color: "#FFFFFF",
            }}
          >
            Conceptual Domain ERD
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div
          className="overflow-hidden rounded-xl border bg-white p-2"
          style={{ borderColor: "#D6E0EB" }}
        >
          {diagram === "process" ? (
            <Image
              src="/images/case-studies/buildflow-process.webp"
              alt="BuildFlow Construction ERP 6-stage business lifecycle diagram from Acquire and Plan through Procure, Execute, Control, and Close"
              width={1200}
              height={680}
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
              className="h-auto w-full object-contain"
            />
          ) : (
            <Image
              src="/images/case-studies/buildflow-erd.webp"
              alt="BuildFlow Construction ERP PostgreSQL 16 multi-tenant conceptual Entity Relationship Diagram"
              width={1200}
              height={760}
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 86vw, 1140px"
              className="h-auto w-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}


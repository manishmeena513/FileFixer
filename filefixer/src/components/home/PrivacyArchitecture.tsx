"use client";

import React from "react";
import Link from "next/link";
import { Lock, HardDrive, Shield, Cpu, Download, ArrowRight } from "lucide-react";

const STAGES = [
  {
    index: "01",
    title: "Local File Selection",
    detail: "Files open straight from your drive or camera roll via the browser File API.",
    icon: HardDrive,
  },
  {
    index: "02",
    title: "Tab Memory Sandbox",
    detail: "Data remains isolated in local browser RAM with zero server upload endpoints.",
    icon: Shield,
  },
  {
    index: "03",
    title: "On-Device Execution",
    detail: "HTML5 Canvas, Web Workers, and pdf-lib process bytes directly on your hardware.",
    icon: Cpu,
  },
  {
    index: "04",
    title: "Direct Save & Clean RAM",
    detail: "Output saves locally via Blob URLs; history logs only filenames & byte stats in IndexedDB.",
    icon: Download,
  },
];

export function PrivacyArchitecture() {
  return (
    <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--card))] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-[hsl(var(--border))]">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LOCAL-FIRST ARCHITECTURE</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
              How FileFixer Keeps Files on Your Device
            </h2>
            <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
              Every tool runs client-side inside your browser tab. Optional history saves only metadata counters (filenames, sizes, timestamps) locally in IndexedDB — never raw file binaries.
            </p>
          </div>
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0 touch-manipulation"
          >
            <span>Inspect Privacy Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 4-Stage Schematic Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.index}
                className="flex flex-col justify-between rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--primary))]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[hsl(var(--muted-foreground))] tabular-nums">
                      [{stage.index}]
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-[hsl(var(--foreground))]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

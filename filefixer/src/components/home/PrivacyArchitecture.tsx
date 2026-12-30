"use client";

import React from "react";
import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";

const STAGES = [
  {
    index: "01",
    title: "Local File Selection",
    detail: "Files open straight from your drive or camera roll via the browser File API.",
  },
  {
    index: "02",
    title: "Tab Memory Sandbox",
    detail: "Data remains isolated in local browser RAM with zero server upload endpoints.",
  },
  {
    index: "03",
    title: "On-Device Execution",
    detail: "HTML5 Canvas, Web Workers, and pdf-lib process bytes directly on your hardware.",
  },
  {
    index: "04",
    title: "Direct Save & Clean RAM",
    detail: "Output saves locally via Blob URLs; history logs only filenames and byte stats in IndexedDB.",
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
              Every tool runs client-side inside your browser tab. Optional history saves only metadata counters (filenames, sizes, timestamps) locally in IndexedDB, never raw file binaries.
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

        {/* Connected 4-Stage Pipeline Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--border))] overflow-hidden">
          {STAGES.map((stage) => (
            <div
              key={stage.index}
              className="flex flex-col justify-between bg-[hsl(var(--background))] p-5 sm:p-6"
            >
              <div>
                <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[hsl(var(--primary))] tabular-nums mb-2.5">
                  Stage {stage.index}
                </span>
                <h3 className="font-display text-sm sm:text-base font-bold text-[hsl(var(--foreground))]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { FileImage, FileText, Layers } from "lucide-react";

const CAPABILITIES = [
  {
    icon: FileImage,
    title: "Image Processing",
    summary:
      "JPG, PNG, WebP, and SVG support. Execute multi-pass size targeting, lossless or quality compression, exact dimension resizing, format conversions, crop/rotation, and EXIF/GPS inspection.",
    tags: ["JPG", "PNG", "WEBP", "SVG", "EXIF"],
  },
  {
    icon: FileText,
    title: "PDF Manipulation",
    summary:
      "Client-side PDF parsing and assembly via pdf-lib and pdfjs-dist. Merge documents, extract page ranges, reorder or rotate individual sheets, convert photo scans to PDF, and optimize streams.",
    tags: ["MERGE", "SPLIT", "REORDER", "ROTATE", "STREAMS"],
  },
  {
    icon: Layers,
    title: "Batch & Pipelines",
    summary:
      "Chain Resize, Convert, Compress, Strip Metadata, and Sequence Rename across folders into a single ZIP bundle.",
    tags: ["BATCH", "WORKFLOWS", "RENAME", "ZIP"],
  },
];

export function SupportedFormats() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-6 pb-4 border-b border-[hsl(var(--border))]">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
          Supported Formats &amp; Engines
        </h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Open web standards backed by client-side processing libraries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[hsl(var(--border))] rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <div key={cap.title} className="p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-[hsl(var(--foreground))]">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed text-pretty">
                  {cap.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {cap.tags.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-2 py-0.5 text-xs font-mono font-medium text-[hsl(var(--secondary-foreground))]"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

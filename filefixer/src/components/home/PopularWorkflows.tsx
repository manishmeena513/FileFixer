"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  ShoppingBag,
  FileText,
  Receipt,
  ShieldAlert,
  Hash,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getFormatBadgeClasses } from "@/components/tools/ToolCard";
import { cn } from "@/lib/utils";

interface WorkflowDef {
  id: string;
  category: string;
  icon: React.ElementType;
  title: string;
  description: string;
  steps: string[];
  formats: string[];
  route: string;
}

const WORKFLOWS: WorkflowDef[] = [
  {
    id: "passport-prep",
    category: "Images",
    icon: Camera,
    title: "Prepare a passport or portal photo",
    description:
      "Crop exact proportions, scale dimensions cleanly, strip camera metadata, and compress under strict KB portal limits.",
    steps: ["Crop Aspect", "Resize px", "Smart <200KB", "Strip EXIF"],
    formats: ["JPG", "PNG"],
    route: "/crop-image",
  },
  {
    id: "ecommerce-webp",
    category: "Batch",
    icon: ShoppingBag,
    title: "Optimize a collection of product images",
    description:
      "Resize catalog photography together, convert to lightweight WebP, compress quality, and package into one ZIP archive.",
    steps: ["Bulk Resize", "Convert WebP", "Compress", "ZIP Export"],
    formats: ["JPG", "PNG", "WebP"],
    route: "/batch",
  },
  {
    id: "doc-merge-sign",
    category: "PDF",
    icon: FileText,
    title: "Combine and reorder PDF documents",
    description:
      "Merge multi-part contracts, rotate scanned attachments upright, delete cover clutter, and compact output streams.",
    steps: ["Merge PDFs", "Reorder & Rotate", "Compact Streams"],
    formats: ["PDF"],
    route: "/pdf-merge",
  },
  {
    id: "receipts-to-pdf",
    category: "PDF",
    icon: Receipt,
    title: "Compile scans & receipts into an A4 PDF",
    description:
      "Arrange photo receipts or camera scans in reading order and export a clean paginated PDF formatted for A4 or Letter.",
    steps: ["Select Scans", "Order Queue", "A4 Fit", "Export PDF"],
    formats: ["JPG", "PNG"],
    route: "/images-to-pdf",
  },
  {
    id: "privacy-sanitizer",
    category: "Privacy",
    icon: ShieldAlert,
    title: "Audit and scrub hidden metadata",
    description:
      "Inspect embedded EXIF camera tags, GPS coordinates, and PDF author dictionaries, then export a sanitized file.",
    steps: ["Inspect Headers", "Scrub GPS/EXIF", "Clean Export"],
    formats: ["JPG", "PNG", "PDF"],
    route: "/privacy-cleaner",
  },
  {
    id: "bulk-resequence",
    category: "Batch",
    icon: Hash,
    title: "Standardize filenames in bulk",
    description:
      "Apply numbered templates, prefixes, or pattern replacements across dozens of files with live collision-safe preview.",
    steps: ["Queue Files", "Apply Pattern", "Preview", "Download ZIP"],
    formats: ["All files"],
    route: "/batch-rename",
  },
];

export function PopularWorkflows() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-6 pb-4 border-b border-[hsl(var(--border))] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
            Common Local Workflows
          </h2>
          <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
            Real multi-step sequences backed directly by FileFixer engines.
          </p>
        </div>
        <Link
          href="/workflows"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary))] hover:underline touch-manipulation"
        >
          <span>Open Custom Workflow Builder</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* 2-Column Structured Ledger Strips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {WORKFLOWS.map((wf, idx) => {
          const Icon = wf.icon;
          return (
            <div
              key={wf.id}
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                        0{idx + 1} · {wf.category}
                      </span>
                      <h3 className="font-display text-base font-semibold text-[hsl(var(--foreground))] leading-snug">
                        {wf.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 shrink-0">
                    {wf.formats.map((fmt) => (
                      <span
                        key={fmt}
                        className={cn(
                          "inline-flex items-center rounded-[var(--radius-sm)] border px-1.5 py-0.5 text-xs font-mono font-medium",
                          getFormatBadgeClasses(fmt)
                        )}
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {wf.description}
                </p>

                {/* Sequential Rail */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-xs">
                  {wf.steps.map((step, stepIdx) => (
                    <React.Fragment key={step}>
                      <span className="rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-2 py-0.5 text-[hsl(var(--foreground))]">
                        {step}
                      </span>
                      {stepIdx < wf.steps.length - 1 && (
                        <span className="text-[hsl(var(--muted-foreground))]" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[hsl(var(--border))] flex items-center justify-end">
                <Link href={wf.route} className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full sm:w-auto min-h-[44px] justify-between sm:justify-center px-4 text-xs font-semibold hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] touch-manipulation"
                  >
                    <span>Open Workflow</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

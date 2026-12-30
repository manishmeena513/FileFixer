"use client";

import React from "react";
import Link from "next/link";
import {
  Minimize2,
  Maximize2,
  RefreshCw,
  FilePlus,
  Scissors,
  Layers,
  Shield,
  Mail,
  Globe,
  Gauge,
  ArrowRight,
} from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { TabularNum } from "@/components/ui/TabularNum";

const SMART_QUICK_ACTIONS = [
  {
    label: "Compress Image",
    sub: "Shrink JPG, PNG & WebP",
    href: "/compress-image",
    icon: Minimize2,
  },
  {
    label: "Convert Format",
    sub: "JPG, PNG, WebP",
    href: "/convert-image",
    icon: RefreshCw,
  },
  {
    label: "Resize Pixels",
    sub: "Exact dims or % scale",
    href: "/resize-image",
    icon: Maximize2,
  },
  {
    label: "Merge PDF",
    sub: "Combine ordered PDFs",
    href: "/pdf-merge",
    icon: FilePlus,
  },
  {
    label: "Split PDF",
    sub: "Extract custom ranges",
    href: "/pdf-split",
    icon: Scissors,
  },
  {
    label: "Organize Pages",
    sub: "Visual PDF page grid",
    href: "/pdf-workspace",
    icon: Layers,
  },
  {
    label: "Clean Metadata",
    sub: "Strip EXIF & GPS coords",
    href: "/image-metadata",
    icon: Shield,
  },
  {
    label: "Email Attachment",
    sub: "Fit attachment limits",
    href: "/smart-compress",
    icon: Mail,
  },
  {
    label: "Web Optimization",
    sub: "Batch pipeline + ZIP",
    href: "/batch",
    icon: Globe,
  },
  {
    label: "Under Exact MB",
    sub: "Target portal KB / MB",
    href: "/smart-compress",
    icon: Gauge,
  },
];

export function QuickActionGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
            What do you need to run?
          </h2>
          <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
            Direct shortcuts into common file tasks.
          </p>
        </div>
        <Link
          href="/tools"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary))] hover:underline cursor-pointer touch-manipulation"
        >
          <span>
            Browse all <TabularNum value={TOOLS.length} className="font-bold font-mono" /> tools
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Hairline-divided compact instrument launch matrix (zero double borders) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-px border border-[hsl(var(--border))] rounded-[var(--radius-lg)] overflow-hidden bg-[hsl(var(--border))]">
        {SMART_QUICK_ACTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center gap-3 bg-[hsl(var(--card))] p-3.5 sm:p-4 min-h-[56px] hover:bg-[hsl(var(--secondary))] transition-colors cursor-pointer touch-manipulation"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--primary))] transition-colors group-hover:border-[hsl(var(--primary)/0.6)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] truncate">
                  {item.label}
                </p>
                <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">
                  {item.sub}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

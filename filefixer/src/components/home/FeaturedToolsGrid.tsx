"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Layers,
  Minimize2,
  FilePlus,
  Scissors,
  FileCheck,
  Maximize2,
  RefreshCw,
  ArrowRight,
  FileImage,
  FileText,
  Shield,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOLS } from "@/lib/tools";
import { TabularNum } from "@/components/ui/TabularNum";

const WORKSTATIONS = [
  {
    title: "Image Studio",
    desc: "Crop aspect presets, rotate, adjust exposure/filters, resize pixels, and export WebP/PNG/JPG with live before/after comparison.",
    href: "/image-studio",
    icon: FileImage,
    tag: "Canvas Editor",
  },
  {
    title: "PDF Studio",
    desc: "Visual document page grid to reorder sheets, rotate pages 90°, duplicate, remove unwanted pages, and save clean PDFs.",
    href: "/pdf-studio",
    icon: FileText,
    tag: "Page Organizer",
  },
  {
    title: "Privacy Cleaner",
    desc: "Audit and eliminate GPS location coordinates, camera EXIF serials, and PDF author dictionaries directly in browser memory.",
    href: "/privacy-cleaner",
    icon: Shield,
    tag: "Zero-Leak Audit",
  },
];

const EVERYDAY_UTILITIES = [
  {
    title: "Smart 'Under X MB'",
    desc: "Multi-pass size targeter for strict <200 KB, <1 MB, or custom limits.",
    href: "/smart-compress",
    icon: Sparkles,
    badge: "Target MB",
  },
  {
    title: "Compress Image",
    desc: "Reduce JPG, PNG, and WebP file weight with before/after slider preview.",
    href: "/compress-image",
    icon: Minimize2,
    badge: "Canvas",
  },
  {
    title: "Resize Image",
    desc: "Exact width & height scaling with aspect ratio lock and standard presets.",
    href: "/resize-image",
    icon: Maximize2,
    badge: "Presets",
  },
  {
    title: "Convert Image",
    desc: "Batch convert between WebP, PNG, and JPG with transparency matte fill.",
    href: "/convert-image",
    icon: RefreshCw,
    badge: "Formats",
  },
  {
    title: "Merge PDFs",
    desc: "Combine multiple PDF documents in custom order inside browser memory.",
    href: "/pdf-merge",
    icon: FilePlus,
    badge: "Merge",
  },
  {
    title: "Split & Extract PDF",
    desc: "Extract custom page intervals or split every page into separate PDFs.",
    href: "/pdf-split",
    icon: Scissors,
    badge: "Ranges",
  },
  {
    title: "Batch Multi-Pipeline",
    desc: "Run Resize -> Convert -> Compress -> Rename -> ZIP on dozens of images.",
    href: "/batch",
    icon: Layers,
    badge: "Batch",
  },
  {
    title: "Universal Inspector",
    desc: "Read file MIME headers, dimensions, EXIF tags, and PDF dictionaries.",
    href: "/inspect",
    icon: FileCheck,
    badge: "Inspector",
  },
];

export function FeaturedToolsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[hsl(var(--border))]">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
            Dedicated Studios &amp; Everyday Tools
          </h2>
          <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
            Single-purpose fast utilities alongside multi-operation browser studios.
          </p>
        </div>
        <Link
          href="/tools"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary))] hover:underline touch-manipulation"
        >
          <span>
            Explore Full Directory (<TabularNum value={TOOLS.length} className="font-mono" />)
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Primary Studios Row (3 Featured Workstations) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {WORKSTATIONS.map((ws) => {
          const Icon = ws.icon;
          return (
            <Link
              key={ws.title}
              href={ws.href}
              className="interactive-card group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 hover:border-[hsl(var(--primary)/0.65)] min-h-[44px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--primary)/0.35)] bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="accent" className="font-mono text-xs uppercase">
                    {ws.tag}
                  </Badge>
                </div>
                <h3 className="font-display text-lg font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                  {ws.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {ws.desc}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[hsl(var(--border))] flex items-center justify-between text-xs font-semibold text-[hsl(var(--primary))]">
                <span>Open Studio</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Focused Utility Directory Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {EVERYDAY_UTILITIES.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.title}
              href={tool.href}
              className="interactive-card group flex flex-col justify-between rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 hover:border-[hsl(var(--primary)/0.55)] min-h-[44px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-2">
                  {tool.desc}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Directory Footer Banner */}
      <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-base sm:text-lg font-bold text-[hsl(var(--foreground))]">
            Every FileFixer utility in one index
          </h3>
          <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
            Filter all <TabularNum value={TOOLS.length} className="font-mono font-semibold text-[hsl(var(--foreground))]" /> tools by file format or operation type.
          </p>
        </div>
        <Link href="/tools" className="shrink-0">
          <Button size="md" variant="secondary" className="w-full sm:w-auto min-h-[44px] font-semibold">
            <span>View All <TabularNum value={TOOLS.length} className="font-mono" /> Tools</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    </section>
  );
}

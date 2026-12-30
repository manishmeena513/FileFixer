"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOLS } from "@/lib/tools";
import { TabularNum } from "@/components/ui/TabularNum";

const EVERYDAY_UTILITIES = [
  {
    code: "01",
    title: "Smart 'Under X MB'",
    desc: "Multi-pass size targeter for strict <200 KB, <1 MB, or custom limits.",
    href: "/smart-compress",
    badge: "Target MB",
  },
  {
    code: "02",
    title: "Compress Image",
    desc: "Reduce JPG, PNG, and WebP file weight with before/after slider preview.",
    href: "/compress-image",
    badge: "Canvas",
  },
  {
    code: "03",
    title: "Resize Image",
    desc: "Exact width and height scaling with aspect ratio lock and standard presets.",
    href: "/resize-image",
    badge: "Presets",
  },
  {
    code: "04",
    title: "Convert Image",
    desc: "Batch convert between WebP, PNG, and JPG with transparency matte fill.",
    href: "/convert-image",
    badge: "Formats",
  },
  {
    code: "05",
    title: "Merge PDFs",
    desc: "Combine multiple PDF documents in custom order inside browser memory.",
    href: "/pdf-merge",
    badge: "Merge",
  },
  {
    code: "06",
    title: "Split & Extract PDF",
    desc: "Extract custom page intervals or split every page into separate PDFs.",
    href: "/pdf-split",
    badge: "Ranges",
  },
  {
    code: "07",
    title: "Batch Multi-Pipeline",
    desc: "Chain Resize, Convert, Compress, and Rename across dozens of images into a ZIP.",
    href: "/batch",
    badge: "Batch",
  },
  {
    code: "08",
    title: "Universal Inspector",
    desc: "Read file MIME signatures, pixel dimensions, EXIF tags, and PDF dictionaries.",
    href: "/inspect",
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
            Interactive multi-operation browser studios paired with direct single-task utilities.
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

      {/* Primary Studio Specimens — Real Rendered Interface Captures */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Specimen 1: Image Compression & Studio */}
        <article className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent" className="font-mono text-xs uppercase whitespace-nowrap shrink-0">
                    Canvas Engine
                  </Badge>
                  <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
                    /compress-image · /image-studio
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[hsl(var(--foreground))]">
                  Image Studio &amp; Compression Bench
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
              Inspect before/after output side-by-side, target exact portal byte ceilings, crop aspect ratios, rotate cleanly, and export JPG, PNG, or WebP in tab memory.
            </p>

            {/* Real Screenshot Specimen */}
            <div className="aspect-[16/10] rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] overflow-hidden">
              <Image
                src="/previews/compress-compare-light.png"
                alt="FileFixer Compress Image workspace showing a before-and-after visual slider and byte savings metrics in light mode"
                width={1200}
                height={680}
                unoptimized
                loading="eager"
                className="block dark:hidden w-full h-full object-cover object-top"
              />
              <Image
                src="/previews/compress-compare-dark.png"
                alt="FileFixer Compress Image workspace showing a before-and-after visual slider and byte savings metrics in dark mode"
                width={1200}
                height={680}
                unoptimized
                loading="eager"
                className="hidden dark:block w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="px-5 sm:px-6 py-3.5 border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/compress-image"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary))] hover:underline touch-manipulation"
            >
              <span>Open Image Compressor</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/image-studio"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation"
            >
              <span>Open Full Image Studio</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Specimen 2: PDF Visual Page Workspace */}
        <article className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent" className="font-mono text-xs uppercase whitespace-nowrap shrink-0">
                    pdf-lib &amp; pdfjs-dist
                  </Badge>
                  <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
                    /pdf-workspace · /pdf-studio
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[hsl(var(--foreground))]">
                  PDF Visual Page Workspace
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
              Reorder sheets across contracts, rotate sideways scans 90°, duplicate or drop unwanted pages, merge multi-part PDFs, and compact output streams directly on your device.
            </p>

            {/* Real Screenshot Specimen */}
            <div className="aspect-[16/10] rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] overflow-hidden">
              <Image
                src="/previews/pdf-workspace-light.png"
                alt="FileFixer PDF Visual Page Workspace showing 4 indexed pages with reorder, rotate, delete, and duplicate controls in light mode"
                width={1200}
                height={490}
                unoptimized
                loading="eager"
                className="block dark:hidden w-full h-full object-cover object-top"
              />
              <Image
                src="/previews/pdf-workspace-dark.png"
                alt="FileFixer PDF Visual Page Workspace showing 4 indexed pages with reorder, rotate, delete, and duplicate controls in dark mode"
                width={1200}
                height={490}
                unoptimized
                loading="eager"
                className="hidden dark:block w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="px-5 sm:px-6 py-3.5 border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/pdf-workspace"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary))] hover:underline touch-manipulation"
            >
              <span>Open PDF Page Workspace</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/pdf-studio"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation"
            >
              <span>Open PDF Studio</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>

      {/* Privacy Cleaner Strip */}
      <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
            <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Zero-Leak Audit · Metadata Sanitizer</span>
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-[hsl(var(--foreground))]">
            Privacy Cleaner &amp; Metadata Stripper
          </h3>
          <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
            Inspect hidden GPS coordinates, camera serial numbers, and PDF author dictionaries locally, then export clean sanitized files.
          </p>
        </div>
        <Link href="/privacy-cleaner" className="shrink-0">
          <Button variant="outline" className="w-full sm:w-auto min-h-[44px] font-semibold">
            <span>Open Privacy Cleaner</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>

      {/* Focused Utility Specification Ledger (No Boxed Icon-Card Grid) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-[hsl(var(--muted-foreground))]">
            Direct Single-Operation Utilities
          </h3>
          <span className="font-mono text-xs text-[hsl(var(--muted-foreground))] tabular-nums">
            <TabularNum value={EVERYDAY_UTILITIES.length} /> highlighted of <TabularNum value={TOOLS.length} />
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--border))] overflow-hidden">
          {EVERYDAY_UTILITIES.map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className="group flex items-center justify-between gap-4 bg-[hsl(var(--card))] p-4 sm:p-5 min-h-[68px] hover:bg-[hsl(var(--secondary))] transition-colors touch-manipulation"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[hsl(var(--muted-foreground))] tabular-nums">
                    {tool.code}
                  </span>
                  <h4 className="font-display text-sm font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                    {tool.title}
                  </h4>
                  <span className="rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-1.5 py-0.5 font-mono text-xs text-[hsl(var(--muted-foreground))] whitespace-nowrap">
                    {tool.badge}
                  </span>
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-2">
                  {tool.desc}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] transition-colors" aria-hidden="true" />
            </Link>
          ))}
        </div>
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

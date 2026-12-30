"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FolderKanban, ShieldCheck } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { TabularNum } from "@/components/ui/TabularNum";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <div className="space-y-6 text-left">
      {/* Main Headline */}
      <div className="space-y-4">
        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.4rem)] font-bold tracking-[-0.025em] leading-[1.06] text-[hsl(var(--foreground))]">
          Fix your files.
          <br />
          <span className="text-[hsl(var(--primary))]">Keep them private.</span>
        </h1>

        <p className="max-w-lg text-base text-[hsl(var(--muted-foreground))] leading-relaxed">
          Powerful file tools that run directly in your browser. Your files stay on your device.
        </p>
      </div>

      {/* Direct Navigation Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/tools">
          <Button size="lg" className="min-h-[44px] font-semibold">
            <span>
              Browse All <TabularNum value={TOOLS.length} className="font-mono" /> Tools
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
        <Link href="/workspace">
          <Button variant="outline" size="lg" className="min-h-[44px] font-medium">
            <FolderKanban className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
            <span>Open Workspace</span>
          </Button>
        </Link>
      </div>

      {/* Hardware / Execution Specification Index */}
      <dl className="border-t border-[hsl(var(--border))] divide-y divide-[hsl(var(--border))] text-xs">
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt className="font-mono uppercase tracking-wider text-xs text-[hsl(var(--muted-foreground))] shrink-0">
            Toolkit Catalog
          </dt>
          <dd className="font-mono font-semibold text-[hsl(var(--foreground))] tabular-nums text-right">
            <TabularNum value={TOOLS.length} /> local tools, 33 routes
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt className="font-mono uppercase tracking-wider text-xs text-[hsl(var(--muted-foreground))] shrink-0">
            Runtime Engines
          </dt>
          <dd className="font-mono font-medium text-[hsl(var(--foreground))] text-right">
            Canvas API, pdf-lib, Workers
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt className="font-mono uppercase tracking-wider text-xs text-[hsl(var(--muted-foreground))] shrink-0">
            Network Transfer
          </dt>
          <dd className="inline-flex items-center gap-1.5 font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>0 B uploaded</span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

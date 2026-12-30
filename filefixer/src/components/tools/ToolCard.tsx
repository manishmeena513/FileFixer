"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ToolItem } from "@/lib/tools";

interface ToolCardProps {
  tool: ToolItem;
  className?: string;
}

export function getFormatBadgeClasses(format: string): string {
  const f = format.toLowerCase();
  if (f === "pdf") {
    return "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300";
  }
  if (f === "jpg" || f === "jpeg") {
    return "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300";
  }
  if (f === "png") {
    return "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300";
  }
  if (f === "webp") {
    return "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300";
  }
  if (f === "images") {
    return "border-stone-300 bg-stone-100 text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300";
  }
  return "border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]";
}

export function ToolCard({ tool, className }: ToolCardProps) {
  const Icon = tool.icon;
  const destination = tool.slug || tool.href || "/";

  return (
    <Link
      href={destination}
      className={cn(
        "interactive-card group relative flex flex-col justify-between rounded-[var(--radius-lg)] border p-5 cursor-pointer min-h-[44px]",
        "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))]",
        "hover:border-[hsl(var(--primary)/0.65)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))]",
        className
      )}
      aria-label={`Open ${tool.name} - ${tool.description}`}
    >
      <div className="space-y-3">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--primary))] transition-colors group-hover:border-[hsl(var(--primary)/0.5)]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <Badge variant="outline" className="text-xs font-mono uppercase tracking-wider">
              {tool.category}
            </Badge>
            {tool.badge && (
              <Badge variant="accent" className="text-xs font-mono font-medium">
                {tool.badge}
              </Badge>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-base font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
          {tool.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-2">
          {tool.description}
        </p>

        {/* Supported Format Pills */}
        {tool.supportedFormats && tool.supportedFormats.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1" aria-label="Supported file formats">
            {tool.supportedFormats.map((fmt) => (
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
        )}
      </div>

      {/* Footer */}
      <div className="mt-5 pt-3 border-t border-[hsl(var(--border))] flex items-center justify-between gap-2 text-xs">
        <span className="text-xs font-mono text-[hsl(var(--muted-foreground))] truncate">
          {tool.featureIndicator || "In-Browser"}
        </span>

        <span className="inline-flex items-center gap-1 font-semibold text-[hsl(var(--primary))] shrink-0">
          <span>Open</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

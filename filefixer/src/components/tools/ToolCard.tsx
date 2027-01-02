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
  showCategoryBadge?: boolean;
  variant?: "card" | "row";
}

export function getFormatBadgeClasses(format: string): string {
  const f = format.toLowerCase();
  if (f === "pdf") {
    return "border-[var(--border-strong)] bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]";
  }
  return "border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]";
}

export function ToolCard({
  tool,
  className,
  showCategoryBadge = true,
  variant = "card",
}: ToolCardProps) {
  const Icon = tool.icon;
  const destination = tool.slug || tool.href || "/";
  const isFlagship = tool.id === "workspace";

  if (variant === "row") {
    return (
      <Link
        href={destination}
        aria-label={`Open ${tool.name} - ${tool.description}`}
        className={cn(
          "group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 min-h-[56px] bg-[hsl(var(--card))] hover:bg-[hsl(var(--secondary)/0.55)] transition-colors cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[hsl(var(--ring))]",
          className
        )}
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Icon
              className="h-4 w-4 shrink-0 text-[hsl(var(--primary))]"
              aria-hidden="true"
            />
            <h3 className="font-display text-sm sm:text-base font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
              {tool.name}
            </h3>
            {showCategoryBadge && (
              <Badge
                variant="outline"
                className="rounded-[var(--radius-frame)] text-xs font-mono uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                {tool.category}
              </Badge>
            )}
            {tool.badge && (
              <Badge
                variant={isFlagship ? "accent" : "secondary"}
                className="rounded-[var(--radius-frame)] text-xs font-mono font-medium whitespace-nowrap shrink-0"
              >
                {tool.badge}
              </Badge>
            )}
          </div>
          <p className="text-xs sm:text-[0.8125rem] text-[hsl(var(--muted-foreground))] leading-relaxed sm:pl-6 max-w-2xl">
            {tool.description}
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-3 sm:pl-4 shrink-0">
          {tool.supportedFormats && tool.supportedFormats.length > 0 && (
            <div
              className="flex flex-wrap items-center gap-1"
              aria-label="Supported file formats"
            >
              {tool.supportedFormats.map((fmt) => (
                <span
                  key={fmt}
                  className={cn(
                    "inline-flex items-center rounded-[var(--radius-frame)] border px-1.5 py-0.5 text-xs font-mono font-medium whitespace-nowrap",
                    getFormatBadgeClasses(fmt)
                  )}
                >
                  {fmt}
                </span>
              ))}
            </div>
          )}

          <span className="hidden xl:inline text-xs font-mono text-[hsl(var(--muted-foreground))] whitespace-nowrap">
            {tool.featureIndicator || "In-Browser"}
          </span>

          <span className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1 text-xs font-semibold text-[hsl(var(--primary))] whitespace-nowrap shrink-0">
            <span>Open</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    );
  }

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
      <div className="space-y-2.5">
        {/* Title Row */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2 min-w-0">
            <Icon
              className="mt-1 h-4 w-4 shrink-0 text-[hsl(var(--primary))]"
              aria-hidden="true"
            />
            <h3 className="font-display text-base font-bold leading-snug text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
              {tool.name}
            </h3>
          </div>

          {(showCategoryBadge || tool.badge) && (
            <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
              {showCategoryBadge && (
                <Badge
                  variant="outline"
                  className="rounded-[var(--radius-frame)] text-xs font-mono uppercase tracking-wider whitespace-nowrap"
                >
                  {tool.category}
                </Badge>
              )}
              {tool.badge && (
                <Badge
                  variant={isFlagship ? "accent" : "secondary"}
                  className="rounded-[var(--radius-frame)] text-xs font-mono font-medium whitespace-nowrap"
                >
                  {tool.badge}
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-xs sm:text-[0.8125rem] text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-2">
          {tool.description}
        </p>

        {/* Supported Format Chips */}
        {tool.supportedFormats && tool.supportedFormats.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-1.5 pt-1"
            aria-label="Supported file formats"
          >
            {tool.supportedFormats.map((fmt) => (
              <span
                key={fmt}
                className={cn(
                  "inline-flex items-center rounded-[var(--radius-frame)] border px-1.5 py-0.5 text-xs font-mono font-medium whitespace-nowrap",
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
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

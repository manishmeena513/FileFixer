"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, type LucideIcon } from "lucide-react";

interface ToolPageShellProps {
  icon: LucideIcon;
  iconColor?: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  formats?: string[];
  children: React.ReactNode;
}

/**
 * Calibrated instrument workbench header shell for every FileFixer tool route.
 */
export function ToolPageShell({
  icon: Icon,
  iconColor = "bg-[hsl(var(--secondary))] text-[hsl(var(--primary))] border-[hsl(var(--border))]",
  title,
  description,
  backHref = "/tools",
  backLabel = "All Tools",
  formats = [],
  children,
}: ToolPageShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 pb-24 sm:py-8 sm:pb-24 sm:px-6 lg:px-8">
      {/* Breadcrumb + Top Meta Rail */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[hsl(var(--border))]">
        <Link
          href={backHref}
          className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors group touch-manipulation"
        >
          <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[hsl(var(--muted-foreground))] uppercase tracking-wider">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
          On-Device Workbench
        </span>
      </div>

      {/* Tool Identity Header */}
      <div className="mb-8 flex flex-row items-start gap-3.5 sm:gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius)] border ${iconColor}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-[hsl(var(--foreground))]">
              {title}
            </h1>
            {formats.length > 0 && (
              <div className="flex flex-wrap gap-1" aria-label="Supported input formats">
                {formats.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-1.5 py-0.5 text-xs font-mono font-medium text-[hsl(var(--secondary-foreground))] uppercase tabular-nums"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            )}
          </div>
          <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>

      {/* Page Content */}
      {children}
    </div>
  );
}

interface ToolSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function ToolSection({
  title,
  description,
  children,
  className = "",
}: ToolSectionProps) {
  return (
    <section
      className={`rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[var(--glass-shadow)] p-5 sm:p-6 ${className}`}
    >
      {(title || description) && (
        <div className="mb-4 pb-3 border-b border-[hsl(var(--border-subtle,var(--border)))]">
          {title && (
            <h2 className="font-display text-sm font-semibold text-[hsl(var(--foreground))]">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

interface FieldRowProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: React.ReactNode;
}

export function FieldRow({ label, htmlFor, hint, children }: FieldRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
      <div className="sm:w-40 shrink-0">
        {htmlFor ? (
          <label
            htmlFor={htmlFor}
            className="text-xs font-medium text-[hsl(var(--foreground))] cursor-pointer"
          >
            {label}
          </label>
        ) : (
          <span className="text-xs font-medium text-[hsl(var(--foreground))]">
            {label}
          </span>
        )}
        {hint && (
          <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))] leading-tight">
            {hint}
          </p>
        )}
      </div>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

interface ProcessingStateProps {
  label?: string;
}

export function ProcessingState({
  label = "Processing…",
}: ProcessingStateProps) {
  return (
    <div className="flex items-center justify-center gap-3 py-8 text-[hsl(var(--muted-foreground))]" role="status" aria-live="polite">
      <div
        className="h-5 w-5 animate-spin rounded-full border-2 border-[hsl(var(--primary)/0.25)] border-t-[hsl(var(--primary))]"
        aria-hidden="true"
      />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

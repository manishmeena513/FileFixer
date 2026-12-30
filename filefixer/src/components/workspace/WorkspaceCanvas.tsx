"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  FileText,
  File as FileIcon,
  ArrowRight,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { cn, formatBytes } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DropZone } from "@/components/upload/DropZone";
import { CompareSlider } from "@/components/results/BeforeAfter";
import type { ManagedFile, OptimizationScore } from "@/types";
import { isImageManagedFile, isPdfManagedFile } from "./workspaceTypes";

type ImageViewMode = "split" | "output" | "original";

interface WorkspaceCanvasProps {
  activeFile: ManagedFile | null;
  activePreviewUrl: string | null;
  activeOutputUrl: string | null;
  score: OptimizationScore | null;
  canUndo: boolean;
  canRedo: boolean;
  isProcessing: boolean;
  activeProcessLabel: string | null;
  dropWarning: string | null;
  onDismissDropWarning: () => void;
  onLoadIncomingFiles: (files: File[]) => void;
  onUndo: () => void;
  onRedo: () => void;
  onRetryResetError: (fileId: string) => void;
}

export function WorkspaceCanvas({
  activeFile,
  activePreviewUrl,
  activeOutputUrl,
  score,
  canUndo,
  canRedo,
  isProcessing,
  activeProcessLabel,
  dropWarning,
  onDismissDropWarning,
  onLoadIncomingFiles,
  onUndo,
  onRedo,
  onRetryResetError,
}: WorkspaceCanvasProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [imageViewMode, setImageViewMode] = useState<ImageViewMode>("split");
  const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null);

  const isImg = isImageManagedFile(activeFile);
  const isPdf = isPdfManagedFile(activeFile);
  const showCompare = Boolean(isImg && activePreviewUrl && activeOutputUrl && imageViewMode === "split");
  const canZoom = Boolean(isImg && activePreviewUrl && !showCompare && failedPreviewUrl !== activePreviewUrl);

  const displayedImageUrl =
    imageViewMode === "output" && activeOutputUrl
      ? activeOutputUrl
      : activePreviewUrl;
  const previewUnavailable =
    Boolean(isImg && displayedImageUrl && failedPreviewUrl === displayedImageUrl);

  return (
    <section
      aria-label="Active File Inspection and Preview"
      className="flex-1 flex flex-col min-w-0 bg-[hsl(var(--background))] lg:h-full overflow-hidden"
    >
      {/* Top Toolbar */}
      <div className="px-3.5 sm:px-4 py-2.5 border-b border-[hsl(var(--border))] flex flex-wrap items-center justify-between gap-2.5 bg-[hsl(var(--surface-subtle))] min-w-0">
        {/* Selected File Identity */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {activeFile ? (
            <>
              <span
                className="text-xs font-semibold truncate text-[hsl(var(--foreground))]"
                title={activeFile.outputName || activeFile.name}
              >
                {activeFile.outputName || activeFile.name}
              </span>
              <Badge
                variant="outline"
                className="rounded-[var(--radius-frame)] text-xs font-mono shrink-0 whitespace-nowrap tabular-nums"
              >
                {formatBytes(activeFile.outputSize ?? activeFile.size)}
              </Badge>
              {activeFile.width && activeFile.height && (
                <Badge
                  variant="secondary"
                  className="rounded-[var(--radius-frame)] text-xs font-mono shrink-0 hidden sm:inline-flex whitespace-nowrap tabular-nums"
                >
                  {activeFile.outputWidth ?? activeFile.width}×
                  {activeFile.outputHeight ?? activeFile.height}
                </Badge>
              )}
            </>
          ) : (
            <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
              No active file selected
            </span>
          )}
        </div>

        {/* View Mode + Undo/Redo + Zoom */}
        <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
          {isImg && activePreviewUrl && activeOutputUrl && (
            <div
              role="group"
              aria-label="Image comparison mode"
              className="inline-flex items-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-0.5 mr-1"
            >
              {(
                [
                  { id: "split", label: "Split" },
                  { id: "output", label: "Processed" },
                  { id: "original", label: "Original" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setImageViewMode(m.id)}
                  aria-pressed={imageViewMode === m.id}
                  className={cn(
                    "min-h-[32px] px-2.5 rounded-[var(--radius-frame)] text-xs font-medium transition-colors cursor-pointer",
                    imageViewMode === m.id
                      ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-semibold"
                      : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo || isProcessing}
            title="Undo (Ctrl+Z)"
            aria-label="Undo last step"
            className="flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo || isProcessing}
            title="Redo (Ctrl+Shift+Z)"
            aria-label="Redo step"
            className="flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
          >
            <Redo2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="h-4 w-px bg-[hsl(var(--border))] mx-0.5 hidden sm:block" />

          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
            disabled={!canZoom || zoomLevel <= 0.5}
            aria-label="Zoom out preview"
            title="Zoom Out"
            className="flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel(1)}
            disabled={!canZoom}
            aria-label={`Reset preview zoom (${Math.round(zoomLevel * 100)}%)`}
            title="Reset to 100%"
            className="min-h-[44px] sm:min-h-[34px] px-2 rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-xs font-mono font-semibold tabular-nums text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] disabled:cursor-not-allowed cursor-pointer touch-manipulation"
          >
            {Math.round(zoomLevel * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
            disabled={!canZoom || zoomLevel >= 2.5}
            aria-label="Zoom in preview"
            title="Zoom In"
            className="flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Process / Error / Rejection Status Banners */}
      {(isProcessing || activeFile?.status === "error" || dropWarning) && (
        <div className="border-b border-[hsl(var(--border))] px-4 py-2.5 space-y-2 bg-[hsl(var(--surface-subtle))]">
          {isProcessing && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 text-xs font-medium text-[hsl(var(--foreground))]"
            >
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[hsl(var(--primary))]" aria-hidden="true" />
              <span>
                Running{" "}
                <strong className="font-mono">{activeProcessLabel || "operation"}</strong>{" "}
                locally in browser RAM…
              </span>
            </div>
          )}

          {activeFile?.status === "error" && activeFile.error && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[hsl(var(--destructive)/0.45)] bg-[hsl(var(--destructive)/0.08)] px-3 py-2 text-xs text-[hsl(var(--destructive))]"
            >
              <div className="flex items-start gap-2 min-w-0">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-medium break-words">
                  Processing error: {activeFile.error}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRetryResetError(activeFile.id)}
                className="min-h-[32px] rounded-[var(--radius-frame)] border border-[hsl(var(--destructive)/0.4)] bg-[hsl(var(--card))] px-2.5 text-xs font-semibold text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] cursor-pointer"
              >
                Dismiss Error
              </button>
            </div>
          )}

          {dropWarning && (
            <div
              role="alert"
              aria-live="polite"
              className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[hsl(var(--destructive)/0.45)] bg-[hsl(var(--destructive)/0.08)] px-3 py-2 text-xs font-medium text-[hsl(var(--destructive))]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-words">{dropWarning}</span>
              </div>
              <button
                type="button"
                onClick={onDismissDropWarning}
                aria-label="Dismiss unsupported file warning"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-frame)] hover:bg-[hsl(var(--destructive)/0.12)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Inspection Canvas */}
      <div className="flex-1 w-full min-w-0 overflow-auto p-4 sm:p-6 flex min-h-[260px] sm:min-h-[340px] lg:min-h-0 relative bg-[hsl(var(--secondary)/0.2)]">
        {activeFile ? (
          <div className="m-auto shrink-0 max-w-full flex items-center justify-center">
            {showCompare && activePreviewUrl && activeOutputUrl ? (
              <div className="w-full min-w-[260px] sm:min-w-[420px] max-w-xl">
                <CompareSlider
                  originalUrl={activePreviewUrl}
                  outputUrl={activeOutputUrl}
                  beforeLabel="Original"
                  afterLabel="Processed"
                />
              </div>
            ) : isImg && displayedImageUrl && previewUnavailable ? (
              <div className="w-full max-w-md rounded-[var(--radius-lg)] border border-[hsl(var(--destructive)/0.45)] bg-[hsl(var(--card))] p-6 sm:p-8 text-center space-y-2.5">
                <AlertCircle
                  className="h-8 w-8 mx-auto text-[hsl(var(--destructive))]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-sm font-bold text-[hsl(var(--foreground))]">
                  Image Preview Unavailable
                </h3>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed break-words">
                  The browser could not decode <span className="font-mono text-[hsl(var(--foreground))]">{activeFile.name}</span> into Canvas pixels. Remove this file or select a valid image.
                </p>
              </div>
            ) : isImg && displayedImageUrl ? (
              <div
                className="overflow-hidden rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
                style={
                  zoomLevel === 1
                    ? undefined
                    : {
                        width: `${Math.round(zoomLevel * 440)}px`,
                      }
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={displayedImageUrl}
                  alt={activeFile.outputName || activeFile.name}
                  onError={() => setFailedPreviewUrl(displayedImageUrl)}
                  className={cn(
                    "block h-auto object-contain",
                    zoomLevel === 1
                      ? "max-h-[42dvh] lg:max-h-[54dvh] max-w-full w-auto"
                      : "w-full"
                  )}
                />
              </div>
            ) : isPdf ? (
              <div className="w-full max-w-md rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8 text-center space-y-4">
                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-[var(--radius)] border border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                    PDF Document Specimen
                  </p>
                  <h3 className="font-display text-base font-bold text-[hsl(var(--foreground))] break-words">
                    {activeFile.outputName || activeFile.name}
                  </h3>
                  <p className="text-xs font-mono text-[hsl(var(--muted-foreground))] tabular-nums">
                    {formatBytes(activeFile.outputSize ?? activeFile.size)} · Run PDF compression in right dock
                  </p>
                </div>

                <div className="pt-2 border-t border-[hsl(var(--border))] grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Link
                    href="/pdf-workspace"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "min-h-[40px] justify-between",
                    })}
                  >
                    <span>Page Workspace</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pdf-split"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "min-h-[40px] justify-between",
                    })}
                  >
                    <span>Split Pages</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pdf-merge"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "min-h-[40px] justify-between",
                    })}
                  >
                    <span>Merge PDFs</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pdf-studio"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "min-h-[40px] justify-between",
                    })}
                  >
                    <span>PDF Studio</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-center p-8 space-y-2 max-w-sm">
                <FileIcon
                  className="h-10 w-10 mx-auto text-[hsl(var(--muted-foreground))]"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold break-words">{activeFile.name}</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))] font-mono tabular-nums">
                  {formatBytes(activeFile.size)}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="m-auto w-full max-w-2xl">
            <DropZone
              accept={["image/*", ".pdf", "application/pdf"]}
              onFiles={onLoadIncomingFiles}
              title="Drop images or PDFs into Workspace"
              description="Load photos or PDFs into browser memory to inspect, compress, resize, convert, strip metadata, or continue into dedicated studios."
              formats={["JPG", "PNG", "WEBP", "PDF", "SVG"]}
              browseHref="/tools"
              browseLabel="Browse All Tools"
              className="bg-[hsl(var(--card))] py-10 sm:py-12"
            />
          </div>
        )}
      </div>

      {/* Live Telemetry / Score Bar */}
      {score && activeFile && (
        <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] px-4 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-8 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono font-bold text-xs tabular-nums">
                {score.overall}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[hsl(var(--foreground))]">
                    File Readiness: {score.rating}
                  </span>
                  <span className="text-xs text-[hsl(var(--muted-foreground))] font-mono tabular-nums">
                    ({score.overall}/100)
                  </span>
                </div>
                {score.suggestions[0] && (
                  <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">
                    {score.suggestions[0]}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono shrink-0">
              <span className="px-2 py-0.5 rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] tabular-nums">
                Size {score.breakdown.size}/35
              </span>
              <span className="px-2 py-0.5 rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] tabular-nums">
                Format {score.breakdown.format}/25
              </span>
              <span className="px-2 py-0.5 rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] tabular-nums">
                Privacy {score.breakdown.privacy}/20
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

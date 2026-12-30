"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  Image as ImageIcon,
} from "lucide-react";
import { cn, formatBytes, calcSavings } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { ManagedFile } from "@/types";

export interface FileCardProps {
  file: ManagedFile;
  onRemove?: (id: string) => void;
  showOutput?: boolean;
}

export function FileCard({ file, onRemove, showOutput = true }: FileCardProps) {
  const ext = file.name.split(".").pop()?.toUpperCase() ?? "FILE";
  const isImage = file.type.startsWith("image/");
  const [localThumb, setLocalThumb] = useState<string | null>(null);
  const [thumbFailedFor, setThumbFailedFor] = useState<string | null>(null);

  useEffect(() => {
    if (file.thumbnailUrl || !isImage) return;
    let revoked = false;
    const url = URL.createObjectURL(file.file);
    queueMicrotask(() => {
      if (!revoked) setLocalThumb(url);
    });
    return () => {
      revoked = true;
      URL.revokeObjectURL(url);
    };
  }, [file.file, file.thumbnailUrl, isImage]);

  const thumbSrc =
    (file.thumbnailUrl || localThumb) &&
    thumbFailedFor !== (file.thumbnailUrl || localThumb)
      ? file.thumbnailUrl || localThumb
      : null;

  const statusIcon = {
    idle: null,
    pending: (
      <Loader2 className="h-4 w-4 animate-spin text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
    ),
    processing: (
      <Loader2 className="h-4 w-4 animate-spin text-[hsl(var(--primary))]" aria-hidden="true" />
    ),
    done: <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />,
    error: <AlertCircle className="h-4 w-4 text-[hsl(var(--destructive))]" aria-hidden="true" />,
  }[file.status];

  const statusLabel = {
    idle: null,
    pending: "Queued",
    processing: "Processing…",
    done: "Ready",
    error: "Failed",
  }[file.status];

  const hasSavings =
    showOutput &&
    file.status === "done" &&
    file.outputSize !== undefined &&
    file.outputSize < file.size;

  return (
    <div
      className={cn(
        "relative flex items-center gap-3 rounded-[var(--radius)] border p-3 transition-colors",
        "border-[hsl(var(--border))] bg-[hsl(var(--card))]",
        file.status === "processing" &&
          "border-[hsl(var(--primary)/0.6)] bg-[hsl(var(--primary)/0.05)]",
        file.status === "done" && "border-emerald-600/35",
        file.status === "error" &&
          "border-[hsl(var(--destructive)/0.7)] bg-[hsl(var(--destructive)/0.04)]"
      )}
    >
      {/* Thumbnail or File Glyph */}
      <div className="shrink-0">
        {thumbSrc && isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbSrc}
            alt={file.name}
            onError={() => setThumbFailedFor(thumbSrc)}
            className="h-11 w-11 rounded-[var(--radius-sm)] object-cover border border-[hsl(var(--border))]"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
            {isImage ? (
              <ImageIcon className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
            ) : (
              <FileText className="h-4 w-4 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
            )}
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="min-w-0 flex-1">
        <p
          className="truncate text-sm font-medium text-[hsl(var(--foreground))]"
          title={file.name}
        >
          {file.name}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <Badge variant="outline" className="rounded-[var(--radius-frame)] text-xs font-mono px-1.5 py-0 whitespace-nowrap shrink-0">
            {ext}
          </Badge>
          <span className="text-xs text-[hsl(var(--muted-foreground))] font-mono tabular-nums whitespace-nowrap">
            {formatBytes(file.size)}
          </span>
          {file.width && file.height && (
            <span className="text-xs text-[hsl(var(--muted-foreground))] font-mono tabular-nums whitespace-nowrap">
              · {file.width}×{file.height}
            </span>
          )}
          {showOutput && file.outputSize !== undefined && file.status === "done" && (
            <>
              <span className="text-xs text-[hsl(var(--muted-foreground))]">→</span>
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums whitespace-nowrap">
                {formatBytes(file.outputSize)}
              </span>
              {hasSavings && (
                <span className="rounded-[var(--radius-frame)] bg-emerald-500/12 border border-emerald-600/25 px-1.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums whitespace-nowrap shrink-0">
                  -{calcSavings(file.size, file.outputSize)}
                </span>
              )}
            </>
          )}
        </div>

        {file.status === "error" && file.error && (
          <p className="mt-1 text-xs font-medium text-[hsl(var(--destructive))] break-words">
            {file.error}
          </p>
        )}
      </div>

      {/* Status + Remove */}
      <div className="flex shrink-0 items-center gap-1.5">
        {statusIcon && (
          <div className="flex items-center gap-1.5 px-1">
            {statusIcon}
            {statusLabel && (
              <span
                className={cn(
                  "hidden sm:inline text-xs font-medium",
                  file.status === "done" && "text-emerald-700 dark:text-emerald-400",
                  file.status === "error" && "text-[hsl(var(--destructive))]",
                  (file.status === "processing" ||
                    file.status === "pending") &&
                    "text-[hsl(var(--muted-foreground))]"
                )}
              >
                {statusLabel}
              </span>
            )}
          </div>
        )}
        {onRemove && file.status !== "processing" && (
          <button
            type="button"
            onClick={() => onRemove(file.id)}
            className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] opacity-100 sm:opacity-75 transition-colors hover:bg-[hsl(var(--destructive)/0.1)] hover:text-[hsl(var(--destructive))] sm:group-hover:opacity-100 focus-visible:opacity-100 touch-manipulation cursor-pointer"
            aria-label={`Remove ${file.name}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

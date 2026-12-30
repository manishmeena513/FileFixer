"use client";

import React, { useState } from "react";
import {
  Download,
  CheckCircle2,
  Loader2,
  AlertCircle,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { formatBytes } from "@/lib/utils";
import { triggerDownload } from "@/lib/file-utils";

export function DownloadDock() {
  const {
    downloadQueue,
    removeDownload,
    clearDownloads,
    setDownloadCenterOpen,
    setLatestDeliveredFile,
  } = useFileStore();

  const [isMinimized, setIsMinimized] = useState(true);

  if (downloadQueue.length === 0) return null;

  const activeCount = downloadQueue.filter(
    (d) => d.status === "processing" || d.status === "downloading"
  ).length;

  return (
    <div
      aria-label="Floating Download Dock"
      className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm z-40 pointer-events-auto animate-dock-in"
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] shadow-lg">
        {/* Dock Header */}
        <div className="flex items-center justify-between border-b border-[var(--glass-border)] px-3 sm:px-4 py-2.5 bg-[var(--glass-surface)] gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]">
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="min-w-0 truncate">
              <span className="text-xs font-semibold text-[hsl(var(--foreground))] tabular-nums">
                Deliveries ({downloadQueue.length})
              </span>
              {activeCount > 0 && (
                <span className="ml-1.5 hidden sm:inline text-xs text-[hsl(var(--primary))] font-mono tabular-nums">
                  {activeCount} active
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setDownloadCenterOpen(true)}
              className="min-h-[44px] flex items-center text-xs font-medium text-[hsl(var(--primary))] hover:underline px-2 whitespace-nowrap touch-manipulation cursor-pointer"
            >
              View All
            </button>
            <button
              type="button"
              onClick={() => setIsMinimized(!isMinimized)}
              className="flex h-11 w-11 sm:h-8 sm:w-8 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors touch-manipulation cursor-pointer"
              aria-label={isMinimized ? "Expand dock" : "Minimize dock"}
            >
              {isMinimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={clearDownloads}
              className="flex h-11 w-11 sm:h-8 sm:w-8 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors touch-manipulation cursor-pointer"
              aria-label="Clear download dock"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stacked Items */}
        {!isMinimized && (
          <div className="max-h-40 sm:max-h-60 overflow-y-auto p-1.5 space-y-1">
            {downloadQueue.map((item) => {
              const isDone = item.status === "downloaded" || item.status === "ready";
              const isProcessing =
                item.status === "processing" ||
                item.status === "downloading" ||
                item.status === "preparing";
              const isError = item.status === "error";

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-[var(--radius)] border border-[var(--glass-border)] bg-[var(--glass-surface)] hover:border-[var(--glass-border-luminous)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="shrink-0">
                      {isProcessing && (
                        <Loader2 className="h-4 w-4 animate-spin text-[hsl(var(--primary))]" aria-hidden="true" />
                      )}
                      {isDone && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                      )}
                      {isError && (
                        <AlertCircle className="h-4 w-4 text-[hsl(var(--destructive))]" aria-hidden="true" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate text-[hsl(var(--foreground))]">
                        {item.fileName}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[hsl(var(--muted-foreground))] tabular-nums font-mono">
                        <span className="tabular-nums font-mono">
                          {formatBytes(item.outputSize || item.originalSize)}
                        </span>
                        {item.savingsPct !== undefined && item.savingsPct > 0 && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums font-mono">
                            (-{item.savingsPct.toFixed(0)}%)
                          </span>
                        )}
                        <span className="capitalize font-sans">{item.status}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {item.blob && (
                      <button
                        type="button"
                        onClick={() => {
                          triggerDownload(item.blob!, item.fileName);
                          setLatestDeliveredFile(item);
                        }}
                        title="Re-download file"
                        aria-label={`Re-download ${item.fileName}`}
                        className="flex h-11 w-11 sm:h-8 sm:w-8 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeDownload(item.id)}
                      className="flex h-11 w-11 sm:h-8 sm:w-8 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation cursor-pointer"
                      aria-label="Dismiss item"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

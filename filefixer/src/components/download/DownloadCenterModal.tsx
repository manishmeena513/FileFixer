"use client";

import React, { useEffect, useRef } from "react";
import {
  Download,
  Archive,
  Trash2,
  X,
  FileCheck,
  CheckCircle2,
} from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { formatBytes } from "@/lib/utils";
import { triggerDownload } from "@/lib/file-utils";
import { downloadAsZip } from "@/lib/zip";
import { Button } from "@/components/ui/button";

export function DownloadCenterModal() {
  const {
    isDownloadCenterOpen,
    setDownloadCenterOpen,
    downloadQueue,
    clearDownloads,
    removeDownload,
    setLatestDeliveredFile,
  } = useFileStore();

  const modalContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isDownloadCenterOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      closeButtonRef.current?.focus();
      const timerId = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 30);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          setDownloadCenterOpen(false);
          return;
        }

        if (e.key === "Tab" && modalContainerRef.current) {
          const focusable = modalContainerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) {
            e.preventDefault();
            return;
          }

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === first || !modalContainerRef.current.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last || !modalContainerRef.current.contains(document.activeElement)) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => {
        clearTimeout(timerId);
        document.body.style.overflow = originalOverflow;
        window.removeEventListener("keydown", handleKeyDown);
        if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
          previousFocusRef.current.focus();
        }
      };
    }
  }, [isDownloadCenterOpen, setDownloadCenterOpen]);

  if (!isDownloadCenterOpen) return null;

  const validFiles = downloadQueue.filter((d) => d.blob);
  const totalOriginalSize = validFiles.reduce((acc, f) => acc + (f.originalSize || 0), 0);
  const totalOutputSize = validFiles.reduce((acc, f) => acc + (f.outputSize || 0), 0);
  const totalSaved = totalOriginalSize > totalOutputSize ? totalOriginalSize - totalOutputSize : 0;
  const totalSavedPct = totalOriginalSize > 0 ? (totalSaved / totalOriginalSize) * 100 : 0;

  const handleDownloadAllZip = async () => {
    if (validFiles.length === 0) return;
    await downloadAsZip(
      validFiles.map((f) => ({
        filename: f.fileName,
        blob: f.blob!,
      })),
      "filefixer-deliveries.zip"
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in"
      onClick={() => setDownloadCenterOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Download Center"
    >
      <div
        ref={modalContainerRef}
        className="w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] shadow-xl animate-scale-in flex flex-col max-h-[85dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--glass-border)] bg-[var(--glass-surface)] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]">
              <Download className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[hsl(var(--foreground))]">
                Session Download Center
              </h2>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                <span className="tabular-nums font-mono">{validFiles.length}</span> delivered files ready in browser memory
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setDownloadCenterOpen(false)}
            className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation cursor-pointer"
            aria-label="Close download center"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Aggregate Stats */}
        {validFiles.length > 0 && (
          <div className="grid grid-cols-3 gap-2 border-b border-[var(--glass-border)] bg-[var(--glass-surface)] p-4 text-center tabular-nums font-mono">
            <div className="space-y-0.5 min-w-0">
              <span className="text-xs font-semibold text-[hsl(var(--muted-foreground))] font-sans">
                Original
              </span>
              <p className="text-xs sm:text-sm font-bold tabular-nums font-mono text-[hsl(var(--foreground))]">
                {formatBytes(totalOriginalSize)}
              </p>
            </div>
            <div className="space-y-0.5 min-w-0 border-x border-[var(--glass-border)] px-1">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 font-sans">
                Final Size
              </span>
              <p className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums font-mono">
                {formatBytes(totalOutputSize)}
              </p>
            </div>
            <div className="space-y-0.5 min-w-0">
              <span className="text-xs font-semibold text-[hsl(var(--primary))] font-sans">
                Saved
              </span>
              <p className="text-xs sm:text-sm font-bold text-[hsl(var(--primary))] tabular-nums font-mono">
                {formatBytes(totalSaved)} ({totalSavedPct.toFixed(0)}%)
              </p>
            </div>
          </div>
        )}

        {/* File List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {validFiles.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <FileCheck className="h-10 w-10 mx-auto text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[hsl(var(--foreground))]">No delivered files yet</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))] max-w-xs mx-auto">
                Process images or PDFs in any tool or the File Workspace to manage ready downloads here.
              </p>
            </div>
          ) : (
            validFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between gap-3 p-3 rounded-[var(--radius)] border border-[var(--glass-border)] bg-[var(--glass-surface)] hover:border-[var(--glass-border-luminous)] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate text-[hsl(var(--foreground))]">
                    {file.fileName}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[hsl(var(--muted-foreground))] mt-0.5 tabular-nums font-mono">
                    <span className="tabular-nums font-mono">{formatBytes(file.outputSize)}</span>
                    {file.originalSize > file.outputSize && (
                      <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums font-mono">
                        from {formatBytes(file.originalSize)}
                      </span>
                    )}
                    <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-sans">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Ready
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {file.blob && (
                    <button
                      type="button"
                      onClick={() => {
                        triggerDownload(file.blob!, file.fileName);
                        setLatestDeliveredFile(file);
                      }}
                      className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-colors touch-manipulation cursor-pointer"
                      title="Download file"
                      aria-label={`Download ${file.fileName}`}
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeDownload(file.id)}
                    className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation cursor-pointer"
                    aria-label="Remove from list"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {validFiles.length > 0 && (
          <div className="border-t border-[var(--glass-border)] p-4 bg-[var(--glass-surface)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <Button
              onClick={handleDownloadAllZip}
              className="flex-1 min-h-[44px]"
            >
              <Archive className="h-4 w-4" aria-hidden="true" />
              Download All as ZIP ({validFiles.length})
            </Button>
            <Button
              variant="outline"
              onClick={clearDownloads}
              className="min-h-[44px] text-[hsl(var(--destructive))] hover:bg-[hsl(var(--destructive)/0.1)]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Clear
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import {
  Download,
  RefreshCw,
  X,
  HardDrive,
} from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { formatBytes } from "@/lib/utils";
import { triggerDownload } from "@/lib/file-utils";
import { Button } from "@/components/ui/button";

export function FileDeliveredModal() {
  const { latestDeliveredFile, setLatestDeliveredFile, promoteOutputToInput, files } =
    useFileStore();

  const modalContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isDeliveredOpen = Boolean(latestDeliveredFile);

  useEffect(() => {
    if (isDeliveredOpen) {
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
          setLatestDeliveredFile(null);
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
  }, [isDeliveredOpen, setLatestDeliveredFile]);

  if (!latestDeliveredFile) return null;

  const handleDownloadAgain = () => {
    if (latestDeliveredFile.blob) {
      triggerDownload(latestDeliveredFile.blob, latestDeliveredFile.fileName);
    }
  };

  const correspondingFile = files.find(
    (f) =>
      f.name === latestDeliveredFile.fileName ||
      f.outputName === latestDeliveredFile.fileName
  );

  const handleReuse = () => {
    if (correspondingFile) {
      promoteOutputToInput(correspondingFile.id);
    }
    setLatestDeliveredFile(null);
  };

  const savingsPct =
    latestDeliveredFile.savingsPct ??
    (latestDeliveredFile.originalSize && latestDeliveredFile.outputSize
      ? ((latestDeliveredFile.originalSize - latestDeliveredFile.outputSize) /
          latestDeliveredFile.originalSize) *
        100
      : undefined);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in"
      onClick={() => setLatestDeliveredFile(null)}
      role="dialog"
      aria-modal="true"
      aria-label="File Delivered"
    >
      <div
        ref={modalContainerRef}
        className="relative w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] p-6 sm:p-7 shadow-[var(--glass-shadow-elevated)] animate-scale-in text-center space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setLatestDeliveredFile(null)}
          className="absolute top-3.5 right-3.5 flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation cursor-pointer"
          aria-label="Close delivery modal"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[var(--radius-lg)] bg-emerald-500/12 border border-emerald-600/30 text-emerald-700 dark:text-emerald-400">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" className="animate-check-draw" />
          </svg>
        </div>

        <div className="space-y-1.5">
          <span className="inline-block text-[11px] font-mono font-semibold tracking-wider uppercase text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-600/30 px-2.5 py-0.5 rounded-[var(--radius-sm)]">
            FILE DELIVERED
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
            Saved directly to your device.
          </h2>
          <p className="text-xs text-[hsl(var(--muted-foreground))] max-w-xs mx-auto truncate font-mono">
            {latestDeliveredFile.fileName}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-[var(--radius)] border border-[var(--glass-border)] bg-[var(--glass-surface)] p-3 text-center tabular-nums font-mono">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase tracking-wider text-[hsl(var(--muted-foreground))] font-sans font-semibold">
              Original
            </span>
            <p className="text-xs font-bold text-[hsl(var(--foreground))] tabular-nums font-mono">
              {formatBytes(latestDeliveredFile.originalSize)}
            </p>
          </div>

          <div className="space-y-0.5 border-x border-[var(--glass-border)]">
            <span className="text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-sans font-semibold">
              Output
            </span>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums font-mono">
              {formatBytes(latestDeliveredFile.outputSize)}
            </p>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] uppercase tracking-wider text-[hsl(var(--primary))] font-sans font-semibold">
              Saved
            </span>
            <p className="text-xs font-bold text-[hsl(var(--primary))] tabular-nums font-mono">
              {savingsPct && savingsPct > 0 ? `-${savingsPct.toFixed(0)}%` : "Ready"}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
          <HardDrive className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>Processed in browser memory · Zero cloud upload</span>
        </div>

        <div className="space-y-2 pt-1">
          {latestDeliveredFile.blob && (
            <Button
              onClick={handleDownloadAgain}
              className="w-full min-h-[46px] font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Again
            </Button>
          )}

          {correspondingFile && (
            <Button
              variant="outline"
              onClick={handleReuse}
              className="w-full min-h-[44px]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Reuse Output in Another Tool
            </Button>
          )}

          <Button
            variant="ghost"
            onClick={() => setLatestDeliveredFile(null)}
            className="w-full min-h-[44px] text-xs text-[hsl(var(--muted-foreground))]"
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}

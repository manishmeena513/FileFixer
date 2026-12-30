"use client";

import React, { useEffect, useRef } from "react";
import { X, Heart } from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SupportPrompt() {
  const {
    isSupportPromptVisible,
    openSupportModal,
    dismissSupportPrompt,
    downloadQueue,
  } = useFileStore();

  const hasDownloads = downloadQueue.length > 0;
  const promptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSupportPromptVisible) {
        dismissSupportPrompt();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSupportPromptVisible, dismissSupportPrompt]);

  if (!isSupportPromptVisible) return null;

  return (
    <div
      ref={promptRef}
      role="region"
      aria-live="polite"
      aria-label="Voluntary support prompt"
      className={cn(
        "fixed left-4 right-4 sm:left-6 sm:right-auto sm:max-w-sm md:bottom-6 z-40 animate-slide-up pointer-events-auto transition-all duration-200",
        hasDownloads ? "bottom-80 sm:bottom-72 md:bottom-6" : "bottom-20 sm:bottom-20 md:bottom-6"
      )}
    >
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] p-4 sm:p-5 shadow-[var(--glass-shadow-elevated)]">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))] shrink-0">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-[hsl(var(--foreground))]">
              Support Independent Tools
            </h3>
          </div>
          <button
            type="button"
            onClick={dismissSupportPrompt}
            className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors shrink-0 touch-manipulation cursor-pointer"
            aria-label="Dismiss support prompt"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
          FileFixer runs completely free with zero ads, trackers, or uploads. Voluntary support helps maintain the toolkit.
        </p>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="accent"
            onClick={openSupportModal}
            className="flex-1 min-h-[44px] sm:min-h-[38px] font-semibold text-xs"
          >
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            Support FileFixer
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={dismissSupportPrompt}
            className="min-h-[44px] sm:min-h-[38px] text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
          >
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  );
}

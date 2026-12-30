"use client";

import React, { useCallback, useRef, useState } from "react";
import { cn, formatBytes, calcSavings } from "@/lib/utils";
import { ArrowRight, TrendingDown, CheckCircle2 } from "lucide-react";

interface BeforeAfterProps {
  originalSize: number;
  outputSize?: number;
  newSize?: number;
  originalUrl?: string;
  outputUrl?: string;
  originalDimensions?: string;
  outputDimensions?: string;
  newDimensions?: string;
  originalFormat?: string;
  outputFormat?: string;
  className?: string;
}

export function BeforeAfterStats({
  originalSize,
  outputSize,
  newSize,
  originalDimensions,
  outputDimensions,
  newDimensions,
  originalFormat,
  outputFormat,
  className,
}: Omit<BeforeAfterProps, "originalUrl" | "outputUrl">) {
  const actualOutputSize = outputSize ?? newSize ?? originalSize;
  const actualOutputDims = outputDimensions ?? newDimensions;
  const saved = originalSize - actualOutputSize;
  const pct = calcSavings(originalSize, actualOutputSize);
  const isGood = saved > 0;

  return (
    <div
      className={cn(
        "animate-slide-up rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[var(--glass-shadow)] p-4 sm:p-5",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        {/* Original */}
        <div className="flex-1 text-center min-w-0">
          <p className="text-[11px] font-mono font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
            Original
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-[hsl(var(--foreground))] font-mono tabular-nums">
            {formatBytes(originalSize)}
          </p>
          {(originalDimensions || originalFormat) && (
            <p className="mt-1 text-xs font-mono text-[hsl(var(--muted-foreground))] tabular-nums break-words">
              {[originalFormat?.toUpperCase(), originalDimensions]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>

        {/* Arrow + Badge */}
        <div className="flex flex-col items-center gap-1.5 px-2 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
            <ArrowRight className="h-4 w-4 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
          </div>
          {isGood && (
            <span className="flex items-center gap-1 rounded-[var(--radius-sm)] border border-emerald-600/30 bg-emerald-500/12 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums whitespace-nowrap">
              <TrendingDown className="h-3 w-3" aria-hidden="true" />
              -{pct}
            </span>
          )}
        </div>

        {/* Output */}
        <div className="flex-1 text-center min-w-0">
          <p className="text-xs font-mono font-medium uppercase tracking-wider text-[hsl(var(--primary))]">
            Processed
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
            {formatBytes(actualOutputSize)}
          </p>
          {(actualOutputDims || outputFormat) && (
            <p className="mt-1 text-xs font-mono text-[hsl(var(--muted-foreground))] tabular-nums break-words">
              {[outputFormat?.toUpperCase(), actualOutputDims]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>
      </div>

      {/* Summary Bar */}
      {isGood ? (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-[var(--radius)] bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400 border border-emerald-600/25 tabular-nums font-mono">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Saved {formatBytes(saved)} ({pct} reduction)
          </span>
          <span className="text-xs text-[hsl(var(--muted-foreground))] hidden sm:inline font-sans whitespace-nowrap">
            Zero cloud uploads
          </span>
        </div>
      ) : (
        <div className="mt-4 flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[hsl(var(--secondary))] border border-[hsl(var(--border))] px-3 py-2 text-xs text-[hsl(var(--muted-foreground))]">
          <CheckCircle2 className="h-4 w-4 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
          <span>Processed at target configuration</span>
        </div>
      )}
    </div>
  );
}

interface CompareSliderProps {
  originalUrl?: string;
  outputUrl?: string;
  beforeUrl?: string;
  afterUrl?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function CompareSlider({
  originalUrl,
  outputUrl,
  beforeUrl,
  afterUrl,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const srcOriginal = originalUrl || beforeUrl || "";
  const srcOutput = outputUrl || afterUrl || "";

  const updatePosition = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = Math.max(
      2,
      Math.min(98, ((clientX - rect.left) / rect.width) * 100)
    );
    setPosition(pct);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (e.buttons !== 1) return;
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches[0]) {
        updatePosition(e.touches[0].clientX);
      }
    },
    [updatePosition]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(2, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(98, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(2);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(98);
    }
  }, []);

  const safePosition = Math.max(2, Math.min(98, position));

  return (
    <div
      ref={containerRef}
      className={cn(
        "compare-slider relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-neutral-950 aspect-[4/3] max-h-[500px]",
        className
      )}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={(e) => updatePosition(e.clientX)}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-label="Compare original and optimized image"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
    >
      {/* Output */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={srcOutput}
        alt={afterLabel}
        className="h-full w-full object-contain pointer-events-none select-none"
      />

      {/* Original (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
        style={{ clipPath: `inset(0 ${(100 - safePosition).toFixed(2)}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={srcOriginal}
          alt={beforeLabel}
          className="h-full w-full object-contain pointer-events-none select-none"
        />
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 rounded-[var(--radius-sm)] bg-neutral-950/85 border border-white/15 px-2.5 py-1 text-[11px] font-mono font-semibold text-neutral-100">
        {beforeLabel}
      </div>
      <div className="pointer-events-none absolute right-2.5 top-2.5 rounded-[var(--radius-sm)] bg-[#F59E0B] px-2.5 py-1 text-[11px] font-mono font-semibold text-[#0A0A0A]">
        {afterLabel}
      </div>

      {/* Handle */}
      <div
        className="compare-slider-handle"
        style={{ left: `${safePosition}%` }}
      />
    </div>
  );
}

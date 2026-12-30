"use client";

import React, { useCallback, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Upload, FolderOpen, AlertCircle, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";

interface DropZoneProps {
  onFiles?: (files: File[]) => void;
  onFilesSelected?: (files: File[]) => void;
  accept?: string[] | Record<string, string[]>;
  multiple?: boolean;
  className?: string;
  label?: string;
  title?: string;
  sublabel?: string;
  description?: string;
  disabled?: boolean;
  formats?: string[];
  browseHref?: string;
  browseLabel?: string;
}

function matchesAccept(file: File, acceptList: string[]): boolean {
  if (acceptList.length === 0) return true;
  const mime = (file.type || "").toLowerCase();
  const ext = `.${(file.name.split(".").pop() || "").toLowerCase()}`;

  return acceptList.some((rule) => {
    const r = rule.toLowerCase().trim();
    if (r === "*/*") return true;
    if (r.endsWith("/*")) {
      return mime.startsWith(r.slice(0, -1));
    }
    if (r.startsWith(".")) {
      return ext === r;
    }
    return mime === r;
  });
}

export function DropZone({
  onFiles,
  onFilesSelected,
  accept,
  multiple = true,
  className,
  label,
  title = "Drop files here or select from your device",
  sublabel,
  description = "Processed locally in browser memory. Never uploaded to remote servers.",
  disabled = false,
  formats,
  browseHref,
  browseLabel = "Browse Tools",
}: DropZoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [invalidMessage, setInvalidMessage] = useState<string | null>(null);

  const displayTitle = label || title;
  const displayDescription = sublabel ?? description;

  const acceptList = useMemo<string[]>(
    () =>
      Array.isArray(accept) ? accept : accept ? Object.keys(accept) : [],
    [accept]
  );
  const acceptStr = acceptList.length > 0 ? acceptList.join(",") : undefined;

  const emitFiles = useCallback(
    (incoming: File[]) => {
      if (incoming.length === 0) return;

      const selected = multiple ? incoming : [incoming[0]];
      const rejected =
        acceptList.length > 0
          ? selected.filter((f) => !matchesAccept(f, acceptList))
          : [];
      const accepted =
        acceptList.length > 0
          ? selected.filter((f) => matchesAccept(f, acceptList))
          : selected;

      if (accepted.length === 0) {
        setInvalidMessage(
          `Unsupported file format (${selected[0]?.name}). Please choose a supported file type.`
        );
        return;
      }

      if (rejected.length > 0) {
        setInvalidMessage(
          `Skipped ${rejected.length} unsupported file${rejected.length === 1 ? "" : "s"}. Loaded ${accepted.length} valid file${accepted.length === 1 ? "" : "s"}.`
        );
      } else {
        setInvalidMessage(null);
      }

      if (onFiles) onFiles(accepted);
      else if (onFilesSelected) onFilesSelected(accepted);
    },
    [onFiles, onFilesSelected, acceptList, multiple]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) emitFiles(files);
    },
    [emitFiles, disabled]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (!disabled) setIsDragging(true);
    },
    [disabled]
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.relatedTarget && e.currentTarget.contains(e.relatedTarget as Node)) {
      return;
    }
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (files.length > 0) emitFiles(files);
      if (inputRef.current) inputRef.current.value = "";
    },
    [emitFiles]
  );

  const handleRegionKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  const displayFormats =
    formats ??
    (acceptList.length > 0
      ? acceptList
          .map((a) =>
            a
              .replace("image/", "")
              .replace("application/", "")
              .replace(".", "")
              .toUpperCase()
          )
          .filter((v, i, arr) => v !== "*" && arr.indexOf(v) === i)
      : ["JPG", "PNG", "WEBP", "PDF"]);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onKeyDown={handleRegionKeyDown}
      tabIndex={disabled ? -1 : 0}
      role="region"
      aria-label={displayTitle}
      className={cn(
        "drop-zone-idle relative flex flex-col items-center justify-center gap-4 rounded-[var(--radius-lg)] border-2 border-dashed p-6 sm:p-8 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        isDragging && "drop-zone-active",
        invalidMessage && "border-[hsl(var(--destructive)/0.7)]",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple={multiple}
        accept={acceptStr}
        onChange={handleFileInput}
        disabled={disabled}
        className="sr-only"
        aria-label="Select files from device"
      />

      {/* Corner Calibration Marks */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t-2 border-l-2 border-[hsl(var(--primary)/0.65)]" aria-hidden="true" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t-2 border-r-2 border-[hsl(var(--primary)/0.65)]" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b-2 border-l-2 border-[hsl(var(--primary)/0.65)]" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[hsl(var(--primary)/0.65)]" aria-hidden="true" />

      {/* Center Tray Icon */}
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-[var(--radius)] border transition-colors",
          isDragging
            ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
            : "border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]"
        )}
      >
        <Upload className="h-5 w-5" aria-hidden="true" />
      </div>

      {/* Prompts */}
      <div className="space-y-1 max-w-md">
        <p className="font-display text-base sm:text-lg font-semibold text-[hsl(var(--foreground))]">
          {isDragging ? "Release to load into workshop" : displayTitle}
        </p>
        {displayDescription && (
          <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
            {displayDescription}
          </p>
        )}
      </div>

      {/* Invalid state inline feedback */}
      {invalidMessage && (
        <div
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2 rounded-[var(--radius)] border border-[hsl(var(--destructive)/0.45)] bg-[hsl(var(--destructive)/0.08)] px-3 py-2 text-left text-xs font-medium text-[hsl(var(--destructive))] max-w-md break-words"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{invalidMessage}</span>
        </div>
      )}

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <Button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          size="md"
          className="min-h-[44px] px-5 font-semibold"
        >
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          <span>{multiple ? "Select Files" : "Select File"}</span>
        </Button>

        {browseHref && (
          <Link
            href={browseHref}
            className={buttonVariants({
              variant: "outline",
              size: "md",
              className: "min-h-[44px] font-medium",
            })}
          >
            <LayoutGrid className="h-4 w-4 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
            <span>{browseLabel}</span>
          </Link>
        )}
      </div>

      {/* Supported Formats & Memory Disclosure */}
      {displayFormats.length > 0 && (
        <div className="flex flex-col items-center gap-2 pt-3 border-t border-[hsl(var(--border))] w-full max-w-md">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {displayFormats.slice(0, 6).map((fmt) => (
              <span
                key={fmt}
                className="rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-1.5 py-0.5 text-xs font-mono font-medium text-[hsl(var(--secondary-foreground))]"
              >
                {fmt}
              </span>
            ))}
          </div>
          <span className="text-xs font-mono text-[hsl(var(--muted-foreground))] text-center">
            Browser RAM only · Up to device memory
          </span>
        </div>
      )}
    </div>
  );
}

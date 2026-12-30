"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  FolderKanban,
  X,
  Plus,
  Trash2,
  Download,
  Archive,
  ArrowUpRight,
  Clock,
  Loader2,
  AlertCircle,
  FileImage,
  FileText,
  File as FileIcon,
  RefreshCw,
  Minimize2,
  Maximize2,
  Layers,
  Scissors,
  Gauge,
  Upload,
} from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { formatBytes } from "@/lib/utils";
import { triggerDownload } from "@/lib/file-utils";
import { downloadAsZip } from "@/lib/zip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function isAcceptedWorkspaceFile(file: File): boolean {
  const mime = (file.type || "").toLowerCase();
  const name = file.name.toLowerCase();
  return (
    mime.startsWith("image/") ||
    mime === "application/pdf" ||
    name.endsWith(".pdf")
  );
}

function DrawerThumb({
  file,
  isImage,
  isPdf,
}: {
  file: File;
  isImage: boolean;
  isPdf: boolean;
}) {
  const [thumb, setThumb] = useState<{ file: File; url: string } | null>(null);
  const [failedFile, setFailedFile] = useState<File | null>(null);

  useEffect(() => {
    if (!isImage) return;
    let revoked = false;
    const objectUrl = URL.createObjectURL(file);
    queueMicrotask(() => {
      if (!revoked) setThumb({ file, url: objectUrl });
    });
    return () => {
      revoked = true;
      URL.revokeObjectURL(objectUrl);
    };
  }, [file, isImage]);

  const url =
    isImage && thumb?.file === file && failedFile !== file ? thumb.url : null;

  if (isImage && url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt=""
        onError={() => setFailedFile(file)}
        className="h-10 w-10 shrink-0 rounded-[var(--radius-sm)] border border-[hsl(var(--border))] object-cover bg-[hsl(var(--secondary))]"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
      {isImage ? (
        <FileImage className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
      ) : isPdf ? (
        <FileText className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
      ) : (
        <FileIcon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
      )}
    </div>
  );
}

export function WorkspaceDrawer() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dropWarning, setDropWarning] = useState<string | null>(null);

  const {
    files,
    isWorkspaceOpen,
    setWorkspaceOpen,
    addFiles,
    removeFile,
    clearFiles,
    clearCompleted,
    retryFailed,
    promoteOutputToInput,
  } = useFileStore();

  // Body scroll lock, focus restoration, Escape & Tab trap
  useEffect(() => {
    if (!isWorkspaceOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      const container = drawerPanelRef.current;
      if (!container) return;
      const firstFocusable = container.querySelector<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setWorkspaceOpen(false);
        return;
      }
      if (e.key === "Tab" && drawerPanelRef.current) {
        const focusables = Array.from(
          drawerPanelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]):not([tabindex="-1"]), [href], input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !drawerPanelRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !drawerPanelRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isWorkspaceOpen, setWorkspaceOpen]);

  const totalCount = files.length;
  const doneFiles = files.filter((f) => f.status === "done" && f.outputBlob);
  const processingCount = files.filter((f) => f.status === "processing").length;
  const pendingCount = files.filter(
    (f) => f.status === "idle" || f.status === "pending"
  ).length;
  const errorCount = files.filter((f) => f.status === "error").length;

  const imageCount = files.filter((f) => f.type.startsWith("image/")).length;
  const pdfCount = files.filter(
    (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
  ).length;

  const totalInputSize = files.reduce((acc, f) => acc + f.size, 0);

  const loadIncomingFiles = useCallback(
    (incoming: File[]) => {
      if (incoming.length === 0) return;
      const accepted = incoming.filter(isAcceptedWorkspaceFile);
      const rejectedCount = incoming.length - accepted.length;

      if (accepted.length === 0) {
        setDropWarning(
          `Unsupported file (${incoming[0]?.name}). Workspace accepts images (JPG, PNG, WebP, SVG) and PDFs.`
        );
        return;
      }

      if (rejectedCount > 0) {
        setDropWarning(
          `Skipped ${rejectedCount} unsupported file${rejectedCount === 1 ? "" : "s"}. Added ${accepted.length} file${accepted.length === 1 ? "" : "s"}.`
        );
      } else {
        setDropWarning(null);
      }

      addFiles(accepted);
    },
    [addFiles]
  );

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      loadIncomingFiles(Array.from(e.target.files));
      e.target.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files || []);
    if (dropped.length > 0) {
      loadIncomingFiles(dropped);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.relatedTarget && e.currentTarget.contains(e.relatedTarget as Node)) {
      return;
    }
    setIsDragging(false);
  };

  const handleDownloadAllZip = async () => {
    if (doneFiles.length === 0) return;
    await downloadAsZip(
      doneFiles.map((f) => ({
        blob: f.outputBlob!,
        filename: f.outputName || f.name,
      })),
      "filefixer-workspace.zip"
    );
  };

  const navigateToTool = (href: string) => {
    setWorkspaceOpen(false);
    router.push(href);
  };

  if (!isWorkspaceOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md animate-fade-in"
      onClick={() => setWorkspaceOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Temporary Local File Workspace"
    >
      <div
        ref={drawerPanelRef}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className="relative flex h-full w-full max-w-lg flex-col border-l border-[var(--border-strong)] bg-[hsl(var(--card))] shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {isDragging && (
          <div className="pointer-events-none absolute inset-3 z-20 flex flex-col items-center justify-center rounded-[var(--radius-lg)] border-2 border-dashed border-[hsl(var(--primary))] bg-[hsl(var(--background)/0.92)] p-6 text-center">
            <Upload className="mb-2 h-7 w-7 text-[hsl(var(--primary))]" aria-hidden="true" />
            <p className="font-display text-sm font-semibold text-[hsl(var(--foreground))]">
              Release to add files to Session Workspace
            </p>
            <p className="mt-1 text-xs font-mono text-[hsl(var(--muted-foreground))]">
              Images &amp; PDFs · Stored in browser RAM
            </p>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[hsl(var(--border))] px-4 sm:px-5 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]">
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-display text-base font-bold text-[hsl(var(--foreground))]">
                  Session Workspace
                </h2>
                <Badge variant="secondary" className="text-xs tabular-nums font-mono">
                  {totalCount} {totalCount === 1 ? "file" : "files"}
                </Badge>
              </div>
              <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">
                100% in-memory browser session • Cleared when tab closes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigateToTool("/workspace")}
              className="hidden sm:inline-flex min-h-[36px] text-xs font-medium"
            >
              <span>Full View</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={() => setWorkspaceOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] border border-transparent text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--border))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors cursor-pointer touch-manipulation"
              aria-label="Close workspace"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Status Summary Bar */}
        {totalCount > 0 && (
          <div className="grid grid-cols-4 gap-2 border-b border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.45)] px-4 sm:px-5 py-3 text-center">
            <div className="rounded-[var(--radius)] bg-[hsl(var(--card))] border border-[hsl(var(--border))] px-2 py-1.5">
              <p className="text-xs font-medium text-[hsl(var(--muted-foreground))]">Total</p>
              <p className="text-sm font-bold tabular-nums font-mono">{totalCount}</p>
            </div>
            <div className="rounded-[var(--radius)] bg-[hsl(var(--card))] border border-[hsl(var(--border))] px-2 py-1.5">
              <p className="text-xs font-medium text-[hsl(var(--muted-foreground))]">Ready</p>
              <p className="text-sm font-bold text-[hsl(var(--foreground))] tabular-nums font-mono">
                {pendingCount}
              </p>
            </div>
            <div className="rounded-[var(--radius)] border border-emerald-600/30 bg-emerald-500/10 px-2 py-1.5">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Done</p>
              <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums font-mono">
                {doneFiles.length}
              </p>
            </div>
            <div className="rounded-[var(--radius)] bg-[hsl(var(--card))] border border-[hsl(var(--border))] px-2 py-1.5">
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Size</p>
              <p className="text-xs font-semibold truncate mt-0.5 tabular-nums font-mono">
                {formatBytes(totalInputSize)}
              </p>
            </div>
          </div>
        )}

        {/* Hidden input for adding files */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,application/pdf"
          onChange={handleAddFiles}
          className="hidden"
          aria-label="Add files to Session Workspace"
        />

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {dropWarning && (
            <div
              role="alert"
              className="flex items-start justify-between gap-2 rounded-[var(--radius)] border border-[hsl(var(--destructive)/0.45)] bg-[hsl(var(--destructive)/0.08)] p-3 text-xs font-medium text-[hsl(var(--destructive))]"
            >
              <div className="flex items-start gap-2 min-w-0">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-words">{dropWarning}</span>
              </div>
              <button
                type="button"
                onClick={() => setDropWarning(null)}
                aria-label="Dismiss warning"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] hover:bg-[hsl(var(--destructive)/0.12)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {totalCount === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border-2 border-dashed border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.3)] p-8 text-center my-4">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--primary))]">
                <FolderKanban className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold mb-1 text-[hsl(var(--foreground))]">
                Your Workspace is Empty
              </h3>
              <p className="text-xs text-[hsl(var(--muted-foreground))] max-w-xs mb-5 leading-relaxed">
                Drop or add images or PDFs here to keep them handy during your browser session and switch between tools without re-uploading.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[44px] touch-manipulation"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add Files to Workspace
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigateToTool("/workspace")}
                  className="min-h-[44px] touch-manipulation"
                >
                  Open Workbench
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Processing / Error Live Status Notice */}
              {(processingCount > 0 || errorCount > 0) && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.45)] px-3 py-2 text-xs">
                  <span className="flex items-center gap-2 font-mono text-[hsl(var(--foreground))]">
                    {processingCount > 0 ? (
                      <>
                        <Clock className="h-3.5 w-3.5 text-[hsl(var(--primary))]" aria-hidden="true" />
                        <span>{processingCount} file(s) processing locally</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-3.5 w-3.5 text-[hsl(var(--destructive))]" aria-hidden="true" />
                        <span>{errorCount} file(s) failed</span>
                      </>
                    )}
                  </span>
                  {errorCount > 0 && (
                    <button
                      type="button"
                      onClick={retryFailed}
                      className="min-h-[36px] rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2.5 text-xs font-medium text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))] cursor-pointer"
                    >
                      Reset Failed
                    </button>
                  )}
                </div>
              )}

              {/* Compatible Tool Switcher */}
              <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.3)] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[hsl(var(--primary))]">
                    Send Workspace Files To Tool
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateToTool("/workspace")}
                    className="text-xs font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:underline cursor-pointer"
                  >
                    Open Full Bench →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {imageCount > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/compress-image")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Minimize2 className="h-3.5 w-3.5 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                        <span className="truncate">Compress Images</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/resize-image")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                        <span className="truncate">Resize Images</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/convert-image")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                        <span className="truncate">Convert Format</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/smart-compress")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Gauge className="h-3.5 w-3.5 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                        <span className="truncate">Under X MB</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/batch")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Layers className="h-3.5 w-3.5 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                        <span className="truncate">Batch Pipeline</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/images-to-pdf")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                        <span className="truncate">Images to PDF</span>
                      </button>
                    </>
                  )}
                  {pdfCount > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/pdf-merge")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Layers className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">Merge PDFs</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/pdf-split")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Scissors className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">Split PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/pdf-compress")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <Minimize2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">Compress PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToTool("/pdf-workspace")}
                        className="flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-left text-xs font-medium hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary)/0.7)] transition-colors touch-manipulation cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">PDF Workspace</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* File List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider tabular-nums">
                    Active Files ({totalCount})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[36px] text-xs font-medium text-[hsl(var(--primary))] hover:underline flex items-center gap-1 py-1 px-2 rounded-[var(--radius-sm)] hover:bg-[hsl(var(--primary)/0.08)] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add More
                    </button>
                    {doneFiles.length > 0 && (
                      <button
                        type="button"
                        onClick={clearCompleted}
                        className="min-h-[36px] text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] py-1 px-2 rounded-[var(--radius-sm)] cursor-pointer"
                      >
                        Clear Done
                      </button>
                    )}
                  </div>
                </div>

                {files.map((item) => {
                  const isImage = item.type.startsWith("image/");
                  const isPdf =
                    item.type === "application/pdf" ||
                    item.name.toLowerCase().endsWith(".pdf");

                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] hover:border-[var(--border-strong)] p-3 transition-colors"
                    >
                      <DrawerThumb file={item.file} isImage={isImage} isPdf={isPdf} />

                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium text-[hsl(var(--foreground))]" title={item.outputName || item.name}>
                          {item.outputName || item.name}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[hsl(var(--muted-foreground))] mt-0.5">
                          <span className="tabular-nums font-mono">{formatBytes(item.size)}</span>
                          {item.width && item.height && (
                            <span className="tabular-nums font-mono">
                              • {item.width}×{item.height}
                            </span>
                          )}
                          {item.outputSize !== undefined && (
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums font-mono">
                              → {formatBytes(item.outputSize)}
                            </span>
                          )}
                        </div>
                        {item.status === "error" && item.error && (
                          <p className="mt-1 text-xs text-[hsl(var(--destructive))] break-words">
                            {item.error}
                          </p>
                        )}
                      </div>

                      {/* Status / Actions */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.status === "processing" && (
                          <Loader2 className="h-4 w-4 animate-spin text-[hsl(var(--primary))]" aria-hidden="true" />
                        )}
                        {item.status === "error" && (
                          <span title={item.error || "Failed"}>
                            <AlertCircle className="h-4 w-4 text-[hsl(var(--destructive))]" aria-hidden="true" />
                          </span>
                        )}
                        {item.status === "done" && item.outputBlob && (
                          <>
                            <button
                              type="button"
                              onClick={() => promoteOutputToInput(item.id)}
                              title="Use processed result as new input for another tool"
                              className="flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-3 text-xs font-medium hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] transition-colors touch-manipulation cursor-pointer"
                            >
                              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                              Reuse
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                triggerDownload(
                                  item.outputBlob!,
                                  item.outputName || item.name
                                )
                              }
                              title="Download processed file"
                              aria-label={`Download ${item.outputName || item.name}`}
                              className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-colors touch-manipulation cursor-pointer"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => removeFile(item.id)}
                          title="Remove from workspace"
                          aria-label={`Remove ${item.name} from workspace`}
                          className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--destructive)/0.1)] hover:text-[hsl(var(--destructive))] transition-colors touch-manipulation cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {totalCount > 0 && (
          <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 pb-safe space-y-2.5">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              {doneFiles.length > 0 && (
                <Button
                  type="button"
                  onClick={handleDownloadAllZip}
                  className="w-full sm:flex-1 min-h-[44px]"
                >
                  <Archive className="h-4 w-4" aria-hidden="true" />
                  Download Ready ({doneFiles.length}) ZIP
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 sm:flex-none min-h-[44px]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Files
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={clearFiles}
                className="min-h-[44px] text-[hsl(var(--destructive))] hover:bg-[hsl(var(--destructive)/0.1)]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Clear All
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import {
  Gauge,
  Download,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Target,
  FileText,
  Image as ImageIcon,
} from "lucide-react";
import { DropZone } from "@/components/upload/DropZone";
import { BeforeAfterStats, CompareSlider } from "@/components/results/BeforeAfter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toaster";
import {
  smartCompress,
  CompressionAttempt,
  SmartCompressResult,
} from "@/lib/smartCompress";
import { formatBytes, triggerDownload } from "@/lib/file-utils";
import { addHistoryRecord } from "@/lib/storage/history";
import { useFileStore } from "@/stores/fileStore";
import { ToolPageShell } from "@/components/ui/ToolPageShell";

export default function SmartCompressPage() {
  const { toast } = useToast();
  const {
    files: storeFiles,
    addFiles: addStoreFiles,
    pushDownload,
    setLatestDeliveredFile,
    triggerSupportPrompt,
  } = useFileStore();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [targetMB, setTargetMB] = useState<number>(1.0);
  const [customInput, setCustomInput] = useState<string>("1.0");
  const [isProcessing, setIsProcessing] = useState(false);
  const [liveAttempts, setLiveAttempts] = useState<CompressionAttempt[]>([]);
  const [finalResult, setFinalResult] = useState<SmartCompressResult | null>(
    null
  );

  const [origPreviewUrl, setOrigPreviewUrl] = useState<string | null>(null);
  const [outPreviewUrl, setOutPreviewUrl] = useState<string | null>(null);

  // Auto-load from Workspace if available
  useEffect(() => {
    if (!selectedFile && storeFiles.length > 0) {
      setSelectedFile(storeFiles[0].file);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Manage object URLs cleanly for image comparison
  useEffect(() => {
    if (!selectedFile || !selectedFile.type.startsWith("image/")) return;
    const url = URL.createObjectURL(selectedFile);
    setOrigPreviewUrl(url);
    return () => {
      URL.revokeObjectURL(url);
      setOrigPreviewUrl(null);
    };
  }, [selectedFile]);

  useEffect(() => {
    if (
      !finalResult ||
      !selectedFile ||
      !selectedFile.type.startsWith("image/")
    )
      return;
    const url = URL.createObjectURL(finalResult.bestBlob);
    setOutPreviewUrl(url);
    return () => {
      URL.revokeObjectURL(url);
      setOutPreviewUrl(null);
    };
  }, [finalResult, selectedFile]);

  const presets = [
    { label: "Under 100 KB", sub: "Strict portal limit", val: 0.1 },
    { label: "Under 250 KB", sub: "Form / ID upload", val: 0.25 },
    { label: "Under 500 KB", sub: "Fast web asset", val: 0.5 },
    { label: "Under 1 MB", sub: "Standard attachment", val: 1.0 },
    { label: "Under 2 MB", sub: "Email / Document", val: 2.0 },
    { label: "Under 5 MB", sub: "High-res limit", val: 5.0 },
  ];

  const handleFiles = (files: File[]) => {
    if (files.length === 0) return;
    addStoreFiles([files[0]]);
    setSelectedFile(files[0]);
    setLiveAttempts([]);
    setFinalResult(null);
  };

  const handleStartSmartCompress = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setLiveAttempts([]);
    setFinalResult(null);

    try {
      const res = await smartCompress(selectedFile, targetMB, (attempt) => {
        setLiveAttempts((prev) => [...prev, attempt]);
      });
      setFinalResult(res);

      const base = selectedFile.name.replace(/\.[^/.]+$/, "");
      const ext = selectedFile.name.split(".").pop() || "jpg";
      const targetLabel =
        targetMB >= 1 ? `${targetMB}MB` : `${Math.round(targetMB * 1024)}KB`;
      const outFileName = `${base}_under_${targetLabel}.${ext}`;

      // Stage in download dock as ready
      pushDownload({
        fileName: outFileName,
        originalSize: res.originalSize,
        outputSize: res.bestSize,
        savingsPct:
          res.originalSize > res.bestSize
            ? ((res.originalSize - res.bestSize) / res.originalSize) * 100
            : 0,
        status: "ready",
        blob: res.bestBlob,
      });

      if (res.achieved) {
        toast({
          title: "Target size achieved!",
          description: `Compressed to ${formatBytes(res.bestSize)} (Target: < ${targetMB >= 1 ? `${targetMB} MB` : `${Math.round(targetMB * 1024)} KB`}).`,
          variant: "success",
        });
      } else {
        toast({
          title: "Closest safe size reached",
          description: `Reached ${formatBytes(res.bestSize)} without destructive quality loss.`,
          variant: "default",
        });
      }

      await addHistoryRecord({
        filename: selectedFile.name,
        tool: "Smart Under-X-MB",
        originalSize: selectedFile.size,
        outputSize: res.bestSize,
      });
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Compression failed",
        description: err.message || "Failed to complete smart optimization",
        variant: "error",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!finalResult || !selectedFile) return;
    const base = selectedFile.name.replace(/\.[^/.]+$/, "");
    const ext = selectedFile.name.split(".").pop() || "jpg";
    const targetLabel =
      targetMB >= 1 ? `${targetMB}MB` : `${Math.round(targetMB * 1024)}KB`;
    const outFileName = `${base}_under_${targetLabel}.${ext}`;

    triggerDownload(finalResult.bestBlob, outFileName);

    const savings =
      finalResult.originalSize > finalResult.bestSize
        ? ((finalResult.originalSize - finalResult.bestSize) /
            finalResult.originalSize) *
          100
        : 0;

    const dlItem = {
      fileName: outFileName,
      originalSize: finalResult.originalSize,
      outputSize: finalResult.bestSize,
      savingsPct: savings,
      status: "downloaded" as const,
      blob: finalResult.bestBlob,
    };

    pushDownload(dlItem);
    setLatestDeliveredFile({
      id: `deliv-${Date.now()}`,
      ...dlItem,
      timestamp: Date.now(),
    });
    triggerSupportPrompt();
  };

  const isImage = selectedFile?.type.startsWith("image/");
  const targetFormatted =
    targetMB >= 1
      ? `${targetMB} MB`
      : `${Math.round(targetMB * 1024)} KB`;

  return (
    <ToolPageShell
      icon={Gauge}
      title="Smart Compress (Under X MB)"
      description="Progressively tests client-side compression passes until your exact KB or MB upload limit is met."
      formats={["JPG", "PNG", "WEBP", "PDF"]}
    >
      <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-3">
        {/* Left: Upload, Attempts Log & Visual Preview */}
        <div className="space-y-6 lg:col-span-2">
          {!selectedFile ? (
            <DropZone
              onFiles={handleFiles}
              multiple={false}
              formats={["JPG", "PNG", "WEBP", "PDF"]}
              label="Drop any image or PDF to hit an exact size limit"
              sublabel="FileFixer tests progressive compression passes locally in real time"
              className="py-12 sm:py-16"
            />
          ) : (
            <div className="space-y-5">
              {/* File card */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]">
                    {isImage ? (
                      <ImageIcon className="h-5 w-5" />
                    ) : (
                      <FileText className="h-5 w-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[hsl(var(--foreground))]">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))] font-mono tabular-nums">
                      Original Size:{" "}
                      <strong className="text-[hsl(var(--foreground))] font-semibold">
                        {formatBytes(selectedFile.size)}
                      </strong>
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedFile(null);
                    setLiveAttempts([]);
                    setFinalResult(null);
                  }}
                  className="min-h-[44px] touch-manipulation shrink-0"
                >
                  Change File
                </Button>
              </div>

              {/* Before/After Stats + Interactive Image Slider when finished */}
              {finalResult && (
                <div className="space-y-4">
                  <BeforeAfterStats
                    originalSize={finalResult.originalSize}
                    outputSize={finalResult.bestSize}
                  />
                  {origPreviewUrl && outPreviewUrl && (
                    <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3">
                      <p className="mb-2 text-xs font-mono font-medium text-[hsl(var(--muted-foreground))] text-center tabular-nums">
                        Drag slider to compare Original vs {targetFormatted} Target Result
                      </p>
                      <CompareSlider
                        originalUrl={origPreviewUrl}
                        outputUrl={outPreviewUrl}
                        className="h-64 sm:h-80 w-full rounded-lg border border-[hsl(var(--border))]"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Live attempts progress dashboard */}
              {(isProcessing || liveAttempts.length > 0) && (
                <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[hsl(var(--foreground))] flex items-center gap-2">
                      <Target className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
                      Progressive Optimization Passes
                    </h3>
                    <Badge variant="outline" className="font-mono text-xs tabular-nums border-[hsl(var(--border))]">
                      Goal: &lt; {targetFormatted} (
                      {formatBytes(targetMB * 1024 * 1024)})
                    </Badge>
                  </div>

                  <div className="space-y-2" role="status" aria-live="polite">
                    {/* Original baseline */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.45)] text-xs">
                      <span className="font-medium text-[hsl(var(--muted-foreground))]">
                        Original Baseline
                      </span>
                      <span className="font-mono font-bold text-[hsl(var(--foreground))] tabular-nums">
                        {formatBytes(selectedFile.size)}
                      </span>
                    </div>

                    {/* Attempt passes */}
                    {liveAttempts.map((attempt) => (
                      <div
                        key={attempt.attemptNumber}
                        className={`flex flex-wrap items-center justify-between gap-2 p-3 rounded-[var(--radius-sm)] border text-xs transition-colors ${
                          attempt.success
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {attempt.success ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                          ) : (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-frame)] bg-[hsl(var(--muted))] text-xs font-mono font-bold text-[hsl(var(--muted-foreground))] tabular-nums">
                              {attempt.attemptNumber}
                            </span>
                          )}
                          <span className="font-medium break-words tabular-nums">
                            Try {attempt.attemptNumber}: {attempt.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="font-mono font-bold tabular-nums">
                            {formatBytes(attempt.sizeBytes)}
                          </span>
                          {attempt.success && (
                            <Badge variant="success" className="text-xs">
                              Target Met
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}

                    {isProcessing && (
                      <div className="flex items-center justify-center gap-2 p-3 text-xs text-[hsl(var(--muted-foreground))]">
                        <RefreshCw className="h-4 w-4 animate-spin text-[hsl(var(--primary))]" />
                        Testing next compression pass locally...
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Target controls & Final result */}
        <div className="space-y-6">
          <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-6 space-y-5">
            <h2 className="text-base font-bold font-display tracking-tight text-[hsl(var(--foreground))]">
              Select Target Size
            </h2>

            {/* Quick Presets */}
            <div className="grid grid-cols-2 gap-2">
              {presets.map((p) => {
                const active = Math.abs(targetMB - p.val) < 0.001;
                return (
                  <button
                    key={p.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setTargetMB(p.val);
                      setCustomInput(String(p.val));
                    }}
                    className={`flex flex-col items-start justify-center p-3 rounded-[var(--radius-sm)] border text-left transition-colors min-h-[54px] touch-manipulation tabular-nums cursor-pointer ${
                      active
                        ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-semibold"
                        : "border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--foreground))] hover:border-[hsl(var(--foreground)/0.3)] hover:bg-[hsl(var(--secondary)/0.5)]"
                    }`}
                  >
                    <span className={`text-xs font-mono font-bold ${active ? "text-[hsl(var(--primary-foreground))]" : "text-[hsl(var(--foreground))]"}`}>{p.label}</span>
                    <span className={`text-xs ${active ? "text-[hsl(var(--primary-foreground)/0.85)]" : "text-[hsl(var(--muted-foreground))]"}`}>
                      {p.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom MB input */}
            <div className="space-y-1.5 pt-3 border-t border-[hsl(var(--border))]">
              <label htmlFor="smart-custom-target-mb" className="text-xs font-semibold text-[hsl(var(--foreground))]">
                Custom Target Size (MB)
              </label>
              <input
                id="smart-custom-target-mb"
                type="number"
                step="0.05"
                min="0.05"
                max="50"
                value={customInput}
                onChange={(e) => {
                  setCustomInput(e.target.value);
                  const parsed = parseFloat(e.target.value);
                  if (!isNaN(parsed) && parsed > 0) {
                    setTargetMB(parsed);
                  }
                }}
                className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3.5 py-2.5 text-sm font-mono text-[hsl(var(--foreground))] min-h-[44px] tabular-nums focus:outline-none focus:border-[hsl(var(--primary))] focus:ring-2 focus:ring-[hsl(var(--ring)/0.3)]"
              />
              <p className="text-xs text-[hsl(var(--muted-foreground))] text-pretty">
                Tip: Enter 0.1 for 100 KB, 0.5 for 500 KB, or 2 for 2&nbsp;MB.
              </p>
            </div>

            <Button
              size="lg"
              disabled={!selectedFile || isProcessing}
              onClick={handleStartSmartCompress}
              className="w-full min-h-[48px] font-semibold touch-manipulation"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Testing Passes...
                </>
              ) : (
                <>
                  <Gauge className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Compress Under {targetFormatted}
                  </span>
                </>
              )}
            </Button>
          </div>

          {/* Download card */}
          {finalResult && selectedFile && (
            <div
              className={`rounded-[var(--radius-lg)] border p-5 space-y-4 ${
                finalResult.achieved
                  ? "border-emerald-500/35 bg-emerald-500/10"
                  : "border-amber-500/35 bg-amber-500/10"
              }`}
            >
              <div
                className={`flex items-center gap-2 font-bold text-sm ${
                  finalResult.achieved
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-amber-700 dark:text-amber-400"
                }`}
              >
                {finalResult.achieved ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 shrink-0" />
                )}
                <span>
                  {finalResult.achieved
                    ? "Target Size Achieved!"
                    : "Closest Safe Size Reached"}
                </span>
              </div>

              {!finalResult.achieved && (
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed tabular-nums">
                  Further compression would cause severe visual degradation. We stopped at the smallest safe size ({formatBytes(finalResult.bestSize)}).
                </p>
              )}

              <div className="text-xs space-y-1 text-[hsl(var(--muted-foreground))]">
                <p className="tabular-nums font-mono">
                  Original:{" "}
                  <strong className="text-[hsl(var(--foreground))]">
                    {formatBytes(finalResult.originalSize)}
                  </strong>
                </p>
                <p className="text-emerald-700 dark:text-emerald-400 font-mono font-semibold tabular-nums">
                  Final Result:{" "}
                  <strong>{formatBytes(finalResult.bestSize)}</strong>
                </p>
              </div>

              <Button
                size="lg"
                onClick={handleDownload}
                className="w-full min-h-[48px] bg-[hsl(var(--success))] hover:bg-[hsl(var(--success)/0.9)] text-[hsl(var(--success-foreground))] font-semibold touch-manipulation tabular-nums"
              >
                <Download className="h-4 w-4" />
                Download ({formatBytes(finalResult.bestSize)})
              </Button>
            </div>
          )}
        </div>
      </div>
    </ToolPageShell>
  );
}

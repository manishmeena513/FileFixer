"use client";

import React from "react";
import Link from "next/link";
import {
  Shield,
  Download,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Check,
  AlertTriangle,
  Archive,
  Play,
  ArrowRight,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SupportedImageFormat } from "@/lib/file-utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { BeforeAfterStats } from "@/components/results/BeforeAfter";
import type { ManagedFile } from "@/types";
import {
  WorkspaceTab,
  PlannedOperationSummary,
  isImageManagedFile,
  isPdfManagedFile,
  getTabCompatibleWithFile,
} from "./workspaceTypes";

const TABS: { id: WorkspaceTab; label: string }[] = [
  { id: "optimize", label: "Optimize" },
  { id: "transform", label: "Transform" },
  { id: "convert", label: "Convert" },
  { id: "privacy", label: "Privacy" },
  { id: "deliver", label: "Deliver" },
];

interface WorkspaceOperationsDockProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  activeFile: ManagedFile | null;
  readyOutputCount: number;
  hasActiveDeliveries: boolean;
  compatibleBatchCount: number;
  isProcessing: boolean;
  plannedOperation: PlannedOperationSummary;
  // Parameters
  qualityPct: number;
  onChangeQualityPct: (val: number) => void;
  useTargetSize: boolean;
  onToggleTargetSize: (checked: boolean) => void;
  targetSizeMB: number;
  onSelectTargetSizeMB: (mb: number) => void;
  targetWidth: number;
  targetHeight: number;
  maintainAspect: boolean;
  onToggleMaintainAspect: (checked: boolean) => void;
  onChangeWidth: (w: number) => void;
  onChangeHeight: (h: number) => void;
  onApplyPresetWidth: (w: number) => void;
  targetFormat: SupportedImageFormat;
  onSelectFormat: (fmt: SupportedImageFormat) => void;
  metadataExif: Record<string, unknown> | null;
  metadataScanned: boolean;
  // Actions
  onRunOperation: () => void;
  onRunBatchCompatible: () => void;
  onRotate: (angle: 90 | 180 | 270) => void;
  onFlip: (axis: "horizontal" | "vertical") => void;
  onDownloadSingle: () => void;
  onDownloadAllZip: () => void;
  onReuseOutput: (fileId: string) => void;
}

export function WorkspaceOperationsDock({
  activeTab,
  onSelectTab,
  activeFile,
  readyOutputCount,
  hasActiveDeliveries,
  compatibleBatchCount,
  isProcessing,
  plannedOperation,
  qualityPct,
  onChangeQualityPct,
  useTargetSize,
  onToggleTargetSize,
  targetSizeMB,
  onSelectTargetSizeMB,
  targetWidth,
  targetHeight,
  maintainAspect,
  onToggleMaintainAspect,
  onChangeWidth,
  onChangeHeight,
  onApplyPresetWidth,
  targetFormat,
  onSelectFormat,
  metadataExif,
  metadataScanned,
  onRunOperation,
  onRunBatchCompatible,
  onRotate,
  onFlip,
  onDownloadSingle,
  onDownloadAllZip,
  onReuseOutput,
}: WorkspaceOperationsDockProps) {
  const isImg = isImageManagedFile(activeFile);
  const isPdf = isPdfManagedFile(activeFile);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onSelectTab(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onSelectTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  return (
    <aside
      aria-label="Workspace Operations and Output Delivery"
      className="w-full lg:w-[23rem] xl:w-[24rem] shrink-0 flex flex-col bg-[hsl(var(--card))] border-t lg:border-t-0 lg:border-l border-[hsl(var(--border))] min-w-0 lg:h-full overflow-hidden"
    >
      {/* Accessible Tab Bar */}
      <div
        role="tablist"
        aria-label="Workspace operations"
        className="flex items-stretch border-b border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] overflow-x-auto"
      >
        {TABS.map((t, idx) => {
          const selected = activeTab === t.id;
          const compatible = getTabCompatibleWithFile(t.id, activeFile);

          return (
            <button
              key={t.id}
              id={`ws-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`ws-tabpanel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelectTab(t.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={cn(
                "flex-1 min-h-[44px] px-3 sm:px-2 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[hsl(var(--ring))]",
                selected
                  ? "border-[hsl(var(--primary))] text-[hsl(var(--primary))] bg-[hsl(var(--card))]"
                  : "border-transparent text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
                !compatible && !selected && "opacity-55"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div
        id={`ws-tabpanel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`ws-tab-${activeTab}`}
        className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 min-w-0"
      >
        {/* TAB 1: OPTIMIZE */}
        {activeTab === "optimize" && (
          <div className="space-y-5">
            {isPdf ? (
              <div className="rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.35)] p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <FileText
                    className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[hsl(var(--foreground))]">
                    PDF Stream Compression
                  </span>
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Rewrites document object streams locally with pdf-lib to shed redundant overhead without uploading pages to external servers.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="ws-quality-slider" className="font-semibold">
                      Compression Quality
                    </label>
                    <span className="font-mono font-bold text-[hsl(var(--primary))] tabular-nums">
                      {qualityPct}%
                    </span>
                  </div>
                  <Slider
                    id="ws-quality-slider"
                    aria-label="Compression quality percentage"
                    value={[qualityPct]}
                    onValueChange={(val) => {
                      onToggleTargetSize(false);
                      onChangeQualityPct(val[0]);
                    }}
                    min={10}
                    max={100}
                    step={1}
                  />
                </div>

                {/* Exact Target Size Toggle */}
                <div className="rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.35)] p-3.5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="ws-target-size-switch"
                      className="text-xs font-bold text-[hsl(var(--foreground))] cursor-pointer"
                    >
                      Target Exact File Size
                    </label>
                    <Switch
                      id="ws-target-size-switch"
                      checked={useTargetSize}
                      onCheckedChange={onToggleTargetSize}
                    />
                  </div>

                  {useTargetSize && (
                    <div className="space-y-2 pt-1 animate-fade-in">
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">
                        Runs adaptive multi-pass compression until size fits under:
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[0.1, 0.5, 1, 2].map((mb) => (
                          <button
                            key={mb}
                            type="button"
                            onClick={() => onSelectTargetSizeMB(mb)}
                            aria-pressed={targetSizeMB === mb}
                            className={cn(
                              "min-h-[40px] rounded-[var(--radius-sm)] py-1.5 px-1 text-xs font-mono font-semibold border transition-colors cursor-pointer touch-manipulation tabular-nums",
                              targetSizeMB === mb
                                ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                                : "border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[var(--border-strong)]"
                            )}
                          >
                            {mb < 1 ? `${mb * 1000} KB` : `${mb} MB`}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Presets */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    Compression Presets
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onChangeQualityPct(75);
                        onToggleTargetSize(true);
                        onSelectTargetSizeMB(1);
                      }}
                      className="min-h-[48px] p-2.5 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-left hover:border-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
                    >
                      <p className="font-semibold text-[hsl(var(--foreground))]">Chat / Portal</p>
                      <p className="text-xs font-mono text-[hsl(var(--muted-foreground))]">Under 1 MB</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleTargetSize(false);
                        onChangeQualityPct(70);
                      }}
                      className="min-h-[48px] p-2.5 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-left hover:border-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
                    >
                      <p className="font-semibold text-[hsl(var(--foreground))]">Email Safe</p>
                      <p className="text-xs font-mono text-[hsl(var(--muted-foreground))]">70% balanced</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleTargetSize(false);
                        onChangeQualityPct(82);
                      }}
                      className="min-h-[48px] p-2.5 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-left hover:border-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
                    >
                      <p className="font-semibold text-[hsl(var(--foreground))]">Web Standard</p>
                      <p className="text-xs font-mono text-[hsl(var(--muted-foreground))]">82% default</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleTargetSize(false);
                        onChangeQualityPct(95);
                      }}
                      className="min-h-[48px] p-2.5 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-left hover:border-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
                    >
                      <p className="font-semibold text-[hsl(var(--foreground))]">Print High</p>
                      <p className="text-xs font-mono text-[hsl(var(--muted-foreground))]">95% detail</p>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 2: TRANSFORM */}
        {activeTab === "transform" && (
          <div className="space-y-5">
            {isPdf ? (
              <div className="rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.35)] p-4 space-y-3">
                <p className="text-xs font-bold text-[hsl(var(--foreground))]">
                  Image Dimensions &amp; Orientation Only
                </p>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {plannedOperation.incompatibleReason}
                </p>
                <Link
                  href="/pdf-workspace"
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "w-full min-h-[44px] justify-between",
                  })}
                >
                  <span>Open PDF Visual Page Workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                      Resize Dimensions
                    </span>
                    {activeFile?.width && (
                      <button
                        type="button"
                        onClick={() => onApplyPresetWidth(activeFile.width!)}
                        className="text-xs font-mono text-[hsl(var(--primary))] hover:underline cursor-pointer"
                      >
                        Reset ({activeFile.width}×{activeFile.height})
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="workspace-resize-width"
                        className="text-xs font-semibold text-[hsl(var(--muted-foreground))]"
                      >
                        Width (px)
                      </label>
                      <input
                        id="workspace-resize-width"
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={targetWidth || ""}
                        onChange={(e) => onChangeWidth(Number(e.target.value))}
                        className="w-full mt-1 min-h-[44px] sm:min-h-[40px] rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-xs font-mono tabular-nums text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="workspace-resize-height"
                        className="text-xs font-semibold text-[hsl(var(--muted-foreground))]"
                      >
                        Height (px)
                      </label>
                      <input
                        id="workspace-resize-height"
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={targetHeight || ""}
                        onChange={(e) => onChangeHeight(Number(e.target.value))}
                        className="w-full mt-1 min-h-[44px] sm:min-h-[40px] rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-xs font-mono tabular-nums text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {[1920, 1280, 800].map((presetW) => (
                      <button
                        key={presetW}
                        type="button"
                        onClick={() => onApplyPresetWidth(presetW)}
                        className={cn(
                          "min-h-[36px] rounded-[var(--radius-sm)] border px-2 text-xs font-mono tabular-nums transition-colors cursor-pointer",
                          targetWidth === presetW
                            ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))] font-semibold"
                            : "border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                        )}
                      >
                        {presetW}w
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <label
                      htmlFor="ws-aspect-switch"
                      className="text-[hsl(var(--muted-foreground))] cursor-pointer"
                    >
                      Lock Aspect Ratio
                    </label>
                    <Switch
                      id="ws-aspect-switch"
                      checked={maintainAspect}
                      onCheckedChange={onToggleMaintainAspect}
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[hsl(var(--border))]">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    Immediate Rotate &amp; Flip
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!isImg || isProcessing}
                      onClick={() => onRotate(90)}
                      className="min-h-[44px] sm:min-h-[36px]"
                    >
                      Rotate 90° CW
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!isImg || isProcessing}
                      onClick={() => onRotate(270)}
                      className="min-h-[44px] sm:min-h-[36px]"
                    >
                      Rotate 90° CCW
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!isImg || isProcessing}
                      onClick={() => onFlip("horizontal")}
                      className="min-h-[44px] sm:min-h-[36px]"
                    >
                      Flip Horizontal
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!isImg || isProcessing}
                      onClick={() => onFlip("vertical")}
                      className="min-h-[44px] sm:min-h-[36px]"
                    >
                      Flip Vertical
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 3: CONVERT */}
        {activeTab === "convert" && (
          <div className="space-y-4">
            {isPdf ? (
              <div className="rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.35)] p-4 space-y-3">
                <p className="text-xs font-bold text-[hsl(var(--foreground))]">
                  Image Format Encoder Only
                </p>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {plannedOperation.incompatibleReason}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <Link
                    href="/pdf-split"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "min-h-[44px] justify-between",
                    })}
                  >
                    <span>Split or Extract PDF Pages</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/pdf-studio"
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "min-h-[44px] justify-between",
                    })}
                  >
                    <span>Open Full PDF Studio</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                  Target Image Format
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      {
                        format: "image/webp",
                        label: "WebP",
                        sub: "Modern web compression with transparency",
                      },
                      {
                        format: "image/jpeg",
                        label: "JPEG / JPG",
                        sub: "Universal compatibility for photos & portals",
                      },
                      {
                        format: "image/png",
                        label: "PNG",
                        sub: "Lossless sharp graphics & alpha channel",
                      },
                    ] as const
                  ).map((f) => {
                    const selected = targetFormat === f.format;
                    return (
                      <button
                        key={f.format}
                        type="button"
                        onClick={() => onSelectFormat(f.format)}
                        aria-pressed={selected}
                        className={cn(
                          "flex min-h-[56px] items-center justify-between gap-3 p-3 rounded-[var(--radius)] border text-left transition-colors cursor-pointer touch-manipulation",
                          selected
                            ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)]"
                            : "border-[hsl(var(--border))] bg-[hsl(var(--background))] hover:border-[var(--border-strong)]"
                        )}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[hsl(var(--foreground))]">
                            {f.label}
                          </p>
                          <p className="text-xs text-[hsl(var(--muted-foreground))]">
                            {f.sub}
                          </p>
                        </div>
                        {selected && (
                          <Check
                            className="h-4 w-4 shrink-0 text-[hsl(var(--primary))]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 4: PRIVACY */}
        {activeTab === "privacy" && (
          <div className="space-y-4">
            {isPdf ? (
              <div className="rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.35)] p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Shield
                    className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[hsl(var(--foreground))]">
                    PDF Metadata Dictionary Cleaner
                  </span>
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {plannedOperation.incompatibleReason}
                </p>
                <Link
                  href="/privacy-cleaner"
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "w-full min-h-[44px] justify-between",
                  })}
                >
                  <span>Open Privacy Cleaner</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.35)] p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Shield
                    className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[hsl(var(--foreground))]">
                    Image EXIF &amp; GPS Audit
                  </span>
                </div>

                {!activeFile ? (
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">
                    Select an image file to inspect embedded camera or GPS tags.
                  </p>
                ) : metadataExif ? (
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-[var(--radius-sm)] bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-300 flex items-center gap-2 font-medium">
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Embedded EXIF metadata detected</span>
                    </div>
                    <ul className="space-y-1 text-xs font-mono text-[hsl(var(--muted-foreground))]">
                      {Boolean(metadataExif.latitude) && (
                        <li>• GPS Coordinates embedded</li>
                      )}
                      {Boolean(metadataExif.Make) && (
                        <li>• Camera Make: {String(metadataExif.Make)}</li>
                      )}
                      {Boolean(metadataExif.Model) && (
                        <li>• Device Model: {String(metadataExif.Model)}</li>
                      )}
                      {Boolean(metadataExif.DateTimeOriginal) && (
                        <li>• Captured: {String(metadataExif.DateTimeOriginal)}</li>
                      )}
                    </ul>
                  </div>
                ) : metadataScanned ? (
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>No sensitive GPS or camera metadata found.</span>
                  </p>
                ) : (
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">
                    Scanning local file headers…
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: DELIVER */}
        {activeTab === "deliver" && (
          <div className="space-y-4">
            {activeFile?.outputBlob ? (
              <div className="space-y-4">
                <div className="rounded-[var(--radius)] border border-emerald-600/35 bg-emerald-500/10 p-4 text-center space-y-1.5">
                  <CheckCircle2
                    className="h-7 w-7 mx-auto text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-sm font-bold text-[hsl(var(--foreground))]">
                    Output Ready Locally
                  </h3>
                  <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400 break-all">
                    {activeFile.outputName || activeFile.name}
                  </p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">
                    Available here and in the bottom Download Dock.
                  </p>
                </div>

                <BeforeAfterStats
                  originalSize={activeFile.size}
                  outputSize={activeFile.outputSize ?? activeFile.outputBlob.size}
                  originalDimensions={
                    activeFile.width && activeFile.height
                      ? `${activeFile.width}×${activeFile.height}`
                      : undefined
                  }
                  outputDimensions={
                    activeFile.outputWidth && activeFile.outputHeight
                      ? `${activeFile.outputWidth}×${activeFile.outputHeight}`
                      : undefined
                  }
                />

                <div className="space-y-2">
                  <Button
                    type="button"
                    onClick={onDownloadSingle}
                    className="w-full min-h-[46px] font-semibold"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Finished File
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onReuseOutput(activeFile.id)}
                    className="w-full min-h-[44px]"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Reuse Output as Next Input
                  </Button>

                  {readyOutputCount > 1 && (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={onDownloadAllZip}
                      className="w-full min-h-[44px]"
                    >
                      <Archive className="h-4 w-4" aria-hidden="true" />
                      Download All Ready ({readyOutputCount}) ZIP
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-[var(--radius)] border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.25)] p-6 text-center space-y-3">
                <p className="font-display text-sm font-semibold text-[hsl(var(--foreground))]">
                  No Processed Output Yet
                </p>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {activeFile
                    ? "Switch to Optimize, Transform, Convert, or Privacy to process this file inside browser RAM."
                    : "Add a file to the workspace queue first, then configure and run an operation."}
                </p>
                {readyOutputCount > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onDownloadAllZip}
                    className="w-full min-h-[44px]"
                  >
                    <Archive className="h-4 w-4" aria-hidden="true" />
                    Download Other Ready Files ({readyOutputCount}) ZIP
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pinned Pre-Execution Plan & Action Footer */}
      {activeTab !== "deliver" ? (
        <div
          className={cn(
            "p-4 border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] space-y-2.5",
            hasActiveDeliveries && "lg:pb-20"
          )}
        >
          {activeFile && (
            <div className="rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-xs space-y-0.5">
              <p className="font-mono font-semibold text-[hsl(var(--foreground))] truncate">
                {plannedOperation.actionTitle}
              </p>
              <p className="text-[hsl(var(--muted-foreground))] leading-snug">
                {plannedOperation.detailText}
              </p>
            </div>
          )}

          <Button
            type="button"
            onClick={onRunOperation}
            disabled={!plannedOperation.canExecute || isProcessing}
            className="w-full min-h-[48px] font-bold text-sm"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Processing Locally…
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                {plannedOperation.ctaLabel}
              </>
            )}
          </Button>

          {compatibleBatchCount > 1 && plannedOperation.canExecute && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isProcessing}
              onClick={onRunBatchCompatible}
              className="w-full min-h-[40px] text-xs font-semibold"
            >
              Run on All {compatibleBatchCount} Compatible Files
            </Button>
          )}

          <p className="text-xs text-center text-[hsl(var(--muted-foreground))] font-mono">
            Ctrl+Enter to run · Ctrl+Z undo · Zero uploads
          </p>
        </div>
      ) : (
        <div
          className={cn(
            "px-4 py-3 border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))]",
            hasActiveDeliveries && "lg:pb-20"
          )}
        >
          <p className="text-xs text-center text-[hsl(var(--muted-foreground))] font-mono">
            Ctrl+Z undo · Stored in browser RAM
          </p>
        </div>
      )}
    </aside>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Workflow,
  Plus,
  Trash2,
  ArrowDown,
  ArrowUp,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  Minimize2,
  Maximize2,
  RefreshCw,
  Shield,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Archive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { useFileStore } from "@/stores/fileStore";
import { useToast } from "@/components/ui/toaster";
import { WorkflowStep } from "@/types";
import { resizeImage } from "@/lib/image/resize";
import { convertImage } from "@/lib/image/convert";
import { compressImage } from "@/lib/image/compress";
import { stripImageMetadata } from "@/lib/image/metadata";
import { downloadAsZip } from "@/lib/zip";
import { formatBytes, getExtensionFromMime } from "@/lib/file-utils";
import { ToolPageShell } from "@/components/ui/ToolPageShell";

const STARTER_PRESETS: { name: string; description: string; steps: WorkflowStep[] }[] = [
  {
    name: "Website Images",
    description: "Resize to 1920px → Convert WebP → Compress 82% → Strip EXIF",
    steps: [
      {
        id: "step-1",
        type: "resize",
        label: "Resize to Max 1920px",
        description: "Scale resolution down to optimal standard desktop dimensions",
        config: { targetWidth: 1920, targetHeight: 1080 },
      },
      {
        id: "step-2",
        type: "convert",
        label: "Convert to WebP",
        description: "Switch to high-performance modern web format",
        config: { targetFormat: "image/webp" },
      },
      {
        id: "step-3",
        type: "compress",
        label: "Compress (82% Quality)",
        description: "Balanced compression preserving visual sharpness",
        config: { qualityPct: 82 },
      },
      {
        id: "step-4",
        type: "strip_metadata",
        label: "Strip Privacy Metadata",
        description: "Eliminate camera and GPS tags before publishing",
        config: { stripExif: true },
      },
    ],
  },
  {
    name: "Email Safe Images",
    description: "Resize to 1280px → Compress 70% → Standard JPG",
    steps: [
      {
        id: "step-1",
        type: "resize",
        label: "Resize to 1280px",
        description: "Ensure image fits standard email viewport",
        config: { targetWidth: 1280, targetHeight: 720 },
      },
      {
        id: "step-2",
        type: "compress",
        label: "Compress (70% Quality)",
        description: "Lightweight file weight for fast sending",
        config: { qualityPct: 70 },
      },
      {
        id: "step-3",
        type: "convert",
        label: "Convert to JPG",
        description: "Universal compatibility with Outlook & Apple Mail",
        config: { targetFormat: "image/jpeg" },
      },
    ],
  },
  {
    name: "WhatsApp / Chat",
    description: "Compress 75% → Strip GPS Location Data",
    steps: [
      {
        id: "step-1",
        type: "compress",
        label: "Compress (75% Quality)",
        description: "Under 1 MB threshold for fast mobile sharing",
        config: { qualityPct: 75 },
      },
      {
        id: "step-2",
        type: "strip_metadata",
        label: "Strip GPS Location",
        description: "Prevent physical location leakage in group chats",
        config: { stripGps: true },
      },
    ],
  },
  {
    name: "Fast Upload & Rename",
    description: "Resize 1024px → WebP → Rename sequence (asset_###)",
    steps: [
      {
        id: "step-1",
        type: "resize",
        label: "Resize to 1024px",
        description: "Compact web thumbnail resolution",
        config: { targetWidth: 1024, targetHeight: 768 },
      },
      {
        id: "step-2",
        type: "convert",
        label: "Convert to WebP",
        description: "Modern web image format",
        config: { targetFormat: "image/webp" },
      },
      {
        id: "step-3",
        type: "rename",
        label: "Sequential Rename",
        description: "Standardize file naming pattern",
        config: { renamePattern: "asset_###" },
      },
    ],
  },
];

export function WorkflowBuilder() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    files: storeFiles,
    addFiles,
    pushDownload,
    setLatestDeliveredFile,
    triggerSupportPrompt,
  } = useFileStore();

  const [steps, setSteps] = useState<WorkflowStep[]>(STARTER_PRESETS[0].steps);
  const [workflowFiles, setWorkflowFiles] = useState<File[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentFileIdx, setCurrentFileIdx] = useState<number>(-1);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(-1);
  const [completedResults, setCompletedResults] = useState<{ name: string; blob: Blob; size: number }[]>([]);

  // Auto-populate from workspace
  useEffect(() => {
    if (workflowFiles.length === 0 && storeFiles.length > 0) {
      const imgs = storeFiles.filter((f) => f.type.startsWith("image/")).map((f) => f.file);
      if (imgs.length > 0) setWorkflowFiles(imgs);
    }
  }, [storeFiles, workflowFiles.length]);

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const added = Array.from(e.target.files).filter((f) => f.type.startsWith("image/"));
      addFiles(added);
      setWorkflowFiles((prev) => [...prev, ...added]);
      e.target.value = "";
    }
  };

  const moveStep = (index: number, direction: "up" | "down") => {
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= steps.length) return;
    const copy = [...steps];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    setSteps(copy);
  };

  const removeStep = (index: number) => {
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  const addCustomStep = (type: WorkflowStep["type"]) => {
    const newStep: WorkflowStep = {
      id: `step-${Date.now()}`,
      type,
      label:
        type === "resize"
          ? "Resize Dimensions"
          : type === "convert"
          ? "Convert Format"
          : type === "compress"
          ? "Compress Quality"
          : type === "strip_metadata"
          ? "Strip Metadata"
          : "Sequential Rename",
      description: "Custom pipeline operation",
      config:
        type === "resize"
          ? { targetWidth: 1920, targetHeight: 1080 }
          : type === "convert"
          ? { targetFormat: "image/webp" }
          : type === "compress"
          ? { qualityPct: 80 }
          : type === "rename"
          ? { renamePattern: "processed_###" }
          : { stripExif: true },
    };
    setSteps((prev) => [...prev, newStep]);
  };

  const runWorkflow = async () => {
    if (workflowFiles.length === 0 || steps.length === 0) return;
    setIsExecuting(true);
    setCompletedResults([]);

    const outputs: { name: string; blob: Blob; size: number }[] = [];

    for (let fIdx = 0; fIdx < workflowFiles.length; fIdx++) {
      setCurrentFileIdx(fIdx);
      let curFile = workflowFiles[fIdx];
      let curBlob: Blob = curFile;
      let curName = curFile.name;

      for (let sIdx = 0; sIdx < steps.length; sIdx++) {
        setCurrentStepIdx(sIdx);
        const step = steps[sIdx];

        try {
          if (step.type === "resize" && step.config.targetWidth && step.config.targetHeight) {
            const res = await resizeImage(curFile, {
              width: step.config.targetWidth,
              height: step.config.targetHeight,
              maintainAspectRatio: true,
            });
            curBlob = res.blob;
            curFile = new File([curBlob], curName, { type: curBlob.type });
          } else if (step.type === "convert" && step.config.targetFormat) {
            const res = await convertImage(curFile, {
              targetFormat: step.config.targetFormat,
              quality: (step.config.qualityPct || 85) / 100,
            });
            curBlob = res.blob;
            curName = res.outputFilename;
            curFile = new File([curBlob], curName, { type: step.config.targetFormat });
          } else if (step.type === "compress") {
            const res = await compressImage(curFile, {
              mode: "quality",
              quality: (step.config.qualityPct || 80) / 100,
            });
            curBlob = res.blob;
            curFile = new File([curBlob], curName, { type: curBlob.type });
          } else if (step.type === "strip_metadata") {
            const res = await stripImageMetadata(curFile);
            curBlob = res.blob;
            curFile = new File([curBlob], curName, { type: curBlob.type });
          } else if (step.type === "rename" && step.config.renamePattern) {
            const ext = curName.split(".").pop() || "jpg";
            const num = fIdx + 1;
            const hashMatch = step.config.renamePattern.match(/#+/);
            const padding = hashMatch ? hashMatch[0].length : 3;
            const paddedNum = String(num).padStart(padding, "0");
            curName = `${step.config.renamePattern.replace(/#+/, paddedNum)}.${ext}`;
          }
        } catch (err) {
          console.error(`Workflow step failed for ${curName}:`, err);
        }
      }

      outputs.push({ name: curName, blob: curBlob, size: curBlob.size });
    }

    setCompletedResults(outputs);
    setIsExecuting(false);
    setCurrentFileIdx(-1);
    setCurrentStepIdx(-1);

    // Automatically package ZIP
    if (outputs.length > 0) {
      outputs.forEach((o) => {
        pushDownload({
          fileName: o.name,
          originalSize: o.size,
          outputSize: o.size,
          savingsPct: 0,
          status: "ready",
          blob: o.blob,
        });
      });

      setLatestDeliveredFile({
        id: `deliv-${Date.now()}`,
        fileName: "filefixer-workflow-output.zip",
        originalSize: totalInputSize,
        outputSize: outputs.reduce((acc, o) => acc + o.size, 0),
        status: "downloaded",
        timestamp: Date.now(),
      });
      triggerSupportPrompt();

      toast({
        title: "Workflow completed",
        description: `Successfully processed ${outputs.length} file(s) across ${steps.length} steps.`,
        variant: "success",
      });

      await downloadAsZip(
        outputs.map((o) => ({ filename: o.name, blob: o.blob })),
        "filefixer-workflow-output.zip"
      );
    }
  };

  const totalInputSize = workflowFiles.reduce((acc, f) => acc + f.size, 0);
  const totalOutputSize = completedResults.reduce((acc, f) => acc + f.size, 0);
  const totalSaved = totalInputSize > totalOutputSize ? totalInputSize - totalOutputSize : 0;
  const savedPct = totalInputSize > 0 ? (totalSaved / totalInputSize) * 100 : 0;

  return (
    <ToolPageShell
      icon={Workflow}
      title="Visual Workflow Builder"
      description="Combine multiple file operations into automated sequential pipelines. Resize, convert, compress, and strip metadata in one private browser run."
      backHref="/tools"
      backLabel="All Tools"
      formats={["JPG", "PNG", "WEBP"]}
    >
      <div className="space-y-8 animate-fade-in">
        {/* Starter Presets Bar */}
        <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 sm:p-5 space-y-3">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[hsl(var(--primary))] flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> Starter Workflows
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {STARTER_PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setSteps(p.steps)}
                className="p-3.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-left hover:border-[hsl(var(--primary))] transition-colors group min-h-[44px] cursor-pointer"
              >
                <p className="text-xs font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))]">
                  {p.name}
                </p>
                <p className="text-[11px] text-[hsl(var(--muted-foreground))] mt-1 line-clamp-2">
                  {p.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Workflow Chain Stage */}
        <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[hsl(var(--border))] pb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold font-display tracking-tight text-[hsl(var(--foreground))]">
                Pipeline Steps (<span className="tabular-nums font-mono">{steps.length}</span>)
              </h2>
              <Badge variant="outline" className="text-xs font-mono">
                Executes Top-to-Bottom
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSteps(STARTER_PRESETS[0].steps)}
                className="text-xs min-h-[44px]"
              >
                <RotateCcw className="h-3.5 w-3.5 mr-1" /> Reset
              </Button>
            </div>
          </div>

          {/* Steps List */}
          <div className="space-y-3">
            {steps.map((step, idx) => {
              const isCurrent = isExecuting && currentStepIdx === idx;
              return (
                <div
                  key={step.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border transition-colors ${
                    isCurrent
                      ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)] ring-2 ring-[hsl(var(--primary)/0.3)]"
                      : "border-[hsl(var(--border))] bg-[hsl(var(--background))]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--primary)/0.12)] font-mono text-xs font-bold text-[hsl(var(--primary))] tabular-nums">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[hsl(var(--foreground))]">
                        {step.label}
                      </h3>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Inline config adjustment */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    {step.type === "compress" && (
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[hsl(var(--muted-foreground))]">Quality:</span>
                        <span className="font-mono font-bold text-[hsl(var(--primary))] tabular-nums">
                          {step.config.qualityPct}%
                        </span>
                      </div>
                    )}

                    {/* Move Up / Down Buttons */}
                    <div className="flex items-center gap-1.5 border-l border-[hsl(var(--border))] pl-2">
                      <button
                        type="button"
                        onClick={() => moveStep(idx, "up")}
                        disabled={idx === 0}
                        className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[hsl(var(--border))] disabled:opacity-30 hover:bg-[hsl(var(--secondary))] transition-colors"
                        aria-label="Move step up"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveStep(idx, "down")}
                        disabled={idx === steps.length - 1}
                        className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[hsl(var(--border))] disabled:opacity-30 hover:bg-[hsl(var(--secondary))] transition-colors"
                        aria-label="Move step down"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeStep(idx)}
                        className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--destructive)/0.1)] hover:text-[hsl(var(--destructive))] transition-colors"
                        aria-label="Remove step"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Step Chips */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[hsl(var(--muted-foreground))] mr-1">
              + Add Operation:
            </span>
            <button
              type="button"
              onClick={() => addCustomStep("resize")}
              className="text-xs font-semibold px-3.5 min-h-[44px] rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] transition-colors bg-[hsl(var(--card))]"
            >
              + Resize
            </button>
            <button
              type="button"
              onClick={() => addCustomStep("convert")}
              className="text-xs font-semibold px-3.5 min-h-[44px] rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] transition-colors bg-[hsl(var(--card))]"
            >
              + Convert WebP
            </button>
            <button
              type="button"
              onClick={() => addCustomStep("compress")}
              className="text-xs font-semibold px-3.5 min-h-[44px] rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] transition-colors bg-[hsl(var(--card))]"
            >
              + Compress
            </button>
            <button
              type="button"
              onClick={() => addCustomStep("strip_metadata")}
              className="text-xs font-semibold px-3.5 min-h-[44px] rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] transition-colors bg-[hsl(var(--card))]"
            >
              + Strip Metadata
            </button>
            <button
              type="button"
              onClick={() => addCustomStep("rename")}
              className="text-xs font-semibold px-3.5 min-h-[44px] rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] transition-colors bg-[hsl(var(--card))]"
            >
              + Sequential Rename
            </button>
          </div>
        </div>

        {/* Target Files & Execution Box */}
        <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8 space-y-6">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleAddFiles}
            className="hidden"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-[hsl(var(--foreground))]">
                Target Files (<span className="tabular-nums font-mono">{workflowFiles.length}</span>)
              </h3>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                {workflowFiles.length > 0 ? (
                  <span className="tabular-nums font-mono">{formatBytes(totalInputSize)} total input weight</span>
                ) : (
                  "Select images to run through this workflow"
                )}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[44px]"
              >
                <Plus className="h-4 w-4 mr-1" /> Add Images
              </Button>
              {workflowFiles.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setWorkflowFiles([])}
                  className="min-h-[44px] text-[hsl(var(--destructive))] hover:bg-[hsl(var(--destructive)/0.1)]"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>

          {/* Execution Summary / Progress */}
          {isExecuting && (
            <div className="rounded-xl border border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--primary)/0.08)] p-4 space-y-2 text-center animate-fade-in">
              <div className="flex items-center justify-center gap-2 text-sm font-bold text-[hsl(var(--primary))]">
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing File{" "}
                <span className="tabular-nums font-mono">
                  {currentFileIdx + 1}
                </span>{" "}
                of{" "}
                <span className="tabular-nums font-mono">
                  {workflowFiles.length}
                </span>
                ...
              </div>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Running step: {steps[currentStepIdx]?.label || "Processing"}
              </p>
            </div>
          )}

          {/* Finished Delivery Card */}
          {completedResults.length > 0 && !isExecuting && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-4 animate-scale-in">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                  <span className="text-sm font-bold text-[hsl(var(--foreground))]">
                    Pipeline Complete • <span className="tabular-nums font-mono">{completedResults.length}</span> Files Delivered
                  </span>
                </div>
                <Badge variant="outline" className="text-xs text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
                  Saved {formatBytes(totalSaved)} ({savedPct.toFixed(0)}%)
                </Badge>
              </div>

              <Button
                onClick={async () => {
                  await downloadAsZip(
                    completedResults.map((o) => ({ filename: o.name, blob: o.blob })),
                    "filefixer-workflow-output.zip"
                  );
                  triggerSupportPrompt();
                }}
                className="w-full min-h-[48px] bg-[hsl(var(--success))] hover:bg-[hsl(var(--success)/0.9)] text-[hsl(var(--success-foreground))] font-semibold"
              >
                <Archive className="h-4 w-4 mr-2" /> Download Output ZIP
              </Button>
            </div>
          )}

          {/* Primary Run Button */}
          <Button
            onClick={runWorkflow}
            disabled={workflowFiles.length === 0 || steps.length === 0 || isExecuting}
            className="w-full min-h-[50px] font-bold text-sm"
          >
            {isExecuting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Running Pipeline...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Run Workflow on <span className="tabular-nums font-mono mx-1">{workflowFiles.length}</span>{" "}
                {workflowFiles.length === 1 ? "File" : "Files"}
              </>
            )}
          </Button>
        </div>
      </div>
    </ToolPageShell>
  );
}

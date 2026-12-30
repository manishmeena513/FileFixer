"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { Upload } from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { computeOptimizationScore } from "@/lib/score";
import { compressImage } from "@/lib/image/compress";
import { resizeImage } from "@/lib/image/resize";
import { convertImage } from "@/lib/image/convert";
import { transformImage } from "@/lib/image/transform";
import { stripImageMetadata, readImageMetadata } from "@/lib/image/metadata";
import { smartCompress } from "@/lib/smartCompress";
import { compressPDF } from "@/lib/pdf/compress";
import { triggerDownload, SupportedImageFormat } from "@/lib/file-utils";
import { addHistoryRecord } from "@/lib/storage/history";
import { downloadAsZip } from "@/lib/zip";
import { useToast } from "@/components/ui/toaster";
import type { ManagedFile } from "@/types";
import {
  WorkspaceTab,
  isAcceptedWorkspaceFile,
  isImageManagedFile,
  isPdfManagedFile,
  describePlannedOperation,
} from "./workspaceTypes";
import { WorkspaceFileTray } from "./WorkspaceFileTray";
import { WorkspaceCanvas } from "./WorkspaceCanvas";
import { WorkspaceOperationsDock } from "./WorkspaceOperationsDock";

function isEditableKeyboardTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function WorkspaceView() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    files,
    activeFileId,
    setActiveFileId,
    addFiles,
    removeFile,
    moveFile,
    clearFiles,
    updateStatus,
    promoteOutputToInput,
    undo,
    redo,
    pushFileHistory,
    pushDownload,
    downloadQueue,
    setLatestDeliveredFile,
    projects,
    activeProjectId,
    createProject,
    deleteProject,
    setActiveProjectId,
  } = useFileStore();

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("optimize");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeProcessLabel, setActiveProcessLabel] = useState<string | null>(null);
  const [isWorkbenchDragging, setIsWorkbenchDragging] = useState(false);
  const [dropWarning, setDropWarning] = useState<string | null>(null);

  // Operation parameters
  const [qualityPct, setQualityPct] = useState<number>(82);
  const [targetSizeMB, setTargetSizeMB] = useState<number>(1);
  const [useTargetSize, setUseTargetSize] = useState<boolean>(false);
  const [dimOverride, setDimOverride] = useState<{
    fileId: string;
    width: number;
    height: number;
  } | null>(null);
  const [maintainAspect, setMaintainAspect] = useState<boolean>(true);
  const [targetFormat, setTargetFormat] =
    useState<SupportedImageFormat>("image/webp");
  const [exifResult, setExifResult] = useState<{
    fileId: string;
    exif: Record<string, unknown> | null;
  } | null>(null);

  const displayedFiles = useMemo(() => {
    if (!activeProjectId) return files;
    return files.filter((f) => f.projectId === activeProjectId);
  }, [files, activeProjectId]);

  const activeFile = useMemo(() => {
    return (
      displayedFiles.find((f) => f.id === activeFileId) ||
      displayedFiles[0] ||
      files.find((f) => f.id === activeFileId) ||
      files[0] ||
      null
    );
  }, [displayedFiles, files, activeFileId]);

  const targetWidth =
    activeFile && dimOverride?.fileId === activeFile.id
      ? dimOverride.width
      : (activeFile?.width ?? 1920);
  const targetHeight =
    activeFile && dimOverride?.fileId === activeFile.id
      ? dimOverride.height
      : (activeFile?.height ?? 1080);

  const metadataScanned = Boolean(
    activeFile && exifResult?.fileId === activeFile.id
  );
  const metadataExif =
    activeFile && exifResult?.fileId === activeFile.id ? exifResult.exif : null;

  // Scan EXIF when Privacy tab opens or active file changes
  useEffect(() => {
    let cancelled = false;
    if (
      activeTab === "privacy" &&
      activeFile &&
      isImageManagedFile(activeFile)
    ) {
      readImageMetadata(activeFile.file)
        .then((exif) => {
          if (cancelled) return;
          setExifResult({
            fileId: activeFile.id,
            exif: exif ? (exif as unknown as Record<string, unknown>) : null,
          });
        })
        .catch(() => {
          if (cancelled) return;
          setExifResult({ fileId: activeFile.id, exif: null });
        });
    }
    return () => {
      cancelled = true;
    };
  }, [activeTab, activeFile]);

  const score = useMemo(() => {
    if (!activeFile) return null;
    return computeOptimizationScore({
      name: activeFile.name,
      size: activeFile.size,
      type: activeFile.type,
      width: activeFile.width,
      height: activeFile.height,
      outputSize: activeFile.outputSize,
      outputType: activeFile.outputBlob?.type,
      hasExif: Boolean(metadataExif),
      hasGps: Boolean(metadataExif?.latitude || metadataExif?.longitude),
      metadataCleaned: activeFile.name.includes("_clean"),
    });
  }, [activeFile, metadataExif]);

  const canUndo = Boolean(activeFile && (activeFile.historyIndex ?? 0) > 0);
  const canRedo = Boolean(
    activeFile &&
      activeFile.historyStack &&
      (activeFile.historyIndex ?? 0) < activeFile.historyStack.length - 1
  );

  // Preview Object URLs (revoked cleanly on swap/unmount)
  const [previewEntry, setPreviewEntry] = useState<{
    blob: Blob;
    url: string;
  } | null>(null);
  const [outputEntry, setOutputEntry] = useState<{
    blob: Blob;
    url: string;
  } | null>(null);

  useEffect(() => {
    const fileBlob = activeFile?.file;
    if (!fileBlob) return;
    let revoked = false;
    const url = URL.createObjectURL(fileBlob);
    queueMicrotask(() => {
      if (!revoked) setPreviewEntry({ blob: fileBlob, url });
    });
    return () => {
      revoked = true;
      URL.revokeObjectURL(url);
    };
  }, [activeFile?.file]);

  useEffect(() => {
    const outBlob = activeFile?.outputBlob;
    if (!outBlob) return;
    let revoked = false;
    const url = URL.createObjectURL(outBlob);
    queueMicrotask(() => {
      if (!revoked) setOutputEntry({ blob: outBlob, url });
    });
    return () => {
      revoked = true;
      URL.revokeObjectURL(url);
    };
  }, [activeFile?.outputBlob]);

  const activePreviewUrl =
    activeFile?.file && previewEntry?.blob === activeFile.file
      ? previewEntry.url
      : null;
  const activeOutputUrl =
    activeFile?.outputBlob && outputEntry?.blob === activeFile.outputBlob
      ? outputEntry.url
      : null;

  const loadIncomingFiles = useCallback(
    (incoming: File[]) => {
      if (incoming.length === 0) return;
      const accepted = incoming.filter(isAcceptedWorkspaceFile);
      const rejected = incoming.length - accepted.length;

      if (accepted.length === 0) {
        const msg = `Unsupported file (${incoming[0]?.name}). Workspace accepts images (JPG, PNG, WebP, SVG) and PDFs.`;
        setDropWarning(msg);
        toast({
          title: "Unsupported file format",
          description: msg,
          variant: "error",
        });
        return;
      }

      if (rejected > 0) {
        setDropWarning(
          `Skipped ${rejected} unsupported file${rejected === 1 ? "" : "s"}. Added ${accepted.length} valid file${accepted.length === 1 ? "" : "s"}.`
        );
      } else {
        setDropWarning(null);
      }

      addFiles(accepted, activeProjectId || undefined);
    },
    [addFiles, activeProjectId, toast]
  );

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      loadIncomingFiles(Array.from(e.target.files));
      e.target.value = "";
    }
  };

  // Aspect-ratio aware resize input updates
  const handleWidthChange = (nextW: number) => {
    if (!activeFile) return;
    let nextH = targetHeight;
    if (
      maintainAspect &&
      activeFile.width &&
      activeFile.height &&
      nextW > 0
    ) {
      const ratio = activeFile.height / activeFile.width;
      nextH = Math.max(1, Math.round(nextW * ratio));
    }
    setDimOverride({ fileId: activeFile.id, width: nextW, height: nextH });
  };

  const handleHeightChange = (nextH: number) => {
    if (!activeFile) return;
    let nextW = targetWidth;
    if (
      maintainAspect &&
      activeFile.width &&
      activeFile.height &&
      nextH > 0
    ) {
      const ratio = activeFile.width / activeFile.height;
      nextW = Math.max(1, Math.round(nextH * ratio));
    }
    setDimOverride({ fileId: activeFile.id, width: nextW, height: nextH });
  };

  const handleApplyPresetWidth = (presetW: number) => {
    if (!activeFile) return;
    let nextH = targetHeight;
    if (activeFile.width && activeFile.height && presetW > 0) {
      const ratio = activeFile.height / activeFile.width;
      nextH = Math.max(1, Math.round(presetW * ratio));
    }
    setDimOverride({ fileId: activeFile.id, width: presetW, height: nextH });
  };

  const plannedOperation = useMemo(
    () =>
      describePlannedOperation({
        activeFile,
        activeTab,
        qualityPct,
        useTargetSize,
        targetSizeMB,
        targetWidth,
        targetHeight,
        targetFormat,
      }),
    [
      activeFile,
      activeTab,
      qualityPct,
      useTargetSize,
      targetSizeMB,
      targetWidth,
      targetHeight,
      targetFormat,
    ]
  );

  const compatibleBatchFiles = useMemo(() => {
    if (activeTab === "deliver") return [];
    return displayedFiles.filter((f) => {
      if (activeTab === "optimize") {
        return isImageManagedFile(f) || isPdfManagedFile(f);
      }
      return isImageManagedFile(f);
    });
  }, [displayedFiles, activeTab]);

  const executeFileOperation = useCallback(
    async (fileItem: ManagedFile) => {
      const isImg = isImageManagedFile(fileItem);
      const isPdf = isPdfManagedFile(fileItem);

      let resultBlob: Blob | null = null;
      let outputName = fileItem.name;
      let actionLabel = "Processed";
      let nextW = fileItem.width;
      let nextH = fileItem.height;

      if (activeTab === "optimize") {
        if (useTargetSize && !isPdf) {
          actionLabel = `Smart Compress to ${targetSizeMB} MB`;
          const smartRes = await smartCompress(fileItem.file, targetSizeMB);
          resultBlob = smartRes.bestBlob;
        } else if (isImg) {
          actionLabel = `Compress (${qualityPct}%)`;
          const res = await compressImage(fileItem.file, {
            mode: "quality",
            quality: qualityPct / 100,
          });
          resultBlob = res.blob;
        } else if (isPdf) {
          actionLabel = "Compress PDF";
          const res = await compressPDF(fileItem.file);
          resultBlob = res.blob;
        }
      } else if (activeTab === "transform" && isImg) {
        const safeW = Math.max(1, Math.round(targetWidth) || fileItem.width || 1);
        const safeH = Math.max(1, Math.round(targetHeight) || fileItem.height || 1);
        actionLabel = `Resize to ${safeW}×${safeH}`;
        const res = await resizeImage(fileItem.file, {
          width: safeW,
          height: safeH,
          maintainAspectRatio: maintainAspect,
        });
        resultBlob = res.blob;
        nextW = res.width;
        nextH = res.height;
      } else if (activeTab === "convert" && isImg) {
        actionLabel = `Convert to ${targetFormat.replace("image/", "").toUpperCase()}`;
        const res = await convertImage(fileItem.file, {
          targetFormat,
          quality: qualityPct / 100,
        });
        resultBlob = res.blob;
        outputName = res.outputFilename;
      } else if (activeTab === "privacy" && isImg) {
        actionLabel = "Strip Privacy Metadata";
        const res = await stripImageMetadata(fileItem.file);
        resultBlob = res.blob;
        const ext = fileItem.name.includes(".")
          ? fileItem.name.split(".").pop()
          : "png";
        outputName = `${fileItem.name.replace(/\.[^/.]+$/, "")}_clean.${ext}`;
      }

      if (!resultBlob) {
        throw new Error(
          `Operation "${activeTab}" is not supported for ${fileItem.name}.`
        );
      }

      const nextFile = new File([resultBlob], outputName, {
        type: resultBlob.type || fileItem.type,
      });

      pushFileHistory(
        fileItem.id,
        actionLabel,
        nextFile,
        resultBlob,
        outputName,
        nextW,
        nextH
      );

      useFileStore.getState().setOutput(
        fileItem.id,
        resultBlob,
        outputName,
        resultBlob.size,
        nextW,
        nextH
      );

      const savingsPct =
        fileItem.size > resultBlob.size
          ? ((fileItem.size - resultBlob.size) / fileItem.size) * 100
          : 0;

      pushDownload({
        fileName: outputName,
        originalSize: fileItem.size,
        outputSize: resultBlob.size,
        savingsPct,
        status: "ready",
        blob: resultBlob,
      });

      try {
        await addHistoryRecord({
          filename: fileItem.name,
          tool: `Workspace: ${actionLabel}`,
          originalSize: fileItem.size,
          outputSize: resultBlob.size,
        });
      } catch {
        // Ignore IndexedDB quota/privacy mode failures
      }

      return outputName;
    },
    [
      activeTab,
      useTargetSize,
      targetSizeMB,
      qualityPct,
      targetWidth,
      targetHeight,
      maintainAspect,
      targetFormat,
      pushFileHistory,
      pushDownload,
    ]
  );

  const handleRunOperation = useCallback(async () => {
    if (!activeFile || !plannedOperation.canExecute || isProcessing) return;

    setIsProcessing(true);
    setActiveProcessLabel(plannedOperation.actionTitle);
    updateStatus(activeFile.id, "processing");

    try {
      const outputName = await executeFileOperation(activeFile);
      toast({
        title: "Processed locally",
        description: `${outputName} is ready in the Deliver tab and Download Dock.`,
        variant: "success",
      });
      setActiveTab("deliver");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to process file";
      updateStatus(activeFile.id, "error", message);
      toast({
        title: "Processing failed",
        description: message,
        variant: "error",
      });
    } finally {
      setIsProcessing(false);
      setActiveProcessLabel(null);
    }
  }, [
    activeFile,
    plannedOperation.canExecute,
    plannedOperation.actionTitle,
    isProcessing,
    updateStatus,
    executeFileOperation,
    toast,
  ]);

  const handleRunBatchCompatible = async () => {
    if (compatibleBatchFiles.length === 0 || isProcessing) return;

    setIsProcessing(true);
    setActiveProcessLabel(
      `${plannedOperation.actionTitle} (${compatibleBatchFiles.length} files)`
    );

    let successCount = 0;
    for (const item of compatibleBatchFiles) {
      updateStatus(item.id, "processing");
      try {
        await executeFileOperation(item);
        successCount++;
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to process file";
        updateStatus(item.id, "error", message);
      }
    }

    setIsProcessing(false);
    setActiveProcessLabel(null);

    if (successCount > 0) {
      toast({
        title: "Batch completed",
        description: `Processed ${successCount} of ${compatibleBatchFiles.length} file(s). Open Download Dock or Deliver tab to save outputs.`,
        variant: "success",
      });
      setActiveTab("deliver");
    } else {
      toast({
        title: "Batch failed",
        description: "No files could be processed cleanly.",
        variant: "error",
      });
    }
  };

  // Wire Ctrl+Enter (Run), Ctrl+Z (Undo), Ctrl+Shift+Z / Ctrl+Y (Redo)
  const runOperationRef = useRef(handleRunOperation);
  useEffect(() => {
    runOperationRef.current = handleRunOperation;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableKeyboardTarget(e.target)) return;

      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        if (!activeFile || !plannedOperation.canExecute || isProcessing) return;
        e.preventDefault();
        runOperationRef.current();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        if (!activeFile || isProcessing) return;
        if (e.shiftKey && canRedo) {
          e.preventDefault();
          redo(activeFile.id);
        } else if (!e.shiftKey && canUndo) {
          e.preventDefault();
          undo(activeFile.id);
        }
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        if (!activeFile || isProcessing || !canRedo) return;
        e.preventDefault();
        redo(activeFile.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeFile, plannedOperation.canExecute, isProcessing, canUndo, canRedo, undo, redo]);

  const handleDeliverDownload = () => {
    if (!activeFile?.outputBlob) return;
    const name = activeFile.outputName || activeFile.name;
    triggerDownload(activeFile.outputBlob, name);

    setLatestDeliveredFile({
      id: `deliv-${Date.now()}`,
      fileName: name,
      originalSize: activeFile.size,
      outputSize: activeFile.outputSize ?? activeFile.outputBlob.size,
      status: "downloaded",
      blob: activeFile.outputBlob,
      timestamp: Date.now(),
    });
  };

  const readyOutputs = files.filter((f) => f.status === "done" && f.outputBlob);

  const handleDownloadAllZip = async () => {
    if (readyOutputs.length === 0) return;
    await downloadAsZip(
      readyOutputs.map((f) => ({
        blob: f.outputBlob!,
        filename: f.outputName || f.name,
      })),
      "filefixer-workspace.zip"
    );
  };

  const handleRotate = async (angle: 90 | 180 | 270) => {
    if (!activeFile || !isImageManagedFile(activeFile) || isProcessing) return;
    setIsProcessing(true);
    setActiveProcessLabel(`Rotate ${angle}°`);
    updateStatus(activeFile.id, "processing");
    try {
      const blob = await transformImage(activeFile.file, { rotation: angle });
      const nextFile = new File([blob], activeFile.name, {
        type: blob.type || activeFile.type,
      });
      pushFileHistory(
        activeFile.id,
        `Rotate ${angle}°`,
        nextFile,
        blob,
        activeFile.name
      );
      useFileStore.getState().setOutput(activeFile.id, blob, activeFile.name, blob.size);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      updateStatus(activeFile.id, "error", msg);
      toast({ title: "Rotation failed", description: msg, variant: "error" });
    } finally {
      setIsProcessing(false);
      setActiveProcessLabel(null);
    }
  };

  const handleFlip = async (axis: "horizontal" | "vertical") => {
    if (!activeFile || !isImageManagedFile(activeFile) || isProcessing) return;
    setIsProcessing(true);
    setActiveProcessLabel(`Flip ${axis}`);
    updateStatus(activeFile.id, "processing");
    try {
      const blob = await transformImage(activeFile.file, {
        flipH: axis === "horizontal",
        flipV: axis === "vertical",
      });
      const nextFile = new File([blob], activeFile.name, {
        type: blob.type || activeFile.type,
      });
      pushFileHistory(
        activeFile.id,
        `Flip ${axis}`,
        nextFile,
        blob,
        activeFile.name
      );
      useFileStore.getState().setOutput(activeFile.id, blob, activeFile.name, blob.size);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      updateStatus(activeFile.id, "error", msg);
      toast({ title: "Flip failed", description: msg, variant: "error" });
    } finally {
      setIsProcessing(false);
      setActiveProcessLabel(null);
    }
  };

  return (
    <div
      onDrop={(e) => {
        e.preventDefault();
        setIsWorkbenchDragging(false);
        const dropped = Array.from(e.dataTransfer.files || []);
        if (dropped.length > 0 && displayedFiles.length > 0) {
          loadIncomingFiles(dropped);
        }
      }}
      onDragOver={(e) => {
        if (displayedFiles.length === 0) return;
        e.preventDefault();
        setIsWorkbenchDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.relatedTarget && e.currentTarget.contains(e.relatedTarget as Node)) {
          return;
        }
        setIsWorkbenchDragging(false);
      }}
      className="relative flex flex-col lg:flex-row min-h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-4rem)] bg-[hsl(var(--background))] min-w-0"
    >
      {/* Drag overlay for already-populated workbench */}
      {isWorkbenchDragging && displayedFiles.length > 0 && (
        <div className="pointer-events-none fixed inset-4 z-40 flex flex-col items-center justify-center rounded-[var(--radius-lg)] border-2 border-dashed border-[hsl(var(--primary))] bg-[hsl(var(--background)/0.92)] p-8 text-center">
          <Upload className="mb-3 h-8 w-8 text-[hsl(var(--primary))]" aria-hidden="true" />
          <p className="font-display text-lg font-bold text-[hsl(var(--foreground))]">
            Release to load files into Workspace
          </p>
          <p className="mt-1 text-xs font-mono text-[hsl(var(--muted-foreground))]">
            JPG, PNG, WebP, SVG &amp; PDF · Stored in browser memory
          </p>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,.pdf,application/pdf"
        onChange={handleAddFiles}
        className="hidden"
        aria-label="Add files to Workspace"
      />

      {/* 1. LEFT FILE QUEUE & PROJECTS */}
      <WorkspaceFileTray
        files={files}
        displayedFiles={displayedFiles}
        activeFile={activeFile}
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={setActiveProjectId}
        onCreateProject={(name) => createProject(name)}
        onDeleteProject={deleteProject}
        onSelectFile={setActiveFileId}
        onRemoveFile={removeFile}
        onMoveFile={moveFile}
        onClearFiles={clearFiles}
        onOpenAddDialog={() => fileInputRef.current?.click()}
      />

      {/* 2. CENTER INSPECTION CANVAS */}
      <WorkspaceCanvas
        activeFile={activeFile}
        activePreviewUrl={activePreviewUrl}
        activeOutputUrl={activeOutputUrl}
        score={score}
        canUndo={canUndo}
        canRedo={canRedo}
        isProcessing={isProcessing}
        activeProcessLabel={activeProcessLabel}
        dropWarning={dropWarning}
        onDismissDropWarning={() => setDropWarning(null)}
        onLoadIncomingFiles={loadIncomingFiles}
        onUndo={() => activeFile && undo(activeFile.id)}
        onRedo={() => activeFile && redo(activeFile.id)}
        onRetryResetError={(id) => updateStatus(id, "idle")}
      />

      {/* 3. RIGHT OPERATIONS DOCK */}
      <WorkspaceOperationsDock
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activeFile={activeFile}
        readyOutputCount={readyOutputs.length}
        hasActiveDeliveries={downloadQueue.length > 0}
        compatibleBatchCount={compatibleBatchFiles.length}
        isProcessing={isProcessing}
        plannedOperation={plannedOperation}
        qualityPct={qualityPct}
        onChangeQualityPct={setQualityPct}
        useTargetSize={useTargetSize}
        onToggleTargetSize={setUseTargetSize}
        targetSizeMB={targetSizeMB}
        onSelectTargetSizeMB={setTargetSizeMB}
        targetWidth={targetWidth}
        targetHeight={targetHeight}
        maintainAspect={maintainAspect}
        onToggleMaintainAspect={setMaintainAspect}
        onChangeWidth={handleWidthChange}
        onChangeHeight={handleHeightChange}
        onApplyPresetWidth={handleApplyPresetWidth}
        targetFormat={targetFormat}
        onSelectFormat={setTargetFormat}
        metadataExif={metadataExif}
        metadataScanned={metadataScanned}
        onRunOperation={handleRunOperation}
        onRunBatchCompatible={handleRunBatchCompatible}
        onRotate={handleRotate}
        onFlip={handleFlip}
        onDownloadSingle={handleDeliverDownload}
        onDownloadAllZip={handleDownloadAllZip}
        onReuseOutput={(id) => promoteOutputToInput(id)}
      />
    </div>
  );
}

import type { SupportedImageFormat } from "@/lib/file-utils";
import type { ManagedFile } from "@/types";

export type WorkspaceTab =
  | "optimize"
  | "transform"
  | "convert"
  | "privacy"
  | "deliver";

export interface PlannedOperationSummary {
  canExecute: boolean;
  actionTitle: string;
  ctaLabel: string;
  detailText: string;
  destinationText: string;
  historyToolLabel: string;
  incompatibleReason?: string;
}

export function isPdfManagedFile(file: Pick<ManagedFile, "type" | "name"> | null): boolean {
  if (!file) return false;
  return (
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  );
}

export function isImageManagedFile(file: Pick<ManagedFile, "type"> | null): boolean {
  if (!file) return false;
  return file.type.startsWith("image/");
}

export function isAcceptedWorkspaceFile(file: Pick<File, "type" | "name">): boolean {
  const mime = (file.type || "").toLowerCase();
  const name = file.name.toLowerCase();
  return (
    mime.startsWith("image/") ||
    mime === "application/pdf" ||
    name.endsWith(".pdf")
  );
}

export function describePlannedOperation(params: {
  activeFile: ManagedFile | null;
  activeTab: WorkspaceTab;
  qualityPct: number;
  useTargetSize: boolean;
  targetSizeMB: number;
  targetWidth: number;
  targetHeight: number;
  targetFormat: SupportedImageFormat;
}): PlannedOperationSummary {
  const {
    activeFile,
    activeTab,
    qualityPct,
    useTargetSize,
    targetSizeMB,
    targetWidth,
    targetHeight,
    targetFormat,
  } = params;

  if (!activeFile) {
    return {
      canExecute: false,
      actionTitle: "No file selected",
      ctaLabel: "Select a file to begin",
      detailText: "Add an image or PDF in browser memory to configure an operation.",
      destinationText: "Browser RAM session",
      historyToolLabel: "Workspace",
    };
  }

  const isImg = isImageManagedFile(activeFile);
  const isPdf = isPdfManagedFile(activeFile);
  const targetSizeLabel =
    targetSizeMB < 1 ? `${Math.round(targetSizeMB * 1000)} KB` : `${targetSizeMB} MB`;

  if (activeTab === "optimize") {
    if (isPdf) {
      return {
        canExecute: true,
        actionTitle: `Compress PDF (${activeFile.name})`,
        ctaLabel: "Compress PDF Locally",
        detailText:
          "Optimizes internal PDF objects and stream structure directly in browser RAM.",
        destinationText: "Saved to Session Output, Deliver tab & Download Queue",
        historyToolLabel: "Workspace Compress PDF",
      };
    }

    if (useTargetSize) {
      return {
        canExecute: true,
        actionTitle: `Smart Compress <= ${targetSizeLabel}`,
        ctaLabel: `Compress Under ${targetSizeLabel}`,
        detailText: `Runs adaptive multi-pass trials on ${activeFile.name} to fit under ${targetSizeLabel}.`,
        destinationText: "Saved to Session Output, Deliver tab & Download Queue",
        historyToolLabel: `Workspace Smart Compress (${targetSizeLabel})`,
      };
    }

    return {
      canExecute: true,
      actionTitle: `Compress Image at ${qualityPct}% quality`,
      ctaLabel: "Compress Image Locally",
      detailText: `Re-encodes ${activeFile.name} cleanly inside Canvas memory at ${qualityPct}% quality.`,
      destinationText: "Saved to Session Output, Deliver tab & Download Queue",
      historyToolLabel: `Workspace Compress (${qualityPct}%)`,
    };
  }

  if (activeTab === "transform") {
    if (!isImg) {
      return {
        canExecute: false,
        actionTitle: "Raster Image Resize Only",
        ctaLabel: "Select an Image or Use PDF Studio",
        detailText:
          "Pixel resizing applies to raster images. Use Visual PDF Workspace to rotate, reorder, or split PDF sheets.",
        destinationText: "Dedicated PDF Studio",
        historyToolLabel: "Workspace Resize",
        incompatibleReason:
          "Pixel resizing only supports raster images. Open PDF Page Workspace below to manipulate PDF pages.",
      };
    }

    const safeW = Math.max(1, Math.round(targetWidth) || activeFile.width || 1);
    const safeH = Math.max(1, Math.round(targetHeight) || activeFile.height || 1);
    return {
      canExecute: true,
      actionTitle: `Resize to ${safeW} × ${safeH} px`,
      ctaLabel: `Resize to ${safeW}×${safeH}`,
      detailText: `Scales ${activeFile.name} directly in browser Canvas memory with crisp resampling.`,
      destinationText: "Saved to Session Output, Deliver tab & Download Queue",
      historyToolLabel: `Workspace Resize (${safeW}x${safeH})`,
    };
  }

  if (activeTab === "convert") {
    if (!isImg) {
      return {
        canExecute: false,
        actionTitle: "Image Format Conversion Only",
        ctaLabel: "Select an Image to Convert",
        detailText:
          "Converts between WebP, JPEG, and PNG. Use PDF Split, Compress, or Visual Workspace for PDF documents.",
        destinationText: "Dedicated PDF Tools",
        historyToolLabel: "Workspace Convert",
        incompatibleReason:
          "Format conversion applies to raster images. Choose a PDF workflow shortcut below.",
      };
    }

    const extLabel = targetFormat.replace("image/", "").toUpperCase();
    return {
      canExecute: true,
      actionTitle: `Convert to ${extLabel}`,
      ctaLabel: `Convert to ${extLabel}`,
      detailText: `Encodes ${activeFile.name} to ${extLabel} locally (${qualityPct}% quality where lossy).`,
      destinationText: "Saved to Session Output, Deliver tab & Download Queue",
      historyToolLabel: `Workspace Convert (${extLabel})`,
    };
  }

  if (activeTab === "privacy") {
    if (!isImg) {
      return {
        canExecute: false,
        actionTitle: "Image EXIF/GPS Cleaner",
        ctaLabel: "Open Privacy Cleaner for PDFs",
        detailText:
          "Workspace privacy scrubber cleans image EXIF/GPS blocks. Use Privacy Cleaner for full PDF author metadata removal.",
        destinationText: "/privacy-cleaner",
        historyToolLabel: "Workspace Strip Metadata",
        incompatibleReason:
          "This panel cleans raster EXIF/GPS metadata. Open Privacy Cleaner below to strip PDF info dictionaries.",
      };
    }

    return {
      canExecute: true,
      actionTitle: "Strip EXIF, GPS & Camera Metadata",
      ctaLabel: "Clean & Strip Metadata",
      detailText: `Re-renders ${activeFile.name} cleanly to discard GPS coordinates and EXIF blocks (*_clean output).`,
      destinationText: "Saved to Session Output, Deliver tab & Download Queue",
      historyToolLabel: "Workspace Strip Metadata",
    };
  }

  // activeTab === "deliver"
  if (activeFile.outputBlob) {
    return {
      canExecute: false,
      actionTitle: `Ready: ${activeFile.outputName || activeFile.name}`,
      ctaLabel: "Output Ready Above",
      detailText:
        "Use Download Finished File or Reuse as Next Input in the Deliver panel above.",
      destinationText: "Ready in Browser RAM & Download Queue",
      historyToolLabel: "Workspace Deliver",
    };
  }

  return {
    canExecute: false,
    actionTitle: "Waiting for Processed Output",
    ctaLabel: "Choose Optimize, Resize, Convert, or Privacy",
    detailText:
      "Select an operation tab first and run it on your loaded file to generate an output.",
    destinationText: "Browser RAM session",
    historyToolLabel: "Workspace",
  };
}

export function getTabCompatibleWithFile(
  tab: WorkspaceTab,
  file: ManagedFile | null
): boolean {
  if (!file) return true;
  if (isPdfManagedFile(file)) {
    return tab === "optimize" || tab === "deliver";
  }
  return true;
}

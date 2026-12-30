"use client";

import React, { useCallback } from "react";
import { useFileStore } from "@/stores/fileStore";
import { DropZone } from "@/components/upload/DropZone";
import { StagedFilesSummary } from "@/components/home/StagedFilesSummary";

export function SmartDropZone() {
  const {
    files,
    addFiles,
    removeFile,
    clearFiles,
    setWorkspaceOpen,
  } = useFileStore();

  const handleDroppedFiles = useCallback(
    (dropped: File[]) => {
      if (dropped.length === 0) return;
      addFiles(dropped);
    },
    [addFiles]
  );

  if (files.length > 0) {
    return (
      <StagedFilesSummary
        files={files}
        onRemoveFile={removeFile}
        onClearFiles={clearFiles}
        onOpenWorkspace={() => setWorkspaceOpen(true)}
        onAddMoreFiles={handleDroppedFiles}
      />
    );
  }

  return (
    <div className="relative">
      <DropZone
        onFiles={handleDroppedFiles}
        label="Drop images or PDFs into the workshop"
        sublabel="Files load straight into browser memory — select one or multiple to match compatible tools."
        formats={["JPG", "PNG", "WEBP", "PDF", "SVG"]}
        browseHref="/tools"
        className="py-10 sm:py-14"
      />
    </div>
  );
}

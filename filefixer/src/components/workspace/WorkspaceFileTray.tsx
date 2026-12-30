"use client";

import React, { useEffect, useState } from "react";
import {
  FolderKanban,
  Plus,
  Trash2,
  FileImage,
  FileText,
  File as FileIcon,
  ArrowUp,
  ArrowDown,
  X,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { cn, formatBytes, calcSavings } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { LocalProject, ManagedFile } from "@/types";
import { isImageManagedFile, isPdfManagedFile } from "./workspaceTypes";

function QueueItemThumb({
  file,
  isImage,
  isPdf,
  isSelected,
}: {
  file: File;
  isImage: boolean;
  isPdf: boolean;
  isSelected: boolean;
}) {
  const [thumb, setThumb] = useState<{ file: File; url: string } | null>(null);
  const [failedFile, setFailedFile] = useState<File | null>(null);

  useEffect(() => {
    if (!isImage) return;
    let revoked = false;
    const objUrl = URL.createObjectURL(file);
    queueMicrotask(() => {
      if (!revoked) setThumb({ file, url: objUrl });
    });
    return () => {
      revoked = true;
      URL.revokeObjectURL(objUrl);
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
        className={cn(
          "h-9 w-9 shrink-0 rounded-[var(--radius-sm)] border object-cover bg-[hsl(var(--secondary))]",
          isSelected
            ? "border-[hsl(var(--primary))]"
            : "border-[hsl(var(--border))]"
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border",
        isSelected
          ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]"
          : "border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]"
      )}
    >
      {isImage ? (
        <FileImage className="h-4 w-4" aria-hidden="true" />
      ) : isPdf ? (
        <FileText className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
      ) : (
        <FileIcon className="h-4 w-4" aria-hidden="true" />
      )}
    </div>
  );
}

interface WorkspaceFileTrayProps {
  files: ManagedFile[];
  displayedFiles: ManagedFile[];
  activeFile: ManagedFile | null;
  projects: LocalProject[];
  activeProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  onCreateProject: (name: string) => void;
  onDeleteProject: (id: string) => void;
  onSelectFile: (id: string) => void;
  onRemoveFile: (id: string) => void;
  onMoveFile: (id: string, direction: "up" | "down") => void;
  onClearFiles: () => void;
  onOpenAddDialog: () => void;
}

export function WorkspaceFileTray({
  files,
  displayedFiles,
  activeFile,
  projects,
  activeProjectId,
  onSelectProject,
  onCreateProject,
  onDeleteProject,
  onSelectFile,
  onRemoveFile,
  onMoveFile,
  onClearFiles,
  onOpenAddDialog,
}: WorkspaceFileTrayProps) {
  const [newProjectName, setNewProjectName] = useState("");
  const [showNewProjectInput, setShowNewProjectInput] = useState(false);

  const totalInputBytes = displayedFiles.reduce((acc, f) => acc + f.size, 0);
  const doneCount = displayedFiles.filter((f) => f.status === "done").length;

  const submitNewProject = () => {
    const trimmed = newProjectName.trim();
    if (!trimmed) return;
    onCreateProject(trimmed);
    setNewProjectName("");
    setShowNewProjectInput(false);
  };

  return (
    <aside
      aria-label="Session File Queue and Projects"
      className="w-full lg:w-80 xl:w-[21rem] shrink-0 flex flex-col bg-[hsl(var(--card))] border-b lg:border-b-0 lg:border-r border-[hsl(var(--border))] min-w-0 lg:h-full"
    >
      {/* Project Selector Bar */}
      <div className="px-3.5 py-2.5 border-b border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <FolderKanban
            className="h-4 w-4 text-[hsl(var(--primary))] shrink-0"
            aria-hidden="true"
          />
          <select
            aria-label="Filter files by project"
            value={activeProjectId || ""}
            onChange={(e) => onSelectProject(e.target.value || null)}
            className="w-full min-w-0 min-h-[36px] bg-transparent text-xs font-semibold truncate rounded-[var(--radius-sm)] px-1.5 py-1 text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] cursor-pointer"
          >
            <option value="">All Projects ({files.length} files)</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {activeProjectId && activeProjectId !== "project-default" && (
            <button
              type="button"
              onClick={() => onDeleteProject(activeProjectId)}
              aria-label="Delete selected project"
              title="Delete project (keeps files in All Projects)"
              className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-[var(--radius-sm)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--destructive)/0.1)] hover:text-[hsl(var(--destructive))] transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowNewProjectInput((v) => !v)}
            className="min-h-[36px] px-2 rounded-[var(--radius-sm)] text-xs font-semibold text-[hsl(var(--primary))] hover:bg-[hsl(var(--secondary))] transition-colors shrink-0 cursor-pointer"
          >
            {showNewProjectInput ? "Cancel" : "+ Project"}
          </button>
        </div>
      </div>

      {/* New Project Input */}
      {showNewProjectInput && (
        <div className="p-2.5 border-b border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.45)] flex items-center gap-2">
          <label htmlFor="workspace-new-project-name" className="sr-only">
            New project name
          </label>
          <input
            id="workspace-new-project-name"
            type="text"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                submitNewProject();
              } else if (e.key === "Escape") {
                setShowNewProjectInput(false);
              }
            }}
            placeholder="Project name (e.g. Q4 PDFs)"
            className="w-full min-w-0 min-h-[40px] text-xs rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-2.5 py-1.5 text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
          />
          <Button
            type="button"
            size="sm"
            onClick={submitNewProject}
            disabled={!newProjectName.trim()}
            className="min-h-[40px] px-3 shrink-0"
          >
            Save
          </Button>
        </div>
      )}

      {/* Queue Header & Controls */}
      <div className="px-3.5 py-2.5 border-b border-[hsl(var(--border))] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[hsl(var(--foreground))] tabular-nums">
              Queue ({displayedFiles.length})
            </span>
            {doneCount > 0 && (
              <span className="rounded-[var(--radius-frame)] border border-emerald-600/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                {doneCount} ready
              </span>
            )}
          </div>
          <p className="text-xs font-mono text-[hsl(var(--muted-foreground))] tabular-nums truncate">
            {displayedFiles.length > 0
              ? `${formatBytes(totalInputBytes)} · RAM session`
              : "Cleared automatically on tab close"}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenAddDialog}
            className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1 rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-2.5 text-xs font-semibold text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
          {files.length > 0 && (
            <button
              type="button"
              onClick={onClearFiles}
              aria-label="Clear all files from workspace"
              title="Clear all files from workspace"
              className="flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center rounded-[var(--radius-sm)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--destructive)/0.5)] hover:bg-[hsl(var(--destructive)/0.08)] hover:text-[hsl(var(--destructive))] transition-colors cursor-pointer touch-manipulation"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5 max-h-[280px] lg:max-h-none">
        {displayedFiles.length === 0 ? (
          <div className="py-7 px-3 text-center space-y-2">
            <p className="text-xs font-medium text-[hsl(var(--foreground))]">
              {activeProjectId ? "No files in this project filter" : "Queue is empty"}
            </p>
            <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
              Drop photos or PDFs anywhere in the workbench, or select from device.
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onOpenAddDialog}
              className="mt-1 min-h-[44px] sm:min-h-8 text-xs"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Select Files
            </Button>
          </div>
        ) : (
          displayedFiles.map((file, idx) => {
            const isSelected = file.id === activeFile?.id;
            const isImage = isImageManagedFile(file);
            const isPdf = isPdfManagedFile(file);
            const canMoveUp = idx > 0 && !activeProjectId;
            const canMoveDown = idx < displayedFiles.length - 1 && !activeProjectId;
            const savings =
              file.status === "done" &&
              file.outputSize !== undefined &&
              file.outputSize < file.size
                ? calcSavings(file.size, file.outputSize)
                : null;

            return (
              <div
                key={file.id}
                className={cn(
                  "flex items-center gap-1.5 rounded-[var(--radius)] border p-1.5 transition-colors",
                  isSelected
                    ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)]"
                    : "border-[hsl(var(--border))] bg-[hsl(var(--background))] hover:border-[var(--border-strong)]"
                )}
              >
                {/* Primary Selection Trigger */}
                <button
                  type="button"
                  onClick={() => onSelectFile(file.id)}
                  aria-current={isSelected ? "true" : undefined}
                  aria-label={`Select ${file.outputName || file.name}`}
                  className="flex flex-1 min-w-0 items-center gap-2.5 rounded-[var(--radius-sm)] p-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] cursor-pointer touch-manipulation"
                >
                  <QueueItemThumb
                    file={file.file}
                    isImage={isImage}
                    isPdf={isPdf}
                    isSelected={isSelected}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <p
                        className="truncate text-xs font-semibold text-[hsl(var(--foreground))]"
                        title={file.outputName || file.name}
                      >
                        {file.outputName || file.name}
                      </p>
                      {file.status === "processing" && (
                        <Loader2
                          className="h-3.5 w-3.5 shrink-0 animate-spin text-[hsl(var(--primary))]"
                          aria-label="Processing"
                        />
                      )}
                      {file.status === "done" && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                          aria-label="Done"
                        />
                      )}
                      {file.status === "error" && (
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--destructive))]"
                          aria-label="Error"
                        />
                      )}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-mono text-[hsl(var(--muted-foreground))] tabular-nums">
                      <span>{formatBytes(file.outputSize ?? file.size)}</span>
                      {file.width && file.height && (
                        <span>
                          · {file.width}×{file.height}
                        </span>
                      )}
                      {savings && (
                        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                          -{savings}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {/* Reorder + Remove Controls */}
                <div className="flex items-center gap-0.5 shrink-0">
                  {displayedFiles.length > 1 && !activeProjectId && (
                    <div className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => onMoveFile(file.id, "up")}
                        disabled={!canMoveUp}
                        aria-label={`Move ${file.name} up`}
                        title="Move up"
                        className="flex h-6 w-6 items-center justify-center rounded-[var(--radius-frame)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        <ArrowUp className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveFile(file.id, "down")}
                        disabled={!canMoveDown}
                        aria-label={`Move ${file.name} down`}
                        title="Move down"
                        className="flex h-6 w-6 items-center justify-center rounded-[var(--radius-frame)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      >
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onRemoveFile(file.id)}
                    aria-label={`Remove ${file.name}`}
                    title={`Remove ${file.name}`}
                    className="flex h-11 w-11 sm:h-8 sm:w-8 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 items-center justify-center rounded-[var(--radius-sm)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--destructive)/0.1)] hover:text-[hsl(var(--destructive))] transition-colors cursor-pointer touch-manipulation"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}

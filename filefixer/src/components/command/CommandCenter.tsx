"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  FileText,
  FileImage,
  FolderKanban,
  Layers,
  Minimize2,
  Maximize2,
  RefreshCw,
  Crop,
  Shield,
  FilePlus,
  Scissors,
  FileDown,
  Gauge,
  Workflow,
  FileSearch,
  Clock,
  Heart,
} from "lucide-react";
import { useFileStore } from "@/stores/fileStore";
import { formatBytes } from "@/lib/utils";

interface CommandItem {
  id: string;
  category: "Tools & Studios" | "Quick Actions" | "Session Files" | "Workflows" | "Presets";
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  keywords: string[];
}

export function CommandCenter() {
  const router = useRouter();
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const {
    isCommandCenterOpen,
    setCommandCenterOpen,
    files,
    setActiveFileId,
    openSupportModal,
  } = useFileStore();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [prevIsOpen, setPrevIsOpen] = useState(isCommandCenterOpen);
  if (isCommandCenterOpen && !prevIsOpen) {
    setPrevIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
  } else if (!isCommandCenterOpen && prevIsOpen) {
    setPrevIsOpen(false);
  }

  // Keyboard shortcut listener (Ctrl+K / Cmd+K) & Tab Focus Trap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandCenterOpen(!isCommandCenterOpen);
        return;
      }

      if (!isCommandCenterOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        setCommandCenterOpen(false);
        return;
      }

      if (e.key === "Tab" && modalContainerRef.current) {
        const focusable = modalContainerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"]), [href]'
        );
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modalContainerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !modalContainerRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCommandCenterOpen, setCommandCenterOpen]);

  // Focus management & body scroll lock
  useEffect(() => {
    if (isCommandCenterOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const timerId = setTimeout(() => inputRef.current?.focus(), 50);

      return () => {
        clearTimeout(timerId);
        document.body.style.overflow = originalOverflow;
        if (previousActiveElementRef.current && typeof previousActiveElementRef.current.focus === "function") {
          previousActiveElementRef.current.focus();
        }
      };
    }
  }, [isCommandCenterOpen]);

  const navigateTo = useCallback((path: string) => {
    setCommandCenterOpen(false);
    router.push(path);
  }, [router, setCommandCenterOpen]);

  const allItems: CommandItem[] = useMemo(() => {
    const list: CommandItem[] = [
      {
        id: "nav-workspace",
        category: "Tools & Studios",
        title: "File Workspace",
        subtitle: "Multi-pane local workstation with preview, projects & inspector",
        icon: FolderKanban,
        action: () => navigateTo("/workspace"),
        keywords: ["workspace", "station", "canvas", "project", "studio", "all"],
      },
      {
        id: "nav-workflows",
        category: "Tools & Studios",
        title: "Visual Workflow Builder",
        subtitle: "Sequential automation pipeline: Resize -> Convert -> Compress",
        icon: Workflow,
        action: () => navigateTo("/workflows"),
        keywords: ["workflow", "pipeline", "builder", "chain", "automation", "steps"],
      },
      {
        id: "nav-batch-studio",
        category: "Tools & Studios",
        title: "Batch Studio",
        subtitle: "Automate multiple files across Resize, WebP, Compress, and Rename",
        icon: Layers,
        action: () => navigateTo("/batch"),
        keywords: ["batch", "bulk", "multiple", "many", "pipeline", "all"],
      },
      {
        id: "nav-image-studio",
        category: "Tools & Studios",
        title: "Image Studio",
        subtitle: "Live image canvas: Crop, Resize, Compress, Convert, and Strip EXIF",
        icon: FileImage,
        action: () => navigateTo("/image-studio"),
        keywords: ["image", "photo", "studio", "editor", "picture", "edit"],
      },
      {
        id: "nav-pdf-studio",
        category: "Tools & Studios",
        title: "PDF Studio",
        subtitle: "Reorder pages, duplicate, rotate, and compact PDF documents",
        icon: FileText,
        action: () => navigateTo("/pdf-studio"),
        keywords: ["pdf", "pages", "document", "reorder", "organize"],
      },
      {
        id: "nav-privacy-cleaner",
        category: "Tools & Studios",
        title: "Privacy Cleaner",
        subtitle: "Scrub GPS location tags, camera EXIF, and PDF dictionaries",
        icon: Shield,
        action: () => navigateTo("/privacy-cleaner"),
        keywords: ["privacy", "clean", "exif", "gps", "scrub", "metadata", "wipe"],
      },

      // Quick Actions
      {
        id: "action-compress-img",
        category: "Quick Actions",
        title: "Compress Image",
        subtitle: "Shrink JPG, PNG, and WebP file weight with before/after compare",
        icon: Minimize2,
        action: () => navigateTo("/compress-image"),
        keywords: ["compress", "shrink", "reduce", "smaller", "opti", "image", "jpg", "png", "webp"],
      },
      {
        id: "action-smart-compress",
        category: "Quick Actions",
        title: "Compress to Exact Size (Under X MB)",
        subtitle: "Multi-pass optimization under 100 KB, 500 KB, 1 MB, or custom MB",
        icon: Gauge,
        action: () => navigateTo("/smart-compress"),
        keywords: ["under", "target", "mb", "kb", "exact", "limit", "portal", "smart compress"],
      },
      {
        id: "action-resize",
        category: "Quick Actions",
        title: "Resize Image Dimensions",
        subtitle: "Scale pixels or percentage with aspect lock and standard presets",
        icon: Maximize2,
        action: () => navigateTo("/resize-image"),
        keywords: ["resize", "scale", "dimension", "width", "height", "pixels", "social"],
      },
      {
        id: "action-convert",
        category: "Quick Actions",
        title: "Convert Image Format",
        subtitle: "Switch between WebP, JPG, and PNG with matte fill options",
        icon: RefreshCw,
        action: () => navigateTo("/convert-image"),
        keywords: ["convert", "format", "webp", "jpg", "png", "switch", "extension"],
      },
      {
        id: "action-crop",
        category: "Quick Actions",
        title: "Crop & Rotate",
        subtitle: "Trim framing, lock aspect presets, rotate 90°, and flip",
        icon: Crop,
        action: () => navigateTo("/crop-image"),
        keywords: ["crop", "rotate", "trim", "aspect", "flip", "straighten"],
      },
      {
        id: "action-pdf-merge",
        category: "Quick Actions",
        title: "Merge PDFs",
        subtitle: "Combine ordered PDF documents into one clean file",
        icon: FilePlus,
        action: () => navigateTo("/pdf-merge"),
        keywords: ["merge", "combine", "join", "concatenate", "pdf", "unite"],
      },
      {
        id: "action-pdf-split",
        category: "Quick Actions",
        title: "Split & Extract PDF",
        subtitle: "Extract custom page ranges or split every page into separate PDFs",
        icon: Scissors,
        action: () => navigateTo("/pdf-split"),
        keywords: ["split", "extract", "pages", "divide", "separate", "cut", "pdf"],
      },
      {
        id: "action-pdf-compress",
        category: "Quick Actions",
        title: "Compress PDF",
        subtitle: "Optimize internal PDF object streams and clear redundant metadata",
        icon: FileDown,
        action: () => navigateTo("/pdf-compress"),
        keywords: ["pdf compress", "shrink pdf", "reduce pdf", "small pdf"],
      },
      {
        id: "action-images-to-pdf",
        category: "Quick Actions",
        title: "Images to PDF",
        subtitle: "Assemble photos or scans into an A4 or Letter paginated PDF",
        icon: FileText,
        action: () => navigateTo("/images-to-pdf"),
        keywords: ["images to pdf", "photos to pdf", "scans", "receipts", "make pdf"],
      },
      {
        id: "action-image-metadata",
        category: "Quick Actions",
        title: "Image Metadata & Privacy",
        subtitle: "Inspect camera EXIF values and strip embedded GPS coordinates",
        icon: Shield,
        action: () => navigateTo("/image-metadata"),
        keywords: ["exif", "metadata", "gps", "camera", "privacy", "strip", "clean"],
      },
      {
        id: "action-pdf-workspace",
        category: "Quick Actions",
        title: "PDF Visual Workspace",
        subtitle: "Interactive thumbnail grid to reorder, rotate, and delete pages",
        icon: Layers,
        action: () => navigateTo("/pdf-workspace"),
        keywords: ["pdf workspace", "reorder pages", "rotate pdf", "delete page", "organize pdf"],
      },
      {
        id: "action-batch-rename",
        category: "Quick Actions",
        title: "Batch Sequence Rename",
        subtitle: "Standardize filenames with patterns, find/replace, or regex",
        icon: Layers,
        action: () => navigateTo("/batch-rename"),
        keywords: ["rename", "batch rename", "sequence", "numbering", "template", "pattern"],
      },
      {
        id: "action-inspect",
        category: "Quick Actions",
        title: "Universal File Inspector",
        subtitle: "Inspect MIME signatures, resolutions, EXIF, and PDF dictionaries",
        icon: FileSearch,
        action: () => navigateTo("/inspect"),
        keywords: ["inspect", "inspector", "mime", "details", "technical", "audit"],
      },
      {
        id: "action-history",
        category: "Quick Actions",
        title: "Local Processing History",
        subtitle: "Inspect local IndexedDB run logs and saved byte counts",
        icon: Clock,
        action: () => navigateTo("/history"),
        keywords: ["history", "logs", "saved", "telemetry", "indexeddb", "bandwidth"],
      },
      {
        id: "action-support-filefixer",
        category: "Quick Actions",
        title: "Support FileFixer",
        subtitle: "Optional voluntary UPI support for independent file tools",
        icon: Heart,
        action: () => {
          setCommandCenterOpen(false);
          openSupportModal();
        },
        keywords: ["support", "donate", "upi", "tip", "contribute", "sponsor"],
      },

      // Workflows
      {
        id: "wf-website",
        category: "Workflows",
        title: "Website Images Pipeline",
        subtitle: "Resize 1920px -> Convert WebP -> Compress 82% -> Strip EXIF",
        icon: Workflow,
        action: () => navigateTo("/workflows?preset=website"),
        keywords: ["website", "web", "seo", "online", "fast", "pipeline"],
      },
      {
        id: "wf-whatsapp",
        category: "Workflows",
        title: "Chat & Messaging Prep",
        subtitle: "Compress Quality -> Strip GPS Location Data",
        icon: Workflow,
        action: () => navigateTo("/workflows?preset=whatsapp"),
        keywords: ["whatsapp", "chat", "messaging", "phone", "strip gps"],
      },
      {
        id: "wf-email",
        category: "Workflows",
        title: "Email Attachment Safe",
        subtitle: "Resize 1280px -> Compress 70% -> Standard JPG",
        icon: Workflow,
        action: () => navigateTo("/workflows?preset=email"),
        keywords: ["email", "outlook", "gmail", "attachment", "light"],
      },

      // Presets
      {
        id: "preset-under-100kb",
        category: "Presets",
        title: "Target: Under 100 KB",
        subtitle: "Strict portal and application document upload threshold",
        icon: Gauge,
        action: () => navigateTo("/smart-compress?target=0.1"),
        keywords: ["100kb", "portal", "govt", "passport", "tiny", "strict"],
      },
      {
        id: "preset-under-1mb",
        category: "Presets",
        title: "Target: Under 1 MB",
        subtitle: "Balanced target threshold for attachments and web forms",
        icon: Gauge,
        action: () => navigateTo("/smart-compress?target=1"),
        keywords: ["1mb", "email", "one mb", "megabyte"],
      },
      {
        id: "preset-instagram",
        category: "Presets",
        title: "Square Frame (1080x1080)",
        subtitle: "Open Resize Image configured for 1080x1080 social output",
        icon: Maximize2,
        action: () => navigateTo("/resize-image?w=1080&h=1080"),
        keywords: ["instagram", "square", "1080", "feed", "social"],
      },
    ];

    if (files.length > 0) {
      files.forEach((f) => {
        list.push({
          id: `file-${f.id}`,
          category: "Session Files",
          title: f.name,
          subtitle: `${formatBytes(f.size)}${f.width && f.height ? ` · ${f.width}×${f.height}` : ""} · ${f.status.toUpperCase()}`,
          icon: f.type.startsWith("image/") ? FileImage : FileText,
          action: () => {
            setActiveFileId(f.id);
            setCommandCenterOpen(false);
            router.push("/workspace");
          },
          keywords: [f.name.toLowerCase(), f.type.toLowerCase(), "active", "file", "loaded"],
        });
      });
    }

    return list;
  }, [files, setActiveFileId, setCommandCenterOpen, router, navigateTo, openSupportModal]);

  const filteredItems = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return allItems;

    return allItems.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSubtitle = item.subtitle.toLowerCase().includes(q);
      const matchKeywords = item.keywords.some((k) => k.includes(q));
      return matchTitle || matchSubtitle || matchKeywords;
    });
  }, [allItems, query]);

  const [prevQuery, setPrevQuery] = useState(query);
  if (prevQuery !== query) {
    setPrevQuery(query);
    setSelectedIndex(0);
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const current = filteredItems[selectedIndex];
      if (current) current.action();
    }
  };

  useEffect(() => {
    if (!listRef.current || filteredItems.length === 0) return;
    const selectedElement = listRef.current.querySelector<HTMLElement>(
      `#command-opt-${filteredItems[selectedIndex]?.id}`
    );
    if (selectedElement) {
      selectedElement.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex, filteredItems]);

  if (!isCommandCenterOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-md p-3 sm:p-6 pt-[8vh] sm:pt-[12vh] animate-fade-in"
      onClick={() => setCommandCenterOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Universal Command Center"
    >
      <div
        ref={modalContainerRef}
        className="w-full max-w-2xl max-h-[82dvh] flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="relative flex items-center border-b border-[var(--glass-border)] px-4 py-3 bg-[var(--glass-surface)]">
          <Search className="h-4 w-4 text-[hsl(var(--primary))] shrink-0 mr-3" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={isCommandCenterOpen}
            aria-autocomplete="list"
            aria-controls="command-results-listbox"
            aria-activedescendant={
              filteredItems[selectedIndex]
                ? `command-opt-${filteredItems[selectedIndex].id}`
                : undefined
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to tool, preset, or session file…"
            className="w-full bg-transparent text-base sm:text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none"
            aria-label="Search tools, actions, files, or workflows"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors mr-1 shrink-0 cursor-pointer touch-manipulation"
              aria-label="Clear search input"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center rounded-[var(--radius-sm)] bg-[hsl(var(--secondary))] px-2 py-0.5 text-xs font-mono text-[hsl(var(--muted-foreground))] border border-[var(--glass-border)] whitespace-nowrap">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div
          ref={listRef}
          id="command-results-listbox"
          role="listbox"
          aria-label="Command suggestions"
          className="flex-1 overflow-y-auto p-1.5 space-y-0.5"
        >
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Search className="h-7 w-7 mx-auto text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                No matching actions or tools
              </p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Try searching &quot;compress&quot;, &quot;pdf&quot;, &quot;resize&quot;, &quot;convert&quot;, or &quot;workspace&quot;.
              </p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  id={`command-opt-${item.id}`}
                  type="button"
                  tabIndex={-1}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onFocus={() => setSelectedIndex(idx)}
                  className={`w-full min-h-[48px] flex items-center justify-between gap-3 px-3 py-2 rounded-[var(--radius)] text-left transition-colors cursor-pointer touch-manipulation ${
                    isSelected
                      ? "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] border border-[hsl(var(--primary)/0.45)]"
                      : "border border-transparent hover:bg-[hsl(var(--secondary)/0.5)] text-[hsl(var(--muted-foreground))]"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius)] border transition-colors ${
                        isSelected
                          ? "bg-[hsl(var(--primary))] border-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                          : "bg-[hsl(var(--secondary))] border-[hsl(var(--border))] text-[hsl(var(--foreground))]"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[hsl(var(--foreground))] truncate">
                          {item.title}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-[var(--radius-frame)] border border-[var(--glass-border)] bg-[var(--glass-surface)] text-[hsl(var(--muted-foreground))] whitespace-nowrap shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-[hsl(var(--muted-foreground))] truncate tabular-nums font-mono">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? "text-[hsl(var(--primary))]" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Info Bar */}
        <div className="flex items-center justify-center sm:justify-between border-t border-[var(--glass-border)] bg-[var(--glass-surface)] px-4 py-2.5 text-xs text-[hsl(var(--muted-foreground))]">
          <div className="hidden sm:flex items-center gap-3">
            <span>
              <kbd className="bg-[hsl(var(--secondary))] border border-[hsl(var(--border))] px-1.5 py-0.5 rounded-[var(--radius-sm)] font-mono">↑</kbd>{" "}
              <kbd className="bg-[hsl(var(--secondary))] border border-[hsl(var(--border))] px-1.5 py-0.5 rounded-[var(--radius-sm)] font-mono">↓</kbd> navigate
            </span>
            <span>
              <kbd className="bg-[hsl(var(--secondary))] border border-[hsl(var(--border))] px-1.5 py-0.5 rounded-[var(--radius-sm)] font-mono">↵</kbd> open
            </span>
          </div>
          <span className="font-mono text-emerald-700 dark:text-emerald-400 font-medium text-center sm:text-right truncate">
            100% In-Browser • Zero Uploads
          </span>
        </div>
      </div>
    </div>
  );
}

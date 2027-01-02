"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  X,
  FileQuestion,
  ArrowRight,
  LayoutGrid,
  List,
} from "lucide-react";
import { TOOLS, CATEGORIES, ToolCategoryKey, ToolItem } from "@/lib/tools";
import { ToolCard } from "@/components/tools/ToolCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { TabularNum } from "@/components/ui/TabularNum";
import { cn } from "@/lib/utils";

const STUDIO_IDS = [
  "workspace",
  "image-studio",
  "pdf-studio",
  "pdf-workspace",
  "batch",
  "workflows",
  "privacy-cleaner",
];

const QUICK_FILTERS = ["PDF", "JPG", "WebP", "compress", "EXIF", "ZIP"];

const CATEGORY_META: Record<
  Exclude<ToolCategoryKey, "all">,
  { index: string; label: string; description: string }
> = {
  images: {
    index: "01",
    label: "Image Tools",
    description: "Compress, resize, convert, crop, and strip EXIF metadata locally.",
  },
  pdf: {
    index: "02",
    label: "PDF Tools",
    description: "Merge, split, compact streams, organize pages, and build PDFs from scans.",
  },
  batch: {
    index: "03",
    label: "Batch Tools",
    description: "Chain multi-step operations and sequence-rename files into ZIP exports.",
  },
  utilities: {
    index: "04",
    label: "Privacy & Utilities",
    description: "Inspect headers, hit exact byte limits, scrub tags, and review local logs.",
  },
};

type ViewMode = "grid" | "list";

export function ToolsDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryKey>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus directory search when pressing "/" outside editable fields
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ToolCategoryKey, number> = {
      all: TOOLS.length,
      images: 0,
      pdf: 0,
      batch: 0,
      utilities: 0,
    };
    for (const tool of TOOLS) {
      if (counts[tool.categoryKey] !== undefined) {
        counts[tool.categoryKey]++;
      }
    }
    return counts;
  }, []);

  const filteredTools = useMemo(() => {
    const rawQ = searchQuery.toLowerCase().trim();
    const queryTerms = rawQ ? rawQ.split(/\s+/) : [];

    return TOOLS.filter((tool) => {
      if (selectedCategory !== "all" && tool.categoryKey !== selectedCategory) {
        return false;
      }

      if (queryTerms.length > 0) {
        const toolName = tool.name.toLowerCase();
        const toolDesc = tool.description.toLowerCase();
        const toolCat = tool.category.toLowerCase();
        const toolBadge = (tool.badge || "").toLowerCase();
        const toolIndicator = (tool.featureIndicator || "").toLowerCase();
        const toolFormats = (tool.supportedFormats || []).map((f) =>
          f.toLowerCase()
        );

        return queryTerms.every((term) => {
          return (
            toolName.includes(term) ||
            toolDesc.includes(term) ||
            toolCat.includes(term) ||
            toolBadge.includes(term) ||
            toolIndicator.includes(term) ||
            toolFormats.some((fmt) => fmt.includes(term))
          );
        });
      }

      return true;
    });
  }, [searchQuery, selectedCategory]);

  const studiosList = useMemo(() => {
    return STUDIO_IDS.map((id) => TOOLS.find((t) => t.id === id)).filter(
      (t): t is ToolItem => Boolean(t)
    );
  }, []);

  const isDefaultView = selectedCategory === "all" && !searchQuery.trim();

  const groupedCategories = useMemo(() => {
    const cats: Exclude<ToolCategoryKey, "all">[] = [
      "images",
      "pdf",
      "batch",
      "utilities",
    ];
    return cats.map((key) => ({
      key,
      ...CATEGORY_META[key],
      tools: TOOLS.filter((t) => t.categoryKey === key),
    }));
  }, []);

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    searchInputRef.current?.focus();
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-16">
      {/* Editorial Directory Header */}
      <div className="border-b border-[hsl(var(--border))] pb-6 pt-2 sm:pt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--primary))] font-semibold">
            Local Browser Toolkit
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl text-[hsl(var(--foreground))]">
            Tool Directory
          </h1>
          <p className="text-sm sm:text-base text-[hsl(var(--muted-foreground))] leading-relaxed">
            Every image processor, PDF instrument, batch pipeline, and privacy audit running locally in your browser.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-xs text-[hsl(var(--muted-foreground))] font-mono tabular-nums self-start md:self-auto"
          aria-live="polite"
          role="status"
        >
          <span>Showing</span>
          <TabularNum
            value={filteredTools.length}
            className="font-bold text-[hsl(var(--foreground))]"
          />
          <span>of</span>
          <TabularNum
            value={TOOLS.length}
            className="font-bold text-[hsl(var(--foreground))]"
          />
          <span>tools</span>
        </div>
      </div>

      {/* Search, Quick Filters & View Controls */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <label htmlFor="tools-catalog-search" className="sr-only">
              Search tools by name, action, or format
            </label>
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))] pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="tools-catalog-search"
              ref={searchInputRef}
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setSearchQuery("");
                }
              }}
              placeholder="Filter by action (compress, merge, strip gps) or format (PDF, JPG, WebP)…"
              className="w-full min-h-[48px] rounded-[var(--radius)] border border-[hsl(var(--input))] bg-[hsl(var(--card))] pl-10 pr-16 py-3 text-base sm:text-sm text-[hsl(var(--foreground))] transition-colors focus:border-[hsl(var(--primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring)/0.25)] placeholder:text-[hsl(var(--muted-foreground))]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                className="absolute right-1 top-1/2 -translate-y-1/2 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors cursor-pointer touch-manipulation"
                aria-label="Clear search query"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="hidden sm:inline-flex pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 items-center rounded-[var(--radius-frame)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-1.5 py-0.5 text-xs font-mono text-[hsl(var(--muted-foreground))]"
              >
                /
              </kbd>
            )}
          </div>

          {/* Grid / Index View Toggle */}
          <div
            role="group"
            aria-label="Directory layout view"
            className="inline-flex items-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-1 self-start sm:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={cn(
                "inline-flex min-h-[40px] sm:min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-xs font-semibold transition-colors cursor-pointer touch-manipulation",
                viewMode === "grid"
                  ? "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={cn(
                "inline-flex min-h-[40px] sm:min-h-[38px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-xs font-semibold transition-colors cursor-pointer touch-manipulation",
                viewMode === "list"
                  ? "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
              )}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Index</span>
            </button>
          </div>
        </div>

        {/* Category Filter Buttons & Quick Format Queries */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            role="toolbar"
            aria-label="Filter tools by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.key;
              const count = categoryCounts[cat.key];
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={cn(
                    "flex min-h-[44px] sm:min-h-[38px] items-center gap-2 rounded-[var(--radius)] border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer touch-manipulation",
                    isActive
                      ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                      : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:border-[var(--border-strong)] hover:text-[hsl(var(--foreground))]"
                  )}
                  aria-pressed={isActive}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "rounded-[var(--radius-frame)] px-1.5 py-0.5 text-xs font-mono tabular-nums",
                      isActive
                        ? "bg-[hsl(var(--primary-foreground)/0.16)] text-[hsl(var(--primary-foreground))]"
                        : "bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]"
                    )}
                  >
                    <TabularNum value={count} />
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            aria-label="Quick keyword filters"
          >
            <span className="text-xs font-mono text-[hsl(var(--muted-foreground))] mr-0.5">
              Quick:
            </span>
            {QUICK_FILTERS.map((term) => {
              const isCurrent =
                searchQuery.trim().toLowerCase() === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(isCurrent ? "" : term)}
                  aria-pressed={isCurrent}
                  className={cn(
                    "min-h-[32px] rounded-[var(--radius-frame)] border px-2 py-0.5 text-xs font-mono transition-colors cursor-pointer touch-manipulation",
                    isCurrent
                      ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] font-semibold"
                      : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:border-[var(--border-strong)] hover:text-[hsl(var(--foreground))]"
                  )}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Balanced 4x2 Workstations & Studios Ledger (Default View) */}
      {isDefaultView && (
        <section
          aria-label="Advanced workstations and studios"
          className="space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[hsl(var(--primary))]">
              Workstations &amp; Multi-Step Studios
            </span>
            <span className="text-xs text-[hsl(var(--muted-foreground))] font-mono">
              7 integrated browser suites
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--border))]">
            {studiosList.map((st, idx) => {
              const isPrimarySuite = st.id === "workspace";
              return (
                <Link
                  key={st.id}
                  href={st.slug}
                  className={cn(
                    "group flex min-w-0 min-h-[60px] items-center justify-between gap-3 bg-[hsl(var(--card))] px-4 py-3.5 text-left hover:bg-[hsl(var(--secondary)/0.7)] transition-colors cursor-pointer touch-manipulation",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[hsl(var(--ring))]",
                    isPrimarySuite && "sm:col-span-2 lg:col-span-2"
                  )}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs text-[hsl(var(--muted-foreground))] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-sm font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] truncate">
                        {st.name}
                      </span>
                      {isPrimarySuite && (
                        <Badge
                          variant="accent"
                          className="rounded-[var(--radius-frame)] text-xs font-mono font-medium shrink-0 hidden sm:inline-flex"
                        >
                          Flagship
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs font-mono text-[hsl(var(--muted-foreground))] truncate pl-6">
                      {st.featureIndicator || st.category}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Main Catalog */}
      <div>
        {filteredTools.length === 0 ? (
          <div className="max-w-md mx-auto my-12" role="status" aria-live="polite">
            <EmptyState
              icon={FileQuestion}
              title="No matching tools found"
              description={
                searchQuery.trim() && selectedCategory !== "all"
                  ? `No tools match "${searchQuery}" under "${CATEGORIES.find((c) => c.key === selectedCategory)?.label}". Clear filters or broaden your query.`
                  : searchQuery.trim()
                  ? `No tools match "${searchQuery}". Try keywords like compress, convert, merge, or PDF.`
                  : `No tools found in this category.`
              }
              action={
                <Button
                  variant="default"
                  size="md"
                  onClick={handleClear}
                  className="min-h-[44px] cursor-pointer"
                >
                  Clear all filters
                </Button>
              }
            />
          </div>
        ) : isDefaultView ? (
          <div className="space-y-12">
            {groupedCategories.map((group) => (
              <section key={group.key} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 border-b border-[hsl(var(--border))] pb-3">
                  <div className="space-y-1">
                    <h2 className="font-display text-xl font-bold tracking-tight text-[hsl(var(--foreground))] flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[hsl(var(--primary))] tabular-nums">
                        {group.index}
                      </span>
                      <span>{group.label}</span>
                      <Badge
                        variant="outline"
                        className="rounded-[var(--radius-frame)] text-xs font-mono tabular-nums"
                      >
                        <TabularNum value={group.tools.length} />
                      </Badge>
                    </h2>
                    <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
                      {group.description}
                    </p>
                  </div>
                </div>

                {viewMode === "list" ? (
                  <div className="divide-y divide-[hsl(var(--border))] overflow-hidden rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                    {group.tools.map((tool) => (
                      <ToolCard
                        key={tool.id}
                        tool={tool}
                        variant="row"
                        showCategoryBadge={false}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.tools.map((tool) => (
                      <ToolCard
                        key={tool.id}
                        tool={tool}
                        showCategoryBadge={false}
                      />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[hsl(var(--border))] pb-2.5">
              <h2 className="font-display text-base sm:text-lg font-bold text-[hsl(var(--foreground))]">
                {searchQuery
                  ? `Matches for "${searchQuery}"`
                  : `${CATEGORIES.find((c) => c.key === selectedCategory)?.label || selectedCategory}`}
              </h2>
              {(searchQuery.trim() || selectedCategory !== "all") && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex min-h-[44px] sm:min-h-[32px] items-center text-xs font-semibold text-[hsl(var(--primary))] hover:underline cursor-pointer touch-manipulation"
                >
                  Reset filters
                </button>
              )}
            </div>

            {viewMode === "list" ? (
              <div className="divide-y divide-[hsl(var(--border))] overflow-hidden rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                {filteredTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    variant="row"
                    showCategoryBadge={selectedCategory === "all"}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    showCategoryBadge={selectedCategory === "all"}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import {
  Search,
  X,
  FileQuestion,
  ArrowRight,
  Layers,
} from "lucide-react";
import { TOOLS, CATEGORIES, ToolCategoryKey, ToolItem } from "@/lib/tools";
import { ToolCard } from "@/components/tools/ToolCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { TabularNum } from "@/components/ui/TabularNum";
import { cn } from "@/lib/utils";

const STUDIO_IDS = new Set([
  "workspace",
  "image-studio",
  "pdf-studio",
  "pdf-workspace",
  "batch",
  "workflows",
  "privacy-cleaner",
]);

export function ToolsDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryKey>("all");
  const searchInputRef = useRef<HTMLInputElement>(null);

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
        const toolFormats = (tool.supportedFormats || []).map((f) => f.toLowerCase());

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
    return TOOLS.filter((t) => STUDIO_IDS.has(t.id));
  }, []);

  const isDefaultView = selectedCategory === "all" && !searchQuery.trim();

  const groupedCategories: { key: ToolCategoryKey; label: string; tools: ToolItem[] }[] = useMemo(() => {
    const cats: ToolCategoryKey[] = ["images", "pdf", "batch", "utilities"];
    return cats.map((key) => {
      const label =
        key === "images"
          ? "Image Tools"
          : key === "pdf"
          ? "PDF Tools"
          : key === "batch"
          ? "Batch Tools"
          : "Privacy & Utilities";

      return {
        key,
        label,
        tools: TOOLS.filter((t) => t.categoryKey === key),
      };
    });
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
          <TabularNum value={filteredTools.length} className="font-bold text-[hsl(var(--foreground))]" />
          <span>of</span>
          <TabularNum value={TOOLS.length} className="font-bold text-[hsl(var(--foreground))]" />
          <span>tools</span>
        </div>
      </div>

      {/* Search & Category Controls */}
      <div className="space-y-4">
        <div className="relative w-full">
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
            className="w-full min-h-[48px] rounded-[var(--radius)] border border-[hsl(var(--input))] bg-[hsl(var(--card))] pl-10 pr-12 py-3 text-base sm:text-sm text-[hsl(var(--foreground))] transition-colors focus:border-[hsl(var(--primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring)/0.25)] placeholder:text-[hsl(var(--muted-foreground))]"
          />
          {searchQuery && (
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
          )}
        </div>

        {/* Category Toolbar */}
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
                    "rounded-[var(--radius-sm)] px-1.5 py-0.5 text-xs font-mono tabular-nums",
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
      </div>

      {/* Advanced Studios Quick Bar (Default View) */}
      {isDefaultView && (
        <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[hsl(var(--primary))] flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Advanced Workstations &amp; Studios
            </span>
            <span className="text-xs text-[hsl(var(--muted-foreground))] font-mono hidden sm:inline">
              Multi-step interactive suites
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {studiosList.map((st) => {
              const Icon = st.icon;
              return (
                <Link
                  key={st.id}
                  href={st.slug}
                  className="group flex min-w-0 min-h-[44px] items-center justify-between gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-xs font-medium text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary)/0.6)] hover:text-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Icon className="h-4 w-4 text-[hsl(var(--primary))] shrink-0" aria-hidden="true" />
                    <span className="truncate">{st.name}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))]" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Grid */}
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
          <div className="space-y-10">
            {groupedCategories.map((group) => (
              <section key={group.key} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-2.5">
                  <h2 className="font-display text-lg font-bold tracking-tight text-[hsl(var(--foreground))] flex items-center gap-2">
                    <span>{group.label}</span>
                    <Badge variant="outline" className="text-xs font-mono tabular-nums">
                      <TabularNum value={group.tools.length} />
                    </Badge>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.tools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-2.5">
              <h2 className="font-display text-base font-bold text-[hsl(var(--foreground))]">
                {searchQuery
                  ? `Matches for "${searchQuery}"`
                  : `${CATEGORIES.find((c) => c.key === selectedCategory)?.label || selectedCategory}`}
              </h2>
              <div className="flex items-center gap-3">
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

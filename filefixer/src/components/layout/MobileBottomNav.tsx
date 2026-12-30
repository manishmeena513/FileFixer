"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, FolderKanban, Clock, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFileStore } from "@/stores/fileStore";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { files, setCommandCenterOpen } = useFileStore();

  const fileCount = files.length;
  const doneCount = files.filter((f) => f.status === "done").length;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[hsl(var(--border))] bg-[var(--header-glass-bg)] backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
        {/* Home */}
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className={cn(
            "relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[var(--radius)] transition-colors cursor-pointer touch-manipulation",
            pathname === "/"
              ? "text-[hsl(var(--primary))]"
              : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
          )}
        >
          {pathname === "/" && (
            <span className="absolute top-0 h-0.5 w-8 bg-[hsl(var(--primary))]" aria-hidden="true" />
          )}
          <Home className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium leading-none">Home</span>
        </Link>

        {/* Workspace */}
        <Link
          href="/workspace"
          aria-current={pathname === "/workspace" ? "page" : undefined}
          className={cn(
            "relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[var(--radius)] transition-colors cursor-pointer touch-manipulation",
            pathname === "/workspace"
              ? "text-[hsl(var(--primary))]"
              : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
          )}
          aria-label={`Workspace (${fileCount} files)`}
        >
          {pathname === "/workspace" && (
            <span className="absolute top-0 h-0.5 w-8 bg-[hsl(var(--primary))]" aria-hidden="true" />
          )}
          <div className="relative">
            <FolderKanban className="h-5 w-5" aria-hidden="true" />
            {fileCount > 0 && (
              <span
                className={cn(
                  "absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold tabular-nums font-mono",
                  doneCount > 0
                    ? "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]"
                    : "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                )}
              >
                {fileCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium leading-none">Workspace</span>
        </Link>

        {/* Command Center Modal Button */}
        <button
          type="button"
          onClick={() => setCommandCenterOpen(true)}
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[var(--radius)] text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors cursor-pointer touch-manipulation"
          aria-label="Open Universal Command Center"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
            <Search className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-medium leading-none">Search</span>
        </button>

        {/* All Tools */}
        <Link
          href="/tools"
          aria-current={pathname === "/tools" ? "page" : undefined}
          className={cn(
            "relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[var(--radius)] transition-colors cursor-pointer touch-manipulation",
            pathname === "/tools"
              ? "text-[hsl(var(--primary))]"
              : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
          )}
        >
          {pathname === "/tools" && (
            <span className="absolute top-0 h-0.5 w-8 bg-[hsl(var(--primary))]" aria-hidden="true" />
          )}
          <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium leading-none">Tools</span>
        </Link>

        {/* History */}
        <Link
          href="/history"
          aria-current={pathname === "/history" ? "page" : undefined}
          className={cn(
            "relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-[var(--radius)] transition-colors cursor-pointer touch-manipulation",
            pathname === "/history"
              ? "text-[hsl(var(--primary))]"
              : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
          )}
        >
          {pathname === "/history" && (
            <span className="absolute top-0 h-0.5 w-8 bg-[hsl(var(--primary))]" aria-hidden="true" />
          )}
          <Clock className="h-5 w-5" aria-hidden="true" />
          <span className="text-[11px] font-medium leading-none">History</span>
        </Link>
      </div>
    </nav>
  );
}

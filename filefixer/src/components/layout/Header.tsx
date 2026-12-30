"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Gauge,
  ChevronDown,
  FolderKanban,
  Search,
  Keyboard,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "@/components/branding/Logo";
import { useFileStore } from "@/stores/fileStore";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/workspace", label: "Workspace" },
  {
    label: "Studios",
    href: "/image-studio",
    children: [
      { href: "/image-studio", label: "Image Studio" },
      { href: "/pdf-studio", label: "PDF Studio" },
      { href: "/batch", label: "Batch Studio" },
      { href: "/workflows", label: "Workflow Builder" },
      { href: "/privacy-cleaner", label: "Privacy Cleaner" },
    ],
  },
  {
    label: "Images",
    href: "/compress-image",
    children: [
      { href: "/compress-image", label: "Compress Image" },
      { href: "/resize-image", label: "Resize Image" },
      { href: "/convert-image", label: "Convert Image" },
      { href: "/crop-image", label: "Crop & Rotate" },
      { href: "/smart-compress", label: "Exact Size (Under X MB)" },
      { href: "/image-metadata", label: "EXIF & GPS Stripper" },
    ],
  },
  {
    label: "PDF",
    href: "/pdf-merge",
    children: [
      { href: "/pdf-merge", label: "Merge PDFs" },
      { href: "/pdf-split", label: "Split & Extract" },
      { href: "/pdf-compress", label: "Compress PDF" },
      { href: "/pdf-workspace", label: "Visual Page Workspace" },
      { href: "/images-to-pdf", label: "Images to PDF" },
    ],
  },
  { href: "/tools", label: "All Tools" },
  { href: "/history", label: "History" },
];

const mobileLinks = [
  { href: "/workspace", label: "File Workspace", group: "Studios" },
  { href: "/image-studio", label: "Image Studio", group: "Studios" },
  { href: "/pdf-studio", label: "PDF Studio", group: "Studios" },
  { href: "/batch", label: "Batch Studio", group: "Studios" },
  { href: "/workflows", label: "Workflow Builder", group: "Studios" },
  { href: "/privacy-cleaner", label: "Privacy Cleaner", group: "Studios" },
  { href: "/tools", label: "All Tools Directory", group: "Directory" },
  { href: "/compress-image", label: "Compress Image", group: "Images" },
  { href: "/smart-compress", label: "Smart Under-X-MB", group: "Images" },
  { href: "/pdf-merge", label: "Merge PDFs", group: "PDF" },
  { href: "/pdf-split", label: "Split PDF", group: "PDF" },
  { href: "/pdf-compress", label: "Compress PDF", group: "PDF" },
  { href: "/inspect", label: "File Inspector", group: "Utilities" },
  { href: "/history", label: "Local History", group: "Utilities" },
  { href: "/privacy", label: "Privacy Center", group: "Info" },
  { href: "/about", label: "About FileFixer", group: "Info" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const { files, setCommandCenterOpen, setShortcutsOpen } = useFileStore();

  const fileCount = files.length;

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenDropdown(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[var(--header-glass-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-5 lg:px-6 xl:px-8 gap-1.5 sm:gap-2">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center group transition-opacity hover:opacity-90 mr-1 sm:mr-3 shrink-0 rounded-[var(--radius)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
          aria-label="FileFixer Home"
        >
          <div className="sm:hidden">
            <Logo variant="full" size="xs" />
          </div>
          <div className="hidden sm:block">
            <Logo variant="full" size="md" />
          </div>
        </Link>

        {/* Command Center Trigger */}
        <button
          type="button"
          onClick={() => setCommandCenterOpen(true)}
          className="flex min-h-[44px] h-11 items-center justify-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2.5 xl:px-3 py-2 text-xs text-[hsl(var(--muted-foreground))] hover:border-[var(--border-strong)] hover:text-[hsl(var(--foreground))] transition-colors cursor-pointer touch-manipulation shrink-0 whitespace-nowrap"
          aria-label="Open Command Center (Ctrl+K)"
        >
          <Search className="h-4 w-4 text-[hsl(var(--primary))]" aria-hidden="true" />
          <span className="hidden xl:inline">Search tools…</span>
          <span className="hidden sm:inline xl:hidden font-medium">Search</span>
          <kbd className="hidden xl:inline-flex items-center gap-0.5 rounded-[var(--radius-sm)] bg-[hsl(var(--secondary))] px-1.5 py-0.5 text-xs font-mono text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]">
            Ctrl+K
          </kbd>
        </button>

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          className="hidden items-center gap-0.5 lg:flex ml-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const isDropdownOpen = openDropdown === link.label;
            const dropdownId = `nav-dropdown-${link.label.toLowerCase()}`;
            const buttonId = `nav-btn-${link.label.toLowerCase()}`;
            const isChildActive = link.children?.some((c) => pathname === c.href);

            return link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-haspopup="menu"
                  aria-expanded={isDropdownOpen}
                  aria-controls={dropdownId}
                  onClick={() => setOpenDropdown(isDropdownOpen ? null : link.label)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                      e.preventDefault();
                      setOpenDropdown(link.label);
                    } else if (e.key === "Escape") {
                      e.preventDefault();
                      setOpenDropdown(null);
                    }
                  }}
                  className={cn(
                    "flex items-center gap-1 rounded-[var(--radius)] px-2 xl:px-2.5 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
                    isChildActive || isDropdownOpen
                      ? "text-[hsl(var(--primary))] bg-[hsl(var(--secondary))]"
                      : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary)/0.7)]"
                  )}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 opacity-60 transition-transform duration-150",
                      isDropdownOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={dropdownId}
                  role="menu"
                  aria-labelledby={buttonId}
                  aria-orientation="vertical"
                  className={cn(
                    "absolute left-0 top-full w-60 pt-1.5 z-50",
                    isDropdownOpen ? "block" : "hidden"
                  )}
                >
                  <div className="rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[hsl(var(--popover))] py-1.5 shadow-md animate-scale-in origin-top-left">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className={cn(
                          "min-h-[44px] flex items-center justify-between px-3.5 py-2 text-xs xl:text-sm rounded-[var(--radius)] mx-1.5 transition-colors",
                          pathname === child.href
                            ? "text-[hsl(var(--primary))] bg-[hsl(var(--secondary))]"
                            : "text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary)/0.8)]"
                        )}
                      >
                        <span>{child.label}</span>
                        {pathname === child.href && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "rounded-[var(--radius)] px-2 xl:px-2.5 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors",
                  link.href === "/" && "hidden xl:inline-flex",
                  pathname === link.href
                    ? "text-[hsl(var(--primary))] bg-[hsl(var(--secondary))]"
                    : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary)/0.7)]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Workspace Link */}
          <Link
            href="/workspace"
            className={cn(
              "inline-flex min-h-[44px] h-11 items-center justify-center gap-1.5 rounded-[var(--radius)] border px-2.5 sm:px-3 py-2 text-xs font-medium transition-colors cursor-pointer touch-manipulation",
              fileCount > 0
                ? "border-[hsl(var(--primary)/0.5)] bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.16)]"
                : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[var(--border-strong)]"
            )}
            aria-label={`Open Workspace (${fileCount} files)`}
          >
            <FolderKanban className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Workspace</span>
            <span
              className={cn(
                "inline-flex h-5 min-w-[20px] items-center justify-center rounded-[var(--radius-sm)] px-1.5 text-xs font-mono font-semibold tabular-nums",
                fileCount > 0
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                  : "bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]"
              )}
            >
              {fileCount}
            </span>
          </Link>

          {/* Local Execution Status */}
          <Link
            href="/privacy"
            className="hidden xl:inline-flex min-h-[44px] h-11 items-center gap-1.5 rounded-[var(--radius)] border border-emerald-600/30 bg-emerald-500/10 px-2.5 text-xs font-mono font-medium whitespace-nowrap text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/15 transition-colors"
            title="Local browser processing: files stay on your device"
            aria-label="Local browser processing: files stay on your device"
          >
            <Gauge className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>ON-DEVICE</span>
          </Link>

          {/* Shortcuts Trigger */}
          <button
            type="button"
            onClick={() => setShortcutsOpen(true)}
            className="hidden sm:flex h-11 w-11 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[var(--border-strong)] transition-colors touch-manipulation cursor-pointer"
            title="Keyboard Shortcuts (?)"
            aria-label="Keyboard shortcuts"
          >
            <Keyboard className="h-4 w-4" aria-hidden="true" />
          </button>

          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] lg:hidden cursor-pointer touch-manipulation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          aria-label="Mobile navigation drawer"
          className="flex flex-col justify-between border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 pb-6 pt-3 lg:hidden min-h-[calc(100dvh-8rem)] max-h-[calc(100dvh-8rem)] overflow-y-auto animate-slide-up"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {mobileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-[hsl(var(--primary))] bg-[hsl(var(--secondary))]"
                    : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))]"
                )}
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
                  {link.group}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-[hsl(var(--border))] flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400">
              On-device processing
            </span>
            <a
              href="https://github.com/manishmeena513/FileFixer/issues"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-3 py-2 text-xs font-medium text-[hsl(var(--foreground))] hover:border-[var(--border-strong)] transition-colors"
            >
              <span>Report Issue / Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[hsl(var(--primary))]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

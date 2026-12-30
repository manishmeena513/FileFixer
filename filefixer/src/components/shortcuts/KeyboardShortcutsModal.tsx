"use client";

import React, { useEffect, useRef } from "react";
import { X, Keyboard } from "lucide-react";
import { useFileStore } from "@/stores/fileStore";

const SHORTCUTS = [
  { key: "Ctrl + K / Cmd + K", description: "Open Universal Command Center" },
  { key: "Ctrl + O / Cmd + O", description: "Add files to Session Workspace" },
  { key: "Ctrl + Z / Cmd + Z", description: "Undo last file operation" },
  { key: "Ctrl + Shift + Z", description: "Redo undone file operation" },
  { key: "Ctrl + Enter / Cmd + Enter", description: "Run active tool or workflow" },
  { key: "Delete / Backspace", description: "Remove selected item from Workspace" },
  { key: "Esc", description: "Close active dialog or drawer" },
  { key: "?", description: "Toggle Keyboard Shortcuts reference" },
];

export function KeyboardShortcutsModal() {
  const { isShortcutsOpen, setShortcutsOpen } = useFileStore();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "?" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShortcutsOpen(!isShortcutsOpen);
      } else if (e.key === "Escape" && isShortcutsOpen) {
        e.preventDefault();
        setShortcutsOpen(false);
      } else if (e.key === "Tab" && isShortcutsOpen && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isShortcutsOpen, setShortcutsOpen]);

  useEffect(() => {
    if (!isShortcutsOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 25);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = origOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [isShortcutsOpen]);

  if (!isShortcutsOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in"
      onClick={() => setShortcutsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard Shortcuts"
    >
      <div
        ref={modalRef}
        className="w-full max-w-md max-h-[90dvh] flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] shadow-xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--glass-border)] px-5 py-4 bg-[var(--glass-surface)]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius)] bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]">
              <Keyboard className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[hsl(var(--foreground))]">
                Keyboard Shortcuts
              </h2>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">
                Navigate and execute tools directly from the keyboard
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setShortcutsOpen(false)}
            className="flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation cursor-pointer"
            aria-label="Close shortcuts modal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-[var(--glass-border)] p-2 overflow-y-auto">
          {SHORTCUTS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs"
            >
              <span className="text-[hsl(var(--muted-foreground))] font-medium">
                {item.description}
              </span>
              <kbd className="shrink-0 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--glass-border)] bg-[hsl(var(--secondary))] px-2 py-1 font-mono text-xs font-semibold text-[hsl(var(--foreground))]">
                {item.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--glass-border)] bg-[var(--glass-surface)] px-5 py-3 text-center">
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            Press <kbd className="font-mono text-xs bg-[hsl(var(--secondary))] border border-[var(--glass-border)] px-1.5 py-0.5 rounded-[var(--radius-sm)]">Esc</kbd> or click outside to close.
          </p>
        </div>
      </div>
    </div>
  );
}

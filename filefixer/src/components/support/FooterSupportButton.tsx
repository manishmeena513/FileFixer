"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useFileStore } from "@/stores/fileStore";

export function FooterSupportButton() {
  const { openSupportModal } = useFileStore();

  return (
    <button
      type="button"
      onClick={openSupportModal}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[var(--border-strong)] bg-[hsl(var(--card))] px-3.5 py-2 text-xs font-medium text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] transition-colors touch-manipulation cursor-pointer"
      title="Voluntary Support for FileFixer"
      aria-label="Support FileFixer"
    >
      <Heart className="h-3.5 w-3.5 text-[hsl(var(--primary))]" aria-hidden="true" />
      <span>Support FileFixer</span>
    </button>
  );
}

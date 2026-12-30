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
      className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-3 py-1.5 text-xs font-medium text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary)/0.5)] hover:text-[hsl(var(--primary))] transition-colors touch-manipulation cursor-pointer"
      title="Voluntary Support for FileFixer"
      aria-label="Support FileFixer"
    >
      <Heart className="h-3.5 w-3.5 text-[hsl(var(--primary))]" aria-hidden="true" />
      <span>Support FileFixer</span>
    </button>
  );
}

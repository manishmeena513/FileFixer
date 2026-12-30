"use client";

import React from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFileStore } from "@/stores/fileStore";

export function SupportBanner() {
  const { openSupportModal } = useFileStore();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h3 className="font-display text-base font-bold text-[hsl(var(--foreground))]">
            Free, local, and completely ad-free
          </h3>
          <p className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
            No subscriptions, usage meters, or tracking scripts. Voluntary support is completely optional and does not gate any features.
          </p>
        </div>
        <Button
          onClick={openSupportModal}
          variant="outline"
          className="shrink-0 font-semibold text-xs min-h-[44px] px-4 cursor-pointer touch-manipulation"
        >
          <Heart className="h-3.5 w-3.5 text-[hsl(var(--primary))]" aria-hidden="true" />
          <span>Support FileFixer</span>
        </Button>
      </div>
    </section>
  );
}

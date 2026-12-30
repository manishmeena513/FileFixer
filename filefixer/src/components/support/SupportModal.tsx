"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, AlertCircle } from "lucide-react";
import { useFileStore } from "@/stores/fileStore";

export function SupportModal() {
  const { isSupportModalOpen, closeSupportModal } = useFileStore();
  const [imageFailed, setImageFailed] = useState(false);
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isSupportModalOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      closeButtonRef.current?.focus();
      const timerId = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 30);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          closeSupportModal();
          return;
        }

        if (e.key === "Tab" && modalContainerRef.current) {
          const focusable = modalContainerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

      return () => {
        clearTimeout(timerId);
        document.body.style.overflow = originalOverflow;
        window.removeEventListener("keydown", handleKeyDown);
        if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
          previousFocusRef.current.focus();
        }
      };
    }
  }, [isSupportModalOpen, closeSupportModal]);

  if (!isSupportModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-md p-0 sm:p-4 animate-fade-in"
      onClick={closeSupportModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-dialog-title"
      aria-describedby="support-dialog-desc"
    >
      <div
        ref={modalContainerRef}
        className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-[var(--radius-lg)] sm:rounded-[var(--radius-lg)] border border-[var(--glass-border-luminous)] bg-[var(--glass-surface-elevated)] p-6 sm:p-7 shadow-xl animate-slide-up sm:animate-scale-in text-center space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeSupportModal}
          className="absolute top-3.5 right-3.5 flex h-11 w-11 sm:h-9 sm:w-9 min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius)] text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors touch-manipulation cursor-pointer"
          aria-label="Close support dialog"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="space-y-1.5 pt-1">
          <span className="inline-block text-xs font-mono uppercase tracking-wider text-[hsl(var(--muted-foreground))] border border-[var(--glass-border)] bg-[var(--glass-surface)] px-2.5 py-0.5 rounded-[var(--radius-frame)]">
            Voluntary Support
          </span>
          <h2
            id="support-dialog-title"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]"
          >
            Support FileFixer
          </h2>
          <p
            id="support-dialog-desc"
            className="text-xs sm:text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xs mx-auto"
          >
            Scan this UPI QR code to make a voluntary contribution toward keeping FileFixer free and independent.
          </p>
        </div>

        <div className="relative mx-auto flex items-center justify-center rounded-[var(--radius)] bg-white p-3 sm:p-4 border border-[hsl(var(--border))] max-w-[280px] sm:max-w-[300px]">
          {!imageFailed ? (
            <Image
              src="/images/filefixer_support_qr.png"
              alt="FileFixer voluntary support UPI QR code"
              width={320}
              height={332}
              unoptimized
              priority
              className="w-full h-auto max-h-[46vh] sm:max-h-[320px] object-contain rounded-[var(--radius-sm)]"
              onError={(e) => {
                console.error("Failed to load /images/filefixer_support_qr.png", e);
                setImageFailed(true);
              }}
            />
          ) : (
            <div className="py-8 px-4 text-center space-y-2">
              <AlertCircle className="h-8 w-8 text-amber-600 mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-neutral-900">
                Unable to load the support QR code at this moment.
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                The rest of FileFixer remains fully functional and private.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-1.5 pt-1 border-t border-[var(--glass-border)]">
          <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
            Completely optional.
          </p>
          <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
            UPI contributions are voluntary, do not unlock features, and are not a subscription. For accidental or duplicate payment enquiries, open a note on{" "}
            <a
              href="https://github.com/manishmeena513/FileFixer/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[hsl(var(--primary)/0.6)] underline-offset-2 text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
            >
              GitHub Issues
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

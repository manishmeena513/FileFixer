import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/branding/Logo";
import { FooterSupportButton } from "@/components/support/FooterSupportButton";

const GITHUB_ISSUES_URL = "https://github.com/manishmeena513/FileFixer/issues";
const GITHUB_REPO_URL = "https://github.com/manishmeena513/FileFixer";

export function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--surface-subtle))] pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-3 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block hover:opacity-90 transition-opacity rounded-[var(--radius)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]" aria-label="FileFixer Home">
              <Logo variant="full" size="sm" showTagline={false} />
            </Link>
            <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xs">
              Fix your files. Keep them private. Zero file uploads to external servers. In-browser document and image workstation.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" aria-hidden="true" />
              <span>100% Client-side processing</span>
            </div>
            <p className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
              Canvas API &amp; WebAssembly
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold text-[hsl(var(--foreground))] tracking-wider uppercase">
              Image Tools
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[hsl(var(--muted-foreground))]">
              <li>
                <Link href="/compress-image" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Compress Images
                </Link>
              </li>
              <li>
                <Link href="/resize-image" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Resize &amp; Scale
                </Link>
              </li>
              <li>
                <Link href="/convert-image" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Convert (JPG, PNG, WebP)
                </Link>
              </li>
              <li>
                <Link href="/crop-image" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Crop &amp; Rotate
                </Link>
              </li>
              <li>
                <Link href="/image-metadata" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  EXIF &amp; GPS Stripper
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold text-[hsl(var(--foreground))] tracking-wider uppercase">
              PDF Tools
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[hsl(var(--muted-foreground))]">
              <li>
                <Link href="/pdf-merge" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Merge PDFs
                </Link>
              </li>
              <li>
                <Link href="/pdf-split" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Split &amp; Extract Pages
                </Link>
              </li>
              <li>
                <Link href="/pdf-compress" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Compress PDF
                </Link>
              </li>
              <li>
                <Link href="/pdf-workspace" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Visual Page Workspace
                </Link>
              </li>
              <li>
                <Link href="/images-to-pdf" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Images to PDF
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold text-[hsl(var(--foreground))] tracking-wider uppercase">
              Workstations
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[hsl(var(--muted-foreground))]">
              <li>
                <Link href="/smart-compress" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Smart Under-X-MB
                </Link>
              </li>
              <li>
                <Link href="/batch" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Batch Multi-Pipeline
                </Link>
              </li>
              <li>
                <Link href="/batch-rename" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Batch Sequence Rename
                </Link>
              </li>
              <li>
                <Link href="/inspect" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Universal File Inspector
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  IndexedDB History
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold text-[hsl(var(--foreground))] tracking-wider uppercase">
              Platform &amp; Privacy
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[hsl(var(--muted-foreground))]">
              <li>
                <Link href="/tools" className="hover:text-[hsl(var(--foreground))] transition-colors font-medium text-[hsl(var(--primary))]">
                  All Tools Directory
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  About FileFixer
                </Link>
              </li>
              <li>
                <Link href="/branding" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Brand Identity &amp; Assets
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Privacy Policy &amp; Guarantee
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[hsl(var(--foreground))] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[hsl(var(--foreground))] transition-colors"
                >
                  <span>Contact &amp; Bug Reports</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-1">
                <FooterSupportButton />
              </li>
              <li>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  Support is voluntary and optional. For duplicate UPI payment enquiries, use{" "}
                  <a
                    href={GITHUB_ISSUES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[hsl(var(--border))] underline-offset-2 hover:text-[hsl(var(--foreground))] transition-colors"
                  >
                    GitHub Issues
                  </a>
                  .
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[hsl(var(--border))] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[hsl(var(--muted-foreground))]">
          <p>© {new Date().getFullYear()} FileFixer. Built by Manish Meena.</p>
          <div className="flex items-center gap-4">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[hsl(var(--foreground))] transition-colors"
            >
              Source on GitHub
            </a>
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[hsl(var(--foreground))] transition-colors"
            >
              Issues
            </a>
          </div>
          <p className="font-mono text-xs">Fix your files. Keep them private.</p>
        </div>
      </div>
    </footer>
  );
}

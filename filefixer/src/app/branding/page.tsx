"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  Check,
  Copy,
  Layers,
  ArrowRight,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo, LogoMark, LogoWordmark } from "@/components/branding/Logo";

const brandColors = [
  {
    name: "Workshop Amber",
    hex: "#F59E0B",
    rgb: "245, 158, 11",
    role: "Dark Mode Primary Accent & Active States",
    darkClass: "bg-[#F59E0B] text-[#0A0A0A]",
  },
  {
    name: "Amber Ink",
    hex: "#9D4A07",
    rgb: "157, 74, 7",
    role: "Light Mode Accessible Primary",
    darkClass: "bg-[#9D4A07] text-white",
  },
  {
    name: "Bright Amber",
    hex: "#FBBF24",
    rgb: "251, 191, 36",
    role: "Wordmark 'Fixer' & Focus Highlights",
    darkClass: "bg-[#FBBF24] text-[#0A0A0A]",
  },
  {
    name: "Deep Graphite",
    hex: "#0A0A0A",
    rgb: "10, 10, 10",
    role: "Dark Canvas & Calibration Bench",
    darkClass: "bg-[#0A0A0A] text-[#F5F5F4] border border-[#292524]",
  },
  {
    name: "Bench Surface",
    hex: "#141414",
    rgb: "20, 20, 20",
    role: "Cards, Toolbars, Panels",
    darkClass: "bg-[#141414] text-[#F5F5F4] border border-[#292524]",
  },
  {
    name: "Archival Alabaster",
    hex: "#F7F5F0",
    rgb: "247, 245, 240",
    role: "Light Canvas & Paper Stock",
    darkClass: "bg-[#F7F5F0] text-[#141210] border border-[#DFDBD2]",
  },
  {
    name: "Muted Stone",
    hex: "#A8A29E",
    rgb: "168, 162, 158",
    role: "Secondary Labels & Technical Units",
    darkClass: "bg-[#A8A29E] text-[#141210]",
  },
];

const downloadableAssets = [
  {
    title: "Full Primary Logo (Dark)",
    format: "SVG",
    desc: "Complete horizontal vector lockup for dark backgrounds with tagline.",
    path: "/branding/filefixer-logo-dark.svg",
    filename: "filefixer-logo-dark.svg",
  },
  {
    title: "Full Primary Logo (Light)",
    format: "SVG",
    desc: "Complete horizontal vector lockup tuned for light print and paper UI.",
    path: "/branding/filefixer-logo-light.svg",
    filename: "filefixer-logo-light.svg",
  },
  {
    title: "Logo Mark Only (Dark)",
    format: "SVG",
    desc: "Standalone document + wrench vector symbol for dark mode UI.",
    path: "/branding/filefixer-mark.svg",
    filename: "filefixer-mark.svg",
  },
  {
    title: "Logo Mark Only (Light)",
    format: "SVG",
    desc: "Standalone document + wrench vector symbol for light mode UI.",
    path: "/branding/filefixer-mark-light.svg",
    filename: "filefixer-mark-light.svg",
  },
  {
    title: "Wordmark Only",
    format: "SVG",
    desc: "Typographic lockup without icon mark for minimal banner navigation.",
    path: "/branding/filefixer-wordmark.svg",
    filename: "filefixer-wordmark.svg",
  },
  {
    title: "Optimized Favicon",
    format: "SVG",
    desc: "Calibrated 32x32 vector favicon tuned for desktop and mobile browser tabs.",
    path: "/branding/filefixer-favicon.svg",
    filename: "filefixer-favicon.svg",
  },
  {
    title: "Official App Icon (Squircle)",
    format: "PNG",
    desc: "512x512 rounded squircle app icon for mobile homescreens and PWA install.",
    path: "/branding/filefixer-app-icon.png",
    filename: "filefixer-app-icon.png",
  },
  {
    title: "PWA Launcher Icon (192px)",
    format: "PNG",
    desc: "192x192 raster icon formatted for Android and iOS install prompts.",
    path: "/branding/filefixer-192.png",
    filename: "filefixer-icon-192.png",
  },
  {
    title: "OpenGraph Social Card",
    format: "PNG",
    desc: "1200x630 high-resolution social preview card with feature badges.",
    path: "/branding/filefixer-og.png",
    filename: "filefixer-og-card.png",
  },
];

export default function BrandingPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1.5 text-xs font-mono font-medium text-[hsl(var(--primary))]">
          <Palette className="h-3.5 w-3.5" />
          <span>Brand Identity &amp; Assets</span>
        </div>
        <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl text-[hsl(var(--foreground))]">
          FileFixer Brand System
        </h1>
        <p className="text-base text-[hsl(var(--muted-foreground))] leading-relaxed">
          &ldquo;Fix your files. Keep them private.&rdquo; Explore the official visual design system,
          geometric construction, color tokens, and production-ready vector assets.
        </p>
      </div>

      {/* Primary Logo Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-3">
          <div>
            <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Logo Lockups</h2>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              Available in full lockup, icon mark, and wordmark variants across light and dark contexts.
            </p>
          </div>
          <a href="/branding/filefixer-logo-dark.svg" download="filefixer-logo.svg">
            <Button size="sm" variant="outline" className="gap-1.5 min-h-[44px]">
              <Download className="h-3.5 w-3.5" /> Download Full SVG
            </Button>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dark Background Showcase */}
          <div className="rounded-xl border border-[#292524] bg-[#0A0A0A] p-8 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-[#1C1C1C] text-xs font-mono text-[#A8A29E] border-b border-l border-[#292524] rounded-bl-lg">
              Dark Canvas (#0A0A0A)
            </div>
            <div className="py-10 flex items-center justify-center">
              <Logo variant="full" size="xl" showTagline={true} theme="dark" />
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#292524] text-xs text-[#A8A29E]">
              <span className="font-mono">Primary Full Lockup</span>
              <span>Default UI / Dark Mode</span>
            </div>
          </div>

          {/* Light Background Showcase */}
          <div className="rounded-xl border border-[#DFDBD2] bg-[#F7F5F0] p-8 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-[#EDE9E0] text-xs font-mono text-[#57534E] border-b border-l border-[#DFDBD2] rounded-bl-lg">
              Light Canvas (#F7F5F0)
            </div>
            <div className="py-10 flex items-center justify-center">
              <Logo variant="full" size="xl" showTagline={true} theme="light" />
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#DFDBD2] text-xs text-[#57534E]">
              <span className="font-mono">Primary Full Lockup</span>
              <span>Light Mode / Print UI</span>
            </div>
          </div>
        </div>

        {/* Mark, Wordmark, and App Icon Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Standalone Mark */}
          <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-28 flex items-center justify-center">
              <LogoMark size={64} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[hsl(var(--foreground))]">Logo Mark</h3>
              <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                Document + Fixing Wrench
              </p>
            </div>
          </div>

          {/* Wordmark */}
          <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-28 flex items-center justify-center">
              <LogoWordmark fontSize="text-3xl" showTagline={true} taglineSize="text-xs" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[hsl(var(--foreground))]">Wordmark Only</h3>
              <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                File + Fixer (Amber)
              </p>
            </div>
          </div>

          {/* App Icon Squircle */}
          <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-28 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/icon-192.png"
                alt="FileFixer App Icon"
                className="h-20 w-20 rounded-xl border border-[hsl(var(--border))]"
              />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[hsl(var(--foreground))]">App Icon (Squircle)</h3>
              <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                PWA &amp; Mobile Homescreen (512px)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Geometry & Brand Metaphor */}
      <section className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-8 sm:p-10 space-y-8">
        <div>
          <h2 className="text-2xl font-bold font-display text-[hsl(var(--foreground))] flex items-center gap-2.5">
            <Layers className="h-6 w-6 text-[hsl(var(--primary))]" /> Geometry &amp; Anatomy
          </h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1.5 leading-relaxed">
            The FileFixer mark seamlessly fuses the concepts of a digital document, the letter &ldquo;F&rdquo;, and precision repair joinery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3 p-5 rounded-lg bg-[hsl(var(--secondary)/0.5)]">
            <div className="h-8 w-8 rounded-md bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] flex items-center justify-center font-mono font-bold text-sm">
              01
            </div>
            <h3 className="font-bold text-base text-[hsl(var(--foreground))]">The Document &amp; Fold</h3>
            <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed text-pretty">
              A precision document sheet with structured geometry and a 45° chamfered folded top-right edge, immediately establishing recognition as a file utility workshop.
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-lg bg-[hsl(var(--secondary)/0.5)]">
            <div className="h-8 w-8 rounded-md bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] flex items-center justify-center font-mono font-bold text-sm">
              02
            </div>
            <h3 className="font-bold text-base text-[hsl(var(--foreground))]">The Letter &ldquo;F&rdquo; Monogram</h3>
            <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed text-pretty">
              The solid geometric strokes form the top bar, middle bar, and vertical spine of a bold capital &ldquo;F&rdquo; for FileFixer, balanced with a 45° chamfered corner.
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-lg bg-[hsl(var(--secondary)/0.5)]">
            <div className="h-8 w-8 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-mono font-bold text-sm">
              03
            </div>
            <h3 className="font-bold text-base text-[hsl(var(--foreground))]">The Active Wrench</h3>
            <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed text-pretty">
              Rising at 45° from the bottom-left, precision wrench jaws actively grip and adjust the center bar of the document mark to fix your files.
            </p>
          </div>
        </div>
      </section>

      {/* Official Color Swatches */}
      <section className="space-y-6">
        <div className="border-b border-[hsl(var(--border))] pb-3">
          <h2 className="text-xl font-bold font-display text-[hsl(var(--foreground))]">Brand Color Palette</h2>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            Workshop Bench color values anchored by calibrated graphite, archival paper, and amber highlights. Click any card to copy HEX.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {brandColors.map((color) => (
            <button
              key={color.hex}
              onClick={() => copyToClipboard(color.hex)}
              type="button"
              className="group text-left rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden transition-colors hover:border-[hsl(var(--primary))] cursor-pointer"
            >
              <div className={`h-20 ${color.darkClass} flex items-end p-2`}>
                <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-black/70 text-white">
                  {color.hex}
                </span>
              </div>
              <div className="p-2.5 space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="font-bold text-xs text-[hsl(var(--foreground))] truncate">{color.name}</h3>
                  {copiedHex === color.hex ? (
                    <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  )}
                </div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">{color.role}</p>
                <p className="text-xs font-mono text-[hsl(var(--muted-foreground))] truncate">rgb({color.rgb})</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Social / Open Graph Preview Card */}
      <section className="space-y-6">
        <div className="border-b border-[hsl(var(--border))] pb-3">
          <h2 className="text-xl font-bold font-display text-[hsl(var(--foreground))]">Social Preview Card (1200 × 630)</h2>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            Rendered for link sharing across WhatsApp, Discord, X/Twitter, LinkedIn, and Facebook.
          </p>
        </div>

        <div className="rounded-xl border border-[hsl(var(--border))] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/branding/filefixer-og.png"
            alt="FileFixer OpenGraph Social Card Preview"
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Official Assets Download Center */}
      <section className="space-y-6">
        <div className="border-b border-[hsl(var(--border))] pb-3">
          <h2 className="text-xl font-bold font-display text-[hsl(var(--foreground))]">Download Official Brand Assets</h2>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">
            Production-ready SVG vector assets and raster PNG packages matching the design reference.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {downloadableAssets.map((asset) => (
            <div
              key={asset.path}
              className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 flex flex-col justify-between space-y-4 hover:border-[hsl(var(--primary)/0.5)] transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-xs font-mono font-bold uppercase tracking-wider bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] border border-[hsl(var(--primary)/0.25)]">
                    {asset.format}
                  </span>
                  <span className="text-xs font-mono text-[hsl(var(--muted-foreground))]">
                    {asset.filename}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[hsl(var(--foreground))]">{asset.title}</h3>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed text-pretty">
                  {asset.desc}
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={asset.path}
                  download={asset.filename}
                  className="w-full"
                >
                  <Button size="sm" variant="outline" className="w-full gap-1.5 text-xs min-h-[44px]">
                    <Download className="h-3.5 w-3.5" /> Download Asset
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="text-center pt-8 border-t border-[hsl(var(--border))] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base text-[hsl(var(--foreground))]">Ready to fix your files?</h3>
          <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">Explore our directory of 20 browser-native file tools.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/tools">
            <Button size="sm" className="bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] min-h-[44px]">
              Explore All Tools <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
            </Button>
          </Link>
          <Link href="/">
            <Button size="sm" variant="outline" className="min-h-[44px]">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WorkspaceDrawer } from "@/components/workspace/WorkspaceDrawer";
import { CommandCenter } from "@/components/command/CommandCenter";
import { KeyboardShortcutsModal } from "@/components/shortcuts/KeyboardShortcutsModal";
import { DownloadDock } from "@/components/download/DownloadDock";
import { FileDeliveredModal } from "@/components/download/FileDeliveredModal";
import { DownloadCenterModal } from "@/components/download/DownloadCenterModal";
import { Toaster } from "@/components/ui/toaster";
import { PwaRegistration } from "@/components/pwa/PwaRegistration";
import { SupportPrompt } from "@/components/support/SupportPrompt";
import { SupportModal } from "@/components/support/SupportModal";

const archivoDisplay = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://filefixer.vercel.app"),
  title: "FileFixer — Precision On-Device File Workshop",
  description:
    "Powerful file tools that run directly in your browser. Compress, convert, resize, merge, split, inspect, and clean files with zero server uploads.",
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "FileFixer — Fix your files. Keep them private.",
    description:
      "Browser-based file utility workstation for images, PDFs, batch workflows, and metadata scrubbing. Zero server uploads.",
    url: "/",
    siteName: "FileFixer",
    images: [
      {
        url: "/branding/filefixer-og.png",
        width: 1200,
        height: 630,
        alt: "FileFixer — Precision On-Device File Workshop",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FileFixer — Fix your files. Keep them private.",
    description:
      "Compress, convert, resize, merge, split and organize your files directly in your browser. Zero server uploads.",
    images: ["/branding/filefixer-og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivoDisplay.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('filefixer_theme');
                var isDark = theme === 'dark' || (!theme) || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                if (isDark) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[hsl(var(--background))] font-sans text-[hsl(var(--foreground))] relative selection:bg-amber-500/25 selection:text-amber-950 dark:selection:text-amber-100">
        <PwaRegistration />
        <Toaster>
          <Header />
          <main className="flex-1 pb-24 lg:pb-0">{children}</main>
          <Footer />
          <WorkspaceDrawer />
          <MobileBottomNav />
          <CommandCenter />
          <KeyboardShortcutsModal />
          <DownloadDock />
          <FileDeliveredModal />
          <DownloadCenterModal />
          <SupportPrompt />
          <SupportModal />
        </Toaster>
      </body>
    </html>
  );
}

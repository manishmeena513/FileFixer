"use client";

import React from "react";

const FAQS = [
  {
    q: "Are any files uploaded to external servers?",
    a: "No. Images and PDFs are processed directly in your browser using Canvas API, Web Workers, pdf-lib, pdfjs-dist, and exifr. Your files stay in device memory and never traverse a FileFixer upload endpoint.",
  },
  {
    q: "Do I need an account or subscription?",
    a: "Never. Every tool, studio, and batch workflow works immediately with zero accounts, zero paywalls, and zero behavioral tracking.",
  },
  {
    q: "How does the Session Workspace work?",
    a: "Files loaded into the session stay in browser RAM across route transitions so you can compress, resize, inspect, or convert sequentially without re-selecting files. Closing the browser tab clears temporary RAM immediately.",
  },
  {
    q: "Where is processing history stored?",
    a: "Only lightweight summary records (filename, tool used, byte counts, and timestamp) are stored locally inside your browser's IndexedDB database (filefixer_db). Raw file payloads are not saved there and records can be cleared anytime.",
  },
];

export function HomeFAQ() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-[hsl(var(--border))] pt-10">
        <div className="lg:col-span-4 space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
            Technical answers about in-browser execution, temporary RAM storage, and local history.
          </p>
        </div>

        <dl className="lg:col-span-8 divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
          {FAQS.map((faq) => (
            <div key={faq.q} className="py-5 sm:py-6 space-y-2">
              <dt className="font-display text-sm sm:text-base font-semibold text-[hsl(var(--foreground))] leading-snug">
                {faq.q}
              </dt>
              <dd className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-[58ch]">
                {faq.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

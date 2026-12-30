"use client";

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { SmartDropZone } from "@/components/home/SmartDropZone";
import { PopularWorkflows } from "@/components/home/PopularWorkflows";
import { QuickActionGrid } from "@/components/home/QuickActionGrid";
import { FeaturedToolsGrid } from "@/components/home/FeaturedToolsGrid";
import { SupportedFormats } from "@/components/home/SupportedFormats";
import { PrivacyArchitecture } from "@/components/home/PrivacyArchitecture";
import { SupportBanner } from "@/components/home/SupportBanner";
import { HomeFAQ } from "@/components/home/HomeFAQ";

export default function HomePage() {
  return (
    <div className="space-y-14 sm:space-y-20 pb-16">
      {/* 1. HERO + SMART DROP ZONE (Fix your files. Keep them private.) */}
      <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <HeroSection />
            </div>
            <div className="lg:col-span-7">
              <SmartDropZone />
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK ACTION LAUNCHER ("What do you want to do?") */}
      <QuickActionGrid />

      {/* 3. POPULAR WORKFLOWS */}
      <PopularWorkflows />

      {/* 4. FEATURED UTILITIES DIRECTORY */}
      <FeaturedToolsGrid />

      {/* 5. PRIVACY ARCHITECTURE */}
      <PrivacyArchitecture />

      {/* 6. SUPPORTED FORMATS & ENGINES */}
      <SupportedFormats />

      {/* 7. VOLUNTARY SUPPORT */}
      <SupportBanner />

      {/* 8. FAQ */}
      <HomeFAQ />
    </div>
  );
}

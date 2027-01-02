'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { AboutBrisk } from '@/components/home/AboutBrisk';
import { HomePageHubs } from '@/components/home/HomePageHubs';
import { UltimateAmbition } from '@/components/home/UltimateAmbition';
import { SectionDivider } from '@/components/shared/SectionDivider';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { LoadingScreen } from '@/components/shared/LoadingScreen';

export function HomeClient() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] relative overflow-x-clip">
      <LoadingScreen />
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1">
        {/* 1. 16:9 Hero + Integrated Capability Bar (Kept Untouched) */}
        <Hero onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* 2. About Us: Introducing BRISK (Kept Untouched) */}
        <AboutBrisk onOpenEnquiry={() => setEnquiryOpen(true)} />
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 3–9. Redesigned Dedicated-Page Preview Chapters + Testimonials */}
        <HomePageHubs />

        {/* 10. Our Ultimate Ambition (Centered Stadium Climax) */}
        <SectionDivider variant="torn" topBg="#f4f1e8" bottomBg="#000000" />
        <UltimateAmbition onOpenEnquiry={() => setEnquiryOpen(true)} />
      </main>

      {/* 11. Footer */}
      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />

      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

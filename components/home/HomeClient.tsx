'use client';

import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { AboutBrisk } from '@/components/home/AboutBrisk';
import { TwoStagesOverview } from '@/components/home/TwoStagesOverview';
import { OnlineDevelopment } from '@/components/home/OnlineDevelopment';
import { ResidentialDevelopment } from '@/components/home/ResidentialDevelopment';
import { ProfessionalPathway } from '@/components/home/ProfessionalPathway';
import { PeopleBehindGame } from '@/components/home/PeopleBehindGame';
import { PlayerStories } from '@/components/home/PlayerStories';
import { PlayerTestimonials } from '@/components/home/PlayerTestimonials';
import { BeyondPitch } from '@/components/home/BeyondPitch';
import { UltimateAmbition } from '@/components/home/UltimateAmbition';
import { SectionDivider } from '@/components/shared/SectionDivider';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { LoadingScreen } from '@/components/shared/LoadingScreen';

gsap.registerPlugin(ScrollTrigger);

export function HomeClient() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] relative">
      <LoadingScreen />
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1">
        {/* 1. 16:9 Hero + Integrated Capability Bar */}
        <Hero onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* 2. About Us: Introducing BRISK */}
        <AboutBrisk onOpenEnquiry={() => setEnquiryOpen(true)} />
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 2.5 Two Development Stages Overview */}
        <TwoStagesOverview />
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 3. Stage 01: Online Development (Dark) */}
        <OnlineDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* Stage 01 -> Stage 02: Torn White Paper Transition */}
        <SectionDivider variant="torn" topBg="#000000" bottomBg="#f3f1eb" />

        {/* 4. Stage 02: Residential Development (Light Paper) */}
        <ResidentialDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* Stage 02 -> People: Charcoal Torn Paper Transition */}
        <SectionDivider variant="torn-dark" topBg="#f3f1eb" bottomBg="#000000" />

        {/* 5. The People Behind The Game (Dark) */}
        <PeopleBehindGame onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* People -> Player Stories: Torn White Paper Transition */}
        <SectionDivider variant="torn" topBg="#000000" bottomBg="#f3f1eb" flip />

        {/* 6. Player Stories & Experiences (Light Paper) */}
        <PlayerStories />

        {/* 6.5 Player Testimonials (10 ReflectiveCards) */}
        <PlayerTestimonials />

        {/* Player Testimonials -> Beyond The Pitch: Charcoal Torn Paper Transition */}
        <SectionDivider variant="torn-dark" topBg="#000000" bottomBg="#000000" />

        {/* 7. Beyond The Pitch (Dark) */}
        <BeyondPitch />

        {/* Beyond -> Stage 03 Professional Pathway: Stadium Line Transition */}
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 8. Stage 03: Launch & Advance (Professional Pathway) */}
        <ProfessionalPathway onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* Stage 03 -> Ultimate Ambition: Stadium Line Transition */}
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 9. Our Ultimate Ambition (Centered Stadium Climax) */}
        <UltimateAmbition onOpenEnquiry={() => setEnquiryOpen(true)} />
      </main>

      {/* 10. Footer */}
      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />

      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

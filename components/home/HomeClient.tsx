'use client';

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { AboutBrisk } from '@/components/home/AboutBrisk';
import { PeopleAndRealPlayers } from '@/components/home/PeopleAndRealPlayers';
import { TwoStagesOverview } from '@/components/home/TwoStagesOverview';
import { JourneyToStageOneBridge } from '@/components/home/JourneyToStageOneBridge';
import { OnlineDevelopment } from '@/components/home/OnlineDevelopment';
import { StageOneToTwoBridge } from '@/components/home/StageOneToTwoBridge';
import { ResidentialDevelopment } from '@/components/home/ResidentialDevelopment';
import { StageTwoToThreeBridge } from '@/components/home/StageTwoToThreeBridge';
import { ProfessionalPathway } from '@/components/home/ProfessionalPathway';
import { BriskDifference } from '@/components/home/BriskDifference';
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

        {/* 3. The People Behind BRISK & Learn From Real Players */}
        <PeopleAndRealPlayers onOpenEnquiry={() => setEnquiryOpen(true)} />
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 4. Know Your 3-Stage BRISK Football Mastery Journey */}
        <TwoStagesOverview />

        {/* 4.5 Intro -> Stage 01 Kickoff Bridge */}
        <JourneyToStageOneBridge />

        {/* 5. Stage 01: Online Player Development */}
        <OnlineDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* 5.5 Stage 01 -> Stage 02 Cinematic Football Bridge Transition */}
        <StageOneToTwoBridge />

        {/* 6. Stage 02: Residential Development Center (Light Paper) */}
        <ResidentialDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* 6.5 Stage 02 -> Stage 03 Transition */}
        <StageTwoToThreeBridge />

        {/* 7. Stage 03: Brisk Professional Pathway */}
        <ProfessionalPathway onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* 7.5 The Brisk Difference */}
        <BriskDifference />

        {/* Stage 03 -> Player Stories: Torn Light Transition */}
        <SectionDivider variant="torn" topBg="#000000" bottomBg="#f3f1eb" flip />

        {/* 8. Player Stories & Experiences (Light Paper) */}
        <PlayerStories />

        {/* 8.5 Player Testimonials (10 ReflectiveCards) */}
        <PlayerTestimonials />

        {/* Player Testimonials -> Beyond The Pitch */}
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 9. Beyond The Pitch (Dark) */}
        <BeyondPitch />

        {/* Beyond -> Ultimate Ambition */}
        <SectionDivider variant="stadium-line" topBg="#000000" bottomBg="#000000" />

        {/* 10. Our Ultimate Ambition (Centered Stadium Climax) */}
        <UltimateAmbition onOpenEnquiry={() => setEnquiryOpen(true)} />
      </main>

      {/* 11. Footer */}
      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />

      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

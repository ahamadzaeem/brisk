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
import { HomeHighlights } from '@/components/home/HomeHighlights';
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

        {/* 4. 3-Stage Pathway Overview + Links to /journey */}
        <HomeHighlights />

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

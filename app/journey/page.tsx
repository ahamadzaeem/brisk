'use client';

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { TwoStagesOverview } from '@/components/home/TwoStagesOverview';
import { JourneyToStageOneBridge } from '@/components/home/JourneyToStageOneBridge';
import { OnlineDevelopment } from '@/components/home/OnlineDevelopment';
import { StageOneToTwoBridge } from '@/components/home/StageOneToTwoBridge';
import { ResidentialDevelopment } from '@/components/home/ResidentialDevelopment';
import { StageTwoToThreeBridge } from '@/components/home/StageTwoToThreeBridge';
import { ProfessionalPathway } from '@/components/home/ProfessionalPathway';
import { Stage1FullModel, Stage3FullPathway } from '@/components/journey/JourneyDetails';

gsap.registerPlugin(ScrollTrigger);

export default function JourneyPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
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
    <div className="min-h-screen flex flex-col bg-[#000000] text-white relative">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1 pt-20 sm:pt-24">
        {/* 3-Stage Overview */}
        <TwoStagesOverview />

        {/* Intro -> Stage 1 Bridge */}
        <JourneyToStageOneBridge />

        {/* Stage 1 Core + Complete 12-Step Model */}
        <OnlineDevelopment
          onOpenEnquiry={() => setEnquiryOpen(true)}
          afterIntroSlot={<Stage1FullModel />}
        />

        {/* Stage 1 Join CTA Banner (above Foundation of the Journey) */}
        <section className="bg-[#000000] py-8">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="rounded-3xl bg-gradient-to-r from-[#0e1620] via-[#0b1118] to-[#121a08] border border-[#ccff00]/35 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
              <div className="space-y-1.5">
                <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                  // YOUR PRO JOURNEY STARTS HERE
                </p>
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                  INTERESTED IN JOINING ?{' '}
                  <span className="text-[#ccff00]">START YOUR BRISK PROGRAMME TODAY.</span>
                </h3>
              </div>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#ff5500] text-[#000000] hover:text-white font-display font-bold uppercase text-sm sm:text-base px-8 py-4 rounded-full transition-colors shadow-[0_0_24px_rgba(204,255,0,0.3)] flex-shrink-0"
              >
                <span>JOIN NOW · CONTACT US ↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* Stage 1 -> Stage 2 Animated Football Bridge */}
        <StageOneToTwoBridge />

        {/* Stage 2 Core + Complete 18-Part Residential Curriculum */}
        <ResidentialDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* Stage 2 -> Stage 3 Transition */}
        <StageTwoToThreeBridge />

        {/* Stage 3 Complete 18-Pillar Professional Pathway */}
        <ProfessionalPathway
          onOpenEnquiry={() => setEnquiryOpen(true)}
          afterIntroSlot={<Stage3FullPathway />}
        />

      </main>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}


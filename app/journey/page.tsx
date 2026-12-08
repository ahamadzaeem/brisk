'use client';

import React, { useState } from 'react';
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
import { BriskDifference } from '@/components/home/BriskDifference';
import { Stage1FullModel, Stage3FullPathway } from '@/components/journey/JourneyDetails';

export default function JourneyPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white relative">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1 pt-20 sm:pt-24">
        {/* 3-Stage Overview */}
        <TwoStagesOverview />

        {/* Intro -> Stage 1 Bridge */}
        <JourneyToStageOneBridge />

        {/* Stage 1 Core + Complete 12-Step Model */}
        <OnlineDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />
        <Stage1FullModel />

        {/* Stage 1 -> Stage 2 Animated Football Bridge */}
        <StageOneToTwoBridge />

        {/* Stage 2 Core + Complete 18-Part Residential Curriculum */}
        <ResidentialDevelopment onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* Stage 2 -> Stage 3 Transition */}
        <StageTwoToThreeBridge />

        {/* Stage 3 Complete 8-Pillar Professional Pathway */}
        <ProfessionalPathway onOpenEnquiry={() => setEnquiryOpen(true)} />
        <Stage3FullPathway />

        {/* The Brisk Difference */}
        <BriskDifference />
      </main>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}


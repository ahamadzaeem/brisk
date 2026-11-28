import React from 'react';
import Image from 'next/image';
import { AMBITION_CONTENT } from '@/data/homepage';
import { BriskButton } from '@/components/shared/Button';
import { Reveal } from '@/components/shared/Reveal';

interface UltimateAmbitionProps {
  onOpenEnquiry: () => void;
}

export function UltimateAmbition({ onOpenEnquiry }: UltimateAmbitionProps) {
  return (
    <section
      id="ultimate-ambition"
      className="relative bg-[#0b131b] text-white py-24 sm:py-32 overflow-hidden text-center"
    >
      {/* Full-Width Sunset Pitch & Ball Background (No baked-in text) */}
      <Image
        src={AMBITION_CONTENT.image}
        alt={AMBITION_CONTENT.imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-center opacity-50"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(11,19,27,0.55) 0%, rgba(11,19,27,0.88) 72%, #0b131b 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0b131b] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b131b] to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal className="space-y-4">
          <div className="font-display font-bold tracking-[0.28em] text-xs sm:text-sm uppercase text-slate-200">
            {AMBITION_CONTENT.label}
          </div>

          <h2 className="font-display font-extrabold italic uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-white drop-shadow-lg">
            <span className="block">{AMBITION_CONTENT.headlineTop}</span>
            <span className="block text-[#ccff00]">{AMBITION_CONTENT.headlineAccent}</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl mx-auto">
            {AMBITION_CONTENT.supportingCopy} We want to build a system where promising footballers
            are identified early, understood individually, developed systematically and progressively
            exposed to higher levels of the game.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <BriskButton variant="lime" onClick={onOpenEnquiry}>
              {AMBITION_CONTENT.primaryCta}
            </BriskButton>
            <BriskButton variant="story" href="#stories">
              {AMBITION_CONTENT.secondaryCta}
            </BriskButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

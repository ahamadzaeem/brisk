import React from 'react';
import Image from 'next/image';
import { ArrowDown, Info } from 'lucide-react';
import { STAGE_THREE_CONTENT } from '@/data/features';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { BriskButton } from '@/components/shared/Button';
import { Reveal } from '@/components/shared/Reveal';

interface ProfessionalPathwayProps {
  onOpenEnquiry: () => void;
}

export function ProfessionalPathway({ onOpenEnquiry }: ProfessionalPathwayProps) {
  return (
    <section
      id="professional-pathway"
      className="relative bg-[#0b131b] text-white py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Top Split Header + Stadium Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-4">
            <SectionHeading
              label={STAGE_THREE_CONTENT.badge}
              titleTop={STAGE_THREE_CONTENT.headlineTop}
              titleAccent={STAGE_THREE_CONTENT.headlineAccent}
              accentColor="orange"
            />
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {STAGE_THREE_CONTENT.supportingCopy}
            </p>

            {/* Supporting Points */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-200">
              {STAGE_THREE_CONTENT.supportingPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500] mt-1.5 flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <BriskButton variant="lime" onClick={onOpenEnquiry}>
                {STAGE_THREE_CONTENT.cta}
              </BriskButton>
            </div>
          </Reveal>

          {/* Right: 6-Step Vertical Progression Timeline */}
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0b1521] p-6 sm:p-8">
              <div className="absolute inset-0 opacity-25 pointer-events-none">
                <Image
                  src={STAGE_THREE_CONTENT.image}
                  alt={STAGE_THREE_CONTENT.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-[#0b131b]/85 via-[#0b131b]/80 to-[#0b131b]/95 pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center space-y-2.5">
                {STAGE_THREE_CONTENT.progression.map((step, idx) => (
                  <React.Fragment key={step}>
                    <div className="w-full max-w-md rounded-xl border border-[#ff5500]/40 bg-[#0b131b]/85 px-4 py-3 text-center shadow-sm">
                      <span className="font-display font-bold tracking-[0.14em] text-xs sm:text-sm uppercase text-white">
                        {step}
                      </span>
                    </div>
                    {idx < STAGE_THREE_CONTENT.progression.length - 1 && (
                      <ArrowDown className="w-4 h-4 text-[#ccff00]" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Eligibility Disclaimer */}
        <div className="flex items-start gap-2.5 text-xs text-slate-400 border-t border-white/10 pt-5">
          <Info className="w-4 h-4 text-[#ff5500] flex-shrink-0 mt-0.5" />
          <p>{STAGE_THREE_CONTENT.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}


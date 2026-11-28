import React from 'react';
import Image from 'next/image';
import { Info } from 'lucide-react';
import { STORIES_CONTENT } from '@/data/homepage';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { BriskButton } from '@/components/shared/Button';
import { Reveal } from '@/components/shared/Reveal';

export function PlayerStories() {
  return (
    <section
      id="stories"
      className="relative bg-[#f3f1eb] text-[#0b131b] py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Copy */}
        <Reveal className="lg:col-span-5 space-y-4">
          <SectionHeading
            label={STORIES_CONTENT.label}
            titleTop={STORIES_CONTENT.headlineTop}
            titleAccent={STORIES_CONTENT.headlineAccent}
            accentColor="orange"
            lightMode
          />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md font-medium">
            {STORIES_CONTENT.supportingCopy}
          </p>

          <div className="pt-2">
            <BriskButton variant="lime" href="#beyond-the-pitch">
              {STORIES_CONTENT.cta}
            </BriskButton>
          </div>

          <div className="flex items-start gap-2 text-[11px] text-slate-600 pt-2 max-w-md">
            <Info className="w-3.5 h-3.5 text-[#ff5500] flex-shrink-0 mt-0.5" />
            <p>{STORIES_CONTENT.placeholderNotice}</p>
          </div>
        </Reveal>

        {/* Right: Slanted Triptych Showcase matching template */}
        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border-2 border-[#0b131b]/15 shadow-2xl clip-image-angled bg-[#0b131b]">
            <Image
              src={STORIES_CONTENT.image}
              alt={STORIES_CONTENT.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

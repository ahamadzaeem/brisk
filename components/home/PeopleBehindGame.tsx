import React from 'react';
import Image from 'next/image';
import { Users, ClipboardList } from 'lucide-react';
import { PEOPLE_CONTENT } from '@/data/homepage';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { BriskButton } from '@/components/shared/Button';
import { Reveal } from '@/components/shared/Reveal';

interface PeopleBehindGameProps {
  onOpenEnquiry: () => void;
}

export function PeopleBehindGame({ onOpenEnquiry }: PeopleBehindGameProps) {
  return (
    <section
      id="people"
      className="relative bg-[#000000] text-white py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Wide Unobstructed Coaching Huddle Photograph */}
        <Reveal>
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
            <Image
              src={PEOPLE_CONTENT.image}
              alt={PEOPLE_CONTENT.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 bg-[#000000]/85 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-[#ccff00]">
              THE PEOPLE BEHIND THE GAME
            </div>
          </div>
        </Reveal>

        {/* Bottom Split: Headline & Copy Left | 2 Side-by-Side Community Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal className="lg:col-span-6 space-y-4">
            <SectionHeading
              label={PEOPLE_CONTENT.label}
              titleTop={PEOPLE_CONTENT.headlineTop}
              titleAccent={PEOPLE_CONTENT.headlineAccent}
              accentColor="lime"
            />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl">
              {PEOPLE_CONTENT.supportingCopy}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xl border-l-2 border-[#ccff00]/60 pl-3.5">
              Verified coaching contributions, player stories and approved learning experiences help
              aspiring players understand the discipline, mindset and commitment football demands.
            </p>
            <div className="pt-2">
              <BriskButton variant="lime" onClick={onOpenEnquiry}>
                {PEOPLE_CONTENT.cta}
              </BriskButton>
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PEOPLE_CONTENT.panels.map((panel) => (
              <Reveal
                key={panel.title}
                className="bg-[#0f1c2b] border border-white/15 hover:border-[#ff5500]/75 rounded-2xl p-6 space-y-3 shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#ff5500]/10 border border-[#ff5500]/45 text-[#ccff00] flex items-center justify-center">
                  {panel.iconName === 'users' ? (
                    <Users className="w-6 h-6" />
                  ) : (
                    <ClipboardList className="w-6 h-6" />
                  )}
                </div>
                <h3 className="font-display font-extrabold italic uppercase text-xl text-white leading-tight">
                  {panel.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {panel.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

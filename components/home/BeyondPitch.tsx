import React from 'react';
import Image from 'next/image';
import { GraduationCap, Dumbbell, Handshake, Star, Info } from 'lucide-react';
import { BEYOND_CONTENT, BeyondCard } from '@/data/homepage';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/shared/Reveal';

function CardIcon({ name }: { name: BeyondCard['iconName'] }) {
  const cls = 'w-5 h-5 text-[#ccff00]';
  switch (name) {
    case 'graduation':
      return <GraduationCap className={cls} />;
    case 'dumbbell':
      return <Dumbbell className={cls} />;
    case 'handshake':
      return <Handshake className={cls} />;
    case 'star':
      return <Star className={cls} />;
  }
}

export function BeyondPitch() {
  return (
    <section
      id="beyond-the-pitch"
      className="relative bg-[#0b131b] text-white py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Copy */}
        <Reveal className="lg:col-span-4 space-y-4">
          <SectionHeading
            label={BEYOND_CONTENT.label}
            titleTop={BEYOND_CONTENT.headlineTop}
            titleAccent={BEYOND_CONTENT.headlineAccent}
            accentColor="lime"
          />
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
            {BEYOND_CONTENT.supportingCopy}
          </p>
        </Reveal>

        {/* Right: 4 Slanted Image Cards (Top Photo Cropped Cleanly Above Baked-in Text) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {BEYOND_CONTENT.cards.map((card) => (
              <Reveal
                key={card.id}
                className="group relative rounded-2xl overflow-hidden border border-[#ccff00]/45 hover:border-[#ff5500] bg-[#0c1724] transition-all duration-300 hover:-translate-y-1.5 shadow-lg lg:-skew-x-3"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover object-top scale-[1.32] origin-top transition-transform duration-500 group-hover:scale-[1.38]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1724] via-[#0c1724]/30 to-transparent" />
                </div>

                <div className="relative z-10 p-4 pt-2 flex flex-col items-center text-center gap-2 lg:skew-x-3 bg-[#0c1724]">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center">
                    <CardIcon name={card.iconName} />
                  </div>
                  <h3 className="font-display font-bold uppercase text-sm sm:text-base text-white leading-tight">
                    {card.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex items-start gap-2 text-[11px] text-slate-400">
            <Info className="w-3.5 h-3.5 text-[#ff5500] flex-shrink-0 mt-0.5" />
            <p>{BEYOND_CONTENT.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

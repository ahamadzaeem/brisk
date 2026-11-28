'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Users, BedDouble, GraduationCap } from 'lucide-react';
import { STAGE_TWO_CONTENT } from '@/data/features';
import { BriskButton } from '@/components/shared/Button';
import { Reveal } from '@/components/shared/Reveal';
import CircularGallery from '@/components/shared/CircularGallery';

interface ResidentialDevelopmentProps {
  onOpenEnquiry: () => void;
}

function buildPillarCardTexture(
  index: number,
  title: string,
  items: string[]
): string {
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Dark Navy Card Background (#0b131b)
  ctx.fillStyle = '#0b131b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top Orange-to-Lime Gradient Accent Bar
  const barGrad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  barGrad.addColorStop(0, '#ff5500');
  barGrad.addColorStop(0.55, '#ff8800');
  barGrad.addColorStop(1, '#ccff00');
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, 0, canvas.width, 10);

  // Subtle Inner Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  // Number Badge (01 - 07)
  ctx.fillStyle = '#ccff00';
  ctx.font = 'italic 800 30px sans-serif';
  ctx.fillText(`0${index + 1}`, 44, 74);

  // Small Orange Dot
  ctx.fillStyle = '#ff5500';
  ctx.beginPath();
  ctx.arc(canvas.width - 52, 62, 7, 0, Math.PI * 2);
  ctx.fill();

  // Pillar Title (wrapped cleanly)
  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 800 38px sans-serif';
  const words = title.toUpperCase().split(' ');
  let line = '';
  let y = 142;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > canvas.width - 88) {
      ctx.fillText(line, 44, y);
      line = word;
      y += 46;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, 44, y);
    y += 46;
  }

  // Divider line
  ctx.fillStyle = 'rgba(255, 85, 0, 0.45)';
  ctx.fillRect(44, y - 14, 96, 3);

  // Bullet Points
  let itemY = y + 36;
  ctx.font = '500 24px sans-serif';
  for (const point of items) {
    ctx.fillStyle = '#ccff00';
    ctx.beginPath();
    ctx.arc(54, itemY - 7, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e2e8f0';
    const pWords = point.split(' ');
    let pLine = '';
    for (const pw of pWords) {
      const pTest = pLine ? `${pLine} ${pw}` : pw;
      if (ctx.measureText(pTest).width > canvas.width - 128) {
        ctx.fillText(pLine, 78, itemY);
        pLine = pw;
        itemY += 32;
      } else {
        pLine = pTest;
      }
    }
    if (pLine) {
      ctx.fillText(pLine, 78, itemY);
      itemY += 46;
    }
  }

  // Bottom BRISK Tag
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '700 18px sans-serif';
  ctx.fillText('BRISK RESIDENTIAL DEVELOPMENT', 44, canvas.height - 42);

  return canvas.toDataURL('image/png');
}

export function ResidentialDevelopment({ onOpenEnquiry }: ResidentialDevelopmentProps) {
  const [galleryItems, setGalleryItems] = useState<
    Array<{ image: string; text: string; description: string }>
  >([]);

  useEffect(() => {
    const built = STAGE_TWO_CONTENT.pillars.map((pillar, idx) => ({
      image: buildPillarCardTexture(idx, pillar.title, pillar.items),
      text: pillar.title,
      description: pillar.items.join(' • '),
    }));
    setGalleryItems(built);
  }, []);

  const eligibilityIcons = [
    <Users key="u" className="w-5 h-5" />,
    <BedDouble key="b" className="w-5 h-5" />,
    <GraduationCap key="g" className="w-5 h-5" />,
  ];

  return (
    <section
      id="residential-development"
      className="relative bg-[#f3f1eb] text-[#0b131b] py-16 sm:py-24 overflow-hidden"
    >
      {/* Subtle Paper Dot-Grid Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(11,19,27,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-10">
        {/* Reversed Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <Reveal className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {STAGE_TWO_CONTENT.supportingCopy}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 border border-[#ff5500] bg-[#ff5500]/10 text-[#ff5500] font-display font-bold uppercase tracking-wider text-xs px-3.5 py-2 rounded-full">
                <Users className="w-4 h-4" />
                <span>INVITATION-BASED PROGRAMME</span>
              </div>
              <BriskButton variant="lime" onClick={onOpenEnquiry}>
                {STAGE_TWO_CONTENT.cta}
              </BriskButton>
            </div>
            <p className="text-[11px] text-slate-600 font-medium">
              {STAGE_TWO_CONTENT.footerNote}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7 order-1 lg:order-2 lg:text-right space-y-3" delay={0.08}>
            <div className="flex items-center gap-2.5 lg:justify-end">
              <span className="text-[#ff5500] font-black text-xl leading-none" aria-hidden="true">
                //
              </span>
              <span className="bg-[#ff5500] text-white font-display font-bold italic text-xs px-2.5 py-0.5 rounded">
                STAGE 02
              </span>
              <span className="font-display font-bold tracking-[0.18em] text-xs sm:text-sm uppercase text-[#0b131b]">
                RESIDENTIAL DEVELOPMENT
              </span>
            </div>

            <h2 className="font-display font-extrabold italic uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[54px] text-[#0b131b]">
              <span className="block">{STAGE_TWO_CONTENT.headlineTop}</span>
              <span className="block text-[#ff5500]">{STAGE_TWO_CONTENT.headlineAccent}</span>
            </h2>
          </Reveal>
        </div>

        {/* Full-Width Academy Visual */}
        <Reveal className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[260px] sm:min-h-[360px] rounded-3xl overflow-hidden border border-[#0b131b]/15 bg-[#0b131b] shadow-2xl">
          <Image
            src={STAGE_TWO_CONTENT.image}
            alt={STAGE_TWO_CONTENT.imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b131b]/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 bg-[#0b131b]/85 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-[#ccff00]">
            BRISK RESIDENTIAL DEVELOPMENT CENTRE
          </div>
        </Reveal>

        {/* 7 Residential Development Pillar Cards inside CircularGallery */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-center gap-2.5 text-center">
            <span className="text-[#ff5500] font-black text-lg leading-none" aria-hidden="true">
              //
            </span>
            <h3 className="font-display font-bold tracking-[0.22em] text-xs sm:text-sm uppercase text-[#0b131b]">
              RESIDENTIAL DEVELOPMENT PILLARS — DRAG OR CLICK TO EXPLORE
            </h3>
          </div>

          <div className="relative w-full h-[600px] sm:h-[680px]">
            {galleryItems.length > 0 && (
              <CircularGallery
                items={galleryItems}
                bend={2.5}
                textColor="#0b131b"
                borderRadius={0.05}
                scrollEase={0.05}
                autoScroll={0}
                itemSize={1.32}
                itemAspect={0.82}
                gap={0.24}
                fadeEdges={0.2}
                showTitles={false}
                fontUrl={undefined}
                onItemClick={undefined}
                onActiveChange={undefined}
                dpr={undefined}
                style={undefined}
              />
            )}
          </div>
        </div>

        {/* 3 Eligibility Tabs in a Row Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {STAGE_TWO_CONTENT.eligibility.map((item, idx) => (
            <Reveal
              key={item}
              className="flex items-center gap-4 bg-white border border-slate-200 hover:border-[#ff5500]/60 rounded-2xl p-5 shadow-sm transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-[#0b131b] text-[#ccff00] flex items-center justify-center flex-shrink-0">
                {eligibilityIcons[idx]}
              </div>
              <p className="text-xs sm:text-sm text-[#0b131b] font-semibold leading-snug">
                {item}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

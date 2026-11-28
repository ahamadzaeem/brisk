'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  PlaySquare,
  CalendarCheck2,
  BarChart2,
  ClipboardCheck,
  ArrowRight,
} from 'lucide-react';
import { STAGE_ONE_CONTENT } from '@/data/features';
import { BriskButton } from '@/components/shared/Button';
import { Reveal } from '@/components/shared/Reveal';

interface OnlineDevelopmentProps {
  onOpenEnquiry: () => void;
}

export function OnlineDevelopment({ onOpenEnquiry }: OnlineDevelopmentProps) {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      title: 'Recorded Training Lessons',
      tag: 'Pro Demos',
      icon: <PlaySquare className="w-5 h-5" />,
      detail: 'Individualized technical drill videos demonstrated by professional footballers.',
    },
    {
      title: 'Scheduled Live Sessions',
      tag: 'Coach Review',
      icon: <CalendarCheck2 className="w-5 h-5" />,
      detail: 'Live online sessions with coaches and mentors to guide weekly progression.',
    },
    {
      title: 'Revision & Progression',
      tag: 'Step-by-Step',
      icon: <BarChart2 className="w-5 h-5" />,
      detail: 'Track your Train → Submit → Analyse → Correct → Improve development loop.',
      hasTracker: true,
    },
    {
      title: 'Performance Evaluation',
      tag: '5-Pillar Score',
      icon: <ClipboardCheck className="w-5 h-5" />,
      detail: 'Periodic evaluations across technical, tactical, physical, and mental pillars.',
      hasRadar: true,
    },
  ];

  return (
    <section
      id="online-development"
      className="relative bg-[#0b131b] text-white py-16 sm:py-24 overflow-hidden"
    >
      {/* Subtle Background Atmosphere */}
      <div className="absolute inset-0 pitch-grid opacity-30 pointer-events-none" />
      <div className="absolute -right-24 top-20 w-[460px] h-[460px] rounded-full bg-[#ff5500]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-10">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <Reveal className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="text-[#ff5500] font-black text-xl leading-none" aria-hidden="true">
                //
              </span>
              <span className="bg-[#ff5500] text-white font-display font-bold italic text-xs px-2.5 py-0.5 rounded">
                STAGE 01
              </span>
              <span className="font-display font-bold tracking-[0.18em] text-xs sm:text-sm uppercase text-slate-200">
                ONLINE DEVELOPMENT
              </span>
            </div>

            <h2 className="font-display font-extrabold italic uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[54px] text-white">
              <span className="block">DEVELOP ONLINE.</span>
              <span className="block text-[#ff5500]">BUILD YOUR GAME.</span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-5 space-y-4" delay={0.08}>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every player is different. Each player receives a development pathway designed around
              their age, position, current ability, physical condition, goals and long-term
              potential. The aim is not simply to train more — it is to train with purpose, measure
              progress and develop the complete player.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <BriskButton variant="lime" onClick={onOpenEnquiry}>
                {STAGE_ONE_CONTENT.cta}
              </BriskButton>
              <span className="text-[11px] text-slate-400">{STAGE_ONE_CONTENT.footerNote}</span>
            </div>
          </Reveal>
        </div>

        {/* Main 3-Column Showcase: 2 Boxes Left | Center Image Hub | 2 Boxes Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 2 Boxes */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {cards.slice(0, 2).map((card, idx) => {
              const isActive = activeCard === idx;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  className={`flex-1 text-left rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-[#0f1d2d] border-[#ccff00] shadow-[0_0_28px_rgba(204,255,0,0.16)] -translate-y-0.5'
                      : 'bg-[#0b1521] border-white/15 hover:border-[#ff5500]/65'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isActive
                          ? 'bg-[#ccff00] text-[#0b131b] border-[#ccff00]'
                          : 'bg-[#ff5500]/10 text-[#ff5500] border-[#ff5500]/35'
                      }`}
                    >
                      {card.icon}
                    </div>
                    <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                      {card.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold italic uppercase text-lg text-white leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{card.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Center: Pure Plain Image + Development Loop Bar */}
          <Reveal className="lg:col-span-6 flex flex-col rounded-3xl overflow-hidden border border-white/15 bg-[#0b1521] shadow-2xl">
            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] overflow-hidden">
              <Image
                src={STAGE_ONE_CONTENT.image}
                alt={STAGE_ONE_CONTENT.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            <div className="p-5 sm:p-6 bg-[#0b1521] border-t border-white/10 space-y-3.5">
              <p className="text-xs sm:text-sm text-slate-200 font-medium">
                {cards[activeCard].detail}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {STAGE_ONE_CONTENT.cycle.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 font-display font-bold text-[10px] tracking-wider text-slate-200">
                      {step}
                    </span>
                    {i < STAGE_ONE_CONTENT.cycle.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-[#ff5500]" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right 2 Boxes */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {cards.slice(2, 4).map((card, offsetIdx) => {
              const idx = offsetIdx + 2;
              const isActive = activeCard === idx;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  className={`flex-1 text-left rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-[#0f1d2d] border-[#ccff00] shadow-[0_0_28px_rgba(204,255,0,0.16)] -translate-y-0.5'
                      : 'bg-[#0b1521] border-white/15 hover:border-[#ff5500]/65'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isActive
                          ? 'bg-[#ccff00] text-[#0b131b] border-[#ccff00]'
                          : 'bg-[#ff5500]/10 text-[#ff5500] border-[#ff5500]/35'
                      }`}
                    >
                      {card.icon}
                    </div>
                    <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                      {card.tag}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display font-extrabold italic uppercase text-lg text-white leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{card.detail}</p>

                    {card.hasTracker && (
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="w-5 h-5 rounded-full bg-[#ccff00] text-[#0b131b] text-[10px] font-black flex items-center justify-center">
                          ✓
                        </span>
                        <span className="w-4 h-[2px] bg-[#ccff00]" />
                        <span className="w-5 h-5 rounded-full bg-[#ccff00] text-[#0b131b] text-[10px] font-black flex items-center justify-center">
                          ✓
                        </span>
                        <span className="w-4 h-[2px] bg-white/25" />
                        <span className="w-5 h-5 rounded-full border-2 border-white/35" />
                      </div>
                    )}

                    {card.hasRadar && (
                      <svg className="w-12 h-12" viewBox="0 0 100 100" aria-hidden="true">
                        <polygon
                          points="50,8 90,36 75,84 25,84 10,36"
                          fill="none"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="1.5"
                        />
                        <polygon
                          points="50,14 84,39 68,78 30,72 18,40"
                          fill="rgba(204,255,0,0.32)"
                          stroke="#ccff00"
                          strokeWidth="2.5"
                        />
                      </svg>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

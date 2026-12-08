'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const STAGE_SECTIONS = [
  {
    num: '01',
    theme: 'dark' as const,
    tag: 'STAGE 01 — DEVELOP',
    title: 'BRISK ONLINE PLAYER DEVELOPMENT PROGRAMME',
    subtitle: 'WHERE POTENTIAL BECOMES DEVELOPMENT',
    summary:
      'Every aspiring footballer has potential, but potential only grows with the right direction, environment, and development plan. Stage 1 gives players a clear, personalized pathway to improve their performance, build confidence, and develop the habits required to progress.',
    points: [
      'Personalized online player development plan built around age, position & goals',
      'Pro-demonstrated drill videos performed by real professional footballers',
      '12-step structured training, video analysis & expert coaching panel',
      'Parent clarity on development priorities, progress & next steps',
    ],
    chain: ['ASSESSMENT', 'PLAN', 'TRAINING', 'ANALYSIS', 'CORRECTION', 'PROGRESS'],
    href: '/journey#stage-1',
    cta: 'Explore Stage 1 in Detail',
  },
  {
    num: '02',
    theme: 'light' as const,
    tag: 'STAGE 02 — PREPARE',
    title: 'BRISK RESIDENTIAL DEVELOPMENT CENTER',
    subtitle: 'WHERE FOOTBALL DEVELOPMENT MEETS EDUCATION, LIFE & THE PRO GAME',
    summary:
      'Stage 2 takes the player into a complete residential development environment — combining professional football training, regular academic schooling, sports science, personal development, and exposure to the professional football world.',
    points: [
      'Regular academic schooling integrated with daily football development',
      'Balanced athlete-student routine from morning schooling to night recovery',
      '18-part residential curriculum covering S&C, nutrition, physio & football IQ',
      'Continuous 7-dimension Brisk Performance Review',
    ],
    chain: ['FOOTBALL', 'EDUCATION', 'SPORTS SCIENCE', 'LIFE', 'PRO EXPOSURE'],
    href: '/journey#stage-2',
    cta: 'Explore Stage 2 in Detail',
  },
  {
    num: '03',
    theme: 'dark' as const,
    tag: 'STAGE 03 — LAUNCH & ADVANCE',
    title: 'BRISK PROFESSIONAL PATHWAY',
    subtitle: 'FROM DEVELOPMENT TO THE PROFESSIONAL GAME',
    summary:
      'Completing Stage 1 and Stage 2 is the beginning of the next chapter. Eligible athletes enter the Brisk Professional Pathway — designed to take players from development to trials, selection, professional clubs, and long-term career support.',
    points: [
      'Comprehensive Player Readiness Assessment across 10 key dimensions',
      'Exclusive Brisk-only scouting & trial events (no outside athletes)',
      'India top-tier club exposure & international club opportunities',
      'Ongoing pro transition, S&C, nutrition & mental-performance support',
    ],
    chain: ['DEVELOPMENT', 'TRIAL', 'SELECTION', 'PRO CLUB', 'CAREER'],
    href: '/journey#stage-3',
    cta: 'Explore Stage 3 in Detail',
  },
];

export function HomeHighlights() {
  return (
    <div className="divide-y divide-white/10">
      {STAGE_SECTIONS.map((stage) => {
        const isDark = stage.theme === 'dark';
        return (
          <section
            key={stage.num}
            className={`py-16 sm:py-24 ${
              isDark ? 'bg-[#000000] text-white' : 'bg-[#f3f1eb] text-[#000000]'
            }`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left: Stage Overview */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-block font-display font-bold uppercase tracking-widest text-xs px-3 py-1 rounded ${
                        isDark
                          ? 'bg-[#ccff00] text-[#000000]'
                          : 'bg-[#000000] text-[#ccff00]'
                      }`}
                    >
                      {stage.tag}
                    </span>
                    <span className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#ff5500]">
                      STAGE {stage.num}
                    </span>
                  </div>

                  <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl">
                    {stage.title}
                  </h2>

                  <p className="font-display font-bold uppercase tracking-wide text-sm sm:text-base text-[#ff5500]">
                    {stage.subtitle}
                  </p>

                  <p
                    className={`text-base sm:text-lg leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-800'
                    }`}
                  >
                    {stage.summary}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={stage.href}
                      className={`inline-flex items-center gap-2 font-display font-bold uppercase text-sm px-7 py-3.5 rounded-full transition-all ${
                        isDark
                          ? 'bg-[#ccff00] hover:bg-[#ff5500] text-[#000000] hover:text-white'
                          : 'bg-[#000000] hover:bg-[#ff5500] text-[#ccff00] hover:text-white'
                      }`}
                    >
                      <span>{stage.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right: Key Highlights & Progression Card */}
                <div
                  className={`lg:col-span-5 rounded-3xl p-7 sm:p-8 space-y-6 border ${
                    isDark
                      ? 'bg-[#0d1117] border-white/15'
                      : 'bg-white border-black/10 shadow-sm'
                  }`}
                >
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff5500]">
                      KEY HIGHLIGHTS
                    </p>
                    <ul className="space-y-3">
                      {stage.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base">
                          <CheckCircle2
                            className={`w-4 h-4 mt-1 flex-shrink-0 ${
                              isDark ? 'text-[#ccff00]' : 'text-[#ff5500]'
                            }`}
                          />
                          <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-4 border-t flex flex-wrap items-center gap-1.5 ${
                      isDark ? 'border-white/10' : 'border-black/10'
                    }`}
                  >
                    {stage.chain.map((step, i) => (
                      <React.Fragment key={step}>
                        <span
                          className={`rounded-md px-2.5 py-1 text-[11px] font-display font-bold uppercase tracking-wider ${
                            isDark
                              ? 'bg-white/10 text-[#ccff00]'
                              : 'bg-[#f3f1eb] text-[#000000]'
                          }`}
                        >
                          {step}
                        </span>
                        {i < stage.chain.length - 1 && (
                          <span className="text-xs text-[#ff5500] font-bold">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

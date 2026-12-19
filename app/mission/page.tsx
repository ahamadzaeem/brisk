'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Compass,
  Sparkles,
  FlaskConical,
  UserCheck,
  Brain,
  Clock,
  GraduationCap,
  Shield,
  Scale,
  TrendingUp,
  Trophy,
  Globe2,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';

gsap.registerPlugin(ScrollTrigger);

const MISSION_BRIDGE = [
  'Potential',
  'Development',
  'Professional Readiness',
  'Opportunity',
  'Career Progression',
];

const MISSION_MANIFESTO = [
  { num: '01', text: 'IDENTIFY POTENTIAL.', accent: 'text-[#ccff00]' },
  { num: '02', text: 'DEVELOP IT PROPERLY.', accent: 'text-white' },
  { num: '03', text: 'CREATE THE PATHWAY.', accent: 'text-[#ff5500]' },
  { num: '04', text: 'REACH THE WORLD.', accent: 'text-[#ccff00]' },
];

const VISION_JOURNEY = [
  'Discovery',
  'Development',
  'Education',
  'Competition',
  'Professional Exposure',
  'Club Football',
  'International Football',
];

const VALUES = [
  {
    num: '01',
    title: 'POTENTIAL',
    icon: Sparkles,
    lines: [
      'We believe potential can exist anywhere.',
      'We do not want geography, background or access to traditional football structures to be the only factors determining who gets discovered.',
    ],
  },
  {
    num: '02',
    title: 'EXCELLENCE',
    icon: Trophy,
    lines: [
      'We set high standards because the highest levels of football demand high standards.',
    ],
  },
  {
    num: '03',
    title: 'SCIENCE',
    icon: FlaskConical,
    lines: [
      'Football development should be supported by evidence-based training, sports science, physical preparation, nutrition, recovery and performance analysis.',
    ],
  },
  {
    num: '04',
    title: 'INDIVIDUAL DEVELOPMENT',
    icon: UserCheck,
    lines: [
      'Every player is different.',
      'We believe development should be personalized according to the player’s age, position, ability, physical profile, learning needs and long-term goals.',
    ],
  },
  {
    num: '05',
    title: 'FOOTBALL INTELLIGENCE',
    icon: Brain,
    lines: [
      'Great footballers don’t just execute. They understand.',
      'We develop decision-making, tactical awareness, positioning, movement, game understanding and football intelligence.',
    ],
  },
  {
    num: '06',
    title: 'DISCIPLINE',
    icon: Clock,
    lines: [
      'Professional football demands consistency.',
      'Training, recovery, nutrition, education, sleep, time management and behavior all matter.',
    ],
  },
  {
    num: '07',
    title: 'EDUCATION',
    icon: GraduationCap,
    lines: [
      'A footballer’s development should not come at the expense of education.',
      'We believe in developing the student and the footballer together.',
    ],
  },
  {
    num: '08',
    title: 'RESILIENCE',
    icon: Shield,
    lines: [
      'Football involves failure, rejection, injuries, competition and setbacks.',
      'We develop players who can respond, adapt and continue progressing.',
    ],
  },
  {
    num: '09',
    title: 'INTEGRITY',
    icon: Scale,
    lines: [
      'We value honesty, transparency, respect and responsible decision-making.',
    ],
  },
  {
    num: '10',
    title: 'LONG-TERM DEVELOPMENT',
    icon: TrendingUp,
    lines: [
      'We are not interested only in getting a player selected.',
      'We want to help develop careers that can continue growing for years.',
    ],
  },
];

export default function MissionPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.mv-hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.mv-reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.from('.mv-value-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.mv-values-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#060608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setModalOpen(true)} />

      {/* ================================================================= */}
      {/* HERO: MISSION, VISION & VALUES                                    */}
      {/* ================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#060608]">
        {/* Animated Tactical Rings & Floodlights */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 left-1/4 h-96 w-96 rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.14) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 70%)',
              animationDelay: '1.2s',
            }}
          />
          <svg
            viewBox="0 0 600 600"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-20 animate-[spin_46s_linear_infinite]"
          >
            <circle cx="300" cy="300" r="250" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
            <circle cx="300" cy="300" r="175" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="6 10" />
          </svg>
          <div className="hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-25 border border-[#ccff00]/40 animate-football-drift">
            <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="96px" className="object-cover scale-[1.12]" />
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6">
          <div className="mv-hero-stagger">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_24px_rgba(255,85,0,0.4)]">
              <Compass className="w-4 h-4" />
              OUR PURPOSE &amp; DIRECTION
            </span>
          </div>

          <h1 className="mv-hero-stagger font-display font-bold uppercase leading-[0.9] text-5xl sm:text-7xl lg:text-[92px] tracking-tight">
            <span className="text-white">MISSION. </span>
            <span className="text-[#ccff00]">VISION. </span>
            <span className="text-[#ff5500]">VALUES.</span>
          </h1>

          <p className="mv-hero-stagger max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            The purpose, long-term standard, and core principles that guide every training session,
            every assessment, and every player pathway at Brisk.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 1: OUR MISSION                                            */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#09090c] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.35)]">
              OUR MISSION
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-white max-w-5xl mx-auto">
              TO IDENTIFY, DEVELOP AND ADVANCE{' '}
              <span className="text-[#ccff00]">INDIA’S FOOTBALL POTENTIAL.</span>
            </h2>
            <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
              Our mission is to create a structured pathway that finds promising football talent,
              develops it scientifically and provides the environment, education and opportunities
              required to reach professional and international football.
            </p>
          </div>

          {/* 5-Step Bridge Flow */}
          <div className="mv-reveal rounded-3xl border border-white/10 bg-[#0d1016] p-6 sm:p-8 space-y-5">
            <p className="text-center font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] text-[#ff5500]">
              WE WANT TO BRIDGE THE GAP BETWEEN
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {MISSION_BRIDGE.map((step, idx) => (
                <React.Fragment key={step}>
                  <span
                    className={`rounded-full px-4 py-2 font-display font-bold uppercase text-sm sm:text-base tracking-wider border ${
                      idx === 0
                        ? 'bg-[#ccff00]/10 border-[#ccff00]/40 text-[#ccff00]'
                        : idx === MISSION_BRIDGE.length - 1
                          ? 'bg-[#ff5500]/15 border-[#ff5500]/50 text-[#ff5500]'
                          : 'bg-white/[0.04] border-white/15 text-white'
                    }`}
                  >
                    {step}
                  </span>
                  {idx < MISSION_BRIDGE.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#ff5500] shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Editorial Split */}
          <div className="mv-reveal grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9 space-y-4">
              <p className="font-display font-bold uppercase text-2xl sm:text-3xl leading-tight text-white">
                We believe every talented player deserves more than simply being discovered.{' '}
                <span className="text-[#ccff00]">They deserve to be properly developed.</span>
              </p>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                That means understanding the individual player, identifying their strengths and
                weaknesses, building the right training programme, developing their physical
                capabilities, improving their tactical intelligence, supporting their nutrition and
                recovery, strengthening their mentality and preparing them for the demands of
                professional football.
              </p>
            </div>

            <div className="rounded-3xl border border-[#ccff00]/25 bg-gradient-to-br from-[#0e140a] via-[#0c0c0f] to-[#140c08] p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl leading-tight text-white">
                  Complete, intelligent, physically prepared, mentally resilient and{' '}
                  <span className="text-[#ff5500]">professionally ready.</span>
                </p>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  Our ultimate mission is to contribute to an India capable of producing more
                  footballers who can compete at the highest levels of world football.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.2em] text-[#ccff00]">
                <Globe2 className="w-4 h-4" />
                <span>FROM INDIA TO THE HIGHEST LEVELS OF WORLD FOOTBALL</span>
              </div>
            </div>
          </div>

          {/* 4-Part Mission Manifesto */}
          <div className="mv-reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MISSION_MANIFESTO.map((m) => (
              <div
                key={m.num}
                className="rounded-2xl border border-white/10 bg-[#0d0d11] p-6 space-y-2 hover:border-[#ccff00]/40 transition-colors"
              >
                <span className="font-display font-bold text-xs tracking-[0.24em] text-slate-500">
                  {m.num}
                </span>
                <p className={`font-display font-bold uppercase text-xl sm:text-2xl leading-tight ${m.accent}`}>
                  {m.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: OUR VISION (Warm Cream Editorial Contrast)             */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f5f3ed] text-[#000000]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.3)]">
              OUR VISION
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000] max-w-5xl mx-auto">
              TO HELP BUILD A GENERATION OF INDIAN FOOTBALLERS CAPABLE OF{' '}
              <span className="text-[#ff5500]">COMPETING WITH THE WORLD’S BEST.</span>
            </h2>
            <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-700 leading-relaxed">
              We envision an India where football talent is not lost because it was never
              identified, and where identified potential is not limited because it lacked the right
              development pathway.
            </p>
          </div>

          {/* 7-Stage Vision Journey */}
          <div className="mv-reveal rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-sm space-y-5">
            <p className="text-center font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] text-[#65a30d]">
              A STRUCTURED JOURNEY FOR TALENTED CHILDREN FROM ANY PART OF INDIA
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {VISION_JOURNEY.map((step, idx) => (
                <React.Fragment key={step}>
                  <span className="rounded-full bg-[#f3f1eb] border border-black/10 px-4 py-2 font-display font-bold uppercase text-xs sm:text-sm tracking-wider text-[#000000]">
                    {step}
                  </span>
                  {idx < VISION_JOURNEY.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#ff5500] shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* FIFA World Cup Standard Spotlight */}
          <div className="mv-reveal rounded-[32px] bg-[#09090c] text-white p-8 sm:p-12 lg:p-14 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.22)] space-y-6 text-center">
            <p className="max-w-3xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed">
              Our long-term vision is to establish a globally connected football development
              ecosystem that can identify and develop exceptional Indian talent to international
              standards. We want to see Indian-developed footballers competing in leading leagues
              around the world.
            </p>
            <div className="pt-2">
              <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[44px] leading-[1.02] text-[#ccff00] max-w-4xl mx-auto">
                WE WANT TO HELP DEVELOP PLAYERS WHO CAN WEAR THE INDIAN JERSEY AT THE FIFA WORLD CUP.
              </p>
            </div>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400">
              That is not simply a marketing ambition. It is the long-term standard against which we
              want to measure the quality of the pathway we build.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: OUR VALUES (10 Principles Grid)                        */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#060608] text-white">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.35)]">
              OUR VALUES
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-white">
              THE PRINCIPLES THAT GUIDE{' '}
              <span className="text-[#ccff00]">HOW WE DEVELOP PLAYERS.</span>
            </h2>
          </div>

          <div className="mv-values-grid grid md:grid-cols-2 gap-5 sm:gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.num}
                  className="mv-value-card group rounded-3xl border border-white/10 bg-[#0c0c10] p-7 sm:p-8 space-y-4 hover:border-[#ccff00]/45 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff5500]/15 border border-[#ff5500]/40 text-[#ff5500] group-hover:bg-[#ccff00]/15 group-hover:border-[#ccff00]/50 group-hover:text-[#ccff00] transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-display font-bold uppercase text-xs tracking-[0.22em] text-[#ff5500]">
                          VALUE {val.num}
                        </p>
                        <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                          {val.title}
                        </h3>
                      </div>
                    </div>
                    <span className="font-display font-bold text-4xl text-white/10 tabular-nums leading-none">
                      {val.num}
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {val.lines.map((line) => (
                      <p key={line} className="text-slate-300 text-base leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ShieldAlert,
  Globe,
  Flag,
  Briefcase,
  Info,
  Sparkles,
  Activity,
  Trophy,
  Brain,
  TrendingUp,
} from 'lucide-react';
import { STAGE_THREE_CONTENT } from '@/data/features';
import { BriskButton } from '@/components/shared/Button';

gsap.registerPlugin(ScrollTrigger);

interface ProfessionalPathwayProps {
  onOpenEnquiry: () => void;
  afterIntroSlot?: React.ReactNode;
}

const PRO_CHAIN = [
  'DEVELOPMENT',
  'TRIAL',
  'SELECTION',
  'PROFESSIONAL CLUB',
  'CAREER DEVELOPMENT',
];

function FootballSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
      <polygon
        points="50,28 69,42 62,64 38,64 31,42"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <line x1="50" y1="28" x2="50" y2="4" stroke="currentColor" strokeWidth="2" />
      <line x1="69" y1="42" x2="93" y2="34" stroke="currentColor" strokeWidth="2" />
      <line x1="62" y1="64" x2="78" y2="86" stroke="currentColor" strokeWidth="2" />
      <line x1="38" y1="64" x2="22" y2="86" stroke="currentColor" strokeWidth="2" />
      <line x1="31" y1="42" x2="7" y2="34" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const STAGE_3_GROUPS = {
  trials: {
    label: '01–04 · Readiness, Trials & Club Exposure',
    items: [
      {
        num: '01',
        title: 'PLAYER READINESS ASSESSMENT',
        subtitle: 'Right Opportunity at the Right Stage',
        desc: 'Before entering the pathway, Brisk evaluates technical ability, tactical understanding, Football IQ, position-specific skill, physical & match performance, mental readiness, and discipline.',
        tags: ['Technical & Tactical', 'Football IQ', 'Physical & Match', 'Mental Readiness'],
        icon: Activity,
        accent: '#ccff00',
      },
      {
        num: '02',
        title: 'EXCLUSIVE BRISK TRIALS',
        subtitle: 'BRISK ATHLETES ONLY',
        desc: 'Scouting events created exclusively for eligible Brisk athletes — zero outside athletes participate, allowing clubs and scouts to evaluate a concentrated group of prepared players.',
        tags: ['Brisk Athletes Only', 'Zero Outside Athletes', 'Concentrated Scouting'],
        icon: ShieldAlert,
        accent: '#ff5500',
      },
      {
        num: '03',
        title: 'INDIA’S TOP-TIER CLUB EXPOSURE',
        subtitle: 'BRISK ATHLETE → PROFESSIONAL CLUB',
        desc: 'Exclusive scouting and trial opportunities where top-tier Indian professional clubs evaluate eligible Brisk athletes through scouting days, evaluations and practice matches.',
        tags: ['Club Scouting Days', 'Position Evaluations', 'Practice Matches', 'Coach Reviews'],
        icon: Flag,
        accent: '#ccff00',
      },
      {
        num: '04',
        title: 'INTERNATIONAL CLUB EXPOSURE',
        subtitle: 'Beyond India',
        desc: 'Your development may begin in India — your opportunities don’t have to end there. Where partnerships exist, eligible athletes gain exposure to international clubs and scouts.',
        tags: ['International Trials', 'Overseas Showcases', 'Development Camps', 'Global Scouts'],
        icon: Globe,
        accent: '#ff5500',
      },
    ],
  },
  support: {
    label: '05–08 · Club Transition & Ongoing Pro Support',
    items: [
      {
        num: '05',
        title: 'PRO CLUB TRANSITION SUPPORT',
        subtitle: 'Getting Selected Is Only the Beginning',
        desc: 'Supporting athletes as they move from academy into professional football — helping them adapt, develop and succeed through transition planning, lifestyle and career guidance.',
        tags: ['Transition Planning', 'Training Adaptation', 'Lifestyle Guidance', 'Career Planning'],
        icon: Briefcase,
        accent: '#ccff00',
      },
      {
        num: '06',
        title: 'BRISK ATHLETE PERFORMANCE SUPPORT',
        subtitle: 'S&C + Nutrition & Lifestyle',
        desc: 'Coordinated alongside the player’s club: individualized gym programming, speed, load management, injury-risk reduction, match-day/travel nutrition, hydration and sleep habits.',
        tags: ['Strength & Speed', 'Load Management', 'Match & Travel Nutrition', 'Body Comp'],
        icon: Trophy,
        accent: '#ff5500',
      },
      {
        num: '07',
        title: 'SPORTS PSYCHOLOGY & MENTAL',
        subtitle: 'Build the Mind That Can Handle the Level',
        desc: 'Structured mental-performance support for confidence, performance pressure, competition for positions, selection/non-selection, match anxiety, criticism and resilience.',
        tags: ['Confidence & Focus', 'Selection Pressure', 'Handling Setbacks', 'Pro Resilience'],
        icon: Brain,
        accent: '#ccff00',
      },
      {
        num: '08',
        title: 'CONTINUING FOOTBALL DEVELOPMENT',
        subtitle: 'Becoming Pro Is Not the Finish Line',
        desc: 'After entering professional football, Brisk continues helping athletes sharpen their edge through Technical Development ↓ Tactical Development ↓ Physical Development.',
        tags: ['Technical Development', 'Tactical Development', 'Physical Development'],
        icon: TrendingUp,
        accent: '#ff5500',
      },
    ],
  },
} as const;

const ALL_STAGE_3_PILLARS = [
  ...STAGE_3_GROUPS.trials.items,
  ...STAGE_3_GROUPS.support.items,
];

export function ProfessionalPathway({ onOpenEnquiry, afterIntroSlot }: ProfessionalPathwayProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.s3-marquee-track', {
        xPercent: -50,
        duration: 30,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.s3-ring-cw', {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.s3-ring-ccw', {
        rotation: -360,
        duration: 58,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.s3-trail', {
        strokeDashoffset: -440,
        duration: 11,
        repeat: -1,
        ease: 'none',
      });

      gsap.fromTo(
        '.s3-chain-beam',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.s3-chain-box',
            start: 'top 85%',
            end: 'bottom 60%',
            scrub: 0.7,
          },
        }
      );

      gsap.from('.s3-card-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.s3-cards-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="professional-pathway"
      className="relative bg-gradient-to-b from-[#142204] via-[#090f07] to-[#210c03] text-white py-24 sm:py-28 lg:py-32 overflow-hidden border-t-4 border-[#ccff00]"
    >
      {/* Vibrant Kinetic Stadium Floodlight Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 pitch-grid opacity-35" />
        <div
          className="absolute -top-24 right-0 w-[680px] h-[680px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.32) 0%, transparent 68%)' }}
        />
        <div
          className="absolute top-1/3 -left-24 w-[680px] h-[680px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.28) 0%, transparent 68%)' }}
        />
        <div
          className="absolute -bottom-24 right-1/4 w-[640px] h-[640px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.26) 0%, transparent 68%)' }}
        />

        {/* Rotating Concentric Tactical Rings */}
        <svg viewBox="0 0 800 800" className="s3-ring-cw absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-20">
          <circle cx="400" cy="400" r="360" fill="none" stroke="#ccff00" strokeWidth="2" strokeDasharray="10 14" />
          <circle cx="400" cy="400" r="270" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="4 10" />
        </svg>
        <svg viewBox="0 0 800 800" className="s3-ring-ccw absolute bottom-10 left-1/2 -translate-x-1/2 w-[660px] h-[660px] opacity-20">
          <circle cx="400" cy="400" r="300" fill="none" stroke="#ff5500" strokeWidth="2" strokeDasharray="14 12" />
        </svg>

        {/* Sweeping Diagonal Light Trails */}
        <svg viewBox="0 0 1440 1000" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="s3-trail"
            d="M -120 260 C 360 140, 960 360, 1560 120"
            fill="none"
            stroke="#ff5500"
            strokeOpacity="0.48"
            strokeWidth="2.5"
            strokeDasharray="180 260"
          />
          <path
            className="s3-trail"
            d="M -100 760 C 420 600, 980 820, 1540 540"
            fill="none"
            stroke="#ccff00"
            strokeOpacity="0.42"
            strokeWidth="2.2"
            strokeDasharray="160 280"
          />
        </svg>

        {/* Kinetic Brand Watermark Marquee */}
        <div className="absolute top-28 left-0 w-[200%] flex whitespace-nowrap opacity-[0.14] select-none">
          <div className="s3-marquee-track flex items-center gap-12 font-display font-bold uppercase text-[80px] sm:text-[115px] leading-none tracking-tight text-[#ccff00]">
            <span>STAGE 03 · LAUNCH &amp; ADVANCE · BRISK ATHLETES ONLY · PRO PATHWAY ·</span>
            <span className="text-[#ff5500]">STAGE 03 · LAUNCH &amp; ADVANCE · BRISK ATHLETES ONLY · PRO PATHWAY ·</span>
          </div>
        </div>

        <FootballSvg className="absolute top-24 right-[5%] w-36 h-36 text-[#ccff00]/25 animate-football-drift" />
        <FootballSvg className="absolute bottom-24 left-[4%] w-40 h-40 text-[#ff5500]/25 animate-football-drift-reverse" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Top Split Header + Vibrant Dual-Framed Stadium Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[#ff5500] font-black text-2xl leading-none">//</span>
              <span className="bg-[#ccff00] text-black font-display font-bold uppercase text-sm sm:text-base px-4 py-1.5 rounded-md tracking-wider shadow-[0_0_24px_rgba(204,255,0,0.45)]">
                STAGE 03
              </span>
              <span className="rounded-md bg-[#ff5500] text-white px-3.5 py-1.5 font-display font-bold tracking-[0.16em] text-sm sm:text-base uppercase shadow-[0_0_20px_rgba(255,85,0,0.4)]">
                BRISK PROFESSIONAL PATHWAY
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-[68px] leading-[0.93] text-white">
              FROM DEVELOPMENT TO{' '}
              <span className="text-[#ccff00]">THE PROFESSIONAL</span>{' '}
              <span className="text-[#ff5500]">GAME.</span>
            </h2>

            <div className="space-y-3.5 text-base sm:text-[17px] text-white/95 leading-relaxed">
              <p className="rounded-xl bg-[#ccff00] text-black font-bold px-4 py-3">
                Completing Stage 1 and Stage 2 is not the end of the Brisk journey — it is the
                beginning of the next chapter.
              </p>
              <p>
                Players who demonstrate the required technical ability, tactical understanding,
                physical readiness, mentality and professional discipline become eligible to enter
                the Brisk Professional Pathway.
              </p>
              <p className="rounded-xl bg-[#ff5500]/20 border-l-4 border-[#ff5500] px-4 py-3 text-white font-medium">
                And Brisk’s relationship doesn’t end when a player signs — we continue supporting
                our athletes as they progress through professional football.
              </p>
            </div>

            <div className="pt-2">
              <BriskButton variant="lime" onClick={onOpenEnquiry}>
                {STAGE_THREE_CONTENT.cta}
              </BriskButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-[3px] rounded-3xl bg-gradient-to-br from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_25px_70px_rgba(204,255,0,0.22)] group">
              <div className="relative rounded-[21px] overflow-hidden bg-[#0a1017]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={STAGE_THREE_CONTENT.image}
                    alt={STAGE_THREE_CONTENT.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.3) 55%, rgba(0,0,0,0.9) 100%)',
                    }}
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black px-4 py-1.5 text-sm sm:text-base font-display font-bold uppercase tracking-wider shadow-lg">
                    <Sparkles className="w-4 h-4 text-[#ff5500]" />
                    <span>LAUNCH &amp; ADVANCE</span>
                  </div>
                  <div className="absolute bottom-5 inset-x-5">
                    <p className="font-display font-bold uppercase text-xl sm:text-2xl text-white">
                      YOUR DEVELOPMENT MAY BEGIN IN INDIA.{' '}
                      <span className="text-[#ccff00]">
                        YOUR OPPORTUNITIES DON’T HAVE TO END THERE.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vibrant 5-Phase Pro Career Progression Strip */}
        <div className="s3-chain-box relative rounded-2xl border-2 border-[#ccff00]/65 bg-gradient-to-r from-[#1c3005] via-[#101a08] to-[#301203] p-5 sm:p-6 overflow-hidden">
          <div
            className="s3-chain-beam pointer-events-none absolute inset-x-0 top-0 h-1.5 origin-left"
            style={{
              background: 'linear-gradient(90deg, #ccff00 0%, #ff5500 50%, #ccff00 100%)',
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PRO_CHAIN.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={stage}
                  className={`rounded-xl px-4 py-3.5 flex items-center justify-between gap-2 font-display font-bold uppercase text-base sm:text-lg ${
                    isEven
                      ? 'bg-[#ccff00] text-black shadow-[0_8px_24px_rgba(204,255,0,0.22)]'
                      : 'bg-[#ff5500] text-white shadow-[0_8px_24px_rgba(255,85,0,0.25)]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs ${
                        isEven ? 'bg-black text-[#ccff00]' : 'bg-black text-[#ccff00]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{stage}</span>
                  </span>
                  {idx < PRO_CHAIN.length - 1 && (
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${isEven ? 'text-black' : 'text-[#ccff00]'}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {afterIntroSlot}

        {/* VIBRANT BRISK EXCLUSIVE TRIAL PATHWAY (INDIA & BEYOND INDIA) */}
        <div className="rounded-3xl bg-gradient-to-br from-[#203605] via-[#0d1607] to-[#331203] border-2 border-[#ccff00]/75 p-7 sm:p-10 space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-base tracking-widest px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.45)]">
              BRISK EXCLUSIVE TRIAL PATHWAY
            </span>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl text-white leading-tight pt-1">
              YOUR NEXT OPPORTUNITY COULD BE{' '}
              <span className="text-[#ccff00]">CLOSER THAN YOU THINK.</span>
            </h3>
            <p className="text-base text-white/90 font-medium leading-relaxed">
              At the appropriate stage of development, Brisk works to provide eligible students
              with exclusive trial opportunities created specifically through Brisk’s football
              network and partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-gradient-to-br from-[#ff661a] via-[#ff5500] to-[#d43d00] border-2 border-[#ff884d] p-6 sm:p-7 space-y-2.5 text-white shadow-[0_16px_40px_rgba(255,85,0,0.28)]">
              <div className="inline-flex items-center gap-2 rounded-lg bg-black text-[#ccff00] px-3.5 py-1.5 font-display font-bold uppercase text-lg">
                <Flag className="w-5 h-5" />
                <span>INDIA</span>
              </div>
              <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
                Trials and assessment opportunities with selected professional and high-level
                football clubs and development environments across India.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#dcff38] via-[#ccff00] to-[#b2e600] border-2 border-[#e6ff66] p-6 sm:p-7 space-y-2.5 text-black shadow-[0_16px_40px_rgba(204,255,0,0.24)]">
              <div className="inline-flex items-center gap-2 rounded-lg bg-black text-[#ccff00] px-3.5 py-1.5 font-display font-bold uppercase text-lg">
                <Globe className="w-5 h-5" />
                <span>BEYOND INDIA</span>
              </div>
              <p className="text-sm sm:text-base text-black font-semibold leading-relaxed">
                Where suitable opportunities and partnerships exist, eligible Brisk players may
                also be considered for club environments outside India.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85 pt-3 border-t border-[#ccff00]/30">
            <Info className="w-4 h-4 text-[#ccff00] flex-shrink-0 mt-0.5" />
            <p>
              Trial opportunities are subject to player performance, age eligibility, club
              requirements, availability and selection. Brisk does not guarantee professional
              contracts or selection.
            </p>
          </div>
        </div>

        {/* Vibrant CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#ff5500] via-[#e64800] to-[#233b05] border-2 border-[#ccff00] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_20px_50px_rgba(255,85,0,0.25)]">
          <div className="space-y-1.5">
            <p className="inline-block rounded bg-black px-3 py-1 text-sm sm:text-base font-display font-bold uppercase tracking-[0.2em] text-[#ccff00]">
              // COMPLETE PRO SYSTEM
            </p>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
              EXPLORE THE FULL POWER OF{' '}
              <span className="text-[#ccff00]">THE BRISK PROFESSIONAL PATHWAY.</span>
            </h3>
          </div>
          <Link
            href="/stages#stage-3"
            className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#e1ff5c] text-black font-display font-bold uppercase text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors shadow-[0_0_28px_rgba(204,255,0,0.45)] flex-shrink-0"
          >
            <span>Explore Full Stage 3</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Eligibility Disclaimer */}
        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 border-t border-[#ccff00]/30 pt-5">
          <Info className="w-4 h-4 text-[#ccff00] flex-shrink-0 mt-0.5" />
          <p>{STAGE_THREE_CONTENT.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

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
      className="relative bg-[#09090b] text-white py-24 sm:py-28 lg:py-32 overflow-x-clip border-t border-white/10"
    >
      {/* Subtle Modern Obsidian Monochrome Architectural Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div
          className="absolute -top-32 right-0 w-[640px] h-[640px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,85,0,0.09) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-1/4 -left-32 w-[560px] h-[560px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(204,255,0,0.05) 0%, transparent 70%)',
          }}
        />

        {/* Ultra-Subtle Rotating Monochrome Rings */}
        <svg
          viewBox="0 0 800 800"
          className="s3-ring-cw absolute top-16 left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-[0.06]"
        >
          <circle
            cx="400"
            cy="400"
            r="360"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeDasharray="10 14"
          />
          <circle
            cx="400"
            cy="400"
            r="270"
            fill="none"
            stroke="#ff5500"
            strokeWidth="1.2"
            strokeDasharray="4 12"
          />
        </svg>

        {/* Minimal Editorial Watermark Marquee */}
        <div className="absolute top-24 left-0 w-[200%] flex whitespace-nowrap opacity-[0.035] select-none">
          <div className="s3-marquee-track flex items-center gap-12 font-display font-bold uppercase text-[80px] sm:text-[115px] leading-none tracking-tight text-white">
            <span>STAGE 03 · LAUNCH &amp; ADVANCE · BRISK ATHLETES ONLY · PRO PATHWAY ·</span>
            <span>STAGE 03 · LAUNCH &amp; ADVANCE · BRISK ATHLETES ONLY · PRO PATHWAY ·</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Top Editorial Split Header + Clean Architectural Stadium Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-white text-[#09090b] font-display font-bold uppercase text-xs sm:text-sm px-4 py-1.5 rounded-full tracking-[0.18em]">
                <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
                <span>STAGE 03</span>
              </span>
              <span className="font-display font-bold tracking-[0.2em] text-xs sm:text-sm uppercase text-zinc-400">
                BRISK PROFESSIONAL PATHWAY
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-[68px] leading-[0.93] text-white tracking-tight">
              FROM DEVELOPMENT TO{' '}
              <span className="text-zinc-400">THE PROFESSIONAL</span>{' '}
              <span className="text-white">
                GAME<span className="text-[#ff5500]">.</span>
              </span>
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
              <p className="text-white font-semibold">
                Completing Stage 1 and Stage 2 is not the end of the Brisk journey — it is the
                beginning of the next chapter.
              </p>
              <p>
                Players who demonstrate the required technical ability, tactical understanding,
                physical readiness, mentality and professional discipline become eligible to enter
                the Brisk Professional Pathway.
              </p>
              <p className="border-l-2 border-[#ff5500] pl-4 text-white font-medium">
                And Brisk’s relationship doesn’t end when a player signs — we continue supporting
                our athletes as they progress through professional football.
              </p>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="cursor-pointer group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#ff5500] text-[#09090b] hover:text-white font-display font-bold uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 transition-all duration-200 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff5500] group-hover:bg-white transition-colors" />
                <span>{STAGE_THREE_CONTENT.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] overflow-hidden border border-white/12 bg-[#121215] shadow-[0_24px_60px_rgba(0,0,0,0.45)] group">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={STAGE_THREE_CONTENT.image}
                  alt={STAGE_THREE_CONTENT.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.88) 100%)',
                  }}
                />
                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#09090b]/90 border border-white/15 px-4 py-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                  <span>LAUNCH &amp; ADVANCE</span>
                </div>
                <div className="absolute bottom-6 inset-x-6">
                  <p className="font-display font-bold uppercase text-xl sm:text-2xl text-white leading-tight">
                    YOUR DEVELOPMENT MAY BEGIN IN INDIA.{' '}
                    <span className="text-zinc-300">
                      YOUR OPPORTUNITIES DON’T HAVE TO END THERE
                      <span className="text-[#ff5500]">.</span>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Monochrome 5-Phase Pro Career Progression Bar */}
        <div className="s3-chain-box relative rounded-[24px] bg-[#121215] text-white p-3 sm:p-4 border border-white/12 shadow-[0_16px_45px_rgba(0,0,0,0.35)] overflow-hidden">
          <div
            className="s3-chain-beam pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left"
            style={{
              background: 'linear-gradient(90deg, #ff5500 0%, #ccff00 100%)',
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {PRO_CHAIN.map((stage, idx) => (
              <div
                key={stage}
                className="px-4 py-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-display font-bold text-xs tabular-nums text-[#ff5500]">
                    0{idx + 1}
                  </span>
                  <span className="font-display font-bold uppercase tracking-wider text-sm sm:text-base text-white truncate">
                    {stage}
                  </span>
                </div>
                {idx < PRO_CHAIN.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-500 shrink-0 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {afterIntroSlot}

        {/* MODERN MONOCHROME BRISK EXCLUSIVE TRIAL PATHWAY (INDIA & BEYOND INDIA) */}
        <div className="rounded-[32px] bg-[#121215] border border-white/12 p-7 sm:p-11 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white text-[#09090b] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
              <span>BRISK EXCLUSIVE TRIAL PATHWAY</span>
            </div>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl text-white leading-tight pt-1">
              YOUR NEXT OPPORTUNITY COULD BE{' '}
              <span className="text-zinc-400">CLOSER THAN YOU THINK</span>
              <span className="text-[#ff5500]">.</span>
            </h3>
            <p className="text-base text-zinc-300 leading-relaxed">
              At the appropriate stage of development, Brisk works to provide eligible students
              with exclusive trial opportunities created specifically through Brisk’s football
              network and partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-white border border-black/[0.08] p-7 sm:p-8 space-y-3 shadow-[0_12px_36px_rgba(0,0,0,0.2)]">
              <div className="flex items-center gap-2.5 text-[#09090b] font-display font-bold uppercase text-xl">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-zinc-100 text-[#ff5500]">
                  <Flag className="w-4 h-4" />
                </span>
                <span>INDIA</span>
              </div>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Trials and assessment opportunities with selected professional and high-level
                football clubs and development environments across India.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#1a1a1f] border border-white/15 p-7 sm:p-8 space-y-3 text-white shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
              <div className="flex items-center gap-2.5 text-white font-display font-bold uppercase text-xl">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-[#ccff00]">
                  <Globe className="w-4 h-4" />
                </span>
                <span>BEYOND INDIA</span>
              </div>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Where suitable opportunities and partnerships exist, eligible Brisk players may
                also be considered for club environments outside India.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 pt-4 border-t border-white/10">
            <Info className="w-4 h-4 text-[#ff5500] flex-shrink-0 mt-0.5" />
            <p>
              Trial opportunities are subject to player performance, age eligibility, club
              requirements, availability and selection. Brisk does not guarantee professional
              contracts or selection.
            </p>
          </div>
        </div>

        {/* Sleek Dark Charcoal + White Accent CTA Banner */}
        <div className="rounded-[28px] bg-[#121215] border border-white/12 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
              <span>COMPLETE PRO SYSTEM</span>
            </div>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
              EXPLORE ALL PILLARS OF{' '}
              <span className="text-zinc-400">THE BRISK PROFESSIONAL PATHWAY</span>
              <span className="text-[#ff5500]">.</span>
            </h3>
          </div>
          <Link
            href="/stages#stage-3"
            className="inline-flex items-center gap-2.5 bg-white hover:bg-[#ff5500] text-[#09090b] hover:text-white font-display font-bold uppercase text-sm px-7 py-3.5 rounded-full transition-colors duration-200 flex-shrink-0"
          >
            <span>Explore Full Stage 3</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Eligibility Disclaimer */}
        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 border-t border-white/10 pt-5">
          <Info className="w-4 h-4 text-[#ff5500] flex-shrink-0 mt-0.5" />
          <p>{STAGE_THREE_CONTENT.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

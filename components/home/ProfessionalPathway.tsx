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
        {/* Centered Editorial Header + Stadium Visual + Join CTA */}
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-[68px] leading-[0.93] text-white tracking-tight">
            FROM DEVELOPMENT TO{' '}
            <span className="text-[#ccff00]">THE PROFESSIONAL GAME.</span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-4 text-base sm:text-[17px] text-zinc-300 leading-relaxed">
            <p className="text-white font-semibold">
              Completing Stage 1 and Stage 2 is not the end of the Brisk journey — it is the
              beginning of the next chapter.
            </p>
            <p>
              Players who demonstrate the required technical ability, tactical understanding,
              physical readiness, mentality and professional discipline become eligible to enter
              the Brisk Professional Pathway.
            </p>
            <p className="text-[#ccff00] font-medium">
              And Brisk’s relationship doesn’t end when a player signs — we continue supporting
              our athletes as they progress through professional football.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-[28px] overflow-hidden border border-white/12 bg-[#121215] shadow-[0_24px_60px_rgba(0,0,0,0.45)] group">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={STAGE_THREE_CONTENT.image}
                  alt={STAGE_THREE_CONTENT.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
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
                <div className="absolute bottom-6 inset-x-6 text-left">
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

          <div className="pt-1 flex justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-[#09090b] hover:text-white font-display font-bold uppercase tracking-wider text-sm sm:text-base px-8 py-4 transition-all duration-200 shadow-[0_0_24px_rgba(204,255,0,0.3)]"
            >
              <span className="w-2 h-2 rounded-full bg-[#ff5500] group-hover:bg-white transition-colors" />
              <span>JOIN THE PRO PATHWAY · APPLY NOW</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Light Animated 5-Phase Pro Career Progression Bar */}
        <div className="s3-chain-box relative rounded-[24px] bg-[#121215] text-white p-3 sm:p-4 border border-white/12 shadow-[0_16px_45px_rgba(0,0,0,0.35)] overflow-hidden">
          <div
            className="s3-chain-beam pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left"
            style={{
              background: 'linear-gradient(90deg, #ff5500 0%, #ccff00 100%)',
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {PRO_CHAIN.map((stage, idx) => (
              <div
                key={stage}
                className="group rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-display font-bold text-xs tabular-nums px-2 py-0.5 rounded ${
                      idx % 2 === 0
                        ? 'bg-[#ff5500]/20 text-[#ff5500]'
                        : 'bg-[#ccff00]/20 text-[#ccff00]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-display font-bold uppercase tracking-wider text-sm sm:text-base text-white truncate">
                    {stage}
                  </span>
                </div>
                {idx < PRO_CHAIN.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#ccff00] group-hover:translate-x-0.5 transition-all shrink-0 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {afterIntroSlot}

        {/* Sleek Join CTA Banner */}
        <div className="rounded-[28px] bg-[#121215] border border-[#ccff00]/30 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#ff5500]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
              <span>READY FOR THE NEXT LEVEL</span>
            </div>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
              YOUR PRO FOOTBALL JOURNEY{' '}
              <span className="text-[#ccff00]">STARTS WITH ONE DECISION.</span>
            </h3>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-[#ccff00] hover:bg-[#ff5500] text-[#09090b] hover:text-white font-display font-bold uppercase text-sm sm:text-base px-8 py-4 rounded-full transition-colors duration-200 flex-shrink-0 shadow-[0_0_24px_rgba(204,255,0,0.28)]"
          >
            <span>JOIN BRISK PRO PATHWAY</span>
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

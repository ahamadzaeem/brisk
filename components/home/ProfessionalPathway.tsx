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

export function ProfessionalPathway({ onOpenEnquiry }: ProfessionalPathwayProps) {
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
      className="relative bg-[#000000] text-white py-24 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Heavy Kinetic Football Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 pitch-grid opacity-25" />
        <div className="absolute -top-28 right-0 w-[560px] h-[560px] rounded-full bg-[#ff5500]/12 blur-[150px] animate-float-slow" />
        <div className="absolute bottom-0 -left-28 w-[560px] h-[560px] rounded-full bg-[#ccff00]/10 blur-[150px] animate-float-reverse" />

        {/* Rotating Concentric Tactical Rings */}
        <svg viewBox="0 0 800 800" className="s3-ring-cw absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-[0.08]">
          <circle cx="400" cy="400" r="360" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="10 14" />
          <circle cx="400" cy="400" r="270" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 10" />
        </svg>
        <svg viewBox="0 0 800 800" className="s3-ring-ccw absolute bottom-10 left-1/2 -translate-x-1/2 w-[660px] h-[660px] opacity-[0.07]">
          <circle cx="400" cy="400" r="300" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="14 12" />
        </svg>

        {/* Sweeping Diagonal Light Trails */}
        <svg viewBox="0 0 1440 1000" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="s3-trail"
            d="M -120 260 C 360 140, 960 360, 1560 120"
            fill="none"
            stroke="#ff5500"
            strokeOpacity="0.26"
            strokeWidth="2"
            strokeDasharray="180 260"
          />
          <path
            className="s3-trail"
            d="M -100 760 C 420 600, 980 820, 1540 540"
            fill="none"
            stroke="#ccff00"
            strokeOpacity="0.2"
            strokeWidth="1.8"
            strokeDasharray="160 280"
          />
        </svg>

        {/* Kinetic Watermark Marquee */}
        <div className="absolute top-28 left-0 w-[200%] flex whitespace-nowrap opacity-[0.08] select-none">
          <div className="s3-marquee-track flex items-center gap-12 font-display font-bold uppercase text-[80px] sm:text-[115px] leading-none tracking-tight">
            <span>STAGE 03 · LAUNCH &amp; ADVANCE · BRISK ATHLETES ONLY · PRO PATHWAY ·</span>
            <span>STAGE 03 · LAUNCH &amp; ADVANCE · BRISK ATHLETES ONLY · PRO PATHWAY ·</span>
          </div>
        </div>

        <FootballSvg className="absolute top-24 right-[5%] w-36 h-36 text-[#ccff00]/[0.09] animate-football-drift" />
        <FootballSvg className="absolute bottom-24 left-[4%] w-40 h-40 text-[#ff5500]/[0.09] animate-football-drift-reverse" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Top Split Header + Stadium Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[#ff5500] font-black text-2xl leading-none">//</span>
              <span className="bg-[#ccff00] text-black font-display font-bold uppercase text-sm sm:text-base px-4 py-1.5 rounded-md tracking-wider shadow-[0_0_20px_rgba(204,255,0,0.35)]">
                STAGE 03
              </span>
              <span className="font-display font-bold tracking-[0.2em] text-sm sm:text-base uppercase text-[#ff5500]">
                BRISK PROFESSIONAL PATHWAY
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-[68px] leading-[0.93] text-white">
              FROM DEVELOPMENT TO{' '}
              <span className="text-[#ccff00]">THE PROFESSIONAL GAME.</span>
            </h2>

            <div className="space-y-3.5 text-base sm:text-[17px] text-slate-200 leading-relaxed">
              <p className="text-white font-semibold">
                Completing Stage 1 and Stage 2 is not the end of the Brisk journey — it is the
                beginning of the next chapter.
              </p>
              <p>
                Players who demonstrate the required technical ability, tactical understanding,
                physical readiness, mentality and professional discipline become eligible to enter
                the Brisk Professional Pathway.
              </p>
              <p className="border-l-4 border-[#ff5500] pl-4 text-slate-100">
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
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0a1017] shadow-[0_25px_70px_rgba(0,0,0,0.85)] group">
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
                      'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.92) 100%)',
                  }}
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/80 backdrop-blur-md border border-[#ccff00]/40 px-4 py-1.5 text-sm sm:text-base font-display font-bold uppercase tracking-wider text-[#ccff00]">
                  <Sparkles className="w-3.5 h-3.5" />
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

        {/* 5-Phase Pro Career Progression Conveyor */}
        <div className="s3-chain-box relative rounded-3xl bg-[#0a1017]/90 border border-white/15 p-6 sm:p-8 lg:p-10 overflow-hidden shadow-2xl">
          <div
            className="s3-chain-beam origin-left absolute top-0 left-0 right-0 h-1 bg-[#ccff00]"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500] mb-5">
            // THE STAGE 3 TRAJECTORY
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {PRO_CHAIN.map((step, i) => (
              <div
                key={step}
                className="rounded-2xl bg-black/80 border border-white/15 hover:border-[#ccff00] p-4 sm:p-5 text-center space-y-1.5 transition-all duration-300 hover:-translate-y-1"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00] text-black font-display font-bold text-sm">
                  0{i + 1}
                </span>
                <p className="font-display font-bold uppercase text-base sm:text-lg text-white leading-tight pt-1">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* All 8 Stage 3 Pillars Shown at Once in a 4x2 Bento Grid */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ccff00] mb-1.5">
                // THE BRISK PROFESSIONAL PATHWAY (01–08)
              </p>
              <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl text-white leading-none">
                EVERY STEP FROM <span className="text-[#ff5500]">TRIALS TO PRO CAREER.</span>
              </h3>
            </div>
          </div>

          <div className="s3-cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ALL_STAGE_3_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="s3-card-reveal group relative rounded-2xl bg-gradient-to-b from-[#101822] to-[#070a0e] border border-white/15 hover:border-[#ccff00]/65 p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 overflow-hidden shadow-lg"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center border"
                        style={{
                          borderColor: `${item.accent}55`,
                          backgroundColor: `${item.accent}14`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display font-bold text-4xl text-white/15 group-hover:text-[#ccff00]/45 transition-colors tabular-nums leading-none">
                        {item.num}
                      </span>
                    </div>

                    <div>
                      <p
                        className="text-[11px] font-bold uppercase tracking-[0.16em] mb-1"
                        style={{ color: item.accent }}
                      >
                        {item.subtitle}
                      </p>
                      <h4 className="font-display font-bold uppercase text-xl text-white leading-snug">
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/[0.05] border border-white/10 px-2.5 py-1 text-xs text-slate-200 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BRISK EXCLUSIVE TRIAL PATHWAY (INDIA & BEYOND INDIA) */}
        <div className="rounded-3xl bg-[#0a1017] border border-white/15 p-7 sm:p-10 space-y-6 shadow-2xl">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs tracking-widest px-3.5 py-1">
              BRISK EXCLUSIVE TRIAL PATHWAY
            </span>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl text-white leading-tight pt-1">
              YOUR NEXT OPPORTUNITY COULD BE{' '}
              <span className="text-[#ccff00]">CLOSER THAN YOU THINK.</span>
            </h3>
            <p className="text-base text-slate-200 leading-relaxed">
              At the appropriate stage of development, Brisk works to provide eligible students
              with exclusive trial opportunities created specifically through Brisk’s football
              network and partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-black/70 border border-white/12 p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#ff5500] font-display font-bold uppercase text-lg">
                <Flag className="w-5 h-5" />
                <span>INDIA</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Trials and assessment opportunities with selected professional and high-level
                football clubs and development environments across India.
              </p>
            </div>

            <div className="rounded-2xl bg-black/70 border border-white/12 p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#ccff00] font-display font-bold uppercase text-lg">
                <Globe className="w-5 h-5" />
                <span>BEYOND INDIA</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Where suitable opportunities and partnerships exist, eligible Brisk players may
                also be considered for club environments outside India.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-400 pt-3 border-t border-white/10">
            <Info className="w-4 h-4 text-[#ff5500] flex-shrink-0 mt-0.5" />
            <p>
              Trial opportunities are subject to player performance, age eligibility, club
              requirements, availability and selection. Brisk does not guarantee professional
              contracts or selection.
            </p>
          </div>
        </div>

        {/* CTA to Full 8-Pillar Stage 3 Details on /stages */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0e1620] via-[#090e14] to-[#000000] border border-white/15 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ccff00]">
              // COMPLETE 8-PART PRO SYSTEM
            </p>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
              EXPLORE ALL 8 PILLARS OF{' '}
              <span className="text-[#ff5500]">THE BRISK PROFESSIONAL PATHWAY.</span>
            </h3>
          </div>
          <Link
            href="/stages#stage-3"
            className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#d9ff3d] text-black font-display font-bold uppercase text-sm px-7 py-3.5 rounded-full transition-all shadow-[0_0_24px_rgba(204,255,0,0.3)] flex-shrink-0"
          >
            <span>Explore Full Stage 3</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Eligibility Disclaimer */}
        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400 border-t border-white/10 pt-5">
          <Info className="w-4 h-4 text-[#ff5500] flex-shrink-0 mt-0.5" />
          <p>{STAGE_THREE_CONTENT.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

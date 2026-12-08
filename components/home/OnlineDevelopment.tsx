'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  Eye,
  Target,
  Sliders,
  Repeat,
  Flame,
  Trophy,
} from 'lucide-react';
import { STAGE_ONE_CONTENT } from '@/data/features';
import { BriskButton } from '@/components/shared/Button';

gsap.registerPlugin(ScrollTrigger);

interface OnlineDevelopmentProps {
  onOpenEnquiry: () => void;
}

const STAGE_ONE_HELPS = [
  'Understand their strengths and identify the areas holding back their progress',
  'Follow a clear development plan instead of training without direction',
  'Improve their technical ability, physical preparation and football intelligence',
  'Build stronger habits, discipline and confidence',
  'Learn how to evaluate their performance and respond to feedback',
  'Prepare more effectively for trials, academy environments and higher levels of competition',
  'Give parents greater clarity about their child’s development, priorities and progress',
];

const CORE_CYCLE = [
  'ASSESSMENT',
  'INDIVIDUALIZED DEVELOPMENT PLAN',
  'TRAINING',
  'ANALYSIS',
  'CORRECTION',
  'PROGRESS',
];

const APP_MODULES = {
  football: {
    label: 'Football Training',
    items: [
      'Individualized technical drills',
      'Position-specific exercises',
      'Clear demonstration videos',
      'Weekly practice objectives',
    ],
  },
  strength: {
    label: 'Strength & Conditioning',
    items: [
      'Customized workout videos',
      'Correct technique instructions',
      'Progressive training programmes',
    ],
  },
  nutrition: {
    label: 'Sports Nutrition',
    items: [
      'Individualized nutrition plans',
      'Two-week meal cycles',
      'Nutrition guidance based on training requirements',
    ],
  },
} as const;

type AppTabKey = keyof typeof APP_MODULES;

interface ModelStep {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  bullets?: string[];
  loopBadge?: string;
  isAppStep?: boolean;
}

const TWELVE_STEPS: ModelStep[] = [
  {
    num: '01',
    title: 'PLAYER ENQUIRY',
    subtitle: 'Start Your Journey',
    desc: 'The player registers with Brisk and begins the professional development pathway.',
  },
  {
    num: '02',
    title: 'PLAYER ASSESSMENT',
    subtitle: 'We Get to Know You',
    desc: 'Brisk collects playing experience, position, age, physical profile, goals, strengths, weaknesses and development needs.',
  },
  {
    num: '03',
    title: 'EXPERT ANALYSIS',
    subtitle: 'Your Development Blueprint',
    desc: 'Brisk’s coaching panel analyses the player’s complete profile and develops an individualized pathway based on current level and long-term objectives.',
  },
  {
    num: '04',
    title: 'BUILD YOUR EXPERT TEAM',
    subtitle: 'The Right Experts for Your Development',
    desc: 'Brisk’s coaching panel assigns and directs your dedicated multidisciplinary team:',
    bullets: [
      'Football Coach',
      'Strength & Conditioning Coach',
      'Sports Nutritionist',
      'Sports Physiotherapist',
      'Professional Footballer Mentor',
    ],
  },
  {
    num: '05',
    title: 'PERSONALIZED DEVELOPMENT PLAN',
    subtitle: 'Everything Built Around You',
    desc: 'Assigned experts collaborate and review with the coaching panel to create your:',
    bullets: [
      'Football development plan',
      'Technical drill programme',
      'Strength & conditioning programme',
      'Nutrition plan',
      'Recovery and injury-prevention strategy',
    ],
  },
  {
    num: '06',
    title: 'PROFESSIONAL CONTENT CREATION',
    subtitle: 'Learn From Professional Footballers',
    desc: 'Customized individualized football drill videos demonstrated by professional footballers with clear execution instructions, alongside tailored nutrition and physical programmes.',
  },
  {
    num: '07',
    title: 'YOUR BRISK APP',
    subtitle: 'Your Personal Training Hub',
    desc: 'Exclusive access to the Brisk mobile app housing your Football Training, Strength & Conditioning, and Sports Nutrition programmes.',
    isAppStep: true,
  },
  {
    num: '08',
    title: 'TRAIN → SUBMIT → ANALYSE → CORRECT',
    subtitle: 'Your Coach Is Always Watching Your Development',
    desc: 'Players submit completed practice drills for review. Your assigned football coach analyses execution, identifies errors and provides corrections.',
    loopBadge: 'TRAIN → SUBMIT → ANALYSE → CORRECT → IMPROVE',
  },
  {
    num: '09',
    title: 'PROGRESSIVE DEVELOPMENT',
    subtitle: 'Your Programme Evolves With You',
    desc: 'As you demonstrate competency, your Football Coach, Strength & Conditioning Coach and Sports Nutritionist progressively advance your training and meal plans.',
  },
  {
    num: '10',
    title: 'PROFESSIONAL FOOTBALLER MENTORSHIP',
    subtitle: 'Learn From Someone Who Has Lived the Game',
    desc: 'Assigned a mentor from the pro game for live online sessions and selected meet-ups covering:',
    bullets: [
      'Professional football & realities',
      'Training discipline & match prep',
      'Player lifestyle & career development',
    ],
  },
  {
    num: '11',
    title: 'FOOTBALL THEORY & GAME INTELLIGENCE',
    subtitle: 'Don’t Just Play the Game. Understand It.',
    desc: 'Periodic online football theory classes developing players who think as well as play:',
    bullets: [
      'Football Fundamentals & Football IQ',
      'Game & Positional Understanding',
      'Tactical Principles & Team Structure',
      'Decision Making & Match Analysis',
      'Attacking & Defensive Principles',
    ],
  },
  {
    num: '12',
    title: 'CONTINUOUS DEVELOPMENT',
    subtitle: 'The Cycle Never Stops',
    desc: 'Individual training, assessment, correction, physical development, nutrition, mentorship and football education continue as an integrated cycle that rises with your level.',
  },
];

function FootballBackdropSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="2.5" />
      <polygon
        points="60,32 84,49 75,78 45,78 36,49"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <line x1="60" y1="32" x2="60" y2="6" stroke="currentColor" strokeWidth="2" />
      <line x1="84" y1="49" x2="111" y2="40" stroke="currentColor" strokeWidth="2" />
      <line x1="75" y1="78" x2="94" y2="103" stroke="currentColor" strokeWidth="2" />
      <line x1="45" y1="78" x2="26" y2="103" stroke="currentColor" strokeWidth="2" />
      <line x1="36" y1="49" x2="9" y2="40" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const FIVE_STEPS = [
  { step: '01', label: 'Watch it.' },
  { step: '02', label: 'Understand it.' },
  { step: '03', label: 'Practise it.' },
  { step: '04', label: 'Repeat it.' },
  { step: '05', label: 'Improve it.' },
];

const WHY_PRO_REASONS = [
  {
    num: '01',
    title: 'SEE THE TECHNIQUE',
    desc: 'Players can clearly observe how a professional performs the movement, helping them understand the correct technique and execution.',
    icon: Eye,
    accent: '#ccff00',
  },
  {
    num: '02',
    title: 'LEARN THROUGH REAL EXAMPLES',
    desc: 'Professional demonstrations give players a realistic reference point for what quality execution can look like.',
    icon: Target,
    accent: '#ff5500',
  },
  {
    num: '03',
    title: 'UNDERSTAND THE DETAILS',
    desc: 'Body positioning, balance, movement, timing, control and speed can be difficult to understand through written instructions alone. Seeing them performed makes those details easier to recognise.',
    icon: Sliders,
    accent: '#ccff00',
  },
  {
    num: '04',
    title: 'BUILD BETTER TRAINING HABITS',
    desc: 'Players have a professional example to follow during their individual practice, helping them focus on quality rather than simply completing repetitions.',
    icon: Repeat,
    accent: '#ff5500',
  },
  {
    num: '05',
    title: 'MAKE INDIVIDUAL TRAINING MORE ENGAGING',
    desc: 'Professional-player demonstrations bring the training closer to the real game and can give young players greater motivation to practise consistently.',
    icon: Flame,
    accent: '#ccff00',
  },
  {
    num: '06',
    title: 'CONNECT TRAINING TO THE PROFESSIONAL GAME',
    desc: 'Every drill becomes part of a bigger picture — developing the technical and physical qualities required to progress towards higher levels of football.',
    icon: Trophy,
    accent: '#ff5500',
  },
];

export function OnlineDevelopment({ onOpenEnquiry }: OnlineDevelopmentProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeOutcome, setActiveOutcome] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % FIVE_STEPS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed vertical pitch pass line through the 12-Step Model
      gsap.fromTo(
        '.s1-spine-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.s1-twelve-grid',
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.7,
          },
        }
      );

      // Travelling glowing football along spine
      gsap.fromTo(
        '.s1-spine-ball',
        { top: '0%', rotation: 0 },
        {
          top: '98%',
          rotation: 720,
          ease: 'none',
          scrollTrigger: {
            trigger: '.s1-twelve-grid',
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.7,
          },
        }
      );

      gsap.from('.s1-step-card', {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.s1-twelve-grid',
          start: 'top 84%',
          once: true,
        },
      });

      // Continuous background marquee, rotating tactical rings & sweeping light trails
      gsap.to('.s1-marquee-track', {
        xPercent: -50,
        duration: 32,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.s1-ring-cw', {
        rotation: 360,
        duration: 50,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.s1-ring-ccw', {
        rotation: -360,
        duration: 60,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.s1-trail', {
        strokeDashoffset: -440,
        duration: 11,
        repeat: -1,
        ease: 'none',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="online-development"
      className="relative bg-[#000000] text-white py-20 sm:py-28 overflow-hidden"
    >
      {/* Animated Football Geometry, Rings, Light Trails & Pitch Atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 pitch-grid opacity-30" />
        <div className="absolute -right-24 top-20 w-[520px] h-[520px] rounded-full bg-[#ff5500]/12 blur-[140px] animate-float-slow" />
        <div className="absolute -left-24 top-1/2 w-[540px] h-[540px] rounded-full bg-[#ccff00]/10 blur-[150px] animate-float-reverse" />
        <div className="absolute bottom-24 right-1/3 w-[480px] h-[480px] rounded-full bg-[#ff5500]/08 blur-[150px] animate-float-slow" />

        {/* Rotating Concentric Tactical Rings */}
        <svg viewBox="0 0 800 800" className="s1-ring-cw absolute top-24 left-1/2 -translate-x-1/2 w-[820px] h-[820px] opacity-[0.08]">
          <circle cx="400" cy="400" r="370" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="10 14" />
          <circle cx="400" cy="400" r="280" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 10" />
        </svg>
        <svg viewBox="0 0 800 800" className="s1-ring-ccw absolute bottom-40 left-1/2 -translate-x-1/2 w-[680px] h-[680px] opacity-[0.07]">
          <circle cx="400" cy="400" r="310" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="14 12" />
        </svg>

        {/* Sweeping Diagonal Light Trails */}
        <svg viewBox="0 0 1440 1200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="s1-trail"
            d="M -120 340 C 360 220, 960 440, 1560 180"
            fill="none"
            stroke="#ff5500"
            strokeOpacity="0.26"
            strokeWidth="2"
            strokeDasharray="180 260"
          />
          <path
            className="s1-trail"
            d="M -100 880 C 420 720, 980 940, 1540 640"
            fill="none"
            stroke="#ccff00"
            strokeOpacity="0.2"
            strokeWidth="1.8"
            strokeDasharray="160 280"
          />
        </svg>

        {/* Kinetic Watermark Marquee */}
        <div className="absolute top-36 left-0 w-[200%] flex whitespace-nowrap opacity-[0.085] select-none">
          <div className="s1-marquee-track flex items-center gap-12 font-display font-bold uppercase text-[84px] sm:text-[120px] leading-none tracking-tight">
            <span>STAGE 01 · ONLINE DEVELOPMENT · BUILD YOUR FOUNDATION ·</span>
            <span>STAGE 01 · ONLINE DEVELOPMENT · BUILD YOUR FOUNDATION ·</span>
          </div>
        </div>

        <FootballBackdropSvg className="absolute top-28 right-[5%] w-40 h-40 text-[#ccff00]/[0.09] animate-football-drift" />
        <FootballBackdropSvg className="absolute top-[54%] left-[3%] w-48 h-48 text-[#ff5500]/[0.09] animate-football-drift-reverse" />
        <FootballBackdropSvg className="absolute bottom-28 right-[6%] w-36 h-36 text-white/[0.08] animate-football-drift" />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20 sm:space-y-24">
        {/* ================================================================= */}
        {/* PART A: STAGE 01 INTRO + 2 LEFT / CENTER IMAGE / 2 RIGHT HUB      */}
        {/* ================================================================= */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[#ff5500] font-black text-2xl leading-none">//</span>
                <span className="bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-base px-4 py-1.5 rounded-md tracking-wider shadow-[0_0_20px_rgba(255,85,0,0.4)]">
                  STAGE 01
                </span>
                <span className="font-display font-bold tracking-[0.2em] text-sm sm:text-base uppercase text-[#ccff00]">
                  BRISK ONLINE PLAYER DEVELOPMENT PROGRAMME
                </span>
              </div>

              <h2 className="font-display font-bold uppercase leading-[0.93] text-5xl sm:text-6xl lg:text-[74px] text-white">
                WHERE POTENTIAL{' '}
                <span className="text-[#ccff00]">BECOMES DEVELOPMENT.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Every aspiring footballer has potential. But potential only grows when it is
                supported by the right direction, environment and development plan. In Stage 1,
                players are given{' '}
                <strong className="text-white">
                  training demonstrated by real professional footballers
                </strong>{' '}
                — giving them a clear, personalized pathway to improve performance, build confidence
                and develop the habits required to progress in football.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4 bg-white/[0.03] border border-white/12 rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[#ff5500]">
                BUILD YOUR FOUNDATION · PERSONALIZED ONLINE PLAYER DEVELOPMENT
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Your journey with Brisk begins with{' '}
                <strong className="text-white">understanding you as a player</strong> — where you
                are now, what you need to improve and what you are working towards.
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Every player is different. Each player receives a{' '}
                <strong className="text-white">
                  development pathway designed around their individual needs
                </strong>
                , including their age, position, current ability, physical condition, experience,
                goals and long-term potential.
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Through{' '}
                <strong className="text-white">
                  structured football training, physical preparation, football intelligence,
                  nutrition, performance support, mentorship and education
                </strong>
                , players develop the qualities needed to become more complete, consistent and
                confident footballers.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <BriskButton variant="lime" onClick={onOpenEnquiry}>
                  {STAGE_ONE_CONTENT.cta}
                </BriskButton>
              </div>
            </div>
          </div>

          {/* Core Development Loop — 6-Node Tactical Progression Track */}
          <div className="relative rounded-3xl bg-gradient-to-br from-[#0e1620]/90 via-[#080d14]/95 to-[#000000] border border-white/15 p-6 sm:p-8 lg:p-10 space-y-7 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff5500]">
                  // TRAINING WITH PURPOSE
                </p>
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white leading-tight">
                  THE AIM IS NOT SIMPLY TO TRAIN MORE —{' '}
                  <span className="text-[#ccff00]">
                    IT IS TO TRAIN WITH PURPOSE, MEASURE PROGRESS &amp; DEVELOP THE COMPLETE PLAYER.
                  </span>
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {/* Top Connected Milestone Track (Desktop) */}
              <div className="hidden lg:grid grid-cols-6 gap-3.5 items-center relative px-4">
                <div
                  className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-[3px] bg-white/15 rounded-full"
                  aria-hidden="true"
                >
                  <div className="h-full w-full bg-gradient-to-r from-[#ff5500] via-[#ccff00] to-[#ff5500] opacity-75 rounded-full" />
                </div>
                {CORE_CYCLE.map((step, i) => (
                  <div key={`${step}-node`} className="relative z-10 flex flex-col items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#ccff00] text-black font-display font-bold text-lg flex items-center justify-center ring-4 ring-[#080d14] shadow-[0_0_22px_rgba(204,255,0,0.55)]">
                      0{i + 1}
                    </span>
                    <span className="w-[2px] h-4 bg-gradient-to-b from-[#ccff00] to-transparent" aria-hidden="true" />
                  </div>
                ))}
              </div>

              {/* 6 Step Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {CORE_CYCLE.map((step, i) => (
                  <div
                    key={step}
                    className="group relative rounded-2xl bg-gradient-to-b from-[#111923] to-[#070a0e] border border-white/15 hover:border-[#ccff00] p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-300 hover:-translate-y-1 shadow-lg overflow-hidden"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#ff5500] opacity-60 group-hover:bg-[#ccff00] group-hover:opacity-100 transition-all"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between lg:justify-center">
                      <span className="lg:hidden w-8 h-8 rounded-full bg-[#ccff00] text-black font-display font-bold text-sm flex items-center justify-center">
                        0{i + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.2em] text-[#ff5500]">
                        PHASE 0{i + 1}
                      </span>
                    </div>
                    <p className="font-display font-bold uppercase text-lg sm:text-xl lg:text-[22px] text-white group-hover:text-[#ccff00] transition-colors leading-tight lg:text-center">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* "Stage 1 Helps Players" — Balanced 2-Column Compact Playbook with Animated Background */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#05070a] p-6 sm:p-10 space-y-8">
            {/* Animated Background Layer */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              {/* Soft drifting lime & orange ambient glows */}
              <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ccff00]/10 blur-[110px] animate-pulse" />
              <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#ff5500]/12 blur-[110px] animate-pulse"
                style={{ animationDelay: '1.5s', animationDuration: '5s' }}
              />
              {/* Subtle tactical pitch grid */}
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(204,255,0,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(204,255,0,0.4) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              {/* Rotating tactical radar rings */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-dashed border-[#ccff00]/15 animate-spin"
                style={{ animationDuration: '45s' }}
              />
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] rounded-full border border-[#ff5500]/15 animate-spin"
                style={{ animationDuration: '30s', animationDirection: 'reverse' }}
              />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff5500] mb-1.5">
                  // 7 KEY OUTCOMES
                </p>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl leading-[0.95] text-white">
                  HOW STAGE 1{' '}
                  <span className="text-[#ccff00]">TRANSFORMS YOUR FOUNDATION</span>
                </h3>
              </div>
              <p className="text-base text-slate-300 max-w-md">
                Every player gains clarity, structure, and measurable progression from day one.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              {STAGE_ONE_HELPS.map((item, idx) => {
                const isActive = activeOutcome === idx;
                return (
                  <button
                    key={item}
                    type="button"
                    onMouseEnter={() => setActiveOutcome(idx)}
                    onClick={() => setActiveOutcome(idx)}
                    className={`w-full text-left group flex items-center gap-5 rounded-2xl px-6 py-5 border transition-all duration-300 cursor-pointer ${
                      idx === 6 ? 'md:col-span-2' : ''
                    } ${
                      isActive
                        ? 'bg-[#ccff00]/10 border-[#ccff00]/70 -translate-y-0.5 shadow-[0_12px_30px_rgba(204,255,0,0.12)]'
                        : 'bg-white/[0.025] border-white/12 hover:border-white/30'
                    }`}
                  >
                    <span
                      className={`font-display font-bold text-3xl sm:text-4xl tabular-nums w-11 flex-shrink-0 transition-colors ${
                        isActive ? 'text-[#ccff00]' : 'text-[#ff5500]/75 group-hover:text-[#ccff00]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <p
                      className={`text-base sm:text-lg font-medium leading-snug flex-1 transition-colors ${
                        isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {item}
                    </p>
                    <ArrowRight
                      className={`w-5 h-5 flex-shrink-0 transition-all ${
                        isActive
                          ? 'text-[#ccff00] translate-x-0.5 opacity-100'
                          : 'text-[#ff5500] opacity-40 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* CTA TO FULL 12-STEP STAGE 1 DETAILS ON /stages                    */}
        {/* ================================================================= */}
        {/* Pro Execution Context + 5-Step Sequencer */}
        <div className="space-y-8 pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ccff00]">
                STAGE 01 · INDIVIDUALIZED PRO DRILL VIDEOS
              </p>
              <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-white leading-[0.98]">
                OBSERVE THE MOVEMENT, TECHNIQUE, SPEED &amp;{' '}
                <span className="text-[#ccff00]">EXECUTION FIRSTHAND.</span>
              </h3>
            </div>
            <p className="lg:col-span-5 text-base sm:text-[17px] text-slate-200 leading-relaxed">
              Instead of simply being told how a drill should be done, Brisk players see every
              body angle, touch and burst of speed performed by experienced professionals.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {FIVE_STEPS.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'bg-[#ccff00] text-black border-[#ccff00] -translate-y-1 shadow-[0_12px_32px_rgba(204,255,0,0.28)]'
                      : 'bg-white/[0.03] text-white border-white/12 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-display font-bold text-sm tracking-widest ${
                        isActive ? 'text-black/70' : 'text-[#ff5500]'
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    <TrendingUp
                      className={`w-4 h-4 transition-transform ${
                        isActive ? 'text-black translate-x-0.5 -translate-y-0.5' : 'text-white/30'
                      }`}
                    />
                  </div>
                  <p className="font-display font-bold uppercase text-2xl sm:text-[26px] leading-none">
                    {item.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

          {/* Finale Statement Banner (placed before Pro Advantage) */}
          <div className="relative rounded-3xl bg-gradient-to-r from-[#111922] via-[#0a0f14] to-[#000000] border border-white/15 p-8 sm:p-10 lg:p-14 overflow-hidden shadow-2xl">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-[0.98] text-white">
                  NOT JUST A DRILL VIDEO.{' '}
                  <span className="block text-[#ccff00] mt-1">
                    A PROFESSIONAL EXAMPLE TO LEARN FROM.
                  </span>
                </h3>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  At Brisk, we want young players to see what professional-level execution looks
                  like from the very beginning of their development.
                </p>
                <p className="text-base sm:text-lg text-white font-semibold border-l-4 border-[#ff5500] pl-4">
                  Because when you are learning the game, it matters who you learn from.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center lg:items-start text-left space-y-2 border-t lg:border-t-0 lg:border-l border-white/12 pt-6 lg:pt-0 lg:pl-8">
                <span className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-[42px] leading-[0.98] text-white whitespace-nowrap">
                  REAL PLAYERS.
                </span>
                <span className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-[42px] leading-[0.98] text-[#ff5500] whitespace-nowrap">
                  REAL DEMONSTRATIONS.
                </span>
                <span className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-[42px] leading-[0.98] text-[#ccff00] whitespace-nowrap">
                  REAL FOOTBALL.
                </span>
              </div>
            </div>
          </div>

          {/* 6 Reasons: WHY LEARN FROM REAL PROFESSIONAL PLAYERS? */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#05070a] p-6 sm:p-10 space-y-8">
            {/* Alive Tactical Passing-Network Canvas Background */}
            <ProAdvantageCanvasBg />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-block w-6 h-[2px] bg-[#ff5500]" />
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#ff5500]">
                  THE PRO ADVANTAGE
                </p>
              </div>
              <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-white">
                WHY LEARN FROM <span className="text-[#ccff00]">REAL PROFESSIONAL PLAYERS?</span>
              </h3>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_PRO_REASONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="group relative rounded-2xl p-6 sm:p-7 border border-white/12 bg-white/[0.025] hover:border-[#ccff00]/60 hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border"
                        style={{
                          borderColor: `${item.accent}55`,
                          backgroundColor: `${item.accent}14`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-display font-bold text-4xl sm:text-5xl text-white/15 group-hover:text-[#ccff00]/45 transition-colors tabular-nums leading-none">
                        {item.num}
                      </span>
                    </div>

                    <h4 className="font-display font-bold uppercase text-xl sm:text-2xl text-white group-hover:text-[#ccff00] transition-colors mb-2.5 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-base text-slate-200 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#0e1620] via-[#090e14] to-[#000000] border border-white/15 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff5500]">
              // 12-STEP ONLINE DEVELOPMENT MODEL
            </p>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
              EXPLORE THE COMPLETE{' '}
              <span className="text-[#ccff00]">STAGE 1 BLUEPRINT &amp; BRISK APP.</span>
            </h3>
          </div>
          <Link
            href="/stages#stage-1"
            className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#d9ff3d] text-black font-display font-bold uppercase text-sm px-7 py-3.5 rounded-full transition-all shadow-[0_0_24px_rgba(204,255,0,0.3)] flex-shrink-0"
          >
            <span>Explore Full Stage 1</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProAdvantageCanvasBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 32 }, (_, i) => ({
      x: Math.random() * (canvas.width || 1000),
      y: Math.random() * (canvas.height || 600),
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: Math.random() * 2 + 1.5,
      color: i % 3 === 0 ? '#ff5500' : '#ccff00',
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            const alpha = (1 - dist / 170) * 0.28;
            ctx.strokeStyle =
              a.color === '#ff5500' || b.color === '#ff5500'
                ? `rgba(255, 85, 0, ${alpha})`
                : `rgba(204, 255, 0, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.color;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Eye,
  Flame,
  Repeat,
  Sliders,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { SectionDivider } from '@/components/shared/SectionDivider';

gsap.registerPlugin(ScrollTrigger);

interface PeopleAndRealPlayersProps {
  onOpenEnquiry: () => void;
}

interface ProPlayerProfile {
  id: string;
  name: string;
  badge: string;
  position: string;
  bio: string;
  drills: string[];
  image: string;
}

const PRO_PLAYERS: ProPlayerProfile[] = [
  {
    id: 'player-1',
    name: 'Arjun Kuruniyan',
    badge: 'ISL Player',
    position: 'Winger',
    bio: 'Explosive wide attacker with top-flight experience. Known for pace, 1v1 dribbling and final-third creativity.',
    drills: ['Explosive 1v1 Wing Take-Ons', 'High-Speed Ball Carrying', 'Body Feints & Cut-Ins'],
    image: '/images/players/pro-player-1.jpg',
  },
  {
    id: 'player-2',
    name: 'Vishnu Kola',
    badge: 'ISL Player',
    position: 'Midfielder',
    bio: 'Dynamic central midfielder with professional league experience. Controls tempo, scanning and progressive passing.',
    drills: ['Half-Turn Receiving Under Pressure', '360° Scanning & First Touch', 'Line-Breaking Passes'],
    image: '/images/players/pro-player-2.jpg',
  },
  {
    id: 'player-3',
    name: 'Danish Farooq',
    badge: 'ISL Player',
    position: 'Forward',
    bio: 'Versatile forward with strong technical ability, sharp box movement and clinical goal-scoring instinct.',
    drills: ['First-Time Box Finishing', 'Ball Mastery in Tight Spaces', 'Hold-Up & Turn Execution'],
    image: '/images/players/pro-player-3.jpg',
  },
  {
    id: 'player-4',
    name: 'Rohan Sandhu',
    badge: 'ISL Player',
    position: 'Defender',
    bio: 'Strong, disciplined center-back with top-tier experience. Commands defensive positioning, recovery speed and build-up.',
    drills: ['1v1 Defensive Body Shape', 'Progressive Out-From-Back Passing', 'Aerial & Recovery Footwork'],
    image: '/images/players/pro-player-4.jpg',
  },
  {
    id: 'player-5',
    name: 'Karthik Nair',
    badge: 'ISL Player',
    position: 'Attacking Midfielder',
    bio: 'Creative playmaker known for close control between the lines, quick combinations and decisive final balls.',
    drills: ['Pocket Control & Quick Release', 'Disguised Through-Balls', 'Agility & Weak-Foot Mastery'],
    image: '/images/players/pro-player-5.jpg',
  },
  {
    id: 'player-6',
    name: 'Kabir Thapa',
    badge: 'ISL Player',
    position: 'Full Back',
    bio: 'Relentless modern full-back combining overlapping stamina, pinpoint crossing delivery and sharp transition defending.',
    drills: ['Overlapping Run & Cross Timing', 'Touchline Tight-Space Escapes', 'Transition Recovery Sprints'],
    image: '/images/players/pro-player-6.jpg',
  },
];

const SPECIALIST_ROLES = [
  'Professional Footballers',
  'Experienced Coaches',
  'Football Technical Experts',
  'Performance Specialists',
  'Management Professionals',
];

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

export function PeopleAndRealPlayers({ onOpenEnquiry }: PeopleAndRealPlayersProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [activeReason, setActiveReason] = useState<number | null>(0);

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
      gsap.to('.prp-marquee-track', {
        xPercent: -50,
        duration: 36,
        repeat: -1,
        ease: 'none',
      });

      gsap.from('.prp-part1-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.prp-part1-trigger',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.fromTo(
        '.prp-triad-beam',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.prp-triad-box',
            start: 'top 85%',
            end: 'bottom 60%',
            scrub: 0.7,
          },
        }
      );

      gsap.from('.prp-player-card', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.prp-players-grid',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.prp-reason-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.prp-reasons-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, el);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={sectionRef} id="people-behind-brisk" className="relative overflow-hidden">
      {/* ===================================================================== */}
      {/* CHAPTER 1 (DARK): THE PEOPLE BEHIND BRISK PRO FOOTBALL MASTERY        */}
      {/* ===================================================================== */}
      <section className="relative bg-[#000000] text-white py-24 sm:py-28 lg:py-32 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute top-12 -left-32 w-[540px] h-[540px] rounded-full blur-[150px] opacity-25"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.45) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-0 -right-32 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.4) 0%, transparent 70%)',
            }}
          />

          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          <div className="absolute top-14 left-0 w-[200%] flex whitespace-nowrap opacity-[0.085] select-none">
            <div className="prp-marquee-track flex items-center gap-12 font-display font-bold uppercase text-[90px] sm:text-[130px] lg:text-[165px] leading-none tracking-tight">
              <span>ONE GAME · MANY EXPERTS · ONE PURPOSE · REAL PLAYERS · REAL FOOTBALL ·</span>
              <span>ONE GAME · MANY EXPERTS · ONE PURPOSE · REAL PLAYERS · REAL FOOTBALL ·</span>
            </div>
          </div>
        </div>

        <div className="prp-part1-trigger relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          {/* Gen-Z Bold Display Header */}
          <div className="space-y-5 max-w-5xl">
            <div className="prp-part1-reveal inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] border border-white/15 px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#ccff00]">
                THE PEOPLE BEHIND BRISK PRO FOOTBALL MASTERY
              </span>
            </div>

            <h2 className="prp-part1-reveal font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[72px] leading-[0.92] tracking-tight text-white">
              BUILT BY PEOPLE WHO{' '}
              <span className="text-[#ccff00]">KNOW THE GAME.</span>
              <span className="block mt-2 text-3xl sm:text-5xl lg:text-[52px] text-[#ff5500]">
                DRIVEN BY PEOPLE WHO WANT TO DEVELOP THE NEXT GENERATION.
              </span>
            </h2>
          </div>

          {/* Gen-Z Bento Grid: Visual Showcase Left + Scannable Story Cards Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Bento Card: Clean Pro Football Ecosystem Visual */}
            <div className="lg:col-span-7 prp-part1-reveal">
              <div className="relative h-full min-h-[360px] sm:min-h-[440px] rounded-[28px] overflow-hidden border border-white/15 bg-[#090d12] shadow-[0_25px_70px_rgba(0,0,0,0.85)] group">
                <Image
                  src="/images/people/people-ecosystem.jpg"
                  alt="The football professionals, coaches, and performance specialists behind BRISK Pro Football Mastery"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Right Bento Stack: 2 Punchy Glassmorphic Cards */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="prp-part1-reveal flex-1 rounded-[28px] bg-white/[0.03] border border-white/12 hover:border-[#ccff00]/45 p-7 sm:p-8 flex flex-col justify-between gap-4 transition-colors">
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                    // PRO ECOSYSTEM ACCESS
                  </span>
                  <p className="text-base sm:text-[17px] text-slate-200 leading-relaxed">
                    Brisk Pro Football Mastery is built around a wider community of football
                    professionals connected to the highest levels of the game — across playing,
                    coaching, technical, performance and management.
                  </p>
                </div>
                <p className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#ccff00]">
                  REALITIES · STANDARDS · OPPORTUNITIES
                </p>
              </div>

              <div className="prp-part1-reveal flex-1 rounded-[28px] bg-gradient-to-br from-[#121a24] to-[#080c10] border border-white/12 hover:border-[#ff5500]/45 p-7 sm:p-8 flex flex-col justify-between gap-4 transition-colors">
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-display font-bold uppercase tracking-[0.22em] text-[#ccff00]">
                    // ONE COMMON PURPOSE
                  </span>
                  <p className="text-base sm:text-[17px] text-white font-medium leading-relaxed">
                    Rather than being built around one individual, Brisk brings together diverse
                    professional perspectives to shape how players learn, train, develop and prepare
                    for the modern game.
                  </p>
                </div>
                <div className="h-[2px] w-16 bg-[#ff5500] rounded-full" />
              </div>
            </div>
          </div>

          {/* Triad Manifesto Bar */}
          <div className="prp-triad-box relative rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent border border-white/15 p-7 sm:p-10 lg:p-12 overflow-hidden">
            <div
              className="prp-triad-beam origin-left absolute top-0 left-0 right-0 h-[3px] bg-[#ff5500]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pb-8 border-b border-white/12 items-center">
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-xl lg:text-2xl text-[#ff5500] whitespace-nowrap flex-shrink-0">
                  01 //
                </span>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-white tracking-tight whitespace-nowrap">
                  ONE GAME.
                </h3>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-xl lg:text-2xl text-[#ccff00] whitespace-nowrap flex-shrink-0">
                  02 //
                </span>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-[#ccff00] tracking-tight whitespace-nowrap">
                  MANY EXPERTS.
                </h3>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-xl lg:text-2xl text-[#ff5500] whitespace-nowrap flex-shrink-0">
                  03 //
                </span>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-white tracking-tight whitespace-nowrap">
                  ONE PURPOSE.
                </h3>
              </div>
            </div>

            <div className="pt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <p className="lg:col-span-6 font-display font-bold uppercase text-2xl sm:text-3xl text-white leading-tight">
                To help develop better footballers, better athletes and{' '}
                <span className="text-[#ccff00]">better-prepared professionals.</span>
              </p>
              <p className="lg:col-span-6 text-base sm:text-lg text-slate-200 leading-relaxed lg:border-l lg:border-white/15 lg:pl-8">
                Because the journey to professional football should be guided by people who
                understand what the game demands at the highest level.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Diagonal BRISK Transition into Crisp White Player Showcase */}
      <SectionDivider variant="torn" topBg="#000000" bottomBg="#ffffff" />

      {/* ===================================================================== */}
      {/* CHAPTER 2A (WHITE BG + BRISK THEME): LEARN FROM REAL PLAYERS (3x2)    */}
      {/* ===================================================================== */}
      <section className="relative bg-[#ffffff] text-[#000000] py-20 sm:py-24 lg:py-28 overflow-hidden">
        {/* Subtle micro-dot athletic texture on white */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: 'radial-gradient(rgba(0,0,0,0.055) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
          {/* Top 3-Column Header on Crisp White with BRISK Black & Orange */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Label + Big Stacked Headline */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="font-display font-bold text-sm text-[#ff5500]">//</span>
                <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#ff5500]">
                  PROFESSIONAL PLAYERS
                </p>
              </div>
              <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-[68px] leading-[0.92] tracking-tight text-[#000000]">
                LEARN FROM
                <span className="block text-[#ff5500]">REAL PLAYERS.</span>
              </h2>
            </div>

            {/* Center: Supporting Description */}
            <div className="lg:col-span-5 space-y-2.5">
              <p className="font-display font-bold uppercase text-lg sm:text-xl text-[#000000] tracking-wide">
                SEE HOW THE PROFESSIONALS DO IT. THEN MAKE IT YOURS.
              </p>
              <p className="text-base sm:text-[17px] text-slate-700 leading-relaxed font-medium">
                Our professional players share their journey, technical demonstrations and
                real-world experience through Stage 1 drill videos, live sessions and mentorship.
                Get guidance from those who have competed at the highest levels.
              </p>
            </div>

            {/* Right: Angled Handwritten Script */}
            <div className="lg:col-span-3 flex lg:justify-end">
              <div className="font-script font-bold text-4xl sm:text-[44px] leading-[0.95] -rotate-6 select-none">
                <span className="block text-[#000000]">Same</span>
                <span className="block text-[#000000]">Journey.</span>
                <span className="block text-[#ff5500]">Higher</span>
                <span className="block text-[#ff5500]">Possibilities.</span>
              </div>
            </div>
          </div>

          {/* 6 Professional Player Portrait Cards — 3 in 1st Row, 3 in 2nd Row */}
          <div className="prp-players-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PRO_PLAYERS.map((player) => (
              <article
                key={player.id}
                className="prp-player-card group relative rounded-[24px] overflow-hidden bg-[#000000] shadow-[0_22px_50px_rgba(0,0,0,0.20)] hover:shadow-[0_28px_65px_rgba(0,0,0,0.34)] transition-all duration-500 hover:-translate-y-1.5 min-h-[460px] sm:min-h-[500px] flex flex-col justify-end"
              >
                {/* Placeholder Space for Future Player Portrait */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111923] via-[#0a0f14] to-[#000000]"
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 pitch-grid opacity-20" />
                  <div className="absolute inset-x-0 top-1/3 flex flex-col items-center justify-center gap-2 opacity-30">
                    <span className="w-16 h-16 rounded-full border border-dashed border-white/40 flex items-center justify-center font-display font-bold text-lg text-[#ccff00]">
                      PRO
                    </span>
                    <span className="text-[11px] font-display font-bold uppercase tracking-[0.22em] text-slate-300">
                      PLAYER PHOTO SLOT
                    </span>
                  </div>
                </div>

                {/* Card Content Overlay */}
                <div className="relative z-10 p-6 sm:p-7 space-y-2.5">
                  <h3 className="text-2xl sm:text-[26px] font-bold text-white leading-tight tracking-tight">
                    {player.name}
                  </h3>

                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full bg-[#ccff00] text-black font-bold text-xs sm:text-[13px] px-3.5 py-1 tracking-wide shadow-[0_0_16px_rgba(204,255,0,0.28)]">
                      {player.badge}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#ff5500] uppercase tracking-wider">
                      {player.position}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#000000] max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>
    </div>
  );
}

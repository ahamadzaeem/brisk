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
  Target,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';

gsap.registerPlugin(ScrollTrigger);

const MISSION_BRIDGE = [
  { num: '01', label: 'Potential' },
  { num: '02', label: 'Development' },
  { num: '03', label: 'Professional Readiness' },
  { num: '04', label: 'Opportunity' },
  { num: '05', label: 'Career Progression' },
];

const MISSION_DIMENSIONS = [
  'Individual Player Profile',
  'Strengths & Weaknesses',
  'Tailored Training Programme',
  'Physical Capabilities',
  'Tactical Intelligence',
  'Nutrition & Recovery',
  'Mental Strength',
  'Pro Football Demands',
];

const MISSION_MANIFESTO = [
  { num: '01', text: 'IDENTIFY POTENTIAL.', accent: 'text-[#ccff00]', bar: 'bg-[#ccff00]' },
  { num: '02', text: 'DEVELOP IT PROPERLY.', accent: 'text-white', bar: 'bg-white' },
  { num: '03', text: 'CREATE THE PATHWAY.', accent: 'text-[#ff5500]', bar: 'bg-[#ff5500]' },
  { num: '04', text: 'REACH THE WORLD.', accent: 'text-[#ccff00]', bar: 'bg-[#ccff00]' },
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
      gsap.to('.mv-radar-sweep', {
        rotation: 360,
        transformOrigin: '720px 155px',
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      const ballTl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      ballTl
        .to('.mv-tactical-ball', { x: 260, y: -78, duration: 1.1, ease: 'power2.inOut' })
        .to('.mv-tactical-ball', { x: 495, y: -16, duration: 1.0, ease: 'power2.inOut' })
        .to('.mv-tactical-ball', { x: 648, y: 0, duration: 0.75, ease: 'power2.in' })
        .to('.mv-goal-flash', { opacity: 0.85, scale: 1.35, transformOrigin: '1385px 155px', duration: 0.35, yoyo: true, repeat: 1 }, '-=0.15')
        .set('.mv-tactical-ball', { x: 0, y: 0 });

      gsap.to('.mv-vision-radar', {
        rotation: 360,
        transformOrigin: '600px 350px',
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      const visionBallTl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      visionBallTl
        .to('.mv-vision-ball', { x: 120, y: -170, duration: 1.1, ease: 'power2.inOut' })
        .to('.mv-vision-ball', { x: 360, y: -205, duration: 1.0, ease: 'power2.inOut' })
        .to('.mv-vision-ball', { x: 540, y: 0, duration: 0.8, ease: 'power2.in' })
        .to('.mv-vision-goal', { opacity: 0.85, scale: 1.35, transformOrigin: '1145px 350px', duration: 0.35, yoyo: true, repeat: 1 }, '-=0.15')
        .set('.mv-vision-ball', { x: 0, y: 0 });

      gsap.to('.mv-marquee-track', {
        xPercent: -50,
        duration: 18,
        ease: 'none',
        repeat: -1,
      });

      gsap.from('.mv-hero-stagger', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.mv-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.to('.mv-bridge-ball', {
        rotation: 720,
        ease: 'none',
        scrollTrigger: {
          trigger: '.mv-bridge-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      const bridgeTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.mv-bridge-wrap',
          start: 'top 80%',
          once: true,
        },
      });

      bridgeTl
        .fromTo(
          '.mv-bridge-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }
        )
        .to(
          '.mv-bridge-mid-0',
          {
            borderColor: 'rgba(204,255,0,0.65)',
            boxShadow: '0 0 22px rgba(204,255,0,0.22)',
            color: '#ccff00',
            duration: 0.3,
          },
          0.25
        )
        .to(
          '.mv-bridge-mid-1',
          {
            borderColor: 'rgba(255,255,255,0.6)',
            boxShadow: '0 0 22px rgba(255,255,255,0.18)',
            color: '#ffffff',
            duration: 0.3,
          },
          0.55
        )
        .to(
          '.mv-bridge-mid-2',
          {
            borderColor: 'rgba(255,85,0,0.65)',
            boxShadow: '0 0 22px rgba(255,85,0,0.24)',
            color: '#ff5500',
            duration: 0.3,
          },
          0.85
        );

      gsap.from('.mv-value-card', {
        y: 24,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.mv-values-grid',
          start: 'top 92%',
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
      {/* HERO: KINETIC TACTICAL PURPOSE                                    */}
      {/* ================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#060608]">
        {/* Architectural Pitch Grid + Animated Tactical Backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
          }}
          aria-hidden="true"
        />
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
            viewBox="0 0 1440 310"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full opacity-75"
          >
            <rect x="40" y="20" width="1360" height="270" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <line x1="720" y1="20" x2="720" y2="290" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <circle cx="720" cy="155" r="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <circle cx="720" cy="155" r="4" fill="#ccff00" opacity="0.6" />
            <rect x="40" y="68" width="145" height="174" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <rect x="1255" y="68" width="145" height="174" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />

            {/* Radar Sweep */}
            <path
              className="mv-radar-sweep"
              d="M 720 155 L 720 91 A 64 64 0 0 1 776 123 Z"
              fill="rgba(204,255,0,0.14)"
            />

            {/* Passing Lanes */}
            <path d="M 720 155 Q 860 80 980 77" stroke="rgba(204,255,0,0.45)" strokeWidth="1.5" strokeDasharray="5 5" />
            <path d="M 980 77 Q 1110 95 1215 139" stroke="rgba(204,255,0,0.5)" strokeWidth="1.5" strokeDasharray="5 5" />
            <path d="M 1215 139 L 1368 155" stroke="rgba(255,85,0,0.7)" strokeWidth="1.8" strokeDasharray="4 4" />

            <circle cx="955" cy="82" r="5.5" fill="#ccff00" />
            <circle cx="955" cy="82" r="11" stroke="rgba(204,255,0,0.4)" strokeWidth="1" />
            <circle cx="1175" cy="128" r="5.5" fill="#ccff00" />
            <circle cx="1175" cy="128" r="11" stroke="rgba(204,255,0,0.4)" strokeWidth="1" />
            <circle cx="1370" cy="155" r="5.5" fill="#ff5500" opacity="0.85" />

            <circle
              className="mv-goal-flash"
              cx="1385"
              cy="155"
              r="22"
              stroke="#ff5500"
              strokeWidth="3"
              fill="rgba(255,85,0,0.22)"
              opacity="0"
            />

            <g className="mv-tactical-ball">
              <circle cx="720" cy="155" r="6" fill="#ccff00" />
              <circle cx="720" cy="155" r="13" stroke="rgba(204,255,0,0.55)" strokeWidth="1.2" />
            </g>
          </svg>
          <div className="hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-25 border border-[#ccff00]/40 animate-football-drift">
            <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="96px" className="object-cover scale-[1.12]" />
          </div>
          <div
            className="hidden md:block absolute bottom-20 left-12 w-20 h-20 rounded-full overflow-hidden opacity-20 border border-[#ff5500]/40 animate-football-drift"
            style={{ animationDelay: '1.5s' }}
          >
            <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="80px" className="object-cover scale-[1.12]" />
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-7">
          <div className="mv-hero-stagger">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
              <Compass className="w-4 h-4" />
              OUR PURPOSE &amp; DIRECTION
            </span>
          </div>

          <h1 className="mv-hero-stagger font-display font-bold uppercase leading-[0.88] text-5xl sm:text-7xl lg:text-[96px] tracking-tight">
            <span className="text-white">MISSION. </span>
            <span className="text-[#ccff00]">VISION. </span>
            <span className="text-[#ff5500]">VALUES.</span>
          </h1>

          <p className="mv-hero-stagger max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            The purpose, long-term standard, and core principles that guide every training session,
            every assessment, and every player pathway at Brisk.
          </p>

          {/* Quick-Jump Section Pills */}
          <div className="mv-hero-stagger flex flex-wrap items-center justify-center gap-3 pt-2">
            {[
              { href: '#mission', label: '01 · OUR MISSION' },
              { href: '#vision', label: '02 · OUR VISION' },
              { href: '#values', label: '03 · OUR VALUES' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/15 bg-white/[0.04] hover:border-[#ccff00]/60 hover:bg-[#ccff00]/10 hover:text-[#ccff00] px-5 py-2.5 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] text-slate-200 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Kinetic Ticker Strip */}
      <div className="border-y border-white/10 bg-[#0b0b0f] py-3.5 overflow-hidden">
        <div className="mv-marquee-track flex w-max whitespace-nowrap gap-8 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.26em]">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span className="text-[#ccff00]">IDENTIFY POTENTIAL</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-white">DEVELOP IT PROPERLY</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-[#ccff00]">CREATE THE PATHWAY</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-white">REACH THE WORLD</span>
              <span className="text-[#ff5500]">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* SECTION 1: OUR MISSION                                            */}
      {/* ================================================================= */}
      <section id="mission" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#09090c]">
        <div className="relative max-w-7xl mx-auto">
          <div className="relative z-10 space-y-6 sm:space-y-8">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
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

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#ccff00]/40" />
          </div>

          {/* 1. We believe every talented player deserves... */}
          <div className="mv-reveal rounded-3xl border border-white/10 bg-white/[0.03] py-10 sm:py-14 px-7 sm:px-12 text-center space-y-7">
            <p className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] text-white max-w-4xl mx-auto">
              We believe every talented player deserves more than simply being discovered.
              <br />
              <span className="text-[#ccff00]">They deserve to be properly developed.</span>
            </p>
            <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-4xl mx-auto">
              That means understanding the individual player, identifying their strengths and
              weaknesses, building the right training programme, developing their physical
              capabilities, improving their tactical intelligence, supporting their nutrition and
              recovery, strengthening their mentality and preparing them for the demands of
              professional football.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5 pt-2 max-w-4xl mx-auto">
              {MISSION_DIMENSIONS.map((dim) => (
                <span
                  key={dim}
                  className="rounded-full bg-[#ccff00]/10 border border-[#ccff00]/35 px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#ccff00]"
                >
                  {dim}
                </span>
              ))}
            </div>
          </div>

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ccff00]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ccff00] shadow-[0_0_10px_#ccff00]" />
          </div>

          {/* 2. 4-Part Mission Manifesto */}
          <div className="mv-reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MISSION_MANIFESTO.map((m) => (
              <div
                key={m.num}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11] p-6 space-y-3 hover:-translate-y-1 hover:border-[#ccff00]/45 transition-all duration-300"
              >
                <div className={`h-1 w-12 rounded-full ${m.bar}`} />
                <p className={`font-display font-bold uppercase text-xl sm:text-2xl leading-tight ${m.accent}`}>
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#ccff00]/40" />
          </div>

          {/* 3. Complete Player Standard */}
          <div className="mv-reveal rounded-3xl border border-[#ccff00]/25 bg-gradient-to-br from-[#0e140a] via-[#0c0c0f] to-[#140c08] py-10 sm:py-14 px-7 sm:px-12 text-center flex flex-col items-center justify-between space-y-6">
            <div className="space-y-5 max-w-4xl mx-auto">
              <span className="inline-flex items-center justify-center gap-2 text-sm sm:text-base font-display font-bold uppercase tracking-[0.24em] text-[#ccff00]">
                <Target className="w-5 h-5" />
                COMPLETE PLAYER STANDARD
              </span>
              <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[36px] leading-[1.06] text-white">
                Complete, intelligent, physically prepared, mentally resilient and{' '}
                <span className="text-[#ff5500]">professionally ready.</span>
              </p>
              <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto">
                Our ultimate mission is to contribute to an India capable of producing more
                footballers who can compete at the highest levels of world football.
              </p>
            </div>
            <div className="pt-5 border-t border-white/10 w-full max-w-5xl flex items-center justify-center gap-3 text-2xl sm:text-3xl lg:text-[34px] leading-[1.06] font-display font-bold uppercase tracking-tight text-[#ccff00]">
              <Globe2 className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
              <span className="lg:whitespace-nowrap">FROM INDIA TO THE HIGHEST LEVELS OF WORLD FOOTBALL</span>
            </div>
          </div>

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ccff00]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
          </div>

          {/* 4. Kinetic Tactical Bridge Flow (Last) */}
          <div className="mv-bridge-wrap relative py-12 sm:py-16 text-center space-y-8 overflow-hidden">
            <div className="mv-bridge-ball hidden md:block absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden opacity-40 border border-[#65a30d]/60 shadow-[0_0_20px_rgba(101,163,13,0.3)]">
              <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="64px" className="object-cover scale-[1.12]" />
            </div>
            <div className="mv-bridge-ball hidden md:block absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden opacity-40 border border-[#ff5500]/60 shadow-[0_0_20px_rgba(255,85,0,0.3)]">
              <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="64px" className="object-cover scale-[1.12]" />
            </div>

            <p className="relative z-10 font-display font-bold uppercase text-lg sm:text-2xl lg:text-[28px] tracking-[0.18em] text-[#ff5500]">
              WE WANT TO BRIDGE THE GAP BETWEEN
            </p>

            {/* Visual Bridge: Potential === [Development] === [Professional Readiness] === [Opportunity] === Career Progression */}
            <div className="relative z-10 max-w-7xl mx-auto px-2">
              <div className="relative flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4">
                {/* Animated Connecting Line Behind Tabs */}
                <div
                  className="hidden lg:block pointer-events-none absolute left-12 right-12 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 rounded-full overflow-hidden"
                  aria-hidden="true"
                >
                  <div className="mv-bridge-line h-full w-full origin-left bg-gradient-to-r from-[#ccff00] via-white to-[#ff5500] shadow-[0_0_12px_rgba(255,85,0,0.55)]" />
                </div>

                {/* Left Anchor: POTENTIAL (Full Green + White Text) */}
                <div className="relative z-10 shrink-0 rounded-2xl border border-[#65a30d] bg-[#65a30d] px-5 py-3 shadow-[0_0_26px_rgba(101,163,13,0.35)]">
                  <span className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    POTENTIAL
                  </span>
                </div>

                {/* 3 Individual Middle Tabs */}
                {['Development', 'Professional Readiness', 'Opportunity'].map((mid, idx) => (
                  <div
                    key={mid}
                    className={`mv-bridge-mid-${idx} relative z-10 shrink-0 rounded-2xl border border-white/15 bg-[#0d0f14] px-5 py-3 text-slate-300 transition-colors`}
                  >
                    <span className="font-display font-bold uppercase text-lg sm:text-xl lg:text-2xl tracking-tight whitespace-nowrap">
                      {mid}
                    </span>
                  </div>
                ))}

                {/* Right Anchor: CAREER PROGRESSION (Full Orange + White Text) */}
                <div className="relative z-10 shrink-0 rounded-2xl border border-[#ff5500] bg-[#ff5500] px-5 py-3 shadow-[0_0_26px_rgba(255,85,0,0.35)]">
                  <span className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    CAREER PROGRESSION
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: OUR VISION (Warm Cream Editorial Contrast)             */}
      {/* ================================================================= */}
      <section id="vision" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f5f3ed] text-[#000000] overflow-hidden">
        {/* Subtle Football Pitch & Tactical Trajectory Backdrop for Light Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            className="w-full h-full opacity-45"
          >
            {/* Pitch Outer & Halfway Line */}
            <rect x="40" y="30" width="1120" height="640" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.5" />
            <line x1="600" y1="30" x2="600" y2="670" stroke="rgba(0,0,0,0.07)" strokeWidth="1.5" />
            <circle cx="600" cy="350" r="95" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.5" />
            <circle cx="600" cy="350" r="5" fill="rgba(255,85,0,0.25)" />
            {/* Left & Right Penalty Boxes */}
            <rect x="40" y="190" width="150" height="320" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <rect x="1010" y="190" width="150" height="320" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            {/* Radar Sweep */}
            <path
              className="mv-vision-radar"
              d="M 600 350 L 600 255 A 95 95 0 0 1 682 302 Z"
              fill="rgba(101,163,13,0.16)"
            />
            {/* Sweeping Tactical Trajectory */}
            <path
              d="M 600 350 Q 650 200, 720 180"
              fill="none"
              stroke="rgba(101,163,13,0.35)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              d="M 720 180 Q 840 130, 960 145"
              fill="none"
              stroke="rgba(101,163,13,0.35)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              d="M 960 145 L 1140 350"
              fill="none"
              stroke="rgba(255,85,0,0.45)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <circle cx="720" cy="180" r="6" fill="rgba(101,163,13,0.55)" />
            <circle cx="960" cy="145" r="6" fill="rgba(255,85,0,0.55)" />
            <circle
              className="mv-vision-goal"
              cx="1145"
              cy="350"
              r="22"
              stroke="#ff5500"
              strokeWidth="3"
              fill="rgba(255,85,0,0.2)"
              opacity="0"
            />
            <g className="mv-vision-ball">
              <circle cx="600" cy="350" r="7" fill="#65a30d" />
              <circle cx="600" cy="350" r="14" stroke="rgba(101,163,13,0.55)" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto space-y-6 sm:space-y-8">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              OUR VISION
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000] max-w-5xl mx-auto">
              TO HELP BUILD A GENERATION OF INDIAN FOOTBALLERS CAPABLE OF
              <br />
              <span className="text-[#ff5500]">COMPETING WITH THE WORLD’S BEST.</span>
            </h2>
            <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-700 leading-relaxed">
              We envision an India where football talent is not lost because it was never
              identified, and where identified potential is not limited because it lacked the right
              development pathway.
            </p>
          </div>

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#65a30d]/40" />
          </div>

          {/* FIFA World Cup Standard Spotlight with Huge Football & Live Tactical Backdrop */}
          <div className="mv-reveal relative overflow-hidden rounded-[32px] bg-[#09090c] text-white p-8 sm:p-12 lg:p-16 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.22)] text-center">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div
                className="absolute -top-24 -left-24 h-80 w-80 rounded-full animate-pulse"
                style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.14) 0%, transparent 70%)' }}
              />
              <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full animate-pulse"
                style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 70%)', animationDelay: '1.2s' }}
              />
              <svg
                viewBox="0 0 600 600"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-25 animate-[spin_40s_linear_infinite]"
              >
                <circle cx="300" cy="300" r="250" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
                <circle cx="300" cy="300" r="170" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="6 10" />
              </svg>
              <svg
                viewBox="0 0 1200 320"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full opacity-35"
              >
                <path d="M -60 240 Q 320 40, 620 150 T 1260 60" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="8 12" />
                <path d="M -60 70 Q 380 250, 700 130 T 1260 220" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="8 12" />
              </svg>
              {/* Huge Floating Modern Footballs */}
              <div className="hidden md:block -left-8 -top-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/40 shadow-[0_0_50px_rgba(204,255,0,0.2)] animate-football-drift">
                <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="192px" className="object-cover scale-[1.12]" />
              </div>
              <div
                className="hidden md:block -right-8 -bottom-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/40 shadow-[0_0_50px_rgba(255,85,0,0.2)] animate-football-drift"
                style={{ animationDelay: '1.3s' }}
              >
                <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="192px" className="object-cover scale-[1.12]" />
              </div>
            </div>
            <div className="relative z-10 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2">
                <Trophy className="w-4 h-4" />
                THE ULTIMATE STANDARD
              </span>
              <p className="max-w-3xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed">
                Our long-term vision is to establish a globally connected football development
                ecosystem that can identify and develop exceptional Indian talent to international
                standards. We want to see Indian-developed footballers competing in leading leagues
                around the world.
              </p>
              <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[46px] leading-[1.02] text-[#ccff00] max-w-4xl mx-auto">
                WE WANT TO HELP DEVELOP PLAYERS WHO CAN WEAR THE INDIAN JERSEY AT THE{' '}
                <span className="whitespace-nowrap">FIFA WORLD CUP.</span>
              </p>
              <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400">
                That is not simply a marketing ambition. It is the long-term standard against which
                we want to measure the quality of the pathway we build.
              </p>
            </div>
          </div>

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#65a30d]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
          </div>

          {/* 7-Stage Vision Journey — Kinetic Typographic Progression (Last) */}
          <div className="mv-reveal py-4 space-y-6">
            <p className="text-center font-display font-bold uppercase text-lg sm:text-2xl lg:text-[26px] tracking-[0.14em] text-[#65a30d]">
              A STRUCTURED JOURNEY FOR TALENTED CHILDREN FROM ANY PART OF INDIA
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 sm:gap-x-6">
              {VISION_JOURNEY.map((step, idx) => {
                const isEndpoint = idx === 0 || idx === VISION_JOURNEY.length - 1;
                return (
                  <React.Fragment key={step}>
                    <div className="group inline-flex items-baseline gap-1.5 cursor-default">
                      <span className="font-display font-bold text-xs text-[#ff5500] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display font-bold uppercase text-lg sm:text-2xl tracking-tight transition-colors duration-200 ${
                          isEndpoint
                            ? 'text-[#ff5500] underline decoration-[#65a30d]/60 decoration-2 underline-offset-8'
                            : 'text-[#000000] group-hover:text-[#ff5500]'
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                    {idx < VISION_JOURNEY.length - 1 && (
                      <span className="font-display font-bold text-lg sm:text-xl text-[#ff5500]/60 select-none">
                        /
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: OUR VALUES (10 Principles Grid)                        */}
      {/* ================================================================= */}
      <section id="values" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#060608] text-white overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 -left-24 h-96 w-96 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.12) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 70%)', animationDelay: '1.4s' }}
          />
          <svg
            viewBox="0 0 600 600"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-15 animate-[spin_50s_linear_infinite]"
          >
            <circle cx="300" cy="300" r="260" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
            <circle cx="300" cy="300" r="185" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="6 10" />
          </svg>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto space-y-14">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              OUR VALUES
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-white">
              THE PRINCIPLES THAT GUIDE
              <br />
              <span className="text-[#ccff00]">HOW WE DEVELOP PLAYERS.</span>
            </h2>
          </div>

          <div className="mv-values-grid grid md:grid-cols-2 gap-4 sm:gap-5">
            {VALUES.map((val) => {
              const Icon = val.icon;
              const bgSrc = `/images/values/value-${val.num}.jpg`;
              return (
                <div
                  key={val.num}
                  className={`mv-value-card group relative overflow-hidden rounded-2xl border p-5 sm:p-6 text-center flex flex-col items-center space-y-3.5 transition-all duration-300 hover:-translate-y-1 ${
                    val.featured
                      ? 'border-[#ccff00]/35 bg-[#0a0c09] hover:border-[#ccff00]/65 shadow-[0_12px_40px_rgba(204,255,0,0.06)]'
                      : 'border-white/10 bg-[#09090c] hover:border-[#ff5500]/55 shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
                  }`}
                >
                  {/* Low-transparency background image + dark readability scrim */}
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <Image
                      src={bgSrc}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-45 group-hover:opacity-55 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090c]/45 via-[#09090c]/60 to-[#09090c]/80" />
                  </div>

                  <div
                    className={`relative z-10 h-1 w-12 rounded-full ${
                      val.featured ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                    }`}
                  />

                  <span
                    className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
                      val.featured
                        ? 'bg-[#ccff00]/15 border-[#ccff00]/45 text-[#ccff00]'
                        : 'bg-[#ff5500]/15 border-[#ff5500]/45 text-[#ff5500]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>

                  <h3 className="relative z-10 font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    {val.title}
                  </h3>

                  <div className="relative z-10 w-12 h-px bg-white/15" />

                  <div className="relative z-10 space-y-2 max-w-md mx-auto">
                    {val.lines.map((line) => (
                      <p key={line} className="text-slate-300 text-sm sm:text-base leading-relaxed">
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

'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Laptop, Building2, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function TwoStagesOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<SVGGeometryElement>('.pitch-line');
      lines.forEach((line) => {
        const len = line.getTotalLength ? line.getTotalLength() : 500;
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      });

      gsap.to('.pitch-pulse', {
        scale: 1.6,
        opacity: 0,
        duration: 2.1,
        repeat: -1,
        ease: 'power1.out',
        transformOrigin: 'center center',
      });

      gsap.to('.radar-sweep', {
        rotation: 360,
        duration: 14,
        repeat: -1,
        ease: 'none',
        transformOrigin: '720px 155px',
      });

      // Continuous tactical attacking sequence across the pitch
      const playTl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
      playTl
        .set('.tactical-ball', { x: 0, y: 0 })
        .set('.goal-flash', { opacity: 0, scale: 0.7, transformOrigin: '1385px 155px' })
        .to('.tactical-ball', { x: 260, y: -78, duration: 1.15, ease: 'power2.inOut' })
        .to('.player-rw', { x: 55, y: -12, duration: 1.1, ease: 'power1.inOut' }, '<')
        .to('.tactical-ball', { x: 495, y: -16, duration: 0.95, ease: 'power2.inOut' })
        .to('.player-st', { x: 40, y: 14, duration: 0.9, ease: 'power1.inOut' }, '<')
        .to('.tactical-ball', { x: 648, y: 0, duration: 0.65, ease: 'power3.in' })
        .to('.goal-flash', { opacity: 0.95, scale: 1.45, duration: 0.35, ease: 'power2.out' })
        .to('.goal-flash', { opacity: 0, duration: 0.55 })
        .to(['.player-rw', '.player-st'], { x: 0, y: 0, duration: 0.8, ease: 'power1.out' }, '-=0.3');

      gsap.to('.player-press', {
        y: 12,
        x: 10,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });

      // Continuous background marquee, rotating rings & sweeping light trails
      gsap.to('.two-stages-marquee', {
        xPercent: -50,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.two-stages-ring-cw', {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.two-stages-ring-ccw', {
        rotation: -360,
        duration: 55,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.two-stages-trail', {
        strokeDashoffset: -420,
        duration: 10,
        repeat: -1,
        ease: 'none',
      });

      // Scroll-scrubbed journey connector line across Stage 01 -> 02 -> 03
      const journeyArc = sectionRef.current?.querySelector<SVGPathElement>('.journey-arc-line');
      if (journeyArc) {
        const len = journeyArc.getTotalLength();
        gsap.set(journeyArc, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(journeyArc, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey-cards-grid',
            start: 'top 85%',
            end: 'bottom 65%',
            scrub: 0.7,
          },
        });
      }

      gsap.from('.journey-stage-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.journey-cards-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stages = [
    {
      num: '01',
      stageTag: 'STAGE 1 — DEVELOP',
      title: 'Online Player Development',
      corePromise: 'Identify and develop the potential.',
      points: [
        'Assessment & Individualized Blueprint',
        '5-Expert Personal Coaching Team',
        'BRISK App + Real Pro Demo Videos',
        'Train → Submit → Analyse → Correct Loop',
      ],
      href: '#online-development',
      cta: 'Explore Stage 1',
      image: '/images/online-development/stage1-online.png',
      accent: '#ccff00',
      icon: Laptop,
    },
    {
      num: '02',
      stageTag: 'STAGE 2 — PREPARE',
      title: 'Residential Development Center',
      corePromise:
        'Build the professional through immersive football, education and performance development.',
      points: [
        'Regular Academic Schooling + Study Support',
        'Elite Daily Football, S&C & Sports Science',
        'Train & Compete Alongside Pro Teams',
        'Exclusive Club Trial Pathway (India & Beyond)',
      ],
      href: '#residential-development',
      cta: 'Explore Stage 2',
      image: '/images/residential-development/stage2-residential.png',
      accent: '#ff5500',
      icon: Building2,
    },
    {
      num: '03',
      stageTag: 'STAGE 3 — LAUNCH & ADVANCE',
      title: 'Professional Pathway',
      corePromise:
        'Create professional opportunities and continue supporting the athlete’s career.',
      points: [
        'Comprehensive Player Readiness Assessment',
        'BRISK-Athletes-Only Exclusive Trials',
        'Indian & International Club Exposure',
        'Pro Club Transition, S&C & Mental Support',
      ],
      href: '#professional-pathway',
      cta: 'Explore Stage 3',
      image: '/images/professional-pathway/stage3-pathway.png',
      accent: '#ccff00',
      icon: Trophy,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="the-pathway"
      className="relative bg-[#000000] text-white py-24 sm:py-28 lg:py-32 overflow-hidden border-t border-white/[0.08]"
    >
      {/* Animated Top-Down Football Tactical Pitch Blueprint, Floating Footballs, Trails & Marquee */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 pitch-grid opacity-25" />
        <div
          className="absolute -top-20 -left-24 w-[520px] h-[520px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.11) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-[560px] h-[560px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.12) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.06) 0%, transparent 70%)' }}
        />

        {/* Rotating Concentric Tactical Rings */}
        <svg viewBox="0 0 800 800" className="two-stages-ring-cw absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] opacity-[0.09]">
          <circle cx="400" cy="400" r="360" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="10 14" />
          <circle cx="400" cy="400" r="270" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 10" />
        </svg>
        <svg viewBox="0 0 800 800" className="two-stages-ring-ccw absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-[0.08]">
          <circle cx="400" cy="400" r="290" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="16 12" />
        </svg>

        {/* Sweeping Diagonal Light Trails */}
        <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="two-stages-trail"
            d="M -120 680 C 320 520, 920 260, 1560 120"
            fill="none"
            stroke="#ff5500"
            strokeOpacity="0.28"
            strokeWidth="2"
            strokeDasharray="180 240"
          />
          <path
            className="two-stages-trail"
            d="M -100 180 C 420 340, 1020 560, 1540 720"
            fill="none"
            stroke="#ccff00"
            strokeOpacity="0.22"
            strokeWidth="1.8"
            strokeDasharray="160 260"
          />
        </svg>

        {/* Kinetic Watermark Marquee */}
        <div className="absolute bottom-8 left-0 w-[200%] flex whitespace-nowrap opacity-[0.085] select-none">
          <div className="two-stages-marquee flex items-center gap-12 font-display font-bold uppercase text-[76px] sm:text-[110px] leading-none tracking-tight">
            <span>STAGE 01 DEVELOP · STAGE 02 PREPARE · STAGE 03 LAUNCH &amp; ADVANCE ·</span>
            <span>STAGE 01 DEVELOP · STAGE 02 PREPARE · STAGE 03 LAUNCH &amp; ADVANCE ·</span>
          </div>
        </div>

        {/* Floating & Rotating Footballs */}
        <svg viewBox="0 0 100 100" fill="none" className="absolute bottom-12 left-[6%] w-32 h-32 text-[#ccff00]/[0.11] animate-football-drift">
          <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="50,28 69,42 62,64 38,64 31,42" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.18" />
          <line x1="50" y1="28" x2="50" y2="4" stroke="currentColor" strokeWidth="2" />
          <line x1="69" y1="42" x2="93" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="62" y1="64" x2="78" y2="86" stroke="currentColor" strokeWidth="2" />
          <line x1="38" y1="64" x2="22" y2="86" stroke="currentColor" strokeWidth="2" />
          <line x1="31" y1="42" x2="7" y2="34" stroke="currentColor" strokeWidth="2" />
        </svg>
        <svg viewBox="0 0 100 100" fill="none" className="hidden md:block absolute top-1/2 right-[4%] w-40 h-40 text-[#ff5500]/[0.11] animate-football-drift-reverse">
          <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="50,28 69,42 62,64 38,64 31,42" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.18" />
          <line x1="50" y1="28" x2="50" y2="4" stroke="currentColor" strokeWidth="2" />
          <line x1="69" y1="42" x2="93" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="62" y1="64" x2="78" y2="86" stroke="currentColor" strokeWidth="2" />
          <line x1="38" y1="64" x2="22" y2="86" stroke="currentColor" strokeWidth="2" />
          <line x1="31" y1="42" x2="7" y2="34" stroke="currentColor" strokeWidth="2" />
        </svg>
        <svg viewBox="0 0 100 100" fill="none" className="hidden lg:block absolute top-28 right-[26%] w-24 h-24 text-white/[0.08] animate-football-drift">
          <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="50,28 69,42 62,64 38,64 31,42" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.18" />
          <line x1="50" y1="28" x2="50" y2="4" stroke="currentColor" strokeWidth="2" />
          <line x1="69" y1="42" x2="93" y2="34" stroke="currentColor" strokeWidth="2" />
          <line x1="62" y1="64" x2="78" y2="86" stroke="currentColor" strokeWidth="2" />
          <line x1="38" y1="64" x2="22" y2="86" stroke="currentColor" strokeWidth="2" />
          <line x1="31" y1="42" x2="7" y2="34" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="absolute top-0 left-0 right-0 h-[320px] sm:h-[360px] z-0 pointer-events-none select-none overflow-hidden">
        <svg
          className="w-full h-full opacity-80"
          viewBox="0 0 1440 310"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <rect
            className="pitch-line"
            x="40"
            y="18"
            width="1360"
            height="274"
            rx="4"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />
          <line
            className="pitch-line"
            x1="720"
            y1="18"
            x2="720"
            y2="292"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
          <circle
            className="pitch-line"
            cx="720"
            cy="155"
            r="64"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          <circle
            className="pitch-pulse"
            cx="720"
            cy="155"
            r="18"
            stroke="rgba(255,85,0,0.7)"
            strokeWidth="1.5"
          />
          <circle cx="720" cy="155" r="4" fill="#ff5500" opacity="0.9" />

          {/* Penalty Boxes */}
          <rect className="pitch-line" x="40" y="68" width="145" height="174" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <rect className="pitch-line" x="1255" y="68" width="145" height="174" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />

          {/* Radar Sweep */}
          <path
            className="radar-sweep"
            d="M 720 155 L 720 91 A 64 64 0 0 1 776 123 Z"
            fill="rgba(204,255,0,0.14)"
          />

          {/* Passing Lanes */}
          <path className="pitch-line" d="M 720 155 Q 860 80 980 77" stroke="rgba(204,255,0,0.45)" strokeWidth="1.5" strokeDasharray="5 5" />
          <path className="pitch-line" d="M 980 77 Q 1110 95 1215 139" stroke="rgba(204,255,0,0.5)" strokeWidth="1.5" strokeDasharray="5 5" />
          <path className="pitch-line" d="M 1215 139 L 1368 155" stroke="rgba(255,85,0,0.7)" strokeWidth="1.8" strokeDasharray="4 4" />

          <g className="player-press">
            <circle cx="560" cy="112" r="5" fill="#ccff00" opacity="0.65" />
            <circle cx="560" cy="198" r="5" fill="#ccff00" opacity="0.65" />
            <circle cx="695" cy="215" r="5" fill="#ccff00" opacity="0.7" />
          </g>
          <g className="player-rw">
            <circle cx="955" cy="82" r="5.5" fill="#ccff00" />
            <circle cx="955" cy="82" r="11" stroke="rgba(204,255,0,0.4)" strokeWidth="1" />
          </g>
          <g className="player-st">
            <circle cx="1175" cy="128" r="5.5" fill="#ccff00" />
            <circle cx="1175" cy="128" r="11" stroke="rgba(204,255,0,0.4)" strokeWidth="1" />
          </g>
          <g className="player-press">
            <circle cx="1080" cy="105" r="5" fill="#ff5500" opacity="0.75" />
            <circle cx="1220" cy="170" r="5" fill="#ff5500" opacity="0.75" />
            <circle cx="1370" cy="155" r="5.5" fill="#ff5500" opacity="0.85" />
          </g>

          <circle
            className="goal-flash"
            cx="1385"
            cy="155"
            r="22"
            stroke="#ff5500"
            strokeWidth="3"
            fill="rgba(255,85,0,0.22)"
            opacity="0"
          />

          <g className="tactical-ball">
            <circle cx="720" cy="155" r="6" fill="#ccff00" />
            <circle cx="720" cy="155" r="13" stroke="rgba(204,255,0,0.55)" strokeWidth="1.2" />
          </g>
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.65) 65%, #000000 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Header: KNOW YOUR BRISK PRO FOOTBALL MASTERY JOURNEY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/[0.06] border border-white/20 px-6 py-2.5">
              <span className="w-3 h-3 rounded-full bg-[#ccff00] animate-pulse" />
              <span className="text-sm sm:text-base font-bold tracking-[0.22em] uppercase text-[#ccff00]">
                THE THREE-STAGE PATHWAY
              </span>
            </div>
            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[64px] leading-[0.94] tracking-tight text-white">
              KNOW YOUR BRISK PRO{' '}
              <span className="text-[#ccff00]">FOOTBALL MASTERY JOURNEY.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3.5 text-base sm:text-[17px] text-slate-200 leading-relaxed">
            <p>
              Brisk Pro Football Mastery is built around a structured three-stage development
              pathway designed to identify potential, develop the complete player and prepare them
              for the professional game.
            </p>
            <p className="text-white font-semibold border-l-4 border-[#ff5500] pl-4">
              Every stage builds on the one before it — taking the player from development to
              professional readiness and, ultimately, towards a sustainable football career.
            </p>
          </div>
        </div>

        {/* 3 Connected Stage Cards with Scroll-Scrubbed Football Trajectory */}
        <div className="journey-cards-grid relative">
          <svg
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-1/2 -translate-y-1/2 inset-x-0 w-full h-16 z-0"
            aria-hidden="true"
          >
            <path
              d="M 120 30 Q 380 4, 600 30 T 1080 30"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2.5"
              strokeDasharray="8 8"
            />
            <path
              className="journey-arc-line"
              d="M 120 30 Q 380 4, 600 30 T 1080 30"
              fill="none"
              stroke="#ccff00"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
            {stages.map((st) => {
              const Icon = st.icon;
              return (
                <article
                  key={st.num}
                  className="journey-stage-card group relative rounded-3xl overflow-hidden bg-[#0a0f15] border border-white/15 hover:border-[#ccff00]/65 transition-all duration-300 hover:-translate-y-1.5 flex flex-col shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
                >
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                    <Image
                      src={st.image}
                      alt={st.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(10,15,21,0.95) 100%)',
                      }}
                    />
                    <span className="font-display font-bold text-6xl text-white/15 group-hover:text-[#ccff00]/35 transition-colors absolute top-3 right-5 select-none">
                      {st.num}
                    </span>
                    <div className="absolute bottom-3 left-5 inline-flex items-center gap-2 rounded-full bg-black/80 backdrop-blur-md border border-white/15 px-3.5 py-1">
                      <Icon className="w-4 h-4" style={{ color: st.accent }} />
                      <span
                        className="font-display font-bold text-xs uppercase tracking-[0.16em]"
                        style={{ color: st.accent }}
                      >
                        {st.stageTag}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2.5">
                      <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white leading-tight">
                        {st.title}
                      </h3>
                      <p className="text-base sm:text-[17px] text-[#ccff00] font-semibold leading-snug">
                        {st.corePromise}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Laptop, Building2, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/shared/Reveal';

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
        scale: 1.55,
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

      // Multi-stage attacking play: Center -> Wing -> Box -> Goal Flash
      const playTl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
      playTl
        .set('.tactical-ball', { x: 0, y: 0 })
        .set('.goal-flash', { opacity: 0, scale: 0.7, transformOrigin: '1385px 155px' })
        .to('.tactical-ball', { x: 260, y: -78, duration: 1.15, ease: 'power2.inOut' })
        .to('.player-rw', { x: 55, y: -12, duration: 1.1, ease: 'power1.inOut' }, '<')
        .to('.tactical-ball', { x: 495, y: -16, duration: 0.95, ease: 'power2.inOut' })
        .to('.player-st', { x: 40, y: 14, duration: 0.9, ease: 'power1.inOut' }, '<')
        .to('.tactical-ball', { x: 648, y: 0, duration: 0.65, ease: 'power3.in' })
        .to('.goal-flash', { opacity: 0.9, scale: 1.4, duration: 0.35, ease: 'power2.out' })
        .to('.goal-flash', { opacity: 0, duration: 0.55 })
        .to(['.player-rw', '.player-st'], { x: 0, y: 0, duration: 0.8, ease: 'power1.out' }, '-=0.3');

      // Subtle pressing movement on midfield & defensive nodes
      gsap.to('.player-press', {
        y: 12,
        x: 10,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stages = [
    {
      key: 'stage1' as const,
      badge: 'STAGE 01 • DEVELOP',
      title: 'Online Player Development',
      subtitle: 'Build the Foundation Anywhere',
      description:
        "Designed to build the player's foundation through personalized, structured and professionally supervised development.",
      points: [
        'Player Assessment & Individualized Plan',
        'BRISK Training Hub & Pro Demo Videos',
        'Train → Submit → Analyse → Correct Loop',
        'Strength, Nutrition & Pro Mentorship',
      ],
      note: 'Open entry via player enquiry',
      cta: 'Explore Stage 01',
      href: '#online-development',
      image: '/images/online-development/stage1-online.png',
      icon: <Laptop className="w-5 h-5 text-[#ff5500]" />,
    },
    {
      key: 'stage2' as const,
      badge: 'STAGE 02 • PREPARE',
      title: 'Residential Development Center',
      subtitle: 'From Training the Game to Living the Game',
      description:
        'Takes eligible players into a complete development environment combining professional football training, regular academic schooling, sports science, and professional exposure.',
      points: [
        'Position-Specific Tactical & Match Prep',
        'Regular Academic Schooling & Study Support',
        'Sports Science, Recovery & Nutrition',
        'Invitation-Based • Residential Optional',
      ],
      note: 'By invitation based on performance & eligibility',
      cta: 'Explore Stage 02',
      href: '#residential-development',
      image: '/images/residential-development/stage2-residential.png',
      icon: <Building2 className="w-5 h-5 text-[#ff5500]" />,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="two-stages"
      className="relative bg-[#0b131b] text-white pt-16 sm:pt-20 pb-16 sm:pb-24 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Animated Top-Down Football Ground Blueprint — Top Half Only for Maximum Visibility */}
      <div className="absolute top-0 left-0 right-0 h-[280px] sm:h-[320px] z-0 pointer-events-none select-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 72px, transparent 72px, transparent 144px)',
          }}
        />

        <svg
          className="w-full h-full opacity-80"
          viewBox="0 0 1440 310"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer Pitch Boundary */}
          <rect
            className="pitch-line"
            x="40"
            y="18"
            width="1360"
            height="274"
            rx="4"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
          {/* Halfway Line */}
          <line
            className="pitch-line"
            x1="720"
            y1="18"
            x2="720"
            y2="292"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          {/* Center Circle */}
          <circle
            className="pitch-line"
            cx="720"
            cy="155"
            r="64"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1.5"
          />
          {/* Animated Center Spot Pulse */}
          <circle
            className="pitch-pulse"
            cx="720"
            cy="155"
            r="18"
            stroke="rgba(255,85,0,0.65)"
            strokeWidth="1.5"
          />
          <circle cx="720" cy="155" r="4" fill="#ff5500" opacity="0.85" />

          {/* Left Penalty Area & 6-Yard Box */}
          <rect
            className="pitch-line"
            x="40"
            y="68"
            width="145"
            height="174"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
          <rect
            className="pitch-line"
            x="40"
            y="108"
            width="52"
            height="94"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.5"
          />
          <path
            className="pitch-line"
            d="M 185 112 A 54 54 0 0 1 185 198"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />

          {/* Right Penalty Area & 6-Yard Box */}
          <rect
            className="pitch-line"
            x="1255"
            y="68"
            width="145"
            height="174"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
          <rect
            className="pitch-line"
            x="1348"
            y="108"
            width="52"
            height="94"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.5"
          />
          <path
            className="pitch-line"
            d="M 1255 112 A 54 54 0 0 0 1255 198"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />

          {/* Corner Arcs */}
          <path className="pitch-line" d="M 40 36 A 18 18 0 0 0 58 18" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path className="pitch-line" d="M 1382 18 A 18 18 0 0 0 1400 36" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path className="pitch-line" d="M 40 274 A 18 18 0 0 1 58 292" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <path className="pitch-line" d="M 1382 292 A 18 18 0 0 1 1400 274" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

          {/* Rotating Tactical Radar Sweep around Center Circle */}
          <path
            className="radar-sweep"
            d="M 720 155 L 720 91 A 64 64 0 0 1 776 123 Z"
            fill="rgba(204,255,0,0.12)"
          />

          {/* Multi-Step Attacking Passing Lanes */}
          <path
            className="pitch-line"
            d="M 720 155 Q 860 80 980 77"
            stroke="rgba(204,255,0,0.4)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            className="pitch-line"
            d="M 980 77 Q 1110 95 1215 139"
            stroke="rgba(204,255,0,0.45)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            className="pitch-line"
            d="M 1215 139 L 1368 155"
            stroke="rgba(255,85,0,0.65)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />

          {/* Attacking Player Nodes (Lime) */}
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

          {/* Defending Player Nodes (Orange) */}
          <g className="player-press">
            <circle cx="1080" cy="105" r="5" fill="#ff5500" opacity="0.75" />
            <circle cx="1220" cy="170" r="5" fill="#ff5500" opacity="0.75" />
            <circle cx="1370" cy="155" r="5.5" fill="#ff5500" opacity="0.85" />
          </g>

          {/* Goal Flash Ring on Strike */}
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

          {/* Animated Ball Traveling Through the Play */}
          <g className="tactical-ball">
            <circle cx="720" cy="155" r="6" fill="#ccff00" />
            <circle cx="720" cy="155" r="13" stroke="rgba(204,255,0,0.55)" strokeWidth="1.2" />
          </g>
        </svg>

        {/* Smooth Bottom Fade into Section Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,19,27,0.45) 0%, transparent 25%, transparent 72%, #0b131b 100%)',
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-12">
        {/* Header */}
        <Reveal className="space-y-3 max-w-2xl">
          <SectionHeading
            label="THE TWO DEVELOPMENT STAGES"
            titleTop="TWO STAGES."
            titleAccent="ONE CLEAR DIRECTION."
            accentColor="orange"
          />
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            At Brisk, the starting point is never the destination. Potential is only the beginning —
            development gives it direction. Stage 1 builds the player&apos;s foundation through
            personalized, professionally supervised online development, while Stage 2 takes eligible
            players into a complete residential environment combining football, schooling, sports
            science and professional exposure.
          </p>
        </Reveal>

        {/* 2 Side-by-Side White Stage Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {stages.map((stage) => (
            <Reveal
              key={stage.key}
              className="group relative rounded-3xl overflow-hidden border border-white/80 hover:border-[#ff5500] shadow-[0_24px_55px_rgba(0,0,0,0.45)] transition-all duration-300 bg-white text-[#0b131b] flex flex-col justify-between"
            >
                {/* Top Photo Strip */}
                <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-[#0b131b]">
                  <Image
                    src={stage.image}
                    alt={stage.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute top-4 left-5 flex items-center gap-2">
                    <span className="bg-[#ff5500] text-white font-display font-bold italic text-[11px] tracking-wider px-3.5 py-1 rounded-full shadow-md">
                      {stage.badge}
                    </span>
                  </div>
                </div>

                {/* White Card Body */}
                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#ff5500]/10 border border-[#ff5500]/25 flex items-center justify-center flex-shrink-0">
                        {stage.icon}
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold italic uppercase text-2xl sm:text-3xl text-[#0b131b] leading-none">
                          {stage.title}
                        </h3>
                        <p className="text-xs font-bold text-[#ff5500] mt-0.5">{stage.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {stage.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {stage.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs text-slate-700 font-medium leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#ff5500] flex-shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-500 font-medium">{stage.note}</span>
                    <a
                      href={stage.href}
                      className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#d9ff3d] text-[#0b131b] font-display font-bold uppercase text-xs px-5 py-2.5 rounded-full transition-transform hover:-translate-y-0.5 shadow-sm"
                    >
                      <span>{stage.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

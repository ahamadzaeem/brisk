'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { StadiumBackground } from './StadiumBackground';
import { StadiumLighting } from './StadiumLighting';
import { LightTrails } from './LightTrails';
import { TacticalOverlay } from './TacticalOverlay';
import { AboutHeading } from './AboutHeading';
import { BrandStatement } from './BrandStatement';
import { BeliefStoryCards } from './BeliefStoryCards';
import { StadiumForeground } from './StadiumForeground';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onOpenEnquiry: () => void;
}

const ECOSYSTEM_PILLARS = [
  {
    title: 'Talent Identification & Assessment',
    desc: 'Understanding each player’s abilities, potential and development requirements.',
  },
  {
    title: 'Individualized Football Development',
    desc: 'Personalized technical, tactical and position-specific training.',
  },
  {
    title: 'Sports Science & Physical Performance',
    desc: 'Strength and conditioning, speed, agility, endurance and physical preparation.',
  },
  {
    title: 'Sports Nutrition & Recovery',
    desc: 'Individualized nutritional guidance, recovery strategies and injury prevention.',
  },
  {
    title: 'Football Intelligence & Mental Performance',
    desc: 'Tactical understanding, decision-making, psychological preparation and game awareness.',
  },
  {
    title: 'Education & Personal Development',
    desc: 'Academic education, discipline, leadership, communication and life skills.',
  },
  {
    title: 'Professional Coaching & Mentorship',
    desc: 'Learning from experienced coaches, professional footballers and specialists.',
  },
  {
    title: 'Competition & Professional Exposure',
    desc: 'Opportunities to experience higher levels of football and demonstrate ability.',
  },
  {
    title: 'Career Development & Professional Opportunities',
    desc: 'Appropriate pathways towards club trials, pro opportunities and career guidance.',
  },
];

export function AboutSection({ onOpenEnquiry }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-eyebrow', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });

      gsap.from('.about-headline-line', {
        yPercent: 105,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });

      gsap.from('.about-subline, .about-brand-statement', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });

      gsap.to('.stadium-layer-bowl', {
        y: -45,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
      });

      gsap.to('.stadium-layer-lights', {
        y: -70,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.4 },
      });

      gsap.to('.tactical-overlay', {
        opacity: 0.14,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 70%', end: 'center center', scrub: 1 },
      });

      gsap.to('.light-trail-path', {
        strokeDashoffset: -400,
        duration: 14,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.light-trail-path-slow', {
        strokeDashoffset: 380,
        duration: 20,
        repeat: -1,
        ease: 'none',
      });

      gsap.from('.about-glass-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.about-glass-card', start: 'top 88%', once: true },
      });

      // 5. Ecosystem Rope Animation connecting 01 -> 09 while scrolling
      const ropeLine = el.querySelector<SVGPathElement>('.ecosystem-rope-line');
      if (ropeLine) {
        const ropeLen = ropeLine.getTotalLength();
        gsap.set(ropeLine, { strokeDasharray: ropeLen, strokeDashoffset: ropeLen });
        gsap.to(ropeLine, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ecosystem-grid',
            start: 'top 82%',
            end: 'bottom 65%',
            scrub: 0.8,
          },
        });
      }
    }, el);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-[#000000] text-white py-24 sm:py-28 lg:py-32 overflow-hidden"
    >
      <StadiumBackground />
      <StadiumLighting />
      <LightTrails />
      <TacticalOverlay />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
        {/* Header & Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <AboutHeading />
          <BrandStatement />
        </div>

        {/* Core Belief & Our Story Glassmorphic Cards */}
        <BeliefStoryCards />

        {/* What We Do: 9-Pillar Ecosystem */}
        <div className="relative pt-4 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-block w-6 h-[2px] bg-[#ff5500]" />
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#ff5500]">
                  WHAT WE DO
                </p>
              </div>
              <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-none text-white">
                BUILDING A COMPLETE{' '}
                <span className="text-[#ccff00]">FOOTBALL DEVELOPMENT ECOSYSTEM.</span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/25 hover:border-[#ccff00] text-white hover:text-[#ccff00] font-display font-bold uppercase text-xs sm:text-sm px-6 py-3 rounded-full transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#d9ff3d] text-[#000000] font-display font-bold uppercase text-xs sm:text-sm px-6 py-3 rounded-full cursor-pointer transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)]"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="ecosystem-grid relative">
            {/* Serpentine Rope SVG connecting 01 -> 09 on desktop */}
            <svg
              viewBox="0 0 1200 540"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ropeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff5500" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#ccff00" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#ff5500" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              {/* Subtle base guide */}
              <path
                d="M 180 90 L 1020 90 C 1130 90, 1130 270, 1020 270 L 180 270 C 70 270, 70 450, 180 450 L 1020 450"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="3.5"
                strokeDasharray="8 10"
              />
              {/* Animated glowing rope */}
              <path
                className="ecosystem-rope-line"
                d="M 180 90 L 1020 90 C 1130 90, 1130 270, 1020 270 L 180 270 C 70 270, 70 450, 180 450 L 1020 450"
                fill="none"
                stroke="url(#ropeGrad)"
                strokeWidth="5.5"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 8px rgba(204, 255, 0, 0.35))' }}
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
              {ECOSYSTEM_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="group relative rounded-xl bg-black/65 backdrop-blur-md border border-white/12 p-5 sm:p-6 hover:border-[#ccff00]/50 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-display font-bold text-4xl sm:text-5xl text-[#ccff00]/80 group-hover:text-[#ccff00] tabular-nums leading-none flex-shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="font-display font-bold uppercase text-base sm:text-lg text-white group-hover:text-[#ccff00] transition-colors mb-1 leading-snug">
                        {pillar.title}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <StadiumForeground />
    </section>
  );
}

'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function JourneyToStageOneBridge() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const arc = el.querySelector<SVGPathElement>('.intro-to-s1-arc');
      if (arc) {
        const len = arc.getTotalLength();
        gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(arc, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        });
      }

      gsap.to('.intro-s1-ring', {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Entering Stage 1"
      className="relative bg-[#000000] text-white py-14 sm:py-20 overflow-hidden border-y border-white/10"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 pitch-grid opacity-20" />
        <svg viewBox="0 0 600 600" className="intro-s1-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] opacity-[0.09]">
          <circle cx="300" cy="300" r="260" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="10 14" />
          <circle cx="300" cy="300" r="190" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="6 10" />
        </svg>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="intro-to-s1-arc"
            d="M 80 60 Q 600 10 1120 60"
            fill="none"
            stroke="#ccff00"
            strokeWidth="3"
            strokeOpacity="0.45"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-10 sm:space-y-14">
        <div className="inline-flex items-center gap-2.5 sm:gap-3.5 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-base sm:text-3xl lg:text-[48px] leading-tight sm:leading-none tracking-[0.06em] sm:tracking-[0.08em] px-5 sm:px-10 py-3 sm:py-4 shadow-[0_0_32px_rgba(204,255,0,0.45)]">
          <Sparkles className="w-5 h-5 sm:w-8 sm:h-8 shrink-0" />
          <span>KICKOFF · STAGE 01 BEGINS</span>
        </div>

        <h3 className="font-display font-bold uppercase text-2xl sm:text-5xl lg:text-[56px] leading-[0.98] sm:leading-[0.95] text-white max-w-4xl mx-auto">
          EVERY PRO CAREER STARTS WITH{' '}
          <span className="text-[#ccff00]">THE FIRST STRUCTURED STEP.</span>
        </h3>

        <div className="pt-1 flex justify-center">
          <a
            href="#online-development"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/70 hover:border-[#ccff00] text-white hover:text-[#ccff00] font-display font-bold uppercase text-xs sm:text-sm tracking-wider px-6 py-3 transition-colors"
          >
            <span>Enter Stage 01 · Online Development</span>
            <ArrowDown className="w-4 h-4 text-[#ccff00] animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}


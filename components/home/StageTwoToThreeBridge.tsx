'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function StageTwoToThreeBridge() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const arc = el.querySelector<SVGPathElement>('.s2-to-s3-arc');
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

      gsap.to('.s2-s3-ring', {
        rotation: -360,
        duration: 45,
        repeat: -1,
        ease: 'none',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Transition from Stage 2 Residential to Stage 3 Professional Pathway"
      className="relative bg-gradient-to-b from-[#f3f1eb] via-[#121820] to-[#000000] text-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-24 left-1/4 h-80 w-80 rounded-full animate-pulse"
          style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.24) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(204,255,0,0.24) 0%, transparent 70%)',
            animationDelay: '1.2s',
          }}
        />
        <svg viewBox="0 0 600 600" className="s2-s3-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-30">
          <circle cx="300" cy="300" r="250" fill="none" stroke="#ff5500" strokeWidth="2" strokeDasharray="12 12" />
          <circle cx="300" cy="300" r="180" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="6 10" />
          <polygon points="300,220 376,275 347,365 253,365 224,275" fill="none" stroke="#ccff00" strokeWidth="1.5" opacity="0.5" />
        </svg>
        <svg viewBox="0 0 1200 140" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="s2-to-s3-arc"
            d="M 80 100 Q 600 15 1120 100"
            fill="none"
            stroke="#ff5500"
            strokeWidth="3.5"
            strokeOpacity="0.65"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-[28px] bg-[#06090e]/95 border border-[#ff5500]/50 p-8 sm:p-12 text-center space-y-5 shadow-2xl">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-base tracking-[0.2em] px-7 py-3 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
            <Trophy className="w-5 h-5" />
            <span>STAGE 02 → STAGE 03 · THE FINAL STEP</span>
          </div>

          <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[56px] leading-[0.95] text-white max-w-4xl mx-auto">
            PREPARED ON THE PITCH.{' '}
            <span className="text-[#ccff00]">READY FOR THE PROFESSIONAL GAME.</span>
          </h3>

          <div className="pt-1 flex justify-center">
            <a
              href="#professional-pathway"
              className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] hover:bg-[#d9ff3d] text-black font-display font-bold uppercase text-xs sm:text-sm tracking-wider px-6 py-3 transition-all"
            >
              <span>Enter Stage 03 · Professional Pathway</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


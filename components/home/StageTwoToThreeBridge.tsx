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
      className="relative bg-gradient-to-b from-[#f3f1eb] via-[#f8f8f6] to-[#ffffff] text-[#09090b] py-20 sm:py-24 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 600 600"
          className="s2-s3-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-[0.07]"
        >
          <circle
            cx="300"
            cy="300"
            r="250"
            fill="none"
            stroke="#09090b"
            strokeWidth="1.5"
            strokeDasharray="12 12"
          />
          <circle
            cx="300"
            cy="300"
            r="180"
            fill="none"
            stroke="#ff5500"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
        </svg>
        <svg
          viewBox="0 0 1200 140"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            className="s2-to-s3-arc"
            d="M 80 100 Q 600 15 1120 100"
            fill="none"
            stroke="#ff5500"
            strokeWidth="2"
            strokeOpacity="0.35"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-[32px] bg-[#0a0a0c] border border-black/10 p-8 sm:p-12 text-center space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-white/15 text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-5 py-2">
            <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
            <Trophy className="w-4 h-4 text-[#ff5500]" />
            <span>STAGE 02 → STAGE 03 · THE FINAL STEP</span>
          </div>

          <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[56px] leading-[0.95] text-white max-w-4xl mx-auto tracking-tight">
            PREPARED ON THE PITCH.{' '}
            <span className="text-zinc-400">READY FOR THE PROFESSIONAL GAME</span>
            <span className="text-[#ff5500]">.</span>
          </h3>

          <div className="pt-1 flex justify-center">
            <a
              href="#professional-pathway"
              className="inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#ff5500] text-[#09090b] hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-wider px-7 py-3.5 transition-colors duration-200"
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


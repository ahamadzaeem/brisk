'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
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
      className="relative bg-gradient-to-b from-[#f3f1eb] via-[#1c1c20] to-[#09090b] text-white pt-14 sm:pt-16 pb-6 sm:pb-8 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 600 600"
          className="s2-s3-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-[0.1]"
        >
          <circle
            cx="300"
            cy="300"
            r="250"
            fill="none"
            stroke="#ffffff"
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
            strokeOpacity="0.45"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#0b0c10] border border-[#ff5500]/45 p-6 sm:p-12 lg:p-14 text-center space-y-5 sm:space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          {/* Epic Tunnel Walkout Background + Tactical Motion Overlays */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <Image
              src="/images/stages/stage-3-pathway.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 1440px"
              className="object-cover object-[50%_24%] opacity-55 transform-gpu"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/78 via-[#09090b]/58 to-[#09090b]/86" />
            <svg
              viewBox="0 0 600 600"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-25 animate-[spin_48s_linear_infinite]"
            >
              <circle cx="300" cy="300" r="240" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
              <circle cx="300" cy="300" r="175" fill="none" stroke="#ff5500" strokeWidth="1.1" strokeDasharray="6 12" />
            </svg>
            <div
              className="absolute -top-24 -left-24 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.22) 0%, transparent 70%)' }}
            />
            <div
              className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.16) 0%, transparent 70%)' }}
            />
          </div>

          <div className="relative z-10 inline-flex items-center gap-2 sm:gap-3 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-base lg:text-xl tracking-[0.14em] sm:tracking-[0.18em] px-5 sm:px-7 py-2.5 sm:py-3 shadow-[0_0_24px_rgba(255,85,0,0.4)]">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-[#ccff00] shrink-0" />
            <span>STAGE 02 → STAGE 03 · THE FINAL STEP</span>
          </div>

          <h3 className="relative z-10 font-display font-bold uppercase text-2xl sm:text-5xl lg:text-[56px] leading-[0.98] sm:leading-[0.95] text-white max-w-5xl mx-auto tracking-tight">
            <span className="block">PREPARED ON THE PITCH.</span>
            <span className="block text-[#ccff00] mt-1.5">
              READY FOR THE PROFESSIONAL GAME.
            </span>
          </h3>

          <div className="relative z-10 pt-1 flex justify-center">
            <a
              href="#professional-pathway"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-[#09090b] hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-wider px-7 py-3.5 transition-colors duration-200 shadow-[0_0_24px_rgba(204,255,0,0.3)]"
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


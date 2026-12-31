'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DIFFERENCE_STEPS = [
  'From the first assessment…',
  'to individualized development…',
  'to residential football and education…',
  'to professional trials…',
  'to club selection…',
  'to transition into professional football…',
  'and potentially through transfers, international opportunities & long-term career development.',
];

export function BriskDifference() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.bd-ring-cw', {
        rotation: 360,
        duration: 46,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.bd-ring-ccw', {
        rotation: -360,
        duration: 56,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.bd-trail', {
        strokeDashoffset: -420,
        duration: 10,
        repeat: -1,
        ease: 'none',
      });

      gsap.from('.bd-step-card', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.bd-steps-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="brisk-difference"
      className="relative bg-[#000000] text-white py-20 sm:py-24 overflow-hidden border-t border-white/10"
    >
      {/* Kinetic Stadium & Tactical Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 pitch-grid opacity-25" />
        <div
          className="absolute -top-36 -left-36 w-[620px] h-[620px] rounded-full animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute -bottom-36 -right-36 w-[680px] h-[680px] rounded-full animate-float-reverse"
          style={{
            background: 'radial-gradient(circle, rgba(204,255,0,0.13) 0%, transparent 68%)',
          }}
        />

        <svg viewBox="0 0 800 800" className="bd-ring-cw absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] opacity-[0.08]">
          <circle cx="400" cy="400" r="350" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="10 14" />
          <circle cx="400" cy="400" r="260" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 10" />
        </svg>
        <svg viewBox="0 0 800 800" className="bd-ring-ccw absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-[0.07]">
          <circle cx="400" cy="400" r="280" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="14 12" />
        </svg>

        <svg viewBox="0 0 1440 600" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            className="bd-trail"
            d="M -120 480 C 360 320, 960 180, 1560 80"
            fill="none"
            stroke="#ff5500"
            strokeOpacity="0.26"
            strokeWidth="2"
            strokeDasharray="180 260"
          />
          <path
            className="bd-trail"
            d="M -100 140 C 420 260, 980 420, 1540 520"
            fill="none"
            stroke="#ccff00"
            strokeOpacity="0.2"
            strokeWidth="1.8"
            strokeDasharray="160 280"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Centered Monumental Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <p className="text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-[#ff5500]">
            // THE BRISK DIFFERENCE
          </p>
          <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-[64px] leading-[0.94] text-white">
            MOST ACADEMIES HELP DEVELOP PLAYERS.
            <span className="block text-[#ccff00] mt-1">
              BRISK WANTS TO BUILD A PATHWAY.
            </span>
          </h2>
        </div>

        {/* 7-Step Flowing Kinetic Pathway Ribbon (Zero Card Boxes) */}
        <div className="bd-steps-grid relative rounded-3xl bg-[rgba(10,12,16,0.60)] border border-white/15 p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {DIFFERENCE_STEPS.map((step, i) => (
              <React.Fragment key={step}>
                <div className="bd-step-card group inline-flex items-center gap-3 rounded-full bg-black/80 border border-white/15 hover:border-[#ccff00] px-5 py-3 transition-all duration-300 hover:-translate-y-0.5">
                  <span className="font-display font-bold text-base text-[#ccff00] tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="text-sm sm:text-base text-white font-medium">
                    {step}
                  </span>
                </div>
                {i < DIFFERENCE_STEPS.length - 1 && (
                  <span className="text-[#ff5500] font-display font-bold text-lg select-none" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bold Closing Commitment + Tagline */}
        <div className="rounded-3xl bg-[rgba(10,16,23,0.64)] border border-white/15 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-display font-bold uppercase text-xl sm:text-2xl text-white leading-snug">
              BRISK DOESN’T WANT TO BE JUST THE PLACE WHERE YOUR FOOTBALL JOURNEY STARTED.
            </p>
            <p className="text-base sm:text-lg text-[#ccff00] font-semibold">
              WE WANT TO BE PART OF THE JOURNEY THAT TAKES YOU FORWARD.
            </p>
          </div>

          <div className="lg:text-right space-y-1 border-t lg:border-t-0 lg:border-l border-white/12 pt-4 lg:pt-0 lg:pl-8">
            <p className="font-display font-bold uppercase text-xl sm:text-2xl tracking-wider text-white">
              DEVELOP. <span className="text-[#ff5500]">PREPARE.</span>{' '}
              <span className="text-[#ccff00]">LAUNCH.</span> ADVANCE.
            </p>
            <p className="text-xs sm:text-sm font-display font-bold uppercase tracking-[0.16em] text-slate-300">
              BRISK PRO FOOTBALL MASTERY ·{' '}
              <span className="text-[#ccff00]">From Potential to Professional. And Beyond.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

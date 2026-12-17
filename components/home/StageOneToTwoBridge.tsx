'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Compass, Flame, ShieldCheck, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function DetailedFootballSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="80" cy="80" r="66" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="6 6" />
      {/* Center pentagon */}
      <polygon
        points="80,42 114,66 101,106 59,106 46,66"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="3"
      />
      {/* Seam spokes */}
      <line x1="80" y1="42" x2="80" y2="8" stroke="currentColor" strokeWidth="2.6" />
      <line x1="114" y1="66" x2="148" y2="54" stroke="currentColor" strokeWidth="2.6" />
      <line x1="101" y1="106" x2="126" y2="138" stroke="currentColor" strokeWidth="2.6" />
      <line x1="59" y1="106" x2="34" y2="138" stroke="currentColor" strokeWidth="2.6" />
      <line x1="46" y1="66" x2="12" y2="54" stroke="currentColor" strokeWidth="2.6" />
      {/* Outer partial hex seams */}
      <path d="M 56 14 L 80 18 L 104 14" stroke="currentColor" strokeWidth="2.2" />
      <path d="M 140 34 L 144 56 L 152 76" stroke="currentColor" strokeWidth="2.2" />
      <path d="M 140 124 L 122 135 L 104 149" stroke="currentColor" strokeWidth="2.2" />
      <path d="M 56 149 L 38 135 L 20 124" stroke="currentColor" strokeWidth="2.2" />
      <path d="M 8 76 L 16 56 L 20 34" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function StageOneToTwoBridge() {
  const bridgeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = bridgeRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Giant Counter-Rotating Football & Tactical Rings on Scroll
      gsap.to('.bridge-ring-cw', {
        rotation: 220,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.bridge-ring-ccw', {
        rotation: -180,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // 2. Dual Kinetic Marquee Ribbons sliding in opposite directions on scroll
      gsap.fromTo(
        '.bridge-ribbon-left',
        { xPercent: 0 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        '.bridge-ribbon-right',
        { xPercent: -22 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );

      // 3. Parabolic Pitch Long-Pass Trajectory from Stage 01 -> Stage 02
      const passArc = el.querySelector<SVGPathElement>('.bridge-pass-arc');
      if (passArc) {
        const total = passArc.getTotalLength();
        gsap.set(passArc, { strokeDasharray: total, strokeDashoffset: total });
        gsap.to(passArc, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.bridge-pitch-arena',
            start: 'top 82%',
            end: 'bottom 50%',
            scrub: 0.6,
          },
        });
      }

      // Animate ball X/Y/Rotation across the isometric pitch
      const ballTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.bridge-pitch-arena',
          start: 'top 82%',
          end: 'bottom 50%',
          scrub: 0.6,
        },
      });
      ballTl
        .fromTo(
          '.bridge-hero-ball',
          { left: '10%', top: '68%', rotation: 0, scale: 0.85 },
          { left: '50%', top: '18%', rotation: 360, scale: 1.25, ease: 'power1.out', duration: 0.5 }
        )
        .to('.bridge-hero-ball', {
          left: '89%',
          top: '68%',
          rotation: 720,
          scale: 1,
          ease: 'power1.in',
          duration: 0.5,
        });

      // Continuous subtle pulse on pitch goal nodes
      gsap.to('.bridge-node-pulse', {
        scale: 1.65,
        opacity: 0,
        duration: 1.9,
        repeat: -1,
        ease: 'power2.out',
        transformOrigin: 'center center',
      });

      // 4. Staggered Story Reveal (safe with immediateRender: false)
      gsap.from('.bridge-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bridgeRef}
      aria-label="Transition from Stage 1 Online Development to Stage 2 Residential Center"
      className="relative bg-[#000000] text-white pt-20 sm:pt-28 pb-0 overflow-hidden"
    >
      {/* =================================================================== */}
      {/* HEAVY KINETIC FOOTBALL DESIGN BACKDROP                              */}
      {/* =================================================================== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Giant Rotating Tactical Rings & Geometric Footballs */}
        <div className="bridge-ring-cw absolute -top-36 -left-36 w-[560px] h-[560px] text-[#ccff00]/[0.07]">
          <DetailedFootballSvg className="w-full h-full" />
        </div>
        <div className="bridge-ring-ccw absolute top-1/3 -right-44 w-[640px] h-[640px] text-[#ff5500]/[0.08]">
          <DetailedFootballSvg className="w-full h-full" />
        </div>

        {/* Center Concentric Pitch Circle Geometry */}
        <svg
          viewBox="0 0 1000 1000"
          className="bridge-ring-cw absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[920px] opacity-[0.09]"
        >
          <circle cx="500" cy="500" r="460" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="12 14" />
          <circle cx="500" cy="500" r="350" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="4 10" />
          <circle cx="500" cy="500" r="230" fill="none" stroke="#ff5500" strokeWidth="1.5" />
          <line x1="40" y1="500" x2="960" y2="500" stroke="#ffffff" strokeWidth="1" strokeDasharray="8 8" />
          <line x1="500" y1="40" x2="500" y2="960" stroke="#ffffff" strokeWidth="1" strokeDasharray="8 8" />
        </svg>

        {/* Stadium Floodlight Cones (Zero GPU Blur Filter — Pure Radial Gradients) */}
        <div
          className="absolute top-0 left-1/4 w-[620px] h-[620px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.35) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-32 right-1/4 w-[660px] h-[660px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.38) 0%, transparent 70%)' }}
        />
      </div>

      {/* =================================================================== */}
      {/* KINETIC COUNTER-SLIDING FOOTBALL RIBBON STRIPS                      */}
      {/* =================================================================== */}
      <div className="relative z-10 py-4 border-y border-white/10 bg-white/[0.02] overflow-hidden select-none">
        <div className="bridge-ribbon-left flex whitespace-nowrap gap-10 font-display font-bold uppercase text-xl sm:text-2xl tracking-[0.18em] text-white/25">
          <span>POTENTIAL IS ONLY THE BEGINNING · DEVELOPMENT GIVES IT DIRECTION ·</span>
          <span className="text-[#ccff00]/60">STAGE 01 DEVELOP → STAGE 02 PREPARE ·</span>
          <span>POTENTIAL IS ONLY THE BEGINNING · DEVELOPMENT GIVES IT DIRECTION ·</span>
          <span className="text-[#ff5500]/60">STAGE 01 DEVELOP → STAGE 02 PREPARE ·</span>
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-20 space-y-24 sm:space-y-28">
        {/* ================================================================= */}
        {/* BEAT 1: THE FOUNDATION OF THE JOURNEY                             */}
        {/* ================================================================= */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-5">
            <div className="bridge-reveal inline-flex items-center gap-3.5 rounded-full bg-[#ff5500] text-white px-8 sm:px-10 py-4 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              <Compass className="w-7 h-7 sm:w-9 sm:h-9 text-white shrink-0" />
              <span className="text-3xl sm:text-5xl lg:text-[56px] leading-none font-display font-bold tracking-[0.08em] uppercase text-white">
                THE FOUNDATION OF THE JOURNEY
              </span>
            </div>

            <h2 className="bridge-reveal font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[68px] leading-[0.93] tracking-tight text-white">
              POTENTIAL IS ONLY THE BEGINNING.
              <span className="block text-[#ccff00] mt-1">
                DEVELOPMENT IS WHAT GIVES IT DIRECTION.
              </span>
            </h2>
          </div>

          <div className="bridge-reveal max-w-3xl mx-auto space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed bg-[#090e15] border border-white/12 rounded-3xl p-7 sm:p-9 text-left">
            <p className="text-white font-semibold">
              At Brisk, we believe the starting point is never the destination.
            </p>
            <p>
              Stage 1 is where we understand the player, identify potential and build the
              foundations required for meaningful development.
            </p>
            <p className="border-l-4 border-[#ccff00] pl-4 text-[#ccff00] font-medium">
              It is where the player begins to understand what they can become — and what it will
              take to get there.
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* BEAT 2: INTERACTIVE SCROLL-SCRUBBED PITCH TRAJECTORY ARENA        */}
        {/* ================================================================= */}
        <div className="bridge-pitch-arena relative rounded-[32px] bg-gradient-to-b from-[#0b131b]/90 via-[#070b10]/95 to-[#0d1612]/95 border border-white/15 p-6 sm:p-10 lg:p-14 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
          {/* Top excitement header */}
          <div className="relative z-20 text-center max-w-3xl mx-auto space-y-3 mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-2.5 text-base sm:text-lg font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
              <Flame className="w-5 h-5" />
              <span>THIS IS WHERE THE JOURNEY BECOMES MORE EXCITING</span>
            </span>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-6xl leading-[0.95] text-white">
              FROM <span className="text-[#ff5500]">TRAINING THE GAME</span> TO{' '}
              <span className="text-[#ccff00]">LIVING THE GAME.</span>
            </h3>
            <div className="space-y-2.5 text-base sm:text-lg leading-relaxed">
              <p className="text-white font-semibold">The foundation is now in place.</p>
              <p className="text-slate-200">
                The next step is to take that development beyond the online environment and into a
                setting where football, education, performance and professional preparation become
                part of everyday life.
              </p>
            </div>
          </div>

          {/* Isometric Pitch Flight Diagram */}
          <div className="relative h-[240px] sm:h-[300px] w-full rounded-2xl border border-white/10 bg-black/50 overflow-hidden">
            {/* Turf stripe subtle pattern */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(204,255,0,0.04) 0px, rgba(204,255,0,0.04) 64px, transparent 64px, transparent 128px)',
              }}
            />

            <svg
              viewBox="0 0 1200 320"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              {/* Pitch markings */}
              <rect x="36" y="24" width="1128" height="272" rx="12" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
              <line x1="600" y1="24" x2="600" y2="296" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
              <circle cx="600" cy="160" r="68" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <rect x="36" y="88" width="130" height="144" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
              <rect x="1034" y="88" width="130" height="144" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />

              {/* Base dotted flight guide */}
              <path
                d="M 120 220 Q 600 -30 1080 220"
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="3"
                strokeDasharray="8 10"
              />

              {/* Scroll-scrubbed glowing trajectory arc */}
              <path
                className="bridge-pass-arc"
                d="M 120 220 Q 600 -30 1080 220"
                fill="none"
                stroke="#ccff00"
                strokeWidth="5"
                strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 12px rgba(204,255,0,0.65))' }}
              />

              {/* Stage 1 Origin Node */}
              <circle className="bridge-node-pulse" cx="120" cy="220" r="22" fill="none" stroke="#ff5500" strokeWidth="2" />
              <circle cx="120" cy="220" r="9" fill="#ff5500" />

              {/* Stage 2 Destination Node */}
              <circle className="bridge-node-pulse" cx="1080" cy="220" r="24" fill="none" stroke="#ccff00" strokeWidth="2" />
              <circle cx="1080" cy="220" r="10" fill="#ccff00" />
            </svg>

            {/* Travelling Hero Football */}
            <div
              className="bridge-hero-ball pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black border-2 border-[#ccff00] text-[#ccff00] flex items-center justify-center shadow-[0_0_35px_rgba(204,255,0,0.85)] z-20"
              style={{ left: '10%', top: '68%' }}
            >
              <DetailedFootballSvg className="w-11 h-11" />
            </div>

            {/* Origin & Destination Labels */}
            <div className="absolute bottom-4 left-4 sm:left-8 z-20 rounded-xl bg-black/80 backdrop-blur-md border border-[#ff5500]/50 px-3.5 py-2">
              <p className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-[#ff5500]">
                STAGE 01 · FOUNDATION
              </p>
              <p className="font-display font-bold uppercase text-sm sm:text-base text-white">
                ONLINE DEVELOPMENT
              </p>
            </div>

            <div className="absolute bottom-4 right-4 sm:right-8 z-20 rounded-xl bg-black/80 backdrop-blur-md border border-[#ccff00]/60 px-3.5 py-2 text-right">
              <p className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-[#ccff00]">
                STAGE 02 · IMMERSION
              </p>
              <p className="font-display font-bold uppercase text-sm sm:text-base text-white">
                RESIDENTIAL CENTER
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* BEAT 3: GRAND GATEWAY PORTAL MORPHING INTO STAGE 2 (#f3f1eb)        */}
      {/* =================================================================== */}
      <div className="relative z-20 bg-gradient-to-b from-transparent via-[#0c1116] to-[#f3f1eb] pt-6 pb-16 sm:pb-20 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="rounded-[32px] bg-[#070b0f] border-2 border-[#ccff00]/50 p-8 sm:p-12 lg:p-16 text-center space-y-8 shadow-[0_30px_80px_rgba(0,0,0,0.55)] relative overflow-hidden">
            {/* Campus Background Image + Dark Scrim */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src="/images/brisk-residential-campus.jpg"
                alt="Brisk Residential Development Center Campus"
                fill
                sizes="(max-width: 1024px) 100vw, 1440px"
                className="object-cover object-center opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070b0f]/70 via-[#070b0f]/45 to-[#070b0f]/75" />
            </div>

            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#ccff00] z-10"
              aria-hidden="true"
            />

            <div className="relative z-10 space-y-3 max-w-4xl mx-auto">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-5 py-1.5">
                <Sparkles className="w-4 h-4" />
                <span>WELCOME TO THE NEXT STAGE</span>
              </p>

              <h3 className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[70px] leading-[0.93] text-white pt-2">
                WELCOME TO BRISK{' '}
                <span className="text-[#ccff00]">RESIDENTIAL DEVELOPMENT CENTER</span>
              </h3>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-2 text-left">
              {[
                {
                  num: '01',
                  text: 'Where development becomes preparation.',
                  accent: '#ff5500',
                },
                {
                  num: '02',
                  text: 'Where potential is transformed into performance.',
                  accent: '#ccff00',
                },
                {
                  num: '03',
                  text: 'Where every day is designed to bring the player closer to the professional game.',
                  accent: '#ff5500',
                },
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className="rounded-2xl bg-white/[0.04] border border-white/12 p-6 flex items-start gap-4"
                >
                  <ShieldCheck
                    className="w-6 h-6 flex-shrink-0 mt-0.5"
                    style={{ color: pillar.accent }}
                  />
                  <p className="font-display font-bold uppercase text-lg sm:text-xl text-white leading-snug">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative z-10 pt-2 flex justify-center">
              <a
                href="#residential-development"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] hover:bg-[#ff6a1f] text-white font-display font-bold uppercase text-sm tracking-wider px-7 py-3.5 transition-all shadow-[0_0_28px_rgba(255,85,0,0.45)]"
              >
                <span>Enter Stage 2 Residential Center</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Compass, Flame, ShieldCheck, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function DetailedFootballSvg({ className }: { className?: string }) {
  return (
    <div
      className={`relative rounded-full overflow-hidden border border-white/20 ${className ?? ''}`}
      aria-hidden="true"
    >
      <Image
        src="/images/brisk-modern-ball.jpg"
        alt=""
        fill
        sizes="640px"
        className="object-cover scale-[1.12]"
      />
    </div>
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
        {/* Giant Rotating Tactical Rings & Modern Match Balls */}
        <div className="bridge-ring-cw absolute top-6 left-4 sm:left-10 w-[200px] h-[200px] sm:w-[270px] sm:h-[270px] opacity-25">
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

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-2 sm:pt-4 pb-16 sm:pb-20 space-y-14 sm:space-y-24">
        {/* ================================================================= */}
        {/* BEAT 1: THE FOUNDATION OF THE JOURNEY                             */}
        {/* ================================================================= */}
        <div className="relative max-w-6xl mx-auto text-center space-y-8 py-8 sm:py-12 px-4 sm:px-8 rounded-[32px] overflow-hidden">
          {/* Subtle Atmospheric Background & Animated Tactical Elements */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/images/stages/stage-1-online.jpg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.18] transform-gpu"
              style={{ WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)', maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06090e]/70 via-[#06090e]/55 to-[#06090e]/85" />
            {/* Rotating Center-Circle Tactical Rings */}
            <svg
              viewBox="0 0 600 600"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[620px] sm:h-[620px] opacity-25 animate-[spin_58s_linear_infinite]"
            >
              <circle cx="300" cy="300" r="260" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
              <circle cx="300" cy="300" r="190" fill="none" stroke="#ff5500" strokeWidth="1.1" strokeDasharray="6 12" />
            </svg>
            {/* Curved Pitch Passing Arcs & Pulsing Waypoints */}
            <svg
              viewBox="0 0 1200 420"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full opacity-40"
            >
              <path d="M-20 360 Q 320 60, 600 220 T 1220 90" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="7 10" />
              <path d="M-20 120 Q 380 390, 640 200 T 1220 330" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="6 11" />
              <circle cx="240" cy="186" r="4.5" fill="#ccff00" className="animate-pulse" />
              <circle cx="940" cy="164" r="4.5" fill="#ff5500" className="animate-pulse" />
            </svg>
          </div>

          <div className="relative z-10 space-y-4 sm:space-y-5">
            <div className="bridge-reveal inline-flex items-center gap-2 sm:gap-3 rounded-full bg-[#ff5500] text-white px-5 sm:px-10 py-2.5 sm:py-3.5 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              <span className="text-base sm:text-3xl lg:text-[44px] leading-tight sm:leading-none font-display font-bold uppercase tracking-[0.06em] text-white">
                THE FOUNDATION OF THE JOURNEY
              </span>
            </div>

            <h2 className="bridge-reveal font-display font-bold uppercase text-2xl sm:text-5xl lg:text-[54px] leading-[1.02] sm:leading-[0.98] tracking-tight text-white">
              <span className="block lg:whitespace-nowrap">POTENTIAL IS ONLY THE BEGINNING.</span>
              <span className="block lg:whitespace-nowrap text-[#ccff00] mt-1.5">
                DEVELOPMENT IS WHAT GIVES IT DIRECTION.
              </span>
            </h2>
          </div>

          <div className="relative z-10 bridge-reveal max-w-3xl mx-auto space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed text-center">
            <p className="text-white font-semibold">
              At Brisk, we believe the starting point is never the destination.
            </p>
            <p>
              Stage 1 is where we understand the player, identify potential and build the
              foundations required for meaningful development.
            </p>
            <p className="text-[#ccff00] font-medium">
              It is where the player begins to understand what they can become — and what it will
              take to get there.
            </p>
          </div>
        </div>

        {/* KINETIC COUNTER-SLIDING FOOTBALL RIBBON STRIP (Below Foundation of the Journey) */}
        <div className="-mx-5 sm:-mx-8 lg:-mx-12 py-4 border-y border-white/10 bg-white/[0.02] overflow-hidden select-none">
          <div className="bridge-ribbon-left flex whitespace-nowrap gap-10 font-display font-bold uppercase text-xl sm:text-2xl tracking-[0.18em] text-white/25">
            <span>POTENTIAL IS ONLY THE BEGINNING · DEVELOPMENT GIVES IT DIRECTION ·</span>
            <span className="text-[#ccff00]/60">STAGE 01 DEVELOP → STAGE 02 PREPARE ·</span>
            <span>POTENTIAL IS ONLY THE BEGINNING · DEVELOPMENT GIVES IT DIRECTION ·</span>
            <span className="text-[#ff5500]/60">STAGE 01 DEVELOP → STAGE 02 PREPARE ·</span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* BEAT 2: INTERACTIVE SCROLL-SCRUBBED PITCH TRAJECTORY ARENA        */}
        {/* ================================================================= */}
        <div className="bridge-pitch-arena relative rounded-[32px] bg-gradient-to-b from-[#0b131b]/90 via-[#070b10]/95 to-[#0d1612]/95 border border-white/15 p-6 sm:p-10 lg:p-14 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
          {/* Top excitement header */}
          <div className="relative z-20 text-center max-w-4xl mx-auto space-y-4 mb-8 sm:mb-10">
            <span className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ff5500] text-white text-base sm:text-xl lg:text-2xl lg:whitespace-nowrap leading-none font-display font-bold uppercase tracking-tight px-6 sm:px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
              <span>THIS IS WHERE THE JOURNEY BECOMES MORE EXCITING</span>
            </span>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-6xl leading-[0.95] text-white">
              FROM <span className="text-[#ff5500]">TRAINING THE GAME</span> TO{' '}
              <span className="text-[#ccff00]">LIVING THE GAME.</span>
            </h3>
            <div className="max-w-4xl mx-auto space-y-2.5 text-base sm:text-lg leading-relaxed">
              <p className="text-white font-semibold">The foundation is now in place.</p>
              <p className="text-slate-200">
                The next step is to take that development beyond the online environment and into a
                setting where football, education, performance and professional preparation become
                part of everyday life.
              </p>
            </div>
          </div>

          {/* Mobile: Clean Vertical Stage 01 -> Stage 02 Transition Flow */}
          <div className="md:hidden flex flex-col items-center gap-0 py-2">
            <div className="w-full rounded-2xl bg-black/90 border border-[#ff5500]/60 px-5 py-4 text-center shadow-[0_10px_28px_rgba(255,85,0,0.18)]">
              <p className="text-[11px] font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                STAGE 01 · FOUNDATION
              </p>
              <p className="font-display font-bold uppercase text-xl text-white mt-1">
                ONLINE DEVELOPMENT
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Personalized assessment, coaching &amp; daily discipline
              </p>
            </div>

            {/* Vertical Animated Connector Track */}
            <div className="relative h-32 w-full flex items-center justify-center">
              <div className="h-full w-[3px] rounded-full bg-gradient-to-b from-[#ff5500] via-[#ccff00] to-[#ccff00] opacity-70" />
              <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black border-2 border-[#ccff00] flex items-center justify-center shadow-[0_0_24px_rgba(204,255,0,0.7)] animate-bounce">
                <DetailedFootballSvg className="w-9 h-9" />
              </div>
              <ArrowDown className="absolute -bottom-1 w-5 h-5 text-[#ccff00]" />
            </div>

            <div className="w-full rounded-2xl bg-black/90 border border-[#ccff00]/65 px-5 py-4 text-center shadow-[0_10px_28px_rgba(204,255,0,0.16)]">
              <p className="text-[11px] font-display font-bold uppercase tracking-[0.22em] text-[#ccff00]">
                STAGE 02 · IMMERSION
              </p>
              <p className="font-display font-bold uppercase text-xl text-white mt-1">
                RESIDENTIAL CENTER
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Full-time football, schooling, sports science &amp; pro exposure
              </p>
            </div>
          </div>

          {/* Desktop/Tablet: Isometric Pitch Flight Diagram */}
          <div className="hidden md:block relative h-[260px] lg:h-[300px] w-full rounded-2xl border border-white/10 bg-black/50 overflow-hidden">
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
            <div className="absolute bottom-4 left-4 sm:left-8 z-20 rounded-xl bg-black/90 border border-[#ff5500]/50 px-3.5 py-2">
              <p className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-[#ff5500]">
                STAGE 01 · FOUNDATION
              </p>
              <p className="font-display font-bold uppercase text-sm sm:text-base text-white">
                ONLINE DEVELOPMENT
              </p>
            </div>

            <div className="absolute bottom-4 right-4 sm:right-8 z-20 rounded-xl bg-black/90 border border-[#ccff00]/60 px-3.5 py-2 text-right">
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
                className="object-cover object-center opacity-70 transform-gpu"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070b0f]/68 via-[#070b0f]/42 to-[#070b0f]/74" />
            </div>

            <span className="pointer-events-none absolute bottom-3 right-5 z-20 text-[10px] uppercase tracking-[0.16em] text-white/60 font-medium">
              Architectural Design Concept
            </span>

            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#ccff00] z-10"
              aria-hidden="true"
            />

            <div className="relative z-10 space-y-4 max-w-5xl mx-auto">
              <p className="inline-flex items-center gap-2 sm:gap-3 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-sm sm:text-2xl lg:text-3xl tracking-[0.12em] px-5 sm:px-8 py-2.5 sm:py-3.5 shadow-[0_0_28px_rgba(204,255,0,0.4)]">
                <Sparkles className="w-4 h-4 sm:w-7 sm:h-7 shrink-0" />
                <span>WELCOME TO THE NEXT STAGE</span>
              </p>

              <h3 className="font-display font-bold uppercase text-2xl sm:text-5xl lg:text-[70px] leading-[0.96] text-white pt-2">
                <span className="block">WELCOME TO</span>
                <span className="block text-[#ccff00] mt-1">
                  BRISK RESIDENTIAL DEVELOPMENT CENTER
                </span>
              </h3>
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


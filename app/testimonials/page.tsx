'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Quote,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import {
  PlayerFaceCutout,
  TestimonialCard,
} from '@/components/shared/TestimonialCard';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';
import { PLAYER_TESTIMONIALS, PlayerTestimonial } from '@/data/testimonials';

gsap.registerPlugin(ScrollTrigger);

/* ========================================================================= */
/* 60FPS SUBTLE TACTICAL PITCH CANVAS (AUTO-PAUSED OFF-SCREEN)               */
/* ========================================================================= */

function WallTacticalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    const nodes = [
      { x: 0.12, y: 0.32 },
      { x: 0.26, y: 0.68 },
      { x: 0.38, y: 0.26 },
      { x: 0.5, y: 0.54 },
      { x: 0.64, y: 0.28 },
      { x: 0.76, y: 0.66 },
      { x: 0.88, y: 0.34 },
    ].map((p, i) => ({ ...p, phase: i * 0.85 }));

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const r = Math.min(w, h) * 0.28;

      ctx.strokeStyle = 'rgba(204, 255, 0, 0.08)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([5, 8]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(w * 0.08, cy);
      ctx.lineTo(w * 0.92, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      const pts = nodes.map((n) => ({
        x: n.x * w + Math.sin(time * 0.0009 + n.phase) * 10,
        y: n.y * h + Math.cos(time * 0.001 + n.phase) * 8,
      }));

      ctx.strokeStyle = 'rgba(204, 255, 0, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
        ctx.stroke();
      }

      pts.forEach((p, idx) => {
        drawGlowDot(
          ctx,
          p.x,
          p.y,
          2.4,
          idx % 2 === 0 ? '#ccff00' : '#ff5500',
          0.55
        );
      });

      const total = pts.length - 1;
      const raw = ((time * 0.00045) % total + total) % total;
      const seg = Math.floor(raw);
      const frac = raw - seg;
      const bx = pts[seg].x + (pts[seg + 1].x - pts[seg].x) * frac;
      const by = pts[seg].y + (pts[seg + 1].y - pts[seg].y) * frac;
      drawGlowDot(ctx, bx, by, 3.6, '#ccff00', 0.92);
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
}

/* ========================================================================= */
/* DECORATIVE SCROLL-SPINNING MODERN FOOTBALL                                */
/* ========================================================================= */

function TacticalFootballSVG({ accent = 'lime' }: { accent?: 'lime' | 'orange' }) {
  const stroke = accent === 'lime' ? '#ccff00' : '#ff5500';
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="rgba(8,11,17,0.8)"
        stroke={stroke}
        strokeOpacity="0.34"
        strokeWidth="1.5"
      />
      <circle
        cx="60"
        cy="60"
        r="45"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeDasharray="5 5"
        strokeWidth="1"
      />
      <polygon
        points="60,36 81,51 73,76 47,76 39,51"
        fill={stroke}
        fillOpacity="0.14"
        stroke={stroke}
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <line x1="60" y1="36" x2="60" y2="8" stroke={stroke} strokeOpacity="0.34" strokeWidth="1.2" />
      <line x1="81" y1="51" x2="109" y2="42" stroke={stroke} strokeOpacity="0.34" strokeWidth="1.2" />
      <line x1="73" y1="76" x2="92" y2="100" stroke={stroke} strokeOpacity="0.34" strokeWidth="1.2" />
      <line x1="47" y1="76" x2="28" y2="100" stroke={stroke} strokeOpacity="0.34" strokeWidth="1.2" />
      <line x1="39" y1="51" x2="11" y2="42" stroke={stroke} strokeOpacity="0.34" strokeWidth="1.2" />
    </svg>
  );
}

/* ========================================================================= */
/* MAIN BRISK "WALL OF INDIAN FOOTBALLERS" SMOOTH-SCROLL PARALLAX PAGE       */
/* ========================================================================= */

export default function TestimonialsPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightPlayer, setSpotlightPlayer] = useState<{
    player: PlayerTestimonial;
    index: number;
  } | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [showHud, setShowHud] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLElement>(null);
  const gridVelocityRef = useRef<HTMLDivElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colCenterRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);
  const watermark1Ref = useRef<HTMLDivElement>(null);
  const watermark2Ref = useRef<HTMLDivElement>(null);

  const filteredWithIndex = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLAYER_TESTIMONIALS.map((item, idx) => ({
      item,
      originalIndex: idx + 1,
    })).filter(({ item }) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.testimony.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  // Split into 3 balanced columns for the staggered 3-column Wall on desktop
  const [colLeft, colCenter, colRight] = useMemo(() => {
    const left: typeof filteredWithIndex = [];
    const center: typeof filteredWithIndex = [];
    const right: typeof filteredWithIndex = [];

    filteredWithIndex.forEach((entry, idx) => {
      if (idx % 3 === 0) left.push(entry);
      else if (idx % 3 === 1) center.push(entry);
      else right.push(entry);
    });

    return [left, center, right];
  }, [filteredWithIndex]);

  // Hero Entrance + Hero Scroll Parallax + Global Scroll Progress & Velocity Wave
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let settleTimer: number | undefined;

    const ctx = gsap.context(() => {
      gsap.from('.wall-hero-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle hero depth recession as user scrolls down into the wall
      if (heroInnerRef.current) {
        gsap.to(heroInnerRef.current, {
          y: -46,
          opacity: 0.42,
          ease: 'none',
          scrollTrigger: {
            trigger: heroInnerRef.current,
            start: 'top 14%',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      }

      // Smooth velocity-driven organic tilt wave on the 3-column grid
      const skewSetter = gridVelocityRef.current
        ? gsap.quickTo(gridVelocityRef.current, 'skewY', {
            duration: 0.35,
            ease: 'power3.out',
          })
        : null;

      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setScrollPct(self.progress);
          setShowHud(self.progress > 0.055);

          if (skewSetter) {
            const rawVel = self.getVelocity() / -2400;
            const clamped = Math.max(-1.35, Math.min(1.35, rawVel));
            skewSetter(clamped);

            if (settleTimer) window.clearTimeout(settleTimer);
            settleTimer = window.setTimeout(() => {
              skewSetter(0);
            }, 140);
          }
        },
      });

      // Flanking scroll-spinning tactical footballs
      gsap.utils.toArray<HTMLElement>('.wall-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 640 : -640,
          y: idx % 2 === 0 ? -120 : 120,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      });

      // Horizontal scrubbed stadium watermarks behind the wall
      if (watermark1Ref.current && wallRef.current) {
        gsap.fromTo(
          watermark1Ref.current,
          { xPercent: -14 },
          {
            xPercent: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: wallRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      if (watermark2Ref.current && wallRef.current) {
        gsap.fromTo(
          watermark2Ref.current,
          { xPercent: 14 },
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: wallRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, root);

    return () => {
      if (settleTimer) window.clearTimeout(settleTimer);
      ctx.revert();
    };
  }, []);

  // 3-Column Differential Scroll-Velocity Parallax + Scrubbed 3D Card Emergence + Center Focus Glow
  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Scrubbed 3D perspective rise & scale as each card enters the viewport
      gsap.utils.toArray<HTMLElement>('.wall-card-item').forEach((cardWrap) => {
        gsap.fromTo(
          cardWrap,
          {
            y: 54,
            scale: 0.94,
            opacity: 0.16,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardWrap,
              start: 'top 98%',
              end: 'top 74%',
              scrub: 0.35,
            },
          }
        );

        // 2. Auto-illuminate card border & neon top bar when passing through center reading band
        const article = cardWrap.querySelector<HTMLElement>('.testimonial-wall-card');
        if (article) {
          ScrollTrigger.create({
            trigger: cardWrap,
            start: 'top 56%',
            end: 'bottom 44%',
            onToggle: (self) => {
              if (self.isActive) {
                article.setAttribute('data-focus', 'true');
              } else {
                article.removeAttribute('data-focus');
              }
            },
          });
        }
      });

      // 3. Desktop 3-column differential scroll-velocity parallax glide
      if (!searchQuery.trim() && filteredWithIndex.length >= 12) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          if (colLeftRef.current) {
            gsap.fromTo(
              colLeftRef.current,
              { y: -24 },
              {
                y: 48,
                ease: 'none',
                scrollTrigger: {
                  trigger: wall,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }

          if (colCenterRef.current) {
            gsap.fromTo(
              colCenterRef.current,
              { y: 78 },
              {
                y: -128,
                ease: 'none',
                scrollTrigger: {
                  trigger: wall,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }

          if (colRightRef.current) {
            gsap.fromTo(
              colRightRef.current,
              { y: 26 },
              {
                y: -58,
                ease: 'none',
                scrollTrigger: {
                  trigger: wall,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }
        });
      }
    }, wall);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filteredWithIndex.length, searchQuery]);

  const discoveredCount = Math.min(
    filteredWithIndex.length,
    Math.max(3, Math.ceil(scrollPct * filteredWithIndex.length))
  );

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#020305] text-white selection:bg-[#ccff00] selection:text-black overflow-x-clip"
    >
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />

      {/* =================================================================== */}
      {/* FLOATING LIVE WALL PROGRESS HUD (TOP CENTER ON DESKTOP + BACK-TOP)  */}
      {/* =================================================================== */}
      <div
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-40 hidden xl:flex items-center gap-3.5 rounded-full bg-[#090d14]/95 border border-white/15 px-4 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.7)] transition-all duration-300 ${
          showHud
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-display font-bold uppercase text-[11px] tracking-[0.18em] text-[#ccff00]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ccff00] animate-pulse" />
          WALL OF VOICES
        </span>

        <div className="w-28 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#ccff00] to-[#ff5500] transition-transform duration-150"
            style={{ transform: `scaleX(${Math.max(0.06, scrollPct)})` }}
          />
        </div>

        <span className="font-display font-bold uppercase text-[11px] tracking-[0.16em] text-slate-300">
          <span className="text-white">{discoveredCount}</span> /{' '}
          {filteredWithIndex.length} PLAYERS
        </span>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] hover:bg-[#ccff00] text-white hover:text-black font-display font-bold uppercase text-[10px] tracking-[0.15em] px-2.5 py-1 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3 h-3" />
          <span>Top</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* FIXED RIGHT-EDGE VERTICAL NEON SCROLL PROGRESS RAIL (DESKTOP)       */}
      {/* =================================================================== */}
      <div
        aria-hidden="true"
        className={`fixed right-3 lg:right-5 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-2 transition-opacity duration-300 ${
          showHud ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <span className="font-display font-bold text-[10px] tracking-[0.16em] text-[#ccff00]">
          {Math.round(scrollPct * 100)}%
        </span>
        <div className="w-[3px] h-32 rounded-full bg-white/10 overflow-hidden">
          <div
            className="w-full h-full origin-top bg-gradient-to-b from-[#ccff00] via-[#ccff00] to-[#ff5500]"
            style={{ transform: `scaleY(${Math.max(0.04, scrollPct)})` }}
          />
        </div>
        <span className="font-display font-bold text-[10px] tracking-[0.14em] text-slate-400">
          50
        </span>
      </div>

      {/* =================================================================== */}
      {/* CENTERED BRISK STADIUM HERO ("WALL OF INDIAN FOOTBALLERS.")         */}
      {/* =================================================================== */}
      <section className="relative pt-32 pb-12 sm:pt-36 sm:pb-14 overflow-hidden">
        <StadiumLighting />
        <LightTrails />
        <WallTacticalCanvas />
        <div
          className="pitch-grid pointer-events-none absolute inset-0 opacity-55"
          aria-hidden="true"
        />

        {/* Soft Pitch-Black Bottom Vignette Blending Directly into the Wall */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(2,3,5,0) 0%, rgba(2,3,5,1) 100%)',
          }}
          aria-hidden="true"
        />

        <div
          ref={heroInnerRef}
          className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-6 will-change-transform"
        >
          <div className="wall-hero-reveal flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-6 py-2 shadow-[0_0_26px_rgba(255,85,0,0.36)]">
              <Quote className="w-3.5 h-3.5" />
              PLAYER TESTIMONIALS
            </span>
          </div>

          <h1 className="wall-hero-reveal font-display font-bold uppercase leading-[0.92] text-5xl sm:text-7xl lg:text-[84px] tracking-tight text-white">
            WALL OF{' '}
            <span className="text-[#ccff00]">INDIAN FOOTBALLERS.</span>
          </h1>

          <p className="wall-hero-reveal mx-auto max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Real footballers. Real pathways. Hear directly from 50 players across India on how
            scientific coaching, structured mentorship and personalized training at BRISK PRO
            FOOTBALL MASTERY shape the journey to professional football.
          </p>

          {/* Centered Search & Live Squad Count Bar */}
          <div className="wall-hero-reveal pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-2xl mx-auto">
            <div className="relative w-full sm:flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ccff00]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any player name or keyword..."
                aria-label="Search player testimonials"
                className="w-full rounded-full bg-[#0b0f17] border border-white/15 focus:border-[#ccff00] pl-11 pr-10 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#0b0f17] border border-white/12 px-5 py-3.5 shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-[#ccff00]" />
              <span className="font-display font-bold uppercase text-xs tracking-[0.18em] text-slate-200">
                {filteredWithIndex.length} OF {PLAYER_TESTIMONIALS.length} VOICES
              </span>
            </div>
          </div>
        </div>

        {/* Sleek Single-Row Circular Face Cutout Quick-Preview Ribbon */}
        <div className="wall-hero-reveal relative z-10 mt-10 player-train-wrap overflow-hidden py-1">
          <div
            className="animate-player-train flex w-max gap-3.5 px-2"
            style={{ animationDuration: '78s' }}
          >
            {[...PLAYER_TESTIMONIALS, ...PLAYER_TESTIMONIALS].map((p, idx) => {
              const realIdx = idx % PLAYER_TESTIMONIALS.length;
              const isLime = realIdx % 2 === 0;
              return (
                <button
                  key={`ribbon-${p.id}-${idx}`}
                  type="button"
                  onClick={() =>
                    setSpotlightPlayer({ player: p, index: realIdx + 1 })
                  }
                  className={`group flex items-center gap-3 rounded-full bg-[#0a0e15]/95 border border-white/10 px-2.5 py-1.5 pr-4 transition-all hover:scale-[1.03] cursor-pointer ${
                    isLime ? 'hover:border-[#ccff00]/80' : 'hover:border-[#ff5500]/80'
                  }`}
                >
                  <PlayerFaceCutout
                    name={p.name}
                    image={p.image}
                    isLime={isLime}
                  />
                  <span className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.06em] text-slate-200 group-hover:text-white whitespace-nowrap">
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* THE 3-COLUMN SCROLL-VELOCITY PARALLAX WALL (ALL 50 TESTIMONIALS)    */}
      {/* =================================================================== */}
      <section
        ref={wallRef}
        className="relative pt-6 pb-28 sm:pb-36 px-5 sm:px-8 lg:px-12 bg-[#020305] overflow-hidden"
      >
        {/* Fast GPU-Safe Ambient Stadium Glow Pools (Zero CSS blur filter) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 16% 18%, rgba(204,255,0,0.06) 0%, transparent 38%), radial-gradient(circle at 84% 46%, rgba(255,85,0,0.06) 0%, transparent 40%), radial-gradient(circle at 22% 78%, rgba(204,255,0,0.055) 0%, transparent 38%)',
          }}
          aria-hidden="true"
        />

        {/* Horizontal Scroll-Scrubbed Giant Background Stadium Watermarks */}
        <div
          ref={watermark1Ref}
          className="pointer-events-none absolute inset-x-0 top-[28%] flex justify-center select-none will-change-transform"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[15vw] leading-none tracking-tighter text-white/[0.025] whitespace-nowrap">
            PRECISION · DISCIPLINE · MASTERY
          </span>
        </div>

        <div
          ref={watermark2Ref}
          className="pointer-events-none absolute inset-x-0 top-[66%] flex justify-center select-none will-change-transform"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[15vw] leading-none tracking-tighter text-[#ccff00]/[0.025] whitespace-nowrap">
            50 VOICES · INDIAN FOOTBALL
          </span>
        </div>

        {/* Flanking Scroll-Spinning Tactical Footballs */}
        <div className="wall-scroll-ball pointer-events-none hidden 2xl:block absolute top-[16%] left-5 w-32 h-32 opacity-45">
          <TacticalFootballSVG accent="lime" />
        </div>
        <div className="wall-scroll-ball pointer-events-none hidden 2xl:block absolute top-[50%] right-5 w-36 h-36 opacity-45">
          <TacticalFootballSVG accent="orange" />
        </div>
        <div className="wall-scroll-ball pointer-events-none hidden 2xl:block absolute top-[82%] left-6 w-32 h-32 opacity-40">
          <TacticalFootballSVG accent="lime" />
        </div>

        <div
          ref={gridVelocityRef}
          className="relative z-10 max-w-[1380px] mx-auto will-change-transform"
        >
          {filteredWithIndex.length > 0 ? (
            <>
              {/* Mobile & Tablet (<1024px): 1 / 2-Column Responsive Masonry */}
              <div className="columns-1 md:columns-2 gap-5 space-y-5 lg:hidden">
                {filteredWithIndex.map(({ item, originalIndex }) => (
                  <div key={item.id} className="wall-card-item break-inside-avoid">
                    <TestimonialCard
                      item={item}
                      accent={originalIndex % 2 === 1 ? 'lime' : 'orange'}
                      indexBadge={String(originalIndex).padStart(2, '0')}
                    />
                  </div>
                ))}
              </div>

              {/* Desktop (lg+): Staggered 3-Column Differential Scroll-Velocity Wall */}
              <div className="hidden lg:grid lg:grid-cols-3 lg:gap-6 xl:gap-7 items-start">
                {/* Column 1 (Left Wing — Downward Counter-Drift) */}
                <div ref={colLeftRef} className="space-y-6 xl:space-y-7 will-change-transform">
                  {colLeft.map(({ item, originalIndex }) => (
                    <div key={item.id} className="wall-card-item will-change-transform">
                      <TestimonialCard
                        item={item}
                        accent={originalIndex % 2 === 1 ? 'lime' : 'orange'}
                        indexBadge={String(originalIndex).padStart(2, '0')}
                      />
                    </div>
                  ))}
                </div>

                {/* Column 2 (Center Pitch — Staggered Offset + Strong Upward Parallax Glide) */}
                <div
                  ref={colCenterRef}
                  className={`space-y-6 xl:space-y-7 will-change-transform ${
                    !searchQuery.trim() ? 'pt-12' : ''
                  }`}
                >
                  {colCenter.map(({ item, originalIndex }) => (
                    <div key={item.id} className="wall-card-item will-change-transform">
                      <TestimonialCard
                        item={item}
                        accent={originalIndex % 2 === 1 ? 'lime' : 'orange'}
                        indexBadge={String(originalIndex).padStart(2, '0')}
                      />
                    </div>
                  ))}
                </div>

                {/* Column 3 (Right Wing — Intermediate Offset + Medium Upward Glide) */}
                <div
                  ref={colRightRef}
                  className={`space-y-6 xl:space-y-7 will-change-transform ${
                    !searchQuery.trim() ? 'pt-5' : ''
                  }`}
                >
                  {colRight.map(({ item, originalIndex }) => (
                    <div key={item.id} className="wall-card-item will-change-transform">
                      <TestimonialCard
                        item={item}
                        accent={originalIndex % 2 === 1 ? 'lime' : 'orange'}
                        indexBadge={String(originalIndex).padStart(2, '0')}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="max-w-xl mx-auto rounded-3xl bg-[#0a0e15] border border-white/12 p-12 text-center space-y-4">
              <p className="font-display font-bold uppercase text-2xl text-white">
                No matching player found
              </p>
              <p className="text-sm text-slate-400">
                Try searching with a different player name or keyword.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs tracking-[0.18em] px-6 py-3 transition-colors cursor-pointer"
              >
                Show All {PLAYER_TESTIMONIALS.length} Testimonials
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* CLOSING BRISK STADIUM CTA                                           */}
      {/* =================================================================== */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#060910] border-t border-white/10">
        <div className="max-w-[1380px] mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1726] via-[#090d15] to-[#160d08] border border-white/15 p-8 sm:p-14 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
            <LightTrails />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="space-y-4 max-w-2xl">
                <span className="inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.22em] text-[#ccff00]">
                  <span className="h-2 w-2 rounded-full bg-[#ccff00]" />
                  STEP ONTO THE BRISK PATHWAY
                </span>

                <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-6xl text-white">
                  READY TO BUILD{' '}
                  <span className="text-[#ccff00]">YOUR</span>{' '}
                  <span className="text-[#ff5500]">FOOTBALL FUTURE?</span>
                </h2>

                <p className="text-base text-slate-300 leading-relaxed">
                  Register your player profile with BRISK PRO FOOTBALL MASTERY and begin a
                  structured, scientific journey toward the professional game.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-8 py-4 transition-colors shadow-[0_0_28px_rgba(204,255,0,0.3)]"
                >
                  <span>Start Your Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-7 py-4 transition-colors"
                >
                  <span>Explore The Pathway</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SINGLE-PLAYER SPOTLIGHT MODAL (FROM TOP RIBBON CLICK)               */}
      {/* =================================================================== */}
      {spotlightPlayer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={spotlightPlayer.player.name}
          onClick={() => setSpotlightPlayer(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl space-y-3"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSpotlightPlayer(null)}
                aria-label="Close spotlight"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#ff5500] text-white font-display font-bold uppercase text-xs tracking-[0.16em] px-4 py-2 transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <TestimonialCard
              item={spotlightPlayer.player}
              accent={spotlightPlayer.index % 2 === 1 ? 'lime' : 'orange'}
              indexBadge={String(spotlightPlayer.index).padStart(2, '0')}
              size="lg"
              isActive
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

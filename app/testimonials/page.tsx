'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Flame,
  Quote,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { StadiumBackground } from '@/components/home/about/StadiumBackground';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { StadiumForeground } from '@/components/home/about/StadiumForeground';
import {
  PlayerFaceCutout,
  TestimonialCard,
} from '@/components/shared/TestimonialCard';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';
import { PLAYER_TESTIMONIALS, PlayerTestimonial } from '@/data/testimonials';

gsap.registerPlugin(ScrollTrigger);

/* ========================================================================= */
/* 5 SCROLL-CHOREOGRAPHED MATCHDAY ACTS (10 PLAYERS PER ACT = ALL 50)        */
/* ========================================================================= */

const ACT_1_PLAYERS = PLAYER_TESTIMONIALS.slice(0, 10);
const ACT_2_PLAYERS = PLAYER_TESTIMONIALS.slice(10, 20);
const ACT_3_PLAYERS = PLAYER_TESTIMONIALS.slice(20, 30);
const ACT_4_PLAYERS = PLAYER_TESTIMONIALS.slice(30, 40);
const ACT_5_PLAYERS = PLAYER_TESTIMONIALS.slice(40, 50);

const TRAIN_ROW_A = PLAYER_TESTIMONIALS.slice(0, 25);
const TRAIN_ROW_B = PLAYER_TESTIMONIALS.slice(25, 50);

const MATCHDAY_ACTS = [
  {
    id: 'act-1',
    num: '01',
    minute: "00' – 18'",
    tag: 'TUNNEL WALKOUT',
    range: 'VOICES 01 – 10',
    accent: 'lime' as const,
  },
  {
    id: 'act-2',
    num: '02',
    minute: "19' – 36'",
    tag: 'TACTICAL RADAR',
    range: 'VOICES 11 – 20',
    accent: 'orange' as const,
  },
  {
    id: 'act-3',
    num: '03',
    minute: "37' – 54'",
    tag: 'PASSING SPINE',
    range: 'VOICES 21 – 30',
    accent: 'lime' as const,
  },
  {
    id: 'act-4',
    num: '04',
    minute: "55' – 72'",
    tag: 'CHAMPIONS RAIL',
    range: 'VOICES 31 – 40',
    accent: 'orange' as const,
  },
  {
    id: 'act-5',
    num: '05',
    minute: "73' – 90'",
    tag: 'FINAL-THIRD SURGE',
    range: 'VOICES 41 – 50',
    accent: 'lime' as const,
  },
];

/* ========================================================================= */
/* 60FPS TACTICAL FORMATION CANVAS (AUTO-PAUSED OFF-SCREEN)                  */
/* ========================================================================= */

function StadiumFormationCanvas({
  theme = 'dark',
  opacityClass = 'opacity-70',
}: {
  theme?: 'dark' | 'light';
  opacityClass?: string;
}) {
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
      { x: 0.08, y: 0.5 },
      { x: 0.24, y: 0.2 },
      { x: 0.22, y: 0.42 },
      { x: 0.22, y: 0.58 },
      { x: 0.24, y: 0.8 },
      { x: 0.48, y: 0.25 },
      { x: 0.45, y: 0.5 },
      { x: 0.48, y: 0.75 },
      { x: 0.74, y: 0.22 },
      { x: 0.82, y: 0.5 },
      { x: 0.74, y: 0.78 },
    ].map((p, i) => ({ ...p, phase: i * 0.7 }));

    const sequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 4, 7, 9];
    const isLight = theme === 'light';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = Math.min(w, h) * 0.22;

      // Pitch center circle & halfway line
      ctx.strokeStyle = isLight
        ? 'rgba(101, 163, 13, 0.16)'
        : 'rgba(204, 255, 0, 0.09)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([5, 8]);
      ctx.strokeStyle = isLight
        ? 'rgba(15, 23, 42, 0.09)'
        : 'rgba(255, 255, 255, 0.07)';
      ctx.beginPath();
      ctx.moveTo(cx, h * 0.06);
      ctx.lineTo(cx, h * 0.94);
      ctx.stroke();
      ctx.setLineDash([]);

      const pts = nodes.map((n) => ({
        x: n.x * w + Math.sin(time * 0.001 + n.phase) * 9,
        y: n.y * h + Math.cos(time * 0.0011 + n.phase) * 8,
      }));

      // Formation pass links
      ctx.lineWidth = 1;
      ctx.strokeStyle = isLight
        ? 'rgba(15, 23, 42, 0.09)'
        : 'rgba(204, 255, 0, 0.08)';
      for (let i = 0; i < sequence.length - 1; i++) {
        const a = pts[sequence[i]];
        const b = pts[sequence[i + 1]];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      pts.forEach((p, idx) => {
        drawGlowDot(
          ctx,
          p.x,
          p.y,
          2.6,
          idx % 2 === 0
            ? isLight
              ? '#65a30d'
              : '#ccff00'
            : '#ff5500',
          isLight ? 0.55 : 0.65
        );
      });

      // Live traveling match ball along the passing sequence
      const total = sequence.length - 1;
      const raw = ((time * 0.00055) % total + total) % total;
      const seg = Math.floor(raw);
      const frac = raw - seg;
      const p0 = pts[sequence[seg]];
      const p1 = pts[sequence[seg + 1]];
      const bx = p0.x + (p1.x - p0.x) * frac;
      const by = p0.y + (p1.y - p0.y) * frac;

      drawGlowDot(
        ctx,
        bx,
        by,
        4,
        isLight ? '#ff5500' : '#ccff00',
        0.95
      );
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${opacityClass}`}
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
        fill="rgba(10,14,22,0.75)"
        stroke={stroke}
        strokeOpacity="0.35"
        strokeWidth="1.6"
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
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
      <line x1="60" y1="36" x2="60" y2="8" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.3" />
      <line x1="81" y1="51" x2="109" y2="42" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.3" />
      <line x1="73" y1="76" x2="92" y2="100" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.3" />
      <line x1="47" y1="76" x2="28" y2="100" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.3" />
      <line x1="39" y1="51" x2="11" y2="42" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.3" />
    </svg>
  );
}

/* ========================================================================= */
/* MAIN SCROLL-CHOREOGRAPHED TESTIMONIALS PAGE                               */
/* ========================================================================= */

export default function TestimonialsPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightPlayer, setSpotlightPlayer] = useState<{
    player: PlayerTestimonial;
    index: number;
  } | null>(null);

  // Live Scroll Telemetry State
  const [activeActIdx, setActiveActIdx] = useState(0);
  const [matchMinute, setMatchMinute] = useState(0);
  const [voicesDiscovered, setVoicesDiscovered] = useState(5);
  const [hudVisible, setHudVisible] = useState(false);
  const [act1Progress, setAct1Progress] = useState(1);
  const [act4Progress, setAct4Progress] = useState(31);
  const [activeRadarIdx, setActiveRadarIdx] = useState(0);

  const pageRef = useRef<HTMLDivElement>(null);
  const act1SectionRef = useRef<HTMLElement>(null);
  const act1TrackRef = useRef<HTMLDivElement>(null);
  const act1WatermarkRef = useRef<HTMLDivElement>(null);
  const act1BarRef = useRef<HTMLDivElement>(null);

  const act3SectionRef = useRef<HTMLElement>(null);
  const act3SpineRef = useRef<SVGLineElement>(null);
  const act3BallRef = useRef<HTMLDivElement>(null);

  const act4SectionRef = useRef<HTMLElement>(null);
  const act4TrackRef = useRef<HTMLDivElement>(null);
  const act4WatermarkRef = useRef<HTMLDivElement>(null);
  const act4BarRef = useRef<HTMLDivElement>(null);

  const act5SectionRef = useRef<HTMLElement>(null);
  const act5ColBRef = useRef<HTMLDivElement>(null);

  const filteredTestimonials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PLAYER_TESTIMONIALS;
    return PLAYER_TESTIMONIALS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.testimony.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const scrollToSection = (sectionId: string) => {
    setFinderOpen(false);
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ----------------------------------------------------------------------- */
  /* MASTER GSAP SCROLL CHOREOGRAPHY                                         */
  /* ----------------------------------------------------------------------- */
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero entrance stagger
      gsap.from('.t-hero-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 2. Global Match Clock & Voices Discovered scroll tracker
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress;
          setHudVisible(p > 0.055);
          setMatchMinute(Math.min(90, Math.round(p * 90)));
          setVoicesDiscovered(Math.min(50, Math.max(1, Math.ceil(p * 50))));
        },
      });

      // 3. Track which of the 5 Acts is currently active
      MATCHDAY_ACTS.forEach((act, idx) => {
        const el = document.getElementById(act.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setActiveActIdx(idx),
          onEnterBack: () => setActiveActIdx(idx),
        });
      });

      // 4. Scroll-spinning tactical footballs across sections
      gsap.utils.toArray<HTMLElement>('.t-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 540 : -540,
          y: idx % 2 === 0 ? -80 : 80,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.3,
          },
        });
      });

      // 5. Act 02 Tactical Radar active card tracker + crisp card entrances
      gsap.utils.toArray<HTMLElement>('.act2-card-wrap').forEach((cardEl, idx) => {
        ScrollTrigger.create({
          trigger: cardEl,
          start: 'top 58%',
          end: 'bottom 45%',
          onEnter: () => setActiveRadarIdx(idx),
          onEnterBack: () => setActiveRadarIdx(idx),
        });

        gsap.from(cardEl, {
          y: 36,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: cardEl,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 6. Act 03 Centerline Passing Spine draw + wing card sweeps
      if (act3SectionRef.current && act3SpineRef.current) {
        gsap.fromTo(
          act3SpineRef.current,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: act3SectionRef.current,
              start: 'top 62%',
              end: 'bottom 70%',
              scrub: 0.35,
            },
          }
        );

        if (act3BallRef.current) {
          gsap.fromTo(
            act3BallRef.current,
            { top: '0%' },
            {
              top: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: act3SectionRef.current,
                start: 'top 62%',
                end: 'bottom 70%',
                scrub: 0.35,
              },
            }
          );
        }
      }

      gsap.utils.toArray<HTMLElement>('.act3-left-card').forEach((card) => {
        gsap.from(card, {
          x: -44,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.act3-right-card').forEach((card) => {
        gsap.from(card, {
          x: 44,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 7. Desktop Pinned Horizontal Cinema Rails (Act 01 & Act 04) + Act 05 Dual-Velocity Parallax
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        // ACT 01 PINNED HORIZONTAL SCROLL (VOICES 01 - 10)
        if (act1SectionRef.current && act1TrackRef.current) {
          const getScrollAmount1 = () => {
            const track = act1TrackRef.current;
            if (!track) return 0;
            return Math.max(0, track.scrollWidth - window.innerWidth + 96);
          };

          gsap.to(act1TrackRef.current, {
            x: () => -getScrollAmount1(),
            ease: 'none',
            scrollTrigger: {
              trigger: act1SectionRef.current,
              start: 'top top',
              end: () => `+=${Math.max(2200, getScrollAmount1() * 0.95)}`,
              pin: true,
              scrub: 0.55,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const current = Math.min(10, Math.max(1, Math.ceil(self.progress * 10)));
                setAct1Progress(current);
                if (act1BarRef.current) {
                  act1BarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
                }
              },
            },
          });

          if (act1WatermarkRef.current) {
            gsap.fromTo(
              act1WatermarkRef.current,
              { xPercent: -12 },
              {
                xPercent: 16,
                ease: 'none',
                scrollTrigger: {
                  trigger: act1SectionRef.current,
                  start: 'top top',
                  end: () => `+=${Math.max(2200, getScrollAmount1() * 0.95)}`,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }

        // ACT 04 PINNED HORIZONTAL SCROLL (VOICES 31 - 40)
        if (act4SectionRef.current && act4TrackRef.current) {
          const getScrollAmount4 = () => {
            const track = act4TrackRef.current;
            if (!track) return 0;
            return Math.max(0, track.scrollWidth - window.innerWidth + 96);
          };

          gsap.to(act4TrackRef.current, {
            x: () => -getScrollAmount4(),
            ease: 'none',
            scrollTrigger: {
              trigger: act4SectionRef.current,
              start: 'top top',
              end: () => `+=${Math.max(2200, getScrollAmount4() * 0.95)}`,
              pin: true,
              scrub: 0.55,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const current = 30 + Math.min(10, Math.max(1, Math.ceil(self.progress * 10)));
                setAct4Progress(current);
                if (act4BarRef.current) {
                  act4BarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
                }
              },
            },
          });

          if (act4WatermarkRef.current) {
            gsap.fromTo(
              act4WatermarkRef.current,
              { xPercent: 14 },
              {
                xPercent: -16,
                ease: 'none',
                scrollTrigger: {
                  trigger: act4SectionRef.current,
                  start: 'top top',
                  end: () => `+=${Math.max(2200, getScrollAmount4() * 0.95)}`,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }

        // ACT 05 ASYMMETRIC COLUMN VELOCITY PARALLAX
        if (act5SectionRef.current && act5ColBRef.current) {
          gsap.fromTo(
            act5ColBRef.current,
            { y: 72 },
            {
              y: -56,
              ease: 'none',
              scrollTrigger: {
                trigger: act5SectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }
      });

      // Act 05 individual card entrances
      gsap.utils.toArray<HTMLElement>('.act5-card-wrap').forEach((card) => {
        gsap.from(card, {
          y: 34,
          opacity: 0,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 89%',
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const activeRadarPlayer = ACT_2_PLAYERS[activeRadarIdx] ?? ACT_2_PLAYERS[0];

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#050608] text-white selection:bg-[#ccff00] selection:text-black overflow-x-clip"
    >
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />

      {/* =================================================================== */}
      {/* LIVE BROADCAST MATCH CLOCK HUD (TOP CENTER — DESKTOP)               */}
      {/* =================================================================== */}
      <div
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-40 hidden xl:flex items-center gap-3 rounded-full bg-[#090d15]/95 border border-white/15 px-4 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.65)] transition-all duration-300 ${
          hudVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ccff00]/15 border border-[#ccff00]/40 px-3 py-1 font-display font-bold uppercase text-[11px] tracking-[0.18em] text-[#ccff00]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ccff00] animate-pulse" />
          {String(matchMinute).padStart(2, '0')}&apos; MATCH SCROLL
        </span>

        <span className="font-display font-bold uppercase text-[11px] tracking-[0.16em] text-white">
          ACT {MATCHDAY_ACTS[activeActIdx]?.num} ·{' '}
          <span className="text-[#ff5500]">{MATCHDAY_ACTS[activeActIdx]?.tag}</span>
        </span>

        <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

        <span className="font-display font-bold uppercase text-[11px] tracking-[0.16em] text-slate-300">
          VOICES:{' '}
          <span className="text-[#ccff00]">
            {String(voicesDiscovered).padStart(2, '0')}/50
          </span>
        </span>

        <button
          type="button"
          onClick={() => setFinderOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] hover:bg-[#ccff00] text-white hover:text-black font-display font-bold uppercase text-[10px] tracking-[0.16em] px-3 py-1 transition-colors cursor-pointer"
        >
          <Search className="w-3 h-3" />
          <span>Find Player</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* FLOATING RIGHT-EDGE 5-ACT TELEMETRY CHAPTER RAIL                    */}
      {/* =================================================================== */}
      <nav
        aria-label="Testimonials chapters"
        className={`fixed right-3 lg:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-2.5 transition-all duration-300 ${
          hudVisible
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-6 pointer-events-none'
        }`}
      >
        {MATCHDAY_ACTS.map((act, idx) => {
          const isCurrent = idx === activeActIdx;
          const isLime = act.accent === 'lime';
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => scrollToSection(act.id)}
              className={`group flex items-center gap-2.5 rounded-full border px-3 py-1.5 transition-all cursor-pointer ${
                isCurrent
                  ? isLime
                    ? 'bg-[#0b111a]/95 border-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.25)]'
                    : 'bg-[#0b111a]/95 border-[#ff5500] shadow-[0_0_20px_rgba(255,85,0,0.28)]'
                  : 'bg-[#090d14]/85 border-white/12 hover:border-white/35'
              }`}
            >
              <span
                className={`font-display font-bold uppercase text-[10px] tracking-[0.16em] transition-all ${
                  isCurrent
                    ? 'text-white max-w-[140px] opacity-100'
                    : 'text-slate-400 max-w-0 overflow-hidden opacity-0 group-hover:max-w-[140px] group-hover:opacity-100'
                } whitespace-nowrap`}
              >
                {act.tag}
              </span>
              <span
                className={`font-display font-bold text-[11px] tracking-[0.14em] ${
                  isCurrent
                    ? isLime
                      ? 'text-[#ccff00]'
                      : 'text-[#ff5500]'
                    : 'text-slate-400 group-hover:text-white'
                }`}
              >
                {act.num}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setFinderOpen(true)}
          aria-label="Search all 50 players"
          className="mt-1 flex items-center justify-center h-9 w-9 rounded-full bg-[#ff5500] hover:bg-[#ccff00] text-white hover:text-black shadow-[0_0_20px_rgba(255,85,0,0.35)] transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </nav>

      {/* =================================================================== */}
      {/* HERO — FULL-STADIUM OPENING & DUAL PLAYER CUTOUT TRAINS             */}
      {/* =================================================================== */}
      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden border-b border-white/10">
        <StadiumBackground
          imageSrc="/images/values/value-05.jpg"
          imageClassName="object-cover object-center opacity-50"
          overlayGradient="linear-gradient(180deg, rgba(4,6,10,0.84) 0%, rgba(5,8,14,0.68) 45%, rgba(5,8,14,0.82) 78%, rgba(5,6,8,0.98) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />
        <StadiumFormationCanvas theme="dark" opacityClass="opacity-65" />
        <StadiumForeground />

        {/* Giant Ghosted Stadium Kinetic Watermark */}
        <div
          className="pointer-events-none absolute inset-x-0 top-28 flex justify-center overflow-hidden select-none"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[18vw] leading-none tracking-tighter text-white/[0.03] whitespace-nowrap">
            50 VOICES · BRISK
          </span>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="t-hero-reveal flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_26px_rgba(255,85,0,0.38)]">
                  <Quote className="w-4 h-4" />
                  PLAYER TESTIMONIALS
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0b1019]/90 border border-[#ccff00]/35 px-4 py-2 font-display font-bold uppercase text-xs tracking-[0.18em] text-[#ccff00]">
                  <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
                  50 INDIAN FOOTBALLERS · 5 MATCHDAY ACTS
                </span>
              </div>

              <h1 className="t-hero-reveal font-display font-bold uppercase leading-[0.89] text-5xl sm:text-7xl lg:text-[86px] tracking-tight text-white">
                VOICES THAT FUEL
                <br />
                <span className="text-[#ccff00]">INDIAN</span>{' '}
                <span className="text-[#ff5500]">FOOTBALL.</span>
              </h1>

              <p className="t-hero-reveal text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
                Scroll through an interactive five-act matchday journey featuring 50 footballers
                across India — sharing why scientific training, structured mentorship, sports
                nutrition and personalized coaching at BRISK PRO FOOTBALL MASTERY change how
                players prepare for the professional game.
              </p>
            </div>

            {/* Right Stadium Telemetry & Quick-Find Trigger Box */}
            <div className="t-hero-reveal lg:col-span-4">
              <div className="rounded-3xl bg-[#0a0f18]/92 border border-white/15 p-6 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ccff00]">
                    SCROLL EXPERIENCE GUIDE
                  </span>
                  <span className="font-display font-bold uppercase text-xs tracking-[0.16em] text-slate-400">
                    00&apos; → 90&apos;
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                    <div className="font-display font-bold text-3xl text-white leading-none">
                      50
                    </div>
                    <div className="mt-1 font-display font-bold uppercase text-[10px] tracking-[0.18em] text-[#ccff00]">
                      PLAYER VOICES
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                    <div className="font-display font-bold text-3xl text-white leading-none">
                      05
                    </div>
                    <div className="mt-1 font-display font-bold uppercase text-[10px] tracking-[0.18em] text-[#ff5500]">
                      SCROLL STAGES
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setFinderOpen(true)}
                  className="w-full flex items-center justify-between rounded-2xl bg-[#111826] hover:bg-[#172133] border border-white/15 hover:border-[#ccff00] px-4 py-3.5 text-left transition-all cursor-pointer group"
                >
                  <span className="flex items-center gap-3">
                    <Search className="w-4 h-4 text-[#ccff00]" />
                    <span className="text-sm text-slate-300 group-hover:text-white">
                      Quick-find any of the 50 players...
                    </span>
                  </span>
                  <span className="rounded-full bg-[#ccff00]/15 px-2.5 py-0.5 font-display font-bold uppercase text-[10px] tracking-[0.15em] text-[#ccff00]">
                    ROSTER
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 5 Clickable Matchday Act Jump Capsules */}
          <div className="t-hero-reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MATCHDAY_ACTS.map((act) => {
              const isLime = act.accent === 'lime';
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => scrollToSection(act.id)}
                  className={`group relative overflow-hidden rounded-2xl bg-[#0a0f17]/90 border border-white/12 p-4 text-left transition-all hover:-translate-y-1 cursor-pointer ${
                    isLime ? 'hover:border-[#ccff00]/80' : 'hover:border-[#ff5500]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display font-bold text-xs tracking-[0.18em] ${
                        isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                      }`}
                    >
                      ACT {act.num} · {act.minute}
                    </span>
                    <ArrowDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white group-hover:translate-y-0.5 transition-all" />
                  </div>
                  <div className="mt-1.5 font-display font-bold uppercase text-sm sm:text-base text-white tracking-tight">
                    {act.tag}
                  </div>
                  <div className="mt-0.5 font-display font-bold uppercase text-[10px] tracking-[0.18em] text-slate-400">
                    {act.range}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual Counter-Flowing 50-Player Circular Cutout Preview Trains */}
        <div className="relative z-10 mt-12 space-y-3.5">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between text-[11px] font-display font-bold uppercase tracking-[0.2em] text-slate-400">
            <span>ALL 50 VOICES IN MOTION — TAP ANY PLAYER FOR INSTANT SPOTLIGHT OR SCROLL DOWN</span>
            <span className="hidden sm:inline text-[#ccff00]">HOVER TO PAUSE</span>
          </div>

          {/* Train Row A (Players 01 - 25, scrolling left) */}
          <div className="player-train-wrap overflow-hidden py-1">
            <div
              className="animate-player-train flex w-max gap-4 px-2"
              style={{ animationDuration: '52s' }}
            >
              {[...TRAIN_ROW_A, ...TRAIN_ROW_A].map((p, idx) => {
                const realIdx = idx % TRAIN_ROW_A.length;
                const isLime = realIdx % 2 === 0;
                return (
                  <button
                    key={`rowA-${p.id}-${idx}`}
                    type="button"
                    onClick={() =>
                      setSpotlightPlayer({ player: p, index: realIdx + 1 })
                    }
                    className={`group flex items-center gap-3.5 rounded-full bg-[#0b1018]/95 border border-white/12 px-3.5 py-2 pr-5 transition-all hover:scale-[1.03] cursor-pointer ${
                      isLime ? 'hover:border-[#ccff00]' : 'hover:border-[#ff5500]'
                    }`}
                  >
                    <PlayerFaceCutout
                      name={p.name}
                      image={p.image}
                      isLime={isLime}
                    />
                    <div className="text-left">
                      <div className="font-display font-bold uppercase text-sm sm:text-base text-white group-hover:text-[#ccff00] transition-colors whitespace-nowrap">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-slate-400 max-w-[190px] truncate">
                        {p.testimony.split('\n\n')[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Train Row B (Players 26 - 50, scrolling right) */}
          <div className="player-train-wrap overflow-hidden py-1">
            <div
              className="animate-player-train flex w-max gap-4 px-2"
              style={{
                animationDuration: '56s',
                animationDirection: 'reverse',
              }}
            >
              {[...TRAIN_ROW_B, ...TRAIN_ROW_B].map((p, idx) => {
                const realIdx = idx % TRAIN_ROW_B.length;
                const isLime = realIdx % 2 === 1;
                return (
                  <button
                    key={`rowB-${p.id}-${idx}`}
                    type="button"
                    onClick={() =>
                      setSpotlightPlayer({ player: p, index: realIdx + 26 })
                    }
                    className={`group flex items-center gap-3.5 rounded-full bg-[#0b1018]/95 border border-white/12 px-3.5 py-2 pr-5 transition-all hover:scale-[1.03] cursor-pointer ${
                      isLime ? 'hover:border-[#ccff00]' : 'hover:border-[#ff5500]'
                    }`}
                  >
                    <PlayerFaceCutout
                      name={p.name}
                      image={p.image}
                      isLime={isLime}
                    />
                    <div className="text-left">
                      <div className="font-display font-bold uppercase text-sm sm:text-base text-white group-hover:text-[#ccff00] transition-colors whitespace-nowrap">
                        {p.name}
                      </div>
                      <div className="text-[11px] text-slate-400 max-w-[190px] truncate">
                        {p.testimony.split('\n\n')[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ACT 01 (VOICES 01–10) — PINNED HORIZONTAL STADIUM TUNNEL GALLERY    */}
      {/* =================================================================== */}
      <section
        id="act-1"
        ref={act1SectionRef}
        className="relative min-h-screen lg:h-screen flex flex-col justify-center py-16 lg:pt-24 lg:pb-12 bg-[#06090f] border-b border-white/10 overflow-hidden"
      >
        <div className="pitch-grid pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
        <LightTrails />

        {/* Counter-Parallax Background Stadium Watermark */}
        <div
          ref={act1WatermarkRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center select-none"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[16vw] leading-none tracking-tighter text-[#ccff00]/[0.035] whitespace-nowrap">
            ACT 01 · TUNNEL WALKOUT · KICK OFF
          </span>
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-6 lg:mb-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs tracking-[0.2em] px-5 py-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  ACT 01 · 00&apos; – 18&apos;
                </span>
                <span className="font-display font-bold uppercase text-xs tracking-[0.2em] text-slate-400">
                  VOICES 01 TO 10 · HORIZONTAL PITCH GLIDE
                </span>
              </div>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-white leading-[0.94]">
                THE OPENING{' '}
                <span className="text-[#ccff00]">WALKOUT.</span>
              </h2>
            </div>

            {/* Live Horizontal Scrub Gauge (Desktop) */}
            <div className="hidden lg:flex flex-col items-end gap-2 min-w-[260px]">
              <div className="flex items-center justify-between w-full font-display font-bold uppercase text-xs tracking-[0.18em]">
                <span className="text-slate-400">SCROLL TO GLIDE ACROSS PITCH</span>
                <span className="text-[#ccff00]">
                  {String(act1Progress).padStart(2, '0')} / 10
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  ref={act1BarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#ccff00] to-[#ff5500]"
                  style={{ transform: 'scaleX(0.1)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Cinema Track on lg+, Responsive Grid on <lg */}
        <div className="relative z-10 w-full">
          <div
            ref={act1TrackRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 px-5 sm:px-8 lg:flex lg:flex-nowrap lg:w-max lg:gap-6 lg:px-12 will-change-transform"
          >
            {ACT_1_PLAYERS.map((item, idx) => (
              <div
                key={item.id}
                className="lg:w-[480px] xl:w-[520px] lg:shrink-0 flex"
              >
                <TestimonialCard
                  item={item}
                  accent={idx % 2 === 0 ? 'lime' : 'orange'}
                  indexBadge={String(idx + 1).padStart(2, '0')}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ACT 02 (VOICES 11–20) — STICKY TACTICAL RADAR & CONTRAST PITCH DECK */}
      {/* =================================================================== */}
      <section
        id="act-2"
        className="relative py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#f3f5ef] text-slate-900 border-b border-black/10 overflow-clip"
      >
        <StadiumFormationCanvas theme="light" opacityClass="opacity-55" />

        {/* Flanking Scroll-Spinning Tactical Ball */}
        <div className="t-scroll-ball pointer-events-none hidden xl:block absolute top-24 right-10 w-36 h-36 opacity-55">
          <TacticalFootballSVG accent="orange" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT STICKY LIVE TACTICAL RADAR CONSOLE */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs tracking-[0.2em] px-5 py-1.5 shadow-md">
                    <Compass className="w-3.5 h-3.5" />
                    ACT 02 · 19&apos; – 36&apos;
                  </span>
                  <span className="font-display font-bold uppercase text-xs tracking-[0.18em] text-slate-600">
                    VOICES 11 TO 20
                  </span>
                </div>

                <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-[56px] text-[#090d14]">
                  TACTICAL{' '}
                  <span className="text-[#ff5500]">SPOTLIGHT</span>{' '}
                  DECK.
                </h2>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  As you scroll down the right wing, the tactical radar locks onto each player in
                  sequence — highlighting ten distinct voices on individualized football mastery.
                </p>
              </div>

              {/* Live Active Player Radar Monitor */}
              <div className="relative overflow-hidden rounded-3xl bg-[#090d15] text-white border border-black/15 p-6 sm:p-7 shadow-[0_24px_60px_rgba(9,13,21,0.24)] space-y-6">
                {/* Rotating Concentric Radar SVG */}
                <div
                  className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 opacity-20"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 200 200" className="w-full h-full animate-spin" style={{ animationDuration: '26s' }}>
                    <circle cx="100" cy="100" r="88" fill="none" stroke="#ccff00" strokeDasharray="8 8" strokeWidth="1.5" />
                    <circle cx="100" cy="100" r="62" fill="none" stroke="#ff5500" strokeDasharray="5 6" strokeWidth="1.5" />
                    <circle cx="100" cy="100" r="34" fill="none" stroke="#ccff00" strokeWidth="1.2" />
                    <line x1="100" y1="6" x2="100" y2="194" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
                    <line x1="6" y1="100" x2="194" y2="100" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
                  </svg>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ccff00]">
                    <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-ping" />
                    LIVE FOCUS ON PITCH
                  </span>
                  <span className="font-display font-bold text-2xl text-white/40">
                    #{String(11 + activeRadarIdx).padStart(2, '0')} / 20
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-4">
                  <PlayerFaceCutout
                    name={activeRadarPlayer.name}
                    image={activeRadarPlayer.image}
                    isLime={activeRadarIdx % 2 === 0}
                    size="lg"
                  />
                  <div>
                    <div className="font-display font-bold uppercase text-2xl sm:text-3xl text-white leading-tight">
                      {activeRadarPlayer.name}
                    </div>
                    <div className="mt-1 font-display font-bold uppercase text-[11px] tracking-[0.18em] text-[#ff5500]">
                      VOICE {11 + activeRadarIdx} OF 50
                    </div>
                  </div>
                </div>

                <p className="relative z-10 text-sm text-slate-300 leading-relaxed line-clamp-3">
                  &ldquo;{activeRadarPlayer.testimony.split('\n\n')[0]}&rdquo;
                </p>

                {/* 10 Interactive Sequence Nodes */}
                <div className="relative z-10 pt-2 border-t border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-display font-bold uppercase tracking-[0.18em] text-slate-400">
                    <span>ACT 02 PROGRESSION</span>
                    <span className="text-[#ccff00]">{activeRadarIdx + 1} OF 10 VIEWED</span>
                  </div>
                  <div className="grid grid-cols-10 gap-1.5">
                    {ACT_2_PLAYERS.map((p, dotIdx) => {
                      const passed = dotIdx <= activeRadarIdx;
                      const current = dotIdx === activeRadarIdx;
                      return (
                        <a
                          key={p.id}
                          href={`#voice-${11 + dotIdx}`}
                          aria-label={`Jump to ${p.name}`}
                          className={`h-2 rounded-full transition-all ${
                            current
                              ? 'bg-[#ff5500] scale-y-125'
                              : passed
                              ? 'bg-[#ccff00]'
                              : 'bg-white/15 hover:bg-white/35'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SCROLLING SPOTLIGHT CARD STREAM (PLAYERS 11 - 20) */}
            <div className="lg:col-span-7 space-y-6">
              {ACT_2_PLAYERS.map((item, idx) => (
                <div
                  key={item.id}
                  id={`voice-${11 + idx}`}
                  className="act2-card-wrap scroll-mt-28"
                >
                  <TestimonialCard
                    item={item}
                    accent={idx % 2 === 0 ? 'lime' : 'orange'}
                    indexBadge={String(11 + idx).padStart(2, '0')}
                    size="lg"
                    isActive={idx === activeRadarIdx}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ACT 03 (VOICES 21–30) — FLOODLIGHT CENTER-PITCH PASSING SPINE       */}
      {/* =================================================================== */}
      <section
        id="act-3"
        ref={act3SectionRef}
        className="relative py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#05070c] border-b border-white/10 overflow-hidden"
      >
        <StadiumLighting />
        <div className="pitch-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

        {/* Flanking Scroll-Spinning Tactical Footballs */}
        <div className="t-scroll-ball pointer-events-none hidden xl:block absolute top-36 left-8 w-36 h-36 opacity-45">
          <TacticalFootballSVG accent="lime" />
        </div>
        <div className="t-scroll-ball pointer-events-none hidden xl:block absolute bottom-36 right-8 w-40 h-40 opacity-45">
          <TacticalFootballSVG accent="orange" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto space-y-14">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs tracking-[0.2em] px-5 py-1.5">
                <Target className="w-3.5 h-3.5" />
                ACT 03 · 37&apos; – 54&apos;
              </span>
              <span className="rounded-full bg-white/[0.06] border border-white/12 px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.18em] text-slate-300">
                VOICES 21 TO 30 · WING-TO-WING PASSING SPINE
              </span>
            </div>

            <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-6xl text-white">
              THE MIDFIELD{' '}
              <span className="text-[#ccff00]">PASSING</span>{' '}
              <span className="text-[#ff5500]">ENGINE.</span>
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Follow the glowing center-pitch pass line down the stadium — connecting ten more
              players alternating seamlessly from left wing to right wing.
            </p>
          </div>

          {/* Alternating Centerline Tactical Spine */}
          <div className="relative">
            {/* Desktop Center Pass Line SVG */}
            <div
              className="pointer-events-none hidden lg:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-8"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 32 1000"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                <line
                  x1="16"
                  y1="0"
                  x2="16"
                  y2="1000"
                  stroke="rgba(255,255,255,0.12)"
                  strokeDasharray="6 8"
                  strokeWidth="2"
                />
                <defs>
                  <linearGradient id="act3SpineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ccff00" />
                    <stop offset="50%" stopColor="#ff5500" />
                    <stop offset="100%" stopColor="#ccff00" />
                  </linearGradient>
                </defs>
                <line
                  ref={act3SpineRef}
                  x1="16"
                  y1="0"
                  x2="16"
                  y2="1000"
                  stroke="url(#act3SpineGrad)"
                  strokeWidth="3.5"
                  strokeDasharray="1000"
                  strokeDashoffset="1000"
                />
              </svg>

              {/* Traveling Glowing Football Node */}
              <div
                ref={act3BallRef}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-[#ccff00] border-2 border-black shadow-[0_0_22px_#ccff00]"
                style={{ top: '0%' }}
              />
            </div>

            <div className="space-y-8 lg:space-y-0">
              {ACT_3_PLAYERS.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const isLime = idx % 2 === 0;
                const voiceNum = String(21 + idx).padStart(2, '0');

                return (
                  <div
                    key={item.id}
                    className={`relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 ${
                      idx > 0 ? 'lg:-mt-10' : ''
                    }`}
                  >
                    {isLeft ? (
                      <>
                        <div className="act3-left-card lg:col-span-5">
                          <TestimonialCard
                            item={item}
                            accent="lime"
                            indexBadge={voiceNum}
                          />
                        </div>
                        <div className="hidden lg:flex lg:col-span-2 items-center justify-center relative">
                          <span className="h-[2px] w-1/2 mr-auto bg-gradient-to-r from-[#ccff00]/70 to-[#ccff00]" />
                          <span className="absolute h-8 w-8 rounded-full bg-[#090d14] border-2 border-[#ccff00] flex items-center justify-center font-display font-bold text-[11px] text-[#ccff00] shadow-[0_0_15px_rgba(204,255,0,0.3)]">
                            {voiceNum}
                          </span>
                        </div>
                        <div className="hidden lg:block lg:col-span-5" />
                      </>
                    ) : (
                      <>
                        <div className="hidden lg:block lg:col-span-5" />
                        <div className="hidden lg:flex lg:col-span-2 items-center justify-center relative">
                          <span className="h-[2px] w-1/2 ml-auto bg-gradient-to-l from-[#ff5500]/70 to-[#ff5500]" />
                          <span
                            className={`absolute h-8 w-8 rounded-full bg-[#090d14] border-2 ${
                              isLime
                                ? 'border-[#ccff00] text-[#ccff00]'
                                : 'border-[#ff5500] text-[#ff5500]'
                            } flex items-center justify-center font-display font-bold text-[11px] shadow-[0_0_15px_rgba(255,85,0,0.35)]`}
                          >
                            {voiceNum}
                          </span>
                        </div>
                        <div className="act3-right-card lg:col-span-5">
                          <TestimonialCard
                            item={item}
                            accent="orange"
                            indexBadge={voiceNum}
                          />
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ACT 04 (VOICES 31–40) — PINNED HORIZONTAL CHAMPIONS CONCOURSE RAIL  */}
      {/* =================================================================== */}
      <section
        id="act-4"
        ref={act4SectionRef}
        className="relative min-h-screen lg:h-screen flex flex-col justify-center py-16 lg:pt-24 lg:pb-12 bg-gradient-to-b from-[#0c0908] via-[#090c13] to-[#06080d] border-b border-white/10 overflow-hidden"
      >
        <LightTrails />
        <div className="pitch-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

        {/* Counter-Flowing Giant Kinetic Watermark */}
        <div
          ref={act4WatermarkRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center select-none"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[16vw] leading-none tracking-tighter text-[#ff5500]/[0.045] whitespace-nowrap">
            ACT 04 · CHAMPIONS CONCOURSE · MOMENTUM
          </span>
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-6 lg:mb-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs tracking-[0.2em] px-5 py-1.5 shadow-[0_0_22px_rgba(255,85,0,0.35)]">
                  <Flame className="w-3.5 h-3.5" />
                  ACT 04 · 55&apos; – 72&apos;
                </span>
                <span className="font-display font-bold uppercase text-xs tracking-[0.2em] text-slate-400">
                  VOICES 31 TO 40 · FLOODLIGHT CINEMA RAIL
                </span>
              </div>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-white leading-[0.94]">
                CHAMPIONS{' '}
                <span className="text-[#ff5500]">CONCOURSE.</span>
              </h2>
            </div>

            {/* Live Horizontal Scrub Gauge (Desktop) */}
            <div className="hidden lg:flex flex-col items-end gap-2 min-w-[260px]">
              <div className="flex items-center justify-between w-full font-display font-bold uppercase text-xs tracking-[0.18em]">
                <span className="text-slate-400">SECOND-HALF MOMENTUM</span>
                <span className="text-[#ff5500]">
                  VOICE {act4Progress} / 40
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  ref={act4BarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#ff5500] to-[#ccff00]"
                  style={{ transform: 'scaleX(0.1)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Cinema Track on lg+, Responsive Grid on <lg */}
        <div className="relative z-10 w-full">
          <div
            ref={act4TrackRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 px-5 sm:px-8 lg:flex lg:flex-nowrap lg:w-max lg:gap-6 lg:px-12 will-change-transform"
          >
            {ACT_4_PLAYERS.map((item, idx) => (
              <div
                key={item.id}
                className="lg:w-[480px] xl:w-[520px] lg:shrink-0 flex"
              >
                <TestimonialCard
                  item={item}
                  accent={idx % 2 === 0 ? 'orange' : 'lime'}
                  indexBadge={String(31 + idx).padStart(2, '0')}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ACT 05 (VOICES 41–50) — DUAL-VELOCITY PARALLAX FINAL-THIRD SURGE    */}
      {/* =================================================================== */}
      <section
        id="act-5"
        ref={act5SectionRef}
        className="relative py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#05060a] border-b border-white/10 overflow-hidden"
      >
        <StadiumLighting />
        <StadiumFormationCanvas theme="dark" opacityClass="opacity-50" />

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs tracking-[0.2em] px-5 py-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  ACT 05 · 73&apos; – 90&apos; FULL TIME
                </span>
                <span className="font-display font-bold uppercase text-xs tracking-[0.18em] text-slate-400">
                  VOICES 41 TO 50 · DUAL-STREAM PARALLAX
                </span>
              </div>
              <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-6xl text-white">
                THE FINAL-THIRD{' '}
                <span className="text-[#ccff00]">SURGE.</span>
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Two counter-paced vertical streams bring the final ten voices home toward the
                90th-minute mark.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFinderOpen(true)}
              className="self-start lg:self-auto inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] hover:bg-[#ccff00] border border-white/15 hover:border-[#ccff00] text-white hover:text-black font-display font-bold uppercase text-xs tracking-[0.18em] px-6 py-3.5 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Browse Full 50-Player Index</span>
            </button>
          </div>

          {/* Two Asymmetric Velocity Columns (5 + 5 = 10 Players) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            {/* Stream A: Players 41, 43, 45, 47, 49 */}
            <div className="space-y-6 lg:space-y-8">
              {ACT_5_PLAYERS.filter((_, i) => i % 2 === 0).map((item, i) => {
                const realNum = 41 + i * 2;
                return (
                  <div key={item.id} className="act5-card-wrap">
                    <TestimonialCard
                      item={item}
                      accent={i % 2 === 0 ? 'lime' : 'orange'}
                      indexBadge={String(realNum).padStart(2, '0')}
                      size="lg"
                    />
                  </div>
                );
              })}
            </div>

            {/* Stream B (Parallax Offset on Desktop): Players 42, 44, 46, 48, 50 */}
            <div ref={act5ColBRef} className="space-y-6 lg:space-y-8 lg:mt-14 will-change-transform">
              {ACT_5_PLAYERS.filter((_, i) => i % 2 === 1).map((item, i) => {
                const realNum = 42 + i * 2;
                return (
                  <div key={item.id} className="act5-card-wrap">
                    <TestimonialCard
                      item={item}
                      accent={i % 2 === 0 ? 'orange' : 'lime'}
                      indexBadge={String(realNum).padStart(2, '0')}
                      size="lg"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 90' FULL-TIME FINALE & REGISTRATION CTA                             */}
      {/* =================================================================== */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#080b11]">
        <div className="max-w-[1440px] mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#101827] via-[#0a0f18] to-[#170e09] border border-white/15 p-8 sm:p-14 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
            <LightTrails />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00]/15 border border-[#ccff00]/40 px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ccff00]">
                  <Trophy className="w-3.5 h-3.5" />
                  90&apos; FULL TIME · ALL 50 VOICES EXPLORED
                </div>

                <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-6xl text-white">
                  NOW WRITE{' '}
                  <span className="text-[#ccff00]">YOUR OWN</span>{' '}
                  <span className="text-[#ff5500]">FOOTBALL STORY.</span>
                </h2>

                <p className="text-base text-slate-300 leading-relaxed">
                  Join BRISK PRO FOOTBALL MASTERY and step onto a structured, scientific
                  development pathway built to take ambitious Indian players toward the
                  professional game.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-8 py-4 transition-colors shadow-[0_0_30px_rgba(204,255,0,0.32)]"
                >
                  <span>Start Your Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-7 py-4 transition-colors"
                >
                  <span>Explore Three-Stage Pathway</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* QUICK-FIND 50-PLAYER ROSTER & INSTANT SEARCH OVERLAY                */}
      {/* =================================================================== */}
      {finderOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Find any player testimonial"
          className="fixed inset-0 z-50 bg-black/85 flex items-start justify-center p-4 sm:p-8 overflow-y-auto"
        >
          <div className="relative w-full max-w-5xl rounded-3xl bg-[#090d15] border border-white/15 p-6 sm:p-8 my-6 space-y-6 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ccff00]">
                  INSTANT SQUAD DIRECTORY
                </span>
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                  ALL 50 PLAYER TESTIMONIALS
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFinderOpen(false)}
                aria-label="Close directory"
                className="h-11 w-11 rounded-full bg-white/[0.07] hover:bg-[#ff5500] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ccff00]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type any player's name or keyword..."
                className="w-full rounded-2xl bg-[#0f1623] border border-white/15 focus:border-[#ccff00] pl-11 pr-10 py-3.5 text-sm sm:text-base text-white placeholder:text-slate-500 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Jump-to-Act Shortcuts */}
            <div className="flex flex-wrap items-center gap-2">
              {MATCHDAY_ACTS.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => scrollToSection(act.id)}
                  className="rounded-full bg-white/[0.05] hover:bg-[#ccff00] hover:text-black border border-white/10 px-3.5 py-1.5 font-display font-bold uppercase text-[11px] tracking-[0.16em] text-slate-300 transition-colors cursor-pointer"
                >
                  Jump to Act {act.num} ({act.range})
                </button>
              ))}
            </div>

            {/* Filtered Player Results */}
            {filteredTestimonials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[58vh] overflow-y-auto pr-1">
                {filteredTestimonials.map((item, idx) => (
                  <TestimonialCard
                    key={item.id}
                    item={item}
                    accent={idx % 2 === 0 ? 'lime' : 'orange'}
                    indexBadge={String(
                      PLAYER_TESTIMONIALS.findIndex((p) => p.id === item.id) + 1
                    ).padStart(2, '0')}
                  />
                ))}
              </div>
            ) : (
              <div className="py-12 text-center space-y-3">
                <p className="font-display font-bold uppercase text-xl text-white">
                  No matching player found
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs tracking-[0.16em] px-5 py-2.5 cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SINGLE-PLAYER SPOTLIGHT MODAL (FROM HERO CUTOUT TRAIN CLICK)        */}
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

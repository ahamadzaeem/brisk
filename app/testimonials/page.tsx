'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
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
import { LightTrails } from '@/components/home/about/LightTrails';
import {
  PlayerFaceCutout,
  TestimonialCard,
} from '@/components/shared/TestimonialCard';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';
import { PLAYER_TESTIMONIALS, PlayerTestimonial } from '@/data/testimonials';

gsap.registerPlugin(ScrollTrigger);

/* ========================================================================= */
/* FULL-VIEWPORT FIXED LIVE STADIUM & TACTICAL TELEMETRY CANVAS (60FPS)      */
/* Stays alive behind the entire scroll of the page, reacting to time+scroll */
/* ========================================================================= */

function LiveStadiumArenaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // 12 formation nodes distributed across the full viewport
    const formation = [
      { x: 0.07, y: 0.22 },
      { x: 0.09, y: 0.52 },
      { x: 0.07, y: 0.8 },
      { x: 0.26, y: 0.16 },
      { x: 0.24, y: 0.44 },
      { x: 0.27, y: 0.76 },
      { x: 0.5, y: 0.24 },
      { x: 0.5, y: 0.52 },
      { x: 0.5, y: 0.82 },
      { x: 0.74, y: 0.2 },
      { x: 0.76, y: 0.54 },
      { x: 0.73, y: 0.82 },
      { x: 0.92, y: 0.32 },
      { x: 0.91, y: 0.7 },
    ].map((p, i) => ({
      ...p,
      phase: i * 0.68,
      isLime: i % 2 === 0,
    }));

    // Multiple active passing circuits across the pitch
    const passRoutes = [
      [1, 4, 7, 6, 9, 12, 10, 7, 5, 2, 1],
      [0, 3, 6, 10, 13, 11, 8, 4, 0],
      [2, 5, 8, 7, 9, 13, 10, 6, 3, 1, 2],
    ];

    // Curved long-ball tactical arcs
    const longArcs = [
      { x0: 0.05, y0: 0.84, cx: 0.36, cy: 0.12, x1: 0.93, y1: 0.26, lime: true, speed: 0.00022, offset: 0.0 },
      { x0: 0.08, y0: 0.2, cx: 0.54, cy: 0.92, x1: 0.94, y1: 0.68, lime: false, speed: 0.00019, offset: 0.38 },
      { x0: 0.18, y0: 0.9, cx: 0.52, cy: 0.32, x1: 0.86, y1: 0.16, lime: true, speed: 0.00025, offset: 0.71 },
    ];

    // Drifting floodlight stadium sparks / particles
    const sparks = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 61) % 100) / 100,
      r: 1.2 + (i % 3) * 0.75,
      vx: (i % 2 === 0 ? 1 : -1) * (0.000018 + (i % 4) * 0.000006),
      vy: -0.000035 - (i % 5) * 0.00001,
      lime: i % 3 !== 0,
      phase: i * 0.9,
    }));

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
      const scrollWave = scrollY * 0.0014;

      const padX = Math.max(24, w * 0.032);
      const padY = Math.max(24, h * 0.055);
      const pw = w - padX * 2;
      const ph = h - padY * 2;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const centerR = Math.min(w, h) * 0.19;

      // 1. Crisp Visible Stadium Pitch Boundary, Penalty Boxes & Halfway Line
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.16)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(padX, padY, pw, ph);

      // Left & Right penalty areas
      const boxW = pw * 0.11;
      const boxH = ph * 0.44;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padX, cy - boxH / 2, boxW, boxH);
      ctx.strokeRect(padX + pw - boxW, cy - boxH / 2, boxW, boxH);

      // Center vertical/horizontal pitch crosshairs
      ctx.setLineDash([7, 9]);
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.18)';
      ctx.beginPath();
      ctx.moveTo(cx, padY);
      ctx.lineTo(cx, padY + ph);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.beginPath();
      ctx.moveTo(padX, cy);
      ctx.lineTo(padX + pw, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // 2. Rotating Tactical Center Circle + Sweeping Radar Sector (Reacts to Scroll + Time)
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.24)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.00035 + scrollWave);
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = 'rgba(255, 85, 0, 0.28)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, centerR * 1.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Radar sweep wedge
      const sweepGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, centerR * 1.25);
      sweepGrad.addColorStop(0, 'rgba(204, 255, 0, 0.16)');
      sweepGrad.addColorStop(1, 'rgba(204, 255, 0, 0)');
      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, centerR * 1.25, -0.35, 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 3. Curved Long-Ball Tactical Arcs + Flying Glowing Match Balls
      longArcs.forEach((arc) => {
        const shiftY = Math.sin(scrollWave + arc.offset * 5) * 28;
        const ax0 = arc.x0 * w;
        const ay0 = arc.y0 * h + shiftY;
        const acx = arc.cx * w;
        const acy = arc.cy * h - shiftY;
        const ax1 = arc.x1 * w;
        const ay1 = arc.y1 * h + shiftY * 0.5;

        ctx.setLineDash([5, 7]);
        ctx.strokeStyle = arc.lime
          ? 'rgba(204, 255, 0, 0.24)'
          : 'rgba(255, 85, 0, 0.25)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ax0, ay0);
        ctx.quadraticCurveTo(acx, acy, ax1, ay1);
        ctx.stroke();
        ctx.setLineDash([]);

        const t = ((time * arc.speed + arc.offset + scrollY * 0.00018) % 1 + 1) % 1;
        const omt = 1 - t;
        const bx = omt * omt * ax0 + 2 * omt * t * acx + t * t * ax1;
        const by = omt * omt * ay0 + 2 * omt * t * acy + t * t * ay1;

        drawGlowDot(
          ctx,
          bx,
          by,
          4.2,
          arc.lime ? '#ccff00' : '#ff5500',
          0.95
        );
      });

      // 4. Live Formation Nodes + Active Passing Network Lines
      const pts = formation.map((n, idx) => ({
        x:
          n.x * w +
          Math.sin(time * 0.0011 + n.phase) * 18 +
          Math.cos(scrollWave + idx) * 10,
        y:
          n.y * h +
          Math.cos(time * 0.001 + n.phase) * 16 +
          Math.sin(scrollWave * 0.8 + idx) * 14,
        isLime: n.isLime,
        phase: n.phase,
      }));

      // Draw tactical links
      ctx.lineWidth = 1.15;
      passRoutes.forEach((route, rIdx) => {
        ctx.strokeStyle =
          rIdx % 2 === 0
            ? 'rgba(204, 255, 0, 0.16)'
            : 'rgba(255, 85, 0, 0.16)';
        for (let i = 0; i < route.length - 1; i++) {
          const a = pts[route[i]];
          const b = pts[route[i + 1]];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Traveling ball along each passing circuit
        const segCount = route.length - 1;
        const raw =
          ((time * (0.00055 + rIdx * 0.00012) + scrollY * 0.0006 + rIdx * 1.7) %
            segCount +
            segCount) %
          segCount;
        const seg = Math.floor(raw);
        const frac = raw - seg;
        const p0 = pts[route[seg]];
        const p1 = pts[route[seg + 1]];
        const px = p0.x + (p1.x - p0.x) * frac;
        const py = p0.y + (p1.y - p0.y) * frac;

        // Highlight active pass segment brightly
        ctx.save();
        ctx.strokeStyle =
          rIdx % 2 === 0
            ? 'rgba(204, 255, 0, 0.55)'
            : 'rgba(255, 85, 0, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.restore();

        drawGlowDot(
          ctx,
          px,
          py,
          4.4,
          rIdx % 2 === 0 ? '#ccff00' : '#ff5500',
          1
        );
      });

      // Draw pulsing player formation markers
      pts.forEach((p) => {
        const pulse = 7 + Math.sin(time * 0.003 + p.phase) * 2.5;
        ctx.strokeStyle = p.isLime
          ? 'rgba(204, 255, 0, 0.36)'
          : 'rgba(255, 85, 0, 0.36)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, pulse, 0, Math.PI * 2);
        ctx.stroke();

        drawGlowDot(
          ctx,
          p.x,
          p.y,
          3,
          p.isLime ? '#ccff00' : '#ff5500',
          0.85
        );
      });

      // 5. Drifting Stadium Floodlight Sparks
      sparks.forEach((sp) => {
        const sx = (((sp.x + time * sp.vx) % 1) + 1) % 1;
        const sy =
          (((sp.y + time * sp.vy - scrollY * 0.00018) % 1) + 1) % 1;
        const alpha = 0.32 + 0.28 * Math.sin(time * 0.0024 + sp.phase);
        drawGlowDot(
          ctx,
          sx * w,
          sy * h,
          sp.r,
          sp.lime ? '#ccff00' : '#ff5500',
          alpha
        );
      });
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none h-full w-full opacity-95"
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
        fill="rgba(8,12,20,0.82)"
        stroke={stroke}
        strokeOpacity="0.55"
        strokeWidth="1.8"
      />
      <circle
        cx="60"
        cy="60"
        r="45"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeDasharray="5 5"
        strokeWidth="1.2"
      />
      <polygon
        points="60,36 81,51 73,76 47,76 39,51"
        fill={stroke}
        fillOpacity="0.22"
        stroke={stroke}
        strokeOpacity="0.78"
        strokeWidth="1.6"
      />
      <line x1="60" y1="36" x2="60" y2="8" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
      <line x1="81" y1="51" x2="109" y2="42" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
      <line x1="73" y1="76" x2="92" y2="100" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
      <line x1="47" y1="76" x2="28" y2="100" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
      <line x1="39" y1="51" x2="11" y2="42" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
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
  const watermark3Ref = useRef<HTMLDivElement>(null);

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

      if (heroInnerRef.current) {
        gsap.to(heroInnerRef.current, {
          y: -46,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: heroInnerRef.current,
            start: 'top 14%',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      }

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
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -140 : 140,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      });

      // Horizontal scrubbed stadium watermarks across 3 depths of the wall
      if (wallRef.current) {
        if (watermark1Ref.current) {
          gsap.fromTo(
            watermark1Ref.current,
            { xPercent: -18 },
            {
              xPercent: 18,
              ease: 'none',
              scrollTrigger: {
                trigger: wallRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }

        if (watermark2Ref.current) {
          gsap.fromTo(
            watermark2Ref.current,
            { xPercent: 18 },
            {
              xPercent: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: wallRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }

        if (watermark3Ref.current) {
          gsap.fromTo(
            watermark3Ref.current,
            { xPercent: -16 },
            {
              xPercent: 16,
              ease: 'none',
              scrollTrigger: {
                trigger: wallRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }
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
      gsap.utils.toArray<HTMLElement>('.wall-card-item').forEach((cardWrap) => {
        gsap.fromTo(
          cardWrap,
          {
            y: 54,
            scale: 0.94,
            opacity: 0.18,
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
      className="relative min-h-screen bg-[#03050a] text-white selection:bg-[#ccff00] selection:text-black overflow-x-clip"
    >
      {/* =================================================================== */}
      {/* PERSISTENT FIXED LIVE STADIUM & TACTICAL PITCH BACKDROP             */}
      {/* Remains vivid and animated behind every card from top to bottom!    */}
      {/* =================================================================== */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Atmospheric Floodlit Stadium Bowl Photography */}
        <Image
          src="/images/values/value-05.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-[0.2]"
          priority
        />

        {/* Deep Contrast Stadium Vignette + Coloured Floodlight Cones */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 14% 16%, rgba(204,255,0,0.13) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 88% 24%, rgba(255,85,0,0.14) 0%, transparent 65%), radial-gradient(ellipse 55% 45% at 50% 88%, rgba(204,255,0,0.11) 0%, transparent 68%), linear-gradient(180deg, rgba(3,5,10,0.72) 0%, rgba(3,6,12,0.78) 50%, rgba(3,5,10,0.86) 100%)',
          }}
        />

        {/* Drifting Diagonal Floodlight Aura Ribbons */}
        <div
          className="animate-float-slow absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(204,255,0,0.16) 0%, rgba(204,255,0,0) 70%)',
          }}
        />
        <div
          className="animate-float-reverse absolute top-[35%] -right-28 w-[560px] h-[560px] rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(255,85,0,0.16) 0%, rgba(255,85,0,0) 70%)',
          }}
        />

        {/* Crisp Tactical Pitch Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(204, 255, 0, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Live 60FPS Tactical Formation, Radar Sweep, Passing Circuits & Sparks */}
        <LiveStadiumArenaCanvas />
      </div>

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
        <div className="w-[3px] h-32 rounded-full bg-white/15 overflow-hidden">
          <div
            className="w-full h-full origin-top bg-gradient-to-b from-[#ccff00] via-[#ccff00] to-[#ff5500]"
            style={{ transform: `scaleY(${Math.max(0.04, scrollPct)})` }}
          />
        </div>
        <span className="font-display font-bold text-[10px] tracking-[0.14em] text-slate-300">
          50
        </span>
      </div>

      {/* =================================================================== */}
      {/* CENTERED BRISK STADIUM HERO ("WALL OF INDIAN FOOTBALLERS.")         */}
      {/* =================================================================== */}
      <section className="relative z-10 pt-32 pb-12 sm:pt-36 sm:pb-14 overflow-hidden">
        <LightTrails />

        <div
          ref={heroInnerRef}
          className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-6 will-change-transform"
        >
          <div className="wall-hero-reveal flex justify-center">
            <span className="inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-base lg:text-xl tracking-[0.12em] sm:tracking-[0.18em] px-5 sm:px-10 py-2.5 sm:py-3.5 shadow-[0_0_32px_rgba(255,85,0,0.42)]">
              <Quote className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 shrink-0" />
              <span>VOICES FROM THE WORLD OF PROFESSIONAL FOOTBALL</span>
            </span>
          </div>

          <h1 className="wall-hero-reveal font-display font-bold uppercase leading-[0.94] sm:leading-[0.92] text-4xl sm:text-7xl lg:text-[84px] tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.75)]">
            WALL OF{' '}
            <span className="text-[#ccff00]">INDIAN FOOTBALLERS.</span>
          </h1>

          <p className="wall-hero-reveal mx-auto max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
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
                className="w-full rounded-full bg-[#0a0f18]/95 border border-white/20 focus:border-[#ccff00] pl-11 pr-10 py-3.5 text-sm text-white placeholder:text-slate-400 outline-none transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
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

            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#0a0f18]/95 border border-white/15 px-5 py-3.5 shrink-0 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
              <Sparkles className="w-3.5 h-3.5 text-[#ccff00]" />
              <span className="font-display font-bold uppercase text-xs tracking-[0.18em] text-slate-100">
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
                  className={`group flex items-center gap-3 rounded-full bg-[#0a0e16]/95 border border-white/15 px-2.5 py-1.5 pr-4 transition-all hover:scale-[1.03] cursor-pointer shadow-[0_10px_24px_rgba(0,0,0,0.45)] ${
                    isLime ? 'hover:border-[#ccff00]/85' : 'hover:border-[#ff5500]/85'
                  }`}
                >
                  <PlayerFaceCutout
                    name={p.name}
                    image={p.image}
                    isLime={isLime}
                    size="sm"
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
      {/* THE 3-COLUMN SCROLL-VELOCITY PARALLAX WALL (TRANSPARENT OVER ARENA) */}
      {/* =================================================================== */}
      <section
        ref={wallRef}
        className="relative z-10 pt-6 pb-28 sm:pb-36 px-5 sm:px-8 lg:px-12 overflow-hidden"
      >
        {/* Visible Horizontal Scroll-Scrubbed Giant Background Stadium Ribbons */}
        <div
          ref={watermark1Ref}
          className="pointer-events-none absolute inset-x-0 top-[18%] flex justify-center select-none will-change-transform"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[14vw] leading-none tracking-tighter text-[#ccff00]/[0.075] whitespace-nowrap">
            PRECISION · DISCIPLINE · MASTERY
          </span>
        </div>

        <div
          ref={watermark2Ref}
          className="pointer-events-none absolute inset-x-0 top-[50%] flex justify-center select-none will-change-transform"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[14vw] leading-none tracking-tighter text-[#ff5500]/[0.075] whitespace-nowrap">
            50 VOICES · INDIAN FOOTBALL
          </span>
        </div>

        <div
          ref={watermark3Ref}
          className="pointer-events-none absolute inset-x-0 top-[82%] flex justify-center select-none will-change-transform"
          aria-hidden="true"
        >
          <span className="font-display font-bold uppercase text-[14vw] leading-none tracking-tighter text-[#ccff00]/[0.07] whitespace-nowrap">
            TRAIN · DEVELOP · COMPETE · PROGRESS
          </span>
        </div>

        {/* Flanking Scroll-Spinning Tactical Footballs (Visible on Laptops lg+) */}
        <div className="wall-scroll-ball pointer-events-none hidden lg:block absolute top-[10%] -left-10 xl:left-3 w-36 h-36 opacity-65">
          <TacticalFootballSVG accent="lime" />
        </div>
        <div className="wall-scroll-ball pointer-events-none hidden lg:block absolute top-[34%] -right-10 xl:right-3 w-40 h-40 opacity-65">
          <TacticalFootballSVG accent="orange" />
        </div>
        <div className="wall-scroll-ball pointer-events-none hidden lg:block absolute top-[60%] -left-8 xl:left-4 w-36 h-36 opacity-65">
          <TacticalFootballSVG accent="orange" />
        </div>
        <div className="wall-scroll-ball pointer-events-none hidden lg:block absolute top-[86%] -right-8 xl:right-4 w-36 h-36 opacity-65">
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
            <div className="max-w-xl mx-auto rounded-3xl bg-[rgba(10,14,21,0.68)] border border-white/15 p-7 sm:p-12 text-center space-y-4">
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
      <section className="relative z-10 py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[rgba(5,8,15,0.68)] border-t border-white/10">
        <div className="max-w-[1380px] mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1726]/95 via-[#090d15]/95 to-[#160d08]/95 border border-white/15 p-8 sm:p-14 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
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

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

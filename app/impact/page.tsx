'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  Globe2,
  CheckCircle2,
  Trophy,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { StadiumBackground } from '@/components/home/about/StadiumBackground';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { StadiumForeground } from '@/components/home/about/StadiumForeground';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';

gsap.registerPlugin(ScrollTrigger);

const MEASURE_ROWS: [string, string][] = [
  [
    'How many players genuinely improve.',
    'How many potential players are identified who might otherwise have been overlooked.',
  ],
  [
    'How many players develop the technical and tactical qualities required for higher-level football.',
    'How many become physically and mentally prepared for professional football.',
  ],
  [
    'How many continue their education while pursuing their football ambitions.',
    'How many experience professional environments.',
  ],
  [
    'How many earn legitimate opportunities to enter professional football.',
    'And ultimately, how many go on to compete at higher levels.',
  ],
];

const IMPACT_DRIVERS = [
  {
    word: 'DISCOVERY',
    title: 'IDENTIFY MORE POTENTIAL',
    desc: 'Find promising footballers from across India, not only from traditional football centres.',
    icon: Sparkles,
    image: '/images/impact/impact-01-discovery.jpg',
    accent: 'lime' as const,
  },
  {
    word: 'ELEVATION',
    title: 'DEVELOP BETTER PLAYERS',
    desc: 'Use structured, individualized and scientific development to maximize each player’s potential.',
    icon: TrendingUp,
    image: '/images/impact/impact-02-elevation.jpg',
    accent: 'orange' as const,
  },
  {
    word: 'READINESS',
    title: 'CREATE PROFESSIONAL-READY FOOTBALLERS',
    desc: 'Prepare players for the technical, tactical, physical, mental and professional demands of the game.',
    icon: ShieldCheck,
    image: '/images/impact/impact-03-readiness.jpg',
    accent: 'lime' as const,
  },
  {
    word: 'ACCESS',
    title: 'CREATE OPPORTUNITIES',
    desc: 'Connect eligible players with appropriate high-level trials, clubs, competitions and football environments.',
    icon: Target,
    image: '/images/impact/impact-04-access.jpg',
    accent: 'orange' as const,
  },
  {
    word: 'PROGRESSION',
    title: 'SUPPORT CAREERS',
    desc: 'Continue supporting Brisk athletes as they transition into professional football and progress through their careers.',
    icon: Briefcase,
    image: '/images/impact/impact-05-progression.jpg',
    accent: 'lime' as const,
  },
  {
    word: 'LEGACY',
    title: 'CONTRIBUTE TO INDIAN FOOTBALL',
    desc: 'Help create a stronger pipeline of players capable of competing internationally.',
    icon: Globe2,
    image: '/images/impact/impact-06-legacy.jpg',
    accent: 'orange' as const,
  },
];

function ImpactPitchCanvas({
  theme = 'dark',
  opacityClass = 'opacity-55',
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

    const formation = [
      { x: 0.08, y: 0.5 },
      { x: 0.24, y: 0.2 },
      { x: 0.22, y: 0.4 },
      { x: 0.22, y: 0.6 },
      { x: 0.24, y: 0.8 },
      { x: 0.48, y: 0.28 },
      { x: 0.45, y: 0.5 },
      { x: 0.48, y: 0.72 },
      { x: 0.76, y: 0.24 },
      { x: 0.82, y: 0.5 },
      { x: 0.76, y: 0.76 },
    ].map((p, i) => ({ ...p, phase: i * 0.75 }));

    const passSequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 1, 5, 9];
    let passIdx = 0;
    let progress = 0;

    const isLight = theme === 'light';
    const pitchLine = isLight ? 'rgba(101, 163, 13, 0.16)' : 'rgba(204, 255, 0, 0.06)';
    const secondaryLine = isLight ? 'rgba(0, 0, 0, 0.07)' : 'rgba(255, 255, 255, 0.06)';
    const radarFill = isLight ? 'rgba(101, 163, 13, 0.11)' : 'rgba(204, 255, 0, 0.08)';
    const nodePrimary = isLight ? 'rgba(101, 163, 13, 0.45)' : 'rgba(204, 255, 0, 0.24)';
    const ringPrimary = isLight ? 'rgba(101, 163, 13, 0.6)' : 'rgba(204, 255, 0, 0.34)';
    const passStroke = isLight ? 'rgba(255, 85, 0, 0.48)' : 'rgba(255, 85, 0, 0.38)';
    const ballFill = isLight ? '#ff5500' : '#ccff00';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const pad = 36;
      const cx = w / 2;
      const cy = h / 2;
      const centerR = Math.min(w, h) * 0.13;

      ctx.strokeStyle = secondaryLine;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      ctx.beginPath();
      ctx.moveTo(cx, pad);
      ctx.lineTo(cx, h - pad);
      ctx.stroke();

      ctx.strokeStyle = pitchLine;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, centerR * 1.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const angle = (time * 0.001) % (Math.PI * 2);
      ctx.fillStyle = radarFill;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, centerR, angle, angle + 0.68);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = secondaryLine;
      const boxW = Math.min(155, w * 0.13);
      const boxH = Math.min(290, h * 0.35);
      ctx.strokeRect(pad, cy - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, cy - boxH / 2, boxW, boxH);

      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0011 + p.phase) * 18,
        y: p.y * h + Math.cos(time * 0.0013 + p.phase) * 15,
      }));

      pts.forEach((pt, idx) => {
        const isHighlight = idx === 0 || idx === 9;
        ctx.fillStyle = isHighlight ? 'rgba(255, 85, 0, 0.45)' : nodePrimary;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isHighlight ? 'rgba(255, 85, 0, 0.65)' : ringPrimary;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11.5, 0, Math.PI * 2);
        ctx.stroke();
      });

      progress += 0.016;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];
      const midX = (fromPt.x + toPt.x) / 2;
      const midY = (fromPt.y + toPt.y) / 2 - 28;

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = passStroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.quadraticCurveTo(midX, midY, toPt.x, toPt.y);
      ctx.stroke();
      ctx.restore();

      const t = progress;
      const inv = 1 - t;
      const bx = inv * inv * fromPt.x + 2 * inv * t * midX + t * t * toPt.x;
      const by = inv * inv * fromPt.y + 2 * inv * t * midY + t * t * toPt.y;

      drawGlowDot(ctx, bx, by, 5.5, ballFill, 1);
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

function MeasureCard({
  text,
  side,
}: {
  text: string;
  side: 'left' | 'right';
}) {
  const isLeft = side === 'left';
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      data-side={side}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`imp-measure-card group relative overflow-hidden rounded-3xl border border-white/12 p-7 sm:p-9 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1.5 ${
        isLeft
          ? 'bg-gradient-to-br from-[#0e150a]/90 via-[#0b0d12]/92 to-[#090a0e]/95 hover:border-[#ccff00]/75 shadow-[0_18px_45px_rgba(0,0,0,0.55)]'
          : 'bg-gradient-to-br from-[#160d08]/90 via-[#0b0d12]/92 to-[#090a0e]/95 hover:border-[#ff5500]/75 shadow-[0_18px_45px_rgba(0,0,0,0.55)]'
      }`}
    >
      {/* Scroll-Activated Ignition Border Glow */}
      <div
        className={`imp-card-glow pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 ${
          isLeft
            ? 'ring-1 ring-inset ring-[#ccff00]/55 shadow-[inset_0_0_32px_rgba(204,255,0,0.09)]'
            : 'ring-1 ring-inset ring-[#ff5500]/55 shadow-[inset_0_0_32px_rgba(255,85,0,0.09)]'
        }`}
        aria-hidden="true"
      />

      {/* Interactive Cursor Radial Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${
            isLeft ? 'rgba(204,255,0,0.12)' : 'rgba(255,85,0,0.12)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Corner Tactical Brackets */}
      <span
        className={`pointer-events-none absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 ${
          isLeft ? 'border-[#ccff00]/55' : 'border-[#ff5500]/55'
        }`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 ${
          isLeft ? 'border-[#ccff00]/55' : 'border-[#ff5500]/55'
        }`}
        aria-hidden="true"
      />

      {/* Expanding Top Accent Bar */}
      <div
        className={`imp-card-bar h-1 w-12 group-hover:w-24 rounded-full mb-4 transition-all duration-500 ${
          isLeft
            ? 'bg-[#ccff00] shadow-[0_0_12px_rgba(204,255,0,0.6)]'
            : 'bg-[#ff5500] shadow-[0_0_12px_rgba(255,85,0,0.6)]'
        }`}
      />

      <p className="relative z-10 font-display font-bold uppercase text-xl sm:text-2xl lg:text-[26px] leading-[1.12] text-white max-w-lg mx-auto">
        {text}
      </p>
    </div>
  );
}

function DriverCard({
  driver,
}: {
  driver: (typeof IMPACT_DRIVERS)[number];
}) {
  const Icon = driver.icon;
  const isLime = driver.accent === 'lime';
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }))}
      style={{
        transform: tilt.active
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`imp-driver-card group relative overflow-hidden rounded-3xl bg-[#0b0d11] text-white border transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col shadow-[0_20px_50px_rgba(15,23,42,0.18)] ${
        isLime
          ? 'border-black/15 hover:border-[#65a30d] hover:shadow-[0_26px_60px_rgba(101,163,13,0.24)]'
          : 'border-black/15 hover:border-[#ff5500] hover:shadow-[0_26px_60px_rgba(255,85,0,0.24)]'
      }`}
    >
      {/* Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.sx}% ${tilt.sy}%, ${
            isLime ? 'rgba(204,255,0,0.13)' : 'rgba(255,85,0,0.14)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Panoramic Visual Header */}
      <div className="relative h-52 w-full overflow-hidden">
        <div className="imp-driver-parallax absolute -inset-y-3 inset-x-0">
          <Image
            src={driver.image}
            alt={driver.title}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover object-[50%_20%] opacity-95 transform-gpu group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,13,17,0.06) 0%, rgba(11,13,17,0.26) 68%, #0b0d11 100%)',
          }}
        />

        {/* Single Matching Word Capsule (No Numbering, Replaces GOAL 01..06) */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center rounded-full px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.22em] shadow-lg ${
              isLime
                ? 'bg-[#ccff00] text-black shadow-[0_0_18px_rgba(204,255,0,0.35)]'
                : 'bg-[#ff5500] text-white shadow-[0_0_18px_rgba(255,85,0,0.35)]'
            }`}
          >
            {driver.word}
          </span>
        </div>

        {/* Floating Glass Icon Badge */}
        <div className="absolute bottom-3 right-5 z-10">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${
              isLime
                ? 'bg-black/75 border-[#ccff00]/55 text-[#ccff00]'
                : 'bg-black/75 border-[#ff5500]/55 text-[#ff5500]'
            }`}
          >
            <Icon className="w-5 h-5" />
          </span>
        </div>
      </div>

      {/* Card Content Body (No Watermark Numbering) */}
      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div
            className={`h-[2px] w-10 group-hover:w-20 rounded-full transition-all duration-500 ${
              isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
            }`}
          />
          <h3
            className={`font-display font-bold uppercase text-2xl sm:text-[26px] leading-[1.04] text-white transition-colors ${
              isLime ? 'group-hover:text-[#ccff00]' : 'group-hover:text-[#ff5500]'
            }`}
          >
            {driver.title}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{driver.desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function ImpactPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero Entrance (transform-only)
      gsap.from('.imp-hero', {
        y: 32,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Continuous Sweeping Light Trails
      gsap.to('.light-trail-path', {
        strokeDashoffset: -400,
        duration: 14,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.light-trail-path-slow', {
        strokeDashoffset: 380,
        duration: 20,
        repeat: -1,
        ease: 'none',
      });

      // Scroll-Spinning Footballs
      gsap.utils.toArray<HTMLElement>('.imp-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -80 : 80,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.25,
          },
        });
      });

      // Upgraded Center Gradient Spine + Travelling Beacon Orb
      gsap.fromTo(
        '.imp-scroll-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.imp-measures-wrap',
            start: 'top 74%',
            end: 'bottom 58%',
            scrub: 0.25,
          },
        }
      );

      gsap.fromTo(
        '.imp-scroll-orb',
        { top: '0%' },
        {
          top: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.imp-measures-wrap',
            start: 'top 74%',
            end: 'bottom 58%',
            scrub: 0.25,
          },
        }
      );

      // Per-Row Branch Laser Ignition + Alternating Wing Motion + Card Glow Activation
      gsap.utils.toArray<HTMLElement>('.imp-measure-row').forEach((row) => {
        const leftCard = row.querySelector<HTMLElement>('[data-side="left"]');
        const rightCard = row.querySelector<HTMLElement>('[data-side="right"]');
        const branches = row.querySelectorAll<HTMLElement>('.imp-branch-beam');
        const node = row.querySelector<HTMLElement>('.imp-row-node');
        const glows = row.querySelectorAll<HTMLElement>('.imp-card-glow');

        if (leftCard) {
          gsap.from(leftCard, {
            x: -56,
            y: 32,
            rotationZ: -1.8,
            scale: 0.95,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: row, start: 'top 86%', once: true },
          });
        }

        if (rightCard) {
          gsap.from(rightCard, {
            x: 56,
            y: 32,
            rotationZ: 1.8,
            scale: 0.95,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: row, start: 'top 86%', once: true },
          });
        }

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
        });

        if (node) {
          rowTl.to(
            node,
            {
              scale: 1.35,
              backgroundColor: '#ccff00',
              boxShadow: '0 0 20px rgba(204,255,0,0.9)',
              duration: 0.25,
            },
            0
          );
        }

        if (branches.length) {
          rowTl.fromTo(
            branches,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.35, ease: 'power2.out' },
            0.05
          );
        }

        if (glows.length) {
          rowTl.to(glows, { opacity: 1, duration: 0.35 }, 0.15);
        }
      });

      // Serpentine Glowing Rope Behind the 6 Impact Driver Cards
      const driverRope = el.querySelector<SVGPathElement>('.imp-drivers-rope');
      if (driverRope) {
        const len = driverRope.getTotalLength();
        gsap.set(driverRope, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(driverRope, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.imp-drivers-grid',
            start: 'top 80%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        });
      }

      // Choreographed 3D Entrance & Image Parallax for the 6 Driver Cards
      gsap.utils.toArray<HTMLElement>('.imp-driver-card').forEach((card, idx) => {
        gsap.from(card, {
          y: 44,
          x: idx % 3 === 0 ? -36 : idx % 3 === 2 ? 36 : 0,
          scale: 0.94,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.imp-driver-parallax').forEach((imgWrap) => {
        gsap.fromTo(
          imgWrap,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: imgWrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.3,
            },
          }
        );
      });
    }, el);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setModalOpen(true)} />

      {/* ================================================================= */}
      {/* HERO: OUR IMPACT (NIGHT STADIUM + LIVE TACTICAL MOTION)           */}
      {/* ================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#000000]">
        <StadiumBackground
          imageSrc="/images/pillars/pillar-12.jpg"
          imageClassName="object-cover object-center opacity-95"
          overlayGradient="linear-gradient(180deg, rgba(4,6,10,0.74) 0%, rgba(4,6,10,0.52) 45%, rgba(4,6,10,0.62) 78%, rgba(6,8,12,0.92) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />
        <ImpactPitchCanvas theme="dark" opacityClass="opacity-45" />

        {/* Rising Match-Impact Progression Trajectory Arcs */}
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          aria-hidden="true"
        >
          <path
            d="M 90 440 C 390 410, 740 280, 1340 95"
            stroke="#ccff00"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
          <path
            d="M 160 470 C 510 430, 860 320, 1380 155"
            stroke="#ff5500"
            strokeOpacity="0.42"
            strokeWidth="1.8"
            strokeDasharray="6 10"
          />
          <circle cx="460" cy="366" r="5" fill="#ff5500" />
          <circle cx="885" cy="238" r="5.5" fill="#ccff00" />
          <circle cx="1260" cy="118" r="6" fill="#ccff00" />
        </svg>

        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="imp-scroll-ball hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_35px_rgba(204,255,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="imp-scroll-ball hidden md:block absolute bottom-20 left-12 w-20 h-20 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="imp-hero">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.48)]">
              <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
              OUR IMPACT
            </span>
          </div>

          <h1 className="imp-hero font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[82px] tracking-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
            THE REAL MEASURE OF BRISK IS{' '}
            <span className="text-[#ccff00]">THE PLAYERS WE HELP DEVELOP.</span>
          </h1>

          <p className="imp-hero max-w-3xl mx-auto text-base sm:text-xl text-slate-200 leading-relaxed">
            Our impact will not be measured simply by how many players enter our programmes. It
            will be measured by genuine, lasting progression.
          </p>

          {/* Connected Football Progression Signal Strip */}
          <div className="imp-hero flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/40 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ccff00]">
              <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
              IDENTIFIED TALENT
            </span>
            <span className="text-[#ff5500] font-bold">→</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ff5500]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-white">
              GENUINE IMPROVEMENT
            </span>
            <span className="text-[#ccff00] font-bold">→</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/40 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ccff00]">
              HIGHER-LEVEL COMPETITION
            </span>
          </div>
        </div>

        <StadiumForeground />
      </section>

      {/* ================================================================= */}
      {/* 8-POINT MEASUREMENT (ENLARGED HEADING + SYNAPTIC SPINE IGNITION)  */}
      {/* ================================================================= */}
      <section className="relative pt-20 sm:pt-28 pb-32 sm:pb-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06080c] via-[#090c12] to-[#080a0e] overflow-hidden">
        <ImpactPitchCanvas theme="dark" opacityClass="opacity-50" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-35">
            <LightTrails />
          </div>
          <div className="imp-scroll-ball hidden xl:block absolute top-1/3 -right-10 w-32 h-32 rounded-full overflow-hidden opacity-20 border border-[#ccff00]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="128px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-14">
          {/* Enlarged "HOW WE MEASURE SUCCESS" + Main Heading */}
          <div className="text-center space-y-5">
            <div>
              <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
                HOW WE MEASURE SUCCESS
              </span>
            </div>
            <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-5xl lg:text-[64px] text-white">
              IT WILL BE <span className="text-[#ccff00]">MEASURED BY</span>
            </h2>
          </div>

          {/* Upgraded Center Gradient Conduit + Travelling Beacon + Horizontal Branch Beams */}
          <div className="imp-measures-wrap relative space-y-5 sm:space-y-7">
            {/* Center Vertical Spine + Travelling Energy Beacon (Desktop) */}
            <div
              className="pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-[4px]"
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full bg-white/10 overflow-hidden">
                <div className="imp-scroll-line h-full w-full origin-top bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.75)]" />
              </div>

              {/* Travelling Glowing Energy Orb Riding the Tip of the Gradient Line */}
              <div className="imp-scroll-orb absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#ccff00] border-2 border-white shadow-[0_0_24px_#ccff00,0_0_45px_#ff5500]" />
            </div>

            {MEASURE_ROWS.map(([leftText, rightText], rowIdx) => (
              <div
                key={leftText}
                className="imp-measure-row relative grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-14 items-stretch"
              >
                {/* Center Junction Node + Left/Right Horizontal Branch Laser Beams */}
                <div
                  className="pointer-events-none hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 z-10"
                  aria-hidden="true"
                >
                  <span className="imp-branch-beam flex-1 h-[2px] origin-right bg-gradient-to-l from-[#ccff00] to-[#ccff00]/30 shadow-[0_0_10px_#ccff00]" />
                  <span
                    className={`imp-row-node h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#080a0e] transition-all ${
                      rowIdx % 2 === 0 ? 'bg-white/25' : 'bg-white/25'
                    }`}
                  />
                  <span className="imp-branch-beam flex-1 h-[2px] origin-left bg-gradient-to-r from-[#ff5500] to-[#ff5500]/30 shadow-[0_0_10px_#ff5500]" />
                </div>

                <MeasureCard text={leftText} side="left" />
                <MeasureCard text={rightText} side="right" />
              </div>
            ))}
          </div>
        </div>

        {/* Smooth Gradient Blend into Warm Cream Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* OUR IMPACT GOALS — SIX DRIVERS OF MEASURABLE PROGRESS             */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden">
        {/* Precision Architectural Dot-Matrix + Live Tactical Canvas */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.12) 1.1px, transparent 1.1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            className="absolute -top-36 right-1/4 w-[760px] h-[520px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute bottom-24 left-1/4 w-[760px] h-[520px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(101,163,13,0.15) 0%, transparent 68%)',
            }}
          />
          <ImpactPitchCanvas theme="light" opacityClass="opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-14 sm:space-y-16">
          <div className="text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              OUR IMPACT GOALS
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-[#000000]">
              SIX DRIVERS OF <span className="text-[#ff5500]">MEASURABLE PROGRESS.</span>
            </h2>
          </div>

          {/* Redesigned 6-Card Panoramic Grid (No Numbering, Single-Word Capsules + Serpentine Rope) */}
          <div className="imp-drivers-grid relative">
            <svg
              viewBox="0 0 1200 520"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="impactDriversRope" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#65a30d" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#ff5500" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#65a30d" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M 180 130 L 1020 130 C 1130 130, 1130 390, 1020 390 L 180 390"
                fill="none"
                stroke="rgba(15,23,42,0.12)"
                strokeWidth="3.5"
                strokeDasharray="8 10"
              />
              <path
                className="imp-drivers-rope"
                d="M 180 130 L 1020 130 C 1130 130, 1130 390, 1020 390 L 180 390"
                fill="none"
                stroke="url(#impactDriversRope)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {IMPACT_DRIVERS.map((driver) => (
                <DriverCard key={driver.word} driver={driver} />
              ))}
            </div>
          </div>

          {/* OUR ULTIMATE IMPACT SPOTLIGHT */}
          <div className="relative overflow-hidden rounded-[32px] bg-[#09090c] text-white p-10 sm:p-14 lg:p-20 border border-[#ccff00]/35 shadow-[0_24px_80px_rgba(0,0,0,0.3)] text-center space-y-8">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div
                className="absolute -top-24 -left-24 h-80 w-80 rounded-full animate-pulse"
                style={{
                  background: 'radial-gradient(circle, rgba(204,255,0,0.16) 0%, transparent 70%)',
                }}
              />
              <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full animate-pulse"
                style={{
                  background: 'radial-gradient(circle, rgba(255,85,0,0.18) 0%, transparent 70%)',
                  animationDelay: '1.2s',
                }}
              />
              <svg
                viewBox="0 0 600 600"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-25 animate-[spin_42s_linear_infinite]"
              >
                <circle
                  cx="300"
                  cy="300"
                  r="245"
                  fill="none"
                  stroke="#ccff00"
                  strokeWidth="1.2"
                  strokeDasharray="10 14"
                />
                <circle
                  cx="300"
                  cy="300"
                  r="165"
                  fill="none"
                  stroke="#ff5500"
                  strokeWidth="1.2"
                  strokeDasharray="6 10"
                />
              </svg>
              <svg
                viewBox="0 0 1200 320"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full opacity-35"
              >
                <path
                  d="M -60 240 Q 320 40, 620 150 T 1260 60"
                  fill="none"
                  stroke="#ccff00"
                  strokeWidth="1.5"
                  strokeDasharray="8 12"
                />
                <path
                  d="M -60 70 Q 380 250, 700 130 T 1260 220"
                  fill="none"
                  stroke="#ff5500"
                  strokeWidth="1.5"
                  strokeDasharray="8 12"
                />
              </svg>
              <div className="imp-scroll-ball hidden md:block -left-8 -top-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/40 shadow-[0_0_50px_rgba(204,255,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="192px"
                  className="object-cover scale-[1.12]"
                />
              </div>
              <div className="imp-scroll-ball hidden md:block -right-8 -bottom-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/40 shadow-[0_0_50px_rgba(255,85,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="192px"
                  className="object-cover scale-[1.12]"
                />
              </div>
            </div>
            <div className="relative z-10 space-y-6">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                OUR IMPACT SUMMARY
              </span>
              <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[46px] leading-[1.06] text-white max-w-4xl mx-auto">
                Real development. Preserved education.{' '}
                <span className="text-[#ccff00]">Legitimate global pathways.</span>
              </p>
              <p className="text-base sm:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
                At BRISK, impact means discovering promising talent across India, elevating every
                player through structured and scientific development, protecting their academic
                journey, and creating real pathways to professional clubs and international
                football — supporting athletes long after their first opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenEnquiry={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

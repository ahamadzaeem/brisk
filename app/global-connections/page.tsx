'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Briefcase,
  Compass,
  Globe2,
  MapPin,
  Network,
  Plane,
  ShieldCheck,
  Sparkles,
  Target,
  Tent,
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

const GLOBAL_OPPORTUNITIES = [
  {
    label: 'International training environments',
    tag: 'ENVIRONMENT',
    icon: Globe2,
    accent: 'lime' as const,
  },
  {
    label: 'Professional coaching',
    tag: 'COACHING',
    icon: Award,
    accent: 'orange' as const,
  },
  {
    label: 'High-level competitions',
    tag: 'COMPETITION',
    icon: Trophy,
    accent: 'lime' as const,
  },
  {
    label: 'Training camps',
    tag: 'CAMPS',
    icon: Tent,
    accent: 'orange' as const,
  },
  {
    label: 'Club showcases',
    tag: 'SHOWCASE',
    icon: Sparkles,
    accent: 'lime' as const,
  },
  {
    label: 'Professional trials',
    tag: 'TRIALS',
    icon: Target,
    accent: 'orange' as const,
  },
  {
    label: 'International football networks',
    tag: 'NETWORKS',
    icon: Network,
    accent: 'lime' as const,
  },
  {
    label: 'Career opportunities',
    tag: 'CAREER',
    icon: Briefcase,
    accent: 'orange' as const,
  },
];

const GLOBAL_PATHWAY_STEPS = [
  {
    badge: 'LOCAL GROUND',
    text: 'A player may begin in a local ground in India.',
    image: '/images/values/value-01.jpg',
    imageAlt: 'Young footballer beginning on a local ground in India',
    icon: MapPin,
    accent: 'lime' as const,
  },
  {
    badge: 'PATHWAY',
    text: 'They may progress through Brisk’s development pathway.',
    image: '/images/online-development/stage1-online.png',
    imageAlt: 'Structured Brisk football development pathway',
    icon: ShieldCheck,
    accent: 'orange' as const,
  },
  {
    badge: 'RESIDENTIAL',
    text: 'They may enter the residential development environment.',
    image: '/images/brisk-residential-campus.jpg',
    imageAlt: 'Brisk residential football campus',
    icon: Sparkles,
    accent: 'lime' as const,
  },
  {
    badge: 'CLUB TRIAL',
    text: 'They may earn an opportunity to trial with a professional club.',
    image: '/images/beyond-the-pitch/scouting-trials.png',
    imageAlt: 'Professional club trial environment',
    icon: Target,
    accent: 'orange' as const,
  },
  {
    badge: 'GLOBAL STAGE',
    text: 'They may eventually compete in another country.',
    image: '/images/stage3/s3-11-transfers.jpg',
    imageAlt: 'International club opportunity abroad',
    icon: Plane,
    accent: 'lime' as const,
  },
  {
    badge: 'INDIA',
    text: 'And one day, they may return to represent India on the biggest stage in world football.',
    image: '/images/values/value-02.jpg',
    imageAlt: 'Representing India on the biggest stage in world football',
    icon: Trophy,
    accent: 'orange' as const,
  },
];

/**
 * Animated canvas radiating curved global connection flight arcs outward
 * from a central origin hub (India) across subtle latitude/longitude ellipses.
 */
function GlobalArcsCanvas({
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

    const destinations = [
      { x: 0.14, y: 0.24, orange: true, phase: 0.0 },
      { x: 0.22, y: 0.68, orange: false, phase: 0.22 },
      { x: 0.34, y: 0.18, orange: false, phase: 0.44 },
      { x: 0.72, y: 0.2, orange: true, phase: 0.15 },
      { x: 0.86, y: 0.36, orange: false, phase: 0.58 },
      { x: 0.8, y: 0.74, orange: true, phase: 0.36 },
      { x: 0.1, y: 0.48, orange: true, phase: 0.72 },
      { x: 0.9, y: 0.58, orange: false, phase: 0.85 },
    ];

    const isLight = theme === 'light';
    const gridStroke = isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)';
    const green = isLight ? '#65a30d' : '#ccff00';
    const orange = '#ff5500';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.52;
      const cy = h * 0.54;
      const r = Math.min(w, h) * 0.36;

      // Subtle wireframe globe meridian ellipses
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      [0.35, 0.7].forEach((scale) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * scale, r, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * scale * 0.75, 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Curved flight arcs radiating from India origin node
      destinations.forEach((d) => {
        const tx = d.x * w;
        const ty = d.y * h;
        const mx = (cx + tx) / 2;
        const my = Math.min(cy, ty) - Math.min(110, Math.hypot(tx - cx, ty - cy) * 0.28);
        const col = d.orange ? orange : green;

        ctx.save();
        ctx.setLineDash([5, 7]);
        ctx.strokeStyle = d.orange
          ? isLight
            ? 'rgba(255,85,0,0.32)'
            : 'rgba(255,85,0,0.36)'
          : isLight
            ? 'rgba(101,163,13,0.32)'
            : 'rgba(204,255,0,0.32)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(mx, my, tx, ty);
        ctx.stroke();
        ctx.restore();

        // Destination beacon dot
        ctx.fillStyle = col;
        ctx.globalAlpha = isLight ? 0.5 : 0.7;
        ctx.beginPath();
        ctx.arc(tx, ty, 3.8, 0, Math.PI * 2);
        ctx.fill();

        // Travelling signal dot along arc (fast 2-circle halo)
        const t = (time * 0.00024 + d.phase) % 1;
        const inv = 1 - t;
        const px = inv * inv * cx + 2 * inv * t * mx + t * t * tx;
        const py = inv * inv * cy + 2 * inv * t * my + t * t * ty;

        drawGlowDot(ctx, px, py, 3.5, col, 1 - Math.abs(t - 0.5) * 0.6);
      });

      // Origin hub pulse ring (India)
      const pulse = (time * 0.0008) % 1;
      ctx.strokeStyle = orange;
      ctx.globalAlpha = (1 - pulse) * (isLight ? 0.35 : 0.55);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, 8 + pulse * 34, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = isLight ? 0.7 : 0.9;
      ctx.fillStyle = orange;
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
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

function OpportunityCard({
  opp,
}: {
  opp: (typeof GLOBAL_OPPORTUNITIES)[number];
}) {
  const Icon = opp.icon;
  const isLime = opp.accent === 'lime';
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
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`gc-opp group relative overflow-hidden rounded-3xl border border-white/12 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between min-h-[175px] shadow-[0_18px_45px_rgba(0,0,0,0.48)] ${
        isLime
          ? 'bg-gradient-to-br from-[#0e150a]/90 via-[#0b0d12]/92 to-[#090a0e]/95 hover:border-[#ccff00]/75'
          : 'bg-gradient-to-br from-[#160d08]/90 via-[#0b0d12]/92 to-[#090a0e]/95 hover:border-[#ff5500]/75'
      }`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${
            isLime ? 'rgba(204,255,0,0.14)' : 'rgba(255,85,0,0.14)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Corner Tactical Brackets */}
      <span
        className={`pointer-events-none absolute top-3.5 right-3.5 w-3 h-3 border-t-2 border-r-2 ${
          isLime ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
        }`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute bottom-3.5 left-3.5 w-3 h-3 border-b-2 border-l-2 ${
          isLime ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${
            isLime
              ? 'bg-[#ccff00]/15 border-[#ccff00]/45 text-[#ccff00]'
              : 'bg-[#ff5500]/15 border-[#ff5500]/45 text-[#ff5500]'
          }`}
        >
          <Icon className="w-5 h-5" />
        </span>
        <span
          className={`font-display font-bold uppercase text-[11px] tracking-[0.2em] ${
            isLime ? 'text-[#ccff00]/80' : 'text-[#ff5500]/85'
          }`}
        >
          {opp.tag}
        </span>
      </div>

      <div className="relative z-10 space-y-2.5 pt-5">
        <div
          className={`h-[2px] w-10 group-hover:w-20 rounded-full transition-all duration-500 ${
            isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
          }`}
        />
        <p className="font-display font-bold uppercase text-xl sm:text-[22px] text-white leading-[1.08] tracking-tight">
          {opp.label}
        </p>
      </div>
    </div>
  );
}

function JourneyStepCard({
  step,
}: {
  step: (typeof GLOBAL_PATHWAY_STEPS)[number];
}) {
  const Icon = step.icon;
  const isLime = step.accent === 'lime';
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }))}
      style={{
        transform: tilt.active
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`gc-step group relative overflow-hidden rounded-3xl bg-[#0b0d11] text-white border transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col shadow-[0_20px_50px_rgba(15,23,42,0.18)] ${
        isLime
          ? 'border-black/15 hover:border-[#65a30d] hover:shadow-[0_26px_60px_rgba(101,163,13,0.24)]'
          : 'border-black/15 hover:border-[#ff5500] hover:shadow-[0_26px_60px_rgba(255,85,0,0.24)]'
      }`}
    >
      {/* Interactive Cursor Spotlight */}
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

      {/* Panoramic Photo Header with Scroll Parallax */}
      <div className="relative h-44 w-full overflow-hidden">
        <div className="gc-step-parallax absolute -inset-y-4 inset-x-0">
          <Image
            src={step.image}
            alt={step.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,13,17,0.14) 0%, rgba(11,13,17,0.5) 60%, #0b0d11 100%)',
          }}
        />

        {/* Single-Word Stage Capsule (No Number Clutter) */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center rounded-full px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.2em] shadow-lg ${
              isLime ? 'bg-[#ccff00] text-black' : 'bg-[#ff5500] text-white'
            }`}
          >
            {step.badge}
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

      {/* Card Content Body */}
      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-center space-y-3">
        <div
          className={`h-[2px] w-10 group-hover:w-20 rounded-full transition-all duration-500 ${
            isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
          }`}
        />
        <p
          className={`font-display font-bold uppercase text-xl sm:text-2xl text-white leading-[1.08] transition-colors ${
            isLime ? 'group-hover:text-[#ccff00]' : 'group-hover:text-[#ff5500]'
          }`}
        >
          {step.text}
        </p>
      </div>
    </article>
  );
}

export default function GlobalConnectionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero Entrance (transform-only)
      gsap.from('.gc-hero', {
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Continuous Sweeping Light Trails & Train Ticker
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

      // Scroll-Spinning Flanking Modern Footballs
      gsap.utils.toArray<HTMLElement>('.gc-scroll-ball').forEach((ball, idx) => {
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

      // Staggered 8 Opportunity Cards
      gsap.from('.gc-opp', {
        y: 30,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.gc-opps-grid',
          start: 'top 88%',
          once: true,
        },
      });

      // Serpentine Glowing Flight-Path Rope Behind the 6 Journey Cards
      const journeyRope = el.querySelector<SVGPathElement>('.gc-journey-rope');
      if (journeyRope) {
        const len = journeyRope.getTotalLength();
        gsap.set(journeyRope, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(journeyRope, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.gc-steps-grid',
            start: 'top 80%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        });
      }

      // Choreographed 6-Step Pathway Cards Entrance + Image Parallax
      gsap.utils.toArray<HTMLElement>('.gc-step').forEach((card, idx) => {
        gsap.from(card, {
          y: 42,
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

      gsap.utils.toArray<HTMLElement>('.gc-step-parallax').forEach((imgWrap) => {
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
      {/* HERO: NIGHT STADIUM + LIVE GLOBAL FLIGHT ARCS                     */}
      {/* ================================================================= */}
      <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#000000]">
        <StadiumBackground
          imageSrc="/images/hero/stadium-bg.jpg"
          imageClassName="object-cover object-center opacity-95"
          overlayGradient="linear-gradient(180deg, rgba(4,6,12,0.72) 0%, rgba(4,6,12,0.44) 45%, rgba(4,6,12,0.56) 78%, rgba(6,8,12,0.92) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />
        <GlobalArcsCanvas theme="dark" opacityClass="opacity-75" />

        {/* Rotating International Meridian Compass Reticle */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 600 600"
            className="w-[440px] h-[440px] sm:w-[560px] sm:h-[560px] opacity-25 animate-[spin_54s_linear_infinite]"
          >
            <circle
              cx="300"
              cy="300"
              r="255"
              fill="none"
              stroke="#ff5500"
              strokeWidth="1.2"
              strokeDasharray="10 14"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="255"
              ry="115"
              fill="none"
              stroke="#ccff00"
              strokeWidth="1.1"
              strokeDasharray="6 10"
            />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="gc-scroll-ball hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_35px_rgba(204,255,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="gc-scroll-ball hidden md:block absolute bottom-10 left-12 w-20 h-20 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-5">
          <div className="gc-hero">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-base lg:text-lg tracking-[0.18em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
              <Globe2 className="w-4 h-4 sm:w-5 sm:h-5" />
              OUR GLOBAL CONNECTIONS
            </span>
          </div>

          <h1 className="gc-hero font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[84px] tracking-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
            <span className="block text-white">INDIAN POTENTIAL</span>
            <span className="block text-[#ccff00]">TO</span>
            <span className="block text-[#ff5500]">THE GLOBAL GAME.</span>
          </h1>

          <p className="gc-hero max-w-2xl mx-auto text-sm sm:text-lg text-slate-200 leading-relaxed">
            Connecting ambitious Indian footballers with international environments, coaching,
            competitions and professional opportunities.
          </p>

          {/* Connected Global Route Bridge Pills */}
          <div className="gc-hero flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ccff00]">
              <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
              LOCAL GROUNDS IN INDIA
            </span>
            <span className="text-[#ff5500] font-bold">⇄</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ff5500]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-white">
              INTERNATIONAL CLUBS &amp; TRIALS
            </span>
            <span className="text-[#ccff00] font-bold">⇄</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ff5500]">
              THE WORLD STAGE
            </span>
          </div>
        </div>

        <StadiumForeground />
      </section>

      {/* ================================================================= */}
      {/* ECOSYSTEM & 8 GLOBAL OPPORTUNITIES                                */}
      {/* ================================================================= */}
      <section className="relative pt-8 sm:pt-12 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06080c] via-[#090c12] to-[#080a0e] overflow-hidden">
        <GlobalArcsCanvas theme="dark" opacityClass="opacity-35" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-35">
            <LightTrails />
          </div>
          <div className="gc-scroll-ball hidden xl:block absolute top-1/3 -right-10 w-32 h-32 rounded-full overflow-hidden opacity-20 border border-[#ccff00]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="128px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-6 sm:space-y-8">
          {/* Continuous Narrative Card with Atmospheric Stadium Tunnel Backdrop */}
          <div className="group relative overflow-hidden rounded-[32px] border border-white/15 bg-[#0a0d12] p-7 sm:p-10 lg:p-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            <Image
              src="/images/values/value-10.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-25 group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0d12]/80 via-[#0a0d12]/72 to-[#0a0d12]/90" />

            <div className="relative z-10 max-w-4xl mx-auto">
              {/* Single-line opening statement */}
              <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[42px] text-[#ccff00] leading-none tracking-tight sm:whitespace-nowrap">
                The ambition of Brisk is global.
              </p>

              {/* Next paragraph after spacing */}
              <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-white font-medium leading-relaxed">
                We want Indian players to be capable of competing wherever the highest levels of
                football are played.
              </p>

              {/* Direct continuation paragraphs with no break */}
              <div className="mt-3 sm:mt-4 space-y-2.5 text-base sm:text-lg text-slate-200 leading-relaxed">
                <p>
                  That requires more than training in India. It requires understanding the global
                  game and creating meaningful connections with the wider football ecosystem.
                </p>
                <p>
                  Brisk aims to develop relationships with football professionals, coaches,
                  academies, clubs, scouts and other organizations across India and international
                  football markets.
                </p>
              </div>
            </div>
          </div>

          {/* Opportunity Cards Heading + 8 Glassmorphic Opportunity Cards */}
          <div className="space-y-5 sm:space-y-6">
            <div className="text-center space-y-3">
              <span className="inline-block rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-6 py-2">
                THESE CONNECTIONS CAN CREATE OPPORTUNITIES FOR ELIGIBLE PLAYERS TO EXPERIENCE
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.95] text-3xl sm:text-5xl lg:text-[54px] text-white tracking-tight">
                GLOBAL <span className="text-[#ccff00]">OPPORTUNITIES</span>
              </h2>
            </div>

            <div className="gc-opps-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {GLOBAL_OPPORTUNITIES.map((opp) => (
                <OpportunityCard key={opp.label} opp={opp} />
              ))}
            </div>
          </div>

          {/* Right Opportunity / Right Stage Spotlight Banner */}
          <div className="relative overflow-hidden rounded-[32px] border border-[#ccff00]/35 bg-[#090c10] p-7 sm:p-10 lg:p-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            <Image
              src="/images/ambition/ultimate-ambition.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090c10]/94 via-[#090c10]/80 to-[#090c10]/94" />

            <div className="relative z-10 max-w-4xl mx-auto space-y-4">
              <p className="font-display font-bold uppercase text-xl sm:text-2xl lg:text-[28px] text-white leading-snug">
                Our goal is not to move players abroad simply because an opportunity exists.
              </p>
              <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[36px] text-[#ccff00] leading-[1.06]">
                Our goal is to identify the right opportunity for the right player at the right
                stage of development.
              </p>
            </div>
          </div>
        </div>

        {/* Smooth Gradient Blend into Warm Cream Global Journey Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-12 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* 6-STEP GLOBAL PATHWAY (Warm Cream Architectural Contrast)         */}
      {/* ================================================================= */}
      <section className="relative pt-10 sm:pt-14 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden">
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
          <GlobalArcsCanvas theme="light" opacityClass="opacity-65" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-8 sm:space-y-10">
          <div className="text-center space-y-5">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              <Plane className="w-5 h-5 sm:w-6 sm:h-6" />
              THE GLOBAL JOURNEY
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000]">
              FROM A LOCAL GROUND IN INDIA
              <br />
              <span className="text-[#ff5500]">TO THE WORLD STAGE.</span>
            </h2>
          </div>

          {/* 6 Panoramic Visual Step Cards with Scroll-Drawn Serpentine Flight Line */}
          <div className="gc-steps-grid relative">
            <svg
              viewBox="0 0 1200 520"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="gcJourneyRopeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
                className="gc-journey-rope"
                d="M 180 130 L 1020 130 C 1130 130, 1130 390, 1020 390 L 180 390"
                fill="none"
                stroke="url(#gcJourneyRopeGrad)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {GLOBAL_PATHWAY_STEPS.map((step) => (
                <JourneyStepCard key={step.badge} step={step} />
              ))}
            </div>
          </div>

          {/* CLOSING SPOTLIGHT */}
          <div className="relative overflow-hidden rounded-[32px] bg-[#09090c] text-white p-10 sm:p-14 lg:p-20 border border-[#ccff00]/35 shadow-[0_24px_80px_rgba(0,0,0,0.3)] text-center space-y-6">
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
              <div className="gc-scroll-ball hidden md:block -left-8 -top-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/40 shadow-[0_0_50px_rgba(204,255,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="192px"
                  className="object-cover scale-[1.12]"
                />
              </div>
              <div className="gc-scroll-ball hidden md:block -right-8 -bottom-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/40 shadow-[0_0_50px_rgba(255,85,0,0.2)]">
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
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff5500]/15 border border-[#ff5500]/50 text-[#ff5500] mx-auto shadow-[0_0_24px_rgba(255,85,0,0.25)]">
                <Compass className="w-7 h-7" />
              </span>
              <p className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[54px] text-[#ccff00] leading-[1.02] max-w-4xl mx-auto">
                THAT IS THE GLOBAL PATHWAY WE WANT TO HELP BUILD.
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

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Compass,
  Crosshair,
  Flame,
  GraduationCap,
  ShieldCheck,
  Target,
  Trophy,
  Users,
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

const ECOSYSTEM_DOMAINS = [
  {
    label: 'Playing',
    role: 'Professional Footballers',
    icon: Trophy,
    accent: 'lime' as const,
  },
  {
    label: 'Coaching',
    role: 'Experienced Coaches',
    icon: Award,
    accent: 'orange' as const,
  },
  {
    label: 'Technical',
    role: 'Football Technical Experts',
    icon: Crosshair,
    accent: 'lime' as const,
  },
  {
    label: 'Performance',
    role: 'Performance Specialists',
    icon: Activity,
    accent: 'orange' as const,
  },
  {
    label: 'Management',
    role: 'Management Professionals',
    icon: Briefcase,
    accent: 'lime' as const,
  },
];

const PLAYER_SHAPING_STAGES = [
  { label: 'LEARN', icon: GraduationCap, accent: 'lime' as const },
  { label: 'TRAIN', icon: Flame, accent: 'orange' as const },
  { label: 'DEVELOP', icon: Target, accent: 'lime' as const },
  { label: 'PREPARE', icon: ShieldCheck, accent: 'orange' as const },
];

/**
 * True-geometry 11v11 tactical pitch canvas with breathing 4-3-3 player nodes,
 * tactical passing triangles, central scanning radar, and curved Bezier through-balls.
 * Pauses automatically off-screen and uses fast alpha halos instead of CPU shadowBlur.
 */
function TacticalEcosystemPitchCanvas({
  theme = 'dark',
  opacityClass = 'opacity-65',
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
      { x: 0.23, y: 0.18 },
      { x: 0.21, y: 0.39 },
      { x: 0.21, y: 0.61 },
      { x: 0.23, y: 0.82 },
      { x: 0.48, y: 0.27 },
      { x: 0.44, y: 0.5 },
      { x: 0.48, y: 0.73 },
      { x: 0.76, y: 0.22 },
      { x: 0.83, y: 0.5 },
      { x: 0.76, y: 0.78 },
    ].map((p, i) => ({ ...p, phase: i * 0.72 }));

    const triangles: [number, number, number][] = [
      [2, 5, 6],
      [3, 6, 7],
      [5, 8, 9],
      [7, 9, 10],
    ];

    const passSequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 1, 5, 9];
    let passIdx = 0;
    let progress = 0;

    const isLight = theme === 'light';
    const pitchLine = isLight ? 'rgba(101, 163, 13, 0.16)' : 'rgba(204, 255, 0, 0.075)';
    const secondaryLine = isLight ? 'rgba(15, 23, 42, 0.07)' : 'rgba(255, 255, 255, 0.06)';
    const triangleStroke = isLight ? 'rgba(101, 163, 13, 0.14)' : 'rgba(204, 255, 0, 0.08)';
    const radarFill = isLight ? 'rgba(101, 163, 13, 0.10)' : 'rgba(204, 255, 0, 0.075)';
    const nodePrimary = isLight ? 'rgba(101, 163, 13, 0.45)' : 'rgba(204, 255, 0, 0.28)';
    const ringPrimary = isLight ? 'rgba(101, 163, 13, 0.62)' : 'rgba(204, 255, 0, 0.42)';
    const passStroke = isLight ? 'rgba(255, 85, 0, 0.48)' : 'rgba(255, 85, 0, 0.42)';
    const ballColor = isLight ? '#ff5500' : '#ccff00';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const pad = 34;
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
      ctx.arc(cx, cy, centerR * 1.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const angle = (time * 0.00095) % (Math.PI * 2);
      ctx.fillStyle = radarFill;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, centerR, angle, angle + 0.66);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = secondaryLine;
      const boxW = Math.min(155, w * 0.13);
      const boxH = Math.min(290, h * 0.36);
      ctx.strokeRect(pad, cy - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, cy - boxH / 2, boxW, boxH);

      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0011 + p.phase) * 16,
        y: p.y * h + Math.cos(time * 0.0013 + p.phase) * 14,
      }));

      const activeTri = triangles[Math.floor((time * 0.0005) % triangles.length)];
      ctx.strokeStyle = triangleStroke;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pts[activeTri[0]].x, pts[activeTri[0]].y);
      ctx.lineTo(pts[activeTri[1]].x, pts[activeTri[1]].y);
      ctx.lineTo(pts[activeTri[2]].x, pts[activeTri[2]].y);
      ctx.closePath();
      ctx.stroke();

      pts.forEach((pt, idx) => {
        const isKeyPivot = idx === 0 || idx === 6 || idx === 9;
        ctx.fillStyle = isKeyPivot ? 'rgba(255, 85, 0, 0.45)' : nodePrimary;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isKeyPivot ? 'rgba(255, 85, 0, 0.65)' : ringPrimary;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11.5, 0, Math.PI * 2);
        ctx.stroke();
      });

      progress += 0.015;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];
      const midX = (fromPt.x + toPt.x) / 2;
      const midY = (fromPt.y + toPt.y) / 2 - 26;

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = passStroke;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.quadraticCurveTo(midX, midY, toPt.x, toPt.y);
      ctx.stroke();
      ctx.restore();

      const t = progress;
      const inv = 1 - t;
      const bx = inv * inv * fromPt.x + 2 * inv * t * midX + t * t * toPt.x;
      const by = inv * inv * fromPt.y + 2 * inv * t * midY + t * t * toPt.y;

      drawGlowDot(ctx, bx, by, 5.5, ballColor, 1);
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

export default function PeoplePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.people-hero-stagger', {
        y: 28,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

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

      gsap.utils.toArray<HTMLElement>('.people-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -75 : 75,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.25,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.people-flow-block').forEach((block) => {
        gsap.from(block, {
          y: 34,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: block,
            start: 'top 89%',
            once: true,
          },
        });
      });

      const domainLine = el.querySelector<SVGPathElement>('.people-domain-line');
      if (domainLine) {
        const len = domainLine.getTotalLength();
        gsap.set(domainLine, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(domainLine, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.people-domains-grid',
            start: 'top 86%',
            end: 'bottom 62%',
            scrub: 0.3,
          },
        });
      }
    }, el);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      {/* =================================================================== */}
      {/* HERO: FLOODLIT COACHING BRIEFING + 11v11 TACTICAL PITCH             */}
      {/* =================================================================== */}
      <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#000000]">
        <StadiumBackground
          imageSrc="/images/pillars/pillar-09.jpg"
          imageClassName="object-cover object-[center_28%] opacity-90"
          overlayGradient="linear-gradient(180deg, rgba(4,6,10,0.74) 0%, rgba(4,6,10,0.52) 45%, rgba(4,6,10,0.64) 78%, rgba(4,6,8,0.94) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />
        <TacticalEcosystemPitchCanvas theme="dark" opacityClass="opacity-55" />

        {/* Coach's Tactical Chalkboard Play Overlay */}
        <svg
          viewBox="0 0 1440 480"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
          aria-hidden="true"
        >
          <path
            d="M 150 350 Q 320 190 480 230"
            stroke="#ccff00"
            strokeWidth="1.8"
            strokeDasharray="6 7"
          />
          <polygon points="484,231 471,222 473,237" fill="#ccff00" />
          <circle cx="150" cy="350" r="8" stroke="#ccff00" strokeWidth="1.8" />

          <path
            d="M 1290 340 Q 1120 180 960 225"
            stroke="#ff5500"
            strokeWidth="1.8"
            strokeDasharray="6 7"
          />
          <polygon points="956,226 969,217 967,232" fill="#ff5500" />
          <g stroke="#ff5500" strokeWidth="1.8" strokeLinecap="round">
            <line x1="1283" y1="333" x2="1297" y2="347" />
            <line x1="1297" y1="333" x2="1283" y2="347" />
          </g>
        </svg>

        {/* Flanking Scroll-Spinning Modern Footballs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="people-scroll-ball hidden md:block absolute top-28 right-10 lg:right-14 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_35px_rgba(204,255,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="people-scroll-ball hidden md:block absolute bottom-12 left-10 lg:left-14 w-20 h-20 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6">
          <div className="people-hero-stagger">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm lg:text-base tracking-[0.18em] px-6 py-2.5 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
              <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              THE PEOPLE BEHIND BRISK PRO FOOTBALL MASTERY
            </span>
          </div>

          <h1 className="people-hero-stagger font-display font-bold uppercase leading-[0.92] tracking-tight drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
            <span className="block text-4xl sm:text-6xl lg:text-[78px] text-white">
              BUILT BY PEOPLE WHO <span className="text-[#ccff00]">KNOW THE GAME.</span>
            </span>
            <span className="block mt-2.5 text-2xl sm:text-4xl lg:text-[50px] text-[#ff5500]">
              DRIVEN BY PEOPLE WHO WANT TO DEVELOP THE NEXT GENERATION.
            </span>
          </h1>

          {/* Football Leadership Role Strip */}
          <div className="people-hero-stagger flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ccff00]">
              <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
              PRO FOOTBALLERS
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ff5500]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-white">
              <span className="h-2 w-2 rounded-full bg-[#ff5500]" />
              EXPERIENCED COACHES
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ccff00]">
              <span className="h-2 w-2 rounded-full bg-[#ccff00]" />
              TECHNICAL &amp; PERFORMANCE SPECIALISTS
            </span>
          </div>
        </div>

        <StadiumForeground />
      </section>

      {/* =================================================================== */}
      {/* SINGLE GROUP PHOTO SHOWCASE + WIDER PRO FOOTBALL ECOSYSTEM          */}
      {/* =================================================================== */}
      <section className="relative pt-8 sm:pt-12 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#040608] via-[#080b11] to-[#07090d] overflow-hidden">
        <TacticalEcosystemPitchCanvas theme="dark" opacityClass="opacity-40" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-35">
            <LightTrails />
          </div>
          <div
            className="absolute top-12 -left-36 w-[640px] h-[640px] rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.11) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute bottom-24 -right-36 w-[660px] h-[660px] rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.13) 0%, transparent 68%)',
              animationDelay: '1.4s',
            }}
          />
          <div className="people-scroll-ball hidden xl:block absolute top-1/2 -right-10 w-32 h-32 rounded-full overflow-hidden opacity-20 border border-[#ccff00]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="128px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-10 sm:space-y-12">
          {/* 1. DEDICATED SINGLE GROUP PHOTO SHOWCASE BOX */}
          <div className="people-flow-block group relative rounded-[32px] overflow-hidden border border-white/15 bg-[#090c11] shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
            <span
              className="pointer-events-none absolute top-5 left-5 z-20 w-5 h-5 border-t-2 border-l-2 border-[#ccff00]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-5 right-5 z-20 w-5 h-5 border-t-2 border-r-2 border-[#ff5500]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-5 left-5 z-20 w-5 h-5 border-b-2 border-l-2 border-[#ff5500]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-5 right-5 z-20 w-5 h-5 border-b-2 border-r-2 border-[#ccff00]"
              aria-hidden="true"
            />

            <div className="relative w-full aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-[21/9] overflow-hidden">
              <Image
                src="/images/people/people-ecosystem.jpg"
                alt="The football professionals, coaches, technical experts, performance specialists and management team behind Brisk Pro Football Mastery"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,12,17,0.18) 0%, rgba(9,12,17,0.04) 55%, rgba(9,12,17,0.78) 100%)',
                }}
              />

              <div className="absolute top-5 left-12 z-10 hidden sm:flex items-center gap-2.5 rounded-full bg-[#090c11]/88 border border-white/15 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
                <span className="font-display font-bold uppercase text-[11px] tracking-[0.22em] text-white">
                  THE PEOPLE BEHIND BRISK
                </span>
              </div>
            </div>
          </div>

          {/* 2. WIDER COMMUNITY STORY + 5 CONNECTED SIDES OF FOOTBALL */}
          <div className="people-flow-block relative overflow-hidden rounded-[32px] bg-[#0a0d12]/95 border border-white/15 p-8 sm:p-11 lg:p-14 shadow-[0_24px_65px_rgba(0,0,0,0.55)] space-y-8">
            <div
              className="pointer-events-none absolute top-0 left-10 right-1/3 h-[2px] bg-gradient-to-r from-[#ccff00] via-[#ff5500] to-transparent"
              aria-hidden="true"
            />

            <div className="max-w-4xl mx-auto text-center space-y-5">
              <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[36px] text-white leading-[1.08]">
                Brisk Pro Football Mastery is built around a wider community of football
                professionals,{' '}
                <span className="text-[#ccff00]">
                  connected to the highest levels of professional football ecosystem.
                </span>
              </p>

              <p className="text-base sm:text-xl text-slate-200 leading-relaxed">
                This includes professional footballers, experienced coaches, football technical
                experts, performance specialists, management professionals and other highly
                experienced contributors who bring knowledge and insight from different areas of the
                game.
              </p>
            </div>

            {/* 5 Connected Football Domain Tiles with Scroll-Drawn Tactical Pass Line */}
            <div className="people-domains-grid relative pt-2">
              <svg
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                className="hidden lg:block pointer-events-none absolute inset-x-10 top-1/2 -translate-y-1/2 h-12 w-[calc(100%-5rem)] z-0"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="peopleDomainGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ccff00" />
                    <stop offset="50%" stopColor="#ff5500" />
                    <stop offset="100%" stopColor="#ccff00" />
                  </linearGradient>
                </defs>
                <line
                  x1="40"
                  y1="50"
                  x2="960"
                  y2="50"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="3"
                  strokeDasharray="6 8"
                />
                <path
                  className="people-domain-line"
                  d="M 40 50 L 960 50"
                  fill="none"
                  stroke="url(#peopleDomainGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {ECOSYSTEM_DOMAINS.map((dom) => {
                  const Icon = dom.icon;
                  const isLime = dom.accent === 'lime';
                  return (
                    <div
                      key={dom.label}
                      className={`group relative rounded-2xl bg-[#090c11] border p-5 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between gap-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)] ${
                        isLime
                          ? 'border-[#ccff00]/30 hover:border-[#ccff00]'
                          : 'border-[#ff5500]/30 hover:border-[#ff5500]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
                          isLime
                            ? 'bg-[#ccff00]/14 border-[#ccff00]/45 text-[#ccff00]'
                            : 'bg-[#ff5500]/14 border-[#ff5500]/45 text-[#ff5500]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="space-y-1">
                        <p
                          className={`font-display font-bold uppercase text-xs tracking-[0.2em] ${
                            isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                          }`}
                        >
                          {dom.label}
                        </p>
                        <p className="font-display font-bold uppercase text-lg text-white leading-tight">
                          {dom.role}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="max-w-4xl mx-auto text-center text-base sm:text-lg text-slate-200 leading-relaxed pt-2 border-t border-white/10">
              Their experience and connections extend across the playing, coaching, technical,
              performance and management sides of football — bringing Brisk closer to the realities,
              standards and opportunities of the professional game.
            </p>
          </div>
        </div>

        {/* Smooth Gradient Bridge into Warm Tactical Pitch-Board Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-14 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* ONE COMMON PURPOSE + ONE GAME. MANY EXPERTS. ONE PURPOSE. (#f4f1e8) */}
      {/* =================================================================== */}
      <section className="relative pt-12 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden">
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
            className="absolute bottom-20 left-1/4 w-[760px] h-[520px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(101,163,13,0.15) 0%, transparent 68%)',
            }}
          />
          <TacticalEcosystemPitchCanvas theme="light" opacityClass="opacity-70" />

          <div className="people-scroll-ball hidden xl:block absolute top-16 -left-10 w-28 h-28 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-10 sm:space-y-12">
          {/* Collective Perspective Editorial Card */}
          <div className="people-flow-block rounded-[32px] bg-white/95 border border-black/10 p-8 sm:p-12 lg:p-14 shadow-[0_20px_55px_rgba(15,23,42,0.09)] space-y-8 text-center">
            <div className="max-w-4xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.35)]">
                <Compass className="w-4 h-4" />
                COLLECTIVE PERSPECTIVE
              </span>

              <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[44px] text-[#000000] leading-[1.04]">
                Rather than being built around one individual or one area of expertise, Brisk brings
                together different professional perspectives around one common purpose:{' '}
                <span className="text-[#ff5500]">
                  developing footballers to their highest potential.
                </span>
              </h2>

              <p className="text-base sm:text-xl text-slate-700 leading-relaxed max-w-3xl mx-auto font-medium">
                The people connected to Brisk contribute their experience, knowledge, guidance and
                professional perspective to help shape how players learn, train, develop and prepare
                for the demands of the modern game.
              </p>
            </div>

            {/* 4-Step Connected Football Progression Strip (LEARN -> TRAIN -> DEVELOP -> PREPARE) */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
              {PLAYER_SHAPING_STAGES.map((st, idx) => {
                const Icon = st.icon;
                const isLime = st.accent === 'lime';
                return (
                  <React.Fragment key={st.label}>
                    <div
                      className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-display font-bold uppercase text-sm sm:text-base tracking-[0.18em] shadow-md ${
                        isLime
                          ? 'bg-[#090c11] text-[#ccff00] border border-[#65a30d]/40'
                          : 'bg-[#ff5500] text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{st.label}</span>
                    </div>
                    {idx < PLAYER_SHAPING_STAGES.length - 1 && (
                      <ArrowRight className="hidden sm:block w-4 h-4 text-slate-400" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* CLOSING MANIFESTO SPOTLIGHT: ONE GAME. MANY EXPERTS. ONE PURPOSE. */}
          <div className="people-flow-block relative overflow-hidden rounded-[32px] border border-[#ccff00]/40 bg-[#090c10] text-white p-9 sm:p-14 lg:p-18 shadow-[0_28px_80px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/people/people-huddle.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#090c10]/76 via-[#090c10]/64 to-[#090c10]/88" />

            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <svg
                viewBox="0 0 600 600"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-25 animate-[spin_44s_linear_infinite]"
              >
                <circle
                  cx="300"
                  cy="300"
                  r="240"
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

              <div className="people-scroll-ball hidden md:block -left-8 -top-8 absolute w-36 h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_45px_rgba(204,255,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover scale-[1.12]"
                />
              </div>
              <div className="people-scroll-ball hidden md:block -right-8 -bottom-8 absolute w-36 h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/45 shadow-[0_0_45px_rgba(255,85,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover scale-[1.12]"
                />
              </div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-7">
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-5 lg:gap-7 pb-6 border-b border-white/15">
                <span className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[56px] leading-none text-white tracking-tight">
                  ONE GAME.
                </span>
                <span
                  className="hidden md:inline-block h-2.5 w-2.5 rounded-full bg-[#ff5500]"
                  aria-hidden="true"
                />
                <span className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[56px] leading-none text-[#ff5500] tracking-tight">
                  MANY EXPERTS.
                </span>
                <span
                  className="hidden md:inline-block h-2.5 w-2.5 rounded-full bg-[#ccff00]"
                  aria-hidden="true"
                />
                <span className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[56px] leading-none text-[#ccff00] tracking-tight">
                  ONE PURPOSE.
                </span>
              </div>

              <div className="space-y-3 max-w-4xl mx-auto">
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[36px] text-white leading-[1.08]">
                  To help develop better footballers, better athletes and{' '}
                  <span className="text-[#ccff00]">better-prepared professionals.</span>
                </p>
                <p className="text-base sm:text-xl text-slate-200 leading-relaxed">
                  Because the journey to professional football should be guided by people who
                  understand what the game demands at the highest level.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-[#000000] hover:text-white font-display font-bold uppercase text-sm sm:text-base tracking-[0.16em] px-8 py-3.5 transition-colors cursor-pointer shadow-[0_0_28px_rgba(204,255,0,0.35)]"
                >
                  <span>APPLY NOW</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

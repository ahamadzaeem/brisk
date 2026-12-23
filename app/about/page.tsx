'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Compass, Flame, Layers, Sparkles } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { BriskButton } from '@/components/shared/Button';
import { StadiumBackground } from '@/components/home/about/StadiumBackground';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { TacticalOverlay } from '@/components/home/about/TacticalOverlay';
import { StadiumForeground } from '@/components/home/about/StadiumForeground';

gsap.registerPlugin(ScrollTrigger);

const CORE_BELIEF_PILLARS = [
  'Structured Coaching',
  'Tactical Education',
  'Physical Preparation',
  'Sports Nutrition',
  'Injury Prevention',
  'Psychological Support',
  'Quality Competition',
  'Professional Guidance',
];

const THREE_STAGES = [
  {
    num: '01',
    stage: 'STAGE 1 — DEVELOP',
    accent: '#ccff00',
    borderClass: 'border-[#ccff00]/35 hover:border-[#ccff00]/75',
    badgeClass: 'bg-[#ccff00]/15 text-[#ccff00] border-[#ccff00]/40',
    desc: 'Identify individual potential and build the technical, tactical, physical and mental foundations required for progress.',
  },
  {
    num: '02',
    stage: 'STAGE 2 — PREPARE',
    accent: '#ff5500',
    borderClass: 'border-[#ff5500]/35 hover:border-[#ff5500]/75',
    badgeClass: 'bg-[#ff5500]/15 text-[#ff5500] border-[#ff5500]/40',
    desc: 'Create an immersive development environment combining professional football training, academic education, sports science and exposure to the professional game.',
  },
  {
    num: '03',
    stage: 'STAGE 3 — LAUNCH & ADVANCE',
    accent: '#ccff00',
    borderClass: 'border-[#ccff00]/35 hover:border-[#ccff00]/75',
    badgeClass: 'bg-[#ccff00]/15 text-[#ccff00] border-[#ccff00]/40',
    desc: 'Create pathways towards professional opportunities and continue supporting athletes as they transition into and progress through their football careers.',
  },
];

const ECOSYSTEM_PILLARS = [
  {
    num: '01',
    title: 'Talent Identification & Assessment',
    desc: 'Understanding each player’s abilities, potential and development requirements.',
  },
  {
    num: '02',
    title: 'Individualized Football Development',
    desc: 'Personalized technical, tactical and position-specific training.',
  },
  {
    num: '03',
    title: 'Sports Science & Physical Performance',
    desc: 'Strength and conditioning, speed, agility, endurance and physical preparation.',
  },
  {
    num: '04',
    title: 'Sports Nutrition & Recovery',
    desc: 'Individualized nutritional guidance, recovery strategies and injury prevention.',
  },
  {
    num: '05',
    title: 'Football Intelligence & Mental Performance',
    desc: 'Tactical understanding, decision-making, psychological preparation and game awareness.',
  },
  {
    num: '06',
    title: 'Education & Personal Development',
    desc: 'Academic education, discipline, leadership, communication and life skills.',
  },
  {
    num: '07',
    title: 'Professional Coaching & Mentorship',
    desc: 'Learning from experienced coaches, professional footballers and specialists across different areas of the game.',
  },
  {
    num: '08',
    title: 'Competition & Professional Exposure',
    desc: 'Opportunities to experience higher levels of football and demonstrate individual ability.',
  },
  {
    num: '09',
    title: 'Career Development & Professional Opportunities',
    desc: 'Appropriate pathways towards club trials, professional opportunities and continued career guidance.',
  },
];

function AboutPitchCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const formation = [
      { x: 0.08, y: 0.5 },
      { x: 0.24, y: 0.18 },
      { x: 0.22, y: 0.39 },
      { x: 0.22, y: 0.61 },
      { x: 0.24, y: 0.82 },
      { x: 0.48, y: 0.28 },
      { x: 0.45, y: 0.5 },
      { x: 0.48, y: 0.72 },
      { x: 0.76, y: 0.22 },
      { x: 0.82, y: 0.5 },
      { x: 0.76, y: 0.78 },
    ].map((p, i) => ({ ...p, phase: i * 0.75 }));

    const passSequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 1, 5, 9];
    let passIdx = 0;
    let progress = 0;

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Football pitch markings
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.08)';
      ctx.lineWidth = 1.5;
      const pad = 32;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      // Halfway line & center circle
      ctx.beginPath();
      ctx.moveTo(w / 2, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.14, 0, Math.PI * 2);
      ctx.stroke();

      // Penalty boxes
      const boxW = Math.min(150, w * 0.13);
      const boxH = Math.min(300, h * 0.38);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

      // Moving 4-3-3 player nodes
      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0012 + p.phase) * 18,
        y: p.y * h + Math.cos(time * 0.0014 + p.phase) * 16,
      }));

      pts.forEach((pt, idx) => {
        ctx.fillStyle = idx === 0 ? 'rgba(255, 85, 0, 0.42)' : 'rgba(204, 255, 0, 0.28)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = idx === 0 ? 'rgba(255, 85, 0, 0.6)' : 'rgba(204, 255, 0, 0.42)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Continuous passing trajectory & glowing football
      progress += 0.017;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(255, 85, 0, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.lineTo(toPt.x, toPt.y);
      ctx.stroke();
      ctx.restore();

      const bx = fromPt.x + (toPt.x - fromPt.x) * progress;
      const by = fromPt.y + (toPt.y - fromPt.y) * progress;

      ctx.fillStyle = '#ccff00';
      ctx.shadowColor = '#ccff00';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
}

function FlowConduit({
  nextLabel,
  accent = 'lime',
}: {
  nextLabel: string;
  accent?: 'lime' | 'orange';
}) {
  const isLime = accent === 'lime';
  return (
    <div className="relative z-20 flex flex-col items-center justify-center py-2 select-none">
      <div className="relative h-20 sm:h-24 w-[3px] rounded-full bg-white/10 overflow-hidden">
        <div
          className={`about-conduit-fill h-full w-full origin-top ${
            isLime
              ? 'bg-gradient-to-b from-[#ff5500] via-[#ccff00] to-[#ccff00]'
              : 'bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ff5500]'
          }`}
        />
      </div>
      <div
        className={`mt-2 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-display font-bold uppercase tracking-[0.24em] backdrop-blur-md ${
          isLime
            ? 'border-[#ccff00]/40 bg-[#ccff00]/10 text-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.2)]'
            : 'border-[#ff5500]/45 bg-[#ff5500]/10 text-[#ff5500] shadow-[0_0_20px_rgba(255,85,0,0.22)]'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full animate-ping ${
            isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
          }`}
        />
        <span>{nextLabel}</span>
      </div>
    </div>
  );
}

function SpotlightGlassCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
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
      className={`group relative rounded-3xl bg-black/65 backdrop-blur-md border border-white/15 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#ccff00]/45 ${className}`}
    >
      <div
        className="pointer-events-none absolute top-0 left-8 right-1/3 h-[1.5px] bg-gradient-to-r from-[#ccff00]/80 via-[#ccff00]/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 right-8 h-[1.5px] bg-gradient-to-l from-[#ff5500]/75 via-[#ccff00]/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, rgba(204,255,0,0.09), rgba(255,85,0,0.04) 45%, transparent 72%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default function AboutPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero entrance (transform-only so content is never stuck invisible)
      gsap.from('.about-hero-stagger', {
        y: 28,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Continuous sweeping light trails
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

      // Continuous ticker marquee
      gsap.to('.about-marquee-track', {
        xPercent: -50,
        duration: 22,
        ease: 'none',
        repeat: -1,
      });

      // Parallax stadium layers
      gsap.utils.toArray<HTMLElement>('.about-stadium-wrap').forEach((wrap) => {
        const bowl = wrap.querySelector('.stadium-layer-bowl');
        const lights = wrap.querySelector('.stadium-layer-lights');
        if (bowl) {
          gsap.to(bowl, {
            y: -45,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 1.1 },
          });
        }
        if (lights) {
          gsap.to(lights, {
            y: -65,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 1.3 },
          });
        }
      });

      // Scroll-scrubbed spinning & drifting 3D footballs along the journey
      gsap.utils.toArray<HTMLElement>('.about-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -90 : 90,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      });

      // Scroll-scrubbed glowing section-to-section conduit lines
      gsap.utils.toArray<HTMLElement>('.about-conduit-fill').forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleY: 0.15 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: bar,
              start: 'top 88%',
              end: 'bottom 45%',
              scrub: 0.5,
            },
          }
        );
      });

      // Scroll-scrubbed 3-stage horizontal bridge beam in Our Story
      gsap.fromTo(
        '.about-stages-beam',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-stages-wrap',
            start: 'top 82%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );

      // Client-favorite Serpentine Rope Animation connecting 01 -> 09 in What We Do
      const ropeLine = el.querySelector<SVGPathElement>('.ecosystem-rope-line');
      if (ropeLine) {
        const ropeLen = ropeLine.getTotalLength();
        gsap.set(ropeLine, { strokeDasharray: ropeLen, strokeDashoffset: ropeLen });
        gsap.to(ropeLine, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ecosystem-grid',
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: 0.8,
          },
        });
      }

      // Smooth upward motion on section blocks without opacity:0 traps
      gsap.utils.toArray<HTMLElement>('.about-flow-block').forEach((block) => {
        gsap.from(block, {
          y: 26,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: block,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, el);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-[#050608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1 pt-20 sm:pt-24">
        {/* ================================================================= */}
        {/* SECTION 1: ABOUT BRISK PRO FOOTBALL MASTERY + SHORT DESCRIPTION   */}
        {/* ================================================================= */}
        <section className="about-stadium-wrap relative overflow-hidden bg-[#000000] pt-16 sm:pt-24 pb-10 sm:pb-14">
          <StadiumBackground />
          <StadiumLighting />
          <LightTrails />
          <TacticalOverlay />

          {/* Floating Scroll-Spinning Modern Footballs */}
          <div
            className="about-scroll-ball pointer-events-none hidden lg:block absolute top-24 right-10 w-28 h-28 rounded-full overflow-hidden opacity-35 border-2 border-[#ccff00]/45 shadow-[0_0_45px_rgba(204,255,0,0.22)]"
            aria-hidden="true"
          >
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div
            className="about-scroll-ball pointer-events-none hidden xl:block absolute bottom-24 left-8 w-20 h-20 rounded-full overflow-hidden opacity-25 border border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]"
            aria-hidden="true"
          >
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover scale-[1.12]"
            />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
            {/* 1. Eyebrow + Roadmap Headline */}
            <div className="text-center max-w-5xl mx-auto space-y-5">
              <div className="about-hero-stagger">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-lg lg:text-xl tracking-[0.22em] px-7 py-2.5 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
                  <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                  ABOUT BRISK PRO FOOTBALL MASTERY
                </span>
              </div>

              <h1 className="about-hero-stagger font-display font-bold uppercase leading-[0.9] text-5xl sm:text-7xl lg:text-[88px] tracking-tight text-white">
                <span className="block">YOUR ROADMAP TO</span>
                <span className="block text-[#ccff00]">PROFESSIONAL FOOTBALL</span>
              </h1>

              <p className="about-hero-stagger font-display font-bold uppercase tracking-[0.08em] text-lg sm:text-2xl lg:text-[26px] text-[#ff5500]">
                Your Journey. Your Development. Your Path to the Professional Game.
              </p>

              {/* Quick Chapter Flow Pills */}
              <div className="about-hero-stagger flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1">
                {[
                  { href: '#core-belief', label: '01 · OUR CORE BELIEF' },
                  { href: '#our-story', label: '02 · OUR STORY' },
                  { href: '#what-we-do', label: '03 · WHAT WE DO' },
                ].map((pill) => (
                  <a
                    key={pill.href}
                    href={pill.href}
                    className="rounded-full border border-white/15 bg-black/55 backdrop-blur-md hover:border-[#ccff00]/65 hover:bg-[#ccff00]/10 hover:text-[#ccff00] px-4 sm:px-5 py-2 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] text-slate-200 transition-all"
                  >
                    {pill.label}
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Short Description About Brisk (Glassmorphic Stadium Card — No Belief/Story Duplication) */}
            <SpotlightGlassCard className="about-hero-stagger max-w-5xl mx-auto p-7 sm:p-10 lg:p-12">
              <div className="space-y-6 text-center">
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[34px] leading-[1.08] text-white max-w-4xl mx-auto">
                  At Brisk Pro Football Mastery, we believe becoming a professional footballer
                  requires{' '}
                  <span className="text-[#ccff00]">much more than football training alone.</span>
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left text-base sm:text-lg text-slate-200 leading-relaxed pt-2">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6">
                    <span className="block h-1 w-10 rounded-full bg-[#ff5500] mb-3" />
                    <p>
                      It demands the right guidance, personalized development, scientific
                      preparation, professional mentorship and opportunities to progress.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6">
                    <span className="block h-1 w-10 rounded-full bg-[#ccff00] mb-3" />
                    <p>
                      We bring these elements together through a structured three-stage
                      player-development pathway, designed to help aspiring footballers develop
                      their potential, prepare for the demands of professional football and pursue
                      opportunities at higher levels of the game.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/12">
                  <p className="font-display font-bold uppercase text-xl sm:text-2xl lg:text-[28px] leading-snug text-white">
                    We don’t just focus on how players train today.{' '}
                    <span className="text-[#ccff00]">
                      We focus on what they need to become tomorrow.
                    </span>
                  </p>
                </div>
              </div>
            </SpotlightGlassCard>

            {/* Seamless Continuation Conduit into Our Core Belief */}
            <FlowConduit nextLabel="CHAPTER 01 · OUR CORE BELIEF" accent="lime" />
          </div>

          <StadiumForeground />
        </section>

        {/* Kinetic Continuity Ticker Strip */}
        <div className="border-y border-white/10 bg-[#080a0e] py-3.5 overflow-hidden">
          <div className="about-marquee-track flex w-max whitespace-nowrap gap-8 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.26em]">
            {[0, 1, 2, 3].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0">
                <span className="text-[#ccff00]">YOUR JOURNEY</span>
                <span className="text-[#ff5500]">•</span>
                <span className="text-white">YOUR DEVELOPMENT</span>
                <span className="text-[#ff5500]">•</span>
                <span className="text-[#ccff00]">YOUR PATH TO THE PROFESSIONAL GAME</span>
                <span className="text-[#ff5500]">•</span>
                <span className="text-white">DEVELOP · PREPARE · LAUNCH &amp; ADVANCE</span>
                <span className="text-[#ff5500]">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* SECTION 2: OUR CORE BELIEF                                        */}
        {/* ================================================================= */}
        <section
          id="core-belief"
          className="relative overflow-hidden bg-gradient-to-b from-[#06080c] via-[#090d12] to-[#06070a] pt-14 sm:pt-20 pb-10 sm:pb-14"
        >
          <AboutPitchCanvas />

          {/* Ambient Floodlights & Scroll-Rotating Football */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div
              className="absolute -top-24 -left-20 h-96 w-96 rounded-full animate-pulse"
              style={{
                background: 'radial-gradient(circle, rgba(204,255,0,0.12) 0%, transparent 70%)',
              }}
            />
            <div
              className="absolute bottom-10 -right-20 h-96 w-96 rounded-full animate-pulse"
              style={{
                background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 70%)',
                animationDelay: '1.3s',
              }}
            />
            <div className="about-scroll-ball hidden lg:block absolute top-1/3 -right-10 w-36 h-36 rounded-full overflow-hidden opacity-25 border-2 border-[#ccff00]/35">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="144px"
                className="object-cover scale-[1.12]"
              />
            </div>
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
            {/* Section Header */}
            <div className="about-flow-block text-center max-w-5xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-7 py-2.5 shadow-[0_0_26px_rgba(255,85,0,0.4)]">
                <Sparkles className="w-5 h-5" />
                OUR CORE BELIEF
              </span>

              <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl lg:text-[58px] text-white">
                INDIA DOESN’T LACK FOOTBALL POTENTIAL.{' '}
                <span className="text-[#ccff00]">
                  IT NEEDS A STRONGER PATHWAY TO TRANSFORM THAT POTENTIAL INTO WORLD-CLASS
                  FOOTBALLERS.
                </span>
              </h2>
            </div>

            {/* Two-Column Interactive Editorial Cards */}
            <div className="about-flow-block grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <SpotlightGlassCard className="lg:col-span-7 p-7 sm:p-9 space-y-5">
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  Across India, extraordinary football talent exists in cities, towns, villages,
                  schools and local communities. Every generation produces young players with
                  passion, natural ability and the ambition to reach the highest levels of the
                  game.
                </p>

                <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ff5500]">
                  Yet, potential alone does not guarantee progress.
                </p>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  The challenge lies in identifying promising players, understanding their
                  individual needs, providing the right development environment and preparing them
                  for the demands of professional football.
                </p>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  A talented player needs more than an opportunity to play. They need:
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {CORE_BELIEF_PILLARS.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#ccff00]/10 border border-[#ccff00]/35 px-3.5 py-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#ccff00]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightGlassCard>

              <SpotlightGlassCard className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between space-y-6 bg-gradient-to-br from-[#0e150a]/90 via-black/75 to-[#160c07]/90">
                <div className="space-y-4">
                  <span className="inline-block h-1 w-12 rounded-full bg-[#ff5500]" />
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                    Without these essential elements working together, enormous potential can
                    remain unrealized.
                  </p>
                  <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ccff00] leading-snug">
                    This is the gap Brisk Pro Football Mastery aims to address.
                  </p>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                    We believe that talent should not be limited by a lack of direction, access or
                    opportunity. Every promising player deserves a meaningful pathway to develop,
                    compete and progress.
                  </p>
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                    Our ambition extends beyond developing professional footballers in India. We
                    aspire to contribute to a generation of Indian players capable of competing in
                    top-tier international leagues and ultimately representing India at the{' '}
                    <span className="text-[#ccff00] font-semibold">FIFA World Cup</span>.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/12">
                  <p className="font-display font-bold uppercase text-lg sm:text-xl text-white leading-tight">
                    POTENTIAL EXISTS EVERYWHERE.{' '}
                    <span className="text-[#ff5500]">
                      THE RIGHT PATHWAY CAN CHANGE EVERYTHING.
                    </span>
                  </p>
                </div>
              </SpotlightGlassCard>
            </div>

            {/* Seamless Continuation Conduit into Our Story */}
            <FlowConduit nextLabel="CHAPTER 02 · OUR STORY" accent="orange" />
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 3: OUR STORY                                              */}
        {/* ================================================================= */}
        <section
          id="our-story"
          className="relative overflow-hidden bg-[#050608] border-t border-white/10 pt-14 sm:pt-20 pb-10 sm:pb-14"
        >
          {/* Architectural Grid + Rotating Tactical Rings + Scroll Football */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '52px 52px',
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <svg
              viewBox="0 0 600 600"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-15 animate-[spin_48s_linear_infinite]"
            >
              <circle
                cx="300"
                cy="300"
                r="260"
                fill="none"
                stroke="#ccff00"
                strokeWidth="1.2"
                strokeDasharray="10 14"
              />
              <circle
                cx="300"
                cy="300"
                r="185"
                fill="none"
                stroke="#ff5500"
                strokeWidth="1.2"
                strokeDasharray="6 10"
              />
            </svg>
            <div className="about-scroll-ball hidden lg:block absolute top-28 -left-10 w-36 h-36 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/40">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="144px"
                className="object-cover scale-[1.12]"
              />
            </div>
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
            {/* Story Header */}
            <div className="about-flow-block text-center max-w-5xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-7 py-2.5 shadow-[0_0_26px_rgba(255,85,0,0.4)]">
                <Flame className="w-5 h-5" />
                OUR STORY
              </span>

              <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-6xl lg:text-[66px] text-white">
                AN IDEA DRIVEN BY A{' '}
                <span className="text-[#ccff00]">BIGGER AMBITION.</span>
              </h2>

              <p className="font-display font-bold uppercase text-xl sm:text-2xl lg:text-3xl text-[#ff5500] leading-snug max-w-4xl mx-auto">
                WHAT IF INDIA’S NEXT GREAT FOOTBALLER IS ALREADY OUT THERE — WAITING FOR THE RIGHT
                OPPORTUNITY TO BE DISCOVERED AND DEVELOPED?
              </p>
            </div>

            {/* Story Narrative Split */}
            <div className="about-flow-block grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SpotlightGlassCard className="p-7 sm:p-9 space-y-4">
                <span className="block h-1 w-12 rounded-full bg-[#ff5500]" />
                <p className="text-lg sm:text-xl font-semibold text-white">
                  This question lies at the heart of Brisk Pro Football Mastery.
                </p>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Across the country, countless young players dream of becoming professional
                  footballers. Some have exceptional natural ability. Others possess the
                  determination, discipline and passion required to go further.
                </p>
                <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ccff00] pt-1">
                  But dreams need direction. Talent needs development. And ambition needs a pathway.
                </p>
              </SpotlightGlassCard>

              <SpotlightGlassCard className="p-7 sm:p-9 space-y-4">
                <span className="block h-1 w-12 rounded-full bg-[#ccff00]" />
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  We envisioned a football development system that could bring all these elements
                  together — one that looks beyond conventional coaching and considers every
                  important aspect of a player’s journey.
                </p>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  A system where players are not simply trained, but understood, evaluated, guided,
                  educated and progressively prepared for the professional game.
                </p>
                <p className="font-display font-bold uppercase text-xl sm:text-2xl text-white pt-1">
                  That vision became the foundation of{' '}
                  <span className="text-[#ff5500]">Brisk Pro Football Mastery.</span>
                </p>
              </SpotlightGlassCard>
            </div>

            {/* 3 Progressive Stages with Scroll-Animated Connecting Beam */}
            <div className="about-flow-block about-stages-wrap space-y-6">
              <p className="text-center font-display font-bold uppercase text-sm sm:text-lg tracking-[0.22em] text-[#ccff00]">
                TODAY, WE ARE BUILDING THAT VISION AROUND THREE PROGRESSIVE STAGES
              </p>

              <div className="relative">
                {/* Horizontal glowing connector beam on desktop */}
                <div
                  className="hidden md:block pointer-events-none absolute left-16 right-16 top-1/2 -translate-y-1/2 h-[3px] bg-white/10 rounded-full overflow-hidden z-0"
                  aria-hidden="true"
                >
                  <div className="about-stages-beam h-full w-full origin-left bg-gradient-to-r from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_0_16px_rgba(204,255,0,0.6)]" />
                </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
                  {THREE_STAGES.map((item) => (
                    <div
                      key={item.stage}
                      className={`rounded-2xl bg-[#0b0e13]/95 backdrop-blur-md border ${item.borderClass} p-6 sm:p-7 space-y-3.5 transition-all duration-300 hover:-translate-y-1 shadow-[0_16px_40px_rgba(0,0,0,0.45)]`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-display font-bold text-xs tracking-[0.18em] ${item.badgeClass}`}
                        >
                          STEP {item.num}
                        </span>
                        <ArrowRight className="w-4 h-4 text-white/40" />
                      </div>
                      <h3
                        className="font-display font-bold uppercase text-xl sm:text-2xl"
                        style={{ color: item.accent }}
                      >
                        {item.stage}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Closing Story Spotlight */}
            <SpotlightGlassCard className="about-flow-block p-8 sm:p-11 text-center space-y-4 bg-gradient-to-r from-[#0d1209]/90 via-[#0a0c10]/95 to-[#140c08]/90">
              <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
                Our journey is part of a much bigger ambition — contributing to the future of Indian
                football by helping develop players who are prepared to compete beyond national
                boundaries.
              </p>
              <p className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-[#ccff00]">
                OUR STORY IS STILL BEING WRITTEN.
              </p>
              <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
                And we want the next chapters to be written by the players who progress through the
                pathway we are building.
              </p>
              <p className="font-display font-bold uppercase text-xl sm:text-2xl lg:text-3xl text-white pt-1">
                PLAYERS WHO DON’T JUST DREAM OF THE WORLD STAGE.{' '}
                <span className="text-[#ff5500]">PLAYERS WHO ARE PREPARED FOR IT.</span>
              </p>
            </SpotlightGlassCard>

            {/* Seamless Continuation Conduit into What We Do */}
            <FlowConduit nextLabel="CHAPTER 03 · WHAT WE DO" accent="lime" />
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 4: WHAT WE DO (Client-Favorite Semi-Transparent Black &   */}
        {/*            Volt-Green Cards with Serpentine Moving Line!)         */}
        {/* ================================================================= */}
        <section
          id="what-we-do"
          className="about-stadium-wrap relative overflow-hidden bg-[#000000] border-t border-white/10 py-20 sm:py-28"
        >
          <StadiumBackground />
          <StadiumLighting />
          <LightTrails />
          <TacticalOverlay />

          <div
            className="about-scroll-ball pointer-events-none hidden lg:block absolute top-20 right-12 w-28 h-28 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_40px_rgba(204,255,0,0.2)]"
            aria-hidden="true"
          >
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
            {/* Header */}
            <div className="about-flow-block text-center max-w-5xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-7 py-2.5 shadow-[0_0_26px_rgba(255,85,0,0.4)]">
                <Layers className="w-5 h-5" />
                WHAT WE DO
              </span>

              <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-5xl lg:text-[62px] text-white">
                BUILDING A COMPLETE{' '}
                <span className="text-[#ccff00]">FOOTBALL DEVELOPMENT ECOSYSTEM.</span>
              </h2>

              <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-200 leading-relaxed">
                Brisk Pro Football Mastery is a football development and professional career pathway
                designed to support aspiring footballers from their initial development stages
                towards professional football and beyond. We bring together the different
                disciplines, professionals and opportunities that contribute to developing a
                complete footballer.
              </p>

              <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.24em] text-[#ccff00] pt-1">
                OUR INTEGRATED DEVELOPMENT ECOSYSTEM ENCOMPASSES
              </p>
            </div>

            {/* Client-Favorite 9-Pillar Semi-Transparent Black + Volt-Green Grid with Serpentine Rope */}
            <div className="ecosystem-grid relative">
              <svg
                viewBox="0 0 1200 540"
                preserveAspectRatio="none"
                className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="aboutRopeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff5500" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#ccff00" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ff5500" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                {/* Dashed tactical base guide */}
                <path
                  d="M 180 90 L 1020 90 C 1130 90, 1130 270, 1020 270 L 180 270 C 70 270, 70 450, 180 450 L 1020 450"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="3.5"
                  strokeDasharray="8 10"
                />
                {/* Scroll-scrubbed glowing serpentine rope */}
                <path
                  className="ecosystem-rope-line"
                  d="M 180 90 L 1020 90 C 1130 90, 1130 270, 1020 270 L 180 270 C 70 270, 70 450, 180 450 L 1020 450"
                  fill="none"
                  stroke="url(#aboutRopeGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(204, 255, 0, 0.45))' }}
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                {ECOSYSTEM_PILLARS.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="group relative rounded-2xl bg-black/68 backdrop-blur-md border border-white/15 p-6 sm:p-7 hover:border-[#ccff00]/60 hover:-translate-y-1 transition-all duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.5)]"
                  >
                    <div
                      className="pointer-events-none absolute top-0 left-6 right-1/2 h-[1.5px] bg-gradient-to-r from-[#ccff00]/75 to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    <div className="flex items-start gap-4">
                      <span className="font-display font-bold text-4xl sm:text-5xl text-[#ccff00]/85 group-hover:text-[#ccff00] tabular-nums leading-none flex-shrink-0 drop-shadow-[0_0_12px_rgba(204,255,0,0.25)]">
                        {pillar.num}
                      </span>
                      <div>
                        <h3 className="font-display font-bold uppercase text-lg sm:text-xl text-white group-hover:text-[#ccff00] transition-colors mb-1.5 leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unified Pathway Finale Card */}
            <SpotlightGlassCard className="about-flow-block max-w-5xl mx-auto p-8 sm:p-11 lg:p-12 space-y-6 text-center">
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-4xl mx-auto">
                These elements are connected through our three-stage development pathway. The
                journey begins with understanding and developing the individual player. It
                progresses into a residential environment where football, education and performance
                become part of everyday life. It then extends towards professional opportunities,
                club transitions and continued athlete development.
              </p>

              <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] text-[#ff5500]">
                EVERY STAGE HAS A DISTINCT PURPOSE, CONNECTED BY ONE COMMON OBJECTIVE
              </p>

              <div className="rounded-2xl bg-[#ccff00]/10 border border-[#ccff00]/40 p-6 sm:p-8 shadow-[0_0_30px_rgba(204,255,0,0.12)]">
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl text-[#ccff00] leading-tight">
                  TO DEVELOP BETTER FOOTBALLERS AND PREPARE THEM FOR THE HIGHEST LEVELS OF THE
                  GAME.
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto">
                We don’t see professional football as a destination that can be reached through a
                single trial or opportunity.{' '}
                <span className="text-white font-semibold">
                  We see it as a journey that requires continuous development, preparation, exposure
                  and support.
                </span>
              </p>

              <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
                <div>
                  <p className="font-display font-bold uppercase text-xl sm:text-2xl text-white">
                    BRISK PRO FOOTBALL MASTERY
                  </p>
                  <p className="font-display font-bold uppercase text-base sm:text-lg text-[#ff5500]">
                    FROM POTENTIAL TO PROFESSIONAL. AND BEYOND.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/journey"
                    className="inline-flex items-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] border border-white/25 hover:border-[#ccff00] text-white hover:text-[#ccff00] font-display font-bold uppercase text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all"
                  >
                    <span>Explore 3-Stage Pathway</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <BriskButton variant="lime" onClick={() => setEnquiryOpen(true)}>
                    APPLY NOW
                  </BriskButton>
                </div>
              </div>
            </SpotlightGlassCard>
          </div>

          <StadiumForeground />
        </section>
      </main>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

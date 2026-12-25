'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  Compass,
  Flame,
  GraduationCap,
  HeartPulse,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { BriskButton } from '@/components/shared/Button';
import { StadiumBackground } from '@/components/home/about/StadiumBackground';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { TacticalOverlay } from '@/components/home/about/TacticalOverlay';
import { StadiumForeground } from '@/components/home/about/StadiumForeground';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';

gsap.registerPlugin(ScrollTrigger);

const INTRO_DEMANDS = [
  { num: '01', label: 'Right Guidance', icon: Compass },
  { num: '02', label: 'Personalized Development', icon: Target },
  { num: '03', label: 'Scientific Preparation', icon: Activity },
  { num: '04', label: 'Professional Mentorship', icon: Users },
  { num: '05', label: 'Opportunities to Progress', icon: TrendingUp },
];

const CORE_BELIEF_PILLARS = [
  { label: 'Structured Coaching', icon: Target },
  { label: 'Tactical Education', icon: Brain },
  { label: 'Physical Preparation', icon: Activity },
  { label: 'Sports Nutrition', icon: HeartPulse },
  { label: 'Injury Prevention', icon: ShieldCheck },
  { label: 'Psychological Support', icon: Flame },
  { label: 'Quality Competition', icon: Trophy },
  { label: 'Professional Guidance', icon: Award },
];

const STORY_TIMELINE = [
  {
    tag: '01 · THE SPARK',
    accent: '#ff5500',
    title: 'This question lies at the heart of Brisk Pro Football Mastery.',
    body: 'Across the country, countless young players dream of becoming professional footballers. Some have exceptional natural ability. Others possess the determination, discipline and passion required to go further.',
  },
  {
    tag: '02 · THE REALITY',
    accent: '#ccff00',
    title: 'But dreams need direction. Talent needs development. And ambition needs a pathway.',
    body: 'We envisioned a football development system that could bring all these elements together — one that looks beyond conventional coaching and considers every important aspect of a player’s journey.',
  },
  {
    tag: '03 · THE FOUNDATION',
    accent: '#ff5500',
    title: 'That vision became the foundation of Brisk Pro Football Mastery.',
    body: 'A system where players are not simply trained, but understood, evaluated, guided, educated and progressively prepared for the professional game.',
  },
];

const THREE_STAGES = [
  {
    num: '01',
    stage: 'STAGE 1 — DEVELOP',
    accent: '#ccff00',
    image: '/images/online-development/stage1-online.png',
    borderClass: 'border-[#ccff00]/35 hover:border-[#ccff00]/75',
    badgeClass: 'bg-[#ccff00] text-black',
    desc: 'Identify individual potential and build the technical, tactical, physical and mental foundations required for progress.',
  },
  {
    num: '02',
    stage: 'STAGE 2 — PREPARE',
    accent: '#ff5500',
    image: '/images/residential-development/stage2-residential.png',
    borderClass: 'border-[#ff5500]/35 hover:border-[#ff5500]/75',
    badgeClass: 'bg-[#ff5500] text-white',
    desc: 'Create an immersive development environment combining professional football training, academic education, sports science and exposure to the professional game.',
  },
  {
    num: '03',
    stage: 'STAGE 3 — LAUNCH & ADVANCE',
    accent: '#ccff00',
    image: '/images/professional-pathway/stage3-pathway.png',
    borderClass: 'border-[#ccff00]/35 hover:border-[#ccff00]/75',
    badgeClass: 'bg-[#ccff00] text-black',
    desc: 'Create pathways towards professional opportunities and continue supporting athletes as they transition into and progress through their football careers.',
  },
];

const ECOSYSTEM_PILLARS = [
  {
    num: '01',
    tag: 'SCOUTING',
    title: 'Talent Identification & Assessment',
    desc: 'Understanding each player’s abilities, potential and development requirements.',
    image: '/images/beyond-the-pitch/scouting-trials.png',
    imageAlt: 'Football talent identification and scouting assessment',
    icon: Target,
    accent: 'lime' as const,
  },
  {
    num: '02',
    tag: 'TRAINING',
    title: 'Individualized Football Development',
    desc: 'Personalized technical, tactical and position-specific training.',
    image: '/images/online-development/stage1-online.png',
    imageAlt: 'Individualized technical and tactical football development',
    icon: Sparkles,
    accent: 'orange' as const,
  },
  {
    num: '03',
    tag: 'PERFORMANCE',
    title: 'Sports Science & Physical Performance',
    desc: 'Strength and conditioning, speed, agility, endurance and physical preparation.',
    image: '/images/beyond-the-pitch/fitness-wellbeing.png',
    imageAlt: 'Sports science and physical conditioning for footballers',
    icon: Activity,
    accent: 'lime' as const,
  },
  {
    num: '04',
    tag: 'RECOVERY',
    title: 'Sports Nutrition & Recovery',
    desc: 'Individualized nutritional guidance, recovery strategies and injury prevention.',
    image: '/images/values/value-03.jpg',
    imageAlt: 'Evidence-based sports nutrition, recovery and injury prevention',
    icon: HeartPulse,
    accent: 'orange' as const,
  },
  {
    num: '05',
    tag: 'INTELLIGENCE',
    title: 'Football Intelligence & Mental Performance',
    desc: 'Tactical understanding, decision-making, psychological preparation and game awareness.',
    image: '/images/stage3/s3-07-psychology.jpg',
    imageAlt: 'Tactical football intelligence and mental performance',
    icon: Brain,
    accent: 'lime' as const,
  },
  {
    num: '06',
    tag: 'EDUCATION',
    title: 'Education & Personal Development',
    desc: 'Academic education, discipline, leadership, communication and life skills.',
    image: '/images/beyond-the-pitch/education-support.png',
    imageAlt: 'Academic education and personal development for student athletes',
    icon: GraduationCap,
    accent: 'orange' as const,
  },
  {
    num: '07',
    tag: 'MENTORSHIP',
    title: 'Professional Coaching & Mentorship',
    desc: 'Learning from experienced coaches, professional footballers and specialists across different areas of the game.',
    image: '/images/people/pro-demo-action.jpg',
    imageAlt: 'Professional football coaching and player mentorship',
    icon: Users,
    accent: 'lime' as const,
  },
  {
    num: '08',
    tag: 'EXPOSURE',
    title: 'Competition & Professional Exposure',
    desc: 'Opportunities to experience higher levels of football and demonstrate individual ability.',
    image: '/images/values/value-02.jpg',
    imageAlt: 'High-level football competition and professional exposure',
    icon: Trophy,
    accent: 'orange' as const,
  },
  {
    num: '09',
    tag: 'CAREER',
    title: 'Career Development & Professional Opportunities',
    desc: 'Appropriate pathways towards club trials, professional opportunities and continued career guidance.',
    image: '/images/beyond-the-pitch/career-support.png',
    imageAlt: 'Professional football career pathway and club opportunities',
    icon: TrendingUp,
    accent: 'lime' as const,
  },
];

function EcosystemPillarCard({
  pillar,
}: {
  pillar: (typeof ECOSYSTEM_PILLARS)[number];
}) {
  const Icon = pillar.icon;
  const isLime = pillar.accent === 'lime';
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 5,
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
      className={`group relative overflow-hidden rounded-3xl bg-[#0a0d12] border transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
        isLime
          ? 'border-[#ccff00]/22 hover:border-[#ccff00]/80 hover:shadow-[0_24px_56px_rgba(204,255,0,0.16)]'
          : 'border-[#ff5500]/22 hover:border-[#ff5500]/80 hover:shadow-[0_24px_56px_rgba(255,85,0,0.18)]'
      }`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${tilt.sx}% ${tilt.sy}%, ${
            isLime ? 'rgba(204,255,0,0.12)' : 'rgba(255,85,0,0.13)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Panoramic Photo Header */}
      <div className="relative h-36 sm:h-40 w-full overflow-hidden">
        <Image
          src={pillar.image}
          alt={pillar.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,13,18,0.18) 0%, rgba(10,13,18,0.55) 62%, #0a0d12 100%)',
          }}
        />

        {/* Top-left Numeral + Category Capsule */}
        <div className="absolute top-3.5 left-4 z-10 flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 font-display font-bold text-xs tracking-[0.14em] tabular-nums shadow-lg ${
              isLime ? 'bg-[#ccff00] text-black' : 'bg-[#ff5500] text-white'
            }`}
          >
            {pillar.num}
          </span>
          <span className="inline-flex items-center rounded-full bg-black/75 border border-white/15 px-3 py-1 font-display font-bold uppercase text-[10px] tracking-[0.2em] text-slate-200">
            {pillar.tag}
          </span>
        </div>

        {/* Top-right Oversized Subtle Watermark Numeral */}
        <span
          className={`pointer-events-none absolute -top-2 right-4 font-display font-bold text-6xl leading-none select-none transition-colors duration-300 ${
            isLime
              ? 'text-[#ccff00]/[0.14] group-hover:text-[#ccff00]/30'
              : 'text-[#ff5500]/[0.14] group-hover:text-[#ff5500]/30'
          }`}
          aria-hidden="true"
        >
          {pillar.num}
        </span>

        {/* Floating Icon Badge Bridging Photo & Text */}
        <div className="absolute bottom-2.5 right-4 z-10">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5 ${
              isLime
                ? 'bg-[#0b0e13]/92 border-[#ccff00]/55 text-[#ccff00]'
                : 'bg-[#0b0e13]/92 border-[#ff5500]/55 text-[#ff5500]'
            }`}
          >
            <Icon className="w-5 h-5" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 p-6 sm:p-7 pt-4 flex-1 flex flex-col space-y-3">
        {/* Corner tactical bottom-left bracket */}
        <span
          className={`pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 ${
            isLime ? 'border-[#ccff00]/40' : 'border-[#ff5500]/40'
          }`}
          aria-hidden="true"
        />

        <div
          className={`h-[2px] w-10 group-hover:w-20 rounded-full transition-all duration-500 ${
            isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
          }`}
        />
        <h3
          className={`font-display font-bold uppercase text-xl sm:text-[22px] text-white leading-[1.08] transition-colors ${
            isLime ? 'group-hover:text-[#ccff00]' : 'group-hover:text-[#ff5500]'
          }`}
        >
          {pillar.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
          {pillar.desc}
        </p>
      </div>
    </article>
  );
}

const PATHWAY_CONNECTIONS = [
  {
    step: 'PHASE 01',
    title: 'Individual Foundation',
    text: 'Understanding and developing the individual player.',
    accent: 'text-[#ccff00]',
    dot: 'bg-[#ccff00]',
  },
  {
    step: 'PHASE 02',
    title: 'Residential Immersion',
    text: 'Where football, education and performance become everyday life.',
    accent: 'text-[#ff5500]',
    dot: 'bg-[#ff5500]',
  },
  {
    step: 'PHASE 03',
    title: 'Professional Progression',
    text: 'Pro opportunities, club transitions and continued athlete development.',
    accent: 'text-[#ccff00]',
    dot: 'bg-[#ccff00]',
  },
];

function AboutPitchCanvas() {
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

      ctx.strokeStyle = 'rgba(204, 255, 0, 0.07)';
      ctx.lineWidth = 1.5;
      const pad = 32;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      ctx.beginPath();
      ctx.moveTo(w / 2, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.14, 0, Math.PI * 2);
      ctx.stroke();

      const boxW = Math.min(150, w * 0.13);
      const boxH = Math.min(300, h * 0.38);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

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

      drawGlowDot(ctx, bx, by, 5.5, '#ccff00', 1);
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      aria-hidden="true"
    />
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
      gsap.from('.about-hero-stagger', {
        y: 26,
        duration: 0.8,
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

      // Live Tactical Radar & Passing Ball in Our Story Background
      gsap.to('.story-radar-sweep', {
        rotation: 360,
        transformOrigin: '720px 320px',
        duration: 7,
        repeat: -1,
        ease: 'none',
      });

      const storyBallTl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
      storyBallTl
        .to('.story-tactical-ball', { x: 240, y: -110, duration: 1.2, ease: 'power2.inOut' })
        .to('.story-tactical-ball', { x: 470, y: -35, duration: 1.1, ease: 'power2.inOut' })
        .to('.story-tactical-ball', { x: 630, y: 0, duration: 0.85, ease: 'power2.in' })
        .to(
          '.story-goal-flash',
          {
            opacity: 0.85,
            scale: 1.4,
            transformOrigin: '1350px 320px',
            duration: 0.35,
            yoyo: true,
            repeat: 1,
          },
          '-=0.15'
        )
        .set('.story-tactical-ball', { x: 0, y: 0 });

      gsap.utils.toArray<HTMLElement>('.about-stadium-wrap').forEach((wrap) => {
        const bowl = wrap.querySelector('.stadium-layer-bowl');
        const lights = wrap.querySelector('.stadium-layer-lights');
        if (bowl) {
          gsap.to(bowl, {
            y: -45,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 0.3 },
          });
        }
        if (lights) {
          gsap.to(lights, {
            y: -65,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: 0.3 },
          });
        }
      });

      gsap.utils.toArray<HTMLElement>('.about-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -85 : 85,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.3,
          },
        });
      });

      // Scroll-scrubbed vertical line for Story Timeline
      gsap.fromTo(
        '.about-story-spine',
        { scaleY: 0.1 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-story-timeline',
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: 0.25,
          },
        }
      );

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
            scrub: 0.25,
          },
        }
      );

      // Client-favorite Serpentine Rope Animation connecting 01 -> 09 in What We Do
      const ropeLines = el.querySelectorAll<SVGPathElement>('.ecosystem-rope-line');
      ropeLines.forEach((ropeLine) => {
        const ropeLen = ropeLine.getTotalLength();
        gsap.set(ropeLine, { strokeDasharray: ropeLen, strokeDashoffset: ropeLen });
        gsap.to(ropeLine, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ecosystem-grid',
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.about-flow-block').forEach((block) => {
        gsap.from(block, {
          y: 24,
          duration: 0.65,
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
        {/* SECTION 1: HERO + VISUAL SHORT DESCRIPTION (NO CLUTTERED BOXES)   */}
        {/* ================================================================= */}
        <section className="about-stadium-wrap relative overflow-hidden bg-[#000000] pt-14 sm:pt-20 pb-8 sm:pb-10">
          <StadiumBackground
            imageSrc="/images/about/stadium-bg.jpg"
            overlayGradient="linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.24) 76%, rgba(0,0,0,0.68) 100%)"
            priority
          />
          <StadiumLighting />
          <LightTrails />
          <TacticalOverlay />

          {/* Perspective Pitch-Corridor Roadmap Guide Lines */}
          <svg
            viewBox="0 0 1440 520"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
            aria-hidden="true"
          >
            <path
              d="M 160 520 L 580 190 M 1280 520 L 860 190"
              stroke="rgba(204,255,0,0.24)"
              strokeWidth="1.4"
              strokeDasharray="6 8"
            />
            <ellipse
              cx="720"
              cy="205"
              rx="180"
              ry="42"
              stroke="rgba(255,85,0,0.28)"
              strokeWidth="1.3"
              strokeDasharray="5 7"
            />
          </svg>

          <div
            className="about-scroll-ball pointer-events-none hidden lg:block absolute top-20 right-10 w-28 h-28 rounded-full overflow-hidden opacity-35 border-2 border-[#ccff00]/45 shadow-[0_0_45px_rgba(204,255,0,0.22)]"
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

          <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
            {/* Editorial Split Header (Matching Landing Page About Header) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7 space-y-5">
                <div className="about-hero-stagger">
                  <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-lg tracking-[0.2em] px-6 py-2.5 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
                    <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                    ABOUT BRISK PRO FOOTBALL MASTERY
                  </span>
                </div>

                <h1 className="about-hero-stagger font-display font-bold uppercase leading-[0.9] text-5xl sm:text-7xl lg:text-[84px] tracking-tight text-white">
                  <span className="block">YOUR ROADMAP TO</span>
                  <span className="block text-[#ccff00]">PROFESSIONAL FOOTBALL</span>
                </h1>

                <p className="about-hero-stagger font-display font-bold uppercase tracking-[0.08em] text-base sm:text-xl lg:text-2xl text-[#ff5500]">
                  Your Journey. Your Development. Your Path to the Professional Game.
                </p>

                {/* Live 3-Stage Roadmap Horizon Indicator */}
                <div className="about-hero-stagger flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#090c10]/90 border border-[#ccff00]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ccff00]">
                    <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
                    DEVELOP
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-white/45" />
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#090c10]/90 border border-[#ff5500]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-[#ff5500]">
                    <span className="h-2 w-2 rounded-full bg-[#ff5500]" />
                    PREPARE
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-white/45" />
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#090c10]/90 border border-[#ccff00]/45 px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] text-white">
                    <span className="h-2 w-2 rounded-full bg-[#ccff00]" />
                    LAUNCH &amp; ADVANCE
                  </span>
                </div>
              </div>

              {/* Tomorrow Manifesto Quote on Right */}
              <div className="lg:col-span-5 about-hero-stagger">
                <div className="rounded-2xl bg-[#090c10]/90 border-l-4 border-[#ccff00] border-y border-r border-y-white/10 border-r-white/10 p-6 sm:p-7">
                  <p className="font-display font-bold uppercase text-2xl sm:text-3xl leading-[1.08] text-white">
                    We don’t just focus on how players train today.{' '}
                    <span className="text-[#ccff00]">
                      We focus on what they need to become tomorrow.
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Open, Scannable Visual Breakdown of the Short About Description */}
            <div className="about-hero-stagger space-y-6 pt-4 border-t border-white/15">
              <div className="relative overflow-hidden rounded-2xl bg-[#07090d]/90 border border-white/15 p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
                <div
                  className="pointer-events-none absolute top-0 left-6 right-1/2 h-[2px] bg-gradient-to-r from-[#ccff00]/80 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute bottom-0 left-1/2 right-6 h-[2px] bg-gradient-to-l from-[#ff5500]/75 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6">
                    <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[34px] leading-[1.06] text-white">
                      Becoming a professional footballer requires{' '}
                      <span className="text-[#ccff00]">much more than football training alone.</span>
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                      We bring five essential elements together through a structured{' '}
                      <span className="text-[#ccff00] font-semibold">
                        three-stage player-development pathway
                      </span>
                      , designed to help aspiring footballers develop their potential, prepare for the
                      demands of professional football and pursue opportunities at higher levels of
                      the game:
                    </p>
                  </div>
                </div>
              </div>

              {/* 5 Visual Demand Tiles — Instant 1-Second Comprehension */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {INTRO_DEMANDS.map((item, idx) => {
                  const Icon = item.icon;
                  const isLime = idx % 2 === 0;
                  return (
                    <div
                      key={item.num}
                      className="group relative rounded-2xl bg-[#090c10]/92 border border-white/15 hover:border-[#ccff00]/65 p-5 transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="mb-3">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                            isLime
                              ? 'bg-[#ccff00]/12 border-[#ccff00]/40 text-[#ccff00]'
                              : 'bg-[#ff5500]/12 border-[#ff5500]/40 text-[#ff5500]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>
                      <p className="font-display font-bold uppercase text-lg sm:text-xl text-white group-hover:text-[#ccff00] transition-colors leading-tight">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <StadiumForeground />
        </section>

        {/* ================================================================= */}
        {/* SECTION 2: OUR CORE BELIEF (3-BEAT VISUAL STORYTELLING)           */}
        {/* ================================================================= */}
        <section
          id="core-belief"
          className="relative overflow-hidden bg-gradient-to-b from-[#06080c] via-[#0a0e14] to-[#050608] pt-10 sm:pt-14 pb-8 sm:pb-10"
        >
          <AboutPitchCanvas />

          <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
            {/* Header */}
            <div className="about-flow-block text-center max-w-5xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-8 py-3 shadow-[0_0_26px_rgba(255,85,0,0.4)]">
                <Sparkles className="w-5 h-5" />
                OUR CORE BELIEF
              </span>

              <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl lg:text-[60px] text-white">
                INDIA DOESN’T LACK FOOTBALL POTENTIAL.
                <br />
                <span className="text-[#ccff00]">
                  IT NEEDS A STRONGER PATHWAY TO TRANSFORM THAT POTENTIAL INTO WORLD-CLASS
                  FOOTBALLERS.
                </span>
              </h2>
            </div>

            {/* Beat 1: Visual Image + Reality Contrast (Replaces Wall-of-Text Boxes!) */}
            <div className="about-flow-block grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Atmospheric Photography Frame */}
              <div className="lg:col-span-5 relative h-72 sm:h-88 lg:h-[380px] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/values/value-01.jpg"
                  alt="Indian football talent under floodlights"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-block rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs tracking-[0.18em] px-3.5 py-1 mb-2">
                    ACROSS EVERY CORNER OF INDIA
                  </span>
                  <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-white leading-none">
                    PASSION, NATURAL ABILITY &amp; AMBITION.
                  </p>
                </div>
              </div>

              {/* Clean, Scannable Two-Step Narrative */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
                    Across India, extraordinary football talent exists in cities, towns, villages,
                    schools and local communities. Every generation produces young players with
                    passion, natural ability and the ambition to reach the highest levels of the
                    game.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#ff5500]/12 border-l-4 border-[#ff5500] px-6 py-4">
                  <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#ff5500] leading-tight">
                    Yet, potential alone does not guarantee progress.
                  </p>
                  <p className="text-base sm:text-lg text-slate-200 mt-1.5 leading-relaxed">
                    The challenge lies in identifying promising players, understanding their
                    individual needs, providing the right development environment and preparing them
                    for the demands of professional football.
                  </p>
                </div>
              </div>
            </div>

            {/* Beat 2: The 8 Essential Elements Visual Grid */}
            <div className="about-flow-block space-y-6">
              <div className="text-center max-w-3xl mx-auto space-y-2">
                <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.24em] text-[#ccff00]">
                  MORE THAN AN OPPORTUNITY TO PLAY
                </p>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Without these 8 essential elements working together, enormous potential can remain
                  unrealized:
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                {CORE_BELIEF_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isLime = idx % 2 === 0;
                  return (
                    <div
                      key={pillar.label}
                      className="group rounded-2xl bg-[#0d1016]/90 border border-white/12 hover:border-[#ccff00]/55 p-4 sm:p-5 flex items-center gap-3.5 transition-all duration-300 hover:-translate-y-1"
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isLime
                            ? 'bg-[#ccff00]/12 border-[#ccff00]/35 text-[#ccff00]'
                            : 'bg-[#ff5500]/12 border-[#ff5500]/35 text-[#ff5500]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-display font-bold uppercase text-base sm:text-lg text-white leading-tight">
                        {pillar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Beat 3: The Gap We Bridge & FIFA World Cup Ambition Banner */}
            <div className="about-flow-block relative overflow-hidden rounded-[28px] border border-[#ccff00]/35 bg-[#090c10] p-8 sm:p-11 lg:p-14 text-center">
              <Image
                src="/images/ambition/ultimate-ambition.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090c10]/95 via-[#090c10]/80 to-[#090c10]/95" />

              <div className="relative z-10 max-w-4xl mx-auto space-y-5">
                <span className="inline-block rounded-full bg-[#ccff00]/15 border border-[#ccff00]/45 text-[#ccff00] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2">
                  THIS IS THE GAP BRISK PRO FOOTBALL MASTERY AIMS TO ADDRESS
                </span>

                <p className="text-base sm:text-xl text-slate-200 leading-relaxed">
                  We believe that talent should not be limited by a lack of direction, access or
                  opportunity. Every promising player deserves a meaningful pathway to develop,
                  compete and progress — contributing to a generation of Indian players capable of
                  competing in top-tier international leagues and ultimately representing India at
                  the <span className="text-[#ccff00] font-bold">FIFA World Cup</span>.
                </p>

                <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[42px] leading-[1.04] text-white pt-2">
                  POTENTIAL EXISTS EVERYWHERE.{' '}
                  <span className="text-[#ff5500] sm:whitespace-nowrap">
                    THE RIGHT PATHWAY CAN CHANGE EVERYTHING.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 3: OUR STORY (VISUAL TIMELINE + 3 STAGES + CLEAN BANNER)  */}
        {/* ================================================================= */}
        <section
          id="our-story"
          className="relative overflow-hidden bg-[#06090e] pt-10 sm:pt-14 pb-10 sm:pb-12"
        >
          {/* Multi-Layered Live Tactical Pitch, Floodlights, Light Trails & Scroll Footballs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* Subtle Floodlit Night Pitch Photo Texture */}
            <Image
              src="/images/values/value-05.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-[0.08]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #050608 0%, rgba(6,9,14,0.82) 22%, rgba(6,9,14,0.85) 78%, #000000 100%)',
              }}
            />

            {/* Dual Ambient Stadium Floodlight Blooms */}
            <div
              className="absolute top-0 -left-36 w-[660px] h-[660px] rounded-full animate-pulse"
              style={{
                background: 'radial-gradient(circle, rgba(255,85,0,0.12) 0%, transparent 68%)',
              }}
            />
            <div
              className="absolute bottom-4 -right-36 w-[700px] h-[700px] rounded-full animate-pulse"
              style={{
                background: 'radial-gradient(circle, rgba(204,255,0,0.10) 0%, transparent 68%)',
                animationDelay: '1.4s',
              }}
            />

            {/* Sweeping Orange & Volt-Lime Light Trails (Subtle) */}
            <div className="opacity-35">
              <LightTrails />
            </div>

            {/* Animated Tactical Pitch SVG with Radar Sweep, Passing Lanes & Moving Ball */}
            <svg
              viewBox="0 0 1440 640"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full opacity-30"
            >
              <rect
                x="48"
                y="36"
                width="1344"
                height="568"
                stroke="rgba(204,255,0,0.11)"
                strokeWidth="1.5"
              />
              <line
                x1="720"
                y1="36"
                x2="720"
                y2="604"
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="1.5"
              />
              <circle
                cx="720"
                cy="320"
                r="105"
                stroke="rgba(204,255,0,0.16)"
                strokeWidth="1.5"
                strokeDasharray="8 8"
              />
              <circle cx="720" cy="320" r="5" fill="#ccff00" opacity="0.65" />
              <rect
                x="48"
                y="180"
                width="150"
                height="280"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1.5"
              />
              <rect
                x="1242"
                y="180"
                width="150"
                height="280"
                stroke="rgba(255,85,0,0.18)"
                strokeWidth="1.5"
              />

              {/* Rotating Radar Cone */}
              <path
                className="story-radar-sweep"
                d="M 720 320 L 720 215 A 105 105 0 0 1 811 268 Z"
                fill="rgba(204,255,0,0.14)"
              />

              {/* Dashed Tactical Passing Trajectory */}
              <path
                d="M 720 320 Q 840 220 960 210"
                stroke="rgba(204,255,0,0.45)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              <path
                d="M 960 210 Q 1085 235 1190 285"
                stroke="rgba(204,255,0,0.5)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              <path
                d="M 1190 285 L 1350 320"
                stroke="rgba(255,85,0,0.7)"
                strokeWidth="2"
                strokeDasharray="5 5"
              />

              {/* Formation Nodes */}
              <circle cx="520" cy="230" r="5" fill="#ccff00" opacity="0.45" />
              <circle cx="540" cy="415" r="5" fill="#ccff00" opacity="0.45" />
              <circle cx="960" cy="210" r="6" fill="#ccff00" />
              <circle cx="960" cy="210" r="13" stroke="rgba(204,255,0,0.4)" strokeWidth="1.2" />
              <circle cx="1190" cy="285" r="6" fill="#ccff00" />
              <circle cx="1190" cy="285" r="13" stroke="rgba(204,255,0,0.4)" strokeWidth="1.2" />
              <circle cx="1350" cy="320" r="6" fill="#ff5500" />

              {/* Goal Impact Flash */}
              <circle
                className="story-goal-flash"
                cx="1350"
                cy="320"
                r="24"
                stroke="#ff5500"
                strokeWidth="3"
                fill="rgba(255,85,0,0.24)"
                opacity="0"
              />

              {/* Travelling Tactical Ball */}
              <g className="story-tactical-ball">
                <circle cx="720" cy="320" r="6.5" fill="#ccff00" />
                <circle cx="720" cy="320" r="14" stroke="rgba(204,255,0,0.6)" strokeWidth="1.4" />
              </g>
            </svg>

            {/* Scroll-Spinning 3D Modern Footballs on Margins */}
            <div className="about-scroll-ball hidden lg:block absolute top-24 -left-8 w-32 h-32 rounded-full overflow-hidden opacity-15 border border-[#ff5500]/35">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="128px"
                className="object-cover scale-[1.12]"
              />
            </div>
            <div className="about-scroll-ball hidden lg:block absolute bottom-1/3 -right-8 w-28 h-28 rounded-full overflow-hidden opacity-15 border border-[#ccff00]/35">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="112px"
                className="object-cover scale-[1.12]"
              />
            </div>
          </div>

          <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
            {/* Story Header */}
            <div className="about-flow-block text-center max-w-5xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-8 py-3 shadow-[0_0_26px_rgba(255,85,0,0.4)]">
                <Flame className="w-5 h-5" />
                OUR STORY
              </span>

              <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-6xl lg:text-[66px] text-white">
                AN IDEA DRIVEN BY A{' '}
                <span className="text-[#ccff00]">BIGGER AMBITION.</span>
              </h2>

              <p className="font-display font-bold uppercase text-xl sm:text-2xl lg:text-[30px] text-[#ff5500] leading-snug max-w-4xl mx-auto">
                “WHAT IF INDIA’S NEXT GREAT FOOTBALLER IS ALREADY OUT THERE — WAITING FOR THE RIGHT
                OPPORTUNITY TO BE DISCOVERED AND DEVELOPED?”
              </p>
            </div>

            {/* Visual Photo Showcase + 3-Step Vertical Story Timeline (Replaces 2 Dense Black Boxes!) */}
            <div className="about-flow-block grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Visual Collage */}
              <div className="lg:col-span-5 relative h-80 sm:h-96 lg:h-[460px] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/brisk-residential-campus.jpg"
                  alt="Brisk Football Development Environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs tracking-[0.18em] px-3.5 py-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    BEYOND CONVENTIONAL COACHING
                  </span>
                  <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-white leading-tight">
                    UNDERSTOOD. EVALUATED. GUIDED. PREPARED.
                  </p>
                </div>
              </div>

              {/* Right 3-Step Vertical Story Timeline with Scroll-Scrubbed Spine */}
              <div className="lg:col-span-7 about-story-timeline relative pl-7 sm:pl-9 space-y-7">
                <div
                  className="pointer-events-none absolute left-2 top-3 bottom-3 w-[3px] rounded-full bg-white/10 overflow-hidden"
                  aria-hidden="true"
                >
                  <div className="about-story-spine h-full w-full origin-top bg-gradient-to-b from-[#ff5500] via-[#ccff00] to-[#ff5500]" />
                </div>

                {STORY_TIMELINE.map((step) => (
                  <div key={step.tag} className="relative space-y-2">
                    <span
                      className="absolute -left-[29px] sm:-left-[37px] top-1.5 h-4 w-4 rounded-full border-2 border-[#050608]"
                      style={{
                        backgroundColor: step.accent,
                        boxShadow: `0 0 12px ${step.accent}`,
                      }}
                    />
                    <p
                      className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em]"
                      style={{ color: step.accent }}
                    >
                      {step.tag}
                    </p>
                    <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Progressive Stages with Visual Headers & Scroll-Animated Connecting Beam */}
            <div className="about-flow-block about-stages-wrap space-y-6 pt-4">
              <p className="text-center font-display font-bold uppercase text-sm sm:text-lg tracking-[0.22em] text-[#ccff00]">
                TODAY, WE ARE BUILDING THAT VISION AROUND THREE PROGRESSIVE STAGES
              </p>

              <div className="relative">
                <div
                  className="hidden md:block pointer-events-none absolute left-16 right-16 top-1/2 -translate-y-1/2 h-[3px] bg-white/10 rounded-full overflow-hidden z-0"
                  aria-hidden="true"
                >
                  <div className="about-stages-beam h-full w-full origin-left bg-gradient-to-r from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_0_16px_rgba(204,255,0,0.6)]" />
                </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {THREE_STAGES.map((item) => (
                    <div
                      key={item.stage}
                      className={`group rounded-3xl overflow-hidden bg-[#0b0e13] border ${item.borderClass} transition-all duration-300 hover:-translate-y-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] flex flex-col`}
                    >
                      <div className="relative h-40 w-full overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.stage}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e13] via-black/25 to-transparent" />
                        <span
                          className={`absolute bottom-3 left-5 inline-flex items-center rounded-full px-3.5 py-1 font-display font-bold text-xs tracking-[0.18em] ${item.badgeClass}`}
                        >
                          STEP {item.num}
                        </span>
                      </div>
                      <div className="p-6 space-y-2.5 flex-1">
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
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Clean, Breathable Cinematic Tunnel Banner (Replaces Cramped Screenshot 4 Box!) */}
            <div className="about-flow-block relative overflow-hidden rounded-[32px] border border-white/15 bg-[#080a0d] py-12 sm:py-16 px-6 sm:px-12 text-center">
              <Image
                src="/images/values/value-10.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#080a0d]/58 via-[#080a0d]/40 to-[#080a0d]/72" />

              <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-200 leading-relaxed">
                  Our journey is part of a much bigger ambition — contributing to the future of
                  Indian football by helping develop players who are prepared to compete beyond
                  national boundaries.
                </p>

                <h3 className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[64px] leading-none text-[#ccff00]">
                  OUR STORY IS STILL BEING WRITTEN.
                </h3>

                <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-200 leading-relaxed">
                  And we want the next chapters to be written by the players who progress through
                  the pathway we are building.
                </p>

                <div className="pt-3 space-y-1">
                  <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[34px] leading-tight text-white">
                    PLAYERS WHO DON’T JUST DREAM OF THE WORLD STAGE.
                  </p>
                  <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[34px] leading-tight text-[#ff5500]">
                    PLAYERS WHO ARE PREPARED FOR IT.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* SECTION 4: WHAT WE DO (9-PILLAR SERPENTINE + CLEAN VISUAL FINALE) */}
        {/* ================================================================= */}
        <section
          id="what-we-do"
          className="about-stadium-wrap relative overflow-hidden bg-[#000000] pt-10 sm:pt-14 pb-16 sm:pb-24"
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

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14 sm:space-y-16">
            {/* Header */}
            <div className="about-flow-block text-center max-w-5xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-8 py-3 shadow-[0_0_26px_rgba(255,85,0,0.4)]">
                <Layers className="w-5 h-5" />
                WHAT WE DO
              </span>

              <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-5xl lg:text-[62px] text-white">
                BUILDING A COMPLETE
                <br />
                <span className="text-[#ccff00]">FOOTBALL DEVELOPMENT ECOSYSTEM.</span>
              </h2>

              <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-200 leading-relaxed">
                Brisk Pro Football Mastery is a football development and professional career pathway
                designed to support aspiring footballers from their initial development stages
                towards professional football and beyond. We bring together the different
                disciplines, professionals and opportunities that contribute to developing a
                complete footballer.
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-6 py-2">
                  OUR INTEGRATED DEVELOPMENT ECOSYSTEM ENCOMPASSES
                </span>
              </div>
            </div>

            {/* Redesigned 9-Pillar Editorial Photo Cards with Serpentine Energy Rope */}
            <div className="ecosystem-grid relative">
              <svg
                viewBox="0 0 1200 720"
                preserveAspectRatio="none"
                className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="aboutRopeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff5500" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#ccff00" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ff5500" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                {/* Dashed background guide */}
                <path
                  d="M 180 120 L 1020 120 C 1150 120, 1150 360, 1020 360 L 180 360 C 50 360, 50 600, 180 600 L 1020 600"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="3.5"
                  strokeDasharray="8 10"
                />
                {/* Fast translucent halo stroke (replaces slow SVG drop-shadow filter) */}
                <path
                  className="ecosystem-rope-line"
                  d="M 180 120 L 1020 120 C 1150 120, 1150 360, 1020 360 L 180 360 C 50 360, 50 600, 180 600 L 1020 600"
                  fill="none"
                  stroke="url(#aboutRopeGrad)"
                  strokeWidth="12"
                  strokeOpacity="0.22"
                  strokeLinecap="round"
                />
                {/* Sharp neon core line */}
                <path
                  className="ecosystem-rope-line"
                  d="M 180 120 L 1020 120 C 1150 120, 1150 360, 1020 360 L 180 360 C 50 360, 50 600, 180 600 L 1020 600"
                  fill="none"
                  stroke="url(#aboutRopeGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                {ECOSYSTEM_PILLARS.map((pillar) => (
                  <EcosystemPillarCard key={pillar.num} pillar={pillar} />
                ))}
              </div>
            </div>

            {/* Clean Visual Culmination (Replaces Box-in-a-Box Screenshot 5!) */}
            <div className="about-flow-block pt-6 space-y-10">
              {/* 3-Phase Connection Strip */}
              <div className="space-y-5">
                <p className="text-center font-display font-bold uppercase text-xs sm:text-sm tracking-[0.24em] text-slate-300">
                  HOW ALL 9 ELEMENTS CONNECT ACROSS OUR THREE-STAGE PATHWAY
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PATHWAY_CONNECTIONS.map((pc, idx) => (
                    <div
                      key={pc.step}
                      className="relative rounded-2xl bg-[#090c10]/90 border border-white/15 p-6 flex flex-col justify-between space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display font-bold text-xs tracking-[0.2em] text-slate-400">
                          <span className={`h-2 w-2 rounded-full ${pc.dot}`} />
                          {pc.step}
                        </span>
                        {idx < 2 && <ArrowRight className="hidden md:block w-4 h-4 text-white/35" />}
                      </div>
                      <h4 className={`font-display font-bold uppercase text-xl sm:text-2xl ${pc.accent}`}>
                        {pc.title}
                      </h4>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {pc.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Open, High-Contrast Objective Finale */}
              <div className="rounded-[32px] bg-[#090c10]/92 border border-white/15 p-8 sm:p-12 lg:p-14 text-center space-y-7 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                <span className="inline-block rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2">
                  CONNECTED BY ONE COMMON OBJECTIVE
                </span>

                <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[54px] leading-[1.02] text-[#ccff00] max-w-4xl mx-auto">
                  TO DEVELOP BETTER FOOTBALLERS AND PREPARE THEM FOR THE HIGHEST LEVELS OF THE
                  GAME.
                </h3>

                <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl mx-auto">
                  We don’t see professional football as a destination that can be reached through a
                  single trial or opportunity.{' '}
                  <span className="text-white font-semibold">
                    We see it as a journey that requires continuous development, preparation,
                    exposure and support.
                  </span>
                </p>

                <div className="pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
                  <div>
                    <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                      BRISK PRO FOOTBALL MASTERY
                    </p>
                    <p className="font-display font-bold uppercase text-base sm:text-lg text-[#ff5500]">
                      FROM POTENTIAL TO PROFESSIONAL. AND BEYOND.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/journey"
                      className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.15] border border-white/25 hover:border-[#ccff00] text-white hover:text-[#ccff00] font-display font-bold uppercase text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all"
                    >
                      <span>Explore 3-Stage Pathway</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <BriskButton variant="lime" onClick={() => setEnquiryOpen(true)}>
                      APPLY NOW
                    </BriskButton>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <StadiumForeground />
        </section>
      </main>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Compass,
  Sparkles,
  FlaskConical,
  UserCheck,
  Brain,
  Clock,
  GraduationCap,
  Shield,
  Scale,
  TrendingUp,
  Trophy,
  Globe2,
  Target,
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

const MISSION_DIMENSIONS = [
  'Individual Player Profile',
  'Strengths & Weaknesses',
  'Tailored Training Programme',
  'Physical Capabilities',
  'Tactical Intelligence',
  'Nutrition & Recovery',
  'Mental Strength',
  'Pro Football Demands',
];

const MISSION_MANIFESTO = [
  {
    num: '01',
    text: 'IDENTIFY POTENTIAL.',
    accent: 'text-[#ccff00]',
    bar: 'bg-[#ccff00]',
    bracket: 'border-[#ccff00]/45',
    hoverBorder: 'hover:border-[#ccff00]/65',
  },
  {
    num: '02',
    text: 'DEVELOP IT PROPERLY.',
    accent: 'text-white',
    bar: 'bg-white',
    bracket: 'border-white/40',
    hoverBorder: 'hover:border-white/55',
  },
  {
    num: '03',
    text: 'CREATE THE PATHWAY.',
    accent: 'text-[#ff5500]',
    bar: 'bg-[#ff5500]',
    bracket: 'border-[#ff5500]/45',
    hoverBorder: 'hover:border-[#ff5500]/65',
  },
  {
    num: '04',
    text: 'REACH THE WORLD.',
    accent: 'text-[#ccff00]',
    bar: 'bg-[#ccff00]',
    bracket: 'border-[#ccff00]/45',
    hoverBorder: 'hover:border-[#ccff00]/65',
  },
];

const VISION_JOURNEY = [
  'Discovery',
  'Development',
  'Education',
  'Competition',
  'Professional Exposure',
  'Club Football',
  'International Football',
];

const VALUES = [
  {
    num: '01',
    title: 'POTENTIAL',
    icon: Sparkles,
    featured: true,
    lines: [
      'We believe potential can exist anywhere.',
      'We do not want geography, background or access to traditional football structures to be the only factors determining who gets discovered.',
    ],
  },
  {
    num: '02',
    title: 'EXCELLENCE',
    icon: Trophy,
    lines: [
      'We set high standards because the highest levels of football demand high standards.',
    ],
  },
  {
    num: '03',
    title: 'SCIENCE',
    icon: FlaskConical,
    lines: [
      'Football development should be supported by evidence-based training, sports science, physical preparation, nutrition, recovery and performance analysis.',
    ],
  },
  {
    num: '04',
    title: 'INDIVIDUAL DEVELOPMENT',
    icon: UserCheck,
    lines: [
      'Every player is different.',
      'We believe development should be personalized according to the player’s age, position, ability, physical profile, learning needs and long-term goals.',
    ],
  },
  {
    num: '05',
    title: 'FOOTBALL INTELLIGENCE',
    icon: Brain,
    featured: true,
    lines: [
      'Great footballers don’t just execute. They understand.',
      'We develop decision-making, tactical awareness, positioning, movement, game understanding and football intelligence.',
    ],
  },
  {
    num: '06',
    title: 'DISCIPLINE',
    icon: Clock,
    lines: [
      'Professional football demands consistency.',
      'Training, recovery, nutrition, education, sleep, time management and behavior all matter.',
    ],
  },
  {
    num: '07',
    title: 'EDUCATION',
    icon: GraduationCap,
    lines: [
      'A footballer’s development should not come at the expense of education.',
      'We believe in developing the student and the footballer together.',
    ],
  },
  {
    num: '08',
    title: 'RESILIENCE',
    icon: Shield,
    lines: [
      'Football involves failure, rejection, injuries, competition and setbacks.',
      'We develop players who can respond, adapt and continue progressing.',
    ],
  },
  {
    num: '09',
    title: 'INTEGRITY',
    icon: Scale,
    lines: [
      'We value honesty, transparency, respect and responsible decision-making.',
    ],
  },
  {
    num: '10',
    title: 'LONG-TERM DEVELOPMENT',
    icon: TrendingUp,
    featured: true,
    lines: [
      'We are not interested only in getting a player selected.',
      'We want to help develop careers that can continue growing for years.',
    ],
  },
];

function DnaPitchCanvas({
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
    const radarFill = isLight ? 'rgba(101, 163, 13, 0.18)' : 'rgba(204, 255, 0, 0.08)';
    const nodePrimary = isLight ? 'rgba(101, 163, 13, 0.8)' : 'rgba(204, 255, 0, 0.24)';
    const ringPrimary = isLight ? 'rgba(101, 163, 13, 0.88)' : 'rgba(204, 255, 0, 0.34)';
    const passStroke = isLight ? 'rgba(255, 85, 0, 0.82)' : 'rgba(255, 85, 0, 0.38)';
    const ballFill = isLight ? '#ff5500' : '#ccff00';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const pad = 36;
      const cx = w / 2;
      const cy = h / 2;
      const centerR = Math.min(w, h) * 0.13;

      // Undistorted true-geometry pitch lines
      ctx.strokeStyle = secondaryLine;
      ctx.lineWidth = isLight ? 2.2 : 1.4;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      ctx.beginPath();
      ctx.moveTo(cx, pad);
      ctx.lineTo(cx, h - pad);
      ctx.stroke();

      // True circular center circle + outer tactical ring
      ctx.strokeStyle = pitchLine;
      ctx.lineWidth = isLight ? 2.4 : 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, centerR * 1.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Rotating radar sweep cone (true circular geometry)
      const angle = (time * 0.001) % (Math.PI * 2);
      ctx.fillStyle = radarFill;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, centerR, angle, angle + 0.68);
      ctx.closePath();
      ctx.fill();

      // Penalty boxes & goal arcs
      ctx.strokeStyle = secondaryLine;
      const boxW = Math.min(155, w * 0.13);
      const boxH = Math.min(290, h * 0.35);
      ctx.strokeRect(pad, cy - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, cy - boxH / 2, boxW, boxH);

      // Moving 4-3-3 player nodes
      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0011 + p.phase) * 18,
        y: p.y * h + Math.cos(time * 0.0013 + p.phase) * 15,
      }));

      pts.forEach((pt, idx) => {
        const isKeeperOrStriker = idx === 0 || idx === 9;
        ctx.fillStyle = isKeeperOrStriker ? 'rgba(255, 85, 0, 0.45)' : nodePrimary;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isKeeperOrStriker ? 'rgba(255, 85, 0, 0.65)' : ringPrimary;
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

      // Curved passing arc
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

      // Quadratic Bezier ball position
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

interface ValueCardProps {
  val: (typeof VALUES)[number];
  idx: number;
}

function ValueCard({ val, idx }: ValueCardProps) {
  const Icon = val.icon;
  const bgSrc = `/images/values/value-${val.num}.jpg`;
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

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const isLeft = idx % 2 === 0;

  return (
    <div
      data-side={isLeft ? 'left' : 'right'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`mv-value-card group relative overflow-hidden rounded-3xl border flex flex-col transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform ${
        val.featured
          ? 'border-[#ccff00]/40 bg-[#0b0e0a] hover:border-[#ccff00] shadow-[0_20px_55px_rgba(0,0,0,0.6)] hover:shadow-[0_24px_65px_rgba(204,255,0,0.16)]'
          : 'border-white/15 bg-[#0b0c10] hover:border-[#ff5500] shadow-[0_20px_55px_rgba(0,0,0,0.6)] hover:shadow-[0_24px_65px_rgba(255,85,0,0.16)]'
      }`}
    >
      {/* Horizontal Synaptic Connector Tick Toward Center DNA Spine (Desktop) */}
      <span
        className={`hidden md:block pointer-events-none absolute top-1/2 -translate-y-1/2 h-[2px] w-4 opacity-50 group-hover:opacity-100 transition-opacity ${
          isLeft ? 'right-0' : 'left-0'
        } ${val.featured ? 'bg-[#ccff00]' : 'bg-[#ff5500]'}`}
        aria-hidden="true"
      />

      {/* Interactive Cursor-Following Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${tilt.sx}% ${tilt.sy}%, ${
            val.featured ? 'rgba(204,255,0,0.13)' : 'rgba(255,85,0,0.13)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Top Panoramic Visual Header Showcasing Custom Value Photography */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden">
        <div className="mv-value-img-parallax absolute -inset-y-3 inset-x-0">
          <Image
            src={bgSrc}
            alt={val.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[50%_22%] opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        </div>

        {/* Smooth Gradient Melt into Card Body */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,10,14,0.04) 0%, rgba(9,10,14,0.18) 68%, #0b0c10 100%)',
          }}
        />

        {/* Top Glowing Sweep Bar */}
        <div
          className={`absolute top-0 inset-x-0 h-[3px] origin-center scale-x-50 group-hover:scale-x-100 transition-transform duration-500 ${
            val.featured ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
          }`}
        />

        {/* Centered Floating Glass Icon Badge Bridging Image & Text */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
              val.featured
                ? 'bg-black/75 border-[#ccff00]/60 text-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.25)]'
                : 'bg-black/75 border-[#ff5500]/60 text-[#ff5500] shadow-[0_0_20px_rgba(255,85,0,0.25)]'
            }`}
          >
            <Icon className="w-5 h-5" />
          </span>
        </div>
      </div>

      {/* Centered Card Content Body (No Numbering) */}
      <div className="relative z-10 px-6 sm:px-8 pt-3 pb-7 text-center flex-1 flex flex-col items-center space-y-3">
        <h3
          className={`font-display font-bold uppercase text-2xl sm:text-[26px] tracking-tight text-white transition-colors duration-300 ${
            val.featured ? 'group-hover:text-[#ccff00]' : 'group-hover:text-[#ff5500]'
          }`}
        >
          {val.title}
        </h3>

        {/* Animated Expanding Accent Underline */}
        <div
          className={`h-[2px] w-10 group-hover:w-24 rounded-full transition-all duration-500 ${
            val.featured ? 'bg-[#ccff00]/75' : 'bg-[#ff5500]/75'
          }`}
        />

        <div className="space-y-2 max-w-md mx-auto pt-0.5">
          {val.lines.map((line) => (
            <p key={line} className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MissionPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero Tactical Pitch Radar & Passing Ball
      gsap.to('.mv-radar-sweep', {
        rotation: 360,
        transformOrigin: '720px 155px',
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      const ballTl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      ballTl
        .to('.mv-tactical-ball', { x: 260, y: -78, duration: 1.1, ease: 'power2.inOut' })
        .to('.mv-tactical-ball', { x: 495, y: -16, duration: 1.0, ease: 'power2.inOut' })
        .to('.mv-tactical-ball', { x: 648, y: 0, duration: 0.75, ease: 'power2.in' })
        .to(
          '.mv-goal-flash',
          {
            opacity: 0.85,
            scale: 1.35,
            transformOrigin: '1385px 155px',
            duration: 0.35,
            yoyo: true,
            repeat: 1,
          },
          '-=0.15'
        )
        .set('.mv-tactical-ball', { x: 0, y: 0 });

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

      // Continuous Train-Style Marquee Ticker
      gsap.to('.mv-marquee-track', {
        xPercent: -50,
        duration: 18,
        ease: 'none',
        repeat: -1,
      });

      // Hero Entrance
      gsap.from('.mv-hero-stagger', {
        y: 32,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Stadium Parallax
      gsap.to('.stadium-layer-bowl', {
        y: -45,
        ease: 'none',
        scrollTrigger: {
          trigger: '.mv-hero-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.3,
        },
      });

      // Scroll-Scrubbed Spinning Footballs Across Entire Page
      gsap.utils.toArray<HTMLElement>('.mv-scroll-ball').forEach((ball, idx) => {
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

      // Section Block Upward Motion
      gsap.utils.toArray<HTMLElement>('.mv-reveal').forEach((block) => {
        gsap.from(block, {
          y: 26,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: block,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // Bridge Scroll-Spinning Flanking Balls & Sequential Tab Lighting
      gsap.to('.mv-bridge-ball', {
        rotation: 720,
        ease: 'none',
        scrollTrigger: {
          trigger: '.mv-bridge-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.25,
        },
      });

      const bridgeTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.mv-bridge-wrap',
          start: 'top 80%',
          once: true,
        },
      });

      bridgeTl
        .fromTo(
          '.mv-bridge-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }
        )
        .to(
          '.mv-bridge-mid-0',
          {
            borderColor: 'rgba(204,255,0,0.65)',
            boxShadow: '0 0 22px rgba(204,255,0,0.22)',
            color: '#ccff00',
            duration: 0.3,
          },
          0.25
        )
        .to(
          '.mv-bridge-mid-1',
          {
            borderColor: 'rgba(255,255,255,0.6)',
            boxShadow: '0 0 22px rgba(255,255,255,0.18)',
            color: '#ffffff',
            duration: 0.3,
          },
          0.55
        )
        .to(
          '.mv-bridge-mid-2',
          {
            borderColor: 'rgba(255,85,0,0.65)',
            boxShadow: '0 0 22px rgba(255,85,0,0.24)',
            color: '#ff5500',
            duration: 0.3,
          },
          0.85
        );

      // Scroll-Driven Glowing DNA Spine Through Our Values Grid
      gsap.fromTo(
        '.mv-values-spine',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.mv-values-grid',
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: 0.25,
          },
        }
      );

      // Choreographed Alternating 3D Wing Transitions for Each Value Card (No opacity:0 trap!)
      gsap.utils.toArray<HTMLElement>('.mv-value-card').forEach((card) => {
        const isLeft = card.dataset.side === 'left';
        gsap.from(card, {
          x: isLeft ? -64 : 64,
          y: 44,
          rotationZ: isLeft ? -2.2 : 2.2,
          scale: 0.93,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Scroll-Scrubbed Parallax Inside Every Value Card's Image Window
      gsap.utils.toArray<HTMLElement>('.mv-value-img-parallax').forEach((imgWrap) => {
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
      {/* HERO: OUR DNA (NIGHT STADIUM + LIVE TACTICAL PITCH ANIMATION)     */}
      {/* ================================================================= */}
      <section className="mv-hero-wrap relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#000000]">
        <StadiumBackground
          imageSrc="/images/pillars/pillar-13.jpg"
          imageClassName="object-cover object-center opacity-90"
          overlayGradient="linear-gradient(180deg, rgba(4,6,10,0.72) 0%, rgba(4,6,10,0.52) 48%, rgba(4,6,10,0.62) 80%, rgba(5,6,8,0.92) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />

        {/* Counter-Rotating Tactical DNA Pitch Compass Rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 600 600"
            className="w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] opacity-25 animate-[spin_46s_linear_infinite]"
          >
            <circle
              cx="300"
              cy="300"
              r="260"
              fill="none"
              stroke="#ccff00"
              strokeWidth="1.2"
              strokeDasharray="12 14"
            />
            <circle
              cx="300"
              cy="300"
              r="195"
              fill="none"
              stroke="#ff5500"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 310"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full opacity-55"
          >
            <rect
              x="40"
              y="20"
              width="1360"
              height="270"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <line
              x1="720"
              y1="20"
              x2="720"
              y2="290"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <circle
              cx="720"
              cy="155"
              r="64"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
            />
            <circle cx="720" cy="155" r="4" fill="#ccff00" opacity="0.7" />
            <rect
              x="40"
              y="68"
              width="145"
              height="174"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <rect
              x="1255"
              y="68"
              width="145"
              height="174"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />

            <path
              className="mv-radar-sweep"
              d="M 720 155 L 720 91 A 64 64 0 0 1 776 123 Z"
              fill="rgba(204,255,0,0.16)"
            />

            <path
              d="M 720 155 Q 860 80 980 77"
              stroke="rgba(204,255,0,0.48)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              d="M 980 77 Q 1110 95 1215 139"
              stroke="rgba(204,255,0,0.52)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              d="M 1215 139 L 1368 155"
              stroke="rgba(255,85,0,0.75)"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />

            <circle cx="955" cy="82" r="5.5" fill="#ccff00" />
            <circle cx="955" cy="82" r="11" stroke="rgba(204,255,0,0.4)" strokeWidth="1" />
            <circle cx="1175" cy="128" r="5.5" fill="#ccff00" />
            <circle cx="1175" cy="128" r="11" stroke="rgba(204,255,0,0.4)" strokeWidth="1" />
            <circle cx="1370" cy="155" r="5.5" fill="#ff5500" opacity="0.85" />

            <circle
              className="mv-goal-flash"
              cx="1385"
              cy="155"
              r="22"
              stroke="#ff5500"
              strokeWidth="3"
              fill="rgba(255,85,0,0.22)"
              opacity="0"
            />

            <g className="mv-tactical-ball">
              <circle cx="720" cy="155" r="6" fill="#ccff00" />
              <circle
                cx="720"
                cy="155"
                r="13"
                stroke="rgba(204,255,0,0.55)"
                strokeWidth="1.2"
              />
            </g>
          </svg>

          <div className="mv-scroll-ball hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_35px_rgba(204,255,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="mv-scroll-ball hidden md:block absolute bottom-20 left-12 w-20 h-20 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="80px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-7">
          <div className="mv-hero-stagger">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-base tracking-[0.22em] px-6 py-2.5 shadow-[0_0_28px_rgba(255,85,0,0.48)]">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
              OUR PURPOSE &amp; DIRECTION
            </span>
          </div>

          <h1 className="mv-hero-stagger font-display font-bold uppercase leading-[0.88] text-6xl sm:text-8xl lg:text-[108px] tracking-tight drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
            <span className="text-white">OUR </span>
            <span className="text-[#ccff00]">DNA</span>
          </h1>

          <p className="mv-hero-stagger max-w-3xl mx-auto text-base sm:text-xl text-slate-200 leading-relaxed">
            The purpose, long-term standard, and core principles that guide every training session,
            every assessment, and every player pathway at Brisk.
          </p>

          <div className="mv-hero-stagger flex flex-wrap items-center justify-center gap-3 pt-2">
            {[
              { href: '#mission', label: '01 · OUR FOUNDATION' },
              { href: '#vision', label: '02 · OUR FUTURE' },
              { href: '#values', label: '03 · OUR STANDARD' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/20 bg-black/80 hover:border-[#ccff00]/70 hover:bg-[#ccff00]/15 hover:text-[#ccff00] px-5 py-2.5 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] text-slate-100 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <StadiumForeground />
      </section>

      {/* Kinetic Train Ticker Strip */}
      <div className="border-y border-white/10 bg-[#080a0e] py-3.5 overflow-hidden">
        <div className="mv-marquee-track flex w-max whitespace-nowrap gap-8 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.26em]">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span className="text-[#ccff00]">IDENTIFY POTENTIAL</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-white">DEVELOP IT PROPERLY</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-[#ccff00]">CREATE THE PATHWAY</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-white">REACH THE WORLD</span>
              <span className="text-[#ff5500]">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* SECTION 1: OUR MISSION (WITH LIVE BACKGROUND MOTION & IMAGERY)    */}
      {/* ================================================================= */}
      <section
        id="mission"
        className="relative overflow-hidden pt-20 sm:pt-28 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06080c] via-[#090d13] to-[#080a0e]"
      >
        <DnaPitchCanvas theme="dark" opacityClass="opacity-55" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-45">
            <LightTrails />
          </div>
          <div
            className="absolute top-10 -left-36 h-[620px] w-[620px] rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.12) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute bottom-20 -right-36 h-[640px] w-[640px] rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 68%)',
              animationDelay: '1.3s',
            }}
          />
          <div className="mv-scroll-ball hidden xl:block absolute top-1/4 -right-10 w-32 h-32 rounded-full overflow-hidden opacity-20 border border-[#ccff00]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="128px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="mv-scroll-ball hidden xl:block absolute top-2/3 -left-10 w-28 h-28 rounded-full overflow-hidden opacity-20 border border-[#ff5500]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-7 sm:space-y-9">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              OUR FOUNDATION
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-5xl lg:text-[66px] text-white max-w-5xl mx-auto">
              TO IDENTIFY, DEVELOP AND ADVANCE{' '}
              <span className="text-[#ccff00]">INDIA’S FOOTBALL POTENTIAL.</span>
            </h2>
            <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
              Our mission is to create a structured pathway that finds promising football talent,
              develops it scientifically and provides the environment, education and opportunities
              required to reach professional and international football.
            </p>
          </div>

          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#ccff00]/40" />
          </div>

          {/* 1. "We believe every talented player deserves more..." Card WITH Background Image */}
          <div className="mv-reveal group relative overflow-hidden rounded-[32px] border border-[#ccff00]/30 bg-[#080b0e] py-12 sm:py-16 px-7 sm:px-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src="/images/professional-pathway/stage3-pathway.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-55 transform-gpu group-hover:opacity-65 group-hover:scale-[1.03] transition-all duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(8,11,14,0.62) 0%, rgba(8,11,14,0.82) 65%, rgba(8,11,14,0.94) 100%)',
                }}
              />
              <div className="absolute top-0 left-10 right-1/3 h-[2px] bg-gradient-to-r from-[#ccff00]/80 via-[#ccff00]/25 to-transparent" />
              <div className="absolute bottom-0 left-1/3 right-10 h-[2px] bg-gradient-to-l from-[#ff5500]/80 via-[#ccff00]/25 to-transparent" />
            </div>

            <div className="relative z-10 space-y-7">
              <p className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-[44px] leading-[1.04] text-white max-w-4xl mx-auto drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]">
                We believe every talented player deserves more than simply being discovered.
                <br />
                <span className="text-[#ccff00]">They deserve to be properly developed.</span>
              </p>
              <p className="text-slate-200 text-lg sm:text-xl leading-relaxed max-w-4xl mx-auto">
                That means understanding the individual player, identifying their strengths and
                weaknesses, building the right training programme, developing their physical
                capabilities, improving their tactical intelligence, supporting their nutrition and
                recovery, strengthening their mentality and preparing them for the demands of
                professional football.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-2 max-w-4xl mx-auto">
                {MISSION_DIMENSIONS.map((dim) => (
                  <span
                    key={dim}
                    className="rounded-full bg-[#090c10]/90 border border-[#ccff00]/45 hover:border-[#ccff00] hover:bg-[#ccff00]/15 px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#ccff00] transition-colors"
                  >
                    {dim}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ccff00]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ccff00] shadow-[0_0_10px_#ccff00]" />
          </div>

          {/* 2. 4-Part Mission Manifesto */}
          <div className="mv-reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MISSION_MANIFESTO.map((m) => (
              <div
                key={m.num}
                className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-[#090c10]/90 p-6 sm:p-7 space-y-3.5 hover:-translate-y-1.5 ${m.hoverBorder} transition-all duration-300 shadow-[0_16px_40px_rgba(0,0,0,0.45)]`}
              >
                <span
                  className={`pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 ${m.bracket}`}
                  aria-hidden="true"
                />
                <span
                  className={`pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 ${m.bracket}`}
                  aria-hidden="true"
                />
                <div className={`h-1 w-12 rounded-full ${m.bar}`} />
                <p
                  className={`font-display font-bold uppercase text-xl sm:text-2xl leading-tight ${m.accent}`}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#ccff00]/40" />
          </div>

          {/* 3. Complete Player Standard */}
          <div className="mv-reveal group relative overflow-hidden rounded-[32px] border border-[#ccff00]/30 bg-[#090c0a] py-11 sm:py-15 px-7 sm:px-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src="/images/professional-pathway/stage3-pathway.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-80 transform-gpu group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(14,20,10,0.56) 0%, rgba(12,12,15,0.44) 50%, rgba(20,12,8,0.58) 100%)',
                }}
              />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-between space-y-6">
              <div className="space-y-5 max-w-4xl mx-auto">
                <span className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ccff00]/12 border border-[#ccff00]/40 px-5 py-1.5 text-sm sm:text-base font-display font-bold uppercase tracking-[0.24em] text-[#ccff00]">
                  <Target className="w-5 h-5" />
                  COMPLETE PLAYER STANDARD
                </span>
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[36px] leading-[1.06] text-white">
                  Complete, intelligent, physically prepared, mentally resilient and{' '}
                  <span className="text-[#ff5500]">professionally ready.</span>
                </p>
                <p className="text-slate-200 text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto">
                  Our ultimate mission is to contribute to an India capable of producing more
                  footballers who can compete at the highest levels of world football.
                </p>
              </div>
              <div className="pt-6 border-t border-white/15 w-full max-w-5xl flex items-center justify-center gap-3 text-2xl sm:text-3xl lg:text-[34px] leading-[1.06] font-display font-bold uppercase tracking-tight text-[#ccff00]">
                <Globe2 className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
                <span className="lg:whitespace-nowrap">
                  FROM INDIA TO THE HIGHEST LEVELS OF WORLD FOOTBALL
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ccff00]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
          </div>

          {/* 4. Kinetic Tactical Bridge Flow */}
          <div className="mv-bridge-wrap relative py-12 sm:py-16 text-center space-y-8 overflow-hidden">
            <div className="mv-bridge-ball hidden md:block absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden opacity-45 border border-[#65a30d]/60 shadow-[0_0_20px_rgba(101,163,13,0.3)]">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="64px"
                className="object-cover scale-[1.12]"
              />
            </div>
            <div className="mv-bridge-ball hidden md:block absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden opacity-45 border border-[#ff5500]/60 shadow-[0_0_20px_rgba(255,85,0,0.3)]">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="64px"
                className="object-cover scale-[1.12]"
              />
            </div>

            <p className="relative z-10 font-display font-bold uppercase text-lg sm:text-2xl lg:text-[28px] tracking-[0.18em] text-[#ff5500]">
              WE WANT TO BRIDGE THE GAP BETWEEN
            </p>

            <div className="relative z-10 max-w-7xl mx-auto px-2">
              <div className="relative flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4">
                <div
                  className="hidden lg:block pointer-events-none absolute left-12 right-12 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 rounded-full overflow-hidden"
                  aria-hidden="true"
                >
                  <div className="mv-bridge-line h-full w-full origin-left bg-gradient-to-r from-[#ccff00] via-white to-[#ff5500] shadow-[0_0_12px_rgba(255,85,0,0.55)]" />
                </div>

                <div className="relative z-10 shrink-0 rounded-2xl border border-[#65a30d] bg-[#65a30d] px-5 py-3 shadow-[0_0_26px_rgba(101,163,13,0.35)]">
                  <span className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    POTENTIAL
                  </span>
                </div>

                {['Development', 'Professional Readiness', 'Opportunity'].map((mid, idx) => (
                  <div
                    key={mid}
                    className={`mv-bridge-mid-${idx} relative z-10 shrink-0 rounded-2xl border border-white/15 bg-[#0d0f14] px-5 py-3 text-slate-300 transition-colors`}
                  >
                    <span className="font-display font-bold uppercase text-lg sm:text-xl lg:text-2xl tracking-tight whitespace-nowrap">
                      {mid}
                    </span>
                  </div>
                ))}

                <div className="relative z-10 shrink-0 rounded-2xl border border-[#ff5500] bg-[#ff5500] px-5 py-3 shadow-[0_0_26px_rgba(255,85,0,0.35)]">
                  <span className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    CAREER PROGRESSION
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: OUR VISION (REDESIGNED ARCHITECTURAL PITCH BACKGROUND) */}
      {/* ================================================================= */}
      <section
        id="vision"
        className="relative pt-16 sm:pt-24 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden"
      >
        {/* Redesigned Precision Architectural Blueprint + True-Geometry Live Tactical Canvas */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Fine Architectural Dot-Matrix Drafting Grid */}
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.12) 1.1px, transparent 1.1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Soft Warm-Orange & Turf-Green Studio Light Washes */}
          <div
            className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1080px] h-[540px] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,85,0,0.14) 0%, rgba(101,163,13,0.07) 50%, transparent 72%)',
            }}
          />
          <div
            className="absolute bottom-8 -left-40 w-[680px] h-[680px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(101,163,13,0.16) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute top-1/3 -right-40 w-[680px] h-[680px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 68%)',
            }}
          />

          {/* True-Geometry Live 4-3-3 Passing & Rotating Radar Canvas (Never Stretched!) */}
          <DnaPitchCanvas theme="light" opacityClass="opacity-100" />

          {/* Scroll-Spinning Flanking Modern Footballs */}
          <div className="mv-scroll-ball hidden xl:block absolute top-28 -left-10 w-32 h-32 rounded-full overflow-hidden opacity-35 border-2 border-[#65a30d]/55 shadow-[0_12px_30px_rgba(101,163,13,0.22)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="128px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="mv-scroll-ball hidden xl:block absolute bottom-36 -right-10 w-32 h-32 rounded-full overflow-hidden opacity-35 border-2 border-[#ff5500]/55 shadow-[0_12px_30px_rgba(255,85,0,0.22)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="128px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-7 sm:space-y-9">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              OUR FUTURE
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000] max-w-5xl mx-auto">
              TO HELP BUILD A GENERATION OF INDIAN FOOTBALLERS CAPABLE OF
              <br />
              <span className="text-[#ff5500]">COMPETING WITH THE WORLD’S BEST.</span>
            </h2>
            <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-700 leading-relaxed">
              We envision an India where football talent is not lost because it was never
              identified, and where identified potential is not limited because it lacked the right
              development pathway.
            </p>
          </div>

          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#65a30d]/40" />
          </div>

          {/* FIFA World Cup Standard Spotlight */}
          <div className="mv-reveal relative overflow-hidden rounded-[32px] bg-[#09090c] text-white p-8 sm:p-12 lg:p-16 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.25)] text-center">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <Image
                src="/images/values/value-02.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-[50%_22%] opacity-45 transform-gpu"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#09090c]/72 via-[#09090c]/58 to-[#09090c]/84" />
              <div
                className="absolute -top-24 -left-24 h-80 w-80 rounded-full animate-pulse"
                style={{
                  background: 'radial-gradient(circle, rgba(204,255,0,0.14) 0%, transparent 70%)',
                }}
              />
              <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full animate-pulse"
                style={{
                  background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 70%)',
                  animationDelay: '1.2s',
                }}
              />
              <svg
                viewBox="0 0 600 600"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-25 animate-[spin_40s_linear_infinite]"
              >
                <circle
                  cx="300"
                  cy="300"
                  r="250"
                  fill="none"
                  stroke="#ccff00"
                  strokeWidth="1.2"
                  strokeDasharray="10 14"
                />
                <circle
                  cx="300"
                  cy="300"
                  r="170"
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
              <div className="mv-scroll-ball hidden md:block -left-8 -top-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/40 shadow-[0_0_50px_rgba(204,255,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="192px"
                  className="object-cover scale-[1.12]"
                />
              </div>
              <div className="mv-scroll-ball hidden md:block -right-8 -bottom-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/40 shadow-[0_0_50px_rgba(255,85,0,0.2)]">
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
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500] font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2">
                <Trophy className="w-4 h-4" />
                THE ULTIMATE STANDARD
              </span>
              <p className="max-w-3xl mx-auto text-slate-200 text-base sm:text-lg leading-relaxed">
                Our long-term vision is to establish a globally connected football development
                ecosystem that can identify and develop exceptional Indian talent to international
                standards. We want to see Indian-developed footballers competing in leading leagues
                around the world.
              </p>
              <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[46px] leading-[1.02] text-[#ccff00] max-w-4xl mx-auto">
                WE WANT TO HELP DEVELOP PLAYERS WHO CAN WEAR THE INDIAN JERSEY AT THE{' '}
                <span className="whitespace-nowrap">FIFA WORLD CUP.</span>
              </p>
              <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-300">
                That is not simply a marketing ambition. It is the long-term standard against which
                we want to measure the quality of the pathway we build.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#65a30d]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
          </div>

          {/* 7-Stage Vision Journey — Kinetic Typographic Progression */}
          <div className="mv-reveal rounded-3xl bg-white/92 border border-black/10 py-7 px-6 shadow-[0_16px_45px_rgba(0,0,0,0.06)] space-y-6">
            <p className="text-center font-display font-bold uppercase text-lg sm:text-2xl lg:text-[26px] tracking-[0.14em] text-[#65a30d]">
              A STRUCTURED JOURNEY FOR TALENTED CHILDREN FROM ANY PART OF INDIA
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 sm:gap-x-6">
              {VISION_JOURNEY.map((step, idx) => {
                const isEndpoint = idx === 0 || idx === VISION_JOURNEY.length - 1;
                return (
                  <React.Fragment key={step}>
                    <div className="group inline-flex items-baseline gap-1.5 cursor-default">
                      <span className="font-display font-bold text-xs text-[#ff5500] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display font-bold uppercase text-lg sm:text-2xl tracking-tight transition-colors duration-200 ${
                          isEndpoint
                            ? 'text-[#ff5500] underline decoration-[#65a30d]/60 decoration-2 underline-offset-8'
                            : 'text-[#000000] group-hover:text-[#ff5500]'
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                    {idx < VISION_JOURNEY.length - 1 && (
                      <span className="font-display font-bold text-lg sm:text-xl text-[#ff5500]/60 select-none">
                        /
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Smooth Gradient Blend into Dark Our Values Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#050608]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: OUR VALUES (PANORAMIC CARDS + 3D WING TRANSITIONS)     */}
      {/* ================================================================= */}
      <section
        id="values"
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050608] text-white overflow-hidden"
      >
        <DnaPitchCanvas theme="dark" opacityClass="opacity-45" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-40">
            <LightTrails />
          </div>
          <div
            className="absolute -top-36 -left-36 h-[500px] w-[500px] rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.14) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute -bottom-36 -right-36 h-[500px] w-[500px] rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 68%)',
              animationDelay: '1.4s',
            }}
          />
          <div className="mv-scroll-ball hidden xl:block absolute top-36 -left-8 w-28 h-28 rounded-full overflow-hidden opacity-20 border border-[#ccff00]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="mv-scroll-ball hidden xl:block absolute bottom-44 -right-8 w-28 h-28 rounded-full overflow-hidden opacity-20 border border-[#ff5500]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-14">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              OUR STANDARD
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-white">
              THE PRINCIPLES THAT GUIDE
              <br />
              <span className="text-[#ccff00]">HOW WE DEVELOP PLAYERS.</span>
            </h2>
          </div>

          <div className="mv-values-grid relative grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Scroll-Driven Glowing DNA Spine + 5 Row Synaptic Nodes Between the 2 Columns */}
            <div
              className="pointer-events-none hidden md:flex flex-col items-center justify-around absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-4"
              aria-hidden="true"
            >
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-white/10 rounded-full overflow-hidden">
                <div className="mv-values-spine h-full w-full origin-top bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_0_16px_rgba(204,255,0,0.65)]" />
              </div>
              {[0, 1, 2, 3, 4].map((row) => (
                <span
                  key={row}
                  className={`relative z-10 h-3 w-3 rounded-full border-2 border-[#050608] ${
                    row % 2 === 0
                      ? 'bg-[#ccff00] shadow-[0_0_12px_#ccff00]'
                      : 'bg-[#ff5500] shadow-[0_0_12px_#ff5500]'
                  }`}
                />
              ))}
            </div>

            {VALUES.map((val, idx) => (
              <ValueCard key={val.num} val={val} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      <Footer onOpenEnquiry={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

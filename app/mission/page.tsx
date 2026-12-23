'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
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
import { BriskButton } from '@/components/shared/Button';
import { StadiumBackground } from '@/components/home/about/StadiumBackground';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { StadiumForeground } from '@/components/home/about/StadiumForeground';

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

function DnaPitchCanvas({ opacityClass = 'opacity-55' }: { opacityClass?: string }) {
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

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(204, 255, 0, 0.06)';
      ctx.lineWidth = 1.4;
      const pad = 32;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      ctx.beginPath();
      ctx.moveTo(w / 2, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.13, 0, Math.PI * 2);
      ctx.stroke();

      const boxW = Math.min(150, w * 0.13);
      const boxH = Math.min(280, h * 0.35);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0011 + p.phase) * 18,
        y: p.y * h + Math.cos(time * 0.0013 + p.phase) * 15,
      }));

      pts.forEach((pt, idx) => {
        ctx.fillStyle = idx === 0 ? 'rgba(255, 85, 0, 0.35)' : 'rgba(204, 255, 0, 0.24)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = idx === 0 ? 'rgba(255, 85, 0, 0.5)' : 'rgba(204, 255, 0, 0.34)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2);
        ctx.stroke();
      });

      progress += 0.016;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(255, 85, 0, 0.38)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.lineTo(toPt.x, toPt.y);
      ctx.stroke();
      ctx.restore();

      const bx = fromPt.x + (toPt.x - fromPt.x) * progress;
      const by = fromPt.y + (toPt.y - fromPt.y) * progress;

      ctx.fillStyle = '#ccff00';
      ctx.shadowColor = '#ccff00';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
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
      className={`pointer-events-none absolute inset-0 h-full w-full ${opacityClass}`}
      aria-hidden="true"
    />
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

      // Vision Light-Theme Tactical Pitch Radar & Passing Ball
      gsap.to('.mv-vision-radar', {
        rotation: 360,
        transformOrigin: '600px 350px',
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      const visionBallTl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      visionBallTl
        .to('.mv-vision-ball', { x: 120, y: -170, duration: 1.1, ease: 'power2.inOut' })
        .to('.mv-vision-ball', { x: 360, y: -205, duration: 1.0, ease: 'power2.inOut' })
        .to('.mv-vision-ball', { x: 540, y: 0, duration: 0.8, ease: 'power2.in' })
        .to(
          '.mv-vision-goal',
          {
            opacity: 0.85,
            scale: 1.35,
            transformOrigin: '1145px 350px',
            duration: 0.35,
            yoyo: true,
            repeat: 1,
          },
          '-=0.15'
        )
        .set('.mv-vision-ball', { x: 0, y: 0 });

      // Continuous Sweeping Light Trails Throughout Sections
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

      // Hero Entrance (transform-only so content is always visible)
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
          scrub: 1.1,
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
            scrub: 0.6,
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
          scrub: 0.5,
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
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.mv-value-card', {
        y: 22,
        duration: 0.55,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.mv-values-grid',
          start: 'top 92%',
          once: true,
        },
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
        <StadiumBackground />
        <StadiumLighting />
        <LightTrails />

        {/* Three-Stage-Pathway Animated Tactical Pitch Overlay */}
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

          {/* Quick-Jump Section Pills */}
          <div className="mv-hero-stagger flex flex-wrap items-center justify-center gap-3 pt-2">
            {[
              { href: '#mission', label: '01 · OUR MISSION' },
              { href: '#vision', label: '02 · OUR VISION' },
              { href: '#values', label: '03 · OUR VALUES' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/20 bg-black/55 backdrop-blur-md hover:border-[#ccff00]/70 hover:bg-[#ccff00]/15 hover:text-[#ccff00] px-5 py-2.5 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] text-slate-100 transition-all"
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
        {/* Live 4-3-3 Tactical Passing Pitch Canvas + Sweeping Light Trails + Floodlights */}
        <DnaPitchCanvas opacityClass="opacity-55" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-45">
            <LightTrails />
          </div>
          <div
            className="absolute top-20 -left-24 h-[480px] w-[480px] rounded-full blur-[120px] animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.10) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-32 -right-24 h-[500px] w-[500px] rounded-full blur-[130px] animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.12) 0%, transparent 70%)',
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
          {/* Mission Header */}
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
              OUR MISSION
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

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#ccff00]/40" />
          </div>

          {/* 1. "We believe every talented player deserves more..." Card WITH Background Image */}
          <div className="mv-reveal group relative overflow-hidden rounded-[32px] border border-[#ccff00]/30 bg-[#080b0e] py-12 sm:py-16 px-7 sm:px-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            {/* Rich Floodlit 1-on-1 Player Development Background Image */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src="/images/values/value-04.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-45 group-hover:opacity-55 group-hover:scale-[1.03] transition-all duration-700"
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
                    className="rounded-full bg-black/65 backdrop-blur-md border border-[#ccff00]/45 hover:border-[#ccff00] hover:bg-[#ccff00]/15 px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#ccff00] transition-colors"
                  >
                    {dim}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ccff00]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ccff00] shadow-[0_0_10px_#ccff00]" />
          </div>

          {/* 2. 4-Part Mission Manifesto (No Numbering, Tactical Brackets + Glass Cards) */}
          <div className="mv-reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MISSION_MANIFESTO.map((m) => (
              <div
                key={m.num}
                className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-black/65 backdrop-blur-md p-6 sm:p-7 space-y-3.5 hover:-translate-y-1.5 ${m.hoverBorder} transition-all duration-300 shadow-[0_16px_40px_rgba(0,0,0,0.45)]`}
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

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#ccff00]/40" />
          </div>

          {/* 3. Complete Player Standard (With Atmospheric Sunset Pitch Backdrop) */}
          <div className="mv-reveal group relative overflow-hidden rounded-[32px] border border-[#ccff00]/30 bg-[#090c0a] py-11 sm:py-15 px-7 sm:px-12 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src="/images/ambition/ultimate-ambition.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-35 group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(14,20,10,0.86) 0%, rgba(12,12,15,0.82) 50%, rgba(20,12,8,0.88) 100%)',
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

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ccff00]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
          </div>

          {/* 4. Kinetic Tactical Bridge Flow (Last in Mission) */}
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

            {/* Visual Bridge: Potential === [Development] === [Professional Readiness] === [Opportunity] === Career Progression */}
            <div className="relative z-10 max-w-7xl mx-auto px-2">
              <div className="relative flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4">
                {/* Animated Connecting Line Behind Tabs */}
                <div
                  className="hidden lg:block pointer-events-none absolute left-12 right-12 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 rounded-full overflow-hidden"
                  aria-hidden="true"
                >
                  <div className="mv-bridge-line h-full w-full origin-left bg-gradient-to-r from-[#ccff00] via-white to-[#ff5500] shadow-[0_0_12px_rgba(255,85,0,0.55)]" />
                </div>

                {/* Left Anchor: POTENTIAL (Full Green + White Text) */}
                <div className="relative z-10 shrink-0 rounded-2xl border border-[#65a30d] bg-[#65a30d] px-5 py-3 shadow-[0_0_26px_rgba(101,163,13,0.35)]">
                  <span className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    POTENTIAL
                  </span>
                </div>

                {/* 3 Individual Middle Tabs */}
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

                {/* Right Anchor: CAREER PROGRESSION (Full Orange + White Text) */}
                <div className="relative z-10 shrink-0 rounded-2xl border border-[#ff5500] bg-[#ff5500] px-5 py-3 shadow-[0_0_26px_rgba(255,85,0,0.35)]">
                  <span className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight">
                    CAREER PROGRESSION
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Gradient Blend into Warm Cream Our Vision Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#f5f3ed]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: OUR VISION (Warm Cream Editorial Contrast + Live Pitch)*/}
      {/* ================================================================= */}
      <section
        id="vision"
        className="relative pt-16 sm:pt-24 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-[#f5f3ed] text-[#000000] overflow-hidden"
      >
        {/* Animated Football Pitch, Radar Sweep, Passing Ball & Scroll-Spinning Footballs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 -right-24 h-96 w-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.08) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-24 -left-24 h-96 w-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(101,163,13,0.09) 0%, transparent 70%)',
            }}
          />
          <svg
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            className="w-full h-full opacity-50"
          >
            <rect
              x="40"
              y="30"
              width="1120"
              height="640"
              fill="none"
              stroke="rgba(0,0,0,0.07)"
              strokeWidth="1.5"
            />
            <line
              x1="600"
              y1="30"
              x2="600"
              y2="670"
              stroke="rgba(0,0,0,0.07)"
              strokeWidth="1.5"
            />
            <circle
              cx="600"
              cy="350"
              r="95"
              fill="none"
              stroke="rgba(0,0,0,0.07)"
              strokeWidth="1.5"
            />
            <circle cx="600" cy="350" r="5" fill="rgba(255,85,0,0.25)" />
            <rect
              x="40"
              y="190"
              width="150"
              height="320"
              fill="none"
              stroke="rgba(0,0,0,0.06)"
              strokeWidth="1.5"
            />
            <rect
              x="1010"
              y="190"
              width="150"
              height="320"
              fill="none"
              stroke="rgba(0,0,0,0.06)"
              strokeWidth="1.5"
            />
            <path
              className="mv-vision-radar"
              d="M 600 350 L 600 255 A 95 95 0 0 1 682 302 Z"
              fill="rgba(101,163,13,0.16)"
            />
            <path
              d="M 600 350 Q 650 200, 720 180"
              fill="none"
              stroke="rgba(101,163,13,0.35)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              d="M 720 180 Q 840 130, 960 145"
              fill="none"
              stroke="rgba(101,163,13,0.35)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              d="M 960 145 L 1140 350"
              fill="none"
              stroke="rgba(255,85,0,0.45)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <circle cx="720" cy="180" r="6" fill="rgba(101,163,13,0.55)" />
            <circle cx="960" cy="145" r="6" fill="rgba(255,85,0,0.55)" />
            <circle
              className="mv-vision-goal"
              cx="1145"
              cy="350"
              r="22"
              stroke="#ff5500"
              strokeWidth="3"
              fill="rgba(255,85,0,0.2)"
              opacity="0"
            />
            <g className="mv-vision-ball">
              <circle cx="600" cy="350" r="7" fill="#65a30d" />
              <circle
                cx="600"
                cy="350"
                r="14"
                stroke="rgba(101,163,13,0.55)"
                strokeWidth="1.5"
              />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-7 sm:space-y-9">
          <div className="mv-reveal text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              OUR VISION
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

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#ff5500] to-[#65a30d]/40" />
          </div>

          {/* FIFA World Cup Standard Spotlight with Huge Footballs & Live Tactical Backdrop */}
          <div className="mv-reveal relative overflow-hidden rounded-[32px] bg-[#09090c] text-white p-8 sm:p-12 lg:p-16 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.25)] text-center">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <Image
                src="/images/values/value-02.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#09090c]/80 via-[#09090c]/75 to-[#09090c]/90" />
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

          {/* Flow Connector */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-8 w-[2px] bg-gradient-to-b from-[#65a30d]/40 to-[#ff5500]" />
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_10px_#ff5500]" />
          </div>

          {/* 7-Stage Vision Journey — Kinetic Typographic Progression (Last in Vision) */}
          <div className="mv-reveal py-4 space-y-6">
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
      {/* SECTION 3: OUR VALUES (10 Principles Grid + Live Tactical Motion) */}
      {/* ================================================================= */}
      <section
        id="values"
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050608] text-white overflow-hidden"
      >
        {/* Live 4-3-3 Tactical Passing Canvas + Sweeping Light Trails + Spinning Rings & Balls */}
        <DnaPitchCanvas opacityClass="opacity-45" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-40">
            <LightTrails />
          </div>
          <div
            className="absolute -top-24 -left-24 h-96 w-96 rounded-full blur-[110px] animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.12) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-[110px] animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 70%)',
              animationDelay: '1.4s',
            }}
          />
          <svg
            viewBox="0 0 600 600"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] opacity-15 animate-[spin_50s_linear_infinite]"
          >
            <circle
              cx="300"
              cy="300"
              r="265"
              fill="none"
              stroke="#ccff00"
              strokeWidth="1.2"
              strokeDasharray="10 14"
            />
            <circle
              cx="300"
              cy="300"
              r="190"
              fill="none"
              stroke="#ff5500"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
          </svg>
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
              OUR VALUES
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-white">
              THE PRINCIPLES THAT GUIDE
              <br />
              <span className="text-[#ccff00]">HOW WE DEVELOP PLAYERS.</span>
            </h2>
          </div>

          <div className="mv-values-grid relative grid md:grid-cols-2 gap-4 sm:gap-6">
            {/* Scroll-Driven Glowing DNA Spine Between the 2 Columns */}
            <div
              className="pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] bg-white/10 rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div className="mv-values-spine h-full w-full origin-top bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_0_16px_rgba(204,255,0,0.55)]" />
            </div>

            {VALUES.map((val) => {
              const Icon = val.icon;
              const bgSrc = `/images/values/value-${val.num}.jpg`;
              return (
                <div
                  key={val.num}
                  className={`mv-value-card group relative overflow-hidden rounded-2xl border p-6 sm:p-7 text-center flex flex-col items-center space-y-3.5 transition-all duration-300 hover:-translate-y-1.5 ${
                    val.featured
                      ? 'border-[#ccff00]/40 bg-[#0a0c09] hover:border-[#ccff00]/75 shadow-[0_14px_45px_rgba(204,255,0,0.08)]'
                      : 'border-white/15 bg-[#09090c] hover:border-[#ff5500]/65 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
                  }`}
                >
                  {/* Custom Generated Value Photography + Readability Scrim */}
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <Image
                      src={bgSrc}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090c]/40 via-[#09090c]/60 to-[#09090c]/85" />
                  </div>

                  {/* Subtle Corner Brackets */}
                  <span
                    className={`pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 ${
                      val.featured ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 ${
                      val.featured ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`relative z-10 h-1 w-12 rounded-full ${
                      val.featured ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                    }`}
                  />

                  <span
                    className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-md transition-transform duration-300 group-hover:scale-110 ${
                      val.featured
                        ? 'bg-[#ccff00]/18 border-[#ccff00]/50 text-[#ccff00]'
                        : 'bg-[#ff5500]/18 border-[#ff5500]/50 text-[#ff5500]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>

                  <h3 className="relative z-10 font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                    {val.title}
                  </h3>

                  <div className="relative z-10 w-12 h-px bg-white/20" />

                  <div className="relative z-10 space-y-2 max-w-md mx-auto">
                    {val.lines.map((line) => (
                      <p
                        key={line}
                        className="text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing DNA Action Bar */}
          <div className="mv-reveal pt-4">
            <div className="rounded-3xl bg-black/70 backdrop-blur-md border border-white/15 p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="space-y-1.5">
                <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.24em] text-[#ff5500]">
                  OUR DNA IN ACTION
                </p>
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl text-white">
                  EXPERIENCE THE{' '}
                  <span className="text-[#ccff00]">THREE-STAGE DEVELOPMENT PATHWAY.</span>
                </h3>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.15] border border-white/25 hover:border-[#ccff00] text-white hover:text-[#ccff00] font-display font-bold uppercase text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all"
                >
                  <span>Explore Pathway</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <BriskButton variant="lime" onClick={() => setModalOpen(true)}>
                  APPLY NOW
                </BriskButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenEnquiry={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

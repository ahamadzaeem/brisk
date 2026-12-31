'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  Award,
  Brain,
  Building2,
  Compass,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Search,
  Sparkles,
  Stethoscope,
  Trophy,
  UserCheck,
  Users,
  Utensils,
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

interface NetworkRole {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NetworkGroup {
  badge: string;
  title: string;
  accent: 'orange' | 'lime';
  image: string;
  imageAlt: string;
  imagePosition?: string;
  caption: string;
  roles: NetworkRole[];
}

const NETWORK_GROUPS: NetworkGroup[] = [
  {
    badge: 'COACHING & PROS',
    title: 'LEARN FROM THOSE WHO PLAY & LEAD',
    accent: 'orange',
    image: '/images/community/network-01-coaching-pros.jpg',
    imageAlt: 'Indian footballer performing cone dribbling drill with international coach',
    imagePosition: 'object-[50%_20%]',
    caption: 'Direct pitch guidance from real match experience.',
    roles: [
      { label: 'Football coaches', icon: Trophy },
      { label: 'Professional footballers', icon: Award },
      { label: 'Experienced coaches', icon: UserCheck },
    ],
  },
  {
    badge: 'SPORTS SCIENCE',
    title: 'BUILT ON MODERN PERFORMANCE',
    accent: 'lime',
    image: '/images/values/value-03.jpg',
    imageAlt: 'Sports science lab and physical conditioning preparation',
    imagePosition: 'object-[50%_24%]',
    caption: 'Evidence-based body, fuel, and recovery support.',
    roles: [
      { label: 'Strength & conditioning specialists', icon: Activity },
      { label: 'Sports nutritionists', icon: Utensils },
      { label: 'Physiotherapists', icon: Stethoscope },
      { label: 'Sports scientists', icon: FlaskConical },
    ],
  },
  {
    badge: 'MIND & EDUCATION',
    title: 'COMPLETE PLAYER & PERSON',
    accent: 'lime',
    image: '/images/community/network-03-mind-education.jpg',
    imageAlt: 'Indian student-athletes in academy classroom overlooking the training pitch',
    imagePosition: 'object-[50%_40%]',
    caption: 'Balancing resilience, intelligence, and academics.',
    roles: [
      { label: 'Mental-performance professionals', icon: Brain },
      { label: 'Academic educators', icon: GraduationCap },
      { label: 'Mentors', icon: Compass },
    ],
  },
  {
    badge: 'CLUBS, PEERS & FAMILY',
    title: 'THE ECOSYSTEM AROUND YOU',
    accent: 'orange',
    image: '/images/community/network-04-clubs-peers-family.jpg',
    imageAlt: 'Scouts, clubs, fellow Indian athletes, and supporters surrounding the player in a stadium showcase',
    imagePosition: 'object-[50%_24%]',
    caption: 'Connecting ambition with real football environments.',
    roles: [
      { label: 'Scouts and football professionals', icon: Search },
      { label: 'Clubs and football organizations', icon: Building2 },
      { label: 'Fellow Brisk athletes', icon: Users },
      { label: 'Parents and families', icon: HeartHandshake },
    ],
  },
];

const COMMUNITY_PILLARS = [
  { text: 'ONE PLAYER.', sub: 'At the center', theme: 'light' as const },
  { text: 'ONE FAMILY.', sub: 'Guided & aligned', theme: 'dark' as const },
  { text: 'ONE COMMUNITY.', sub: 'United expertise', theme: 'orange' as const },
  { text: 'ONE PATHWAY.', sub: 'Built to progress', theme: 'lime' as const },
];

function CommunityConstellationCanvas({
  theme = 'dark',
  opacityClass = 'opacity-60',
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

    const nodes = Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2;
      const dist = i % 2 === 0 ? 0.25 : 0.43;
      return {
        angle,
        dist,
        speed: (i % 2 === 0 ? 1 : -1) * (0.00016 + (i % 3) * 0.00004),
        phase: i * 0.9,
        orange: i % 2 === 0,
      };
    });

    const isLight = theme === 'light';
    const linkColor = isLight ? 'rgba(15, 23, 42, 0.07)' : 'rgba(204, 255, 0, 0.11)';
    const pulseOrange = '#ff5500';
    const pulseGreen = isLight ? '#65a30d' : '#ccff00';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const minDim = Math.min(w, h);

      const pts = nodes.map((n) => {
        const a = n.angle + time * n.speed;
        const rx = w * n.dist;
        const ry = h * n.dist * 0.92;
        return {
          x: cx + Math.cos(a) * rx + Math.sin(time * 0.001 + n.phase) * 10,
          y: cy + Math.sin(a) * ry + Math.cos(time * 0.0012 + n.phase) * 10,
          orange: n.orange,
          phase: n.phase,
        };
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        ctx.strokeStyle = linkColor;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        if (i % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(cx, cy);
          ctx.stroke();
        }
      }

      pts.forEach((pt, idx) => {
        const col = pt.orange ? pulseOrange : pulseGreen;
        ctx.fillStyle = col;
        ctx.globalAlpha = isLight ? 0.42 : 0.55;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.6, 0, Math.PI * 2);
        ctx.fill();

        if (idx % 3 === 0) {
          const t = (((time * 0.00038 + pt.phase) % 1) + 1) % 1;
          const sx = pt.x + (cx - pt.x) * t;
          const sy = pt.y + (cy - pt.y) * t;
          drawGlowDot(ctx, sx, sy, 3, col, (1 - t) * (isLight ? 0.5 : 0.8));
        }
      });

      ctx.globalAlpha = isLight ? 0.12 : 0.16;
      ctx.strokeStyle = pulseGreen;
      ctx.lineWidth = 1.5;
      const pulseR = minDim * (0.09 + ((Math.sin(time * 0.0018) + 1) * 0.5) * 0.06);
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.stroke();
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

function NetworkGroupCard({
  group,
  idx,
}: {
  group: NetworkGroup;
  idx: number;
}) {
  const isOrange = group.accent === 'orange';
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
      data-side={idx % 2 === 0 ? 'left' : 'right'}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }))}
      style={{
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`com-group-card group relative overflow-hidden rounded-[32px] bg-[#0b0d11] text-white border transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col shadow-[0_24px_60px_rgba(15,23,42,0.18)] ${
        isOrange
          ? 'border-black/15 hover:border-[#ff5500] hover:shadow-[0_28px_70px_rgba(255,85,0,0.24)]'
          : 'border-black/15 hover:border-[#65a30d] hover:shadow-[0_28px_70px_rgba(101,163,13,0.24)]'
      }`}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.sx}% ${tilt.sy}%, ${
            isOrange ? 'rgba(255,85,0,0.14)' : 'rgba(204,255,0,0.13)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Panoramic Photo Header with Scroll Parallax */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden">
        <div className="com-parallax-img absolute -inset-y-5 inset-x-0">
          <Image
            src={group.image}
            alt={group.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`object-cover ${group.imagePosition ?? 'object-center'} opacity-95 group-hover:scale-105 transition-transform duration-700 ease-out`}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,13,17,0.18) 0%, rgba(11,13,17,0.52) 56%, #0b0d11 100%)',
          }}
        />

        {/* Top Accent Sweep Bar */}
        <div
          className={`absolute top-0 inset-x-0 h-[3px] origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-500 ${
            isOrange ? 'bg-[#ff5500]' : 'bg-[#ccff00]'
          }`}
        />

        {/* Category Capsule */}
        <div className="absolute top-5 left-5 z-10">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.2em] shadow-lg ${
              isOrange ? 'bg-[#ff5500] text-white' : 'bg-[#ccff00] text-black'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isOrange ? 'bg-white' : 'bg-black'}`}
            />
            {group.badge}
          </span>
        </div>

        {/* Title Anchored Over Lower Image Gradient */}
        <div className="absolute bottom-4 left-6 right-6 z-10">
          <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl leading-[1.02] text-white">
            {group.title}
          </h3>
          <p className="text-sm text-slate-300 mt-1">{group.caption}</p>
        </div>
      </div>

      {/* Interactive Role Rows (No Numbering, Glowing Dots + Tailored Icons) */}
      <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-center gap-2.5">
        {group.roles.map((role) => {
          const Icon = role.icon;
          return (
            <div
              key={role.label}
              className={`group/row flex items-center gap-3.5 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3.5 transition-all duration-300 hover:translate-x-1.5 ${
                isOrange
                  ? 'hover:bg-[#ff5500]/12 hover:border-[#ff5500]/55'
                  : 'hover:bg-[#ccff00]/10 hover:border-[#ccff00]/55'
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full shrink-0 transition-transform duration-300 group-hover/row:scale-125 ${
                  isOrange
                    ? 'bg-[#ff5500] shadow-[0_0_10px_#ff5500]'
                    : 'bg-[#ccff00] shadow-[0_0_10px_#ccff00]'
                }`}
              />
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                  isOrange
                    ? 'bg-[#ff5500]/15 border-[#ff5500]/40 text-[#ff5500]'
                    : 'bg-[#ccff00]/15 border-[#ccff00]/40 text-[#ccff00]'
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="font-display font-bold uppercase text-base sm:text-lg text-white leading-tight">
                {role.label}
              </span>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default function CommunityPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.com-hero', {
        y: 30,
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

      gsap.to('.com-marquee-track', {
        xPercent: -50,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });

      gsap.utils.toArray<HTMLElement>('.com-scroll-ball').forEach((ball, idx) => {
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

      // Serpentine Glowing Rope Behind the 2x2 Network Showcase
      const netRope = el.querySelector<SVGPathElement>('.com-network-rope');
      if (netRope) {
        const len = netRope.getTotalLength();
        gsap.set(netRope, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(netRope, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.com-network-grid',
            start: 'top 80%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        });
      }

      // Alternating Left/Right 3D Entrances for the 4 Network Group Cards
      gsap.utils.toArray<HTMLElement>('.com-group-card').forEach((card) => {
        const isLeft = card.dataset.side === 'left';
        gsap.from(card, {
          x: isLeft ? -54 : 54,
          y: 36,
          rotationZ: isLeft ? -1.4 : 1.4,
          scale: 0.95,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Split Feature Cards Alternating Entrance
      gsap.utils.toArray<HTMLElement>('.com-split-card').forEach((card, idx) => {
        gsap.from(card, {
          x: idx === 0 ? -48 : 48,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Smooth Scroll-Scrubbed Parallax on All Photo Headers
      gsap.utils.toArray<HTMLElement>('.com-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.3,
            },
          }
        );
      });

      // Scroll-Drawn Connecting Beam Across 4-Part Closing Manifesto
      gsap.fromTo(
        '.com-manifesto-beam',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.com-manifesto-wrap',
            start: 'top 86%',
            end: 'bottom 68%',
            scrub: 0.25,
          },
        }
      );

      gsap.from('.com-manifesto-tile', {
        y: 24,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.com-manifesto-wrap',
          start: 'top 88%',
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
      {/* HERO: NIGHT STADIUM + CONSTELLATION                               */}
      {/* ================================================================= */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#000000]">
        <StadiumBackground
          imageSrc="/images/community/community-hero.jpg"
          imageClassName="object-cover object-center opacity-95"
          overlayGradient="linear-gradient(180deg, rgba(4,6,10,0.74) 0%, rgba(4,6,10,0.50) 46%, rgba(4,6,10,0.62) 78%, rgba(8,10,14,0.92) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />
        <CommunityConstellationCanvas theme="dark" opacityClass="opacity-60" />

        {/* 360° Player-Centric Rondo Support Orbit Rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 640 640"
            className="w-[460px] h-[460px] sm:w-[600px] sm:h-[600px] opacity-30 animate-[spin_50s_linear_infinite]"
          >
            <circle
              cx="320"
              cy="320"
              r="275"
              fill="none"
              stroke="#ccff00"
              strokeWidth="1.2"
              strokeDasharray="8 12"
            />
            <circle
              cx="320"
              cy="320"
              r="205"
              fill="none"
              stroke="#ff5500"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
            <circle cx="320" cy="45" r="5.5" fill="#ccff00" />
            <circle cx="595" cy="320" r="5.5" fill="#ff5500" />
            <circle cx="320" cy="595" r="5.5" fill="#ccff00" />
            <circle cx="45" cy="320" r="5.5" fill="#ff5500" />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="com-scroll-ball hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_35px_rgba(204,255,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="com-scroll-ball hidden md:block absolute bottom-20 left-12 w-20 h-20 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]">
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
          <div className="com-hero">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.48)]">
              <Users className="w-5 h-5 sm:w-6 sm:h-6" />
              OUR COMMUNITY
            </span>
          </div>

          <h1 className="com-hero font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[82px] tracking-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
            BUILDING A FOOTBALL COMMUNITY
            <br />
            <span className="text-[#ccff00]">AROUND THE PLAYER.</span>
          </h1>

          <p className="com-hero max-w-4xl mx-auto text-base sm:text-xl text-slate-200 leading-relaxed">
            Developing a footballer should never be the responsibility of one coach alone.
            <br />
            It takes a community.
          </p>

          {/* 360° Ecosystem Circle Strip */}
          <div className="com-hero flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {[
              { label: 'PLAYERS & FAMILIES', lime: true },
              { label: 'COACHES & PROS', lime: false },
              { label: 'SPORTS SCIENCE', lime: true },
              { label: 'MENTORS & CLUBS', lime: false },
            ].map((pill) => (
              <span
                key={pill.label}
                className={`inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] ${
                  pill.lime
                    ? 'border-[#ccff00]/40 text-[#ccff00]'
                    : 'border-[#ff5500]/45 text-white'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    pill.lime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                  }`}
                />
                {pill.label}
              </span>
            ))}
          </div>
        </div>

        <StadiumForeground />
      </section>

      {/* Kinetic Train Ticker Strip */}
      <div className="border-y border-white/10 bg-[#080a0e] py-3.5 overflow-hidden">
        <div className="com-marquee-track flex w-max whitespace-nowrap gap-8 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.26em]">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span className="text-[#ccff00]">ONE PLAYER</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-white">ONE FAMILY</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-[#ccff00]">ONE COMMUNITY</span>
              <span className="text-[#ff5500]">•</span>
              <span className="text-white">ONE PATHWAY</span>
              <span className="text-[#ff5500]">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* OBJECTIVE SPOTLIGHT BANNER                                        */}
      {/* ================================================================= */}
      <section className="relative pt-16 sm:pt-24 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06080c] via-[#090c12] to-[#080a0e] overflow-hidden">
        <CommunityConstellationCanvas theme="dark" opacityClass="opacity-65" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-35">
            <LightTrails />
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="group relative overflow-hidden rounded-[36px] border border-[#ccff00]/35 bg-[#0b0d12] p-9 sm:p-14 lg:p-16 text-center shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <Image
                src="/images/people/people-huddle.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-[50%_28%] opacity-70 group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(11,13,18,0.32) 0%, rgba(11,13,18,0.56) 68%, rgba(11,13,18,0.8) 100%)',
                }}
              />
              <svg
                viewBox="0 0 600 600"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-25 animate-[spin_42s_linear_infinite]"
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
              <div className="com-scroll-ball hidden md:block -left-8 -top-8 absolute w-36 h-36 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_40px_rgba(204,255,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="144px"
                  className="object-cover scale-[1.12]"
                />
              </div>
              <div className="com-scroll-ball hidden md:block -right-8 -bottom-8 absolute w-36 h-36 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/45 shadow-[0_0_40px_rgba(255,85,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="144px"
                  className="object-cover scale-[1.12]"
                />
              </div>
            </div>

            <div className="relative z-10 space-y-6">
              <span className="inline-block rounded-full bg-[#ccff00]/15 border border-[#ccff00]/45 text-[#ccff00] font-display font-bold uppercase text-base sm:text-xl tracking-[0.2em] px-7 py-2.5 shadow-[0_0_24px_rgba(204,255,0,0.16)]">
                ONE COMMON OBJECTIVE
              </span>
              <p className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[56px] leading-[1.01] text-[#ccff00] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
                HELPING PLAYERS REACH THEIR POTENTIAL.
              </p>
              <p className="max-w-3xl mx-auto text-base sm:text-xl text-slate-200 leading-relaxed">
                Brisk aims to bring together players, families, coaches, professional footballers,
                performance specialists, educators, mentors, clubs and football professionals around
                one common objective.
              </p>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* THE NETWORK — 2x2 PHOTOGRAPHIC SUPPORT CIRCLE SHOWCASE            */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden">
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
          <CommunityConstellationCanvas theme="light" opacityClass="opacity-65" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-16">
          {/* Header */}
          <div className="text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              THE NETWORK
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000]">
              OUR COMMUNITY CAN{' '}
              <span className="text-[#ff5500]">CONNECT PLAYERS WITH</span>
            </h2>
          </div>

          {/* 2x2 Editorial Photographic Showcase with Scroll-Drawn Serpentine Connecting Line */}
          <div className="com-network-grid relative">
            <svg
              viewBox="0 0 1200 680"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="comNetRopeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff5500" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#65a30d" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#ff5500" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M 280 170 L 920 170 C 1100 170, 1100 510, 920 510 L 280 510"
                fill="none"
                stroke="rgba(15,23,42,0.12)"
                strokeWidth="3.5"
                strokeDasharray="8 10"
              />
              <path
                className="com-network-rope"
                d="M 280 170 L 920 170 C 1100 170, 1100 510, 920 510 L 280 510"
                fill="none"
                stroke="url(#comNetRopeGrad)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid lg:grid-cols-2 gap-7 lg:gap-8">
              {NETWORK_GROUPS.map((group, idx) => (
                <NetworkGroupCard key={group.badge} group={group} idx={idx} />
              ))}
            </div>
          </div>

          {/* CINEMATIC PHOTOGRAPHIC SPLIT: LEARN & FAMILY */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 pt-6">
            {/* Left Card: Learn, Challenge & Grow */}
            <div className="com-split-card group relative overflow-hidden rounded-[32px] bg-[#0b0d11] text-white border border-black/15 hover:border-[#65a30d] shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col transition-colors duration-300">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <div className="com-parallax-img absolute -inset-y-5 inset-x-0">
                  <Image
                    src="/images/values/value-04.jpg"
                    alt="Young player developing skills in a guided training session"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,13,17,0.12) 0%, rgba(11,13,17,0.45) 60%, #0b0d11 100%)',
                  }}
                />
                <div className="absolute top-5 left-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ccff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.4)]">
                    <Sparkles className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <div className="p-7 sm:p-9 space-y-4 flex-1">
                <div className="h-[2px] w-12 group-hover:w-24 rounded-full bg-[#ccff00] transition-all duration-500" />
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white group-hover:text-[#ccff00] transition-colors">
                  LEARN, CHALLENGE &amp; GROW
                </h3>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                  We want young players to grow in an environment where they can learn from people
                  with experience, challenge themselves alongside ambitious teammates and understand
                  what professional football really requires.
                </p>
              </div>
            </div>

            {/* Right Card: The Family Is Part of the Journey */}
            <div className="com-split-card group relative overflow-hidden rounded-[32px] bg-[#0b0d11] text-white border border-black/15 hover:border-[#ff5500] shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col transition-colors duration-300">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <div className="com-parallax-img absolute -inset-y-5 inset-x-0">
                  <Image
                    src="/images/stage3/s3-17-family.jpg"
                    alt="Parents and families supporting a young player's journey"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,13,17,0.12) 0%, rgba(11,13,17,0.45) 60%, #0b0d11 100%)',
                  }}
                />
                <div className="absolute top-5 left-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff5500] text-white shadow-[0_0_20px_rgba(255,85,0,0.4)]">
                    <HeartHandshake className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <div className="p-7 sm:p-9 space-y-4 flex-1">
                <div className="h-[2px] w-12 group-hover:w-24 rounded-full bg-[#ff5500] transition-all duration-500" />
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#ccff00]">
                  THE FAMILY IS PART OF THE JOURNEY
                </h3>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                  We also believe the family is an important part of a young player’s journey.
                  Parents need education and guidance just as players do — particularly when it
                  comes to development, education, professional opportunities and important career
                  decisions.
                </p>
              </div>
            </div>
          </div>

          {/* 4-PART CONNECTED CLOSING MANIFESTO (Inside Warm Cream Section) */}
          <div className="com-manifesto-wrap relative pt-6">
            <div
              className="hidden lg:block pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-black/10 overflow-hidden z-0"
              aria-hidden="true"
            >
              <div className="com-manifesto-beam h-full w-full origin-left bg-gradient-to-r from-[#65a30d] via-[#ff5500] to-[#65a30d]" />
            </div>

            <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {COMMUNITY_PILLARS.map((m) => {
                const styles =
                  m.theme === 'dark'
                    ? 'bg-[#090b10] text-white border-[#090b10] shadow-[0_14px_35px_rgba(15,23,42,0.18)]'
                    : m.theme === 'orange'
                      ? 'bg-[#ff5500] text-white border-[#ff5500] shadow-[0_14px_35px_rgba(255,85,0,0.28)]'
                      : m.theme === 'lime'
                        ? 'bg-[#65a30d] text-white border-[#65a30d] shadow-[0_14px_35px_rgba(101,163,13,0.28)]'
                        : 'bg-white text-[#000000] border-black/15 shadow-[0_14px_35px_rgba(15,23,42,0.08)]';
                const subStyle = m.theme === 'light' ? 'text-[#ff5500]' : 'text-white/80';

                return (
                  <div
                    key={m.text}
                    className={`com-manifesto-tile rounded-2xl border p-6 sm:p-7 text-center space-y-1.5 transition-transform duration-300 hover:-translate-y-1.5 ${styles}`}
                  >
                    <p
                      className={`font-display font-bold uppercase text-[11px] tracking-[0.22em] ${subStyle}`}
                    >
                      {m.sub}
                    </p>
                    <p className="font-display font-bold uppercase text-2xl sm:text-[26px] leading-tight">
                      {m.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenEnquiry={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

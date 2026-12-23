'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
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

gsap.registerPlugin(ScrollTrigger);

type NetworkCategory = 'all' | 'coaching' | 'science' | 'guidance' | 'ecosystem';

interface CommunityRole {
  label: string;
  short: string;
  category: Exclude<NetworkCategory, 'all'>;
  groupLabel: string;
  accent: 'orange' | 'green';
  icon: React.ComponentType<{ className?: string }>;
  ring: 'inner' | 'outer';
  angle: number; // degrees for orbital hub positioning
}

const NETWORK_FILTERS: { key: NetworkCategory; label: string }[] = [
  { key: 'all', label: 'ALL CONNECTIONS' },
  { key: 'coaching', label: 'COACHING & PROS' },
  { key: 'science', label: 'SPORTS SCIENCE' },
  { key: 'guidance', label: 'MIND & EDUCATION' },
  { key: 'ecosystem', label: 'CLUBS & FAMILY' },
];

const COMMUNITY_ROLES: CommunityRole[] = [
  // Inner Ring (6 core daily support roles)
  {
    label: 'Football coaches',
    short: 'Football Coaches',
    category: 'coaching',
    groupLabel: 'Coaching',
    accent: 'orange',
    icon: Trophy,
    ring: 'inner',
    angle: 270,
  },
  {
    label: 'Strength & conditioning specialists',
    short: 'S&C Specialists',
    category: 'science',
    groupLabel: 'Performance',
    accent: 'green',
    icon: Activity,
    ring: 'inner',
    angle: 330,
  },
  {
    label: 'Sports nutritionists',
    short: 'Nutritionists',
    category: 'science',
    groupLabel: 'Performance',
    accent: 'orange',
    icon: Utensils,
    ring: 'inner',
    angle: 30,
  },
  {
    label: 'Mental-performance professionals',
    short: 'Mental Performance',
    category: 'guidance',
    groupLabel: 'Mindset',
    accent: 'green',
    icon: Brain,
    ring: 'inner',
    angle: 90,
  },
  {
    label: 'Academic educators',
    short: 'Educators',
    category: 'guidance',
    groupLabel: 'Education',
    accent: 'orange',
    icon: GraduationCap,
    ring: 'inner',
    angle: 150,
  },
  {
    label: 'Parents and families',
    short: 'Parents & Families',
    category: 'ecosystem',
    groupLabel: 'Support',
    accent: 'green',
    icon: HeartHandshake,
    ring: 'inner',
    angle: 210,
  },

  // Outer Ring (8 extended ecosystem roles)
  {
    label: 'Professional footballers',
    short: 'Pro Footballers',
    category: 'coaching',
    groupLabel: 'Pro Game',
    accent: 'green',
    icon: Award,
    ring: 'outer',
    angle: 247.5,
  },
  {
    label: 'Experienced coaches',
    short: 'Experienced Coaches',
    category: 'coaching',
    groupLabel: 'Coaching',
    accent: 'orange',
    icon: UserCheck,
    ring: 'outer',
    angle: 292.5,
  },
  {
    label: 'Physiotherapists',
    short: 'Physiotherapists',
    category: 'science',
    groupLabel: 'Recovery',
    accent: 'orange',
    icon: Stethoscope,
    ring: 'outer',
    angle: 337.5,
  },
  {
    label: 'Sports scientists',
    short: 'Sports Scientists',
    category: 'science',
    groupLabel: 'Science',
    accent: 'green',
    icon: FlaskConical,
    ring: 'outer',
    angle: 22.5,
  },
  {
    label: 'Mentors',
    short: 'Mentors',
    category: 'guidance',
    groupLabel: 'Guidance',
    accent: 'orange',
    icon: Compass,
    ring: 'outer',
    angle: 67.5,
  },
  {
    label: 'Scouts and football professionals',
    short: 'Scouts & Pros',
    category: 'ecosystem',
    groupLabel: 'Pathway',
    accent: 'green',
    icon: Search,
    ring: 'outer',
    angle: 112.5,
  },
  {
    label: 'Clubs and football organizations',
    short: 'Clubs & Orgs',
    category: 'ecosystem',
    groupLabel: 'Pro Game',
    accent: 'orange',
    icon: Building2,
    ring: 'outer',
    angle: 157.5,
  },
  {
    label: 'Fellow Brisk athletes',
    short: 'Brisk Athletes',
    category: 'ecosystem',
    groupLabel: 'Teammates',
    accent: 'green',
    icon: Users,
    ring: 'outer',
    angle: 202.5,
  },
];

// Preserves original display ordering in the card deck (so Fellow Brisk athletes & Parents and families are the last two centered cards)
const ORDERED_COMMUNITY_ROLES: CommunityRole[] = [
  'Football coaches',
  'Professional footballers',
  'Experienced coaches',
  'Strength & conditioning specialists',
  'Sports nutritionists',
  'Physiotherapists',
  'Sports scientists',
  'Mental-performance professionals',
  'Academic educators',
  'Mentors',
  'Scouts and football professionals',
  'Clubs and football organizations',
  'Fellow Brisk athletes',
  'Parents and families',
].map((label) => COMMUNITY_ROLES.find((r) => r.label === label)!);

const COMMUNITY_PILLARS = [
  { text: 'ONE PLAYER.', sub: 'At the center', theme: 'light' as const },
  { text: 'ONE FAMILY.', sub: 'Guided & aligned', theme: 'dark' as const },
  { text: 'ONE COMMUNITY.', sub: 'United expertise', theme: 'orange' as const },
  { text: 'ONE PATHWAY.', sub: 'Built to progress', theme: 'lime' as const },
];

/**
 * Live ambient constellation canvas showing interconnected community nodes
 * pulsing energy inward toward a central player hub.
 */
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

    let animId = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const dist = i % 2 === 0 ? 0.24 : 0.42;
      return {
        angle,
        dist,
        speed: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 3) * 0.00004),
        phase: i * 0.9,
        orange: i % 2 === 0,
      };
    });

    const isLight = theme === 'light';
    const linkColor = isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(204, 255, 0, 0.12)';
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
        const ry = h * n.dist * 0.95;
        return {
          x: cx + Math.cos(a) * rx + Math.sin(time * 0.001 + n.phase) * 10,
          y: cy + Math.sin(a) * ry + Math.cos(time * 0.0012 + n.phase) * 10,
          orange: n.orange,
          phase: n.phase,
        };
      });

      // Connecting mesh lines between neighboring nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        ctx.strokeStyle = linkColor;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Subtle radial line to center hub
        if (i % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(cx, cy);
          ctx.stroke();
        }
      }

      // Draw glowing nodes & travelling signal dots toward the center
      pts.forEach((pt, idx) => {
        const col = pt.orange ? pulseOrange : pulseGreen;
        ctx.fillStyle = col;
        ctx.globalAlpha = isLight ? 0.45 : 0.6;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.8, 0, Math.PI * 2);
        ctx.fill();

        if (idx % 3 === 0) {
          const t = ((time * 0.00038 + pt.phase) % 1 + 1) % 1;
          const sx = pt.x + (cx - pt.x) * t;
          const sy = pt.y + (cy - pt.y) * t;
          ctx.globalAlpha = (1 - t) * (isLight ? 0.55 : 0.85);
          ctx.shadowColor = col;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(sx, sy, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Center soft ring pulse
      ctx.globalAlpha = isLight ? 0.14 : 0.18;
      ctx.strokeStyle = pulseGreen;
      ctx.lineWidth = 1.5;
      const pulseR = minDim * (0.09 + ((Math.sin(time * 0.0018) + 1) * 0.5) * 0.06);
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${opacityClass}`}
      aria-hidden="true"
    />
  );
}

/**
 * Interactive 2-ring Orbital Constellation showing all 14 community roles
 * connected dynamically around THE PLAYER.
 */
function CommunityOrbitalHub({
  activeCategory,
  hoveredRole,
  onHoverRole,
}: {
  activeCategory: NetworkCategory;
  hoveredRole: string | null;
  onHoverRole: (label: string | null) => void;
}) {
  // Normalized SVG / percentage coordinates for the 1000 x 620 canvas
  const W = 1000;
  const H = 620;
  const CX = W / 2;
  const CY = H / 2;
  const innerRx = 225;
  const innerRy = 148;
  const outerRx = 415;
  const outerRy = 252;

  const positioned = useMemo(
    () =>
      COMMUNITY_ROLES.map((role) => {
        const rad = (role.angle * Math.PI) / 180;
        const rx = role.ring === 'inner' ? innerRx : outerRx;
        const ry = role.ring === 'inner' ? innerRy : outerRy;
        const x = CX + Math.cos(rad) * rx;
        const y = CY + Math.sin(rad) * ry;
        return { ...role, x, y, xPct: (x / W) * 100, yPct: (y / H) * 100 };
      }),
    []
  );

  const isRoleActive = (role: CommunityRole) => {
    if (hoveredRole) return hoveredRole === role.label;
    if (activeCategory === 'all') return true;
    return role.category === activeCategory;
  };

  return (
    <div className="com-orbital-wrap hidden lg:block relative w-full max-w-[1080px] mx-auto aspect-[1000/620] rounded-[36px] bg-[#090b10] border border-white/10 shadow-[0_28px_80px_rgba(0,0,0,0.22)] overflow-hidden">
      {/* Subtle Floodlights & Radial Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full blur-[90px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(204,255,0,0.16) 0%, rgba(255,85,0,0.12) 48%, transparent 78%)',
          }}
        />
      </div>

      {/* Concentric Orbit Rings & Dynamic Connection Beams */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {/* Outer Orbit Guide */}
        <ellipse
          cx={CX}
          cy={CY}
          rx={outerRx}
          ry={outerRy}
          fill="none"
          stroke="rgba(255,255,255,0.11)"
          strokeWidth="1.5"
          strokeDasharray="6 10"
          className="com-orbit-dash"
        />
        {/* Inner Orbit Guide */}
        <ellipse
          cx={CX}
          cy={CY}
          rx={innerRx}
          ry={innerRy}
          fill="none"
          stroke="rgba(204,255,0,0.24)"
          strokeWidth="1.5"
          strokeDasharray="5 8"
          className="com-orbit-dash-reverse"
        />

        {/* Dynamic Radial Spoke Lines to THE PLAYER */}
        {positioned.map((role) => {
          const active = isRoleActive(role);
          const stroke = role.accent === 'orange' ? '#ff5500' : '#ccff00';
          return (
            <line
              key={role.label}
              x1={CX}
              y1={CY}
              x2={role.x}
              y2={role.y}
              stroke={active ? stroke : 'rgba(255,255,255,0.08)'}
              strokeWidth={hoveredRole === role.label ? 2.6 : active ? 1.5 : 1}
              strokeDasharray={active ? '5 6' : '3 9'}
              opacity={hoveredRole === role.label ? 1 : active ? 0.65 : 0.28}
              className={active ? 'com-spoke-flow transition-all duration-300' : 'transition-all duration-300'}
            />
          );
        })}
      </svg>

      {/* Center Hub: THE PLAYER */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          {/* Expanding Pulse Rings */}
          <span
            className="absolute w-36 h-36 rounded-full border border-[#ccff00]/35 animate-ping"
            style={{ animationDuration: '3.2s' }}
            aria-hidden="true"
          />
          <span
            className="absolute w-44 h-44 rounded-full border border-[#ff5500]/25 animate-[spin_22s_linear_infinite] border-dashed"
            aria-hidden="true"
          />
          {/* Core Sphere */}
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#161e12] via-[#0c0e13] to-[#1f100a] border-2 border-[#ccff00]/75 shadow-[0_0_50px_rgba(204,255,0,0.32),inset_0_0_24px_rgba(255,85,0,0.22)] flex flex-col items-center justify-center text-center p-2">
            <div className="relative w-9 h-9 rounded-full overflow-hidden mb-1 border border-[#ccff00]/60 shadow-[0_0_12px_rgba(204,255,0,0.4)]">
              <Image
                src="/images/brisk-modern-ball.jpg"
                alt=""
                fill
                sizes="36px"
                className="object-cover scale-[1.15] animate-[spin_14s_linear_infinite]"
              />
            </div>
            <span className="font-display font-bold uppercase text-base tracking-[0.1em] text-[#ccff00] leading-none">
              THE
            </span>
            <span className="font-display font-bold uppercase text-xl tracking-[0.06em] text-white leading-tight">
              PLAYER
            </span>
          </div>
        </div>
      </div>

      {/* 14 Interactive Orbital Role Nodes */}
      {positioned.map((role) => {
        const Icon = role.icon;
        const active = isRoleActive(role);
        const hovered = hoveredRole === role.label;
        const isOrange = role.accent === 'orange';

        return (
          <button
            key={role.label}
            type="button"
            onMouseEnter={() => onHoverRole(role.label)}
            onMouseLeave={() => onHoverRole(null)}
            onFocus={() => onHoverRole(role.label)}
            onBlur={() => onHoverRole(null)}
            style={{ left: `${role.xPct}%`, top: `${role.yPct}%` }}
            className={`com-orbital-node absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 backdrop-blur-md transition-all duration-300 cursor-pointer whitespace-nowrap ${
              hovered
                ? isOrange
                  ? 'scale-110 z-30 bg-[#ff5500] border-white text-white shadow-[0_0_30px_rgba(255,85,0,0.7)]'
                  : 'scale-110 z-30 bg-[#ccff00] border-white text-black shadow-[0_0_30px_rgba(204,255,0,0.7)]'
                : active
                  ? isOrange
                    ? 'bg-[#120e0c]/90 border-[#ff5500]/55 text-white hover:border-[#ff5500] shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                    : 'bg-[#0e130c]/90 border-[#ccff00]/55 text-white hover:border-[#ccff00] shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                  : 'opacity-30 scale-95 bg-black/60 border-white/10 text-slate-400'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full shrink-0 ${
                hovered
                  ? isOrange
                    ? 'bg-white'
                    : 'bg-black'
                  : isOrange
                    ? 'bg-[#ff5500] shadow-[0_0_8px_#ff5500]'
                    : 'bg-[#ccff00] shadow-[0_0_8px_#ccff00]'
              }`}
            />
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="font-display font-bold uppercase text-xs tracking-wider">
              {role.short}
            </span>
          </button>
        );
      })}

      {/* Bottom Corner Micro-Hint */}
      <div className="pointer-events-none absolute bottom-4 inset-x-0 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/10 px-4 py-1 text-[11px] font-display font-bold uppercase tracking-[0.2em] text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ccff00] animate-pulse" />
          Hover any role or filter above to trace the connection
        </span>
      </div>
    </div>
  );
}

function RoleCard({
  role,
  highlighted,
  dimmed,
  onHoverRole,
}: {
  role: CommunityRole;
  highlighted: boolean;
  dimmed: boolean;
  onHoverRole: (label: string | null) => void;
}) {
  const Icon = role.icon;
  const isOrange = role.accent === 'orange';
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
      onMouseEnter={() => onHoverRole(role.label)}
      onMouseLeave={() => {
        onHoverRole(null);
        setSpot((s) => ({ ...s, active: false }));
      }}
      onMouseMove={handleMouseMove}
      className={`com-role group relative overflow-hidden w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)] xl:w-[calc(25%-0.75rem)] rounded-2xl border p-4 sm:p-5 flex items-center gap-3.5 transition-all duration-300 ${
        highlighted
          ? isOrange
            ? 'bg-[#0b0d11] text-white border-[#ff5500] -translate-y-1.5 scale-[1.02] shadow-[0_18px_40px_rgba(255,85,0,0.22)]'
            : 'bg-[#0b0d11] text-white border-[#65a30d] -translate-y-1.5 scale-[1.02] shadow-[0_18px_40px_rgba(101,163,13,0.22)]'
          : dimmed
            ? 'bg-white/60 text-slate-400 border-black/5 opacity-45 scale-[0.98]'
            : 'bg-white text-[#000000] border-black/10 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:-translate-y-1.5 hover:bg-[#0b0d11] hover:text-white hover:shadow-[0_18px_40px_rgba(15,23,42,0.18)]'
      } ${!highlighted && !dimmed ? (isOrange ? 'hover:border-[#ff5500]' : 'hover:border-[#65a30d]') : ''}`}
    >
      {/* Subtle Spotlight Overlay on Hover */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active || highlighted ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, ${
            isOrange ? 'rgba(255,85,0,0.18)' : 'rgba(204,255,0,0.16)'
          }, transparent 72%)`,
        }}
        aria-hidden="true"
      />

      {/* Glowing Top Bar Reveal */}
      <span
        className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left transition-transform duration-300 ${
          highlighted ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        } ${isOrange ? 'bg-[#ff5500]' : 'bg-[#65a30d]'}`}
        aria-hidden="true"
      />

      {/* Glowing Dot + Icon Badge (No Numbering) */}
      <div className="relative z-10 flex items-center gap-2.5 shrink-0">
        <span
          className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125 ${
            isOrange
              ? 'bg-[#ff5500] shadow-[0_0_10px_rgba(255,85,0,0.75)]'
              : 'bg-[#65a30d] shadow-[0_0_10px_rgba(101,163,13,0.75)]'
          }`}
        />
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${
            highlighted
              ? isOrange
                ? 'bg-[#ff5500]/20 border-[#ff5500]/60 text-[#ff5500]'
                : 'bg-[#ccff00]/18 border-[#ccff00]/60 text-[#ccff00]'
              : isOrange
                ? 'bg-[#ff5500]/10 border-[#ff5500]/25 text-[#ff5500] group-hover:bg-[#ff5500]/20 group-hover:border-[#ff5500]/60'
                : 'bg-[#65a30d]/10 border-[#65a30d]/25 text-[#65a30d] group-hover:bg-[#ccff00]/18 group-hover:border-[#ccff00]/60 group-hover:text-[#ccff00]'
          }`}
        >
          <Icon className="w-[18px] h-[18px]" />
        </span>
      </div>

      <div className="relative z-10 min-w-0">
        <p
          className={`font-display font-bold uppercase text-[10px] tracking-[0.2em] mb-0.5 transition-colors ${
            highlighted
              ? isOrange
                ? 'text-[#ff5500]'
                : 'text-[#ccff00]'
              : isOrange
                ? 'text-[#ff5500]/80 group-hover:text-[#ff5500]'
                : 'text-[#65a30d] group-hover:text-[#ccff00]'
          }`}
        >
          {role.groupLabel}
        </p>
        <p className="font-display font-bold uppercase text-sm sm:text-[15px] leading-tight">
          {role.label}
        </p>
      </div>
    </div>
  );
}

export default function CommunityPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<NetworkCategory>('all');
  const [hoveredRole, setHoveredRole] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero Entrance (transform-only so nothing gets stuck invisible)
      gsap.from('.com-hero', {
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Sweeping Night Stadium Light Trails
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

      // Continuous Train-Style Ticker Strip
      gsap.to('.com-marquee-track', {
        xPercent: -50,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });

      // Orbit Dashed Ring & Spoke Energy Flow
      gsap.to('.com-orbit-dash', {
        strokeDashoffset: -220,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.com-orbit-dash-reverse', {
        strokeDashoffset: 200,
        duration: 14,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.com-spoke-flow', {
        strokeDashoffset: -110,
        duration: 6,
        repeat: -1,
        ease: 'none',
      });

      // Scroll-Spinning Flanking Modern Footballs
      gsap.utils.toArray<HTMLElement>('.com-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -80 : 80,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });

      // Orbital Hub Entrance
      gsap.from('.com-orbital-wrap', {
        y: 36,
        scale: 0.96,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.com-orbital-wrap',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.com-orbital-node', {
        scale: 0.8,
        y: 12,
        duration: 0.55,
        stagger: { amount: 0.6, from: 'center' },
        ease: 'back.out(1.6)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.com-orbital-wrap',
          start: 'top 82%',
          once: true,
        },
      });

      // Staggered 14-Role Card Deck Entrance (no opacity:0 trap)
      gsap.from('.com-role', {
        y: 26,
        scale: 0.96,
        duration: 0.55,
        stagger: { amount: 0.55, from: 'center' },
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.com-roles-grid',
          start: 'top 88%',
          once: true,
        },
      });

      // Cinematic Split Cards Alternating Entrance + Image Parallax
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
              scrub: 0.7,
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
            scrub: 0.6,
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
        <StadiumBackground />
        <StadiumLighting />
        <LightTrails />
        <CommunityConstellationCanvas theme="dark" opacityClass="opacity-55" />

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

          <p className="com-hero max-w-3xl mx-auto text-base sm:text-xl text-slate-200 leading-relaxed">
            Developing a footballer should never be the responsibility of one coach alone. It takes
            a community.
          </p>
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
      {/* OBJECTIVE SPOTLIGHT BANNER (WITH HUDDLE PHOTO & LIVE CONSTELLATION) */}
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
                src="/images/people/people-huddle.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-25 group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(11,13,18,0.68) 0%, rgba(11,13,18,0.88) 70%, rgba(11,13,18,0.96) 100%)',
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

        {/* Smooth Gradient Blend into Warm Cream Network Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* ================================================================= */}
      {/* THE NETWORK — ORBITAL CONSTELLATION HUB + INTERACTIVE CARD DECK   */}
      {/* ================================================================= */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden">
        {/* Precision Dot-Matrix Drafting Grid + Light Constellation Mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.12) 1.1px, transparent 1.1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            className="absolute -top-28 right-1/4 w-[620px] h-[420px] rounded-full blur-[120px]"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.12) 0%, transparent 72%)',
            }}
          />
          <div
            className="absolute bottom-32 left-1/4 w-[620px] h-[420px] rounded-full blur-[120px]"
            style={{
              background: 'radial-gradient(circle, rgba(101,163,13,0.13) 0%, transparent 72%)',
            }}
          />
          <CommunityConstellationCanvas theme="light" opacityClass="opacity-65" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-14">
          {/* Header */}
          <div className="text-center space-y-5">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.4)]">
              THE NETWORK
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000]">
              OUR COMMUNITY CAN{' '}
              <span className="text-[#ff5500]">CONNECT PLAYERS WITH</span>
            </h2>

            {/* Interactive Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              {NETWORK_FILTERS.map((filter) => {
                const isActive = activeCategory === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setActiveCategory(filter.key)}
                    className={`rounded-full px-5 py-2 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#090b10] border-[#090b10] text-[#ccff00] shadow-[0_8px_24px_rgba(15,23,42,0.22)] scale-[1.03]'
                        : 'bg-white/85 border-black/15 text-slate-800 hover:border-[#ff5500] hover:text-[#ff5500]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 2-Ring Orbital Constellation Hub (Desktop) */}
          <CommunityOrbitalHub
            activeCategory={activeCategory}
            hoveredRole={hoveredRole}
            onHoverRole={setHoveredRole}
          />

          {/* Centered Animated 14-Role Card Deck (Synced with Orbital Hub) */}
          <div className="com-roles-grid flex flex-wrap justify-center gap-4">
            {ORDERED_COMMUNITY_ROLES.map((role) => {
              const matchesFilter =
                activeCategory === 'all' || role.category === activeCategory;
              const isHovered = hoveredRole === role.label;
              const dimmed =
                (hoveredRole !== null && !isHovered) ||
                (hoveredRole === null && activeCategory !== 'all' && !matchesFilter);
              const highlighted = isHovered || (activeCategory !== 'all' && matchesFilter);

              return (
                <RoleCard
                  key={role.label}
                  role={role}
                  highlighted={highlighted}
                  dimmed={dimmed}
                  onHoverRole={setHoveredRole}
                />
              );
            })}
          </div>

          {/* CINEMATIC PHOTOGRAPHIC SPLIT: LEARN & FAMILY */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 pt-6">
            {/* Left Card: Learn, Challenge & Grow */}
            <div className="com-split-card group relative overflow-hidden rounded-[32px] bg-[#0b0d11] text-white border border-black/15 hover:border-[#65a30d] shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col transition-colors duration-300">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <div className="com-parallax-img absolute -inset-y-5 inset-x-0">
                  <Image
                    src="/images/people/pro-demo-action.jpg"
                    alt="Young players training with experienced professionals"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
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
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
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
            {/* Scroll-Drawn Horizontal Connecting Beam */}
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
                const subStyle =
                  m.theme === 'light' ? 'text-[#ff5500]' : 'text-white/80';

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

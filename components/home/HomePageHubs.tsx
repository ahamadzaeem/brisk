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
  Briefcase,
  CheckCircle2,
  Compass,
  Crosshair,
  Globe2,
  HeartHandshake,
  Play,
  Sparkles,
  Target,
  Trophy,
  Users,
} from 'lucide-react';
import { LightTrails } from '@/components/home/about/LightTrails';
import { SectionDivider } from '@/components/shared/SectionDivider';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';
import { WORLD_BORDER_LINES, WORLD_COUNTRY_DOTS } from '@/data/worldGlobeData';

gsap.registerPlugin(ScrollTrigger);

/* ========================================================================= */
/* DATA                                                                      */
/* ========================================================================= */

const PATHWAY_STAGES = [
  {
    badge: 'STAGE 01 — DEVELOP',
    accent: 'orange' as const,
    title: 'BRISK ONLINE PLAYER DEVELOPMENT',
    subtitle: 'WHERE POTENTIAL BECOMES DEVELOPMENT',
    desc: 'A 12-step personalized online development programme combining pro-demonstrated drill videos, video analysis, sports nutrition, S&C and pro mentorship.',
    chain: ['ASSESSMENT', 'PLAN', 'TRAINING', 'PROGRESS'],
    image: '/images/stages/stage-1-online.jpg',
    href: '/journey#stage-1',
  },
  {
    badge: 'STAGE 02 — PREPARE',
    accent: 'lime' as const,
    title: 'BRISK RESIDENTIAL DEVELOPMENT CENTER',
    subtitle: 'WHERE FOOTBALL MEETS EDUCATION & LIFE',
    desc: 'An immersive 18-pillar residential environment uniting daily professional football training, regular academic schooling, sports science and recovery.',
    chain: ['FOOTBALL', 'EDUCATION', 'SCIENCE', 'EXPOSURE'],
    image: '/images/stages/stage-2-residential.jpg',
    href: '/journey#stage-2',
  },
  {
    badge: 'STAGE 03 — LAUNCH & ADVANCE',
    accent: 'orange' as const,
    title: 'BRISK PROFESSIONAL PATHWAY',
    subtitle: 'FROM DEVELOPMENT TO THE PROFESSIONAL GAME',
    desc: 'Readiness assessment, Brisk-exclusive scouting showcases, domestic and international club trials, representation and long-term career progression.',
    chain: ['READINESS', 'TRIALS', 'PRO CLUB', 'CAREER'],
    image: '/images/stages/stage-3-pathway.jpg',
    href: '/journey#stage-3',
  },
];

const DNA_BRIDGE_STEPS = [
  { label: 'POTENTIAL', style: 'bg-[#65a30d] text-white border-[#65a30d]' },
  { label: 'DEVELOPMENT', style: 'bg-[#0b0e13] text-[#ccff00] border-black/15' },
  { label: 'PROFESSIONAL READINESS', style: 'bg-[#0b0e13] text-white border-black/15' },
  { label: 'OPPORTUNITY', style: 'bg-[#0b0e13] text-[#ff5500] border-black/15' },
  { label: 'CAREER PROGRESSION', style: 'bg-[#ff5500] text-white border-[#ff5500]' },
];

const DNA_PILLARS = [
  {
    tag: 'OUR FOUNDATION',
    title: 'IDENTIFY, DEVELOP & ADVANCE POTENTIAL',
    desc: 'Creating a structured scientific pathway that finds promising football talent across India and prepares complete, resilient footballers.',
    accent: 'lime' as const,
  },
  {
    tag: 'OUR FUTURE',
    title: 'COMPETING WITH THE WORLD’S BEST',
    desc: 'Building a globally connected ecosystem developing Indian footballers for top international leagues — and ultimately the FIFA World Cup.',
    accent: 'orange' as const,
  },
  {
    tag: 'OUR STANDARD',
    title: 'PRINCIPLES THAT GUIDE EVERY SESSION',
    desc: 'Potential, Excellence, Science, Individual Development, Football Intelligence, Discipline, Education, Resilience, Integrity & Long-Term Growth.',
    accent: 'lime' as const,
  },
];

const IMPACT_BENCHMARKS = [
  'How many players genuinely improve — technically, tactically, physically and mentally.',
  'How many promising footballers are identified across India who might otherwise be overlooked.',
  'How many continue their academic education while preparing for professional environments.',
  'How many earn legitimate opportunities to enter and progress in professional football.',
];

const IMPACT_DRIVERS = [
  'DISCOVERY',
  'ELEVATION',
  'READINESS',
  'ACCESS',
  'PROGRESSION',
  'LEGACY',
];

const GLOBAL_HIGHLIGHTS = [
  { tag: 'ENVIRONMENT', title: 'International Training Environments', accent: 'lime' as const },
  { tag: 'SHOWCASE', title: 'Club Showcases & Professional Trials', accent: 'orange' as const },
  { tag: 'COMPETITION', title: 'High-Level Camps & Competitions', accent: 'lime' as const },
  { tag: 'PATHWAY', title: 'International Networks & Career Progression', accent: 'orange' as const },
];

const GLOBAL_ROUTE = [
  'LOCAL GROUND',
  'PATHWAY',
  'RESIDENTIAL',
  'CLUB TRIAL',
  'GLOBAL STAGE',
  'INDIA',
];

const COMMUNITY_PILLARS = [
  {
    icon: Trophy,
    tag: 'ON THE PITCH',
    title: 'Coaches & Pro Footballers',
    desc: 'Experienced coaches, technical specialists and professional footballers guiding daily execution.',
    accent: 'orange' as const,
  },
  {
    icon: Activity,
    tag: 'PERFORMANCE',
    title: 'Sports Science & Recovery',
    desc: 'S&C specialists, sports nutritionists, physiotherapists and sports scientists optimizing growth.',
    accent: 'lime' as const,
  },
  {
    icon: Brain,
    tag: 'MIND & ACADEMICS',
    title: 'Educators & Mental Performance',
    desc: 'Academic educators, mentors and mental-performance specialists developing student and athlete together.',
    accent: 'orange' as const,
  },
  {
    icon: HeartHandshake,
    tag: 'SUPPORT NETWORK',
    title: 'Families, Teammates & Clubs',
    desc: 'Parents, fellow Brisk athletes, scouts and clubs united around every career milestone.',
    accent: 'lime' as const,
  },
];

const PRO_PLAYERS = [
  {
    id: 'player-1',
    name: 'Salahuddin Adnan',
    badge: 'ISL Player',
    position: 'Forward',
    image: '/images/players/brisk-player-1.jpg',
  },
  {
    id: 'player-2',
    name: 'Vishnu',
    badge: 'Indian International Player',
    position: 'Forward',
    image: '/images/players/brisk-player-2.jpg',
  },
  {
    id: 'player-3',
    name: 'Abdul Rabeeh',
    badge: 'Indian International Player',
    position: 'Winger',
    image: '/images/players/brisk-player-3.jpg',
  },
  {
    id: 'player-4',
    name: 'Noufal',
    badge: 'Indian International Player',
    position: 'Winger',
    image: '/images/players/brisk-player-4.jpg',
  },
  {
    id: 'player-5',
    name: 'Sanan',
    badge: 'Indian International Player',
    position: 'Winger',
    image: '/images/players/brisk-player-5.jpg',
  },
];

const DRILL_STEPS = [
  'Watch it.',
  'Understand it.',
  'Practise it.',
  'Repeat it.',
  'Improve it.',
];

const PEOPLE_DOMAINS = [
  { label: 'Playing', icon: Trophy, accent: 'lime' as const },
  { label: 'Coaching', icon: Award, accent: 'orange' as const },
  { label: 'Technical', icon: Crosshair, accent: 'lime' as const },
  { label: 'Performance', icon: Activity, accent: 'orange' as const },
  { label: 'Management', icon: Briefcase, accent: 'lime' as const },
];

const TESTIMONIAL_CARDS = [
  {
    id: 'BRISK-01-ONL',
    stage: 'STAGE 01 · DEVELOP',
    role: 'Attacking Midfielder',
    quote:
      'Seeing real professional players demonstrate every drill changed how I train on my own — my first touch, body shape and confidence improved within weeks.',
    accent: 'lime' as const,
  },
  {
    id: 'BRISK-02-RES',
    stage: 'STAGE 02 · PREPARE',
    role: 'Center Back',
    quote:
      'Balancing daily football sessions, strength work, nutrition and academics in one structured system taught me what living like a professional actually takes.',
    accent: 'orange' as const,
  },
  {
    id: 'BRISK-03-PAR',
    stage: 'PARENT PERSPECTIVE',
    role: 'Brisk Family',
    quote:
      'For the first time we have complete clarity on our son’s football progress without sacrificing his education — every step of the pathway is transparent.',
    accent: 'lime' as const,
  },
  {
    id: 'BRISK-04-PRO',
    stage: 'STAGE 03 · PATHWAY',
    role: 'Wide Forward',
    quote:
      'From video corrections to match intelligence and trial readiness, Brisk prepared me for the speed and intensity of higher-level club environments.',
    accent: 'orange' as const,
  },
];

/* ========================================================================= */
/* SIGNATURE LIVE FOOTBALL CANVASES (60FPS, OFF-SCREEN AUTO-PAUSED)          */
/* ========================================================================= */

function HubPitchCanvas({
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

    const formation = [
      { x: 0.08, y: 0.5 },
      { x: 0.23, y: 0.2 },
      { x: 0.21, y: 0.4 },
      { x: 0.21, y: 0.6 },
      { x: 0.23, y: 0.8 },
      { x: 0.48, y: 0.28 },
      { x: 0.44, y: 0.5 },
      { x: 0.48, y: 0.72 },
      { x: 0.76, y: 0.24 },
      { x: 0.83, y: 0.5 },
      { x: 0.76, y: 0.76 },
    ].map((p, i) => ({ ...p, phase: i * 0.72 }));

    const passSequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 1, 5, 9];
    let passIdx = 0;
    let progress = 0;

    const isLight = theme === 'light';
    const pitchLine = isLight ? 'rgba(101, 163, 13, 0.16)' : 'rgba(204, 255, 0, 0.075)';
    const secondaryLine = isLight ? 'rgba(15, 23, 42, 0.07)' : 'rgba(255, 255, 255, 0.06)';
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

      const angle = (time * 0.001) % (Math.PI * 2);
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

      pts.forEach((pt, idx) => {
        const isKey = idx === 0 || idx === 6 || idx === 9;
        ctx.fillStyle = isKey ? 'rgba(255, 85, 0, 0.45)' : nodePrimary;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isKey ? 'rgba(255, 85, 0, 0.65)' : ringPrimary;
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

function HubGlobalArcsCanvas() {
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

    const DEG = Math.PI / 180;
    // Precompute radians for fast 60fps projection of real Natural Earth countries
    const landDots = WORLD_COUNTRY_DOTS.map(([lat, lon, isIndia]) => ({
      lat: lat * DEG,
      lon: lon * DEG,
      cosLat: Math.cos(lat * DEG),
      sinLat: Math.sin(lat * DEG),
      isIndia,
    }));

    const borderPolys = WORLD_BORDER_LINES.map((flat) => {
      const arr: { cosLat: number; sinLat: number; lon: number }[] = [];
      for (let i = 0; i < flat.length; i += 2) {
        const lat = flat[i] * DEG;
        const lon = flat[i + 1] * DEG;
        arr.push({ cosLat: Math.cos(lat), sinLat: Math.sin(lat), lon });
      }
      return arr;
    });

    // Tilt slightly toward Northern Hemisphere so India, Europe & Asia read clearly
    const tilt = 20 * DEG;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const r = Math.min(w, h) * 0.43;

      // Start centered near India (~78 deg E) and rotate steadily
      const centerLon = (78 + (time * 0.008)) * DEG;

      // 3D Rotating Dotted World Globe (75% transparent = 0.25 alpha)
      ctx.save();
      ctx.globalAlpha = 0.25;

      // Outer globe silhouette rim
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle latitude / longitude graticule lines for true globe depth
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 0.75;
      for (const latDeg of [-30, 0, 30, 60]) {
        const latR = latDeg * DEG;
        const cL = Math.cos(latR);
        const sL = Math.sin(latR);
        ctx.beginPath();
        let started = false;
        for (let lonDeg = -180; lonDeg <= 180; lonDeg += 8) {
          const dLon = lonDeg * DEG - centerLon;
          const x = cL * Math.sin(dLon);
          const y = -sL;
          const z = cL * Math.cos(dLon);
          const y2 = y * cosTilt + z * sinTilt;
          const z2 = -y * sinTilt + z * cosTilt;
          if (z2 > 0) {
            const px = cx + x * r;
            const py = cy + y2 * r;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Real Natural Earth Country Borders & Coastlines (Front Hemisphere)
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.62)';
      ctx.lineWidth = 1;
      for (let i = 0; i < borderPolys.length; i++) {
        const poly = borderPolys[i];
        ctx.beginPath();
        let started = false;
        for (let j = 0; j < poly.length; j++) {
          const p = poly[j];
          const dLon = p.lon - centerLon;
          const x = p.cosLat * Math.sin(dLon);
          const y = -p.sinLat;
          const z = p.cosLat * Math.cos(dLon);
          const y2 = y * cosTilt + z * sinTilt;
          const z2 = -y * sinTilt + z * cosTilt;
          if (z2 > 0) {
            const px = cx + x * r;
            const py = cy + y2 * r;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Real Natural Earth Dotted Landmasses (India highlighted in bright orange #ff5500)
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const dLon = d.lon - centerLon;
        const x = d.cosLat * Math.sin(dLon);
        const y = -d.sinLat;
        const z = d.cosLat * Math.cos(dLon);
        const y2 = y * cosTilt + z * sinTilt;
        const z2 = -y * sinTilt + z * cosTilt;

        if (z2 < -0.15) continue; // Keep back hemisphere ultra-clean

        const px = cx + x * r;
        const py = cy + y2 * r;
        const front = z2 > 0;

        if (d.isIndia) {
          ctx.fillStyle = front ? '#ff5500' : 'rgba(255, 85, 0, 0.35)';
          ctx.beginPath();
          ctx.arc(px, py, front ? 2.8 : 1.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = front
            ? `rgba(255, 255, 255, ${0.5 + z2 * 0.5})`
            : 'rgba(255, 255, 255, 0.16)';
          ctx.beginPath();
          ctx.arc(px, py, front ? 1.55 + z2 * 0.85 : 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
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

function HubImpactFlowCanvas() {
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

    const routes = [
      { x0: -0.05, y0: 0.85, cx: 0.28, cy: 0.18, x1: 1.05, y1: 0.24, orange: false, phase: 0.0 },
      { x0: -0.05, y0: 0.35, cx: 0.45, cy: 0.88, x1: 1.05, y1: 0.62, orange: true, phase: 0.34 },
      { x0: 0.08, y0: 1.08, cx: 0.56, cy: 0.35, x1: 0.94, y1: -0.08, orange: false, phase: 0.68 },
      { x0: -0.04, y0: 0.62, cx: 0.48, cy: 0.42, x1: 1.04, y1: 0.88, orange: true, phase: 0.18 },
    ];

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle animated tactical grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      const step = 64;
      const drift = (time * 0.012) % step;
      for (let x = -step + drift; x < w + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Expanding center-circle radar rings behind heading/cards
      const rcx = w * 0.48;
      const rcy = h * 0.5;
      const maxR = Math.min(w, h) * 0.56;
      for (let k = 0; k < 3; k++) {
        const p = (time * 0.00018 + k * 0.33) % 1;
        ctx.strokeStyle = k % 2 === 0 ? '#ccff00' : '#ff5500';
        ctx.globalAlpha = (1 - p) * 0.2;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rcx, rcy, 24 + p * maxR, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Flowing curved pass/trajectory arcs with glowing traveler nodes
      routes.forEach((rt) => {
        const x0 = rt.x0 * w;
        const y0 = rt.y0 * h;
        const cx = rt.cx * w;
        const cy = rt.cy * h;
        const x1 = rt.x1 * w;
        const y1 = rt.y1 * h;
        const col = rt.orange ? '#ff5500' : '#ccff00';

        ctx.save();
        ctx.setLineDash([6, 10]);
        ctx.lineDashOffset = -time * 0.025;
        ctx.strokeStyle = rt.orange ? 'rgba(255,85,0,0.28)' : 'rgba(204,255,0,0.26)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
        ctx.stroke();
        ctx.restore();

        const t = (time * 0.00016 + rt.phase) % 1;
        const inv = 1 - t;
        const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
        const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
        drawGlowDot(ctx, px, py, 3.6, col, 0.85);
      });
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      aria-hidden="true"
    />
  );
}

function HubConstellationCanvas() {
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

    const nodes = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      dist: i % 2 === 0 ? 0.25 : 0.42,
      speed: (i % 2 === 0 ? 1 : -1) * (0.00016 + (i % 3) * 0.00004),
      phase: i * 0.9,
      orange: i % 2 === 0,
    }));

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      const pts = nodes.map((n) => {
        const a = n.angle + time * n.speed;
        return {
          x: cx + Math.cos(a) * (w * n.dist) + Math.sin(time * 0.001 + n.phase) * 10,
          y: cy + Math.sin(a) * (h * n.dist * 0.9) + Math.cos(time * 0.0012 + n.phase) * 10,
          orange: n.orange,
          phase: n.phase,
        };
      });

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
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
        const col = pt.orange ? '#ff5500' : '#65a30d';
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.48;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (idx % 3 === 0) {
          const t = (((time * 0.00038 + pt.phase) % 1) + 1) % 1;
          const sx = pt.x + (cx - pt.x) * t;
          const sy = pt.y + (cy - pt.y) * t;
          drawGlowDot(ctx, sx, sy, 3, col, (1 - t) * 0.55);
        }
      });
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

/* ========================================================================= */
/* MAIN HOMEPAGE HUBS COMPONENT                                              */
/* ========================================================================= */

export function HomePageHubs() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeDrillStep, setActiveDrillStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDrillStep((prev) => (prev + 1) % DRILL_STEPS.length);
    }, 2100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scroll-spinning flanking modern footballs
      gsap.utils.toArray<HTMLElement>('.hub-scroll-ball').forEach((ball, idx) => {
        gsap.to(ball, {
          rotation: idx % 2 === 0 ? 720 : -720,
          y: idx % 2 === 0 ? -70 : 70,
          ease: 'none',
          scrollTrigger: {
            trigger: ball,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.25,
          },
        });
      });

      // Transform-only section block entrances
      gsap.utils.toArray<HTMLElement>('.hub-reveal').forEach((block) => {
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

      // 1. Pathway 3-stage pass rope
      el.querySelectorAll<SVGPathElement>('.hub-pathway-rope').forEach((rope) => {
        const len = rope.getTotalLength();
        gsap.set(rope, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(rope, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hub-pathway-grid',
            start: 'top 84%',
            end: 'bottom 60%',
            scrub: 0.3,
          },
        });
      });

      // 2. Our DNA bridge pass line
      const dnaLine = el.querySelector<HTMLElement>('.hub-dna-bridge-fill');
      if (dnaLine) {
        gsap.fromTo(
          dnaLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hub-dna-bridge',
              start: 'top 88%',
              end: 'bottom 62%',
              scrub: 0.25,
            },
          }
        );
      }

      // 3. Our Impact synaptic spine fill
      const impactSpine = el.querySelector<HTMLElement>('.hub-impact-spine');
      if (impactSpine) {
        gsap.fromTo(
          impactSpine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hub-impact-list',
              start: 'top 85%',
              end: 'bottom 60%',
              scrub: 0.25,
            },
          }
        );
      }
    }, el);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. THREE-STAGE PATHWAY PREVIEW -> /journey                          */}
      {/* =================================================================== */}
      <section
        id="the-pathway"
        className="relative pt-20 sm:pt-28 pb-24 sm:pb-32 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-[#000000] via-[#070a10] to-[#06080c] text-white overflow-hidden"
      >
        <HubPitchCanvas theme="dark" opacityClass="opacity-55" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-35">
            <LightTrails />
          </div>
          <div className="hub-scroll-ball hidden xl:block absolute top-24 right-10 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-12">
          <div className="hub-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
                <Compass className="w-4 h-4" />
                THREE-STAGE PATHWAY
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-[64px] text-white">
                STEP BY STEP TOWARDS{' '}
                <span className="text-[#ccff00]">THE PROFESSIONAL GAME.</span>
              </h2>
            </div>

            <Link
              href="/journey"
              className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors shadow-[0_0_25px_rgba(204,255,0,0.3)]"
            >
              <span>Explore Three-Stage Pathway</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3 Stage Cards Connected by Scroll-Drawn Tactical Pass Line */}
          <div className="hub-pathway-grid relative">
            <svg
              viewBox="0 0 1200 220"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-36 w-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hubPathwayGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff5500" />
                  <stop offset="50%" stopColor="#ccff00" />
                  <stop offset="100%" stopColor="#ff5500" />
                </linearGradient>
              </defs>
              <path
                d="M 140 110 Q 400 30 600 110 T 1060 110"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="3"
                strokeDasharray="8 10"
              />
              <path
                className="hub-pathway-rope"
                d="M 140 110 Q 400 30 600 110 T 1060 110"
                fill="none"
                stroke="url(#hubPathwayGrad)"
                strokeWidth="11"
                strokeOpacity="0.22"
                strokeLinecap="round"
              />
              <path
                className="hub-pathway-rope"
                d="M 140 110 Q 400 30 600 110 T 1060 110"
                fill="none"
                stroke="url(#hubPathwayGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="hub-reveal relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
              {PATHWAY_STAGES.map((stage) => {
                const isLime = stage.accent === 'lime';
                return (
                  <Link
                    key={stage.badge}
                    href={stage.href}
                    className={`group relative overflow-hidden rounded-3xl bg-[#0a0d12] border transition-all duration-300 hover:-translate-y-2 flex flex-col shadow-[0_22px_55px_rgba(0,0,0,0.55)] ${
                      isLime
                        ? 'border-[#ccff00]/30 hover:border-[#ccff00]'
                        : 'border-[#ff5500]/30 hover:border-[#ff5500]'
                    }`}
                  >
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={stage.image}
                        alt={stage.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(10,13,18,0.14) 0%, rgba(10,13,18,0.55) 65%, #0a0d12 100%)',
                        }}
                      />
                      <div className="absolute top-4 left-4">
                        <span
                          className={`inline-flex items-center rounded-full px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.18em] shadow-lg ${
                            isLime ? 'bg-[#ccff00] text-black' : 'bg-[#ff5500] text-white'
                          }`}
                        >
                          {stage.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 pt-4 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <p
                          className={`font-display font-bold uppercase text-xs tracking-[0.18em] ${
                            isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                          }`}
                        >
                          {stage.subtitle}
                        </p>
                        <h3 className="font-display font-bold uppercase text-2xl text-white leading-[1.05] group-hover:text-[#ccff00] transition-colors">
                          {stage.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                          {stage.desc}
                        </p>
                      </div>

                      <div className="space-y-4 pt-3 border-t border-white/10">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {stage.chain.map((step, i) => (
                            <React.Fragment key={step}>
                              <span className="rounded-md bg-white/[0.06] px-2.5 py-1 font-display font-bold uppercase text-[10px] tracking-[0.16em] text-slate-200">
                                {step}
                              </span>
                              {i < stage.chain.length - 1 && (
                                <span className="text-xs text-[#ff5500] font-bold">→</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.18em] text-[#ccff00] group-hover:translate-x-1 transition-transform">
                          <span>View Stage Breakdown</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* 2. OUR DNA PREVIEW -> /mission (WARM ARCHITECTURAL BLUEPRINT)       */}
      {/* =================================================================== */}
      <section className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[#f4f1e8] text-[#000000] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.12) 1.1px, transparent 1.1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            className="absolute -top-36 right-1/4 w-[720px] h-[480px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.13) 0%, transparent 68%)',
            }}
          />
          <HubPitchCanvas theme="light" opacityClass="opacity-70" />
          <svg
            viewBox="0 0 600 600"
            className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-20 animate-[spin_48s_linear_infinite]"
          >
            <circle
              cx="300"
              cy="300"
              r="245"
              fill="none"
              stroke="#65a30d"
              strokeWidth="1.4"
              strokeDasharray="10 14"
            />
            <circle
              cx="300"
              cy="300"
              r="175"
              fill="none"
              stroke="#ff5500"
              strokeWidth="1.4"
              strokeDasharray="6 10"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-10 sm:space-y-12">
          <div className="hub-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.35)]">
                <Sparkles className="w-4 h-4" />
                OUR DNA
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-[64px] text-[#000000]">
                THE PURPOSE, VISION &amp; PRINCIPLES{' '}
                <span className="text-[#ff5500]">BEHIND BRISK.</span>
              </h2>
            </div>

            <Link
              href="/mission"
              className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full bg-[#090c11] hover:bg-[#ff5500] text-[#ccff00] hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors shadow-lg"
            >
              <span>Explore Our DNA</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3 DNA Pillar Summary Cards (Our Foundation, Our Future, Our Standard) */}
          <div className="hub-reveal grid grid-cols-1 md:grid-cols-3 gap-6">
            {DNA_PILLARS.map((item) => {
              const isLime = item.accent === 'lime';
              return (
                <Link
                  key={item.tag}
                  href="/mission"
                  className="group rounded-3xl bg-[#0a0d12] text-white border border-black/15 hover:border-[#ff5500] p-7 sm:p-8 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.16)]"
                >
                  <div className="space-y-3">
                    <span
                      className={`inline-block rounded-full px-3.5 py-1 font-display font-bold uppercase text-[11px] tracking-[0.2em] ${
                        isLime ? 'bg-[#ccff00] text-black' : 'bg-[#ff5500] text-white'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <h3 className="font-display font-bold uppercase text-2xl text-white leading-[1.06] group-hover:text-[#ccff00] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.18em] text-[#ccff00] group-hover:translate-x-1 transition-transform">
                    <span>Read in Our DNA</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Signature /mission Bridge Flow: Potential -> Career Progression */}
          <div className="hub-dna-bridge hub-reveal relative rounded-3xl bg-white/95 border border-black/10 p-6 sm:p-9 shadow-[0_18px_48px_rgba(15,23,42,0.08)] space-y-6">
            <p className="text-center font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[40px] leading-tight tracking-[0.12em] text-[#ff5500]">
              WE BRIDGE THE GAP BETWEEN
            </p>
            <div className="relative flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
              {/* Animated connecting beam behind pills on desktop */}
              <div
                className="hidden lg:block pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-slate-200 overflow-hidden"
                aria-hidden="true"
              >
                <div className="hub-dna-bridge-fill origin-left h-full w-full bg-gradient-to-r from-[#65a30d] via-[#ccff00] to-[#ff5500]" />
              </div>

              {DNA_BRIDGE_STEPS.map((st) => (
                <div
                  key={st.label}
                  className={`relative z-10 rounded-2xl border px-5 py-3.5 text-center font-display font-bold uppercase text-sm sm:text-base tracking-[0.14em] shadow-md ${st.style}`}
                >
                  {st.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#06080c]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* 3. OUR IMPACT PREVIEW -> /impact                                    */}
      {/* =================================================================== */}
      <section className="relative pt-16 sm:pt-20 pb-20 sm:pb-24 px-5 sm:px-8 lg:px-12 bg-[#06080c] text-white overflow-hidden">
        <Image
          src="/images/pillars/pillar-12.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-32"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06080c]/88 via-[#06080c]/72 to-[#080b12]/94" />
        <HubImpactFlowCanvas />

        {/* Subtle ambient corner radial glows + rotating tactical ring */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 -left-24 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.12) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.14) 0%, transparent 70%)' }}
          />
          <svg
            viewBox="0 0 520 520"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-18 animate-[spin_55s_linear_infinite]"
          >
            <circle cx="260" cy="260" r="220" fill="none" stroke="#ccff00" strokeWidth="1" strokeDasharray="10 14" />
            <circle cx="260" cy="260" r="150" fill="none" stroke="#ff5500" strokeWidth="1" strokeDasharray="6 12" />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Impact Essence + 6 Driver Pills + CTA */}
          <div className="hub-reveal lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
              <Trophy className="w-4 h-4" />
              OUR IMPACT
            </span>

            <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-[58px] text-white">
              THE REAL MEASURE OF BRISK IS{' '}
              <span className="text-[#ccff00]">THE PLAYERS WE HELP DEVELOP.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Our impact is measured not simply by how many players enter our programmes, but by
              genuine improvement, preserved education and legitimate pathways to higher levels of
              world football.
            </p>

            {/* 6 Impact Driver Pills from /impact */}
            <div className="flex flex-wrap gap-2">
              {IMPACT_DRIVERS.map((drv, idx) => (
                <span
                  key={drv}
                  className={`rounded-full border px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.18em] ${
                    idx % 2 === 0
                      ? 'bg-[#ccff00]/12 border-[#ccff00]/45 text-[#ccff00]'
                      : 'bg-[#ff5500]/12 border-[#ff5500]/45 text-white'
                  }`}
                >
                  {drv}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/impact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors shadow-[0_0_25px_rgba(204,255,0,0.3)]"
              >
                <span>Explore Our Impact</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Signature /impact Scroll-Lit Synaptic Measurement Spine */}
          <div className="hub-reveal hub-impact-list lg:col-span-6 relative pl-7 sm:pl-9 space-y-4">
            <div
              className="pointer-events-none absolute left-2 top-3 bottom-3 w-[3px] rounded-full bg-white/12 overflow-hidden"
              aria-hidden="true"
            >
              <div className="hub-impact-spine origin-top w-full h-full bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ccff00]" />
            </div>

            {IMPACT_BENCHMARKS.map((text, idx) => (
              <div
                key={text}
                className="relative rounded-2xl bg-[#0a0d13]/92 border border-white/12 hover:border-[#ccff00]/60 p-5 sm:p-6 transition-all duration-300 hover:translate-x-1"
              >
                <span
                  className={`pointer-events-none absolute -left-[31px] sm:-left-[39px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#06080c] ${
                    idx % 2 === 0 ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      idx % 2 === 0 ? 'text-[#ccff00]' : 'text-[#ff5500]'
                    }`}
                  />
                  <p className="font-display font-bold uppercase text-lg sm:text-xl text-white leading-snug">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. GLOBAL CONNECTIONS PREVIEW -> /global-connections                */}
      {/* =================================================================== */}
      <section className="relative pt-16 sm:pt-20 pb-24 sm:pb-32 px-5 sm:px-8 lg:px-12 bg-gradient-to-b from-[#080b12] via-[#070a11] to-[#080a0e] text-white overflow-hidden border-t border-white/10">
        <HubGlobalArcsCanvas />

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-10">
          <div className="hub-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
                <Globe2 className="w-4 h-4" />
                GLOBAL CONNECTIONS
              </span>

              {/* Signature Tricolor Headline from /global-connections */}
              <h2 className="font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[68px] tracking-tight">
                <span className="text-white">INDIAN POTENTIAL </span>
                <span className="text-[#ccff00]">TO </span>
                <span className="text-[#ff5500]">THE GLOBAL GAME.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Connecting eligible Indian footballers with international training environments,
                club showcases, professional trials and global career pathways — identifying the
                right opportunity at the right stage of development.
              </p>
            </div>

            <Link
              href="/global-connections"
              className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors shadow-[0_0_25px_rgba(204,255,0,0.3)]"
            >
              <span>Explore Global Connections</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 4 Signature Tactical Opportunity Cards */}
          <div className="hub-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GLOBAL_HIGHLIGHTS.map((item) => {
              const isLime = item.accent === 'lime';
              return (
                <Link
                  key={item.title}
                  href="/global-connections"
                  className={`group relative overflow-hidden rounded-3xl border border-white/12 bg-[#0a0d13]/92 p-6 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between min-h-[155px] ${
                    isLime ? 'hover:border-[#ccff00]/75' : 'hover:border-[#ff5500]/75'
                  }`}
                >
                  <span
                    className={`pointer-events-none absolute top-3.5 right-3.5 w-3 h-3 border-t-2 border-r-2 ${
                      isLime ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-display font-bold uppercase text-[11px] tracking-[0.2em] ${
                      isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <div className="space-y-2 pt-4">
                    <div
                      className={`h-[2px] w-9 group-hover:w-16 rounded-full transition-all duration-300 ${
                        isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                      }`}
                    />
                    <h3 className="font-display font-bold uppercase text-xl text-white leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 6-Step Global Journey Progression Ribbon */}
          <div className="hub-reveal rounded-2xl bg-[#0a0d13]/90 border border-white/12 px-5 py-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {GLOBAL_ROUTE.map((step, i) => (
              <React.Fragment key={step}>
                <span
                  className={`rounded-full px-3.5 py-1 font-display font-bold uppercase text-xs tracking-[0.18em] ${
                    i === 0
                      ? 'bg-[#ccff00] text-black'
                      : i === GLOBAL_ROUTE.length - 1
                        ? 'bg-[#ff5500] text-white'
                        : 'bg-white/[0.06] text-slate-200'
                  }`}
                >
                  {step}
                </span>
                {i < GLOBAL_ROUTE.length - 1 && (
                  <span className="text-[#ff5500] font-bold text-xs">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* 5. OUR COMMUNITY PREVIEW -> /community (360° PLAYER ECOSYSTEM)      */}
      {/* =================================================================== */}
      <section className="relative pt-16 sm:pt-20 pb-20 sm:pb-24 px-5 sm:px-8 lg:px-12 bg-[#f4f1e8] text-[#000000] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.12) 1.1px, transparent 1.1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <HubConstellationCanvas />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-10">
          <div className="hub-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.35)]">
                <Users className="w-4 h-4" />
                OUR COMMUNITY
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-[62px] text-[#000000]">
                BUILDING A FOOTBALL COMMUNITY{' '}
                <span className="text-[#ff5500]">AROUND THE PLAYER.</span>
              </h2>
            </div>

            <Link
              href="/community"
              className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full bg-[#090c11] hover:bg-[#ff5500] text-[#ccff00] hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors shadow-lg"
            >
              <span>Explore Our Community</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="hub-reveal grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Coaching Huddle + 4-Beat Manifesto */}
            <Link
              href="/community"
              className="group lg:col-span-5 relative overflow-hidden rounded-[28px] bg-[#090c11] text-white border border-black/15 min-h-[340px] p-7 sm:p-8 flex flex-col justify-between shadow-[0_22px_55px_rgba(15,23,42,0.18)]"
            >
              <Image
                src="/images/people/people-huddle.jpg"
                alt="Brisk coaching huddle around young footballers"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center opacity-70 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090c11] via-[#090c11]/45 to-[#090c11]/30" />

              <span className="relative z-10 self-start rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-[11px] tracking-[0.2em] px-4 py-1.5">
                HELPING PLAYERS REACH THEIR POTENTIAL
              </span>

              <div className="relative z-10 space-y-2.5">
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Developing a footballer should never be the responsibility of one coach alone —
                  it unites players, families, specialists, mentors and clubs.
                </p>
                <p className="font-display font-bold uppercase text-lg sm:text-xl text-[#ccff00] tracking-tight">
                  ONE PLAYER. ONE FAMILY. ONE COMMUNITY. ONE PATHWAY.
                </p>
              </div>
            </Link>

            {/* Right: 2x2 Animated Community Network Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {COMMUNITY_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isLime = pillar.accent === 'lime';
                const cardImgs = [
                  '/images/stages/step-10-mentorship.jpg',
                  '/images/stage2/s2-07-recovery.jpg',
                  '/images/stage2/s2-01-schooling.jpg',
                  '/images/stage3/s3-17-family.jpg',
                ];
                return (
                  <Link
                    key={pillar.title}
                    href="/community"
                    className={`group relative overflow-hidden rounded-3xl bg-white border border-black/10 p-6 flex flex-col justify-between gap-4 transition-all duration-500 ease-out hover:-translate-y-2 ${
                      isLime
                        ? 'hover:border-[#65a30d] shadow-[0_14px_38px_rgba(15,23,42,0.07)] hover:shadow-[0_22px_48px_rgba(101,163,13,0.18)]'
                        : 'hover:border-[#ff5500] shadow-[0_14px_38px_rgba(15,23,42,0.07)] hover:shadow-[0_22px_48px_rgba(255,85,0,0.18)]'
                    }`}
                  >
                    {/* Subtle Photographic Depth Background (Safari/Retina-optimized) */}
                    <Image
                      src={cardImgs[idx % cardImgs.length]}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 35vw"
                      className="object-cover object-[50%_22%] opacity-35 transform-gpu group-hover:opacity-50 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/88 via-white/76 to-white/62 group-hover:via-white/68 transition-colors duration-500"
                      aria-hidden="true"
                    />

                    {/* Animated Top Accent Sweep Bar */}
                    <span
                      className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-left scale-x-[0.22] group-hover:scale-x-100 transition-transform duration-500 ease-out ${
                        isLime ? 'bg-[#65a30d]' : 'bg-[#ff5500]'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Spinning Tactical Corner Ring */}
                    <div
                      className={`pointer-events-none absolute -right-10 -bottom-10 w-28 h-28 rounded-full border border-dashed opacity-25 group-hover:opacity-65 group-hover:rotate-45 transition-all duration-700 ${
                        isLime ? 'border-[#65a30d]' : 'border-[#ff5500]'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                          isLime
                            ? 'bg-[#65a30d]/15 text-[#4d7c0f] group-hover:bg-[#65a30d] group-hover:text-white'
                            : 'bg-[#ff5500]/12 text-[#ff5500] group-hover:bg-[#ff5500] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-display font-bold uppercase text-[11px] tracking-[0.2em] text-slate-600">
                        <span
                          className={`h-1.5 w-1.5 rounded-full animate-pulse ${
                            isLime ? 'bg-[#65a30d]' : 'bg-[#ff5500]'
                          }`}
                        />
                        {pillar.tag}
                      </span>
                    </div>
                    <div className="relative z-10 space-y-2">
                      <h3
                        className={`font-display font-bold uppercase text-xl text-[#000000] transition-colors ${
                          isLime ? 'group-hover:text-[#4d7c0f]' : 'group-hover:text-[#ff5500]'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">{pillar.desc}</p>
                      <span
                        className={`pt-1 inline-flex items-center gap-1.5 font-display font-bold uppercase text-[11px] tracking-[0.18em] transition-all duration-300 group-hover:translate-x-1 ${
                          isLime ? 'text-[#4d7c0f]' : 'text-[#ff5500]'
                        }`}
                      >
                        <span>Explore Network</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="torn" topBg="#f4f1e8" bottomBg="#ffffff" />

      {/* =================================================================== */}
      {/* 6. LEARN FROM REAL PLAYERS PREVIEW -> /learn-from-real-players      */}
      {/* =================================================================== */}
      <section className="relative bg-[#ffffff] text-[#000000] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: 'radial-gradient(rgba(0,0,0,0.055) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-10">
          {/* 3-Column Signature Header */}
          <div className="hub-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-display font-bold text-sm text-[#ff5500]">//</span>
                <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#ff5500]">
                  LEARN FROM THE REAL PLAYERS
                </p>
              </div>
              <h2 className="font-display font-bold uppercase text-4xl sm:text-6xl leading-[0.92] tracking-tight text-[#000000]">
                LEARN FROM
                <span className="block text-[#ff5500]">REAL PLAYERS.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <p className="font-display font-bold uppercase text-lg sm:text-xl text-[#000000]">
                SEE HOW THE PROFESSIONALS DO IT. THEN MAKE IT YOURS.
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                Stage 1 individualized training drills are demonstrated through videos performed by
                real professional footballers — showing movement, technique, speed and body
                position in action.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-wrap items-center justify-between lg:justify-end gap-4">
              <div className="font-script font-bold text-3xl sm:text-4xl leading-[0.95] -rotate-6 select-none">
                <span className="block text-[#000000]">Same Journey.</span>
                <span className="block text-[#ff5500]">Higher Possibilities.</span>
              </div>
            </div>
          </div>

          {/* Train-Style Infinite Leftward Looping Player Showcase */}
          <div className="hub-reveal player-train-wrap relative -mx-5 sm:-mx-8 lg:-mx-12 overflow-hidden py-3">
            {/* Soft Left & Right Edge Fades */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#ffffff] to-transparent z-20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#ffffff] to-transparent z-20"
              aria-hidden="true"
            />

            <div className="animate-player-train flex w-max">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? true : undefined}
                  className="flex shrink-0 gap-5 pr-5"
                >
                  {PRO_PLAYERS.map((player) => (
                    <Link
                      key={`${dup}-${player.id}`}
                      href="/learn-from-real-players"
                      tabIndex={dup === 1 ? -1 : undefined}
                      className="group relative w-[250px] sm:w-[285px] lg:w-[305px] shrink-0 rounded-[22px] overflow-hidden bg-[#000000] shadow-[0_18px_42px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.32)] transition-all duration-500 hover:-translate-y-1.5 min-h-[380px] sm:min-h-[410px] flex flex-col justify-end"
                    >
                      <Image
                        src={player.image}
                        alt={player.name}
                        fill
                        sizes="(max-width: 640px) 250px, (max-width: 1024px) 285px, 305px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.08) 54%, rgba(0,0,0,0.86) 85%, rgba(0,0,0,0.96) 100%)',
                        }}
                      />
                      <div className="relative z-10 p-5 space-y-2">
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {player.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-[#ccff00] text-black font-bold text-[11px] px-3 py-0.5">
                            {player.badge}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 5-Step Pro Drill Loop Bar + Page Redirection CTA */}
          <div className="hub-reveal rounded-3xl bg-[#090c11] text-white p-6 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-[0_22px_55px_rgba(15,23,42,0.18)]">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5500]/20 border border-[#ff5500]/50 px-3.5 py-1.5 font-display font-bold uppercase text-[11px] tracking-[0.18em] text-[#ff5500] mr-1">
                <Play className="w-3 h-3 fill-current" />
                PRO DRILL LOOP
              </span>
              {DRILL_STEPS.map((step, idx) => {
                const active = idx === activeDrillStep;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setActiveDrillStep(idx)}
                    className={`rounded-full px-4 py-1.5 font-display font-bold uppercase text-sm tracking-[0.12em] transition-all cursor-pointer ${
                      active
                        ? 'bg-[#ccff00] text-black scale-105 shadow-[0_0_18px_rgba(204,255,0,0.35)]'
                        : 'bg-white/[0.06] text-slate-300 hover:text-white'
                    }`}
                  >
                    {step}
                  </button>
                );
              })}
            </div>

            <Link
              href="/learn-from-real-players"
              className="inline-flex items-center gap-2.5 shrink-0 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors"
            >
              <span>Explore Pro Demonstrations</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider variant="torn" topBg="#ffffff" bottomBg="#050608" />

      {/* =================================================================== */}
      {/* 7. PEOPLE BEHIND BRISK PREVIEW -> /people                           */}
      {/* =================================================================== */}
      <section
        id="people"
        className="relative pt-16 sm:pt-24 pb-20 sm:pb-24 px-5 sm:px-8 lg:px-12 bg-[#050608] text-white overflow-hidden"
      >
        <HubPitchCanvas theme="dark" opacityClass="opacity-45" />

        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Cinema Group Photo Showcase Box */}
          <Link
            href="/people"
            className="hub-reveal group lg:col-span-7 relative rounded-[30px] overflow-hidden border border-white/15 bg-[#090c11] shadow-[0_26px_75px_rgba(0,0,0,0.7)] block"
          >
            <span
              className="pointer-events-none absolute top-4 left-4 z-20 w-4 h-4 border-t-2 border-l-2 border-[#ccff00]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-4 right-4 z-20 w-4 h-4 border-t-2 border-r-2 border-[#ff5500]"
              aria-hidden="true"
            />
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/people/people-ecosystem.jpg"
                alt="The football professionals, coaches, technical experts and performance specialists behind Brisk"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090c11] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-display font-bold uppercase text-lg sm:text-2xl text-white">
                  ONE GAME. <span className="text-[#ff5500]">MANY EXPERTS.</span>{' '}
                  <span className="text-[#ccff00]">ONE PURPOSE.</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Right: Summary + 5 Sides of Football + Redirection CTA */}
          <div className="hub-reveal lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
              <Users className="w-4 h-4" />
              PEOPLE BEHIND BRISK
            </span>

            <h2 className="font-display font-bold uppercase leading-[0.93] text-3xl sm:text-5xl text-white">
              BUILT BY PEOPLE WHO <span className="text-[#ccff00]">KNOW THE GAME.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Connected to the highest levels of the professional football ecosystem across five
              vital disciplines — shaping how Brisk athletes learn, train, develop and prepare for
              the modern game.
            </p>

            <div className="flex flex-wrap gap-2">
              {PEOPLE_DOMAINS.map((dom) => {
                const Icon = dom.icon;
                const isLime = dom.accent === 'lime';
                return (
                  <span
                    key={dom.label}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.16em] ${
                      isLime
                        ? 'bg-[#ccff00]/12 border-[#ccff00]/45 text-[#ccff00]'
                        : 'bg-[#ff5500]/12 border-[#ff5500]/45 text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {dom.label}
                  </span>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/people"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] px-7 py-3.5 transition-colors shadow-[0_0_25px_rgba(204,255,0,0.3)]"
              >
                <span>Meet The People Behind Brisk</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. TESTIMONIALS & PLAYER VOICES (id="stories") — 60FPS ZERO-WEBGL   */}
      {/* =================================================================== */}
      <section
        id="stories"
        className="relative py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#080b10] text-white border-t border-white/10 overflow-hidden"
      >
        <div className="relative z-10 max-w-[1440px] mx-auto space-y-10">
          <div className="hub-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2">
                <Target className="w-4 h-4" />
                PLAYER STORIES &amp; TESTIMONIALS
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.92] text-4xl sm:text-5xl lg:text-[58px] text-white">
                VOICES FROM{' '}
                <span className="text-[#ccff00]">THE BRISK PATHWAY.</span>
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                Real development journeys, structured coaching feedback and family perspectives
                from across the Brisk football ecosystem.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <Image
                  src="/images/stories/stories-triptych.png"
                  alt="Brisk player stories and matchday experiences"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="hub-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIAL_CARDS.map((card) => {
              const isLime = card.accent === 'lime';
              return (
                <article
                  key={card.id}
                  className={`group relative rounded-3xl bg-[#0b0f16] border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.45)] ${
                    isLime
                      ? 'border-white/12 hover:border-[#ccff00]/70'
                      : 'border-white/12 hover:border-[#ff5500]/70'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display font-bold uppercase text-[11px] tracking-[0.2em] ${
                          isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                        }`}
                      >
                        {card.stage}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-display font-bold uppercase tracking-[0.18em] text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ccff00]" />
                        {card.id}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                      &ldquo;{card.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="font-display font-bold uppercase text-sm text-white tracking-wide">
                      {card.role}
                    </span>
                    <span
                      className={`h-1.5 w-8 rounded-full ${
                        isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                      }`}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

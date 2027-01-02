'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Eye,
  Flame,
  Play,
  Repeat,
  Sliders,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { StadiumBackground } from '@/components/home/about/StadiumBackground';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { StadiumForeground } from '@/components/home/about/StadiumForeground';
import { SectionDivider } from '@/components/shared/SectionDivider';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';

gsap.registerPlugin(ScrollTrigger);

interface ProPlayerProfile {
  id: string;
  name: string;
  badge: string;
  position: string;
  image: string;
}

const PRO_PLAYERS: ProPlayerProfile[] = [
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

const DRILL_LOOP = [
  {
    label: 'Watch it.',
    cue: 'OBSERVE PRO EXECUTION',
    detail: 'Study full-speed & close-up professional movement on the ball.',
  },
  {
    label: 'Understand it.',
    cue: 'READ BODY SHAPE & TIMING',
    detail: 'Recognise stance, first-touch angle, balance and scanning cues.',
  },
  {
    label: 'Practise it.',
    cue: 'TAKE IT TO THE PITCH',
    detail: 'Apply the exact technical pattern in your individual session.',
  },
  {
    label: 'Repeat it.',
    cue: 'LOCK IN MUSCLE MEMORY',
    detail: 'Build sharp, match-tempo consistency with purposeful reps.',
  },
  {
    label: 'Improve it.',
    cue: 'ELEVATE MATCH SPEED',
    detail: 'Turn clean drill execution into instinctive game performance.',
  },
];

const WHY_PRO_REASONS = [
  {
    tag: 'TECHNIQUE',
    icon: Eye,
    accent: 'lime' as const,
    image: '/images/real-players/reason-01-technique.jpg',
    imagePosition: 'object-[50%_18%]',
    imageAlt: 'Indian professional footballer demonstrating sharp ball control and striking technique under floodlights',
    title: 'SEE THE TECHNIQUE',
    desc: 'Players can clearly observe how a professional performs the movement, helping them understand the correct technique and execution.',
  },
  {
    tag: 'EXECUTION',
    icon: Target,
    accent: 'orange' as const,
    image: '/images/values/value-04.jpg',
    imagePosition: 'object-[50%_22%]',
    imageAlt: 'Professional football demonstration and pitch guidance',
    title: 'LEARN THROUGH REAL EXAMPLES',
    desc: 'Professional demonstrations give players a realistic reference point for what quality execution can look like.',
  },
  {
    tag: 'BIOMECHANICS',
    icon: Sliders,
    accent: 'lime' as const,
    image: '/images/real-players/reason-03-biomechanics.jpg',
    imagePosition: 'object-[50%_20%]',
    imageAlt: 'Indian footballer accelerating through laser speed-timing gates showing sprint posture, balance and biomechanics',
    title: 'UNDERSTAND THE DETAILS',
    desc: 'Body positioning, balance, movement, timing, control and speed can be difficult to understand through written instructions alone. Seeing them performed makes those details easier to recognise.',
  },
  {
    tag: 'CONSISTENCY',
    icon: Repeat,
    accent: 'orange' as const,
    image: '/images/real-players/reason-04-consistency.jpg',
    imagePosition: 'object-[50%_18%]',
    imageAlt: 'Focused Indian footballers performing disciplined cone slalom repetitions under floodlights',
    title: 'BUILD BETTER TRAINING HABITS',
    desc: 'Players have a professional example to follow during their individual practice, helping them focus on quality rather than simply completing repetitions.',
  },
  {
    tag: 'MOTIVATION',
    icon: Flame,
    accent: 'lime' as const,
    image: '/images/real-players/reason-05-motivation.jpg',
    imagePosition: 'object-[50%_18%]',
    imageAlt: 'Smiling young Indian footballer executing a cone-dribbling drill alongside an encouraging mentor on a golden-hour stadium pitch',
    title: 'MAKE INDIVIDUAL TRAINING MORE ENGAGING',
    desc: 'Professional-player demonstrations bring the training closer to the real game and can give young players greater motivation to practise consistently.',
  },
  {
    tag: 'PRO PATHWAY',
    icon: Trophy,
    accent: 'orange' as const,
    image: '/images/real-players/reason-06-pro-pathway.jpg',
    imagePosition: 'object-[50%_18%]',
    imageAlt: 'Indian footballer stepping onto a full professional stadium pitch with club coaches watching on the touchline',
    title: 'CONNECT TRAINING TO THE PROFESSIONAL GAME',
    desc: 'Every drill becomes part of a bigger picture — developing the technical and physical qualities required to progress towards higher levels of football.',
  },
];

/**
 * True-geometry tactical drill pitch canvas with moving agility nodes,
 * scanning cone, and curved Bezier passing sequences.
 */
function RealPlayersPitchCanvas({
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

/**
 * Interactive 5-Stage Pro Drill Pitch Sequencer:
 * Pairs floodlit pro demonstration imagery with a live tactical slalom cone-weave
 * SVG pitch diagram synced to Watch -> Understand -> Practise -> Repeat -> Improve.
 */
function ProDrillSequencer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % DRILL_LOOP.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [paused]);

  const ballStops = [
    { x: 64, y: 88 },
    { x: 158, y: 46 },
    { x: 252, y: 92 },
    { x: 346, y: 46 },
    { x: 446, y: 68 },
  ];
  const currentBall = ballStops[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[30px] bg-[#090c11] text-white border border-black/15 overflow-hidden shadow-[0_26px_70px_rgba(15,23,42,0.22)]"
    >
      <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-black">
        <Image
          src="/images/real-players/drill-demo-sequencer.jpg"
          alt="Indian professional footballer demonstrating high-speed cone drill under stadium floodlights"
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover object-[50%_18%] opacity-95 transition-transform duration-700 hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,12,17,0.25) 0%, rgba(9,12,17,0.35) 52%, #090c11 100%)',
          }}
        />

        <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border border-[#ccff00]/45 px-3.5 py-1.5 font-display font-bold uppercase text-[11px] tracking-[0.2em] text-[#ccff00]">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] animate-ping" />
            STAGE 1 PRO DRILL DEMO
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5500] text-white px-3.5 py-1 font-display font-bold uppercase text-[11px] tracking-[0.18em]">
            <Play className="w-3 h-3 fill-current" />
            {DRILL_LOOP[activeIdx].cue}
          </span>
        </div>

        {/* Live Tactical Slalom Cone-Weave SVG Overlay */}
        <div className="absolute inset-x-4 bottom-2 z-10">
          <svg
            viewBox="0 0 500 128"
            className="w-full h-24 overflow-visible"
            aria-label="Animated football drill slalom diagram"
          >
            <rect
              x="426"
              y="26"
              width="58"
              height="84"
              rx="6"
              fill="rgba(204,255,0,0.07)"
              stroke="rgba(204,255,0,0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1="484"
              y1="44"
              x2="484"
              y2="92"
              stroke="#ccff00"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            <path
              d="M 64 88 C 108 88, 118 46, 158 46 C 198 46, 210 92, 252 92 C 294 92, 306 46, 346 46 C 388 46, 408 68, 446 68"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            <path
              d="M 64 88 C 108 88, 118 46, 158 46 C 198 46, 210 92, 252 92 C 294 92, 306 46, 346 46 C 388 46, 408 68, 446 68"
              fill="none"
              stroke="#ccff00"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="430"
              strokeDashoffset={430 - ((activeIdx + 1) / DRILL_LOOP.length) * 430}
              className="transition-all duration-700 ease-out"
            />

            {[
              { x: 158, y: 74 },
              { x: 252, y: 64 },
              { x: 346, y: 74 },
              { x: 400, y: 68 },
            ].map((cone, idx) => (
              <g key={idx} transform={`translate(${cone.x}, ${cone.y})`}>
                <polygon
                  points="0,-10 9,7 -9,7"
                  fill="#ff5500"
                  stroke="#ffffff"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                <ellipse cx="0" cy="7" rx="10" ry="2.5" fill="rgba(255,85,0,0.45)" />
              </g>
            ))}

            {ballStops.map((pt, idx) => {
              const reached = idx <= activeIdx;
              return (
                <circle
                  key={idx}
                  cx={pt.x}
                  cy={pt.y}
                  r={idx === activeIdx ? 7 : 4.5}
                  fill={reached ? '#ccff00' : '#1e293b'}
                  stroke={idx === activeIdx ? '#ff5500' : 'rgba(255,255,255,0.35)'}
                  strokeWidth={idx === activeIdx ? 2.5 : 1.2}
                  className="transition-all duration-500"
                />
              );
            })}

            <g
              style={{
                transform: `translate(${currentBall.x}px, ${currentBall.y}px)`,
                transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle r="15" fill="rgba(204,255,0,0.22)" />
              <circle r="8.5" fill="#0b0e13" stroke="#ccff00" strokeWidth="2" />
              <circle r="3" fill="#ff5500" />
            </g>
          </svg>
        </div>
      </div>

      {/* Bottom 5-Step Interactive Drill Loop (No Numbering) */}
      <div className="p-6 sm:p-7 space-y-2.5">
        {DRILL_LOOP.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              className={`w-full text-left rounded-2xl border px-5 py-3.5 transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                isActive
                  ? 'bg-gradient-to-r from-[#ccff00]/18 via-[#ff5500]/12 to-transparent border-[#ccff00]/75 translate-x-1'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`h-3 w-3 rounded-full shrink-0 transition-all duration-300 ${
                    isActive
                      ? 'bg-[#ccff00] scale-125 ring-4 ring-[#ccff00]/25'
                      : 'bg-[#ff5500]/70'
                  }`}
                />
                <div className="min-w-0">
                  <p
                    className={`font-display font-bold uppercase text-xl sm:text-2xl leading-none tracking-tight transition-colors ${
                      isActive ? 'text-[#ccff00]' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </p>
                  {isActive && (
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-snug">
                      {item.detail}
                    </p>
                  )}
                </div>
              </div>

              <span
                className={`hidden sm:inline-block font-display font-bold uppercase text-[10px] tracking-[0.2em] px-3 py-1 rounded-full shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#ccff00] text-black'
                    : 'bg-white/[0.06] text-slate-400'
                }`}
              >
                {item.cue}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProReasonCard({
  reason,
}: {
  reason: (typeof WHY_PRO_REASONS)[number];
}) {
  const Icon = reason.icon;
  const isLime = reason.accent === 'lime';
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 5.5,
      ry: (px - 0.5) * 5.5,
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
      className={`rp-reason-card group relative overflow-hidden rounded-3xl bg-[#0a0d12] border transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
        isLime
          ? 'border-[#ccff00]/22 hover:border-[#ccff00]/80 hover:shadow-[0_24px_56px_rgba(204,255,0,0.16)]'
          : 'border-[#ff5500]/22 hover:border-[#ff5500]/80 hover:shadow-[0_24px_56px_rgba(255,85,0,0.18)]'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${tilt.sx}% ${tilt.sy}%, ${
            isLime ? 'rgba(204,255,0,0.13)' : 'rgba(255,85,0,0.14)'
          }, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative h-48 sm:h-52 w-full overflow-hidden">
        <div className="rp-img-parallax absolute -inset-y-4 inset-x-0">
          <Image
            src={reason.image}
            alt={reason.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover ${reason.imagePosition ?? 'object-center'} opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out`}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,13,18,0.16) 0%, rgba(10,13,18,0.52) 62%, #0a0d12 100%)',
          }}
        />

        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center rounded-full px-4 py-1.5 font-display font-bold uppercase text-[11px] tracking-[0.2em] shadow-lg ${
              isLime ? 'bg-[#ccff00] text-black' : 'bg-[#ff5500] text-white'
            }`}
          >
            {reason.tag}
          </span>
        </div>

        <div className="absolute bottom-3 right-5 z-10">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border shadow-lg transition-transform duration-300 group-hover:scale-110 ${
              isLime
                ? 'bg-[#0b0e13]/92 border-[#ccff00]/55 text-[#ccff00]'
                : 'bg-[#0b0e13]/92 border-[#ff5500]/55 text-[#ff5500]'
            }`}
          >
            <Icon className="w-5 h-5" />
          </span>
        </div>
      </div>

      <div className="relative z-10 p-6 sm:p-7 pt-4 flex-1 flex flex-col space-y-3">
        <span
          className={`pointer-events-none absolute bottom-3.5 left-3.5 w-3 h-3 border-b-2 border-l-2 ${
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
          className={`font-display font-bold uppercase text-xl sm:text-2xl text-white leading-[1.08] transition-colors ${
            isLime ? 'group-hover:text-[#ccff00]' : 'group-hover:text-[#ff5500]'
          }`}
        >
          {reason.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
          {reason.desc}
        </p>
      </div>
    </article>
  );
}

export default function LearnFromRealPlayersPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.rp-hero-stagger', {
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

      gsap.utils.toArray<HTMLElement>('.rp-scroll-ball').forEach((ball, idx) => {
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

      gsap.utils.toArray<HTMLElement>('.rp-flow-block').forEach((block) => {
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

      gsap.from('.rp-player-card', {
        y: 36,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.rp-players-grid',
          start: 'top 88%',
          once: true,
        },
      });

      const ropeLines = el.querySelectorAll<SVGPathElement>('.rp-serpentine-rope');
      ropeLines.forEach((rope) => {
        const len = rope.getTotalLength();
        gsap.set(rope, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(rope, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.rp-reasons-grid',
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.rp-reason-card').forEach((card, idx) => {
        gsap.from(card, {
          y: 40,
          x: idx % 3 === 0 ? -30 : idx % 3 === 2 ? 30 : 0,
          scale: 0.95,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.rp-img-parallax').forEach((wrap) => {
        gsap.fromTo(
          wrap,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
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
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      {/* =================================================================== */}
      {/* HERO: FLOODLIT DRILL PITCH + PRO EXECUTION TELEMETRY                */}
      {/* =================================================================== */}
      <section className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#000000]">
        <StadiumBackground
          imageSrc="/images/values/value-06.jpg"
          imageClassName="object-cover object-center opacity-92"
          overlayGradient="linear-gradient(180deg, rgba(4,6,10,0.74) 0%, rgba(4,6,10,0.48) 46%, rgba(4,6,10,0.62) 78%, rgba(5,6,8,0.92) 100%)"
          priority
        />
        <StadiumLighting />
        <LightTrails />
        <RealPlayersPitchCanvas theme="dark" opacityClass="opacity-55" />

        {/* Slalom Drill Trajectory Overlay */}
        <svg
          viewBox="0 0 1440 480"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
          aria-hidden="true"
        >
          <path
            d="M 120 390 C 320 260, 520 420, 720 300 C 920 180, 1120 340, 1320 200"
            stroke="#ccff00"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="7 9"
          />
          <circle cx="320" cy="318" r="5" fill="#ff5500" />
          <circle cx="720" cy="300" r="5.5" fill="#ccff00" />
          <circle cx="1120" cy="265" r="5" fill="#ff5500" />
        </svg>

        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="rp-scroll-ball hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_35px_rgba(204,255,0,0.2)]">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="96px"
              className="object-cover scale-[1.12]"
            />
          </div>
          <div className="rp-scroll-ball hidden md:block absolute bottom-12 left-12 w-20 h-20 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/45 shadow-[0_0_30px_rgba(255,85,0,0.2)]">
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
          <div className="rp-hero-stagger">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-lg sm:text-2xl lg:text-3xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.48)]">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
              LEARN FROM THE REAL PLAYERS
            </span>
          </div>

          <h1 className="rp-hero-stagger font-display font-bold uppercase leading-[0.98] text-2xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[62px] tracking-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
            <span className="block sm:whitespace-nowrap">SEE HOW THE PROFESSIONALS DO IT.</span>
            <span className="block text-[#ccff00] sm:whitespace-nowrap">THEN MAKE IT YOURS.</span>
          </h1>

          {/* 5 Execution Quality Pills */}
          <div className="rp-hero-stagger flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {['MOVEMENT', 'TECHNIQUE', 'SPEED', 'BODY POSITION', 'EXECUTION'].map((cue, idx) => (
              <span
                key={cue}
                className={`inline-flex items-center gap-2 rounded-full bg-[#090c11]/90 border px-4 py-1.5 font-display font-bold uppercase text-[11px] sm:text-xs tracking-[0.18em] ${
                  idx % 2 === 0
                    ? 'border-[#ccff00]/45 text-[#ccff00]'
                    : 'border-[#ff5500]/45 text-white'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    idx % 2 === 0 ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                  }`}
                />
                {cue}
              </span>
            ))}
          </div>
        </div>

        <StadiumForeground />
      </section>

      {/* Diagonal BRISK Transition into Crisp White Player Showcase */}
      <SectionDivider variant="torn" topBg="#000000" bottomBg="#ffffff" />

      {/* =================================================================== */}
      {/* SECTION 2: PROFESSIONAL PLAYERS SHOWCASE (CRISP WHITE 3x2 GRID)     */}
      {/* =================================================================== */}
      <section className="relative bg-[#ffffff] text-[#000000] py-20 sm:py-24 lg:py-28 overflow-hidden">
        {/* Subtle micro-dot athletic texture on white */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: 'radial-gradient(rgba(0,0,0,0.055) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
          {/* Top 3-Column Header on Crisp White with BRISK Black & Orange */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Label + Big Stacked Headline */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="font-display font-bold text-sm text-[#ff5500]">//</span>
                <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#ff5500]">
                  PROFESSIONAL PLAYERS
                </p>
              </div>
              <h2 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-[68px] leading-[0.92] tracking-tight text-[#000000]">
                LEARN FROM
                <span className="block text-[#ff5500]">REAL PLAYERS.</span>
              </h2>
            </div>

            {/* Center: Supporting Description */}
            <div className="lg:col-span-5 space-y-2.5">
              <p className="font-display font-bold uppercase text-lg sm:text-xl text-[#000000] tracking-wide">
                SEE HOW THE PROFESSIONALS DO IT. THEN MAKE IT YOURS.
              </p>
              <p className="text-base sm:text-[17px] text-slate-700 leading-relaxed font-medium">
                Our professional players share their journey, technical demonstrations and
                real-world experience through Stage 1 drill videos, live sessions and mentorship.
                Get guidance from those who have competed at the highest levels.
              </p>
            </div>

            {/* Right: Angled Handwritten Script */}
            <div className="lg:col-span-3 flex lg:justify-end">
              <div className="font-script font-bold text-4xl sm:text-[44px] leading-[0.95] -rotate-6 select-none">
                <span className="block text-[#000000]">Same</span>
                <span className="block text-[#000000]">Journey.</span>
                <span className="block text-[#ff5500]">Higher</span>
                <span className="block text-[#ff5500]">Possibilities.</span>
              </div>
            </div>
          </div>

          {/* Train-Style Infinite Leftward Looping Player Showcase (Full Portrait Card Size) */}
          <div className="rp-players-grid player-train-wrap relative -mx-5 sm:-mx-8 lg:-mx-12 overflow-hidden py-4">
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
                  className="flex shrink-0 gap-6 lg:gap-8 pr-6 lg:pr-8"
                >
                  {PRO_PLAYERS.map((player) => (
                    <article
                      key={`${dup}-${player.id}`}
                      className="rp-player-card group relative shrink-0 w-[310px] sm:w-[360px] lg:w-[400px] rounded-[24px] overflow-hidden bg-[#000000] shadow-[0_22px_50px_rgba(0,0,0,0.22)] hover:shadow-[0_28px_65px_rgba(0,0,0,0.36)] transition-all duration-500 hover:-translate-y-1.5 min-h-[480px] sm:min-h-[540px] flex flex-col justify-end"
                    >
                      <Image
                        src={player.image}
                        alt={player.name}
                        fill
                        sizes="(max-width: 640px) 310px, (max-width: 1024px) 360px, 400px"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Readability Gradient Vignette at Bottom */}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.06) 56%, rgba(0,0,0,0.82) 84%, rgba(0,0,0,0.95) 100%)',
                        }}
                        aria-hidden="true"
                      />

                      {/* Card Content Overlay */}
                      <div className="relative z-10 p-6 sm:p-7 space-y-2.5">
                        <h3 className="text-2xl sm:text-[26px] font-bold text-white leading-tight tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                          {player.name}
                        </h3>

                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center rounded-full bg-[#ccff00] text-black font-bold text-xs sm:text-[13px] px-3.5 py-1 tracking-wide shadow-[0_0_16px_rgba(204,255,0,0.28)]">
                            {player.badge}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Smooth blend from crisp white into warm tactical pitch-board section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-14 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* STAGE 1 PRO DEMONSTRATIONS + LIVE 5-STEP DRILL SEQUENCER (#f4f1e8)  */}
      {/* =================================================================== */}
      <section className="relative pt-14 sm:pt-20 pb-24 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-[#f4f1e8] text-[#000000] overflow-hidden">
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
          <RealPlayersPitchCanvas theme="light" opacityClass="opacity-70" />

          <div className="rp-scroll-ball hidden xl:block absolute top-20 -left-10 w-28 h-28 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/40">
            <Image
              src="/images/brisk-modern-ball.jpg"
              alt=""
              fill
              sizes="112px"
              className="object-cover scale-[1.12]"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="rp-flow-block grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Verbatim Copy + Stage 1 Platform Preview */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-[28px] bg-white/95 border border-black/10 p-7 sm:p-9 shadow-[0_18px_48px_rgba(15,23,42,0.08)] space-y-4">
                <p className="font-display font-bold uppercase text-2xl sm:text-[28px] text-[#000000] leading-[1.1]">
                  Your training should be demonstrated by people who understand the demands of
                  professional football.
                </p>
                <div className="h-[2px] w-16 bg-gradient-to-r from-[#ff5500] to-[#65a30d] rounded-full" />
                <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
                  As part of Stage 1, the individualized training drills provided to Brisk players
                  are demonstrated through videos performed by real professional footballers.
                </p>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  Instead of simply being told how a drill should be done, players can see the
                  movement, technique, speed, body position and execution performed by experienced
                  professionals.
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-[26px] border border-black/15 bg-[#090c11] shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
                <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                  <Image
                    src="/images/stages/stage-1-online.jpg"
                    alt="Stage 1 individualized football drill videos performed by real professional footballers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090c11] via-[#090c11]/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ccff00]">
                      STAGE 1 · INDIVIDUALIZED PRO VIDEO DEMONSTRATIONS
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Interactive 5-Step Pro Drill Sequencer */}
            <div className="lg:col-span-6">
              <ProDrillSequencer />
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#06080c]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* WHY LEARN FROM REAL PROFESSIONAL PLAYERS? + CLOSING MANIFESTO       */}
      {/* =================================================================== */}
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06080c] via-[#090c12] to-[#050608] overflow-hidden">
        <RealPlayersPitchCanvas theme="dark" opacityClass="opacity-45" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="opacity-35">
            <LightTrails />
          </div>
          <div
            className="absolute top-20 -right-36 w-[660px] h-[660px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,85,0,0.12) 0%, transparent 68%)',
            }}
          />
          <div
            className="absolute bottom-28 -left-36 w-[660px] h-[660px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(204,255,0,0.11) 0%, transparent 68%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-16">
          <div className="rp-flow-block text-center max-w-4xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
              <Trophy className="w-4 h-4" />
              THE PRO ADVANTAGE
            </span>

            <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl lg:text-[62px] text-white tracking-tight">
              WHY LEARN FROM
              <br />
              <span className="text-[#ccff00]">REAL PROFESSIONAL PLAYERS?</span>
            </h2>
          </div>

          {/* 6 Editorial Football Reason Cards + Scroll-Drawn Serpentine Tactical Pass Rope */}
          <div className="rp-reasons-grid relative">
            <svg
              viewBox="0 0 1200 540"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="rpRopeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ccff00" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#ff5500" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#ccff00" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <path
                d="M 180 135 L 1020 135 C 1140 135, 1140 405, 1020 405 L 180 405"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="3.5"
                strokeDasharray="8 10"
              />
              <path
                className="rp-serpentine-rope"
                d="M 180 135 L 1020 135 C 1140 135, 1140 405, 1020 405 L 180 405"
                fill="none"
                stroke="url(#rpRopeGrad)"
                strokeWidth="12"
                strokeOpacity="0.22"
                strokeLinecap="round"
              />
              <path
                className="rp-serpentine-rope"
                d="M 180 135 L 1020 135 C 1140 135, 1140 405, 1020 405 L 180 405"
                fill="none"
                stroke="url(#rpRopeGrad)"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {WHY_PRO_REASONS.map((reason) => (
                <ProReasonCard key={reason.title} reason={reason} />
              ))}
            </div>
          </div>

          {/* CLOSING STADIUM TUNNEL MANIFESTO */}
          <div className="rp-flow-block relative overflow-hidden rounded-[32px] bg-[#080a0f] border border-[#ccff00]/35 p-8 sm:p-14 lg:p-16 shadow-[0_28px_80px_rgba(0,0,0,0.65)] text-center">
            <Image
              src="/images/impact/impact-03-readiness.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_25%] opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080a0f]/72 via-[#080a0f]/58 to-[#080a0f]/88" />

            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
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

              <div className="rp-scroll-ball hidden md:block -left-8 -top-8 absolute w-36 h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/45 shadow-[0_0_45px_rgba(204,255,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover scale-[1.12]"
                />
              </div>
              <div className="rp-scroll-ball hidden md:block -right-8 -bottom-8 absolute w-36 h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/45 shadow-[0_0_45px_rgba(255,85,0,0.2)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover scale-[1.12]"
                />
              </div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto space-y-6">
              <h3 className="font-display font-bold uppercase leading-[1.02] text-2xl sm:text-4xl lg:text-[46px] xl:text-[52px] text-white">
                <span className="block sm:whitespace-nowrap">NOT JUST A DRILL VIDEO.</span>
                <span className="block text-[#ccff00] sm:whitespace-nowrap">
                  A PROFESSIONAL EXAMPLE TO LEARN FROM.
                </span>
              </h3>

              <div className="space-y-3 max-w-3xl mx-auto text-base sm:text-xl text-slate-100 leading-relaxed">
                <p>
                  At Brisk, we want young players to see what professional-level execution looks
                  like from the very beginning of their development.
                </p>
                <p className="font-medium text-white">
                  Because when you are learning the game, it matters who you learn from.
                </p>
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-col items-center gap-6">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-2.5 gap-y-1 sm:gap-4 lg:gap-5 font-display font-bold uppercase text-base sm:text-xl md:text-2xl lg:text-[30px] xl:text-[34px] tracking-tight sm:whitespace-nowrap">
                  <span className="text-white">REAL PLAYERS.</span>
                  <span className="text-[#ff5500]">•</span>
                  <span className="text-[#ff5500]">REAL DEMONSTRATIONS.</span>
                  <span className="text-[#ccff00]">•</span>
                  <span className="text-[#ccff00]">REAL FOOTBALL.</span>
                </div>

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

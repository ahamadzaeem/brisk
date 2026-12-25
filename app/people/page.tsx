'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowUpRight,
  Award,
  Briefcase,
  Compass,
  Crosshair,
  Eye,
  Flame,
  Play,
  Repeat,
  ShieldCheck,
  Sliders,
  Sparkles,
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
  { label: 'Playing', icon: Trophy, accent: 'lime' as const },
  { label: 'Coaching', icon: Award, accent: 'orange' as const },
  { label: 'Technical', icon: Crosshair, accent: 'lime' as const },
  { label: 'Performance', icon: Activity, accent: 'orange' as const },
  { label: 'Management', icon: Briefcase, accent: 'lime' as const },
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
    image: '/images/people/pro-demo-action.jpg',
    imageAlt: 'Professional footballer demonstrating cone dribbling technique under floodlights',
    title: 'SEE THE TECHNIQUE',
    desc: 'Players can clearly observe how a professional performs the movement, helping them understand the correct technique and execution.',
  },
  {
    tag: 'EXECUTION',
    icon: Target,
    accent: 'orange' as const,
    image: '/images/values/value-04.jpg',
    imageAlt: 'Professional football demonstration and pitch guidance',
    title: 'LEARN THROUGH REAL EXAMPLES',
    desc: 'Professional demonstrations give players a realistic reference point for what quality execution can look like.',
  },
  {
    tag: 'BIOMECHANICS',
    icon: Sliders,
    accent: 'lime' as const,
    image: '/images/values/value-08.jpg',
    imageAlt: 'High-speed body positioning, balance and sprint mechanics on wet turf',
    title: 'UNDERSTAND THE DETAILS',
    desc: 'Body positioning, balance, movement, timing, control and speed can be difficult to understand through written instructions alone. Seeing them performed makes those details easier to recognise.',
  },
  {
    tag: 'CONSISTENCY',
    icon: Repeat,
    accent: 'orange' as const,
    image: '/images/values/value-06.jpg',
    imageAlt: 'Structured agility ladder, hurdles and training footballs set up for practice',
    title: 'BUILD BETTER TRAINING HABITS',
    desc: 'Players have a professional example to follow during their individual practice, helping them focus on quality rather than simply completing repetitions.',
  },
  {
    tag: 'MOTIVATION',
    icon: Flame,
    accent: 'lime' as const,
    image: '/images/values/value-01.jpg',
    imageAlt: 'Ambitious young footballer with ball looking out across a floodlit pitch',
    title: 'MAKE INDIVIDUAL TRAINING MORE ENGAGING',
    desc: 'Professional-player demonstrations bring the training closer to the real game and can give young players greater motivation to practise consistently.',
  },
  {
    tag: 'PRO PATHWAY',
    icon: Trophy,
    accent: 'orange' as const,
    image: '/images/values/value-05.jpg',
    imageAlt: 'Aerial view of a full floodlit professional 11v11 football stadium pitch',
    title: 'CONNECT TRAINING TO THE PROFESSIONAL GAME',
    desc: 'Every drill becomes part of a bigger picture — developing the technical and physical qualities required to progress towards higher levels of football.',
  },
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

      // Outer touchlines & halfway line
      ctx.strokeStyle = secondaryLine;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      ctx.beginPath();
      ctx.moveTo(cx, pad);
      ctx.lineTo(cx, h - pad);
      ctx.stroke();

      // True circular center circle + dashed tactical pressing ring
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

      // Rotating central midfield scanning cone
      const angle = (time * 0.00095) % (Math.PI * 2);
      ctx.fillStyle = radarFill;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, centerR, angle, angle + 0.66);
      ctx.closePath();
      ctx.fill();

      // Penalty boxes
      ctx.strokeStyle = secondaryLine;
      const boxW = Math.min(155, w * 0.13);
      const boxH = Math.min(290, h * 0.36);
      ctx.strokeRect(pad, cy - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, cy - boxH / 2, boxW, boxH);

      // Breathing 4-3-3 player coordinates
      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0011 + p.phase) * 16,
        y: p.y * h + Math.cos(time * 0.0013 + p.phase) * 14,
      }));

      // Active tactical passing triangles
      const activeTri = triangles[Math.floor((time * 0.0005) % triangles.length)];
      ctx.strokeStyle = triangleStroke;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pts[activeTri[0]].x, pts[activeTri[0]].y);
      ctx.lineTo(pts[activeTri[1]].x, pts[activeTri[1]].y);
      ctx.lineTo(pts[activeTri[2]].x, pts[activeTri[2]].y);
      ctx.closePath();
      ctx.stroke();

      // Player markers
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

      // Curved Bezier through-ball pass animation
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
 * SVG pitch diagram synced to the 5 stages (Watch -> Understand -> Practise -> Repeat -> Improve).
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

  // Waypoints along the tactical cone-weave pitch diagram for each of the 5 stages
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
      {/* Top Action Window: Real Pro Demonstration + Tactical Cone-Weave Telemetry */}
      <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-black">
        <Image
          src="/images/people/pro-demo-action.jpg"
          alt="Professional footballer demonstrating high-speed cone drill under stadium floodlights"
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover object-center opacity-90 transition-transform duration-700 hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,12,17,0.25) 0%, rgba(9,12,17,0.35) 52%, #090c11 100%)',
          }}
        />

        {/* Live Stage 1 Pro Demo HUD Tag */}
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

        {/* Live Tactical Slalom Cone-Weave SVG Overlay at Base of Action Frame */}
        <div className="absolute inset-x-4 bottom-2 z-10">
          <svg
            viewBox="0 0 500 128"
            className="w-full h-24 overflow-visible"
            aria-label="Animated football drill slalom diagram"
          >
            {/* Mini pitch penalty box & goal target on right */}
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

            {/* Dashed slalom dribble path weaving around 4 agility cones */}
            <path
              d="M 64 88 C 108 88, 118 46, 158 46 C 198 46, 210 92, 252 92 C 294 92, 306 46, 346 46 C 388 46, 408 68, 446 68"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            {/* Highlighted active trajectory glow */}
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

            {/* 4 Orange Training Cones */}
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

            {/* Stage Waypoint Rings */}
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

            {/* Moving Football Indicator */}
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

      {/* Bottom 5-Step Interactive Drill Loop (Zero Numbering) */}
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

/**
 * Panoramic Editorial Reason Card (Zero Numbering, Zero backdrop-blur)
 */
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
      className={`people-reason-card group relative overflow-hidden rounded-3xl bg-[#0a0d12] border transition-[transform,border-color,box-shadow] duration-300 ease-out flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
        isLime
          ? 'border-[#ccff00]/22 hover:border-[#ccff00]/80 hover:shadow-[0_24px_56px_rgba(204,255,0,0.16)]'
          : 'border-[#ff5500]/22 hover:border-[#ff5500]/80 hover:shadow-[0_24px_56px_rgba(255,85,0,0.18)]'
      }`}
    >
      {/* Cursor-following soft spotlight */}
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

      {/* Panoramic Football Action Header with Scroll Parallax */}
      <div className="relative h-44 w-full overflow-hidden">
        <div className="people-img-parallax absolute -inset-y-4 inset-x-0">
          <Image
            src={reason.image}
            alt={reason.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,13,18,0.16) 0%, rgba(10,13,18,0.52) 62%, #0a0d12 100%)',
          }}
        />

        {/* Football Domain Tag Capsule (No Numbers) */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center rounded-full px-4 py-1.5 font-display font-bold uppercase text-[11px] tracking-[0.2em] shadow-lg ${
              isLime ? 'bg-[#ccff00] text-black' : 'bg-[#ff5500] text-white'
            }`}
          >
            {reason.tag}
          </span>
        </div>

        {/* Floating Icon Badge */}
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

      {/* Card Body */}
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

export default function PeoplePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero Entrance (transform-only, zero opacity trap)
      gsap.from('.people-hero-stagger', {
        y: 28,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Continuous Sweeping Stadium Light Trails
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

      // Group Showcase & Narrative Flow Blocks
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

      // Dual-Stroke Serpentine Tactical Pass Line Behind the 6 Pro Advantage Cards
      const ropeLines = el.querySelectorAll<SVGPathElement>('.people-serpentine-rope');
      ropeLines.forEach((rope) => {
        const len = rope.getTotalLength();
        gsap.set(rope, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(rope, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.people-reasons-grid',
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.3,
          },
        });
      });

      // Choreographed 6 Pro Reason Cards + Scroll Parallax
      gsap.utils.toArray<HTMLElement>('.people-reason-card').forEach((card, idx) => {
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

      gsap.utils.toArray<HTMLElement>('.people-img-parallax').forEach((wrap) => {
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
      {/* HERO: NIGHT STADIUM + 11v11 TACTICAL PITCH                          */}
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

        {/* Coach's Tactical Chalkboard Play Overlay (Curved Runs & X/O Pressing Markers) */}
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

          {/* Football Leadership & Pro Demonstration Role Strip */}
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
      {/* SINGLE GROUP PHOTO SHOWCASE + ECOSYSTEM STORY + ONE GAME MANIFESTO  */}
      {/* =================================================================== */}
      <section className="relative pt-6 sm:pt-10 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#040608] via-[#080b11] to-[#07090d] overflow-hidden">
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

        <div className="relative z-10 max-w-7xl mx-auto space-y-8 sm:space-y-10">
          {/* 1. DEDICATED SINGLE GROUP PHOTO SHOWCASE BOX */}
          <div className="people-flow-block group relative rounded-[32px] overflow-hidden border border-white/15 bg-[#090c11] shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
            {/* Tactical Corner Pitch Brackets */}
            <span
              className="pointer-events-none absolute top-5 left-5 z-20 w-5 h-5 border-t-2 border-l-2 border-[#ccff00]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-5 right-5 z-20 w-5 h-5 border-t-2 border-r-2 border-[#ff5500]"
              aria-hidden="true"
            />

            {/* Wide Cinema Group Photo */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-[21/9] overflow-hidden">
              <Image
                src="/images/people/people-ecosystem.jpg"
                alt="The football professionals, coaches, technical experts, performance specialists and management team behind Brisk Pro Football Mastery"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />

              {/* Balanced stadium vignette keeping every person crystal clear */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,12,17,0.18) 0%, rgba(9,12,17,0.06) 52%, rgba(9,12,17,0.88) 96%, #090c11 100%)',
                }}
              />

              {/* Top-left Live Pitch Collective Badge */}
              <div className="absolute top-5 left-12 z-10 hidden sm:flex items-center gap-2.5 rounded-full bg-[#090c11]/88 border border-white/15 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
                <span className="font-display font-bold uppercase text-[11px] tracking-[0.22em] text-white">
                  THE BRISK FOOTBALL COLLECTIVE
                </span>
              </div>
            </div>

            {/* Integrated 5-Domain Football Expertise Bar Inside the Showcase Box */}
            <div className="relative z-10 px-6 sm:px-9 pb-6 sm:pb-8 pt-2 border-t border-white/10 bg-[#090c11]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] text-slate-300">
                  CONNECTED ACROSS EVERY SIDE OF THE PROFESSIONAL GAME
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {ECOSYSTEM_DOMAINS.map((dom) => {
                    const Icon = dom.icon;
                    const isLime = dom.accent === 'lime';
                    return (
                      <span
                        key={dom.label}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-display font-bold uppercase text-xs tracking-[0.16em] transition-transform duration-300 hover:-translate-y-0.5 ${
                          isLime
                            ? 'bg-[#ccff00]/12 border-[#ccff00]/45 text-[#ccff00]'
                            : 'bg-[#ff5500]/12 border-[#ff5500]/45 text-[#ff5500]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {dom.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 2. CONTINUOUS 2-COLUMN NARRATIVE CARDS (All 5 Paragraphs Verbatim) */}
          <div className="people-flow-block grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Card: Wider Community & 5 Sides of Football */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-[28px] bg-[#0a0d12]/95 border border-white/15 hover:border-[#ccff00]/55 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6 transition-colors shadow-[0_20px_55px_rgba(0,0,0,0.5)]">
              <div
                className="pointer-events-none absolute top-0 left-8 right-1/3 h-[2px] bg-gradient-to-r from-[#ccff00] to-transparent"
                aria-hidden="true"
              />
              <div className="space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                <p className="text-white font-semibold text-lg sm:text-xl leading-snug">
                  Brisk Pro Football Mastery is built around a wider community of football
                  professionals, connected to the highest levels of professional football
                  ecosystem.
                </p>
                <p>
                  This includes professional footballers, experienced coaches, football technical
                  experts, performance specialists, management professionals and other highly
                  experienced contributors who bring knowledge and insight from different areas of
                  the game.
                </p>
                <p>
                  Their experience and connections extend across the playing, coaching, technical,
                  performance and management sides of football — bringing Brisk closer to the
                  realities, standards and opportunities of the professional game.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <ShieldCheck className="w-5 h-5 text-[#ccff00] shrink-0" />
                <span className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] text-[#ccff00]">
                  REALITIES · STANDARDS · OPPORTUNITIES OF THE PRO GAME
                </span>
              </div>
            </div>

            {/* Right Card: Diverse Perspectives Around One Common Purpose */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#121722] via-[#0b0e14] to-[#090b10] border border-white/15 hover:border-[#ff5500]/60 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6 transition-colors shadow-[0_20px_55px_rgba(0,0,0,0.5)]">
              <div
                className="pointer-events-none absolute top-0 left-8 right-1/3 h-[2px] bg-gradient-to-r from-[#ff5500] to-transparent"
                aria-hidden="true"
              />
              <div className="space-y-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 px-4 py-1 font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ff5500]">
                  <Compass className="w-3.5 h-3.5" />
                  COLLECTIVE PERSPECTIVE
                </span>
                <p className="text-white font-medium">
                  Rather than being built around one individual or one area of expertise, Brisk
                  brings together different professional perspectives around one common purpose:
                  developing footballers to their highest potential.
                </p>
                <p>
                  The people connected to Brisk contribute their experience, knowledge, guidance
                  and professional perspective to help shape how players learn, train, develop and
                  prepare for the demands of the modern game.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-14 rounded-full bg-[#ff5500]" />
                <span className="h-1.5 w-6 rounded-full bg-[#ccff00]" />
              </div>
            </div>
          </div>

          {/* 3. TRIAD MANIFESTO BANNER: ONE GAME. MANY EXPERTS. ONE PURPOSE. */}
          <div className="people-flow-block relative overflow-hidden rounded-[32px] border border-[#ccff00]/35 bg-[#090c10] p-8 sm:p-12 lg:p-14 shadow-[0_26px_75px_rgba(0,0,0,0.6)]">
            <Image
              src="/images/people/people-huddle.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090c10]/94 via-[#090c10]/82 to-[#090c10]/94" />

            {/* Rotating Tactical Center-Circle Ring */}
            <svg
              viewBox="0 0 500 500"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-20 animate-[spin_44s_linear_infinite]"
              aria-hidden="true"
            >
              <circle
                cx="250"
                cy="250"
                r="210"
                fill="none"
                stroke="#ccff00"
                strokeWidth="1.2"
                strokeDasharray="10 14"
              />
              <circle
                cx="250"
                cy="250"
                r="145"
                fill="none"
                stroke="#ff5500"
                strokeWidth="1.2"
                strokeDasharray="6 10"
              />
            </svg>

            <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
              {/* 3-Part Connected Football Triad */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-5 lg:gap-7 pb-6 border-b border-white/15">
                <span className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[54px] leading-none text-white tracking-tight">
                  ONE GAME.
                </span>
                <span
                  className="hidden md:inline-block h-2.5 w-2.5 rounded-full bg-[#ff5500]"
                  aria-hidden="true"
                />
                <span className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[54px] leading-none text-[#ff5500] tracking-tight">
                  MANY EXPERTS.
                </span>
                <span
                  className="hidden md:inline-block h-2.5 w-2.5 rounded-full bg-[#ccff00]"
                  aria-hidden="true"
                />
                <span className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[54px] leading-none text-[#ccff00] tracking-tight">
                  ONE PURPOSE.
                </span>
              </div>

              <div className="space-y-3 max-w-4xl mx-auto">
                <p className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[34px] text-white leading-[1.08]">
                  To help develop better footballers, better athletes and{' '}
                  <span className="text-[#ccff00]">better-prepared professionals.</span>
                </p>
                <p className="text-base sm:text-xl text-slate-200 leading-relaxed">
                  Because the journey to professional football should be guided by people who
                  understand what the game demands at the highest level.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Gradient Continuity Bridge into Warm Tactical Pitch-Board Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-14 bg-gradient-to-b from-transparent to-[#f4f1e8]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* LEARN FROM THE REAL PLAYERS (Warm Tactical Pitch-Board #f4f1e8)     */}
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
          <TacticalEcosystemPitchCanvas theme="light" opacityClass="opacity-70" />

          <div className="people-scroll-ball hidden xl:block absolute top-20 -left-10 w-28 h-28 rounded-full overflow-hidden opacity-25 border-2 border-[#ff5500]/40">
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
          {/* Section Header */}
          <div className="people-flow-block text-center max-w-5xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm lg:text-base tracking-[0.2em] px-6 py-2.5 shadow-[0_0_24px_rgba(255,85,0,0.38)]">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              LEARN FROM THE REAL PLAYERS
            </span>

            <h2 className="font-display font-bold uppercase leading-[0.93] text-4xl sm:text-5xl lg:text-[64px] text-[#000000] tracking-tight">
              SEE HOW THE PROFESSIONALS DO IT.
              <br />
              <span className="text-[#ff5500]">THEN MAKE IT YOURS.</span>
            </h2>
          </div>

          {/* 2-Column Split: Verbatim Copy + Stage 1 Platform Card | Live Pro Drill Sequencer */}
          <div className="people-flow-block grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-[28px] bg-white/92 border border-black/10 p-7 sm:p-9 shadow-[0_18px_48px_rgba(15,23,42,0.08)] space-y-4">
                <p className="font-display font-bold uppercase text-2xl sm:text-[26px] text-[#000000] leading-[1.12]">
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

              {/* Stage 1 Individualized Video Demonstration Preview Card */}
              <div className="group relative overflow-hidden rounded-[26px] border border-black/15 bg-[#090c11] shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
                <div className="relative h-52 sm:h-60 w-full overflow-hidden">
                  <Image
                    src="/images/online-development/stage1-online.png"
                    alt="Stage 1 individualized football drill videos performed by real professional footballers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090c11] via-[#090c11]/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-bold uppercase text-xs tracking-[0.2em] text-[#ccff00]">
                      MOVEMENT · TECHNIQUE · SPEED · BODY POSITION · EXECUTION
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

        {/* Smooth Gradient Bridge Back into Dark Floodlit Stadium Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-transparent to-[#06080c]"
          aria-hidden="true"
        />
      </section>

      {/* =================================================================== */}
      {/* WHY LEARN FROM REAL PROFESSIONAL PLAYERS? + CLOSING MANIFESTO       */}
      {/* =================================================================== */}
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#06080c] via-[#090c12] to-[#050608] overflow-hidden">
        <TacticalEcosystemPitchCanvas theme="dark" opacityClass="opacity-45" />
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
          {/* Header */}
          <div className="people-flow-block text-center max-w-4xl mx-auto space-y-4">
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
          <div className="people-reasons-grid relative">
            <svg
              viewBox="0 0 1200 540"
              preserveAspectRatio="none"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="peopleRopeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
              {/* Fast translucent halo stroke */}
              <path
                className="people-serpentine-rope"
                d="M 180 135 L 1020 135 C 1140 135, 1140 405, 1020 405 L 180 405"
                fill="none"
                stroke="url(#peopleRopeGrad)"
                strokeWidth="12"
                strokeOpacity="0.22"
                strokeLinecap="round"
              />
              {/* Sharp neon core stroke */}
              <path
                className="people-serpentine-rope"
                d="M 180 135 L 1020 135 C 1140 135, 1140 405, 1020 405 L 180 405"
                fill="none"
                stroke="url(#peopleRopeGrad)"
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

          {/* CLOSING STADIUM TUNNEL MANIFESTO: NOT JUST A DRILL VIDEO */}
          <div className="people-flow-block relative overflow-hidden rounded-[32px] bg-[#080a0f] border border-[#ccff00]/35 p-8 sm:p-14 lg:p-16 shadow-[0_28px_80px_rgba(0,0,0,0.65)] text-center">
            <Image
              src="/images/values/value-10.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080a0f]/68 via-[#080a0f]/52 to-[#080a0f]/86" />

            {/* Rotating Tactical Rings & Flanking Scroll-Spinning Modern Footballs */}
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

            <div className="relative z-10 max-w-4xl mx-auto space-y-6">
              <h3 className="font-display font-bold uppercase leading-[0.96] text-3xl sm:text-5xl lg:text-[56px] text-white">
                NOT JUST A DRILL VIDEO.
                <br />
                <span className="text-[#ccff00]">A PROFESSIONAL EXAMPLE TO LEARN FROM.</span>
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

              {/* 3-Beat Closing Stamp */}
              <div className="pt-6 border-t border-white/15 flex flex-col items-center gap-6">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl tracking-tight">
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

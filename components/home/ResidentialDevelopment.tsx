'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Users,
  ShieldCheck,
  Sun,
  Dumbbell,
  Apple,
  BookOpen,
  Brain,
  Moon,
  Globe,
  Flag,
  CheckCircle2,
  ArrowRight,
  Info,
  Trophy,
} from 'lucide-react';
import { STAGE_TWO_CONTENT } from '@/data/features';
import { BriskButton } from '@/components/shared/Button';
import { RESIDENTIAL_18_ITEMS } from '@/components/journey/JourneyDetails';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';

gsap.registerPlugin(ScrollTrigger);

interface ResidentialDevelopmentProps {
  onOpenEnquiry: () => void;
}

const TEN_MODEL_PILLARS = [
  'Football Development',
  'Academic Education',
  'Strength & Conditioning',
  'Sports Nutrition',
  'Physiotherapy & Recovery',
  'Football IQ & Mental Development',
  'Professional Coaching & Mentorship',
  'High-Level Competition',
  'Professional Football Exposure',
  'Career & Trial Opportunities',
];

const DAILY_ROUTINE = [
  {
    slot: 'MORNING',
    activity: 'Academic Schooling',
    detail: 'Recognized curriculum, classroom learning & assessments',
    icon: Sun,
  },
  {
    slot: 'AFTERNOON',
    activity: 'Football Training',
    detail: 'Technical, tactical & position-specific pitch sessions',
    icon: Trophy,
  },
  {
    slot: 'LATER SESSION',
    activity: 'Strength & Conditioning',
    detail: 'Speed, power, agility & individualized gym development',
    icon: Dumbbell,
  },
  {
    slot: 'RECOVERY',
    activity: 'Nutrition + Physiotherapy',
    detail: 'Refuelling, mobility, load management & recovery',
    icon: Apple,
  },
  {
    slot: 'EVENING',
    activity: 'Study & Academic Support',
    detail: 'Structured homework, exam prep & progress monitoring',
    icon: BookOpen,
  },
  {
    slot: 'FOOTBALL IQ',
    activity: 'Tactical & Match Analysis',
    detail: 'Game intelligence, video review & decision-making',
    icon: Brain,
  },
  {
    slot: 'NIGHT',
    activity: 'Recovery & Sleep',
    detail: 'Disciplined rest & athlete sleep optimization',
    icon: Moon,
  },
];

interface ResidentialDetailItem {
  num: string;
  title: string;
  tagline: string;
  desc: string;
  bullets: string[];
}

const RESIDENTIAL_CATEGORIES: Record<
  'academics' | 'performance' | 'proExposure' | 'pathway',
  { label: string; items: ResidentialDetailItem[] }
> = {
  academics: {
    label: '01 · Education & Athlete Lifestyle (1–4)',
    items: [
      {
        num: '01',
        title: 'REGULAR ACADEMIC SCHOOLING',
        tagline: 'Your Education Should Never Stop',
        desc: 'Develop the Footballer. Educate the Person. Prepare for Life. Access to a recognized school curriculum working in harmony with football development.',
        bullets: [
          'Regular school curriculum & classroom learning',
          'Mathematics, examinations & assessments',
          'Academic progress monitoring & study periods',
        ],
      },
      {
        num: '02',
        title: 'A BALANCED DAILY ROUTINE',
        tagline: 'Structured Athlete-Student Timetable',
        desc: 'Every day is tailored around age group, school schedule, training load, competition calendar and individual player needs.',
        bullets: [
          'Morning schooling → Afternoon pitch training',
          'S&C, Nutrition & Physiotherapy recovery blocks',
          'Evening study support, Football IQ & Night sleep',
        ],
      },
      {
        num: '03',
        title: 'ACADEMIC PERFORMANCE SUPPORT',
        tagline: 'Disciplined Footballer, Disciplined Student',
        desc: 'Structured off-pitch academic mentorship ensuring young athletes excel in the classroom as well as on the grass.',
        bullets: [
          'Study planning & homework guidance',
          'Examination preparation & time management',
          'Balancing school & continuous progress monitoring',
        ],
      },
      {
        num: '04',
        title: 'LIVE THE FOOTBALLER’S LIFESTYLE',
        tagline: 'Every Part of the Day Builds the Athlete',
        desc: 'An immersive residential environment integrating training, schooling, recovery, nutrition, tactical study and personal discipline.',
        bullets: [
          'Pro training, schooling, S&C & sports nutrition',
          'Tactical development & match preparation',
          'Performance monitoring, rest & lifestyle management',
        ],
      },
    ],
  },
  performance: {
    label: '02 · Elite Pitch & Sports Science (5–8)',
    items: [
      {
        num: '05',
        title: 'ELITE FOOTBALL TRAINING',
        tagline: 'Train With Purpose. Train With Progression.',
        desc: 'Intensive progressive sessions tailored to age, position, playing level, physical profile and tactical objectives.',
        bullets: [
          'Technical: Ball mastery, first touch, passing, dribbling, finishing, 1v1s',
          'Tactical: Positional play, transitions, set pieces, match analysis',
          'Position-Specific specialized role training',
        ],
      },
      {
        num: '06',
        title: 'PROFESSIONAL STRENGTH & CONDITIONING',
        tagline: 'Build a Body That Can Handle Professional Football',
        desc: 'Qualified S&C specialists progressively manage training loads according to age and development stage.',
        bullets: [
          'Strength, speed, acceleration & explosive power',
          'Agility, mobility, balance & coordination',
          'Endurance & football-specific conditioning',
        ],
      },
      {
        num: '07',
        title: 'SPORTS SCIENCE, RECOVERY & INJURY PREVENTION',
        tagline: 'Train. Recover. Adapt. Perform.',
        desc: 'Professional football is not only about training harder — it is about training intelligently.',
        bullets: [
          'Recovery, mobility & injury prevention',
          'Load management & physical assessments',
          'Sports physiotherapy & sleep education',
        ],
      },
      {
        num: '08',
        title: 'INDIVIDUALIZED SPORTS NUTRITION',
        tagline: 'Fuel Your Performance',
        desc: 'Teaching young athletes not simply what to eat, but how professionals fuel performance and recovery.',
        bullets: [
          'Daily, training-day & match-day nutrition',
          'Recovery nutrition & hydration strategies',
          'Body composition & performance targets',
        ],
      },
    ],
  },
  proExposure: {
    label: '03 · Pro Coaches, Players & Matches (9–14)',
    items: [
      {
        num: '09',
        title: 'TRAIN WITH PROFESSIONAL COACHES',
        tagline: 'Learn From People Who Have Been There',
        desc: 'Sessions, workshops and direct coaching from experienced football professionals who have excelled in the game.',
        bullets: [
          'Professional training standards & tactical thinking',
          'Match preparation & player mentality',
          'Professional discipline & career realities',
        ],
      },
      {
        num: '10',
        title: 'INTERACT WITH PROFESSIONAL FOOTBALLERS',
        tagline: 'Bring the Professional Game Closer',
        desc: 'Direct interactions helping young players understand the real mindset and lifestyle of pro football.',
        bullets: [
          'Player interaction & mentorship sessions',
          'Training visits, workshops & football discussions',
          'Career conversations & selected meet-ups',
        ],
      },
      {
        num: '11',
        title: 'TRAIN ALONGSIDE PROFESSIONAL PLAYERS',
        tagline: 'See the Standard. Experience the Intensity.',
        desc: 'At selected opportunities (subject to eligibility & scheduling), train directly alongside pro footballers.',
        bullets: [
          'Professional training intensity & speed of play',
          'Decision-making under real pressure',
          'Understanding the jump from youth to pro football',
        ],
      },
      {
        num: '12',
        title: 'PRACTICE MATCHES AGAINST PRO TEAMS',
        tagline: 'Training Prepares You. Competition Reveals You.',
        desc: 'Competitive fixtures against professional clubs, pro development squads and high-level opposition.',
        bullets: [
          'Higher match intensity & physical competition',
          'Faster decision-making & tactical challenges',
          'Play. Compete. Adapt. Improve.',
        ],
      },
      {
        num: '13',
        title: 'MATCH ANALYSIS & PERFORMANCE REVIEW',
        tagline: 'Every Match Becomes an Opportunity to Learn',
        desc: 'Coaches break down performances so individual development plans evolve continuously.',
        bullets: [
          'What did you do well & where did you struggle?',
          'Which decisions could have been better?',
          'Clear action priorities before the next match',
        ],
      },
      {
        num: '14',
        title: 'FOOTBALL IQ & PROFESSIONAL EDUCATION',
        tagline: 'Players Who Understand Professional Football',
        desc: 'Developing complete tactical, mental and off-pitch intelligence for modern careers.',
        bullets: [
          'Football IQ, tactical & positional analysis',
          'Leadership, communication & mental preparation',
          'Professional behaviour, media awareness & career planning',
        ],
      },
    ],
  },
  pathway: {
    label: '04 · Character, Ecosystem & Trials (15–18)',
    items: [
      {
        num: '15',
        title: 'PERSONALITY & PROFESSIONAL DEVELOPMENT',
        tagline: 'Develop the Person. Develop the Player.',
        desc: 'Talent alone is not enough — building the character required to thrive in professional environments.',
        bullets: [
          'Discipline, confidence, responsibility & resilience',
          'Leadership, teamwork & time management',
          'Professional conduct, communication & respect',
        ],
      },
      {
        num: '16',
        title: 'EXPOSURE TO THE FOOTBALL ECOSYSTEM',
        tagline: 'Understand How Pro Football Works Beyond the Pitch',
        desc: 'Structured introduction to the wider professional football industry and decision-makers.',
        bullets: [
          'Professional clubs, coaches & scouts',
          'Football experts, player representatives & agents',
          'Performance specialists & football organizations',
        ],
      },
      {
        num: '17',
        title: 'EXCLUSIVE TRIAL OPPORTUNITIES',
        tagline: 'From Development → Exposure → Opportunity',
        desc: 'Eligible students gain access to exclusive trial pathways in India and internationally through Brisk’s network.',
        bullets: [
          'INDIA: Trials & assessments with pro and high-level clubs',
          'BEYOND INDIA: International club environments where partnerships exist',
          'Subject to performance, age eligibility & club selection',
        ],
      },
      {
        num: '18',
        title: 'THE BRISK PERFORMANCE REVIEW',
        tagline: 'Continuous 7-Dimension Athlete Evaluation',
        desc: 'Ongoing holistic review determining achievements, improvement areas and readiness for the next level.',
        bullets: [
          'Technical → Tactical → Physical → Mental',
          'Nutritional → Match Performance → Pro Development',
          'Guides appropriate trial & career progression decisions',
        ],
      },
    ],
  },
};

type CategoryKey = keyof typeof RESIDENTIAL_CATEGORIES;

function buildPillarCardTexture(index: number, title: string, items: string[]): string {
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Solid Brand Orange Top Accent Bar (no rainbow gradient)
  ctx.fillStyle = '#ff5500';
  ctx.fillRect(0, 0, canvas.width, 10);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  ctx.fillStyle = '#ccff00';
  ctx.font = '800 32px sans-serif';
  ctx.fillText(String(index + 1).padStart(2, '0'), 44, 74);

  ctx.fillStyle = '#ff5500';
  ctx.beginPath();
  ctx.arc(canvas.width - 52, 62, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 36px sans-serif';
  const words = title.toUpperCase().split(' ');
  let line = '';
  let y = 142;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > canvas.width - 88) {
      ctx.fillText(line, 44, y);
      line = word;
      y += 44;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, 44, y);
    y += 44;
  }

  ctx.fillStyle = 'rgba(255, 85, 0, 0.55)';
  ctx.fillRect(44, y - 14, 96, 3);

  let itemY = y + 36;
  ctx.font = '500 24px sans-serif';
  for (const point of items) {
    ctx.fillStyle = '#ccff00';
    ctx.beginPath();
    ctx.arc(54, itemY - 7, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e2e8f0';
    const pWords = point.split(' ');
    let pLine = '';
    for (const pw of pWords) {
      const pTest = pLine ? `${pLine} ${pw}` : pw;
      if (ctx.measureText(pTest).width > canvas.width - 128) {
        ctx.fillText(pLine, 78, itemY);
        pLine = pw;
        itemY += 32;
      } else {
        pLine = pTest;
      }
    }
    if (pLine) {
      ctx.fillText(pLine, 78, itemY);
      itemY += 46;
    }
  }

  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '700 18px sans-serif';
  ctx.fillText('BRISK RESIDENTIAL DEVELOPMENT', 44, canvas.height - 42);

  return canvas.toDataURL('image/png');
}

export function ResidentialPillarsCanvasBg() {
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

    const nodes = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * (canvas.parentElement?.clientWidth || 1200),
      y: Math.random() * (canvas.parentElement?.clientHeight || 1200),
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      phase: i * 0.6,
    }));

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle repeating tactical pitch rings down the background
      ctx.strokeStyle = 'rgba(255, 85, 0, 0.10)';
      ctx.lineWidth = 1.5;
      for (let y = 300; y < h; y += 650) {
        ctx.beginPath();
        ctx.arc(w / 2, y, 160, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(w - 40, y);
        ctx.stroke();
      }

      // Moving player nodes & passing lanes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 20 || a.x > w - 20) a.vx *= -1;
        if (a.y < 20 || a.y > h - 20) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 260) {
            const alpha = (1 - dist / 260) * 0.25;
            ctx.strokeStyle = `rgba(255, 85, 0, ${alpha})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 85, 0, 0.45)' : 'rgba(0, 0, 0, 0.25)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing animated footballs travelling across the pitch (fast alpha halo)
      const ballX = ((Math.sin(time * 0.0006) + 1) / 2) * (w - 100) + 50;
      const ballY = ((Math.cos(time * 0.0004) + 1) / 2) * (h - 100) + 50;
      drawGlowDot(ctx, ballX, ballY, 7, '#ff5500', 1);
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

export function ResidentialDevelopment({ onOpenEnquiry }: ResidentialDevelopmentProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.s2-routine-progress',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.s2-routine-track',
            start: 'top 85%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );
      const scurve = el.querySelector<SVGPathElement>('.s2-scurve-path');
      if (scurve) {
        const len = scurve.getTotalLength();
        gsap.set(scurve, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(scurve, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: scurve,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.7,
          },
        });
      }

      gsap.fromTo(
        '.s2-scroll-ball-wrap',
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 0.3,
          scrollTrigger: {
            trigger: '.s2-pillars-wrap',
            start: 'top 65%',
            end: 'bottom 35%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.to('.s2-scroll-ball', {
        rotation: 720,
        ease: 'none',
        scrollTrigger: {
          trigger: '.s2-pillars-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.utils.toArray<HTMLElement>('.s2-pillar-card').forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -36 : 36,
          y: 20,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const reviewChain = [
    'Technical',
    'Tactical',
    'Physical',
    'Mental',
    'Nutritional',
    'Match Performance',
    'Professional Development',
  ];

  return (
    <section
      ref={sectionRef}
      id="residential-development"
      className="relative bg-[#f3f1eb] text-[#000000] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle Pitch & Paper Dot-Grid Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20 sm:space-y-24">
        {/* ================================================================= */}
        {/* 1. HEADER + COMPLETE MODEL PILLAR BADGES                          */}
        {/* ================================================================= */}
        <div className="relative space-y-10">
          {/* Subtle Light-Theme Animated Tactical Pitch Rings & Passing Arcs */}
          <div className="pointer-events-none absolute -inset-x-6 -top-10 h-[440px] overflow-hidden" aria-hidden="true">
            <div
              className="absolute -top-16 left-[12%] w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.09) 0%, transparent 70%)' }}
            />
            <div
              className="absolute top-6 right-[10%] w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(101,163,13,0.11) 0%, transparent 70%)' }}
            />
            <svg
              viewBox="0 0 600 600"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[600px] sm:h-[600px] opacity-25 animate-[spin_64s_linear_infinite]"
            >
              <circle cx="300" cy="300" r="255" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="10 14" />
              <circle cx="300" cy="300" r="185" fill="none" stroke="#65a30d" strokeWidth="1.1" strokeDasharray="6 12" />
            </svg>
            <svg
              viewBox="0 0 1200 380"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full opacity-45"
            >
              <path d="M-20 320 Q 300 40, 600 200 T 1220 70" stroke="#65a30d" strokeWidth="1.5" strokeDasharray="7 10" />
              <path d="M-20 110 Q 340 350, 640 175 T 1220 295" stroke="#ff5500" strokeWidth="1.4" strokeDasharray="6 11" />
              <circle cx="220" cy="175" r="4.5" fill="#65a30d" className="animate-pulse" />
              <circle cx="980" cy="145" r="4.5" fill="#ff5500" className="animate-pulse" />
            </svg>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <div className="space-y-4">
              <div>
                <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-sm sm:text-base tracking-[0.2em] px-6 py-2 shadow-[0_0_22px_rgba(255,85,0,0.35)]">
                  STAGE 02
                </span>
              </div>
              <p className="font-display font-bold uppercase leading-tight text-2xl sm:text-3xl lg:text-[34px] tracking-wide sm:whitespace-nowrap text-[#65a30d]">
                BRISK RESIDENTIAL DEVELOPMENT CENTER
                <span className="block mx-auto mt-2 h-[2px] w-24 bg-[#65a30d]/70 rounded-full" />
              </p>

              <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000]">
                <span className="block">WHERE FOOTBALL DEVELOPMENT MEETS</span>
                <span className="block text-[#ff5500] mt-1">
                  <span className="block">EDUCATION, LIFE &amp;</span>
                  <span className="block">THE PROFESSIONAL GAME.</span>
                </span>
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              <p className="text-base sm:text-[17px] text-slate-800 leading-relaxed font-medium">
                <span className="font-bold text-[#16a34a]">Stage 1</span> is designed to build the
                player’s foundation through{' '}
                <strong className="text-[#000000]">
                  personalized, structured and professionally supervised development.
                </strong>
              </p>
              <p className="text-base sm:text-[17px] text-slate-800 leading-relaxed font-medium">
                <span className="font-bold text-[#ff5500]">Stage 2</span> takes the player into a
                complete development environment{' '}
                <strong className="text-[#000000]">
                  — combining professional football training, regular academic schooling, sports
                  science, personal development and exposure to the professional football world.
                </strong>
              </p>
              <p className="text-base sm:text-[17px] text-slate-800 leading-relaxed font-medium">
                At the Brisk Residential Development Center, players don’t simply live at an
                academy. They study, train, compete, recover, learn and grow in an environment
                designed to prepare them for both professional football and life beyond football.
              </p>
            </div>
          </div>

          {/* 3 Stage 2 Core Promise Cards (Between Subtext and Campus Image) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                num: '01',
                text: 'Where development becomes preparation.',
                accent: '#ff5500',
              },
              {
                num: '02',
                text: 'Where potential is transformed into performance.',
                accent: '#ccff00',
              },
              {
                num: '03',
                text: 'Where every day is designed to bring the player closer to the professional game.',
                accent: '#ff5500',
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl bg-[#000000] border border-black/15 p-6 flex items-start gap-4 shadow-lg"
              >
                <ShieldCheck
                  className="w-6 h-6 flex-shrink-0 mt-0.5"
                  style={{ color: pillar.accent }}
                />
                <p className="font-display font-bold uppercase text-lg sm:text-xl text-white leading-snug">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>

          {/* Full-Width Academy Campus Visual */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[280px] sm:min-h-[380px] rounded-3xl overflow-hidden border border-[#000000]/15 bg-[#000000] shadow-2xl">
            <Image
              src="/images/stage-2-residential.jpg"
              alt={STAGE_TWO_CONTENT.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

        </div>


        {/* 18-Part Residential Curriculum Grid */}
        <div className="space-y-8 pt-2">
          <div className="max-w-6xl mx-auto text-center space-y-2">
            <h3 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[64px] text-[#000000]">
              <span className="block">EVERY PILLAR OF STAGE 2</span>
              <span className="block mx-auto my-3 h-[2px] w-20 bg-[#65a30d] rounded-full" aria-hidden="true" />
              <span className="block text-[#ff5500]">LIFE &amp; TRAINING.</span>
            </h3>
          </div>

          <div className="s2-pillars-wrap relative py-8">
            {/* Fixed Screen-Centered Scroll-Spinning Modern Match Ball Cutout */}
            <div
              className="s2-scroll-ball-wrap pointer-events-none fixed inset-0 flex justify-center items-center z-0 opacity-0"
              aria-hidden="true"
            >
              <div className="s2-scroll-ball relative w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full overflow-hidden opacity-20 ring-2 ring-[#ff5500]/30 shadow-[0_0_50px_rgba(255,85,0,0.18)]">
                <Image
                  src="/images/brisk-modern-ball.jpg"
                  alt=""
                  fill
                  sizes="440px"
                  className="object-cover scale-[1.12]"
                />
              </div>
            </div>

            {/* Scroll-Drawn Winding S-Curve SVG Path (Desktop) */}
            <svg
              className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-40 h-full"
              viewBox="0 0 160 1800"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 80 0 C 145 50, 145 100, 80 150 C 15 200, 15 250, 80 300 C 145 350, 145 400, 80 450 C 15 500, 15 550, 80 600 C 145 650, 145 700, 80 750 C 15 800, 15 850, 80 900 C 145 950, 145 1000, 80 1050 C 15 1100, 15 1150, 80 1200 C 145 1250, 145 1300, 80 1350 C 15 1400, 15 1450, 80 1500 C 145 1550, 145 1600, 80 1650 C 15 1700, 15 1750, 80 1800"
                stroke="rgba(255, 85, 0, 0.18)"
                strokeWidth="3"
              />
              <path
                className="s2-scurve-path"
                d="M 80 0 C 145 50, 145 100, 80 150 C 15 200, 15 250, 80 300 C 145 350, 145 400, 80 450 C 15 500, 15 550, 80 600 C 145 650, 145 700, 80 750 C 15 800, 15 850, 80 900 C 145 950, 145 1000, 80 1050 C 15 1100, 15 1150, 80 1200 C 145 1250, 145 1300, 80 1350 C 15 1400, 15 1450, 80 1500 C 145 1550, 145 1600, 80 1650 C 15 1700, 15 1750, 80 1800"
                stroke="#ff5500"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 space-y-8 lg:space-y-0">
            {RESIDENTIAL_18_ITEMS.map((item, idx) => {
              const isDark = idx % 2 === 0;
              const isFeatured = item.num === '09' || item.num === '10';
              const useDarkSurface = isDark || isFeatured;
              const imgMap: Record<string, string> = {
                '01': '/images/stage2/s2-01-schooling.jpg',
                '02': '/images/stage2/s2-02-routine.jpg',
                '03': '/images/stage2/s2-03-academic.jpg',
                '04': '/images/stage2/s2-04-lifestyle.jpg',
                '05': '/images/stage2/s2-05-training.jpg',
                '06': '/images/stage2/s2-06-strength.jpg',
                '07': '/images/stage2/s2-07-recovery.jpg',
                '08': '/images/stage2/s2-08-nutrition.jpg',
                '09': '/images/stage2/s2-09-coaches.jpg',
                '10': '/images/stage2/s2-10-players.jpg',
                '11': '/images/stage2/s2-11-train-pros.jpg',
                '12': '/images/pillars/pillar-12.jpg',
                '13': '/images/stage2/s2-13-analysis.jpg',
                '14': '/images/stage2/s2-14-football-iq.jpg',
                '15': '/images/pillars/pillar-04.jpg',
                '16': '/images/pillars/pillar-12.jpg',
                '17': '/images/pillars/pillar-11.jpg',
                '18': '/images/pillars/pillar-13.jpg',
              };
              const bgImg = imgMap[item.num] || '/images/pillars/pillar-05.jpg';

              return (
                <div
                  key={item.num}
                  className={`relative flex items-center lg:justify-between ${
                    isDark ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } ${idx > 0 ? 'lg:-mt-56' : ''}`}
                >
                  {/* Numbered Circular Node on S-Curve */}
                  <div
                    className={`hidden lg:flex absolute left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full items-center justify-center font-display font-bold text-base tabular-nums ring-4 ring-[#f3f1eb] shadow-lg ${
                      isFeatured
                        ? 'bg-[#ccff00] text-[#000000] scale-125 shadow-[0_0_28px_rgba(204,255,0,0.75)] animate-pulse'
                        : isDark
                        ? 'bg-[#000000] text-[#ccff00] border border-[#ccff00]/60'
                        : 'bg-[#ff5500] text-white'
                    }`}
                  >
                    {item.num}
                  </div>

                  <div
                    className={`s2-pillar-card will-change-transform w-full lg:w-[calc(50%-3.5rem)] group relative overflow-hidden rounded-3xl p-7 sm:p-10 transition-colors duration-200 ${
                      isFeatured
                        ? item.num === '09'
                          ? 'bg-gradient-to-br from-[#142006] via-[#070b0f] to-[#000000] text-white border-2 border-[#ccff00] shadow-[0_16px_48px_rgba(204,255,0,0.22)]'
                          : 'bg-gradient-to-br from-[#260e03] via-[#0d0705] to-[#000000] text-white border-2 border-[#ff5500] shadow-[0_16px_48px_rgba(255,85,0,0.24)]'
                        : isDark
                        ? 'bg-[#05080c] text-white border border-white/15'
                        : 'bg-white text-[#000000] border border-black/10 shadow-sm'
                    }`}
                  >
                  {/* Premium Atmospheric Background Image + Scrim + Lightweight Radial Glows */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    <Image
                      src={bgImg}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className={`object-cover transform-gpu transition-transform duration-700 ease-out group-hover:scale-105 ${
                        item.num === '07' || item.num === '10' ? 'object-[92%_22%]' : 'object-[50%_22%]'
                      } ${
                        useDarkSurface ? 'opacity-85' : 'opacity-65'
                      }`}
                    />
                    <div
                      className={`absolute inset-0 ${
                        useDarkSurface
                          ? 'bg-gradient-to-r from-[#000000]/80 via-[#000000]/42 to-[#000000]/12'
                          : 'bg-gradient-to-r from-white/88 via-white/55 to-white/20'
                      }`}
                    />
                    {/* Zero-Filter Radial Ambient Glows & Tactical Corner Ring */}
                    <div
                      className="absolute -top-24 -right-24 h-80 w-80 rounded-full"
                      style={{
                        background: useDarkSurface
                          ? 'radial-gradient(circle, rgba(204,255,0,0.18) 0%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(255,85,0,0.15) 0%, transparent 70%)',
                      }}
                    />
                    <div
                      className={`absolute -right-20 -bottom-20 h-72 w-72 rounded-full border border-dashed ${
                        useDarkSurface ? 'border-[#ccff00]/22' : 'border-[#ff5500]/22'
                      }`}
                    />
                  </div>

                  <div className="relative z-10 space-y-8">
                    {item.num === '09' && (
                      <div className="inline-flex items-center gap-2 rounded-full font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-5 py-2 bg-[#ccff00] text-[#000000] shadow-[0_0_28px_rgba(204,255,0,0.6)]">
                        <span>★ ELITE COACHING ACCESS</span>
                      </div>
                    )}
                    <div className="max-w-4xl space-y-3">
                      <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                        // PILLAR {item.num}
                      </p>
                      <h3 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl">
                        {item.title}
                      </h3>
                      <p
                        className={`font-display font-bold uppercase text-lg sm:text-xl leading-snug ${
                          useDarkSurface ? 'text-[#ccff00]' : 'text-[#ff5500]'
                        }`}
                      >
                        {item.tagline}
                      </p>
                    </div>

                    <p
                      className={`text-base sm:text-lg leading-relaxed max-w-4xl ${
                        useDarkSurface ? 'text-slate-200' : 'text-slate-800'
                      }`}
                    >
                      {item.desc}
                    </p>

                    {item.num !== '17' ? (
                      <div className="flex flex-wrap gap-2.5 pt-2">
                        {item.bullets.map((b) => (
                          <div
                            key={b}
                            className={`rounded-xl px-4 py-2.5 border text-sm sm:text-[15px] font-medium inline-flex items-start gap-2.5 leading-snug ${
                              isDark || isFeatured
                                ? 'bg-[#0d1117]/90 border-white/15 text-slate-100'
                                : 'bg-[#f3f1eb] border-black/10 text-slate-900'
                            }`}
                          >
                            <span
                              className={`mt-1.5 h-2 w-2 rounded-full flex-shrink-0 ${
                                isDark || isFeatured ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                              }`}
                            />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-4 pt-2">
                        <div className="flex flex-wrap gap-2.5">
                          {item.bullets.slice(0, 2).map((b) => (
                            <div
                              key={b}
                              className="rounded-xl px-4 py-2.5 border text-sm sm:text-[15px] font-medium inline-flex items-start gap-2.5 leading-snug bg-[#0d1117]/90 border-white/15 text-slate-100"
                            >
                              <span className="mt-1.5 h-2 w-2 rounded-full flex-shrink-0 bg-[#ccff00]" />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/[0.05] border border-white/15 px-4 py-3">
                          {['FROM DEVELOPMENT', 'EXPOSURE', 'OPPORTUNITY'].map((step, idx) => (
                            <React.Fragment key={step}>
                              <span
                                className={`font-display font-bold uppercase text-sm sm:text-base tracking-wider ${
                                  idx === 0
                                    ? 'text-[#ccff00]'
                                    : idx === 1
                                      ? 'text-white'
                                      : 'text-[#ff5500]'
                                }`}
                              >
                                {step}
                              </span>
                              {idx < 2 && <ArrowRight className="w-4 h-4 text-[#ff5500] shrink-0" />}
                            </React.Fragment>
                          ))}
                        </div>

                        <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-wider leading-relaxed">
                          <span className="block sm:whitespace-nowrap">
                            <span className="text-[#ccff00]">Train at Brisk.</span>{' '}
                            <span className="text-white">Develop at Brisk.</span>{' '}
                            <span className="text-[#ff5500]">Compete at Brisk.</span>
                          </span>
                          <span className="block sm:whitespace-nowrap">
                            <span className="text-[#ccff00]">Get exposed to the football world.</span>{' '}
                            <span className="text-white">Earn your opportunity.</span>
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                  </div>
                  <div className="hidden lg:block lg:w-[calc(50%-3.5rem)]" />
                </div>
              );
            })}
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* ================================================================= */}
          {/* 10 Interconnected Pillars — Architectural Bento Grid (No Numbering) */}
          <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                  // THE COMPLETE RESIDENTIAL ECOSYSTEM
                </p>
                <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#000000] leading-tight">
                  THE RESIDENTIAL PROGRAMME IS BUILT AROUND{' '}
                  <span className="text-[#ff5500]">INTERCONNECTED PILLARS.</span>
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {TEN_MODEL_PILLARS.map((p) => (
                <div
                  key={p}
                  className="group relative rounded-2xl bg-[#f3f1eb] hover:bg-[#000000] border border-black/8 hover:border-[#ccff00]/60 p-4 sm:p-5 flex flex-col justify-between gap-4 min-h-[96px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="h-1.5 w-6 rounded-full bg-[#ff5500] group-hover:bg-[#ccff00] transition-colors" />
                    <span className="h-2 w-2 rounded-full bg-black/15 group-hover:bg-[#ccff00] transition-colors" />
                  </div>
                  <span className="font-display font-bold uppercase text-sm sm:text-[15px] leading-snug text-[#000000] group-hover:text-white transition-colors">
                    {p}
                  </span>
                </div>
              ))}
            </div>
          </div>
        {/* 5. THE BRISK PROMISE FINALE BANNER                                */}
        {/* ================================================================= */}
        <div className="rounded-[32px] bg-[#000000] text-white py-14 sm:py-20 lg:py-24 px-8 sm:px-12 lg:px-14 space-y-10 shadow-2xl border border-black">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-2xl sm:text-4xl leading-none tracking-tight px-8 py-3.5 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
              BRISK PROMISE
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl leading-[0.95] text-white">
                WE DON’T ASK A YOUNG PLAYER TO CHOOSE BETWEEN EDUCATION AND FOOTBALL.
                <span className="block text-[#ccff00] whitespace-nowrap mt-1">
                  WE BUILD BOTH.
                </span>
              </h3>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                Because the objective isn’t simply to create a footballer who can play — it is to
                develop a well-educated, disciplined, physically prepared, tactically intelligent
                and professionally prepared individual.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col lg:items-end text-left lg:text-right space-y-1.5 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
              <span className="font-display font-bold uppercase text-3xl sm:text-4xl text-white">
                A STUDENT.
              </span>
              <span className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#ccff00]">
                AN ATHLETE.
              </span>
              <span className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#ff5500]">
                A FOOTBALLER.
              </span>
              <span className="font-display font-bold uppercase text-3xl sm:text-4xl text-white">
                A PROFESSIONAL IN THE MAKING.
              </span>
            </div>
          </div>

          <p className="text-center text-sm sm:text-base lg:text-lg font-display font-bold uppercase tracking-wider pt-4 border-t border-white/15 lg:whitespace-nowrap">
            <span className="text-[#ccff00]">Where Education Meets Football</span>
            <span className="text-zinc-500"> · </span>
            <span className="text-white">Where Training Meets Opportunity</span>
            <span className="text-zinc-500"> · </span>
            <span className="text-[#ff5500]">Where Potential Meets the Professional Game.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

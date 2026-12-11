'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Users,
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

export function ResidentialDevelopment({ onOpenEnquiry }: ResidentialDevelopmentProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('academics');
  const [galleryItems, setGalleryItems] = useState<
    Array<{ image: string; text: string; description: string }>
  >([]);

  useEffect(() => {
    const built = STAGE_TWO_CONTENT.pillars.map((pillar, idx) => ({
      image: buildPillarCardTexture(idx, pillar.title, pillar.items),
      text: pillar.title,
      description: pillar.items.join(' • '),
    }));
    setGalleryItems(built);
  }, []);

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
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[#ff5500] font-black text-xl leading-none">//</span>
                <span className="bg-[#ff5500] text-white font-display font-bold uppercase text-xs px-3 py-1 rounded">
                  STAGE 02
                </span>
                <span className="font-display font-bold tracking-[0.2em] text-xs sm:text-sm uppercase text-[#000000]">
                  BRISK RESIDENTIAL DEVELOPMENT CENTER
                </span>
              </div>

              <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[62px] text-[#000000]">
                WHERE FOOTBALL DEVELOPMENT MEETS{' '}
                <span className="text-[#ff5500]">EDUCATION, LIFE & THE PRO GAME.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-base sm:text-[17px] text-slate-800 leading-relaxed font-medium">
                <span className="font-bold text-[#ff5500]">Stage 1</span> is designed to build the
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
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 border border-[#ff5500] bg-[#ff5500]/10 text-[#ff5500] font-display font-bold uppercase tracking-wider text-xs px-4 py-2 rounded-full">
                  <Users className="w-4 h-4" />
                  <span>INVITATION-BASED PROGRAMME</span>
                </div>
                <BriskButton variant="lime" onClick={onOpenEnquiry}>
                  {STAGE_TWO_CONTENT.cta}
                </BriskButton>
              </div>
            </div>
          </div>

          {/* Full-Width Academy Campus Visual */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[280px] sm:min-h-[380px] rounded-3xl overflow-hidden border border-[#000000]/15 bg-[#000000] shadow-2xl">
            <Image
              src={STAGE_TWO_CONTENT.image}
              alt={STAGE_TWO_CONTENT.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <span className="bg-[#000000]/85 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#ccff00]">
                THE BRISK COMPLETE PLAYER DEVELOPMENT MODEL
              </span>
              <span className="bg-[#ff5500] text-white rounded-full px-4 py-1.5 text-xs font-display font-bold uppercase tracking-wider">
                FOOTBALL + EDUCATION + PERFORMANCE + LIFE
              </span>
            </div>
          </div>

          {/* 10 Interconnected Pillars — Architectural Bento Grid (No Numbering) */}
          <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff5500]">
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
        </div>

        {/* ================================================================= */}
        {/* 2. BALANCED DAILY ROUTINE TIMELINE (MORNING -> NIGHT)             */}
        {/* ================================================================= */}
        <div className="s2-routine-track rounded-3xl bg-[#000000] text-white p-7 sm:p-10 lg:p-12 space-y-8 shadow-2xl relative overflow-hidden">
          <div
            className="s2-routine-progress origin-left absolute top-0 left-0 right-0 h-1.5 bg-[#ccff00]"
            aria-hidden="true"
          />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ff5500] mb-2">
                // A BALANCED DAILY ROUTINE
              </p>
              <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-white">
                STRUCTURED AROUND THE{' '}
                <span className="text-[#ccff00]">ATHLETE-STUDENT LIFESTYLE.</span>
              </h3>
            </div>
            <p className="text-sm text-slate-300 max-w-md">
              Timetables adapt to age group, school schedule, training load, competition calendar
              and individual player requirements.
            </p>
          </div>

          {/* Continuous Vertical-Spine Daily Routine Timeline (01 -> 07) */}
          <div className="relative pt-4">
            {/* Continuous Glowing Spine */}
            <div
              className="pointer-events-none absolute left-5 lg:left-1/2 top-0 bottom-0 w-0.5 lg:-translate-x-1/2 bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ccff00] opacity-60"
              aria-hidden="true"
            />

            <div className="space-y-6 lg:space-y-4">
              {DAILY_ROUTINE.map((item, idx) => {
                const Icon = item.icon;
                const isEven = idx % 2 === 0;
                const isLime = idx % 2 === 0;
                return (
                  <div
                    key={item.slot}
                    className={`relative flex items-center lg:justify-between pl-14 lg:pl-0 ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Card */}
                    <div className="w-full lg:w-[calc(50%-2.75rem)] group rounded-2xl bg-gradient-to-b from-[#131b24] to-[#080b0f] border border-white/15 hover:border-[#ccff00]/70 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5">
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-xs font-display font-bold uppercase tracking-widest ${
                            isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                          }`}
                        >
                          0{idx + 1} · {item.slot}
                        </span>
                        <Icon className={`w-5 h-5 ${isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'}`} />
                      </div>
                      <h4 className="font-display font-bold uppercase text-xl text-white group-hover:text-[#ccff00] transition-colors leading-tight mb-1.5">
                        {item.activity}
                      </h4>
                      <p className="text-sm text-slate-300 leading-snug">{item.detail}</p>
                    </div>

                    {/* Numbered Node on Continuous Spine */}
                    <div
                      className={`absolute left-0 lg:left-1/2 lg:-translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full font-display font-bold text-sm ring-4 ring-black z-10 ${
                        isLime
                          ? 'bg-[#ccff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.45)]'
                          : 'bg-[#ff5500] text-white shadow-[0_0_20px_rgba(255,85,0,0.45)]'
                      }`}
                    >
                      0{idx + 1}
                    </div>

                    {/* Spacer for alternating desktop layout */}
                    <div className="hidden lg:block lg:w-[calc(50%-2.75rem)]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 4. CTA TO FULL 18-PART STAGE 2 DETAILS ON /stages                 */}
        {/* ================================================================= */}
        <div className="rounded-3xl bg-white border border-black/12 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff5500]">
              // 18-PART RESIDENTIAL CURRICULUM &amp; TRIALS
            </p>
            <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#000000]">
              EXPLORE THE COMPLETE{' '}
              <span className="text-[#ff5500]">STAGE 2 RESIDENTIAL SYSTEM.</span>
            </h3>
          </div>
          <a
            href="/stages#stage-2"
            className="inline-flex items-center gap-2 bg-[#000000] hover:bg-[#ff5500] text-[#ccff00] hover:text-white font-display font-bold uppercase text-sm px-7 py-3.5 rounded-full transition-all flex-shrink-0"
          >
            <span>Explore Full Stage 2</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 18-Part Residential Curriculum Grid */}
        <div className="space-y-8 pt-2">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block bg-[#000000] text-[#ccff00] font-display font-bold uppercase tracking-widest text-xs px-3 py-1 rounded">
              THE COMPLETE 18-PART RESIDENTIAL CURRICULUM
            </span>
            <h3 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl text-[#000000]">
              EVERY PILLAR OF{' '}
              <span className="text-[#ff5500]">STAGE 2 LIFE &amp; TRAINING.</span>
            </h3>
          </div>

          <div className="divide-y divide-black/10 border-t border-b border-black/10">
            {RESIDENTIAL_18_ITEMS.map((item, idx) => (
              <div
                key={item.num}
                className={`py-10 sm:py-12 px-4 sm:px-8 rounded-2xl transition-colors ${
                  idx % 2 === 0 ? 'bg-white/80' : 'bg-[#f3f1eb]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Number, Tagline, Title & Full Description */}
                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-3xl sm:text-4xl text-[#ff5500] tabular-nums leading-none">
                        {item.num}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff5500]">
                        {item.tagline}
                      </span>
                    </div>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#000000] leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Right: Full Structured Points */}
                  <div className="lg:col-span-6">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800 bg-white/90 border border-black/8 rounded-xl px-4 py-2.5"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#ff5500] flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* 5. THE BRISK PERFORMANCE REVIEW (FULL-WIDTH RADAR SHOWCASE)       */}
        {/* ================================================================= */}
        <div className="rounded-3xl bg-white border border-black/12 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-lg">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff5500]">
              // CONTINUOUS MONITORING
            </p>
            <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#000000] leading-[0.95]">
              THE BRISK{' '}
              <span className="text-[#ff5500]">PERFORMANCE REVIEW</span>
            </h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Throughout the residential programme, every player’s progress is continuously
              evaluated across 7 interconnected dimensions to determine readiness and next steps:
            </p>
            <div className="grid grid-cols-1 gap-2.5 pt-3 border-t border-black/10 text-base text-slate-800 font-medium">
              <span>• Evaluates achievements &amp; priority areas for improvement</span>
              <span>• Determines readiness for club trials &amp; higher levels</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* 7-Dimension Pro Football Radar Graphic */}
            <div className="relative rounded-2xl bg-[#000000] p-6 sm:p-8 flex items-center justify-center shadow-xl">
              <svg viewBox="0 0 360 270" className="w-full max-w-[420px] h-auto" aria-label="7-dimension player evaluation radar">
                {/* Concentric 7-sided radar rings */}
                {[95, 70, 45].map((r) => {
                  const pts = Array.from({ length: 7 }, (_, i) => {
                    const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
                    return `${180 + r * Math.cos(a)},${138 + r * Math.sin(a)}`;
                  }).join(' ');
                  return (
                    <polygon
                      key={r}
                      points={pts}
                      fill="none"
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="1"
                    />
                  );
                })}
                {/* Axis spokes */}
                {Array.from({ length: 7 }, (_, i) => {
                  const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
                  return (
                    <line
                      key={i}
                      x1="180"
                      y1="138"
                      x2={180 + 95 * Math.cos(a)}
                      y2={138 + 95 * Math.sin(a)}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                  );
                })}
                {/* Glowing Athlete Evaluation Polygon */}
                <polygon
                  points={Array.from({ length: 7 }, (_, i) => {
                    const radii = [86, 80, 88, 78, 75, 84, 90];
                    const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
                    return `${180 + radii[i] * Math.cos(a)},${138 + radii[i] * Math.sin(a)}`;
                  }).join(' ')}
                  fill="rgba(204,255,0,0.18)"
                  stroke="#ccff00"
                  strokeWidth="2.2"
                />
                {/* Axis Labels */}
                {[
                  { label: 'TECHNICAL', x: 180, y: 24, anchor: 'middle' },
                  { label: 'TACTICAL', x: 282, y: 74, anchor: 'start' },
                  { label: 'PHYSICAL', x: 292, y: 168, anchor: 'start' },
                  { label: 'MENTAL', x: 236, y: 242, anchor: 'start' },
                  { label: 'NUTRITIONAL', x: 124, y: 242, anchor: 'end' },
                  { label: 'MATCH PLAY', x: 68, y: 168, anchor: 'end' },
                  { label: 'PRO DEV', x: 78, y: 74, anchor: 'end' },
                ].map((lbl) => (
                  <text
                    key={lbl.label}
                    x={lbl.x}
                    y={lbl.y}
                    textAnchor={lbl.anchor as 'middle' | 'start' | 'end'}
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.08em"
                  >
                    {lbl.label}
                  </text>
                ))}
              </svg>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 5. THE BRISK PROMISE FINALE BANNER                                */}
        {/* ================================================================= */}
        <div className="rounded-[32px] bg-[#000000] text-white p-8 sm:p-12 lg:p-14 shadow-2xl border border-black">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ff5500]">
                // THE BRISK PROMISE
              </p>
              <h3 className="font-display font-bold uppercase text-3xl sm:text-5xl leading-[0.95] text-white">
                WE DON’T ASK A YOUNG PLAYER TO CHOOSE BETWEEN EDUCATION AND FOOTBALL.{' '}
                <span className="text-[#ccff00]">WE BUILD BOTH.</span>
              </h3>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                Because the objective isn’t simply to create a footballer who can play — it is to
                develop a well-educated, disciplined, physically prepared, tactically intelligent
                and professionally prepared individual.
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#ccff00] pt-1">
                Where Education Meets Football · Where Training Meets Opportunity · Where Potential
                Meets the Professional Game.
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
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  Smartphone,
  RefreshCw,
  ShieldCheck,
  Trophy,
  Globe2,
  Flag,
  Compass,
  Dumbbell,
  Brain,
  TrendingUp,
  FileText,
  Handshake,
  ArrowRightLeft,
  Plane,
  HeartPulse,
  GraduationCap,
  Sparkles,
  Award,
  Users,
  ArrowRight,
  Layers,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const APP_MODULES = {
  football: {
    label: 'Football Training',
    items: [
      'Individualized technical drills',
      'Position-specific exercises',
      'Clear demonstration videos',
      'Weekly practice objectives',
    ],
  },
  strength: {
    label: 'Strength & Conditioning',
    items: [
      'Customized workout videos',
      'Correct technique instructions',
      'Progressive training programmes',
    ],
  },
  nutrition: {
    label: 'Sports Nutrition',
    items: [
      'Individualized nutrition plans',
      'Two-week meal cycles',
      'Nutrition guidance based on training requirements',
    ],
  },
} as const;

type AppTabKey = keyof typeof APP_MODULES;

const TWELVE_STEPS = [
  {
    num: '01',
    title: 'PLAYER ENQUIRY',
    subtitle: 'Start Your Journey',
    desc: 'The player registers with Brisk and begins the professional development pathway.',
  },
  {
    num: '02',
    title: 'PLAYER ASSESSMENT',
    subtitle: 'We Get to Know You',
    desc: 'Brisk collects the necessary information about the player — including playing experience, position, age, physical profile, goals, strengths, weaknesses and development needs.',
  },
  {
    num: '03',
    title: 'EXPERT ANALYSIS',
    subtitle: 'Your Development Blueprint',
    desc: 'Brisk’s coaching panel analyses the player’s complete profile and develops an individualized pathway based on the player’s current level and long-term objectives.',
  },
  {
    num: '04',
    title: 'BUILD YOUR EXPERT TEAM',
    subtitle: 'The Right Experts for Your Development',
    desc: 'Based on the player’s requirements, Brisk’s coaching panel assigns the appropriate professionals. The team works together under the direction of Brisk’s coaching panel.',
    bullets: [
      'Football Coach',
      'Strength & Conditioning Coach',
      'Sports Nutritionist',
      'Sports Physiotherapist',
      'Professional Footballer Mentor',
    ],
  },
  {
    num: '05',
    title: 'PERSONALIZED DEVELOPMENT PLAN',
    subtitle: 'Everything Built Around You',
    desc: 'The assigned experts collaborate to create the player’s individualized plan. The complete plan is reviewed by Brisk’s coaching panel before implementation.',
    bullets: [
      'Football development plan',
      'Technical drill programme',
      'Strength & conditioning programme',
      'Nutrition plan',
      'Recovery and injury-prevention strategy',
    ],
  },
  {
    num: '06',
    title: 'PROFESSIONAL CONTENT CREATION',
    subtitle: 'Learn From Professional Footballers',
    desc: 'Brisk’s team prepares customized training content for the player, including individualized football drill videos demonstrated by professional footballers, with clear instructions on how each exercise should be performed. Customized nutrition and physical-development programmes are also provided.',
  },
  {
    num: '07',
    title: 'YOUR BRISK APP',
    subtitle: 'Your Personal Training Hub',
    desc: 'The player receives exclusive access to the Brisk mobile app. Through the app, the player receives their personalized training programme.',
    isAppStep: true,
  },
  {
    num: '08',
    title: 'TRAIN → SUBMIT → ANALYSE → CORRECT',
    subtitle: 'Your Coach Is Always Watching Your Development',
    desc: 'Players don’t simply receive drills and train alone. After completing assigned football drills, players submit their practice for review. The assigned football coach analyses the player’s execution, identifies errors and provides corrections and guidance.',
    loopBadge: 'TRAIN → SUBMIT → ANALYSE → CORRECT → IMPROVE',
  },
  {
    num: '09',
    title: 'PROGRESSIVE DEVELOPMENT',
    subtitle: 'Your Programme Evolves With You',
    desc: 'As the player improves, the programme evolves. The Strength & Conditioning Coach regularly updates the player’s physical programme, while the Sports Nutritionist updates the nutrition plan according to the player’s development and requirements. The football programme is also progressively advanced as the player demonstrates competency.',
  },
  {
    num: '10',
    title: 'PROFESSIONAL FOOTBALLER MENTORSHIP',
    subtitle: 'Learn From Someone Who Has Lived the Game',
    desc: 'Every player is assigned a mentor from the professional football environment. Through live online interactive sessions and selected meet-ups, players receive practical guidance. Learn the game. Learn the profession. Learn from experience.',
    bullets: [
      'Professional football',
      'Training discipline',
      'Match preparation',
      'Player lifestyle',
      'Career development',
      'The realities of the professional game',
    ],
  },
  {
    num: '11',
    title: 'FOOTBALL THEORY & GAME INTELLIGENCE',
    subtitle: 'Don’t Just Play the Game. Understand it.',
    desc: 'Once players reach the required stage of development, they gain access to Brisk’s periodic online football theory classes. The objective is to develop players who can think as well as play.',
    bullets: [
      'Football Fundamentals',
      'Football IQ',
      'Game Understanding',
      'Tactical Principles',
      'Positional Understanding',
      'Decision Making',
      'Match Analysis',
      'Team Structure',
      'Attacking & Defensive Principles',
      'Professional Football Knowledge',
    ],
  },
  {
    num: '12',
    title: 'CONTINUOUS DEVELOPMENT',
    subtitle: 'The Cycle Never Stops',
    desc: 'The player’s individual training, assessment, correction, physical development, nutrition, mentorship and football education continue as an integrated development cycle. As the player progresses, the level of training progresses with them.',
  },
];

export const RESIDENTIAL_18_ITEMS = [
  {
    num: '01',
    title: 'REGULAR ACADEMIC SCHOOLING',
    tagline: 'YOUR EDUCATION SHOULD NEVER STOP',
    desc: 'At Brisk, we believe a young footballer’s education is just as important as their football development. Develop the Footballer. Educate the Person. Prepare for Life. The residential schedule will be structured so that school education and football development work together rather than compete with each other.',
    bullets: ['Regular school curriculum', 'Classroom learning', 'Mathematics', 'Examinations and assessments', 'Academic progress monitoring', 'Study and homework periods'],
  },
  {
    num: '02',
    title: 'A BALANCED DAILY ROUTINE',
    tagline: 'Structured Around the Athlete-Student Lifestyle',
    desc: 'The Brisk environment is structured around a balanced athlete-student lifestyle. The exact timetable naturally varies according to age group, school schedule, training load, competition calendar and player requirements.',
    bullets: [
      'Morning: Academic Schooling',
      'Afternoon: Football Training / Technical Development',
      'Later Session: Strength & Conditioning / Individual Development',
      'Recovery: Nutrition + Recovery + Physiotherapy',
      'Evening: Study / Homework / Academic Support',
      'Football Education: Football IQ / Tactical Education / Match Analysis',
      'Night: Recovery & Sleep',
    ],
  },
  {
    num: '03',
    title: 'ACADEMIC PERFORMANCE SUPPORT',
    tagline: 'Disciplined Footballer, Disciplined Student',
    desc: 'Brisk’s responsibility doesn’t end at providing access to school. We want players to understand that being a professional footballer also requires discipline away from the pitch.',
    bullets: ['Study planning', 'Homework', 'Examination preparation', 'Time management', 'Balancing school and football', 'Academic progress monitoring'],
  },
  {
    num: '04',
    title: 'LIVE THE FOOTBALLER’S LIFESTYLE',
    tagline: 'Every part of the day contributes to becoming a better footballer.',
    desc: 'Players live within a structured environment designed around football development.',
    bullets: ['Professional football training', 'Academic education', 'Strength & conditioning', 'Recovery', 'Sports nutrition', 'Football education', 'Tactical development', 'Match preparation', 'Personal development', 'Rest and recovery', 'Performance monitoring', 'Discipline and lifestyle management'],
  },
  {
    num: '05',
    title: 'ELITE FOOTBALL TRAINING',
    tagline: 'Train With Purpose. Train With Progression.',
    desc: 'Players receive intensive, progressive football training designed according to their age, position, playing level, physical profile, technical ability, tactical understanding and development objectives.',
    bullets: ['Technical: Ball mastery, first touch, passing, receiving, dribbling, finishing, 1v1 attacking & defending', 'Tactical: Positional play, decision making, game understanding, attacking & defensive principles, transitions, set pieces, match analysis', 'Position-Specific Development tailored to positional demands'],
  },
  {
    num: '06',
    title: 'PROFESSIONAL STRENGTH & CONDITIONING',
    tagline: 'Build a Body That Can Handle Professional Football',
    desc: 'Training loads are progressively managed according to the player’s age, development stage and football demands.',
    bullets: ['Strength', 'Speed', 'Acceleration', 'Agility', 'Power', 'Mobility', 'Balance', 'Endurance', 'Coordination', 'Football-specific conditioning'],
  },
  {
    num: '07',
    title: 'SPORTS SCIENCE, RECOVERY & INJURY PREVENTION',
    tagline: 'Train. Recover. Adapt. Perform.',
    desc: 'Professional football is not only about training harder. It is about training intelligently.',
    bullets: ['Recovery', 'Mobility', 'Injury prevention', 'Load management', 'Physical assessment', 'Performance monitoring', 'Sports physiotherapy', 'Sleep and recovery education'],
  },
  {
    num: '08',
    title: 'INDIVIDUALIZED SPORTS NUTRITION',
    tagline: 'Fuel Your Performance',
    desc: 'The objective is to teach players not simply what to eat, but how professional athletes use nutrition to support performance and recovery.',
    bullets: ['Daily nutrition', 'Training-day nutrition', 'Match-day nutrition', 'Recovery nutrition', 'Hydration', 'Body composition goals', 'Performance requirements'],
  },
  {
    num: '09',
    title: 'TRAIN WITH PROFESSIONAL COACHES',
    tagline: 'Don’t just learn football from a textbook. Learn from people who have lived it.',
    desc: 'Players will have opportunities for training sessions, workshops and interactions with professional coaches and football experts who have excelled in the field.',
    bullets: ['Professional training standards', 'Tactical thinking', 'Match preparation', 'Player mentality', 'Professional discipline', 'Career development', 'The realities of professional football'],
  },
  {
    num: '10',
    title: 'INTERACT WITH PROFESSIONAL FOOTBALLERS',
    tagline: 'BRING THE PROFESSIONAL GAME CLOSER',
    desc: 'These experiences help young players understand the real demands, lifestyle and mindset of professional football.',
    bullets: ['Player interaction sessions', 'Mentorship sessions', 'Football discussions', 'Training visits', 'Workshops', 'Career conversations', 'Selected meet-ups'],
  },
  {
    num: '11',
    title: 'TRAIN ALONGSIDE PROFESSIONAL PLAYERS',
    tagline: 'SEE THE STANDARD. EXPERIENCE THE INTENSITY.',
    desc: 'At selected opportunities, Brisk players may have the opportunity to train alongside professional footballers (subject to player eligibility, scheduling and professional-player availability).',
    bullets: ['Professional training intensity', 'Speed of play', 'Decision-making under pressure', 'Professional standards', 'Training discipline', 'The difference between youth and professional football'],
  },
  {
    num: '12',
    title: 'PRACTICE MATCHES AGAINST PROFESSIONAL TEAMS',
    tagline: 'Training prepares you. Competition reveals you. Play. Compete. Adapt. Improve.',
    desc: 'Where opportunities are available, Brisk will facilitate practice matches and competitive experiences against professional clubs, professional development teams and high-level opposition.',
    bullets: ['Higher match intensity', 'Faster decision making', 'Physical competition', 'Tactical challenges', 'Match pressure', 'Professional match environments'],
  },
  {
    num: '13',
    title: 'MATCH ANALYSIS & PERFORMANCE REVIEW',
    tagline: 'Every match becomes an opportunity to learn.',
    desc: 'Players receive structured feedback and their individual development plans are adjusted accordingly.',
    bullets: ['What did you do well?', 'Where did you struggle?', 'What decisions could have been better?', 'What must you improve before the next match?'],
  },
  {
    num: '14',
    title: 'FOOTBALL IQ & PROFESSIONAL EDUCATION',
    tagline: 'We don’t just develop players who can play football. We develop players who understand professional football.',
    desc: 'Players continue their football education off and on the pitch.',
    bullets: ['Football IQ', 'Tactical analysis', 'Positional understanding', 'Match analysis', 'Decision making', 'Professional behaviour', 'Communication', 'Leadership', 'Mental preparation', 'Media awareness', 'Career planning'],
  },
  {
    num: '15',
    title: 'PERSONALITY & PROFESSIONAL DEVELOPMENT',
    tagline: 'Develop the person. Develop the player.',
    desc: 'Talent alone is not enough. Brisk helps players develop the qualities required to handle the professional environment.',
    bullets: ['Discipline', 'Confidence', 'Responsibility', 'Leadership', 'Communication', 'Time management', 'Teamwork', 'Professional conduct', 'Resilience', 'Respect'],
  },
  {
    num: '16',
    title: 'EXPOSURE TO THE FOOTBALL ECOSYSTEM',
    tagline: 'Understand how professional football actually works beyond the pitch.',
    desc: 'Players will be introduced to the different components of the professional football world.',
    bullets: ['Professional clubs', 'Coaches', 'Scouts', 'Football experts', 'Player representatives', 'Agents', 'Performance specialists', 'Football organizations'],
  },
  {
    num: '17',
    title: 'EXCLUSIVE TRIAL OPPORTUNITIES',
    tagline: 'YOUR NEXT OPPORTUNITY COULD BE CLOSER THAN YOU THINK.',
    desc: 'At the appropriate stage of development, Brisk will work to provide eligible students with exclusive trial opportunities with selected football clubs in India and internationally. Trial opportunities are subject to player performance, age eligibility, club requirements, availability and selection. Brisk does not guarantee professional contracts or selection.',
    bullets: [
      'INDIA: Trials and assessment opportunities with selected professional and high-level football clubs and development environments',
      'BEYOND INDIA: Consideration for trial opportunities with clubs and football environments outside India where suitable partnerships exist',
      'FROM DEVELOPMENT → EXPOSURE → OPPORTUNITY',
      'Train at Brisk. Develop at Brisk. Compete at Brisk. Get exposed to the football world. Earn your opportunity.',
    ],
  },
  {
    num: '18',
    title: 'THE BRISK PERFORMANCE REVIEW',
    tagline: 'Continuous 7-Dimension Monitoring',
    desc: 'Throughout the residential programme, each player’s development is continuously monitored across Technical, Tactical, Physical, Mental, Nutritional, Match Performance, and Professional Development.',
    bullets: [
      'What the player has achieved',
      'What needs improvement',
      'Whether the player is ready for the next level',
      'Which opportunities are appropriate',
      'What the next development phase should be',
    ],
  },
];

function FootballTacticalCanvasBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = false;

    const resize = () => {
      // Cap canvas buffer to viewport size (never 6000px tall!)
      canvas.width = Math.min(wrap.clientWidth || 1280, 1440);
      canvas.height = Math.min(window.innerHeight || 800, 900);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // 4-3-3 tactical formation normalized coordinates (0..1)
    const formation = [
      { x: 0.1, y: 0.5 },
      { x: 0.25, y: 0.2 },
      { x: 0.23, y: 0.4 },
      { x: 0.23, y: 0.6 },
      { x: 0.25, y: 0.8 },
      { x: 0.48, y: 0.3 },
      { x: 0.45, y: 0.5 },
      { x: 0.48, y: 0.7 },
      { x: 0.75, y: 0.22 },
      { x: 0.8, y: 0.5 },
      { x: 0.75, y: 0.78 },
    ].map((p, i) => ({
      ...p,
      phase: i * 0.7,
    }));

    const passSequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 1, 5, 9];
    let passIdx = 0;
    let progress = 0;

    const draw = (time: number) => {
      if (!isVisible) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Pitch lines
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.08)';
      ctx.lineWidth = 1.5;
      const pad = 40;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      // Halfway line & center circle
      ctx.beginPath();
      ctx.moveTo(w / 2, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.14, 0, Math.PI * 2);
      ctx.stroke();

      // Penalty boxes
      const boxW = Math.min(150, w * 0.13);
      const boxH = Math.min(280, h * 0.4);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

      // Update & draw players
      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.001 + p.phase) * 14,
        y: p.y * h + Math.cos(time * 0.0012 + p.phase) * 12,
      }));

      for (let idx = 0; idx < pts.length; idx++) {
        const pt = pts[idx];
        ctx.fillStyle = idx === 0 ? 'rgba(255, 85, 0, 0.35)' : 'rgba(204, 255, 0, 0.25)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = idx === 0 ? 'rgba(255, 85, 0, 0.5)' : 'rgba(204, 255, 0, 0.38)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Animate ball passing along sequence
      progress += 0.015;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];

      // Dashed pass line
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(255, 85, 0, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.lineTo(toPt.x, toPt.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving football (fast 2-circle halo instead of slow software shadowBlur)
      const bx = fromPt.x + (toPt.x - fromPt.x) * progress;
      const by = fromPt.y + (toPt.y - fromPt.y) * progress;

      ctx.fillStyle = 'rgba(204, 255, 0, 0.22)';
      ctx.beginPath();
      ctx.arc(bx, by, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ccff00';
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();

      animId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(draw);
        } else if (!nowVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(animId);
        }
      },
      { rootMargin: '150px 0px' }
    );
    observer.observe(wrap);

    return () => {
      isVisible = false;
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="sticky top-0 h-screen w-full opacity-75"
      />
    </div>
  );
}

/* ========================================================================= */
/* CUSTOM ANIMATED FOOTBALL MOTION GRAPHICS (BALL, PITCH, KICK, CUP)         */
/* ========================================================================= */

function SpinningFootballMotionSvg({
  className = 'w-16 h-16',
  accent = '#ccff00',
}: {
  className?: string;
  accent?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Outer counter-rotating orbital ring */}
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={accent}
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="8 8"
        className="origin-center animate-[spin_14s_linear_infinite_reverse]"
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="#ff5500"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeDasharray="16 10"
        className="origin-center animate-[spin_10s_linear_infinite]"
      />
      {/* Spinning football body */}
      <g className="origin-center animate-[spin_7s_linear_infinite]">
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="#070b10"
          stroke={accent}
          strokeWidth="2.4"
        />
        {/* Central pentagon */}
        <polygon
          points="60,43 76,54 70,73 50,73 44,54"
          fill={accent}
          fillOpacity="0.24"
          stroke={accent}
          strokeWidth="2"
        />
        {/* Seam lines to outer panels */}
        <line x1="60" y1="43" x2="60" y2="26" stroke={accent} strokeWidth="1.8" />
        <line x1="76" y1="54" x2="92" y2="48" stroke={accent} strokeWidth="1.8" />
        <line x1="70" y1="73" x2="82" y2="87" stroke={accent} strokeWidth="1.8" />
        <line x1="50" y1="73" x2="38" y2="87" stroke={accent} strokeWidth="1.8" />
        <line x1="44" y1="54" x2="28" y2="48" stroke={accent} strokeWidth="1.8" />
      </g>
    </svg>
  );
}

function KickingBallMotionSvg({ className = 'w-28 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 110" fill="none" className={className} aria-hidden="true">
      {/* Dynamic Kicking Player Boot / Leg Silhouette */}
      <g stroke="#ff5500" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Striker dynamic leg swing */}
        <path d="M 26 30 L 38 58 L 22 82" strokeOpacity="0.85" />
        {/* Boot striking pose */}
        <path
          d="M 18 82 L 36 86 L 42 80 L 25 76 Z"
          fill="#ff5500"
          fillOpacity="0.35"
          stroke="#ff5500"
        />
        {/* Kick impact burst rays */}
        <line x1="48" y1="72" x2="56" y2="65" stroke="#ccff00" strokeWidth="2" className="animate-ping origin-center" />
        <line x1="50" y1="80" x2="60" y2="80" stroke="#ccff00" strokeWidth="2" />
        <line x1="47" y1="88" x2="55" y2="94" stroke="#ff5500" strokeWidth="2" />
      </g>

      {/* Goalpost & Net on the Right */}
      <g stroke="rgba(255,255,255,0.55)" strokeWidth="2">
        <path d="M 182 88 L 182 32 L 210 32 L 210 88" />
        <line x1="182" y1="46" x2="210" y2="46" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="182" y1="60" x2="210" y2="60" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="182" y1="74" x2="210" y2="74" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="192" y1="32" x2="192" y2="88" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="201" y1="32" x2="201" y2="88" strokeOpacity="0.25" strokeWidth="1" />
      </g>

      {/* Parabolic Shot Trajectory Arc */}
      <path
        id="kickArcPath"
        d="M 48 80 Q 115 10 194 44"
        stroke="url(#kickGrad)"
        strokeWidth="2.4"
        strokeDasharray="6 6"
      />
      <defs>
        <linearGradient id="kickGrad" x1="48" y1="80" x2="194" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff5500" />
          <stop offset="100%" stopColor="#ccff00" />
        </linearGradient>
      </defs>

      {/* Animated Football Flying Along the Kick Arc */}
      <circle r="6" fill="#ccff00">
        <animateMotion dur="2.1s" repeatCount="indefinite" path="M 48 80 Q 115 10 194 44" />
      </circle>
      <circle r="11" fill="#ccff00" fillOpacity="0.25">
        <animateMotion dur="2.1s" repeatCount="indefinite" path="M 48 80 Q 115 10 194 44" />
      </circle>
    </svg>
  );
}

function TacticalPitchMotionSvg({ className = 'w-28 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" fill="none" className={className} aria-hidden="true">
      {/* Outer Pitch */}
      <rect
        x="10"
        y="10"
        width="180"
        height="100"
        rx="8"
        fill="#07110b"
        stroke="#ccff00"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      {/* Halfway line & Center Circle */}
      <line x1="100" y1="10" x2="100" y2="110" stroke="#ccff00" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="100" cy="60" r="18" stroke="#ccff00" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="100" cy="60" r="2.5" fill="#ccff00" />
      {/* Left & Right Penalty Boxes */}
      <rect x="10" y="34" width="28" height="52" stroke="#ccff00" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="162" y="34" width="28" height="52" stroke="#ccff00" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Tactical Passing Path */}
      <path
        d="M 38 60 L 82 34 L 126 78 L 172 52"
        stroke="#ff5500"
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      {/* Player Nodes */}
      <circle cx="38" cy="60" r="4.5" fill="#ff5500" />
      <circle cx="82" cy="34" r="4.5" fill="#ccff00" />
      <circle cx="126" cy="78" r="4.5" fill="#ccff00" />
      <circle cx="172" cy="52" r="5" fill="#ff5500" className="animate-pulse" />

      {/* Animated Ball Passing Between Tactical Nodes */}
      <circle r="4.5" fill="#ffffff">
        <animateMotion dur="2.8s" repeatCount="indefinite" path="M 38 60 L 82 34 L 126 78 L 172 52" />
      </circle>
    </svg>
  );
}

function ChampionshipCupMotionSvg({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Pulsing Aura Behind Cup */}
      <circle
        cx="60"
        cy="54"
        r="38"
        fill="#ccff00"
        fillOpacity="0.12"
        className="animate-pulse"
      />
      {/* Rotating Victory Rays */}
      <circle
        cx="60"
        cy="54"
        r="46"
        stroke="#ccff00"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        className="origin-center animate-[spin_16s_linear_infinite]"
      />
      {/* Trophy Handles */}
      <path
        d="M 38 34 C 22 34, 22 56, 40 58"
        stroke="#ff5500"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 82 34 C 98 34, 98 56, 80 58"
        stroke="#ff5500"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Trophy Cup Bowl */}
      <path
        d="M 36 26 H 84 V 48 C 84 64, 73 72, 60 72 C 47 72, 36 64, 36 48 V 26 Z"
        fill="#ccff00"
        fillOpacity="0.18"
        stroke="#ccff00"
        strokeWidth="2.6"
      />
      {/* Stem & Pedestal Base */}
      <line x1="60" y1="72" x2="60" y2="88" stroke="#ccff00" strokeWidth="3.5" />
      <rect
        x="42"
        y="88"
        width="36"
        height="10"
        rx="3"
        fill="#ff5500"
        fillOpacity="0.35"
        stroke="#ccff00"
        strokeWidth="2.2"
      />
      {/* Center Star on Cup */}
      <polygon
        points="60,37 63,44 71,44 65,49 67,56 60,52 53,56 55,49 49,44 57,44"
        fill="#ccff00"
        className="animate-pulse"
      />
    </svg>
  );
}

const STEP_MOTION_BADGES = [
  { label: 'KICKOFF SHOT', type: 'kick' as const },
  { label: 'PITCH SCOUTING', type: 'pitch' as const },
  { label: 'TACTICAL BLUEPRINT', type: 'ball' as const },
  { label: 'PRO SQUAD', type: 'cup' as const },
  { label: 'GAME PLAN', type: 'pitch' as const },
  { label: 'PRO STRIKE DEMO', type: 'kick' as const },
  { label: 'TRAINING HUB', type: 'ball' as const },
  { label: 'COACH FEEDBACK LOOP', type: 'pitch' as const },
  { label: 'LEVEL UP', type: 'kick' as const },
  { label: 'PRO MENTORSHIP', type: 'cup' as const },
  { label: 'FOOTBALL IQ', type: 'pitch' as const },
  { label: 'CHAMPIONSHIP CYCLE', type: 'cup' as const },
];

export function Stage1FullModel() {
  const [appTab, setAppTab] = useState<AppTabKey>('football');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Single GPU-composited scale + dimmer scrub per card (no conflicting entrance transform!)
      const cards = gsap.utils.toArray<HTMLElement>('.s1-stack-card');
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          const nextCard = cards[i + 1];
          const dimmer = card.querySelector<HTMLElement>('.s1-card-dimmer');

          gsap.to(card, {
            scale: 0.95 - Math.min(i, 3) * 0.008,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 80%',
              end: 'top 18%',
              scrub: true,
            },
          });

          if (dimmer) {
            gsap.to(dimmer, {
              opacity: 0.72,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 80%',
                end: 'top 18%',
                scrub: true,
              },
            });
          }
        }
      });
    }, sec);

    return () => ctx.revert();
  }, []);

  // 100% Football-Focused Imagery (Pitch, Strikers, Coaches, Rondo, Stadium, Gym, Video Lab)
  const stepImages = [
    '/images/pillars/pillar-05.jpg',
    '/images/pillars/pillar-11.jpg',
    '/images/pillars/pillar-13.jpg',
    '/images/pillars/pillar-09.jpg',
    '/images/stage-2-residential.jpg',
    '/images/pillars/pillar-10.jpg',
    '/images/pillars/pillar-04.jpg',
    '/images/pillars/pillar-12.jpg',
    '/images/pillars/pillar-06.jpg',
    '/images/pillars/pillar-10.jpg',
    '/images/pillars/pillar-13.jpg',
    '/images/brisk-residential-campus.jpg',
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#000000] text-white py-16 sm:py-24 border-t border-white/10 overflow-x-clip"
    >
      <FootballTacticalCanvasBg />

      {/* Floating Football Motion Decor Elements in Section Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-24 right-8 opacity-30 hidden xl:block">
          <ChampionshipCupMotionSvg className="w-24 h-24" />
        </div>
        <div className="absolute top-[35%] -left-8 opacity-25 hidden xl:block">
          <SpinningFootballMotionSvg className="w-32 h-32" accent="#ccff00" />
        </div>
        <div className="absolute top-[68%] -right-6 opacity-25 hidden xl:block">
          <SpinningFootballMotionSvg className="w-28 h-28" accent="#ff5500" />
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Clean Section Header */}
        <div className="space-y-3">
          <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
            // COMPLETE STAGE 1 BREAKDOWN
          </p>
          <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl text-white">
            THE BRISK ONLINE PLAYER{' '}
            <span className="text-[#ccff00]">DEVELOPMENT MODEL (12 STEPS)</span>
          </h2>
        </div>

        {/* Sticky 3D Vertical Card-Stacking Flow (01 -> 12) */}
        <div className="space-y-12 sm:space-y-16 pb-16">
          {TWELVE_STEPS.map((st, idx) => {
            const cardImg = stepImages[idx % stepImages.length];
            const imgLeft = idx % 2 === 1;
            const isLimeTheme = idx % 2 === 0;
            const accentHex = isLimeTheme ? '#ccff00' : '#ff5500';
            const badgeMeta = STEP_MOTION_BADGES[idx % STEP_MOTION_BADGES.length];

            return (
              <div
                key={st.num}
                style={{
                  top: `${96 + Math.min(idx, 4) * 6}px`,
                  zIndex: idx + 1,
                }}
                className="s1-stack-card sticky origin-top will-change-transform rounded-[28px] overflow-hidden border border-white/15 hover:border-[#ccff00]/60 bg-[#090e15] shadow-2xl transition-colors duration-200"
              >
                {/* Solid Opaque Darkening Overlay When Covered by Next Card (Prevents Ghosting!) */}
                <div
                  className="s1-card-dimmer pointer-events-none absolute inset-0 bg-[#000000] opacity-0 z-30 will-change-[opacity]"
                  aria-hidden="true"
                />
                {/* Top Stadium Accent Rim */}
                <div
                  className="h-1.5 w-full"
                  style={{
                    background: isLimeTheme
                      ? 'linear-gradient(90deg, #ccff00 0%, #ff5500 100%)'
                      : 'linear-gradient(90deg, #ff5500 0%, #ccff00 100%)',
                  }}
                />

                {/* Subtle Pitch Lines & Giant Jersey Number Watermark Inside Card (Zero Blur Filter!) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  <div
                    className="absolute -top-24 -right-24 w-80 h-80 rounded-full"
                    style={{
                      background: isLimeTheme
                        ? 'radial-gradient(circle, rgba(204,255,0,0.16) 0%, transparent 70%)'
                        : 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 70%)',
                    }}
                  />
                  {/* Center Circle Pitch Line Watermark */}
                  <svg
                    viewBox="0 0 300 300"
                    className={`absolute -bottom-24 ${
                      imgLeft ? '-right-16' : '-left-16'
                    } w-72 h-72 opacity-[0.08]`}
                  >
                    <circle cx="150" cy="150" r="120" fill="none" stroke={accentHex} strokeWidth="2" />
                    <circle
                      cx="150"
                      cy="150"
                      r="85"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      strokeDasharray="8 8"
                    />
                    <line x1="150" y1="0" x2="150" y2="300" stroke={accentHex} strokeWidth="1.5" />
                  </svg>
                  {/* Giant Translucent Jersey Number */}
                  <span
                    className={`font-display font-bold text-[150px] sm:text-[190px] leading-none select-none absolute -bottom-8 ${
                      imgLeft ? 'right-6' : 'left-6'
                    } text-white/[0.04]`}
                  >
                    {st.num}
                  </span>
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[450px] sm:min-h-[480px]">
                  {/* Content Side */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4 ${
                      imgLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {/* Step Pill + Live Football Motion Graphic */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex items-center justify-center rounded-xl px-3.5 py-1.5 font-display font-bold text-xl sm:text-2xl tabular-nums text-black shadow-lg"
                          style={{ backgroundColor: accentHex }}
                        >
                          STEP {st.num}
                        </span>
                        <span
                          className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.18em]"
                          style={{ color: isLimeTheme ? '#ff5500' : '#ccff00' }}
                        >
                          {st.subtitle}
                        </span>
                      </div>

                      {/* Inline Animated Football Motion Element */}
                      <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-white/[0.04] border border-white/10 px-3 py-1.5">
                        {badgeMeta.type === 'kick' && <KickingBallMotionSvg className="w-20 h-10" />}
                        {badgeMeta.type === 'pitch' && <TacticalPitchMotionSvg className="w-18 h-10" />}
                        {badgeMeta.type === 'ball' && (
                          <SpinningFootballMotionSvg className="w-10 h-10" accent={accentHex} />
                        )}
                        {badgeMeta.type === 'cup' && <ChampionshipCupMotionSvg className="w-10 h-10" />}
                        <span className="text-[11px] font-display font-bold uppercase tracking-widest text-slate-300">
                          {badgeMeta.label}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-[44px] text-white leading-[0.95]">
                      {st.title}
                    </h3>

                    <p className="text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-2xl">
                      {st.desc}
                    </p>

                    {/* Bullet Chips */}
                    {st.bullets && (
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {st.bullets.map((b) => (
                          <span
                            key={b}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 px-3.5 py-1.5 text-xs sm:text-sm text-white transition-colors"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00] flex-shrink-0" />
                            <span>{b}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Step 07: Interactive Brisk App Modules */}
                    {st.isAppStep && (
                      <div className="pt-2 space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {(Object.keys(APP_MODULES) as AppTabKey[]).map((k) => (
                            <button
                              key={k}
                              type="button"
                              onClick={() => setAppTab(k)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                appTab === k
                                  ? 'bg-[#ccff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.45)]'
                                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
                              }`}
                            >
                              <Smartphone className="w-3.5 h-3.5" />
                              <span>{APP_MODULES[k].label}</span>
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {APP_MODULES[appTab].items.map((item) => (
                            <div
                              key={item}
                              className="rounded-xl bg-white/[0.06] border border-white/10 px-3.5 py-2 text-xs sm:text-sm text-white flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 08: Continuous Development Loop Pill Chain */}
                    {st.loopBadge && (
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        {['TRAIN', 'SUBMIT', 'ANALYSE', 'CORRECT', 'IMPROVE'].map((word, wIdx) => (
                          <React.Fragment key={word}>
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ccff00] text-black px-3 py-1.5 text-xs sm:text-sm font-display font-bold tracking-wider">
                              <RefreshCw className="w-3.5 h-3.5 animate-[spin_6s_linear_infinite]" />
                              <span>{word}</span>
                            </span>
                            {wIdx < 4 && (
                              <span className="text-[#ff5500] font-display font-bold text-lg">→</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Image Side (Alternating Left / Right) with Tactical HUD Overlay */}
                  <div
                    className={`lg:col-span-5 relative min-h-[250px] lg:min-h-full overflow-hidden group ${
                      imgLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Image
                      src={cardImg}
                      alt={st.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Seamless directional blend into card body */}
                    <div
                      className={`absolute inset-0 ${
                        imgLeft
                          ? 'bg-gradient-to-r from-black/30 via-transparent to-[#090e15]'
                          : 'bg-gradient-to-l from-black/30 via-transparent to-[#090e15]'
                      }`}
                    />
                    {/* Tactical Pitch Corner HUD Tag on Image (No Expensive backdrop-blur) */}
                    <div
                      className={`absolute bottom-4 ${
                        imgLeft ? 'left-4' : 'right-4'
                      } rounded-2xl bg-[#05080c]/95 border border-white/15 px-3.5 py-2 flex items-center gap-2.5 shadow-xl`}
                    >
                      <SpinningFootballMotionSvg className="w-7 h-7" accent={accentHex} />
                      <div className="leading-tight">
                        <p className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-slate-400">
                          BRISK PRO PATHWAY
                        </p>
                        <p
                          className="text-xs font-display font-bold uppercase tracking-wider"
                          style={{ color: accentHex }}
                        >
                          PHASE {st.num} / 12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Stage2FullCurriculum() {
  return (
    <section className="py-16 sm:py-24 bg-[#f3f1eb] text-[#000000] border-t border-black/10">
      <div className="container mx-auto px-4 max-w-7xl space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="inline-block bg-[#000000] text-[#ccff00] font-display font-bold uppercase tracking-widest text-xs px-3 py-1 rounded">
            THE COMPLETE 18-PART RESIDENTIAL CURRICULUM
          </span>
          <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl text-[#000000]">
            EVERY PILLAR OF{' '}
            <span className="text-[#ff5500]">STAGE 2 LIFE & TRAINING.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {RESIDENTIAL_18_ITEMS.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl bg-white border border-black/10 p-6 sm:p-7 space-y-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.18em] text-[#ff5500]">
                    {item.tagline}
                  </p>
                  <h3 className="font-display font-bold uppercase text-2xl text-[#000000]">
                    {item.title}
                  </h3>
                </div>
                <span className="font-display font-bold text-4xl text-black/15 tabular-nums leading-none">
                  {item.num}
                </span>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">{item.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/10">
                {item.bullets.map((b) => (
                  <span
                    key={b}
                    className="rounded-md bg-[#f3f1eb] px-2.5 py-1 text-xs font-medium text-slate-800"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STAGE_3_FULL_PILLARS = [
  {
    num: '01',
    title: 'PLAYER READINESS ASSESSMENT',
    tagline: 'Right Opportunity at the Right Stage',
    intro:
      'Before a player enters the professional pathway, Brisk conducts a comprehensive assessment of their readiness. The assessment can consider:',
    bullets: [
      'Technical ability',
      'Tactical understanding',
      'Football IQ',
      'Position-specific ability',
      'Physical performance',
      'Match performance',
      'Mental readiness',
      'Professional behaviour',
      'Training discipline',
      'Development trajectory',
    ],
    closing:
      'The objective is not simply to send a player to a trial. The objective is to identify the right opportunity at the right stage of the player’s development.',
  },
  {
    num: '02',
    title: 'EXCLUSIVE BRISK TRIALS',
    tagline: 'A TRIAL ENVIRONMENT CREATED FOR BRISK ATHLETES',
    badge: 'BRISK ATHLETES ONLY',
    intro:
      'One of the defining features of Stage 3 is Brisk’s exclusive trial pathway. These scouting events are designed specifically for eligible Brisk athletes who have successfully progressed through the Brisk development pathway.',
    bullets: [
      'No outside athletes participate in Brisk-exclusive trials',
      'Participating clubs & scouts evaluate a concentrated group of Brisk-developed players',
    ],
    closing:
      'This allows participating clubs and scouts to evaluate a concentrated group of players who have already undergone Brisk’s structured development process.',
  },
  {
    num: '03',
    title: 'INDIA’S TOP-TIER CLUB EXPOSURE',
    tagline: 'BRING THE CLUBS TO THE PLAYERS',
    intro:
      'Brisk will seek to organize exclusive scouting and trial opportunities where top-tier Indian professional clubs can evaluate eligible Brisk athletes. Potential opportunities may include:',
    bullets: [
      'Club scouting days',
      'Exclusive trials',
      'Player assessments',
      'Position-specific evaluations',
      'Training sessions',
      'Practice matches',
      'Club-coach assessments',
    ],
    closing: 'The objective is to create a direct bridge between: BRISK ATHLETE → PROFESSIONAL CLUB',
  },
  {
    num: '04',
    title: 'INTERNATIONAL CLUB EXPOSURE',
    tagline: 'BEYOND INDIA',
    intro:
      'Brisk’s professional pathway is not limited to India. Where partnerships and opportunities are available, Brisk will seek to provide eligible athletes with exposure to selected professional clubs and football organizations internationally. Potential opportunities can include:',
    bullets: [
      'International trials',
      'Club assessment programmes',
      'Overseas training opportunities',
      'International showcases',
      'Development camps',
      'Professional club environments',
      'Exposure to international coaches and scouts',
    ],
    closing: 'YOUR DEVELOPMENT MAY BEGIN IN INDIA. YOUR OPPORTUNITIES DON’T HAVE TO END THERE.',
  },
  {
    num: '05',
    title: 'PROFESSIONAL CLUB TRANSITION SUPPORT',
    tagline: 'GETTING SELECTED IS ONLY THE BEGINNING',
    intro:
      'Moving from an academy environment into professional football can be a major transition. Brisk can continue supporting the athlete through this stage, where appropriate and with the player’s club. Support may include:',
    bullets: [
      'Transition planning',
      'Communication support',
      'Understanding the new environment',
      'Training adaptation',
      'Lifestyle guidance',
      'Nutrition support',
      'Strength & conditioning support',
      'Recovery guidance',
      'Mental-performance support',
      'Academic/career planning',
    ],
    closing:
      'We don’t want to simply help a player enter a club. We want to help them adapt, develop and succeed there.',
  },
  {
    num: '06',
    title: 'BRISK ATHLETE PERFORMANCE SUPPORT',
    tagline: 'Ongoing S&C, Nutrition & Lifestyle',
    intro:
      'Once a player enters professional football, their development does not stop. Where appropriate and permitted by the player’s club, Brisk can continue providing or coordinating additional support in areas such as:',
    subGroups: [
      {
        label: 'Strength & Conditioning',
        items: [
          'Individualized gym programming',
          'Strength development',
          'Speed and acceleration',
          'Mobility',
          'Conditioning',
          'Recovery protocols',
          'Injury-risk reduction',
          'Training-load management in coordination with the club',
        ],
      },
      {
        label: 'Nutrition & Lifestyle',
        items: [
          'Individual nutrition planning',
          'Training-day nutrition',
          'Match-day nutrition',
          'Recovery nutrition',
          'Hydration',
          'Sleep habits',
          'Travel nutrition',
          'Body-composition management',
        ],
      },
    ],
    closing: '',
  },
  {
    num: '07',
    title: 'SPORTS PSYCHOLOGY & MENTAL PERFORMANCE',
    tagline: 'THE PROFESSIONAL GAME IS AS MUCH MENTAL AS PHYSICAL',
    intro:
      'The transition into professional football can bring new pressures. Brisk can help athletes access appropriate mental-performance support for:',
    bullets: [
      'Confidence',
      'Performance pressure',
      'Competition for positions',
      'Selection and non-selection',
      'Match anxiety',
      'Handling criticism',
      'Resilience',
      'Maintaining focus',
      'Managing setbacks',
      'Professional discipline',
    ],
    closing: 'Build the mind that can handle the level.',
  },
  {
    num: '08',
    title: 'CONTINUING FOOTBALL DEVELOPMENT',
    tagline: 'BECOMING A PROFESSIONAL IS NOT THE FINISH LINE',
    intro:
      'After entering professional football, Brisk can continue helping athletes identify areas for development. The player’s pathway may continue through:',
    bullets: [
      'Technical Development',
      'Tactical Development',
      'Physical Development',
      'Match Performance',
      'Performance Analysis',
      'Targeted Improvement',
    ],
    closing: 'The aim is to help athletes continually move toward higher levels of performance.',
  },
  {
    num: '09',
    title: 'CONTRACT & CAREER GUIDANCE',
    tagline: 'UNDERSTAND THE PROFESSIONAL WORLD',
    intro:
      'A young footballer entering professional football may encounter contracts, transfers, loans, representation agreements and other career decisions for the first time. Where legal advice or regulated representation is required, Brisk will work with appropriately qualified and authorized professionals.',
    bullets: [
      'Contract education',
      'Understanding key contractual terms',
      'Contract review support',
      'Transfer guidance',
      'Loan-move guidance',
      'Career planning',
      'Club-selection considerations',
      'Understanding player responsibilities and rights',
    ],
    closing: 'The goal is to help players make informed career decisions.',
  },
  {
    num: '10',
    title: 'BRISK PLAYER REPRESENTATION & AGENT SUPPORT',
    tagline: 'HELPING PLAYERS NAVIGATE THEIR CAREER',
    intro:
      'Where legally permitted and appropriate, Brisk may support an athlete in navigating representation options. Where Brisk itself provides regulated representation services, this would be done only through the appropriate licensing, registration and legal framework.',
    bullets: [
      'Identifying suitable licensed agents',
      'Evaluating representation options',
      'Facilitating communication',
      'Helping players and families understand representation agreements',
      'Coordinating with qualified football-management professionals',
      'Supporting career discussions',
    ],
    closing: 'The player’s interests come first.',
  },
  {
    num: '11',
    title: 'TRANSFER & LOAN CAREER MANAGEMENT',
    tagline: 'THE NEXT CLUB SHOULD BE THE RIGHT CLUB',
    intro:
      'A bigger club name does not automatically mean a better career move. Brisk can help athletes evaluate potential opportunities based on:',
    bullets: [
      'Playing opportunities',
      'Development potential',
      'Coaching environment',
      'Competition level',
      'Position requirements',
      'Club pathway',
      'First-team opportunities',
      'Long-term career objectives',
    ],
    closing:
      'ACADEMY → PROFESSIONAL CLUB → FIRST TEAM → HIGHER-LEVEL CLUB → INTERNATIONAL OPPORTUNITY · The objective is progression with purpose.',
  },
  {
    num: '12',
    title: 'INTERNATIONAL CAREER OPPORTUNITIES',
    tagline: 'FROM INDIA TO THE WORLD.',
    intro:
      'As the athlete develops, Brisk can continue exploring suitable opportunities beyond the player’s current club and country. Potential pathways may include:',
    bullets: [
      'Overseas clubs',
      'International trials',
      'International training camps',
      'Club showcases',
      'International tournaments',
      'Foreign football academies',
      'Cross-border development opportunities',
    ],
    closing: 'FROM INDIA TO THE WORLD.',
  },
  {
    num: '13',
    title: 'INJURY & REHABILITATION SUPPORT',
    tagline: 'Support the player through the setback. Prepare them for the comeback.',
    intro:
      'An injury should not mean the end of development. Where appropriate, and always in coordination with the player’s club medical team, Brisk can help coordinate access to:',
    bullets: [
      'Physiotherapy',
      'Rehabilitation specialists',
      'Strength reconditioning',
      'Return-to-training planning',
      'Return-to-play support',
      'Recovery programmes',
    ],
    closing: 'Support the player through the setback. Prepare them for the comeback.',
  },
  {
    num: '14',
    title: 'ACADEMIC & CAREER SUPPORT',
    tagline: 'FOOTBALL IS A CAREER. EDUCATION IS A FOUNDATION.',
    intro:
      'Brisk’s commitment to the athlete can extend beyond football. Depending on the player’s age and circumstances, support can include:',
    bullets: [
      'School/college coordination',
      'Academic planning',
      'Flexible education pathways',
      'Language development',
      'Career planning',
      'Education after retirement from playing',
    ],
    closing: 'Prepare for football. Prepare for life.',
  },
  {
    num: '15',
    title: 'PLAYER BRANDING & COMMERCIAL DEVELOPMENT',
    tagline: 'Build your reputation as carefully as you build your football career.',
    intro:
      'As players become professional, they may increasingly interact with media, sponsors and the public. Brisk can educate athletes about:',
    bullets: [
      'Professional social-media behaviour',
      'Personal branding',
      'Media interaction',
      'Sponsorship opportunities',
      'Commercial partnerships',
      'Public image',
      'Professional communication',
    ],
    closing: 'Build your reputation as carefully as you build your football career.',
  },
  {
    num: '16',
    title: 'LIFE SKILLS & PROFESSIONAL CONDUCT',
    tagline: 'Become someone who can handle success—not just achieve it.',
    intro:
      'Professional football brings responsibilities away from the pitch. Brisk can continue educating athletes about:',
    bullets: [
      'Money management',
      'Financial literacy',
      'Social media',
      'Media attention',
      'Public criticism',
      'Travel',
      'Professional relationships',
      'Time management',
      'Discipline',
      'Personal responsibility',
    ],
    closing: 'Become someone who can handle success—not just achieve it.',
  },
  {
    num: '17',
    title: 'FAMILY SUPPORT',
    tagline: 'The athlete may be on the pitch. The journey belongs to the whole family.',
    intro:
      'For young professional athletes, the family remains an important part of the journey. Where appropriate, Brisk can provide families with:',
    bullets: [
      'Development updates',
      'Educational guidance',
      'Professional-football orientation',
      'Relocation guidance',
      'Career-planning support',
      'Communication assistance',
      'Guidance during major career decisions',
    ],
    closing: 'The athlete may be on the pitch. The journey belongs to the whole family.',
  },
  {
    num: '18',
    title: 'BRISK ATHLETE CAREER MANAGEMENT',
    tagline: 'BRISK ATHLETE DEVELOPMENT & CAREER SUPPORT PROGRAMME',
    badge: 'THE BRISK JOURNEY DOESN’T END WHEN YOU SIGN.',
    intro:
      'Once an athlete enters professional football, Brisk can continue to support their development and career progression, subject to the athlete’s needs, club requirements and applicable professional/legal frameworks.',
    bullets: [
      'BRISK ATHLETE',
      'Professional Club',
      'Performance Development',
      'First-Team Progression',
      'Transfer / Loan Opportunity',
      'Higher-Level Competition',
      'International Opportunity',
      'Career Growth',
    ],
    closing:
      'Performance Support • Nutrition • S&C • Mental Performance • Career Guidance • Education • Representation Support • Transfer Guidance • Commercial Development',
  },
];

type Stage3PhaseKey = 'all' | 'trials' | 'performance' | 'contracts' | 'career';
type Stage3CardTheme = 'solid-lime' | 'solid-orange' | 'crisp-light' | 'cyber-lime' | 'cyber-orange';

interface Stage3PillarMeta {
  phase: Exclude<Stage3PhaseKey, 'all'>;
  spanClass: string;
  accent: '#ccff00' | '#ff5500';
  theme: Stage3CardTheme;
  icon: React.ComponentType<{ className?: string }>;
  image?: string;
  isStepChain?: boolean;
}

const STAGE_3_CHAPTERS: {
  key: Exclude<Stage3PhaseKey, 'all'>;
  chapterNum: string;
  range: string;
  title: string;
  subtitle: string;
  accent: '#ccff00' | '#ff5500';
  motionType: 'kick' | 'pitch' | 'ball' | 'cup';
}[] = [
  {
    key: 'trials',
    chapterNum: 'CHAPTER 01',
    range: 'PILLARS 01 – 04',
    title: 'READINESS, EXCLUSIVE TRIALS & CLUB EXPOSURE',
    subtitle: 'Evaluating readiness and creating a direct bridge to Indian & international professional clubs',
    accent: '#ccff00',
    motionType: 'kick',
  },
  {
    key: 'performance',
    chapterNum: 'CHAPTER 02',
    range: 'PILLARS 05 – 08',
    title: 'PRO TRANSITION & ELITE PERFORMANCE SUPPORT',
    subtitle: 'Adapting to the pro club environment with ongoing S&C, nutrition, psychology & technical growth',
    accent: '#ff5500',
    motionType: 'pitch',
  },
  {
    key: 'contracts',
    chapterNum: 'CHAPTER 03',
    range: 'PILLARS 09 – 12',
    title: 'CONTRACTS, REPRESENTATION & GLOBAL CAREER MOVES',
    subtitle: 'Informed career guidance, licensed agent coordination, strategic transfers & global pathways',
    accent: '#ccff00',
    motionType: 'ball',
  },
  {
    key: 'career',
    chapterNum: 'CHAPTER 04',
    range: 'PILLARS 13 – 18',
    title: 'PRO LIFESTYLE, BRANDING, FAMILY & LONG-TERM CAREER',
    subtitle: 'Rehabilitation, education, commercial branding, off-pitch conduct & lifelong career management',
    accent: '#ff5500',
    motionType: 'cup',
  },
];

const STAGE_3_PILLAR_META: Record<string, Stage3PillarMeta> = {
  '01': {
    phase: 'trials',
    spanClass: 'lg:col-span-5',
    accent: '#ccff00',
    theme: 'cyber-lime',
    icon: ShieldCheck,
  },
  '02': {
    phase: 'trials',
    spanClass: 'lg:col-span-7',
    accent: '#ccff00',
    theme: 'solid-lime',
    icon: Trophy,
    image: '/images/pillars/pillar-12.jpg',
  },
  '03': {
    phase: 'trials',
    spanClass: 'lg:col-span-6',
    accent: '#ff5500',
    theme: 'solid-orange',
    icon: Flag,
  },
  '04': {
    phase: 'trials',
    spanClass: 'lg:col-span-6',
    accent: '#ff5500',
    theme: 'cyber-orange',
    icon: Globe2,
    image: '/images/pillars/pillar-11.jpg',
  },
  '05': {
    phase: 'performance',
    spanClass: 'lg:col-span-5',
    accent: '#ccff00',
    theme: 'crisp-light',
    icon: Compass,
  },
  '06': {
    phase: 'performance',
    spanClass: 'lg:col-span-7',
    accent: '#ff5500',
    theme: 'cyber-orange',
    icon: Dumbbell,
    image: '/images/pillars/pillar-06.jpg',
  },
  '07': {
    phase: 'performance',
    spanClass: 'lg:col-span-5',
    accent: '#ff5500',
    theme: 'solid-orange',
    icon: Brain,
  },
  '08': {
    phase: 'performance',
    spanClass: 'lg:col-span-7',
    accent: '#ccff00',
    theme: 'solid-lime',
    icon: TrendingUp,
    isStepChain: true,
  },
  '09': {
    phase: 'contracts',
    spanClass: 'lg:col-span-6',
    accent: '#ccff00',
    theme: 'cyber-lime',
    icon: FileText,
    image: '/images/pillars/pillar-13.jpg',
  },
  '10': {
    phase: 'contracts',
    spanClass: 'lg:col-span-6',
    accent: '#ff5500',
    theme: 'solid-orange',
    icon: Handshake,
  },
  '11': {
    phase: 'contracts',
    spanClass: 'lg:col-span-7',
    accent: '#ccff00',
    theme: 'crisp-light',
    icon: ArrowRightLeft,
  },
  '12': {
    phase: 'contracts',
    spanClass: 'lg:col-span-5',
    accent: '#ccff00',
    theme: 'solid-lime',
    icon: Plane,
    image: '/images/pillars/pillar-10.jpg',
  },
  '13': {
    phase: 'career',
    spanClass: 'lg:col-span-4',
    accent: '#ff5500',
    theme: 'cyber-orange',
    icon: HeartPulse,
  },
  '14': {
    phase: 'career',
    spanClass: 'lg:col-span-4',
    accent: '#ccff00',
    theme: 'solid-lime',
    icon: GraduationCap,
  },
  '15': {
    phase: 'career',
    spanClass: 'lg:col-span-4',
    accent: '#ff5500',
    theme: 'solid-orange',
    icon: Sparkles,
  },
  '16': {
    phase: 'career',
    spanClass: 'lg:col-span-6',
    accent: '#ccff00',
    theme: 'cyber-lime',
    icon: Award,
  },
  '17': {
    phase: 'career',
    spanClass: 'lg:col-span-6',
    accent: '#ff5500',
    theme: 'crisp-light',
    icon: Users,
  },
  '18': {
    phase: 'career',
    spanClass: 'lg:col-span-12',
    accent: '#ccff00',
    theme: 'cyber-lime',
    icon: Trophy,
    image: '/images/brisk-residential-campus.jpg',
    isStepChain: true,
  },
};

const PILLAR_11_LADDER = [
  'ACADEMY',
  'PROFESSIONAL CLUB',
  'FIRST TEAM',
  'HIGHER-LEVEL CLUB',
  'INTERNATIONAL OPPORTUNITY',
];

export function Stage3FullPathway() {
  const s3Ref = useRef<HTMLElement>(null);
  const [activePhase, setActivePhase] = useState<Stage3PhaseKey>('all');
  const [activePillar, setActivePillar] = useState<string>('02');
  const [activeDevStep, setActiveDevStep] = useState<number>(0);
  const [activeCareerNode, setActiveCareerNode] = useState<number>(0);
  const [activePerfSubGroup, setActivePerfSubGroup] = useState<string | null>(null);

  useEffect(() => {
    const el = s3Ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.s3-chapter-banner').forEach((banner) => {
        gsap.from(banner, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: banner,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.s3-pillar-card').forEach((card, i) => {
        gsap.from(card, {
          y: 34,
          x: i % 2 === 0 ? -14 : 14,
          opacity: 0,
          duration: 0.58,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, el);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [activePhase]);

  const visibleChapters =
    activePhase === 'all'
      ? STAGE_3_CHAPTERS
      : STAGE_3_CHAPTERS.filter((ch) => ch.key === activePhase);

  return (
    <section
      ref={s3Ref}
      className="relative overflow-hidden rounded-3xl py-14 sm:py-20 px-4 sm:px-8 lg:px-10 bg-gradient-to-b from-[#172804] via-[#091108] to-[#260e03] text-white border-2 border-[#ccff00]/65 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
    >
      {/* Top Dual Brand Color Ribbon */}
      <div
        className="absolute inset-x-0 top-0 h-2"
        style={{
          background: 'linear-gradient(90deg, #ccff00 0%, #ff5500 50%, #ccff00 100%)',
        }}
        aria-hidden="true"
      />

      <FootballTacticalCanvasBg />

      {/* High-Energy Vibrant Floodlight Atmosphere (Zero Gaussian Blur Filter) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-24 -left-20 h-[520px] w-[520px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(204,255,0,0.28) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute top-1/4 -right-24 h-[560px] w-[560px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,85,0,0.3) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute top-2/3 -left-24 h-[520px] w-[520px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(204,255,0,0.24) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute -bottom-24 right-1/4 h-[520px] w-[520px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,85,0,0.28) 0%, transparent 68%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Vibrant Top Command Header + Interactive Phase Filter */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-2 bg-[#ff5500] text-white font-display font-bold uppercase tracking-widest text-sm sm:text-base px-5 py-2 rounded-full shadow-[0_0_25px_rgba(255,85,0,0.45)]">
                <Layers className="w-4 h-4 text-[#ccff00]" />
                <span>THE BRISK PROFESSIONAL PATHWAY · ALL 18 PILLARS</span>
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-6xl text-white">
                THE BRISK{' '}
                <span className="text-[#ccff00]">PROFESSIONAL</span>{' '}
                <span className="text-[#ff5500]">PATHWAY</span>
              </h2>
              <p className="text-base sm:text-lg text-white/95 leading-relaxed font-medium">
                Completing Stage 1 and Stage 2 is not the end of the Brisk journey. It is the beginning
                of the next chapter. And Brisk’s relationship with the player doesn’t have to end when
                the player signs — we aim to continue supporting our athletes as they progress through
                professional football.
              </p>
            </div>

            {/* Vibrant Brand Telemetry Badge */}
            <div className="self-start lg:self-end rounded-2xl border-2 border-[#ccff00] bg-gradient-to-r from-[#1f3305] to-[#2e1204] px-5 py-3.5 flex items-center gap-4 shadow-[0_12px_32px_rgba(204,255,0,0.18)]">
              <SpinningFootballMotionSvg className="w-12 h-12 shrink-0" accent="#ccff00" />
              <div>
                <p className="font-display font-bold uppercase tracking-widest text-sm text-[#ff5500]">
                  INTERACTIVE CAREER MATRIX
                </p>
                <p className="font-display font-bold uppercase text-lg sm:text-xl text-white">
                  4 CHAPTERS · <span className="text-[#ccff00]">18 PRO PILLARS</span>
                </p>
              </div>
            </div>
          </div>

          {/* Vibrant Interactive 4-Chapter Filter Tabs */}
          <div className="rounded-2xl border-2 border-[#ccff00]/45 bg-[#0a1208]/95 p-2.5 sm:p-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActivePhase('all')}
              className={`cursor-pointer rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wider text-sm sm:text-base transition-colors duration-200 ${
                activePhase === 'all'
                  ? 'bg-[#ccff00] text-black shadow-[0_0_24px_rgba(204,255,0,0.45)]'
                  : 'bg-[#1a2907] text-[#ccff00] border border-[#ccff00]/40 hover:bg-[#ccff00] hover:text-black'
              }`}
            >
              ALL 18 PILLARS
            </button>
            {STAGE_3_CHAPTERS.map((ch) => {
              const isSelected = activePhase === ch.key;
              const isChLime = ch.accent === '#ccff00';
              return (
                <button
                  key={ch.key}
                  type="button"
                  onClick={() => setActivePhase(ch.key)}
                  className={`cursor-pointer rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wider text-sm sm:text-base transition-colors duration-200 flex items-center gap-2 ${
                    isSelected
                      ? isChLime
                        ? 'bg-[#ccff00] text-black shadow-[0_0_24px_rgba(204,255,0,0.45)]'
                        : 'bg-[#ff5500] text-white shadow-[0_0_24px_rgba(255,85,0,0.5)]'
                      : isChLime
                        ? 'bg-[#1a2907] text-white border border-[#ccff00]/40 hover:bg-[#ccff00] hover:text-black'
                        : 'bg-[#2e1204] text-white border border-[#ff5500]/45 hover:bg-[#ff5500] hover:text-white'
                  }`}
                >
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full ${
                      isSelected
                        ? 'bg-current'
                        : isChLime
                          ? 'bg-[#ccff00]'
                          : 'bg-[#ff5500]'
                    }`}
                  />
                  <span>
                    {ch.range.replace('PILLARS ', '')} · {ch.chapterNum}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Sequential Career Chapters -> Vibrant Color-Blocked Architectural Bento Flow */}
        <div className="space-y-16 sm:space-y-20">
          {visibleChapters.map((chapter) => {
            const chapterPillars = STAGE_3_FULL_PILLARS.filter(
              (p) => STAGE_3_PILLAR_META[p.num]?.phase === chapter.key
            );
            const isChapterLime = chapter.accent === '#ccff00';

            return (
              <div key={chapter.key} className="space-y-6 sm:space-y-8">
                {/* Full-Color Brand Chapter Command Header */}
                <div
                  className={`s3-chapter-banner will-change-transform relative rounded-2xl p-5 sm:p-7 overflow-hidden border-2 ${
                    isChapterLime
                      ? 'bg-gradient-to-r from-[#ccff00] via-[#d8ff33] to-[#b2e600] text-black border-white/40 shadow-[0_16px_45px_rgba(204,255,0,0.22)]'
                      : 'bg-gradient-to-r from-[#ff5500] via-[#ff6a1f] to-[#d94100] text-white border-[#ccff00]/60 shadow-[0_16px_45px_rgba(255,85,0,0.28)]'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-lg px-3.5 py-1 font-display font-bold uppercase tracking-wider text-sm sm:text-base ${
                            isChapterLime
                              ? 'bg-black text-[#ccff00]'
                              : 'bg-black text-[#ccff00]'
                          }`}
                        >
                          {chapter.chapterNum}
                        </span>
                        <span
                          className={`rounded-lg px-3 py-1 font-display font-bold uppercase tracking-[0.16em] text-sm sm:text-base ${
                            isChapterLime
                              ? 'bg-[#ff5500] text-white'
                              : 'bg-[#ccff00] text-black'
                          }`}
                        >
                          {chapter.range}
                        </span>
                      </div>
                      <h3
                        className={`font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl leading-tight ${
                          isChapterLime ? 'text-black' : 'text-white'
                        }`}
                      >
                        {chapter.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-base font-semibold ${
                          isChapterLime ? 'text-black/80' : 'text-white/95'
                        }`}
                      >
                        {chapter.subtitle}
                      </p>
                    </div>

                    {/* Dark High-Contrast Pod for Animated Football Motion */}
                    <div className="shrink-0 self-start md:self-center rounded-xl border-2 border-black/30 bg-[#070b10] px-4 py-2.5 flex items-center gap-3 shadow-lg">
                      {chapter.motionType === 'kick' && (
                        <KickingBallMotionSvg className="w-24 h-12" />
                      )}
                      {chapter.motionType === 'pitch' && (
                        <TacticalPitchMotionSvg className="w-24 h-12" />
                      )}
                      {chapter.motionType === 'ball' && (
                        <SpinningFootballMotionSvg className="w-12 h-12" accent="#ccff00" />
                      )}
                      {chapter.motionType === 'cup' && (
                        <ChampionshipCupMotionSvg className="w-12 h-12" />
                      )}
                      <div className="hidden sm:block text-right">
                        <span className="block font-display font-bold uppercase text-sm tracking-wider text-[#ccff00]">
                          {chapterPillars.length} PILLARS
                        </span>
                        <span className="block text-xs uppercase tracking-widest text-[#ff5500] font-bold">
                          INTERACTIVE FLOW
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chapter Asymmetric 12-Col Vibrant Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {chapterPillars.map((pillar) => {
                    const meta = STAGE_3_PILLAR_META[pillar.num];
                    const IconComp = meta.icon;
                    const isActive = activePillar === pillar.num;
                    const isFlagship18 = pillar.num === '18';
                    const theme = meta.theme;

                    /* Special Vibrant Dual-Brand Flagship Finale for Pillar 18 */
                    if (isFlagship18) {
                      const ongoingItems = pillar.closing
                        ? pillar.closing.split(' • ').map((s) => s.trim())
                        : [];

                      return (
                        <div
                          key={pillar.num}
                          onClick={() => setActivePillar(pillar.num)}
                          onMouseEnter={() => setActivePillar(pillar.num)}
                          className={`s3-pillar-card will-change-transform ${meta.spanClass}`}
                        >
                          <div
                            className={`s3-card-inner group relative h-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#233b05] via-[#101a05] to-[#381403] border-2 p-6 sm:p-9 lg:p-10 transition-[transform,border-color] duration-250 hover:-translate-y-1 cursor-pointer ${
                              isActive
                                ? 'border-[#ccff00] shadow-[0_20px_60px_rgba(204,255,0,0.24)]'
                                : 'border-[#ccff00]/80 hover:border-[#ccff00]'
                            }`}
                          >
                            {/* Top Bold Dual-Color Brand Ribbon */}
                            <div
                              className="absolute inset-x-0 top-0 h-2"
                              style={{
                                background:
                                  'linear-gradient(90deg, #ccff00 0%, #ff5500 50%, #ccff00 100%)',
                              }}
                            />

                            {/* Vibrant Floodlights */}
                            <div
                              className="pointer-events-none absolute -top-24 -right-20 w-96 h-96 rounded-full"
                              style={{
                                background:
                                  'radial-gradient(circle, rgba(204,255,0,0.28) 0%, transparent 68%)',
                              }}
                              aria-hidden="true"
                            />
                            <div
                              className="pointer-events-none absolute -bottom-24 -left-20 w-96 h-96 rounded-full"
                              style={{
                                background:
                                  'radial-gradient(circle, rgba(255,85,0,0.28) 0%, transparent 68%)',
                              }}
                              aria-hidden="true"
                            />

                            <div className="relative z-10 space-y-8">
                              {/* Top Split: Title + Framed Campus Visual Banner */}
                              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                                <div className="lg:col-span-7 space-y-4">
                                  <div className="flex flex-wrap items-center gap-3">
                                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#ccff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.4)]">
                                      <IconComp className="w-6 h-6" />
                                    </span>
                                    <span className="rounded-lg bg-[#ff5500] px-4 py-1.5 font-display font-bold uppercase tracking-widest text-sm sm:text-base text-white">
                                      PILLAR {pillar.num} / 18 · FLAGSHIP PROGRAMME
                                    </span>
                                  </div>

                                  <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.18em] text-[#ccff00]">
                                    {pillar.tagline}
                                  </p>

                                  <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-[0.95] text-white">
                                    {pillar.title}
                                  </h3>

                                  {pillar.badge && (
                                    <span className="inline-block rounded-full bg-[#ccff00] text-[#000000] font-display font-bold uppercase tracking-wider text-sm sm:text-base px-5 py-2 shadow-[0_0_28px_rgba(204,255,0,0.45)]">
                                      {pillar.badge}
                                    </span>
                                  )}

                                  <p className="text-base sm:text-lg text-white/95 leading-relaxed font-medium">
                                    {pillar.intro}
                                  </p>
                                </div>

                                <div className="lg:col-span-5">
                                  <div className="p-[2px] rounded-2xl bg-gradient-to-br from-[#ccff00] via-[#ff5500] to-[#ccff00]">
                                    <div className="relative rounded-[14px] overflow-hidden aspect-[16/10] bg-[#06090e]">
                                      {meta.image && (
                                        <Image
                                          src={meta.image}
                                          alt={pillar.title}
                                          fill
                                          sizes="(max-width: 1024px) 100vw, 40vw"
                                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                        />
                                      )}
                                      <div
                                        className="absolute inset-0"
                                        style={{
                                          background:
                                            'linear-gradient(180deg, rgba(6,9,14,0.08) 0%, rgba(6,9,14,0.88) 100%)',
                                        }}
                                      />
                                      <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-3">
                                        <div>
                                          <span className="inline-block rounded bg-[#ff5500] px-2.5 py-0.5 font-display font-bold uppercase text-xs sm:text-sm tracking-widest text-white mb-1">
                                            LONG-TERM PRO PATHWAY
                                          </span>
                                          <span className="block font-display font-bold uppercase text-lg text-[#ccff00]">
                                            BEYOND THE FIRST CONTRACT
                                          </span>
                                        </div>
                                        <ChampionshipCupMotionSvg className="w-14 h-14 shrink-0" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Vibrant Interactive 8-Node Career Escalation Pipeline */}
                              {pillar.bullets && (
                                <div className="rounded-2xl border-2 border-[#ccff00]/55 bg-[#091205]/90 p-5 sm:p-6 space-y-4">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-display font-bold uppercase tracking-widest text-sm sm:text-base text-[#ccff00]">
                                      // LONG-TERM CAREER ESCALATION TRACK (CLICK OR HOVER ANY STAGE)
                                    </span>
                                    <span className="rounded-full bg-[#ff5500] text-white px-3.5 py-1 font-display font-bold uppercase text-sm">
                                      STAGE 0{activeCareerNode + 1} / 0{pillar.bullets.length}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                    {pillar.bullets.map((step, idx) => {
                                      const isReached = idx <= activeCareerNode;
                                      const isCurrent = idx === activeCareerNode;
                                      return (
                                        <button
                                          key={step}
                                          type="button"
                                          onMouseEnter={() => setActiveCareerNode(idx)}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveCareerNode(idx);
                                          }}
                                          className={`cursor-pointer text-left rounded-xl border-2 p-3.5 transition-colors duration-200 flex items-center justify-between gap-2 ${
                                            isCurrent
                                              ? 'bg-[#ccff00] border-[#ccff00] text-black shadow-[0_0_20px_rgba(204,255,0,0.4)]'
                                              : isReached
                                                ? 'bg-[#ff5500] border-[#ff7733] text-white'
                                                : 'bg-[#142206] border-[#ccff00]/35 text-white hover:border-[#ccff00]'
                                          }`}
                                        >
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span
                                              className={`shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-lg font-display font-bold text-sm ${
                                                isCurrent
                                                  ? 'bg-black text-[#ccff00]'
                                                  : isReached
                                                    ? 'bg-black text-[#ccff00]'
                                                    : 'bg-[#ccff00] text-black'
                                              }`}
                                            >
                                              0{idx + 1}
                                            </span>
                                            <span className="font-display font-bold uppercase text-sm sm:text-base leading-tight">
                                              {step}
                                            </span>
                                          </div>
                                          {idx < (pillar.bullets?.length ?? 0) - 1 && (
                                            <ArrowRight
                                              className={`w-4 h-4 shrink-0 ${
                                                isCurrent
                                                  ? 'text-black'
                                                  : isReached
                                                    ? 'text-[#ccff00]'
                                                    : 'text-[#ff5500]'
                                              }`}
                                            />
                                          )}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* All 9 Ongoing Support Ecosystem Badges + Full Verbatim Closing */}
                              {pillar.closing && (
                                <div className="space-y-3.5 pt-3 border-t border-[#ccff00]/30">
                                  <p className="font-display font-bold uppercase tracking-widest text-sm sm:text-base text-[#ccff00]">
                                    // THROUGHOUT THE ENTIRE JOURNEY
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {ongoingItems.map((item, i) => (
                                      <span
                                        key={item}
                                        className={`rounded-lg px-3.5 py-1.5 text-sm font-bold ${
                                          i % 2 === 0
                                            ? 'bg-[#ccff00] text-black'
                                            : 'bg-[#ff5500] text-white'
                                        }`}
                                      >
                                        {item}
                                      </span>
                                    ))}
                                  </div>
                                  <p className="text-sm sm:text-base font-semibold text-[#ccff00]">
                                    {pillar.closing}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    }

                    /* Theme Style Tokens for Pillars 01 – 17 */
                    const cardSurfaceClass =
                      theme === 'solid-lime'
                        ? 'bg-gradient-to-br from-[#dcff38] via-[#ccff00] to-[#b2e600] text-black border-2 border-[#e6ff66] shadow-[0_18px_45px_rgba(204,255,0,0.18)]'
                        : theme === 'solid-orange'
                          ? 'bg-gradient-to-br from-[#ff6a1f] via-[#ff5500] to-[#d43d00] text-white border-2 border-[#ff884d] shadow-[0_18px_45px_rgba(255,85,0,0.22)]'
                          : theme === 'crisp-light'
                            ? 'bg-gradient-to-br from-[#ffffff] via-[#f6f9ee] to-[#e9f2d0] text-black border-2 border-[#ccff00] shadow-[0_18px_45px_rgba(0,0,0,0.35)]'
                            : theme === 'cyber-lime'
                              ? 'bg-gradient-to-br from-[#233b05] via-[#122004] to-[#080f05] text-white border-2 border-[#ccff00]/80 shadow-[0_18px_45px_rgba(204,255,0,0.12)]'
                              : 'bg-gradient-to-br from-[#3d1604] via-[#210c03] to-[#0b090e] text-white border-2 border-[#ff5500]/80 shadow-[0_18px_45px_rgba(255,85,0,0.15)]';

                    const isLightText =
                      theme === 'solid-orange' ||
                      theme === 'cyber-lime' ||
                      theme === 'cyber-orange';

                    const iconBoxClass =
                      theme === 'solid-lime'
                        ? 'bg-black text-[#ccff00] border-black'
                        : theme === 'solid-orange'
                          ? 'bg-black text-[#ccff00] border-black/40'
                          : theme === 'crisp-light'
                            ? 'bg-[#ff5500] text-white border-[#ff5500]'
                            : theme === 'cyber-lime'
                              ? 'bg-[#ccff00] text-black border-[#ccff00]'
                              : 'bg-[#ff5500] text-white border-[#ff5500]';

                    const pillarLabelClass =
                      theme === 'solid-lime'
                        ? 'bg-black/15 text-black'
                        : theme === 'solid-orange'
                          ? 'bg-black/30 text-white'
                          : theme === 'crisp-light'
                            ? 'bg-black text-[#ccff00]'
                            : theme === 'cyber-lime'
                              ? 'bg-[#ccff00]/20 text-[#ccff00]'
                              : 'bg-[#ff5500]/25 text-[#ccff00]';

                    const taglineClass =
                      theme === 'solid-lime'
                        ? 'inline-block rounded-md bg-[#ff5500] text-white px-2.5 py-0.5'
                        : theme === 'solid-orange'
                          ? 'inline-block rounded-md bg-black/85 text-[#ccff00] px-2.5 py-0.5'
                          : theme === 'crisp-light'
                            ? 'text-[#d94100]'
                            : 'text-[#ccff00]';

                    const titleClass = isLightText ? 'text-white' : 'text-black';

                    const introClass =
                      theme === 'solid-lime'
                        ? 'text-black/90 font-medium'
                        : theme === 'solid-orange'
                          ? 'text-white font-medium'
                          : theme === 'crisp-light'
                            ? 'text-slate-900 font-medium'
                            : 'text-white/90';

                    const bigNumClass =
                      theme === 'solid-lime'
                        ? 'text-black/25 group-hover:text-black/55'
                        : theme === 'solid-orange'
                          ? 'text-black/35 group-hover:text-[#ccff00]'
                          : theme === 'crisp-light'
                            ? 'text-[#ff5500]/35 group-hover:text-[#ff5500]'
                            : theme === 'cyber-lime'
                              ? 'text-[#ccff00]/40 group-hover:text-[#ccff00]'
                              : 'text-[#ff5500]/45 group-hover:text-[#ccff00]';

                    const bulletChipClass =
                      theme === 'solid-lime'
                        ? 'bg-black text-white border-black'
                        : theme === 'solid-orange'
                          ? 'bg-black/85 text-white border-black/50'
                          : theme === 'crisp-light'
                            ? 'bg-[#0e141b] text-white border-black/15'
                            : theme === 'cyber-lime'
                              ? 'bg-[#ccff00]/16 text-white border-[#ccff00]/50'
                              : 'bg-[#ff5500]/22 text-white border-[#ff5500]/55';

                    const bulletDotClass =
                      theme === 'cyber-lime' ? 'bg-[#ff5500]' : 'bg-[#ccff00]';

                    const closingBoxClass =
                      theme === 'solid-lime'
                        ? 'rounded-xl bg-black text-[#ccff00] px-4 py-3'
                        : theme === 'solid-orange'
                          ? 'rounded-xl bg-black/90 text-[#ccff00] px-4 py-3'
                          : theme === 'crisp-light'
                            ? 'rounded-xl bg-[#0e141b] text-[#ccff00] px-4 py-3'
                            : theme === 'cyber-lime'
                              ? 'rounded-xl bg-[#ccff00] text-black px-4 py-3'
                              : 'rounded-xl bg-[#ff5500] text-white px-4 py-3';

                    /* Vibrant Asymmetric Bento Cards (Pillars 01 – 17) */
                    return (
                      <div
                        key={pillar.num}
                        onClick={() => setActivePillar(pillar.num)}
                        onMouseEnter={() => setActivePillar(pillar.num)}
                        className={`s3-pillar-card will-change-transform ${meta.spanClass}`}
                      >
                        <div
                          className={`s3-card-inner group relative h-full rounded-2xl overflow-hidden p-6 sm:p-7 flex flex-col justify-between gap-5 transition-[transform,border-color] duration-250 hover:-translate-y-1.5 cursor-pointer ${cardSurfaceClass} ${
                            isActive ? 'ring-2 ring-white' : ''
                          }`}
                        >
                          {/* Top High-Contrast Brand Accent Strip */}
                          <div
                            className={`absolute inset-x-0 top-0 h-1.5 origin-left transition-transform duration-300 ${
                              isActive ? 'scale-x-100' : 'scale-x-75 group-hover:scale-x-100'
                            }`}
                            style={{
                              background:
                                theme === 'solid-lime'
                                  ? 'linear-gradient(90deg, #000000 0%, #ff5500 100%)'
                                  : theme === 'solid-orange'
                                    ? 'linear-gradient(90deg, #ccff00 0%, #000000 100%)'
                                    : 'linear-gradient(90deg, #ccff00 0%, #ff5500 100%)',
                            }}
                          />

                          {/* Decorative Pitch Corner Rings */}
                          <svg
                            viewBox="0 0 120 120"
                            fill="none"
                            className="pointer-events-none absolute bottom-0 right-0 w-32 h-32 opacity-20"
                            aria-hidden="true"
                          >
                            <circle
                              cx="120"
                              cy="120"
                              r="86"
                              stroke={
                                theme === 'solid-lime' || theme === 'crisp-light'
                                  ? '#000000'
                                  : '#ccff00'
                              }
                              strokeWidth="2.5"
                            />
                            <circle
                              cx="120"
                              cy="120"
                              r="46"
                              stroke={
                                theme === 'solid-lime' || theme === 'crisp-light'
                                  ? '#ff5500'
                                  : '#ffffff'
                              }
                              strokeWidth="2"
                              strokeDasharray="6 6"
                            />
                          </svg>

                          <div className="relative z-10 space-y-4">
                            {/* Featured Photography Banner on Milestone Cards */}
                            {meta.image && (
                              <div className="relative -mx-6 -mt-6 sm:-mx-7 sm:-mt-7 mb-4 h-48 sm:h-52 overflow-hidden border-b-2 border-black/20">
                                <Image
                                  src={meta.image}
                                  alt={pillar.title}
                                  fill
                                  sizes="(max-width: 1024px) 100vw, 50vw"
                                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                />
                                <div
                                  className="absolute inset-0"
                                  style={{
                                    background:
                                      'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.55) 100%)',
                                  }}
                                />
                                <div className="absolute top-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-2 rounded-lg bg-black text-[#ccff00] border border-[#ccff00]/50 px-3.5 py-1 font-display font-bold uppercase tracking-wider text-sm">
                                    <IconComp className="w-4 h-4" />
                                    <span>PILLAR {pillar.num} / 18</span>
                                  </span>
                                  {pillar.badge && (
                                    <span className="rounded-full bg-[#ff5500] text-white font-display font-bold uppercase tracking-wider text-sm px-4 py-1 shadow-md">
                                      {pillar.badge}
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Card Top Header Row */}
                            <div className="flex items-start justify-between gap-4">
                              <div className="space-y-2">
                                {!meta.image && (
                                  <div className="flex items-center gap-2.5 pb-0.5">
                                    <span
                                      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border ${iconBoxClass}`}
                                    >
                                      <IconComp className="w-4 h-4" />
                                    </span>
                                    <span
                                      className={`rounded-md px-2.5 py-1 font-display font-bold uppercase tracking-widest text-sm ${pillarLabelClass}`}
                                    >
                                      PILLAR {pillar.num} / 18
                                    </span>
                                  </div>
                                )}
                                <div>
                                  <p
                                    className={`text-sm sm:text-base font-display font-bold uppercase tracking-[0.14em] ${taglineClass}`}
                                  >
                                    {pillar.tagline}
                                  </p>
                                </div>
                                <h3
                                  className={`font-display font-bold uppercase text-2xl sm:text-3xl leading-[0.98] ${titleClass}`}
                                >
                                  {pillar.title}
                                </h3>
                              </div>

                              <span
                                className={`font-display font-bold text-4xl sm:text-5xl tabular-nums leading-none select-none transition-colors duration-200 ${bigNumClass}`}
                              >
                                {pillar.num}
                              </span>
                            </div>

                            {!meta.image && pillar.badge && (
                              <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase tracking-wider text-sm sm:text-base px-4 py-1.5 shadow-md">
                                {pillar.badge}
                              </span>
                            )}

                            <p className={`text-sm sm:text-base leading-relaxed ${introClass}`}>
                              {pillar.intro}
                            </p>

                            {/* Interactive Connected Progression Chain for Pillar 08 (Solid Lime Card) */}
                            {pillar.bullets && meta.isStepChain ? (
                              <div className="pt-3 border-t border-black/20 space-y-2.5">
                                <span className="inline-block rounded bg-black text-[#ccff00] px-3 py-1 font-display font-bold uppercase tracking-wider text-sm">
                                  // CONTINUOUS PRO DEVELOPMENT LOOP (TAP OR HOVER STEP)
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  {pillar.bullets.map((b, idx) => {
                                    const isStepActive = activeDevStep === idx;
                                    return (
                                      <button
                                        key={b}
                                        type="button"
                                        onMouseEnter={() => setActiveDevStep(idx)}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setActiveDevStep(idx);
                                        }}
                                        className={`cursor-pointer text-left rounded-xl border-2 px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors duration-200 ${
                                          isStepActive
                                            ? 'bg-[#ff5500] border-black text-white shadow-md'
                                            : 'bg-black border-black text-white hover:bg-[#161f29]'
                                        }`}
                                      >
                                        <span className="flex items-center gap-2 text-sm font-bold">
                                          <span
                                            className={`font-display font-bold text-sm px-1.5 py-0.5 rounded ${
                                              isStepActive
                                                ? 'bg-black text-[#ccff00]'
                                                : 'bg-[#ccff00] text-black'
                                            }`}
                                          >
                                            0{idx + 1}
                                          </span>
                                          <span>{b}</span>
                                        </span>
                                        {idx < (pillar.bullets?.length ?? 0) - 1 && (
                                          <ArrowRight
                                            className={`w-4 h-4 shrink-0 ${
                                              isStepActive ? 'text-white' : 'text-[#ccff00]'
                                            }`}
                                          />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : (
                              /* High-Contrast Brand Bullet Chips */
                              pillar.bullets && (
                                <div
                                  className={`flex flex-wrap gap-2 pt-3 border-t ${
                                    isLightText ? 'border-white/20' : 'border-black/15'
                                  }`}
                                >
                                  {pillar.bullets.map((b) => (
                                    <span
                                      key={b}
                                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-semibold ${bulletChipClass}`}
                                    >
                                      <span
                                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${bulletDotClass}`}
                                      />
                                      <span>{b}</span>
                                    </span>
                                  ))}
                                </div>
                              )
                            )}

                            {/* Vibrant Dual Performance Sub-Panels for Pillar 06 */}
                            {pillar.subGroups && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/20">
                                {pillar.subGroups.map((sg, sgIdx) => {
                                  const isSgFocused = activePerfSubGroup === sg.label;
                                  return (
                                    <div
                                      key={sg.label}
                                      onMouseEnter={() => setActivePerfSubGroup(sg.label)}
                                      onMouseLeave={() => setActivePerfSubGroup(null)}
                                      className={`rounded-xl border-2 p-4 space-y-2.5 transition-colors duration-200 ${
                                        sgIdx === 0
                                          ? isSgFocused
                                            ? 'bg-[#ccff00] border-[#ccff00] text-black'
                                            : 'bg-[#1b2e05] border-[#ccff00]/75 text-white'
                                          : isSgFocused
                                            ? 'bg-[#ff5500] border-white text-white'
                                            : 'bg-[#361404] border-[#ff5500]/80 text-white'
                                      }`}
                                    >
                                      <p
                                        className={`text-sm sm:text-base font-display font-bold uppercase tracking-wider ${
                                          sgIdx === 0
                                            ? isSgFocused
                                              ? 'text-black'
                                              : 'text-[#ccff00]'
                                            : 'text-[#ccff00]'
                                        }`}
                                      >
                                        {sg.label}
                                      </p>
                                      <ul className="space-y-1.5">
                                        {sg.items.map((item) => (
                                          <li
                                            key={item}
                                            className={`text-xs sm:text-sm font-medium flex items-start gap-2 ${
                                              sgIdx === 0 && isSgFocused
                                                ? 'text-black'
                                                : 'text-white'
                                            }`}
                                          >
                                            <CheckCircle2
                                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                                sgIdx === 0 && isSgFocused
                                                  ? 'text-[#ff5500]'
                                                  : 'text-[#ccff00]'
                                              }`}
                                            />
                                            <span>{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Vibrant Connected Club Ladder on Pillar 11 (Crisp-Light Card) */}
                            {pillar.num === '11' && (
                              <div className="rounded-xl bg-[#0e141b] border-2 border-[#ff5500] p-4 space-y-2.5">
                                <span className="block font-display font-bold uppercase tracking-wider text-xs sm:text-sm text-[#ff5500]">
                                  // STRATEGIC PROGRESSION LADDER
                                </span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {PILLAR_11_LADDER.map((rung, idx) => (
                                    <React.Fragment key={rung}>
                                      <span
                                        className={`rounded-md px-2.5 py-1 font-display font-bold uppercase text-xs sm:text-sm ${
                                          idx % 2 === 0
                                            ? 'bg-[#ccff00] text-black'
                                            : 'bg-[#ff5500] text-white'
                                        }`}
                                      >
                                        {rung}
                                      </span>
                                      {idx < PILLAR_11_LADDER.length - 1 && (
                                        <ArrowRight className="w-3.5 h-3.5 text-[#ccff00] shrink-0" />
                                      )}
                                    </React.Fragment>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {pillar.closing && (
                            <div className={`relative z-10 ${closingBoxClass}`}>
                              <p className="text-sm sm:text-base font-bold leading-snug">
                                {pillar.closing}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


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
    bullets: ['What did you do well ?', 'Where did you struggle ?', 'What decisions could have been better ?', 'What must you improve before the next match ?'],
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
      {/* Modern Aero-Grooved Match Ball Body */}
      <g className="origin-center animate-[spin_7s_linear_infinite]">
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="#070b10"
          stroke={accent}
          strokeWidth="2.4"
        />
        {/* Offset Concentric Aero-Speed Rings (Modern Match Ball) */}
        <circle cx="64" cy="56" r="24" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="24 8" />
        <circle cx="64" cy="56" r="18" stroke="#ff5500" strokeOpacity="0.65" strokeWidth="1.8" strokeDasharray="18 10" />
        <circle cx="64" cy="56" r="11" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2" />
        {/* Sculpted Aerodynamic Chevron Grooves */}
        <path d="M 32 46 L 44 52 L 38 64 L 48 72 L 40 84" stroke={accent} strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 52 28 L 62 36 L 74 30" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 60 92 L 72 82 L 86 84" stroke="#ff5500" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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

      gsap.fromTo(
        '.s1-fixed-scroll-cue',
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.25,
          scrollTrigger: {
            trigger: '.s1-cards-area',
            start: 'top 75%',
            end: 'bottom 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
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
        {/* Centered Section Header */}
        <div className="text-center space-y-3 max-w-4xl mx-auto">
          <p className="text-lg sm:text-xl font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
            // COMPLETE STAGE 1 BREAKDOWN
          </p>
          <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl text-white">
            THE BRISK ONLINE PLAYER{' '}
            <span className="text-[#ccff00]">DEVELOPMENT MODEL (12 STEPS)</span>
          </h2>
        </div>

        {/* Fixed Bottom Scroll-Down Mouse Cue (Visible only while scrolling Stage 1 cards) */}
        <div
          className="s1-fixed-scroll-cue opacity-0 invisible fixed bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center gap-2.5 rounded-full bg-[#090e15]/95 border border-[#ccff00]/45 px-4 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
          aria-hidden="true"
        >
          <div className="w-5 h-8 rounded-full border-2 border-[#ccff00] flex items-start justify-center p-1">
            <span className="w-1 h-2 rounded-full bg-[#ccff00] animate-bounce" />
          </div>
          <span className="text-xs font-display font-bold uppercase tracking-[0.2em] text-white">
            SCROLL DOWN
          </span>
        </div>

        {/* Sticky 3D Vertical Card-Stacking Flow (01 -> 12) */}
        <div className="s1-cards-area space-y-12 sm:space-y-16 pb-16">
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
    closing: '',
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
    closing: '',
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
    closing: '',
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
    closing: '',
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
    closing: '',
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
    closing: '',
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
type Stage3CardSurface = 'white' | 'black';
type Stage3MediaLayout = 'panoramic' | 'split-right' | 'split-left';

interface Stage3PillarMeta {
  phase: Exclude<Stage3PhaseKey, 'all'>;
  surface: Stage3CardSurface;
  layout: Stage3MediaLayout;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  isStepChain?: boolean;
}

const STAGE_3_CHAPTERS: {
  key: Exclude<Stage3PhaseKey, 'all'>;
  num: string;
  chapterLabel: string;
  range: string;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'trials',
    num: '01',
    chapterLabel: 'PHASE 01',
    range: '01 — 04',
    title: 'Readiness, Trials & Club Exposure',
    subtitle:
      'Comprehensive readiness evaluation and a direct bridge into top-tier Indian and international professional club environments.',
  },
  {
    key: 'performance',
    num: '02',
    chapterLabel: 'PHASE 02',
    range: '05 — 08',
    title: 'Pro Transition & Performance Support',
    subtitle:
      'Structured adaptation to professional club demands with ongoing strength, nutrition, sports psychology and technical evolution.',
  },
  {
    key: 'contracts',
    num: '03',
    chapterLabel: 'PHASE 03',
    range: '09 — 12',
    title: 'Contracts, Representation & Transfers',
    subtitle:
      'Informed contractual education, licensed agent coordination, strategic club progression and global career pathways.',
  },
  {
    key: 'career',
    num: '04',
    chapterLabel: 'PHASE 04',
    range: '13 — 18',
    title: 'Pro Life, Branding & Long-Term Career',
    subtitle:
      'Rehabilitation, lifelong education, commercial branding, off-pitch conduct, family guidance and multi-year career management.',
  },
];

const STAGE_3_PILLAR_META: Record<string, Stage3PillarMeta> = {
  '01': {
    phase: 'trials',
    surface: 'white',
    layout: 'split-right',
    icon: ShieldCheck,
    image: '/images/people/people-ecosystem.jpg',
  },
  '02': {
    phase: 'trials',
    surface: 'black',
    layout: 'panoramic',
    icon: Trophy,
    image: '/images/people/people-huddle.png',
  },
  '03': {
    phase: 'trials',
    surface: 'white',
    layout: 'split-left',
    icon: Flag,
    image: '/images/pillars/pillar-12.jpg',
  },
  '04': {
    phase: 'trials',
    surface: 'black',
    layout: 'panoramic',
    icon: Globe2,
    image: '/images/pillars/pillar-11.jpg',
  },
  '05': {
    phase: 'performance',
    surface: 'white',
    layout: 'split-right',
    icon: Compass,
    image: '/images/pillars/pillar-09.jpg',
  },
  '06': {
    phase: 'performance',
    surface: 'black',
    layout: 'panoramic',
    icon: Dumbbell,
    image: '/images/pillars/pillar-06.jpg',
  },
  '07': {
    phase: 'performance',
    surface: 'white',
    layout: 'split-left',
    icon: Brain,
    image: '/images/stage3/s3-07-psychology.jpg',
  },
  '08': {
    phase: 'performance',
    surface: 'black',
    layout: 'split-right',
    icon: TrendingUp,
    image: '/images/pillars/pillar-05.jpg',
    isStepChain: true,
  },
  '09': {
    phase: 'contracts',
    surface: 'white',
    layout: 'split-right',
    icon: FileText,
    image: '/images/stage3/s3-09-contracts.jpg',
  },
  '10': {
    phase: 'contracts',
    surface: 'black',
    layout: 'split-left',
    icon: Handshake,
    image: '/images/stage3/s3-10-representation.jpg',
  },
  '11': {
    phase: 'contracts',
    surface: 'white',
    layout: 'panoramic',
    icon: ArrowRightLeft,
    image: '/images/stage3/s3-11-transfers.jpg',
  },
  '12': {
    phase: 'contracts',
    surface: 'black',
    layout: 'panoramic',
    icon: Plane,
    image: '/images/ambition/ultimate-ambition.png',
  },
  '13': {
    phase: 'career',
    surface: 'white',
    layout: 'split-right',
    icon: HeartPulse,
    image: '/images/pillars/pillar-07.jpg',
  },
  '14': {
    phase: 'career',
    surface: 'black',
    layout: 'split-left',
    icon: GraduationCap,
    image: '/images/pillars/pillar-03.jpg',
  },
  '15': {
    phase: 'career',
    surface: 'white',
    layout: 'split-right',
    icon: Sparkles,
    image: '/images/stage3/s3-15-branding.jpg',
  },
  '16': {
    phase: 'career',
    surface: 'black',
    layout: 'split-left',
    icon: Award,
    image: '/images/stage3/s3-16-lifeskills.jpg',
  },
  '17': {
    phase: 'career',
    surface: 'white',
    layout: 'split-right',
    icon: Users,
    image: '/images/stage3/s3-17-family.jpg',
  },
  '18': {
    phase: 'career',
    surface: 'black',
    layout: 'panoramic',
    icon: Trophy,
    image: '/images/stage3/s3-18-career.jpg',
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
  const [activePillar, setActivePillar] = useState<string>('01');
  const [activeDevStep, setActiveDevStep] = useState<number>(0);
  const [activeCareerNode, setActiveCareerNode] = useState<number>(0);

  useEffect(() => {
    const el = s3Ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      /* 1. Phase Scroll-Scrubbed Progress Spines */
      gsap.utils.toArray<HTMLElement>('.s3-chapter-row').forEach((row) => {
        const fill = row.querySelector<HTMLElement>('.s3-phase-rail-fill');
        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 65%',
                end: 'bottom 55%',
                scrub: 0.35,
              },
            }
          );
        }
      });

      /* 2. Multi-Layer GSAP Choreography per Pillar Card */
      gsap.utils.toArray<HTMLElement>('.s3-pillar-card').forEach((card) => {
        const pillarId = card.dataset.pillar;
        const shutter = card.querySelector<HTMLElement>('.s3-media-shutter');
        const parallaxWrap = card.querySelector<HTMLElement>('.s3-parallax-img');
        const rules = card.querySelectorAll<HTMLElement>('.s3-rule-line');
        const specs = card.querySelectorAll<HTMLElement>('.s3-spec-item');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 87%',
            once: true,
          },
        });

        /* Card 3D perspective entrance */
        tl.from(
          card,
          {
            y: 44,
            rotateX: 4,
            scale: 0.97,
            opacity: 0,
            transformPerspective: 1200,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0
        );

        /* Editorial photo shutter wipe + gentle zoom settle */
        if (shutter) {
          tl.fromTo(
            shutter,
            { scaleX: 1 },
            {
              scaleX: 0,
              transformOrigin: 'right center',
              duration: 0.82,
              ease: 'expo.inOut',
            },
            0.08
          );
        }

        /* Hairline rule draw from left */
        if (rules.length > 0) {
          tl.fromTo(
            rules,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              duration: 0.65,
              stagger: 0.08,
              ease: 'expo.out',
            },
            0.22
          );
        }

        /* Staggered specification bullets cascade */
        if (specs.length > 0) {
          tl.from(
            specs,
            {
              y: 12,
              opacity: 0,
              duration: 0.38,
              stagger: 0.022,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            0.26
          );
        }

        /* Continuous GPU-accelerated vertical window parallax on card image */
        if (parallaxWrap) {
          gsap.fromTo(
            parallaxWrap,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        /* Active pillar tracking for sticky directory & counter */
        if (pillarId) {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => setActivePillar(pillarId),
            onEnterBack: () => setActivePillar(pillarId),
          });
        }
      });
      gsap.fromTo(
        '.s3-fixed-scroll-cue',
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.25,
          scrollTrigger: {
            trigger: '.s3-cards-area',
            start: 'top 75%',
            end: 'bottom 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, el);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [activePhase]);

  /* Zero-rerender 120fps pointer spotlight & subtle 3D magnetic tilt */
  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    target.style.setProperty('--mx', `${x}px`);
    target.style.setProperty('--my', `${y}px`);
    target.style.setProperty('--rx', `${(-ny * 3.2).toFixed(2)}deg`);
    target.style.setProperty('--ry', `${(nx * 3.2).toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    target.style.setProperty('--rx', '0deg');
    target.style.setProperty('--ry', '0deg');
  };

  const scrollToPillar = (num: string) => {
    setActivePillar(num);
    const target = document.getElementById(`s3-pillar-${num}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const visibleChapters =
    activePhase === 'all'
      ? STAGE_3_CHAPTERS
      : STAGE_3_CHAPTERS.filter((ch) => ch.key === activePhase);

  const progressPct = Math.min(100, Math.max(6, (Number(activePillar) / 18) * 100));

  return (
    <section
      ref={s3Ref}
      className="relative rounded-[32px] py-14 sm:py-20 px-5 sm:px-9 lg:px-12 bg-[#0c0c0f] text-white border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
    >
      {/* Subtle Architectural Hairline Grid */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[32px] opacity-65"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Clean Editorial Header + Minimal Segmented Phase Switcher */}
        <div className="space-y-8 border-b border-white/10 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white px-4 py-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.18em] shadow-[0_0_20px_rgba(255,85,0,0.35)]">
                <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
                <span>THE BRISK PROFESSIONAL PATHWAY · ALL 18 PILLARS</span>
              </div>

              <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
                THE BRISK{' '}
                <span className="text-[#ccff00]">PROFESSIONAL PATHWAY.</span>
              </h2>

              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Completing Stage 1 and Stage 2 is not the end of the Brisk journey. It is the
                beginning of the next chapter. And Brisk’s relationship with the player doesn’t
                have to end when the player signs — we aim to continue supporting our athletes as
                they progress through professional football.
              </p>
            </div>

            {/* Minimal Monochrome Counter Pod with Live Animated Progress Bar */}
            <div className="self-start lg:self-end rounded-2xl bg-[#141418] border border-white/12 px-5 py-4 space-y-3 shadow-[0_8px_24px_rgba(0,0,0,0.3)] min-w-[260px]">
              <div className="flex items-center justify-between gap-5">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    ACTIVE FOCUS
                  </span>
                  <span className="font-display font-bold text-2xl sm:text-3xl text-white tabular-nums">
                    {activePillar} <span className="text-zinc-600">/</span>{' '}
                    <span className="text-zinc-400">18</span>
                  </span>
                </div>
                <div className="h-9 w-px bg-white/10" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    ARCHITECTURE
                  </span>
                  <span className="font-display font-bold uppercase text-base sm:text-lg text-white">
                    4 CAREER PHASES
                  </span>
                </div>
              </div>
              <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width] duration-300 ease-out"
                  style={{
                    width: `${progressPct}%`,
                    background: 'linear-gradient(90deg, #ff5500 0%, #ccff00 100%)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Modern Segmented Pill Filter */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#141418] p-1.5 border border-white/12">
            <button
              type="button"
              onClick={() => setActivePhase('all')}
              className={`cursor-pointer rounded-xl px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider transition-colors duration-200 flex items-center gap-2 ${
                activePhase === 'all'
                  ? 'bg-[#ccff00] text-[#09090b]'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {activePhase === 'all' && <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />}
              <span>All 18 Pillars</span>
            </button>
            {STAGE_3_CHAPTERS.map((ch) => {
              const isSelected = activePhase === ch.key;
              return (
                <button
                  key={ch.key}
                  type="button"
                  onClick={() => setActivePhase(ch.key)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider transition-colors duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#ccff00] text-[#09090b]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />}
                  <span>
                    {ch.range} · {ch.chapterLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixed Bottom Scroll-Down Mouse Cue (Visible only while scrolling Stage 3 cards) */}
        <div
          className="s3-fixed-scroll-cue opacity-0 invisible fixed bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center gap-2.5 rounded-full bg-[#09090b]/95 border border-[#ff5500]/55 px-4 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
          aria-hidden="true"
        >
          <div className="w-5 h-8 rounded-full border-2 border-[#ff5500] flex items-start justify-center p-1">
            <span className="w-1 h-2 rounded-full bg-[#ff5500] animate-bounce" />
          </div>
          <span className="text-xs font-display font-bold uppercase tracking-[0.2em] text-white">
            SCROLL DOWN
          </span>
        </div>

        {/* 4 Editorial Chapters: Sticky Left Index Rail + Right Architectural Card Stream */}
        <div className="s3-cards-area space-y-20 sm:space-y-28">
          {visibleChapters.map((chapter) => {
            const chapterPillars = STAGE_3_FULL_PILLARS.filter(
              (p) => STAGE_3_PILLAR_META[p.num]?.phase === chapter.key
            );

            return (
              <div
                key={chapter.key}
                className="s3-chapter-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Sticky Left Editorial Chapter Masthead & Live GSAP Scrubbed Directory */}
                <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                  <div className="relative pl-4 space-y-3">
                    {/* Vertical GSAP Scroll-Scrubbed Progress Spine */}
                    <div
                      className="pointer-events-none absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-white/10 overflow-hidden"
                      aria-hidden="true"
                    >
                      <div className="s3-phase-rail-fill w-full h-full bg-[#ff5500] origin-top" />
                    </div>

                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                        <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
                        <span>{chapter.chapterLabel}</span>
                      </span>
                      <span className="font-display font-bold text-sm uppercase tracking-widest text-zinc-500">
                        PILLARS {chapter.range}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-3 pt-1">
                      <span className="font-display font-bold text-5xl sm:text-6xl leading-none text-white/[0.14] select-none">
                        {chapter.num}
                      </span>
                      <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl leading-[1.02] text-white">
                        {chapter.title}
                      </h3>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed">{chapter.subtitle}</p>
                  </div>

                  {/* Interactive Pillar Quick-Jump Directory */}
                  <nav
                    aria-label={`${chapter.title} pillars`}
                    className="hidden lg:flex flex-col rounded-2xl bg-[#141418] border border-white/12 p-2 shadow-[0_8px_24px_rgba(0,0,0,0.28)]"
                  >
                    {chapterPillars.map((p) => {
                      const isCurrent = activePillar === p.num;
                      return (
                        <button
                          key={p.num}
                          type="button"
                          onClick={() => scrollToPillar(p.num)}
                          className={`cursor-pointer group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 ${
                            isCurrent
                              ? 'bg-[#ccff00] text-[#09090b]'
                              : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              className={`font-display font-bold text-sm tabular-nums ${
                                isCurrent ? 'text-[#ff5500]' : 'text-zinc-500'
                              }`}
                            >
                              {p.num}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider truncate">
                              {p.title}
                            </span>
                          </span>
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${
                              isCurrent ? 'bg-[#ff5500] opacity-100' : 'opacity-0'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </nav>
                </aside>

                {/* Right Modern Architectural Cards Stream with GSAP + 3D Spotlight Tilt */}
                <div className="lg:col-span-8 space-y-7">
                  {chapterPillars.map((pillar) => {
                    const meta = STAGE_3_PILLAR_META[pillar.num];
                    const IconComp = meta.icon;
                    const isDark = meta.surface === 'black';
                    const isActive = activePillar === pillar.num;
                    const isFlagship18 = pillar.num === '18';
                    const isSplit = meta.layout === 'split-right' || meta.layout === 'split-left';

                    const ongoingItems =
                      isFlagship18 && pillar.closing
                        ? pillar.closing.split(' • ').map((s) => s.trim())
                        : [];

                    /* Reusable Editorial Photo Block with GSAP Shutter Reveal + Scroll Parallax */
                    const mediaWindow = (aspectClass: string) => (
                      <div
                        className={`relative rounded-2xl overflow-hidden ${aspectClass} border ${
                          isDark
                            ? 'border-white/12 bg-zinc-900'
                            : 'border-black/[0.08] bg-zinc-100'
                        }`}
                      >
                        <div className="s3-parallax-img absolute -inset-y-5 inset-x-0 will-change-transform">
                          <Image
                            src={meta.image}
                            alt={pillar.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 760px"
                            className="object-cover object-center scale-[1.04] grayscale-[18%] group-hover:grayscale-0 group-hover:scale-[1.09] transition-[transform,filter] duration-700 ease-out"
                          />
                        </div>

                        {/* Subtle Editorial Gradient Vignette */}
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: isDark
                              ? 'linear-gradient(180deg, rgba(10,10,12,0.04) 0%, rgba(10,10,12,0.52) 100%)'
                              : 'linear-gradient(180deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.28) 100%)',
                          }}
                        />

                        {/* Corner Editorial Frame Index Pill */}
                        <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 border border-white/15 px-3 py-1 text-[11px] font-display font-bold uppercase tracking-[0.18em] text-white">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isDark ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                            }`}
                          />
                          <span>
                            {chapter.chapterLabel} · {pillar.num}
                          </span>
                        </div>

                        {/* GSAP Shutter Curtain Overlay (wipes open on scroll entrance) */}
                        <div
                          className={`s3-media-shutter pointer-events-none absolute inset-0 z-10 ${
                            isDark ? 'bg-[#222228]' : 'bg-[#121215]'
                          }`}
                          style={{ transform: 'scaleX(0)' }}
                          aria-hidden="true"
                        />
                      </div>
                    );

                    return (
                      <article
                        key={pillar.num}
                        id={`s3-pillar-${pillar.num}`}
                        data-pillar={pillar.num}
                        onMouseEnter={() => setActivePillar(pillar.num)}
                        onClick={() => setActivePillar(pillar.num)}
                        className="s3-pillar-card will-change-transform"
                      >
                        <div
                          onPointerMove={handleCardPointerMove}
                          onPointerLeave={handleCardPointerLeave}
                          style={{
                            transform:
                              'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
                          }}
                          className={`group relative rounded-[28px] overflow-hidden p-7 sm:p-9 lg:p-10 transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform ${
                            isDark
                              ? `bg-[#141418] text-white border ${
                                  isActive
                                    ? 'border-white/30 shadow-[0_26px_65px_rgba(0,0,0,0.55)]'
                                    : 'border-white/12 shadow-[0_18px_45px_rgba(0,0,0,0.4)] hover:border-white/25'
                                }`
                              : `bg-white text-[#09090b] border ${
                                  isActive
                                    ? 'border-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]'
                                    : 'border-white/80 shadow-[0_12px_36px_rgba(0,0,0,0.28)] hover:border-white'
                                }`
                          }`}
                        >
                          {/* Interactive Cursor-Following Radial Sheen */}
                          <div
                            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{
                              background: isDark
                                ? 'radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), rgba(255,85,0,0.13), transparent 68%)'
                                : 'radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), rgba(255,85,0,0.07), transparent 68%)',
                            }}
                            aria-hidden="true"
                          />

                          {/* Minimal Left Active Hairline Accent */}
                          <div
                            className={`absolute left-0 top-8 bottom-8 w-[3px] rounded-r-full transition-all duration-300 bg-[#ff5500] ${
                              isActive
                                ? 'opacity-100 scale-y-100'
                                : 'opacity-0 scale-y-50 group-hover:opacity-80 group-hover:scale-y-100'
                            }`}
                            aria-hidden="true"
                          />

                          {/* Subtle Oversized Watermark Numeral in Background Corner */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none select-none absolute -bottom-6 right-5 font-display font-bold text-[110px] leading-none tabular-nums transition-transform duration-500 group-hover:-translate-y-2 ${
                              isDark ? 'text-white/[0.03]' : 'text-black/[0.03]'
                            }`}
                          >
                            {pillar.num}
                          </span>

                          <div className="relative z-10 space-y-6">
                            {/* Top Metadata Row (No Truncation on Tagline) */}
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3 min-w-0">
                                <span
                                  className={`shrink-0 inline-flex items-center justify-center rounded-full px-3 py-1 font-display font-bold text-sm tabular-nums transition-colors duration-200 ${
                                    isDark
                                      ? 'bg-white/10 text-white group-hover:bg-[#ff5500]'
                                      : 'bg-zinc-100 text-[#09090b] group-hover:bg-[#09090b] group-hover:text-white'
                                  }`}
                                >
                                  {pillar.num}
                                </span>
                                <span className="text-[#ff5500] font-bold text-sm pt-1">/</span>
                                <p
                                  className={`pt-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] leading-snug ${
                                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                                  }`}
                                >
                                  {pillar.tagline}
                                </p>
                              </div>

                              <span
                                className={`shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group-hover:scale-105 ${
                                  isDark
                                    ? 'bg-white/[0.07] text-white group-hover:bg-[#ff5500] group-hover:text-white'
                                    : 'bg-zinc-100 text-[#09090b] group-hover:bg-[#09090b] group-hover:text-white'
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </span>
                            </div>

                            {/* Panoramic vs Alternating Editorial Split Media + Title & Intro */}
                            {isSplit ? (
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                                {meta.layout === 'split-left' && (
                                  <div className="md:col-span-5">{mediaWindow('aspect-[4/3]')}</div>
                                )}

                                <div
                                  className={`md:col-span-7 space-y-3.5 ${
                                    meta.layout === 'split-left' ? 'md:pl-1' : 'md:pr-1'
                                  }`}
                                >
                                  <h4
                                    className={`font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[34px] leading-[1.0] tracking-tight ${
                                      isDark ? 'text-white' : 'text-[#09090b]'
                                    }`}
                                  >
                                    {pillar.title}
                                  </h4>

                                  {pillar.badge && (
                                    <div
                                      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-wider ${
                                        isDark
                                          ? 'bg-white text-[#09090b]'
                                          : 'bg-[#09090b] text-white'
                                      }`}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                                      <span>{pillar.badge}</span>
                                    </div>
                                  )}

                                  <p
                                    className={`text-[15px] sm:text-base leading-relaxed ${
                                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                                    }`}
                                  >
                                    {pillar.intro}
                                  </p>
                                </div>

                                {meta.layout === 'split-right' && (
                                  <div className="md:col-span-5">{mediaWindow('aspect-[4/3]')}</div>
                                )}
                              </div>
                            ) : (
                              <>
                                {mediaWindow('aspect-[21/9]')}

                                <div className="space-y-3.5">
                                  <h4
                                    className={`font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[36px] leading-[1.0] tracking-tight ${
                                      isDark ? 'text-white' : 'text-[#09090b]'
                                    }`}
                                  >
                                    {pillar.title}
                                  </h4>

                                  {pillar.badge && (
                                    <div
                                      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-wider ${
                                        isDark
                                          ? 'bg-white text-[#09090b]'
                                          : 'bg-[#09090b] text-white'
                                      }`}
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                                      <span>{pillar.badge}</span>
                                    </div>
                                  )}

                                  <p
                                    className={`text-[15px] sm:text-base leading-relaxed ${
                                      isDark ? 'text-zinc-300' : 'text-zinc-600'
                                    }`}
                                  >
                                    {pillar.intro}
                                  </p>
                                </div>
                              </>
                            )}

                            {/* Interactive Step Progression (Pillar 08 & Flagship Pillar 18) */}
                            {pillar.bullets && meta.isStepChain ? (
                              <div className="space-y-3.5">
                                <div
                                  className={`s3-rule-line h-px w-full ${
                                    isDark ? 'bg-white/10' : 'bg-black/[0.08]'
                                  }`}
                                />
                                <div className="pt-2 flex items-center justify-between">
                                  <span
                                    className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                                      isDark ? 'text-zinc-400' : 'text-zinc-500'
                                    }`}
                                  >
                                    {isFlagship18
                                      ? 'Long-Term Career Progression'
                                      : 'Continuous Development Sequence'}
                                  </span>
                                  <span className="text-xs font-semibold uppercase tracking-widest text-[#ff5500]">
                                    Interactive Steps
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  {pillar.bullets.map((step, idx) => {
                                    const currentIdx = isFlagship18
                                      ? activeCareerNode
                                      : activeDevStep;
                                    const isSelected = currentIdx === idx;

                                    return (
                                      <button
                                        key={step}
                                        type="button"
                                        onMouseEnter={() =>
                                          isFlagship18
                                            ? setActiveCareerNode(idx)
                                            : setActiveDevStep(idx)
                                        }
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (isFlagship18) {
                                            setActiveCareerNode(idx);
                                          } else {
                                            setActiveDevStep(idx);
                                          }
                                        }}
                                        className={`s3-spec-item cursor-pointer text-left rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 ${
                                          isDark
                                            ? isSelected
                                              ? 'bg-white border-white text-[#09090b] shadow-[0_8px_24px_rgba(255,255,255,0.12)]'
                                              : 'bg-white/[0.04] border-white/10 text-zinc-200 hover:border-white/25'
                                            : isSelected
                                              ? 'bg-[#09090b] border-[#09090b] text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]'
                                              : 'bg-[#f8f8f7] border-black/[0.07] text-[#09090b] hover:border-black/20'
                                        }`}
                                      >
                                        <span className="flex items-center gap-3 min-w-0">
                                          <span className="font-display font-bold text-xs tabular-nums text-[#ff5500]">
                                            0{idx + 1}
                                          </span>
                                          <span className="text-sm font-semibold truncate">
                                            {step}
                                          </span>
                                        </span>
                                        {idx < (pillar.bullets?.length ?? 0) - 1 && (
                                          <ArrowRight
                                            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                                              isSelected
                                                ? 'text-[#ff5500] translate-x-0.5'
                                                : 'opacity-40'
                                            }`}
                                          />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : (
                              /* Clean 2-Column Editorial Specification List with GSAP Stagger */
                              pillar.bullets && (
                                <div className="space-y-4">
                                  <div
                                    className={`s3-rule-line h-px w-full ${
                                      isDark ? 'bg-white/10' : 'bg-black/[0.07]'
                                    }`}
                                  />
                                  <ul className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                                    {pillar.bullets.map((b) => (
                                      <li
                                        key={b}
                                        className={`s3-spec-item flex items-start gap-2.5 text-sm sm:text-[15px] leading-snug transition-transform duration-200 hover:translate-x-1 ${
                                          isDark ? 'text-zinc-200' : 'text-zinc-800'
                                        }`}
                                      >
                                        <span
                                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                            isDark
                                              ? 'bg-[#ff5500]'
                                              : 'bg-zinc-400 group-hover:bg-[#ff5500]'
                                          }`}
                                        />
                                        <span>{b}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )
                            )}

                            {/* Clean Dual Architectural Sub-Panels (Pillar 06: S&C + Nutrition) */}
                            {pillar.subGroups && (
                              <div className="space-y-4">
                                <div
                                  className={`s3-rule-line h-px w-full ${
                                    isDark ? 'bg-white/10' : 'bg-black/[0.07]'
                                  }`}
                                />
                                <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  {pillar.subGroups.map((sg) => (
                                    <div
                                      key={sg.label}
                                      className={`rounded-2xl border p-5 space-y-3 transition-colors duration-200 ${
                                        isDark
                                          ? 'bg-white/[0.04] border-white/10 hover:border-white/25'
                                          : 'bg-[#f8f8f7] border-black/[0.07] hover:border-black/20'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                                        <p
                                          className={`font-display font-bold uppercase tracking-wider text-base ${
                                            isDark ? 'text-white' : 'text-[#09090b]'
                                          }`}
                                        >
                                          {sg.label}
                                        </p>
                                      </div>
                                      <ul className="space-y-2">
                                        {sg.items.map((item) => (
                                          <li
                                            key={item}
                                            className={`s3-spec-item text-sm flex items-start gap-2.5 ${
                                              isDark ? 'text-zinc-300' : 'text-zinc-700'
                                            }`}
                                          >
                                            <span className="mt-2 w-1 h-1 rounded-full bg-[#ff5500]/70 shrink-0" />
                                            <span>{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Minimal Monochrome Progression Strip on Pillar 11 */}
                            {pillar.num === '11' && (
                              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5">
                                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                                  Club Progression Architecture
                                </span>
                                <div className="flex flex-wrap items-center gap-2">
                                  {PILLAR_11_LADDER.map((rung, idx) => (
                                    <React.Fragment key={rung}>
                                      <span className="s3-spec-item rounded-lg bg-white/10 hover:bg-white hover:text-[#09090b] transition-colors duration-200 px-3 py-1.5 text-xs font-display font-bold uppercase tracking-wider text-white">
                                        {rung}
                                      </span>
                                      {idx < PILLAR_11_LADDER.length - 1 && (
                                        <ArrowRight className="w-3.5 h-3.5 text-[#ff5500] shrink-0" />
                                      )}
                                    </React.Fragment>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Flagship Pillar 18 Ongoing Ecosystem Strip */}
                            {isFlagship18 && ongoingItems.length > 0 && (
                              <div className="space-y-3">
                                <div className="s3-rule-line h-px w-full bg-white/10" />
                                <span className="pt-1 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                                  Ongoing Athlete Support Ecosystem
                                </span>
                                <div className="flex flex-wrap gap-2">
                                  {ongoingItems.map((item) => (
                                    <span
                                      key={item}
                                      className="s3-spec-item rounded-full bg-white/[0.07] hover:bg-white hover:text-[#09090b] transition-colors duration-200 border border-white/12 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Merged Exclusive Trial Pathway (India & Beyond India) inside Pillar 02 */}
                            {pillar.num === '02' && (
                              <div className="space-y-4 pt-3 border-t border-white/10">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                  <div className="rounded-xl bg-white/[0.04] border border-white/12 p-4 space-y-1.5">
                                    <p className="font-display font-bold uppercase text-base text-[#ff5500]">
                                      INDIA
                                    </p>
                                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                                      Trials and assessment opportunities with selected professional
                                      and high-level football clubs and development environments
                                      across India.
                                    </p>
                                  </div>
                                  <div className="rounded-xl bg-white/[0.04] border border-white/12 p-4 space-y-1.5">
                                    <p className="font-display font-bold uppercase text-base text-[#ccff00]">
                                      BEYOND INDIA
                                    </p>
                                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                                      Where suitable opportunities and partnerships exist, eligible
                                      Brisk players may also be considered for club environments
                                      outside India.
                                    </p>
                                  </div>
                                </div>
                                <p className="text-xs text-zinc-400">
                                  Trial opportunities are subject to player performance, age
                                  eligibility, club requirements, availability and selection. Brisk
                                  does not guarantee professional contracts or selection.
                                </p>
                              </div>
                            )}

                            {/* Clean Editorial Closing Statement (Skipped on Flagship 18 to avoid repeating the 9 ecosystem pills) */}
                            {pillar.closing && !isFlagship18 && (
                              <div className="space-y-4">
                                <div
                                  className={`s3-rule-line h-px w-full ${
                                    isDark ? 'bg-white/10' : 'bg-black/[0.07]'
                                  }`}
                                />
                                <p
                                  className={`border-l-2 border-[#ff5500] pl-3.5 text-sm sm:text-[15px] font-medium leading-relaxed ${
                                    isDark ? 'text-zinc-200' : 'text-zinc-800'
                                  }`}
                                >
                                  {pillar.closing}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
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


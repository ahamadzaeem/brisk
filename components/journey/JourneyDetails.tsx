'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  Smartphone,
  RefreshCw,
  Trophy,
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
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.12, 0, Math.PI * 2);
      ctx.stroke();

      // Penalty boxes
      const boxW = Math.min(160, w * 0.14);
      const boxH = Math.min(320, h * 0.4);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

      // Update & draw players
      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.001 + p.phase) * 14,
        y: p.y * h + Math.cos(time * 0.0012 + p.phase) * 12,
      }));

      pts.forEach((pt, idx) => {
        ctx.fillStyle = idx === 0 ? 'rgba(255, 85, 0, 0.35)' : 'rgba(204, 255, 0, 0.25)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = idx === 0 ? 'rgba(255, 85, 0, 0.5)' : 'rgba(204, 255, 0, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Animate ball passing along sequence
      progress += 0.015;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];

      // Dashed pass line
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(255, 85, 0, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.lineTo(toPt.x, toPt.y);
      ctx.stroke();
      ctx.restore();

      // Moving football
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
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
}

export function Stage1FullModel() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.s1-stack-card').forEach((card) => {
        gsap.from(card, {
          scale: 0.94,
          y: 32,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.to('.s1-float-trophy', {
        y: -14,
        rotation: 8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#000000] text-white py-16 sm:py-24 border-t border-white/10"
    >
      <FootballTacticalCanvasBg />
      {/* Floating Football Motion Elements (Spinning Ball, Trophy Cup, Stadium Glows) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-24 right-10 w-36 h-36 opacity-20 text-[#ccff00] animate-spin" style={{ animationDuration: '24s' }}>
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
            <polygon points="50,28 69,42 62,64 38,64 31,42" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.18" />
            <line x1="50" y1="28" x2="50" y2="4" stroke="currentColor" strokeWidth="2" />
            <line x1="69" y1="42" x2="93" y2="34" stroke="currentColor" strokeWidth="2" />
            <line x1="62" y1="64" x2="78" y2="86" stroke="currentColor" strokeWidth="2" />
            <line x1="38" y1="64" x2="22" y2="86" stroke="currentColor" strokeWidth="2" />
            <line x1="31" y1="42" x2="7" y2="34" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div className="s1-float-trophy absolute bottom-32 left-8 text-[#ff5500]/25">
          <Trophy className="w-28 h-28" />
        </div>
      </div>
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="space-y-3">
          <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
            // COMPLETE STAGE 1 BREAKDOWN
          </p>
          <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-4xl text-white">
            THE BRISK ONLINE PLAYER{' '}
            <span className="text-[#ccff00]">DEVELOPMENT MODEL (12 STEPS)</span>
          </h2>
        </div>

        {/* Sticky Vertical Card-Stacking Flow (01 -> 12) */}
        <div className="space-y-8 pb-12">
          {TWELVE_STEPS.map((st, idx) => {
            const stepImages = [
              '/images/pillars/pillar-01.jpg',
              '/images/pillars/pillar-03.jpg',
              '/images/pillars/pillar-13.jpg',
              '/images/pillars/pillar-09.jpg',
              '/images/pillars/pillar-02.jpg',
              '/images/pillars/pillar-10.jpg',
              '/images/pillars/pillar-08.jpg',
              '/images/pillars/pillar-05.jpg',
              '/images/pillars/pillar-06.jpg',
              '/images/pillars/pillar-11.jpg',
              '/images/pillars/pillar-12.jpg',
              '/images/pillars/pillar-04.jpg',
            ];
            const cardImg = stepImages[idx % stepImages.length];
            const imgLeft = idx % 2 === 1;

            return (
              <div
                key={st.num}
                style={{ top: `${92 + Math.min(idx, 5) * 10}px` }}
                className="s1-stack-card sticky rounded-3xl overflow-hidden border border-white/15 hover:border-[#ccff00]/60 bg-[#0a1017] shadow-[0_-12px_40px_rgba(0,0,0,0.75)] transition-colors"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px] sm:min-h-[420px] ${
                    imgLeft ? '' : ''
                  }`}
                >
                  {/* Content Side */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4 ${
                      imgLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-3xl sm:text-4xl text-[#ff5500] tabular-nums leading-none">
                        {st.num}
                      </span>
                      <span className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.18em] text-[#ccff00]">
                        {st.subtitle}
                      </span>
                    </div>

                    <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-white leading-[0.96]">
                      {st.title}
                    </h3>

                    <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                      {st.desc}
                    </p>

                    {st.bullets && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {st.bullets.map((b) => (
                          <span
                            key={b}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs sm:text-sm text-white"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#ccff00]" />
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Image Side (Alternating Left / Right) */}
                  <div
                    className={`lg:col-span-5 relative min-h-[240px] lg:min-h-full overflow-hidden ${
                      imgLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Image
                      src={cardImg}
                      alt={st.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center"
                    />
                    <div
                      className={`absolute inset-0 ${
                        imgLeft
                          ? 'bg-gradient-to-r from-transparent via-transparent to-[#0a1017]/80'
                          : 'bg-gradient-to-l from-transparent via-transparent to-[#0a1017]/80'
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
              <div className="flex items-start justify-between gap-4 mb-3">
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

export function Stage3FullPathway() {
  const s3Ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = s3Ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.s3-pillar-card').forEach((card, i) => {
        gsap.from(card, {
          y: 36,
          x: i % 2 === 0 ? -18 : 18,
          scale: 0.95,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={s3Ref}
      className="relative overflow-hidden py-16 sm:py-24 bg-[#000000] text-white border-t border-white/10"
    >
      <FootballTacticalCanvasBg />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ccff00]/10 blur-[110px] animate-pulse" />
        <div
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#ff5500]/12 blur-[110px] animate-pulse"
          style={{ animationDelay: '1.5s', animationDuration: '5s' }}
        />
      </div>
      <div className="relative z-10 container mx-auto px-4 max-w-7xl space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="inline-block bg-[#ccff00] text-[#000000] font-display font-bold uppercase tracking-widest text-xs px-3 py-1 rounded">
            THE BRISK PROFESSIONAL PATHWAY · ALL 8 PILLARS
          </span>
          <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl text-white">
            THE BRISK{' '}
            <span className="text-[#ccff00]">PROFESSIONAL PATHWAY</span>
          </h2>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed">
            Completing Stage 1 and Stage 2 is not the end of the Brisk journey. It is the beginning
            of the next chapter. And Brisk’s relationship with the player doesn’t have to end when
            the player signs — we aim to continue supporting our athletes as they progress through
            professional football.
          </p>
        </div>

        <div className="s3-pillars-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {STAGE_3_FULL_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="s3-pillar-card group relative rounded-2xl bg-[#0d1117]/90 backdrop-blur-sm border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-4 hover:border-[#ccff00]/70 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(204,255,0,0.12)] transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.18em] text-[#ff5500]">
                      {pillar.tagline}
                    </p>
                    <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <span className="font-display font-bold text-4xl text-[#ccff00]/30 tabular-nums leading-none">
                    {pillar.num}
                  </span>
                </div>

                {pillar.badge && (
                  <span className="inline-block rounded-full bg-[#ccff00] text-[#000000] font-display font-bold uppercase tracking-wider text-sm sm:text-base px-4 py-1.5">
                    {pillar.badge}
                  </span>
                )}

                <p className="text-sm sm:text-base text-white/80 leading-relaxed">{pillar.intro}</p>

                {pillar.bullets && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                    {pillar.bullets.map((b) => (
                      <span
                        key={b}
                        className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                )}

                {pillar.subGroups && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                    {pillar.subGroups.map((sg) => (
                      <div key={sg.label} className="space-y-2">
                        <p className="text-sm sm:text-base font-display font-bold uppercase tracking-wider text-[#ccff00]">
                          {sg.label}
                        </p>
                        <ul className="space-y-1">
                          {sg.items.map((item) => (
                            <li key={item} className="text-xs text-white/80 flex items-start gap-1.5">
                              <span className="text-[#ff5500] mt-0.5">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {pillar.closing && (
                <p className="text-xs sm:text-sm font-semibold text-[#ccff00] pt-3 border-t border-white/10">
                  {pillar.closing}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


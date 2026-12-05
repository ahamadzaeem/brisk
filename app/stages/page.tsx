'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Smartphone,
  RefreshCw,
  Sun,
  Trophy,
  Dumbbell,
  Apple,
  BookOpen,
  Brain,
  Moon,
  Flag,
  Globe,
  ShieldAlert,
  Activity,
  Briefcase,
  TrendingUp,
} from 'lucide-react';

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
    desc: 'Brisk collects playing experience, position, age, physical profile, goals, strengths, weaknesses and development needs.',
  },
  {
    num: '03',
    title: 'EXPERT ANALYSIS',
    subtitle: 'Your Development Blueprint',
    desc: 'Brisk’s coaching panel analyses the player’s complete profile and develops an individualized pathway based on current level and long-term objectives.',
  },
  {
    num: '04',
    title: 'BUILD YOUR EXPERT TEAM',
    subtitle: 'The Right Experts for Your Development',
    desc: 'Brisk’s coaching panel assigns and directs your dedicated multidisciplinary team:',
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
    desc: 'Assigned experts collaborate and review with the coaching panel to create your:',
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
    desc: 'Customized individualized football drill videos demonstrated by professional footballers with clear execution instructions, alongside tailored nutrition and physical programmes.',
  },
  {
    num: '07',
    title: 'YOUR BRISK APP',
    subtitle: 'Your Personal Training Hub',
    desc: 'Exclusive access to the Brisk mobile app housing your Football Training, Strength & Conditioning, and Sports Nutrition programmes.',
    isAppStep: true,
  },
  {
    num: '08',
    title: 'TRAIN → SUBMIT → ANALYSE → CORRECT',
    subtitle: 'Your Coach Is Always Watching Your Development',
    desc: 'Players submit completed practice drills for review. Your assigned football coach analyses execution, identifies errors and provides corrections.',
    loopBadge: 'TRAIN → SUBMIT → ANALYSE → CORRECT → IMPROVE',
  },
  {
    num: '09',
    title: 'PROGRESSIVE DEVELOPMENT',
    subtitle: 'Your Programme Evolves With You',
    desc: 'As you demonstrate competency, your Football Coach, Strength & Conditioning Coach and Sports Nutritionist progressively advance your training and meal plans.',
  },
  {
    num: '10',
    title: 'PROFESSIONAL FOOTBALLER MENTORSHIP',
    subtitle: 'Learn From Someone Who Has Lived the Game',
    desc: 'Assigned a mentor from the pro game for live online sessions and selected meet-ups covering:',
    bullets: [
      'Professional football & realities',
      'Training discipline & match prep',
      'Player lifestyle & career development',
    ],
  },
  {
    num: '11',
    title: 'FOOTBALL THEORY & GAME INTELLIGENCE',
    subtitle: 'Don’t Just Play the Game. Understand It.',
    desc: 'Periodic online football theory classes developing players who think as well as play:',
    bullets: [
      'Football Fundamentals & Football IQ',
      'Game & Positional Understanding',
      'Tactical Principles & Team Structure',
      'Decision Making & Match Analysis',
      'Attacking & Defensive Principles',
    ],
  },
  {
    num: '12',
    title: 'CONTINUOUS DEVELOPMENT',
    subtitle: 'The Cycle Never Stops',
    desc: 'Individual training, assessment, correction, physical development, nutrition, mentorship and football education continue as an integrated cycle that rises with your level.',
  },
];

const DAILY_ROUTINE = [
  { slot: 'MORNING', activity: 'Academic Schooling', detail: 'Recognized curriculum & assessments', icon: Sun },
  { slot: 'AFTERNOON', activity: 'Football Training', detail: 'Technical, tactical & position-specific', icon: Trophy },
  { slot: 'LATER SESSION', activity: 'Strength & Conditioning', detail: 'Speed, power, agility & gym work', icon: Dumbbell },
  { slot: 'RECOVERY', activity: 'Nutrition + Physio', detail: 'Refuelling, mobility & load care', icon: Apple },
  { slot: 'EVENING', activity: 'Study & Academic Support', detail: 'Homework & exam preparation', icon: BookOpen },
  { slot: 'FOOTBALL IQ', activity: 'Tactical & Match Analysis', detail: 'Game intelligence & video review', icon: Brain },
  { slot: 'NIGHT', activity: 'Recovery & Sleep', detail: 'Disciplined athlete sleep habits', icon: Moon },
];

const RESIDENTIAL_CATEGORIES = {
  academics: {
    label: '01 · Education & Lifestyle (1–4)',
    items: [
      { num: '01', title: 'REGULAR ACADEMIC SCHOOLING', tagline: 'Your Education Should Never Stop', desc: 'Develop the Footballer. Educate the Person. Prepare for Life. Recognized school curriculum working in harmony with football.' },
      { num: '02', title: 'A BALANCED DAILY ROUTINE', tagline: 'Structured Athlete-Student Timetable', desc: 'Morning schooling, afternoon pitch training, S&C, recovery, evening study, Football IQ and disciplined sleep.' },
      { num: '03', title: 'ACADEMIC PERFORMANCE SUPPORT', tagline: 'Disciplined Footballer, Disciplined Student', desc: 'Study planning, homework, examination preparation, time management and academic progress monitoring.' },
      { num: '04', title: 'LIVE THE FOOTBALLER’S LIFESTYLE', tagline: 'Every Part of the Day Builds the Athlete', desc: 'Daily routine integrating pro training, schooling, S&C, recovery, nutrition, tactical study and rest.' },
    ],
  },
  performance: {
    label: '02 · Pitch & Sports Science (5–8)',
    items: [
      { num: '05', title: 'ELITE FOOTBALL TRAINING', tagline: 'Train With Purpose. Train With Progression.', desc: 'Technical ball mastery, 1v1s, tactical positional play, transitions, set pieces and position-specific training.' },
      { num: '06', title: 'PROFESSIONAL STRENGTH & CONDITIONING', tagline: 'Build a Body for Pro Football', desc: 'Strength, speed, acceleration, agility, power, mobility, balance, endurance and football-specific conditioning.' },
      { num: '07', title: 'SPORTS SCIENCE & INJURY PREVENTION', tagline: 'Train. Recover. Adapt. Perform.', desc: 'Recovery, mobility, injury prevention, load management, physical assessment and sports physiotherapy.' },
      { num: '08', title: 'INDIVIDUALIZED SPORTS NUTRITION', tagline: 'Fuel Your Performance', desc: 'Daily, training-day, match-day and recovery nutrition, hydration and body composition guidance.' },
    ],
  },
  proExposure: {
    label: '03 · Pro Coaches & Matches (9–14)',
    items: [
      { num: '09', title: 'TRAIN WITH PROFESSIONAL COACHES', tagline: 'Learn From People Who Have Been There', desc: 'Sessions, workshops and interactions with experienced football professionals and coaches.' },
      { num: '10', title: 'INTERACT WITH PRO FOOTBALLERS', tagline: 'Bring the Professional Game Closer', desc: 'Player interaction sessions, mentorship, workshops, career conversations and selected meet-ups.' },
      { num: '11', title: 'TRAIN ALONGSIDE PRO PLAYERS', tagline: 'See the Standard. Experience the Intensity.', desc: 'Selected opportunities to experience pro training intensity, speed of play and decision-making under pressure.' },
      { num: '12', title: 'PRACTICE MATCHES VS PRO TEAMS', tagline: 'Training Prepares You. Competition Reveals You.', desc: 'Competitive fixtures against professional clubs, pro development teams and high-level opposition.' },
      { num: '13', title: 'MATCH ANALYSIS & PERFORMANCE REVIEW', tagline: 'Every Match Becomes an Opportunity to Learn', desc: 'Structured post-match video & performance feedback updating individual development plans.' },
      { num: '14', title: 'FOOTBALL IQ & PRO EDUCATION', tagline: 'Players Who Understand Pro Football', desc: 'Tactical analysis, leadership, communication, mental preparation, media awareness and career planning.' },
    ],
  },
  pathway: {
    label: '04 · Character, Ecosystem & Trials (15–18)',
    items: [
      { num: '15', title: 'PERSONALITY & PRO DEVELOPMENT', tagline: 'Develop the Person. Develop the Player.', desc: 'Discipline, confidence, responsibility, leadership, teamwork, resilience and professional conduct.' },
      { num: '16', title: 'EXPOSURE TO THE FOOTBALL ECOSYSTEM', tagline: 'Understand How Pro Football Works', desc: 'Exposure to professional clubs, coaches, scouts, player representatives, agents and performance specialists.' },
      { num: '17', title: 'EXCLUSIVE TRIAL OPPORTUNITIES', tagline: 'From Development → Exposure → Opportunity', desc: 'Eligible students gain access to exclusive club trial opportunities in India and internationally where partnerships exist.' },
      { num: '18', title: 'THE BRISK PERFORMANCE REVIEW', tagline: 'Continuous 7-Dimension Evaluation', desc: 'Technical → Tactical → Physical → Mental → Nutritional → Match Performance → Pro Development.' },
    ],
  },
} as const;

type ResCatKey = keyof typeof RESIDENTIAL_CATEGORIES;

const EIGHT_PRO_PILLARS = [
  { num: '01', title: 'PLAYER READINESS ASSESSMENT', subtitle: 'Right Opportunity at the Right Stage', desc: 'Comprehensive check across technical, tactical, Football IQ, physical, match and mental readiness before trials.', icon: Activity, accent: '#ccff00' },
  { num: '02', title: 'EXCLUSIVE BRISK TRIALS', subtitle: 'BRISK ATHLETES ONLY', desc: 'Scouting events created exclusively for eligible Brisk athletes — zero outside athletes participate.', icon: ShieldAlert, accent: '#ff5500' },
  { num: '03', title: 'INDIA’S TOP-TIER CLUB EXPOSURE', subtitle: 'Bring the Clubs to the Players', desc: 'Direct bridge (BRISK ATHLETE → PROFESSIONAL CLUB) with club scouting days, evaluations and practice matches.', icon: Flag, accent: '#ccff00' },
  { num: '04', title: 'INTERNATIONAL CLUB EXPOSURE', subtitle: 'Beyond India', desc: 'Where partnerships exist, eligible athletes gain exposure to international trials, showcases and development camps.', icon: Globe, accent: '#ff5500' },
  { num: '05', title: 'PRO CLUB TRANSITION SUPPORT', subtitle: 'Getting Selected Is Only the Beginning', desc: 'Transition planning, training adaptation, lifestyle, recovery, nutrition and career planning support.', icon: Briefcase, accent: '#ccff00' },
  { num: '06', title: 'ATHLETE PERFORMANCE SUPPORT', subtitle: 'Ongoing S&C + Pro Nutrition', desc: 'Coordinated gym programming, speed, load management, injury-risk reduction and match/travel nutrition.', icon: Trophy, accent: '#ff5500' },
  { num: '07', title: 'SPORTS PSYCHOLOGY & MENTAL', subtitle: 'Build the Mind That Handles the Level', desc: 'Structured mental-performance support for selection pressure, match anxiety, criticism and resilience.', icon: Brain, accent: '#ccff00' },
  { num: '08', title: 'CONTINUING FOOTBALL DEVELOPMENT', subtitle: 'Becoming Pro Is Not the Finish Line', desc: 'Ongoing technical, tactical and physical edge development throughout the athlete’s pro career.', icon: TrendingUp, accent: '#ff5500' },
];

export default function StagesPage() {
  const [appTab, setAppTab] = useState<AppTabKey>('football');
  const [resCat, setResCat] = useState<ResCatKey>('academics');

  return (
    <PageShell>
      <div className="min-h-screen bg-[#000000] text-white">
        {/* Top Stage Jump Bar */}
        <div className="sticky top-20 z-30 bg-black/85 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#the-pathway"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-bold uppercase tracking-widest text-[#ccff00] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <a href="#stage-1" className="rounded-full bg-white/[0.06] hover:bg-[#ff5500] px-4 py-1.5 text-xs font-display font-bold uppercase tracking-wider transition-colors">
              Stage 1 · Develop
            </a>
            <a href="#stage-2" className="rounded-full bg-white/[0.06] hover:bg-[#ff5500] px-4 py-1.5 text-xs font-display font-bold uppercase tracking-wider transition-colors">
              Stage 2 · Prepare
            </a>
            <a href="#stage-3" className="rounded-full bg-white/[0.06] hover:bg-[#ccff00] hover:text-black px-4 py-1.5 text-xs font-display font-bold uppercase tracking-wider transition-colors">
              Stage 3 · Launch &amp; Advance
            </a>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ff5500]">
            // COMPLETE THREE-STAGE PATHWAY
          </p>
          <h1 className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.94] text-white max-w-5xl">
            KNOW YOUR BRISK PRO{' '}
            <span className="text-[#ccff00]">FOOTBALL MASTERY JOURNEY.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Every stage builds on the one before it — taking the player from individualized online
            foundation to immersive residential preparation and, ultimately, towards a sustainable
            professional football career.
          </p>
        </div>
      </section>

      {/* STAGE 1: 12-STEP ONLINE MODEL */}
      <section id="stage-1" className="py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-3">
            <span className="inline-block bg-[#ff5500] text-white font-display font-bold uppercase text-xs px-3 py-1 rounded">
              STAGE 01 · DEVELOP
            </span>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-white">
              THE BRISK ONLINE PLAYER{' '}
              <span className="text-[#ccff00]">DEVELOPMENT MODEL (12 STEPS)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TWELVE_STEPS.map((st) => (
              <div
                key={st.num}
                className="rounded-2xl bg-[#0a1017] border border-white/15 hover:border-[#ccff00]/60 p-6 sm:p-7 transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff5500]">
                      STEP {st.num} · {st.subtitle}
                    </span>
                    <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-white mt-0.5">
                      {st.title}
                    </h3>
                  </div>
                  <span className="font-display font-bold text-4xl text-[#ccff00]/80 tabular-nums leading-none">
                    {st.num}
                  </span>
                </div>
                <p className="text-base text-slate-200 leading-relaxed">{st.desc}</p>

                {st.bullets && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {st.bullets.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/12 px-3 py-1 text-xs sm:text-sm text-slate-100"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
                        <span>{b}</span>
                      </span>
                    ))}
                  </div>
                )}

                {st.loopBadge && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#ccff00]/12 border border-[#ccff00]/40 px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#ccff00]">
                    <RefreshCw className="w-4 h-4" />
                    <span>{st.loopBadge}</span>
                  </div>
                )}

                {st.isAppStep && (
                  <div className="mt-5 rounded-xl bg-black/75 border border-white/15 p-4 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(APP_MODULES) as AppTabKey[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setAppTab(key)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-display font-bold uppercase tracking-wider cursor-pointer ${
                            appTab === key
                              ? 'bg-[#ccff00] text-black'
                              : 'bg-white/[0.06] text-slate-200 hover:bg-white/15'
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>{APP_MODULES[key].label}</span>
                        </button>
                      ))}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {APP_MODULES[appTab].items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-[#ccff00] flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE 2: RESIDENTIAL DEVELOPMENT CENTER */}
      <section id="stage-2" className="bg-[#f3f1eb] text-[#000000] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="space-y-3">
            <span className="inline-block bg-[#ff5500] text-white font-display font-bold uppercase text-xs px-3 py-1 rounded">
              STAGE 02 · PREPARE
            </span>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#000000]">
              BRISK RESIDENTIAL DEVELOPMENT CENTER{' '}
              <span className="text-[#ff5500]">(18-PART SYSTEM)</span>
            </h2>
          </div>

          {/* Daily Routine */}
          <div className="rounded-3xl bg-[#000000] text-white p-6 sm:p-8 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ccff00]">
              // A BALANCED DAILY ROUTINE (MORNING → NIGHT)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {DAILY_ROUTINE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.slot} className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[#ff5500]">
                        {item.slot}
                      </span>
                      <Icon className="w-4 h-4 text-[#ccff00]" />
                    </div>
                    <h3 className="font-display font-bold uppercase text-base text-white">
                      {item.activity}
                    </h3>
                    <p className="text-xs text-slate-300">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 18-Part Explorer */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(RESIDENTIAL_CATEGORIES) as ResCatKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setResCat(key)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider cursor-pointer transition-all ${
                    resCat === key
                      ? 'bg-[#000000] text-[#ccff00]'
                      : 'bg-white text-slate-800 border border-black/15 hover:border-[#ff5500]'
                  }`}
                >
                  {RESIDENTIAL_CATEGORIES[key].label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {RESIDENTIAL_CATEGORIES[resCat].items.map((item) => (
                <div key={item.num} className="rounded-2xl bg-white border border-black/10 p-6 space-y-2 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff5500]">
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 3: PROFESSIONAL PATHWAY (8 PILLARS) */}
      <section id="stage-3" className="bg-[#000000] text-white py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-block bg-[#ccff00] text-black font-display font-bold uppercase text-xs px-3 py-1 rounded">
                STAGE 03 · LAUNCH &amp; ADVANCE
              </span>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-white">
                THE BRISK <span className="text-[#ff5500]">PROFESSIONAL PATHWAY (8 PILLARS)</span>
              </h2>
            </div>

            <Link
              href="/#home"
              className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-sm px-6 py-3"
            >
              <span>Back to Home</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EIGHT_PRO_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="rounded-2xl bg-[#0a1017] border border-white/15 hover:border-[#ccff00]/60 p-6 space-y-4 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        borderColor: `${item.accent}55`,
                        backgroundColor: `${item.accent}14`,
                        color: item.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display font-bold text-4xl text-white/15 tabular-nums leading-none">
                      {item.num}
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] mb-1" style={{ color: item.accent }}>
                      {item.subtitle}
                    </p>
                    <h3 className="font-display font-bold uppercase text-xl text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
    </PageShell>
  );
}


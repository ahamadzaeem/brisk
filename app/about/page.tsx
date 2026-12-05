import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';

const STAGES = [
  {
    num: '01',
    stage: 'STAGE 1 — DEVELOP',
    desc: 'Identify individual potential and build the technical, tactical, physical and mental foundations required for progress.',
  },
  {
    num: '02',
    stage: 'STAGE 2 — PREPARE',
    desc: 'Create an immersive development environment combining professional football training, academic education, sports science and exposure to the professional game.',
  },
  {
    num: '03',
    stage: 'STAGE 3 — LAUNCH & ADVANCE',
    desc: 'Create pathways towards professional opportunities and continue supporting athletes as they transition into and progress through their football careers.',
  },
];

const ECOSYSTEM_PILLARS = [
  {
    title: 'Talent Identification & Assessment',
    desc: 'Understanding each player’s abilities, potential and development requirements.',
  },
  {
    title: 'Individualized Football Development',
    desc: 'Personalized technical, tactical and position-specific training.',
  },
  {
    title: 'Sports Science & Physical Performance',
    desc: 'Strength and conditioning, speed, agility, endurance and physical preparation.',
  },
  {
    title: 'Sports Nutrition & Recovery',
    desc: 'Individualized nutritional guidance, recovery strategies and injury prevention.',
  },
  {
    title: 'Football Intelligence & Mental Performance',
    desc: 'Tactical understanding, decision-making, psychological preparation and game awareness.',
  },
  {
    title: 'Education & Personal Development',
    desc: 'Academic education, discipline, leadership, communication and life skills.',
  },
  {
    title: 'Professional Coaching & Mentorship',
    desc: 'Learning from experienced coaches, professional footballers and specialists across different areas of the game.',
  },
  {
    title: 'Competition & Professional Exposure',
    desc: 'Opportunities to experience higher levels of football and demonstrate individual ability.',
  },
  {
    title: 'Career Development & Professional Opportunities',
    desc: 'Appropriate pathways towards club trials, professional opportunities and continued career guidance.',
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="min-h-screen bg-[#000000] text-white py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
        <div>
          <Link
            href="/#about"
            className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-[#ccff00] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#ff5500] mb-3">
            ABOUT US
          </p>
          <h1 className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
            YOUR ROADMAP TO <span className="text-[#ccff00]">PROFESSIONAL FOOTBALL</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl font-display uppercase tracking-wide text-slate-200">
            Your Journey. Your Development. Your Path to the Professional Game.
          </p>

          <div className="mt-8 space-y-4 text-base text-slate-300 leading-relaxed max-w-4xl">
            <p>
              At Brisk Pro Football Mastery, we believe becoming a professional footballer requires
              much more than football training alone. It demands the right guidance, personalized
              development, scientific preparation, professional mentorship and opportunities to
              progress.
            </p>
            <p>
              We bring these elements together through a structured three-stage player-development
              pathway, designed to help aspiring footballers develop their potential, prepare for
              the demands of professional football and pursue opportunities at higher levels of the
              game.
            </p>
            <p className="text-white font-semibold border-l-4 border-[#ccff00] pl-4">
              We don’t just focus on how players train today. We focus on what they need to become
              tomorrow.
            </p>
          </div>
        </div>

        {/* Our Core Belief */}
        <section className="border-t border-white/10 pt-14 space-y-5">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#ccff00]">
            OUR CORE BELIEF
          </p>
          <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl leading-tight">
            INDIA DOESN’T LACK FOOTBALL POTENTIAL.{' '}
            <span className="text-[#ff5500]">
              IT NEEDS A STRONGER PATHWAY TO TRANSFORM THAT POTENTIAL INTO WORLD-CLASS FOOTBALLERS.
            </span>
          </h2>
          <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-4xl">
            <p>
              Across India, extraordinary football talent exists in cities, towns, villages, schools
              and local communities. Every generation produces young players with passion, natural
              ability and the ambition to reach the highest levels of the game. Yet, potential alone
              does not guarantee progress.
            </p>
            <p>
              A talented player needs structured coaching, tactical education, physical preparation,
              sports nutrition, injury prevention, psychological support, quality competition and
              professional guidance. Without these essential elements working together, enormous
              potential can remain unrealized.
            </p>
            <p>
              Our ambition extends beyond developing professional footballers in India. We aspire to
              contribute to a generation of Indian players capable of competing in top-tier
              international leagues and ultimately representing India at the FIFA World Cup.
            </p>
            <p className="font-display font-bold uppercase text-xl text-[#ccff00]">
              POTENTIAL EXISTS EVERYWHERE. THE RIGHT PATHWAY CAN CHANGE EVERYTHING.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="border-t border-white/10 pt-14 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#ff5500] mb-3">
              OUR STORY
            </p>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl leading-tight">
              WHAT IF INDIA’S NEXT GREAT FOOTBALLER IS ALREADY OUT THERE —{' '}
              <span className="text-[#ccff00]">
                WAITING FOR THE RIGHT OPPORTUNITY TO BE DISCOVERED AND DEVELOPED?
              </span>
            </h2>
          </div>

          <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-4xl">
            <p>
              Dreams need direction. Talent needs development. And ambition needs a pathway. We
              envisioned a football development system where players are not simply trained, but
              understood, evaluated, guided, educated and progressively prepared for the
              professional game.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STAGES.map((s) => (
              <div
                key={s.num}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 space-y-2"
              >
                <p className="text-xs font-display font-bold uppercase tracking-wider text-[#ccff00]">
                  {s.stage}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <p className="font-display font-bold uppercase text-2xl text-white">
            PLAYERS WHO DON’T JUST DREAM OF THE WORLD STAGE.{' '}
            <span className="text-[#ccff00]">PLAYERS WHO ARE PREPARED FOR IT.</span>
          </p>
        </section>

        {/* What We Do */}
        <section className="border-t border-white/10 pt-14 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#ccff00] mb-3">
              WHAT WE DO
            </p>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl leading-tight">
              BUILDING A COMPLETE{' '}
              <span className="text-[#ccff00]">FOOTBALL DEVELOPMENT ECOSYSTEM.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ECOSYSTEM_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white/[0.03] border border-white/10 rounded-xl p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#ccff00] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-sm sm:text-base text-white mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold uppercase text-xl text-white">
                TO DEVELOP BETTER FOOTBALLERS AND PREPARE THEM FOR THE HIGHEST LEVELS OF THE GAME.
              </p>
              <p className="text-sm font-display font-bold uppercase tracking-wider text-[#ccff00] mt-1">
                BRISK PRO FOOTBALL MASTERY · FROM POTENTIAL TO PROFESSIONAL. AND BEYOND.
              </p>
            </div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 bg-[#ccff00] text-[#000000] font-display font-bold uppercase text-sm px-6 py-3 rounded-full flex-shrink-0"
            >
              <span>Back to Home</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
    </PageShell>
  );
}


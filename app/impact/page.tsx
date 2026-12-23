'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  Globe2,
  CheckCircle2,
  Trophy,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';

gsap.registerPlugin(ScrollTrigger);

const IMPACT_MEASURES = [
  'How many players genuinely improve.',
  'How many potential players are identified who might otherwise have been overlooked.',
  'How many players develop the technical and tactical qualities required for higher-level football.',
  'How many become physically and mentally prepared for professional football.',
  'How many continue their education while pursuing their football ambitions.',
  'How many experience professional environments.',
  'How many earn legitimate opportunities to enter professional football.',
  'And ultimately, how many go on to compete at higher levels.',
];

const IMPACT_GOALS = [
  {
    num: '01',
    title: 'IDENTIFY MORE POTENTIAL',
    desc: 'Find promising footballers from across India, not only from traditional football centres.',
    icon: Sparkles,
  },
  {
    num: '02',
    title: 'DEVELOP BETTER PLAYERS',
    desc: 'Use structured, individualized and scientific development to maximize each player’s potential.',
    icon: TrendingUp,
  },
  {
    num: '03',
    title: 'CREATE PROFESSIONAL-READY FOOTBALLERS',
    desc: 'Prepare players for the technical, tactical, physical, mental and professional demands of the game.',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'CREATE OPPORTUNITIES',
    desc: 'Connect eligible players with appropriate high-level trials, clubs, competitions and football environments.',
    icon: Target,
  },
  {
    num: '05',
    title: 'SUPPORT CAREERS',
    desc: 'Continue supporting Brisk athletes as they transition into professional football and progress through their careers.',
    icon: Briefcase,
  },
  {
    num: '06',
    title: 'CONTRIBUTE TO INDIAN FOOTBALL',
    desc: 'Help create a stronger pipeline of players capable of competing internationally.',
    icon: Globe2,
  },
];

export default function ImpactPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.imp-hero', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.fromTo(
        '.imp-scroll-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.imp-measures-grid',
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.imp-measure', {
        y: 24,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.imp-measures-grid',
          start: 'top 92%',
          once: true,
        },
      });

      gsap.from('.imp-goal', {
        y: 28,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.imp-goals-grid',
          start: 'top 92%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#060608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setModalOpen(true)} />

      {/* HERO */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#060608]">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 left-1/4 h-96 w-96 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.14) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 70%)', animationDelay: '1.2s' }}
          />
          <div className="hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-25 border border-[#ccff00]/40 animate-football-drift">
            <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="96px" className="object-cover scale-[1.12]" />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="imp-hero">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
              <Trophy className="w-4 h-4" />
              OUR IMPACT
            </span>
          </div>

          <h1 className="imp-hero font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[78px] tracking-tight text-white">
            THE REAL MEASURE OF BRISK IS{' '}
            <span className="text-[#ccff00]">THE PLAYERS WE HELP DEVELOP.</span>
          </h1>

          <p className="imp-hero max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            Our impact will not be measured simply by how many players enter our programmes. It
            will be measured by genuine, lasting progression.
          </p>
        </div>
      </section>

      {/* 8-POINT MEASUREMENT */}
      <section className="relative pt-16 sm:pt-24 pb-28 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-[#09090c] border-t border-white/10 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <p className="font-display font-bold uppercase text-xs sm:text-sm tracking-[0.24em] text-[#ff5500]">
              HOW WE MEASURE SUCCESS
            </p>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-white">
              IT WILL BE MEASURED BY
            </h2>
          </div>

          <div className="imp-measures-grid relative grid md:grid-cols-2 gap-4 sm:gap-6">
            {/* Scroll-Driven Glowing Flow Line Between Columns */}
            <div
              className="pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] bg-white/10 rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <div className="imp-scroll-line h-full w-full origin-top bg-gradient-to-b from-[#ccff00] via-[#ff5500] to-[#ccff00] shadow-[0_0_16px_rgba(255,85,0,0.6)]" />
            </div>
            {IMPACT_MEASURES.map((item, idx) => {
              const isLime = idx % 2 === 0;
              return (
                <div
                  key={item}
                  className={`imp-measure group relative overflow-hidden rounded-2xl border p-7 sm:p-8 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1 ${
                    isLime
                      ? 'border-white/10 bg-gradient-to-br from-[#0e140a] via-[#0c0c10] to-[#09090c] hover:border-[#ccff00]/55'
                      : 'border-white/10 bg-gradient-to-br from-[#140d09] via-[#0c0c10] to-[#09090c] hover:border-[#ff5500]/55'
                  }`}
                >
                  {/* Subtle Corner Tactical Brackets */}
                  <span
                    className={`pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 ${
                      isLime ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 ${
                      isLime ? 'border-[#ccff00]/45' : 'border-[#ff5500]/45'
                    }`}
                    aria-hidden="true"
                  />
                  <div
                    className={`h-1 w-12 rounded-full mb-4 ${
                      isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
                    }`}
                  />
                  <p className="relative z-10 font-display font-bold uppercase text-xl sm:text-2xl leading-snug text-white max-w-lg mx-auto">
                    {item}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        {/* Smooth Gradient Blend into Warm Cream Section */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-b from-transparent to-[#f5f3ed]"
          aria-hidden="true"
        />
      </section>

      {/* OUR IMPACT GOALS (Warm Cream Contrast) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f5f3ed] text-[#000000]">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="text-center space-y-4">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.3)]">
              OUR IMPACT GOALS
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[60px] text-[#000000]">
              SIX PILLARS OF <span className="text-[#ff5500]">MEASURABLE PROGRESS.</span>
            </h2>
          </div>

          <div className="imp-goals-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {IMPACT_GOALS.map((goal) => {
              const Icon = goal.icon;
              return (
                <div
                  key={goal.num}
                  className="imp-goal group relative overflow-hidden rounded-3xl bg-white border border-black/10 p-7 sm:p-8 shadow-sm hover:-translate-y-1 hover:border-[#ff5500]/50 transition-all duration-300 space-y-4"
                >
                  <span className="pointer-events-none absolute -bottom-4 right-4 font-display font-bold text-7xl text-black/[0.04] tabular-nums">
                    {goal.num}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff5500]/10 border border-[#ff5500]/30 text-[#ff5500]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-display font-bold text-xs tracking-[0.22em] text-[#65a30d]">
                      GOAL {goal.num}
                    </span>
                  </div>
                  <h3 className="font-display font-bold uppercase text-2xl text-[#000000] leading-tight">
                    {goal.title}
                  </h3>
                  <p className="text-slate-700 text-base leading-relaxed">{goal.desc}</p>
                </div>
              );
            })}
          </div>

          {/* OUR ULTIMATE IMPACT SPOTLIGHT */}
          <div className="relative overflow-hidden rounded-[32px] bg-[#09090c] text-white p-10 sm:p-14 lg:p-20 border border-[#ccff00]/35 shadow-[0_24px_80px_rgba(204,255,0,0.12)] text-center space-y-8">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div
                className="absolute -top-24 -left-24 h-80 w-80 rounded-full animate-pulse"
                style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.16) 0%, transparent 70%)' }}
              />
              <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full animate-pulse"
                style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.18) 0%, transparent 70%)', animationDelay: '1.2s' }}
              />
              <svg
                viewBox="0 0 600 600"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-25 animate-[spin_42s_linear_infinite]"
              >
                <circle cx="300" cy="300" r="245" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
                <circle cx="300" cy="300" r="165" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="6 10" />
              </svg>
              <svg
                viewBox="0 0 1200 320"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full opacity-35"
              >
                <path d="M -60 240 Q 320 40, 620 150 T 1260 60" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="8 12" />
                <path d="M -60 70 Q 380 250, 700 130 T 1260 220" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="8 12" />
              </svg>
              <div className="hidden md:block -left-8 -top-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ccff00]/40 shadow-[0_0_50px_rgba(204,255,0,0.2)] animate-football-drift">
                <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="192px" className="object-cover scale-[1.12]" />
              </div>
              <div
                className="hidden md:block -right-8 -bottom-8 absolute w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden opacity-30 border-2 border-[#ff5500]/40 shadow-[0_0_50px_rgba(255,85,0,0.2)] animate-football-drift"
                style={{ animationDelay: '1.3s' }}
              >
                <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="192px" className="object-cover scale-[1.12]" />
              </div>
            </div>
            <div className="relative z-10 space-y-6">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-base sm:text-xl lg:text-2xl tracking-[0.2em] px-8 py-3 shadow-[0_0_28px_rgba(255,85,0,0.45)]">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                OUR ULTIMATE IMPACT
              </span>
              <p className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[54px] leading-[1.02] text-white max-w-4xl mx-auto">
                More Indian players competing at the{' '}
                <span className="text-[#ccff00]">highest levels of world football.</span>
              </p>
              <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[40px] leading-[1.06] text-[#ff5500] max-w-4xl mx-auto">
                More Indian players representing India on the world’s biggest stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

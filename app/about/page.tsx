'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { BriskButton } from '@/components/shared/Button';
import { AboutBrisk } from '@/components/home/AboutBrisk';

gsap.registerPlugin(ScrollTrigger);

const ECOSYSTEM_PILLARS = [
  {
    num: '01',
    title: 'Talent Identification & Assessment',
    desc: 'Understanding each player’s abilities, potential and development requirements.',
  },
  {
    num: '02',
    title: 'Individualized Football Development',
    desc: 'Personalized technical, tactical and position-specific training.',
  },
  {
    num: '03',
    title: 'Sports Science & Physical Performance',
    desc: 'Strength and conditioning, speed, agility, endurance and physical preparation.',
  },
  {
    num: '04',
    title: 'Sports Nutrition & Recovery',
    desc: 'Individualized nutritional guidance, recovery strategies and injury prevention.',
  },
  {
    num: '05',
    title: 'Football Intelligence & Mental Performance',
    desc: 'Tactical understanding, decision-making, psychological preparation and game awareness.',
  },
  {
    num: '06',
    title: 'Education & Personal Development',
    desc: 'Academic education, discipline, leadership, communication and life skills.',
  },
  {
    num: '07',
    title: 'Professional Coaching & Mentorship',
    desc: 'Learning from experienced coaches, professional footballers and specialists across different areas of the game.',
  },
  {
    num: '08',
    title: 'Competition & Professional Exposure',
    desc: 'Opportunities to experience higher levels of football and demonstrate individual ability.',
  },
  {
    num: '09',
    title: 'Career Development & Professional Opportunities',
    desc: 'Appropriate pathways towards club trials, professional opportunities and continued career guidance.',
  },
];

const THREE_STAGES = [
  {
    stage: 'STAGE 1 — DEVELOP',
    accent: '#ccff00',
    desc: 'Identify individual potential and build the technical, tactical, physical and mental foundations required for progress.',
  },
  {
    stage: 'STAGE 2 — PREPARE',
    accent: '#ff5500',
    desc: 'Create an immersive development environment combining professional football training, academic education, sports science and exposure to the professional game.',
  },
  {
    stage: 'STAGE 3 — LAUNCH & ADVANCE',
    accent: '#ccff00',
    desc: 'Create pathways towards professional opportunities and continue supporting athletes as they transition into and progress through their football careers.',
  },
];

function AboutPitchCanvas({
  theme = 'dark',
}: {
  theme?: 'dark' | 'light';
}) {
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

    const formation = [
      { x: 0.08, y: 0.5 },
      { x: 0.24, y: 0.18 },
      { x: 0.22, y: 0.39 },
      { x: 0.22, y: 0.61 },
      { x: 0.24, y: 0.82 },
      { x: 0.48, y: 0.28 },
      { x: 0.45, y: 0.5 },
      { x: 0.48, y: 0.72 },
      { x: 0.76, y: 0.22 },
      { x: 0.82, y: 0.5 },
      { x: 0.76, y: 0.78 },
    ].map((p, i) => ({ ...p, phase: i * 0.75 }));

    const passSequence = [0, 2, 6, 5, 8, 9, 10, 7, 6, 3, 1, 5, 9];
    let passIdx = 0;
    let progress = 0;

    const lineColor =
      theme === 'dark' ? 'rgba(204, 255, 0, 0.10)' : 'rgba(0, 0, 0, 0.08)';
    const playerColor =
      theme === 'dark' ? 'rgba(204, 255, 0, 0.30)' : 'rgba(255, 85, 0, 0.25)';
    const ringColor =
      theme === 'dark' ? 'rgba(204, 255, 0, 0.45)' : 'rgba(255, 85, 0, 0.40)';
    const passColor =
      theme === 'dark' ? 'rgba(255, 85, 0, 0.42)' : 'rgba(255, 85, 0, 0.45)';
    const ballColor = theme === 'dark' ? '#ccff00' : '#ff5500';

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Football pitch markings
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.5;
      const pad = 32;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      // Halfway line & center circle
      ctx.beginPath();
      ctx.moveTo(w / 2, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.13, 0, Math.PI * 2);
      ctx.stroke();

      // Penalty boxes
      const boxW = Math.min(150, w * 0.13);
      const boxH = Math.min(300, h * 0.38);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

      // Moving 4-3-3 player nodes
      const pts = formation.map((p) => ({
        x: p.x * w + Math.sin(time * 0.0011 + p.phase) * 16,
        y: p.y * h + Math.cos(time * 0.0013 + p.phase) * 14,
      }));

      pts.forEach((pt, idx) => {
        ctx.fillStyle = idx === 0 ? 'rgba(255, 85, 0, 0.38)' : playerColor;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = idx === 0 ? 'rgba(255, 85, 0, 0.55)' : ringColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Continuous passing trajectory & glowing football
      progress += 0.016;
      if (progress >= 1) {
        progress = 0;
        passIdx = (passIdx + 1) % passSequence.length;
      }

      const fromPt = pts[passSequence[passIdx]];
      const toPt = pts[passSequence[(passIdx + 1) % passSequence.length]];

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = passColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(fromPt.x, fromPt.y);
      ctx.lineTo(toPt.x, toPt.y);
      ctx.stroke();
      ctx.restore();

      const bx = fromPt.x + (toPt.x - fromPt.x) * progress;
      const by = fromPt.y + (toPt.y - fromPt.y) * progress;

      ctx.fillStyle = ballColor;
      ctx.shadowColor = ballColor;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}

export default function AboutPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-reveal', {
        y: 22,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray<HTMLElement>('.about-reveal-section').forEach((sec) => {
        gsap.from(sec, {
          y: 24,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('.about-ecosystem-card', {
        y: 20,
        scale: 0.98,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about-ecosystem-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, pageRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1 pt-20 sm:pt-24">
        {/* Exact Landing Page About Section */}
        <AboutBrisk onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* ================================================================= */}
        {/* HERO: ABOUT US                                                    */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden bg-[#000000] text-white py-16 sm:py-24 border-b border-white/10">
          <AboutPitchCanvas />
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ccff00]/12 blur-[110px] animate-pulse" />
            <div
              className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#ff5500]/14 blur-[110px] animate-pulse"
              style={{ animationDelay: '1.5s', animationDuration: '5s' }}
            />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <div className="about-hero-reveal space-y-4 max-w-4xl">
              <span className="inline-block bg-[#ccff00] text-[#000000] font-display font-bold uppercase tracking-widest text-xs px-3.5 py-1 rounded">
                ABOUT US
              </span>
              <h1 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-6xl lg:text-7xl text-white">
                YOUR ROADMAP TO{' '}
                <span className="text-[#ccff00]">PROFESSIONAL FOOTBALL</span>
              </h1>
              <p className="font-display font-bold uppercase tracking-wide text-lg sm:text-2xl text-[#ff5500]">
                Your Journey. Your Development. Your Path to the Professional Game.
              </p>
            </div>

            <div className="about-hero-reveal grid grid-cols-1 lg:grid-cols-2 gap-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-5xl">
              <div className="space-y-4">
                <p>
                  At Brisk Pro Football Mastery, we believe becoming a professional footballer
                  requires much more than football training alone.
                </p>
                <p>
                  It demands the right guidance, personalized development, scientific preparation,
                  professional mentorship and opportunities to progress.
                </p>
              </div>
              <div className="space-y-4">
                <p>
                  We bring these elements together through a structured three-stage
                  player-development pathway, designed to help aspiring footballers develop their
                  potential, prepare for the demands of professional football and pursue
                  opportunities at higher levels of the game.
                </p>
                <p className="text-white font-semibold">
                  We don’t just focus on how players train today. We focus on what they need to
                  become tomorrow.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2.1 OUR CORE BELIEF                                               */}
        {/* ================================================================= */}
        <section className="about-reveal-section relative overflow-hidden bg-[#f3f1eb] text-[#000000] py-16 sm:py-24">
          <AboutPitchCanvas theme="light" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="max-w-4xl space-y-4">
              <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                // 2.1 OUR CORE BELIEF
              </p>
              <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl text-[#000000]">
                INDIA DOESN’T LACK FOOTBALL POTENTIAL.{' '}
                <span className="text-[#ff5500]">
                  IT NEEDS A STRONGER PATHWAY TO TRANSFORM THAT POTENTIAL INTO WORLD-CLASS
                  FOOTBALLERS.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-slate-800 leading-relaxed">
                <p>
                  Across India, extraordinary football talent exists in cities, towns, villages,
                  schools and local communities. Every generation produces young players with
                  passion, natural ability and the ambition to reach the highest levels of the
                  game.
                </p>
                <p className="font-bold text-[#000000]">
                  Yet, potential alone does not guarantee progress.
                </p>
                <p>
                  The challenge lies in identifying promising players, understanding their
                  individual needs, providing the right development environment and preparing them
                  for the demands of professional football.
                </p>
                <p>
                  A talented player needs more than an opportunity to play. They need structured
                  coaching, tactical education, physical preparation, sports nutrition, injury
                  prevention, psychological support, quality competition and professional guidance.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-white border border-black/10 p-7 sm:p-8 space-y-4 shadow-sm">
                <p className="text-base text-slate-800 leading-relaxed">
                  Without these essential elements working together, enormous potential can remain
                  unrealized.
                </p>
                <p className="font-bold text-[#000000] text-base">
                  This is the gap Brisk Pro Football Mastery aims to address.
                </p>
                <p className="text-base text-slate-800 leading-relaxed">
                  We believe that talent should not be limited by a lack of direction, access or
                  opportunity. Every promising player deserves a meaningful pathway to develop,
                  compete and progress.
                </p>
                <p className="text-base text-slate-800 leading-relaxed">
                  Our ambition extends beyond developing professional footballers in India. We
                  aspire to contribute to a generation of Indian players capable of competing in
                  top-tier international leagues and ultimately representing India at the FIFA
                  World Cup.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#000000] text-white px-7 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ccff00]">
                POTENTIAL EXISTS EVERYWHERE. THE RIGHT PATHWAY CAN CHANGE EVERYTHING.
              </p>
              <BriskButton variant="lime" onClick={() => setEnquiryOpen(true)}>
                START YOUR JOURNEY
              </BriskButton>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2.2 OUR STORY                                                     */}
        {/* ================================================================= */}
        <section className="about-reveal-section relative overflow-hidden bg-[#000000] text-white py-16 sm:py-24 border-t border-white/10">
          <AboutPitchCanvas />
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <div className="max-w-4xl space-y-4">
              <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                // 2.2 OUR STORY
              </p>
              <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl text-white">
                AN IDEA DRIVEN BY A{' '}
                <span className="text-[#ccff00]">BIGGER AMBITION.</span>
              </h2>
              <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ff5500] leading-snug">
                WHAT IF INDIA’S NEXT GREAT FOOTBALLER IS ALREADY OUT THERE — WAITING FOR THE RIGHT
                OPPORTUNITY TO BE DISCOVERED AND DEVELOPED?
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-base sm:text-lg text-slate-300 leading-relaxed">
              <div className="space-y-4">
                <p>This question lies at the heart of Brisk Pro Football Mastery.</p>
                <p>
                  Across the country, countless young players dream of becoming professional
                  footballers. Some have exceptional natural ability. Others possess the
                  determination, discipline and passion required to go further.
                </p>
                <p className="text-white font-semibold">
                  But dreams need direction. Talent needs development. And ambition needs a pathway.
                </p>
              </div>
              <div className="space-y-4">
                <p>
                  We envisioned a football development system that could bring all these elements
                  together — one that looks beyond conventional coaching and considers every
                  important aspect of a player’s journey.
                </p>
                <p>
                  A system where players are not simply trained, but understood, evaluated, guided,
                  educated and progressively prepared for the professional game.
                </p>
                <p className="text-[#ccff00] font-semibold">
                  That vision became the foundation of Brisk Pro Football Mastery.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-300">
                Today, we are building that vision around three progressive stages:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {THREE_STAGES.map((item) => (
                  <div
                    key={item.stage}
                    className="rounded-2xl bg-[#0d1117] border border-white/15 p-6 sm:p-7 space-y-3 hover:border-[#ccff00]/60 transition-colors"
                  >
                    <h3
                      className="font-display font-bold uppercase text-xl sm:text-2xl"
                      style={{ color: item.accent }}
                    >
                      {item.stage}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0d1117] border border-white/15 p-7 sm:p-10 space-y-4">
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Our journey is part of a much bigger ambition — contributing to the future of Indian
                football by helping develop players who are prepared to compete beyond national
                boundaries.
              </p>
              <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#ccff00]">
                OUR STORY IS STILL BEING WRITTEN.
              </p>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                And we want the next chapters to be written by the players who progress through the
                pathway we are building.
              </p>
              <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ff5500]">
                PLAYERS WHO DON’T JUST DREAM OF THE WORLD STAGE. PLAYERS WHO ARE PREPARED FOR IT.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2.3 WHAT WE DO                                                    */}
        {/* ================================================================= */}
        <section className="about-reveal-section relative overflow-hidden bg-[#f3f1eb] text-[#000000] py-16 sm:py-24">
          <AboutPitchCanvas theme="light" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <div className="max-w-4xl space-y-4">
              <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                // 2.3 WHAT WE DO
              </p>
              <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl text-[#000000]">
                BUILDING A COMPLETE{' '}
                <span className="text-[#ff5500]">FOOTBALL DEVELOPMENT ECOSYSTEM.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                Brisk Pro Football Mastery is a football development and professional career pathway
                designed to support aspiring footballers from their initial development stages
                towards professional football and beyond.
              </p>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                We bring together the different disciplines, professionals and opportunities that
                contribute to developing a complete footballer.
              </p>
            </div>

            <div className="space-y-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#000000]">
                Our integrated development ecosystem encompasses:
              </p>
              <div className="about-ecosystem-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ECOSYSTEM_PILLARS.map((item) => (
                  <div
                    key={item.num}
                    className="about-ecosystem-card rounded-2xl bg-white border border-black/10 p-6 sm:p-7 space-y-3 shadow-sm hover:border-[#ff5500]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-3xl text-[#ff5500] tabular-nums">
                        {item.num}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#ccff00] ring-2 ring-black/10" />
                    </div>
                    <h3 className="font-display font-bold uppercase text-xl text-[#000000]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-black/10 p-7 sm:p-10 space-y-5 shadow-sm">
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                These elements are connected through our three-stage development pathway.
              </p>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                The journey begins with understanding and developing the individual player. It
                progresses into a residential environment where football, education and performance
                become part of everyday life. It then extends towards professional opportunities,
                club transitions and continued athlete development.
              </p>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                Every stage has a distinct purpose, but all three are connected by one common
                objective:
              </p>
              <div className="rounded-2xl bg-[#000000] text-white p-6 sm:p-7">
                <p className="font-display font-bold uppercase text-xl sm:text-3xl text-[#ccff00]">
                  TO DEVELOP BETTER FOOTBALLERS AND PREPARE THEM FOR THE HIGHEST LEVELS OF THE
                  GAME.
                </p>
              </div>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                We don’t see professional football as a destination that can be reached through a
                single trial or opportunity.
              </p>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-semibold">
                We see it as a journey that requires continuous development, preparation, exposure
                and support.
              </p>
              <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold uppercase text-xl text-[#000000]">
                    BRISK PRO FOOTBALL MASTERY
                  </p>
                  <p className="font-display font-bold uppercase text-base text-[#ff5500]">
                    FROM POTENTIAL TO PROFESSIONAL. AND BEYOND.
                  </p>
                </div>
                <BriskButton variant="lime" onClick={() => setEnquiryOpen(true)}>
                  APPLY NOW
                </BriskButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

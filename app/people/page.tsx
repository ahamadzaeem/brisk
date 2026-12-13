'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Target, Sliders, Repeat, Flame, Trophy } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { BriskButton } from '@/components/shared/Button';

gsap.registerPlugin(ScrollTrigger);

const DRILL_LOOP = [
  'Watch it.',
  'Understand it.',
  'Practise it.',
  'Repeat it.',
  'Improve it.',
];

const WHY_PRO_REASONS = [
  {
    num: '01',
    icon: Eye,
    accent: '#ccff00',
    title: 'SEE THE TECHNIQUE',
    desc: 'Players can clearly observe how a professional performs the movement, helping them understand the correct technique and execution.',
  },
  {
    num: '02',
    icon: Target,
    accent: '#ff5500',
    title: 'LEARN THROUGH REAL EXAMPLES',
    desc: 'Professional demonstrations give players a realistic reference point for what quality execution can look like.',
  },
  {
    num: '03',
    icon: Sliders,
    accent: '#ccff00',
    title: 'UNDERSTAND THE DETAILS',
    desc: 'Body positioning, balance, movement, timing, control and speed can be difficult to understand through written instructions alone. Seeing them performed makes those details easier to recognise.',
  },
  {
    num: '04',
    icon: Repeat,
    accent: '#ff5500',
    title: 'BUILD BETTER TRAINING HABITS',
    desc: 'Players have a professional example to follow during their individual practice, helping them focus on quality rather than simply completing repetitions.',
  },
  {
    num: '05',
    icon: Flame,
    accent: '#ccff00',
    title: 'MAKE INDIVIDUAL TRAINING MORE ENGAGING',
    desc: 'Professional-player demonstrations bring the training closer to the real game and can give young players greater motivation to practise consistently.',
  },
  {
    num: '06',
    icon: Trophy,
    accent: '#ff5500',
    title: 'CONNECT TRAINING TO THE PROFESSIONAL GAME',
    desc: 'Every drill becomes part of a bigger picture — developing the technical and physical qualities required to progress towards higher levels of football.',
  },
];

function PeoplePitchCanvas({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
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

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.5;
      const pad = 32;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      ctx.beginPath();
      ctx.moveTo(w / 2, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.13, 0, Math.PI * 2);
      ctx.stroke();

      const boxW = Math.min(150, w * 0.13);
      const boxH = Math.min(300, h * 0.38);
      ctx.strokeRect(pad, h / 2 - boxH / 2, boxW, boxH);
      ctx.strokeRect(w - pad - boxW, h / 2 - boxH / 2, boxW, boxH);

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

export default function PeoplePage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.people-hero-reveal', {
        y: 22,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.people-reason-card', {
        y: 20,
        scale: 0.98,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.people-reasons-grid',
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
        {/* ================================================================= */}
        {/* HERO: THE PEOPLE BEHIND BRISK PRO FOOTBALL MASTERY                */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden bg-[#000000] text-white py-16 sm:py-24 border-b border-white/10">
          <PeoplePitchCanvas theme="dark" />
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ccff00]/12 blur-[110px] animate-pulse" />
            <div
              className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#ff5500]/14 blur-[110px] animate-pulse"
              style={{ animationDelay: '1.5s', animationDuration: '5s' }}
            />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="people-hero-reveal max-w-4xl space-y-4">
              <span className="inline-block bg-[#ccff00] text-[#000000] font-display font-bold uppercase tracking-widest text-xs px-3.5 py-1 rounded">
                THE PEOPLE BEHIND BRISK PRO FOOTBALL MASTERY
              </span>
              <h1 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-6xl lg:text-7xl text-white">
                BUILT BY PEOPLE WHO KNOW THE GAME.{' '}
                <span className="text-[#ccff00]">
                  DRIVEN BY PEOPLE WHO WANT TO DEVELOP THE NEXT GENERATION.
                </span>
              </h1>
            </div>

            <div className="people-hero-reveal grid grid-cols-1 lg:grid-cols-2 gap-6 text-base sm:text-lg text-slate-300 leading-relaxed">
              <div className="space-y-4">
                <p>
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
              <div className="space-y-4">
                <p>
                  Rather than being built around one individual or one area of expertise, Brisk
                  brings together different professional perspectives around one common purpose:
                  developing footballers to their highest potential.
                </p>
                <p>
                  The people connected to Brisk contribute their experience, knowledge, guidance and
                  professional perspective to help shape how players learn, train, develop and
                  prepare for the demands of the modern game.
                </p>
              </div>
            </div>

            <div className="people-hero-reveal rounded-3xl bg-[#0d1117]/90 border border-white/15 p-7 sm:p-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 font-display font-bold uppercase text-2xl sm:text-4xl">
                <span className="text-white">ONE GAME.</span>
                <span className="text-[#ff5500]">MANY EXPERTS.</span>
                <span className="text-[#ccff00]">ONE PURPOSE.</span>
              </div>
              <p className="text-base sm:text-lg text-white font-semibold">
                To help develop better footballers, better athletes and better-prepared
                professionals.
              </p>
              <p className="text-base text-slate-300">
                Because the journey to professional football should be guided by people who
                understand what the game demands at the highest level.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* LEARN FROM THE REAL PLAYERS                                       */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden bg-[#f3f1eb] text-[#000000] py-16 sm:py-24">
          <PeoplePitchCanvas theme="light" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <div className="max-w-4xl space-y-4">
              <span className="inline-block bg-[#000000] text-[#ccff00] font-display font-bold uppercase tracking-widest text-xs px-3.5 py-1 rounded">
                LEARN FROM THE REAL PLAYERS
              </span>
              <h2 className="font-display font-bold uppercase leading-[0.94] text-3xl sm:text-5xl text-[#000000]">
                SEE HOW THE PROFESSIONALS DO IT.{' '}
                <span className="text-[#ff5500]">THEN MAKE IT YOURS.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-slate-800 leading-relaxed">
                <p>
                  Your training should be demonstrated by people who understand the demands of
                  professional football.
                </p>
                <p>
                  As part of Stage 1, the individualized training drills provided to Brisk players
                  are demonstrated through videos performed by real professional footballers.
                </p>
                <p>
                  Instead of simply being told how a drill should be done, players can see the
                  movement, technique, speed, body position and execution performed by experienced
                  professionals.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-[#000000] text-white p-7 sm:p-8 space-y-3 shadow-xl">
                {DRILL_LOOP.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3"
                  >
                    <span className="font-display font-bold uppercase text-lg text-white">
                      {step}
                    </span>
                    <span className="font-display font-bold text-sm text-[#ccff00] tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* WHY LEARN FROM REAL PROFESSIONAL PLAYERS?                         */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden bg-[#000000] text-white py-16 sm:py-24 border-t border-white/10">
          <PeoplePitchCanvas theme="dark" />
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm sm:text-base font-display font-bold uppercase tracking-[0.22em] text-[#ff5500]">
                // THE PRO ADVANTAGE
              </p>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl text-white">
                WHY LEARN FROM{' '}
                <span className="text-[#ccff00]">REAL PROFESSIONAL PLAYERS?</span>
              </h2>
            </div>

            <div className="people-reasons-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_PRO_REASONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="people-reason-card rounded-2xl p-6 sm:p-7 border border-white/15 bg-[#0d1117]/90 hover:border-[#ccff00]/60 transition-all space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center border"
                        style={{
                          borderColor: `${item.accent}44`,
                          backgroundColor: `${item.accent}14`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display font-bold text-3xl text-white/15 tabular-nums">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="font-display font-bold uppercase text-xl text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl bg-[#0d1117]/90 border border-white/15 p-7 sm:p-10 space-y-4">
              <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                NOT JUST A DRILL VIDEO.{' '}
                <span className="text-[#ccff00]">A PROFESSIONAL EXAMPLE TO LEARN FROM.</span>
              </p>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                At Brisk, we want young players to see what professional-level execution looks like
                from the very beginning of their development.
              </p>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Because when you are learning the game, it matters who you learn from.
              </p>
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-4 font-display font-bold uppercase text-lg sm:text-xl text-[#ff5500]">
                  <span>REAL PLAYERS.</span>
                  <span>REAL DEMONSTRATIONS.</span>
                  <span className="text-[#ccff00]">REAL FOOTBALL.</span>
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

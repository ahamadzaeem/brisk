'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Eye, Target, Sliders, Repeat, Flame, Trophy } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { PeopleAndRealPlayers } from '@/components/home/PeopleAndRealPlayers';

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

function ProAdvantageCanvasBg() {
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

    const nodes = Array.from({ length: 32 }, (_, i) => ({
      x: Math.random() * (canvas.width || 1000),
      y: Math.random() * (canvas.height || 600),
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: Math.random() * 2 + 1.5,
      color: i % 3 === 0 ? '#ff5500' : '#ccff00',
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            const alpha = (1 - dist / 170) * 0.28;
            ctx.strokeStyle =
              a.color === '#ff5500' || b.color === '#ff5500'
                ? `rgba(255, 85, 0, ${alpha})`
                : `rgba(204, 255, 0, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.color;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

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
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}

export default function LearnFromRealPlayersPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main className="flex-1 pt-20 sm:pt-24">
        {/* 1. Landing Page Design: People & Real Players */}
        <PeopleAndRealPlayers onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* 2. Not Just A Drill Video + The Pro Advantage */}
        <section className="bg-[#000000] text-white py-16 sm:py-24 border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            {/* Finale Statement Banner */}
            <div className="relative rounded-3xl bg-gradient-to-r from-[#111922] via-[#0a0f14] to-[#000000] border border-white/15 p-8 sm:p-10 lg:p-14 overflow-hidden shadow-2xl">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-[0.98] text-white">
                    NOT JUST A DRILL VIDEO.{' '}
                    <span className="block text-[#ccff00] mt-1">
                      A PROFESSIONAL EXAMPLE TO LEARN FROM.
                    </span>
                  </h2>
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                    At Brisk, we want young players to see what professional-level execution looks
                    like from the very beginning of their development.
                  </p>
                  <p className="text-base text-slate-300 font-medium border-l-2 border-[#ff5500] pl-4">
                    Because when you are learning the game, it matters who you learn from.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3">
                  <div className="space-y-1 text-left lg:text-right font-display font-bold uppercase text-3xl sm:text-4xl leading-none">
                    <p className="text-white">REAL PLAYERS.</p>
                    <p className="text-[#ff5500]">REAL DEMONSTRATIONS.</p>
                    <p className="text-[#ccff00]">REAL FOOTBALL.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Reasons: WHY LEARN FROM REAL PROFESSIONAL PLAYERS? */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#05070a] p-6 sm:p-10 space-y-8">
              <ProAdvantageCanvasBg />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-block w-6 h-[2px] bg-[#ff5500]" />
                  <p className="text-sm sm:text-base font-display font-bold tracking-[0.22em] uppercase text-[#ff5500]">
                    THE PRO ADVANTAGE
                  </p>
                </div>
                <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-white">
                  WHY LEARN FROM <span className="text-[#ccff00]">REAL PROFESSIONAL PLAYERS?</span>
                </h2>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {WHY_PRO_REASONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className="group relative rounded-2xl p-6 sm:p-7 border border-white/12 bg-white/[0.025] hover:border-[#ccff00]/60 hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center border"
                          style={{
                            borderColor: `${item.accent}44`,
                            backgroundColor: `${item.accent}14`,
                            color: item.accent,
                          }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-display font-bold text-4xl text-white/15 group-hover:text-white/30 transition-colors tabular-nums">
                          {item.num}
                        </span>
                      </div>

                      <h3 className="font-display font-bold uppercase text-xl text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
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

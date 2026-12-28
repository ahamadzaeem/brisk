'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight, Quote, Search, X } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { TestimonialCard } from '@/components/shared/TestimonialCard';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';
import { PLAYER_TESTIMONIALS } from '@/data/testimonials';

function TestimonialsPitchCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    const arcs = [
      { x0: 0.06, y0: 0.78, cx: 0.36, cy: 0.22, x1: 0.94, y1: 0.3, orange: false, phase: 0.0 },
      { x0: 0.1, y0: 0.26, cx: 0.54, cy: 0.82, x1: 0.9, y1: 0.66, orange: true, phase: 0.45 },
      { x0: 0.22, y0: 0.88, cx: 0.5, cy: 0.36, x1: 0.82, y1: 0.18, orange: false, phase: 0.75 },
    ];

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const r = Math.min(w, h) * 0.34;

      // Center tactical pitch circle & halfway line
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.1)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([5, 7]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.beginPath();
      ctx.moveTo(cx, h * 0.08);
      ctx.lineTo(cx, h * 0.92);
      ctx.stroke();
      ctx.setLineDash([]);

      arcs.forEach((arc) => {
        const ax0 = arc.x0 * w;
        const ay0 = arc.y0 * h;
        const acx = arc.cx * w;
        const acy = arc.cy * h;
        const ax1 = arc.x1 * w;
        const ay1 = arc.y1 * h;

        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = arc.orange
          ? 'rgba(255, 85, 0, 0.2)'
          : 'rgba(204, 255, 0, 0.2)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ax0, ay0);
        ctx.quadraticCurveTo(acx, acy, ax1, ay1);
        ctx.stroke();
        ctx.setLineDash([]);

        const t = ((time * 0.00018 + arc.phase) % 1 + 1) % 1;
        const omt = 1 - t;
        const bx = omt * omt * ax0 + 2 * omt * t * acx + t * t * ax1;
        const by = omt * omt * ay0 + 2 * omt * t * acy + t * t * ay1;

        drawGlowDot(
          ctx,
          bx,
          by,
          3.2,
          arc.orange ? '#ff5500' : '#ccff00',
          0.9
        );
      });
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      aria-hidden="true"
    />
  );
}

export default function TestimonialsPage() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.testimonial-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const filteredTestimonials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PLAYER_TESTIMONIALS;
    return PLAYER_TESTIMONIALS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.testimony.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[#050608] text-white selection:bg-[#ccff00] selection:text-black">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />

      {/* ================================================================= */}
      {/* HERO                                                              */}
      {/* ================================================================= */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-14 sm:pt-36 sm:pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-white/10"
      >
        <StadiumLighting />
        <LightTrails />
        <TestimonialsPitchCanvas />

        <div className="relative z-10 max-w-[1440px] mx-auto space-y-8">
          <div className="max-w-4xl space-y-5">
            <span className="testimonial-hero-item inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.2em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.35)]">
              <Quote className="w-4 h-4" />
              PLAYER TESTIMONIALS
            </span>

            <h1 className="testimonial-hero-item font-display font-bold uppercase leading-[0.92] text-4xl sm:text-6xl lg:text-[72px] tracking-tight text-white">
              VOICES OF{' '}
              <span className="text-[#ccff00]">INDIAN FOOTBALLERS.</span>
            </h1>

            <p className="testimonial-hero-item text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Hear directly from footballers across India on how BRISK PRO FOOTBALL MASTERY
              combines scientific coaching, personalized training, nutrition and mentorship to
              elevate aspiring players toward the professional game.
            </p>
          </div>

          {/* Search & Count Filter Bar */}
          <div className="testimonial-hero-item flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="relative w-full sm:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search player name or testimony..."
                aria-label="Search testimonials"
                className="w-full rounded-full bg-[#0c111a] border border-white/15 focus:border-[#ccff00] pl-11 pr-10 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2.5 self-start sm:self-auto rounded-full bg-white/[0.04] border border-white/10 px-5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-[#ccff00] animate-pulse" />
              <span className="font-display font-bold uppercase text-xs tracking-[0.18em] text-slate-200">
                Showing {filteredTestimonials.length} of {PLAYER_TESTIMONIALS.length} Testimonials
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ALL PLAYER TESTIMONIALS GRID (CIRCULAR CUTOUT + NAME + TESTIMONY) */}
      {/* ================================================================= */}
      <section className="relative py-14 sm:py-20 px-5 sm:px-8 lg:px-12 bg-[#06080d]">
        <div className="max-w-[1440px] mx-auto">
          {filteredTestimonials.length > 0 ? (
            <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
              {filteredTestimonials.map((item, idx) => (
                <TestimonialCard
                  key={item.id}
                  item={item}
                  accent={idx % 2 === 0 ? 'lime' : 'orange'}
                  className="break-inside-avoid"
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#0a0e15] border border-white/12 p-12 text-center space-y-4">
              <p className="font-display font-bold uppercase text-xl text-white">
                No matching testimonials found
              </p>
              <p className="text-sm text-slate-400">
                Try searching with another player&apos;s name or keyword.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] text-black font-display font-bold uppercase text-xs tracking-[0.18em] px-6 py-2.5 hover:bg-[#ff5500] hover:text-white transition-colors"
              >
                Show All {PLAYER_TESTIMONIALS.length} Testimonials
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* CLOSING CTA                                                       */}
      {/* ================================================================= */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8 lg:px-12 bg-[#080b10] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0e1420] via-[#0a0e16] to-[#120d0a] border border-white/15 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.22em] text-[#ccff00]">
                <span className="h-2 w-2 rounded-full bg-[#ccff00]" />
                READY TO BEGIN YOUR FOOTBALL JOURNEY?
              </span>
              <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl text-white leading-[0.95]">
                TRAIN WITH PURPOSE.{' '}
                <span className="text-[#ff5500]">STEP TOWARD THE PRO GAME.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Register your player profile with BRISK PRO FOOTBALL MASTERY and take the first
                structured step in our development pathway.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-8 py-4 transition-colors shadow-[0_0_28px_rgba(204,255,0,0.3)]"
              >
                <span>Register Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] px-7 py-4 transition-colors"
              >
                <span>Explore The Pathway</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

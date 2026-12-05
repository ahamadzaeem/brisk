'use client';

import React, { useState } from 'react';

interface GlassCardProps {
  eyebrow: string;
  eyebrowColor: string;
  children: React.ReactNode;
}

function GlassCard({ eyebrow, eyebrowColor, children }: GlassCardProps) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="about-glass-card group relative rounded-2xl bg-[#000000]/72 backdrop-blur-md border border-white/15 p-7 sm:p-8 lg:p-9 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ccff00]/45 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Lime/orange corner edge glow matching reference */}
      <div
        className="pointer-events-none absolute top-0 left-6 right-1/2 h-[1.5px] bg-gradient-to-r from-[#ccff00]/80 via-[#ccff00]/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 right-6 h-[1.5px] bg-gradient-to-l from-[#ccff00]/70 via-[#ff5500]/30 to-transparent"
        aria-hidden="true"
      />

      {/* Cursor-following soft spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(204,255,0,0.09), rgba(255,85,0,0.04) 40%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full justify-between space-y-5">
        <div>
          <p
            className="text-sm sm:text-base font-bold tracking-[0.24em] uppercase mb-3"
            style={{ color: eyebrowColor }}
          >
            {eyebrow}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
}

export function BeliefStoryCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      <GlassCard eyebrow="OUR CORE BELIEF" eyebrowColor="#ccff00">
        <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[32px] leading-[1.03] text-white mb-4">
          INDIA DOESN&apos;T LACK FOOTBALL POTENTIAL.{' '}
          <span className="text-[#ff5500]">
            IT NEEDS A STRONGER PATHWAY TO TRANSFORM THAT POTENTIAL INTO WORLD-CLASS FOOTBALLERS.
          </span>
        </h3>
        <div className="space-y-3.5 text-base sm:text-[17px] text-slate-200 leading-relaxed mb-6">
          <p>
            Across India, extraordinary football talent exists in cities, towns, villages, schools
            and local communities. Yet, potential alone does not guarantee progress.
          </p>
          <p>
            A talented player needs structured coaching, tactical education, physical preparation,
            sports nutrition, injury prevention, psychological support, quality competition and
            professional guidance.
          </p>
          <p>
            We aspire to contribute to a generation of Indian players capable of competing in
            top-tier international leagues and ultimately representing India at the FIFA World Cup.
          </p>
        </div>
        <p className="font-display font-bold uppercase text-base sm:text-lg tracking-wider text-[#ccff00] pt-4 border-t border-white/10">
          POTENTIAL EXISTS EVERYWHERE. THE RIGHT PATHWAY CAN CHANGE EVERYTHING.
        </p>
      </GlassCard>

      <GlassCard eyebrow="OUR STORY" eyebrowColor="#ff5500">
        <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl lg:text-[32px] leading-[1.03] text-white mb-4">
          WHAT IF INDIA&apos;S NEXT GREAT FOOTBALLER IS ALREADY OUT THERE —{' '}
          <span className="text-[#ccff00]">
            WAITING FOR THE RIGHT OPPORTUNITY TO BE DISCOVERED AND DEVELOPED?
          </span>
        </h3>
        <div className="space-y-3.5 text-base sm:text-[17px] text-slate-200 leading-relaxed mb-6">
          <p>
            Across the country, countless young players dream of becoming professional footballers.
            But dreams need direction. Talent needs development. And ambition needs a pathway.
          </p>
          <p>
            We envisioned a football development system that looks beyond conventional coaching —
            where players are understood, evaluated, guided, educated and progressively prepared for
            the professional game.
          </p>
          <p>
            Our story is still being written — and we want the next chapters to be written by the
            players who progress through the pathway we are building.
          </p>
        </div>
        <p className="font-display font-bold uppercase text-base sm:text-lg tracking-wider text-white pt-4 border-t border-white/10">
          PLAYERS WHO DON&apos;T JUST DREAM OF THE WORLD STAGE.{' '}
          <span className="text-[#ccff00]">PLAYERS WHO ARE PREPARED FOR IT.</span>
        </p>
      </GlassCard>
    </div>
  );
}

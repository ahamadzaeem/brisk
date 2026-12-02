'use client';

import React from 'react';
import ReflectiveCard from '@/components/shared/ReflectiveCard';
import { SectionHeading } from '@/components/shared/SectionHeading';

const PLACEHOLDER_PLAYERS = [
  { name: 'Player 01', role: 'Midfielder • Stage 01', idValue: 'BRISK-01-ONL' },
  { name: 'Player 02', role: 'Forward • Stage 01', idValue: 'BRISK-02-ONL' },
  { name: 'Player 03', role: 'Defender • Stage 02', idValue: 'BRISK-03-RES' },
  { name: 'Player 04', role: 'Winger • Stage 01', idValue: 'BRISK-04-ONL' },
  { name: 'Player 05', role: 'Goalkeeper • Stage 02', idValue: 'BRISK-05-RES' },
  { name: 'Player 06', role: 'Central Mid • Stage 01', idValue: 'BRISK-06-ONL' },
  { name: 'Player 07', role: 'Striker • Stage 02', idValue: 'BRISK-07-RES' },
  { name: 'Player 08', role: 'Full Back • Stage 01', idValue: 'BRISK-08-ONL' },
  { name: 'Player 09', role: 'Attacking Mid • Stage 02', idValue: 'BRISK-09-RES' },
  { name: 'Player 10', role: 'Center Back • Stage 01', idValue: 'BRISK-10-ONL' },
];

export function PlayerTestimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#000000] text-white py-16 sm:py-24 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="PLAYER TESTIMONIALS"
            titleTop="VOICES FROM"
            titleAccent="THE BRISK PATHWAY."
            accentColor="orange"
          />
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
            Interactive player video testimonial cards — approved player video stories will be
            connected to each card.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
          {PLACEHOLDER_PLAYERS.map((player) => (
            <ReflectiveCard
              key={player.idValue}
              name={player.name}
              role={player.role}
              badge="BRISK Athlete"
              status="Video Ready"
              statusColor="#ccff00"
              idLabel="Player ID"
              idValue={player.idValue}
              theme="dark"
              tint="#ffffff"
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              shine={1}
              glare={0.5}
              width={255}
              height={370}
              radius={22}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


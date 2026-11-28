import React from 'react';
import { Target, Layers, Dumbbell, Apple, Brain, ShieldPlus } from 'lucide-react';
import { CAPABILITIES, CapabilityItem } from '@/data/features';

function renderIcon(name: CapabilityItem['iconName']) {
  const cls = 'w-5 h-5 text-[#ff5500] flex-shrink-0';
  switch (name) {
    case 'target':
      return <Target className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'dumbbell':
      return <Dumbbell className={cls} />;
    case 'apple':
      return <Apple className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'shield':
      return <ShieldPlus className={cls} />;
  }
}

export function CapabilityBar() {
  return (
    <div aria-label="Core Development Capabilities" className="relative z-20 pt-2 pb-1">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#0b1521]/90 border border-white/15 rounded-2xl lg:rounded-full px-4 sm:px-7 py-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.id}
              className="flex items-center gap-2 min-w-0 lg:justify-center lg:border-r lg:last:border-r-0 border-white/10 lg:pr-3"
            >
              {renderIcon(cap.iconName)}
              <span className="text-[11px] sm:text-xs font-medium text-white leading-tight break-words">
                {cap.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

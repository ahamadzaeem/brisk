import React from 'react';

interface SectionHeadingProps {
  label: string;
  titleTop: string;
  titleAccent?: string;
  accentColor?: 'orange' | 'lime' | 'white';
  align?: 'left' | 'center';
  lightMode?: boolean;
}

export function SectionHeading({
  label,
  titleTop,
  titleAccent,
  accentColor = 'orange',
  align = 'left',
  lightMode = false,
}: SectionHeadingProps) {
  const accentClasses = {
    orange: 'text-[#ff5500]',
    lime: lightMode ? 'text-[#5b8700]' : 'text-[#ccff00]',
    white: lightMode ? 'text-[#000000]' : 'text-white',
  };

  return (
    <div className={align === 'center' ? 'text-center space-y-2.5' : 'space-y-2.5'}>
      <div
        className={`flex items-center gap-2.5 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="text-[#ff5500] font-black text-xl leading-none" aria-hidden="true">
          //
        </span>
        <span
          className={`font-display font-bold tracking-[0.2em] text-xs sm:text-sm uppercase ${
            lightMode ? 'text-slate-700' : 'text-slate-200'
          }`}
        >
          {label}
        </span>
      </div>

      <h2
        className={`font-display font-extrabold italic uppercase leading-[0.95] text-3xl sm:text-5xl lg:text-[52px] tracking-tight ${
          lightMode ? 'text-[#000000]' : 'text-white'
        }`}
      >
        <span className="block">{titleTop}</span>
        {titleAccent && <span className={`block ${accentClasses[accentColor]}`}>{titleAccent}</span>}
      </h2>
    </div>
  );
}


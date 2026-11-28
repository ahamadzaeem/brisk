import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'lime' | 'outline' | 'story';
  className?: string;
  type?: 'button' | 'submit';
}

export function BriskButton({
  children,
  href,
  onClick,
  variant = 'lime',
  className = '',
  type = 'button',
}: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 font-display font-bold uppercase tracking-wide rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ccff00]';

  const variants = {
    lime: 'bg-[#ccff00] hover:bg-[#d9ff3d] text-[#0b131b] text-sm sm:text-base px-6 py-3 shadow-[0_0_24px_rgba(204,255,0,0.35)] hover:-translate-y-0.5',
    outline:
      'bg-[#0b131b]/80 hover:bg-[#ff5500] text-white border border-[#ff5500]/65 hover:border-[#ff5500] text-xs sm:text-sm px-5 py-2.5 hover:-translate-y-0.5',
    story:
      'bg-[#0b1521]/85 hover:bg-white/10 text-white border border-white/25 text-sm sm:text-base px-5 py-3 hover:-translate-y-0.5',
  };

  const content = (
    <>
      {variant === 'story' && (
        <span className="w-6 h-6 rounded-full border border-white/40 flex items-center justify-center">
          <Play className="w-3 h-3 fill-white ml-0.5" />
        </span>
      )}
      <span>{children}</span>
      {variant !== 'story' && (
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
}


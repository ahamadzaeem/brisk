'use client';

import React from 'react';

export function TacticalOverlay() {
  return (
    <div
      className="tactical-overlay pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07] transition-opacity duration-500"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        {/* Pitch center circle & halfway line */}
        <line x1="0" y1="480" x2="1440" y2="480" stroke="#ffffff" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="720" cy="480" r="190" fill="none" stroke="#ffffff" strokeWidth="1" />
        <circle cx="720" cy="480" r="4" fill="#ccff00" />

        {/* Subtle dotted coordinate grid on upper-left */}
        <g fill="#ffffff" opacity="0.45">
          {[120, 160, 200, 240].map((x) =>
            [120, 160, 200].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />)
          )}
        </g>

        {/* Faint tactical passing arrows (right side) */}
        <g stroke="#ccff00" strokeWidth="1.2" fill="none" opacity="0.7">
          <path d="M 1080 280 Q 1180 230 1280 260" strokeDasharray="5 5" />
          <polyline points="1272,253 1282,260 1273,267" />
          <path d="M 1140 620 Q 1240 560 1320 500" strokeDasharray="4 4" />
          <polyline points="1311,499 1322,499 1320,510" />
        </g>

        {/* Subtle technical football geometry (lower-left) */}
        <g stroke="#ffffff" strokeWidth="1" fill="none" opacity="0.55">
          <circle cx="150" cy="700" r="46" />
          <polygon points="150,676 172,692 164,718 136,718 128,692" />
        </g>
      </svg>
    </div>
  );
}


import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0b131b] text-white flex flex-col items-center justify-center px-6 text-center space-y-4">
      <span className="font-display font-bold tracking-[0.2em] text-xs uppercase text-[#ff5500]">
        // 404
      </span>
      <h1 className="font-display font-extrabold italic uppercase text-4xl sm:text-5xl">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-300 max-w-md">
        The page you are looking for does not exist. Return to the BRISK Pro Football Mastery
        homepage.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center bg-[#ccff00] text-[#0b131b] font-display font-bold uppercase text-sm px-6 py-3 rounded-full"
      >
        Back to Home
      </Link>
    </main>
  );
}


import type { Metadata } from 'next';
import { Oswald, Outfit, Caveat } from 'next/font/google';
import './globals.css';
import { ScrollOptimizer } from '@/components/shared/ScrollOptimizer';
import { ScrollDownCue } from '@/components/shared/ScrollDownCue';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BRISK Pro Football Mastery | The Roadmap to Professional Football',
  description:
    'Your Journey. Your Development. Your Path to the Professional Game. Structured online development, residential training, and professional football pathway.',
  openGraph: {
    title: 'BRISK Pro Football Mastery | Player Development & Career Pathway',
    description:
      'A three-stage player development system combining technical training, tactical understanding, sports science, nutrition, mentorship, and career pathway support.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${outfit.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#000000] text-slate-50 antialiased selection:bg-[#ff5500] selection:text-white">
        <ScrollOptimizer />
        {children}
        <ScrollDownCue />
      </body>
    </html>
  );
}

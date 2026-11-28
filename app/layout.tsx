import type { Metadata } from 'next';
import { Barlow_Condensed, Outfit, Caveat } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-barlow',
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
      className={`${barlowCondensed.variable} ${outfit.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#0b131b] text-slate-50 antialiased selection:bg-[#ff5500] selection:text-white">
        {children}
      </body>
    </html>
  );
}

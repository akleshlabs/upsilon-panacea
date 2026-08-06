import type { Metadata } from 'next';
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider';
import { Cursor } from '@/components/Cursor/Cursor';
import { Footer } from '@/features/footer/components/Footer';
import '../globals.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Upsilon Panacea | The Interface of Choice and Remedy',
    template: '%s | Upsilon Panacea',
  },
  description:
    'The easiest way for Nepali businesses to access digital infrastructure. Navigating complex digital infrastructure with human-centric engineering across Nepal’s core sectors.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      <body>
        <ThemeProvider>
          <a
            href="#top"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-brand focus:px-6 focus:py-3 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-micro focus:text-black"
          >
            Skip to content
          </a>
          <SmoothScrollProvider>
            <main>{children}</main>
            <Footer />
          </SmoothScrollProvider>
          <Cursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
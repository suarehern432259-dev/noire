import type { Metadata, Viewport } from 'next';
import { Cormorant, Outfit, DM_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Loader from '@/components/Loader';
import Header from '@/components/Header';
import Cursor from '@/components/Cursor';
import ProgressBar from '@/components/ProgressBar';

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NOIRE — Atelier de Parfum',
  description: 'Niche perfumery house. Five essences, crafted in darkness.',
  applicationName: 'NOIRE',
  creator: 'RUMINŌ',
  openGraph: {
    title: 'NOIRE — Atelier de Parfum',
    description: 'Five essences, crafted in darkness.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0C0B09',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`antialiased ${cormorant.variable} ${outfit.variable} ${dmMono.variable}`}
    >
      <body className="grain">
        <Loader />
        <SmoothScroll />
        <Header />
        <Cursor />
        <ProgressBar />
        {children}
      </body>
    </html>
  );
}

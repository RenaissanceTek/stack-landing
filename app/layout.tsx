import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  metadataBase: new URL('https://stackpeptides.app'),
  title: {
    default: 'Stack | Peptide protocol tracker and community outcomes',
    template: '%s | Stack',
  },
  description:
    'Stack is a peptide protocol tracker. Curated stacks, reconstitution math, and community outcomes for recovery, fat loss, skin, and GH protocols.',
  openGraph: {
    type: 'website',
    siteName: 'Stack',
    title: 'Stack | Peptide protocol tracker and community outcomes',
    description:
      'Curated peptide stacks, reconstitution math done right, and community outcomes.',
    url: 'https://stackpeptides.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stack | Peptide protocol tracker',
    description:
      'Curated peptide stacks, reconstitution math done right, and community outcomes.',
  },
};

export const viewport: Viewport = {
  themeColor: '#080b13',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-ink-950 text-ink-100">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

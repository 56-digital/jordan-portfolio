import type { Metadata } from 'next';

import './globals.css';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Jordan Sowunmi',
  description: 'Jordan Sowunmi is a fractional head of strategy and growth in New York City. He makes brands worth joining.',
  openGraph: {
    type: 'website',
    siteName: 'Jordan Sowunmi',
    title: 'Jordan Sowunmi',
    description: 'Jordan Sowunmi is a fractional head of strategy and growth in New York City. He makes brands worth joining.',
    url: '/',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Jordan Sowunmi. Photo by Narisa Ladak.' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jordan Sowunmi',
    description: 'Jordan Sowunmi is a fractional head of strategy and growth in New York City. He makes brands worth joining.',
    images: ['/og-image.jpg']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/font/AUTHENTIC%20SANS%20PRO%20220106/woff/AUTHENTICSans-60.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

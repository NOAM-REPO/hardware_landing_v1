import type { Metadata } from 'next';
import React from 'react';
import Script from 'next/script';
import './globals.css';

const GTM_ID = 'GTM-P3C7CJX8';

export const metadata: Metadata = {
  metadataBase: new URL('https://raku-hardware.vercel.app'),
  title: {
    default: 'RAKU POS — Hardware Built For Instant Digital Receipts',
    template: '%s | RAKU Hardware',
  },
  description:
    'Bring the speed of RAKU’s instant receipt engine to physical retail. Built-in QR & NFC support, paperless setup, and fleet pricing across Nigeria.',
  keywords: [
    'RAKU',
    'RAKU POS',
    'POS terminal',
    'digital receipts',
    'NFC checkout',
    'QR scanner POS',
    'Nigeria POS hardware',
  ],
  openGraph: {
    title: 'RAKU POS — Hardware Built For Instant Digital Receipts',
    description:
      'Instant digital receipts, QR & NFC checkout, and paperless retail hardware powered by RAKU.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'RAKU',
    images: [
      {
        url: '/images/raku-pos-real.png',
        alt: 'RAKU POS Hardware Terminal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAKU POS — Hardware Built For Instant Digital Receipts',
    description:
      'Instant digital receipts, QR & NFC checkout, and paperless retail hardware powered by RAKU.',
    images: ['/images/raku-pos-real.png'],
  },
  icons: {
    icon: '/images/raku-logo-dark.png',
    shortcut: '/images/raku-logo-dark.png',
    apple: '/images/raku-logo-dark.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#F3EFE6] text-[#1B261C]">
        <Script
          id="gtm-loader"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-data-layer" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
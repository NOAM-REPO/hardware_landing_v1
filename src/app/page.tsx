import type { Metadata } from 'next';
import Image from 'next/image';
import HeroSection from '@/components/sections/HeroSection';
import FeatureTour from '@/components/sections/FeatureTour';
import EcosystemSimulator from '@/components/sections/EcosystemSimulator';
import TechSpecs from '@/components/sections/TechSpecs';
import FleetCalculator from '@/components/sections/FleetCalculator';

export const metadata: Metadata = {
  title: 'RAKU POS — Hardware Built For Instant Digital Receipts',
  description:
    'Bring the speed of RAKU’s instant receipt engine to physical retail. Built-in QR & NFC checkout, paperless setup, technical specs, and fleet pricing.',
  alternates: {
    canonical: 'https://raku-hardware.vercel.app/',
  },
  keywords: [
    'RAKU',
    'RAKU POS',
    'POS hardware',
    'instant digital receipts',
    'NFC checkout',
    'QR scanner POS',
    'fleet deployment',
  ],
  openGraph: {
    title: 'RAKU POS — Hardware Built For Instant Digital Receipts',
    description:
      'Instant digital receipts, QR & NFC checkout, and paperless retail hardware powered by RAKU.',
    url: 'https://raku-hardware.vercel.app/',
    type: 'website',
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
    apple: '/images/raku-logo-dark.png',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F3EFE6]">
      {/* Section 1: Hero — The Unveiling */}
      <HeroSection />

      {/* Section 2: Sticky Scroll — Feature Guided Tour */}
      <FeatureTour />

      {/* Section 3: The Ecosystem — Software & Hardware Sync */}
      <EcosystemSimulator />

      {/* Section 4: Deep Dive & Tech Specs */}
      <TechSpecs />

      {/* Section 5: Fleet Calculator & Lead Capture */}
      <FleetCalculator />

      {/* Site Footer */}
      <footer className="bg-[#1B261C] text-[#D8CBB5] py-12 px-6 lg:px-12 border-t border-[#F3EFE6]/10 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center justify-center sm:justify-start gap-2.5">
              <Image
                src="/images/raku-logo-light.png"
                alt="RAKU Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain shrink-0"
              />
              <span className="text-xl font-bold tracking-tight leading-none text-white">
                RAKU
              </span>
            </div>
            <p className="text-[#D8CBB5]/70">Next-Generation POS Hardware &amp; Instant Receipt Engine.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 font-semibold">
            <a href="#hardware" className="hover:text-white transition-colors">Hardware</a>
            <a href="#feature-tour" className="hover:text-white transition-colors">Guided Tour</a>
            <a href="#ecosystem" className="hover:text-white transition-colors">Ecosystem</a>
            <a href="#specs" className="hover:text-white transition-colors">Specs</a>
            <a href="#fleet" className="hover:text-white transition-colors">Fleet Calculator</a>
          </div>
          <div className="text-[#D8CBB5]/50">
            © 2026 RAKU Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
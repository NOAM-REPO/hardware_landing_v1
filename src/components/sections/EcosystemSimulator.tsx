'use client';

import React from 'react';

export default function EcosystemSimulator() {
  return (
    <section
      id="ecosystem"
      className="relative py-20 sm:py-24 bg-[#F3EFE6] text-[#1B261C] px-6 lg:px-12"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B]">
            Hardware &amp; Phone Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#1B261C]">
            How Instant Digital Receipts Work
          </h2>
          <p className="text-sm sm:text-base text-[#3E4A2B]/90 max-w-2xl mx-auto">
            See how a checkout on the RAKU POS terminal syncs directly to the customer&apos;s phone with a verified digital receipt.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-[#1B261C]/15 bg-[#1B261C] shadow-xl">
          <div className="relative aspect-video w-full bg-black flex items-center justify-center">
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
            >
              <source src="/videos/raku-ecosystem-how-it-works.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
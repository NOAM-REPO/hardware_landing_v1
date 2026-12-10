'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Smartphone, Wifi, QrCode, Printer } from 'lucide-react';

interface FeatureStep {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  badge: string;
  hotspotPosition: { top: string; left: string };
}

const FEATURES: FeatureStep[] = [
  {
    id: 'display',
    title: 'Edge-to-Edge Merchant Display',
    tagline: 'High-Brightness Touch Interface',
    description:
      'Ultra-responsive capacitive glass display designed for outdoor readability, instant touch feedback, and anti-glare operation during peak checkout hours.',
    icon: Smartphone,
    badge: 'Full Touch Screen',
    hotspotPosition: { top: '56%', left: '50%' },
  },
  {
    id: 'nfc',
    title: 'Instant QR & NFC Contactless Zone',
    tagline: 'Sub-Second Tap & Pay',
    description:
      'Integrated multi-band NFC array positioned at the top header for natural card and mobile wallet tapping without obstructing the display.',
    icon: Wifi,
    badge: 'NFC Antenna Plate',
    hotspotPosition: { top: '12%', left: '50%' },
  },
  {
    id: 'scanner',
    title: 'High-Speed Optical Scanner',
    tagline: 'Sub-200ms QR Engine',
    description:
      'Top-mounted wide-angle optical window captures customer QR codes, payment tokens, and transaction actions quickly and reliably.',
    icon: QrCode,
    badge: 'Optical Scanner Window',
    hotspotPosition: { top: '18%', left: '50%' },
  },
  {
    id: 'printer',
    title: 'Thermal Receipt Bay (Hybrid Mode)',
    tagline: 'Paperless Core with Print Backup',
    description:
      'Dual-mode engine designed for pure digital receipt issuance by default, with receipt printing support when physical slips are needed.',
    icon: Printer,
    badge: 'Paperless / Print Mode',
    hotspotPosition: { top: '82%', left: '50%' },
  },
];

export default function FeatureTour() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const currentFeature = FEATURES[activeStep];

  return (
    <section
      id="feature-tour"
      className="relative min-h-screen bg-[#1B261C] text-[#F3EFE6] py-24 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3efe608_1px,transparent_1px),linear-gradient(to_bottom,#f3efe608_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8CBB5] bg-[#3E4A2B]/40 px-4 py-1.5 rounded-full border border-[#D8CBB5]/20">
            Hardware Guided Tour
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#F3EFE6]">
            Engineered For Speed &amp; Precision
          </h2>
          <p className="text-base sm:text-lg text-[#D8CBB5]/80 font-medium">
            Explore every physical component of the RAKU POS terminal engineered to handle high-volume retail transactions effortlessly.
          </p>
        </div>

        {/* Feature Tour 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Feature Cards */}
          <div className="lg:col-span-6 space-y-4">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = activeStep === index;
              return (
                <div
                  key={feature.id}
                  onClick={() => setActiveStep(index)}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#3E4A2B]/35 border-[#D8CBB5]/50 shadow-lg translate-x-2'
                      : 'bg-[#141C15] border-[#F3EFE6]/10 hover:border-[#F3EFE6]/20'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl transition-colors ${
                        isActive ? 'bg-[#D8CBB5] text-[#1B261C]' : 'bg-[#3E4A2B]/40 text-[#D8CBB5]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#D8CBB5]/70 block">
                        {feature.tagline}
                      </span>
                      <h3 className="text-xl font-bold text-[#F3EFE6]">{feature.title}</h3>
                      {isActive && (
                        <p className="text-sm text-[#D8CBB5]/90 pt-2 leading-relaxed">
                          {feature.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Hardware Spotlight Viewport */}
          <div className="lg:col-span-6 relative h-[500px] sm:h-[600px] flex items-center justify-center bg-[#141C15] rounded-3xl border border-[#F3EFE6]/10 p-8 shadow-2xl">
            {/* Terminal Image */}
            <div className="relative w-[300px] sm:w-[380px] h-[460px] sm:h-[520px]">
              <Image
                src="/images/raku-pos-real.png"
                alt="RAKU POS Hardware Component Focus"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-contain"
              />

              {/* Active Hotspot Pulse Marker */}
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 z-20 flex items-center gap-3"
                style={{
                  top: currentFeature.hotspotPosition.top,
                  left: currentFeature.hotspotPosition.left,
                }}
              >
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#D8CBB5] opacity-75" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-[#D8CBB5]" />
                </div>
                <div className="bg-[#FAF7F2] text-[#1B261C] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-xl">
                  {currentFeature.badge}
                </div>
              </div>
            </div>

            {/* Bottom Step Indicator Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {FEATURES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View feature ${i + 1}`}
                  onClick={() => setActiveStep(i)}
                  className={`h-2 rounded-full transition-all ${
                    activeStep === i ? 'w-8 bg-[#D8CBB5]' : 'w-2 bg-[#F3EFE6]/20 hover:bg-[#F3EFE6]/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
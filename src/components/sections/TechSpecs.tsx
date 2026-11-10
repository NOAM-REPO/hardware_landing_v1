'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Monitor, Wifi, BatteryCharging, ShieldCheck, Ruler, Layers } from 'lucide-react';

type SpecCategory = 'display' | 'connectivity' | 'battery' | 'security';

interface SpecDetail {
  label: string;
  value: string;
}

const SPEC_DATA: Record<SpecCategory, { title: string; icon: React.ElementType; details: SpecDetail[] }> = {
  display: {
    title: 'Display & Touch',
    icon: Monitor,
    details: [
      { label: 'Screen Size', value: '6.0-inch HD Capacitive Touchscreen' },
      { label: 'Resolution', value: '1440 × 720 pixels (IPS panel)' },
      { label: 'Brightness', value: '500 nits daylight outdoor visible' },
      { label: 'Protection', value: 'Anti-fingerprint, scratch-resistant glass' },
    ],
  },
  connectivity: {
    title: 'Connectivity & Network',
    icon: Wifi,
    details: [
      { label: 'Cellular', value: 'Dual 4G LTE Micro-SIM slots' },
      { label: 'Wi-Fi Protocol', value: 'Dual-band 2.4GHz / 5GHz 802.11 a/b/g/n/ac' },
      { label: 'Bluetooth', value: 'Bluetooth 5.0 Low Energy (BLE)' },
      { label: 'Positioning', value: 'GPS / GLONASS location engine' },
    ],
  },
  battery: {
    title: 'Battery & Power',
    icon: BatteryCharging,
    details: [
      { label: 'Capacity', value: '5,200 mAh Li-ion rechargeable battery' },
      { label: 'Active Life', value: 'Up to 18 hours continuous operation' },
      { label: 'Standby Time', value: '72+ hours low-power sleep mode' },
      { label: 'Charging Input', value: 'USB Type-C 15W Fast Charge / Dock pins' },
    ],
  },
  security: {
    title: 'Security & Compliance',
    icon: ShieldCheck,
    details: [
      { label: 'Payment Certification', value: 'PCI PTS 6.x Approved' },
      { label: 'Contactless EMV', value: 'EMV L1 & L2, Visa PayWave, Mastercard PayPass' },
      { label: 'Encryption Engine', value: 'Hardware HSM with DUKPT key management' },
      { label: 'OS Security', value: 'Tamper-proof encrypted bootloader' },
    ],
  },
};

export default function TechSpecs() {
  const [activeTab, setActiveTab] = useState<SpecCategory>('display');
  const [showDimensions, setShowDimensions] = useState<boolean>(false);
  const [explodedView, setExplodedView] = useState<boolean>(false);

  const currentCategory = SPEC_DATA[activeTab];

  return (
    <section id="specs" className="relative min-h-screen bg-[#1B261C] text-[#F3EFE6] py-24 px-6 lg:px-12 overflow-hidden flex flex-col justify-center">
      {/* Background Vector Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3efe608_1px,transparent_1px),linear-gradient(to_bottom,#f3efe608_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8CBB5] bg-[#3E4A2B]/40 px-4 py-1.5 rounded-full border border-[#D8CBB5]/20">
            Hardware Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#F3EFE6]">
            Technical Specifications
          </h2>
          <p className="text-base sm:text-lg text-[#D8CBB5]/80 font-medium">
            Industrial-grade componentry optimized for continuous high-speed merchant throughput.
          </p>
        </div>

        {/* Spec Content 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Hardware Viewport + CAD Overlay Toggles */}
          <div className="lg:col-span-6 flex flex-col items-center space-y-6">
            <div className="relative w-full h-[450px] sm:h-[520px] bg-[#141C15] rounded-3xl border border-[#F3EFE6]/10 p-8 flex items-center justify-center overflow-hidden shadow-2xl">
              
              {/* Hardware Graphic Asset */}
              <div
                className={`relative w-[280px] sm:w-[340px] h-[400px] sm:h-[460px] transition-all duration-500 transform ${
                  explodedView ? 'scale-105 rotate-3' : 'scale-100'
                }`}
              >
                <Image
                  src={explodedView ? '/images/raku-pos-black.png' : '/images/raku-pos-olive.png'}
                  alt="RAKU POS Spec Model View"
                  fill
                  priority
                  className="object-contain"
                />

                {/* Dimension Line Markers Overlay */}
                {showDimensions && (
                  <div className="absolute inset-0 border-2 border-dashed border-[#D8CBB5]/40 rounded-2xl pointer-events-none animate-fade-in flex flex-col justify-between p-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[#D8CBB5] bg-[#1B261C]/90 px-2 py-0.5 rounded border border-[#D8CBB5]/30">
                      <span>W: 80 mm</span>
                      <span>H: 210 mm</span>
                    </div>
                    <div className="text-center text-[10px] font-mono text-[#D8CBB5] bg-[#1B261C]/90 px-2 py-0.5 rounded border border-[#D8CBB5]/30 mx-auto">
                      Depth: 45 mm | Weight: 420g
                    </div>
                  </div>
                )}
              </div>

              {/* View Overlay Indicators */}
              <div className="absolute top-4 left-4 flex gap-2 z-20">
                {explodedView && (
                  <span className="bg-[#3E4A2B] text-[#F3EFE6] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Internal Component Mode
                  </span>
                )}
                {showDimensions && (
                  <span className="bg-[#D8CBB5] text-[#1B261C] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    CAD Line Overlay
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Toggle Pill Bar */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setShowDimensions(!showDimensions)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                  showDimensions
                    ? 'bg-[#D8CBB5] text-[#1B261C] border-[#D8CBB5]'
                    : 'bg-[#141C15] text-[#D8CBB5] border-[#F3EFE6]/10 hover:border-[#F3EFE6]/30'
                }`}
              >
                <Ruler className="w-4 h-4" />
                {showDimensions ? 'Hide Dimensions' : 'Show CAD Dimensions'}
              </button>

              <button
                onClick={() => setExplodedView(!explodedView)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                  explodedView
                    ? 'bg-[#3E4A2B] text-[#F3EFE6] border-[#3E4A2B]'
                    : 'bg-[#141C15] text-[#D8CBB5] border-[#F3EFE6]/10 hover:border-[#F3EFE6]/30'
                }`}
              >
                <Layers className="w-4 h-4" />
                {explodedView ? 'Standard View' : 'Exploded Hardware View'}
              </button>
            </div>
          </div>

          {/* Right Column: Tabbed Specification Matrix */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Category Tab Selection Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#141C15] p-1.5 rounded-2xl border border-[#F3EFE6]/10">
              {(Object.keys(SPEC_DATA) as SpecCategory[]).map((key) => {
                const TabIcon = SPEC_DATA[key].icon;
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#3E4A2B] text-[#F3EFE6] shadow-md'
                        : 'text-[#D8CBB5]/60 hover:text-[#D8CBB5] hover:bg-[#F3EFE6]/5'
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    <span className="capitalize">{key}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Spec Matrix Card */}
            <div className="bg-[#141C15] p-8 rounded-3xl border border-[#F3EFE6]/10 space-y-6 shadow-xl">
              <div className="flex items-center gap-3 border-b border-[#F3EFE6]/10 pb-4">
                <div className="p-3 bg-[#3E4A2B]/40 rounded-xl text-[#D8CBB5]">
                  <currentCategory.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#F3EFE6]">{currentCategory.title}</h3>
                  <span className="text-xs text-[#D8CBB5]/70">RAKU POS Component Breakdown</span>
                </div>
              </div>

              {/* Detail Items List */}
              <div className="space-y-4">
                {currentCategory.details.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-[#F3EFE6]/5 text-sm">
                    <span className="text-[#D8CBB5]/70 font-medium">{item.label}</span>
                    <span className="font-bold text-[#F3EFE6] text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
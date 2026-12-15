'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SPEC_DATA, TECH_SPECS_COPY, type SpecCategory } from '@/data/specs';

export default function TechSpecs() {
  const [activeTab, setActiveTab] = useState<SpecCategory>('display');

  const currentCategory = SPEC_DATA[activeTab] ?? SPEC_DATA.display;
  const ActiveIcon = currentCategory.icon;

  return (
    <section
      id="specs"
      className="relative min-h-screen bg-[#1B261C] text-[#F3EFE6] py-24 px-6 lg:px-12 overflow-hidden flex flex-col justify-center"
    >
      {/* Background Vector Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3efe608_1px,transparent_1px),linear-gradient(to_bottom,#f3efe608_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#F3EFE6]">
            {TECH_SPECS_COPY.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#D8CBB5]/80 font-medium">
            {TECH_SPECS_COPY.subheading}
          </p>
        </div>

        {/* Spec Content 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hardware Viewport */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full aspect-square max-w-md rounded-3xl bg-[#141C15] border border-white/10 p-8 flex items-center justify-center shadow-2xl overflow-hidden">
              <div className="relative w-full h-full">
                <Image
                  src="/images/raku-pos-real-v3.png"
                  alt="RAKU POS Spec Model View"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Specification Matrix */}
          <div className="lg:col-span-7 space-y-6">
            {/* Category Tab Selection Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#141C15] p-1.5 rounded-2xl border border-[#F3EFE6]/10">
              {(Object.keys(SPEC_DATA) as SpecCategory[]).map((key) => {
                const TabIcon = SPEC_DATA[key].icon;
                const isActive = activeTab === key;
                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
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
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#F3EFE6]">{currentCategory.title}</h3>
                  <span className="text-xs text-[#D8CBB5]/70">{currentCategory.subtitle}</span>
                </div>
              </div>

              {/* Detail Items List */}
              <div className="space-y-4">
                {currentCategory.details.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-2 border-b border-[#F3EFE6]/5 text-sm"
                  >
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
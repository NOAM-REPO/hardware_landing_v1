'use client';

import React, { useState } from 'react';
import { POSTerminal, HardwareFinish, TerminalViewpoint } from '@/components/canvas/POSTerminal';
import { Play, X, CheckCircle2 } from 'lucide-react';

export default function HeroSection() {
  const [finish, setFinish] = useState<HardwareFinish>('olive');
  const [viewpoint, setViewpoint] = useState<TerminalViewpoint>('perspective');
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  const [isDemoSubmitted, setIsDemoSubmitted] = useState<boolean>(false);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDemoSubmitted(true);
    setTimeout(() => {
      setIsDemoSubmitted(false);
      setIsDemoModalOpen(false);
    }, 2500);
  };

  return (
    <section className="relative min-h-screen bg-[#F3EFE6] text-[#1B261C] overflow-hidden flex flex-col justify-between">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b261c0c_1px,transparent_1px),linear-gradient(to_bottom,#1b261c0c_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />

      {/* Top Navigation */}
      <header className="relative z-20 max-w-7xl w-full mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
        <div className="text-3xl font-black tracking-tight text-[#1B261C]">
          RAKU
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#3E4A2B]">
          <a href="#hardware" className="hover:text-[#1B261C] transition-colors">Hardware</a>
          <a href="#feature-tour" className="hover:text-[#1B261C] transition-colors">Specs</a>
          <a href="#ecosystem" className="hover:text-[#1B261C] transition-colors">Ecosystem</a>
          <a href="#fleet" className="hover:text-[#1B261C] transition-colors">Resources ▾</a>
        </nav>
        
        {/* Functional Request Demo Unit Button */}
        <button
          onClick={() => setIsDemoModalOpen(true)}
          className="bg-[#1B261C] text-[#F3EFE6] px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#3E4A2B] transition-all shadow-sm"
        >
          Request Demo Unit
        </button>
      </header>

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-6">
        
        {/* Left Column: Messaging & Actions */}
        <div className="lg:col-span-5 space-y-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight uppercase text-[#1B261C]">
            Hardware Built For Instant Digital Receipts
          </h1>
          
          <p className="text-lg text-[#3E4A2B]/90 font-medium leading-relaxed max-w-lg">
            Bring the speed of RAKU’s instant receipt engine to physical retail. Built-in QR scanner, NFC, and paperless setup.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="bg-[#1B261C] text-[#F3EFE6] px-8 py-4 rounded-full font-bold shadow-md hover:bg-[#3E4A2B] transition-all transform hover:-translate-y-0.5"
            >
              Pre-Order Unit
            </button>
            
            {/* Watch Film Trigger Button */}
            <button
              onClick={() => setIsVideoOpen(true)}
              className="border-2 border-[#1B261C] text-[#1B261C] px-8 py-4 rounded-full font-bold hover:bg-[#1B261C]/5 transition-all flex items-center gap-2 group"
            >
              <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
              Watch Film
            </button>
          </div>
        </div>

        {/* Right Column: 3D Terminal & Precision Callout Hotspots */}
        <div className="lg:col-span-7 relative h-[560px] sm:h-[660px] w-full flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Interactive 3D Terminal Image */}
            <POSTerminal finish={finish} viewpoint={viewpoint} />

            {/* CALLOUT 1: NFC TAP ZONE (Top Header Placement) */}
            <div className="absolute top-[18%] right-[42%] hidden sm:flex items-center gap-3 z-20 pointer-events-none">
              <span className="bg-[#FAF7F2] border border-[#1B261C]/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1B261C] shadow-md">
                NFC Tap Zone
              </span>
              <div className="w-14 h-[1px] bg-[#1B261C]/50 relative">
                <div className="absolute right-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#1B261C]" />
              </div>
            </div>

            {/* CALLOUT 2: PAPERLESS BAY (Right Upper Side Alignment) */}
            <div className="absolute top-[32%] right-[4%] hidden sm:flex items-center gap-3 z-20 pointer-events-none">
              <div className="w-14 h-[1px] bg-[#1B261C]/50 relative">
                <div className="absolute left-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#1B261C]" />
              </div>
              <span className="bg-[#FAF7F2] border border-[#1B261C]/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1B261C] shadow-md">
                Paperless Bay
              </span>
            </div>

            {/* CALLOUT 3: OPTICAL SCANNER (Bottom Base Alignment) */}
            <div className="absolute bottom-[36%] left-[4%] hidden sm:flex items-center gap-3 z-20 pointer-events-none">
              <span className="bg-[#FAF7F2] border border-[#1B261C]/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1B261C] shadow-md">
                Optical Scanner
              </span>
              <div className="w-14 h-[1px] bg-[#1B261C]/50 relative">
                <div className="absolute right-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#1B261C]" />
              </div>
            </div>

            {/* Drag to Rotate Indicator Arc */}
            <div className="absolute bottom-[6%] right-[42%] hidden sm:flex flex-col items-center z-20 pointer-events-none">
              <div className="text-[11px] font-black uppercase tracking-widest text-[#1B261C]/80 rotate-[-12deg] mb-1">
                Drag to Rotate 3D
              </div>
              <svg className="w-28 h-10 text-[#1B261C]/60" fill="none" stroke="currentColor" viewBox="0 0 100 30">
                <path d="M10,5 Q50,30 90,5" strokeWidth="2" strokeDasharray="4 4" fill="none" />
                <path d="M84,12 L92,4 L82,2" strokeWidth="2" fill="none" />
              </svg>
            </div>

            {/* Bottom-Right Floating UI Dock Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-3 z-30">
              
              {/* Material Finish Switcher Card */}
              <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#1B261C]/15 shadow-md flex items-center justify-between gap-6 min-w-[240px]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E4A2B] block">
                    Material Switcher
                  </span>
                  <span className="text-xs font-bold text-[#1B261C] capitalize">
                    {finish === 'olive' ? 'Matte Olive' : finish === 'sand' ? 'Cosmic Sand' : 'Obsidian Black'}
                  </span>
                </div>
                <div className="flex gap-1.5 bg-[#1B261C]/5 p-1 rounded-xl">
                  {(['olive', 'sand', 'obsidian'] as const).map((item) => (
                    <button
                      key={item}
                      onClick={() => setFinish(item)}
                      className={`w-5 h-5 rounded-full transition-all ${
                        item === 'olive' ? 'bg-[#3E4A2B]' : item === 'sand' ? 'bg-[#D8CBB5]' : 'bg-[#1C1D1A]'
                      } ${finish === item ? 'ring-2 ring-offset-1 ring-[#1B261C] scale-110' : 'opacity-60 hover:opacity-100'}`}
                      title={item}
                    />
                  ))}
                </div>
              </div>

              {/* Viewpoint Selector Card */}
              <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-[#1B261C]/15 shadow-md space-y-2 min-w-[240px]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E4A2B] block">
                  Interactive 3D Viewpoint
                </span>
                <div className="flex gap-1 bg-[#1B261C]/5 p-1 rounded-xl">
                  {(['front', 'perspective', 'internals'] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setViewpoint(v)}
                      className={`flex-1 py-1 px-2 text-[11px] font-bold rounded-lg capitalize transition-all ${
                        viewpoint === v
                          ? 'bg-[#1B261C] text-[#F3EFE6] shadow-sm'
                          : 'text-[#1B261C] hover:bg-[#1B261C]/10'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Demo Request Modal Overlay */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#FAF7F2] text-[#1B261C] p-8 sm:p-10 rounded-3xl border border-[#1B261C]/20 max-w-lg w-full shadow-2xl relative space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setIsDemoModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1B261C]/5 hover:bg-[#1B261C]/10 text-[#1B261C] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {isDemoSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#3E4A2B] text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase text-[#1B261C]">Demo Unit Requested!</h3>
                <p className="text-sm font-medium text-[#3E4A2B]">
                  Thank you! Our hardware logistics team will ship your RAKU demo terminal to your address within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B]">
                    Priority Merchant Access
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#1B261C]">
                    Request Free Demo Unit
                  </h3>
                  <p className="text-xs text-[#3E4A2B]/80 font-medium">
                    Experience RAKU&apos;s instant receipt engine firsthand with a fully configured test device.
                  </p>
                </div>

                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Bull"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Business / Store Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Retail"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Johnbull@business.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Delivery Address (Nigeria)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Street address, City, State"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1B261C] text-[#F3EFE6] py-3.5 rounded-full font-bold text-sm shadow-md hover:bg-[#3E4A2B] transition-all pt-3"
                  >
                    Confirm Demo Unit Request
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      )}

      {/* Product Showcase Video Modal Lightbox */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#1B261C] rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
            
            {/* Modal Header Bar */}
            <div className="flex justify-between items-center px-6 py-4 bg-[#141C15] border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D8CBB5]">
                RAKU POS Hardware — Product Film
              </span>
              <button
                onClick={() => setIsVideoOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <video
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/videos/raku-pos-film.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
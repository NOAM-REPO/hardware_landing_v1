'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { RefreshCw, CheckCircle2, ArrowRight, Smartphone, ShieldCheck, Zap } from 'lucide-react';

export default function EcosystemSimulator() {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);

  const handleSimulatePayment = () => {
    if (status === 'processing') return;
    
    setStatus('processing');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  const handleReset = () => {
    setStatus('idle');
  };

  return (
    <section id="ecosystem" className="relative min-h-screen bg-[#F3EFE6] text-[#1B261C] py-24 px-6 lg:px-12 overflow-hidden flex flex-col justify-center">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b261c0a_1px,transparent_1px),linear-gradient(to_bottom,#1b261c0a_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B] bg-[#3E4A2B]/10 px-4 py-1.5 rounded-full border border-[#3E4A2B]/20">
            Real-Time Synchronization
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#1B261C]">
            Hardware & Phone Ecosystem
          </h2>
          <p className="text-base sm:text-lg text-[#3E4A2B]/90 font-medium">
            Test RAKU's zero-latency receipt transfer. Trigger a payment on the hardware terminal and watch the customer phone receive the verified receipt instantly.
          </p>
        </div>

        {/* Amount Selector & Trigger Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#FAF7F2] p-4 rounded-2xl border border-[#1B261C]/15 max-w-xl mx-auto shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3E4A2B]">Amount:</span>
            {[1500, 2500, 5000].map((amt) => (
              <button
                key={amt}
                onClick={() => setSelectedAmount(amt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedAmount === amt
                    ? 'bg-[#1B261C] text-[#F3EFE6]'
                    : 'bg-[#1B261C]/5 text-[#1B261C] hover:bg-[#1B261C]/10'
                }`}
              >
                ₦{amt.toLocaleString()}
              </button>
            ))}
          </div>

          <div className="h-6 w-[1px] bg-[#1B261C]/15 hidden sm:block" />

          <button
            onClick={status === 'success' ? handleReset : handleSimulatePayment}
            disabled={status === 'processing'}
            className="w-full sm:w-auto bg-[#3E4A2B] text-[#F3EFE6] px-6 py-2.5 rounded-xl font-bold text-sm shadow-md hover:bg-[#1B261C] transition-all flex items-center justify-center gap-2"
          >
            {status === 'processing' ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : status === 'success' ? (
              <>
                <RefreshCw className="w-4 h-4" />
                Reset Simulator
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 fill-current" />
                Simulate ₦{selectedAmount.toLocaleString()} Payment
              </>
            )}
          </button>
        </div>

        {/* Split-Screen Interactive Device Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF7F2]/60 rounded-3xl border border-[#1B261C]/15 p-8 lg:p-12 shadow-inner">
          
          {/* Left Column: POS Terminal Screen Simulation */}
          <div className="lg:col-span-6 flex flex-col items-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B]">
              Physical Hardware Display
            </span>
            
            <div className="relative w-[300px] h-[480px] bg-[#1B261C] rounded-3xl p-4 shadow-2xl border-4 border-[#3E4A2B]/40 flex flex-col justify-between text-white">
              
              {/* Terminal Header */}
              <div className="flex justify-between items-center text-[10px] font-bold text-[#D8CBB5] border-b border-white/10 pb-2">
                <span>RAKU POS v2.4</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  ONLINE
                </span>
              </div>

              {/* Dynamic State Screen Content */}
              {status === 'idle' && (
                <div className="text-center space-y-4 my-auto px-4">
                  <div className="w-16 h-16 rounded-full bg-[#3E4A2B]/30 border border-[#D8CBB5]/20 flex items-center justify-center mx-auto text-[#D8CBB5]">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-black uppercase tracking-wide text-[#F3EFE6]">Ready for Payment</h4>
                  <p className="text-xs text-[#D8CBB5]/70">Tap card, scan customer QR, or press simulate button above.</p>
                </div>
              )}

              {status === 'processing' && (
                <div className="text-center space-y-4 my-auto">
                  <RefreshCw className="w-12 h-12 text-[#D8CBB5] animate-spin mx-auto" />
                  <h4 className="text-lg font-bold text-[#F3EFE6]">Processing NFC / QR...</h4>
                  <span className="text-xs text-[#D8CBB5]/60">Authenticating with RAKU Receipt Engine</span>
                </div>
              )}

              {status === 'success' && (
                <div className="text-center space-y-3 my-auto animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-green-500 text-[#1B261C] flex items-center justify-center mx-auto font-black text-xl">
                    ✓
                  </div>
                  <h4 className="text-lg font-black tracking-tight text-white uppercase">Payment Success</h4>
                  <div className="bg-[#3E4A2B] px-3 py-1 rounded-full text-[11px] font-bold inline-block text-[#D8CBB5]">
                    ✓ VERIFIED RECEIPT ISSUED
                  </div>

                  {/* Generated QR Screen Graphic */}
                  <div className="bg-white p-3 rounded-xl w-36 h-36 mx-auto flex items-center justify-center shadow-lg my-2">
                    <div className="w-full h-full bg-[#1B261C] rounded relative flex items-center justify-center p-2">
                      <div className="grid grid-cols-4 gap-1 w-full h-full">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div key={i} className={`rounded-sm ${i % 2 === 0 ? 'bg-white' : 'bg-[#3E4A2B]'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Terminal Footer */}
              <div className="bg-[#3E4A2B] text-center py-2.5 rounded-xl font-bold text-xs text-[#F3EFE6]">
                {status === 'success' ? 'Receipt Sync Complete' : `Total: ₦${selectedAmount.toLocaleString()}`}
              </div>
            </div>
          </div>

          {/* Sync Connection Arrow Indicator */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <div className={`p-3 rounded-full transition-all ${status === 'success' ? 'bg-[#3E4A2B] text-[#F3EFE6] scale-110' : 'bg-[#1B261C]/10 text-[#1B261C]/40'}`}>
              <ArrowRight className="w-6 h-6" />
            </div>
          </div>

          {/* Right Column: Mobile Device Digital Receipt Screen */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B] flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" /> Customer Mobile Viewport
            </span>

            <div className="relative w-[280px] h-[480px] bg-white rounded-[36px] shadow-2xl border-4 border-[#1B261C] p-4 flex flex-col justify-between overflow-hidden">
              
              {/* Phone Notch */}
              <div className="w-28 h-4 bg-[#1B261C] rounded-b-xl mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-20" />

              {status !== 'success' ? (
                <div className="text-center my-auto space-y-3 px-4">
                  <Smartphone className="w-10 h-10 text-[#1B261C]/30 mx-auto" />
                  <p className="text-xs font-semibold text-[#1B261C]/50">
                    Awaiting instant receipt from RAKU terminal...
                  </p>
                </div>
              ) : (
                <div className="space-y-4 pt-6 animate-slide-up text-[#1B261C]">
                  
                  {/* Digital Receipt Header */}
                  <div className="flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#1B261C] text-[#F3EFE6] font-black text-xs flex items-center justify-center">
                        R
                      </div>
                      <span className="font-bold text-xs">RAKU Merchant</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase bg-green-100 text-green-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                  </div>

                  {/* Receipt Breakdown Card */}
                  <div className="bg-[#FAF7F2] p-3 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>Retail Purchase</span>
                      <span>₦{selectedAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#3E4A2B]/80">
                      <span>Date & Time</span>
                      <span>Just now</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#3E4A2B]/80">
                      <span>Terminal ID</span>
                      <span>#RK-9082</span>
                    </div>
                  </div>

                  {/* Green Hash Verification Confirmation */}
                  <div className="border border-dashed border-[#3E4A2B]/30 p-3 rounded-xl text-center space-y-1">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E4A2B] block">
                      Cryptographic Hash
                    </span>
                    <span className="text-[9px] font-mono text-[#1B261C]/70 block truncate">
                      0x8f2a...9b41c0e
                    </span>
                  </div>

                  <button className="w-full bg-[#1B261C] text-[#F3EFE6] py-2 rounded-xl text-xs font-bold hover:bg-[#3E4A2B] transition-colors">
                    Save to RAKU Wallet
                  </button>
                </div>
              )}

              <div className="text-[9px] text-center text-[#1B261C]/40 font-bold uppercase tracking-wider">
                Instant Receipt Protocol
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
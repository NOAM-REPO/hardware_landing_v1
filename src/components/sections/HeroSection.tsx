'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { POSTerminal } from '@/components/canvas/POSTerminal';
import { Play, X, CheckCircle2 } from 'lucide-react';

export default function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDemoSubmitted, setIsDemoSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const [fullName, setFullName] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  const [industry, setIndustry] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    const parsedQty = Math.min(20, Math.max(1, Number(quantity) || 1));

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          businessName,
          industry,
          quantity: parsedQty,
          email,
          phone,
          address,
          source: 'Hero Section',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit your unit request.');
      }

      setIsDemoSubmitted(true);
      setTimeout(() => {
        setIsDemoSubmitted(false);
        setIsDemoModalOpen(false);
        setFullName('');
        setBusinessName('');
        setIndustry('');
        setQuantity('');
        setEmail('');
        setPhone('');
        setAddress('');
      }, 2500);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#F3EFE6] text-[#1B261C] overflow-hidden flex flex-col justify-between">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b261c0c_1px,transparent_1px),linear-gradient(to_bottom,#1b261c0c_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />

      {/* Top Navigation */}
      <header className="relative z-20 max-w-7xl w-full mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
        <a href="#" className="inline-flex items-center gap-2.5">
          <Image
            src="/images/raku-logo-dark.png"
            alt="RAKU Logo"
            width={36}
            height={36}
            priority
            className="w-9 h-9 object-contain shrink-0"
          />
          <span className="text-xl font-bold tracking-tight leading-none text-[#1B261C]">
            RAKU
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#3E4A2B]">
          <a href="#hardware" className="hover:text-[#1B261C] transition-colors">Hardware</a>
          <a href="#feature-tour" className="hover:text-[#1B261C] transition-colors">Specs</a>
          <a href="#ecosystem" className="hover:text-[#1B261C] transition-colors">Ecosystem</a>
          <a href="#fleet" className="hover:text-[#1B261C] transition-colors">Resources ▾</a>
        </nav>

        <button
          type="button"
          onClick={() => {
            setErrorMessage('');
            setIsDemoModalOpen(true);
          }}
          className="bg-[#1B261C] text-[#F3EFE6] px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#3E4A2B] transition-all shadow-sm"
        >
          Request Unit
        </button>
      </header>

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-6">

        {/* Left Column: Messaging & Actions */}
        <div className="lg:col-span-5 space-y-8">
          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black leading-[1.08] tracking-tight uppercase text-[#1B261C]">
            Hardware Built For Instant Digital Receipts
          </h1>

          <p className="text-lg text-[#3E4A2B]/90 font-medium leading-relaxed max-w-lg">
            Bring the speed of RAKU’s instant receipt engine to physical retail. Built-in QR scanner, NFC, and paperless setup.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                setErrorMessage('');
                setIsDemoModalOpen(true);
              }}
              className="bg-[#1B261C] text-[#F3EFE6] px-8 py-4 rounded-full font-bold shadow-md hover:bg-[#3E4A2B] transition-all transform hover:-translate-y-0.5"
            >
              Order Unit
            </button>

            {/* Watch Film Trigger Button */}
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="border-2 border-[#1B261C] text-[#1B261C] px-8 py-4 rounded-full font-bold hover:bg-[#1B261C]/5 transition-all flex items-center gap-2 group"
            >
              <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
              See Product
            </button>
          </div>
        </div>

        {/* Right Column: Terminal & Precision Callout Hotspots */}
        <div className="lg:col-span-7 relative h-[560px] sm:h-[660px] w-full flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">

            {/* Terminal Hardware Display */}
            <POSTerminal />

            {/* CALLOUT 1: NFC TAP ZONE */}
            <div className="absolute top-[17%] right-[52%] hidden sm:flex items-center gap-3 z-20 pointer-events-none">
              <span className="bg-[#FAF7F2] border border-[#1B261C]/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1B261C] shadow-md">
                NFC Tap Zone
              </span>
              <div className="w-14 h-[1px] bg-[#1B261C]/50 relative">
                <div className="absolute right-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#1B261C]" />
              </div>
            </div>

            {/* CALLOUT 2: PAPERLESS BAY */}
            <div className="absolute top-[52%] right-[5%] hidden sm:flex items-center gap-3 z-20 pointer-events-none">
              <div className="w-14 h-[1px] bg-[#1B261C]/50 relative">
                <div className="absolute left-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#1B261C]" />
              </div>
              <span className="bg-[#FAF7F2] border border-[#1B261C]/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1B261C] shadow-md">
                Paperless Bay
              </span>
            </div>

            {/* CALLOUT 3: OPTICAL SCANNER */}
            <div className="absolute bottom-[36%] left-[6%] hidden sm:flex items-center gap-3 z-20 pointer-events-none">
              <span className="bg-[#FAF7F2] border border-[#1B261C]/20 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1B261C] shadow-md">
                Optical Scanner
              </span>
              <div className="w-14 h-[1px] bg-[#1B261C]/50 relative">
                <div className="absolute right-0 -top-1 w-2.5 h-2.5 rounded-full bg-[#1B261C]" />
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Request Modal Overlay */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#FAF7F2] text-[#1B261C] p-8 sm:p-10 rounded-3xl border border-[#1B261C]/20 max-w-lg w-full shadow-2xl relative space-y-6 max-h-[92vh] overflow-y-auto">

            <button
              type="button"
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
                <h3 className="text-2xl font-black uppercase text-[#1B261C]">Unit Requested!</h3>
                <p className="text-sm font-medium text-[#3E4A2B]">
                  Thank you! Our hardware logistics team will reach out to you about the RAKU terminal and deliver it to your address within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B]">
                    Priority Merchant Access
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#1B261C]">
                    Request Unit
                  </h3>
                  <p className="text-xs text-[#3E4A2B]/80 font-medium">
                    Experience RAKU&apos;s instant receipt engine firsthand with a fully configured test device.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Business Name
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Apex Retail"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="industry-select" className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                        Industry
                      </label>
                      <select
                        id="industry-select"
                        required
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                      >
                        <option value="" disabled>
                          Select industry
                        </option>
                        <option value="Banking and finance">Banking and finance</option>
                        <option value="Fintech">Fintech</option>
                        <option value="Retail">Retail</option>
                        <option value="Hospitality">Hospitality</option>
                        <option value="Food and beverage">Food and beverage</option>
                        <option value="Agriculture">Agriculture</option>
                        <option value="Agents">Agents</option>
                        <option value="Personal Business">Personal Business</option>
                        <option value="Others">Others</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="quantity-input" className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                        Quantity
                      </label>
                      <input
                        id="quantity-input"
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="1-20"
                        className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="samuel@business.com"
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Address (Nigeria)
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address, City, State"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1B261C] text-[#F3EFE6] py-3.5 rounded-full font-bold text-sm shadow-md hover:bg-[#3E4A2B] transition-all pt-3 disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Confirm Unit Request'}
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
          <div className="relative w-full max-w-sm bg-[#1B261C] rounded-3xl overflow-hidden border border-white/20 shadow-2xl flex flex-col max-h-[88vh]">

            <div className="flex justify-between items-center px-5 py-3.5 bg-[#141C15] border-b border-white/10 shrink-0">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D8CBB5]">
                RAKU POS Hardware — Product Film
              </span>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Portrait Video Player Container */}
            <div className="relative aspect-[9/16] w-full max-h-[75vh] bg-black flex items-center justify-center overflow-hidden">
              <video
                key="/videos/raku-pos-demo-v2.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              >
                <source src="/videos/raku-pos-demo-v2.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
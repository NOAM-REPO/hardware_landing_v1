'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, CheckCircle2, X, ChevronRight, ShieldCheck, Truck } from 'lucide-react';

interface AccessoryOption {
  id: string;
  name: string;
  pricePerUnit: number;
  description: string;
}

const ACCESSORIES: AccessoryOption[] = [
  {
    id: 'dock',
    name: 'Smart Charging Cradle Dock',
    pricePerUnit: 25000,
    description: 'High-speed desktop charging base with USB-A hub expansion',
  },
  {
    id: 'bumper',
    name: 'Heavy-Duty Silicone Bumper',
    pricePerUnit: 10000,
    description: 'Drop-tested shockproof protective case for high-traffic environments',
  },
  {
    id: 'sim',
    name: 'Multi-Network 4G SIM Pack',
    pricePerUnit: 15000,
    description: 'Pre-activated multi-carrier fallback data SIM for guaranteed uptime',
  },
];

export default function FleetCalculator() {
  const [quantity, setQuantity] = useState<number>(5);
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>(['dock']);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Base hardware price per unit in Naira
  const BASE_PRICE = 180000;

  // Tier discount calculation logic
  const getDiscountRate = (qty: number): number => {
    if (qty >= 50) return 0.20; // 20% off
    if (qty >= 20) return 0.15; // 15% off
    if (qty >= 5) return 0.10;  // 10% off
    return 0; // 0% off for 1-4 units
  };

  const discountRate = getDiscountRate(quantity);
  const baseSubtotal = quantity * BASE_PRICE;
  const discountSavings = baseSubtotal * discountRate;
  const hardwareTotal = baseSubtotal - discountSavings;

  const accessoriesTotal = selectedAccessories.reduce((sum, accId) => {
    const acc = ACCESSORIES.find((a) => a.id === accId);
    return sum + (acc ? acc.pricePerUnit * quantity : 0);
  }, 0);

  const grandTotal = hardwareTotal + accessoriesTotal;

  const toggleAccessory = (id: string) => {
    setSelectedAccessories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
    }, 2500);
  };

  return (
    <section id="fleet" className="relative min-h-screen bg-[#F3EFE6] text-[#1B261C] py-24 px-6 lg:px-12 overflow-hidden flex flex-col justify-center">
      {/* Background Architectural Vector Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b261c0a_1px,transparent_1px),linear-gradient(to_bottom,#1b261c0a_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B] bg-[#3E4A2B]/10 px-4 py-1.5 rounded-full border border-[#3E4A2B]/20">
            Fleet Deployment & Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#1B261C]">
            Scale Your Business Fleet
          </h2>
          <p className="text-base sm:text-lg text-[#3E4A2B]/90 font-medium">
            Customize unit quantities, select essential accessories, and instantly calculate tier volume discounts for your operations.
          </p>
        </div>

        {/* Fleet Calculator 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Volume Slider & Accessory Checkboxes */}
          <div className="lg:col-span-7 bg-[#FAF7F2] p-8 lg:p-10 rounded-3xl border border-[#1B261C]/15 shadow-sm space-y-8">
            
            {/* Terminal Quantity Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <label className="text-base font-bold text-[#1B261C] uppercase tracking-wide">
                  Terminal Quantity
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-black text-[#1B261C]">{quantity}</span>
                  <span className="text-xs font-bold text-[#3E4A2B] uppercase">Units</span>
                </div>
              </div>

              <input
                type="range"
                min="1"
                max="100"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full h-3 bg-[#1B261C]/10 rounded-lg appearance-none cursor-pointer accent-[#3E4A2B]"
              />

              <div className="flex justify-between text-xs font-bold text-[#3E4A2B]/70">
                <span>1 Unit (Standard)</span>
                <span>5+ Units (10% Off)</span>
                <span>20+ Units (15% Off)</span>
                <span>50+ Units (20% Off)</span>
              </div>
            </div>

            {/* Accessory Selector Toggles */}
            <div className="space-y-4 pt-4 border-t border-[#1B261C]/10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#3E4A2B]">
                Hardware Accessories & Add-ons
              </h3>

              <div className="space-y-3">
                {ACCESSORIES.map((acc) => {
                  const isChecked = selectedAccessories.includes(acc.id);
                  return (
                    <div
                      key={acc.id}
                      onClick={() => toggleAccessory(acc.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isChecked
                          ? 'bg-[#3E4A2B]/10 border-[#3E4A2B] shadow-sm'
                          : 'bg-white border-[#1B261C]/10 hover:border-[#1B261C]/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                            isChecked ? 'bg-[#3E4A2B] text-white' : 'border-2 border-[#1B261C]/30'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-4 h-4" />}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#1B261C]">{acc.name}</h4>
                          <p className="text-xs text-[#3E4A2B]/80">{acc.description}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#1B261C] whitespace-nowrap">
                        +₦{acc.pricePerUnit.toLocaleString()} / unit
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Included Guarantees */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1B261C]/10 text-xs font-semibold text-[#3E4A2B]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3E4A2B]" /> 2-Year Hardware Warranty
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#3E4A2B]" /> Nationwide Express Shipping
              </div>
            </div>

          </div>

          {/* Right Column: Pricing Summary Card & Pre-Order Button */}
          <div className="lg:col-span-5 bg-[#1B261C] text-[#F3EFE6] p-8 lg:p-10 rounded-3xl border border-[#1B261C] shadow-2xl space-y-8">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-black uppercase tracking-wider text-[#F3EFE6]">
                Order Summary
              </h3>
              <span className="text-xs font-bold bg-[#3E4A2B] text-[#D8CBB5] px-3 py-1 rounded-full">
                {quantity} {quantity === 1 ? 'Unit' : 'Units'} Selected
              </span>
            </div>

            {/* Line Items Breakdown */}
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#D8CBB5]/80">Base Hardware Subtotal</span>
                <span className="font-bold">₦{baseSubtotal.toLocaleString()}</span>
              </div>

              {discountSavings > 0 && (
                <div className="flex justify-between text-green-400 font-semibold">
                  <span>Volume Tier Discount ({(discountRate * 100).toFixed(0)}%)</span>
                  <span>-₦{discountSavings.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-[#D8CBB5]/80">Accessories Subtotal</span>
                <span className="font-bold">₦{accessoriesTotal.toLocaleString()}</span>
              </div>

              <div className="pt-4 border-t border-white/15 flex justify-between items-baseline">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D8CBB5] block">
                    Total Fleet Investment
                  </span>
                  <span className="text-xs text-[#D8CBB5]/60">Taxes & shipping included</span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-[#F3EFE6]">
                    ₦{grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Trigger Modal Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-[#3E4A2B] text-[#F3EFE6] py-4 rounded-full font-bold text-base shadow-lg hover:bg-white hover:text-[#1B261C] transition-all flex items-center justify-center gap-2 group"
            >
              <ShoppingBag className="w-5 h-5" />
              Request Fleet Quote
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[11px] text-center text-[#D8CBB5]/60 leading-relaxed">
              Submitting a request reserves your batch hardware allocation with zero commitment. Our business team will reach out within 2 hours.
            </p>
          </div>

        </div>

      </div>

      {/* Pre-Order Lead Capture Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#FAF7F2] text-[#1B261C] p-8 sm:p-10 rounded-3xl border border-[#1B261C]/20 max-w-lg w-full shadow-2xl relative space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1B261C]/5 hover:bg-[#1B261C]/10 text-[#1B261C] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#3E4A2B] text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase text-[#1B261C]">Quote Reserved!</h3>
                <p className="text-sm font-medium text-[#3E4A2B]">
                  Your fleet quote for <strong className="text-[#1B261C]">{quantity} RAKU POS units</strong> has been submitted. A specialist will call you shortly.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B]">
                    Instant Lead Capture
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#1B261C]">
                    Reserve {quantity} RAKU {quantity === 1 ? 'Unit' : 'Units'}
                  </h3>
                  <p className="text-xs text-[#3E4A2B]/80 font-medium">
                    Total Estimated Quote: <strong className="text-[#1B261C]">₦{grandTotal.toLocaleString()}</strong>
                  </p>
                </div>

                <form onSubmit={handleSubmitLead} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Samuel Oluyemi"
                      className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1">
                      Business / Merchant Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Retail Stores"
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
                        placeholder="+234 800 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-[#1B261C]/20 bg-white text-sm focus:outline-none focus:border-[#3E4A2B]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1B261C] text-[#F3EFE6] py-3.5 rounded-full font-bold text-sm shadow-md hover:bg-[#3E4A2B] transition-all pt-3"
                  >
                    Confirm & Submit Order Reserve
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
'use client';

import React, { useState } from 'react';
import { ShoppingBag, CheckCircle2, X, ChevronRight, Minus, Plus } from 'lucide-react';

interface AccessoryOption {
  id: string;
  name: string;
  description: string;
}

const ACCESSORIES: AccessoryOption[] = [
  {
    id: 'dock',
    name: 'Smart Charging Cradle Dock',
    description: 'High-speed desktop charging base with USB-A hub expansion',
  },
  {
    id: 'bumper',
    name: 'Heavy-Duty Silicone Bumper',
    description: 'Drop-tested shockproof protective case for high-traffic environments',
  },
  {
    id: 'sim',
    name: 'Multi-Network 4G SIM Pack',
    description: 'Pre-activated multi-carrier fallback data SIM for guaranteed uptime',
  },
];

export default function FleetCalculator() {
  const [quantity, setQuantity] = useState<number>(5);
  const [selectedAccessories] = useState<string[]>(['dock']);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const [fullName, setFullName] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  const [industry, setIndustry] = useState<string>('');
  const [modalQuantity, setModalQuantity] = useState<string>('5');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');

  const adjustQuantity = (delta: number) => {
    setQuantity((prev) => Math.min(20, Math.max(1, prev + delta)));
  };

  const getCapacityPlan = (qty: number, addons: string[]) => {
    const estimatedDailyTxns = qty * 250;
    const recommendedSpares = qty >= 10 ? 2 : 1;
    const dispatchWindow = qty >= 15 ? 'Scheduled Rollout' : '24–48 hrs (Lagos)';
    const tierLabel =
      qty >= 50
        ? 'Enterprise Volume Tier'
        : qty >= 20
        ? 'Commercial Fleet Tier'
        : qty >= 5
        ? 'Multi-Terminal Tier'
        : 'Starter Allocation';

    return {
      estimatedDailyTxns,
      recommendedSpares,
      dispatchWindow,
      tierLabel,
      addonCount: addons.length,
    };
  };

  const capacityPlan = getCapacityPlan(quantity, selectedAccessories);
  const activeModalQty = Math.min(20, Math.max(1, Number(modalQuantity) || quantity));

  const openQuoteModal = () => {
    setModalQuantity(String(quantity));
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          businessName,
          industry,
          quantity: activeModalQty,
          accessories: selectedAccessories,
          email,
          phone,
          address,
          source: 'Fleet Calculator',
          pricingMode: 'custom-quote',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit reservation.');
      }

      setQuantity(activeModalQty);
      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setIsModalOpen(false);
        setFullName('');
        setBusinessName('');
        setIndustry('');
        setEmail('');
        setPhone('');
        setAddress('');
      }, 2800);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="fleet"
      className="relative min-h-screen bg-[#F3EFE6] text-[#1B261C] py-24 px-6 lg:px-12 overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b261c0a_1px,transparent_1px),linear-gradient(to_bottom,#1b261c0a_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B] bg-[#3E4A2B]/10 px-4 py-1.5 rounded-full border border-[#3E4A2B]/20">
            Fleet Sizing &amp; Allocation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#1B261C]">
            Let Get You Started With A Machine
          </h2>
          <p className="text-base sm:text-lg text-[#3E4A2B]/90 font-medium">
            Adjust your terminal count to see projected throughput and request a tailored quote.
          </p>
        </div>

        {/* Centered Single Panel */}
        <div className="flex justify-center">
          <div className="w-full max-w-xl bg-[#1B261C] text-[#F3EFE6] p-8 lg:p-10 rounded-3xl border border-[#1B261C] shadow-2xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h3 className="text-lg font-black uppercase tracking-wider text-[#F3EFE6]">
                  Deployment &amp; Capacity Plan
                </h3>

                <div className="flex items-center gap-2 bg-[#3E4A2B] text-[#D8CBB5] px-2.5 py-1 rounded-full shrink-0">
                  <button
                    type="button"
                    onClick={() => adjustQuantity(-1)}
                    aria-label="Decrease unit quantity"
                    className="p-0.5 rounded-full hover:bg-white/10 text-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold px-1">
                    {quantity} {quantity === 1 ? 'Unit' : 'Units'} Selected
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    aria-label="Increase unit quantity"
                    className="p-0.5 rounded-full hover:bg-white/10 text-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-[#D8CBB5]/80">Est. Daily Throughput</span>
                  <span className="font-bold text-[#F3EFE6]">
                    ~{capacityPlan.estimatedDailyTxns.toLocaleString()}+ txns / day
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-[#D8CBB5]/80">Recommended Standby Buffer</span>
                  <span className="font-semibold text-green-400">
                    +{capacityPlan.recommendedSpares}{' '}
                    {capacityPlan.recommendedSpares === 1 ? 'Spare Unit' : 'Spare Units'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-[#D8CBB5]/80">Dispatch &amp; Onboarding</span>
                  <span className="font-bold text-[#F3EFE6]">{capacityPlan.dispatchWindow}</span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-[#D8CBB5]/80">Selected Add-Ons</span>
                  <span className="font-bold text-[#F3EFE6]">
                    {capacityPlan.addonCount > 0
                      ? `${capacityPlan.addonCount} ${capacityPlan.addonCount === 1 ? 'Module' : 'Modules'}`
                      : 'Terminal Only'}
                  </span>
                </div>

                <div className="pt-4 border-t border-white/15 flex justify-between items-baseline gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D8CBB5] block">
                      Tailored Fleet Allocation
                    </span>
                    <span className="text-xs text-[#D8CBB5]/65">{capacityPlan.tierLabel}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-[#F3EFE6]">
                      Custom Quote
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={openQuoteModal}
                className="w-full bg-[#3E4A2B] text-[#F3EFE6] py-4 rounded-full font-bold text-base shadow-lg hover:bg-white hover:text-[#1B261C] transition-all flex items-center justify-center gap-2 group cursor-pointer"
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
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#FAF7F2] text-[#1B261C] p-8 sm:p-10 rounded-3xl border border-[#1B261C]/20 max-w-lg w-full shadow-2xl relative space-y-6 max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1B261C]/5 hover:bg-[#1B261C]/10 text-[#1B261C] transition-colors cursor-pointer"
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
                  Your fleet quote for{' '}
                  <strong className="text-[#1B261C]">
                    {activeModalQty} RAKU POS {activeModalQty === 1 ? 'unit' : 'units'}
                  </strong>{' '}
                  has been sent to your email. A specialist will call you shortly.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3E4A2B]">
                    Instant Lead Capture
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#1B261C]">
                    Reserve {activeModalQty} RAKU {activeModalQty === 1 ? 'Unit' : 'Units'}
                  </h3>
                  <p className="text-xs text-[#3E4A2B]/80 font-medium">
                    Allocation Tier:{' '}
                    <strong className="text-[#1B261C]">
                      {getCapacityPlan(activeModalQty, selectedAccessories).tierLabel}
                    </strong>{' '}
                    • Custom pricing prepared by sales
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmitLead} className="space-y-4">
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
                      <label
                        htmlFor="fleet-industry-select"
                        className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1"
                      >
                        Industry
                      </label>
                      <select
                        id="fleet-industry-select"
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
                        <option value="Agriculture">Agriculture</option>
                        <option value="Agents">Agents</option>
                        <option value="Personal Business">Personal Business</option>
                        <option value="Others">Others</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="fleet-quantity-input"
                        className="text-xs font-bold uppercase tracking-wider text-[#1B261C] block mb-1"
                      >
                        Quantity
                      </label>
                      <input
                        id="fleet-quantity-input"
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={modalQuantity}
                        onChange={(e) => setModalQuantity(e.target.value)}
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
                    className="w-full bg-[#1B261C] text-[#F3EFE6] py-3.5 rounded-full font-bold text-sm shadow-md hover:bg-[#3E4A2B] transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? 'Sending Confirmation...' : 'Confirm & Submit Order'}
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
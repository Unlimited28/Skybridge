import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CreditCard, Calendar, Clock, Calculator, AlertCircle, Info, Car, Train, Bus, ShieldCheck, CheckCircle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PricingRules {
  name: string;
  rateDesc: string;
  calculate: (hours: number) => number;
}

const PARKING_OPTIONS: Record<string, PricingRules> = {
  short: {
    name: 'Short Stay Parking',
    rateDesc: '$5.00 per hour (capped at $40.00 max per 24h cycle)',
    calculate: (hours) => {
      const days = Math.floor(hours / 24);
      const remainingHours = hours % 24;
      const remainingCost = Math.min(remainingHours * 5, 40);
      return (days * 40) + remainingCost;
    }
  },
  long: {
    name: 'Long Stay Parking',
    rateDesc: '$20.00 flat rate per 24h cycle',
    calculate: (hours) => {
      const days = Math.ceil(hours / 24) || 1;
      return days * 20;
    }
  },
  premium: {
    name: 'Premium Covered Parking',
    rateDesc: '$8.00 per hour (capped at $65.00 max per 24h cycle)',
    calculate: (hours) => {
      const days = Math.floor(hours / 24);
      const remainingHours = hours % 24;
      const remainingCost = Math.min(remainingHours * 8, 65);
      return (days * 65) + remainingCost;
    }
  },
  valet: {
    name: 'Royal Valet Service',
    rateDesc: '$95.00 entry fee + $30.00 flat rate per 24h cycle',
    calculate: (hours) => {
      const days = Math.ceil(hours / 24) || 1;
      return 95 + (days * 30);
    }
  }
};

export default function ParkingTransport() {
  const { hash } = useLocation();

  // Scroll to calculator if hashed
  useEffect(() => {
    if (hash === '#calculator') {
      const el = document.getElementById('calculator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  // Pricing calculator states
  const [selectedOption, setSelectedOption] = useState<'short' | 'long' | 'premium' | 'valet'>('short');
  
  // Set defaults representing today and tomorrow
  const getTodayString = (offsetDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const da = String(d.getDate()).padStart(2, '0');
    return `${yr}-${mo}-${da}`;
  };

  const [entryDate, setEntryDate] = useState(getTodayString(0));
  const [entryTime, setEntryTime] = useState('08:00');
  const [exitDate, setExitDate] = useState(getTodayString(1));
  const [exitTime, setExitTime] = useState('12:00');

  const [calculatedCost, setCalculatedCost] = useState<number | null>(null);
  const [totalHours, setTotalHours] = useState<number | null>(null);
  const [calcError, setCalcError] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setCalcError(null);
    setCalculatedCost(null);
    
    const entry = new Date(`${entryDate}T${entryTime}`);
    const exit = new Date(`${exitDate}T${exitTime}`);

    if (isNaN(entry.getTime()) || isNaN(exit.getTime())) {
      setCalcError('Please enter valid dates and times.');
      return;
    }

    if (exit.getTime() <= entry.getTime()) {
      setCalcError('Check-out time must occur after the check-in time.');
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      const diffMs = exit.getTime() - entry.getTime();
      const diffHours = Math.ceil(diffMs / (1000 * 60 * 60)); // round up hours
      
      const rateCalc = PARKING_OPTIONS[selectedOption];
      const cost = rateCalc.calculate(diffHours);

      setTotalHours(diffHours);
      setCalculatedCost(cost);
      setIsCalculating(false);
    }, 600);
  };

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Transit & Mobility</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Parking Rates, Calculator & Transport Options
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            SkyBridge offers highly secure short-term and long-term parking garages with easy terminal skybridge walkways. Alternatively, access premium train transit, rapid bus services, airport car rental kiosks, and 24/7 authorized airport taxi fleets.
          </p>
        </div>

        {/* 2-Column Calculator vs General Rates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16" id="calculator">
          
          {/* CALCULATOR INTERACTIVE BOARD (LEFT COLUMN - 7 Columns) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-md transition-colors">
            
            <h2 className="text-lg font-bold text-brand-navy dark:text-white mb-6 flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Calculator className="w-5 h-5 text-brand-sky" />
              <span>Interactive Parking Fee Estimator</span>
            </h2>

            <form onSubmit={handleCalculate} className="space-y-5">
              
              {/* Option Selector Grid */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Select Parking Lot Choice
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(PARKING_OPTIONS).map(([key, value]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSelectedOption(key as any);
                        setCalculatedCost(null);
                      }}
                      className={`p-3 text-left rounded-xl border transition-all text-xs ${
                        selectedOption === key
                          ? 'bg-slate-50 dark:bg-slate-850 border-brand-navy dark:border-brand-sky ring-1 ring-brand-navy/15'
                          : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block font-bold text-slate-800 dark:text-white">{value.name}</span>
                      <span className="block text-[10px] text-slate-400 mt-1">{value.rateDesc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates & Times Entry Group */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Entry details */}
                <div className="bg-slate-50 dark:bg-slate-950/45 p-4 rounded-xl border border-slate-200/50 dark:border-slate-850">
                  <div className="flex items-center space-x-2 text-xxs font-bold uppercase text-slate-400 dark:text-slate-500 mb-2.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-sky" />
                    <span>Arrival / Entry Schedule</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xxs text-slate-400">Entry Date</label>
                      <input
                        type="date"
                        value={entryDate}
                        onChange={(e) => { setEntryDate(e.target.value); setCalculatedCost(null); }}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xxs text-slate-400">Entry Time (SBA Local)</label>
                      <input
                        type="time"
                        value={entryTime}
                        onChange={(e) => { setEntryTime(e.target.value); setCalculatedCost(null); }}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Exit details */}
                <div className="bg-slate-50 dark:bg-slate-950/45 p-4 rounded-xl border border-slate-200/50 dark:border-slate-850">
                  <div className="flex items-center space-x-2 text-xxs font-bold uppercase text-slate-400 dark:text-slate-500 mb-2.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-sky" />
                    <span>Departure / Exit Schedule</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xxs text-slate-400">Exit Date</label>
                      <input
                        type="date"
                        value={exitDate}
                        onChange={(e) => { setExitDate(e.target.value); setCalculatedCost(null); }}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xxs text-slate-400">Exit Time (SBA Local)</label>
                      <input
                        type="time"
                        value={exitTime}
                        onChange={(e) => { setExitTime(e.target.value); setCalculatedCost(null); }}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                        required
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Submit triggers */}
              <button
                type="submit"
                disabled={isCalculating}
                className="w-full py-3 bg-brand-navy dark:bg-brand-sky text-white dark:text-brand-navy font-bold rounded-xl shadow-md transition-colors disabled:opacity-50 text-sm"
                id="calculate-parking-btn"
              >
                {isCalculating ? 'Computing dynamic parking algorithms...' : 'Calculate Estimated Parking Cost'}
              </button>

            </form>

            {/* Price Output Display Area */}
            <div className="mt-6">
              {calcError && (
                <div className="flex items-start space-x-2 text-rose-600 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 p-4 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{calcError}</span>
                </div>
              )}

              {calculatedCost !== null && totalHours !== null && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 p-5 rounded-xl">
                  <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Pricing Formula Computed Successfully</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-emerald-200/50 dark:border-emerald-900/50 pb-3">
                    <div>
                      <span className="block text-xxs text-slate-400">Selected Yard</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-white">
                        {PARKING_OPTIONS[selectedOption].name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-xxs text-slate-400">Total Duration</span>
                      <span className="text-sm font-mono font-bold text-slate-800 dark:text-white">
                        {totalHours} Hours ({Math.ceil(totalHours / 24)} days)
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-light">
                      Estimated Parking Cost (USD)
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                      ${calculatedCost.toFixed(2)}
                    </span>
                  </div>
                  <span className="block text-[10px] text-slate-400 font-light mt-3 leading-normal font-mono">
                    * Estimated calculation only. Standard ticket issued on garage vehicle entry gate dictates actual cash register payment.
                  </span>
                </div>
              )}
            </div>

          </div>

          {/* RULES BRIEFING (RIGHT COLUMN - 5 Columns) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-6 transition-colors">
            
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center space-x-2">
              <Info className="w-4 h-4" />
              <span>Standard Parking Regulations</span>
            </h2>

            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs">
                <div className="p-2 bg-slate-50 dark:bg-slate-950 text-brand-gold rounded-lg shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-bold text-slate-800 dark:text-white mb-0.5">24/7 Monitored Garages</span>
                  <span className="text-slate-400 font-light leading-relaxed">
                    All terminal parking garages features licensed continuous secure CCTV cameras, emergency assistance units, and physical guard patrols.
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="p-2 bg-slate-50 dark:bg-slate-950 text-brand-gold rounded-lg shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-bold text-slate-800 dark:text-white mb-0.5">Grace Period</span>
                  <span className="text-slate-400 font-light leading-relaxed">
                    A complimentary 15-minute grace period applies to all short stay parking decks, allowing easy drop-offs and picks.
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="p-2 bg-slate-50 dark:bg-slate-950 text-brand-gold rounded-lg shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-bold text-slate-800 dark:text-white mb-0.5">Contactless Payments</span>
                  <span className="text-slate-400 font-light leading-relaxed">
                    Simply tap your RFID physical airport parking ticket or register credit cards on exit machines to experience quick barrier clearances.
                  </span>
                </div>
              </div>
            </div>

            {/* Custom styled map placeholder graphic */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between aspect-[16/10] overflow-hidden relative">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.03)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none" />
              <div className="relative z-10 flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                <span>Terminal Parking Map Layout</span>
                <span className="text-brand-sky">Secure Garages</span>
              </div>
              <div className="relative z-10 flex justify-around items-center h-full">
                <div className="p-2.5 border border-dashed border-slate-700 bg-slate-900 rounded-xl text-center">
                  <span className="block text-[11px] font-bold text-brand-sky">P1 Covered</span>
                  <span className="block text-[8px] text-slate-400">Short Stay</span>
                </div>
                <div className="p-2.5 border border-dashed border-slate-700 bg-slate-900 rounded-xl text-center">
                  <span className="block text-[11px] font-bold text-brand-sky">P2 Garages</span>
                  <span className="block text-[8px] text-slate-400">Long Stay</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* PUBLIC TRANSPORTATION AND ACCESS ROUTES OPTIONS */}
        <section className="border-t border-slate-200 dark:border-slate-800 pt-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white font-display tracking-tight">
              Airport Ground Transportation Guides
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-light">
              SkyBridge is well connected to the metropolitan transport grid, offering several transport options suited to your travel budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* TRAIN GRID */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition-colors flex flex-col justify-between group hover:shadow-md">
              <div>
                <div className="p-3 bg-brand-sky/10 text-brand-sky rounded-xl w-fit mb-4 group-hover:scale-105 transition-transform">
                  <Train className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">SkyBridge Express Train</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed">
                  Our high-speed train link leaves from the International Terminal Level 1 concourse every 15 minutes, connecting you directly to the central metro station in less than 20 minutes flat.
                </p>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 mt-4 pt-3 flex justify-between text-xxs font-mono text-slate-400">
                <span>Fare: $15.00 flat</span>
                <span className="text-brand-sky">Fastest Track</span>
              </div>
            </div>

            {/* TAXI SERVICES GRID */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition-colors flex flex-col justify-between group hover:shadow-md">
              <div>
                <div className="p-3 bg-brand-sky/10 text-brand-sky rounded-xl w-fit mb-4 group-hover:scale-105 transition-transform">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Authorized Airport Taxis</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed">
                  Official registered yellow-cab airport taxis operate 24/7. Locate official ranks right outside Arrivals exits. Always pre-confirm rates at booking counters before boarding.
                </p>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 mt-4 pt-3 flex justify-between text-xxs font-mono text-slate-400">
                <span>Fare: Metered rates</span>
                <span className="text-brand-gold">Curb Priority</span>
              </div>
            </div>

            {/* RIDE HAILING APPS GRID */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition-colors flex flex-col justify-between group hover:shadow-md">
              <div>
                <div className="p-3 bg-brand-sky/10 text-brand-sky rounded-xl w-fit mb-4 group-hover:scale-105 transition-transform">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">App Ride-Hailing Pickup</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed">
                  Uber and Bolt drivers pickup passengers at the dedicated "App Ride Lane" located at Terminal 1 Level 1 Arrivals Outer Lane Zone-C. Follow signs inside the terminal to avoid cancellation.
                </p>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 mt-4 pt-3 flex justify-between text-xxs font-mono text-slate-400">
                <span>Fare: App pricing</span>
                <span className="text-brand-sky">Zone C Pickup</span>
              </div>
            </div>

            {/* SHUTTLES AND BUSES GRID */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm transition-colors flex flex-col justify-between group hover:shadow-md">
              <div>
                <div className="p-3 bg-brand-sky/10 text-brand-sky rounded-xl w-fit mb-4 group-hover:scale-105 transition-transform">
                  <Bus className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Express Shuttle Buses</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed">
                  SkyBridge operates regular clean city express shuttle buses stopping at Terminal 1, 2 and the International wing. Perfect for cost-conscious leisure or tourist groups.
                </p>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 mt-4 pt-3 flex justify-between text-xxs font-mono text-slate-400">
                <span>Fare: $3.00 flat</span>
                <span className="text-brand-gold">Eco Friendly</span>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

import { useState } from 'react';
import { Compass, Sparkles, MapPin, Search, Grid, Info, ShieldAlert, CheckCircle2, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TERMINAL_FACILITIES } from '../mockData';
import { TerminalFacility } from '../types';

const CATEGORIES: TerminalFacility['category'][] = ['Gate', 'Lounge', 'Restaurant', 'Shop', 'Facility'];
const TERMINALS: TerminalFacility['terminal'][] = ['T1', 'T2', 'INT', 'VIP'];

export default function TerminalGuide() {
  const [activeTerminal, setActiveTerminal] = useState<TerminalFacility['terminal']>('INT');
  const [selectedCategory, setSelectedCategory] = useState<TerminalFacility['category'] | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedFacility, setHighlightedFacility] = useState<TerminalFacility | null>(
    TERMINAL_FACILITIES.find((tf) => tf.terminal === 'INT') || null
  );

  // Filter facilities based on terminal, category, and search query
  const terminalFacilities = TERMINAL_FACILITIES.filter((f) => {
    if (f.terminal !== activeTerminal) return false;
    if (selectedCategory !== 'All' && f.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = f.name.toLowerCase().includes(q);
      const matchDesc = f.description.toLowerCase().includes(q);
      const matchLoc = f.location.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchLoc) return false;
    }
    return true;
  });

  const handleFacilitySelect = (fac: TerminalFacility) => {
    setHighlightedFacility(fac);
  };

  // Sync highlighted facility on terminal change
  const handleTerminalChange = (term: TerminalFacility['terminal']) => {
    setActiveTerminal(term);
    const firstOfTerm = TERMINAL_FACILITIES.find((tf) => tf.terminal === term);
    setHighlightedFacility(firstOfTerm || null);
  };

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Airport Navigation</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Interactive Terminal Guide & Explorer
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Locate your boarding gate, premium VIP lounge, medical aid centers, multi-faith worship zones, and currency exchanges instantly. Filter the lists below and click to pinpoint exact locations on our blueprint schematic.
          </p>
        </div>

        {/* Terminal Tabs */}
        <div className="flex justify-center border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
            {TERMINALS.map((term) => (
              <button
                key={term}
                onClick={() => handleTerminalChange(term)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTerminal === term
                    ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy shadow-md'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                id={`terminal-tab-${term.toLowerCase()}`}
              >
                {term === 'INT' ? 'International Terminal' : `Terminal ${term}`}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Map vs Directory Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* DIRECTORY RAIL (LEFT COLUMN - 5 Columns width) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-sm max-h-[640px] overflow-hidden transition-colors">
            
            <div className="space-y-4 flex-grow flex flex-col min-h-0">
              
              {/* Category Toggles */}
              <div className="flex flex-wrap gap-1.5 pb-2">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors border ${
                    selectedCategory === 'All'
                      ? 'bg-brand-navy border-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  All Facilities
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors border ${
                      selectedCategory === cat
                        ? 'bg-brand-navy border-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}s
                  </button>
                ))}
              </div>

              {/* Facility Search Input */}
              <div className="relative">
                <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search gates, restrooms, lounges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-colors"
                />
              </div>

              {/* Highlight directory cards scrollable list */}
              <div className="overflow-y-auto space-y-2 flex-grow pr-1 scrollbar-thin">
                {terminalFacilities.length > 0 ? (
                  terminalFacilities.map((fac) => {
                    const isSelected = highlightedFacility?.id === fac.id;
                    return (
                      <button
                        key={fac.id}
                        onClick={() => handleFacilitySelect(fac)}
                        className={`w-full text-left p-3 rounded-xl border transition-all text-xs flex items-start space-x-3 ${
                          isSelected
                            ? 'bg-slate-50 dark:bg-slate-850 border-brand-navy dark:border-brand-sky ring-1 ring-brand-navy/10 dark:ring-brand-sky/20'
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850/40'
                        }`}
                        id={`fac-rail-item-${fac.id}`}
                      >
                        <div className={`p-2 rounded-lg shrink-0 ${
                          isSelected 
                            ? 'bg-brand-navy dark:bg-brand-sky text-white dark:text-brand-navy' 
                            : 'bg-slate-50 dark:bg-slate-950 text-slate-400'
                        }`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-grow">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800 dark:text-white truncate block">{fac.name}</span>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 dark:bg-slate-950 px-1.5 py-0.5 rounded shrink-0">
                              {fac.category}
                            </span>
                          </div>
                          <span className="block text-xxs text-slate-400 mt-0.5 leading-snug">{fac.location}</span>
                          <span className="block text-slate-500 dark:text-slate-400 mt-1.5 leading-normal line-clamp-2 font-light">
                            {fac.description}
                          </span>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="py-12 text-center">
                    <Grid className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                    <span className="block text-xs font-bold text-slate-400">No Facilities Found</span>
                    <span className="block text-xxs text-slate-400 font-light mt-0.5">Try searching another category or terminal tab.</span>
                  </div>
                )}
              </div>

            </div>

            {/* Sticky Selected Highlight details bottom card */}
            {highlightedFacility && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/45 p-3.5 rounded-xl border border-brand-sky/15">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xxs font-mono text-brand-gold font-bold uppercase tracking-wider">Highlight Selection</span>
                  <div className="flex items-center text-emerald-400 text-xxs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    <span>Active</span>
                  </div>
                </div>
                <h3 className="font-bold text-sm text-brand-navy dark:text-white leading-tight">
                  {highlightedFacility.name}
                </h3>
                <p className="text-xxs text-slate-500 dark:text-slate-400 mt-1 font-light leading-relaxed">
                  {highlightedFacility.description}
                </p>
                <div className="flex items-center justify-between mt-2.5 text-[10px] text-slate-400 font-mono">
                  <span>Location: {highlightedFacility.location}</span>
                  <span className="font-bold text-brand-sky">{highlightedFacility.terminal} Zone</span>
                </div>
              </div>
            )}

          </div>

          {/* DYNAMIC MAP SCHEMATIC (RIGHT COLUMN - 7 Columns width) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900 rounded-2xl border border-slate-800 p-6 text-white min-h-[500px] lg:min-h-[640px] relative overflow-hidden">
            
            {/* Background vector airport atmosphere */}
            <div className="absolute inset-0 bg-slate-950/30 opacity-40 mix-blend-overlay pointer-events-none" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sky/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

            {/* Map Header details */}
            <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
              <div className="flex items-center space-x-2">
                <Map className="w-4 h-4 text-brand-sky" />
                <span className="font-bold font-display uppercase tracking-widest text-slate-300">
                  {activeTerminal === 'INT' ? 'International Wing' : `Terminal ${activeTerminal} Blueprint`}
                </span>
              </div>
              <div className="bg-slate-800 px-2 py-1 rounded text-xxs font-mono text-slate-400">
                SBA Airport System Live Map
              </div>
            </div>

            {/* THE CSS MAP INTERACTIVE WORKSPACE */}
            <div className="relative flex-grow flex items-center justify-center py-8">
              
              {/* Simplified high-tech blueprint illustration container */}
              <div className="relative w-full max-w-lg aspect-[4/3] bg-slate-950 border-2 border-slate-800 rounded-xl overflow-hidden shadow-inner">
                
                {/* Blueprint lines and grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
                
                {/* Structural wings layout representing airport wings in CSS */}
                {/* West Concourse */}
                <div className="absolute left-[8%] top-[25%] bottom-[25%] w-[12%] bg-slate-900 border border-slate-800 rounded-md flex items-center justify-center">
                  <span className="text-[10px] uppercase font-bold text-slate-600 rotate-90">West Wing</span>
                </div>
                {/* East Concourse */}
                <div className="absolute right-[8%] top-[25%] bottom-[25%] w-[12%] bg-slate-900 border border-slate-800 rounded-md flex items-center justify-center">
                  <span className="text-[10px] uppercase font-bold text-slate-600 -rotate-90">East Wing</span>
                </div>
                {/* Central Atrium */}
                <div className="absolute left-[26%] right-[26%] top-[35%] bottom-[35%] bg-slate-900 border border-slate-800 rounded-lg flex flex-col items-center justify-center">
                  <span className="text-xxs font-bold text-slate-500 uppercase tracking-widest">Central Plaza</span>
                  <span className="text-[9px] text-slate-600">Level 2 Departures</span>
                </div>
                {/* Runways connection hint */}
                <div className="absolute bottom-[3%] left-[15%] right-[15%] h-1 border-b border-dashed border-slate-800" />
                <div className="absolute bottom-[5%] left-[25%] text-[8px] font-mono text-slate-600">RUNWAY-B ACTIVE</div>

                {/* Absolute coordinates markers rendering */}
                {terminalFacilities.map((fac) => {
                  const isHighlighted = highlightedFacility?.id === fac.id;
                  
                  return (
                    <button
                      key={fac.id}
                      onClick={() => handleFacilitySelect(fac)}
                      style={{ left: `${fac.mapX}%`, top: `${fac.mapY}%` }}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 group/marker z-20 outline-none"
                    >
                      {/* Pulse circle for highlight */}
                      {isHighlighted ? (
                        <>
                          <div className="absolute -inset-4 bg-brand-gold/25 rounded-full animate-ping pointer-events-none" />
                          <div className="absolute -inset-2 bg-brand-sky/30 rounded-full animate-pulse pointer-events-none" />
                        </>
                      ) : null}

                      {/* Actual dot */}
                      <div className={`w-4 h-4 rounded-full border shadow-md flex items-center justify-center transition-all ${
                        isHighlighted
                          ? 'bg-brand-gold border-white text-slate-950 scale-125'
                          : 'bg-slate-800 hover:bg-brand-sky border-slate-600 hover:border-white text-white hover:scale-110'
                      }`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-current" />
                      </div>

                      {/* Blueprint Hover Label */}
                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white border border-slate-700 text-xxs font-medium rounded-md py-1 px-2.5 whitespace-nowrap shadow-xl opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none z-30">
                        {fac.name}
                      </div>
                    </button>
                  );
                })}

                {/* Legend indicator */}
                <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-lg p-2 text-[9px] space-y-1.5 text-slate-400">
                  <div className="font-bold text-white uppercase tracking-wider pb-1 border-b border-slate-800">Key Guides</div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span>Highlighted facility</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-800 border border-slate-600" />
                    <span>Other active points</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Warning/Info Banner */}
            <div className="relative z-10 bg-slate-950/75 border border-slate-800 p-4 rounded-xl flex items-start space-x-3 text-xs text-slate-400">
              <Info className="w-5 h-5 text-brand-sky shrink-0 mt-0.5" />
              <div>
                <span className="block font-bold text-white mb-0.5">Assisted Mobility Support</span>
                <span className="leading-relaxed font-light">
                  Wheelchair companion elevators and accessible ramps are located near all central plaza elevator modules. Need special support? Request our companion meet & greet hosts in the Airport Services directory.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

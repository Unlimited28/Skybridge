import React, { useState } from 'react';
import { ShieldCheck, ClipboardCheck, Eye, SearchCheck, Briefcase, HelpCircle, ChevronDown, CheckCircle2, AlertOctagon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GuideStep {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  summary: string;
  instructions: string[];
  tips: string[];
}

const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'checkin',
    title: 'Check-In & Boarding Passes',
    icon: ClipboardCheck,
    badge: 'Step 01',
    summary: 'Obtain physical or digital boarding documentation and register checked baggage.',
    instructions: [
      'Arrive 3 hours early for all international departures, or 2 hours early for domestic flights.',
      'Locate your airlines corresponding check-in counters using our terminal information monitors.',
      'Present a valid passport, visa papers (if applicable), and your flight booking reference code.',
      'Weigh and dispatch heavy check-in luggage. Make sure checked bags carry appropriate tag labels.',
    ],
    tips: [
      'Pre-check-in online on your carriers mobile app up to 24 hours in advance to secure prime seats.',
      'Ensure batteries, power banks, and electronic lighters are stored in your carry-on luggage, NOT checked bags.',
    ]
  },
  {
    id: 'security',
    title: 'Security Screening & Audits',
    icon: ShieldCheck,
    badge: 'Step 02',
    summary: 'Undergo aviation security checks for safety compliance before entering departure gates.',
    instructions: [
      'Prepare boarding passes and national IDs/passports for immediate physical scan verification.',
      'Place jackets, heavy outer coats, belts, metallic jewelry, and footwear into plastic screening trays.',
      'Separate laptops, tablets, and cameras, placing them flat in distinct trays.',
      'Walk securely through the walk-through metal detectors or body scan machines.',
    ],
    tips: [
      'Liquid regulations strictly apply: liquids, aerosols, and gels must fit inside container volumes of 100ml or less, packed in a single clear sealable bag.',
      'Dress in flight-friendly slip-on shoes to accelerate screening transitions.',
    ]
  },
  {
    id: 'immigration',
    title: 'Immigration & Passport Control',
    icon: Eye,
    badge: 'Step 03',
    summary: 'Pass through national border protection gates (applicable to international flights).',
    instructions: [
      'Hold passport and boarding pass open on your biographical picture page.',
      'Approach the designated immigration officer desk or walk up to our automated biometric e-gates.',
      'Look straight into the high-tech terminal camera to verify biometric facial identity.',
      'Receive passport egress stamps from state border officers.',
    ],
    tips: [
      'If utilizing our biometric E-Gates, remove glasses, hats, and protective face masks before facial camera alignment.',
      'Ensure children are accompanied by legal guardians when passing border desks.',
    ]
  },
  {
    id: 'customs',
    title: 'Customs & Border Inspections',
    icon: SearchCheck,
    badge: 'Step 04',
    summary: 'Declare controlled goods, taxable luxury assets, currencies, or food substances.',
    instructions: [
      'Follow Red or Green floor arrows depending on your declaration requirements.',
      'Walk through the GREEN channel if you have nothing to declare (within allowable tax-free limits).',
      'Walk through the RED channel if you carry commercial goods, plants, seeds, raw meats, or currency exceeding $10,000 USD.',
      'Declare physical luxury jewelry and expensive camera gear to avoid double-taxation on re-entry.',
    ],
    tips: [
      'Double-check agricultural restrictions: importing raw soil, seeds, or unprotected local meats is strictly prohibited.',
      'Have store invoices and duty tax documents handy to expedite clearances.',
    ]
  },
  {
    id: 'baggage',
    title: 'Baggage Claim & Recovery',
    icon: Briefcase,
    badge: 'Step 05',
    summary: 'Retrieve checked-in heavy suitcases upon arriving at your destination airport terminal.',
    instructions: [
      'Exit Passport Control and follow signage directing you directly toward the Arrivals Baggage Hall.',
      'Check overhead electronic boards to identify your specific flights rotating luggage carousel.',
      'Wait behind yellow safety boundaries for bags to slide onto the revolving track.',
      'Match the barcodes printed on your airline luggage receipts before lifting bags from the line.',
    ],
    tips: [
      'Affix distinct colored straps, unique stickers, or luggage tags to quickly identify your suitcases.',
      'If bags fail to emerge, immediately locate the Baggage Service Desk before exiting the customs zone.',
    ]
  },
  {
    id: 'lostfound',
    title: 'Lost & Found Support',
    icon: HelpCircle,
    badge: 'Step 06',
    summary: 'Report items left inside terminal lounges, security screening areas, or general gates.',
    instructions: [
      'Lost items in general terminal areas (lounges, gates, security) are catalogued by the SBA Security Office.',
      'Submit a formal digital recovery request detailing item color, brand, approximate time, and coordinates.',
      'Provide valid photo identification and specific descriptive clues to reclaim catalogued items.',
      'For items left directly on airplanes, contact your carrier airline directly.',
    ],
    tips: [
      'File reports immediately: found items are held securely for exactly 60 days before being responsibly donated.',
      'Always check double-pockets and power charge points before departing passenger seat rows.',
    ]
  }
];

const FAQS = [
  {
    q: 'How early should I arrive for my flight departing from SkyBridge?',
    a: 'For all departing international flights, we highly recommend arriving at the terminal check-in hall at least 3 hours before scheduled departure. For domestic flights within West Africa, arriving 2 hours early is sufficient to clear check-in and security checkpoints.'
  },
  {
    q: 'What is the maximum liquid volume allowed through the security screening checkpoints?',
    a: 'Under global civil aviation regulations, all passenger liquids, gels, and aerosols carried in hand luggage must be stored in individual containers not exceeding 100ml (3.4oz) in volume. These containers must fit comfortably inside a single, transparent, resealable plastic bag of up to 1-liter capacity.'
  },
  {
    q: 'I left my passport/smartphone at the security tray. Who should I contact?',
    a: 'Items left in the security screening lane, public gates, or general lobbies are handled by the SkyBridge Lost & Found Security Office in Terminal 1. Please file an official report under our Contact page or call our 24/7 hotline at +234 (0) 100-SKYBRIDGE.'
  },
  {
    q: 'Are there charging points and free Wi-Fi access in all terminals?',
    a: 'Yes, SkyBridge offers complimentary ultra-high-speed Wi-Fi throughout all passenger areas. Simply connect to the network named "SkyBridge_Free_WiFi" on your device. Additionally, universal AC power charging sockets and wireless charging docks are integrated at every departure gate seating row.'
  },
  {
    q: 'Can I book a VIP Lounge access pass directly at the airport counter?',
    a: 'While walk-in passes are occasionally available based on capacity, we strongly advise pre-booking your VIP Horizon Lounge access card at least 24 hours in advance on our website under the "Airport Services" page. This guarantees reservation slot availability during peak hours.'
  },
  {
    q: 'Does the airport offer prayer rooms or quiet multifaith meditation zones?',
    a: 'Yes. Dedicated, climate-controlled male and female prayer rooms (including clean wudu washing facilities) and multifaith silent meditation zones are located in both Terminal 1, Terminal 2, and the International Departure Terminal.'
  }
];

export default function PassengerGuide() {
  const [activeStep, setActiveStep] = useState<string>('checkin');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const selectedStepData = GUIDE_STEPS.find((s) => s.id === activeStep) || GUIDE_STEPS[0];
  const StepIcon = selectedStepData.icon;

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Journey Planner</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Passenger Travel Guide & Checklist
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            We are dedicated to making your journey through SkyBridge International Airport exceptionally smooth. Walk through our step-by-step guidance below to learn about check-in, border security, immigration e-gates, baggage recovery, and transit procedures.
          </p>
        </div>

        {/* Dynamic 2-Column Guide Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* STEP SELECTION RAIL (LEFT COLUMN) */}
          <div className="lg:col-span-4 space-y-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
            <span className="block text-xxs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3 pb-2 border-b border-slate-100 dark:border-slate-800 mb-2">
              Terminal Milestones
            </span>
            {GUIDE_STEPS.map((step) => {
              const Icon = step.icon;
              const isSelected = step.id === activeStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  id={`guide-rail-${step.id}`}
                  className={`w-full text-left flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
                    isSelected
                      ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy font-bold shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-white dark:text-brand-navy' : 'text-slate-400'}`} />
                    <span className="text-sm truncate">{step.title}</span>
                  </div>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-white/25 text-white dark:bg-brand-navy/10 dark:text-brand-navy' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}>
                    {step.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* DETAIL FOCUS BOARD (RIGHT COLUMN) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-md min-h-[480px] flex flex-col justify-between transition-colors">
            
            <div className="space-y-6">
              
              {/* Header Title inside Board */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 gap-3">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 bg-brand-sky/10 text-brand-sky rounded-xl">
                    <StepIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">{selectedStepData.badge} • Procedures</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy dark:text-white font-display">
                      {selectedStepData.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Step Intro */}
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                {selectedStepData.summary}
              </p>

              {/* Instructions Ordered List */}
              <div className="space-y-3.5 pt-2">
                <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  Standard Walkthrough Checklist
                </h3>
                <ol className="space-y-3">
                  {selectedStepData.instructions.map((inst, index) => (
                    <li key={index} className="flex items-start space-x-3 text-sm">
                      <span className="w-6 h-6 rounded-full bg-brand-navy/5 dark:bg-slate-800 text-brand-navy dark:text-brand-sky font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                        {inst}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

            </div>

            {/* Traveler Tips Section */}
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/45 p-4 sm:p-6 rounded-xl border border-brand-sky/15">
              <div className="flex items-center space-x-2 text-brand-gold font-bold text-xs uppercase tracking-wider mb-2.5">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>SkyBridge Pro Traveler Advisory</span>
              </div>
              <ul className="space-y-2">
                {selectedStepData.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2.5 text-xs text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-brand-sky shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-light">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* FAQ Accordion Section */}
        <section className="border-t border-slate-200 dark:border-slate-800 pt-16 max-w-4xl mx-auto" id="faq">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
              Frequently Asked Questions (FAQs)
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-xl mx-auto font-light">
              Can’t find what you need? We have catalogued standard travel rules, parking pricing rules, and transit requirements for passengers.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <div 
                  key={index} 
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between text-slate-800 dark:text-slate-200 focus:outline-none"
                    id={`faq-btn-${index}`}
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold leading-snug pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-sky' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 font-light">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-xs text-slate-400 font-light flex items-center justify-center space-x-1">
            <AlertOctagon className="w-4 h-4 text-slate-400" />
            <span>Need specialized immigration help? Reach out on our dedicated contact support lines.</span>
          </div>
        </section>

      </div>
    </div>
  );
}

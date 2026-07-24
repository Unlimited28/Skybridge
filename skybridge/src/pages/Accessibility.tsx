import { Compass, Eye, Heart, ShieldCheck, HelpCircle, Activity } from 'lucide-react';

export default function Accessibility() {
  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Sovereign Care</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Accessibility & Special Assistance
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            At SkyBridge International Airport, we believe that travel should be effortless, dignified, and fully accessible to everyone. Our terminals are meticulously designed for universal accessibility.
          </p>
        </div>

        {/* 2-Column detailed overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          <div className="lg:col-span-8 space-y-6 text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
            <h2 className="text-xl font-bold text-brand-navy dark:text-white font-display">
              Universal Terminal Architecture & Support Teams
            </h2>
            <p>
              Our design implements step-free pathways, tactile flooring grids for visually-impaired guests, low-level registration counters, wheelchair-friendly escalators, and spacious elevators linking departure lounges to boarding gates.
            </p>
            
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-lg shrink-0 mt-0.5">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">Wheelchair & Mobility Companion</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Reserve dedicated airport companion escorts to help push luggage, manage check-in procedures, navigate security lanes, and assist with airline boarding gates. Please reserve at least 48 hours early.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-lg shrink-0 mt-0.5">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">Sensory & Quiet Rooms</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Quiet sensory rooms featuring sound-muffling wall drapes, dimmed lights, and soft seating are located inside Terminals 1 and 2 to provide peace for neurodivergent children or passengers.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-lg shrink-0 mt-0.5">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">Assistance Dogs Welcome</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fully accredited service guide dogs are welcomed throughout all dining areas, custom lounges, and international immigration gates. Relief and toilet zones are provided outside terminals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-100 dark:border-slate-800">
              Assistance Contacts
            </h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              For any urgent assistance queries on arrival, reach out to our dedicated duty concierges:
            </p>
            <div className="space-y-3.5 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="block font-bold text-slate-700 dark:text-white text-xxs">24/7 Mobiles Desk</span>
                <span className="font-mono text-brand-sky font-bold block mt-0.5">+234 (0) 100-SKY-CARE</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl">
                <span className="block font-bold text-slate-700 dark:text-white text-xxs">Digital Mailbox</span>
                <span className="font-mono text-brand-gold font-bold block mt-0.5">care@skybridge-airport.com</span>
              </div>
            </div>
            <span className="block text-[10px] text-slate-400 leading-normal font-light">
              * Note: Airlines are legally responsible for wheelchair transfers inside aircraft cabins. Please notify carriers directly when booking air tickets.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

import { Landmark, Compass, Target, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Our Heritage</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            About SkyBridge International
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Commissioned in 2026, SkyBridge International Airport is West Africa’s most technologically advanced aviation center, serving as a pivotal logistics and travel node bridging international flights worldwide.
          </p>
        </div>

        {/* 2-Column Corporate Bio vs Visual Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7 space-y-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-light">
            <h2 className="text-xl font-bold text-brand-navy dark:text-white font-display">
              A Vision of Modernity, Sustainability & African Gateways
            </h2>
            <p>
              SkyBridge was envisioned to set global benchmarks for passenger logistics. Designed by world-renowned architects, the structural terminal resembles a bridge suspended across the skylines, symbolizing unified connectivity, regional prosperity, and premium global operations.
            </p>
            <p>
              We focus heavily on environmental sustainability, utilizing massive solar panel fields, advanced water recycling plants, and optimized energy-efficient thermal air channels. SkyBridge operates in close collaboration with elite carriers to support seamless transit times.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-3">
              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                <span className="block text-xl sm:text-2xl font-extrabold text-brand-sky font-mono">15M+</span>
                <span className="text-xxs text-slate-400 uppercase font-mono">Annual Passengers Cap</span>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                <span className="block text-xl sm:text-2xl font-extrabold text-brand-gold font-mono">45+</span>
                <span className="text-xxs text-slate-400 uppercase font-mono">Global Direct Routes</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-6 aspect-[4/3] flex flex-col justify-between relative overflow-hidden shadow-lg text-white">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
            <div className="relative z-10 flex justify-between text-xxs font-mono text-slate-500">
              <span>SBA AIRPORT AUTHORITY</span>
              <span>EST. 2026</span>
            </div>
            
            <div className="relative z-10 text-center space-y-1">
              <Landmark className="w-10 h-10 text-brand-gold mx-auto mb-2 animate-pulse" />
              <h3 className="font-bold text-base font-display">Gateway to the Atlantic</h3>
              <p className="text-xxs text-slate-400 font-light max-w-xs mx-auto leading-relaxed">
                Empowering international commerce and seamless passenger logistics with 100% automated biometrics.
              </p>
            </div>

            <div className="relative z-10 text-[8px] text-slate-500 font-mono text-center uppercase tracking-widest">
              Secured under FAA & ICAO global flight regulations
            </div>
          </div>
        </div>

        {/* Corporate Values Bento Block */}
        <section className="border-t border-slate-200 dark:border-slate-800 pt-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl font-extrabold text-brand-navy dark:text-white font-display tracking-tight">
              Our Core Flight Values
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-light">
              We stand firm on delivering excellence in transit logistics and customer safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-xl w-fit">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">Precision Logistics</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                Leveraging artificial intelligence tracking and luggage flow tags to ensure departures and baggage reclaim operate with perfect timing.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-xl w-fit">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">Impregnable Security</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                Implementing rigorous federal screening criteria, automated biometric passport scanners, and round-the-clock patrol operations.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-xl w-fit">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">Sovereign Luxury</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                Redefining transit comfort. From walk-in premium shower suites to award-winning Michelin dining, we treat every layover like a 5-star hotel check-in.
              </p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

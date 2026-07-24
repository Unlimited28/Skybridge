import { Landmark, Scale, ShieldAlert, FileText } from 'lucide-react';

export default function Terms() {
  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Legal Framework</div>
          <h1 className="text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Terms of Use & Regulations
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Effective Date: July 17, 2026. The official legal conditions governing the use of the public website and terminal infrastructures.
          </p>
        </div>

        {/* Content Box */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed transition-colors">
          
          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <Scale className="w-4.5 h-4.5 text-brand-sky" />
              <span>1. Agreement to Terms</span>
            </h2>
            <p>
              By accessing the SkyBridge public website and booking lounge, premium porter, or fast-track services, you agree to comply with these terms, federal aviation laws, and airport safety regulations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <ShieldAlert className="w-4.5 h-4.5 text-brand-sky" />
              <span>2. Security & Prohibited Luggage</span>
            </h2>
            <p>
              Passengers are strictly prohibited from carrying restricted biological substances, weapons, raw agricultural seeds, and hazardous chemical canisters through our checkpoints. SkyBridge Security reserves the absolute right to search, inspect, and deny boarding clearances to non-compliant guests.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <FileText className="w-4.5 h-4.5 text-brand-sky" />
              <span>3. Service Booking & Cancellation Rules</span>
            </h2>
            <p>
              Lounge and service pre-bookings are fully refundable if cancelled at least 24 hours prior to scheduled arrival dates. Cancellations occurring inside 24 hours will bear a 50% flat processing fee. Refunds will be remitted to original purchase cards.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <Landmark className="w-4.5 h-4.5 text-brand-sky" />
              <span>4. Liability Limitation</span>
            </h2>
            <p>
              SkyBridge is not liable for delayed flights, airline-induced schedule changes, luggage damages caused directly inside aircraft cabins, or force majeure occurrences like extreme adverse storms or runway maintenance schedules.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}

import { ShieldCheck, Eye, EyeOff, Lock, Landmark } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">System Integrity</div>
          <h1 className="text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Privacy Policy & Biometric Safeguards
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Effective Date: July 17, 2026. The SkyBridge Airport Authority takes your physical security and digital data protection exceptionally seriously.
          </p>
        </div>

        {/* Content Box */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed transition-colors">
          
          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <Lock className="w-4.5 h-4.5 text-brand-sky" />
              <span>1. Information We Collect</span>
            </h2>
            <p>
              When utilizing the SkyBridge digital portal to register premium lounge passes, we request name, email addresses, phone contacts, and travel dates. At physical border gates, biometrics (such as high-speed facial thermal scans and fingerprint validations) are collected under strict federal civil security guidelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <ShieldCheck className="w-4.5 h-4.5 text-brand-sky" />
              <span>2. Biometric Data Protection Protocols</span>
            </h2>
            <p>
              Under state civil borders protection laws, all raw biometric scan files are heavily encrypted in isolated servers immediately upon passenger gate egress. Biometric datasets are automatically purged after 24 hours of exit validation and are never shared with third-party advertising companies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <EyeOff className="w-4.5 h-4.5 text-brand-sky" />
              <span>3. Data Retention Limits</span>
            </h2>
            <p>
              Passenger lounge service booking names and emails are safely archived for exactly 365 days in localStorage and secure databases to facilitate customer accounting, loyalty tiers, and support retrieval, before being anonymized.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <Landmark className="w-4.5 h-4.5 text-brand-sky" />
              <span>4. Regulatory Compliance</span>
            </h2>
            <p>
              Our processing routines fully align with international frameworks, including the NDPR (Nigeria Data Protection Regulation), GDPR (General Data Protection Regulation), and international civil aviation authority standards (ICAO Annex 9).
            </p>
          </section>

          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850/60 text-xs">
            <span className="block font-bold text-slate-700 dark:text-white text-xxs">Data Protection Officer Contacts</span>
            <span className="block text-slate-400 mt-1">If you have questions regarding personal records archiving, contact our data compliance desk:</span>
            <span className="block font-mono text-brand-sky font-bold mt-1.5">dpo@skybridge-airport.com</span>
          </div>

        </div>

      </div>
    </div>
  );
}

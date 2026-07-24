import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2, MessageSquare, ShieldCheck, Clock, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');

  // Form states
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successReceipt, setSuccessReceipt] = useState<{
    ticketId: string;
    submittedAt: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessReceipt(null);

    if (!fullName.trim() || !emailAddress.trim() || !message.trim()) {
      setFormError('Please fill out all mandatory contact fields.');
      return;
    }

    // Basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      setFormError('Provide a valid email address.');
      return;
    }

    setIsLoading(true);

    // Simulate database lookup/dispatch delays
    setTimeout(() => {
      // Check the error simulation trigger email
      if (emailAddress.toLowerCase() === 'error@skybridge.com') {
        setFormError('Connection timeout: Simulated contact registry database failed to process the request.');
        setIsLoading(false);
        return;
      }

      const randomId = Math.floor(100000 + Math.random() * 900000);
      setSuccessReceipt({
        ticketId: `SBA-TKT-${randomId}`,
        submittedAt: new Date().toLocaleTimeString()
      });
      setIsLoading(false);
    }, 1200);
  };

  const handleResetForm = () => {
    setFullName('');
    setEmailAddress('');
    setTopic('general');
    setMessage('');
    setSuccessReceipt(null);
    setFormError(null);
  };

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">SBA Operations Desk</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Contact Support & Help Desk
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Have a question regarding VIP transfers, missing luggage tags, parking facilities, or airport layout? Reach out to our dedicated operations desk. We are committed to responding within 2 hours.
          </p>
        </div>

        {/* 2-Column Contact Info vs Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* DIRECTORY LISTING INFO (LEFT COLUMN - 5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact details Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5 transition-colors">
              <h2 className="text-base font-bold text-brand-navy dark:text-white border-b border-slate-100 dark:border-slate-850 pb-3 font-display">
                Customer Support Directory
              </h2>

              <div className="space-y-4">
                {/* General Hotline */}
                <div className="flex items-start space-x-3 text-xs">
                  <div className="p-2 bg-brand-sky/10 text-brand-sky rounded-lg shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-wide text-[10px]">24/7 Global Switchboard</span>
                    <span className="font-extrabold text-sm text-slate-800 dark:text-white block mt-0.5">+234 (0) 100-SKYBRIDGE</span>
                    <span className="text-slate-400 text-xxs font-light leading-relaxed block">Local tariffs apply. Dial +1-200-SKYBRIDGE for international callers.</span>
                  </div>
                </div>

                {/* Baggage Help */}
                <div className="flex items-start space-x-3 text-xs">
                  <div className="p-2 bg-brand-sky/10 text-brand-sky rounded-lg shrink-0">
                    <MessageSquare className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-wide text-[10px]">Lost Baggage & Porters Desk</span>
                    <span className="font-bold text-slate-800 dark:text-white block mt-0.5">baggage@skybridge-airport.com</span>
                    <span className="text-slate-400 text-xxs font-light leading-relaxed block">Terminal 1 Arrivals Level 1 Hall (Open 24h)</span>
                  </div>
                </div>

                {/* Corporate HQ */}
                <div className="flex items-start space-x-3 text-xs">
                  <div className="p-2 bg-brand-sky/10 text-brand-sky rounded-lg shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-wide text-[10px]">Administrative Headquarters</span>
                    <span className="font-bold text-slate-800 dark:text-white block mt-0.5">SkyBridge Airport Office Tower</span>
                    <span className="text-slate-400 text-xxs font-light leading-relaxed block">Plot 24, Aviation Drive, Concourse Gate, West Africa.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live Support hours */}
            <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-brand-sky/5 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center space-x-3.5 mb-3.5">
                <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-xl">
                  <Clock className="w-5 h-5 text-brand-sky" />
                </div>
                <div>
                  <span className="text-[9px] text-brand-gold uppercase tracking-widest font-mono">Operations Queue Status</span>
                  <h3 className="font-bold text-sm">Response Desk Active</h3>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Our command center monitors email support queues continuously. Current average telephone callback queue wait time: <span className="text-emerald-400 font-semibold">2.5 minutes</span>.
              </p>
            </div>

            {/* Custom high-tech styling for map placeholder */}
            <div className="bg-slate-950 border border-slate-800 aspect-[16/10] rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.03)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none" />
              <div className="relative z-10 flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                <span>Airport Satellite Coordinates</span>
                <span className="text-brand-gold">N 6° 26' / E 3° 23'</span>
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center space-y-1.5">
                <div className="p-3 bg-brand-navy/60 border border-slate-800 rounded-2xl">
                  <span className="block text-xs font-bold text-brand-sky">SkyBridge Hub Coordinates</span>
                  <span className="block text-[10px] text-slate-400 mt-1">Lagos / West African Atlantic Gateway</span>
                </div>
              </div>
              <div className="relative z-10 text-[9px] text-slate-600 font-mono text-center">
                GOOGLE MAPS PLATFORM SATELLITE FEED ACTIVE
              </div>
            </div>

          </div>

          {/* CONTACT REGISTRY FORM (RIGHT COLUMN - 7 Columns) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-md transition-colors min-h-[480px] flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {!successReceipt ? (
                // Form Board
                <motion.div
                  key="contact-form-body"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <h2 className="text-lg font-bold text-brand-navy dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3 font-display">
                    <Send className="w-5 h-5 text-brand-sky" />
                    <span>Submit Service Ticket Inquiries</span>
                  </h2>

                  {/* Form Error Display */}
                  {formError && (
                    <div className="flex items-start space-x-2.5 text-rose-600 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/50 p-4 rounded-xl">
                      <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4" id="support-contact-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Full Name *</label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Chinedu Okafor"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                          disabled={isLoading}
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Email Address *</label>
                        <input
                          type="email"
                          value={emailAddress}
                          onChange={(e) => setEmailAddress(e.target.value)}
                          placeholder="e.g. chinedu@domain.com"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                          disabled={isLoading}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xxs font-semibold uppercase text-slate-400">Department / Inquiry Category</label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-colors mt-1"
                        disabled={isLoading}
                      >
                        <option value="general">General Airport Inquiry</option>
                        <option value="baggage">Baggage / Lost & Found Assistance</option>
                        <option value="lounge">Premium Lounge Reservations</option>
                        <option value="parking">Parking Decks & Ground Transit</option>
                        <option value="careers">Aviation Careers & Recruitment</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xxs font-semibold uppercase text-slate-400">Your Message *</label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Detail the issue, flight numbers, or dates..."
                        rows={5}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 mt-1"
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="px-6 py-3 bg-brand-navy dark:bg-brand-sky text-white dark:text-brand-navy font-bold rounded-xl text-xs shadow-md transition-colors disabled:opacity-50 flex items-center space-x-2"
                        id="contact-submit-btn"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
                            <span>Queuing ticket...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Dispatch Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </motion.div>
              ) : (
                // Success State Receipt Board
                <motion.div
                  key="contact-success-body"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-10"
                >
                  <div className="inline-flex p-3 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full">
                    <CheckCircle2 className="w-10 h-10 animate-pulse" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white font-display">Inquiry Registered Successfully</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 leading-relaxed">
                      Your query has been logged in our centralized customer CRM database. An agent is reviewing the logs.
                    </p>
                  </div>

                  {/* HIGH CLASS TICKET BLOCK */}
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-left divide-y divide-slate-200 dark:divide-slate-850 space-y-2 text-xs max-w-sm mx-auto font-mono">
                    <div className="flex justify-between py-1"><span className="text-slate-400">TICKET ID:</span> <span className="font-extrabold text-brand-gold">{successReceipt.ticketId}</span></div>
                    <div className="flex justify-between py-1 pt-2"><span className="text-slate-400">GUEST:</span> <span className="font-bold">{fullName}</span></div>
                    <div className="flex justify-between py-1 pt-2"><span className="text-slate-400">QUEUE TOPIC:</span> <span className="font-bold uppercase text-brand-sky">{topic}</span></div>
                    <div className="flex justify-between py-1 pt-2"><span className="text-slate-400">SUBMITTED AT:</span> <span className="font-bold">{successReceipt.submittedAt}</span></div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-center">
                    <button
                      onClick={handleResetForm}
                      className="px-5 py-2.5 bg-brand-navy hover:bg-slate-800 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 text-xs font-bold rounded-xl transition-colors"
                      id="contact-reset-btn"
                    >
                      Log Another Request
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </div>
  );
}

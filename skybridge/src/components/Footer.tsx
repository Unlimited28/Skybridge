import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    // Basic email pattern regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setMessage('Please provide a valid email structure (e.g. name@domain.com).');
      return;
    }

    setStatus('loading');
    
    // Simulate API request
    setTimeout(() => {
      if (email.toLowerCase() === 'error@skybridge.com') {
        setStatus('error');
        setMessage('A connection error occurred. Please try again later.');
      } else {
        setStatus('success');
        setEmail('');
        setMessage('Thank you! You are now subscribed to flight alerts and news.');
      }
    }, 1200);
  };

  return (
    <footer className="bg-slate-900 text-slate-400 dark:bg-slate-980 dark:text-slate-400 transition-colors border-t border-slate-800" id="footer-main">
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        
        {/* Info & Branding */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-xl bg-brand-sky flex items-center justify-center shadow-lg shadow-brand-sky/25">
              <Compass className="w-5 h-5 text-slate-900" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white tracking-tight leading-tight">
                SkyBridge
              </span>
              <span className="text-xxs font-semibold uppercase tracking-widest text-brand-gold">
                International Airport
              </span>
            </div>
          </Link>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
            SkyBridge International Airport is West Africa's leading aviation hub, connecting global passengers with premier aviation services, safety, luxury, and technology.
          </p>
          <div className="space-y-2 text-xs sm:text-sm text-slate-400 pt-2">
            <div className="flex items-center space-x-2.5">
              <MapPin className="w-4 h-4 text-brand-sky" />
              <span>Aviation Boulevard, SBA Terminal 1, SBA-100</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-brand-sky" />
              <span>+234 (0) 100-SKYBRIDGE (24/7 Support)</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-brand-sky" />
              <span>support@skybridge.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4 font-display">
            Airport Directory
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li>
              <Link to="/flights" className="hover:text-brand-sky transition-colors" id="footer-link-flights">Live Flights & Schedules</Link>
            </li>
            <li>
              <Link to="/terminal-guide" className="hover:text-brand-sky transition-colors" id="footer-link-terminal">Terminal Explorer Map</Link>
            </li>
            <li>
              <Link to="/shops-dining" className="hover:text-brand-sky transition-colors" id="footer-link-shops">Duty Free & Restaurants</Link>
            </li>
            <li>
              <Link to="/parking-transport" className="hover:text-brand-sky transition-colors" id="footer-link-parking">Parking Fee Calculator</Link>
            </li>
            <li>
              <Link to="/airport-services" className="hover:text-brand-sky transition-colors" id="footer-link-services">VIP Lounges & Services</Link>
            </li>
          </ul>
        </div>

        {/* Passenger Resources Column */}
        <div>
          <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4 font-display">
            Passenger Resources
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li>
              <Link to="/passenger-guide" className="hover:text-brand-sky transition-colors" id="footer-link-guide">Passenger Travel Guide</Link>
            </li>
            <li>
              <Link to="/passenger-guide#faq" className="hover:text-brand-sky transition-colors" id="footer-link-faq">Frequently Asked Questions</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brand-sky transition-colors" id="footer-link-about">About Our Airport Hub</Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-brand-sky transition-colors" id="footer-link-careers">Airport Operations Careers</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-sky transition-colors" id="footer-link-contact">Contact & Help Desk</Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Form */}
        <div>
          <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4 font-display">
            SkyBridge Bulletins
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Subscribe to receive real-time weather updates, flight schedule notices, and premium lounge promotions.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2.5" id="footer-newsletter">
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                disabled={status === 'loading'}
                className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 pr-11 text-sm border border-slate-700 focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-all disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-1 top-1 bottom-1 px-3 bg-brand-sky text-slate-900 hover:bg-sky-400 rounded-lg flex items-center justify-center transition-all disabled:opacity-60"
                id="footer-newsletter-btn"
                aria-label="Subscribe"
              >
                {status === 'loading' ? (
                  <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Simulated Alerts */}
            {status === 'success' && (
              <div className="flex items-start space-x-2 text-emerald-400 text-xs bg-emerald-950/45 p-2.5 rounded-lg border border-emerald-800/50">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{message}</span>
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-start space-x-2 text-rose-400 text-xs bg-rose-950/45 p-2.5 rounded-lg border border-rose-800/50">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{message}</span>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Legal / Compliance Banner */}
      <div className="border-t border-slate-800/70 py-6 bg-slate-950/45 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xxs sm:text-xs">
          <div>
            <span>© {new Date().getFullYear()} SkyBridge International Airport (SBA) Authority. All Rights Reserved.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link to="/accessibility" className="hover:text-white transition-colors" id="footer-link-accessibility">Accessibility</Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors" id="footer-link-privacy">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors" id="footer-link-terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

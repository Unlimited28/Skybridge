import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plane, Compass, Sparkles, ShoppingBag, CreditCard, ArrowRight, ChevronRight, Search, ShieldCheck, Users, Globe, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_FLIGHTS, MOCK_SERVICES, MOCK_SHOPS, MOCK_NEWS } from '../mockData';
import FlightStatusBadge from '../components/FlightStatusBadge';

export default function Home() {
  const [flightType, setFlightType] = useState<'Departure' | 'Arrival'>('Departure');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Highlight stats with simple increment animation counters
  const [passengerCount, setPassengerCount] = useState(0);
  const [destinationsCount, setDestinationsCount] = useState(0);
  const [gatesCount, setGatesCount] = useState(0);

  useEffect(() => {
    const pTimer = setInterval(() => {
      setPassengerCount((prev) => {
        if (prev >= 12) {
          clearInterval(pTimer);
          return 12.8;
        }
        return Number((prev + 0.4).toFixed(1));
      });
    }, 40);

    const dTimer = setInterval(() => {
      setDestinationsCount((prev) => {
        if (prev >= 84) {
          clearInterval(dTimer);
          return 84;
        }
        return prev + 3;
      });
    }, 30);

    const gTimer = setInterval(() => {
      setGatesCount((prev) => {
        if (prev >= 45) {
          clearInterval(gTimer);
          return 45;
        }
        return prev + 2;
      });
    }, 40);

    return () => {
      clearInterval(pTimer);
      clearInterval(dTimer);
      clearInterval(gTimer);
    };
  }, []);

  const handleFlightSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/flights?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate(`/flights`);
    }
  };

  // Get active flight snapshot (first 5 of chosen type)
  const flightSnapshot = MOCK_FLIGHTS.filter((f) => f.type === flightType).slice(0, 5);

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative h-[620px] lg:h-[700px] flex items-center justify-center overflow-hidden" id="home-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80" 
            alt="Airport Runway & Jet Skyline" 
            className="w-full h-full object-cover scale-105 filter brightness-[0.70] dark:brightness-[0.45] transition-all"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-slate-950/40 dark:from-slate-950 dark:to-slate-950/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Welcome Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-white"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-sky/20 border border-brand-sky/30 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-brand-sky" />
              <span className="text-xs font-semibold text-brand-sky uppercase tracking-wider">West Africa’s Leading Aviation Gateway</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Where Global Connectivity <br className="hidden sm:inline" />
              Meets <span className="text-brand-sky">Absolute Luxury</span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-200 font-light max-w-2xl leading-relaxed">
              Experience the future of aviation travel at SkyBridge. Redefining convenience with biometric security, premier duty-free boutiques, VIP transit lounges, and world-class West African hospitality.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link 
                to="/flights" 
                className="w-full sm:w-auto px-7 py-3.5 bg-brand-sky text-brand-navy font-bold rounded-xl shadow-lg shadow-brand-sky/25 hover:bg-sky-400 hover:shadow-brand-sky/40 transition-all flex items-center justify-center space-x-2"
                id="hero-cta-flights"
              >
                <Plane className="w-4 h-4 rotate-45" />
                <span>Search Live Flights</span>
              </Link>
              <Link 
                to="/airport-services" 
                className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md hover:border-white/40 transition-all flex items-center justify-center space-x-2"
                id="hero-cta-services"
              >
                <span>Book Premium Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Quick Flight Search Glass Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 bg-white/10 dark:bg-slate-900/40 backdrop-blur-xl border border-white/15 dark:border-slate-800/60 p-6 sm:p-8 rounded-2xl shadow-2xl"
          >
            <h2 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Search className="w-5 h-5 text-brand-sky" />
              <span>Instant Flight Finder</span>
            </h2>
            
            <form onSubmit={handleFlightSearchSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Flight Number or Destination
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. EK 784 or Dubai" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/25 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-all text-sm"
                  id="hero-flight-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFlightType('Departure')}
                  className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    flightType === 'Departure'
                      ? 'bg-brand-sky/20 border-brand-sky text-brand-sky shadow-sm'
                      : 'bg-transparent border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Departures
                </button>
                <button
                  type="button"
                  onClick={() => setFlightType('Arrival')}
                  className={`py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    flightType === 'Arrival'
                      ? 'bg-brand-sky/20 border-brand-sky text-brand-sky shadow-sm'
                      : 'bg-transparent border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Arrivals
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white text-brand-navy font-bold rounded-xl hover:bg-brand-sky hover:text-brand-navy transition-all text-sm shadow-md"
                id="hero-flight-search-btn"
              >
                Track Flight Status
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1" />
                <span>Boarding gates fully active</span>
              </span>
              <Link to="/flights" className="text-brand-sky hover:underline flex items-center">
                <span>All Flights</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-white dark:bg-slate-900 py-10 border-y border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-slate-800">
            <div className="text-center sm:text-left px-4">
              <div className="inline-flex p-3 rounded-xl bg-slate-50 dark:bg-slate-950 text-brand-sky mb-3">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-navy dark:text-white leading-tight font-display">
                {passengerCount}M+
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Annual Passengers Served</p>
            </div>

            <div className="text-center sm:text-left px-4 pt-6 sm:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-slate-50 dark:bg-slate-950 text-brand-sky mb-3">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-navy dark:text-white leading-tight font-display">
                {destinationsCount}+
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Direct Global Connections</p>
            </div>

            <div className="text-center sm:text-left px-4 pt-6 lg:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-slate-50 dark:bg-slate-950 text-brand-sky mb-3">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-navy dark:text-white leading-tight font-display">
                {gatesCount}+
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Operational Aircraft Gates</p>
            </div>

            <div className="text-center sm:text-left px-4 pt-6 lg:pt-0">
              <div className="inline-flex p-3 rounded-xl bg-slate-50 dark:bg-slate-950 text-brand-sky mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-navy dark:text-white leading-tight font-display">
                100%
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">ICAO Safety & Security Certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FLIGHT BOARD PREVIEW */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Live Flight Schedule Snapshot
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Keep track of live departing and arriving aircraft in real time. Filter or search the complete directory for details.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xl transition-colors">
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 sm:px-6 py-4 items-center justify-between">
            <div className="flex space-x-3">
              <button
                onClick={() => setFlightType('Departure')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  flightType === 'Departure'
                    ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                id="snapshot-toggle-dep"
              >
                Departures
              </button>
              <button
                onClick={() => setFlightType('Arrival')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  flightType === 'Arrival'
                    ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                id="snapshot-toggle-arr"
              >
                Arrivals
              </button>
            </div>

            <Link 
              to="/flights" 
              className="text-xs font-semibold text-brand-navy dark:text-brand-sky hover:underline flex items-center space-x-1"
            >
              <span>View Full FIDS Board</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-slate-100/50 dark:bg-slate-950/20 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider">
                  <th className="px-6 py-3.5">Time</th>
                  <th className="px-6 py-3.5">Flight</th>
                  <th className="px-6 py-3.5">Airline</th>
                  <th className="px-6 py-3.5">{flightType === 'Departure' ? 'Destination' : 'Origin'}</th>
                  <th className="px-6 py-3.5 text-center">Terminal</th>
                  <th className="px-6 py-3.5 text-center">Gate</th>
                  <th className="px-6 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {flightSnapshot.map((flight) => (
                  <tr 
                    key={flight.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/35 transition-colors"
                  >
                    <td className="px-6 py-4.5 font-mono font-medium text-brand-navy dark:text-brand-sky">
                      {flight.scheduledTime}
                    </td>
                    <td className="px-6 py-4.5 font-bold font-mono">
                      {flight.flightNumber}
                    </td>
                    <td className="px-6 py-4.5 font-medium">
                      {flight.airline}
                    </td>
                    <td className="px-6 py-4.5 font-semibold">
                      {flightType === 'Departure' ? flight.destination : flight.origin}
                    </td>
                    <td className="px-6 py-4.5 text-center">
                      <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {flight.terminal}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-center font-mono">
                      {flight.gate}
                    </td>
                    <td className="px-6 py-4.5 text-right flex justify-end">
                      <FlightStatusBadge status={flight.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM SERVICES BRIEF CARDS */}
      <section className="bg-slate-100 dark:bg-slate-900 py-16 transition-colors border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-xl">
              <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Skyward Convenience</div>
              <h2 className="text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
                Tailored Premium Airport Services
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
                Upgrade your journey with bespoke airport hospitality. Pre-book private terminal access, security fast track, baggage porters, and in-terminal hotel suites.
              </p>
            </div>
            <Link 
              to="/airport-services" 
              className="mt-4 md:mt-0 px-5 py-2.5 bg-brand-navy text-white hover:bg-slate-800 dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 font-bold rounded-xl transition-all inline-flex items-center space-x-2"
              id="services-section-btn"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_SERVICES.slice(0, 3).map((svc) => (
              <div 
                key={svc.id}
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md flex flex-col group hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={svc.image} 
                    alt={svc.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-brand-gold">
                    From ${svc.price} USD
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy dark:text-white group-hover:text-brand-sky transition-colors">{svc.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed">{svc.description}</p>
                  </div>
                  <div className="pt-5 border-t border-slate-100 dark:border-slate-900 mt-5 flex items-center justify-between">
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Bespoke luxury experience</span>
                    <Link 
                      to={`/airport-services?book=${svc.id}`} 
                      className="text-xs font-bold text-brand-navy dark:text-brand-sky hover:underline flex items-center space-x-1"
                    >
                      <span>Book Service</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SHOPPING & DINING & TERMINAL MAP AD */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Terminal Map Promo */}
        <div className="space-y-6">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest font-display">Airport Exploration</div>
          <h2 className="text-3xl font-extrabold text-brand-navy dark:text-white font-display">
            Interactive Airport Explorer
          </h2>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light text-sm">
            Lost in transit? Access our full-scale CSS map explorer to pinpoint specific gates, VIP lounges, business pods, currency counters, and multi-faith prayer rooms across Terminals 1, 2, International, and VIP.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-3">
              <div className="p-2.5 bg-brand-sky/10 text-brand-sky rounded-lg"><Compass className="w-5 h-5" /></div>
              <div>
                <span className="block text-sm font-bold">4 Terminals</span>
                <span className="block text-xxs text-slate-400">Integrated routes</span>
              </div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-3">
              <div className="p-2.5 bg-brand-gold/10 text-brand-gold rounded-lg"><Sparkles className="w-5 h-5" /></div>
              <div>
                <span className="block text-sm font-bold">Interactive CSS Map</span>
                <span className="block text-xxs text-slate-400">Pulsing gate location highlights</span>
              </div>
            </div>
          </div>

          <div>
            <Link 
              to="/terminal-guide" 
              className="px-6 py-3 bg-brand-navy hover:bg-slate-800 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 font-bold rounded-xl shadow-lg transition-all inline-flex items-center space-x-2"
              id="map-cta-btn"
            >
              <span>Launch Terminal Guide Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Shopping & Dining Carousel Preview */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-display">Shops & Dining Highlights</h3>
            <Link to="/shops-dining" className="text-xs font-semibold text-brand-sky hover:underline flex items-center">
              <span>View All Outlets</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {MOCK_SHOPS.slice(0, 2).map((shop) => (
              <div 
                key={shop.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-all group"
              >
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={shop.image} 
                    alt={shop.name} 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-brand-navy/95 text-white dark:bg-brand-sky dark:text-brand-navy text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {shop.category}
                  </div>
                </div>
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white truncate">{shop.name}</h4>
                    <p className="text-xxs text-slate-400 dark:text-slate-500 mt-1">{shop.location}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light line-clamp-2 leading-relaxed">{shop.description}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xxs text-slate-400">
                    <span>Open: {shop.hours}</span>
                    <span className="font-semibold text-brand-gold">{shop.terminal} Terminal</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* 6. NEWS & TRAVEL UPDATES */}
      <section className="bg-white dark:bg-slate-900 py-16 transition-colors border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1 font-display">SkyBridge Bulletins</div>
            <h2 className="text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
              Latest Announcements & Travel Advisory
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
              Stay fully informed about security guidelines, global aviation awards, runway improvements, and new airline partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_NEWS.slice(0, 3).map((news) => (
              <article 
                key={news.id}
                className="bg-brand-bg dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <div className="relative h-44 overflow-hidden">
                    <img 
                      src={news.image} 
                      alt={news.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md text-brand-sky text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      {news.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="text-xxs text-slate-400 font-semibold">{news.date}</span>
                    <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-white mt-1 group-hover:text-brand-sky transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-light leading-relaxed line-clamp-3">
                      {news.summary}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-0 mt-2">
                  <Link 
                    to={`/news#${news.id}`} 
                    className="text-xs font-semibold text-brand-navy dark:text-brand-sky hover:underline flex items-center space-x-1"
                  >
                    <span>Read Advisory</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

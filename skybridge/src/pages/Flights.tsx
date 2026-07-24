import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, RotateCcw, AlertTriangle, ArrowUpDown, Clock, Filter, PlaneTakeoff, PlaneLanding, Building, Hash, Ticket, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_FLIGHTS } from '../mockData';
import { Flight } from '../types';
import FlightStatusBadge from '../components/FlightStatusBadge';
import FlightBookingSystem from '../components/FlightBookingSystem';
import MyFlightBookings from '../components/MyFlightBookings';

const AIRLINES = Array.from(new Set(MOCK_FLIGHTS.map((f) => f.airline))).sort();
const STATUSES = Array.from(new Set(MOCK_FLIGHTS.map((f) => f.status))).sort();
const TERMINALS: Flight['terminal'][] = ['T1', 'T2', 'INT', 'VIP'];

export default function Flights() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamQuery = searchParams.get('search') || '';

  // Mode switcher tabs: 'tracker' | 'booking' | 'my-bookings'
  const [viewMode, setViewMode] = useState<'tracker' | 'booking' | 'my-bookings'>('tracker');
  const [bookingFlightId, setBookingFlightId] = useState<string | null>(null);
  const [bookingCount, setBookingCount] = useState(0);

  const [activeTab, setActiveTab] = useState<'Departure' | 'Arrival'>('Departure');
  const [searchQuery, setSearchQuery] = useState(searchParamQuery);
  const [selectedAirline, setSelectedAirline] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedTerminal, setSelectedTerminal] = useState('');
  const [selectedGate, setSelectedGate] = useState('');
  const [sortBy, setSortBy] = useState<'time-asc' | 'time-desc'>('time-asc');
  
  // Skeleton loader simulation
  const [isLoading, setIsLoading] = useState(false);

  // Sync booking count
  const updateBookingCount = () => {
    const saved = localStorage.getItem('skybridge_flight_bookings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setBookingCount(parsed.filter((b: any) => b.status === 'Confirmed').length);
      } catch (e) {
        setBookingCount(0);
      }
    } else {
      setBookingCount(0);
    }
  };

  useEffect(() => {
    updateBookingCount();
  }, [viewMode]);

  // Sync route query search params with state
  useEffect(() => {
    if (searchParamQuery) {
      setSearchQuery(searchParamQuery);
    }
  }, [searchParamQuery]);

  // Simulate server query loader when filter states modify
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4500 / 10); // 450ms quick premium feedback feel
    return () => clearTimeout(timer);
  }, [activeTab, selectedAirline, selectedStatus, selectedTerminal, selectedGate, sortBy, searchQuery]);

  // Filter flights based on selections
  const filteredFlights = MOCK_FLIGHTS.filter((flight) => {
    // Tab filter
    if (flight.type !== activeTab) return false;

    // Search query (number, origin/destination)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNum = flight.flightNumber.toLowerCase().includes(q);
      const matchDest = flight.destination.toLowerCase().includes(q);
      const matchOrig = flight.origin.toLowerCase().includes(q);
      const matchAir = flight.airline.toLowerCase().includes(q);
      if (!matchNum && !matchDest && !matchOrig && !matchAir) return false;
    }

    // Airline filter
    if (selectedAirline && flight.airline !== selectedAirline) return false;

    // Status filter
    if (selectedStatus && flight.status !== selectedStatus) return false;

    // Terminal filter
    if (selectedTerminal && flight.terminal !== selectedTerminal) return false;

    // Gate filter
    if (selectedGate && !flight.gate.toLowerCase().includes(selectedGate.toLowerCase())) return false;

    return true;
  });

  // Sort flights by scheduled time
  const sortedFlights = [...filteredFlights].sort((a, b) => {
    const timeA = a.scheduledTime.replace(':', '');
    const timeB = b.scheduledTime.replace(':', '');
    if (sortBy === 'time-asc') {
      return timeA.localeCompare(timeB);
    } else {
      return timeB.localeCompare(timeA);
    }
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedAirline('');
    setSelectedStatus('');
    setSelectedTerminal('');
    setSelectedGate('');
    setSortBy('time-asc');
    setSearchParams({});
  };

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 dark:border-slate-800 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white font-display tracking-tight flex items-center space-x-3">
              <PlaneTakeoff className="w-8 h-8 text-brand-sky rotate-45" />
              <span>Real-Time Flight Information Display (FIDS)</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-3xl font-light">
              Official SkyBridge flight tracker dashboard. Track domestic, regional African, and international departures and arrivals. All schedules are synchronized in Local SBA Time (GMT+1).
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center space-x-1.5 transition-colors self-start md:self-end"
            id="fids-reset-filters-btn"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>

        {/* Navigation Mode Tabs (FIDS vs Booking vs My Bookings) */}
        <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl mb-8 shadow-sm max-w-lg transition-colors">
          <button
            onClick={() => { setViewMode('tracker'); setBookingFlightId(null); }}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
              viewMode === 'tracker'
                ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy shadow-md'
                : 'text-slate-500 hover:text-brand-navy dark:hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Live Status Board</span>
          </button>
          <button
            onClick={() => { setViewMode('booking'); setBookingFlightId(null); }}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
              viewMode === 'booking'
                ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy shadow-md'
                : 'text-slate-500 hover:text-brand-navy dark:hover:text-white'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Book a Flight</span>
          </button>
          <button
            onClick={() => { setViewMode('my-bookings'); setBookingFlightId(null); }}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 relative ${
              viewMode === 'my-bookings'
                ? 'bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy shadow-md'
                : 'text-slate-500 hover:text-brand-navy dark:hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>My Bookings</span>
            {bookingCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center shadow-md animate-pulse">
                {bookingCount}
              </span>
            )}
          </button>
        </div>

        {/* Dynamic Mode view render */}
        {viewMode === 'booking' && (
          <FlightBookingSystem 
            initialFlightId={bookingFlightId || undefined} 
            onCloseInitialFlight={() => setBookingFlightId(null)}
            onBookingComplete={updateBookingCount}
          />
        )}

        {viewMode === 'my-bookings' && (
          <MyFlightBookings 
            onNavigateToBooking={() => setViewMode('booking')}
            onBookingsUpdated={updateBookingCount}
          />
        )}

        {viewMode === 'tracker' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR FILTERS CONTROL */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5 transition-colors shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Filter className="w-4 h-4" />
              <span>Filter Flight Deck</span>
            </h2>

            {/* Tab selection in sidebar */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Flight Context</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setActiveTab('Departure')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 border ${
                    activeTab === 'Departure'
                      ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                      : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  id="tab-btn-departures"
                >
                  <PlaneTakeoff className="w-3.5 h-3.5 rotate-45" />
                  <span>Departing</span>
                </button>
                <button
                  onClick={() => setActiveTab('Arrival')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 border ${
                    activeTab === 'Arrival'
                      ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                      : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  id="tab-btn-arrivals"
                >
                  <PlaneLanding className="w-3.5 h-3.5 -rotate-45" />
                  <span>Arriving</span>
                </button>
              </div>
            </div>

            {/* Search input */}
            <div className="space-y-1.5">
              <label htmlFor="search-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  id="search-input"
                  type="text"
                  placeholder="Flight code or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-all"
                />
              </div>
            </div>

            {/* Airline Dropdown */}
            <div className="space-y-1.5">
              <label htmlFor="airline-select" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Airline Carriers</label>
              <select
                id="airline-select"
                value={selectedAirline}
                onChange={(e) => setSelectedAirline(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-all"
              >
                <option value="">All Airline Carriers</option>
                {AIRLINES.map((al) => (
                  <option key={al} value={al}>{al}</option>
                ))}
              </select>
            </div>

            {/* Status Dropdown */}
            <div className="space-y-1.5">
              <label htmlFor="status-select" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Flight Status</label>
              <select
                id="status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-all"
              >
                <option value="">All Statuses</option>
                {STATUSES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            {/* Terminal Selector */}
            <div className="space-y-1.5">
              <label htmlFor="terminal-select" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider font-sans">Terminal Gates Zone</label>
              <select
                id="terminal-select"
                value={selectedTerminal}
                onChange={(e) => setSelectedTerminal(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-all"
              >
                <option value="">All Terminals</option>
                {TERMINALS.map((term) => (
                  <option key={term} value={term}>Terminal {term}</option>
                ))}
              </select>
            </div>

            {/* Gate Search */}
            <div className="space-y-1.5">
              <label htmlFor="gate-input" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Specific Gate</label>
              <input
                id="gate-input"
                type="text"
                placeholder="e.g. B12, C05"
                value={selectedGate}
                onChange={(e) => setSelectedGate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-all"
              />
            </div>

            {/* Sort Time Direction */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Chronology</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSortBy('time-asc')}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold uppercase transition-all flex items-center justify-center space-x-1 border ${
                    sortBy === 'time-asc'
                      ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                      : 'border-transparent text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                  title="Ascending time"
                >
                  <Clock className="w-3.5 h-3.5 mr-0.5" />
                  <span>Earliest</span>
                </button>
                <button
                  onClick={() => setSortBy('time-desc')}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold uppercase transition-all flex items-center justify-center space-x-1 border ${
                    sortBy === 'time-desc'
                      ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                      : 'border-transparent text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                  title="Descending time"
                >
                  <ArrowUpDown className="w-3.5 h-3.5 mr-0.5" />
                  <span>Latest</span>
                </button>
              </div>
            </div>

          </div>

          {/* MAIN FIDS DATATABLE */}
          <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden transition-colors">
            
            {/* Table Header / Metadata status */}
            <div className="bg-slate-50 dark:bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <Hash className="w-4 h-4 text-slate-400" />
                <span>Showing {sortedFlights.length} Flights matching preferences</span>
              </span>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="hidden sm:inline font-mono">Telemetry feed active</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap" id="fids-table">
                <thead>
                  <tr className="bg-slate-100/40 dark:bg-slate-950/25 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4"><span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" /> Scheduled</span></th>
                    <th className="px-6 py-4">Flight</th>
                    <th className="px-6 py-4">Airline</th>
                    <th className="px-6 py-4">{activeTab === 'Departure' ? 'Destination' : 'Origin'}</th>
                    <th className="px-6 py-4 text-center"><span className="flex items-center justify-center"><Building className="w-3.5 h-3.5 mr-1" /> Terminal</span></th>
                    <th className="px-6 py-4 text-center">Gate</th>
                    <th className="px-6 py-4">Aircraft</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-right">Booking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {isLoading ? (
                    // Beautiful loading skeletons
                    Array.from({ length: 6 }).map((_, idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td className="px-6 py-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-12" /></td>
                        <td className="px-6 py-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-16" /></td>
                        <td className="px-6 py-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-24" /></td>
                        <td className="px-6 py-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-32" /></td>
                        <td className="px-6 py-5 text-center"><div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-md w-12 mx-auto" /></td>
                        <td className="px-6 py-5 text-center"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-8 mx-auto" /></td>
                        <td className="px-6 py-5"><div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-28" /></td>
                        <td className="px-6 py-5 text-center"><div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-20 mx-auto" /></td>
                        <td className="px-6 py-5 text-right flex justify-end"><div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-lg w-14" /></td>
                      </tr>
                    ))
                  ) : sortedFlights.length > 0 ? (
                    // Actual dynamic sorted rows
                    sortedFlights.map((flight) => (
                      <tr 
                        key={flight.id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-850/35 transition-colors group"
                      >
                        <td className="px-6 py-4.5 font-mono font-bold text-brand-navy dark:text-brand-sky">
                          {flight.scheduledTime}
                        </td>
                        <td className="px-6 py-4.5 font-extrabold font-mono text-slate-800 dark:text-white">
                          {flight.flightNumber}
                        </td>
                        <td className="px-6 py-4.5 font-medium flex items-center space-x-2">
                          {/* Airline logo abstract initial or bullet */}
                          <div className="w-5 h-5 rounded-full bg-brand-navy/5 dark:bg-white/5 border border-slate-200 dark:border-slate-800 text-[9px] font-bold text-slate-400 dark:text-slate-500 flex items-center justify-center font-mono">
                            {flight.airlineCode}
                          </div>
                          <span>{flight.airline}</span>
                        </td>
                        <td className="px-6 py-4.5 font-semibold text-slate-700 dark:text-slate-200">
                          {activeTab === 'Departure' ? flight.destination : flight.origin}
                        </td>
                        <td className="px-6 py-4.5 text-center">
                          <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs font-bold text-slate-600 dark:text-slate-300">
                            {flight.terminal}
                          </span>
                        </td>
                        <td className="px-6 py-4.5 text-center font-mono font-medium">
                          {flight.gate}
                        </td>
                        <td className="px-6 py-4.5 font-light text-xs text-slate-500 dark:text-slate-400">
                          {flight.aircraft || 'Commercial Aircraft'}
                        </td>
                        <td className="px-6 py-4.5 text-center">
                          <FlightStatusBadge status={flight.status} />
                        </td>
                        <td className="px-6 py-4.5 text-right">
                          {flight.status !== 'Departed' && flight.status !== 'Landed' && flight.status !== 'Cancelled' ? (
                            <button
                              onClick={() => {
                                setBookingFlightId(flight.id);
                                setViewMode('booking');
                              }}
                              className="px-3 py-1.5 bg-brand-navy hover:bg-brand-navy/90 dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-brand-sky/90 text-white text-[11px] font-bold uppercase rounded-lg shadow-sm transition-all flex items-center space-x-1 inline-flex"
                              id={`book-flight-btn-${flight.id}`}
                            >
                              <Ticket className="w-3 h-3" />
                              <span>Book Seat</span>
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono italic">Closed</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    // Empty search state
                    <tr>
                      <td colSpan={9} className="py-20 text-center">
                        <AlertTriangle className="w-10 h-10 text-brand-gold mx-auto mb-4 animate-bounce" />
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white">No Flights Found</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mt-1 font-light">
                          We couldn't locate any active flights matching <span className="font-semibold">"{searchQuery}"</span> under the currently selected filters.
                        </p>
                        <button
                          onClick={handleResetFilters}
                          className="mt-4 px-5 py-2.5 bg-brand-navy dark:bg-brand-sky text-white dark:text-brand-navy text-xs font-bold rounded-xl shadow-md"
                        >
                          Clear All Filters
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* FIDS bottom notes */}
            <div className="bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 p-4 text-xxs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono">
              <span className="text-center sm:text-left">
                ⚠️ Scheduled times might vary due to global weather grids. Please check gate information screens inside the terminal.
              </span>
              <span>
                FIDS v4.2 System Offline Simulated
              </span>
            </div>

          </div>

        </div>
        )}

      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Crown, Zap, UserCheck, Briefcase, Hotel, Bath, Building, Calendar, Clock, User, Mail, Phone, FileText, CheckCircle2, Ticket, X, CalendarCheck, HelpCircle, ShieldCheck, QrCode, AlertCircle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_SERVICES } from '../mockData';
import { AirportService, Booking } from '../types';
import MyServiceBookings from '../components/MyServiceBookings';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'Crown': Crown,
  'Zap': Zap,
  'UserCheck': UserCheck,
  'Briefcase': Briefcase,
  'Hotel': Hotel,
  'Bath': Bath,
  'Building': Building,
};

export default function AirportServices() {
  const [searchParams, setSearchParams] = useSearchParams();
  const bookParam = searchParams.get('book');

  // Bookings list state
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<AirportService | null>(null);
  const [activeTab, setActiveTab] = useState<'services' | 'bookings'>('services');

  // Form Fields
  const [passengerName, setPassengerName] = useState('');
  const [passengerEmail, setPassengerEmail] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Form Phase State
  const [bookingStep, setBookingStep] = useState<'form' | 'review' | 'success'>('form');
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load Bookings from localStorage
  const reloadBookings = () => {
    const saved = localStorage.getItem('skybridge_bookings');
    if (saved) {
      try {
        setMyBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse bookings from localStorage', e);
      }
    } else {
      setMyBookings([]);
    }
  };

  useEffect(() => {
    reloadBookings();
  }, []);

  // Watch URL parameters to launch booking automatically (e.g. from Home page or Command Palette)
  useEffect(() => {
    if (bookParam) {
      const matched = MOCK_SERVICES.find((s) => s.id === bookParam);
      if (matched) {
        handleOpenBooking(matched);
      }
    }
  }, [bookParam]);

  const handleOpenBooking = (svc: AirportService) => {
    setSelectedService(svc);
    setBookingStep('form');
    setFormError(null);
    setPassengerName('');
    setPassengerEmail('');
    setPassengerPhone('');
    setBookingDate('');
    setBookingTime('');
    setAdditionalNotes('');
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    const wasSuccessful = bookingStep === 'success';
    setIsBookingModalOpen(false);
    setSelectedService(null);
    setCreatedBooking(null);
    // Clear url query param
    setSearchParams({});
    if (wasSuccessful) {
      setActiveTab('bookings');
    }
  };

  // Move to review phase after first-level field checks
  const handleProceedToReview = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!passengerName.trim() || !passengerEmail.trim() || !passengerPhone.trim() || !bookingDate || !bookingTime) {
      setFormError('Please fill out all mandatory fields.');
      return;
    }

    // Email pattern validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(passengerEmail)) {
      setFormError('Provide a valid email structure (e.g. traveler@mail.com).');
      return;
    }

    setBookingStep('review');
  };

  // Create real ticket block, append to local storage
  const handleConfirmBookingSubmit = () => {
    if (!selectedService) return;
    setIsSubmitting(true);
    setFormError(null);

    // If simulated error email is selected
    if (passengerEmail.toLowerCase() === 'error@skybridge.com') {
      setTimeout(() => {
        setFormError('Simulated server connection failure. Reservation database rejected payload.');
        setIsSubmitting(false);
      }, 1000);
      return;
    }

    setTimeout(() => {
      // Generate unique reference ID
      const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
      const reference = `SB-${randomPart}`;

      const newBooking: Booking = {
        id: `bkg-${Date.now()}`,
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        date: bookingDate,
        time: bookingTime,
        passengerName,
        passengerEmail,
        passengerPhone,
        additionalNotes,
        bookingReference: reference,
        createdAt: new Date().toLocaleDateString(),
      };

      const updatedBookings = [newBooking, ...myBookings];
      setMyBookings(updatedBookings);
      localStorage.setItem('skybridge_bookings', JSON.stringify(updatedBookings));

      setCreatedBooking(newBooking);
      setBookingStep('success');
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Elite Hospitality</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Premium Airport Services & Lounge Booking
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Indulge in pre-bookable luxury concierges and VIP lounge systems. Secure private suites, skip immigration lines with host-led priority clearances, hire heavy luggage porters, or book professional in-terminal business centers.
          </p>
        </div>

        {/* Navigation Mode Tabs */}
        <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl mb-8 shadow-sm max-w-md transition-colors mx-auto md:mx-0">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'services'
                ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy shadow-md'
                : 'text-slate-500 hover:text-brand-navy dark:hover:text-white'
            }`}
          >
            <Crown className="w-4 h-4" />
            <span>Luxury Services</span>
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 relative ${
              activeTab === 'bookings'
                ? 'bg-brand-navy text-white dark:bg-brand-gold dark:text-brand-navy shadow-md'
                : 'text-slate-500 hover:text-brand-navy dark:hover:text-white'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>My Bookings</span>
            {myBookings.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-navy w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center shadow-md animate-pulse">
                {myBookings.length}
              </span>
            )}
          </button>
        </div>

        {/* Dynamic View render */}
        {activeTab === 'bookings' ? (
          <MyServiceBookings 
            onNavigateToBooking={() => setActiveTab('services')}
            onBookingsUpdated={reloadBookings}
          />
        ) : (
          /* Service Directory list cards */
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {MOCK_SERVICES.map((svc) => {
            const Icon = ICON_MAP[svc.iconName] || Crown;
            return (
              <div 
                key={svc.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all group"
                id={`service-card-${svc.id}`}
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-950">
                    <img 
                      src={svc.image} 
                      alt={svc.name} 
                      className="w-full h-full object-cover group-hover:scale-103 transition-all duration-550"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-brand-gold rounded-xl shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-brand-gold font-mono shadow-md">
                      From ${svc.price} USD
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white group-hover:text-brand-sky transition-colors">
                      {svc.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-light font-sans">
                      {svc.description}
                    </p>
                    
                    {/* Facility highlights checklist */}
                    <div className="mt-4 space-y-1.5">
                      {svc.details.map((detail, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xxs text-slate-500">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky shrink-0 mt-0.5" />
                          <span className="font-light leading-snug">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <span className="text-xxs text-slate-400 font-medium">Fully certified operations</span>
                  <button
                    onClick={() => handleOpenBooking(svc)}
                    className="px-4.5 py-2.5 bg-brand-navy hover:bg-slate-800 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 text-xs font-bold rounded-xl shadow transition-colors"
                    id={`btn-book-service-${svc.id}`}
                  >
                    Request Reservation
                  </button>
                </div>
              </div>
            );
          })}
        </section>
        )}

      </div>

      {/* 1. BOOKING REGISTRY MODAL OVERLAY */}
      <AnimatePresence>
        {isBookingModalOpen && selectedService && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseBookingModal}
              className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden transition-all text-slate-800 dark:text-slate-100 z-10"
              role="dialog"
              aria-modal="true"
            >
              
              {/* Modal Header */}
              <div className="bg-slate-50 dark:bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-2.5">
                  <Crown className="w-5 h-5 text-brand-gold shrink-0" />
                  <span className="font-extrabold text-sm sm:text-base font-display text-brand-navy dark:text-white uppercase tracking-wider">
                    SBA Premium Booking Console
                  </span>
                </div>
                <button
                  onClick={handleCloseBookingModal}
                  className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Step indicator */}
              <div className="bg-slate-100/50 dark:bg-slate-950/20 px-6 py-2.5 flex items-center justify-center border-b border-slate-200 dark:border-slate-850 text-xxs font-bold text-slate-400 uppercase tracking-widest gap-2">
                <span className={bookingStep === 'form' ? 'text-brand-sky' : 'text-slate-300'}>01 Passenger Form</span>
                <ChevronRight className="w-3 h-3 text-slate-300" />
                <span className={bookingStep === 'review' ? 'text-brand-sky' : 'text-slate-300'}>02 Review Data</span>
                <ChevronRight className="w-3 h-3 text-slate-300" />
                <span className={bookingStep === 'success' ? 'text-brand-sky' : 'text-slate-300'}>03 Print Pass Ticket</span>
              </div>

              {/* Scrollable Container */}
              <div className="p-6 max-h-[480px] overflow-y-auto space-y-4">
                
                {/* Form Error Alert */}
                {formError && (
                  <div className="flex items-start space-x-2 text-rose-600 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 p-3.5 rounded-xl">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* STEP 01: FORM FILL */}
                {bookingStep === 'form' && (
                  <form onSubmit={handleProceedToReview} className="space-y-4" id="booking-passenger-form">
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850/60 mb-2">
                      <span className="block text-xxs font-bold uppercase text-brand-gold font-mono">Requesting Access To:</span>
                      <h3 className="font-bold text-sm text-slate-800 dark:text-white mt-1">{selectedService.name}</h3>
                      <span className="block text-xxs text-slate-400 font-medium mt-1">Cost: ${selectedService.price} USD per pass guest</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Full Passenger Name *</label>
                        <input
                          type="text"
                          value={passengerName}
                          onChange={(e) => setPassengerName(e.target.value)}
                          placeholder="e.g. Adebayo Balogun"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Passenger Email *</label>
                        <input
                          type="email"
                          value={passengerEmail}
                          onChange={(e) => setPassengerEmail(e.target.value)}
                          placeholder="e.g. adebayo@skybridge.com"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xxs font-semibold uppercase text-slate-400">Contact Telephone *</label>
                        <input
                          type="tel"
                          value={passengerPhone}
                          onChange={(e) => setPassengerPhone(e.target.value)}
                          placeholder="e.g. +234 803 XXXXX"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xxs font-semibold uppercase text-slate-400">Service Date *</label>
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xxs font-semibold uppercase text-slate-400">Arrival Time *</label>
                          <input
                            type="time"
                            value={bookingTime}
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                            onChange={(e) => setBookingTime(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xxs font-semibold uppercase text-slate-400">Additional Instructions (Optional)</label>
                      <textarea
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        placeholder="Detail wheelchair assistance, terminal gates, food allergies, or child companion rules..."
                        rows={2.5}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 mt-1"
                      />
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy font-bold rounded-xl text-xs"
                        id="booking-next-btn"
                      >
                        Proceed To Review Details
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 02: REVIEW DETAILS */}
                {bookingStep === 'review' && (
                  <div className="space-y-4">
                    <div className="text-xs text-slate-500 font-light mb-2">
                      Review your passport details and service schedule prior to submitting your formal reservation to the airport registry queue.
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-200 dark:border-slate-800 p-4 divide-y divide-slate-100 dark:divide-slate-850 space-y-2 text-xs">
                      <div className="flex justify-between py-1.5"><span className="text-slate-400">Premium Service:</span> <span className="font-bold text-right text-brand-navy dark:text-white">{selectedService.name}</span></div>
                      <div className="flex justify-between py-1.5"><span className="text-slate-400">Passenger Guest:</span> <span className="font-bold text-right">{passengerName}</span></div>
                      <div className="flex justify-between py-1.5"><span className="text-slate-400">Email Address:</span> <span className="font-mono font-bold text-right">{passengerEmail}</span></div>
                      <div className="flex justify-between py-1.5"><span className="text-slate-400">Contact Mobile:</span> <span className="font-mono font-bold text-right">{passengerPhone}</span></div>
                      <div className="flex justify-between py-1.5"><span className="text-slate-400">Schedule:</span> <span className="font-bold text-right">{bookingDate} @ {bookingTime} (SBA Local)</span></div>
                      {additionalNotes.trim() && (
                        <div className="flex justify-between py-1.5"><span className="text-slate-400">Instructions:</span> <span className="font-light text-right max-w-xs">{additionalNotes}</span></div>
                      )}
                      <div className="flex justify-between py-1.5 pt-3"><span className="text-slate-400 font-bold">Total Cost (Paid):</span> <span className="font-mono font-extrabold text-base text-emerald-600 dark:text-emerald-400">${selectedService.price}.00 USD</span></div>
                    </div>

                    <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                      <button
                        onClick={() => setBookingStep('form')}
                        className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold rounded-xl"
                        id="booking-back-btn"
                        disabled={isSubmitting}
                      >
                        Edit Details
                      </button>
                      <button
                        onClick={handleConfirmBookingSubmit}
                        className="px-6 py-2.5 bg-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy font-bold rounded-xl shadow-md flex items-center space-x-1.5"
                        id="booking-confirm-btn"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
                            <span>Dispatching telemetry...</span>
                          </>
                        ) : (
                          <span>Submit & Confirm Ticket</span>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 03: CONFIRMATION SUCCESS PASSPORT SCREEN */}
                {bookingStep === 'success' && createdBooking && (
                  <div className="space-y-6 text-center py-4">
                    
                    <div className="inline-flex p-3 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-slate-800 dark:text-white">Reservation Confirmed!</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
                        Your VIP boarding ticket was compiled successfully. Present this pass or barcode to airport personnel upon arrival.
                      </p>
                    </div>

                    {/* BOARDING PASS DESIGNS */}
                    <div className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 text-left overflow-hidden relative shadow-md font-sans">
                      <div className="bg-brand-navy p-3 text-white flex justify-between items-center">
                        <span className="text-[10px] font-bold uppercase tracking-widest font-display text-brand-sky">SkyBridge VIP Pass</span>
                        <span className="text-[10px] font-mono font-bold text-brand-gold">{createdBooking.bookingReference}</span>
                      </div>
                      
                      <div className="p-4 space-y-3.5 text-xs">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase">SERVICE</span>
                            <span className="font-bold block truncate text-brand-navy dark:text-white leading-tight">{createdBooking.serviceName}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase">PASSENGER GUEST</span>
                            <span className="font-bold block truncate text-slate-800 dark:text-slate-200 leading-tight">{createdBooking.passengerName}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 border-t border-dashed border-slate-200 dark:border-slate-850 pt-3">
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase">SCHEDULE</span>
                            <span className="font-bold block truncate font-mono">{createdBooking.date}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-400 uppercase">TIME (SBA)</span>
                            <span className="font-bold block truncate font-mono">{createdBooking.time}</span>
                          </div>
                          <div className="text-right">
                            <span className="block text-[9px] text-slate-400 uppercase">GATE ZONE</span>
                            <span className="font-bold block text-brand-gold font-mono uppercase">VIP TRANSIT</span>
                          </div>
                        </div>

                        {/* Barcode / QR placeholder mock */}
                        <div className="flex items-center justify-center p-3.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg mt-3">
                          <QrCode className="w-20 h-20 text-slate-800 dark:text-white shrink-0 mr-4" />
                          <div className="text-xxs text-slate-400 leading-relaxed font-mono">
                            <span className="block font-bold text-slate-800 dark:text-white">QR RECOVERY SCANNER</span>
                            <span className="block mt-0.5">SHA256: {createdBooking.bookingReference}</span>
                            <span className="block text-emerald-500 font-semibold mt-1">STATUS: Active Gate pass</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={handleCloseBookingModal}
                        className="w-full py-2.5 bg-brand-navy hover:bg-slate-800 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-sky-400 font-bold rounded-xl text-xs"
                        id="booking-confirm-close-btn"
                      >
                        Done & Close Panel
                      </button>
                    </div>

                  </div>
                )}

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

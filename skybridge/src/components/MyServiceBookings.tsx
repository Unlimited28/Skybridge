import React, { useState, useEffect } from 'react';
import { 
  Ticket, Calendar, Clock, User, Mail, Phone, FileText, 
  Trash2, QrCode, ShieldCheck, CheckCircle, X, Printer, 
  ChevronRight, ArrowRight, AlertTriangle, Sparkles, Building
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';

interface MyServiceBookingsProps {
  onNavigateToBooking?: () => void;
  onBookingsUpdated?: () => void;
}

export default function MyServiceBookings({ onNavigateToBooking, onBookingsUpdated }: MyServiceBookingsProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  // Load service bookings from LocalStorage
  const loadBookings = () => {
    const saved = localStorage.getItem('skybridge_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        setBookings([]);
      }
    } else {
      setBookings([]);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // Sync back to local storage and update parent state if callback provided
  const syncBookings = (updated: Booking[]) => {
    setBookings(updated);
    localStorage.setItem('skybridge_bookings', JSON.stringify(updated));
    if (onBookingsUpdated) {
      onBookingsUpdated();
    }
  };

  const handleInitiateCancel = (bookingId: string) => {
    setCancellingId(bookingId);
  };

  const handleConfirmCancel = () => {
    if (!cancellingId) return;
    const updated = bookings.filter(b => b.id !== cancellingId);
    syncBookings(updated);
    
    if (selectedBooking?.id === cancellingId) {
      setSelectedBooking(null);
    }
    setCancellingId(null);
  };

  const getServiceTypeIcon = (serviceName: string) => {
    const name = serviceName.toLowerCase();
    if (name.includes('lounge') || name.includes('suite')) return <Building className="w-5 h-5 text-brand-gold" />;
    return <Sparkles className="w-5 h-5 text-brand-sky" />;
  };

  return (
    <div className="space-y-6" id="my-service-bookings">
      
      {/* Section Subheader */}
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h2 className="text-lg font-bold text-brand-navy dark:text-white font-display flex items-center space-x-2">
          <Ticket className="w-5 h-5 text-brand-gold" />
          <span>My Premium Service Passes & VIP Access Keys</span>
        </h2>
        <p className="text-slate-400 text-xs mt-0.5">Manage premium lounge reservations, priority concierge services, and digital terminal gate passes.</p>
      </div>

      {bookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <motion.div 
              key={booking.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-brand-gold/60 dark:hover:border-brand-gold/40 hover:shadow-md transition-all group"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                  <span className="font-mono text-xs font-bold text-brand-gold tracking-wider">
                    {booking.bookingReference}
                  </span>
                  <div className="flex items-center space-x-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-emerald-500 font-mono font-bold uppercase tracking-wider">Active Pass</span>
                  </div>
                </div>

                {/* Service Info */}
                <div className="flex items-start space-x-3 mb-4">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850">
                    {getServiceTypeIcon(booking.serviceName)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-sm text-slate-800 dark:text-white truncate group-hover:text-brand-gold transition-colors">
                      {booking.serviceName}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Premium Airport Hospitality</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-2 text-xxs font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-150 dark:border-slate-800/60 mb-4 text-slate-500 dark:text-slate-400">
                  <div>
                    <span className="block text-[8px] text-slate-400 uppercase">Passenger</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300 truncate block">
                      {booking.passengerName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-slate-400 uppercase">Date</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {booking.date}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <span className="block text-[8px] text-slate-400 uppercase">Time</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {booking.time}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <span className="block text-[8px] text-slate-400 uppercase">Status</span>
                    <span className="font-bold text-emerald-500">Confirmed</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs mt-2">
                <button
                  onClick={() => handleInitiateCancel(booking.id)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                  title="Cancel VIP reservation"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={() => setSelectedBooking(booking)}
                  className="px-3.5 py-1.5 bg-brand-navy dark:bg-brand-gold dark:text-brand-navy hover:opacity-95 font-bold rounded-xl text-white text-xxs flex items-center space-x-1 transition-all shadow-sm"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Digital Pass</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/40">
          <Ticket className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">No Service Bookings</h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs max-w-sm mx-auto mt-1 font-light leading-relaxed">
            You currently have no active VIP lounge accesses or premium concierge reservations. Reserve custom terminal experiences to generate digital validation passes.
          </p>
          {onNavigateToBooking && (
            <button
              onClick={onNavigateToBooking}
              className="mt-5 px-5 py-2.5 bg-brand-navy dark:bg-brand-gold dark:text-brand-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all inline-flex items-center space-x-1.5 hover:shadow-lg"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* 1. DIGITAL PASS TICKET EXPAND MODAL */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-gradient-to-br from-brand-navy to-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800 p-0 text-left"
            >
              
              {/* Top Close Bar */}
              <div className="bg-slate-950/40 px-6 py-4 flex items-center justify-between border-b border-white/5">
                <span className="text-xs font-bold font-mono uppercase tracking-widest text-brand-gold">Airport VIP Pass</span>
                <button 
                  onClick={() => setSelectedBooking(null)}
                  className="text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Pass Content */}
              <div className="p-6 space-y-6">
                
                {/* Header Information */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Service booked</span>
                    <h3 className="text-lg font-extrabold text-white mt-0.5 tracking-tight">{selectedBooking.serviceName}</h3>
                  </div>
                  <div className="bg-brand-gold/15 text-brand-gold border border-brand-gold/30 rounded-xl px-2.5 py-1 text-center font-mono text-[10px] font-bold uppercase tracking-wider">
                    VIP ACCESS
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-white/5 py-4 text-xs font-mono">
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">PASSENGER NAME</span>
                    <span className="block font-bold text-white truncate max-w-[150px]">{selectedBooking.passengerName}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">DATE OF SERVICE</span>
                    <span className="block font-bold text-white">{selectedBooking.date}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">BOOKING REFERENCE</span>
                    <span className="block font-bold text-brand-gold">{selectedBooking.bookingReference}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">SCHEDULED TIME</span>
                    <span className="block font-bold text-brand-sky">{selectedBooking.time}</span>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-300">
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">PHONE CONTACT</span>
                    <span className="block font-medium truncate">{selectedBooking.passengerPhone}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] text-slate-400 uppercase">EMAIL REGISTERED</span>
                    <span className="block font-medium truncate">{selectedBooking.passengerEmail}</span>
                  </div>
                  {selectedBooking.additionalNotes?.trim() && (
                    <div className="col-span-2">
                      <span className="block text-[9px] text-slate-400 uppercase">REMARKS & REQUESTS</span>
                      <p className="font-light text-xxs text-slate-400 leading-relaxed italic">{selectedBooking.additionalNotes}</p>
                    </div>
                  )}
                </div>

                {/* QR barcode */}
                <div className="border-t border-white/5 pt-5 flex flex-col items-center justify-center">
                  <div className="p-4 bg-white rounded-2xl shadow-inner flex flex-col items-center justify-center mb-2">
                    <QrCode className="w-32 h-32 text-brand-navy" />
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest mt-1">CONTACTLESS DIGITAL GATE-CHECK</span>
                  <div className="flex items-center text-[10px] font-semibold text-emerald-400 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                    <span>Validated Security Pass</span>
                  </div>
                </div>

              </div>

              {/* Print / Exit Bar */}
              <div className="bg-slate-950/40 p-4 border-t border-white/5 flex items-center justify-end space-x-3">
                <button 
                  onClick={() => window.print()}
                  className="px-4 py-2 border border-slate-800 hover:bg-white/5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Ticket</span>
                </button>
                <button 
                  onClick={() => setSelectedBooking(null)}
                  className="px-5 py-2 bg-brand-gold text-brand-navy font-bold rounded-xl text-xs uppercase tracking-wider hover:opacity-95"
                >
                  <span>Close</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. CUSTOM IN-APP CANCELLATION DIALOG BOX (Iframe Safe) */}
      <AnimatePresence>
        {cancellingId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-2xl p-6 text-left"
            >
              <div className="flex items-center space-x-3 text-red-500 mb-4">
                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                <h3 className="text-base font-bold font-display">Cancel Premium Service Reservation?</h3>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light mb-4">
                Are you sure you want to cancel this VIP airport service reservation? This will release the pre-booked resources and delete the gate-pass validation ticket from your SkyBridge system.
              </p>

              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 text-xs font-mono space-y-2 text-slate-600 dark:text-slate-400 mb-6">
                <div className="flex justify-between">
                  <span>Remittance Terms:</span>
                  <span className="font-bold text-emerald-500">100% Fully Refundable</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Penalty:</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">$0.00 USD</span>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setCancellingId(null);
                  }}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl transition-all"
                >
                  Keep Reservation
                </button>
                <button
                  type="button"
                  onClick={handleConfirmCancel}
                  className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold uppercase rounded-xl transition-all shadow-md shadow-red-500/15"
                >
                  Cancel Booking Pass
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

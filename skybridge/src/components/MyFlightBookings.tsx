import React, { useState, useEffect } from 'react';
import { 
  Ticket, Calendar, Clock, Armchair, AlertTriangle, 
  Trash2, QrCode, ShieldCheck, Plane, CheckCircle, 
  X, Printer, ChevronRight, User, Eye
} from 'lucide-react';
import { FlightBooking } from '../types';

interface MyFlightBookingsProps {
  onNavigateToBooking: () => void;
  // Triggered when a booking count changes so we can sync headers if needed
  onBookingsUpdated?: () => void;
}

export default function MyFlightBookings({ onNavigateToBooking, onBookingsUpdated }: MyFlightBookingsProps) {
  const [bookings, setBookings] = useState<FlightBooking[]>([]);
  const [selectedPass, setSelectedPass] = useState<FlightBooking | null>(null);
  
  // Cancellation confirm states
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [refundCalculation, setRefundCalculation] = useState<{ refund: number; fee: number } | null>(null);

  // Load bookings from LocalStorage
  const loadBookings = () => {
    const saved = localStorage.getItem('skybridge_flight_bookings');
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

  // Sync back to parent when updated
  const syncBookings = (updated: FlightBooking[]) => {
    setBookings(updated);
    localStorage.setItem('skybridge_flight_bookings', JSON.stringify(updated));
    if (onBookingsUpdated) onBookingsUpdated();
  };

  // Trigger cancel flow with refund calculation according to Terms (24 hours check)
  const handleInitiateCancel = (booking: FlightBooking) => {
    setCancellingId(booking.id);
    
    // Simulate checking if departure date is within 24 hours
    // (Our default mock dates are 2 days away, so usually full refund, but let's calculate randomly for realism or based on the date)
    const departureTime = new Date(`${booking.date}T${booking.scheduledTime}:00`).getTime();
    const now = Date.now();
    const hoursDifference = (departureTime - now) / (1000 * 60 * 60);

    const isInside24Hours = hoursDifference < 24;
    const price = booking.price;
    const fee = isInside24Hours ? Math.round(price * 0.5) : 0;
    const refund = price - fee;

    setRefundCalculation({ refund, fee });
  };

  const handleConfirmCancel = () => {
    if (!cancellingId) return;

    const updated = bookings.map(b => {
      if (b.id === cancellingId) {
        return { ...b, status: 'Cancelled' as const };
      }
      return b;
    });

    syncBookings(updated);
    setCancellingId(null);
    setRefundCalculation(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h2 className="text-lg font-bold text-brand-navy dark:text-white font-display flex items-center space-x-2">
          <Ticket className="w-5 h-5 text-brand-sky" />
          <span>My Passenger Bookings & Boarding Passes</span>
        </h2>
        <p className="text-slate-400 text-xs mt-0.5">Manage flights, download electronic gates tickets, and review compliance histories.</p>
      </div>

      {bookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'Cancelled';
            return (
              <div 
                key={booking.id} 
                className={`border rounded-2xl p-5 bg-white dark:bg-slate-900 transition-all flex flex-col justify-between ${
                  isCancelled 
                    ? 'border-red-200 dark:border-red-950/40 opacity-75' 
                    : 'border-slate-200 dark:border-slate-800 hover:border-brand-sky dark:hover:border-brand-sky/40 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-3 text-xs">
                    <span className="font-mono text-brand-gold font-bold">{booking.bookingReference}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider ${
                      isCancelled 
                        ? 'bg-red-500/10 text-red-500' 
                        : 'bg-emerald-500/10 text-emerald-500'
                    }`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-800 dark:text-white mb-4">
                    <div>
                      <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase">ORIGIN</span>
                      <span className="text-base font-extrabold font-mono tracking-tight">{booking.origin === 'SkyBridge (SBA)' ? 'SBA' : booking.origin.substring(0, 3).toUpperCase()}</span>
                      <span className="block text-xxs text-slate-400 truncate max-w-[100px]">{booking.origin}</span>
                    </div>

                    <div className="flex flex-col items-center flex-grow px-2">
                      <Plane className="w-4 h-4 text-slate-300 dark:text-slate-600 rotate-90" />
                      <div className="w-full h-px border-t border-dashed border-slate-200 dark:border-slate-800 my-1" />
                      <span className="text-[10px] text-slate-400 font-mono font-semibold">{booking.flightNumber}</span>
                    </div>

                    <div className="text-right">
                      <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase">DEST</span>
                      <span className="text-base font-extrabold font-mono tracking-tight">{booking.destination === 'SkyBridge (SBA)' ? 'SBA' : booking.destination.substring(0, 3).toUpperCase()}</span>
                      <span className="block text-xxs text-slate-400 truncate max-w-[100px]">{booking.destination}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-150 dark:border-slate-800/60 mb-4 text-slate-500 dark:text-slate-400">
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase">Passenger</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300 truncate block">{booking.passengerName}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase">Seat & Cabin</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">{booking.seatNumber} ({booking.cabinClass})</span>
                    </div>
                    <div className="mt-2">
                      <span className="block text-[9px] text-slate-400 uppercase">Date</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">{booking.date}</span>
                    </div>
                    <div className="mt-2">
                      <span className="block text-[9px] text-slate-400 uppercase">Departure</span>
                      <span className="font-bold text-brand-sky">{booking.scheduledTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                  <span className="font-bold font-mono text-slate-700 dark:text-slate-300">${booking.price}</span>
                  <div className="flex items-center space-x-2">
                    {!isCancelled && (
                      <>
                        <button
                          onClick={() => handleInitiateCancel(booking)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                          title="Cancel flight ticket reservation"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                        <button
                          onClick={() => setSelectedPass(booking)}
                          className="px-3.5 py-1.5 bg-brand-navy dark:bg-brand-sky dark:text-brand-navy hover:opacity-90 font-bold rounded-xl text-white text-xxs flex items-center space-x-1 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Boarding Pass</span>
                        </button>
                      </>
                    )}
                    {isCancelled && (
                      <span className="text-[10px] text-slate-400 uppercase font-bold font-mono">No Actions Available</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
          <Ticket className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">No Flights Booked</h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs max-w-sm mx-auto mt-1 font-light leading-relaxed">
            You currently have no active flight reservations tied to this client. Book your premium flights with SkyBridge airline partners to generate virtual check-in credentials.
          </p>
          <button
            onClick={onNavigateToBooking}
            className="mt-5 px-5 py-2.5 bg-brand-navy dark:bg-brand-sky dark:text-brand-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all inline-flex items-center space-x-1.5"
          >
            <span>Book a Flight Ticket</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* DETAILED BOARDING PASS MODAL POPUP */}
      {selectedPass && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="relative w-full max-w-xl bg-gradient-to-br from-brand-navy to-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800 p-0 text-left">
            
            {/* Top Close bar */}
            <div className="bg-slate-950/40 px-6 py-4 flex items-center justify-between border-b border-white/5">
              <span className="text-xs font-bold font-mono uppercase tracking-widest text-brand-sky">Passenger E-Pass</span>
              <button 
                onClick={() => setSelectedPass(null)}
                className="text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Boarding Pass details */}
            <div className="p-6 space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xxs text-slate-400 font-mono">ORIGIN</span>
                  <span className="block text-2xl font-extrabold font-mono text-white">SBA</span>
                  <span className="block text-[10px] text-slate-400">SkyBridge Int'l</span>
                </div>

                <div className="flex flex-col items-center flex-grow px-4">
                  <span className="text-[10px] font-bold tracking-widest text-brand-sky font-mono uppercase">{selectedPass.cabinClass}</span>
                  <div className="w-full h-px border-t border-dashed border-slate-600 my-1 relative">
                    <Plane className="w-4 h-4 text-brand-sky absolute -top-2 left-1/2 -translate-x-1/2 rotate-90" />
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono mt-0.5">{selectedPass.flightNumber}</span>
                </div>

                <div className="text-right">
                  <span className="block text-xxs text-slate-400 font-mono">DESTINATION</span>
                  <span className="block text-2xl font-extrabold font-mono text-white">
                    {selectedPass.destination.substring(0, 3).toUpperCase()}
                  </span>
                  <span className="block text-[10px] text-slate-400">{selectedPass.destination}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-b border-white/5 py-4 text-xs font-mono">
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">PASSENGER</span>
                  <span className="block font-bold text-white truncate max-w-[110px]">{selectedPass.passengerName}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">DATE</span>
                  <span className="block font-bold text-white">{selectedPass.date}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">DEPARTURE</span>
                  <span className="block font-bold text-brand-sky">{selectedPass.scheduledTime}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">SEAT</span>
                  <span className="block font-bold text-brand-gold text-sm">{selectedPass.seatNumber}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-xs font-mono">
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">TERMINAL</span>
                  <span className="block font-bold text-white">INT</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">GATE ZONE</span>
                  <span className="block font-bold text-white">B12</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">BOARDING TIME</span>
                  <span className="block font-bold text-white">
                    {(() => {
                      const [h, m] = selectedPass.scheduledTime.split(':').map(Number);
                      let bh = h;
                      let bm = m - 45;
                      if (bm < 0) {
                        bm += 60;
                        bh = (bh - 1 + 24) % 24;
                      }
                      return `${bh.toString().padStart(2, '0')}:${bm.toString().padStart(2, '0')}`;
                    })()}
                  </span>
                </div>
              </div>

              {/* Barcode */}
              <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-mono">BOOKING REFERENCE CODE</span>
                  <span className="block text-sm font-extrabold text-brand-sky font-mono tracking-widest">{selectedPass.bookingReference}</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="h-10 w-44 bg-white/10 rounded-md p-1.5 flex items-center justify-between">
                    {Array.from({ length: 32 }).map((_, i) => {
                      const width = i % 3 === 0 ? 'w-0.5' : i % 5 === 0 ? 'w-1.5' : 'w-1';
                      const color = i % 7 === 0 ? 'bg-transparent' : 'bg-slate-200';
                      return <div key={i} className={`h-full ${width} ${color}`} />;
                    })}
                  </div>
                  <span className="text-[8px] font-mono text-slate-500 mt-1">GATE-CHECK CONTACTLESS BARCODE</span>
                </div>
              </div>

            </div>

            {/* Print/Exit Bar */}
            <div className="bg-slate-950/40 p-4 border-t border-white/5 flex items-center justify-end space-x-3">
              <button 
                onClick={() => window.print()}
                className="px-4 py-2 border border-slate-800 hover:bg-white/5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Pass</span>
              </button>
              <button 
                onClick={() => setSelectedPass(null)}
                className="px-4 py-2 bg-brand-sky text-brand-navy font-bold rounded-xl text-xs uppercase tracking-wider hover:opacity-95"
              >
                <span>Close</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CANCELLATION DIALOG BOX */}
      {cancellingId && refundCalculation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-2xl p-6 text-left">
            <div className="flex items-center space-x-3 text-red-500 mb-4">
              <AlertTriangle className="w-6 h-6 flex-shrink-0" />
              <h3 className="text-base font-bold font-display">Cancel Flight Ticket Reservation?</h3>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light mb-4">
              According to the SkyBridge Airport Authority cancellation policies, flight ticket cancellations are fully refundable if requested outside 24 hours. Cancellations within 24 hours incur a 50% flat processing fee.
            </p>

            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 text-xs font-mono space-y-2 text-slate-600 dark:text-slate-400 mb-6">
              <div className="flex justify-between">
                <span>Original Ticket Price:</span>
                <span className="font-bold text-slate-800 dark:text-white">${refundCalculation.refund + refundCalculation.fee}</span>
              </div>
              <div className="flex justify-between">
                <span>Cancellation Processing Fee:</span>
                <span className="font-bold text-red-500">${refundCalculation.fee}</span>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-2 flex justify-between font-bold text-slate-800 dark:text-white">
                <span>Estimated Refund Remittance:</span>
                <span className="text-emerald-500">${refundCalculation.refund}</span>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setCancellingId(null);
                  setRefundCalculation(null);
                }}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl transition-all"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold uppercase rounded-xl transition-all shadow-md shadow-red-500/15"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

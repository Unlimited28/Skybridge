import React, { useState, useEffect } from 'react';
import { 
  Plane, Calendar, Users, Armchair, CreditCard, CheckCircle2, 
  QrCode, AlertCircle, ArrowRight, ChevronRight, ChevronLeft, 
  User, Mail, Phone, ShieldCheck, Ticket, Download, Printer, 
  X, Utensils, Crown, Check, Trash2, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_FLIGHTS } from '../mockData';
import { Flight, FlightBooking } from '../types';

// Pricing utility
export function getFlightPrice(flightNumber: string, cabinClass: 'Economy' | 'Business' | 'First'): number {
  let basePrice = 320;
  if (flightNumber.startsWith('EK')) basePrice = 580;
  else if (flightNumber.startsWith('QR')) basePrice = 550;
  else if (flightNumber.startsWith('BA')) basePrice = 620;
  else if (flightNumber.startsWith('LH')) basePrice = 590;
  else if (flightNumber.startsWith('SQ')) basePrice = 680;
  else if (flightNumber.startsWith('AF')) basePrice = 610;
  else if (flightNumber.startsWith('UA')) basePrice = 640;
  else if (flightNumber.startsWith('SBA')) basePrice = 2800; // SkyBridge VIP Jet

  if (cabinClass === 'Business') return Math.round(basePrice * 2.8);
  if (cabinClass === 'First') return Math.round(basePrice * 5.2);
  return basePrice;
}

// Generate seat maps based on cabin class
function generateSeatMap(cabinClass: 'Economy' | 'Business' | 'First') {
  const rows = cabinClass === 'First' ? 4 : cabinClass === 'Business' ? 6 : 20;
  const seatsPerRow = cabinClass === 'First' ? ['A', 'C', 'D', 'F'] : cabinClass === 'Business' ? ['A', 'C', 'D', 'F'] : ['A', 'B', 'C', 'D', 'E', 'F'];
  const startRow = cabinClass === 'First' ? 1 : cabinClass === 'Business' ? 5 : 12;

  const map = [];
  for (let r = startRow; r < startRow + rows; r++) {
    for (const letter of seatsPerRow) {
      // Simulate 35% of seats being occupied
      const isOccupied = Math.random() < 0.35;
      map.push({
        id: `${r}${letter}`,
        row: r,
        letter,
        isOccupied,
      });
    }
  }
  return map;
}

interface FlightBookingSystemProps {
  onBookingComplete?: () => void;
  initialFlightId?: string;
  onCloseInitialFlight?: () => void;
}

export default function FlightBookingSystem({ onBookingComplete, initialFlightId, onCloseInitialFlight }: FlightBookingSystemProps) {
  // Booking Wizard States: 'search' | 'results' | 'passenger' | 'payment' | 'success'
  const [step, setStep] = useState<'search' | 'results' | 'passenger' | 'payment' | 'success'>('search');

  // Search parameters
  const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way');
  const [origin, setOrigin] = useState('SkyBridge (SBA)');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 2); // Set departure to 2 days from now
    return today.toISOString().split('T')[0];
  });
  const [returnDate, setReturnDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 9); // Set return to 9 days from now
    return today.toISOString().split('T')[0];
  });
  const [passengerCount, setPassengerCount] = useState(1);
  const [cabinClass, setCabinClass] = useState<'Economy' | 'Business' | 'First'>('Economy');

  // Query Results
  const [availableFlights, setAvailableFlights] = useState<Flight[]>([]);
  const [selectedOutboundFlight, setSelectedOutboundFlight] = useState<Flight | null>(null);
  const [selectedReturnFlight, setSelectedReturnFlight] = useState<Flight | null>(null);
  const [searchTriggered, setSearchTriggered] = useState(false);

  // Seat selection map
  const [outboundSeatMap, setOutboundSeatMap] = useState<any[]>([]);
  const [selectedSeat, setSelectedSeat] = useState<string>('');

  // Passenger data state
  const [passengerName, setPassengerName] = useState('');
  const [passengerEmail, setPassengerEmail] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [mealPreference, setMealPreference] = useState('Standard');

  // Credit card state
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Completed booking confirmation data
  const [confirmedBooking, setConfirmedBooking] = useState<FlightBooking | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Dynamically obtain destination hubs from MOCK_FLIGHTS
  const SBA_DESTINATIONS = Array.from(new Set(MOCK_FLIGHTS.map(f => f.type === 'Departure' ? f.destination : f.origin)))
    .filter(city => city !== 'SkyBridge (SBA)')
    .sort();

  // Handle Initial Flight Pre-selection (e.g. from FIDS "Book Seat" click)
  useEffect(() => {
    if (initialFlightId) {
      const flight = MOCK_FLIGHTS.find(f => f.id === initialFlightId);
      if (flight) {
        if (flight.type === 'Departure') {
          setOrigin('SkyBridge (SBA)');
          setDestination(flight.destination);
        } else {
          setOrigin(flight.origin);
          setDestination('SkyBridge (SBA)');
        }
        
        setSelectedOutboundFlight(flight);
        setOutboundSeatMap(generateSeatMap(cabinClass));
        setSelectedSeat('');
        setStep('passenger');
      }
    }
  }, [initialFlightId]);

  // Handle search click
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTriggered(true);

    // Find matches in MOCK_FLIGHTS
    const matches = MOCK_FLIGHTS.filter(flight => {
      // Outbound check
      if (origin === 'SkyBridge (SBA)') {
        return flight.type === 'Departure' && flight.destination === destination;
      } else {
        return flight.type === 'Arrival' && flight.origin === origin;
      }
    });

    setAvailableFlights(matches);
    setStep('results');
  };

  const handleSelectFlight = (flight: Flight) => {
    setSelectedOutboundFlight(flight);
    setOutboundSeatMap(generateSeatMap(cabinClass));
    setSelectedSeat('');
    setStep('passenger');
  };

  const handlePassengerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeat) {
      alert('Please select an aircraft seat to proceed.');
      return;
    }
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);

    // Simulate payment processing for 1.8 seconds
    setTimeout(() => {
      setIsProcessingPayment(false);
      if (!selectedOutboundFlight) return;

      const basePrice = getFlightPrice(selectedOutboundFlight.flightNumber, cabinClass);
      const totalPrice = basePrice * passengerCount;

      // Create booking reference
      const refCode = `SB-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      const bookingRecord: FlightBooking = {
        id: `fb-${Date.now()}`,
        flightId: selectedOutboundFlight.id,
        flightNumber: selectedOutboundFlight.flightNumber,
        airline: selectedOutboundFlight.airline,
        airlineCode: selectedOutboundFlight.airlineCode,
        origin: selectedOutboundFlight.type === 'Departure' ? 'SkyBridge (SBA)' : selectedOutboundFlight.origin,
        destination: selectedOutboundFlight.type === 'Departure' ? selectedOutboundFlight.destination : 'SkyBridge (SBA)',
        scheduledTime: selectedOutboundFlight.scheduledTime,
        date: departureDate,
        cabinClass,
        passengerName,
        passengerEmail,
        passengerPhone,
        passportNumber,
        seatNumber: selectedSeat,
        mealPreference,
        price: totalPrice,
        bookingReference: refCode,
        status: 'Confirmed',
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      const currentBookingsJson = localStorage.getItem('skybridge_flight_bookings');
      const currentBookings = currentBookingsJson ? JSON.parse(currentBookingsJson) : [];
      currentBookings.push(bookingRecord);
      localStorage.setItem('skybridge_flight_bookings', JSON.stringify(currentBookings));

      // Set confirmed data & advance
      setConfirmedBooking(bookingRecord);
      setStep('success');

      if (onBookingComplete) {
        onBookingComplete();
      }
    }, 1800);
  };

  const handleGoBack = () => {
    if (step === 'results') setStep('search');
    else if (step === 'passenger') {
      if (initialFlightId) {
        if (onCloseInitialFlight) onCloseInitialFlight();
        setStep('search');
      } else {
        setStep('results');
      }
    }
    else if (step === 'payment') setStep('passenger');
  };

  // Pricing calculations
  const singlePrice = selectedOutboundFlight ? getFlightPrice(selectedOutboundFlight.flightNumber, cabinClass) : 0;
  const subtotal = singlePrice * passengerCount;
  const taxesFees = Math.round(subtotal * 0.12 + 15);
  const totalCharge = subtotal + taxesFees;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl transition-colors">
      
      {/* Step Progress Indicator */}
      {step !== 'success' && (
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 mb-6 text-xs font-semibold text-slate-400">
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xxs transition-colors ${step === 'search' ? 'bg-brand-sky text-brand-navy' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>1</span>
            <span className={step === 'search' ? 'text-brand-navy dark:text-white font-bold' : ''}>Search</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xxs transition-colors ${step === 'results' ? 'bg-brand-sky text-brand-navy' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>2</span>
            <span className={step === 'results' ? 'text-brand-navy dark:text-white font-bold' : ''}>Select Flight</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xxs transition-colors ${step === 'passenger' ? 'bg-brand-sky text-brand-navy' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>3</span>
            <span className={step === 'passenger' ? 'text-brand-navy dark:text-white font-bold' : ''}>Traveler & Seat</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xxs transition-colors ${step === 'payment' ? 'bg-brand-sky text-brand-navy' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>4</span>
            <span className={step === 'payment' ? 'text-brand-navy dark:text-white font-bold' : ''}>Payment</span>
          </div>
        </div>
      )}

      {/* STEP 1: SEARCH SEARCH FORM */}
      {step === 'search' && (
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-lg font-bold text-brand-navy dark:text-white font-display">Book Premium Flights</h2>
              <p className="text-slate-400 text-xs font-light">Experience luxury travel on SkyBridge partners & charter networks.</p>
            </div>
            <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setTripType('one-way')}
                className={`px-3 py-1 text-xxs font-bold uppercase tracking-wider rounded-lg transition-all ${tripType === 'one-way' ? 'bg-white dark:bg-slate-800 text-brand-navy dark:text-brand-sky shadow-sm' : 'text-slate-500'}`}
              >
                One-Way
              </button>
              <button
                type="button"
                onClick={() => setTripType('round-trip')}
                className={`px-3 py-1 text-xxs font-bold uppercase tracking-wider rounded-lg transition-all ${tripType === 'round-trip' ? 'bg-white dark:bg-slate-800 text-brand-navy dark:text-brand-sky shadow-sm' : 'text-slate-500'}`}
              >
                Round-Trip
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* From Selector */}
            <div className="space-y-1.5">
              <label htmlFor="booking-origin" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Origin Terminal</label>
              <div className="relative">
                <Plane className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400 rotate-45" />
                <select
                  id="booking-origin"
                  value={origin}
                  onChange={(e) => {
                    setOrigin(e.target.value);
                    if (e.target.value !== 'SkyBridge (SBA)') {
                      setOrigin(e.target.value);
                      setDestination('SkyBridge (SBA)');
                    } else {
                      setDestination('');
                    }
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky focus:border-brand-sky outline-none transition-all"
                >
                  <option value="SkyBridge (SBA)">SkyBridge Int'l (SBA) - Hub</option>
                  {SBA_DESTINATIONS.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* To Selector */}
            <div className="space-y-1.5">
              <label htmlFor="booking-destination" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Destination</label>
              <div className="relative">
                <Plane className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400 rotate-90" />
                <select
                  id="booking-destination"
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    if (e.target.value !== 'SkyBridge (SBA)') {
                      setOrigin('SkyBridge (SBA)');
                    }
                  }}
                  required
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky focus:border-brand-sky outline-none transition-all"
                >
                  <option value="">-- Choose Destination --</option>
                  {origin === 'SkyBridge (SBA)' ? (
                    SBA_DESTINATIONS.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))
                  ) : (
                    <option value="SkyBridge (SBA)">SkyBridge Int'l (SBA) - Hub</option>
                  )}
                </select>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Departure Date */}
            <div className="space-y-1.5">
              <label htmlFor="booking-depart-date" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Departure Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="booking-depart-date"
                  type="date"
                  required
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky focus:border-brand-sky outline-none transition-all"
                />
              </div>
            </div>

            {/* Return Date (Conditional) */}
            <div className="space-y-1.5">
              <label htmlFor="booking-return-date" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Return Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="booking-return-date"
                  type="date"
                  disabled={tripType === 'one-way'}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky focus:border-brand-sky outline-none transition-all ${tripType === 'one-way' ? 'opacity-40 cursor-not-allowed' : ''}`}
                />
              </div>
            </div>

            {/* Passengers & Class Combo */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <label htmlFor="booking-passengers" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Passengers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <select
                    id="booking-passengers"
                    value={passengerCount}
                    onChange={(e) => setPassengerCount(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-2 py-2 text-xs text-slate-800 dark:text-slate-100 outline-none transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="booking-cabin" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Cabin</label>
                <select
                  id="booking-cabin"
                  value={cabinClass}
                  onChange={(e) => setCabinClass(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-800 dark:text-slate-100 outline-none transition-all"
                >
                  <option value="Economy">Economy</option>
                  <option value="Business">Business</option>
                  <option value="First">First Class</option>
                </select>
              </div>
            </div>

          </div>

          <button
            type="submit"
            className="w-full bg-brand-navy hover:bg-brand-navy/90 dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-brand-sky/90 text-white py-3.5 rounded-xl font-bold font-display uppercase tracking-wider text-xs shadow-md shadow-brand-navy/10 transition-all flex items-center justify-center space-x-2"
            id="flight-search-submit-btn"
          >
            <Plane className="w-4 h-4" />
            <span>Search Available Flights</span>
          </button>
        </form>
      )}

      {/* STEP 2: FLIGHT SEARCH RESULTS */}
      {step === 'results' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <button
              onClick={handleGoBack}
              className="flex items-center space-x-1 text-xs text-slate-500 hover:text-brand-navy dark:hover:text-white transition-colors"
              id="results-back-btn"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Modify Search</span>
            </button>
            <span className="text-xxs font-mono text-brand-gold bg-brand-navy/5 dark:bg-white/5 border border-brand-gold/20 px-2.5 py-1 rounded-full uppercase font-bold">
              {cabinClass} Class Selection
            </span>
          </div>

          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
              <Plane className="w-4.5 h-4.5 text-brand-sky rotate-45" />
              <span>Select Outbound Flight</span>
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">{origin} ➔ {destination} — {departureDate}</p>
          </div>

          <div className="space-y-3">
            {availableFlights.length > 0 ? (
              availableFlights.map(flight => {
                const price = getFlightPrice(flight.flightNumber, cabinClass);
                return (
                  <div 
                    key={flight.id} 
                    className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-brand-sky dark:hover:border-brand-sky/60 bg-slate-50/40 dark:bg-slate-950/20 hover:bg-white dark:hover:bg-slate-900/40 transition-all group"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-xs font-bold font-mono text-slate-500">
                        {flight.airlineCode}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold text-slate-800 dark:text-white">{flight.airline}</span>
                          <span className="text-xxs font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 font-semibold">{flight.flightNumber}</span>
                        </div>
                        <div className="text-xxs text-slate-400 mt-0.5 flex items-center space-x-1 font-light">
                          <span>{flight.aircraft || 'Boeing 787-9'}</span>
                          <span>•</span>
                          <span>Terminal {flight.terminal}</span>
                          <span>•</span>
                          <span>Gate {flight.gate}</span>
                        </div>
                      </div>
                    </div>

                    {/* Flight Timeline visual */}
                    <div className="flex items-center space-x-8 text-center md:mx-auto">
                      <div>
                        <span className="block text-sm font-extrabold font-mono text-brand-navy dark:text-brand-sky">{flight.scheduledTime}</span>
                        <span className="block text-xxs text-slate-400 uppercase tracking-wider mt-0.5 font-light">{flight.type === 'Departure' ? 'SBA' : flight.origin.substring(0, 3)}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center px-4">
                        <span className="text-[10px] text-slate-400 font-mono mb-1">Non-stop</span>
                        <div className="w-24 h-0.5 bg-slate-200 dark:bg-slate-800 relative flex items-center justify-center">
                          <div className="absolute right-0 w-1.5 h-1.5 rounded-full bg-slate-400" />
                          <Plane className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 absolute rotate-90" />
                        </div>
                        <span className="text-[9px] text-slate-400 mt-1 font-light">6h 15m (Est)</span>
                      </div>
                      <div>
                        <span className="block text-sm font-extrabold font-mono text-slate-700 dark:text-slate-300">
                          {/* Simulated landing time +6 hours */}
                          {(() => {
                            const [h, m] = flight.scheduledTime.split(':').map(Number);
                            const finalHour = (h + 6) % 24;
                            return `${finalHour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
                          })()}
                        </span>
                        <span className="block text-xxs text-slate-400 uppercase tracking-wider mt-0.5 font-light">{flight.type === 'Departure' ? flight.destination.substring(0, 3) : 'SBA'}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-4 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-slate-800/60">
                      <div className="text-left md:text-right">
                        <span className="block text-xxs text-slate-400 uppercase font-semibold">Price per Traveler</span>
                        <span className="text-xl font-extrabold text-brand-navy dark:text-white font-mono">${price}</span>
                      </div>
                      <button
                        onClick={() => handleSelectFlight(flight)}
                        className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-brand-navy hover:text-white dark:hover:bg-brand-sky dark:hover:text-brand-navy text-xs font-bold rounded-xl transition-all flex items-center space-x-1 group-hover:bg-brand-navy dark:group-hover:bg-brand-sky group-hover:text-white dark:group-hover:text-brand-navy"
                      >
                        <span>Select</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="py-12 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <AlertCircle className="w-8 h-8 text-brand-gold mx-auto mb-2 animate-bounce" />
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">No Direct Scheduled Flights</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs max-w-sm mx-auto mt-1 font-light">
                  There are no scheduled FIDS departures on {departureDate} for {destination}. Please try searching another premium airport destination.
                </p>
                <button
                  onClick={handleGoBack}
                  className="mt-3 px-4 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xxs font-bold rounded-lg"
                >
                  Adjust Search Params
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 3: PASSENGER INFO & INTERACTIVE SEAT SELECTOR */}
      {step === 'passenger' && selectedOutboundFlight && (
        <form onSubmit={handlePassengerSubmit} className="space-y-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleGoBack}
              className="flex items-center space-x-1 text-xs text-slate-500 hover:text-brand-navy dark:hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Flights</span>
            </button>
            <div className="text-right text-xxs text-slate-400 font-mono">
              <span className="font-bold text-slate-600 dark:text-slate-300">{selectedOutboundFlight.flightNumber}</span> • {selectedOutboundFlight.airline}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Passenger Data fields */}
            <div className="lg:col-span-7 space-y-5">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-2">
                <h3 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
                  <User className="w-4.5 h-4.5 text-brand-sky" />
                  <span>Traveler Information</span>
                </h3>
                <p className="text-slate-400 text-xs mt-0.5">Please ensure name matches passport records exactly.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="space-y-1.5 col-span-2">
                  <label htmlFor="p-name" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name (Primary Traveler)</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      id="p-name"
                      type="text"
                      required
                      placeholder="e.g. Ajibola Balogun"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="p-email" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      id="p-email"
                      type="email"
                      required
                      placeholder="traveler@skybridge.com"
                      value={passengerEmail}
                      onChange={(e) => setPassengerEmail(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="p-phone" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Mobile Contact</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      id="p-phone"
                      type="tel"
                      required
                      placeholder="+234 80 1234 5678"
                      value={passengerPhone}
                      onChange={(e) => setPassengerPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="p-passport" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Passport Number</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      id="p-passport"
                      type="text"
                      required
                      placeholder="A01234567"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value.toUpperCase())}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="p-meal" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Meal Preference</label>
                  <div className="relative">
                    <Utensils className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <select
                      id="p-meal"
                      value={mealPreference}
                      onChange={(e) => setMealPreference(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    >
                      <option value="Standard">Standard In-Flight Catering</option>
                      <option value="Vegetarian">Asian Vegetarian (AVML)</option>
                      <option value="Vegan">Strict Vegan / Plant-Based</option>
                      <option value="Halal">Halal Certified Dining</option>
                      <option value="Kosher">Kosher Meals</option>
                      <option value="Fruit">Fresh Fruit Platter</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Luggage Porter & Fast-Track Upsell widget */}
              <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-gold/10 text-brand-gold flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">Fast Track Included!</span>
                    <span className="block text-[10px] text-slate-400 font-light">As a premium digital booking, enjoy SkyBridge Priority Security clearance automatically.</span>
                  </div>
                </div>
                <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              </div>
            </div>

            {/* SEAT SELECTOR MAP COMPONENT */}
            <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800">
              <div className="text-center pb-4 border-b border-slate-200/60 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-center space-x-1.5">
                  <Armchair className="w-4 h-4 text-brand-sky" />
                  <span>Choose Aircraft Seat</span>
                </h4>
                <div className="flex items-center justify-center space-x-4 text-[10px] mt-2">
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700" />
                    <span className="text-slate-400">Available</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 rounded bg-brand-sky text-brand-navy" />
                    <span className="text-slate-400">Selected</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 rounded bg-slate-300 dark:bg-slate-800" />
                    <span className="text-slate-400">Occupied</span>
                  </div>
                </div>
              </div>

              {/* Interactive Cabin Map View */}
              <div className="my-5 h-64 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/40 p-4 space-y-4">
                
                {/* Nose Cone representation */}
                <div className="flex flex-col items-center mb-6">
                  <div className="w-16 h-8 border-t-2 border-x-2 border-slate-300 dark:border-slate-700 rounded-t-full text-center text-[8px] text-slate-400 font-mono flex items-center justify-center">
                    CABIN FRONT
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-1.5 max-w-xs mx-auto">
                  {outboundSeatMap.map((seat) => {
                    const isSelected = selectedSeat === seat.id;
                    const isAisle = seat.letter === 'C'; // Gap between C and D
                    
                    return (
                      <React.Fragment key={seat.id}>
                        <button
                          type="button"
                          disabled={seat.isOccupied}
                          onClick={() => setSelectedSeat(seat.id)}
                          className={`h-7 text-[10px] font-mono font-bold rounded transition-all ${
                            seat.isOccupied
                              ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                              : isSelected
                              ? 'bg-brand-sky text-brand-navy font-black shadow-md border border-brand-sky'
                              : 'bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-brand-sky hover:bg-brand-sky/10'
                          }`}
                        >
                          {seat.id}
                        </button>
                        {isAisle && (
                          <div className="col-span-1 flex items-center justify-center text-[8px] font-semibold text-slate-300 font-mono">
                            AISLE
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {selectedSeat ? (
                <div className="bg-brand-navy dark:bg-slate-900 text-white p-3 rounded-xl border border-brand-sky/20 flex items-center justify-between text-xs font-mono">
                  <span>Selected Seat Location:</span>
                  <span className="font-bold text-brand-sky bg-brand-sky/15 px-2.5 py-0.5 rounded-md border border-brand-sky/30">{selectedSeat} ({cabinClass === 'First' ? 'First-Class Sleeper' : cabinClass === 'Business' ? 'Flatbed Suite' : 'Standard Coach'})</span>
                </div>
              ) : (
                <div className="bg-yellow-500/10 text-yellow-600 border border-yellow-500/20 p-3 rounded-xl text-center text-xs">
                  ⚠️ Seat reservation required before ticket booking can be authorized.
                </div>
              )}

            </div>

          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-5 flex items-center justify-end">
            <button
              type="submit"
              disabled={!selectedSeat}
              className={`px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider font-display flex items-center space-x-1.5 shadow-md transition-all ${
                !selectedSeat 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-navy hover:bg-brand-navy/90 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-brand-sky/90'
              }`}
              id="passenger-submit-btn"
            >
              <span>Verify Fare & Pay</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 4: PAYMENT CHECKOUT FORMS */}
      {step === 'payment' && selectedOutboundFlight && (
        <form onSubmit={handlePaymentSubmit} className="space-y-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleGoBack}
              className="flex items-center space-x-1 text-xs text-slate-500 hover:text-brand-navy dark:hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Traveler Info</span>
            </button>
            <span className="text-xs font-mono text-slate-400">Checkout Security Active</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Payment Fields Form */}
            <div className="lg:col-span-7 space-y-5">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-2">
                <h3 className="text-base font-bold text-brand-navy dark:text-white flex items-center space-x-2">
                  <CreditCard className="w-4.5 h-4.5 text-brand-sky" />
                  <span>Secure Airport Billing</span>
                </h3>
                <p className="text-slate-400 text-xs mt-0.5">SSL Secured ticketing. Transactions are processed in US Dollars.</p>
              </div>

              <div className="space-y-4">
                
                <div className="space-y-1.5">
                  <label htmlFor="card-num" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Credit Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      id="card-num"
                      type="text"
                      required
                      placeholder="4111 2222 3333 4444"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => {
                        // format to card input spaces
                        const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                        setCardNumber(val);
                      }}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="card-name" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Cardholder Name</label>
                  <input
                    id="card-name"
                    type="text"
                    required
                    placeholder="AJIBOLA BALOGUN"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="card-expiry" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Expiration Date</label>
                    <input
                      id="card-expiry"
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => {
                        let val = e.target.value;
                        if (val.length === 2 && !val.includes('/')) {
                          val += '/';
                        }
                        setCardExpiry(val);
                      }}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="card-cvv" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Security CVV</label>
                    <input
                      id="card-cvv"
                      type="password"
                      required
                      maxLength={3}
                      placeholder="***"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-brand-sky outline-none"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* ORDER INVOICE SUMMARY PANEL */}
            <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-2">
                Fare Breakdown Summary
              </h4>

              <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex justify-between font-mono">
                  <span>Outbound Ticket ({cabinClass} x{passengerCount}):</span>
                  <span className="font-bold text-slate-800 dark:text-white">${subtotal}</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>International Civil Airport Taxes:</span>
                  <span className="font-bold text-slate-800 dark:text-white">${Math.round(subtotal * 0.1)}</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Federal Security Levy Fee:</span>
                  <span className="font-bold text-slate-800 dark:text-white">$15</span>
                </div>
                
                <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex justify-between text-sm font-bold">
                  <span className="text-brand-navy dark:text-white">Amount Due Total:</span>
                  <span className="text-brand-navy dark:text-brand-sky font-mono text-base">${totalCharge}</span>
                </div>
              </div>

              {/* Passenger Detail Micro card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xxs space-y-1 text-slate-400">
                <span className="block font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest text-[8px] mb-1">Assigned Traveler</span>
                <p><span className="font-semibold text-slate-500 dark:text-slate-400">Name:</span> {passengerName}</p>
                <p><span className="font-semibold text-slate-500 dark:text-slate-400">Seat:</span> {selectedSeat} ({cabinClass} Cabin)</p>
                <p><span className="font-semibold text-slate-500 dark:text-slate-400">Passport:</span> {passportNumber}</p>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-5 text-right">
            <button
              type="submit"
              disabled={isProcessingPayment}
              className="w-full sm:w-auto px-8 py-3.5 bg-brand-navy hover:bg-brand-navy/90 text-white dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-brand-sky/90 text-xs font-bold uppercase tracking-wider font-display rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 self-end inline-flex"
              id="payment-submit-btn"
            >
              {isProcessingPayment ? (
                <>
                  <div className="w-4 h-4 border-2 border-white dark:border-brand-navy border-t-transparent rounded-full animate-spin" />
                  <span>Processing Airport Gateway...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authorize Ticket Purchase (${totalCharge})</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* STEP 5: BOOKING SUCCESS & DIGITAL BOARDING PASS CARD */}
      {step === 'success' && confirmedBooking && (
        <div className="space-y-6 text-center">
          
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-500 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/20 shadow-md">
              <CheckCircle2 className="w-10 h-10 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold text-brand-navy dark:text-white font-display">Flight Ticket Confirmed!</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 max-w-sm mx-auto font-light">
              Your billing was authenticated successfully. Your ticket details have been securely recorded in localStorage and synchronized with terminal check-in systems.
            </p>
          </div>

          {/* THE DIGITAL BOARDING PASS */}
          <div className="max-w-xl mx-auto bg-gradient-to-br from-brand-navy to-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800/80 text-left relative transition-colors">
            
            {/* Top Brand Banner */}
            <div className="bg-slate-950/55 px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Plane className="w-4.5 h-4.5 text-brand-sky rotate-45" />
                <span className="text-xs font-extrabold tracking-widest uppercase font-display text-white">SKYBRIDGE SYSTEM</span>
              </div>
              <span className="text-xxs font-mono bg-brand-sky/20 border border-brand-sky/30 text-brand-sky px-2.5 py-0.5 rounded-full font-bold">
                BOARDING PASS
              </span>
            </div>

            {/* Flight Details Block */}
            <div className="p-6 space-y-6">
              
              {/* Departure - Destination Timeline */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xxs text-slate-400 font-mono">ORIGIN</span>
                  <span className="block text-2xl font-extrabold font-mono tracking-tight text-white">SBA</span>
                  <span className="block text-[10px] text-slate-400 font-light truncate max-w-[120px]">SkyBridge Int'l</span>
                </div>

                <div className="flex flex-col items-center flex-grow px-4">
                  <span className="text-[10px] font-bold tracking-widest text-brand-sky font-mono uppercase">{confirmedBooking.cabinClass}</span>
                  <div className="w-full h-px border-t border-dashed border-slate-600 my-1 relative">
                    <Plane className="w-4 h-4 text-brand-sky absolute -top-2 left-1/2 -translate-x-1/2 rotate-90" />
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono mt-0.5">{confirmedBooking.flightNumber}</span>
                </div>

                <div className="text-right">
                  <span className="block text-xxs text-slate-400 font-mono">DESTINATION</span>
                  <span className="block text-2xl font-extrabold font-mono tracking-tight text-white">
                    {confirmedBooking.destination.substring(0, 3).toUpperCase()}
                  </span>
                  <span className="block text-[10px] text-slate-400 font-light truncate max-w-[120px]">{confirmedBooking.destination}</span>
                </div>
              </div>

              {/* Detail specs grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-b border-white/5 py-4 text-xs font-mono">
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">PASSENGER</span>
                  <span className="block font-bold text-white truncate max-w-[110px]">{confirmedBooking.passengerName}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">DATE</span>
                  <span className="block font-bold text-white">{confirmedBooking.date}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">DEPARTURE</span>
                  <span className="block font-bold text-brand-sky">{confirmedBooking.scheduledTime}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-400 uppercase">SEAT</span>
                  <span className="block font-bold text-brand-gold text-sm">{confirmedBooking.seatNumber}</span>
                </div>
              </div>

              {/* Sub-details (Gate, Boarding Time) */}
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
                    {/* Boarding is 45 mins prior to departure */}
                    {(() => {
                      const [h, m] = confirmedBooking.scheduledTime.split(':').map(Number);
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

              {/* Custom Barcode layout */}
              <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="block text-[8px] text-slate-500 uppercase font-mono">BOOKING REFERENCE CODE</span>
                  <span className="block text-sm font-extrabold text-brand-sky font-mono tracking-widest">{confirmedBooking.bookingReference}</span>
                </div>

                {/* Stylized Barcode */}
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

          </div>

          {/* Action Tools */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-sm transition-all"
              id="print-pass-btn"
            >
              <Printer className="w-4 h-4" />
              <span>Print Boarding Pass</span>
            </button>
            <button
              onClick={() => {
                // Return to main page or booking search
                setStep('search');
                setSelectedOutboundFlight(null);
                setSelectedSeat('');
                setPassengerName('');
                setPassengerEmail('');
                setPassengerPhone('');
                setPassportNumber('');
                setCardNumber('');
                setCardName('');
                setCardExpiry('');
                setCardCvv('');
                if (onBookingComplete) onBookingComplete();
                if (onCloseInitialFlight) onCloseInitialFlight();
              }}
              className="px-6 py-2.5 bg-brand-navy hover:bg-brand-navy/90 dark:bg-brand-sky dark:text-brand-navy dark:hover:bg-brand-sky/90 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm transition-all"
              id="book-another-btn"
            >
              <span>Back to Flights Home</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

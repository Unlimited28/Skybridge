export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  origin: string;
  destination: string;
  scheduledTime: string;
  estimatedTime: string;
  terminal: 'T1' | 'T2' | 'INT' | 'VIP';
  gate: string;
  aircraft?: string;
  type: 'Arrival' | 'Departure';
  status: 'Scheduled' | 'Boarding' | 'Gate Open' | 'Final Call' | 'Delayed' | 'Departed' | 'Landed' | 'Cancelled';
}

export interface ShopDining {
  id: string;
  name: string;
  category: 'Restaurants' | 'Cafés' | 'Duty Free' | 'Fashion' | 'Electronics' | 'Souvenirs' | 'Pharmacy';
  image: string;
  description: string;
  hours: string;
  terminal: 'T1' | 'T2' | 'INT' | 'VIP';
  location: string;
}

export interface AirportService {
  id: string;
  name: string;
  description: string;
  price: number; // in USD
  iconName: string;
  image: string;
  details: string[];
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  additionalNotes?: string;
  bookingReference: string;
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Announcement' | 'Press Release' | 'Travel Update' | 'Promotion';
  date: string;
  summary: string;
  content: string;
  image: string;
}

export interface TerminalFacility {
  id: string;
  name: string;
  category: 'Gate' | 'Lounge' | 'Restaurant' | 'Shop' | 'Facility';
  terminal: 'T1' | 'T2' | 'INT' | 'VIP';
  description: string;
  location: string;
  status: 'Active' | 'Under Maintenance';
  // for coordinate highlights on our mock map explorer
  mapX: number; // percentage from left (0-100)
  mapY: number; // percentage from top (0-100)
}

export interface FlightBooking {
  id: string;
  flightId: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  origin: string;
  destination: string;
  scheduledTime: string;
  date: string;
  cabinClass: 'Economy' | 'Business' | 'First';
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  passportNumber: string;
  seatNumber: string;
  mealPreference: string;
  price: number;
  bookingReference: string;
  status: 'Confirmed' | 'Cancelled';
  createdAt: string;
}

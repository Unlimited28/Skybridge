import { Flight, ShopDining, AirportService, NewsItem, TerminalFacility } from './types';

export const MOCK_FLIGHTS: Flight[] = [
  // Departures
  {
    id: 'dep-1',
    flightNumber: 'EK 784',
    airline: 'Emirates',
    airlineCode: 'EK',
    origin: 'SkyBridge (SBA)',
    destination: 'Dubai (DXB)',
    scheduledTime: '09:30',
    estimatedTime: '09:30',
    terminal: 'INT',
    gate: 'B12',
    aircraft: 'Boeing 777-300ER',
    type: 'Departure',
    status: 'Boarding'
  },
  {
    id: 'dep-2',
    flightNumber: 'QR 1416',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    origin: 'SkyBridge (SBA)',
    destination: 'Doha (DOH)',
    scheduledTime: '11:15',
    estimatedTime: '11:35',
    terminal: 'INT',
    gate: 'B18',
    aircraft: 'Airbus A350-1000',
    type: 'Departure',
    status: 'Delayed'
  },
  {
    id: 'dep-3',
    flightNumber: 'BA 074',
    airline: 'British Airways',
    airlineCode: 'BA',
    origin: 'SkyBridge (SBA)',
    destination: 'London Heathrow (LHR)',
    scheduledTime: '22:50',
    estimatedTime: '22:50',
    terminal: 'INT',
    gate: 'B04',
    aircraft: 'Boeing 787-9 Dreamliner',
    type: 'Departure',
    status: 'Scheduled'
  },
  {
    id: 'dep-4',
    flightNumber: 'LH 565',
    airline: 'Lufthansa',
    airlineCode: 'LH',
    origin: 'SkyBridge (SBA)',
    destination: 'Frankfurt (FRA)',
    scheduledTime: '23:10',
    estimatedTime: '23:10',
    terminal: 'INT',
    gate: 'B08',
    aircraft: 'Airbus A330-300',
    type: 'Departure',
    status: 'Scheduled'
  },
  {
    id: 'dep-5',
    flightNumber: 'TK 624',
    airline: 'Turkish Airlines',
    airlineCode: 'TK',
    origin: 'SkyBridge (SBA)',
    destination: 'Istanbul (IST)',
    scheduledTime: '20:15',
    estimatedTime: '20:15',
    terminal: 'INT',
    gate: 'A15',
    aircraft: 'Boeing 737 MAX 9',
    type: 'Departure',
    status: 'Gate Open'
  },
  {
    id: 'dep-6',
    flightNumber: 'ET 901',
    airline: 'Ethiopian Airlines',
    airlineCode: 'ET',
    origin: 'SkyBridge (SBA)',
    destination: 'Addis Ababa (ADD)',
    scheduledTime: '13:45',
    estimatedTime: '13:45',
    terminal: 'T2',
    gate: 'C02',
    aircraft: 'Boeing 787-8',
    type: 'Departure',
    status: 'Final Call'
  },
  {
    id: 'dep-7',
    flightNumber: 'KQ 511',
    airline: 'Kenya Airways',
    airlineCode: 'KQ',
    origin: 'SkyBridge (SBA)',
    destination: 'Nairobi (NBO)',
    scheduledTime: '12:00',
    estimatedTime: '12:10',
    terminal: 'T2',
    gate: 'C05',
    aircraft: 'Embraer 190',
    type: 'Departure',
    status: 'Departed'
  },
  {
    id: 'dep-8',
    flightNumber: 'DL 054',
    airline: 'Delta Air Lines',
    airlineCode: 'DL',
    origin: 'SkyBridge (SBA)',
    destination: 'Atlanta (ATL)',
    scheduledTime: '21:30',
    estimatedTime: '21:30',
    terminal: 'INT',
    gate: 'B02',
    aircraft: 'Airbus A330-900neo',
    type: 'Departure',
    status: 'Scheduled'
  },
  {
    id: 'dep-9',
    flightNumber: 'AF 339',
    airline: 'Air France',
    airlineCode: 'AF',
    origin: 'SkyBridge (SBA)',
    destination: 'Paris (CDG)',
    scheduledTime: '22:15',
    estimatedTime: '22:15',
    terminal: 'INT',
    gate: 'B10',
    aircraft: 'Boeing 777-200ER',
    type: 'Departure',
    status: 'Scheduled'
  },
  {
    id: 'dep-10',
    flightNumber: 'KL 588',
    airline: 'KLM',
    airlineCode: 'KL',
    origin: 'SkyBridge (SBA)',
    destination: 'Amsterdam (AMS)',
    scheduledTime: '21:55',
    estimatedTime: '22:20',
    terminal: 'INT',
    gate: 'B14',
    aircraft: 'Boeing 777-300ER',
    type: 'Departure',
    status: 'Delayed'
  },
  {
    id: 'dep-11',
    flightNumber: 'UA 990',
    airline: 'United Airlines',
    airlineCode: 'UA',
    origin: 'SkyBridge (SBA)',
    destination: 'New York (JFK)',
    scheduledTime: '18:40',
    estimatedTime: '18:40',
    terminal: 'INT',
    gate: 'B01',
    aircraft: 'Boeing 767-400ER',
    type: 'Departure',
    status: 'Departed'
  },
  {
    id: 'dep-12',
    flightNumber: 'SQ 409',
    airline: 'Singapore Airlines',
    airlineCode: 'SQ',
    origin: 'SkyBridge (SBA)',
    destination: 'Singapore (SIN)',
    scheduledTime: '23:45',
    estimatedTime: '23:45',
    terminal: 'INT',
    gate: 'B20',
    aircraft: 'Airbus A350-900',
    type: 'Departure',
    status: 'Scheduled'
  },
  {
    id: 'dep-13',
    flightNumber: 'ET 102',
    airline: 'Ethiopian Airlines',
    airlineCode: 'ET',
    origin: 'SkyBridge (SBA)',
    destination: 'Lagos (LOS)',
    scheduledTime: '07:15',
    estimatedTime: '07:15',
    terminal: 'T1',
    gate: 'A03',
    aircraft: 'Boeing 737-800',
    type: 'Departure',
    status: 'Departed'
  },
  {
    id: 'dep-14',
    flightNumber: 'KQ 420',
    airline: 'Kenya Airways',
    airlineCode: 'KQ',
    origin: 'SkyBridge (SBA)',
    destination: 'Accra (ACC)',
    scheduledTime: '08:00',
    estimatedTime: '08:00',
    terminal: 'T1',
    gate: 'A05',
    aircraft: 'Embraer 190',
    type: 'Departure',
    status: 'Departed'
  },
  {
    id: 'dep-15',
    flightNumber: 'SBA 001',
    airline: 'SkyBridge VIP Jet',
    airlineCode: 'SB',
    origin: 'SkyBridge (SBA)',
    destination: 'Geneva (GVA)',
    scheduledTime: '15:00',
    estimatedTime: '15:00',
    terminal: 'VIP',
    gate: 'VIP-1',
    aircraft: 'Gulfstream G650',
    type: 'Departure',
    status: 'Scheduled'
  },

  // Arrivals
  {
    id: 'arr-1',
    flightNumber: 'EK 783',
    airline: 'Emirates',
    airlineCode: 'EK',
    origin: 'Dubai (DXB)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '06:15',
    estimatedTime: '06:10',
    terminal: 'INT',
    gate: 'B12',
    aircraft: 'Boeing 777-300ER',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-2',
    flightNumber: 'QR 1415',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    origin: 'Doha (DOH)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '08:45',
    estimatedTime: '08:40',
    terminal: 'INT',
    gate: 'B18',
    aircraft: 'Airbus A350-1000',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-3',
    flightNumber: 'BA 075',
    airline: 'British Airways',
    airlineCode: 'BA',
    origin: 'London Heathrow (LHR)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '17:30',
    estimatedTime: '17:35',
    terminal: 'INT',
    gate: 'B04',
    aircraft: 'Boeing 787-9 Dreamliner',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-4',
    flightNumber: 'LH 564',
    airline: 'Lufthansa',
    airlineCode: 'LH',
    origin: 'Frankfurt (FRA)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '18:50',
    estimatedTime: '19:10',
    terminal: 'INT',
    gate: 'B08',
    aircraft: 'Airbus A330-300',
    type: 'Arrival',
    status: 'Delayed'
  },
  {
    id: 'arr-5',
    flightNumber: 'TK 623',
    airline: 'Turkish Airlines',
    airlineCode: 'TK',
    origin: 'Istanbul (IST)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '14:25',
    estimatedTime: '14:25',
    terminal: 'INT',
    gate: 'A15',
    aircraft: 'Boeing 737 MAX 9',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-6',
    flightNumber: 'ET 900',
    airline: 'Ethiopian Airlines',
    airlineCode: 'ET',
    origin: 'Addis Ababa (ADD)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '10:10',
    estimatedTime: '10:10',
    terminal: 'T2',
    gate: 'C02',
    aircraft: 'Boeing 787-8',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-7',
    flightNumber: 'KQ 510',
    airline: 'Kenya Airways',
    airlineCode: 'KQ',
    origin: 'Nairobi (NBO)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '09:15',
    estimatedTime: '09:12',
    terminal: 'T2',
    gate: 'C05',
    aircraft: 'Embraer 190',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-8',
    flightNumber: 'DL 055',
    airline: 'Delta Air Lines',
    airlineCode: 'DL',
    origin: 'Atlanta (ATL)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '15:45',
    estimatedTime: '15:45',
    terminal: 'INT',
    gate: 'B02',
    aircraft: 'Airbus A330-900neo',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-9',
    flightNumber: 'AF 338',
    airline: 'Air France',
    airlineCode: 'AF',
    origin: 'Paris (CDG)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '16:55',
    estimatedTime: '16:55',
    terminal: 'INT',
    gate: 'B10',
    aircraft: 'Boeing 777-200ER',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-10',
    flightNumber: 'KL 587',
    airline: 'KLM',
    airlineCode: 'KL',
    origin: 'Amsterdam (AMS)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '16:10',
    estimatedTime: '16:10',
    terminal: 'INT',
    gate: 'B14',
    aircraft: 'Boeing 777-300ER',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-11',
    flightNumber: 'UA 991',
    airline: 'United Airlines',
    airlineCode: 'UA',
    origin: 'New York (JFK)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '05:30',
    estimatedTime: '05:15',
    terminal: 'INT',
    gate: 'B01',
    aircraft: 'Boeing 767-400ER',
    type: 'Arrival',
    status: 'Landed'
  },
  {
    id: 'arr-12',
    flightNumber: 'SQ 410',
    airline: 'Singapore Airlines',
    airlineCode: 'SQ',
    origin: 'Singapore (SIN)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '13:05',
    estimatedTime: '13:25',
    terminal: 'INT',
    gate: 'B20',
    aircraft: 'Airbus A350-900',
    type: 'Arrival',
    status: 'Delayed'
  },
  {
    id: 'arr-13',
    flightNumber: 'ET 103',
    airline: 'Ethiopian Airlines',
    airlineCode: 'ET',
    origin: 'Lagos (LOS)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '19:40',
    estimatedTime: '19:40',
    terminal: 'T1',
    gate: 'A03',
    aircraft: 'Boeing 737-800',
    type: 'Arrival',
    status: 'Scheduled'
  },
  {
    id: 'arr-14',
    flightNumber: 'KQ 421',
    airline: 'Kenya Airways',
    airlineCode: 'KQ',
    origin: 'Accra (ACC)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '20:10',
    estimatedTime: '20:10',
    terminal: 'T1',
    gate: 'A05',
    aircraft: 'Embraer 190',
    type: 'Arrival',
    status: 'Scheduled'
  },
  {
    id: 'arr-15',
    flightNumber: 'SBA 002',
    airline: 'SkyBridge VIP Jet',
    airlineCode: 'SB',
    origin: 'London (FAB)',
    destination: 'SkyBridge (SBA)',
    scheduledTime: '14:00',
    estimatedTime: '13:50',
    terminal: 'VIP',
    gate: 'VIP-2',
    aircraft: 'Gulfstream G650',
    type: 'Arrival',
    status: 'Landed'
  }
];

export const MOCK_SHOPS: ShopDining[] = [
  {
    id: 'sd-1',
    name: 'Aura Luxury Duty Free',
    category: 'Duty Free',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80',
    description: 'A premium selection of tax-free high-end perfumes, spirits, watches, and confectionery from top global houses.',
    hours: '24 Hours',
    terminal: 'INT',
    location: 'Departure Hall, Level 2, near Gate B10'
  },
  {
    id: 'sd-2',
    name: 'Balenciaga Sky Lounge Boutique',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
    description: 'Designer apparel, premium leather goods, and high-fashion travel accessories matching international elite standards.',
    hours: '06:00 - 23:00',
    terminal: 'INT',
    location: 'Luxury Retail Avenue, Level 2'
  },
  {
    id: 'sd-3',
    name: 'Le Bistro Parisian',
    category: 'Restaurants',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    description: 'Elegant fine dining featuring masterfully crafted French cuisines, premium wines, and an exquisite runway viewpoint.',
    hours: '05:00 - 23:00',
    terminal: 'INT',
    location: 'Mezzanine Level, near Food Court'
  },
  {
    id: 'sd-4',
    name: 'Bridgeview Specialty Café',
    category: 'Cafés',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    description: 'Single-origin West African coffee beans roasted in-house. Serving premium pastries, espresso, and organic cold brews.',
    hours: '24 Hours',
    terminal: 'T1',
    location: 'Check-in Lobby, Gate Area A'
  },
  {
    id: 'sd-5',
    name: 'Volt Tech & Gadgets',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80',
    description: 'Global noise-cancelling headphones, travel power banks, travel adapters, and essential corporate travel electronics.',
    hours: '06:00 - 22:00',
    terminal: 'T2',
    location: 'Airside Departure, near Gate C03'
  },
  {
    id: 'sd-6',
    name: 'West African Craft & Souvenirs',
    category: 'Souvenirs',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    description: 'Handcrafted local arts, premium textiles, premium organic cocoa products, and beautiful memoirs from West Africa.',
    hours: '07:00 - 22:00',
    terminal: 'T1',
    location: 'Central Plaza, Level 1'
  },
  {
    id: 'sd-7',
    name: 'SkyCare Airport Pharmacy',
    category: 'Pharmacy',
    image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
    description: 'Prescription medications, premium skincare, flight travel essentials, motion-sickness remedies, and basic healthcare.',
    hours: '24 Hours',
    terminal: 'T2',
    location: 'Arrivals Concourse, Level 1'
  },
  {
    id: 'sd-8',
    name: 'Amber Glow Espresso',
    category: 'Cafés',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
    description: 'A cozy espresso hub featuring award-winning baristas, single-origin brews, and fresh gluten-free delights.',
    hours: '24 Hours',
    terminal: 'INT',
    location: 'Departure Gates, near Gate B15'
  }
];

export const MOCK_SERVICES: AirportService[] = [
  {
    id: 'srv-lounge',
    name: 'SkyBridge VIP Horizon Lounge',
    description: 'Gain access to our award-winning private sanctuary featuring an ultra-premium buffet, visual workstations, shower suites, and complimentary top-shelf bar selections.',
    price: 75,
    iconName: 'Crown',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    details: [
      'Luxurious ultra-quiet leather seating areas',
      'Chef-curated gourmet visual buffet & open luxury bar',
      'Spa-grade shower cabins with fresh amenities',
      'Ultra-high-speed dedicated business-class Wi-Fi',
      'Flight monitors & personalized boarding announcements'
    ]
  },
  {
    id: 'srv-fasttrack',
    name: 'Priority Fast Track Security & Customs',
    description: 'Bypass standard long queues with a dedicated concierge-led express clearance pathway through Security, Immigration, and Customs desks.',
    price: 45,
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    details: [
      'Express security scanning lanes',
      'Priority fast-track immigration counters',
      'Dedicated host assisting you throughout the terminal',
      'Saves up to 45 minutes during high-traffic peak hours',
      'Includes assistance with hand luggage scanning'
    ]
  },
  {
    id: 'srv-meetgreet',
    name: 'Elite Meet & Greet Concierge',
    description: 'Experience true luxury with a private airport host greeting you at the jet bridge, managing baggage retrieval, and accompanying you directly to your luxury vehicle.',
    price: 95,
    iconName: 'UserCheck',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    details: [
      'Warm custom welcome sign right at the aircraft exit',
      'Full assistance with security and fast-track clearance',
      'Dedicated baggage handler to retrieve and carry bags',
      'Direct escort to taxi rank, private car, or airport hotel',
      'Available for both arrivals, departures, and transit flights'
    ]
  },
  {
    id: 'srv-porter',
    name: 'Exclusive Luggage Porter Service',
    description: 'Delegate all heavy lifting. Our elite airport porters handle your bags from the curb to check-in desks, or from baggage claim straight to your transfer vehicle.',
    price: 20,
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    details: [
      'Reliable luggage handling of up to 4 heavy bags',
      'Curb-to-desk or car-to-gate porter support',
      'Ensuring luggage wraps and fragile designations are set',
      'Professional, fully insured elite staff'
    ]
  },
  {
    id: 'srv-hotel',
    name: 'Aerotel In-Terminal Luxury Hotel',
    description: 'Designed inside the airside of the International Terminal, perfect for rejuvenating short stays during lengthy layovers. Bookable in flexible 6-hour blocks.',
    price: 150,
    iconName: 'Hotel',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80',
    details: [
      'Award-winning premium compact silent rooms',
      'Premium plush mattresses & premium visual ambiance',
      'En-suite rain showers with high-end signature toiletries',
      'Wake-up call synchronization with flight departures',
      'No need to clear immigration or baggage security'
    ]
  },
  {
    id: 'srv-showers',
    name: 'Rejuvenate Shower Suites',
    description: 'Refresh after or before long-haul flights in our private, premium, climate-controlled luxury shower suites with spa-like facilities.',
    price: 30,
    iconName: 'Bath',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80',
    details: [
      'Private modern bathroom with rainfall shower',
      'Signature organic cotton bath towels and luxury robes',
      'High-end shampoo, conditioner, and body lotions',
      'Hair dryer and high-quality shaving sets included',
      'Complimentary cup of herbal tea or specialty espresso'
    ]
  },
  {
    id: 'srv-business',
    name: 'Synergy In-Terminal Business Centre',
    description: 'Conduct critical business or close international deals seamlessly in our fully-equipped private meeting rooms and collaborative boardrooms.',
    price: 80,
    iconName: 'Building',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    details: [
      'Soundproofed executive boardrooms for up to 8 delegates',
      'State-of-the-art 4K video conferencing equipment',
      'Laser color printing, secure shredding, and fast scanning',
      'Complimentary gourmet coffee, fine teas, and fresh pastries',
      'High-speed secured enterprise networking'
    ]
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n-1',
    title: 'SkyBridge International Named Leading African Aviation Hub',
    category: 'Announcement',
    date: 'July 14, 2026',
    summary: 'The prestigious World Airport Awards has crowned SkyBridge the Best Airport in West Africa, celebrating security excellence, state-of-the-art facilities, and passenger care.',
    content: 'We are incredibly proud to announce that SkyBridge International Airport has been officially recognized as the Leading African Aviation Hub in the 2026 World Airport Awards. The accolade reflects our continuous efforts to deliver world-class transit, modern technologies, and a premium visual environment for our millions of annual passengers. Over the last year, our investments in high-tech e-gates, terminal lounges, and environmental sustainability have set new standards across the aviation ecosystem.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n-2',
    title: 'New Eco-Friendly High-Speed E-Gates Launched',
    category: 'Travel Update',
    date: 'June 28, 2026',
    summary: 'We have launched 24 new contactless facial-recognition E-Gates across the International Terminal, reducing clearance times down to just 10 seconds per passenger.',
    content: 'In collaboration with the Federal Immigration Service, SkyBridge has unveiled a new fleet of ultra-modern contactless E-Gates. Leveraging secure, cloud-enhanced biometric facial recognition technology, these gates allow passengers with electronic passports to verify credentials and complete security screens in less than 10 seconds. This technological upgrade completely removes paperwork bottlenecks and ensures the highest level of airport safety.',
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n-3',
    title: 'Luxury Retail Avenue Welcomes Premier Swiss & French Fashion Houses',
    category: 'Promotion',
    date: 'June 15, 2026',
    summary: 'An elite expansion brings top-tier fashion brands to Terminal INT. Travelers can now shop exclusive tax-free collections before their flights.',
    content: 'SkyBridge Retail Division is delighted to announce the grand opening of our luxury retail expansion in the International Terminal. Passengers can now explore dedicated boutiques from world-renowned luxury brands, featuring tax-free prices on fine jewelry, couture, leather goods, and premium swiss watchmaking. This elevates SkyBridge to a top-tier lifestyle shopping experience, rivaling the worlds finest transit retail hubs.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'n-4',
    title: 'Important Travel Notice: Runway Runway-B Upgrades',
    category: 'Announcement',
    date: 'May 10, 2026',
    summary: 'Routine safety enhancements on runway Runway-B scheduled. Minimal flight schedule shifts are expected. Check flight status before arrival.',
    content: 'As part of our commitment to safety and engineering excellence, SkyBridge International Airport will execute planned maintenance on runway Runway-B. This operation is scheduled during minimal-traffic hours to prevent disruption. Most flight departures and arrivals remain unaffected. We strongly advise all passengers to check their dynamic flight cards on our web portal or contact their respective airlines before departing for the airport.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80'
  }
];

export const TERMINAL_FACILITIES: TerminalFacility[] = [
  // Terminal 1
  {
    id: 'tf-1',
    name: 'Gate A01-A10',
    category: 'Gate',
    terminal: 'T1',
    description: 'Domestic departure boarding gates, spacious seating with high-efficiency charging desks.',
    location: 'Terminal 1, Level 2, West Concourse',
    status: 'Active',
    mapX: 25,
    mapY: 30
  },
  {
    id: 'tf-2',
    name: 'West African Coffee Co.',
    category: 'Restaurant',
    terminal: 'T1',
    description: 'Gourmet local espresso and warm butter croissants.',
    location: 'Terminal 1, Central Plaza',
    status: 'Active',
    mapX: 45,
    mapY: 35
  },
  {
    id: 'tf-3',
    name: 'Central Information Desk T1',
    category: 'Facility',
    terminal: 'T1',
    description: 'In-person hosts available 24/7 to resolve baggage, flight, and directions inquiries.',
    location: 'Terminal 1, Level 1 Arrivals',
    status: 'Active',
    mapX: 50,
    mapY: 55
  },
  {
    id: 'tf-4',
    name: 'T1 Restrooms & Prayer Rooms',
    category: 'Facility',
    terminal: 'T1',
    description: 'Clean restrooms, mother-and-baby nursing suites, and peaceful multifaith prayer rooms.',
    location: 'Terminal 1, East corridor near gate A08',
    status: 'Active',
    mapX: 75,
    mapY: 40
  },

  // Terminal 2
  {
    id: 'tf-5',
    name: 'Gate C01-C08',
    category: 'Gate',
    terminal: 'T2',
    description: 'Regional African flights boarding gates.',
    location: 'Terminal 2, Level 2',
    status: 'Active',
    mapX: 20,
    mapY: 45
  },
  {
    id: 'tf-6',
    name: 'Sky Lounge T2',
    category: 'Lounge',
    terminal: 'T2',
    description: 'Quiet premium lounge featuring workstations, free drinks, and fresh snacks.',
    location: 'Terminal 2, airside near Gate C02',
    status: 'Active',
    mapX: 60,
    mapY: 25
  },
  {
    id: 'tf-7',
    name: 'Charging & Work Station Hub',
    category: 'Facility',
    terminal: 'T2',
    description: 'High-speed wireless pads and universal plugs for traveling business professionals.',
    location: 'Terminal 2, central seating zone',
    status: 'Active',
    mapX: 40,
    mapY: 60
  },

  // International Terminal (INT)
  {
    id: 'tf-8',
    name: 'International Departure Gate B01-B20',
    category: 'Gate',
    terminal: 'INT',
    description: 'Boarding zone for global long-haul flights. Elegant spacious seating with runway view.',
    location: 'International Terminal, Level 2',
    status: 'Active',
    mapX: 15,
    mapY: 35
  },
  {
    id: 'tf-9',
    name: 'Horizon VIP Lounge',
    category: 'Lounge',
    terminal: 'INT',
    description: 'Exclusive private sanctuary with luxury dining, private suites, and premium showers.',
    location: 'International Terminal, Mezzanine Level 3',
    status: 'Active',
    mapX: 55,
    mapY: 20
  },
  {
    id: 'tf-10',
    name: 'Aura Duty Free Retail',
    category: 'Shop',
    terminal: 'INT',
    description: 'World-renowned tax-free shopping offering watches, fine spirits, and cosmetics.',
    location: 'International Terminal, Level 2 Retail Strip',
    status: 'Active',
    mapX: 45,
    mapY: 50
  },
  {
    id: 'tf-11',
    name: 'International Medical Center',
    category: 'Facility',
    terminal: 'INT',
    description: 'Fully-staffed round-the-clock clinic equipped for health checks and first-aid emergencies.',
    location: 'International Terminal, Level 1 Arrivals, near Baggage Belt 5',
    status: 'Active',
    mapX: 80,
    mapY: 70
  },

  // VIP Terminal
  {
    id: 'tf-12',
    name: 'VIP Private Gates',
    category: 'Gate',
    terminal: 'VIP',
    description: 'Private apron boarding lanes for charter flights and state delegations.',
    location: 'VIP Jet Center, Apron East',
    status: 'Active',
    mapX: 30,
    mapY: 40
  },
  {
    id: 'tf-13',
    name: 'Presidential Suites Lounge',
    category: 'Lounge',
    terminal: 'VIP',
    description: 'Ultra-private, high-security custom suites for heads of state and VVIP delegates.',
    location: 'VIP Terminal Main Building',
    status: 'Active',
    mapX: 70,
    mapY: 30
  }
];

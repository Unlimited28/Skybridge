import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Core Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Breadcrumbs from './components/Breadcrumbs';
import CommandPalette from './components/CommandPalette';
import ScrollToTop from './components/ScrollToTop';

// Page Views
import Home from './pages/Home';
import Flights from './pages/Flights';
import PassengerGuide from './pages/PassengerGuide';
import TerminalGuide from './pages/TerminalGuide';
import ShopsDining from './pages/ShopsDining';
import ParkingTransport from './pages/ParkingTransport';
import AirportServices from './pages/AirportServices';
import News from './pages/News';
import Contact from './pages/Contact';
import About from './pages/About';
import Accessibility from './pages/Accessibility';
import Careers from './pages/Careers';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

export default function App() {
  // Initialize dark mode state with LocalStorage persistence and browser preferences
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('skybridge_dark_mode');
    if (saved !== null) {
      return saved === 'true';
    }
    // Fallback to client media preferences
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // State to manage Command Palette overlay
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Sync dark mode class on document.documentElement
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('skybridge_dark_mode', String(darkMode));
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
        
        {/* Router Scroll Optimizer */}
        <ScrollToTop />

        {/* Global Command Palette */}
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Global Navigation Header */}
        <Navbar
          onSearchOpen={() => setCommandPaletteOpen(true)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Central App Workspace */}
        <main className="flex-grow flex flex-col">
          
          {/* Breadcrumbs Navigation helper bar (Not shown on Homepage) */}
          <Breadcrumbs />

          {/* Dynamic Page Router Switch */}
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/flights" element={<Flights />} />
              <Route path="/passenger-guide" element={<PassengerGuide />} />
              <Route path="/terminal-guide" element={<TerminalGuide />} />
              <Route path="/shops-dining" element={<ShopsDining />} />
              <Route path="/parking-transport" element={<ParkingTransport />} />
              <Route path="/airport-services" element={<AirportServices />} />
              <Route path="/news" element={<News />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/accessibility" element={<Accessibility />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              
              {/* Fallback Catch */}
              <Route path="*" element={<Home />} />
            </Routes>
          </div>

        </main>

        {/* Global Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

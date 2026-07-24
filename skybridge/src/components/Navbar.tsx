import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Search, Compass, Plane, FileText, ShoppingBag, CreditCard, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { label: 'Flights', path: '/flights', icon: Plane },
  { label: 'Passenger Guide', path: '/passenger-guide', icon: FileText },
  { label: 'Terminal Explorer', path: '/terminal-guide', icon: Compass },
  { label: 'Shops & Dining', path: '/shops-dining', icon: ShoppingBag },
  { label: 'Parking & Transport', path: '/parking-transport', icon: CreditCard },
  { label: 'Airport Services', path: '/airport-services', icon: Sparkles },
];

interface NavbarProps {
  onSearchOpen: () => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ onSearchOpen, darkMode, setDarkMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18">
          
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2 group" id="nav-logo">
              <div className="relative w-9 h-9 rounded-xl bg-brand-navy dark:bg-brand-sky flex items-center justify-center shadow-lg shadow-brand-navy/10 dark:shadow-brand-sky/10 group-hover:scale-105 transition-transform duration-300">
                <Compass className="w-5 h-5 text-brand-sky dark:text-brand-navy animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-brand-navy dark:text-white leading-tight font-display transition-colors">
                  SkyBridge
                </span>
                <span className="text-xxs font-semibold uppercase tracking-widest text-brand-gold">
                  International Airport
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-900 text-brand-navy dark:text-brand-sky shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-brand-navy dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  <link.icon className={`w-4 h-4 ${isActive ? 'text-brand-navy dark:text-brand-sky' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Controls: Search, DarkMode, Mobile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Command Palette Trigger Button */}
            <button
              onClick={onSearchOpen}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition-all text-xs sm:text-sm font-medium"
              id="nav-search-trigger"
              title="Open search console (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline">Search Guide...</span>
              <kbd className="hidden md:inline px-1 py-0.2 text-xxs font-sans rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 font-normal shadow-sm">
                ⌘K
              </kbd>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 transition-all"
              id="nav-dark-mode-toggle"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-brand-gold animate-spin-slow" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 transition-all"
              id="nav-mobile-toggle"
              aria-expanded={mobileMenuOpen}
              aria-label="Open main menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={handleLinkClick}
                    id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? 'bg-slate-100 dark:bg-slate-900 text-brand-navy dark:text-brand-sky'
                        : 'text-slate-600 dark:text-slate-400 hover:text-brand-navy dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <link.icon className={`w-5 h-5 ${isActive ? 'text-brand-navy dark:text-brand-sky' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
            
            <div className="p-4 border-t border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 flex flex-col space-y-3">
              <button 
                onClick={() => { onSearchOpen(); handleLinkClick(); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-sm font-medium transition-colors"
              >
                <span className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-slate-400" />
                  <span>Search Terminal Guide...</span>
                </span>
                <span className="text-xxs font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">Ctrl+K</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

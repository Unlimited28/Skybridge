import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Compass, Plane, FileText, ShoppingBag, CreditCard, Sparkles, Phone, HelpCircle, X, Shield, ArrowRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CommandItem {
  title: string;
  description: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'Navigation' | 'Services' | 'Information';
}

const COMMANDS: CommandItem[] = [
  { title: 'Home Dashboard', description: 'Go to airport main page & announcements', path: '/', icon: Compass, category: 'Navigation' },
  { title: 'Live Flight Status', description: 'Search live departures and arrivals', path: '/flights', icon: Plane, category: 'Navigation' },
  { title: 'Passenger Guide', description: 'Security, baggage, check-in, customs', path: '/passenger-guide', icon: FileText, category: 'Navigation' },
  { title: 'Terminal Explorer', description: 'Interactive gates, lounges and amenities map', path: '/terminal-guide', icon: Compass, category: 'Navigation' },
  { title: 'Shops & Dining', description: 'Duty Free, restaurants, cafes directory', path: '/shops-dining', icon: ShoppingBag, category: 'Navigation' },
  { title: 'Parking & Transport', description: 'Parking fee calculator, taxis, rentals', path: '/parking-transport', icon: CreditCard, category: 'Navigation' },
  { title: 'Premium Airport Services', description: 'VIP lounges, fast track, booking options', path: '/airport-services', icon: Sparkles, category: 'Navigation' },
  { title: 'News & Announcements', description: 'Airport updates, media, press releases', path: '/news', icon: FileText, category: 'Navigation' },
  { title: 'Contact Support', description: 'Customer service, emergency helpline, address', path: '/contact', icon: Phone, category: 'Navigation' },
  { title: 'About SkyBridge', description: 'West Africa aviation hub history & vision', path: '/about', icon: Compass, category: 'Information' },
  { title: 'Accessibility Services', description: 'Assisted travel & disabled companion support', path: '/accessibility', icon: HelpCircle, category: 'Information' },
  { title: 'Careers at SkyBridge', description: 'Join the skyward aviation operations team', path: '/careers', icon: Shield, category: 'Information' },
  { title: 'Privacy Policy', description: 'Data protection and usage terms', path: '/privacy-policy', icon: Shield, category: 'Information' },
  { title: 'Terms of Service', description: 'Website and airport security agreement', path: '/terms', icon: Shield, category: 'Information' },
  // Action shortcuts
  { title: 'Book VIP Lounge', description: 'Shortcut to premium private lounge booking', path: '/airport-services?book=srv-lounge', icon: Sparkles, category: 'Services' },
  { title: 'Book Fast Track', description: 'Shortcut to fast-track queue clearance booking', path: '/airport-services?book=srv-fasttrack', icon: Sparkles, category: 'Services' },
  { title: 'Book Elite Meet & Greet', description: 'Shortcut to VIP hostess meet-and-greet booking', path: '/airport-services?book=srv-meetgreet', icon: Sparkles, category: 'Services' },
  { title: 'Calculate Parking Cost', description: 'Pre-calculate valet and long-stay parking fees', path: '/parking-transport#calculator', icon: CreditCard, category: 'Services' },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function CommandPalette({ isOpen, onClose, darkMode, setDarkMode }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Toggle Command Palette on Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles it
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const filteredCommands = COMMANDS.filter((cmd) => {
    const s = query.toLowerCase();
    return (
      cmd.title.toLowerCase().includes(s) ||
      cmd.description.toLowerCase().includes(s) ||
      cmd.category.toLowerCase().includes(s)
    );
  });

  // Adjust scroll position when navigating via keyboard
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeEl = scrollContainerRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  const handleSelect = (item: CommandItem) => {
    navigate(item.path);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        handleSelect(filteredCommands[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/70 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />

          <div className="flex min-h-screen items-start justify-center p-4 sm:p-6 md:p-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-2xl transform divide-y divide-slate-100 dark:divide-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 transition-all overflow-hidden"
              onKeyDown={handleKeyDown}
              role="dialog"
              aria-modal="true"
            >
              <div className="relative flex items-center px-4 py-3.5">
                <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 mr-3" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a page, service (e.g. VIP Lounge), or keyword..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  className="w-full text-sm text-slate-800 dark:text-slate-100 bg-transparent border-0 outline-none placeholder-slate-400 dark:placeholder-slate-500 focus:ring-0"
                />
                
                {/* Dark mode switch inside palette for cool integration */}
                <button
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-2 transition-colors"
                  title="Toggle Display Scheme"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-brand-gold" /> : <Moon className="w-4 h-4" />}
                </button>

                <button
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div 
                ref={scrollContainerRef}
                className="max-h-96 overflow-y-auto p-2 space-y-1 scrollbar-thin"
              >
                {filteredCommands.length > 0 ? (
                  (() => {
                    // Group results by category
                    const categories: Record<string, CommandItem[]> = {};
                    filteredCommands.forEach((item) => {
                      if (!categories[item.category]) categories[item.category] = [];
                      categories[item.category].push(item);
                    });

                    let globalItemIdx = 0;

                    return Object.entries(categories).map(([categoryName, items]) => (
                      <div key={categoryName} className="py-1">
                        <div className="px-3 py-1.5 text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                          {categoryName}
                        </div>
                        <div className="space-y-0.5">
                          {items.map((item) => {
                            const currentIdx = globalItemIdx++;
                            const isSelected = currentIdx === selectedIndex;

                            const Icon = item.icon;
                            return (
                              <button
                                key={item.title}
                                data-active={isSelected}
                                onClick={() => handleSelect(item)}
                                onMouseEnter={() => setSelectedIndex(currentIdx)}
                                className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                                  isSelected
                                    ? 'bg-slate-100 dark:bg-slate-800 text-brand-navy dark:text-brand-sky shadow-sm'
                                    : 'text-slate-700 dark:text-slate-300'
                                }`}
                                id={`cp-item-${currentIdx}`}
                              >
                                <div className="flex items-center space-x-3 min-w-0">
                                  <div className={`p-2 rounded-lg transition-colors ${
                                    isSelected 
                                      ? 'bg-white dark:bg-slate-700 text-brand-navy dark:text-brand-sky' 
                                      : 'bg-slate-50 dark:bg-slate-800 text-slate-400'
                                  }`}>
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <div className="truncate text-left">
                                    <span className="block text-sm font-medium">{item.title}</span>
                                    <span className="block text-xs text-slate-400 dark:text-slate-500 truncate font-normal">
                                      {item.description}
                                    </span>
                                  </div>
                                </div>
                                {isSelected && (
                                  <motion.div
                                    layoutId="cp-arrow"
                                    className="text-brand-navy dark:text-brand-sky"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                  >
                                    <ArrowRight className="w-4 h-4 mr-1" />
                                  </motion.div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ));
                  })()
                ) : (
                  <div className="py-12 text-center">
                    <Search className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                    <p className="text-sm text-slate-500 dark:text-slate-400">No matching search options found</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Try spelling with words like "flights", "lounge", or "taxi".</p>
                  </div>
                )}
              </div>

              <div className="px-4 py-3 flex items-center justify-between bg-slate-50 dark:bg-slate-950/40 text-xxs text-slate-400 dark:text-slate-500 transition-colors">
                <div className="flex items-center space-x-4">
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm font-sans mr-1">↑↓</kbd> 
                    to navigate
                  </span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm font-sans mr-1">Enter</kbd> 
                    to select
                  </span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm font-sans mr-1">Esc</kbd> 
                    to close
                  </span>
                </div>
                <div className="hidden sm:block">
                  SkyBridge Cmd+K Search
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

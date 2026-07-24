import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Clock, MapPin, Store, Utensils, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_SHOPS } from '../mockData';
import { ShopDining } from '../types';

const CATEGORIES: ShopDining['category'][] = [
  'Duty Free',
  'Fashion',
  'Restaurants',
  'Cafés',
  'Electronics',
  'Souvenirs',
  'Pharmacy'
];

export default function ShopsDining() {
  const [selectedCategory, setSelectedCategory] = useState<ShopDining['category'] | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTerminal, setSelectedTerminal] = useState<'All' | 'T1' | 'T2' | 'INT' | 'VIP'>('All');
  const [isLoading, setIsLoading] = useState(false);

  // Trigger skeleton loading briefly when filters change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery, selectedTerminal]);

  const filteredOutlets = MOCK_SHOPS.filter((shop) => {
    // Category Filter
    if (selectedCategory !== 'All' && shop.category !== selectedCategory) return false;

    // Terminal Filter
    if (selectedTerminal !== 'All' && shop.terminal !== selectedTerminal) return false;

    // Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = shop.name.toLowerCase().includes(q);
      const matchDesc = shop.description.toLowerCase().includes(q);
      const matchLoc = shop.location.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchLoc) return false;
    }

    return true;
  });

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">Luxury At Hand</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            Shopping, Fine Dining & Duty Free
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Indulge in an award-winning tax-free lifestyle concourse. Explore global haute-couture fashion, purchase hand-crafted souvenirs, satisfy culinary appetites at international bistros, or procure premium travel gadgets.
          </p>
        </div>

        {/* Directory Filters Board */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 mb-10 transition-colors shadow-sm space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Box */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search boutiques, cafes, or pharmacy..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-colors"
                id="shop-search"
              />
            </div>

            {/* Terminal Select Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedTerminal}
                onChange={(e) => setSelectedTerminal(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-colors"
                id="shop-terminal-filter"
              >
                <option value="All">All Terminals</option>
                <option value="T1">Terminal 1 (Domestic)</option>
                <option value="T2">Terminal 2 (Regional)</option>
                <option value="INT">Terminal INT (International)</option>
                <option value="VIP">VIP Private Terminal</option>
              </select>
            </div>

            {/* Total Results Tracker */}
            <div className="md:col-span-4 text-center md:text-right text-xs text-slate-400 font-mono">
              Displaying {filteredOutlets.length} retail listings
            </div>

          </div>

          {/* Category Quick Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/60">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl text-xxs font-bold uppercase tracking-wider transition-all border ${
                selectedCategory === 'All'
                  ? 'bg-brand-navy border-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              All Outlets
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xxs font-bold uppercase tracking-wider transition-all border ${
                  selectedCategory === cat
                    ? 'bg-brand-navy border-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                id={`shop-category-tab-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Directory Cards Grid */}
        {isLoading ? (
          // Skeletons
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm p-4 animate-pulse space-y-4">
                <div className="bg-slate-200 dark:bg-slate-800 aspect-[16/10] rounded-xl w-full" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                <div className="flex justify-between pt-4">
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredOutlets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="shops-directory-grid">
            {filteredOutlets.map((outlet) => (
              <div
                key={outlet.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-xl transition-all group hover:-translate-y-1"
                id={`shop-card-${outlet.id}`}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950">
                    <img
                      src={outlet.image}
                      alt={outlet.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3.5 left-3.5 bg-slate-900/90 backdrop-blur-md text-brand-sky text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                      {outlet.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white group-hover:text-brand-sky transition-colors">
                      {outlet.name}
                    </h3>
                    <div className="flex items-center text-xxs text-slate-400 mt-1.5 space-x-2">
                      <div className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> <span>{outlet.location}</span></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed font-light">
                      {outlet.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 mt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xxs font-mono text-slate-400">
                  <div className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                    <span>Open: {outlet.hours}</span>
                  </div>
                  <span className="font-bold text-brand-gold uppercase tracking-wider">
                    Terminal {outlet.terminal}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <Store className="w-12 h-12 text-brand-gold mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">No Shops or Dining Outlets Found</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mt-1 font-light">
              We couldn't locate any facilities matching <span className="font-semibold">"{searchQuery}"</span> inside Terminal {selectedTerminal} under {selectedCategory}.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedTerminal('All');
              }}
              className="mt-4 px-5 py-2.5 bg-brand-navy dark:bg-brand-sky text-white dark:text-brand-navy text-xs font-bold rounded-xl shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

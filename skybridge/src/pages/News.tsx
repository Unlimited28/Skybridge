import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FileText, Calendar, Search, Filter, Compass, AlertCircle, ChevronRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_NEWS } from '../mockData';
import { NewsItem } from '../types';

const CATEGORIES: NewsItem['category'][] = ['Announcement', 'Press Release', 'Travel Update', 'Promotion'];

export default function News() {
  const { hash } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<NewsItem['category'] | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  // Sync scroll positioning on hash anchors (e.g., #n-1)
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const matched = MOCK_NEWS.find((n) => n.id === id);
      if (matched) {
        setActiveArticle(matched);
        setTimeout(() => {
          const el = document.getElementById('news-reader-board');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } else if (MOCK_NEWS.length > 0) {
      setActiveArticle(MOCK_NEWS[0]);
    }
  }, [hash]);

  const filteredNews = MOCK_NEWS.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSummary = item.summary.toLowerCase().includes(q);
      const matchCont = item.content.toLowerCase().includes(q);
      if (!matchTitle && !matchSummary && !matchCont) return false;
    }
    return true;
  });

  return (
    <div className="bg-brand-bg dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-1.5 font-display">SkyBridge Media</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy dark:text-white tracking-tight font-display">
            News, Advisories & Press Releases
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-light">
            Stay updated with official bulletins issued by the SkyBridge Airport Authority. Explore flight schedule updates, weather warnings, retail boutique openings, and corporate developments.
          </p>
        </div>

        {/* 2-Column Reader vs Feed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: NEWS ARTICLES LIST DIRECTORY */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Search/Filter bar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4.5 space-y-3.5 shadow-sm transition-colors">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search articles & advisories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-sky focus:border-brand-sky transition-colors"
                />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`px-2.5 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors border ${
                    selectedCategory === 'All'
                      ? 'bg-brand-navy border-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  All
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1.5 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors border ${
                      selectedCategory === cat
                        ? 'bg-brand-navy border-brand-navy text-white dark:bg-brand-sky dark:text-brand-navy dark:border-brand-sky'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles feed list */}
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin">
              {filteredNews.length > 0 ? (
                filteredNews.map((news) => {
                  const isReading = activeArticle?.id === news.id;
                  return (
                    <button
                      key={news.id}
                      onClick={() => setActiveArticle(news)}
                      className={`w-full text-left p-4 rounded-xl border transition-all text-xs flex space-x-3.5 items-start ${
                        isReading
                          ? 'bg-white dark:bg-slate-900 border-brand-navy dark:border-brand-sky ring-1 ring-brand-navy/10 dark:ring-brand-sky/20 shadow-md'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850/45'
                      }`}
                      id={`news-feed-item-${news.id}`}
                    >
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-16 h-16 rounded-lg object-cover shrink-0 bg-slate-100 dark:bg-slate-950"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-grow">
                        <div className="flex items-center justify-between text-slate-400 font-mono text-[9px]">
                          <span>{news.date}</span>
                          <span className="font-bold text-brand-gold uppercase">{news.category}</span>
                        </div>
                        <h3 className="font-bold text-slate-800 dark:text-white mt-1 leading-snug line-clamp-2">
                          {news.title}
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 font-light leading-normal">
                          {news.summary}
                        </p>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="py-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <FileText className="w-8 h-8 text-brand-gold mx-auto mb-2" />
                  <span className="block text-xs font-bold text-slate-400">No Articles Found</span>
                  <span className="block text-xxs text-slate-400 font-light mt-0.5">Try widening search tags.</span>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: DETAILED ARTICLE READER (7 Columns) */}
          <div 
            className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-md p-6 sm:p-8 min-h-[500px] flex flex-col justify-between transition-colors"
            id="news-reader-board"
          >
            {activeArticle ? (
              <div className="space-y-6">
                
                {/* Meta details */}
                <div className="flex justify-between items-center text-xxs font-mono text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    <span>Published: {activeArticle.date}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-brand-sky/20 text-brand-navy dark:text-brand-sky rounded font-bold uppercase tracking-wider">
                    {activeArticle.category}
                  </span>
                </div>

                {/* Cover Image */}
                <div className="aspect-[21/9] rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Content text */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy dark:text-white leading-tight font-display">
                    {activeArticle.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-2 border-brand-sky pl-3.5">
                    {activeArticle.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light text-justify pt-1 whitespace-pre-line">
                    {activeArticle.content}
                  </p>
                </div>

              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center py-20">
                <BookOpen className="w-10 h-10 text-brand-gold mb-3" />
                <h3 className="font-bold text-slate-800 dark:text-white">SkyBridge Reader Desk</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mt-1">Select any news item or bulletin card from the directory to start reading full disclosures.</p>
              </div>
            )}

            {/* Advisory Disclaimer */}
            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2 text-[10px] text-slate-400 font-mono leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 text-slate-400" />
              <span>For real-time operational alerts regarding flight cancellations, check airline desks or FIDS boards directly.</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

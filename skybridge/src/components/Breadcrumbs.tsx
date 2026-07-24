import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_LABELS: Record<string, string> = {
  'flights': 'Flights',
  'passenger-guide': 'Passenger Guide',
  'terminal-guide': 'Terminal Guide',
  'shops-dining': 'Shops & Dining',
  'parking-transport': 'Parking & Transport',
  'airport-services': 'Airport Services',
  'news': 'News & Media',
  'contact': 'Contact Us',
  'about': 'About Us',
  'accessibility': 'Accessibility',
  'careers': 'Careers',
  'privacy-policy': 'Privacy Policy',
  'terms': 'Terms of Service',
};

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  
  if (pathname === '/') return null;

  const paths = pathname.split('/').filter(Boolean);

  return (
    <nav 
      aria-label="Breadcrumb" 
      className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center space-x-2 text-xs sm:text-sm font-medium">
        <Link 
          to="/" 
          className="text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-brand-sky flex items-center transition-colors"
          id="breadcrumb-home"
        >
          <Home className="w-4 h-4 mr-1" />
          <span>Home</span>
        </Link>
        
        {paths.map((path, index) => {
          const to = `/${paths.slice(0, index + 1).join('/')}`;
          const isLast = index === paths.length - 1;
          const label = ROUTE_LABELS[path] || decodeURIComponent(path);

          return (
            <div key={to} className="flex items-center space-x-2">
              <ChevronRight className="w-4 h-4 text-slate-400" />
              {isLast ? (
                <span 
                  className="text-slate-800 dark:text-slate-200 font-semibold"
                  aria-current="page"
                >
                  {label}
                </span>
              ) : (
                <Link 
                  to={to} 
                  className="text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-brand-sky transition-colors"
                  id={`breadcrumb-${path}`}
                >
                  {label}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

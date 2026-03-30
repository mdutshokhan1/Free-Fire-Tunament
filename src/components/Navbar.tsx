import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, Swords, LayoutDashboard, ScrollText, BarChart3, User, LogOut, FileText, Settings, HelpCircle, Info, Home, Globe, Menu, X as CloseIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import AuthModal from './AuthModal';
import { User as UserType, NavMenuItem } from '../types';

const iconMap: Record<string, any> = {
  Trophy, Swords, BarChart3, ScrollText, FileText, Settings, HelpCircle, Info, Home, Globe, LayoutDashboard
};

const Navbar = () => {
  const location = useLocation();
  const [user, setUser] = useState<UserType | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [navItems, setNavItems] = useState<NavMenuItem[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const checkUser = () => {
      const savedUser = localStorage.getItem('ff_current_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        setUser(null);
      }
    };

    const loadNav = () => {
      const savedNav = JSON.parse(localStorage.getItem('ff_nav_items') || '[]');
      if (savedNav.length === 0) {
        const defaultNav: NavMenuItem[] = [
          { id: '1', label: 'Home', path: '/', icon: 'Home', order: 0 },
          { id: '2', label: 'Tournaments', path: '/tournaments', icon: 'Swords', order: 1 },
          { id: '3', label: 'Leaderboard', path: '/leaderboard', icon: 'BarChart3', order: 2 },
          { id: '4', label: 'Rules', path: '/rules', icon: 'ScrollText', order: 3 },
          { id: '5', label: 'Admin Panel', path: '/admin', icon: 'LayoutDashboard', order: 4 },
        ];
        localStorage.setItem('ff_nav_items', JSON.stringify(defaultNav));
        setNavItems(defaultNav);
      } else {
        setNavItems(savedNav.sort((a: any, b: any) => a.order - b.order));
      }
    };

    checkUser();
    loadNav();
    window.addEventListener('storage', checkUser);
    window.addEventListener('storage', loadNav);
    return () => {
      window.removeEventListener('storage', checkUser);
      window.removeEventListener('storage', loadNav);
    };
  }, []);

  const handleAuthSuccess = (newUser: UserType) => {
    setUser(newUser);
    localStorage.setItem('ff_current_user', JSON.stringify(newUser));
    window.dispatchEvent(new Event('storage'));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ff_current_user');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 shrink-0">
              <Trophy className="w-8 h-8 text-neon-green" />
              <span className="text-xl font-bold tracking-tighter uppercase italic">
                FF <span className="text-neon-green">Hub</span>
              </span>
            </Link>

            <div className="hidden md:flex flex-1 relative overflow-hidden h-full items-center mx-4 group">
              <button 
                onClick={() => scroll('left')}
                title="Scroll Left"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-1 bg-dark-bg/80 border border-dark-border rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-neon-green"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-dark-bg/80 to-transparent z-10 pointer-events-none" />
              
              <div 
                ref={scrollContainerRef}
                className="flex-1 flex items-center space-x-8 overflow-x-auto no-scrollbar px-8 whitespace-nowrap scroll-smooth scroll-px-8"
              >
                {navItems.map((item) => {
                  const Icon = iconMap[item.icon] || FileText;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={cn(
                        "flex items-center space-x-1 text-sm font-medium transition-colors hover:text-neon-green shrink-0",
                        location.pathname === item.path ? "text-neon-green" : "text-gray-400"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
              
              <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-dark-bg/80 to-transparent z-10 pointer-events-none" />
              
              <button 
                onClick={() => scroll('right')}
                title="Scroll Right"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-1 bg-dark-bg/80 border border-dark-border rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-neon-green"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center space-x-4 shrink-0">
              <div className="hidden md:flex items-center space-x-4">
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link 
                      to="/profile" 
                      className="flex items-center gap-3 group hover:text-neon-green transition-all"
                      title="View Profile"
                    >
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-xs font-bold text-neon-green uppercase tracking-widest group-hover:text-white transition-colors">{user.ign}</span>
                        <span className="text-[10px] text-gray-500 font-mono">{user.uid}</span>
                      </div>
                      <div className="p-2 bg-dark-surface border border-dark-border rounded group-hover:border-neon-green transition-all">
                        <User className="w-4 h-4" />
                      </div>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-2 text-gray-400 hover:text-neon-pink transition-colors"
                      title="Logout"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 border border-dark-border text-white font-bold text-sm uppercase tracking-wider hover:border-neon-green hover:text-neon-green transition-all"
                  >
                    <User className="w-4 h-4" /> Login
                  </button>
                )}
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
              >
                {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-dark-surface border-b border-dark-border animate-in slide-in-from-top duration-300 max-h-[80vh] overflow-y-auto no-scrollbar">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => {
                const Icon = iconMap[item.icon] || FileText;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center space-x-3 px-4 py-3 text-base font-bold uppercase italic tracking-tighter transition-all",
                      location.pathname === item.path ? "bg-neon-green/10 text-neon-green border-l-4 border-neon-green" : "text-gray-400 hover:bg-dark-bg hover:text-white"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-dark-border">
                {user ? (
                  <div className="space-y-2">
                    <Link
                      to="/profile"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3 bg-dark-bg border border-dark-border"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-neon-green uppercase tracking-widest">{user.ign}</span>
                        <span className="text-[10px] text-gray-500 font-mono">{user.uid}</span>
                      </div>
                      <User className="w-5 h-5 text-neon-green" />
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 text-neon-pink font-black uppercase italic tracking-tighter hover:bg-neon-pink/10 transition-all"
                    >
                      <LogOut className="w-5 h-5" /> Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setIsAuthModalOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-neon-green text-black font-black uppercase italic tracking-tighter hover:bg-neon-green/90 transition-all"
                  >
                    <User className="w-5 h-5" /> Login Now
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </>
  );
};

export default Navbar;

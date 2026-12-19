import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DeveloperAvatar } from '@/src/components/DeveloperAvatar';
import { buildHashPath } from '@/src/lib/router';
import { RouteState } from '@/src/types/portfolio';

interface NavbarProps {
  route: RouteState;
  onNavigate: (path: string) => void;
}

const NAV_TABS: Array<{ id: string; label: string; path: string; matchPages: RouteState['page'][] }> = [
  { id: 'home', label: 'Home', path: '/', matchPages: ['home'] },
  { id: 'apps', label: 'Apps', path: '/apps', matchPages: ['apps', 'app-detail'] },
  { id: 'games', label: 'Games', path: '/games', matchPages: ['games', 'game-detail'] },
  { id: 'projects', label: 'Projects', path: '/projects', matchPages: ['projects'] },
  { id: 'youtube', label: 'YouTube', path: '/youtube', matchPages: ['youtube'] },
  { id: 'certifications', label: 'Certifications', path: '/certifications', matchPages: ['certifications'] },
  { id: 'about', label: 'About', path: '/about', matchPages: ['about'] },
  { id: 'contact', label: 'Contact', path: '/contact', matchPages: ['contact'] },
];

export const Navbar: React.FC<NavbarProps> = ({ route, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#06070D]/95 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Identity: Circular Masked-Character Portrait Logo + Wordmark */}
        <a
          href={buildHashPath('/')}
          onClick={(e) => handleNav(e, '/')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-lg"
        >
          <DeveloperAvatar size="sm" alt="Rudra Kushwaha logo" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors">
            Rudra Kushwaha
          </span>
        </a>

        {/* Desktop 7-Tab Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_TABS.map((tab) => {
            const isActive = tab.matchPages.includes(route.page);
            return (
              <a
                key={tab.id}
                href={buildHashPath(tab.path)}
                onClick={(e) => handleNav(e, tab.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-white/10 bg-[#0A0E1A] px-4 py-3 space-y-1"
          >
            {NAV_TABS.map((tab) => {
              const isActive = tab.matchPages.includes(route.page);
              return (
                <a
                  key={tab.id}
                  href={buildHashPath(tab.path)}
                  onClick={(e) => handleNav(e, tab.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600/20 text-white border border-blue-500/35'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

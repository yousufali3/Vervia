import React, { useState } from 'react';
import { Eye, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onSearch: (query: string) => void;
}

export default function Header({ activeSection, setActiveSection, onSearch }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const isHome = activeSection === 'home';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-5">
      <div
        className={`max-w-6xl mx-auto h-[4.25rem] px-4 sm:px-5 rounded-2xl flex items-center justify-between gap-4 transition-all duration-500 ${
          isHome ? 'nav-glass-home' : 'nav-glass-scrolled'
        }`}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 shrink-0 group cursor-pointer"
          id="brand-logo"
          aria-label="Go to home"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-brand-cyan/20 to-brand-cyan/5 border border-brand-cyan/25 group-hover:border-brand-cyan/50 group-hover:shadow-[0_0_20px_rgba(0,255,135,0.2)] transition-all duration-300">
            <Eye className="w-4 h-4 text-brand-cyan group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="font-display text-base sm:text-lg font-bold tracking-wide text-white group-hover:text-brand-cyan transition-colors duration-300">
            Vervia<span className="text-brand-gold">.</span>
          </span>
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center p-1 rounded-xl bg-black/20 border border-white/[0.06]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative px-4 py-2 text-[13px] font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-brand-cyan' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navActivePill"
                    className="absolute inset-0 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 shadow-[0_0_16px_rgba(0,255,135,0.12)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop search + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <form
            onSubmit={handleSearchSubmit}
            className={`hidden md:flex items-center relative transition-all duration-300 ${
              searchFocused ? 'w-52 lg:w-60' : 'w-44 lg:w-52'
            }`}
          >
            <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onSearch(e.target.value);
              }}
              className="w-full bg-white/[0.06] hover:bg-white/[0.09] focus:bg-white/[0.1] text-sm text-white placeholder-slate-400 pl-10 pr-4 py-2.5 border border-white/[0.08] rounded-xl focus:outline-none focus:border-brand-cyan/35 focus:ring-2 focus:ring-brand-cyan/10 transition-all"
            />
          </form>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border transition-all duration-200 ${
              isOpen
                ? 'bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan'
                : 'bg-white/[0.06] border-white/[0.08] text-white hover:bg-white/10 hover:border-white/15'
            }`}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            />

            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`lg:hidden relative z-50 max-w-6xl mx-4 sm:mx-auto mt-3 rounded-2xl overflow-hidden ${
                isHome ? 'nav-glass-home' : 'nav-glass-scrolled'
              }`}
            >
              <div className="p-5 space-y-5">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      onSearch(e.target.value);
                    }}
                    className="w-full bg-white/[0.06] text-sm text-white placeholder-slate-400 pl-10 pr-4 py-3 border border-white/[0.08] rounded-xl focus:outline-none focus:border-brand-cyan/35 focus:ring-2 focus:ring-brand-cyan/10"
                  />
                </div>

                <nav className="space-y-1">
                  {navLinks.map((link, index) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleNavClick(link.id)}
                        className={`flex items-center w-full gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-200 ${
                          isActive
                            ? 'bg-brand-cyan/10 border border-brand-cyan/25 text-brand-cyan'
                            : 'text-slate-200 hover:bg-white/[0.06] hover:text-white border border-transparent'
                        }`}
                      >
                        <span className="text-[11px] font-mono text-slate-500 w-5">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-medium">{link.label}</span>
                        {isActive && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-gold" />
                        )}
                      </button>
                    );
                  })}
                </nav>

                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="w-full py-3.5 rounded-xl bg-brand-cyan text-obsidian-bg text-sm font-semibold tracking-wide hover:brightness-110 active:scale-[0.98] transition-all cyber-cut"
                >
                  Get in Touch
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

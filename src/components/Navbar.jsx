
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TOURNAMENT_INFO } from '../data/tournamentData';

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT KSL', href: '#about' },
  { label: 'OUR VISION', href: '#vision' },
  { label: 'TEAMS', href: '#teams' },
  { label: 'SPONSORS', href: '#sponsors' },
  { label: 'AWARDS', href: '#awards' },
  { label: 'STATISTICS', href: '#news' },
  { label: 'CAPTAINS', href: '#captains' },
  { label: 'CONTACT', href: '#contact' },
  { label: 'PLAYERS', href: '#auction' },
  { label: 'AUCTION HIGHLIGHTS', href: '#auction-highlights' },
  { label: 'AUCTION NOTICE', href: '#auction-announcement' },
  { label: 'BRACKET', href: '#bracket' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b-2 border-[#DC0808] shadow-md shadow-red-950/10">

      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 h-20 flex items-center justify-between gap-4">

        {/* Official Red & White Brand Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <div className="h-13 rounded-xl overflow-hidden bg-[#F70000] border border-[#DC0808] shadow-md shadow-red-600/20 px-1.5 py-0.5 flex items-center">
            <img
              src={TOURNAMENT_INFO.logoUrl}
              alt="Konnagar Super League 2026 Official Logo"
              className="h-full w-auto object-contain"
            />
          </div>

          <div className="leading-none hidden 2xl:block">
            <div className="font-bebas text-2xl tracking-wider text-[#DC0808]">
              {TOURNAMENT_INFO.shortName}
            </div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-600">
              Official League
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden xl:flex items-center gap-1"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-lg text-xs font-extrabold tracking-wider text-slate-800 hover:text-[#DC0808] hover:bg-red-50 transition whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2.5 rounded-xl border border-red-200 bg-red-50 text-[#DC0808] hover:bg-[#DC0808] hover:text-white transition"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-b-2 border-[#DC0808] overflow-hidden"
          >
            <div className="px-4 py-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-red-50 border border-red-100 text-xs font-extrabold tracking-wider text-slate-800 hover:bg-[#DC0808] hover:text-white text-center transition"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
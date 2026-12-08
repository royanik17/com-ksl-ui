import { motion } from 'framer-motion';
import { Calendar, MapPin, Compass, UserPlus, ChevronDown } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { TOURNAMENT_INFO } from '../data/tournamentData';

export default function HeroSection({ onOpenRegister }) {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-[#B50505] text-white border-b-4 border-white"
    >
      {/* Stadium Floodlights Backdrop tinted in KSL Red */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 opacity-30 mix-blend-luminosity"
        style={{ backgroundImage: "url('/images/stadium-hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#8F0303]/95 via-[#DC0808]/88 to-[#660202]/95" />
      <div className="absolute inset-0 red-pitch-pattern pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Main Identity */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-8 space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1.5 shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC0808] animate-pulse" />
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
              {TOURNAMENT_INFO.name}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-6">
            {/* Official Red & White Logo Lockup */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-56 sm:w-64 rounded-2xl overflow-hidden border-2 border-white bg-[#F70000] shadow-2xl shadow-black/30 shrink-0 p-2"
            >
              <img
                src={TOURNAMENT_INFO.logoUrl}
                alt="Official Konnagar Super League 2026 Logo"
                className="w-full h-auto object-contain rounded-lg"
              />
            </motion.div>

            <div>
              <h1 className="font-bebas text-5xl sm:text-6xl xl:text-7xl leading-[0.93] text-white tracking-wide drop-shadow-md">
                {TOURNAMENT_INFO.heroHeading}
              </h1>
              <p className="mt-3 inline-block rounded-lg bg-white/15 border border-white/30 px-3.5 py-1.5 text-base sm:text-xl font-extrabold tracking-wider text-white">
                {TOURNAMENT_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Date & Venue Pills */}
          <div className="flex flex-wrap gap-3 text-sm">
            <div className="inline-flex items-center gap-2.5 rounded-xl bg-white text-slate-900 px-4 py-2.5 shadow-md">
              <Calendar className="w-4 h-4 text-[#DC0808]" />
              <span className="font-bold">{TOURNAMENT_INFO.dateLabel}</span>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-xl bg-white text-slate-900 px-4 py-2.5 shadow-md">
              <MapPin className="w-4 h-4 text-[#DC0808]" />
              <span className="font-bold">{TOURNAMENT_INFO.venue}</span>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-red-100">
              Countdown to Kickoff
            </div>
            <CountdownTimer targetDate={TOURNAMENT_INFO.kickoffIso} />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-xl bg-white text-[#C80707] font-extrabold text-sm uppercase tracking-wider px-6 py-3.5 shadow-xl hover:bg-red-50 transition"
            >
              <Compass className="w-4 h-4" />
              EXPLORE TOURNAMENT
            </a>
          </div>
        </motion.div>

        {/* Right Cinematic Stadium Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="lg:col-span-4 hidden lg:block"
        >
          <div className="rounded-3xl bg-white p-3 shadow-2xl shadow-black/35">
            <div className="relative rounded-2xl overflow-hidden h-[420px]">
              <img
                src="/images/player-action.jpg"
                alt="Football action under floodlights"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7D0303]/95 via-[#990404]/30 to-transparent" />
              <div className="absolute top-4 right-4 coming-soon-badge rounded-full px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest">
                SEASON 2026
              </div>
              <div className="absolute bottom-5 left-5 right-5 space-y-1.5 text-white">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-red-200">
                  Official League Spotlight
                </div>
                <div className="font-bebas text-3xl leading-none">
                  4 FRANCHISES • 1 CHAMPION
                </div>
                <p className="text-xs text-red-50">
                  Floodlit football action, player auction, and championship glory in Konnagar.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}

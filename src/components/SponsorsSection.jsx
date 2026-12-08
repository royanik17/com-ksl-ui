import { motion } from 'framer-motion';
import { Handshake, Sparkles } from 'lucide-react';
import { SPONSOR_CATEGORIES } from '../data/tournamentData';

export default function SponsorsSection({ onBecomeSponsor }) {
  return (
    <section id="sponsors" className="py-20 border-b border-red-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block rounded-full bg-red-50 border border-red-200 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
            Official Partnerships
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900">
            POWERED BY OUR <span className="text-[#DC0808]">PARTNERS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Great tournaments are built with great partnerships.
          </p>
        </div>

        <div className="space-y-10">
          {SPONSOR_CATEGORIES.map((group) => {
            const gridCols =
              group.slots.length === 1
                ? 'max-w-xl mx-auto grid-cols-1'
                : group.slots.length === 2
                ? 'max-w-4xl mx-auto grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

            return (
              <div key={group.id} className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-red-300" />
                  <h3 className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-[#DC0808]">
                    {group.category}
                  </h3>
                  <span className="h-px w-10 bg-red-300" />
                </div>

                <div className={`grid gap-5 ${gridCols}`}>
                  {group.slots.map((slot, idx) => (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className={`bg-red-50/40 hover:bg-white rounded-2xl text-center flex flex-col items-center justify-center gap-3 border-2 border-dashed border-red-300 hover:border-[#DC0808] shadow-sm hover:shadow-xl transition duration-300 ${
                        group.tierSize === 'lg' ? 'p-10' : group.tierSize === 'md' ? 'p-8' : 'p-6'
                      }`}
                    >
                      {slot.logoUrl ? (
                        <img
                          src={slot.logoUrl}
                          alt={slot.brandName}
                          className="max-h-20 object-contain"
                        />
                      ) : (
                        <>
                          <div className="bg-red-gradient text-white rounded-lg px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-1.5 shadow-sm">
                            <Sparkles className="w-3.5 h-3.5" />
                            {slot.placeholderTitle}
                          </div>
                          <div className="coming-soon-pill-white text-[11px] font-extrabold uppercase tracking-wider rounded-full px-3.5 py-1">
                            {slot.placeholderSub}
                          </div>
                        </>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-4">
          <a
            href="#contact"
            onClick={onBecomeSponsor}
            className="inline-flex items-center gap-2.5 bg-red-gradient text-white font-extrabold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-xl shadow-red-600/25 hover:brightness-110 transition"
          >
            <Handshake className="w-5 h-5" />
            BECOME A SPONSOR
          </a>
        </div>
      </div>
    </section>
  );
}

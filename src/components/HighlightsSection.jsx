import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { TOURNAMENT_HIGHLIGHTS } from '../data/tournamentData';

export default function HighlightsSection() {
  return (
    <section id="highlights" className="py-20 border-b border-red-100 bg-[#FFF8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-red-200 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
            <Sparkles className="w-3.5 h-3.5" /> Tournament Experience
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900">
            TOURNAMENT <span className="text-[#DC0808]">HIGHLIGHTS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From the high-voltage Player Auction to the Championship Final and Award Ceremony,
            every chapter of KSL 2026 is built for unforgettable football drama.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOURNAMENT_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="ksl-white-card ksl-card-hover rounded-3xl overflow-hidden flex flex-col group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full transition duration-500 group-hover:scale-105 ${
                    item.id === 'teams' ? 'object-contain bg-[#F70000] p-4' : 'object-cover'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-lg bg-[#DC0808] border border-white/70 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
                  {item.tag}
                </span>
              </div>
              <div className="p-6 flex-1 space-y-2">
                <h3 className="font-bebas text-2xl text-slate-900 tracking-wide">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

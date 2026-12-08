import { motion } from 'framer-motion';
import { Megaphone, Clock } from 'lucide-react';
import { NEWS_UPDATES } from '../data/tournamentData';

export default function NewsSection() {
  return (
    <section id="news" className="py-20 border-b border-red-100 bg-white white-pitch-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 coming-soon-badge rounded-full px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em]">
            <Megaphone className="w-3.5 h-3.5" /> Official Bulletin
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900">
            LATEST <span className="text-[#DC0808]">NEWS &amp; ANNOUNCEMENTS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Stay tuned for registration deadlines, franchise reveals, sponsor partnerships, and matchday updates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {NEWS_UPDATES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="ksl-white-card ksl-card-hover border-t-4 border-t-[#DC0808] rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    {item.category}
                  </span>
                  <span className="coming-soon-pill-white rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase inline-flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3 text-[#DC0808]" /> PENDING
                  </span>
                </div>
                <h3 className="font-bebas text-2xl text-[#DC0808] tracking-wider">{item.headline}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
              <div className="pt-3 border-t border-red-100 text-[11px] font-extrabold uppercase tracking-wider text-[#DC0808]">
                KSL 2026 Media Desk
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

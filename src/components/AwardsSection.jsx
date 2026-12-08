import { motion } from 'framer-motion';
import { Trophy, Medal, Flame, Shield, Crown, Award } from 'lucide-react';
import { AWARDS_LIST } from '../data/tournamentData';

const AWARD_ICONS = [Trophy, Medal, Flame, Shield, Crown, Award];

export default function AwardsSection() {
  return (
    <section
      id="awards"
      className="py-20 bg-gradient-to-b from-[#B90606] to-[#7F0303] text-white red-pitch-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Trophy Spotlight Banner */}
        <div className="bg-white text-slate-900 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xl shadow-black/30">
          <div className="lg:col-span-5 h-64 lg:h-full relative">
            <img
              src="/images/ksl-trophy.jpg"
              alt="Konnagar Super League 2026 Trophies"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-3">
            <span className="inline-block rounded-full bg-red-50 border border-red-200 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
              Honouring Excellence
            </span>
            <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900 leading-none">
              AWARDS &amp; <span className="text-[#DC0808]">RECOGNITION</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Champions and standout performers of Konnagar Super League 2026 will be immortalized
              with official league trophies on Finale Night.
            </p>
          </div>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AWARDS_LIST.map((award, idx) => {
            const Icon = AWARD_ICONS[idx % AWARD_ICONS.length];
            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white text-slate-900 rounded-2xl p-6 flex items-start gap-4 shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-red-gradient text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/25">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#DC0808]">
                    {award.badge}
                  </span>
                  <h3 className="font-bebas text-2xl text-slate-900 mt-0.5">{award.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

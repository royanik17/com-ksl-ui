import { motion } from 'framer-motion';
import { Eye, Target, Star, Users, Award, Shield, Flame } from 'lucide-react';
import { MISSION_ITEMS } from '../data/tournamentData';

const MISSION_ICONS = [Star, Flame, Users, Award, Shield];

export default function VisionSection() {
  return (
    <section
      id="vision"
      className="py-20 border-b border-red-100 bg-gradient-to-b from-[#FFF5F5] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block rounded-full bg-white border border-red-200 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
            Purpose &amp; Direction
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900">
            OUR <span className="text-[#DC0808]">VISION &amp; MISSION</span>
          </h2>
        </div>

        {/* Vision Statement Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-red-gradient text-white p-8 sm:p-10 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl shadow-red-600/25"
        >
          <div className="absolute inset-0 red-pitch-pattern pointer-events-none" />
          <div className="relative space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-white text-[#DC0808] flex items-center justify-center mx-auto shadow-lg">
              <Eye className="w-7 h-7" />
            </div>
            <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-red-100">
              Our Vision
            </div>
            <blockquote className="font-display text-2xl sm:text-3xl text-white leading-snug">
              &ldquo;To create a platform that celebrates football, discovers local talent and brings
              communities together through the beautiful game.&rdquo;
            </blockquote>
          </div>
        </motion.div>

        {/* Mission Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-[#DC0808]">
            <Target className="w-4 h-4" /> Our Mission
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MISSION_ITEMS.map((item, idx) => {
              const Icon = MISSION_ICONS[idx % MISSION_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="ksl-white-card ksl-card-hover rounded-2xl p-5 flex flex-col gap-3 border-t-4 border-t-[#DC0808]"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-[#DC0808] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

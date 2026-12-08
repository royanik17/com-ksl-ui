import { motion } from 'framer-motion';
import { Shield, Clock } from 'lucide-react';
import { PARTICIPATING_TEAMS } from '../data/tournamentData';

export default function TeamsSection() {
  return (
    <section
      id="teams"
      className="py-20 bg-gradient-to-b from-[#C80707] to-[#8F0303] text-white red-pitch-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block bg-white text-[#DC0808] rounded-full px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] shadow-md">
            Franchise Reveal
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-white">MEET THE TEAMS</h2>
          <p className="font-display text-lg sm:text-xl uppercase tracking-[0.18em] text-red-100">
            THE RACE FOR GLORY STARTS SOON
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARTICIPATING_TEAMS.map((team, idx) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white text-slate-900 rounded-3xl p-6 text-center shadow-2xl shadow-black/25 hover:-translate-y-1.5 transition duration-300 flex flex-col items-center justify-between gap-5"
            >
              {/* Top Tag */}
              <div className="w-full flex items-center justify-between text-[10px] font-extrabold uppercase tracking-widest">
                <span className="text-slate-500">{team.slotLabel}</span>
                <span className="coming-soon-pill-white rounded-full px-2.5 py-0.5">
                  OFFICIAL SLOT
                </span>
              </div>

              {/* Crest Placeholder or Real Logo */}
              <div className="relative my-2">
                <div className="w-28 h-28 rounded-2xl border-2 border-dashed border-[#DC0808] bg-red-50 flex flex-col items-center justify-center shadow-inner">
                  {team.logo ? (
                    <img
                      src={team.logo}
                      alt={team.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <>
                      <Shield className="w-11 h-11 text-[#DC0808] stroke-[1.75]" />
                      <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#DC0808] mt-1">
                        CREST TBA
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Team Name & Status in Red & White */}
              <div className="space-y-2.5 w-full">
                <h3 className="font-bebas text-3xl text-slate-900 tracking-wider">{team.name}</h3>
                <div className="inline-flex items-center justify-center gap-1.5 bg-red-gradient text-white rounded-xl px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider w-full shadow-md">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{team.status}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

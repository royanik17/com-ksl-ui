import { motion } from 'framer-motion';
import { Shield, Crown, Users, CheckCircle2 } from 'lucide-react';
import { PARTICIPATING_TEAMS } from '../data/tournamentData';

const ROLE_BADGE_STYLES = {
  Captain: 'bg-[#DC0808] text-white border-[#DC0808]',
  Goalkeeper: 'bg-slate-900 text-white border-slate-900',
  Marquee: 'bg-red-50 text-[#DC0808] border-red-200',
  'Pool Player': 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function TeamsSection() {
  return (
    <section
      id="teams"
      className="py-20 bg-gradient-to-b from-[#C80707] to-[#8F0303] text-white red-pitch-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block bg-white text-[#DC0808] rounded-full px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] shadow-md">
            Official Franchises &amp; Squads
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-white">MEET THE TEAMS</h2>
          <p className="font-display text-lg sm:text-xl uppercase tracking-[0.18em] text-red-100">
            FOUR FRANCHISES. TWENTY PLAYERS. ONE CHAMPION.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {PARTICIPATING_TEAMS.map((team, idx) => {
            const players = team.players || [];

            return (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl shadow-black/25 flex flex-col border-t-4 border-white"
              >
                {/* Franchise Header */}
                <div className="p-6 bg-gradient-to-r from-red-50 via-white to-red-50/40 border-b border-red-100">
                  <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-widest mb-4">
                    <span className="text-slate-500">{team.slotLabel}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DC0808] text-white px-3 py-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {team.status}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#DC0808] bg-slate-950 shrink-0 shadow-lg flex items-center justify-center">
                      {team.logo ? (
                        <img
                          src={team.logo}
                          alt={`${team.name} Logo`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Shield className="w-10 h-10 text-[#DC0808]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="font-bebas text-3xl sm:text-4xl text-slate-900 tracking-wide leading-none">
                        {team.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {team.captain && (
                          <span className="inline-flex items-center gap-1.5 font-bold text-slate-800 bg-white border border-red-200 rounded-lg px-2.5 py-1">
                            <Crown className="w-3.5 h-3.5 text-[#DC0808]" />
                            Captain: {team.captain}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#DC0808] bg-red-50 border border-red-200 rounded-lg px-2.5 py-1">
                          <Users className="w-3.5 h-3.5" />
                          {players.length} Players
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Squad Roster */}
                <div className="p-5 sm:p-6 flex-1 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-500 px-1">
                    <span>Squad Roster</span>
                    <span>Category</span>
                  </div>

                  <div className="divide-y divide-red-100 rounded-2xl border border-red-100 overflow-hidden bg-slate-50/50">
                    {players.map((player) => (
                      <div
                        key={player.name}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-red-50/50 transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl overflow-hidden border border-red-200 bg-slate-900 shrink-0">
                            {player.image ? (
                              <img
                                src={`${import.meta.env.BASE_URL}${player.image}`}
                                alt={player.name}
                                loading="lazy"
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center font-bebas text-lg text-white">
                                {player.name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-sm text-slate-900 truncate">
                                {player.name}
                              </span>
                              {player.isCaptain && (
                                <Crown
                                  className="w-3.5 h-3.5 text-[#DC0808] shrink-0"
                                  aria-label="Team Captain"
                                />
                              )}
                            </div>
                            <div className="text-[11px] font-medium text-slate-500 truncate">
                              {player.position}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                            ROLE_BADGE_STYLES[player.role] ||
                            'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {player.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

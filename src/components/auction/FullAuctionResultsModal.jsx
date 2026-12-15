import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trophy, Gavel, Shield, Clock } from 'lucide-react';
import { formatCr } from '../../data/auctionHighlightsData';

export default function FullAuctionResultsModal({
  isOpen,
  onClose,
  data,
  onSelectPlayer,
}) {
  const [tab, setTab] = useState('sales');
  const [teamFilter, setTeamFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  if (!data) return null;

  const sortedSales = [...data.players]
    .filter((p) => (teamFilter === 'ALL' ? true : p.teamName === teamFilter))
    .filter((p) => (categoryFilter === 'ALL' ? true : p.category === categoryFilter))
    .sort((a, b) => a.saleNumber - b.saleNumber);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-3xl overflow-hidden bg-[#08080B] border border-[#D4AF37]/45 shadow-[0_30px_90px_-20px_rgba(212,175,55,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-[#171206] via-[#0B0B0E] to-[#111217] flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#D4AF37]">
                  Official KSL 2026 Ledger
                </span>
                <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
                  ALL AUCTION RESULTS &amp; BID LOG
                </h3>
              </div>

              <button
                onClick={onClose}
                className="p-2.5 rounded-xl bg-white/10 text-slate-200 hover:bg-[#D4AF37] hover:text-black transition"
                aria-label="Close results"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-5 sm:px-6 pt-4 pb-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-black/40">
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'sales', label: `Sales Log (${data.players.length})`, icon: Trophy },
                  { key: 'teams', label: `Team Purses (${data.teams.length})`, icon: Shield },
                  { key: 'bids', label: `Bid History (${data.bids.length})`, icon: Gavel },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.key}
                      onClick={() => setTab(t.key)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition ${
                        tab === t.key
                          ? 'bg-gradient-to-r from-[#F5C842] to-[#D4AF37] text-black'
                          : 'bg-white/[0.05] text-[#C0C0C0] border border-white/10 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {tab === 'sales' && (
                <div className="flex flex-wrap gap-2 text-xs">
                  <select
                    value={teamFilter}
                    onChange={(e) => setTeamFilter(e.target.value)}
                    className="rounded-xl bg-[#111116] border border-white/15 px-3 py-1.5 text-white focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="ALL">All Teams</option>
                    {data.teams.map((t) => (
                      <option key={t.name} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="rounded-xl bg-[#111116] border border-white/15 px-3 py-1.5 text-white focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="ALL">All Categories</option>
                    <option value="Marquee">Marquee</option>
                    <option value="GK">GK</option>
                    <option value="Pool">Pool</option>
                  </select>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {tab === 'sales' && (
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
                  <table className="w-full text-sm">
                    <thead className="bg-white/[0.04] border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-[#C0C0C0]">
                      <tr>
                        <th className="py-3 px-4 text-left">Sale #</th>
                        <th className="py-3 px-3 text-left">Player</th>
                        <th className="py-3 px-3 text-left">Category</th>
                        <th className="py-3 px-3 text-left">Winning Team</th>
                        <th className="py-3 px-3 text-right">Base</th>
                        <th className="py-3 px-4 text-right text-[#D4AF37]">Sold Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {sortedSales.map((p) => (
                        <tr
                          key={p.id}
                          onClick={() => onSelectPlayer(p)}
                          className="hover:bg-[#D4AF37]/10 cursor-pointer transition"
                        >
                          <td className="py-3 px-4 font-bold text-[#C0C0C0] tabular-nums">
                            #{String(p.saleNumber).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={`${import.meta.env.BASE_URL}${p.image}`}
                                alt={p.name}
                                className="w-9 h-9 rounded-lg object-cover object-top border border-[#D4AF37]/40"
                              />
                              <div>
                                <div className="font-bold text-white">{p.name}</div>
                                <div className="text-[11px] text-slate-400">{p.position}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase text-[#C0C0C0]">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2">
                              {p.teamLogo && (
                                <img
                                  src={p.teamLogo}
                                  alt={p.teamName}
                                  className="w-6 h-6 rounded object-cover"
                                />
                              )}
                              <span className="text-xs font-semibold text-white">{p.teamName}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right text-slate-400 tabular-nums">
                            {formatCr(p.basePrice)}
                          </td>
                          <td className="py-3 px-4 text-right font-bebas text-xl text-[#D4AF37] tabular-nums">
                            {formatCr(p.soldPrice)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {tab === 'teams' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.teams.map((t) => {
                    const bought = data.players.filter((p) => p.teamName === t.name);
                    return (
                      <div
                        key={t.teamIndex}
                        className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={t.logo}
                              alt={t.name}
                              className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/60"
                            />
                            <div>
                              <div className="font-bebas text-2xl text-white">{t.name}</div>
                              <div className="text-xs text-[#C0C0C0]">Captain: {t.captain}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bebas text-2xl text-[#D4AF37]">
                              {formatCr(t.spent)}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {formatCr(t.remaining)} Left
                            </div>
                          </div>
                        </div>
                        <div className="divide-y divide-white/10 rounded-xl bg-black/40 border border-white/10">
                          {bought.map((p) => (
                            <button
                              key={p.id}
                              onClick={() => onSelectPlayer(p)}
                              className="w-full px-3 py-2 flex items-center justify-between text-xs hover:bg-white/[0.04] text-left"
                            >
                              <span className="font-semibold text-white">
                                {p.name}{' '}
                                <span className="text-slate-400 font-normal">({p.category})</span>
                              </span>
                              <span className="font-bold text-[#D4AF37] tabular-nums">
                                {formatCr(p.soldPrice)}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {tab === 'bids' && (
                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
                  {data.bids.map((b) => (
                    <div
                      key={b.bidNumber}
                      className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] font-bold flex items-center justify-center shrink-0">
                          #{b.bidNumber}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-white truncate">{b.playerName}</div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                            <Clock className="w-3 h-3" /> {b.time} • {b.teamName} ({b.type})
                          </div>
                        </div>
                      </div>
                      <span className="font-bebas text-2xl text-[#D4AF37] shrink-0">
                        {formatCr(b.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

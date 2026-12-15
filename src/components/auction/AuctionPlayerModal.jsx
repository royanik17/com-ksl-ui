import { AnimatePresence, motion } from 'framer-motion';
import { X, Gavel, TrendingUp, Clock, ShieldCheck, Award } from 'lucide-react';
import { formatCr } from '../../data/auctionHighlightsData';

export default function AuctionPlayerModal({ player, onClose }) {
  return (
    <AnimatePresence>
      {player && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-[#09090B] border border-[#D4AF37]/50 shadow-[0_30px_80px_-20px_rgba(212,175,55,0.35)] my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Golden Hairline */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#8A6D1C] via-[#F5C842] to-[#C0C0C0]" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-white/10 border border-white/15 text-slate-200 hover:bg-[#D4AF37] hover:text-black transition"
              aria-label="Close player profile"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              {/* Left Player Portrait */}
              <div className="sm:col-span-5 relative bg-gradient-to-b from-[#1A1407] via-[#0B0B0E] to-black min-h-[280px] flex items-end overflow-hidden border-b sm:border-b-0 sm:border-r border-white/10">
                <img
                  src={`${import.meta.env.BASE_URL}${player.image}`}
                  alt={player.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-black shadow-lg">
                  <Award className="w-3 h-3" />
                  GOLD SOLD
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C0C0C0]">
                    Sale #{player.saleNumber} • {player.categoryLabel}
                  </div>
                  <h3 className="font-bebas text-3xl text-white tracking-wide leading-none mt-1">
                    {player.name}
                  </h3>
                </div>
              </div>

              {/* Right Bio, Team & Bid History */}
              <div className="sm:col-span-7 p-6 space-y-5">
                <div className="flex items-center gap-3.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                  {player.teamLogo && (
                    <img
                      src={player.teamLogo}
                      alt={player.teamName}
                      className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/60 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#C0C0C0]">
                      Winning Franchise
                    </div>
                    <div className="font-bebas text-2xl text-[#D4AF37] tracking-wide truncate">
                      {player.teamName}
                    </div>
                    <div className="text-xs text-slate-400">{player.position}</div>
                  </div>
                </div>

                {/* Price Metrics */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-[#C0C0C0]">Base Price</div>
                    <div className="font-bebas text-2xl text-white mt-0.5">
                      {formatCr(player.basePrice)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/50 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-[#F5C842]">Sold Price</div>
                    <div className="font-bebas text-2xl text-[#F5C842] mt-0.5">
                      {formatCr(player.soldPrice)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-[#C0C0C0]">Multiplier</div>
                    <div className="font-bebas text-2xl text-emerald-400 mt-0.5 inline-flex items-center justify-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {player.multiplier}x
                    </div>
                  </div>
                </div>

                {/* Player Bid Log */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-[#C0C0C0]">
                    <span className="inline-flex items-center gap-1.5">
                      <Gavel className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Bidding Progression
                    </span>
                    <span>{player.bids?.length || 0} Bids Logged</span>
                  </div>

                  <div className="max-h-40 overflow-y-auto divide-y divide-white/10 rounded-xl bg-black/60 border border-white/10">
                    {(player.bids || []).map((b) => (
                      <div
                        key={b.bidNumber}
                        className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">{b.teamName}</div>
                          <div className="text-[10px] text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {b.time} • #{b.bidNumber}
                          </div>
                        </div>
                        <span className="font-bebas text-xl text-[#D4AF37] shrink-0">
                          {formatCr(b.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Verified Official KSL 2026 Auction Record</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

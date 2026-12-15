
import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Crown,
  Wallet,
  Users,
  ChevronDown,
  ChevronUp,
  Star,
  Award,
  TrendingUp,
  Medal,
  Shield,
  Zap,
} from 'lucide-react';

// =====================================================
// KSL 2026 PLAYER PHOTO DIRECTORY
// Keep these paths consistent with your public assets.
// =====================================================

const PLAYER_PHOTOS = {
  'Soumyadeep Chatterjee':
    'Captains/AuctionPlayers/goalkeepers/Soumyadeep_GK.png',
  'Debwrick Sinha':
    'Captains/AuctionPlayers/goalkeepers/DEBWRICK_GK.png',
  'Debargha Raha':
    'Captains/AuctionPlayers/goalkeepers/Debargha_GK.png',
  'Suvankar Sarkar':
    'Captains/AuctionPlayers/goalkeepers/Suvankar_GK.png',

  'Pradipta Paul':
    'Captains/AuctionPlayers/marquee/Pradipta_M.png',
  'Arpan Mitra':
    'Captains/AuctionPlayers/marquee/Arpan_M.png',
  'Anik Roy':
    'Captains/AuctionPlayers/marquee/Anik_M.png',
  'Argha Basu Roy Chowdhury':
    'Captains/AuctionPlayers/marquee/Argha_M.png',

  'Deepanjan Dey':
    'Captains/AuctionPlayers/other/Deepanjan_P.png',
  'Srinjoy Nandy':
    'Captains/AuctionPlayers/other/Srinjoy_P.png',
  'Sayak Roy':
    'Captains/AuctionPlayers/other/Sayak_P.png',
  'Sirshendu Banerjee':
    'Captains/AuctionPlayers/other/Sirshendu_P.png',
  'Purab Bhattacharya':
    'Captains/AuctionPlayers/other/Purab_P.png',
  'Mayukh Das':
    'Captains/AuctionPlayers/other/Mayukh_P.png',
  'Shantam Bose':
    'Captains/AuctionPlayers/other/Shantam_P.png',
  'Soham Paul':
    'Captains/AuctionPlayers/other/Soham_P.png',
};

// =====================================================
// OFFICIAL AUCTION DATA
// =====================================================

const AUCTION_TEAMS = [
  {
    id: 'golden',
    name: 'GOLDEN PANTHER',
    captain: 'Soumyajeet Dutta',
    budget: 80,
    spent: 79,
    remaining: 1,
    color: '#D4AF37',
    categoryCounts: {
      marquee: 1,
      goalkeeper: 1,
      pool: 2,
    },
    players: [
      { name: 'Soumyadeep Chatterjee', price: 6 },
      { name: 'Argha Basu Roy Chowdhury', price: 10 },
      { name: 'Shantam Bose', price: 32 },
      { name: 'Sirshendu Banerjee', price: 31 },
    ],
  },
  {
    id: 'thunder',
    name: 'THUNDERBOLTS FC',
    captain: 'Pinakesh Biswas',
    budget: 80,
    spent: 71,
    remaining: 9,
    color: '#409CFF',
    categoryCounts: {
      marquee: 1,
      goalkeeper: 1,
      pool: 2,
    },
    players: [
      { name: 'Debwrick Sinha', price: 6 },
      { name: 'Anik Roy', price: 10 },
      { name: 'Deepanjan Dey', price: 34 },
      { name: 'Soham Paul', price: 21 },
    ],
  },
  {
    id: 'invictus',
    name: 'REAL INVICTUS FC',
    captain: 'Debangan Basu',
    budget: 80,
    spent: 79,
    remaining: 1,
    color: '#DC0808',
    categoryCounts: {
      marquee: 1,
      goalkeeper: 1,
      pool: 2,
    },
    players: [
      { name: 'Suvankar Sarkar', price: 16.5 },
      { name: 'Pradipta Paul', price: 31.5 },
      { name: 'Srinjoy Nandy', price: 1 },
      { name: 'Sayak Roy', price: 30 },
    ],
  },
  {
    id: 'weekend',
    name: 'WEEKEND TURF FRIENDS',
    captain: 'Tamoghnya Nag',
    budget: 80,
    spent: 61,
    remaining: 19,
    color: '#35DF65',
    categoryCounts: {
      marquee: 1,
      goalkeeper: 1,
      pool: 2,
    },
    players: [
      { name: 'Debargha Raha', price: 12 },
      { name: 'Arpan Mitra', price: 17 },
      { name: 'Mayukh Das', price: 31 },
      { name: 'Purab Bhattacharya', price: 1 },
    ],
  },
];

// =====================================================
// HELPERS
// =====================================================

const formatCr = (value) => {
  return `${Number.isInteger(value) ? value : value.toFixed(1)} Cr`;
};

const ALL_PLAYERS = AUCTION_TEAMS.flatMap((team) =>
  team.players.map((player) => ({
    ...player,
    team: team.name,
    teamColor: team.color,
  }))
);

const TOTAL_SPENT = AUCTION_TEAMS.reduce(
  (total, team) => total + team.spent,
  0
);

const TOTAL_BUDGET = AUCTION_TEAMS.reduce(
  (total, team) => total + team.budget,
  0
);

const TOTAL_REMAINING = AUCTION_TEAMS.reduce(
  (total, team) => total + team.remaining,
  0
);

const SORTED_PLAYERS = [...ALL_PLAYERS].sort(
  (a, b) => b.price - a.price
);

const HIGHEST_PLAYER = SORTED_PLAYERS[0];

const BEST_VALUE_PLAYERS = [...ALL_PLAYERS]
  .sort((a, b) => a.price - b.price)
  .slice(0, 2);

// =====================================================
// PLAYER PHOTO COMPONENT
// =====================================================

function PlayerPhoto({ name, className = '' }) {
  const image = PLAYER_PHOTOS[name];

  return (
    <div className={`relative overflow-hidden bg-slate-800 ${className}`}>
      {image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
            event.currentTarget.nextElementSibling.style.display = 'flex';
          }}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      ) : null}

      <div
        style={{ display: image ? 'none' : 'flex' }}
        className="absolute inset-0 items-center justify-center bg-slate-800 text-white font-black text-2xl"
      >
        {name
          .split(' ')
          .map((part) => part[0])
          .slice(0, 2)
          .join('')}
      </div>
    </div>
  );
}

// =====================================================
// STAT CARD
// =====================================================

function StatCard({ icon: Icon, label, value, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-5 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-yellow-500/10 p-3">
          <Icon className="text-[#D4AF37]" size={23} />
        </div>
        <TrendingUp className="text-green-400" size={18} />
      </div>

      <p className="mt-5 text-2xl sm:text-3xl font-black text-white">
        {value}
      </p>

      <p className="mt-1 text-xs font-extrabold tracking-widest text-yellow-500">
        {label}
      </p>

      {subtitle && (
        <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
      )}
    </motion.div>
  );
}

// =====================================================
// SIGNING CARD
// =====================================================

function SigningCard({ player, rank }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group overflow-hidden rounded-2xl border border-yellow-500/20 bg-slate-900"
    >
      <div className="relative aspect-[4/4.3] overflow-hidden">
        <PlayerPhoto
          name={player.name}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 rounded-full bg-yellow-500 px-3 py-1 text-xs font-black text-black">
          #{rank}
        </div>

        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 pt-12">
          <p className="text-lg font-black text-white leading-tight">
            {player.name}
          </p>
          <p className="mt-1 text-xs font-bold" style={{ color: player.teamColor }}>
            {player.team}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between p-4">
        <span className="text-xs font-bold tracking-widest text-slate-400">
          SOLD FOR
        </span>
        <span className="text-xl font-black text-[#D4AF37]">
          {formatCr(player.price)}
        </span>
      </div>
    </motion.div>
  );
}

// =====================================================
// TEAM SQUAD CARD
// =====================================================

function TeamCard({ team, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl"
    >
      <div
        className="h-1.5"
        style={{ backgroundColor: team.color }}
      />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className="text-xs font-black tracking-widest"
              style={{ color: team.color }}
            >
              TEAM {index + 1}
            </p>

            <h3 className="mt-2 text-xl font-black text-white">
              {team.name}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Captain: <span className="font-bold text-white">{team.captain}</span>
            </p>
          </div>

          <div
            className="rounded-xl p-3"
            style={{ backgroundColor: `${team.color}20` }}
          >
            <Trophy size={23} style={{ color: team.color }} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-black/30 p-3">
            <p className="text-[10px] font-bold tracking-widest text-slate-500">
              TOTAL SPENT
            </p>
            <p className="mt-1 text-xl font-black text-white">
              {formatCr(team.spent)}
            </p>
          </div>

          <div className="rounded-xl bg-black/30 p-3">
            <p className="text-[10px] font-bold tracking-widest text-slate-500">
              REMAINING
            </p>
            <p className="mt-1 text-xl font-black text-[#D4AF37]">
              {formatCr(team.remaining)}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex justify-between text-xs">
            <span className="font-bold text-slate-400">Budget used</span>
            <span className="font-black text-white">
              {Math.round((team.spent / team.budget) * 100)}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-700">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(team.spent / team.budget) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="h-full rounded-full"
              style={{ backgroundColor: team.color }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-lg font-black text-white">
              {team.categoryCounts.marquee}
            </p>
            <p className="text-[9px] font-bold text-slate-500">MARQUEE</p>
          </div>

          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-lg font-black text-white">
              {team.categoryCounts.goalkeeper}
            </p>
            <p className="text-[9px] font-bold text-slate-500">GOALKEEPER</p>
          </div>

          <div className="rounded-lg bg-black/30 p-2">
            <p className="text-lg font-black text-white">
              {team.categoryCounts.pool}
            </p>
            <p className="text-[9px] font-bold text-slate-500">POOL</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-black tracking-widest text-white transition hover:bg-white/10"
        >
          {expanded ? 'HIDE SQUAD' : 'VIEW FULL SQUAD'}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3">
                {team.players.map((player) => (
                  <div
                    key={player.name}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-2"
                  >
                    <PlayerPhoto
                      name={player.name}
                      className="h-14 w-14 shrink-0 rounded-lg"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-white">
                        {player.name}
                      </p>
                      <p className="text-[10px] font-bold text-slate-500">
                        {team.name}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-black text-[#D4AF37]">
                      {formatCr(player.price)}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-center text-[10px] text-slate-500">
                {team.players.length} players bought
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// =====================================================
// MAIN AUCTION HIGHLIGHTS SECTION
// =====================================================

export default function AuctionHighlightsSection() {
  const [showAll, setShowAll] = useState(false);

  const topSignings = useMemo(
    () => showAll ? SORTED_PLAYERS : SORTED_PLAYERS.slice(0, 6),
    [showAll]
  );

  return (
    <section
      id="auction-highlights"
      className="relative overflow-hidden bg-[#080B14] py-16 sm:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-yellow-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-red-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 sm:px-6">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-[10px] font-black tracking-[0.25em] text-[#D4AF37]"
          >
            <Zap size={15} />
            OFFICIAL AUCTION REPORT
          </motion.div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            KSL 2026
            <span className="block text-[#D4AF37]">AUCTION HIGHLIGHTS</span>
          </h2>

          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            Relive the biggest signings, discover the team squads and explore
            the auction spending from Konnagar Super League 2026.
          </p>
        </div>

        {/* AUCTION STATISTICS */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          <StatCard
            icon={Users}
            label="TEAMS"
            value="04"
            subtitle="Participating teams"
          />

          <StatCard
            icon={Trophy}
            label="PLAYERS BOUGHT"
            value="16"
            subtitle="Across all four teams"
          />

          <StatCard
            icon={Wallet}
            label="TOTAL SPENT"
            value={formatCr(TOTAL_SPENT)}
            subtitle="Combined team spending"
          />

          <StatCard
            icon={TrendingUp}
            label="REMAINING BUDGET"
            value={formatCr(TOTAL_REMAINING)}
            subtitle="Combined balance"
          />
        </div>

        {/* BUDGET OVERVIEW */}
        <div className="rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-slate-900 to-black p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">
                LEAGUE FINANCIAL OVERVIEW
              </p>
              <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                AUCTION BUDGET BREAKDOWN
              </h3>
            </div>

            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 px-4 py-3">
              <p className="text-[10px] font-bold tracking-widest text-yellow-500">
                TOTAL BUDGET
              </p>
              <p className="text-2xl font-black text-white">
                {formatCr(TOTAL_BUDGET)}
              </p>
            </div>
          </div>

          <div className="h-5 overflow-hidden rounded-full bg-slate-700">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{
                width: `${(TOTAL_SPENT / TOTAL_BUDGET) * 100}%`,
              }}
              viewport={{ once: true }}
              transition={{ duration: 1.3 }}
              className="h-full rounded-full bg-gradient-to-r from-yellow-600 to-yellow-300"
            />
          </div>

          <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
            <span className="font-bold text-yellow-400">
              Spent: {formatCr(TOTAL_SPENT)}
            </span>
            <span className="font-bold text-slate-400">
              Remaining: {formatCr(TOTAL_REMAINING)}
            </span>
          </div>
        </div>

        {/* BIGGEST SIGNING */}
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.25em] text-[#D4AF37]">
              THE BIGGEST SIGNING
            </p>
            <h3 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              MOST EXPENSIVE PLAYER
            </h3>
          </div>

          <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-yellow-500/30 bg-slate-900 md:grid-cols-2">
            <div className="relative min-h-[300px] sm:min-h-[400px]">
              <PlayerPhoto
                name={HIGHEST_PLAYER.name}
                className="absolute inset-0 h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 rounded-full bg-yellow-500 p-3 text-black">
                <Crown size={25} />
              </div>
              <div className="absolute bottom-5 left-5">
                <p className="text-xs font-black tracking-widest text-yellow-400">
                  HIGHEST AUCTION SIGNING
                </p>
                <h3 className="mt-2 text-3xl font-black text-white">
                  {HIGHEST_PLAYER.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <div className="flex items-center gap-2 text-yellow-400">
                <Trophy size={20} />
                <span className="text-xs font-black tracking-widest">
                  TOP AUCTION PRICE
                </span>
              </div>

              <p className="mt-5 text-5xl font-black text-[#D4AF37] sm:text-6xl">
                {formatCr(HIGHEST_PLAYER.price)}
              </p>

              <div className="my-6 h-px bg-white/10" />

              <p className="text-xs font-bold tracking-widest text-slate-500">
                WINNING TEAM
              </p>

              <p
                className="mt-2 text-xl font-black"
                style={{ color: HIGHEST_PLAYER.teamColor }}
              >
                {HIGHEST_PLAYER.team}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                Deepanjan Dey secured the highest individual signing of the
                KSL 2026 auction.
              </p>
            </div>
          </div>
        </div>

        {/* TOP SIGNINGS */}
        <div className="space-y-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">
                BIG-MONEY SIGNINGS
              </p>
              <h3 className="mt-2 text-3xl font-black text-white sm:text-4xl">
                TOP AUCTION SIGNINGS
              </h3>
            </div>

            <span className="text-xs font-bold text-slate-500">
              RANKED BY SOLD PRICE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {topSignings.map((player, index) => (
              <SigningCard
                key={player.name}
                player={player}
                rank={index + 1}
              />
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="rounded-xl border border-yellow-500/40 px-7 py-3 text-xs font-black tracking-widest text-[#D4AF37] transition hover:bg-yellow-500 hover:text-black"
            >
              {showAll ? 'SHOW TOP 6' : 'VIEW ALL 16 PLAYERS'}
            </button>
          </div>
        </div>

        {/* BEST VALUE PICKS */}
        <div className="space-y-7">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">
              SMART SIGNINGS
            </p>
            <h3 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              LOWEST-PRICE PICKS
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              The two players purchased at the lowest auction price.
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
            {BEST_VALUE_PLAYERS.map((player, index) => (
              <div
                key={player.name}
                className="flex items-center gap-4 rounded-2xl border border-green-500/20 bg-slate-900 p-4"
              >
                <PlayerPhoto
                  name={player.name}
                  className="h-24 w-24 shrink-0 rounded-xl"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-green-400">
                    <Star size={14} />
                    <span className="text-[10px] font-black tracking-widest">
                      VALUE PICK {index + 1}
                    </span>
                  </div>

                  <h4 className="mt-2 text-base font-black text-white">
                    {player.name}
                  </h4>

                  <p className="mt-1 text-[10px] font-bold text-slate-400">
                    {player.team}
                  </p>

                  <p className="mt-2 text-xl font-black text-green-400">
                    {formatCr(player.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ALL TEAM SQUADS */}
        <div className="space-y-7">
          <div className="text-center">
            <p className="text-xs font-black tracking-[0.2em] text-[#D4AF37]">
              MEET THE TEAMS
            </p>
            <h3 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              OFFICIAL AUCTION SQUADS
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Explore each team's players, captain and remaining budget.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {AUCTION_TEAMS.map((team, index) => (
              <TeamCard
                key={team.id}
                team={team}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t border-yellow-500/20 pt-10 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full border border-yellow-500/30 bg-yellow-500/10 p-4">
              <Medal className="text-[#D4AF37]" size={30} />
            </div>
          </div>

          <h3 className="text-2xl font-black tracking-wider text-white sm:text-3xl">
            KONNAGAR SUPER LEAGUE
            <span className="text-[#D4AF37]"> 2026</span>
          </h3>

          <p className="mt-3 text-xs font-black tracking-[0.3em] text-[#D4AF37]">
            PASSION • PRIDE • FOOTBALL
          </p>

          <p className="mt-5 text-sm font-bold text-slate-500">
            ONE LEAGUE. ONE CHAMPION.
          </p>
        </div>
      </div>
    </section>
  );
}

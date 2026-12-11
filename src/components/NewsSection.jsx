import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy, Target, Shield, Users, Search, Medal,
  Handshake, Activity, Award, RefreshCw, AlertCircle, X, CalendarDays,
} from 'lucide-react';

// Keep this player directory in sync with the official KSL auction player list.
// Image paths are preserved from the supplied KSL player data.
const PLAYERS = [
  { id: 1, name: 'Debwrick Sinha', category: 'GOALKEEPER', position: 'Goalkeeper', image: 'Captains/AuctionPlayers/goalkeepers/DEBWRICK_GK.png' },
  { id: 2, name: 'Debargha Raha', category: 'GOALKEEPER', position: 'Goalkeeper', image: 'Captains/AuctionPlayers/goalkeepers/Debargha_GK.png' },
  { id: 3, name: 'Suvankar Sarkar', category: 'GOALKEEPER', position: 'Goalkeeper', image: 'Captains/AuctionPlayers/goalkeepers/Suvankar_GK.png' },
  { id: 4, name: 'Soumyadeep Chatterjee', category: 'GOALKEEPER', position: 'Goalkeeper', image: 'Captains/AuctionPlayers/goalkeepers/Soumyadeep_GK.png' },
  { id: 5, name: 'Pradipta Paul', category: 'MARQUEE PLAYER', position: 'All Rounder', image: 'Captains/AuctionPlayers/marquee/Pradipta_M.png' },
  { id: 6, name: 'Arpan Mitra', category: 'MARQUEE PLAYER', position: 'Forward and Midfielder', image: 'Captains/AuctionPlayers/marquee/Arpan_M.png' },
  { id: 7, name: 'Anik Roy', category: 'MARQUEE PLAYER', position: 'Midfielder', image: 'Captains/AuctionPlayers/marquee/Anik_M.png' },
  { id: 8, name: 'Argha Basu Roy Chowdhury', category: 'MARQUEE PLAYER', position: 'Midfielder', image: 'Captains/AuctionPlayers/marquee/Argha_M.png' },
  { id: 9, name: 'Deepanjan Dey', category: 'POOL PLAYER', position: 'Defender', image: 'Captains/AuctionPlayers/other/Deepanjan_P.png' },
  { id: 10, name: 'Srinjoy Nandy', category: 'POOL PLAYER', position: 'All-rounder', image: 'Captains/AuctionPlayers/other/Srinjoy_P.png' },
  { id: 11, name: 'Sayak Roy', category: 'POOL PLAYER', position: 'Forward and All-rounder', image: 'Captains/AuctionPlayers/other/Sayak_P.png' },
  { id: 12, name: 'Sirshendu Banerjee', category: 'POOL PLAYER', position: 'Defender', image: 'Captains/AuctionPlayers/other/Sirshendu_P.png' },
  { id: 13, name: 'Purab Bhattacharya', category: 'POOL PLAYER', position: 'Midfielder and Forward', image: 'Captains/AuctionPlayers/other/Purab_P.png' },
  { id: 14, name: 'Mayukh Das', category: 'POOL PLAYER', position: 'Midfielder', image: 'Captains/AuctionPlayers/other/Mayukh_P.png' },
  { id: 15, name: 'Shantam Bose', category: 'POOL PLAYER', position: 'Defender', image: 'Captains/AuctionPlayers/other/Shantam_P.png' },
  { id: 16, name: 'Soham Paul', category: 'POOL PLAYER', position: 'All-rounder', image: 'Captains/AuctionPlayers/other/Soham_P.png' },
  { id: 17, name: 'Soumyajeet Dutta', category: 'TEAM CAPTAIN', position: 'Forward', image: 'Captains/03_Golden_Panther_Soumyajeet_Dutta.png', },
  { id: 18, name: 'Pinkesh Biswas', category: 'TEAM CAPTAIN', position: 'DEFENDER, MIDFIELDER', image: 'Captains/01_Thunderbolts_FC_Pinakesh_Biswas.png', },
  { id: 19, name: 'Tamoghna Nag Chaudhuri', category: 'TEAM CAPTAIN', position: 'Forward', image: 'Captains/02_Weekend_Turf_Friends_Tamoghna_Nag_Chaudhuri.png', },
  { id: 20, name: 'Debangan Basu', category: 'TEAM CAPTAIN', position: 'Defender', image: 'Captains/04_Real_Invictus_FC_Debangan_Basu.png', },
];

const EMPTY_STATS = {
  goals: 0, assists: 0, matches: 0,
  cleanSheets: 0, saves: 0, goalsConceded: 0,
  yellowCards: 0, redCards: 0,
};

const RANKING_TABS = [
  { id: 'scorers', label: 'TOP SCORERS', icon: Target },
  { id: 'assists', label: 'TOP ASSISTS', icon: Handshake },
  { id: 'keepers', label: 'GOALKEEPERS', icon: Shield },
];

const FILTERS = [
  { id: 'ALL', label: 'ALL PLAYERS' },
  { id: 'GOALKEEPER', label: 'GOALKEEPERS' },
  { id: 'MARQUEE PLAYER', label: 'MARQUEE PLAYERS' },
  { id: 'POOL PLAYER', label: 'POOL PLAYERS' },
];

function makeStatsMap(rows) {
  const map = {};
  for (const row of rows || []) {
    const id = Number(row.id);
    if (!Number.isInteger(id)) continue;
    map[id] = {
      goals: Math.max(0, Number(row.goals) || 0),
      assists: Math.max(0, Number(row.assists) || 0),
      matches: Math.max(0, Number(row.matches) || 0),
      cleanSheets: Math.max(0, Number(row.cleanSheets) || 0),
      saves: Math.max(0, Number(row.saves) || 0),
      goalsConceded: Math.max(0, Number(row.goalsConceded) || 0),
      yellowCards: Math.max(0, Number(row.yellowCards) || 0),
      redCards: Math.max(0, Number(row.redCards) || 0),
      team: String(row.team || ''),
    };
  }
  return map;
}

function getRankedPlayers(type, statsMap) {
  const players = PLAYERS.map((player) => ({
    ...player,
    stats: { ...EMPTY_STATS, ...(statsMap[player.id] || {}) },
  }));

  if (type === 'scorers') {
    return players.sort((a, b) =>
      b.stats.goals - a.stats.goals ||
      b.stats.assists - a.stats.assists ||
      a.name.localeCompare(b.name)
    );
  }

  if (type === 'assists') {
    return players.sort((a, b) =>
      b.stats.assists - a.stats.assists ||
      b.stats.goals - a.stats.goals ||
      a.name.localeCompare(b.name)
    );
  }

  return players
    .filter((player) => player.category === 'GOALKEEPER')
    .sort((a, b) =>
      b.stats.cleanSheets - a.stats.cleanSheets ||
      b.stats.saves - a.stats.saves ||
      a.stats.goalsConceded - b.stats.goalsConceded ||
      a.name.localeCompare(b.name)
    );
}

function PlayerImage({ player, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-slate-200 text-slate-500 font-black ${className}`}>
        {player.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
      </div>
    );
  }

  return (
    <img
      src={player.image}
      alt={player.name}
      loading="lazy"
      className={`object-cover object-top ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

function RankingRow({ player, rank, type }) {
  const config = type === 'assists'
    ? { label: 'ASSISTS', value: player.stats.assists, Icon: Handshake }
    : type === 'keepers'
      ? { label: 'CLEAN SHEETS', value: player.stats.cleanSheets, Icon: Shield }
      : { label: 'GOALS', value: player.stats.goals, Icon: Target };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white rounded-xl border border-slate-100 hover:border-red-200 hover:shadow-md transition-all"
    >
      <div className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-black ${rank === 1 ? 'bg-yellow-400 text-yellow-950'
        : rank === 2 ? 'bg-slate-300 text-slate-800'
          : rank === 3 ? 'bg-orange-300 text-orange-950'
            : 'bg-slate-100 text-slate-600'
        }`}>
        {rank <= 3 ? <Medal size={18} /> : rank}
      </div>
      <PlayerImage player={player} className="w-12 h-12 rounded-full bg-slate-100 border-2 border-slate-200" />
      <div className="min-w-0 flex-1">
        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base truncate">{player.name}</h4>
        <p className="text-[10px] sm:text-xs text-slate-500 uppercase font-bold tracking-wider">
          {player.stats.team || player.position}
        </p>
      </div>
      <div className="text-right shrink-0">
        <div className="flex items-center justify-end gap-1 text-[#DC0808]">
          <config.Icon size={15} />
          <span className="text-xl sm:text-2xl font-black tabular-nums">{config.value}</span>
        </div>
        <p className="text-[9px] sm:text-[10px] font-extrabold text-slate-400 tracking-wider">{config.label}</p>
      </div>
    </motion.div>
  );
}

export default function NewsSection() {
  const [activeTab, setActiveTab] = useState('scorers');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [playerStats, setPlayerStats] = useState({});
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  useEffect(() => {
    let active = true;
    let inFlight = false;

    const loadStats = async () => {
      if (inFlight) return;
      inFlight = true;
      try {
        const response = await fetch(`/api/player-stats?t=${Date.now()}`, {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Statistics API returned ${response.status}`);
        const data = await response.json();
        if (!data.success || !Array.isArray(data.players)) {
          throw new Error(data.error || 'Invalid statistics response from API');
        }
        if (active) {
          setPlayerStats(makeStatsMap(data.players));
          setLastUpdated(data.updatedAt || new Date().toISOString());
          setStatsError('');
        }
      } catch (error) {
        if (active) setStatsError(error.message || 'Could not load statistics');
      } finally {
        inFlight = false;
        if (active) setStatsLoading(false);
      }
    };

    loadStats();
    const interval = window.setInterval(loadStats, 30000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const rankedPlayers = useMemo(
    () => getRankedPlayers(activeTab, playerStats),
    [activeTab, playerStats]
  );

  const filteredPlayers = useMemo(() => PLAYERS.filter((player) => {
    const matchesCategory = activeFilter === 'ALL' || player.category === activeFilter;
    const matchesSearch = player.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  }), [activeFilter, search]);

  const currentTab = RANKING_TABS.find((tab) => tab.id === activeTab);
  const hasMatchData = Object.values(playerStats).some((stats) =>
    stats.goals || stats.assists || stats.matches || stats.cleanSheets ||
    stats.saves || stats.goalsConceded || stats.yellowCards || stats.redCards
  );

  const selectedPlayerStats = selectedPlayer
    ? { ...EMPTY_STATS, ...(playerStats[selectedPlayer.id] || {}) }
    : null;

  const matchStatItems = selectedPlayerStats ? [
    { label: 'Matches Played', value: selectedPlayerStats.matches, icon: CalendarDays },
    { label: 'Goals', value: selectedPlayerStats.goals, icon: Target },
    { label: 'Assists', value: selectedPlayerStats.assists, icon: Handshake },
    { label: 'Clean Sheets', value: selectedPlayerStats.cleanSheets, icon: Shield },
    { label: 'Saves', value: selectedPlayerStats.saves, icon: Activity },
    { label: 'Goals Conceded', value: selectedPlayerStats.goalsConceded, icon: Target },
    { label: 'Yellow Cards', value: selectedPlayerStats.yellowCards, icon: Award },
    { label: 'Red Cards', value: selectedPlayerStats.redCards, icon: Award },
  ] : [];

  const summary = [
    { label: 'TOTAL PLAYERS', value: PLAYERS.length, icon: Users },
    { label: 'GOALKEEPERS', value: 4, icon: Shield },
    { label: 'MARQUEE PLAYERS', value: 4, icon: Trophy },
    { label: 'POOL PLAYERS', value: 8, icon: Award },
  ];

  return (
    <section id="news" className="py-16 sm:py-20 border-b border-red-100 bg-white white-pitch-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 text-[#DC0808] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em]">
            <Activity size={15} /> Official Player Statistics
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-slate-900">
            PLAYER <span className="text-[#DC0808]">RANKINGS</span> &amp; STATISTICS
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Track every goal, assist, save and performance throughout Konnagar Super League 2026.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {summary.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white border border-red-100 border-l-4 border-l-[#DC0808] rounded-xl p-4 sm:p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Icon className="text-[#DC0808]" size={22} />
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">{item.value}</span>
                </div>
                <p className="mt-3 text-[10px] sm:text-xs font-extrabold tracking-wider text-slate-500">{item.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[#DC0808] text-xs font-extrabold tracking-[0.2em] uppercase">League Leaders</p>
              <h3 className="font-bebas text-3xl sm:text-4xl text-slate-900">
                PLAYER <span className="text-[#DC0808]">LEADERBOARD</span>
              </h3>
            </div>
            <div className="text-xs font-bold text-slate-400">KSL 2026 SEASON</div>
          </div>

          <div className="grid grid-cols-3 gap-2 bg-slate-100 rounded-xl p-1.5">
            {RANKING_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-lg py-3 px-1 sm:px-3 text-[9px] sm:text-xs font-extrabold transition-all ${active ? 'bg-[#DC0808] text-white shadow-lg' : 'text-slate-600 hover:bg-white'
                    }`}
                >
                  <Icon size={17} /> {tab.label}
                </button>
              );
            })}
          </div>

          {statsLoading && (
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
              <RefreshCw size={16} className="animate-spin" /> Loading KSL player statistics...
            </div>
          )}

          {statsError && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Statistics could not be refreshed.</p>
                <p className="text-xs mt-1">{statsError}. Check the Google Sheet API setup. Showing available values as zero until data loads.</p>
              </div>
            </div>
          )}

          {!statsLoading && !statsError && !hasMatchData && (
            <div className="flex items-center gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4">
              <Activity className="text-amber-600 shrink-0" size={20} />
              <div>
                <p className="text-sm font-extrabold text-amber-900">Match statistics awaiting updates</p>
                <p className="text-xs text-amber-800">The leaderboard will update when statistics are entered in Google Sheets.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            <div className="lg:col-span-2 bg-slate-950 rounded-2xl p-5 sm:p-6 text-white overflow-hidden relative">
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-red-600/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-5">
                  <Trophy className="text-yellow-400" size={22} />
                  <h4 className="font-bebas text-2xl tracking-wider">TOP 3 LEADERS</h4>
                </div>
                <div className="space-y-3">
                  {rankedPlayers.slice(0, 3).map((player, index) => (
                    <div key={player.id} className={`flex items-center gap-3 rounded-xl p-3 ${index === 0 ? 'bg-yellow-400/15 border border-yellow-400/40' : 'bg-white/5 border border-white/10'
                      }`}>
                      <span className={`font-black text-xl w-7 ${index === 0 ? 'text-yellow-400' : index === 1 ? 'text-slate-300' : 'text-orange-400'
                        }`}>0{index + 1}</span>
                      <PlayerImage player={player} className="w-11 h-11 rounded-full border-2 border-white/20 bg-white/10" />
                      <div className="flex-1 min-w-0">
                        <p className="font-extrabold text-sm truncate">{player.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase">{player.stats.team || player.position}</p>
                      </div>
                      <Medal size={21} className={index === 0 ? 'text-yellow-400' : index === 1 ? 'text-slate-300' : 'text-orange-400'} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">{currentTab?.label}</h4>
                <span className="text-xs text-slate-400 font-bold">{rankedPlayers.length} PLAYERS</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-2"
                >
                  {rankedPlayers.map((player, index) => (
                    <RankingRow key={player.id} player={player} rank={index + 1} type={activeTab} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {lastUpdated && (
            <p className="text-right text-[10px] text-slate-400">
              Last data refresh: {new Date(lastUpdated).toLocaleString()}
            </p>
          )}
        </div>

        <div className="space-y-6 pt-8 border-t border-red-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[#DC0808] text-xs font-extrabold tracking-[0.2em] uppercase">Official Squad Directory</p>
              <h3 className="font-bebas text-3xl sm:text-4xl text-slate-900">
                ALL <span className="text-[#DC0808]">PLAYERS</span>
              </h3>
              <p className="text-slate-500 text-sm mt-1">Explore the complete KSL 2026 player list.</p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search player..."
                className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-[10px] sm:text-xs font-extrabold transition-all ${activeFilter === filter.id ? 'bg-[#DC0808] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-red-50'
                  }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            <AnimatePresence>
              {filteredPlayers.map((player, index) => (
                <motion.div
                  layout
                  key={player.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.025 }}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedPlayer(player)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedPlayer(player);
                    }
                  }}
                  aria-label={`View match statistics for ${player.name}`}
                  className="ksl-white-card group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-red-200 hover:-translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <div className="relative aspect-[4/4.5] bg-slate-100 overflow-hidden">
                    <PlayerImage player={player} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 left-2">
                      <span className="bg-[#DC0808] text-white rounded-md px-2 py-1 text-[8px] sm:text-[9px] font-extrabold tracking-wider">
                        #{String(player.id).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10">
                      <span className="text-white text-[9px] font-extrabold tracking-wider uppercase">{player.category}</span>
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 space-y-1">
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight">{player.name}</h4>
                    <p className="text-[10px] sm:text-xs text-slate-500 font-medium">{player.position}</p>
                    <p className="pt-2 text-[9px] font-extrabold tracking-wider text-[#DC0808] uppercase">View Match Stats →</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {selectedPlayer && selectedPlayerStats && (
              <motion.div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-3 sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) setSelectedPlayer(null);
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="ksl-player-stats-title"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPlayer(null)}
                    aria-label="Close player statistics"
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600"
                  >
                    <X size={19} />
                  </button>

                  <div className="bg-slate-950 p-5 sm:p-7 text-white">
                    <div className="flex items-center gap-4 pr-10">
                      <PlayerImage
                        player={selectedPlayer}
                        className="h-20 w-20 sm:h-24 sm:w-24 rounded-xl border-2 border-white/20 bg-white/10"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] font-extrabold tracking-[0.2em] text-red-300 uppercase">
                          Official Squad Directory
                        </p>
                        <h3 id="ksl-player-stats-title" className="mt-1 text-xl sm:text-2xl font-black leading-tight">
                          {selectedPlayer.name}
                        </h3>
                        <p className="mt-1 text-xs text-slate-300">
                          {selectedPlayer.category} · {selectedPlayer.position}
                        </p>
                        {selectedPlayerStats.team && (
                          <p className="mt-1 text-xs font-bold text-yellow-300">
                            {selectedPlayerStats.team}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <h4 className="font-black text-slate-900">KSL 2026 Match Statistics</h4>
                        <p className="mt-1 text-xs text-slate-500">Live values from the official PlayerStats Google Sheet.</p>
                      </div>
                      <span className="rounded-full bg-red-50 px-3 py-1 text-[9px] font-extrabold tracking-wider text-red-600">
                        PLAYER #{String(selectedPlayer.id).padStart(2, '0')}
                      </span>
                    </div>


                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {matchStatItems.map((item) => {
                        const isYellowCard = item.label === 'Yellow Cards';
                        const isRedCard = item.label === 'Red Cards';
                        const isCard = isYellowCard || isRedCard;

                        return (
                          <div
                            key={item.label}
                            className={`rounded-2xl border p-4 transition-all hover:-translate-y-1 ${isYellowCard
                              ? 'border-amber-200 bg-amber-50'
                              : isRedCard
                                ? 'border-red-200 bg-red-50'
                                : 'border-slate-100 bg-slate-50'
                              }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              {isYellowCard ? (
                                <span className="text-2xl" role="img" aria-label="Yellow card">🟨</span>
                              ) : isRedCard ? (
                                <span className="text-2xl" role="img" aria-label="Red card">🟥</span>
                              ) : (
                                <item.icon size={19} className="text-[#DC0808]" />
                              )}

                              <span className={`text-3xl font-black tabular-nums ${isYellowCard
                                ? 'text-amber-700'
                                : isRedCard
                                  ? 'text-red-700'
                                  : 'text-slate-900'
                                }`}>
                                {item.value}
                              </span>
                            </div>

                            <p className="mt-3 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-500">
                              {item.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>


                    <p className="mt-5 text-center text-[10px] text-slate-400">
                      Statistics refresh automatically every 30 seconds.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {filteredPlayers.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl">
              <Search className="mx-auto text-slate-300 mb-3" size={30} />
              <p className="font-bold text-slate-600">No players found.</p>
              <p className="text-xs text-slate-400 mt-1">Try another player name or category.</p>
            </div>
          )}

          <p className="text-center text-xs text-slate-400 font-bold tracking-wider">
            SHOWING {filteredPlayers.length} OF {PLAYERS.length} PLAYERS
          </p>
        </div>

        <div className="text-center border-t border-red-100 pt-8">
          <p className="font-bebas text-2xl sm:text-3xl text-slate-900">
            KONNAGAR SUPER LEAGUE<span className="text-[#DC0808]"> 2026</span>
          </p>
          <p className="text-[10px] sm:text-xs font-extrabold tracking-[0.2em] text-slate-500 mt-2">
            PASSION • PRIDE • GLORY
          </p>
        </div>
      </div>
    </section>
  );
}

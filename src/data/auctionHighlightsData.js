// Verified KSL 2026 Auction Data extracted directly from the official Auction Workbook
// Currency unit: Cr (₹ Cr)

export const AUCTION_TEAMS_SUMMARY = [
  {
    teamIndex: 0,
    name: 'GOLDEN PANTHER',
    captain: 'Soumyajeet Dutta',
    logo: '/images/Team/GOLDEN PANTHER FC.jpeg',
    initialBudget: 80,
    spent: 79,
    remaining: 1,
    playersBought: 4,
    breakdown: { marquee: 1, gk: 1, pool: 2 },
    accentColor: '#D4AF37',
  },
  {
    teamIndex: 1,
    name: 'THUNDERBOLTS FC',
    captain: 'Pinkesh Biswas',
    logo: '/images/Team/THUNDERBOLTS FC.jpeg',
    initialBudget: 80,
    spent: 71,
    remaining: 9,
    playersBought: 4,
    breakdown: { marquee: 1, gk: 1, pool: 2 },
    accentColor: '#C0C0C0',
  },
  {
    teamIndex: 2,
    name: 'REAL INVICTUS FC',
    captain: 'Debangan Basu',
    logo: '/images/Team/REAL INVICTUS LOGO.jpeg',
    initialBudget: 80,
    spent: 79,
    remaining: 1,
    playersBought: 4,
    breakdown: { marquee: 1, gk: 1, pool: 2 },
    accentColor: '#D4AF37',
  },
  {
    teamIndex: 3,
    name: 'WEEKEND TURF FRIENDS',
    captain: 'Tamoghna Nag Chaudhuri',
    logo: '/images/Team/WEEKEND TURF FRIENDS LOGO.jpeg',
    initialBudget: 80,
    spent: 61,
    remaining: 19,
    playersBought: 4,
    breakdown: { marquee: 1, gk: 1, pool: 2 },
    accentColor: '#C0C0C0',
  },
];

export const AUCTION_SOLD_PLAYERS = [
  {
    id: 1,
    saleNumber: 2,
    name: 'Debwrick Sinha',
    category: 'GK',
    categoryLabel: 'Goalkeeper',
    position: 'Goalkeeper',
    basePrice: 6,
    soldPrice: 6,
    status: 'sold',
    teamName: 'THUNDERBOLTS FC',
    teamIndex: 1,
    image: 'Captains/AuctionPlayers/goalkeepers/DEBWRICK_GK.png',
  },
  {
    id: 2,
    saleNumber: 4,
    name: 'Suvankar Sarkar',
    category: 'GK',
    categoryLabel: 'Goalkeeper',
    position: 'Goalkeeper',
    basePrice: 6,
    soldPrice: 16.5,
    status: 'sold',
    teamName: 'REAL INVICTUS FC',
    teamIndex: 2,
    image: 'Captains/AuctionPlayers/goalkeepers/Suvankar_GK.png',
  },
  {
    id: 3,
    saleNumber: 3,
    name: 'Soumyadeep Chatterjee',
    category: 'GK',
    categoryLabel: 'Goalkeeper',
    position: 'Goalkeeper',
    basePrice: 6,
    soldPrice: 6,
    status: 'sold',
    teamName: 'GOLDEN PANTHER',
    teamIndex: 0,
    image: 'Captains/AuctionPlayers/goalkeepers/Soumyadeep_GK.png',
  },
  {
    id: 4,
    saleNumber: 1,
    name: 'Debargha Raha',
    category: 'GK',
    categoryLabel: 'Goalkeeper',
    position: 'Goalkeeper',
    basePrice: 6,
    soldPrice: 12,
    status: 'sold',
    teamName: 'WEEKEND TURF FRIENDS',
    teamIndex: 3,
    image: 'Captains/AuctionPlayers/goalkeepers/Debargha_GK.png',
  },
  {
    id: 5,
    saleNumber: 5,
    name: 'Anik Roy',
    category: 'Marquee',
    categoryLabel: 'MARQUEE PLAYER',
    position: 'Midfielder',
    basePrice: 10,
    soldPrice: 10,
    status: 'sold',
    teamName: 'THUNDERBOLTS FC',
    teamIndex: 1,
    image: 'Captains/AuctionPlayers/marquee/Anik_M.png',
  },
  {
    id: 6,
    saleNumber: 7,
    name: 'Pradipta Paul',
    category: 'Marquee',
    categoryLabel: 'MARQUEE PLAYER',
    position: 'All Rounder',
    basePrice: 10,
    soldPrice: 31.5,
    status: 'sold',
    teamName: 'REAL INVICTUS FC',
    teamIndex: 2,
    image: 'Captains/AuctionPlayers/marquee/Pradipta_M.png',
  },
  {
    id: 7,
    saleNumber: 8,
    name: 'Argha Basu Roy Chowdhury',
    category: 'Marquee',
    categoryLabel: 'MARQUEE PLAYER',
    position: 'Midfielder',
    basePrice: 10,
    soldPrice: 10,
    status: 'sold',
    teamName: 'GOLDEN PANTHER',
    teamIndex: 0,
    image: 'Captains/AuctionPlayers/marquee/Argha_M.png',
  },
  {
    id: 8,
    saleNumber: 6,
    name: 'Arpan Mitra',
    category: 'Marquee',
    categoryLabel: 'MARQUEE PLAYER',
    position: 'Forward & Midfielder',
    basePrice: 10,
    soldPrice: 17,
    status: 'sold',
    teamName: 'WEEKEND TURF FRIENDS',
    teamIndex: 3,
    image: 'Captains/AuctionPlayers/marquee/Arpan_M.png',
  },
  {
    id: 9,
    saleNumber: 13,
    name: 'Srinjoy Nandy',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'All-rounder',
    basePrice: 1,
    soldPrice: 1,
    status: 'sold',
    teamName: 'REAL INVICTUS FC',
    teamIndex: 2,
    image: 'Captains/AuctionPlayers/other/Srinjoy_P.png',
  },
  {
    id: 10,
    saleNumber: 16,
    name: 'Sayak Roy',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'Forward & All-rounder',
    basePrice: 1,
    soldPrice: 30,
    status: 'sold',
    teamName: 'REAL INVICTUS FC',
    teamIndex: 2,
    image: 'Captains/AuctionPlayers/other/Sayak_P.png',
  },
  {
    id: 11,
    saleNumber: 9,
    name: 'Deepanjan Dey',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'Defender',
    basePrice: 1,
    soldPrice: 34,
    status: 'sold',
    teamName: 'THUNDERBOLTS FC',
    teamIndex: 1,
    image: 'Captains/AuctionPlayers/other/Deepanjan_P.png',
  },
  {
    id: 12,
    saleNumber: 11,
    name: 'Sirshendu Banerjee',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'Defender',
    basePrice: 1,
    soldPrice: 31,
    status: 'sold',
    teamName: 'GOLDEN PANTHER',
    teamIndex: 0,
    image: 'Captains/AuctionPlayers/other/Sirshendu_P.png',
  },
  {
    id: 13,
    saleNumber: 15,
    name: 'Purab Bhattacharya',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'Midfielder & Forward',
    basePrice: 1,
    soldPrice: 1,
    status: 'sold',
    teamName: 'WEEKEND TURF FRIENDS',
    teamIndex: 3,
    image: 'Captains/AuctionPlayers/other/Purab_P.png',
  },
  {
    id: 14,
    saleNumber: 12,
    name: 'Mayukh Das',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'Midfielder',
    basePrice: 1,
    soldPrice: 31,
    status: 'sold',
    teamName: 'WEEKEND TURF FRIENDS',
    teamIndex: 3,
    image: 'Captains/AuctionPlayers/other/Mayukh_P.png',
  },
  {
    id: 15,
    saleNumber: 10,
    name: 'Shantam Bose',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'Defender',
    basePrice: 1,
    soldPrice: 32,
    status: 'sold',
    teamName: 'GOLDEN PANTHER',
    teamIndex: 0,
    image: 'Captains/AuctionPlayers/other/Shantam_P.png',
  },
  {
    id: 16,
    saleNumber: 14,
    name: 'Soham Paul',
    category: 'Pool',
    categoryLabel: 'Pool Player',
    position: 'All-rounder',
    basePrice: 1,
    soldPrice: 21,
    status: 'sold',
    teamName: 'THUNDERBOLTS FC',
    teamIndex: 1,
    image: 'Captains/AuctionPlayers/other/Soham_P.png',
  },
];

export const AUCTION_BID_HISTORY = [
  { bidNumber: 1, time: '12:14:47 pm', playerId: 4, playerName: 'Debargha Raha', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 12, prevAmount: 6, type: 'manual' },
  { bidNumber: 2, time: '12:15:26 pm', playerId: 1, playerName: 'Debwrick Sinha', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 6, prevAmount: 6, type: 'bid' },
  { bidNumber: 3, time: '12:15:52 pm', playerId: 3, playerName: 'Soumyadeep Chatterjee', teamName: 'GOLDEN PANTHER', teamIndex: 0, amount: 6, prevAmount: 6, type: 'bid' },
  { bidNumber: 4, time: '12:16:45 pm', playerId: 2, playerName: 'Suvankar Sarkar', teamName: 'REAL INVICTUS FC', teamIndex: 2, amount: 16.5, prevAmount: 6, type: 'manual' },
  { bidNumber: 5, time: '12:17:54 pm', playerId: 5, playerName: 'Anik Roy', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 10, prevAmount: 10, type: 'bid' },
  { bidNumber: 6, time: '12:20:48 pm', playerId: 8, playerName: 'Arpan Mitra', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 10, prevAmount: 10, type: 'bid' },
  { bidNumber: 7, time: '12:20:56 pm', playerId: 8, playerName: 'Arpan Mitra', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 17, prevAmount: 10, type: 'manual' },
  { bidNumber: 8, time: '12:25:22 pm', playerId: 6, playerName: 'Pradipta Paul', teamName: 'REAL INVICTUS FC', teamIndex: 2, amount: 31.5, prevAmount: 10, type: 'manual' },
  { bidNumber: 9, time: '12:25:53 pm', playerId: 7, playerName: 'Argha Basu Roy Chowdhury', teamName: 'GOLDEN PANTHER', teamIndex: 0, amount: 10, prevAmount: 10, type: 'bid' },
  { bidNumber: 10, time: '12:43:21 pm', playerId: 11, playerName: 'Deepanjan Dey', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 1, prevAmount: 1, type: 'bid' },
  { bidNumber: 11, time: '12:43:25 pm', playerId: 11, playerName: 'Deepanjan Dey', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 2, prevAmount: 1, type: 'bid' },
  { bidNumber: 12, time: '12:43:26 pm', playerId: 11, playerName: 'Deepanjan Dey', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 3, prevAmount: 2, type: 'bid' },
  { bidNumber: 13, time: '12:43:27 pm', playerId: 11, playerName: 'Deepanjan Dey', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 4, prevAmount: 3, type: 'bid' },
  { bidNumber: 14, time: '12:43:29 pm', playerId: 11, playerName: 'Deepanjan Dey', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 5, prevAmount: 4, type: 'bid' },
  { bidNumber: 15, time: '12:44:53 pm', playerId: 11, playerName: 'Deepanjan Dey', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 34, prevAmount: 5, type: 'manual' },
  { bidNumber: 16, time: '12:45:41 pm', playerId: 15, playerName: 'Shantam Bose', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 1, prevAmount: 1, type: 'bid' },
  { bidNumber: 17, time: '12:45:45 pm', playerId: 15, playerName: 'Shantam Bose', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 2, prevAmount: 1, type: 'bid' },
  { bidNumber: 18, time: '12:47:01 pm', playerId: 15, playerName: 'Shantam Bose', teamName: 'GOLDEN PANTHER', teamIndex: 0, amount: 32, prevAmount: 2, type: 'manual' },
  { bidNumber: 19, time: '12:54:19 pm', playerId: 12, playerName: 'Sirshendu Banerjee', teamName: 'GOLDEN PANTHER', teamIndex: 0, amount: 1, prevAmount: 1, type: 'bid' },
  { bidNumber: 20, time: '12:54:29 pm', playerId: 12, playerName: 'Sirshendu Banerjee', teamName: 'GOLDEN PANTHER', teamIndex: 0, amount: 31, prevAmount: 1, type: 'manual' },
  { bidNumber: 21, time: '12:58:35 pm', playerId: 14, playerName: 'Mayukh Das', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 31, prevAmount: 1, type: 'manual' },
  { bidNumber: 22, time: '1:00:17 pm', playerId: 9, playerName: 'Srinjoy Nandy', teamName: 'REAL INVICTUS FC', teamIndex: 2, amount: 1, prevAmount: 1, type: 'bid' },
  { bidNumber: 23, time: '1:08:58 pm', playerId: 16, playerName: 'Soham Paul', teamName: 'THUNDERBOLTS FC', teamIndex: 1, amount: 21, prevAmount: 1, type: 'manual' },
  { bidNumber: 24, time: '1:09:49 pm', playerId: 13, playerName: 'Purab Bhattacharya', teamName: 'WEEKEND TURF FRIENDS', teamIndex: 3, amount: 1, prevAmount: 1, type: 'bid' },
  { bidNumber: 25, time: '1:11:01 pm', playerId: 10, playerName: 'Sayak Roy', teamName: 'REAL INVICTUS FC', teamIndex: 2, amount: 1, prevAmount: 1, type: 'bid' },
  { bidNumber: 26, time: '1:11:31 pm', playerId: 10, playerName: 'Sayak Roy', teamName: 'REAL INVICTUS FC', teamIndex: 2, amount: 30, prevAmount: 1, type: 'manual' },
];

export const AUCTION_META = {
  auctionDate: '12 December 2026',
  lastUpdated: '12/12/2026, 1:11:33 pm',
  totalTeams: 4,
  totalInitialPurse: 320,
  totalSpent: 290,
  totalRemaining: 30,
  soldCount: 16,
  unsoldCount: 0,
};

export function formatCr(val) {
  const num = Number(val || 0);
  return `₹${Number.isInteger(num) ? num : num.toFixed(1)} Cr`;
}

export function deriveAuctionHighlights(teams = AUCTION_TEAMS_SUMMARY, players = AUCTION_SOLD_PLAYERS, bids = AUCTION_BID_HISTORY) {
  const teamByName = new Map(teams.map((t) => [t.name.toUpperCase(), t]));
  const enrichedPlayers = players.map((p) => {
    const team = teamByName.get((p.teamName || '').toUpperCase());
    const playerBids = bids.filter((b) => b.playerId === p.id);
    return {
      ...p,
      teamLogo: team?.logo || '',
      bidCount: playerBids.length,
      bids: playerBids,
      multiplier: p.basePrice > 0 ? +(p.soldPrice / p.basePrice).toFixed(1) : 1,
    };
  });

  const soldPlayers = enrichedPlayers.filter((p) => p.status === 'sold');
  const unsoldPlayers = enrichedPlayers.filter((p) => p.status !== 'sold');

  const topMostExpensive = [...soldPlayers].sort((a, b) => b.soldPrice - a.soldPrice)[0] || null;

  // Highest bidding battle: player with maximum bid events in Bid History
  const bidsByPlayer = new Map();
  for (const b of bids) {
    if (!bidsByPlayer.has(b.playerId)) bidsByPlayer.set(b.playerId, []);
    bidsByPlayer.get(b.playerId).push(b);
  }
  let battlePlayer = null;
  let battleBids = [];
  for (const [pid, list] of bidsByPlayer.entries()) {
    if (list.length > battleBids.length) {
      battleBids = list;
      battlePlayer = enrichedPlayers.find((p) => p.id === pid) || null;
    }
  }

  const marqueeSignings = soldPlayers
    .filter((p) => p.category === 'Marquee')
    .sort((a, b) => b.soldPrice - a.soldPrice);

  // Best value picks: sold at base price (1x multiplier) or lowest auction prices
  const bestValuePicks = [...soldPlayers]
    .sort((a, b) => a.multiplier - b.multiplier || a.soldPrice - b.soldPrice)
    .slice(0, 4);

  const totalSpent = teams.reduce((sum, t) => sum + Number(t.spent || 0), 0);

  return {
    teams,
    players: enrichedPlayers,
    bids,
    topMostExpensive,
    biddingBattle: battlePlayer ? { player: battlePlayer, bids: battleBids } : null,
    marqueeSignings,
    bestValuePicks,
    stats: {
      totalSold: soldPlayers.length,
      totalUnsold: unsoldPlayers.length,
      totalSpending: totalSpent,
      totalTeams: teams.length,
    },
  };
}

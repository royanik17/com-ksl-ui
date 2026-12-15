
// ==================================================
// KONNAGAR SUPER LEAGUE 2026
// CENTRAL TOURNAMENT CONFIGURATION
// ==================================================

// --------------------------------------------------
// TOURNAMENT INFORMATION
// --------------------------------------------------

export const TOURNAMENT_INFO = {
  name: 'KONNAGAR SUPER LEAGUE 2026',
  shortName: 'KSL 2026',
  logoUrl: '/images/ksl-official-logo.jpg',
  heroHeading: 'THE BATTLE FOR GLORY BEGINS',
  tagline: 'ONE LEAGUE. ONE DREAM. ONE CHAMPION.',
  dateLabel: '19-Dec-2026',
  kickoffIso: '2026-12-20T18:00:00+05:30',
  venue: 'RR TURF',
  venueAddress: 'G.T. Road, Konnagar, Hooghly, West Bengal 712235',
  organizer: 'Konnagar Super League Organizing Committee',
  contactEmail: 'konnagarsuperleague@gmail.com',
  contactPhone: '+91 6291175322',
  whatsappNumber: '6291175322',

  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://www.instagram.com/ksl2_026',
    youtube: 'https://www.youtube.com/@konnogarsuperleague',
  },
};


// --------------------------------------------------
// TOURNAMENT MISSION
// --------------------------------------------------

export const MISSION_ITEMS = [
  {
    title: 'Promote Local Football Talent',
    description:
      'Give gifted footballers across Konnagar and neighbouring Hooghly towns a grand floodlit stage.',
  },
  {
    title: 'Encourage Young & Emerging Players',
    description:
      'Inspire youth athletes to train hard, step up to competitive football, and chase bigger dreams.',
  },
  {
    title: 'Build a Strong Football Community',
    description:
      'Unite neighbourhoods, local clubs, families, and supporters in celebration of the beautiful game.',
  },
  {
    title: 'Showcase Skills on a Pro Stage',
    description:
      'Deliver franchise-style auctions, structured matchdays, and professional tournament presentation.',
  },
  {
    title: 'Teamwork, Discipline & Sportsmanship',
    description:
      'Uphold fair play, mutual respect, and athletic discipline on and off the pitch.',
  },
];


// --------------------------------------------------
// PARTICIPATING TEAMS
// --------------------------------------------------

export const PARTICIPATING_TEAMS = [
  {
    id: 1,
    slotLabel: 'FRANCHISE 01',
    name: 'GOLDEN PANTHER',
    status: 'SQUAD CONFIRMED',
    logo: '/images/Team/GOLDEN PANTHER FC.jpeg',
    announced: true,
    captain: 'Soumyajeet Dutta',
    players: [
      {
        name: 'Soumyajeet Dutta',
        role: 'Captain',
        position: 'Forward',
        image: 'Captains/03_Golden_Panther_Soumyajeet_Dutta.png',
        isCaptain: true,
      },
      {
        name: 'Soumyadeep Chatterjee',
        role: 'Goalkeeper',
        position: 'Goalkeeper',
        image: 'Captains/AuctionPlayers/goalkeepers/Soumyadeep_GK.png',
      },
      {
        name: 'Argha Basu Roy Chowdhury',
        role: 'Marquee',
        position: 'Midfielder',
        image: 'Captains/AuctionPlayers/marquee/Argha_M.png',
      },
      {
        name: 'Sirshendu Banerjee',
        role: 'Pool Player',
        position: 'Defender',
        image: 'Captains/AuctionPlayers/other/Sirshendu_P.png',
      },
      {
        name: 'Shantam Bose',
        role: 'Pool Player',
        position: 'Defender',
        image: 'Captains/AuctionPlayers/other/Shantam_P.png',
      },
    ],
  },
  {
    id: 2,
    slotLabel: 'FRANCHISE 02',
    name: 'THUNDERBOLTS FC',
    status: 'SQUAD CONFIRMED',
    logo: '/images/Team/THUNDERBOLTS FC.jpeg',
    announced: true,
    captain: 'Pinkesh Biswas',
    players: [
      {
        name: 'Pinkesh Biswas',
        role: 'Captain',
        position: 'Defender, Midfielder',
        image: 'Captains/01_Thunderbolts_FC_Pinakesh_Biswas.png',
        isCaptain: true,
      },
      {
        name: 'Debwrick Sinha',
        role: 'Goalkeeper',
        position: 'Goalkeeper',
        image: 'Captains/AuctionPlayers/goalkeepers/DEBWRICK_GK.png',
      },
      {
        name: 'Anik Roy',
        role: 'Marquee',
        position: 'Midfielder',
        image: 'Captains/AuctionPlayers/marquee/Anik_M.png',
      },
      {
        name: 'Deepanjan Dey',
        role: 'Pool Player',
        position: 'Defender',
        image: 'Captains/AuctionPlayers/other/Deepanjan_P.png',
      },
      {
        name: 'Soham Paul',
        role: 'Pool Player',
        position: 'All-rounder',
        image: 'Captains/AuctionPlayers/other/Soham_P.png',
      },
    ],
  },
  {
    id: 3,
    slotLabel: 'FRANCHISE 03',
    name: 'WEEKEND TURF FRIENDS',
    status: 'SQUAD CONFIRMED',
    logo: '/images/Team/WEEKEND TURF FRIENDS LOGO.jpeg',
    announced: true,
    captain: 'Tamoghna Nag Chaudhuri',
    players: [
      {
        name: 'Tamoghna Nag Chaudhuri',
        role: 'Captain',
        position: 'Forward',
        image: 'Captains/02_Weekend_Turf_Friends_Tamoghna_Nag_Chaudhuri.png',
        isCaptain: true,
      },
      {
        name: 'Debargha Raha',
        role: 'Goalkeeper',
        position: 'Goalkeeper',
        image: 'Captains/AuctionPlayers/goalkeepers/Debargha_GK.png',
      },
      {
        name: 'Arpan Mitra',
        role: 'Marquee',
        position: 'Forward & Midfielder',
        image: 'Captains/AuctionPlayers/marquee/Arpan_M.png',
      },
      {
        name: 'Purab Bhattacharya',
        role: 'Pool Player',
        position: 'Midfielder & Forward',
        image: 'Captains/AuctionPlayers/other/Purab_P.png',
      },
      {
        name: 'Mayukh Das',
        role: 'Pool Player',
        position: 'Midfielder',
        image: 'Captains/AuctionPlayers/other/Mayukh_P.png',
      },
    ],
  },
  {
    id: 4,
    slotLabel: 'FRANCHISE 04',
    name: 'REAL INVICTUS FC',
    status: 'SQUAD CONFIRMED',
    logo: '/images/Team/REAL INVICTUS LOGO.jpeg',
    announced: true,
    captain: 'Debangan Basu',
    players: [
      {
        name: 'Debangan Basu',
        role: 'Captain',
        position: 'Defender',
        image: 'Captains/04_Real_Invictus_FC_Debangan_Basu.png',
        isCaptain: true,
      },
      {
        name: 'Suvankar Sarkar',
        role: 'Goalkeeper',
        position: 'Goalkeeper',
        image: 'Captains/AuctionPlayers/goalkeepers/Suvankar_GK.png',
      },
      {
        name: 'Pradipta Paul',
        role: 'Marquee',
        position: 'All Rounder',
        image: 'Captains/AuctionPlayers/marquee/Pradipta_M.png',
      },
      {
        name: 'Srinjoy Nandy',
        role: 'Pool Player',
        position: 'All-rounder',
        image: 'Captains/AuctionPlayers/other/Srinjoy_P.png',
      },
      {
        name: 'Sayak Roy',
        role: 'Pool Player',
        position: 'Forward & All-rounder',
        image: 'Captains/AuctionPlayers/other/Sayak_P.png',
      },
    ],
  },
];


// --------------------------------------------------
// SPONSOR CATEGORIES
// Only confirmed sponsors are displayed.
// --------------------------------------------------

export const SPONSOR_CATEGORIES = [
  {
    id: 'title',
    category: 'Title Sponsor',
    tierSize: 'lg',
    slots: [
      {
        id: 't-1',
        brandName: 'SSR FITNESS',
        logoUrl: '/images/Sponsor/SSR LOGO.jpeg',
        placeholderTitle: 'SSR FITNESS',
        placeholderSub: 'TITLE SPONSOR',
      },
    ],
  },
];

/*
----------------------------------------------------
FUTURE SPONSOR CATEGORIES
Uncomment and add sponsors when officially confirmed.
----------------------------------------------------

export const FUTURE_SPONSOR_CATEGORIES = [
  {
    id: 'powered-by',
    category: 'Powered By Sponsor',
    tierSize: 'md',
    slots: [
      { id: 'p-1', brandName: null, logoUrl: null },
      { id: 'p-2', brandName: null, logoUrl: null },
    ],
  },
  {
    id: 'associate',
    category: 'Associate Sponsors',
    tierSize: 'sm',
    slots: [
      { id: 'a-1', brandName: null, logoUrl: null },
      { id: 'a-2', brandName: null, logoUrl: null },
      { id: 'a-3', brandName: null, logoUrl: null },
    ],
  },
  {
    id: 'official',
    category: 'Official Partners',
    tierSize: 'sm',
    slots: [
      { id: 'o-1', brandName: null, logoUrl: null },
      { id: 'o-2', brandName: null, logoUrl: null },
      { id: 'o-3', brandName: null, logoUrl: null },
    ],
  },
  {
    id: 'sports',
    category: 'Sports Partners',
    tierSize: 'sm',
    slots: [
      { id: 's-1', brandName: null, logoUrl: null },
      { id: 's-2', brandName: null, logoUrl: null },
    ],
  },
  {
    id: 'media',
    category: 'Media Partners',
    tierSize: 'sm',
    slots: [
      { id: 'm-1', brandName: null, logoUrl: null },
      { id: 'm-2', brandName: null, logoUrl: null },
    ],
  },
];
*/


// --------------------------------------------------
// TOURNAMENT HIGHLIGHTS
// --------------------------------------------------

export const TOURNAMENT_HIGHLIGHTS = [
  {
    id: 'auction',
    title: 'Player Auction',
    tag: 'Draft Night',
    description:
      'Franchises battle in a high-energy auction room to build balanced, championship-ready squads.',
    image: '/images/auction-stage.jpg',
  },
  {
    id: 'teams',
    title: 'Team Announcements',
    tag: 'Franchises',
    description:
      'Grand unveiling of participating clubs, team crests, captains, and official matchday jerseys.',
    image: '/images/ksl-official-logo.jpg',
  },
  {
    id: 'fixtures',
    title: 'Tournament Fixtures',
    tag: 'Schedule',
    description:
      'Action-packed group stage clashes and knockout showdowns under evening stadium lights.',
    image: '/images/stadium-hero.jpg',
  },
  {
    id: 'matches',
    title: 'Exciting Matches',
    tag: 'Floodlit Action',
    description:
      'Fast-paced competitive football featuring Konnagar’s finest strikers, midfielders, and keepers.',
    image: '/images/match-night.jpg',
  },
  {
    id: 'final',
    title: 'Championship Final',
    tag: 'Grand Finale',
    description:
      'Two finalists collide under the floodlights with the entire town cheering for the crown.',
    image: '/images/player-action.jpg',
  },
  {
    id: 'ceremony',
    title: 'Award Ceremony',
    tag: 'Golden Honours',
    description:
      'Celebrating champions, Golden Boot, Best Goalkeeper, and standout performers of KSL 2026.',
    image: '/images/ksl-trophy.jpg',
  },
];


// --------------------------------------------------
// AWARDS
// --------------------------------------------------

export const AWARDS_LIST = [
  {
    id: 'champion',
    title: 'Champion Team',
    badge: 'Grand Trophy',
    description:
      'Awarded to the ultimate winners of Konnagar Super League 2026.',
  },
  {
    id: 'runner-up',
    title: 'Runner-up Team',
    badge: 'Finalist Honour',
    description:
      'Honouring the resilient runners-up who fought to the final whistle.',
  },
  {
    id: 'golden-boot',
    title: 'Golden Boot',
    badge: 'Top Goalscorer',
    description:
      'Presented to the deadliest finisher with the highest tournament goal tally.',
  },
  {
    id: 'best-gk',
    title: 'Best Goalkeeper',
    badge: 'Golden Glove',
    description:
      'Celebrating the shot-stopper with unmatched saves and clean sheets.',
  },
  {
    id: 'pot',
    title: 'Player of the Tournament',
    badge: 'KSL 2026 MVP',
    description:
      'The most influential all-round performer across the entire competition.',
  },
  {
    id: 'motm',
    title: 'Man of the Match',
    badge: 'Every Fixture',
    description:
      'Recognising the decisive match-winner after every single KSL 2026 clash.',
  },
];


// --------------------------------------------------
// NEWS & ANNOUNCEMENTS
// --------------------------------------------------

export const NEWS_UPDATES = [
  {
    id: 'reg',
    category: 'Tournament Registration Updates',
    headline: 'UPDATES COMING SOON',
    detail:
      'Player registration dates, trial venues, and auction pool guidelines will be published shortly.',
  },
  {
    id: 'teams',
    category: 'Team Announcements',
    headline: 'UPDATES COMING SOON',
    detail:
      'Official franchise reveals, team crests, and squad captains will be announced soon.',
  },
  {
    id: 'sponsors',
    category: 'Sponsor Announcements',
    headline: 'UPDATES COMING SOON',
    detail:
      'Title Sponsor, Powered By, and Official KSL 2026 partners are being finalized.',
  },
  {
    id: 'fixtures',
    category: 'Fixture Announcements',
    headline: 'UPDATES COMING SOON',
    detail:
      'Complete group-stage schedule and knockout match timings will go live soon.',
  },
  {
    id: 'matches',
    category: 'Match Updates',
    headline: 'UPDATES COMING SOON',
    detail:
      'Matchday previews, kickoff alerts, and official post-match stories will appear here.',
  },
];

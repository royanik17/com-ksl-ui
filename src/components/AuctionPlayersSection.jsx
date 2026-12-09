
import { motion } from 'framer-motion';
import {
    Trophy,
    Shield,
    Star,
    Users,
    Target,
    Crown,
} from 'lucide-react';

// --------------------------------------------------
// PLAYER DATA
// Replace placeholder names and image paths anytime.
// All image paths are configurable.
// --------------------------------------------------

const AUCTION_PLAYERS = {
    goalkeepers: [
        {
            id: 1,
            name: 'Debwrick Sinha',
            category: 'GOALKEEPER',
            position: 'Goalkeeper',
            image: 'Captains/AuctionPlayers/goalkeepers/DEBWRICK_GK.png',
        },
        {
            id: 2,
            name: 'Shantam Bose',
            category: 'GOALKEEPER',
            position: 'Goalkeeper',
            image: 'Captains/AuctionPlayers/goalkeepers/Shantam_GK.png',
        },
        {
            id: 3,
            name: 'Suvankar Sarkar',
            category: 'GOALKEEPER',
            position: 'Goalkeeper',
            image: 'Captains/AuctionPlayers/goalkeepers/Suvankar_GK.png',
        },
        {
            id: 4,
            name: 'Soumyadeep Chatterjee',
            category: 'GOALKEEPER',
            position: 'Goalkeeper',
            image: 'Captains/AuctionPlayers/goalkeepers/Soumyadeep_GK.png',
        }
    ],

    marquee: [
        {
            id: 5,
            name: 'Pradipta Paul',
            category: 'MARQUEE PLAYER',
            position: 'All Rounder',
            image: 'Captains/AuctionPlayers/marquee/Pradipta_M.png',
        },
        {
            id: 6,
            name: 'Arpan  Mitra',
            category: 'MARQUEE PLAYER',
            position: 'Forward and Midfielder ',
            image: 'Captains/AuctionPlayers/marquee/Arpan_M.png',
        },
        {
            id: 7,
            name: 'Anik Roy',
            category: 'MARQUEE PLAYER',
            position: 'Midfielder',
            image: 'Captains/AuctionPlayers/marquee/Anik_M.png',
        },
        {
            id: 8,
            name: 'Argha Basu Roy Chowdhury ',
            category: 'MARQUEE PLAYER',
            position: 'Midfielder',
            image: 'Captains/AuctionPlayers/marquee/Argha_M.png',
        },
    ],

    others: [
        {
            id: 9,
            name: 'Deepanjan Dey',
            category: 'POOL PLAYER',
            position: 'Defender',
            image: 'Captains/AuctionPlayers/other/Deepanjan_P.png',
        },
        {
            id: 10,
            name: 'Srinjoy Nandy',
            category: 'POOL PLAYER',
            position: 'Forward AND All-rounder',
            image: 'Captains/AuctionPlayers/other/Srinjoy_P.png',
        },
        {
            id: 11,
            name: 'Sayak  Roy',
            category: 'POOL PLAYER',
            position: 'Forward AND All-rounder',
            image: 'Captains/AuctionPlayers/other/Sayak_P.png',
        },
        {
            id: 12,
            name: 'Sirshendu Banerjee',
            category: 'POOL PLAYER',
            position: 'Defender',
            image: 'Captains/AuctionPlayers/other/Sirshendu_P.png',
        },
        {
            id: 13,
            name: 'Purab Bhattacharya ',
            category: 'POOL PLAYER',
            position: 'Midfielder AND Forward',
            image: 'Captains/AuctionPlayers/other/Purab_P.png',
        },
        {
            id: 14,
            name: 'Mayukh Das',
            category: 'POOL PLAYER',
            position: 'Midfielder',
            image: 'Captains/AuctionPlayers/other/Mayukh_P.png',
        },
        {
            id: 15,
            name: 'Comming Soon',
            category: 'OTHER PLAYER',
            position: '',
            image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&auto=format&fit=crop&q=85',
        },
        {
            id: 15,
            name: 'Comming Soon',
            category: 'OTHER PLAYER',
            position: '',
            image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&auto=format&fit=crop&q=85',
        }

    ],
};

// --------------------------------------------------
// CATEGORY CONFIGURATION
// --------------------------------------------------

const CATEGORIES = [
    {
        id: 'goalkeepers',
        title: 'GOALKEEPERS',
        subtitle: 'THE LAST LINE OF DEFENCE',
        icon: Shield,
        players: AUCTION_PLAYERS.goalkeepers,
        color: 'text-yellow-400',
    },
    {
        id: 'marquee',
        title: 'MARQUEE PLAYERS',
        subtitle: 'THE STARS OF THE AUCTION',
        icon: Crown,
        players: AUCTION_PLAYERS.marquee,
        color: 'text-yellow-400',
    },
    {
        id: 'others',
        title: 'OTHER PLAYERS',
        subtitle: 'THE TALENT POOL',
        icon: Users,
        players: AUCTION_PLAYERS.others,
        color: 'text-yellow-400',
    },
];

// --------------------------------------------------
// PLAYER CARD
// --------------------------------------------------

function PlayerCard({ player, index }) {
    const fallbackImage =
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=700&auto=format&fit=crop&q=85';

    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.45,
                delay: (index % 4) * 0.08,
            }}
            className="group overflow-hidden rounded-2xl bg-[#160909] border border-red-200 shadow-lg hover:shadow-red-900/20 hover:-translate-y-1 transition-all duration-300"
        >
            {/* Player Photograph */}
            <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#350000] via-[#160909] to-black">

                <img
                    src={`${import.meta.env.BASE_URL}${player.image.startsWith('http') ? '' : ''}${player.image}`}
                    alt={player.name}
                    loading="lazy"
                    onError={(e) => {
                        if (e.currentTarget.src !== fallbackImage) {
                            e.currentTarget.src = fallbackImage;
                        }
                    }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90" />

                {/* Player Category */}
                <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-[#DC0808] text-white px-3 py-1.5 rounded-md text-[9px] font-extrabold tracking-widest uppercase shadow-lg">
                        <Star className="w-3 h-3" />
                        {player.category}
                    </span>
                </div>

                {/* KSL Branding */}
                <div className="absolute top-4 right-4">
                    <span className="font-bebas text-white/80 text-lg tracking-widest">
                    </span>
                </div>

                {/* Player Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-yellow-400 text-[10px] font-extrabold uppercase tracking-[0.2em] mb-2">
                        PLAYER #{String(player.id).padStart(2, '0')}
                    </p>

                    <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wider leading-tight">
                        {player.name}
                    </h3>

                    <div className="flex items-center gap-2 mt-2">
                        <Target className="w-3.5 h-3.5 text-yellow-400" />
                        <span className="text-white/75 text-[10px] font-bold uppercase tracking-widest">
                            {player.position}
                        </span>
                    </div>
                </div>
            </div>

            {/* Player Footer */}
            <div className="p-4 flex items-center justify-between gap-2">
                <span className="text-white/50 text-[10px] font-bold uppercase tracking-widest">
                    KSL 2026 Auction
                </span>

                <span className="text-yellow-400 text-[10px] font-extrabold uppercase tracking-wider">
                    Player Profile
                </span>
            </div>
        </motion.div>
    );
}

// --------------------------------------------------
// MAIN AUCTION PLAYERS SECTION
// --------------------------------------------------

export default function AuctionPlayersSection() {
    const totalPlayers = CATEGORIES.reduce(
        (total, category) => total + category.players.length,
        0
    );

    return (
        <section
            id="auction-players"
            className="py-20 bg-white border-b border-red-100 white-pitch-pattern"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center max-w-3xl mx-auto space-y-4"
                >
                    <span className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
                        <Trophy className="w-4 h-4" />
                        KSL 2026 Auction
                    </span>

                    <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-slate-900">
                        MEET THE{' '}
                        <span className="text-[#DC0808]">
                            AUCTION PLAYERS
                        </span>
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        The battle for glory begins here. Discover the football
                        talents entering the Konnagar Super League 2026 player
                        auction.
                    </p>

                    {/* Player Statistics */}
                    <div className="flex justify-center pt-5">
                        <div className="bg-[#160909] rounded-xl px-8 py-4 min-w-[150px] shadow-lg">
                            <p className="font-bebas text-4xl text-yellow-400">
                                {totalPlayers}
                            </p>
                            <p className="text-white/60 text-[10px] font-extrabold uppercase tracking-[0.2em]">
                                Listed Players
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Player Categories */}
                {CATEGORIES.map((category, categoryIndex) => {
                    const CategoryIcon = category.icon;

                    return (
                        <div
                            key={category.id}
                            className="space-y-7"
                        >
                            {/* Category Heading */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45 }}
                                className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-red-100 pb-5"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[#160909] flex items-center justify-center shadow-md">
                                        <CategoryIcon className="w-6 h-6 text-yellow-400" />
                                    </div>

                                    <div>
                                        <h3 className="font-bebas text-3xl sm:text-4xl text-slate-900 tracking-wide">
                                            {category.title}
                                        </h3>

                                        <p className="text-slate-500 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.2em]">
                                            {category.subtitle}
                                        </p>
                                    </div>
                                </div>

                                <span className="rounded-full bg-red-50 border border-red-200 px-4 py-2 text-[#DC0808] text-[10px] font-extrabold uppercase tracking-widest">
                                    {String(category.players.length).padStart(2, '0')} PLAYERS
                                </span>
                            </motion.div>

                            {/* Player Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {category.players.map((player, index) => (
                                    <PlayerCard
                                        key={player.id}
                                        player={player}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}

                {/* Bottom Message */}
                <div className="text-center pt-3 space-y-3">
                    <div className="flex items-center justify-center gap-3">
                        <div className="h-px w-12 bg-red-200" />
                        <Trophy className="w-5 h-5 text-[#DC0808]" />
                        <div className="h-px w-12 bg-red-200" />
                    </div>

                    <p className="font-bebas text-2xl sm:text-3xl text-slate-900 tracking-widest">
                        ONE AUCTION. FOUR FRANCHISES. ONE CHAMPION.
                    </p>

                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                        Konnagar Super League 2026
                    </p>
                </div>

            </div>
        </section>
    );
}

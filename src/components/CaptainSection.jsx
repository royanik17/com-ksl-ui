
import { motion } from 'framer-motion';
import { Trophy, Clock, Shield } from 'lucide-react';

const CAPTAINS = [
    {
        id: 1,
        team: 'GOLDEN PANTHER',
        captain: 'Soumyajeet Dutta',
        image: 'Captains/03_Golden_Panther_Soumyajeet_Dutta.png',
        position: 'Forward',
        age: 22,
        announced: true,
    },
    {
        id: 2,
        team: 'THUNDERBOLTS FC',
        captain: 'Pinkesh Biswas',
        image: 'Captains/01_Thunderbolts_FC_Pinakesh_Biswas.png',
        position: 'DEFENDER, MIDFIELDER',
        age: 26,
        announced: true,
    },
    {
        id: 3,
        team: 'WEEKEND TURF FRIENDS',
        captain: 'Tamoghna Nag Chaudhuri',
        image: 'Captains/02_Weekend_Turf_Friends_Tamoghna_Nag_Chaudhuri.png',
        position: 'Forward',
        age: 30,
        announced: true,
    },
    {
        id: 4,
        team: 'REAL INVICTUS FC',
        captain: 'Debangan Basu',
        image: 'Captains/04_Real_Invictus_FC_Debangan_Basu.png',
        position: 'Defender',
        age: 19,
        announced: true,
    },
];

export default function CaptainSection() {
    return (
        <section
            id="captains"
            className="py-20 bg-white border-b border-red-100 white-pitch-pattern"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">

                {/* Section Heading */}
                <div className="text-center max-w-3xl mx-auto space-y-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
                        <Trophy className="w-4 h-4" />
                        KSL 2026 Leadership
                    </span>

                    <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900">
                        MEET THE <span className="text-[#DC0808]">CAPTAINS</span>
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        Every team has a leader. Meet the captains who will lead
                        their franchises into the ultimate Konnagar Super League
                        football showdown.
                    </p>
                </div>

                {/* Captain Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {CAPTAINS.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.45,
                                delay: idx * 0.08,
                            }}
                            className="group overflow-hidden rounded-2xl bg-[#160909] border border-red-200 shadow-lg hover:shadow-red-900/20 hover:-translate-y-1 transition-all duration-300"
                        >

                            {/* Captain Poster */}
                            <div className="relative aspect-[1.1/1] bg-gradient-to-br from-[#350000] via-[#160909] to-black overflow-hidden">

                                {item.announced && item.image ? (
                                    <img
                                        src={`${import.meta.env.BASE_URL}${item.image}`}
                                        alt={`${item.team} captain ${item.captain}`}
                                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 relative">

                                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#DC0808,transparent_65%)]" />

                                        <div className="relative z-10 w-20 h-20 rounded-full border-2 border-yellow-500/60 bg-black/40 flex items-center justify-center mb-5">
                                            <Shield className="w-10 h-10 text-yellow-500" />
                                        </div>

                                        <span className="relative z-10 text-yellow-400 font-bebas text-3xl tracking-widest">
                                            KSL 2026
                                        </span>

                                        <span className="relative z-10 text-white/60 text-[10px] font-bold uppercase tracking-[0.25em] mt-2">
                                            Captain Reveal
                                        </span>

                                        <div className="relative z-10 mt-6 flex items-center gap-2 text-red-300 text-[10px] font-extrabold uppercase tracking-widest">
                                            <Clock className="w-3.5 h-3.5" />
                                            Coming Soon
                                        </div>
                                    </div>
                                )}

                            </div>

                            {/* Team Details */}
                            <div className="p-5 text-center space-y-3">

                                <p className="text-yellow-400 text-[10px] font-extrabold uppercase tracking-[0.18em]">
                                    Franchise {String(item.id).padStart(2, '0')}
                                </p>

                                <h3 className="font-bebas text-xl text-white tracking-wider">
                                    {item.team}
                                </h3>

                                <div className="h-px bg-white/15" />

                                {item.announced ? (
                                    <>
                                        <p className="text-white font-extrabold text-sm">
                                            {item.captain}
                                        </p>

                                        <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-wider">
                                            {item.position}
                                        </p>

                                        <p className="text-white/60 text-xs">
                                            Age: {item.age}
                                        </p>
                                    </>
                                ) : (
                                    <p className="text-white/50 text-xs font-bold uppercase tracking-wider">
                                        Captain Announcement Pending
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    ))}

                </div>

                {/* Bottom Message */}
                <div className="text-center pt-3">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.18em]">
                        Four Franchises. Four Leaders. One Championship.
                    </p>
                </div>

            </div>
        </section>
    );
}

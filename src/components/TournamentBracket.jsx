
import { motion } from 'framer-motion';
import { Trophy, Target, GitBranch } from 'lucide-react';

const TEAMS = {
    red: { name: 'GOLDEN PANTHER FC', color: '#ff514b' },
    green: { name: 'THUNDERBOLTS FC', color: '#35df65' },
    yellow: { name: 'WEEKEND TURF FRIENDS', color: '#ffe13b' },
    blue: { name: 'REAL INVICTUS FC', color: '#409cff' },
};

function FlowLine({ d, type = 'winner' }) {
    const color = type === 'winner' ? '#39ed64' : '#ff503d';

    return (
        <g>
            <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="9"
                opacity=".12"
                filter="url(#glow)"
            />
            <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="3.5"
                strokeDasharray={type === 'loser' ? 'none' : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
    );
}

function FlowLabel({ x, y, text, type = 'winner' }) {
    const color = type === 'winner' ? '#35df65' : '#ff5948';

    return (
        <g>
            <rect
                x={x}
                y={y}
                width={text.length * 8 + 24}
                height="30"
                rx="15"
                fill="#061528"
                stroke={color}
                strokeWidth="2"
            />
            <text
                x={x + 12}
                y={y + 20}
                fill="#ffffff"
                fontSize="14"
                fontWeight="700"
            >
                {text}
            </text>
        </g>
    );
}

function MatchCard({ x, y, width, height, title, children, final = false }) {
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={width}
                height={height}
                rx="15"
                fill="#071a32"
                stroke={final ? '#ffdb47' : '#397fce'}
                strokeWidth="2.5"
            />
            <rect
                x={x + 5}
                y={y + 5}
                width={width - 10}
                height={height - 10}
                rx="11"
                fill="#0b203b"
            />
            <text
                x={x + width / 2}
                y={y + 28}
                textAnchor="middle"
                fill={final ? '#ffdf61' : '#ffffff'}
                fontSize="19"
                fontWeight="800"
            >
                {title}
            </text>
            {children}
        </g>
    );
}

function TeamPill({ x, y, width, name, color }) {
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={width}
                height="37"
                rx="12"
                fill={color}
            />
            <text
                x={x + width / 2}
                y={y + 23}
                fill="#ffffff"
                fontSize="11"
                fontWeight="800"
                textAnchor="middle"
            >
                {name}
            </text>
        </g>
    );
}

function StadiumBracket() {
    return (
        <svg
            viewBox="0 0 1600 810"
            className="w-full h-auto block"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="KSL 2026 six-match tournament flowchart"
        >
            <defs>
                <linearGradient id="stadiumBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06152c" />
                    <stop offset="65%" stopColor="#031326" />
                    <stop offset="100%" stopColor="#102b27" />
                </linearGradient>

                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="6" />
                </filter>

                <filter id="neon">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>

                <linearGradient id="goldCard" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#453515" />
                    <stop offset="100%" stopColor="#101b2c" />
                </linearGradient>
            </defs>

            {/* Stadium background */}
            <rect width="1600" height="810" fill="url(#stadiumBg)" />

            <circle cx="1510" cy="35" r="100" fill="#1463c7" opacity=".08" />
            <circle cx="90" cy="440" r="130" fill="#1263cf" opacity=".06" />

            {/* Title */}
            <path d="M0 0 H630 L610 58 H0Z" fill="#102e58" opacity=".9" />
            <text x="35" y="40" fill="#ffffff" fontSize="29" fontWeight="900">
                6-MATCH TOURNAMENT FLOWCHART
            </text>

            {/* ROUND 1 CONTAINER */}
            <rect
                x="35" y="76" width="350" height="275"
                rx="20" fill="#061a35"
                stroke="#347de5" strokeWidth="2"
            />

            <text x="60" y="105" fill="#ffffff" fontSize="20" fontWeight="800">
                ROUND 1 – INITIAL MATCHES
            </text>

            {/* Match 1 */}
            <MatchCard x={53} y={118} width={325} height={93} title="MATCH 1">
                <TeamPill
                    x={65} y={157} width={126}
                    name={TEAMS.red.name} color={TEAMS.red.color}
                />
                <text x="216" y="181" fill="white" textAnchor="middle" fontWeight="800">VS</text>
                <TeamPill
                    x={240} y={157} width={126}
                    name={TEAMS.green.name} color={TEAMS.green.color}
                />
            </MatchCard>

            {/* Match 2 */}
            <MatchCard x={53} y={229} width={325} height={105} title="MATCH 2">
                <TeamPill
                    x={65} y={269} width={126}
                    name={TEAMS.yellow.name} color={TEAMS.yellow.color}
                />
                <text x="216" y="293" fill="white" textAnchor="middle" fontWeight="800">VS</text>
                <TeamPill
                    x={240} y={269} width={126}
                    name={TEAMS.blue.name} color={TEAMS.blue.color}
                />
            </MatchCard>

            {/* WINNER / LOSER FLOW LINES */}
            <FlowLine d="M378 147 H690 V166 H775" />
            <FlowLine d="M378 281 H690 V166 H775" />

            <FlowLine type="loser" d="M378 188 H620 V366 H575 V360" />
            <FlowLine type="loser" d="M378 316 H575 V360" />

            {/* Match 4 to Final */}
            <FlowLine d="M1018 150 H1290 V233 H1335" />

            {/* Match 4 loser to Match 5 */}
            <FlowLine type="loser" d="M895 228 V300 H1015 V360" />

            {/* Match 3 winner to Match 5 */}
            <FlowLine d="M690 425 H895" />

            {/* Match 5 winner to final */}
            <FlowLine d="M1125 425 H1290 V270 H1335" />

            {/* FLOW LABELS */}
            <FlowLabel x={430} y={111} text="Winner → Match 4" />
            <FlowLabel x={430} y={245} text="Winner → Match 4" />
            <FlowLabel x={430} y={187} text="Loser → Match 3" type="loser" />
            <FlowLabel x={430} y={300} text="Loser → Match 3" type="loser" />
            <FlowLabel x={1075} y={113} text="Winner → Match 6" />
            <FlowLabel x={910} y={270} text="Loser → Match 5" type="loser" />
            <FlowLabel x={710} y={390} text="Winner → Match 5" />
            <FlowLabel x={1140} y={391} text="Winner → Match 6" />

            {/* MATCH 4 */}
            <MatchCard x={775} y={90} width={243} height={138} title="MATCH 4">
                <text x="896" y="151" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Winner of Match 1
                </text>
                <text x="896" y="178" textAnchor="middle" fill="white" fontSize="16" fontWeight="800">
                    VS
                </text>
                <text x="896" y="205" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Winner of Match 2
                </text>
            </MatchCard>

            {/* MATCH 3 */}
            <MatchCard x={460} y={360} width={230} height={130} title="MATCH 3">
                <text x="575" y="419" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Loser of Match 1
                </text>
                <text x="575" y="445" textAnchor="middle" fill="white" fontSize="16" fontWeight="800">
                    VS
                </text>
                <text x="575" y="471" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Loser of Match 2
                </text>
            </MatchCard>

            {/* MATCH 5 */}
            <MatchCard x={895} y={360} width={230} height={130} title="MATCH 5">
                <text x="1010" y="419" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Loser of Match 4
                </text>
                <text x="1010" y="445" textAnchor="middle" fill="white" fontSize="16" fontWeight="800">
                    VS
                </text>
                <text x="1010" y="471" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Winner of Match 3
                </text>
            </MatchCard>

            {/* MATCH 6 FINAL */}
            <MatchCard
                x={1335} y={165} width={245} height={150}
                title="MATCH 6 – FINAL" final
            >
                <text x="1457" y="235" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Winner of Match 4
                </text>
                <text x="1457" y="263" textAnchor="middle" fill="white" fontSize="17" fontWeight="800">
                    VS
                </text>
                <text x="1457" y="291" textAnchor="middle" fill="white" fontSize="17" fontWeight="700">
                    Winner of Match 5
                </text>
            </MatchCard>

            {/* ELIMINATED PATH */}
            <FlowLine type="loser" d="M575 490 V550" />
            <FlowLabel x={590} y={510} text="Loser → Eliminated" type="loser" />

            <rect x="475" y="550" width="190" height="65" rx="15"
                fill="#541514" stroke="#ff4949" strokeWidth="3" filter="url(#neon)" />
            <text x="570" y="579" fill="white" fontSize="20" fontWeight="800" textAnchor="middle">
                ELIMINATED
            </text>
            <text x="570" y="602" fill="#ffd5d5" fontSize="15" textAnchor="middle">
                (Finishes 4th)
            </text>

            {/* THIRD PLACE PATH */}
            <FlowLine type="loser" d="M1010 490 V550" />
            <FlowLabel x={1025} y={510} text="Loser → 3rd Place" type="loser" />

            <rect x="925" y="550" width="180" height="65" rx="15"
                fill="#503016" stroke="#f59e0b" strokeWidth="3" />
            <text x="1015" y="579" fill="white" fontSize="20" fontWeight="800" textAnchor="middle">
                3RD PLACE
            </text>
            <text x="1015" y="602" fill="#ffdfaa" fontSize="15" textAnchor="middle">
                (Finishes 3rd)
            </text>

            {/* CHAMPION TROPHY */}
            <path d="M1457 315 V380" stroke="#facc15" strokeWidth="4" filter="url(#neon)" />
            <text x="1457" y="435" textAnchor="middle" fontSize="63">🏆</text>

            <rect x="1330" y="450" width="255" height="80" rx="18"
                fill="#28200c" stroke="#ffdb35" strokeWidth="3" filter="url(#neon)" />
            <text x="1457" y="483" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="900">
                CHAMPION
            </text>
            <text x="1457" y="510" textAnchor="middle" fill="#ffeaa1" fontSize="16">
                Winner of Match 6
            </text>
            {/* MATCH ORDER TABLE */}
            <rect
                x="20" y="650" width="450" height="145" rx="14"
                fill="#06162c" stroke="#3985d9" strokeWidth="2"
            />

            <text x="40" y="677" fill="white" fontSize="19" fontWeight="800">
                MATCH ORDER &amp; PURPOSE
            </text>

            {/* Table separators */}
            <path
                d="M20 688 H470
       M20 708 H470
       M20 728 H470
       M20 748 H470
       M20 768 H470
       M20 788 H470"
                stroke="#315277"
                strokeWidth="1"
            />

            {[
                ['M1', 'Red vs Green', 'Opening'],
                ['M2', 'Yellow vs Blue', 'Opening'],
                ['M3', 'Loser M1 vs M2', 'To M5 / Out'],
                ['M4', 'Winner M1 vs M2', 'Final / M5'],
                ['M5', 'Loser M4 vs M3', 'Final / 3rd'],
            ].map((row, i) => (
                <g key={row[0]}>
                    <text
                        x="40"
                        y={704 + i * 20}
                        fill="white"
                        fontSize="12"
                        fontWeight="700"
                    >
                        {row[0]}
                    </text>

                    <text
                        x="105"
                        y={704 + i * 20}
                        fill="#e2e8f0"
                        fontSize="12"
                    >
                        {row[1]}
                    </text>

                    <text
                        x="325"
                        y={704 + i * 20}
                        fill="#9dbce2"
                        fontSize="11"
                    >
                        {row[2]}
                    </text>
                </g>
            ))}

            {/* FLOW SUMMARY */}
            <rect x="620" y="650" width="740" height="145" rx="16"
                fill="#06172e" stroke="#3985d9" strokeWidth="2" />

            <text x="645" y="680" fill="white" fontSize="20" fontWeight="800">
                FLOW SUMMARY
            </text>

            {[
                'M1 & M2: Initial matches between the four teams.',
                'M3: Losers of M1 and M2. Winner advances to M5; loser finishes 4th.',
                'M4: Winners of M1 and M2. Winner advances to M6; loser goes to M5.',
                'M5: Loser of M4 vs Winner of M3. Winner advances to M6; loser finishes 3rd.',
                'M6: Grand Final between winners of M4 and M5. Winner becomes Champion.',
            ].map((item, i) => (
                <text
                    key={i}
                    x="650"
                    y={710 + i * 19}
                    fill="#e2e8f0"
                    fontSize="13"
                >
                    • {item}
                </text>
            ))}
        </svg>
    );
}

export default function TournamentBracket() {
    return (
        <section
            id="bracket"
            className="relative py-16 sm:py-24 bg-[#030e20] overflow-hidden"
        >
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 50% 20%, #174b83 0%, transparent 60%)',
                }}
            />

            <div className="max-w-[1700px] mx-auto px-3 sm:px-6 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <div className="inline-flex items-center gap-2 text-yellow-400 text-xs font-bold tracking-[4px] mb-4">
                        <GitBranch size={16} />
                        THE ROAD TO GLORY
                    </div>

                    <h2 className="text-4xl sm:text-6xl font-black text-white uppercase">
                        Tournament <span className="text-yellow-400">Flowchart</span>
                    </h2>

                    <p className="text-slate-400 mt-4">
                        Konnagar Super League 2026 · 4 Teams · 6 Matches
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="rounded-2xl overflow-hidden border border-blue-900/60 shadow-2xl shadow-blue-950/40 bg-[#06152a]"
                >
                    <div className="overflow-x-auto">
                        <div className="min-w-[1100px]">
                            <StadiumBracket />
                        </div>
                    </div>
                </motion.div>

                <p className="text-center text-slate-500 text-xs mt-5 lg:hidden">
                    Swipe horizontally to explore the complete tournament flowchart.
                </p>

                <div className="flex flex-wrap justify-center gap-5 mt-8 text-xs font-bold tracking-wider">
                    <div className="flex items-center gap-2 text-green-400">
                        <span className="w-7 h-1 bg-green-400 rounded-full" />
                        WINNER ADVANCES
                    </div>
                    <div className="flex items-center gap-2 text-red-400">
                        <span className="w-7 h-1 bg-red-500 rounded-full" />
                        ELIMINATION
                    </div>
                    <div className="flex items-center gap-2 text-yellow-400">
                        <Trophy size={15} />
                        GRAND FINAL
                    </div>
                </div>
            </div>
        </section>
    );
}

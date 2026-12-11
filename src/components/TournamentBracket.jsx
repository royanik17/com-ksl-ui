
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, GitBranch, RefreshCw, AlertCircle } from 'lucide-react';

const FIXTURES_API_URL = '/api/fixtures';
const REFRESH_INTERVAL = 30000;

const INITIAL_TEAMS = {
    red: { name: 'Red', color: '#ff514b' },
    green: { name: 'Green', color: '#35df65' },
    yellow: { name: 'Yellow', color: '#ffd43b' },
    blue: { name: 'Blue', color: '#398cff' },
};

const DEFAULT_FIXTURES = [
    { matchId: 'M1', round: 'Initial', teamA: 'Red', teamB: 'Green', scoreA: '', scoreB: '', penaltyA: '', penaltyB: '', status: 'Upcoming' },
    { matchId: 'M2', round: 'Initial', teamA: 'Yellow', teamB: 'Blue', scoreA: '', scoreB: '', penaltyA: '', penaltyB: '', status: 'Upcoming' },
    { matchId: 'M3', round: 'Elimination', teamA: 'Loser of Match 1', teamB: 'Loser of Match 2', scoreA: '', scoreB: '', penaltyA: '', penaltyB: '', status: 'Upcoming' },
    { matchId: 'M4', round: 'Winners', teamA: 'Winner of Match 1', teamB: 'Winner of Match 2', scoreA: '', scoreB: '', penaltyA: '', penaltyB: '', status: 'Upcoming' },
    { matchId: 'M5', round: 'Playoff', teamA: 'Loser of Match 4', teamB: 'Winner of Match 3', scoreA: '', scoreB: '', penaltyA: '', penaltyB: '', status: 'Upcoming' },
    { matchId: 'M6', round: 'Final', teamA: 'Winner of Match 4', teamB: 'Winner of Match 5', scoreA: '', scoreB: '', penaltyA: '', penaltyB: '', status: 'Upcoming' },
];

function cleanValue(value) {
    if (value === null || value === undefined) return '';
    return String(value).trim();
}

function normalizeFixture(row) {
    return {
        matchId: cleanValue(row.matchId ?? row.MatchID ?? row.matchID),
        round: cleanValue(row.round ?? row.Round),
        teamA: cleanValue(row.teamA ?? row.TeamA),
        teamB: cleanValue(row.teamB ?? row.TeamB),
        scoreA: cleanValue(row.scoreA ?? row.ScoreA),
        scoreB: cleanValue(row.scoreB ?? row.ScoreB),
        penaltyA: cleanValue(row.penaltyA ?? row.PenaltyA),
        penaltyB: cleanValue(row.penaltyB ?? row.PenaltyB),
        status: cleanValue(row.status ?? row.Status) || 'Upcoming',
    };
}

function numeric(value) {
    if (value === '' || value === null || value === undefined) return null;
    const result = Number(value);
    return Number.isFinite(result) ? result : null;
}

function isCompleted(match) {
    return String(match.status).toLowerCase() === 'completed';
}

function getResult(match) {
    if (!match || !isCompleted(match)) return null;

    const scoreA = numeric(match.scoreA);
    const scoreB = numeric(match.scoreB);

    if (scoreA === null || scoreB === null) return null;

    if (scoreA > scoreB) return { winner: match.teamA, loser: match.teamB };
    if (scoreB > scoreA) return { winner: match.teamB, loser: match.teamA };

    // Penalty shootout is used only when regular-time scores are tied.
    const penaltyA = numeric(match.penaltyA);
    const penaltyB = numeric(match.penaltyB);

    if (penaltyA === null || penaltyB === null || penaltyA === penaltyB) {
        return null;
    }

    return penaltyA > penaltyB
        ? { winner: match.teamA, loser: match.teamB }
        : { winner: match.teamB, loser: match.teamA };
}

function resolveFixtures(sourceFixtures) {
    const sourceMap = new Map(
        sourceFixtures.map((match) => [match.matchId.toUpperCase(), match])
    );

    const fixtures = DEFAULT_FIXTURES.map((fallback) => ({
        ...fallback,
        ...(sourceMap.get(fallback.matchId) || {}),
    }));

    const byId = Object.fromEntries(fixtures.map((match) => [match.matchId, match]));

    const result1 = getResult(byId.M1);
    const result2 = getResult(byId.M2);
    const result3 = getResult(byId.M3);
    const result4 = getResult(byId.M4);
    const result5 = getResult(byId.M5);

    const resolved = {
        M1: { ...byId.M1 },
        M2: { ...byId.M2 },
        M3: {
            ...byId.M3,
            teamA: result1?.loser || 'Loser of Match 1',
            teamB: result2?.loser || 'Loser of Match 2',
        },
        M4: {
            ...byId.M4,
            teamA: result1?.winner || 'Winner of Match 1',
            teamB: result2?.winner || 'Winner of Match 2',
        },
        M5: {
            ...byId.M5,
            teamA: result4?.loser || 'Loser of Match 4',
            teamB: result3?.winner || 'Winner of Match 3',
        },
        M6: {
            ...byId.M6,
            teamA: result4?.winner || 'Winner of Match 4',
            teamB: result5?.winner || 'Winner of Match 5',
        },
    };

    const finalResult = getResult(resolved.M6);
    const thirdPlace = result5?.loser || 'TBD';
    const fourthPlace = result3?.loser || 'TBD';

    return {
        fixtures: resolved,
        champion: finalResult?.winner || 'TBD',
        thirdPlace,
        fourthPlace,
    };
}

function displayScore(match) {
    if (!match || !['live', 'completed'].includes(String(match.status).toLowerCase())) {
        return '—';
    }

    const a = numeric(match.scoreA);
    const b = numeric(match.scoreB);

    if (a === null || b === null) return '—';
    return `${a} - ${b}`;
}

function MatchCard({ match, x, y, width = 280, height = 152 }) {
    const status = String(match.status || 'Upcoming').toLowerCase();
    const live = status === 'live';
    const completed = status === 'completed';
    const showScore = live || completed;

    const scoreA = numeric(match.scoreA);
    const scoreB = numeric(match.scoreB);
    const penaltyA = numeric(match.penaltyA);
    const penaltyB = numeric(match.penaltyB);
    const tied = completed && scoreA !== null && scoreA === scoreB;
    const showPenalties = tied && penaltyA !== null && penaltyB !== null;

    const teamA = match.teamA || 'To Be Announced';
    const teamB = match.teamB || 'To Be Announced';

    const winner = getResult(match)?.winner;

    const teamLabel = (name) => {
        if (name.length > 29) return `${name.slice(0, 27)}…`;
        return name;
    };

    return (
        <g transform={`translate(${x}, ${y})`}>
            <rect
                width={width}
                height={height}
                rx="18"
                fill="#0d223d"
                stroke={live ? '#35df65' : completed ? '#facc15' : '#3288dc'}
                strokeWidth="3"
            />

            <text
                x={width / 2}
                y="29"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="20"
                fontWeight="900"
            >
                {match.matchId}
            </text>

            <text
                x={width - 13}
                y="27"
                textAnchor="end"
                fill={live ? '#35df65' : completed ? '#facc15' : '#94a3b8'}
                fontSize="11"
                fontWeight="800"
            >
                {live ? 'LIVE' : completed ? 'COMPLETED' : 'UPCOMING'}
            </text>

            <line x1="14" y1="43" x2={width - 14} y2="43" stroke="#294563" />

            {/* Team A row */}
            <text
                x="16"
                y="70"
                fill={winner === teamA ? '#35df65' : '#ffffff'}
                fontSize="13"
                fontWeight="800"
            >
                {teamLabel(teamA)}
            </text>

            <text
                x={width - 17}
                y="70"
                textAnchor="end"
                fill="#ffffff"
                fontSize="18"
                fontWeight="900"
            >
                {showScore && scoreA !== null ? scoreA : '—'}
            </text>

            {/* Team B row */}
            <line x1="14" y1="84" x2={width - 14} y2="84" stroke="#294563" />

            <text
                x="16"
                y="111"
                fill={winner === teamB ? '#35df65' : '#ffffff'}
                fontSize="13"
                fontWeight="800"
            >
                {teamLabel(teamB)}
            </text>

            <text
                x={width - 17}
                y="111"
                textAnchor="end"
                fill="#ffffff"
                fontSize="18"
                fontWeight="900"
            >
                {showScore && scoreB !== null ? scoreB : '—'}
            </text>

            {showPenalties && (
                <text
                    x={width / 2}
                    y="137"
                    textAnchor="middle"
                    fill="#facc15"
                    fontSize="10"
                    fontWeight="800"
                >
                    PENALTIES: {penaltyA} - {penaltyB}
                </text>
            )}
        </g>
    );
}

function FlowLabel({ x, y, text, color = '#35df65', width = 170 }) {
    return (
        <g transform={`translate(${x}, ${y})`}>
            <rect
                width={width}
                height="36"
                rx="18"
                fill="#061629"
                stroke={color}
                strokeWidth="2"
            />
            <text
                x={width / 2}
                y="23"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15"
                fontWeight="800"
            >
                {text}
            </text>
        </g>
    );
}

function FlowLine({ d, color = '#35df65' }) {
    return (
        <path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    );
}

function StadiumBracket({ data }) {
    const { fixtures, champion, thirdPlace, fourthPlace } = data;

    return (
        <svg
            viewBox="0 0 1600 810"
            width="100%"
            role="img"
            aria-label="Konnagar Super League tournament bracket"
            style={{ display: 'block', minWidth: '1100px', height: 'auto' }}
        >
            <defs>
                <radialGradient id="kslBackground" cx="50%" cy="40%" r="80%">
                    <stop offset="0%" stopColor="#071b32" />
                    <stop offset="100%" stopColor="#03101d" />
                </radialGradient>
                <filter id="championGlow">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            <rect width="1600" height="810" fill="url(#kslBackground)" />
            <circle cx="120" cy="420" r="150" fill="#0a2544" opacity=".28" />
            <circle cx="1510" cy="15" r="100" fill="#0a2544" opacity=".35" />

            {/* Initial round frame */}
            <rect
                x="35"
                y="15"
                width="390"
                height="315"
                rx="22"
                fill="#06182e"
                stroke="#3288dc"
                strokeWidth="2"
            />
            <text x="60" y="43" fill="#ffffff" fontSize="22" fontWeight="900">
                ROUND 1 – INITIAL MATCHES
            </text>

            {/* Bracket connections */}
            <FlowLine d="M405 90 H750 V110 H850" />
            <FlowLine d="M405 250 H750 V110" />
            <FlowLine d="M405 135 H670 V340 H530" color="#ff514b" />
            <FlowLine d="M405 290 H625 V340 H530" color="#ff514b" />

            <FlowLine d="M770 416 H970" />
            <FlowLine d="M1100 182 V250 H1220 V340" color="#ff514b" />
            <FlowLine d="M1100 416 H1350 V238 H1450" />
            <FlowLine d="M1100 100 H1350 V165 H1450" />

            <FlowLine d="M660 492 V560" color="#ff514b" />
            <FlowLine d="M1100 492 V560" color="#ff514b" />

            {/* Connection labels */}
            <FlowLabel x={470} y={48} text="Winner → Match 4" width={175} />
            <FlowLabel x={470} y={205} text="Winner → Match 4" width={175} />
            <FlowLabel x={470} y={137} text="Loser → Match 3" color="#ff514b" width={165} />
            <FlowLabel x={470} y={270} text="Loser → Match 3" color="#ff514b" width={165} />
            <FlowLabel x={790} y={376} text="Winner → Match 5" width={175} />
            <FlowLabel x={1120} y={230} text="Loser → Match 5" color="#ff514b" width={165} />
            <FlowLabel x={1120} y={376} text="Winner → Match 6" width={175} />
            <FlowLabel x={1045} y={68} text="Winner → Match 6" width={175} />
            <FlowLabel x={675} y={515} text="Loser → Eliminated" color="#ff514b" width={180} />
            <FlowLabel x={1115} y={515} text="Loser → 3rd Place" color="#ff514b" width={180} />

            {/* Initial matches */}
            <MatchCard match={fixtures.M1} x={55} y={55} width={365} height={115} />
            <MatchCard match={fixtures.M2} x={55} y={185} width={365} height={125} />

            {/* Knockout matches */}
            <MatchCard match={fixtures.M4} x={850} y={25} width={280} height={155} />
            <MatchCard match={fixtures.M3} x={530} y={340} width={280} height={152} />
            <MatchCard match={fixtures.M5} x={970} y={340} width={280} height={152} />
            <MatchCard match={fixtures.M6} x={1450 - 280} y={115} width={280} height={175} />

            {/* Fourth place */}
            <g>
                <rect
                    x="550"
                    y="560"
                    width="210"
                    height="76"
                    rx="18"
                    fill="#541717"
                    stroke="#ff514b"
                    strokeWidth="3"
                />
                <text x="655" y="594" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="900">
                    4TH PLACE
                </text>
                <text x="655" y="620" textAnchor="middle" fill="#f8caca" fontSize="14">
                    {fourthPlace}
                </text>
            </g>

            {/* Third place */}
            <g>
                <rect
                    x="1000"
                    y="560"
                    width="210"
                    height="76"
                    rx="18"
                    fill="#553416"
                    stroke="#ff9900"
                    strokeWidth="3"
                />
                <text x="1105" y="594" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="900">
                    3RD PLACE
                </text>
                <text x="1105" y="620" textAnchor="middle" fill="#ffe0ad" fontSize="14">
                    {thirdPlace}
                </text>
            </g>

            {/* Champion */}
            <g filter="url(#championGlow)">
                <text x="1450" y="410" textAnchor="middle" fontSize="58">
                    🏆
                </text>
                <rect
                    x="1320"
                    y="445"
                    width="280"
                    height="95"
                    rx="22"
                    fill="#30270c"
                    stroke="#ffd43b"
                    strokeWidth="4"
                />
                <text
                    x="1460"
                    y="485"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="27"
                    fontWeight="900"
                >
                    CHAMPION
                </text>
                <text
                    x="1460"
                    y="515"
                    textAnchor="middle"
                    fill="#ffe69b"
                    fontSize="16"
                    fontWeight="700"
                >
                    {champion === 'TBD' ? 'Winner of Match 6' : champion}
                </text>
            </g>

            {/* Match order table */}
            <g>
                <rect x="20" y="675" width="520" height="130" rx="16" fill="#06182e" stroke="#3288dc" strokeWidth="2" />
                <text x="42" y="707" fill="#ffffff" fontSize="22" fontWeight="900">
                    MATCH ORDER &amp; PURPOSE
                </text>
                {[
                    ['M1', 'Initial match', 'Opening'],
                    ['M2', 'Initial match', 'Opening'],
                    ['M3', 'Losers of M1 & M2', '4th / M5'],
                    ['M4', 'Winners of M1 & M2', 'Final / M5'],
                    ['M5', 'Loser M4 vs Winner M3', 'Final / 3rd'],
                    ['M6', 'Winner M4 vs Winner M5', 'Champion'],
                ].map((row, index) => (
                    <g key={row[0]}>
                        <line x1="20" y1={720 + index * 14} x2="540" y2={720 + index * 14} stroke="#294563" />
                        <text x="42" y={733 + index * 14} fill="#ffffff" fontSize="12" fontWeight="800">{row[0]}</text>
                        <text x="120" y={733 + index * 14} fill="#cbd5e1" fontSize="12">{row[1]}</text>
                        <text x="390" y={733 + index * 14} fill="#9fc5ed" fontSize="12">{row[2]}</text>
                    </g>
                ))}
            </g>

            {/* Flow summary */}
            <g>
                <rect x="690" y="675" width="850" height="130" rx="16" fill="#06182e" stroke="#3288dc" strokeWidth="2" />
                <text x="720" y="710" fill="#ffffff" fontSize="23" fontWeight="900">
                    FLOW SUMMARY
                </text>
                {[
                    'M1 & M2: Initial matches between the four teams.',
                    'M3: Losers of M1 and M2. Winner advances to M5; loser finishes 4th.',
                    'M4: Winners of M1 and M2. Winner advances to M6; loser goes to M5.',
                    'M5: Loser of M4 vs Winner of M3. Winner advances to M6; loser finishes 3rd.',
                    'M6: Winner of M4 vs Winner of M5 becomes KSL 2026 Champion.',
                ].map((line, index) => (
                    <text key={line} x="725" y={746 + index * 15} fill="#cbd5e1" fontSize="13">
                        • {line}
                    </text>
                ))}
            </g>
        </svg>
    );
}

export default function TournamentBracket() {
    const [rawFixtures, setRawFixtures] = useState(DEFAULT_FIXTURES);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [lastUpdated, setLastUpdated] = useState(null);

    async function loadFixtures() {
        try {
            const response = await fetch(FIXTURES_API_URL, {
                method: 'GET',
                cache: 'no-store',
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                throw new Error(`Fixtures API returned ${response.status}`);
            }

            const data = await response.json();
            const rows = Array.isArray(data)
                ? data
                : data.fixtures || data.data || [];

            if (!Array.isArray(rows)) {
                throw new Error('Invalid fixtures response. Expected a fixtures array.');
            }

            const normalized = rows
                .map(normalizeFixture)
                .filter((row) => row.matchId);

            setRawFixtures(normalized.length ? normalized : DEFAULT_FIXTURES);
            setError('');
            setLastUpdated(new Date());
        } catch (err) {
            setError(err.message || 'Could not refresh fixtures.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadFixtures();

        const interval = setInterval(loadFixtures, REFRESH_INTERVAL);
        return () => clearInterval(interval);
    }, []);

    const bracketData = useMemo(
        () => resolveFixtures(rawFixtures),
        [rawFixtures]
    );

    return (
        <section className="w-full overflow-hidden rounded-2xl bg-[#03101d] text-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div>
                    <h2 className="text-xl font-black tracking-wide">
                        KONNAGAR SUPER LEAGUE 2026
                    </h2>
                    <p className="text-sm text-slate-400">
                        Tournament Fixtures &amp; Championship Bracket
                    </p>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    {loading && (
                        <span className="text-slate-400">Loading fixtures…</span>
                    )}

                    {error && (
                        <span className="flex items-center gap-1 text-red-400">
                            <AlertCircle size={15} />
                            {error}
                        </span>
                    )}

                    <button
                        type="button"
                        onClick={loadFixtures}
                        className="flex items-center gap-2 rounded-lg border border-blue-400/40 px-3 py-2 text-blue-200 transition hover:bg-blue-400/10"
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <StadiumBracket data={bracketData} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3 text-xs text-slate-400">
                <span className="flex items-center gap-2">
                    <GitBranch size={14} />
                    Winner and loser progression is calculated automatically.
                </span>
                <span>
                    {lastUpdated
                        ? `Last updated: ${lastUpdated.toLocaleTimeString()}`
                        : 'Waiting for fixture data'}
                </span>
            </div>
        </section>
    );
}

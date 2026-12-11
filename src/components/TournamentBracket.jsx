
import React, { useEffect, useMemo, useState } from 'react';
import {
    Trophy,
    Target,
    GitBranch,
    RefreshCw,
    AlertCircle,
} from 'lucide-react';

const FIXTURES_API_URL = '/api/fixtures';
const REFRESH_INTERVAL = 20000;

const DEFAULT_FIXTURES = [
    { matchId: 'M1', round: 'OPENING MATCH', teamA: 'RED', teamB: 'GREEN' },
    { matchId: 'M2', round: 'OPENING MATCH', teamA: 'YELLOW', teamB: 'BLUE' },
    { matchId: 'M3', round: 'ELIMINATION', teamA: 'LOSER M1', teamB: 'LOSER M2' },
    { matchId: 'M4', round: 'WINNERS MATCH', teamA: 'WINNER M1', teamB: 'WINNER M2' },
    { matchId: 'M5', round: 'THIRD PLACE', teamA: 'LOSER M4', teamB: 'WINNER M3' },
    { matchId: 'M6', round: 'GRAND FINAL', teamA: 'WINNER M4', teamB: 'WINNER M5' },
];

const numeric = (value) => {
    if (value === '' || value === null || value === undefined) return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
};

const normalizeFixture = (f) => ({
    matchId: String(f.matchId ?? f.MatchID ?? '').trim().toUpperCase(),
    round: f.round ?? f.Round ?? '',
    teamA: f.teamA ?? f.TeamA ?? '',
    teamB: f.teamB ?? f.TeamB ?? '',
    scoreA: numeric(f.scoreA ?? f.ScoreA),
    scoreB: numeric(f.scoreB ?? f.ScoreB),
    penaltyA: numeric(f.penaltyA ?? f.PenaltyA),
    penaltyB: numeric(f.penaltyB ?? f.PenaltyB),
    status: String(f.status ?? f.Status ?? '').trim().toUpperCase(),
});

const isCompleted = (m) => {
    if (!m) return false;

    if (['COMPLETED', 'FINISHED'].includes(m.status)) return true;
    if (['UPCOMING', 'PENDING'].includes(m.status)) return false;

    return m.scoreA !== null && m.scoreB !== null;
};

const getResult = (m) => {
    if (!m || !isCompleted(m)) return null;

    if (m.scoreA > m.scoreB) {
        return { winner: m.teamA, loser: m.teamB };
    }

    if (m.scoreB > m.scoreA) {
        return { winner: m.teamB, loser: m.teamA };
    }

    if (m.penaltyA !== null && m.penaltyB !== null) {
        if (m.penaltyA > m.penaltyB) {
            return { winner: m.teamA, loser: m.teamB };
        }

        if (m.penaltyB > m.penaltyA) {
            return { winner: m.teamB, loser: m.teamA };
        }
    }

    return null;
};

const resolveFixtures = (apiFixtures) => {
    const source = new Map(
        apiFixtures.map((f) => [f.matchId, f])
    );

    const matches = DEFAULT_FIXTURES.map((f) => ({
        ...f,
        ...(source.get(f.matchId) || {}),
    }));

    const byId = Object.fromEntries(
        matches.map((m) => [m.matchId, m])
    );

    const r1 = getResult(byId.M1);
    const r2 = getResult(byId.M2);
    const r3 = getResult(byId.M3);
    const r4 = getResult(byId.M4);
    const r5 = getResult(byId.M5);

    byId.M3.teamA = r1?.loser || 'LOSER M1';
    byId.M3.teamB = r2?.loser || 'LOSER M2';

    byId.M4.teamA = r1?.winner || 'WINNER M1';
    byId.M4.teamB = r2?.winner || 'WINNER M2';

    byId.M5.teamA = r4?.loser || 'LOSER M4';
    byId.M5.teamB = r3?.winner || 'WINNER M3';

    byId.M6.teamA = r4?.winner || 'WINNER M4';
    byId.M6.teamB = r5?.winner || 'WINNER M5';

    return matches;
};

const TeamRow = ({ name, score, penalty, winner }) => {
    const placeholder =
        !name || name.includes('WINNER') || name.includes('LOSER');

    return (
        <div className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-3 ${winner
                ? 'border-yellow-400/40 bg-yellow-400/10'
                : 'border-white/5 bg-white/[0.04]'
            }`}>
            <div className="flex min-w-0 items-center gap-2">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${winner ? 'bg-yellow-400' : 'bg-slate-500'
                    }`} />
                <span className={`truncate text-xs font-bold ${placeholder ? 'text-slate-500' : 'text-white'
                    }`}>
                    {name || 'TO BE ANNOUNCED'}
                </span>
            </div>

            <div className="flex shrink-0 items-center gap-1">
                {penalty !== null && (
                    <span className="text-[10px] text-slate-400">
                        ({penalty})
                    </span>
                )}
                <span className="text-lg font-black text-white">
                    {score === null ? '–' : score}
                </span>
            </div>
        </div>
    );
};

const MatchCard = ({ match }) => {
    const result = getResult(match);
    const completed = isCompleted(match);

    const tied = match.scoreA !== null &&
        match.scoreB !== null &&
        match.scoreA === match.scoreB;

    return (
        <div className="w-[250px] overflow-hidden rounded-xl border border-white/10 bg-[#0b1c2c] shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-3">
                <div className="flex items-center gap-2">
                    <span className="rounded-md bg-red-500/15 px-2 py-1 text-xs font-black text-red-400">
                        {match.matchId}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {match.round}
                    </span>
                </div>

                <span className={`rounded-full px-2 py-1 text-[9px] font-black ${completed
                        ? 'bg-green-500/15 text-green-400'
                        : 'bg-slate-500/15 text-slate-400'
                    }`}>
                    {completed ? 'COMPLETED' : 'UPCOMING'}
                </span>
            </div>

            <div className="space-y-2 p-3">
                <TeamRow
                    name={match.teamA}
                    score={match.scoreA}
                    penalty={match.penaltyA}
                    winner={result?.winner === match.teamA}
                />

                <div className="text-center text-[9px] font-black text-slate-600">
                    VS
                </div>

                <TeamRow
                    name={match.teamB}
                    score={match.scoreB}
                    penalty={match.penaltyB}
                    winner={result?.winner === match.teamB}
                />

                {tied && !result && (
                    <p className="text-center text-[9px] text-yellow-400">
                        Awaiting penalty decision
                    </p>
                )}
            </div>
        </div>
    );
};

const DiagramLines = () => (
    <svg
        className="pointer-events-none absolute left-0 top-0 z-0"
        width="1370"
        height="900"
        viewBox="0 0 1370 900"
        fill="none"
        aria-hidden="true"
    >
        <defs>
            <marker
                id="winnerArrow"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3"
                orient="auto"
            >
                <path d="M0 0 L6 3 L0 6" fill="#4ade80" />
            </marker>

            <marker
                id="loserArrow"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3"
                orient="auto"
            >
                <path d="M0 0 L6 3 L0 6" fill="#f87171" />
            </marker>

            <marker
                id="finalArrow"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3"
                orient="auto"
            >
                <path d="M0 0 L6 3 L0 6" fill="#facc15" />
            </marker>
        </defs>

        {/* M1 LOSER -> M3 */}
        <path
            d="M250 190 H315 V350 H380"
            stroke="#f87171"
            strokeWidth="2.5"
            strokeDasharray="7 5"
            markerEnd="url(#loserArrow)"
        />

        {/* M2 LOSER -> M3 */}
        <path
            d="M250 680 H315 V405 H380"
            stroke="#f87171"
            strokeWidth="2.5"
            strokeDasharray="7 5"
            markerEnd="url(#loserArrow)"
        />

        {/* M1 WINNER -> M4 */}
        <path
            d="M250 160 H335 V710 H380"
            stroke="#4ade80"
            strokeWidth="2.5"
            markerEnd="url(#winnerArrow)"
        />

        {/* M2 WINNER -> M4 */}
        <path
            d="M250 710 H335 V755 H380"
            stroke="#4ade80"
            strokeWidth="2.5"
            markerEnd="url(#winnerArrow)"
        />

        {/* M3 WINNER -> M5 */}
        <path
            d="M630 350 H695 V465 H760"
            stroke="#4ade80"
            strokeWidth="2.5"
            markerEnd="url(#winnerArrow)"
        />

        {/* M4 LOSER -> M5 */}
        <path
            d="M630 710 H695 V515 H760"
            stroke="#f87171"
            strokeWidth="2.5"
            strokeDasharray="7 5"
            markerEnd="url(#loserArrow)"
        />

        {/* M4 WINNER -> M6 */}
        <path
            d="M630 680 H1000 V465 H1110"
            stroke="#facc15"
            strokeWidth="2.5"
            markerEnd="url(#finalArrow)"
        />

        {/* M5 WINNER -> M6 */}
        <path
            d="M1010 465 H1110"
            stroke="#facc15"
            strokeWidth="2.5"
            markerEnd="url(#finalArrow)"
        />
    </svg>
);

const RouteLabel = ({ children, className = '', color = 'text-slate-400' }) => (
    <span className={`absolute z-20 rounded bg-[#03101d] px-1.5 py-1 text-[9px] font-black uppercase tracking-wider ${color} ${className}`}>
        {children}
    </span>
);

export default function TournamentBracket() {
    const [fixtures, setFixtures] = useState(DEFAULT_FIXTURES);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [lastUpdated, setLastUpdated] = useState(null);

    const fetchFixtures = async () => {
        try {
            const response = await fetch(FIXTURES_API_URL, {
                method: 'GET',
                cache: 'no-store',
            });

            if (!response.ok) {
                throw new Error(`API returned ${response.status}`);
            }

            const data = await response.json();

            if (data.success === false) {
                throw new Error(data.error || 'Unable to load fixtures.');
            }

            if (!Array.isArray(data.fixtures)) {
                throw new Error('Fixtures array not found.');
            }

            const normalized = data.fixtures
                .map(normalizeFixture)
                .filter((f) => f.matchId);

            setFixtures(normalized);
            setLastUpdated(new Date());
            setError('');
        } catch (err) {
            console.error('KSL fixtures error:', err);
            setError(err.message || 'Could not refresh fixtures.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFixtures();

        const interval = setInterval(fetchFixtures, REFRESH_INTERVAL);
        return () => clearInterval(interval);
    }, []);

    const matches = useMemo(
        () => resolveFixtures(fixtures.map(normalizeFixture)),
        [fixtures]
    );

    const completedCount = matches.filter(isCompleted).length;
    const finalResult = getResult(matches.find((m) => m.matchId === 'M6'));

    return (
        <section
            id="bracket"
            className="w-full overflow-hidden scroll-mt-24 rounded-2xl bg-[#03101d] text-white"
        >
            {/* HEADER */}
            <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#10283d] via-[#091c2d] to-[#10283d] px-5 py-8 md:px-8">
                <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-red-500/10 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 text-xs font-black tracking-widest text-red-400">
                            <Trophy size={14} />
                            KONNAGAR SUPER LEAGUE 2026
                        </div>

                        <h2 className="text-3xl font-black uppercase md:text-5xl">
                            Tournament <span className="text-red-500">Flowchart</span>
                        </h2>

                        <p className="mt-2 text-sm text-slate-400">
                            One League. One Champion. The Road to Glory.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                            <p className="text-xs text-slate-400">MATCHES</p>
                            <p className="text-2xl font-black">06</p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                            <p className="text-xs text-slate-400">COMPLETED</p>
                            <p className="text-2xl font-black text-green-400">
                                {completedCount}/6
                            </p>
                        </div>

                        <button
                            onClick={fetchFixtures}
                            disabled={loading}
                            className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-black transition hover:bg-red-600 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? 'animate-spin' : ''}
                            />
                            REFRESH
                        </button>
                    </div>
                </div>
            </div>

            {/* ERROR */}
            {error && (
                <div className="mx-5 mt-5 flex items-center gap-3 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-300 md:mx-8">
                    <AlertCircle size={18} />
                    <span>{error} Showing available fixture data.</span>
                </div>
            )}

            {/* FLOWCHART */}
            <div className="px-4 py-8 md:px-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <GitBranch className="text-red-400" size={22} />
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-widest">
                                Road to the Final
                            </h3>
                            <p className="text-xs text-slate-500">
                                Connected match progression diagram
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-2 text-green-400">
                            <span className="h-1 w-6 bg-green-400" />
                            Winner
                        </span>
                        <span className="flex items-center gap-2 text-red-400">
                            <span className="h-1 w-6 border-t-2 border-dashed border-red-400" />
                            Loser
                        </span>
                        <span className="flex items-center gap-2 text-yellow-400">
                            <span className="h-1 w-6 bg-yellow-400" />
                            Final
                        </span>
                    </div>
                </div>

                {/* HORIZONTAL SCROLL AREA */}
                <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#071522] p-4">
                    <div className="relative h-[900px] w-[1370px]">

                        <DiagramLines />

                        {/* COLUMN TITLES */}
                        <div className="absolute left-0 top-0 z-10 w-[250px] text-xs font-black uppercase tracking-widest text-slate-400">
                            01 — OPENING
                        </div>

                        <div className="absolute left-[380px] top-0 z-10 w-[250px] text-xs font-black uppercase tracking-widest text-slate-400">
                            02 — PROGRESSION
                        </div>

                        <div className="absolute left-[760px] top-0 z-10 w-[250px] text-xs font-black uppercase tracking-widest text-slate-400">
                            03 — THIRD PLACE
                        </div>

                        <div className="absolute left-[1110px] top-0 z-10 w-[250px] text-xs font-black uppercase tracking-widest text-yellow-400">
                            04 — CHAMPIONSHIP
                        </div>

                        {/* MATCH 1 */}
                        <div className="absolute left-0 top-[100px] z-10">
                            <MatchCard match={matches[0]} />
                        </div>

                        {/* MATCH 2 */}
                        <div className="absolute left-0 top-[590px] z-10">
                            <MatchCard match={matches[1]} />
                        </div>

                        {/* MATCH 3 */}
                        <div className="absolute left-[380px] top-[260px] z-10">
                            <MatchCard match={matches[2]} />
                        </div>

                        {/* MATCH 4 */}
                        <div className="absolute left-[380px] top-[620px] z-10">
                            <MatchCard match={matches[3]} />
                        </div>

                        {/* MATCH 5 */}
                        <div className="absolute left-[760px] top-[375px] z-10">
                            <MatchCard match={matches[4]} />
                        </div>

                        {/* MATCH 6 */}
                        <div className="absolute left-[1110px] top-[375px] z-10">
                            <div className="mb-3 flex items-center gap-2 text-yellow-400">
                                <Trophy size={17} />
                                <span className="text-xs font-black tracking-widest">
                                    GRAND FINAL
                                </span>
                            </div>

                            <MatchCard match={matches[5]} />

                            {finalResult && (
                                <div className="mt-4 w-[250px] rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-4 text-center">
                                    <Trophy
                                        className="mx-auto mb-2 text-yellow-400"
                                        size={30}
                                    />
                                    <p className="text-[10px] font-black uppercase tracking-widest text-yellow-400">
                                        KSL 2026 Champion
                                    </p>
                                    <h3 className="mt-2 text-xl font-black text-white">
                                        {finalResult.winner}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Congratulations!
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* ROUTE LABELS */}
                        <RouteLabel className="left-[265px] top-[125px]" color="text-green-400">
                            Winner M1
                        </RouteLabel>

                        <RouteLabel className="left-[265px] top-[205px]" color="text-red-400">
                            Loser M1
                        </RouteLabel>

                        <RouteLabel className="left-[265px] top-[650px]" color="text-green-400">
                            Winner M2
                        </RouteLabel>

                        <RouteLabel className="left-[265px] top-[420px]" color="text-red-400">
                            Loser M2
                        </RouteLabel>

                        <RouteLabel className="left-[645px] top-[320px]" color="text-green-400">
                            Winner M3
                        </RouteLabel>

                        <RouteLabel className="left-[645px] top-[535px]" color="text-red-400">
                            Loser M4
                        </RouteLabel>

                        <RouteLabel className="left-[820px] top-[435px]" color="text-yellow-400">
                            Winner M4
                        </RouteLabel>

                        <RouteLabel className="left-[1020px] top-[435px]" color="text-yellow-400">
                            Winner M5
                        </RouteLabel>
                    </div>
                </div>

                <p className="mt-3 text-center text-[10px] text-slate-500">
                    Scroll horizontally to view the complete tournament flowchart.
                </p>

                {/* THIRD AND FOURTH PLACE */}
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-orange-400/20 bg-orange-400/5 p-4">
                        <p className="text-xs font-black uppercase tracking-widest text-orange-400">
                            🥉 Third Place
                        </p>
                        <p className="mt-2 text-sm text-slate-300">
                            Loser of M5
                        </p>
                    </div>

                    <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-4">
                        <p className="text-xs font-black uppercase tracking-widest text-red-400">
                            4th Place
                        </p>
                        <p className="mt-2 text-sm text-slate-300">
                            Loser of M3
                        </p>
                    </div>
                </div>

                {/* RULES */}
                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 flex items-center gap-2">
                        <Target size={18} className="text-yellow-400" />
                        <h4 className="text-xs font-black uppercase tracking-widest">
                            Tournament Rules
                        </h4>
                    </div>

                    <ul className="space-y-2 text-xs leading-relaxed text-slate-400">
                        <li>• M1 and M2 winners advance to M4.</li>
                        <li>• M1 and M2 losers play M3.</li>
                        <li>• M3 winner plays M4 loser in M5.</li>
                        <li>• M3 loser finishes 4th place.</li>
                        <li>• M5 loser finishes 3rd place.</li>
                        <li>• M4 winner and M5 winner play M6.</li>
                        <li>• M6 winner becomes KSL 2026 Champion.</li>
                        <li>• A tied match requires a penalty winner to advance.</li>
                    </ul>
                </div>

                {/* FOOTER */}
                <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-500 sm:flex-row">
                    <span>
                        {loading
                            ? 'Loading fixtures...'
                            : 'Fixtures refresh automatically every 20 seconds.'}
                    </span>

                    <span>
                        {lastUpdated
                            ? `Last updated: ${lastUpdated.toLocaleTimeString()}`
                            : 'Waiting for first update'}
                    </span>
                </div>
            </div>
        </section>
    );
}

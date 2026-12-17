"use client";

import { useState, useEffect } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    TimeScale,
    ArcElement,
    Filler,
    ChartOptions
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, TimeScale, ArcElement, Filler);

/* ─── Shared card style ─── */
const cardStyle: React.CSSProperties = {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "16px",
    padding: "24px",
};

/* ─── CF rating color coding ─── */
function cfRankColor(rating: number): string {
    if (rating >= 3000) return "#fe3e3e"; // Legendary Grandmaster
    if (rating >= 2600) return "#fe3e3e"; // International Grandmaster
    if (rating >= 2400) return "#fe3e3e"; // Grandmaster
    if (rating >= 2300) return "#f0812e"; // International Master
    if (rating >= 2100) return "#f0812e"; // Master
    if (rating >= 1900) return "#bf35f0"; // Candidate Master
    if (rating >= 1600) return "#4d7de7"; // Expert
    if (rating >= 1400) return "#22bcd4"; // Specialist
    if (rating >= 1200) return "#4db34d"; // Pupil (green)
    return "#9e9e9e";                      // Newbie (gray)
}

/* ─── Inline platform logos ─── */
const LeetCodeLogo = () => (
    <img src="/leetcode-logo.jpeg" alt="LeetCode" width={36} height={36} style={{ borderRadius: "6px", objectFit: "contain" }} />
);

const CodeForcesLogo = () => (
    <img src="/codeforces-logo.jpeg" alt="Codeforces" width={36} height={36} style={{ borderRadius: "6px", objectFit: "contain" }} />
);

/* ─── Stat box ─── */
function StatBox({ label, value, accent, color }: { label: string; value: string | number; accent?: boolean; color?: string }) {
    return (
        <div style={{ ...cardStyle, display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)" }}>{label}</span>
            <span style={{ fontSize: "2rem", fontWeight: 800, color: color ?? (accent ? "var(--accent)" : "var(--foreground)"), lineHeight: 1, textTransform: "capitalize" }}>{value}</span>
        </div>
    );
}

const lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    resizeDelay: 0,
    plugins: {
        legend: { display: false },
        tooltip: {
            backgroundColor: '#111827',
            titleColor: '#f0f6ff',
            bodyColor: '#8892a4',
            borderColor: 'rgba(0,212,255,0.2)',
            borderWidth: 1,
            padding: 10,
            callbacks: {
                label: (ctx: any) => {
                    let label = ctx.dataset.label ? ctx.dataset.label + ': ' : '';
                    if (ctx.parsed.y !== null) label += ctx.parsed.y;
                    if (ctx.raw?.rank) return [label, `Rank: ${ctx.raw.rank}`];
                    return label;
                }
            }
        }
    },
    scales: {
        x: {
            type: 'time',
            time: { unit: 'month', displayFormats: { month: 'MMM yy' } },
            ticks: { color: '#4a5568', maxTicksLimit: 4, maxRotation: 0, font: { size: 9 } },
            grid: { color: 'rgba(255,255,255,0.04)' },
            border: { display: false }
        },
        y: {
            ticks: { color: '#4a5568', maxTicksLimit: 4, font: { size: 9 } },
            grid: { color: 'rgba(255,255,255,0.04)' },
            border: { display: false }
        }
    }
};

export default function JourneyStats() {
    const [cfStats, setCfStats] = useState<any>(null);
    const [lcStatsAPI, setLcStatsAPI] = useState<any>(null);
    const [lcGraphql, setLcGraphql] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                const [cfRes, lcGraphqlRes, lcApiRes] = await Promise.all([
                    fetch('/api/codeforces'),
                    fetch('/api/leetcode'),
                    fetch('https://leetcode-api-faisalshohag.vercel.app/SANKALP169144JAIN')
                ]);
                if (cfRes.ok) setCfStats(await cfRes.json());
                if (lcGraphqlRes.ok) { const d = await lcGraphqlRes.json(); setLcGraphql(d.data); }
                if (lcApiRes.ok) setLcStatsAPI(await lcApiRes.json());
            } catch (err) {
                console.error("Failed to fetch stats", err);
            } finally {
                setLoading(false);
            }
        }
        fetchStats();
    }, []);

    const lcHistory = lcGraphql?.userContestRankingHistory
        ? {
            datasets: [{
                label: 'LeetCode Rating',
                data: lcGraphql.userContestRankingHistory
                    .filter((h: any) => h.attended)
                    .map((c: any) => ({ x: c.contest.startTime * 1000, y: Math.round(c.rating), rank: c.ranking })),
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245,158,11,0.08)',
                borderWidth: 2,
                pointBackgroundColor: '#f59e0b',
                pointBorderColor: '#0a0e17',
                pointBorderWidth: 1.5,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.35
            }]
        }
        : null;

    const cfHistory = cfStats?.ratingData?.result
        ? {
            datasets: [{
                label: 'Codeforces Rating',
                data: cfStats.ratingData.result.map((c: any) => ({
                    x: c.ratingUpdateTimeSeconds * 1000,
                    y: c.newRating,
                    rank: c.rank
                })),
                borderColor: '#a855f7',
                backgroundColor: 'rgba(168,85,247,0.08)',
                borderWidth: 2,
                pointBackgroundColor: '#a855f7',
                pointBorderColor: '#0a0e17',
                pointBorderWidth: 1.5,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.35
            }]
        }
        : null;

    const heatmapBoxes = (() => {
        if (!lcStatsAPI?.submissionCalendar) return [];
        const dateCounts: Record<string, number> = {};
        for (const [ts, count] of Object.entries(lcStatsAPI.submissionCalendar)) {
            const d = new Date(parseInt(ts) * 1000).toISOString().split('T')[0];
            dateCounts[d] = (dateCounts[d] || 0) + (count as number);
        }
        const endDate = new Date();
        const startDate = new Date(endDate);
        startDate.setDate(endDate.getDate() - 365 - startDate.getDay());
        const oneYearAgo = new Date();
        oneYearAgo.setDate(oneYearAgo.getDate() - 365);
        const boxes: { dateStr: string; count: number; isPadding: boolean; level: number }[] = [];
        const iter = new Date(startDate);
        while (iter <= endDate || iter.getDay() !== 0) {
            if (iter > endDate && iter.getDay() === 0) break;
            const ds = iter.toISOString().split('T')[0];
            const count = dateCounts[ds] || 0;
            const isPadding = iter < oneYearAgo || iter > endDate;
            let level = 0;
            if (count >= 10) level = 4;
            else if (count >= 5) level = 3;
            else if (count >= 2) level = 2;
            else if (count >= 1) level = 1;
            boxes.push({ dateStr: ds, count, isPadding, level });
            iter.setDate(iter.getDate() + 1);
        }
        return boxes;
    })();

    const solvedProblemsCount = (() => {
        if (!cfStats?.statusData?.result) return 0;
        const s = new Set<string>();
        cfStats.statusData.result.forEach((sub: any) => {
            if (sub.verdict === "OK" && sub.problem?.name) s.add(sub.problem.name);
        });
        return s.size;
    })();

    const doughnutData = {
        labels: ['Easy', 'Medium', 'Hard'],
        datasets: [{
            data: [lcStatsAPI?.easySolved || 0, lcStatsAPI?.mediumSolved || 0, lcStatsAPI?.hardSolved || 0],
            backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
            borderWidth: 0,
            cutout: '72%'
        }]
    };

    const EmptyChart = () => (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted-fg)", fontSize: "0.85rem", border: "1px dashed var(--border)", borderRadius: "10px" }}>
            {loading ? "Loading stats…" : "Live chart unavailable — view profile"}
        </div>
    );

    // LeetCode-style green heat colors
    const heatColors = [
        "#161b22",        // level 0 — empty (dark)
        "#0e4429",        // level 1 — faint green
        "#006d32",        // level 2 — mid green
        "#26a641",        // level 3 — bright green
        "#39d353",        // level 4 — vivid green
    ];

    return (
        <section id="journey" style={{ padding: "96px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="container">

                {/* Header */}
                <div style={{ marginBottom: "56px" }}>
                    <p className="section-label">
                        Daily Consistency
                    </p>
                    <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--foreground)" }}>
                        Coding Journey
                    </h2>
                </div>

                {/* ── LeetCode Section ── */}
                <div style={{ marginBottom: "64px" }}>
                    {/* Sub-header with LeetCode logo */}
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "10px", flexWrap: "wrap" }}>
                        <a href="https://leetcode.com/u/SANKALP169144JAIN/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", cursor: "pointer", transition: "transform 0.2s" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                            <LeetCodeLogo />
                            <span style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif", fontWeight: 700, fontSize: "20px", color: "#f7a002", letterSpacing: "-0.01em" }}>LeetCode</span>
                        </a>
                        <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--foreground)", letterSpacing: "-0.01em" }}>SANKALP169144JAIN</h3>
                        <a href="https://leetcode.com/u/SANKALP169144JAIN/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", color: "var(--accent)", textDecoration: "none", marginLeft: "auto" }}>View Profile ↗</a>
                    </div>
                    <p style={{ fontSize: "1rem", color: "var(--muted-fg)", marginBottom: "28px" }}>Knight badge holder — top 3.5% globally, 800+ problems solved.</p>

                    {/* Stat row */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" }}>
                        <StatBox label="Total Solved" value={lcStatsAPI?.totalSolved ?? (loading ? 'Loading' : '800+')} accent />
                        <StatBox label="Active Days" value={lcStatsAPI?.submissionCalendar ? Object.keys(lcStatsAPI.submissionCalendar).length : (loading ? 'Loading' : 'See profile')} accent />
                        {/* Contest Badge with actual knight badge image */}
                        <div style={{ ...cardStyle, display: "flex", flexDirection: "column", gap: "10px" }}>
                            <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)" }}>Contest Badge</span>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <img src="/knight_badge.png" alt="Knight Badge" style={{ width: "36px", height: "36px", objectFit: "contain" }} />
                                <span style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--accent)", lineHeight: 1 }}>
                                    {lcGraphql?.userContestRanking?.badge?.name || 'Knight'}
                                </span>
                            </div>
                        </div>
                        <StatBox label="Contest Rating" value={lcGraphql?.userContestRanking ? Math.round(lcGraphql.userContestRanking.rating) : (loading ? 'Loading' : '1872')} accent />
                    </div>

                    {/* Heatmap */}
                    <div style={{ ...cardStyle, marginBottom: "24px", overflow: "hidden" }}>
                        <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)", marginBottom: "16px" }}>Submission Activity</p>
                        <div style={{ width: "100%", overflowX: "auto", paddingBottom: "8px", display: "flex", justifyContent: "center" }}>
                            <div style={{ display: "inline-flex", gap: "4px" }}>
                                {Array.from({ length: Math.ceil(heatmapBoxes.length / 7) }).map((_, col) => (
                                    <div key={col} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                        {heatmapBoxes.slice(col * 7, col * 7 + 7).map((box, i) => (
                                            <div
                                                key={i}
                                                title={`${box.dateStr}: ${box.count} submissions`}
                                                style={{
                                                    width: "14px",
                                                    height: "14px",
                                                    borderRadius: "3px",
                                                    flexShrink: 0,
                                                    opacity: box.isPadding ? 0 : 1,
                                                    background: heatColors[box.level],
                                                }}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginTop: "12px" }}>
                            <span style={{ fontSize: "0.68rem", color: "var(--muted-fg)" }}>Less</span>
                            {heatColors.map((c, i) => <div key={i} style={{ width: "11px", height: "11px", borderRadius: "2px", background: c }} />)}
                            <span style={{ fontSize: "0.68rem", color: "var(--muted-fg)" }}>More</span>
                        </div>
                    </div>

                    {/* Breakdown + Rating — side by side */}
                    <div style={{ display: "flex", gap: "16px", alignItems: "stretch", flexWrap: "wrap" }}>

                        {/* Problem Breakdown — flexible width */}
                        <div style={{ ...cardStyle, flex: "1 1 260px", minWidth: "0" }}>
                            <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)", marginBottom: "20px" }}>Problem Breakdown</p>
                            <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
                                <div style={{ width: "130px", height: "130px", flexShrink: 0, position: "relative" }}>
                                    {lcStatsAPI
                                        ? <Doughnut data={doughnutData} options={{ maintainAspectRatio: true, plugins: { legend: { display: false }, tooltip: { backgroundColor: "#111827" } } }} />
                                        : <div style={{ width: "100%", height: "100%", borderRadius: "50%", border: "2px dashed var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted-fg)", fontSize: "0.8rem" }}>N/A</div>
                                    }
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                                    {[
                                        { label: "Easy", color: "#10b981", val: lcStatsAPI?.easySolved || 0 },
                                        { label: "Medium", color: "#f59e0b", val: lcStatsAPI?.mediumSolved || 0 },
                                        { label: "Hard", color: "#ef4444", val: lcStatsAPI?.hardSolved || 0 },
                                    ].map(({ label, color, val }) => (
                                        <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: color, flexShrink: 0 }} />
                                            <span style={{ fontSize: "0.88rem", color: "var(--muted-fg)", minWidth: "54px" }}>{label}</span>
                                            <span style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--foreground)" }}>{val}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* LC Rating chart — takes remaining width */}
                        <div style={{ ...cardStyle, flex: "1 1 240px", minWidth: "0" }}>
                            <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)", marginBottom: "20px" }}>Rating Progress</p>
                            <div style={{ width: "100%", height: "180px", position: "relative" }}>
                                {lcHistory ? <Line data={lcHistory as any} options={lineChartOptions} /> : <EmptyChart />}
                            </div>
                        </div>

                    </div>

                </div>

                {/* ── Codeforces Section ── */}
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "10px", flexWrap: "wrap" }}>
                        <a href="https://codeforces.com/profile/DIAMONDHEAD_13" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", cursor: "pointer", transition: "transform 0.2s" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                            <CodeForcesLogo />
                            <span style={{ fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: "19px" }}>
                                <span style={{ color: "#ffffff" }}>Code</span>
                                <span style={{ color: "#318CE7" }}>forces</span>
                            </span>
                        </a>
                        <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--foreground)", letterSpacing: "-0.01em" }}>DIAMONDHEAD_13</h3>
                        <a href="https://codeforces.com/profile/DIAMONDHEAD_13" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", color: "var(--accent)", textDecoration: "none", marginLeft: "auto" }}>View Profile ↗</a>
                    </div>
                    <p style={{ fontSize: "1rem", color: "var(--muted-fg)", marginBottom: "28px" }}><span style={{ textTransform: "capitalize" }}>{cfStats?.userData?.result?.[0]?.rank || 'Specialist'}</span> rank — actively competing in Codeforces rounds.</p>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" }}>
                        <StatBox
                            label="Current Rank"
                            value={cfStats?.userData?.result?.[0]?.rank || (loading ? 'Loading' : 'Specialist')}
                            color={cfStats?.userData?.result?.[0]?.rating ? cfRankColor(cfStats.userData.result[0].rating) : undefined}
                        />
                        <StatBox
                            label="Max Rating"
                            value={cfStats?.userData?.result?.[0]?.maxRating || (loading ? 'Loading' : '1445')}
                            color={cfStats?.userData?.result?.[0]?.maxRating ? cfRankColor(cfStats.userData.result[0].maxRating) : undefined}
                        />
                        <StatBox label="Problems Solved" value={solvedProblemsCount || (loading ? 'Loading' : 'View profile')} accent />
                    </div>

                    <div style={{ ...cardStyle, minWidth: "0", overflow: "hidden" }}>
                        <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)", marginBottom: "20px" }}>Rating Progress</p>
                        <div style={{ width: "100%", height: "180px", position: "relative" }}>
                            {cfHistory ? <Line data={cfHistory as any} options={lineChartOptions} /> : <EmptyChart />}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

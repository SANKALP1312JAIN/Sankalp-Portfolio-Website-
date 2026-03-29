"use client";

import { useState, useEffect } from "react";

function roundTo50(n: number) {
    return Math.floor(n / 50) * 50;
}

export default function AchievementStats() {
    const [lcRating, setLcRating] = useState<number | null>(null);
    const [lcBadge, setLcBadge] = useState<string | null>(null);
    const [lcSolved, setLcSolved] = useState<number | null>(null);
    const [cfMaxRating, setCfMaxRating] = useState<number | null>(null);
    const [cfBadge, setCfBadge] = useState<string | null>(null);

    useEffect(() => {
        // Fetch LeetCode API stats
        fetch('https://leetcode-api-faisalshohag.vercel.app/SANKALP169144JAIN')
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                if (data) {
                    setLcSolved(data.totalSolved ?? null);
                }
            })
            .catch(() => { });

        // Fetch LeetCode GraphQL (for max rating and badge)
        fetch('/api/leetcode')
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                const history = data?.data?.userContestRankingHistory;
                if (history && Array.isArray(history)) {
                    const attended = history.filter((h: any) => h.attended);
                    if (attended.length > 0) {
                        const maxRating = Math.max(...attended.map((h: any) => h.rating || 0));
                        setLcRating(Math.round(maxRating));
                    }
                }
                const badge = data?.data?.userContestRanking?.badge?.name;
                if (badge) setLcBadge(badge);
            })
            .catch(() => { });

        // Fetch Codeforces (for max rating and badge)
        fetch('/api/codeforces')
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                const max = data?.userData?.result?.[0]?.maxRating;
                if (max) setCfMaxRating(max);
                const rank = data?.userData?.result?.[0]?.maxRank;
                if (rank) {
                    setCfBadge(rank.charAt(0).toUpperCase() + rank.slice(1));
                }
            })
            .catch(() => { });
    }, []);

    const fmt = (val: number | null, fallback: string) =>
        val !== null ? `${roundTo50(val)}+` : fallback;

    const items = [
        {
            label: `LeetCode ${lcBadge || "Knight"} — Max Rating`,
            // exact live rating, no rounding
            stat: lcRating !== null ? `${lcRating}` : "1872",
            // problems solved rounded to nearest 50
            suffix: lcSolved !== null ? `${Math.floor(lcSolved / 50) * 50}+ problems solved` : "800+ problems solved",
            accent: true,
        },
        {
            label: `Codeforces ${cfBadge || "Specialist"} — Max Rating`,
            // exact live max rating
            stat: cfMaxRating !== null ? `${cfMaxRating}` : "1445",
            accent: false,
        },
        {
            label: "2nd Runner-Up — MATIKS Ideathon",
            stat: null,
            accent: false,
        },
        {
            label: "DTU CGPA: 8.44 · CBSE XII: 93.8%",
            stat: null,
            accent: false,
        },
    ];


    return (
        <div className="card">
            <p className="section-label">Achievements</p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {items.map((item, i) => (
                    <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.88rem", color: "var(--muted-fg)" }}>
                        <span style={{ color: item.accent ? "var(--accent)" : "var(--subtle)", flexShrink: 0, marginTop: "2px" }}>→</span>
                        <span>
                            {item.label}
                            {item.stat && (
                                <strong style={{ color: "var(--accent)", marginLeft: "4px" }}>{item.stat}</strong>
                            )}
                            {item.suffix && (
                                <span style={{ color: "var(--muted-fg)", marginLeft: "4px" }}>· {item.suffix}</span>
                            )}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

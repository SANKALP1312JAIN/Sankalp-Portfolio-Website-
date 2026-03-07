"use client";

import { useState, useEffect } from "react";

function roundTo50(n: number) {
    return Math.floor(n / 50) * 50;
}

export default function AchievementStats() {
    const [lcRating, setLcRating] = useState<number | null>(null);
    const [lcSolved, setLcSolved] = useState<number | null>(null);
    const [cfMaxRating, setCfMaxRating] = useState<number | null>(null);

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

        // Fetch LeetCode GraphQL (for contest rating)
        fetch('/api/leetcode')
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                const rating = data?.data?.userContestRanking?.rating;
                if (rating) setLcRating(Math.round(rating));
            })
            .catch(() => { });

        // Fetch Codeforces (for max rating)
        fetch('/api/codeforces')
            .then(res => res.ok ? res.json() : null)
            .then(data => {
                const max = data?.userData?.result?.[0]?.maxRating;
                if (max) setCfMaxRating(max);
            })
            .catch(() => { });
    }, []);

    const fmt = (val: number | null, fallback: string) =>
        val !== null ? `${roundTo50(val)}+` : fallback;

    const items = [
        {
            label: "LeetCode Knight — Rating",
            // exact live rating, no rounding
            stat: lcRating !== null ? `${lcRating}` : "1875",
            // problems solved rounded to nearest 50
            suffix: lcSolved !== null ? `${Math.floor(lcSolved / 50) * 50}+ problems solved` : "800+ problems solved",
            accent: true,
        },
        {
            label: "Codeforces Pupil — Max Rating",
            // exact live max rating
            stat: cfMaxRating !== null ? `${cfMaxRating}` : "1357",
            accent: false,
        },
        {
            label: "2nd Runner-Up — MATIKS Ideathon",
            stat: null,
            accent: false,
        },
        {
            label: "DTU CGPA: 8.28 · CBSE XII: 93.8%",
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
